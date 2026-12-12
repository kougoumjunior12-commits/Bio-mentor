import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Download,
  FlaskConical,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { LockedChapterCard } from './LockedChapterCard';
import { MarkdownView } from './MarkdownView';
import { AiPendingNotice } from './AiPendingNotice';
import { generateAcademicPdf } from '../utils/pdfExport';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';

interface ExerciseData {
  enonce: string;
  correction: string;
}

interface ExerciseWorkspaceProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  exercise: ExerciseData | null;
  onExerciseGenerated: (data: ExerciseData) => void;
  isLocked: boolean;
  unlockCode: string;
  authToken: string;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
}

export function ExerciseWorkspace({
  niveau,
  matiere,
  chapitre,
  exercise,
  onExerciseGenerated,
  isLocked,
  unlockCode,
  authToken,
  onAiQuotaUpdate,
  onOpenUnlockModal,
  onGoToSubscriptions,
}: ExerciseWorkspaceProps) {
  const [loading, setLoading] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [error, setError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);
  const [showCorrection, setShowCorrection] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [niveau, matiere, chapitre]);

  const handleGenerateExercise = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setRetryStatus(null);
    setShowCorrection(false);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }
      if (unlockCode) {
        headers['x-unlock-code'] = unlockCode;
      }

      const data = await fetchJsonWith503Retry<{
        enonce?: string;
        correction?: string;
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/generate-exercise', {
            method: 'POST',
            headers,
            body: JSON.stringify({ niveau, matiere, chapitre }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "Impossible de générer l'exercice de TD.",
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.enonce || !data.correction) {
        throw new Error("Impossible de générer l'exercice de TD.");
      }
      onExerciseGenerated({ enonce: data.enonce, correction: data.correction });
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
        setLoading(false);
        setRetryStatus(null);
      }
    }
  };

  const handleExportPdf = () => {
    if (!exercise) return;
    const combinedMarkdown = `${exercise.enonce}\n\n---\n\n## Correction détaillée\n\n${exercise.correction}`;
    generateAcademicPdf({
      prefix: 'TD',
      titre: `TD Corrigé : ${chapitre}`,
      sousTitre: `${niveau} - ${matiere}`,
      chapitre,
      contenuMarkdown: combinedMarkdown,
    });
  };

  return (
    <section aria-labelledby="td-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-slate-500">
            <span>{niveau}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{matiere}</span>
          </p>
          <h1 id="td-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            TD &amp; Cas expérimental : {chapitre}
          </h1>
        </div>

        {!isLocked && exercise && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleGenerateExercise}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Nouveau TD corrigé</span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Télécharger le TD et corrigé (PDF)</span>
            </button>
          </div>
        )}
      </div>

      {isLocked ? (
        <LockedChapterCard
          niveau={niveau}
          matiere={matiere}
          chapitre={chapitre}
          onOpenUnlockModal={onOpenUnlockModal}
          onGoToSubscriptions={onGoToSubscriptions}
        />
      ) : (
        <>
          {error && !loading && (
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
              {error.isBusy503 ? (
                <button
                  type="button"
                  onClick={handleGenerateExercise}
                  className="text-xs font-bold text-amber-950 underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Réessayer
                </button>
              ) : error.status === 403 ? (
                <button
                  type="button"
                  onClick={onGoToSubscriptions}
                  className="text-xs font-bold text-amber-900 underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Passer Premium
                </button>
              ) : null}
            </div>
          )}

          {loading && (
            <AiPendingNotice
              status={retryStatus}
              fallbackLabel="Création de l'énoncé expérimental et du corrigé détaillé..."
            />
          )}

          {!loading && !exercise && (
            <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Entraînement sur données expérimentales
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                Générez une étude de cas chiffrée ou un protocole de laboratoire adapté au niveau {niveau}, comprenant des questions progressives et un corrigé masquable pour vous exercer en autonomie.
              </p>
              <button
                type="button"
                onClick={handleGenerateExercise}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
              >
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <span>{error ? 'Réessayer la génération' : "Créer l'exercice de TD"}</span>
              </button>
            </div>
          )}

          {!loading && exercise && (
            <div className="space-y-5">
              <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-200 pb-3">
                  Énoncé et données expérimentales
                </h2>
                <MarkdownView content={exercise.enonce} />
              </article>

              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  aria-expanded={showCorrection}
                  onClick={() => setShowCorrection((prev) => !prev)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>Corrigé détaillé</span>
                  {showCorrection ? (
                    <ChevronUp className="h-5 w-5 text-slate-500" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-500" aria-hidden="true" />
                  )}
                </button>

                {showCorrection && (
                  <div className="border-t border-slate-200 px-6 py-6 bg-slate-50/50">
                    <MarkdownView content={exercise.correction} />
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
