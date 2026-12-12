import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Request } from 'express';
import {
  ADMIN_EMAIL,
  FREE_AI_DAILY_LIMIT,
  hasUnlimitedAccess,
  isAdminEmail,
  isChapterLocked,
  isValidEmail,
  normalizeEmail,
  resolveTierFromUnlockCode,
  type AuthSessionUser,
  type ManagedUserRecord,
  type SubscriptionTier,
  type UserRole,
} from '../src/utils/accessControl.ts';
import { getLocalDateKey } from '../src/utils/dailyPlan.ts';

const ADMIN_AUTH_FILE = path.resolve(process.cwd(), 'admin_auth.json');
const USERS_SUB_FILE = path.resolve(process.cwd(), 'users_subscriptions.json');
const AI_USAGE_FILE = path.resolve(process.cwd(), 'ai_usage.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface AdminAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface SessionPayload {
  email: string;
  role: UserRole;
  exp: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(padded, 'base64').toString('utf-8');
}

export function signSessionToken(payload: { email: string; role: UserRole }): string {
  const body: SessionPayload = {
    email: normalizeEmail(payload.email),
    role: payload.role,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = base64UrlEncode(JSON.stringify(body));
  const sig = base64UrlEncode(
    crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest()
  );
  return `${encoded}.${sig}`;
}

export function verifySessionToken(authHeader: string | undefined): SessionPayload | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest()
  );
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded)) as SessionPayload;
    if (!parsed.email || !parsed.role || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    if (parsed.role === 'admin' && !isAdminEmail(parsed.email)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return fallback;
    }
    throw err;
  }
}

async function writeJsonFile(filePath: string, data: unknown): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export async function getAdminSetupStatus(): Promise<{ requiresClaim: boolean }> {
  if (process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0) {
    return { requiresClaim: false };
  }
  const existing = await readJsonFile<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
  return { requiresClaim: !existing };
}

