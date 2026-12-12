import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildChapterKey,
  computeGlobalMasteryStats,
  computeYearMasteryStats,
  toggleCompletedExamInState,
  toggleMasteredChapterInState,
  type SelfStudyProgressState,
} from './selfStudyProgress.ts';
import { getChapitres, getMatieres } from '../data/curriculum.ts';

test('toggleMasteredChapterInState and toggleCompletedExamInState add and remove IDs cleanly', () => {
  let state: SelfStudyProgressState = { masteredChapters: [], completedExams: [] };
  const key = buildChapterKey(
    'Tronc Commun (Lycée)',
    'Écologie & Environnement',
    'Sortie écologique et facteurs édaphiques et climatiques'
  );

  state = toggleMasteredChapterInState(state, key);
  assert.deepEqual(state.masteredChapters, [key]);
  state = toggleMasteredChapterInState(state, key);
  assert.deepEqual(state.masteredChapters, []);

  state = toggleCompletedExamInState(state, 'exam-tc-s1');
  assert.deepEqual(state.completedExams, ['exam-tc-s1']);
  state = toggleCompletedExamInState(state, 'exam-tc-s1');
  assert.deepEqual(state.completedExams, []);
});

test('computeYearMasteryStats and computeGlobalMasteryStats calculate accurate totals and percentages', () => {
  const niveau = 'Tronc Commun (Lycée)';
  const firstMatiere = getMatieres(niveau)[0] ?? '';
  const firstChapter = getChapitres(niveau, firstMatiere)[0] ?? '';
  const secondChapter = getChapitres(niveau, firstMatiere)[1] ?? '';

  const mastered = [
    buildChapterKey(niveau, firstMatiere, firstChapter),
    buildChapterKey(niveau, firstMatiere, secondChapter),
  ];

  const yearStats = computeYearMasteryStats(niveau, mastered);
  assert.equal(yearStats.completed, 2);
  assert.ok(yearStats.total >= 9);
  assert.equal(yearStats.percentage, Math.round((2 / yearStats.total) * 100));

  const globalStats = computeGlobalMasteryStats(mastered);
  assert.equal(globalStats.completed, 2);
  assert.ok(globalStats.total >= 100);
  assert.ok(globalStats.percentage >= 1);
});
