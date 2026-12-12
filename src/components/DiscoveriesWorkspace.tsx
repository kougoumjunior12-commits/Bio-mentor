import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Globe,
  Loader2,
  Search,
  Sparkles,
} from 'lucide-react';
import type { GradeCategoryId } from '../data/curriculum';
import type { DiscoveryEraId, ScientificDiscovery } from '../data/discoveries';
import { filterDiscoveries, getAllDiscoveryEras } from '../utils/discoveries';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';
import { AiPendingNotice } from './AiPendingNotice';
import { InlineMarkdownText, MarkdownView } from './MarkdownView';

interface DiscoveriesWorkspaceProps {
  unlockCode: string;
  authToken: string;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onOpenLinkedCourse: (course: {
    categoryId: GradeCategoryId;
    niveau: string;
    matiere: string;
    chapitre: string;
  }) => void;
  onOpenPubMedSearch: (term: string) => void;
  onGoToSubscriptions: () => void;
}

export function DiscoveriesWorkspace({
  unlockCode,
  authToken,
  onAiQuotaUpdate,
  onOpenLinkedCourse,
  onOpenPubMedSearch,
  onGoToSubscriptions,
}: DiscoveriesWorkspaceProps) {
  const eras = useMemo(() => getAllDiscoveryEras(), []);
  const [selectedEra, setSelectedEra] = useState<DiscoveryEraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [aiDeepDiveId, setAiDeepDiveId] = useState<string | null>(null);
  const [aiResponses, setAiResponses] = useState<Record<string, string>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [aiError, setAiError] = useState<{
    id: string;
    message: string;
    status?: number;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const discoveries = useMemo(
    () => filterDiscoveries({ era: selectedEra, query: searchQuery }),
    [selectedEra, searchQuery]
  );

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

  const handleDeepDive = async (item: ScientificDiscovery) => {
    setAiDeepDiveId(item.id);
    if (aiResponses[item.id]) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoadingId(item.id);
    setAiError(null);
    setRetryStatus(null);
    try {
      const data = await fetchJsonWith503Retry<{ answer?: string; error?: string }>(
        (signal) =>
          fetch('/api/ask-ai', {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify({
              niveau: item.linkedCourse.niveau,
              matiere: item.linkedCourse.matiere,
              chapitre: item.linkedCourse.chapitre,
              question: `Explique en détail la découverte historique « ${item.title} » (${item.yearLabel}, ${item.researchers}) : contexte scientifique d'époque, protocole exact de l'expérience clé, ce que cela a prouvé et ses applications directes dans la biologie ou la médecine contemporaine.`,
            }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "Impossible d'approfondir cette découverte pour le moment.",
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.answer) {
        throw new Error("Réponse vide de l'assistant scientifique.");
      }

      setAiResponses((prev) => ({ ...prev, [item.id]: data.answer as string }));
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const status = err instanceof AiQuotaOrBusyError ? err.status : undefined;
      setAiError({
        id: item.id,
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        status,
      });
    } finally {
      if (abortRef.current === controller) {
        setLoadingId(null);
        setRetryStatus(null);
      }
    }
  };

  return (
    <section aria-labelledby="discoveries-heading" className="space-y-6">
      {/* En-tête */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <p className="text-xs font-semibold tracking-wide text-teal-800">
          Histoire des Sciences &amp; Recherche · De la Préhistoire jusqu&apos;à aujourd&apos;hui
        </p>
        <h1
          id="discoveries-heading"
          className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
        >
          Grandes Découvertes &amp; Travaux des Experts
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Comprenez comment chaque grande trouvaille a renversé les certitudes de son époque, grâce à quelle expérience décisive, et accédez en un clic au chapitre du programme correspondant.
        </p>
      </div>

      {/* Recherche + Filtres d'époques */}
      <div className="space-y-3">
        <div className="relative max-w-xl">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Rechercher une découverte ou un chercheur"
            placeholder="Rechercher un chercheur, une date ou un concept (ex: Pasteur, ADN, CRISPR, AlphaFold...)"
            className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par époque historique">
          <button
            type="button"
            role="tab"
            aria-selected={selectedEra === 'all'}
            onClick={() => setSelectedEra('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedEra === 'all'
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Toutes les époques
          </button>
          {eras.map((era) => {
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedEra(era.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {era.label} ({era.period})
              </button>
            );
          })}
        </div>
      </div>

      {/* Résultats chronologiques */}
      {discoveries.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <Compass className="h-8 w-8 text-slate-400 mx-auto" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700">
            Aucune découverte trouvée pour « {searchQuery} ».
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {discoveries.map((item) => {
            const isLoadingThis = loadingId === item.id;
            const expanded = aiDeepDiveId === item.id;
            const aiContent = aiResponses[item.id];
            const thisError = aiError?.id === item.id ? aiError : null;

            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-teal-800">{item.yearLabel}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-semibold text-slate-700">{item.discipline}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="text-slate-600">{item.researchers}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">{item.title}</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <InlineMarkdownText text={item.summary} />
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-500">Ce qu&apos;on croyait avant</p>
                    <p className="text-slate-700 leading-relaxed">
                      <InlineMarkdownText text={item.beforeDiscovery} />
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-teal-800 flex items-center gap-1">
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Expérience ou observation clé</span>
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <InlineMarkdownText text={item.keyExperiment} />
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-500">Impact aujourd&apos;hui</p>
                    <p className="text-slate-700 leading-relaxed">
                      <InlineMarkdownText text={item.impactToday} />
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenLinkedCourse(item.linkedCourse)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Étudier : {item.linkedCourse.chapitre}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenPubMedSearch(item.pubmedQuery)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <Globe className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                    <span>Articles PubMed</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeepDive(item)}
                    disabled={isLoadingThis}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isLoadingThis ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    )}
                    <span>
                      {aiContent
                        ? 'Voir l’analyse détaillée'
                        : 'Approfondir avec l’IA'}
                    </span>
                  </button>
                </div>

                {isLoadingThis && (
                  <AiPendingNotice
                    status={retryStatus}
                    fallbackLabel={`Analyse approfondie de « ${item.title} »...`}
                  />
                )}

                {thisError && !isLoadingThis && (
                  <div
                    role="alert"
                    className="flex items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900"
                  >
                    <span>{thisError.message}</span>
                    {thisError.status === 403 && (
                      <button
                        type="button"
                        onClick={onGoToSubscriptions}
                        className="font-bold underline shrink-0 cursor-pointer"
                      >
                        Passer Premium
                      </button>
                    )}
                  </div>
                )}

                {expanded && aiContent && !isLoadingThis && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                    <MarkdownView content={aiContent} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
