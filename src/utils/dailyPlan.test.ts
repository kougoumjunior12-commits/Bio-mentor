import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDailyStreak,
  computePlanProgress,
  formatActionPlanToMarkdown,
  getDailyRecommendation,
  toggleCompletedDay,
  type ActionPlan,
  type DailyCompletionRecord,
} from './dailyPlan';

test('getDailyRecommendation rotates chapters across consecutive days for a given level', () => {
  const day1 = new Date(2026, 11, 6);
  const day2 = new Date(2026, 11, 7);

  const rec1 = getDailyRecommendation('L1 (Licence 1)', day1);
  const rec2 = getDailyRecommendation('L1 (Licence 1)', day2);

  assert.equal(rec1.dateKey, '2026-12-06');
  assert.equal(rec2.dateKey, '2026-12-07');
  assert.ok(rec1.matiere.length > 0);
  assert.ok(rec1.chapitre.length > 0);
  assert.notEqual(rec1.chapitre, rec2.chapitre);
});

test('toggleCompletedDay toggles and sorts day numbers cleanly', () => {
  let days = toggleCompletedDay([], 3);
  assert.deepEqual(days, [3]);
  days = toggleCompletedDay(days, 1);
  assert.deepEqual(days, [1, 3]);
  days = toggleCompletedDay(days, 3);
  assert.deepEqual(days, [1]);
});

test('computePlanProgress calculates exact completion ratio', () => {
  const plan: ActionPlan = {
    id: 'p1',
    createdAt: '2026-12-06 10:00',
    niveau: 'L2 (Licence 2)',
    matiere: 'Enzymologie & Métabolisme',
    chapitre: 'Cinétique enzymatique michaelienne (Km, Vmax, Lineweaver-Burk)',
    horizonJours: 3,
    minutesParJour: 45,
    objectif: 'Préparation aux partiels',
    diagnostic: 'Maîtriser les équations de Michaelis-Menten.',
    conseilsMethodo: ['Refaire les tracés doubles inverses'],
    etapes: [
      {
        jour: 1,
        titre: 'Fondamentaux Km et Vmax',
        recherchePubMed: 'Michaelis-Menten enzyme kinetics review',
        objectifCours: 'Lire le cours sur la cinétique',
        exercicePratique: 'TD calcul de Km',
        validationQuiz: 'Quiz 5 questions >= 80%',
        dureeMinutes: 45,
      },
      {
        jour: 2,
        titre: 'Inhibitions enzymatiques',
        recherchePubMed: 'competitive noncompetitive enzyme inhibition',
        objectifCours: 'Comparer compétitive et non-compétitive',
        exercicePratique: 'Interprétation de graphiques',
        validationQuiz: 'Quiz 5 questions >= 80%',
        dureeMinutes: 45,
      },
      {
        jour: 3,
        titre: 'Synthèse et examen blanc',
        recherchePubMed: 'allosteric enzyme regulation metabolism',
        objectifCours: 'Révision synthèse',
        exercicePratique: 'Cas expérimental complet',
        validationQuiz: 'Quiz 10 questions >= 85%',
        dureeMinutes: 45,
      },
    ],
    completedDays: [1, 2],
  };

  const progress = computePlanProgress(plan);
  assert.equal(progress.completedCount, 2);
  assert.equal(progress.totalCount, 3);
  assert.equal(progress.percentage, 66.7);

  const md = formatActionPlanToMarkdown(plan);
  assert.ok(md.includes('Jour 1 : Fondamentaux Km et Vmax (45 min) [Terminé]'));
  assert.ok(md.includes('Jour 3 : Synthèse et examen blanc (45 min)'));
});

test('computeDailyStreak counts consecutive daily completions', () => {
  const today = new Date(2026, 11, 6);
  const records: DailyCompletionRecord[] = [
    {
      dateKey: '2026-12-06',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'C1',
      completedAt: '2026-12-06 14:00',
    },
    {
      dateKey: '2026-12-05',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'C2',
      completedAt: '2026-12-05 18:00',
    },
    {
      dateKey: '2026-12-03',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'C3',
      completedAt: '2026-12-03 19:00',
    },
  ];

  assert.equal(computeDailyStreak(records, today), 2);
  assert.equal(computeDailyStreak([], today), 0);
});
