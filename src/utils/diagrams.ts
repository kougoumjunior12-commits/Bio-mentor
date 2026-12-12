import type { GradeCategoryId } from '../data/curriculum';

export type DiagramLayout = 'pathway' | 'cycle' | 'structure' | 'comparison';

export type DiagramColorRole =
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'slate';

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  description: string;
  color: DiagramColorRole;
  group?: string;
}

export interface DiagramConnection {
  fromId: string;
  toId: string;
  label?: string;
  style?: 'solid' | 'dashed';
}

export interface DiagramLegendItem {
  color: DiagramColorRole;
  label: string;
}

export interface BiologyDiagramSpec {
  id: string;
  title: string;
  subtitle: string;
  categoryId: GradeCategoryId;
  layout: DiagramLayout;
  topicKeywords: string[];
  pinnedChapters?: string[];
  nodes: DiagramNode[];
  connections: DiagramConnection[];
  legend: DiagramLegendItem[];
  takeaway: string;
  isAiGenerated?: boolean;
}

export interface DiagramPaletteColors {
  fill: string;
  stroke: string;
  accent: string;
  text: string;
  subtext: string;
  badgeBg: string;
  labelFr: string;
}

export const DIAGRAM_PALETTE: Record<DiagramColorRole, DiagramPaletteColors> = {
  emerald: {
    fill: '#ecfdf5',
    stroke: '#059669',
    accent: '#047857',
    text: '#064e3b',
    subtext: '#065f46',
    badgeBg: '#d1fae5',
    labelFr: 'Émeraude (métabolisme / chloroplaste / équilibre)',
  },
  sky: {
    fill: '#f0f9ff',
    stroke: '#0284c7',
    accent: '#0369a1',
    text: '#0c4a6e',
    subtext: '#075985',
    badgeBg: '#e0f2fe',
    labelFr: 'Bleu cellulaire (milieu / transport / membranes)',
  },
  amber: {
    fill: '#fffbeb',
    stroke: '#d97706',
    accent: '#b45309',
    text: '#78350f',
    subtext: '#92400e',
    badgeBg: '#fef3c7',
    labelFr: 'Ambre (énergie ATP / enzymes / catalyse)',
  },
  rose: {
    fill: '#fff1f2',
    stroke: '#e11d48',
    accent: '#be123c',
    text: '#881337',
    subtext: '#9f1239',
    badgeBg: '#ffe4e6',
    labelFr: 'Corail (signal / immunité / potentiel / pathologie)',
  },
  violet: {
    fill: '#f5f3ff',
    stroke: '#7c3aed',
    accent: '#6d28d9',
    text: '#4c1d95',
    subtext: '#5b21b6',
    badgeBg: '#ede9fe',
    labelFr: 'Violet (ADN / ARN / génétique / épigénétique)',
  },
  slate: {
    fill: '#f8fafc',
    stroke: '#475569',
    accent: '#334155',
    text: '#0f172a',
    subtext: '#334155',
    badgeBg: '#e2e8f0',
    labelFr: 'Ardoise (structure / matrice / référence)',
  },
};

const VALID_COLORS = new Set<DiagramColorRole>([
  'emerald',
  'sky',
  'amber',
  'rose',
  'violet',
  'slate',
]);

const VALID_LAYOUTS = new Set<DiagramLayout>([
  'pathway',
  'cycle',
  'structure',
  'comparison',
]);

export function normalizeTextForDiagramMatch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function wrapSvgLabel(
  text: string,
  maxCharsPerLine: number,
  maxLines = 2
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [''];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word.slice(0, maxCharsPerLine));
        current = word.slice(maxCharsPerLine);
      }
      if (lines.length >= maxLines) {
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  if (lines.length === maxLines && cleaned.length > lines.join(' ').length + 1) {
    const last = lines[maxLines - 1];
    if (last.length >= maxCharsPerLine) {
      lines[maxLines - 1] = `${last.slice(0, Math.max(1, maxCharsPerLine - 1))}…`;
    } else if (!last.endsWith('…')) {
      lines[maxLines - 1] = `${last}…`;
    }
  }

  return lines;
}

