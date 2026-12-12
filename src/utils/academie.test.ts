import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRADE_CATEGORIES,
  getChapitres,
  getMatieres,
  getNiveauxForCategory,
} from '../data/curriculum';
import {
  buildPdfFileName,
  calculatePercentage,
  computeDashboardSummary,
  formatEvaluationEntry,
  gradeQuiz,
  nettoyerTextePdf,
  type QuizQuestion,
} from './academie';

test('curriculum exposes all 4 grade categories from Lycée to Doctorat / Chercheur', () => {
  assert.equal(GRADE_CATEGORIES.length, 4);
  assert.deepEqual(
    GRADE_CATEGORIES.map((c) => c.id),
    ['lycee', 'licence', 'master', 'doctorat']
  );

  for (const cat of GRADE_CATEGORIES) {
    const niveaux = getNiveauxForCategory(cat.id);
    assert.ok(niveaux.length >= 2, `${cat.title} should have at least 2 sub-levels`);
    for (const niveau of niveaux) {
      const matieres = getMatieres(niveau);
      assert.ok(matieres.length >= 2, `${niveau} should have at least 2 subjects`);
      for (const matiere of matieres) {
        const chapitres = getChapitres(niveau, matiere);
        assert.ok(chapitres.length >= 2, `${matiere} should have at least 2 chapters`);
      }
    }
  }
});

test('calculatePercentage handles rounding and edge cases', () => {
  assert.equal(calculatePercentage(4, 5), 80);
  assert.equal(calculatePercentage(2, 3), 66.7);
  assert.equal(calculatePercentage(0, 0), 0);
  assert.equal(calculatePercentage(10, 5), 100);
});

test('gradeQuiz validates incomplete answers and computes exact score when complete', () => {
  const questions: QuizQuestion[] = [
    {
      question: 'Q1',
      options: ['A) Un', 'B) Deux', 'C) Trois', 'D) Quatre'],
      reponse_correcte: 'A) Un',
      explication: 'Exp 1',
    },
    {
      question: 'Q2',
      options: ['A) Alpha', 'B) Beta', 'C) Gamma', 'D) Delta'],
      reponse_correcte: 'B) Beta',
      explication: 'Exp 2',
    },
  ];

  const incomplete = gradeQuiz(questions, { 0: 'A) Un' });
  assert.equal(incomplete.valid, false);
  assert.deepEqual(incomplete.missingIndices, [1]);

  const complete = gradeQuiz(questions, { 0: 'A) Un', 1: 'C) Gamma' });
  assert.equal(complete.valid, true);
  assert.equal(complete.graded?.score, 1);
  assert.equal(complete.graded?.total, 2);
  assert.equal(complete.graded?.pourcentage, 50);
  assert.equal(complete.graded?.results[0].isCorrect, true);
  assert.equal(complete.graded?.results[1].isCorrect, false);
});

test('computeDashboardSummary aggregates quizzes, average, chapters, and subject averages', () => {
  const entries = [
    formatEvaluationEntry({
      id: '1',
      date: '2026-12-06 10:00',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'Cycle cellulaire, mitose et points de contrôle',
      score: 4,
      total: 5,
    }),
    formatEvaluationEntry({
      id: '2',
      date: '2026-12-06 11:00',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'Cycle cellulaire, mitose et points de contrôle',
      score: 5,
      total: 5,
    }),
    formatEvaluationEntry({
      id: '3',
      date: '2026-12-06 12:00',
      niveau: 'L2 (Licence 2)',
      matiere: 'Enzymologie & Métabolisme',
      chapitre: 'Cinétique enzymatique michaelienne (Km, Vmax, Lineweaver-Burk)',
      score: 3,
      total: 5,
    }),
  ];

  const summary = computeDashboardSummary(entries);
  assert.equal(summary.totalQuizzes, 3);
  assert.equal(summary.uniqueChapters, 2);
  assert.equal(summary.averagePercentage, 80);
  assert.equal(summary.subjectAverages[0].matiere, 'Biologie Cellulaire');
  assert.equal(summary.subjectAverages[0].moyenne, 90);
  assert.equal(summary.subjectAverages[1].matiere, 'Enzymologie & Métabolisme');
  assert.equal(summary.subjectAverages[1].moyenne, 60);
});

test('nettoyerTextePdf strips HTML tags and normalizes Greek/math characters', () => {
  const raw = '<details><summary>Correction</summary>α-hélice → β-feuillet ≤ 37°C</details>';
  const cleaned = nettoyerTextePdf(raw);
  assert.equal(cleaned, 'Correctionalpha-hélice -> beta-feuillet <= 37 degC');
});

test('buildPdfFileName produces clean ASCII filenames', () => {
  assert.equal(
    buildPdfFileName('Cours', "Réplication de l'ADN chez les procaryotes"),
    'Cours_Replication_de_l_ADN_chez_les_pr.pdf'
  );
  assert.equal(
    buildPdfFileName('TD', 'Équilibres acido-basiques'),
    'TD_Equilibres_acido_basiques.pdf'
  );
});
