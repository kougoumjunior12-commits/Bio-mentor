export type MathSegment =
  | { kind: 'text'; value: string }
  | { kind: 'sup'; value: string }
  | { kind: 'sub'; value: string }
  | { kind: 'bold'; value: string };

export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'code'; text: string }
  | { type: 'math'; text: string; parts: MathSegment[] };

export type MarkdownBlock =
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'h4'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'hr' };

const LATEX_OPERATOR_COMMANDS: Record<string, string> = {
  rightarrow: '→',
  to: '→',
  leftarrow: '←',
  leftrightarrow: '↔',
  rightleftharpoons: '⇌',
  uparrow: '↑',
  downarrow: '↓',
  cdot: '·',
  times: '×',
  ge: '≥',
  geq: '≥',
  le: '≤',
  leq: '≤',
  gg: '≫',
  ll: '≪',
  approx: '≈',
  sim: '∼',
  lesssim: '≲',
  neq: '≠',
  equiv: '≡',
  propto: '∝',
  dashv: '⊣',
  sum: '∑',
};

const LATEX_SYMBOL_COMMANDS: Record<string, string> = {
  circ: '°',
  ddagger: '‡',
  dots: '…',
  ldots: '…',
  varnothing: '∅',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  Delta: 'Δ',
  varepsilon: 'ε',
  epsilon: 'ε',
  zeta: 'ζ',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  Pi: 'Π',
  rho: 'ρ',
  sigma: 'σ',
  chi: 'χ',
  omega: 'ω',
  log: 'log',
  max: 'max',
  min: 'min',
};

function readBalancedBraces(src: string, braceStart: number): { content: string; nextIdx: number } {
  let depth = 0;
  let i = braceStart;
  while (i < src.length) {
    if (src[i] === '{') {
      depth += 1;
    } else if (src[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        return { content: src.slice(braceStart + 1, i), nextIdx: i + 1 };
      }
    }
    i += 1;
  }
  return { content: src.slice(braceStart + 1), nextIdx: src.length };
}

function readTexAtom(src: string, start: number): { atom: string; nextIdx: number } {
  let i = start;
  while (i < src.length && src[i] === ' ') {
    i += 1;
  }
  if (i >= src.length) {
    return { atom: '', nextIdx: src.length };
  }
  if (src[i] === '{') {
    const { content, nextIdx } = readBalancedBraces(src, i);
    return { atom: content, nextIdx };
  }
  if (src[i] === '\\') {
    const cmdMatch = /^\\([a-zA-Z]+|[^a-zA-Z])/.exec(src.slice(i));
    if (cmdMatch) {
      const cmdEnd = i + cmdMatch[0].length;
      if (
        (cmdMatch[1] === 'text' ||
          cmdMatch[1] === 'mathrm' ||
          cmdMatch[1] === 'mathbf' ||
          cmdMatch[1] === 'textbf') &&
        src[cmdEnd] === '{'
      ) {
        const inner = readBalancedBraces(src, cmdEnd);
        return { atom: src.slice(i, inner.nextIdx), nextIdx: inner.nextIdx };
      }
      return { atom: cmdMatch[0], nextIdx: cmdEnd };
    }
  }
  return { atom: src[i], nextIdx: i + 1 };
}

function hasTopLevelMathOperator(src: string): boolean {
  let parenDepth = 0;
  let braceDepth = 0;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (ch === '(' || ch === '[') parenDepth += 1;
    else if (ch === ')' || ch === ']') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '{') braceDepth += 1;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (parenDepth === 0 && braceDepth === 0) {
      if (ch === '+' || (ch === '-' && i > 0)) return true;
      if (
        ch === '\\' &&
        (src.slice(i).startsWith('\\cdot') || src.slice(i).startsWith('\\times'))
      ) {
        return true;
      }
    }
  }
  return false;
}

function pushMathSegment(
  out: MathSegment[],
  kind: MathSegment['kind'],
  value: string
): void {
  if (!value) return;
  const last = out[out.length - 1];
  if (last && last.kind === kind) {
    last.value += value;
  } else {
    out.push({ kind, value });
  }
}