export function validateAndNormalizeDiagram(
  raw: unknown,
  defaults?: {
    id?: string;
    categoryId?: GradeCategoryId;
    isAiGenerated?: boolean;
  }
): BiologyDiagramSpec {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Spécification de schéma invalide.');
  }

  const obj = raw as Record<string, unknown>;
  const title = typeof obj.title === 'string' && obj.title.trim() ? obj.title.trim() : '';
  if (!title) {
    throw new Error('Le schéma généré doit contenir un titre.');
  }

  const subtitle =
    typeof obj.subtitle === 'string' && obj.subtitle.trim()
      ? obj.subtitle.trim()
      : 'Schéma scientifique annoté en couleur';

  const layoutRaw = typeof obj.layout === 'string' ? obj.layout.trim() : 'pathway';
  const layout: DiagramLayout = VALID_LAYOUTS.has(layoutRaw as DiagramLayout)
    ? (layoutRaw as DiagramLayout)
    : 'pathway';

  const categoryRaw =
    typeof obj.categoryId === 'string' ? obj.categoryId : defaults?.categoryId ?? 'licence';
  const categoryId: GradeCategoryId = ['lycee', 'licence', 'master', 'doctorat'].includes(
    categoryRaw
  )
    ? (categoryRaw as GradeCategoryId)
    : 'licence';

  const rawNodes = Array.isArray(obj.nodes) ? obj.nodes : [];
  const nodes: DiagramNode[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < rawNodes.length && nodes.length < 10; i += 1) {
    const n = rawNodes[i];
    if (!n || typeof n !== 'object') continue;
    const nodeObj = n as Record<string, unknown>;
    const label =
      typeof nodeObj.label === 'string' ? nodeObj.label.trim() : '';
    if (!label) continue;

    let id =
      typeof nodeObj.id === 'string' && nodeObj.id.trim()
        ? nodeObj.id.trim()
        : `n${i + 1}`;
    if (seenIds.has(id)) {
      id = `${id}_${i + 1}`;
    }
    seenIds.add(id);

    const colorRaw = typeof nodeObj.color === 'string' ? nodeObj.color.trim() : 'sky';
    const color: DiagramColorRole = VALID_COLORS.has(colorRaw as DiagramColorRole)
      ? (colorRaw as DiagramColorRole)
      : 'sky';

    const sublabel =
      typeof nodeObj.sublabel === 'string' && nodeObj.sublabel.trim()
        ? nodeObj.sublabel.trim()
        : undefined;

    const description =
      typeof nodeObj.description === 'string' && nodeObj.description.trim()
        ? nodeObj.description.trim()
        : label;

    const group =
      typeof nodeObj.group === 'string' && nodeObj.group.trim()
        ? nodeObj.group.trim()
        : undefined;

    nodes.push({ id, label, sublabel, description, color, group });
  }

  if (nodes.length < 2) {
    throw new Error('Le schéma généré doit contenir au moins 2 éléments.');
  }

  const rawConnections = Array.isArray(obj.connections) ? obj.connections : [];
  const connections: DiagramConnection[] = [];
  for (const c of rawConnections) {
    if (!c || typeof c !== 'object') continue;
    const connObj = c as Record<string, unknown>;
    const fromId = typeof connObj.fromId === 'string' ? connObj.fromId.trim() : '';
    const toId = typeof connObj.toId === 'string' ? connObj.toId.trim() : '';
    if (!fromId || !toId || !seenIds.has(fromId) || !seenIds.has(toId)) continue;
    connections.push({
      fromId,
      toId,
      label:
        typeof connObj.label === 'string' && connObj.label.trim()
          ? connObj.label.trim()
          : undefined,
      style: connObj.style === 'dashed' ? 'dashed' : 'solid',
    });
  }

  if (connections.length === 0 && (layout === 'pathway' || layout === 'cycle')) {
    for (let i = 0; i < nodes.length - 1; i += 1) {
      connections.push({ fromId: nodes[i].id, toId: nodes[i + 1].id });
    }
    if (layout === 'cycle' && nodes.length > 2) {
      connections.push({ fromId: nodes[nodes.length - 1].id, toId: nodes[0].id });
    }
  }

  const rawLegend = Array.isArray(obj.legend) ? obj.legend : [];
  const legend: DiagramLegendItem[] = [];
  const seenLegendColors = new Set<DiagramColorRole>();

  for (const l of rawLegend) {
    if (!l || typeof l !== 'object') continue;
    const legObj = l as Record<string, unknown>;
    const colorRaw = typeof legObj.color === 'string' ? legObj.color.trim() : '';
    const label = typeof legObj.label === 'string' ? legObj.label.trim() : '';
    if (
      VALID_COLORS.has(colorRaw as DiagramColorRole) &&
      label &&
      !seenLegendColors.has(colorRaw as DiagramColorRole)
    ) {
      seenLegendColors.add(colorRaw as DiagramColorRole);
      legend.push({ color: colorRaw as DiagramColorRole, label });
    }
  }

  if (legend.length === 0) {
    for (const node of nodes) {
      if (!seenLegendColors.has(node.color)) {
        seenLegendColors.add(node.color);
        legend.push({
          color: node.color,
          label: DIAGRAM_PALETTE[node.color].labelFr.split(' (')[0],
        });
      }
    }
  }

  const takeaway =
    typeof obj.takeaway === 'string' && obj.takeaway.trim()
      ? obj.takeaway.trim()
      : 'Observez l’organisation spatiale et la couleur de chaque compartiment fonctionnel.';

  const topicKeywords = Array.isArray(obj.topicKeywords)
    ? obj.topicKeywords.filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
    : [];

  return {
    id:
      (typeof obj.id === 'string' && obj.id.trim()) ||
      defaults?.id ||
      `diagram_${Date.now()}`,
    title,
    subtitle,
    categoryId,
    layout,
    topicKeywords,
    nodes,
    connections,
    legend,
    takeaway,
    isAiGenerated:
      typeof obj.isAiGenerated === 'boolean'
        ? obj.isAiGenerated
        : defaults?.isAiGenerated,
  };
}

export const AI_DIAGRAMS_STORAGE_KEY = 'biomentor_ai_diagrams_v1';

export function buildDiagramChapterKey(
  niveau: string,
  matiere: string,
  chapitre: string
): string {
  return `${niveau}::${matiere}::${chapitre}`;
}

export function loadSavedAiDiagrams(): Record<string, BiologyDiagramSpec[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(AI_DIAGRAMS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const result: Record<string, BiologyDiagramSpec[]> = {};
    for (const [key, list] of Object.entries(parsed)) {
      if (!Array.isArray(list)) continue;
      const validList: BiologyDiagramSpec[] = [];
      for (const item of list) {
        try {
          validList.push(validateAndNormalizeDiagram(item, { isAiGenerated: true }));
        } catch {
          // Ignore malformed entry
        }
      }
      if (validList.length > 0) {
        result[key] = validList;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveAiDiagrams(map: Record<string, BiologyDiagramSpec[]>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AI_DIAGRAMS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}
