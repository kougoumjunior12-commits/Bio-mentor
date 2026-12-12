import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULUM } from '../data/curriculum';
import {
  BUILTIN_DIAGRAMS,
  filterBuiltInDiagrams,
  getDiagramsForChapter,
} from '../data/diagrams';
import {
  DIAGRAM_PALETTE,
  validateAndNormalizeDiagram,
  wrapSvgLabel,
} from './diagrams';

test('BUILTIN_DIAGRAMS are all valid, colorful, unique, and never mention Morocco', () => {
  assert.ok(BUILTIN_DIAGRAMS.length >= 18, 'Expected at least 18 built-in diagrams');

  const ids = new Set<string>();
  const layouts = new Set<string>();

  for (const diag of BUILTIN_DIAGRAMS) {
    assert.ok(!ids.has(diag.id), `Duplicate diagram id: ${diag.id}`);
    ids.add(diag.id);
    layouts.add(diag.layout);

    const normalized = validateAndNormalizeDiagram(diag);
    assert.equal(normalized.title, diag.title);
    assert.ok(normalized.nodes.length >= 4, `${diag.id} should have >= 4 nodes`);
    assert.ok(normalized.legend.length >= 3, `${diag.id} should have >= 3 legend items`);
    assert.ok(normalized.takeaway.length >= 20, `${diag.id} takeaway too short`);

    const nodeIds = new Set(normalized.nodes.map((n) => n.id));
    assert.equal(nodeIds.size, normalized.nodes.length, `${diag.id} has duplicate node IDs`);

    for (const node of normalized.nodes) {
      assert.ok(DIAGRAM_PALETTE[node.color], `Invalid palette color ${node.color}`);
    }

    for (const conn of normalized.connections) {
      assert.ok(nodeIds.has(conn.fromId), `Unknown fromId ${conn.fromId} in ${diag.id}`);
      assert.ok(nodeIds.has(conn.toId), `Unknown toId ${conn.toId} in ${diag.id}`);
    }

    const combinedText = JSON.stringify(diag).toLowerCase();
    assert.equal(
      combinedText.includes('maroc'),
      false,
      `Forbidden mention of Maroc in diagram ${diag.id}`
    );
  }

  assert.deepEqual(
    Array.from(layouts).sort(),
    ['comparison', 'cycle', 'pathway', 'structure'],
    'Expected all 4 visual layouts to be represented in BUILTIN_DIAGRAMS'
  );
});

test('Every single chapter across all 10 years resolves to at least 1 valid colored diagram', () => {
  let chapterCount = 0;
  for (const [niveau, subjects] of Object.entries(CURRICULUM)) {
    for (const [matiere, chapters] of Object.entries(subjects)) {
      for (const chapitre of chapters) {
        chapterCount += 1;
        const matches = getDiagramsForChapter(niveau, matiere, chapitre);
        assert.ok(
          matches.length >= 1,
          `No diagram resolved for ${niveau} / ${matiere} / ${chapitre}`
        );
        assert.ok(matches[0].nodes.length >= 2);
      }
    }
  }
  assert.equal(chapterCount, 110, 'Expected 110 chapters in CURRICULUM');
});

test('filterBuiltInDiagrams filters accent-insensitively and by academic category', () => {
  const crisprResults = filterBuiltInDiagrams({ categoryId: 'all', query: 'édition génomique' });
  assert.ok(crisprResults.some((d) => d.id === 'diag-crispr-edition'));

  const doctoratOnly = filterBuiltInDiagrams({ categoryId: 'doctorat', query: '' });
  assert.ok(doctoratOnly.length >= 2);
  assert.ok(doctoratOnly.every((d) => d.categoryId === 'doctorat'));

  const none = filterBuiltInDiagrams({ categoryId: 'lycee', query: 'xyz_introuvable_999' });
  assert.equal(none.length, 0);
});

test('validateAndNormalizeDiagram normalizes partial AI output and rejects invalid inputs', () => {
  const normalized = validateAndNormalizeDiagram(
    {
      title: 'Cycle du glucose',
      layout: 'cycle',
      nodes: [
        { id: 'a', label: 'Étape A', color: 'emerald', description: 'Début du cycle' },
        { id: 'b', label: 'Étape B', color: 'unknown_color', description: 'Milieu' },
        { id: 'c', label: 'Étape C', color: 'amber', description: 'Fin' },
      ],
      connections: [],
    },
    { categoryId: 'licence', isAiGenerated: true }
  );

  assert.equal(normalized.isAiGenerated, true);
  assert.equal(normalized.categoryId, 'licence');
  assert.equal(normalized.nodes[1].color, 'sky');
  assert.equal(normalized.connections.length, 3, 'Should auto-wire missing cycle connections');
  assert.ok(normalized.legend.length >= 2, 'Should auto-generate legend from node colors');

  assert.throws(() => validateAndNormalizeDiagram({ title: 'Sans noeuds', nodes: [] }));
  assert.throws(() => validateAndNormalizeDiagram(null));
});

test('wrapSvgLabel wraps text within maxCharsPerLine and maxLines', () => {
  const lines = wrapSvgLabel('Phosphorylation oxydative dans les crêtes mitochondriales', 20, 2);
  assert.equal(lines.length, 2);
  assert.ok(lines.every((l) => l.length <= 21));
  assert.ok(lines[1].endsWith('…'));

  const shortLines = wrapSvgLabel('Glycolyse', 20, 2);
  assert.deepEqual(shortLines, ['Glycolyse']);
});
