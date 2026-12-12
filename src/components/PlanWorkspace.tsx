import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Crown,
  Download,
  FlaskConical,
  Globe,
  Loader2,
  Lock,
  PlusCircle,
} from 'lucide-react';
import {
  computeDailyStreak,
  computePlanProgress,
  formatActionPlanToMarkdown,
  getDailyRecommendation,
  type ActionPlan,
  type DailyCompletionRecord,
} from '../utils/dailyPlan';
import { generateAcademicPdf } from '../utils/pdfExport';
import { AiPendingNotice } from './AiPendingNotice';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';

interface PlanWorkspaceProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  plan: ActionPlan | null;
  dailyCompletions: DailyCompletionRecord[];
  loadingState: boolean;
  onPlanStateUpdate: (next: {
    plan: ActionPlan | null;
    dailyCompletions: DailyCompletionRecord[];
  }) => void;
  onOpenDailyCourse: (target: { matiere: string; chapitre: string }) => void;
  onOpenDailyExercise: (target: { matiere: string; chapitre: string }) => void;
  onOpenPubMedSearch: (query: string) => void;
  unlockCode: string;
  authToken: string;
  isCurrentChapterLocked: boolean;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
  onOpenVipWorkspace: () => void;
}

const OBJECTIVES = [
  'Maîtrise complète du chapitre et préparation aux examens',
  'Rattrapage ciblé et consolidation des bases',
  'Approfondissement recherche et analyse de littérature',
];