export async function claimAdminPassword(password: string): Promise<void> {
  const { requiresClaim } = await getAdminSetupStatus();
  if (!requiresClaim) {
    throw new Error('Le mot de passe Admin est déjà configuré.');
  }
  if (password.length < 6) {
    throw new Error('Le mot de passe Admin doit contenir au moins 6 caractères.');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(password, salt);
  await writeJsonFile(ADMIN_AUTH_FILE, {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  } satisfies AdminAuthRecord);
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(password);
    const b = Buffer.from(envPass);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const stored = await readJsonFile<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
  if (!stored) {
    return false;
  }
  const computed = Buffer.from(hashPassword(password, stored.salt), 'hex');
  const expected = Buffer.from(stored.hash, 'hex');
  return computed.length === expected.length && crypto.timingSafeEqual(computed, expected);
}

export async function loadUsersMap(): Promise<Record<string, ManagedUserRecord>> {
  return readJsonFile<Record<string, ManagedUserRecord>>(USERS_SUB_FILE, {});
}

export async function listManagedUsers(): Promise<ManagedUserRecord[]> {
  const map = await loadUsersMap();
  return Object.values(map).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getUserTierByEmail(email: string): Promise<SubscriptionTier> {
  const normalized = normalizeEmail(email);
  if (!normalized) return 'gratuit';
  const map = await loadUsersMap();
  return map[normalized]?.tier ?? 'gratuit';
}

export async function registerOrTouchEmailRequest(email: string): Promise<ManagedUserRecord> {
  const normalized = normalizeEmail(email);
  if (!isValidEmail(normalized)) {
    throw new Error('Adresse email invalide.');
  }
  const map = await loadUsersMap();
  const existing = map[normalized];
  const now = new Date().toISOString();
  const record: ManagedUserRecord = existing
    ? { ...existing, requestedAt: now }
    : {
        email: normalized,
        tier: 'gratuit',
        updatedAt: now,
        requestedAt: now,
      };
  map[normalized] = record;
  await writeJsonFile(USERS_SUB_FILE, map);
  return record;
}

export async function upsertUserTier(
  email: string,
  tier: SubscriptionTier
): Promise<ManagedUserRecord[]> {
  const normalized = normalizeEmail(email);
  if (!isValidEmail(normalized)) {
    throw new Error('Adresse email invalide.');
  }
  if (isAdminEmail(normalized)) {
    throw new Error("Le compte Admin propriétaire dispose déjà de l'accès complet illimité.");
  }
  const map = await loadUsersMap();
  map[normalized] = {
    email: normalized,
    tier,
    updatedAt: new Date().toISOString(),
    requestedAt: map[normalized]?.requestedAt,
  };
  await writeJsonFile(USERS_SUB_FILE, map);
  return Object.values(map).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function getIdentityKey(req: Request, session: SessionPayload | null): string {
  if (session?.email) {
    return `user:${normalizeEmail(session.email)}`;
  }
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.ip || 'local';
  return `guest:${ip}`;
}

export async function getAiUsageToday(identityKey: string): Promise<number> {
  const dateKey = getLocalDateKey();
  const usageMap = await readJsonFile<Record<string, number>>(AI_USAGE_FILE, {});
  return usageMap[`${dateKey}::${identityKey}`] ?? 0;
}

export async function incrementAiUsageToday(identityKey: string): Promise<number> {
  const dateKey = getLocalDateKey();
  const key = `${dateKey}::${identityKey}`;
  const usageMap = await readJsonFile<Record<string, number>>(AI_USAGE_FILE, {});
  const next = (usageMap[key] ?? 0) + 1;
  usageMap[key] = next;
  await writeJsonFile(AI_USAGE_FILE, usageMap);
  return next;
}

export async function resolveRequestUser(req: Request): Promise<{
  user: AuthSessionUser;
  identityKey: string;
}> {
  const session = verifySessionToken(req.headers.authorization);
  const identityKey = getIdentityKey(req, session);

  const rawCode = req.headers['x-unlock-code'];
  const unlockCode = typeof rawCode === 'string' ? rawCode : '';
  const codeTier = resolveTierFromUnlockCode(unlockCode);

  if (session && session.role === 'admin' && isAdminEmail(session.email)) {
    return {
      user: {
        email: ADMIN_EMAIL,
        role: 'admin',
        tier: 'vip',
        unlockedByCode: Boolean(codeTier),
        aiUsedToday: 0,
        aiDailyLimit: null,
      },
      identityKey,
    };
  }

  if (session && session.email) {
    const emailTier = await getUserTierByEmail(session.email);
    const effectiveTier: SubscriptionTier =
      emailTier === 'vip' ? 'vip' : codeTier ?? emailTier;
    const unlimited = hasUnlimitedAccess('user', effectiveTier);
    const aiUsedToday = unlimited ? 0 : await getAiUsageToday(identityKey);
    return {
      user: {
        email: normalizeEmail(session.email),
        role: 'user',
        tier: effectiveTier,
        unlockedByCode: Boolean(codeTier),
        aiUsedToday,
        aiDailyLimit: unlimited ? null : FREE_AI_DAILY_LIMIT,
      },
      identityKey,
    };
  }

  if (codeTier) {
    return {
      user: {
        email: '',
        role: 'guest',
        tier: codeTier,
        unlockedByCode: true,
        aiUsedToday: 0,
        aiDailyLimit: null,
      },
      identityKey,
    };
  }

  const aiUsedToday = await getAiUsageToday(identityKey);
  return {
    user: {
      email: '',
      role: 'guest',
      tier: 'gratuit',
      unlockedByCode: false,
      aiUsedToday,
      aiDailyLimit: FREE_AI_DAILY_LIMIT,
    },
    identityKey,
  };
}

export async function checkAiAccessOrThrow(
  req: Request,
  target?: { niveau: string; matiere: string; chapitre: string }
): Promise<{ user: AuthSessionUser; identityKey: string }> {
  const resolved = await resolveRequestUser(req);
  const { user } = resolved;

  if (
    target &&
    isChapterLocked({
      niveau: target.niveau,
      matiere: target.matiere,
      chapitre: target.chapitre,
      role: user.role,
      tier: user.tier,
    })
  ) {
    const err = new Error(
      "Ce cours est réservé aux membres Premium ou VIP. Débloquez Premium par code WhatsApp ou par email."
    );
    (err as Error & { status?: number }).status = 403;
    throw err;
  }

  if (!hasUnlimitedAccess(user.role, user.tier) && user.aiUsedToday >= FREE_AI_DAILY_LIMIT) {
    const err = new Error(
      "Limite quotidienne atteinte (5 questions IA/jour en offre Gratuit). Passez Premium pour poser des questions illimitées."
    );
    (err as Error & { status?: number }).status = 429;
    throw err;
  }

  return resolved;
}
