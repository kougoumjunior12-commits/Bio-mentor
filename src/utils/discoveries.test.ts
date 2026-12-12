import test from 'node:test';
import assert from 'node:assert/strict';
import { getChapitres } from '../data/curriculum.ts';
import { DISCOVERY_ERAS, SCIENTIFIC_DISCOVERIES } from '../data/discoveries.ts';
import { filterDiscoveries } from './discoveries.ts';

test('every historical era has discoveries linked to valid curriculum chapters and zero Morocco mentions', () => {
  assert.ok(SCIENTIFIC_DISCOVERIES.length >= 24);

  for (const era of DISCOVERY_ERAS) {
    const items = filterDiscoveries({ era: era.id, query: '' });
    assert.ok(items.length >= 3, `Expected at least 3 discoveries in era "${era.id}"`);
  }

  for (const item of SCIENTIFIC_DISCOVERIES) {
    const chapters = getChapitres(item.linkedCourse.niveau, item.linkedCourse.matiere);
    assert.ok(
      chapters.includes(item.linkedCourse.chapitre),
      `Invalid linked course in discovery "${item.id}": ${item.linkedCourse.niveau} -> ${item.linkedCourse.matiere} -> ${item.linkedCourse.chapitre}`
    );

    const fullText = `${item.title} ${item.researchers} ${item.summary} ${item.beforeDiscovery} ${item.keyExperiment} ${item.impactToday}`;
    assert.equal(
      /maroc/i.test(fullText),
      false,
      `Unexpected mention of Morocco in discovery "${item.id}"`
    );
  }
});

test('filterDiscoveries searches accent-insensitively and preserves chronological order', () => {
  const all = filterDiscoveries({ era: 'all', query: '' });
  for (let i = 1; i < all.length; i += 1) {
    assert.ok(all[i].yearSort >= all[i - 1].yearSort);
  }

  const crispr = filterDiscoveries({ era: 'all', query: 'édition génomique' });
  assert.ok(crispr.some((d) => d.id === 'disc-crispr-cas9'));

  const dna = filterDiscoveries({ era: 'xx-siecle', query: 'ADN' });
  assert.ok(dna.some((d) => d.id === 'disc-double-helice'));
});
