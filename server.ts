import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkAiAccessOrThrow,
  claimAdminPassword,
  getAdminSetupStatus,
  incrementAiUsageToday,
  listManagedUsers,
  registerOrTouchEmailRequest,
  resolveRequestUser,
  signSessionToken,
  upsertUserTier,
  verifyAdminPassword,
} from './server/authStore.ts';
import {
  askBiologyQuestion,
  generateActionPlan,
  generateBiologyDiagram,
  generateCourse,
  generateExercise,
  generateQuiz,
  generateVipThesisSupport,
  generateYearlyExam,
} from './server/gemini.ts';
import type { DiagramLayout } from './src/utils/diagrams.ts';
import { searchPubMed } from './server/pubmed.ts';
import {
  clearActionPlan,
  clearProgression,
  loadProgression,
  loadStudyPlanState,
  markDailyCourseCompleted,
  saveActionPlan,
  saveProgressionEntry,
  togglePlanDay,
} from './server/progressionStore.ts';
import {
  ADMIN_EMAIL,
  FREE_AI_DAILY_LIMIT,
  hasUnlimitedAccess,
  hasVipAccess,
  isAdminEmail,
  isValidEmail,
  normalizeEmail,
  normalizeUnlockCode,
  resolveTierFromUnlockCode,
  WHATSAPP_NUMBER_DISPLAY,
  type SubscriptionTier,
} from './src/utils/accessControl.ts';
import { formatEvaluationEntry, formatTimestamp } from './src/utils/academie.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// --- DÉBLOCAGE PAR CODE WHATSAPP & AUTHENTIFICATION EMAIL / ADMIN ---

app.get('/api/auth/session', async (req, res) => {
  try {
    const { user } = await resolveRequestUser(req);
    res.json({ user });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur de session.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/unlock-code', async (req, res) => {
  const codeRaw = typeof req.body?.code === 'string' ? req.body.code : '';
  const code = normalizeUnlockCode(codeRaw);
  const tier = resolveTierFromUnlockCode(code);

  if (!tier) {
    res.status(400).json({
      error: `Code incorrect. Contacte-nous sur WhatsApp ${WHATSAPP_NUMBER_DISPLAY}`,
    });
    return;
  }

  req.headers['x-unlock-code'] = code;
  const { user } = await resolveRequestUser(req);
  res.json({ code, user });
});

app.get('/api/auth/admin-status', async (_req, res) => {
  try {
    const status = await getAdminSetupStatus();
    res.json(status);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur statut Admin.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const emailRaw = typeof req.body?.email === 'string' ? req.body.email : '';
  const email = normalizeEmail(emailRaw);
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Veuillez saisir une adresse email valide.' });
    return;
  }
  if (isAdminEmail(email)) {
    res.status(403).json({
      requiresAdminPassword: true,
      error: "L'accès Admin requiert la vérification du mot de passe propriétaire.",
    });
    return;
  }

  try {
    await registerOrTouchEmailRequest(email);
    const token = signSessionToken({ email, role: 'user' });
    req.headers.authorization = `Bearer ${token}`;
    const { user } = await resolveRequestUser(req);
    res.json({ token, user });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la demande.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/auth/claim-admin', async (req, res) => {
  const emailRaw = typeof req.body?.email === 'string' ? req.body.email : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!isAdminEmail(emailRaw)) {
    res.status(403).json({ error: 'Seul le propriétaire autorisé peut initialiser le compte Admin.' });
    return;
  }

  try {
    await claimAdminPassword(password);
    const token = signSessionToken({ email: ADMIN_EMAIL, role: 'admin' });
    req.headers.authorization = `Bearer ${token}`;
    const { user } = await resolveRequestUser(req);
    res.status(201).json({ token, user });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible d'initialiser le compte Admin.";
    const status = message.includes('déjà configuré') ? 409 : 400;
    res.status(status).json({ error: message });
  }
});

app.post('/api/auth/login-admin', async (req, res) => {
  const emailRaw = typeof req.body?.email === 'string' ? req.body.email : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!isAdminEmail(emailRaw)) {
    res.status(403).json({ error: 'Accès réservé exclusivement au propriétaire Admin.' });
    return;
  }

  try {
    const valid = await verifyAdminPassword(password);
    if (!valid) {
      res.status(401).json({ error: 'Mot de passe Admin incorrect.' });
      return;
    }
    const token = signSessionToken({ email: ADMIN_EMAIL, role: 'admin' });
    req.headers.authorization = `Bearer ${token}`;
    const { user } = await resolveRequestUser(req);
    res.json({ token, user });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur de connexion Admin.';
    res.status(500).json({ error: message });
  }
});

