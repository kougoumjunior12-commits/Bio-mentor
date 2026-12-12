import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mergeRecentCourses,
  sanitizeOfflineCourses,
  sanitizeRecentCourses,
  searchCurriculumCourses,
  type CourseReference,
} from './offlineCache.ts';

test('sanitizeOfflineCourses rejects arrays, primitives, and non-string values', () => {
  assert.deepEqual(sanitizeOfflineCourses(null), {});
  assert.deepEqual(sanitizeOfflineCourses(['bad']), {});
  assert.deepEqual(sanitizeOfflineCourses('string'), {});
  assert.deepEqual(
    sanitizeOfflineCourses({
      validKey: '# Cours',
      badNumber: 42,
      badNull: null,
    }),
    { validKey: '# Cours' }
  );
});

test('sanitizeRecentCourses filters corrupted entries and keeps valid courses', () => {
  assert.deepEqual(sanitizeRecentCourses(null), []);
  assert.deepEqual(sanitizeRecentCourses({ notArray: true }), []);

  const cleaned = sanitizeRecentCourses([
    null,
    'broken',
    { niveau: 'L1 (Licence 1)', matiere: '', chapitre: 'Cellule' },
    {
      categoryId: 'lycee',
      niveau: '2ème Bac (Lycée)',
      matiere: 'Génétique',
      chapitre: 'Réplication ADN',
    },
    {
      categoryId: 'invalid-cat',
      niveau: 'Master 1 (M1)',
      matiere: 'Biochimie',
      chapitre: 'Enzymologie',
    },
  ]);

  assert.equal(cleaned.length, 2);
  assert.equal(cleaned[0]?.categoryId, 'lycee');
  assert.equal(cleaned[1]?.categoryId, 'master');
});

test('searchCurriculumCourses finds curriculum topics accent-insensitively', () => {
  const results = searchCurriculumCourses('glycolyse', 5);
  assert.ok(results.length >= 1);
  assert.ok(results[0]?.chapitre.toLowerCase().includes('glycolyse'));
});

test('mergeRecentCourses deduplicates and caps list at 6 items', () => {
  let list: CourseReference[] = [];
  for (let i = 1; i <= 8; i += 1) {
    list = mergeRecentCourses(list, {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: `Chapitre ${i}`,
    });
  }
  assert.equal(list.length, 6);
  assert.equal(list[0]?.chapitre, 'Chapitre 8');
});
