import test from 'node:test';
import assert from 'node:assert/strict';
import { getAllOrderedChapters, getNiveaux } from '../data/curriculum';
import { getBuiltInCourse } from './courseLibrary';

test('every single curriculum chapter from Lycée to Chercheur has a complete multi-section built-in course', () => {
  const chapters = getAllOrderedChapters();
  assert.ok(chapters.length >= 100, `Expected >= 100 chapters, got ${chapters.length}`);
  assert.equal(getNiveaux().length, 10);

  for (const item of chapters) {
    const content = getBuiltInCourse(item.niveau, item.matiere, item.chapitre);
    assert.ok(
      content && content.length > 400,
      `Missing or too short built-in course for: ${item.niveau}::${item.matiere}::${item.chapitre}`
    );
    assert.ok(content.includes('## 1.'), `Missing section 1 for ${item.chapitre}`);
    assert.ok(content.includes('## 5.'), `Missing section 5 for ${item.chapitre}`);
    assert.ok(
      !content.toLowerCase().includes('maroc'),
      `Geographic restriction violated in ${item.chapitre}`
    );
  }
});
