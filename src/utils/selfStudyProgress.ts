import { getAllOrderedChapters, getChapitres, getMatieres } from '../data/curriculum.ts';

export interface SelfStudyProgressState {
  masteredChapters: string[];
  completedExams: string[];
}

const STORAGE_KEY = 'biomentor_self_study_v1';

export function buildChapterKey(niveau: string, matiere: string, chapitre: string): string {
  return `${niveau}::${matiere}::${chapitre}`;
}

export function loadSelfStudyProgress(): SelfStudyProgressState {
  if (typeof window === 'undefined') {
    return { masteredChapters: [], completedExams: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { masteredChapters: [], completedExams: [] };
    const parsed = JSON.parse(raw) as Partial<SelfStudyProgressState>;
    return {
      masteredChapters: Array.isArray(parsed.masteredChapters)
        ? parsed.masteredChapters.filter((item): item is string => typeof item === 'string')
        : [],
      completedExams: Array.isArray(parsed.completedExams)
        ? parsed.completedExams.filter((item): item is string => typeof item === 'string')
        : [],
    };
  } catch {
    return { masteredChapters: [], completedExams: [] };
  }
}

export function saveSelfStudyProgress(state: SelfStudyProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleMasteredChapterInState(
  state: SelfStudyProgressState,
  chapterKey: string
): SelfStudyProgressState {
  const exists = state.masteredChapters.includes(chapterKey);
  const masteredChapters = exists
    ? state.masteredChapters.filter((k) => k !== chapterKey)
    : [...state.masteredChapters, chapterKey];
  return { ...state, masteredChapters };
}

export function toggleCompletedExamInState(
  state: SelfStudyProgressState,
  examId: string
): SelfStudyProgressState {
  const exists = state.completedExams.includes(examId);
  const completedExams = exists
    ? state.completedExams.filter((id) => id !== examId)
    : [...state.completedExams, examId];
  return { ...state, completedExams };
}

export function computeYearMasteryStats(
  niveau: string,
  masteredChapters: string[]
): { completed: number; total: number; percentage: number } {
  const masteredSet = new Set(masteredChapters);
  let total = 0;
  let completed = 0;

  for (const matiere of getMatieres(niveau)) {
    for (const chapitre of getChapitres(niveau, matiere)) {
      total += 1;
      if (masteredSet.has(buildChapterKey(niveau, matiere, chapitre))) {
        completed += 1;
      }
    }
  }

  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percentage };
}

export function computeGlobalMasteryStats(masteredChapters: string[]): {
  completed: number;
  total: number;
  percentage: number;
} {
  const masteredSet = new Set(masteredChapters);
  const all = getAllOrderedChapters();
  let completed = 0;
  for (const item of all) {
    if (masteredSet.has(buildChapterKey(item.niveau, item.matiere, item.chapitre))) {
      completed += 1;
    }
  }
  const percentage = all.length > 0 ? Math.round((completed / all.length) * 100) : 0;
  return { completed, total: all.length, percentage };
}
