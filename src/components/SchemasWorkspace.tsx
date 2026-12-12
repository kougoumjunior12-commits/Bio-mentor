import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Layers,
  Loader2,
  Search,
  Sparkles,
} from 'lucide-react';
import type { GradeCategoryId } from '../data/curriculum';
import { BUILTIN_DIAGRAMS, filterBuiltInDiagrams } from '../data/diagrams';
import type { BiologyDiagramSpec, DiagramLayout } from '../utils/diagrams';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';
import { AiPendingNotice } from './AiPendingNotice';
import { BiologyDiagramView } from './BiologyDiagramView';

interface SchemasWorkspaceProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  unlockCode: string;
  authToken: string;
  aiRemaining: number | null;
  onAiQuotaUpdate: (usedToday: number, limit: number | null) => void;
  onGoToSubscriptions: () => void;
  savedAiDiagrams: BiologyDiagramSpec[];
  onDiagramGenerated: (diagram: BiologyDiagramSpec) => void;
}

const CATEGORY_FILTERS: Array<{ id: GradeCategoryId | 'all'; label: string }> = [
  { id: 'all', label: 'Tous les niveaux' },
  { id: 'lycee', label: 'Lycée' },
  { id: 'licence', label: 'Licence' },
  { id: 'master', label: 'Master' },
  { id: 'doctorat', label: 'Doctorat' },
];

export function SchemasWorkspace({
  niveau,
  matiere,
  chapitre,
  unlockCode,
  authToken,
  aiRemaining,
  onAiQuotaUpdate,
  onGoToSubscriptions,
  savedAiDiagrams,
  onDiagramGenerated,
}: SchemasWorkspaceProps) {
  const [categoryFilter, setCategoryFilter] = useState<GradeCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [aiTopic, setAiTopic] = useState('');
  const [preferredLayout, setPreferredLayout] = useState<DiagramLayout | 'auto'>('auto');
  const [generating, setGenerating] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [genError, setGenError] = useState<{
    message: string;
    isBusy503: boolean;
    status?: number;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const filteredBuiltIn = useMemo(
    () => filterBuiltInDiagrams({ categoryId: categoryFilter, query: searchQuery }),
    [categoryFilter, searchQuery]
  );

  const filteredAiDiagrams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return savedAiDiagrams.filter((diag) => {
      if (categoryFilter !== 'all' && diag.categoryId !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return `${diag.title} ${diag.subtitle} ${diag.takeaway}`
        .toLowerCase()
        .includes(q);
    });
  }, [categoryFilter, savedAiDiagrams, searchQuery]);

  const buildHeaders = () => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    if (unlockCode) headers['x-unlock-code'] = unlockCode;
    return headers;
  };

  const handleGenerateDiagram = async (e: React.FormEvent) => {
    e.preventDefault();
    const topicToUse = aiTopic.trim() || chapitre;
    if (!topicToUse) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setGenerating(true);
    setGenError(null);
    setRetryStatus(null);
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
              topic: topicToUse,
              niveau,
              matiere,
              chapitre,
              preferredLayout,
            }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: 'Impossible de générer le schéma en couleur.',
          onStatusChange: setRetryStatus,
          onQuotaUpdate: onAiQuotaUpdate,
        }
      );

      if (!data.diagram) {
        throw new Error('La génération du schéma a retourné un résultat vide.');
      }
      onDiagramGenerated(data.diagram);
      setAiTopic('');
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

  return (
    <section aria-labelledby="schemas-heading" className="space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">
            Atlas visuel interactif &amp; Générateur IA
          </p>
          <h1 id="schemas-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Schémas biologiques en couleur
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Explorez {BUILTIN_DIAGRAMS.length} schémas scientifiques colorés du Lycée au Doctorat, cliquez sur chaque compartiment pour lire son rôle exact, ou demandez à l&apos;IA de dessiner un nouveau schéma sur mesure.
          </p>
        </div>
        <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
          {aiRemaining === null
            ? 'Générations IA illimitées'
            : `${aiRemaining} / 5 générations IA restantes`}
        </span>
      </div>

      {/* AI Diagram Generator Card */}
      <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-teal-50/40 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-700 text-white shrink-0">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900">
              Générateur de schémas en couleur (IA)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Décrivez un mécanisme, un organite, une voie métabolique ou une comparaison (sinon le chapitre actif « {chapitre} » sera illustré).
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerateDiagram} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6">
            <label htmlFor="ai-diagram-topic" className="sr-only">
              Sujet du schéma biologique à générer
            </label>
            <input
              id="ai-diagram-topic"
              type="text"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder={`Ex : Cycle de Calvin, synapse cholinergique, CRISPR (ou "${chapitre}")`}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700/20"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="ai-diagram-layout" className="sr-only">
              Type de mise en page du schéma
            </label>
            <select
              id="ai-diagram-layout"
              value={preferredLayout}
              onChange={(e) => setPreferredLayout(e.target.value as DiagramLayout | 'auto')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700/20"
            >
              <option value="auto">Disposition auto (IA)</option>
              <option value="pathway">Voie / Mécanisme</option>
              <option value="cycle">Cycle biologique</option>
              <option value="structure">Architecture / Coupe</option>
              <option value="comparison">Tableau comparatif</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={generating || (!aiTopic.trim() && !chapitre)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{generating ? 'Création...' : 'Générer le schéma'}</span>
            </button>
          </div>
        </form>

        {generating && (
          <AiPendingNotice
            status={retryStatus}
            fallbackLabel="Conception du schéma en couleur et annotation des compartiments biologiques..."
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
                className="text-xs font-bold text-amber-950 underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Passer Premium
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par niveau">
          {CATEGORY_FILTERS.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher (ADN, ATP, CRISPR, neurone...)"
            aria-label="Rechercher un schéma biologique"
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>
      </div>

      {/* Saved AI-generated diagrams */}
      {filteredAiDiagrams.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">
              Vos schémas générés par IA ({filteredAiDiagrams.length})
            </h2>
          </div>
          <div className="space-y-6">
            {filteredAiDiagrams.map((diag) => (
              <BiologyDiagramView key={diag.id} diagram={diag} />
            ))}
          </div>
        </div>
      )}

      {/* Built-in atlas */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">
              Atlas des schémas du programme ({filteredBuiltIn.length})
            </h2>
          </div>
        </div>

        {filteredBuiltIn.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-2">
            <p className="text-sm font-medium text-slate-700">
              Aucun schéma intégré ne correspond à « {searchQuery} ».
            </p>
            <p className="text-xs text-slate-500">
              Utilisez le générateur IA ci-dessus pour créer ce schéma sur mesure en couleur !
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBuiltIn.map((diag) => (
              <BiologyDiagramView key={diag.id} diagram={diag} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