function appendMathSegments(
  tex: string,
  out: MathSegment[],
  style: MathSegment['kind'] = 'text'
): void {
  let i = 0;
  while (i < tex.length) {
    const ch = tex[i];

    if (ch === '\\') {
      const nextCh = tex[i + 1];
      if (nextCh === '_') {
        pushMathSegment(out, style, '_');
        i += 2;
        continue;
      }
      if (nextCh === '%') {
        pushMathSegment(out, style, '%');
        i += 2;
        continue;
      }
      if (nextCh === ',' || nextCh === ';' || nextCh === ':' || nextCh === ' ') {
        pushMathSegment(out, style, ' ');
        i += 2;
        continue;
      }

      const cmdMatch = /^\\([a-zA-Z]+)/.exec(tex.slice(i));
      if (cmdMatch) {
        const cmd = cmdMatch[1];
        i += cmdMatch[0].length;

        if ((cmd === 'text' || cmd === 'mathrm') && tex[i] === '{') {
          const { content, nextIdx } = readBalancedBraces(tex, i);
          i = nextIdx;
          appendMathSegments(content, out, style);
          continue;
        }

        if ((cmd === 'mathbf' || cmd === 'textbf') && tex[i] === '{') {
          const { content, nextIdx } = readBalancedBraces(tex, i);
          i = nextIdx;
          const boldStyle = style === 'text' ? 'bold' : style;
          appendMathSegments(content, out, boldStyle);
          continue;
        }

        if (cmd === 'xrightarrow' && tex[i] === '{') {
          const { content, nextIdx } = readBalancedBraces(tex, i);
          i = nextIdx;
          pushMathSegment(out, style, '—(');
          appendMathSegments(content, out, style);
          pushMathSegment(out, style, ')→');
          continue;
        }

        if (cmd === 'frac') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const num = readTexAtom(tex, i);
          i = num.nextIdx;
          while (i < tex.length && tex[i] === ' ') i += 1;
          const den = readTexAtom(tex, i);
          i = den.nextIdx;

          const wrapNum = hasTopLevelMathOperator(num.atom.trim());
          const wrapDen = hasTopLevelMathOperator(den.atom.trim());
          if (wrapNum) pushMathSegment(out, style, '(');
          appendMathSegments(num.atom, out, style);
          if (wrapNum) pushMathSegment(out, style, ')');
          pushMathSegment(out, style, wrapNum || wrapDen ? ' / ' : '/');
          if (wrapDen) pushMathSegment(out, style, '(');
          appendMathSegments(den.atom, out, style);
          if (wrapDen) pushMathSegment(out, style, ')');
          continue;
        }

        if (cmd === 'sqrt') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const arg = readTexAtom(tex, i);
          i = arg.nextIdx;
          pushMathSegment(out, style, '√');
          const needsParens = /[+\-\s]/.test(arg.atom.trim());
          if (needsParens) pushMathSegment(out, style, '(');
          appendMathSegments(arg.atom, out, style);
          if (needsParens) pushMathSegment(out, style, ')');
          continue;
        }

        if (LATEX_OPERATOR_COMMANDS[cmd]) {
          const cmdStart = i - cmdMatch[0].length;
          const hadLeadingSpace = cmdStart > 0 && /\s/.test(tex[cmdStart - 1]);
          pushMathSegment(out, style, LATEX_OPERATOR_COMMANDS[cmd]);
          if (tex[i] === ' ' && !hadLeadingSpace) {
            i += 1;
          }
          continue;
        }

        if (LATEX_SYMBOL_COMMANDS[cmd]) {
          pushMathSegment(out, style, LATEX_SYMBOL_COMMANDS[cmd]);
          if (tex[i] === ' ' && /[a-zA-Z0-9]/.test(tex[i + 1] ?? '')) {
            i += 1;
          }
          continue;
        }

        pushMathSegment(out, style, cmd);
        continue;
      }

      i += 1;
      continue;
    }

    if (ch === '^') {
      const { atom, nextIdx } = readTexAtom(tex, i + 1);
      i = nextIdx;
      if (atom.trim() === '\\circ') {
        pushMathSegment(out, style, '°');
      } else {
        appendMathSegments(atom, out, style === 'sub' ? 'sub' : 'sup');
      }
      continue;
    }

    if (ch === '_') {
      const { atom, nextIdx } = readTexAtom(tex, i + 1);
      i = nextIdx;
      appendMathSegments(atom, out, style === 'sup' ? 'sup' : 'sub');
      continue;
    }

    if (tex.slice(i, i + 3) === '{,}') {
      pushMathSegment(out, style, ',');
      i += 3;
      continue;
    }

    if (ch === '{' || ch === '}') {
      i += 1;
      continue;
    }

    pushMathSegment(out, style, ch);
    i += 1;
  }
}

export function parseScientificMath(latex: string): MathSegment[] {
  const parts: MathSegment[] = [];
  appendMathSegments(latex, parts, 'text');
  return parts;
}

export function formatMathAsPlainText(latex: string): string {
  const parts = parseScientificMath(latex);
  return parts
    .map((part) => {
      if (part.kind === 'sub') {
        return /^[0-9]+$/.test(part.value) ? part.value : `_${part.value}`;
      }
      if (part.kind === 'sup') {
        if (part.value === '+' || part.value === '-' || part.value === '++') {
          return part.value;
        }
        return `^${part.value}`;
      }
      return part.value;
    })
    .join('');
}

export function parseInlineMarkdown(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\$\$[^$\n]+\$\$|\$[^$\n]+\$|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', text: raw.slice(2, -2) });
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', text: raw.slice(1, -1) });
    } else if (raw.startsWith('$$') && raw.endsWith('$$')) {
      const inner = raw.slice(2, -2);
      tokens.push({ type: 'math', text: inner, parts: parseScientificMath(inner) });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      const inner = raw.slice(1, -1);
      tokens.push({ type: 'math', text: inner, parts: parseScientificMath(inner) });
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push({ type: 'italic', text: raw.slice(1, -1) });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ type: 'text', text: input }];
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?$/.test(trimmed);
}

export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (/^---+$/.test(line) || /^\*\*\*+$/.test(line)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    if (line.startsWith('#### ')) {
      blocks.push({ type: 'h4', text: line.slice(5).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      blocks.push({ type: 'h1', text: line.slice(2).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') });
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (accumulate consecutive non-empty plain lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith('#') ||
        next.startsWith('> ') ||
        /^[-*+]\s+/.test(next) ||
        /^\d+\.\s+/.test(next) ||
        /^---+$/.test(next) ||
        (next.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(next);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    } else {
      i += 1;
    }
  }

  return blocks;
}

export function stripMarkdownInline(text: string): string {
  return parseInlineMarkdown(text)
    .map((token) => {
      if (token.type === 'bold' || token.type === 'italic') {
        return stripMarkdownInline(token.text);
      }
      if (token.type === 'math') {
        return formatMathAsPlainText(token.text);
      }
      return token.text;
    })
    .join('');
}
