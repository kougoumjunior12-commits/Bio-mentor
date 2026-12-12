import {
  DISCOVERY_ERAS,
  SCIENTIFIC_DISCOVERIES,
  type DiscoveryEraId,
  type ScientificDiscovery,
} from '../data/discoveries.ts';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function getAllDiscoveryEras() {
  return DISCOVERY_ERAS;
}

export function filterDiscoveries(params: {
  era: DiscoveryEraId | 'all';
  query: string;
}): ScientificDiscovery[] {
  const normalizedQuery = normalizeText(params.query);

  return [...SCIENTIFIC_DISCOVERIES]
    .filter((item) => (params.era === 'all' ? true : item.era === params.era))
    .filter((item) => {
      if (!normalizedQuery) return true;
      const haystack = normalizeText(
        `${item.yearLabel} ${item.title} ${item.researchers} ${item.discipline} ${item.summary} ${item.impactToday}`
      );
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => a.yearSort - b.yearSort);
}
