import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  Crown,
  Download,
  Globe,
  Loader2,
  Lock,
  Presentation,
} from 'lucide-react';
import { MarkdownView } from './MarkdownView';
import { AiPendingNotice } from './AiPendingNotice';
import { generateAcademicPdf } from '../utils/pdfExport';
import {
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  type AiRetryStatus,
} from '../utils/aiRetry';

interface VipThesisSectionProps {
  niveau: string;
  hasVipAccess: boolean;
  unlockCode: string;
  authToken: string;
  onGoToSubscriptions: () => void;
  onOpenPubMedSearch: (query: string) => void;
}

export function VipThesisSection({
  niveau,
  hasVipAccess,
  unlockCode,
  authToken,
  onGoToSubscriptions,
  onOpenPubMedSearch,
}: VipThesisSectionProps) {
  const [mode, setMode] = useState<'memoire' | 'soutenance'>('memoire');
  const [sujet, setSujet] = useState('');
  const [articleQuery, setArticleQuery] = useState('');
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryStatus, setRetryStatus] = useState<AiRetryStatus | null>(null);
  const [error, setError] = useState<{ message: string; isBusy503: boolean } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [niveau]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sujet.trim()) {
      setError({
        message: 'Veuillez décrire votre sujet de mémoire, thèse ou recherche.',
        isBusy503: false,
      });
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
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

      const data = await fetchJsonWith503Retry<{ content?: string; error?: string }>(
        (signal) =>
          fetch('/api/vip/thesis-support', {
            method: 'POST',
            headers,
            body: JSON.stringify({ mode, sujet: sujet.trim(), niveau }),
            signal,
          }),
        {
          signal: controller.signal,
          fallbackErrorMessage: "Impossible de générer l'accompagnement VIP.",
          onStatusChange: setRetryStatus,
        }
      );

      if (!data.content) {
        throw new Error("Impossible de générer l'accompagnement VIP.");
      }
      setContent(data.content);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const isBusy503 = err instanceof AiQuotaOrBusyError && err.isBusy503;
      setError({
        message: err instanceof Error ? err.message : 'Erreur réseau inattendue.',
        isBusy503,
      });
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
        setRetryStatus(null);
      }
    }
  };

  const handleExportPdf = () => {
    if (!content) return;
    generateAcademicPdf({
      prefix: mode === 'memoire' ? 'Memoire' : 'Soutenance',
      titre:
        mode === 'memoire'
          ? `Accompagnement Mémoire & Thèse : ${sujet}`
          : `Préparation Soutenance : ${sujet}`,
      sousTitre: `BioMentor VIP Doctorat - ${niveau}`,
      chapitre: sujet,
      contenuMarkdown: content,
    });
  };

  if (!hasVipAccess) {
    return (
      <section aria-labelledby="vip-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5 space-y-1.5">
          <p className="text-xs font-medium text-slate-500">Accompagnement Recherche · 299 DH / mois</p>
          <h1 id="vip-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Espace VIP Doctorat — Mémoire, Thèse &amp; Soutenance
          </h1>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-5 max-w-2xl">
          <div className="flex items-center gap-3 text-amber-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 shrink-0">
              <Lock className="h-5 w-5 text-amber-800" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wide text-amber-900">VIP DOCTORAT</p>
              <h2 className="text-lg font-bold text-slate-900">
                Fonctionnalité réservée à l&apos;offre VIP Doctorat
              </h2>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Aide structurée pour Mémoire de Master et Manuscrit de Thèse</li>
            <li>Recherche guidée d&apos;articles scientifiques récents sur PubMed</li>
            <li>Préparation complète à la Soutenance orale et questions du jury</li>
          </ul>

          <button
            type="button"
            onClick={onGoToSubscriptions}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Crown className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>Passer VIP</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="vip-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800 flex items-center gap-1.5">
            <Crown className="h-4 w-4" aria-hidden="true" />
            <span>VIP Doctorat · {niveau}</span>
          </p>
          <h1 id="vip-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Mémoire, Thèse, Articles &amp; Soutenance
          </h1>
        </div>

        {content && (
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Exporter le guide (PDF)</span>
          </button>
        )}
      </div>

      {error && !loading && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${
            error.isBusy503
              ? 'border-amber-200 bg-amber-50 text-amber-950'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <AlertCircle
            className={`h-5 w-5 shrink-0 mt-0.5 ${
              error.isBusy503 ? 'text-amber-700' : 'text-rose-600'
            }`}
            aria-hidden="true"
          />
          <p>{error.message}</p>
        </div>
      )}

      {/* Recherche rapide d'articles scientifiques */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          Aide pour trouver des articles scientifiques (PubMed / NCBI)
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={articleQuery}
            onChange={(e) => setArticleQuery(e.target.value)}
            placeholder="Ex: CRISPR-Cas9 off-target epigenetic regulation"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
          <button
            type="button"
            onClick={() => onOpenPubMedSearch(articleQuery.trim() || sujet.trim() || 'molecular biology')}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Chercher des articles PubMed</span>
          </button>
        </div>
      </div>

      {/* Générateur Mémoire / Soutenance */}
      <form onSubmit={handleGenerate} className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode('memoire')}
            className={`flex items-center gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
              mode === 'memoire'
                ? 'border-teal-700 bg-teal-50 text-teal-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookMarked className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold">Aide pour Mémoire &amp; Thèse</div>
              <div className="text-xs text-slate-500">Problématique, plan détaillé et protocoles</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode('soutenance')}
            className={`flex items-center gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
              mode === 'soutenance'
                ? 'border-teal-700 bg-teal-50 text-teal-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Presentation className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold">Préparer la Soutenance</div>
              <div className="text-xs text-slate-500">Structure slides et questions du jury</div>
            </div>
          </button>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="vip-sujet" className="block text-sm font-medium text-slate-800">
            Sujet ou titre de votre mémoire / thèse
          </label>
          <input
            id="vip-sujet"
            type="text"
            value={sujet}
            onChange={(e) => setSujet(e.target.value)}
            placeholder="Ex: Rôle de la méthylation de l'ADN dans la résistance tumorale..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Crown className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {loading
              ? "En train d'écrire..."
              : mode === 'memoire'
              ? 'Générer le plan Mémoire / Thèse'
              : 'Préparer ma Soutenance'}
          </span>
        </button>
      </form>

      {loading && (
        <AiPendingNotice
          status={retryStatus}
          fallbackLabel="Rédaction de ton accompagnement recherche détaillé..."
        />
      )}

      {!loading && content && (
        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <MarkdownView content={content} />
        </article>
      )}
    </section>
  );
}
