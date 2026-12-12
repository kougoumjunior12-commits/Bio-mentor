import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatMathAsPlainText,
  parseInlineMarkdown,
  parseMarkdownBlocks,
  parseScientificMath,
  stripMarkdownInline,
} from './markdown';

test('parseMarkdownBlocks parses headings, lists, blockquotes, tables, and paragraphs', () => {
  const md = `
# Titre Principal
## Mécanismes cellulaires
### Étape 1

Un paragraphe avec **gras** et \`ATP\`.

- Premier point
- Deuxième point

1. Étape un
2. Étape deux

> Note importante pour l'examen.

| Paramètre | Valeur |
| --- | --- |
| Km | 2.4 mM |
| Vmax | 18 umol/min |
`;

  const blocks = parseMarkdownBlocks(md);
  assert.equal(blocks[0].type, 'h1');
  assert.equal(blocks[1].type, 'h2');
  assert.equal(blocks[2].type, 'h3');
  assert.equal(blocks[3].type, 'paragraph');
  assert.equal(blocks[4].type, 'list');
  if (blocks[4].type === 'list') {
    assert.equal(blocks[4].ordered, false);
    assert.equal(blocks[4].items.length, 2);
  }
  assert.equal(blocks[5].type, 'list');
  if (blocks[5].type === 'list') {
    assert.equal(blocks[5].ordered, true);
    assert.equal(blocks[5].items.length, 2);
  }
  assert.equal(blocks[6].type, 'blockquote');
  assert.equal(blocks[7].type, 'table');
  if (blocks[7].type === 'table') {
    assert.deepEqual(blocks[7].headers, ['Paramètre', 'Valeur']);
    assert.equal(blocks[7].rows.length, 2);
  }
});

test('parseInlineMarkdown tokenizes bold, italic, and inline code', () => {
  const tokens = parseInlineMarkdown('La **synthèse** de *l’ARN* via `ARN polymérase`.');
  assert.deepEqual(tokens, [
    { type: 'text', text: 'La ' },
    { type: 'bold', text: 'synthèse' },
    { type: 'text', text: ' de ' },
    { type: 'italic', text: 'l’ARN' },
    { type: 'text', text: ' via ' },
    { type: 'code', text: 'ARN polymérase' },
    { type: 'text', text: '.' },
  ]);
});

test('parseScientificMath converts chemical, genetic, and kinetic formulas cleanly', () => {
  assert.deepEqual(parseScientificMath('\\text{TiO}_2'), [
    { kind: 'text', value: 'TiO' },
    { kind: 'sub', value: '2' },
  ]);

  assert.deepEqual(parseScientificMath('A\\cdot T \\rightarrow G\\cdot C'), [
    { kind: 'text', value: 'A·T → G·C' },
  ]);

  assert.deepEqual(parseScientificMath('95^\\circ\\text{C}'), [
    { kind: 'text', value: '95°C' },
  ]);

  assert.deepEqual(parseScientificMath('NADH,H^+'), [
    { kind: 'text', value: 'NADH,H' },
    { kind: 'sup', value: '+' },
  ]);

  assert.deepEqual(parseScientificMath('\\Delta\\Delta C_t'), [
    { kind: 'text', value: 'ΔΔC' },
    { kind: 'sub', value: 't' },
  ]);

  assert.deepEqual(parseScientificMath('> 90'), [{ kind: 'text', value: '> 90' }]);
});

test('formatMathAsPlainText formats fractions, roots, arrows, and exponents without LaTeX syntax', () => {
  assert.equal(
    formatMathAsPlainText('v_0 = \\frac{V_{\\max} \\cdot [S]}{K_m + [S]}'),
    'v0 = (V_max · [S]) / (K_m + [S])'
  );
  assert.equal(formatMathAsPlainText('q = \\sqrt{0{,}0004} = 0{,}02'), 'q = √0,0004 = 0,02');
  assert.equal(
    formatMathAsPlainText("5'\\text{-NGG-}3'"),
    "5'-NGG-3'"
  );
  assert.equal(
    formatMathAsPlainText('6\\,CO_2 + 6\\,H_2O \\xrightarrow{\\text{Lumière}} C_6H_{12}O_6 + 6\\,O_2'),
    '6 CO2 + 6 H2O —(Lumière)→ C6H12O6 + 6 O2'
  );
  assert.equal(formatMathAsPlainText('20\\,000 \\times 0{,}05 = \\mathbf{1\\,000}'), '20 000 × 0,05 = 1 000');
});

test('stripMarkdownInline removes inline formatting and LaTeX math markers cleanly', () => {
  assert.equal(stripMarkdownInline('**Bold** and *italic* and `code`'), 'Bold and italic and code');
  assert.equal(
    stripMarkdownInline('**$T_{\\text{ex}}$ progéniteurs** à $95^\\circ\\text{C}$ ($A\\cdot T \\rightarrow G\\cdot C$)'),
    'T_ex progéniteurs à 95°C (A·T → G·C)'
  );
  assert.equal(
    stripMarkdownInline('$$p^2\\,(AA) + 2pq\\,(Aa) + q^2\\,(aa) = 1$$'),
    'p^2 (AA) + 2pq (Aa) + q^2 (aa) = 1'
  );
});