// --- ADMINISTRATION UTILISATEURS (ADMIN UNIQUEMENT) ---

app.get('/api/admin/users', async (req, res) => {
  try {
    const { user } = await resolveRequestUser(req);
    if (user.role !== 'admin' || !isAdminEmail(user.email)) {
      res.status(403).json({ error: 'Accès refusé : privilèges Admin requis.' });
      return;
    }
    const users = await listManagedUsers();
    res.json({ users });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lecture utilisateurs.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/admin/set-user-tier', async (req, res) => {
  try {
    const { user } = await resolveRequestUser(req);
    if (user.role !== 'admin' || !isAdminEmail(user.email)) {
      res.status(403).json({ error: 'Accès refusé : privilèges Admin requis.' });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email : '';
    const tier = req.body?.tier as SubscriptionTier;
    if (!['gratuit', 'premium', 'vip'].includes(tier)) {
      res.status(400).json({ error: 'Offre invalide (gratuit, premium ou vip).' });
      return;
    }

    const users = await upsertUserTier(email, tier);
    res.json({ users });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible de modifier l'abonnement.";
    res.status(400).json({ error: message });
  }
});

// --- GÉNÉRATION IA (PROTÉGÉE PAR NIVEAU & QUOTA) ---

function sendQuotaAwareError(res: express.Response, err: unknown, fallback: string) {
  const status = (err as Error & { status?: number })?.status ?? 500;
  const message = err instanceof Error ? err.message : fallback;
  res.status(status).json({ error: message });
}

app.post('/api/generate-course', async (req, res) => {
  const { niveau, matiere, chapitre } = req.body ?? {};
  if (!niveau || !matiere || !chapitre) {
    res.status(400).json({ error: 'Paramètres niveau, matiere et chapitre requis.' });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, { niveau, matiere, chapitre });
    const content = await generateCourse({ niveau, matiere, chapitre });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      content,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, 'Erreur lors de la génération du cours.');
  }
});

app.post('/api/generate-quiz', async (req, res) => {
  const { niveau, matiere, chapitre, nbQuestions } = req.body ?? {};
  if (!niveau || !matiere || !chapitre) {
    res.status(400).json({ error: 'Paramètres niveau, matiere et chapitre requis.' });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, { niveau, matiere, chapitre });
    const questions = await generateQuiz({
      niveau,
      matiere,
      chapitre,
      nbQuestions: Number(nbQuestions) || 5,
    });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      questions,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, 'Erreur lors de la génération du quiz.');
  }
});

app.post('/api/generate-exercise', async (req, res) => {
  const { niveau, matiere, chapitre } = req.body ?? {};
  if (!niveau || !matiere || !chapitre) {
    res.status(400).json({ error: 'Paramètres niveau, matiere et chapitre requis.' });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, { niveau, matiere, chapitre });
    const exercise = await generateExercise({ niveau, matiere, chapitre });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      ...exercise,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, "Erreur lors de la génération de l'exercice.");
  }
});

app.post('/api/generate-exam', async (req, res) => {
  const { niveau, sessionKind, topics } = req.body ?? {};
  if (typeof niveau !== 'string' || !niveau.trim()) {
    res.status(400).json({ error: "Paramètre 'niveau' requis." });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req);
    const exam = await generateYearlyExam({
      niveau: niveau.trim(),
      sessionKind: typeof sessionKind === 'string' && sessionKind.trim() ? sessionKind.trim() : 'Synthèse Annuelle',
      topics: Array.isArray(topics)
        ? topics.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
        : [],
    });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      ...exam,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, "Erreur lors de la génération de l'examen.");
  }
});

