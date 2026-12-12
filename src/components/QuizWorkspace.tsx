import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  XCircle,
} from 'lucide-react';
import { LockedChapterCard } from './LockedChapterCard';
import { AiPendingNotice } from './AiPendingNotice';
import {
  gradeQuiz,
  type GradedQuiz,
  type ProgressionEntry,
  type QuizQuestion,
} from '../utils/academie';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';

interface QuizWorkspaceProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  onScoreSaved: (entries: ProgressionEntry[]) => void;
  isLocked: boolean;
  unlockCode: string;
  authToken: string;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
}

export function QuizWorkspace({
  niveau,
  matiere,
  chapitre,
  onScoreSaved,
  isLocked,
  unlockCode,
  authToken,
  onAiQuotaUpdate,
  onOpenUnlockModal,
  onGoToSubscriptions,
}: QuizWorkspaceProps) {
  const [nbQuestions, setNbQuestions] = useState<number>(5);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [graded, setGraded] = useState<GradedQuiz | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [niveau, matiere, chapitre]);

  const handleStartQuiz = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setRetryStatus(null);
    setValidationError(null);
    setGraded(null);
    setSavedNotice(null);
    setAnswers({});
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }
      if (unlockCode) {
        headers['x-unlock-code'] = unlockCode;
      }

      const data = await fetchJsonWith503Retry<{
        questions?: QuizQuestion[];
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/generate-quiz', {
            method: 'POST',
            headers,
            body: JSON.stringify({ niveau, matiere, chapitre, nbQuestions }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: 'Impossible de générer le quiz.',
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.questions) {
        throw new Error('Impossible de générer le quiz.');
      }
      setQuestions(data.questions);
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

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questions) return;

    const evaluation = gradeQuiz(questions, answers);
    if (!evaluation.valid || !evaluation.graded) {
      const nums = evaluation.missingIndices.map((idx) => `Q${idx + 1}`).join(', ');
      setValidationError(
        `Veuillez répondre à toutes les questions avant de valider (manquantes : ${nums}).`
      );
      return;
    }

    setValidationError(null);
    setGraded(evaluation.graded);

    setSaving(true);
    try {
      const res = await fetch('/api/progression', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niveau,
          matiere,
          chapitre,
          score: evaluation.graded.score,
          total: evaluation.graded.total,
        }),
      });
      const payload = (await res.json()) as {
        entries?: ProgressionEntry[];
        error?: string;
      };
      if (!res.ok || !payload.entries) {
        throw new Error(payload.error || 'Sauvegarde de la note impossible.');
      }
      onScoreSaved(payload.entries);
      setSavedNotice('Note enregistrée dans votre tableau de bord.');
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : "Erreur lors de l'enregistrement de la note.",
        isBusy503: false,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section aria-labelledby="quiz-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-slate-500">
            <span>{niveau}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{matiere}</span>
          </p>
          <h1 id="quiz-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Évaluation : {chapitre}
          </h1>
        </div>

        {!isLocked && (
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2">
              <label htmlFor="quiz-count" className="text-xs font-medium text-slate-700 whitespace-nowrap">
                Nombre de questions
              </label>
              <input
                id="quiz-count"
                type="range"
                min={3}
                max={10}
                value={nbQuestions}
                onChange={(e) => setNbQuestions(Number(e.target.value))}
                className="w-24 accent-teal-700 cursor-pointer"
              />
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums w-6 text-right">
                {nbQuestions}
              </span>
            </div>

            {questions && (
              <button
                type="button"
                onClick={handleStartQuiz}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Démarrer un nouveau Quiz</span>
              </button>
            )}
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
                  onClick={handleStartQuiz}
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
              fallbackLabel={`Préparation de ${nbQuestions} questions QCM pour ${chapitre}...`}
            />
          )}

          {!loading && !questions && (
            <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Évaluez vos connaissances sur ce chapitre
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                Sélectionnez entre 3 et 10 questions puis lancez le questionnaire. Votre note et le détail par chapitre seront automatiquement sauvegardés dans votre tableau de bord académique.
              </p>
              <button
                type="button"
                onClick={handleStartQuiz}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>{error ? 'Réessayer le Quiz' : `Générer ${nbQuestions} questions`}</span>
              </button>
            </div>
          )}

          {!loading && questions && (
            <form onSubmit={handleSubmitQuiz} className="space-y-5">
              {graded && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">Résultat de l&apos;évaluation</p>
                    <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                      {graded.score} / {graded.total}
                      <span className="ml-2 text-lg font-medium text-teal-700">
                        ({graded.pourcentage}%)
                      </span>
                    </p>
                  </div>
                  <div className="text-sm text-slate-700">
                    {saving ? 'Enregistrement en cours...' : savedNotice}
                  </div>
                </div>
              )}

              {validationError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
                >
                  <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </div>
              )}

              {questions.map((q, qIdx) => {
                const result = graded?.results[qIdx];
                return (
                  <fieldset
                    key={qIdx}
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                  >
                    <legend className="text-base font-semibold text-slate-900 px-1">
                      Question {qIdx + 1} sur {questions.length}
                    </legend>
                    <p className="text-[15px] text-slate-800 leading-relaxed">{q.question}</p>

                    <div className="space-y-2">
                      {q.options.map((option, oIdx) => {
                        const inputId = `quiz-q${qIdx}-opt${oIdx}`;
                        const checked = answers[qIdx] === option;
                        return (
                          <label
                            key={oIdx}
                            htmlFor={inputId}
                            className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm cursor-pointer transition-colors ${
                              checked
                                ? 'border-teal-600 bg-teal-50/60 text-slate-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            } ${graded ? 'cursor-default' : ''}`}
                          >
                            <input
                              id={inputId}
                              type="radio"
                              name={`question-${qIdx}`}
                              value={option}
                              checked={checked}
                              disabled={Boolean(graded)}
                              onChange={() => {
                                setAnswers((prev) => ({ ...prev, [qIdx]: option }));
                                if (validationError) setValidationError(null);
                              }}
                              className="mt-0.5 h-4 w-4 accent-teal-700"
                            />
                            <span className="leading-snug">{option}</span>
                          </label>
                        );
                      })}
                    </div>

                    {result && (
                      <div
                        className={`rounded-lg border p-4 space-y-1.5 text-sm ${
                          result.isCorrect
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                            : 'border-rose-200 bg-rose-50 text-rose-950'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold">
                          {result.isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                              <span>Correct — {result.correctOption}</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4 text-rose-700 shrink-0" aria-hidden="true" />
                              <span>Faux — Réponse attendue : {result.correctOption}</span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          <span className="font-medium">Explication :</span> {result.explication}
                        </p>
                      </div>
                    )}
                  </fieldset>
                );
              })}

              {!graded && (
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Valider et enregistrer ma note</span>
                  </button>
                </div>
              )}
            </form>
          )}
        </>
      )}
    </section>
  );
}
