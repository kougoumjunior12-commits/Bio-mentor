import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  Layers,
  Loader2,
  MessageSquare,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { LockedChapterCard } from './LockedChapterCard';
import { MarkdownView } from './MarkdownView';
import { AiPendingNotice } from './AiPendingNotice';
import { BiologyDiagramView } from './BiologyDiagramView';
import { generateAcademicPdf } from '../utils/pdfExport';
import { getBuiltInCourse } from '../utils/courseLibrary';
import { getDiagramsForChapter } from '../data/diagrams';
import type { BiologyDiagramSpec, DiagramLayout } from '../utils/diagrams';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';

interface CourseWorkspaceProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  courseContent: string | null;
  onCourseGenerated: (content: string) => void;
  aiDiagrams?: BiologyDiagramSpec[];
  onDiagramGenerated?: (diagram: BiologyDiagramSpec) => void;
  isMastered?: boolean;
  onToggleMastered?: () => void;
  isLocked: boolean;
  unlockCode: string;
  authToken: string;
  aiRemaining: number | null;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
}

export function CourseWorkspace({
  niveau,
  matiere,
  chapitre,
  courseContent,
  onCourseGenerated,
  aiDiagrams = [],
  onDiagramGenerated,
  isMastered = false,
  onToggleMastered,
  isLocked,
  unlockCode,
  authToken,
  aiRemaining,
  onAiQuotaUpdate,
  onOpenUnlockModal,
  onGoToSubscriptions,
}: CourseWorkspaceProps) {
  const [loading, setLoading] = useState(false);
  const [courseRetryStatus, setCourseRetryStatus] = useState<AiRetryStatus | null>(null);
  const [error, setError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const [question, setQuestion] = useState('');
  const [lastAskedQuestion, setLastAskedQuestion] = useState('');
  const [askingAi, setAskingAi] = useState(false);
  const [askRetryStatus, setAskRetryStatus] = useState<AiRetryStatus | null>(null);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [askError, setAskError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);

  const [diagramTopic, setDiagramTopic] = useState('');
  const [diagramLayout, setDiagramLayout] = useState<DiagramLayout | 'auto'>('auto');
  const [generatingDiagram, setGeneratingDiagram] = useState(false);
  const [diagramRetryStatus, setDiagramRetryStatus] = useState<AiRetryStatus | null>(null);
  const [diagramError, setDiagramError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);

  const courseAbortRef = useRef<AbortController | null>(null);
  const askAbortRef = useRef<AbortController | null>(null);
  const diagramAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setError(null);
    setAskError(null);
    setAiAnswer(null);
    setLastAskedQuestion('');
    setDiagramError(null);
    setDiagramTopic('');
    return () => {
      courseAbortRef.current?.abort();
      askAbortRef.current?.abort();
      diagramAbortRef.current?.abort();
    };
  }, [niveau, matiere, chapitre]);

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

  const handleGenerateCourse = async () => {
    courseAbortRef.current?.abort();
    const controller = new AbortController();
    courseAbortRef.current = controller;

    setLoading(true);
    setError(null);
    setCourseRetryStatus(null);
    try {
      const data = await fetchJsonWith503Retry<{
        content?: string;
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/generate-course', {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify({ niveau, matiere, chapitre }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: 'Impossible de générer le support de cours.',
          onStatusChange: setCourseRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.content) {
        throw new Error('Impossible de générer le support de cours.');
      }
      onCourseGenerated(data.content);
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
      if (courseAbortRef.current === controller) {
        setLoading(false);
        setCourseRetryStatus(null);
      }
    }
  };

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitted = question.trim();
    if (!submitted) return;

    askAbortRef.current?.abort();
    const controller = new AbortController();
    askAbortRef.current = controller;

    setAskingAi(true);
    setAskError(null);
    setAskRetryStatus(null);
    try {
      const data = await fetchJsonWith503Retry<{
        answer?: string;
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/ask-ai', {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify({ niveau, matiere, chapitre, question: submitted }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "L'IA n'a pas pu répondre à votre question.",
          onStatusChange: setAskRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.answer) {
        throw new Error("L'IA n'a pas pu répondre à votre question.");
      }
      setLastAskedQuestion(submitted);
      setAiAnswer(data.answer);
      setQuestion('');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const isBusy503 = err instanceof AiQuotaOrBusyError && err.isBusy503;
      const status = err instanceof AiQuotaOrBusyError ? err.status : undefined;
      setAskError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503,
        status,
      });
    } finally {
      if (askAbortRef.current === controller) {
        setAskingAi(false);
        setAskRetryStatus(null);
      }
    }
  };

  const handleGenerateChapterDiagram = async (customTopic?: string) => {
    const topicToSend = (customTopic ?? diagramTopic).trim() || chapitre;
    if (!topicToSend) return;

    diagramAbortRef.current?.abort();
    const controller = new AbortController();
    diagramAbortRef.current = controller;

    setGeneratingDiagram(true);
    setDiagramError(null);
    setDiagramRetryStatus(null);
    try {
      const data = await fetchJsonWith503Retry<{
        diagram?: BiologyDiagramSpec;
        error?: string;
        aiUsedToday?: number;
        aiDailyLimit?: number | null;
      }>(
        (signal) =>
          fetch('/api/generate-diagram', {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify({
              niveau,
              matiere,
              chapitre,
              topic: topicToSend,
              preferredLayout: diagramLayout,
            }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: 'Impossible de générer le schéma en couleur.',
          onStatusChange: setDiagramRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.diagram) {
        throw new Error('La génération du schéma a retourné un résultat vide.');
      }
      onDiagramGenerated?.(data.diagram);
      if (!customTopic) {
        setDiagramTopic('');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const isBusy503 = err instanceof AiQuotaOrBusyError && err.isBusy503;
      const status = err instanceof AiQuotaOrBusyError ? err.status : undefined;
      setDiagramError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503,
        status,
      });
    } finally {
      if (diagramAbortRef.current === controller) {
        setGeneratingDiagram(false);
        setDiagramRetryStatus(null);
      }
    }
  };

  const builtInCourse = getBuiltInCourse(niveau, matiere, chapitre);
  const displayedCourse = courseContent ?? builtInCourse;
  const isAiVersion = Boolean(courseContent);
  const builtInDiagrams = getDiagramsForChapter(niveau, matiere, chapitre);
  const chapterDiagrams = [...aiDiagrams, ...builtInDiagrams];

  const handleExportPdf = () => {
    if (!displayedCourse) return;
    generateAcademicPdf({
      prefix: 'Cours',
      titre: `Cours : ${chapitre}`,
      sousTitre: `${niveau} - ${matiere}`,
      chapitre,
      contenuMarkdown: displayedCourse,
    });
  };

  return (
    <section aria-labelledby="course-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-slate-500">
            <span>{niveau}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{matiere}</span>
            {!isLocked && displayedCourse && (
              <>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span className="text-teal-800 font-semibold">
                  {isAiVersion ? 'Version approfondie par IA' : 'Cours complet prêt hors-ligne'}
                </span>
              </>
            )}
          </p>
          <h1 id="course-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {chapitre}
          </h1>
        </div>

        {!isLocked && displayedCourse && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onToggleMastered && (
              <button
                type="button"
                onClick={onToggleMastered}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMastered
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {isMastered ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                <span>{isMastered ? 'Chapitre maîtrisé' : 'Marquer maîtrisé'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleGenerateCourse}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isAiVersion ? 'Régénérer le cours' : 'Approfondir (IA)'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>PDF</span>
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
                <div className="space-y-1">
                  <p className="font-medium">
                    {error.isBusy503
                      ? 'Serveur momentanément occupé'
                      : 'Échec de la génération du cours'}
                  </p>
                  <p>{error.message}</p>
                </div>
              </div>
              {error.isBusy503 ? (
                <button
                  type="button"
                  onClick={handleGenerateCourse}
                  className="text-xs font-bold text-amber-950 underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Réessayer
                </button>
              ) : error.status === 403 && aiRemaining !== null ? (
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
              status={courseRetryStatus}
              fallbackLabel={`Rédaction du cours détaillé de niveau ${niveau}...`}
            />
          )}

          {!loading && displayedCourse && (
            <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <MarkdownView content={displayedCourse} />
            </article>
          )}

          {!loading && !displayedCourse && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Préparer le support de cours
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                    Chaque support est adapté au niveau <span className="font-medium text-slate-800">{niveau}</span> et structuré pour bien comprendre :
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-sm text-slate-700 list-decimal list-inside">
                    <li>Définition complète</li>
                    <li>Explication étape par étape</li>
                    <li>2 à 3 exemples généraux</li>
                    <li>Tableau ou synthèse visuelle</li>
                    <li>Résumé &amp; question de contrôle</li>
                    <li>Exportation en fiche PDF</li>
                  </ol>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleGenerateCourse}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{error ? 'Réessayer la génération' : 'Générer le support de cours'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-100 min-h-[220px] relative">
                {!imageFailed ? (
                  <img
                    src="/src/assets/images/biomentor_academic_banner_1796596061450.jpg"
                    alt="Illustration scientifique d'une bicouche membranaire et d'une double hélice d'ADN"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center p-6 bg-gradient-to-br from-teal-50 to-slate-100 text-teal-800">
                    <span className="text-sm font-medium">{matiere}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Schémas en couleur du chapitre + générateur IA */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h2 className="text-base font-semibold text-slate-900">
                  Schémas en couleur du chapitre ({chapterDiagrams.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">
                Cliquez sur chaque élément du schéma pour explorer son rôle détaillé
              </span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerateChapterDiagram();
              }}
              className="rounded-lg border border-violet-200 bg-violet-50/50 p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5"
            >
              <div className="sm:col-span-6">
                <label htmlFor="course-diagram-topic" className="sr-only">
                  Préciser un mécanisme à schématiser par l&apos;IA
                </label>
                <input
                  id="course-diagram-topic"
                  type="text"
                  value={diagramTopic}
                  onChange={(e) => setDiagramTopic(e.target.value)}
                  placeholder={`Ex : détail précis à illustrer (ou « ${chapitre} »)`}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700/20"
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="course-diagram-layout" className="sr-only">
                  Disposition du schéma IA
                </label>
                <select
                  id="course-diagram-layout"
                  value={diagramLayout}
                  onChange={(e) => setDiagramLayout(e.target.value as DiagramLayout | 'auto')}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700/20"
                >
                  <option value="auto">Disposition auto</option>
                  <option value="pathway">Voie / Mécanisme</option>
                  <option value="cycle">Cycle biologique</option>
                  <option value="structure">Architecture / Coupe</option>
                  <option value="comparison">Comparatif</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={generatingDiagram}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {generatingDiagram ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{generatingDiagram ? 'Création...' : 'Générer un schéma (IA)'}</span>
                </button>
              </div>
            </form>

            {generatingDiagram && (
              <AiPendingNotice
                status={diagramRetryStatus}
                fallbackLabel={`Création du schéma en couleur sur « ${diagramTopic.trim() || chapitre} »...`}
              />
            )}

            {diagramError && !generatingDiagram && (
              <div
                role="alert"
                className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
                  diagramError.isBusy503
                    ? 'border-amber-200 bg-amber-50 text-amber-950'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                <span>{diagramError.message}</span>
                {diagramError.isBusy503 ? (
                  <button
                    type="button"
                    onClick={() => handleGenerateChapterDiagram()}
                    className="text-xs font-bold text-amber-950 underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Réessayer
                  </button>
                ) : diagramError.status === 403 && aiRemaining !== null ? (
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

            <div className="space-y-6">
              {chapterDiagrams.map((diag) => (
                <BiologyDiagramView key={diag.id} diagram={diag} />
              ))}
            </div>
          </div>

          {/* Questions à l'IA sur le chapitre */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h2 className="text-base font-semibold text-slate-900">
                  Poser une question à l&apos;IA sur ce chapitre
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                {aiRemaining === null
                  ? 'Questions IA illimitées'
                  : `${aiRemaining} / 5 questions restantes aujourd'hui`}
              </span>
            </div>

            {askError && !askingAi && (
              <div
                role="alert"
                className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
                  askError.isBusy503
                    ? 'border-amber-200 bg-amber-50 text-amber-950'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                <span>{askError.message}</span>
                {askError.isBusy503 ? null : askError.status === 403 && aiRemaining !== null ? (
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

            <form onSubmit={handleAskAi} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ex: Pouvez-vous réexpliquer le bilan énergétique de cette voie ?"
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
              <button
                type="submit"
                disabled={askingAi || !question.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {askingAi ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{askingAi ? "En train d'écrire..." : 'Poser la question'}</span>
              </button>
            </form>

            {askingAi && (
              <AiPendingNotice
                status={askRetryStatus}
                fallbackLabel="Préparation de ta réponse détaillée (définition, étapes, exemples, tableau et question)..."
              />
            )}

            {!askingAi && aiAnswer && (
              <div className="space-y-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <MarkdownView content={aiAnswer} />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={generatingDiagram}
                    onClick={() => handleGenerateChapterDiagram(lastAskedQuestion || chapitre)}
                    className="inline-flex items-center gap-2 rounded-lg border border-violet-300 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-900 hover:bg-violet-100 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {generatingDiagram ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Illustrer cette réponse par un schéma en couleur (IA)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