app.post('/api/ask-ai', async (req, res) => {
  const { niveau, matiere, chapitre, question } = req.body ?? {};
  if (!niveau || !matiere || !chapitre || typeof question !== 'string' || !question.trim()) {
    res.status(400).json({ error: 'Veuillez poser une question valide.' });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, { niveau, matiere, chapitre });
    const answer = await askBiologyQuestion({
      niveau,
      matiere,
      chapitre,
      question: question.trim(),
    });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      answer,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, "Erreur lors de la réponse de l'IA.");
  }
});

app.post('/api/generate-diagram', async (req, res) => {
  const { niveau, matiere, chapitre, topic, preferredLayout } = req.body ?? {};
  const effectiveTopic =
    typeof topic === 'string' && topic.trim()
      ? topic.trim()
      : typeof chapitre === 'string' && chapitre.trim()
      ? chapitre.trim()
      : '';

  if (!effectiveTopic) {
    res.status(400).json({ error: 'Veuillez préciser le sujet du schéma biologique à générer.' });
    return;
  }

  const chapterScope =
    typeof niveau === 'string' &&
    niveau.trim() &&
    typeof matiere === 'string' &&
    matiere.trim() &&
    typeof chapitre === 'string' &&
    chapitre.trim()
      ? { niveau: niveau.trim(), matiere: matiere.trim(), chapitre: chapitre.trim() }
      : undefined;

  const validLayouts = new Set(['auto', 'pathway', 'cycle', 'structure', 'comparison']);
  const layoutChoice: DiagramLayout | 'auto' =
    typeof preferredLayout === 'string' && validLayouts.has(preferredLayout)
      ? (preferredLayout as DiagramLayout | 'auto')
      : 'auto';

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, chapterScope);
    const diagram = await generateBiologyDiagram({
      topic: effectiveTopic,
      niveau: typeof niveau === 'string' ? niveau : undefined,
      matiere: typeof matiere === 'string' ? matiere : undefined,
      chapitre: typeof chapitre === 'string' ? chapitre : undefined,
      preferredLayout: layoutChoice,
    });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    res.json({
      diagram,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, 'Erreur lors de la génération du schéma en couleur.');
  }
});

app.post('/api/vip/thesis-support', async (req, res) => {
  const { mode, sujet, niveau } = req.body ?? {};
  if ((mode !== 'memoire' && mode !== 'soutenance') || typeof sujet !== 'string' || !sujet.trim()) {
    res.status(400).json({ error: 'Sujet et mode (memoire ou soutenance) requis.' });
    return;
  }

  try {
    const { user } = await resolveRequestUser(req);
    if (!hasVipAccess(user.role, user.tier)) {
      res.status(403).json({
        error: "Cette fonctionnalité d'aide Mémoire, Thèse et Soutenance est réservée à l'offre VIP Doctorat.",
      });
      return;
    }
    const content = await generateVipThesisSupport({
      mode,
      sujet: sujet.trim(),
      niveau: typeof niveau === 'string' && niveau ? niveau : 'Doctorat',
    });
    res.json({ content });
  } catch (err) {
    sendQuotaAwareError(res, err, "Erreur lors de la génération de l'accompagnement VIP.");
  }
});

// --- PUBMED & PROGRESSION ---

app.get('/api/pubmed/search', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  const retmax = Number(req.query.retmax) || 6;
  if (!q.trim()) {
    res.status(400).json({ error: 'Veuillez saisir des mots-clés de recherche scientifique.' });
    return;
  }

  try {
    const articles = await searchPubMed(q, retmax);
    res.json({ articles });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la requête PubMed.';
    res.status(502).json({ error: message });
  }
});

