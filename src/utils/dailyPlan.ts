import { CURRICULUM } from '../data/curriculum.ts';

export interface DailyRecommendation {
  dateKey: string;
  formattedDate: string;
  niveau: string;
  matiere: string;
  chapitre: string;
  dayIndex: number;
  totalChaptersInLevel: number;
}

export interface ActionPlanStep {
  jour: number;
  titre: string;
  recherchePubMed: string;
  objectifCours: string;
  exercicePratique: string;
  validationQuiz: string;
  dureeMinutes: number;
}

export interface ActionPlan {
  id: string;
  createdAt: string;
  niveau: string;
  matiere: string;
  chapitre: string;
  horizonJours: number;
  minutesParJour: number;
  objectif: string;
  diagnostic: string;
  conseilsMethodo: string[];
  etapes: ActionPlanStep[];
  completedDays: number[];
}

export interface DailyCompletionRecord {
  dateKey: string;
  niveau: string;
  matiere: string;
  chapitre: string;
  completedAt: string;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function getDailyRecommendation(
  niveau: string,
  date: Date = new Date()
): DailyRecommendation {
  const subjects = CURRICULUM[niveau] ?? {};
  const pairs: Array<{ matiere: string; chapitre: string }> = [];

  for (const [matiere, chapitres] of Object.entries(subjects)) {
    for (const chapitre of chapitres) {
      pairs.push({ matiere, chapitre });
    }
  }

  const utcDays = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
  const index = pairs.length > 0 ? Math.abs(utcDays) % pairs.length : 0;
  const chosen = pairs[index] ?? { matiere: '', chapitre: '' };

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  return {
    dateKey: getLocalDateKey(date),
    formattedDate: formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1),
    niveau,
    matiere: chosen.matiere,
    chapitre: chosen.chapitre,
    dayIndex: index + 1,
    totalChaptersInLevel: pairs.length,
  };
}

export function toggleCompletedDay(completedDays: number[], jour: number): number[] {
  const set = new Set(completedDays);
  if (set.has(jour)) {
    set.delete(jour);
  } else {
    set.add(jour);
  }
  return Array.from(set).sort((a, b) => a - b);
}

export function computePlanProgress(plan: ActionPlan): {
  completedCount: number;
  totalCount: number;
  percentage: number;
} {
  const totalCount = plan.etapes.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const validDays = new Set(plan.etapes.map((e) => e.jour));
  const completedCount = plan.completedDays.filter((d) => validDays.has(d)).length;
  const percentage = Math.round((completedCount / totalCount) * 1000) / 10;
  return { completedCount, totalCount, percentage };
}

export function computeDailyStreak(
  records: DailyCompletionRecord[],
  today: Date = new Date()
): number {
  if (records.length === 0) return 0;
  const completedDates = new Set(records.map((r) => r.dateKey));
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (!completedDates.has(getLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!completedDates.has(getLocalDateKey(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (completedDates.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function formatActionPlanToMarkdown(plan: ActionPlan): string {
  const lines: string[] = [];
  lines.push(`## 1. Objectif et cadrage`);
  lines.push(
    `**Niveau :** ${plan.niveau} | **Matière :** ${plan.matiere} | **Chapitre :** ${plan.chapitre}`
  );
  lines.push(
    `**Durée :** ${plan.horizonJours} jours (${plan.minutesParJour} min/jour) | **Objectif :** ${plan.objectif}`
  );
  lines.push('');
  lines.push(plan.diagnostic);
  lines.push('');
  lines.push(`## 2. Méthodologie recommandée`);
  for (const conseil of plan.conseilsMethodo) {
    lines.push(`- ${conseil}`);
  }
  lines.push('');
  lines.push(`## 3. Programme détaillé jour par jour`);
  for (const step of plan.etapes) {
    const doneLabel = plan.completedDays.includes(step.jour) ? ' [Terminé]' : '';
    lines.push(`### Jour ${step.jour} : ${step.titre} (${step.dureeMinutes} min)${doneLabel}`);
    lines.push(`- **Cours :** ${step.objectifCours}`);
    lines.push(`- **Exercice / TD :** ${step.exercicePratique}`);
    lines.push(`- **Recherche PubMed :** ${step.recherchePubMed}`);
    lines.push(`- **Validation Quiz :** ${step.validationQuiz}`);
    lines.push('');
  }
  return lines.join('\n');
}
