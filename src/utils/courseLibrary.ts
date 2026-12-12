import { COURSES_LYCEE } from '../data/coursesLycee.ts';
import { COURSES_LICENCE } from '../data/coursesLicence.ts';
import { COURSES_MASTER_DOCTORAT } from '../data/coursesMasterDoctorat.ts';
import { buildChapterKey } from './selfStudyProgress.ts';

export const BUILT_IN_COURSES: Record<string, string> = {
  ...COURSES_LYCEE,
  ...COURSES_LICENCE,
  ...COURSES_MASTER_DOCTORAT,
};

export function getBuiltInCourse(
  niveau: string,
  matiere: string,
  chapitre: string
): string | null {
  const key = buildChapterKey(niveau, matiere, chapitre);
  return BUILT_IN_COURSES[key] ?? null;
}

export function hasBuiltInCourse(
  niveau: string,
  matiere: string,
  chapitre: string
): boolean {
  return getBuiltInCourse(niveau, matiere, chapitre) !== null;
}
