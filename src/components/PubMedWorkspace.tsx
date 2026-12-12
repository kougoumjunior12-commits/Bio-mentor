import { useEffect, useState } from 'react';
import { AlertCircle, ExternalLink, Globe, Loader2, Search } from 'lucide-react';

export interface PubMedArticle {
  pmid: string;
  title: string;
  authors: string[];
  journal: string;
  pubDate: string;
  abstract: string;
  url: string;
}

interface PubMedWorkspaceProps {
  chapitre: string;
  matiere: string;
  externalSearchTerm?: { term: string; nonce: number } | null;
}

export function PubMedWorkspace({
  chapitre,
  matiere,
  externalSearchTerm,
}: PubMedWorkspaceProps) {
  const [query, setQuery] = useState<string>('');
  const [articles, setArticles] = useState<PubMedArticle[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<string>('');

  const runSearch = async (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) {
      setError('Veuillez saisir un mot-clé biologique ou médical (ex. CRISPR-Cas9, ATP synthase).');
      return;
    }

    setLoading(true);
    setError(null);
    setLastQuery(trimmed);
    try {
      const url = `/api/pubmed/search?q=${encodeURIComponent(trimmed)}&retmax=6`;
      const response = await fetch(url);
      const data = (await response.json()) as {
        articles?: PubMedArticle[];
        error?: string;
      };
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la recherche PubMed.');
      }
      setArticles(data.articles ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau lors de la connexion à PubMed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalSearchTerm?.term) {
      setQuery(externalSearchTerm.term);
      void runSearch(externalSearchTerm.term);
    }
  }, [externalSearchTerm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const handleSearchCurrentChapter = () => {
    const cleanTopic = chapitre.split('(')[0].trim();
    setQuery(cleanTopic);
    runSearch(cleanTopic);
  };

  return (
    <section aria-labelledby="pubmed-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-slate-500">
            <span>NCBI Entrez E-utilities</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{matiere}</span>
          </p>
          <h1 id="pubmed-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Littérature scientifique PubMed
          </h1>
        </div>

        <button
          type="button"
          onClick={handleSearchCurrentChapter}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Globe className="h-4 w-4 text-teal-700" aria-hidden="true" />
          <span>Articles sur le chapitre actif</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <label htmlFor="pubmed-query" className="block text-sm font-medium text-slate-800">
          Rechercher des publications biomédicales (anglais recommandé pour PubMed)
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="pubmed-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex : CRISPR Cas9 base editing, mitochondrial ATP synthase, PD-1 immunotherapy..."
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Search className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Rechercher</span>
          </button>
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
        >
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 flex items-center gap-3 text-teal-800">
          <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">
            Interrogation de la base NCBI PubMed pour « {lastQuery} »...
          </p>
        </div>
      )}

      {!loading && articles && articles.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
          Aucun article trouvé sur PubMed pour « {lastQuery} ». Essayez des termes scientifiques en anglais.
        </div>
      )}

      {!loading && articles && articles.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500 font-mono tabular-nums">
            {articles.length} publication(s) récente(s) ou pertinente(s) pour « {lastQuery} »
          </p>
          {articles.map((article) => (
            <article
              key={article.pmid}
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5"
            >
              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-teal-800">{article.journal}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.pubDate}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">PMID {article.pmid}</span>
              </div>

              <h2 className="text-base font-semibold text-slate-900 leading-snug">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-700 hover:underline inline-flex items-baseline gap-1.5"
                >
                  <span>{article.title}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 inline" aria-hidden="true" />
                </a>
              </h2>

              {article.authors.length > 0 && (
                <p className="text-xs text-slate-600">
                  {article.authors.join(', ')}
                  {article.authors.length === 5 ? ' et al.' : ''}
                </p>
              )}

              <p className="text-sm text-slate-700 leading-relaxed line-clamp-4">
                {article.abstract}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
