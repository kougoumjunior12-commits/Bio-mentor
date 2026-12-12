import {
  getCategoryForNiveau,
  getOrderedChaptersInCategory,
} from '../data/curriculum.ts';

export const ADMIN_EMAIL = 'kougoumjunior12@gmail.com';
export const VALID_UNLOCK_CODES = [
  'BIOMENTOR-01',
  'BIOMENTOR-02',
  'BIOMENTOR-03',
  'BIOMENTOR-04',
  'BIOMENTOR-05',
  'ROI-2026',
] as const;
export const UNLOCK_CODE_STORAGE_KEY = 'biomentor_unlock_code_v1';
export const FREE_COURSES_LIMIT = 3;
export const FREE_AI_DAILY_LIMIT = 5;
export const WHATSAPP_NUMBER_DISPLAY = '+212 786-698573';
export const WHATSAPP_NUMBER_DIGITS = '212786698573';

export type SubscriptionTier = 'gratuit' | 'premium' | 'vip';
export type UserRole = 'guest' | 'user' | 'admin';

export interface AuthSessionUser {
  email: string;
  role: UserRole;
  tier: SubscriptionTier;
  unlockedByCode: boolean;
  aiUsedToday: number;
  aiDailyLimit: number | null;
}

export interface ManagedUserRecord {
  email: string;
  tier: SubscriptionTier;
  updatedAt: string;
  requestedAt?: string;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

export function isAdminEmail(email: string): boolean {
  return normalizeEmail(email) === ADMIN_EMAIL;
}

export function normalizeUnlockCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function resolveTierFromUnlockCode(code: string): SubscriptionTier | null {
  const normalized = normalizeUnlockCode(code);
  if ((VALID_UNLOCK_CODES as readonly string[]).includes(normalized)) {
    return 'premium';
  }
  return null;
}

export function isValidUnlockCode(code: string): boolean {
  return resolveTierFromUnlockCode(code) !== null;
}

export function loadSavedUnlockCode(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  try {
    const saved = window.localStorage.getItem(UNLOCK_CODE_STORAGE_KEY) || '';
    const normalized = normalizeUnlockCode(saved);
    return isValidUnlockCode(normalized) ? normalized : '';
  } catch {
    return '';
  }
}

export function saveUnlockCode(code: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  const normalized = normalizeUnlockCode(code);
  if (!isValidUnlockCode(normalized)) {
    return;
  }
  try {
    window.localStorage.setItem(UNLOCK_CODE_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors
  }
}

export function clearSavedUnlockCode(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(UNLOCK_CODE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function hasUnlimitedAccess(role: UserRole, tier: SubscriptionTier): boolean {
  return role === 'admin' || tier === 'premium' || tier === 'vip';
}

export function hasVipAccess(role: UserRole, tier: SubscriptionTier): boolean {
  return role === 'admin' || tier === 'vip';
}

export function getChapterIndexInGrade(
  niveau: string,
  matiere: string,
  chapitre: string
): number {
  const categoryId = getCategoryForNiveau(niveau);
  const chapters = getOrderedChaptersInCategory(categoryId);
  return chapters.findIndex(
    (c) => c.niveau === niveau && c.matiere === matiere && c.chapitre === chapitre
  );
}

export function isChapterLocked(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
  role: UserRole;
  tier: SubscriptionTier;
}): boolean {
  if (hasUnlimitedAccess(params.role, params.tier)) {
    return false;
  }
  const index = getChapterIndexInGrade(params.niveau, params.matiere, params.chapitre);
  if (index === -1) {
    return false;
  }
  return index >= FREE_COURSES_LIMIT;
}

export function getRemainingDailyAiQuestions(params: {
  role: UserRole;
  tier: SubscriptionTier;
  usedToday: number;
}): number | null {
  if (hasUnlimitedAccess(params.role, params.tier)) {
    return null;
  }
  return Math.max(0, FREE_AI_DAILY_LIMIT - Math.max(0, params.usedToday));
}

export function formatTierLabel(role: UserRole, tier: SubscriptionTier): string {
  if (role === 'admin') return 'Admin Propriétaire';
  if (tier === 'vip') return 'VIP Doctorat';
  if (tier === 'premium') return 'Premium';
  return 'Gratuit';
}

export function buildWhatsAppPaymentUrl(plan: 'premium' | 'vip', email?: string): string {
  const baseMessage =
    plan === 'vip'
      ? 'Bonjour, je veux passer VIP BioMentor'
      : 'Bonjour, je veux passer Premium BioMentor';
  const fullMessage =
    email && isValidEmail(email) ? `${baseMessage} (${normalizeEmail(email)})` : baseMessage;
  return `https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${encodeURIComponent(fullMessage)}`;
}
