import {
  CURRICULUM,
  getCategoryForNiveau,
  type GradeCategoryId,
} from '../data/curriculum.ts';

export interface CourseReference {
  categoryId: GradeCategoryId;
  niveau: string;
  matiere: string;
  chapitre: string;
  viewedAt?: string;
}

const OFFLINE_COURSES_KEY = 'biomentor_offline_courses_v1';
const RECENT_COURSES_KEY = 'biomentor_recent_courses_v1';
const MAX_RECENT_COURSES = 6;

export const POPULAR_COURSES: CourseReference[] = [
  {
    categoryId: 'lycee',
    niveau: '2ème Bac (Lycée)',
    matiere: 'Consommation de la Matière Organique & ATP',
    chapitre: 'Libération d’énergie emmagasinée dans la matière organique : glycolyse et respiration',
  },
  {
    categoryId: 'licence',
    niveau: 'L1 (Licence 1)',
    matiere: 'Biologie Cellulaire',
    chapitre: 'Organisation structurale de la cellule procaryote et eucaryote',
  },
  {
    categoryId: 'master',
    niveau: 'Master 1 (M1)',
    matiere: 'Génomique & Bioinformatique',
    chapitre: 'Assemblage de génomes, annotation fonctionnelle et alignements multiples',
  },
  {
    categoryId: 'doctorat',
    niveau: 'Doctorat',
    matiere: 'Épigénétique & Dynamique de la Chromatine',
    chapitre: 'Code des histones, complexes Polycomb/Trithorax et méthylation de l’ADN',
  },
];

export function searchCurriculumCourses(query: string, limit = 8): CourseReference[] {
  const normalized = query
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (!normalized) return [];

  const matches: CourseReference[] = [];
  for (const [niveau, matieresMap] of Object.entries(CURRICULUM)) {
    const categoryId = getCategoryForNiveau(niveau);
    for (const [matiere, chapitres] of Object.entries(matieresMap)) {
      for (const chapitre of chapitres) {
        const haystack = `${niveau} ${matiere} ${chapitre}`
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
        if (haystack.includes(normalized)) {
          matches.push({ categoryId, niveau, matiere, chapitre });
          if (matches.length >= limit) {
            return matches;
          }
        }
      }
    }
  }
  return matches;
}

export function mergeRecentCourses(
  existing: CourseReference[],
  added: CourseReference
): CourseReference[] {
  const key = `${added.niveau}::${added.matiere}::${added.chapitre}`;
  const filtered = existing.filter(
    (item) => `${item.niveau}::${item.matiere}::${item.chapitre}` !== key
  );
  return [
    {
      ...added,
      viewedAt: added.viewedAt ?? new Date().toISOString(),
    },
    ...filtered,
  ].slice(0, MAX_RECENT_COURSES);
}

export function sanitizeOfflineCourses(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const clean: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof key === 'string' && typeof value === 'string') {
      clean[key] = value;
    }
  }
  return clean;
}

export function sanitizeRecentCourses(raw: unknown): CourseReference[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const validCategories = new Set<GradeCategoryId>(['lycee', 'licence', 'master', 'doctorat']);
  const clean: CourseReference[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }
    const candidate = item as Record<string, unknown>;
    if (
      typeof candidate.niveau !== 'string' ||
      !candidate.niveau.trim() ||
      typeof candidate.matiere !== 'string' ||
      !candidate.matiere.trim() ||
      typeof candidate.chapitre !== 'string' ||
      !candidate.chapitre.trim()
    ) {
      continue;
    }
    const categoryId =
      typeof candidate.categoryId === 'string' && validCategories.has(candidate.categoryId as GradeCategoryId)
        ? (candidate.categoryId as GradeCategoryId)
        : getCategoryForNiveau(candidate.niveau);
    clean.push({
      categoryId,
      niveau: candidate.niveau,
      matiere: candidate.matiere,
      chapitre: candidate.chapitre,
      viewedAt: typeof candidate.viewedAt === 'string' ? candidate.viewedAt : undefined,
    });
  }
  return clean.slice(0, MAX_RECENT_COURSES);
}

export function loadOfflineCourses(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(OFFLINE_COURSES_KEY);
    if (!raw) return {};
    return sanitizeOfflineCourses(JSON.parse(raw) as unknown);
  } catch {
    return {};
  }
}

export function saveOfflineCourses(courses: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OFFLINE_COURSES_KEY, JSON.stringify(courses));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadRecentCourses(): CourseReference[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_COURSES_KEY);
    if (!raw) return [];
    return sanitizeRecentCourses(JSON.parse(raw) as unknown);
  } catch {
    return [];
  }
}

export function saveRecentCourses(recent: CourseReference[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RECENT_COURSES_KEY, JSON.stringify(recent));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
