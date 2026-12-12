import { YEARLY_EXAMS, type YearlyExam } from '../data/exams.ts';
import { getNiveaux } from '../data/curriculum.ts';
import { hasUnlimitedAccess, type SubscriptionTier, type UserRole } from './accessControl.ts';

export function getExamsForYear(niveau: string): YearlyExam[] {
  return YEARLY_EXAMS.filter((exam) => exam.niveau === niveau);
}

export function getAllExams(): YearlyExam[] {
  return YEARLY_EXAMS;
}

export function getExamById(id: string): YearlyExam | undefined {
  return YEARLY_EXAMS.find((exam) => exam.id === id);
}

export function getExamYearsWithCounts(): Array<{ niveau: string; count: number }> {
  return getNiveaux().map((niveau) => ({
    niveau,
    count: getExamsForYear(niveau).length,
  }));
}

/**
 * Pour l'offre gratuite : le 1er examen de chaque année est libre d'accès afin que chacun
 * puisse s'entraîner immédiatement ; les suivants sont débloqués en Premium/VIP/Admin.
 */
export function isExamLocked(params: {
  examId: string;
  niveau: string;
  role: UserRole;
  tier: SubscriptionTier;
}): boolean {
  if (hasUnlimitedAccess(params.role, params.tier)) {
    return false;
  }
  const examsInYear = getExamsForYear(params.niveau);
  const idx = examsInYear.findIndex((item) => item.id === params.examId);
  if (idx === -1) return false;
  return idx >= 1;
}
