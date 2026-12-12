export interface PubMedArticle {
  pmid: string;
  title: string;
  authors: string[];
  journal: string;
  pubDate: string;
  abstract: string;
  url: string;
}

const EUTILS_BASE = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseAbstractsFromXml(xml: string): Map<string, string> {
  const map = new Map<string, string>();
  const articleRegex = /<PubmedArticle>([\s\S]*?)<\/PubmedArticle>/g;
  let match: RegExpExecArray | null;

  while ((match = articleRegex.exec(xml)) !== null) {
    const block = match[1];
    const pmidMatch = block.match(/<PMID[^>]*>(\d+)<\/PMID>/);
    if (!pmidMatch) continue;
    const pmid = pmidMatch[1];

    const abstractParts: string[] = [];
    const absRegex = /<AbstractText(?:\s+Label="([^"]*)")?[^>]*>([\s\S]*?)<\/AbstractText>/g;
    let absMatch: RegExpExecArray | null;
    while ((absMatch = absRegex.exec(block)) !== null) {
      const label = absMatch[1]?.trim();
      const body = decodeXmlEntities(absMatch[2] ?? '');
      if (body) {
        abstractParts.push(label ? `${label}: ${body}` : body);
      }
    }

    if (abstractParts.length > 0) {
      map.set(pmid, abstractParts.join(' '));
    }
  }

  return map;
}

export async function searchPubMed(query: string, retmax = 6): Promise<PubMedArticle[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const maxResults = Math.max(1, Math.min(12, retmax));
  const searchUrl = new URL(`${EUTILS_BASE}/esearch.fcgi`);
  searchUrl.searchParams.set('db', 'pubmed');
  searchUrl.searchParams.set('term', trimmed);
  searchUrl.searchParams.set('retmode', 'json');
  searchUrl.searchParams.set('retmax', String(maxResults));
  searchUrl.searchParams.set('sort', 'relevance');

  const searchRes = await fetch(searchUrl.toString(), {
    headers: { 'User-Agent': 'BioMentorAcademie/1.0' },
  });
  if (!searchRes.ok) {
    throw new Error(`Erreur NCBI PubMed esearch (${searchRes.status})`);
  }

  const searchData = (await searchRes.json()) as {
    esearchresult?: { idlist?: string[] };
  };
  const pmids = searchData.esearchresult?.idlist ?? [];
  if (pmids.length === 0) {
    return [];
  }

  const idsParam = pmids.join(',');
  const summaryUrl = new URL(`${EUTILS_BASE}/esummary.fcgi`);
  summaryUrl.searchParams.set('db', 'pubmed');
  summaryUrl.searchParams.set('id', idsParam);
  summaryUrl.searchParams.set('retmode', 'json');

  const fetchUrl = new URL(`${EUTILS_BASE}/efetch.fcgi`);
  fetchUrl.searchParams.set('db', 'pubmed');
  fetchUrl.searchParams.set('id', idsParam);
  fetchUrl.searchParams.set('retmode', 'xml');

  const [summaryRes, fetchRes] = await Promise.all([
    fetch(summaryUrl.toString(), { headers: { 'User-Agent': 'BioMentorAcademie/1.0' } }),
    fetch(fetchUrl.toString(), { headers: { 'User-Agent': 'BioMentorAcademie/1.0' } }),
  ]);

  if (!summaryRes.ok) {
    throw new Error(`Erreur NCBI PubMed esummary (${summaryRes.status})`);
  }

  const summaryJson = (await summaryRes.json()) as {
    result?: Record<
      string,
      {
        uid?: string;
        title?: string;
        authors?: Array<{ name?: string }>;
        fulljournalname?: string;
        source?: string;
        pubdate?: string;
      }
    >;
  };

  let abstracts = new Map<string, string>();
  if (fetchRes.ok) {
    const xml = await fetchRes.text();
    abstracts = parseAbstractsFromXml(xml);
  }

  const results: PubMedArticle[] = [];
  for (const pmid of pmids) {
    const item = summaryJson.result?.[pmid];
    if (!item) continue;

    const authors = (item.authors ?? [])
      .map((a) => a.name)
      .filter((name): name is string => Boolean(name))
      .slice(0, 5);

    results.push({
      pmid,
      title: decodeXmlEntities(item.title ?? 'Article sans titre'),
      authors,
      journal: item.fulljournalname || item.source || 'Revue biomédicale',
      pubDate: item.pubdate || 'Date non précisée',
      abstract:
        abstracts.get(pmid) ??
        "Résumé non disponible dans les métadonnées PubMed pour cette référence.",
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    });
  }

  return results;
}
