import test from 'node:test';
import assert from 'node:assert/strict';
import { getNiveaux } from '../data/curriculum.ts';
import { YEARLY_EXAMS } from '../data/exams.ts';
import { getExamsForYear, isExamLocked } from './exams.ts';

test('every single academic year from Lycée to Chercheur has at least 2 complete exams on 20 points', () => {
  const niveaux = getNiveaux();
  assert.equal(niveaux.length, 10);

  for (const niveau of niveaux) {
    const exams = getExamsForYear(niveau);
    assert.ok(
      exams.length >= 2,
      `Expected at least 2 exams for "${niveau}", found ${exams.length}`
    );
    for (const exam of exams) {
      assert.equal(exam.totalPoints, 20);
      assert.ok(exam.durationMinutes >= 90);
      assert.ok(exam.enonceMarkdown.length > 350);
      assert.ok(exam.correctionMarkdown.length > 350);
      assert.equal(
        /maroc/i.test(exam.enonceMarkdown + exam.correctionMarkdown + exam.title),
        false,
        `Unexpected mention of Morocco in exam "${exam.id}"`
      );
    }
  }
  assert.ok(YEARLY_EXAMS.length >= 20);
});

test('isExamLocked unlocks the 1st exam per year on gratuit and unlocks all exams on premium/admin', () => {
  const tcExams = getExamsForYear('Tronc Commun (Lycée)');
  assert.equal(tcExams.length, 2);

  assert.equal(
    isExamLocked({
      examId: tcExams[0].id,
      niveau: 'Tronc Commun (Lycée)',
      role: 'guest',
      tier: 'gratuit',
    }),
    false
  );
  assert.equal(
    isExamLocked({
      examId: tcExams[1].id,
      niveau: 'Tronc Commun (Lycée)',
      role: 'guest',
      tier: 'gratuit',
    }),
    true
  );
  assert.equal(
    isExamLocked({
      examId: tcExams[1].id,
      niveau: 'Tronc Commun (Lycée)',
      role: 'guest',
      tier: 'premium',
    }),
    false
  );
  assert.equal(
    isExamLocked({
      examId: tcExams[1].id,
      niveau: 'Tronc Commun (Lycée)',
      role: 'admin',
      tier: 'gratuit',
    }),
    false
  );
});
