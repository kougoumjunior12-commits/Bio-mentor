import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Loader2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { getMatieres, getNiveaux } from '../data/curriculum';
import type { YearlyExam } from '../data/exams';
import { getExamsForYear, isExamLocked } from '../utils/exams';
import type { SubscriptionTier, UserRole } from '../utils/accessControl';
import { generateAcademicPdf } from '../utils/pdfExport';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';
import { MarkdownView } from './MarkdownView';
import { AiPendingNotice } from './AiPendingNotice';

interface ExamensWorkspaceProps {
  selectedYear: string;
  onSelectYear: (niveau: string) => void;
  completedExams: string[];
  onToggleCompletedExam: (examId: string) => void;
  role: UserRole;
  tier: SubscriptionTier;
  unlockCode: string;
  authToken: string;
  aiRemaining: number | null;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
}

export function ExamensWorkspace({
  selectedYear,
  onSelectYear,
  completedExams,
  onToggleCompletedExam,
  role,
  tier,
  unlockCode,
  authToken,
  aiRemaining,
  onAiQuotaUpdate,
  onOpenUnlockModal,
  onGoToSubscriptions,
}: ExamensWorkspaceProps) {
  const allYears = useMemo(() => getNiveaux(), []);
  const activeYear = allYears.includes(selectedYear) ? selectedYear : allYears[0];

  const [customExamsByYear, setCustomExamsByYear] = useState<Record<string, YearlyExam[]>>({});
  const examsForYear = useMemo(() => {
    const builtIn = getExamsForYear(activeYear);
    const custom = customExamsByYear[activeYear] ?? [];
    return [...builtIn, ...custom];
  }, [activeYear, customExamsByYear]);

  const [selectedExamId, setSelectedExamId] = useState<string>(() => examsForYear[0]?.id ?? '');
  const [showCorrection, setShowCorrection] = useState(false);

  const [generating, setGenerating] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [genError, setGenError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setSelectedExamId(examsForYear[0]?.id ?? '');
    setShowCorrection(false);
    setGenError(null);
  }, [activeYear]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const currentExam =
    examsForYear.find((item) => item.id === selectedExamId) ?? examsForYear[0] ?? null;

  const currentLocked = currentExam
    ? currentExam.id.startsWith('ai-exam-')
      ? false
      : isExamLocked({
          examId: currentExam.id,
          niveau: activeYear,
          role,
          tier,
        })
    : false;

  const isCompleted = currentExam ? completedExams.includes(currentExam.id) : false;

  const buildHeaders = () => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (authToken) {
      headers.Authorization = `Bearer ${authToken}`;
    }
    if (unlockCode) {
      headers['x-unlock-code'] = unlockCode;
    }
    return headers;
  };

  const handleGenerateAiExam = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setGenerating(true);
    setGenError(null);
    setRetryStatus(null);
    try {
      const topics = getMatieres(activeYear);
      const data = await fetchJsonWith503Retry<{
        title?: string;
        enonceMarkdown?: string;
        correctionMarkdown?: string;
        error?: string;
      }>(
        (signal) =>
          fetch('/api/generate-exam', {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify({
              niveau: activeYear,
              sessionKind: 'Sujet inédit généré (IA)',
              topics,
            }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "Impossible de générer un nouveau sujet d'examen.",
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.title || !data.enonceMarkdown || !data.correctionMarkdown) {
        throw new Error("Le sujet d'examen généré est incomplet.");
      }

      const newExam: YearlyExam = {
        id: `ai-exam-${Date.now()}`,
        niveau: activeYear,
        title: data.title,
        sessionKind: 'Synthèse Annuelle',
        durationMinutes: 150,
        totalPoints: 20,
        topicsCovered: topics,
        enonceMarkdown: data.enonceMarkdown,
        correctionMarkdown: data.correctionMarkdown,
      };

      setCustomExamsByYear((prev) => ({
        ...prev,
        [activeYear]: [...(prev[activeYear] ?? []), newExam],
      }));
      setSelectedExamId(newExam.id);
      setShowCorrection(false);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const isBusy503 = err instanceof AiQuotaOrBusyError && err.isBusy503;
      const status = err instanceof AiQuotaOrBusyError ? err.status : undefined;
      setGenError({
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

  const handleExportExamPdf = () => {
    if (!currentExam) return;
    const markdown = showCorrection
      ? `${currentExam.enonceMarkdown}\n\n---\n\n${currentExam.correctionMarkdown}`
      : currentExam.enonceMarkdown;

    generateAcademicPdf({
      prefix: 'Examen',
      titre: currentExam.title,
      sousTitre: `${currentExam.niveau} · ${currentExam.sessionKind} · Barème /${currentExam.totalPoints}`,
      chapitre: currentExam.title,
      contenuMarkdown: markdown,
    });
  };

  return (
    <section aria-labelledby="examens-heading" className="space-y-6">
      {/* En-tête */}
      <div className="border-b border-slate-200 pb-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-teal-800">
            Épreuves complètes notées /20 · Lycée, Licence, Master, Doctorat &amp; Chercheur
          </p>
          <h1
            id="examens-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Examens Officiels &amp; Annales par Année
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Entraînez-vous dans les conditions réelles avec sujets progressifs, tableaux expérimentaux et corrigés détaillés barème point par point.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateAiExam}
          disabled={generating}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {generating ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{generating ? 'Création du sujet...' : 'Nouveau sujet inédit (IA)'}</span>
        </button>
      </div>

      {/* Sélecteur d'année */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les examens par année">
        {allYears.map((yr) => {
          const active = yr === activeYear;
          return (
            <button
              key={yr}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectYear(yr)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {yr}
            </button>
          );
        })}
      </div>

      {/* Liste des examens disponibles pour cette année */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {examsForYear.map((exam, index) => {
          const selected = currentExam?.id === exam.id;
          const locked = !exam.id.startsWith('ai-exam-') && isExamLocked({
            examId: exam.id,
            niveau: activeYear,
            role,
            tier,
          });
          const done = completedExams.includes(exam.id);

          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => {
                setSelectedExamId(exam.id);
                setShowCorrection(false);
              }}
              className={`text-left rounded-xl border p-4 transition-colors cursor-pointer space-y-2 ${
                selected
                  ? 'border-teal-700 bg-teal-50/70'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-teal-800">
                  Épreuve {index + 1} · {exam.sessionKind}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium shrink-0">
                  {locked ? (
                    <span className="inline-flex items-center gap-1 text-amber-800">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Premium
                    </span>
                  ) : done ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Réussi
                    </span>
                  ) : (
                    <span className="text-slate-500">/{exam.totalPoints} pts</span>
                  )}
                </span>
              </div>

              <h2 className="text-base font-bold text-slate-900">{exam.title}</h2>
              <p className="text-xs text-slate-600 line-clamp-2">
                {exam.topicsCovered.join(' · ')}
              </p>
            </button>
          );
        })}
      </div>

      {generating && (
        <AiPendingNotice
          status={retryStatus}
          fallbackLabel={`Rédaction d'un examen complet de niveau ${activeYear} sur 20 points avec son corrigé détaillé...`}
        />
      )}

      {genError && !generating && (
        <div
          role="alert"
          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
            genError.isBusy503
              ? 'border-amber-200 bg-amber-50 text-amber-950'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{genError.message}</span>
          </div>
          {genError.status === 403 && aiRemaining !== null && (
            <button
              type="button"
              onClick={onGoToSubscriptions}
              className="text-xs font-bold underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Passer Premium
            </button>
          )}
        </div>
      )}

      {/* Sujet sélectionné */}
      {currentExam && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                <FileSpreadsheet className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>{currentExam.niveau}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {currentExam.durationMinutes} min
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Barème /{currentExam.totalPoints}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">{currentExam.title}</h3>
            </div>

            {!currentLocked && (
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleCompletedExam(currentExam.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 ${isCompleted ? 'text-emerald-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span>{isCompleted ? 'Examen validé' : 'Marquer réussi'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCorrection((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {showCorrection ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {showCorrection ? 'Masquer le corrigé' : 'Afficher le corrigé détaillé'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleExportExamPdf}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>PDF</span>
                </button>
              </div>
            )}
          </div>

          {currentLocked ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-6 sm:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-900 shrink-0">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-lg font-bold text-slate-900">
                    Épreuve de synthèse réservée aux membres Premium
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                    La première épreuve de chaque année est en accès libre. Débloquez l&apos;accès Premium avec votre code WhatsApp (ou via l&apos;espace abonnement) pour accéder à tous les examens annuels et leurs corrigés complets.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenUnlockModal}
                  className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  🔓 Débloquer Premium
                </button>
                <button
                  type="button"
                  onClick={onGoToSubscriptions}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Voir les offres
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <MarkdownView content={currentExam.enonceMarkdown} />
              </article>

              {showCorrection && (
                <article
                  aria-label="Corrigé officiel détaillé"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8"
                >
                  <MarkdownView content={currentExam.correctionMarkdown} />
                </article>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