export function PlanWorkspace({
  niveau,
  matiere,
  chapitre,
  plan,
  dailyCompletions,
  loadingState,
  onPlanStateUpdate,
  onOpenDailyCourse,
  onOpenDailyExercise,
  onOpenPubMedSearch,
  unlockCode,
  authToken,
  isCurrentChapterLocked,
  onAiQuotaUpdate,
  onOpenUnlockModal,
  onGoToSubscriptions,
  onOpenVipWorkspace,
}: PlanWorkspaceProps) {
  const [horizonJours, setHorizonJours] = useState<number>(7);
  const [minutesParJour, setMinutesParJour] = useState<number>(45);
  const [objectif, setObjectif] = useState<string>(OBJECTIVES[0]);
  const [generating, setGenerating] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [completingToday, setCompletingToday] = useState(false);
  const [togglingDay, setTogglingDay] = useState<number | null>(null);
  const [error, setError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [niveau, matiere, chapitre]);

  const daily = getDailyRecommendation(niveau);
  const isTodayDone = dailyCompletions.some(
    (c) => c.dateKey === daily.dateKey && c.niveau === niveau
  );
  const streak = computeDailyStreak(dailyCompletions);
  const planProgress = plan ? computePlanProgress(plan) : null;

  const handleCompleteToday = async () => {
    setCompletingToday(true);
    setError(null);
    try {
      const res = await fetch('/api/study-plan/complete-today', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dateKey: daily.dateKey,
          niveau: daily.niveau,
          matiere: daily.matiere,
          chapitre: daily.chapitre,
        }),
      });
      const data = (await res.json()) as {
        plan?: ActionPlan | null;
        dailyCompletions?: DailyCompletionRecord[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Impossible de valider la séance du jour.');
      }
      onPlanStateUpdate({
        plan: data.plan ?? plan,
        dailyCompletions: data.dailyCompletions ?? dailyCompletions,
      });
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503: false,
      });
    } finally {
      setCompletingToday(false);
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setGenerating(true);
    setError(null);
    setRetryStatus(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }
      if (unlockCode) {
        headers['x-unlock-code'] = unlockCode;
      }
      const data = await fetchJsonWith503Retry<{
        plan?: ActionPlan | null;
        dailyCompletions?: DailyCompletionRecord[];
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/generate-action-plan', {
            method: 'POST',
            headers,
            body: JSON.stringify({
              niveau,
              matiere,
              chapitre,
              horizonJours,
              minutesParJour,
              objectif,
            }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "Impossible de générer le plan d'action.",
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.plan) {
        throw new Error("Impossible de générer le plan d'action.");
      }
      onPlanStateUpdate({
        plan: data.plan,
        dailyCompletions: data.dailyCompletions ?? dailyCompletions,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const isBusy503 = err instanceof AiQuotaOrBusyError && err.isBusy503;
      const status = err instanceof AiQuotaOrBusyError ? err.status : undefined;
      setError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503,
        status,
      });
    } finally {
      if (abortRef.current === controller) {
        setGenerating(false);
        setRetryStatus(null);
      }
    }
  };

  const handleToggleDay = async (jour: number) => {
    setTogglingDay(jour);
    setError(null);
    try {
      const res = await fetch('/api/study-plan/toggle-day', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jour }),
      });
      const data = (await res.json()) as {
        plan?: ActionPlan | null;
        dailyCompletions?: DailyCompletionRecord[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Mise à jour impossible.');
      }
      onPlanStateUpdate({
        plan: data.plan ?? null,
        dailyCompletions: data.dailyCompletions ?? dailyCompletions,
      });
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503: false,
      });
    } finally {
      setTogglingDay(null);
    }
  };

  const handleResetPlan = async () => {
    setError(null);
    const res = await fetch('/api/study-plan/plan', { method: 'DELETE' });
    if (res.ok) {
      const data = (await res.json()) as {
        plan?: ActionPlan | null;
        dailyCompletions?: DailyCompletionRecord[];
      };
      onPlanStateUpdate({
        plan: data.plan ?? null,
        dailyCompletions: data.dailyCompletions ?? dailyCompletions,
      });
    }
  };

  const handleExportPlanPdf = () => {
    if (!plan) return;
    generateAcademicPdf({
      prefix: 'Plan',
      titre: `Plan d'action : ${plan.chapitre}`,
      sousTitre: `${plan.niveau} - ${plan.matiere} (${plan.horizonJours} jours)`,
      chapitre: plan.chapitre,
      contenuMarkdown: formatActionPlanToMarkdown(plan),
    });
  };

  return (
    <section aria-labelledby="plan-heading" className="space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            <span>{daily.formattedDate}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span className="font-mono tabular-nums">
              Série quotidienne : {streak} jour(s)
            </span>
          </p>
          <h1 id="plan-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Programme du jour &amp; Plan d&apos;action
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenVipWorkspace}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Crown className="h-4 w-4 text-amber-600" aria-hidden="true" />
          <span>Espace Mémoire &amp; Soutenance (VIP)</span>
        </button>
      </div>

      {error && !generating && (
        <div
          role="alert"
          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
            error.isBusy503
              ? 'border-amber-200 bg-amber-50 text-amber-950'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className={`h-5 w-5 shrink-0 mt-0.5 ${
                error.isBusy503 ? 'text-amber-700' : 'text-rose-600'
              }`}
              aria-hidden="true"
            />
            <p>{error.message}</p>
          </div>
          {!error.isBusy503 && error.status === 403 && (
            <button
              type="button"
              onClick={onGoToSubscriptions}
              className="text-xs font-bold text-amber-900 underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Passer Premium
            </button>
          )}
        </div>
      )}

      {generating && (
        <AiPendingNotice
          status={retryStatus}
          fallbackLabel="Élaboration de ton plan d'action détaillé jour par jour..."
        />
      )}

      {/* Programme du jour automatique */}
      <section
        aria-labelledby="daily-course-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-medium text-teal-800">
              <span>Cours quotidien recommandé</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>{daily.niveau}</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span className="font-mono tabular-nums">
                Module {daily.dayIndex}/{daily.totalChaptersInLevel}
              </span>
            </p>
            <h2 id="daily-course-heading" className="text-xl font-semibold text-slate-900">
              {daily.chapitre}
            </h2>
            <p className="text-sm text-slate-600">
              Matière : <span className="font-medium text-slate-800">{daily.matiere}</span>
            </p>
          </div>

          <button
            type="button"
            disabled={isTodayDone || completingToday}
            onClick={handleCompleteToday}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isTodayDone
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 cursor-default'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2
              className={`h-4 w-4 ${isTodayDone ? 'text-emerald-700' : 'text-slate-500'}`}
              aria-hidden="true"
            />
            <span>{isTodayDone ? "Séance d'aujourd'hui validée" : "Valider la séance du jour"}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              onOpenDailyCourse({ matiere: daily.matiere, chapitre: daily.chapitre })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Ouvrir le cours du jour</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenDailyExercise({ matiere: daily.matiere, chapitre: daily.chapitre })
            }
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FlaskConical className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Faire l&apos;exercice du jour</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPubMedSearch(daily.chapitre.split('(')[0].trim())}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Rechercher sur PubMed</span>
          </button>
        </div>
      </section>

      {/* Plan d'action détaillé */}
      {loadingState ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
          Chargement de votre plan d&apos;action...
        </div>
      ) : !plan ? (
        <form
          onSubmit={handleGeneratePlan}
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-slate-900">
                Créer un plan d&apos;action détaillé jour par jour
              </h2>
              {isCurrentChapterLocked && (
                <button
                  type="button"
                  onClick={onGoToSubscriptions}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chapitre Premium</span>
                </button>
              )}
            </div>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              Planifiez vos séances sur le chapitre sélectionné (<span className="font-medium text-slate-800">{chapitre}</span>) en combinant lectures de cours, exercices dirigés, recherches PubMed et quiz de validation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="plan-horizon" className="block text-sm font-medium text-slate-800">
                Durée du plan
              </label>
              <select
                id="plan-horizon"
                value={horizonJours}
                onChange={(e) => setHorizonJours(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              >
                <option value={3}>3 jours (Express)</option>
                <option value={5}>5 jours (Semaine)</option>
                <option value={7}>7 jours (Module complet)</option>
                <option value={10}>10 jours (Approfondi)</option>
                <option value={14}>14 jours (Préparation examen)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="plan-minutes" className="block text-sm font-medium text-slate-800">
                Rythme quotidien
              </label>
              <select
                id="plan-minutes"
                value={minutesParJour}
                onChange={(e) => setMinutesParJour(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              >
                <option value={30}>30 min / jour</option>
                <option value={45}>45 min / jour</option>
                <option value={60}>1 h / jour</option>
                <option value={90}>1 h 30 / jour</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="plan-objectif" className="block text-sm font-medium text-slate-800">
                Objectif prioritaire
              </label>
              <select
                id="plan-objectif"
                value={objectif}
                onChange={(e) => setObjectif(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              >
                {OBJECTIVES.map((obj) => (
                  <option key={obj} value={obj}>
                    {obj}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            {isCurrentChapterLocked ? (
              <button
                type="button"
                onClick={onOpenUnlockModal}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>🔓 Débloquer Premium</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={generating}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {generating ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {generating
                    ? "En train d'écrire..."
                    : "Générer le plan d'action détaillé"}
                </span>
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  <span>{plan.niveau}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>{plan.matiere}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">
                    {plan.horizonJours} jours · {plan.minutesParJour} min/j
                  </span>
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Plan d&apos;action : {plan.chapitre}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleExportPlanPdf}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Exporter en PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetPlan}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Nouveau plan</span>
                </button>
              </div>
            </div>

            {planProgress && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">Avancement du programme</span>
                  <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                    {planProgress.completedCount} / {planProgress.totalCount} jours ({planProgress.percentage.toFixed(1)} %)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-700 transition-all duration-300"
                    style={{ width: `${planProgress.percentage}%` }}
                  />
                </div>
              </div>
            )}

            <p className="text-sm text-slate-700 leading-relaxed">{plan.diagnostic}</p>

            {plan.conseilsMethodo.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">Méthodologie recommandée</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                  {plan.conseilsMethodo.map((conseil, idx) => (
                    <li key={idx}>{conseil}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {plan.etapes.map((step) => {
              const checked = plan.completedDays.includes(step.jour);
              const checkboxId = `plan-day-${step.jour}`;
              return (
                <article
                  key={step.jour}
                  className={`rounded-xl border bg-white p-5 sm:p-6 transition-colors ${
                    checked ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
                    <label
                      htmlFor={checkboxId}
                      className="flex items-start gap-3 cursor-pointer select-none"
                    >
                      <input
                        id={checkboxId}
                        type="checkbox"
                        checked={checked}
                        disabled={togglingDay === step.jour}
                        onChange={() => handleToggleDay(step.jour)}
                        className="mt-1 h-4 w-4 rounded accent-teal-700 cursor-pointer"
                      />
                      <div>
                        <div className="text-xs font-mono text-slate-500 tabular-nums">
                          Jour {step.jour} · {step.dureeMinutes} min
                          {checked ? ' · Terminé' : ''}
                        </div>
                        <h3 className="text-base font-semibold text-slate-900 mt-0.5">
                          {step.titre}
                        </h3>
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 pt-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Cours magistral</p>
                      <p className="text-slate-800 mt-0.5 leading-relaxed">{step.objectifCours}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Exercice / TD pratique</p>
                      <p className="text-slate-800 mt-0.5 leading-relaxed">{step.exercicePratique}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Validation Quiz</p>
                      <p className="text-slate-800 mt-0.5 leading-relaxed">{step.validationQuiz}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Recherche PubMed</p>
                      <button
                        type="button"
                        onClick={() => onOpenPubMedSearch(step.recherchePubMed)}
                        className="mt-0.5 inline-flex items-center gap-1.5 text-left text-teal-800 font-medium hover:underline cursor-pointer"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{step.recherchePubMed}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