app.get('/api/progression', async (_req, res) => {
  try {
    const entries = await loadProgression();
    res.json({ entries });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Impossible de lire progression_etudiant.json.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/progression', async (req, res) => {
  const { niveau, matiere, chapitre, score, total } = req.body ?? {};
  if (
    typeof niveau !== 'string' ||
    typeof matiere !== 'string' ||
    typeof chapitre !== 'string' ||
    typeof score !== 'number' ||
    typeof total !== 'number' ||
    total <= 0
  ) {
    res.status(400).json({ error: "Données d'évaluation invalides." });
    return;
  }

  try {
    const entry = formatEvaluationEntry({ niveau, matiere, chapitre, score, total });
    const entries = await saveProgressionEntry(entry);
    res.status(201).json({ entry, entries });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible d'enregistrer le score.";
    res.status(500).json({ error: message });
  }
});

app.delete('/api/progression', async (_req, res) => {
  try {
    await clearProgression();
    res.json({ entries: [] });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible de réinitialiser l'historique.";
    res.status(500).json({ error: message });
  }
});

app.get('/api/study-plan', async (_req, res) => {
  try {
    const state = await loadStudyPlanState();
    res.json(state);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible de charger le plan d'action.";
    res.status(500).json({ error: message });
  }
});

app.post('/api/generate-action-plan', async (req, res) => {
  const { niveau, matiere, chapitre, horizonJours, minutesParJour, objectif } = req.body ?? {};
  if (!niveau || !matiere || !chapitre || !objectif) {
    res.status(400).json({ error: 'Paramètres niveau, matiere, chapitre et objectif requis.' });
    return;
  }

  try {
    const { user, identityKey } = await checkAiAccessOrThrow(req, { niveau, matiere, chapitre });
    const generated = await generateActionPlan({
      niveau,
      matiere,
      chapitre,
      horizonJours: Number(horizonJours) || 7,
      minutesParJour: Number(minutesParJour) || 45,
      objectif,
    });
    let aiUsedToday = user.aiUsedToday;
    if (!hasUnlimitedAccess(user.role, user.tier)) {
      aiUsedToday = await incrementAiUsageToday(identityKey);
    }
    const plan = {
      id: `plan_${Date.now()}`,
      createdAt: formatTimestamp(),
      niveau,
      matiere,
      chapitre,
      horizonJours: Number(horizonJours) || 7,
      minutesParJour: Number(minutesParJour) || 45,
      objectif,
      diagnostic: generated.diagnostic,
      conseilsMethodo: generated.conseilsMethodo,
      etapes: generated.etapes,
      completedDays: [],
    };
    const state = await saveActionPlan(plan);
    res.status(201).json({
      ...state,
      aiUsedToday,
      aiDailyLimit: hasUnlimitedAccess(user.role, user.tier) ? null : FREE_AI_DAILY_LIMIT,
    });
  } catch (err) {
    sendQuotaAwareError(res, err, "Erreur lors de la génération du plan d'action.");
  }
});

app.post('/api/study-plan/toggle-day', async (req, res) => {
  const { jour } = req.body ?? {};
  if (typeof jour !== 'number' || jour < 1) {
    res.status(400).json({ error: 'Numéro de jour invalide.' });
    return;
  }
  try {
    const state = await togglePlanDay(jour);
    res.json(state);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Impossible de mettre à jour le jour.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/study-plan/complete-today', async (req, res) => {
  const { dateKey, niveau, matiere, chapitre } = req.body ?? {};
  if (!dateKey || !niveau || !matiere || !chapitre) {
    res.status(400).json({ error: 'Paramètres du programme du jour requis.' });
    return;
  }
  try {
    const state = await markDailyCourseCompleted({
      dateKey,
      niveau,
      matiere,
      chapitre,
      completedAt: formatTimestamp(),
    });
    res.json(state);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Impossible de valider la séance du jour.';
    res.status(500).json({ error: message });
  }
});

app.delete('/api/study-plan/plan', async (_req, res) => {
  try {
    const state = await clearActionPlan();
    res.json(state);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Impossible de supprimer le plan d'action.";
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith('index.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (
        req.path.startsWith('/assets/') ||
        /\.(js|mjs|css|map|png|jpg|jpeg|svg|ico|webp|woff|woff2|json|webmanifest)$/i.test(
          req.path
        )
      ) {
        res.status(404).end();
        return;
      }
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`BioMentor Académie listening on http://localhost:${PORT}`);
  });
}

startServer();
