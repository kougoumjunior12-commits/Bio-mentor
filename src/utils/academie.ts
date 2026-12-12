export interface ProgressionEntry {
  id: string;
  date: string;
  niveau: string;
  matiere: string;
  chapitre: string;
  score: number;
  total: number;
  pourcentage: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  reponse_correcte: string;
  explication: string;
}

export interface GradedQuestionResult {
  index: number;
  question: string;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  explication: string;
}

export interface GradedQuiz {
  score: number;
  total: number;
  pourcentage: number;
  results: GradedQuestionResult[];
}

export interface SubjectAverage {
  matiere: string;
  moyenne: number;
  count: number;
}

export interface DashboardSummary {
  totalQuizzes: number;
  averagePercentage: number;
  uniqueChapters: number;
  subjectAverages: SubjectAverage[];
}

export function calculatePercentage(score: number, total: number): number {
  if (total <= 0) return 0;
  const clampedScore = Math.max(0, Math.min(score, total));
  return Math.round((clampedScore / total) * 1000) / 10;
}

export function formatTimestamp(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function formatEvaluationEntry(input: {
  niveau: string;
  matiere: string;
  chapitre: string;
  score: number;
  total: number;
  date?: string;
  id?: string;
}): ProgressionEntry {
  return {
    id: input.id ?? `eval_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: input.date ?? formatTimestamp(),
    niveau: input.niveau,
    matiere: input.matiere,
    chapitre: input.chapitre,
    score: input.score,
    total: input.total,
    pourcentage: calculatePercentage(input.score, input.total),
  };
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: Record<number, string | undefined>
): { valid: boolean; missingIndices: number[]; graded?: GradedQuiz } {
  const missingIndices: number[] = [];
  for (let i = 0; i < questions.length; i += 1) {
    if (!answers[i]) {
      missingIndices.push(i);
    }
  }

  if (missingIndices.length > 0 || questions.length === 0) {
    return { valid: false, missingIndices };
  }

  let score = 0;
  const results: GradedQuestionResult[] = questions.map((q, index) => {
    const selectedOption = answers[index] ?? '';
    const isCorrect = selectedOption === q.reponse_correcte;
    if (isCorrect) score += 1;
    return {
      index,
      question: q.question,
      selectedOption,
      correctOption: q.reponse_correcte,
      isCorrect,
      explication: q.explication,
    };
  });

  const total = questions.length;
  return {
    valid: true,
    missingIndices: [],
    graded: {
      score,
      total,
      pourcentage: calculatePercentage(score, total),
      results,
    },
  };
}

export function computeDashboardSummary(entries: ProgressionEntry[]): DashboardSummary {
  if (entries.length === 0) {
    return {
      totalQuizzes: 0,
      averagePercentage: 0,
      uniqueChapters: 0,
      subjectAverages: [],
    };
  }

  const totalPercentage = entries.reduce((sum, entry) => sum + entry.pourcentage, 0);
  const chaptersSet = new Set(entries.map((entry) => entry.chapitre));
  const bySubject = new Map<string, { sum: number; count: number }>();

  for (const entry of entries) {
    const current = bySubject.get(entry.matiere) ?? { sum: 0, count: 0 };
    current.sum += entry.pourcentage;
    current.count += 1;
    bySubject.set(entry.matiere, current);
  }

  const subjectAverages: SubjectAverage[] = Array.from(bySubject.entries())
    .map(([matiere, agg]) => ({
      matiere,
      moyenne: Math.round((agg.sum / agg.count) * 10) / 10,
      count: agg.count,
    }))
    .sort((a, b) => b.moyenne - a.moyenne);

  return {
    totalQuizzes: entries.length,
    averagePercentage: Math.round((totalPercentage / entries.length) * 10) / 10,
    uniqueChapters: chaptersSet.size,
    subjectAverages,
  };
}

export function nettoyerTextePdf(texte: string): string {
  let clean = texte.replace(/<[^>]+>/g, '');
  const replacements: Record<string, string> = {
    '’': "'",
    '‘': "'",
    '“': '"',
    '”': '"',
    '«': '"',
    '»': '"',
    '–': '-',
    '—': '-',
    '→': '->',
    '←': '<-',
    '↔': '<->',
    '⇌': '<->',
    '↑': 'haut',
    '↓': 'bas',
    '≤': '<=',
    '≥': '>=',
    '≪': '<<',
    '≫': '>>',
    '≠': '!=',
    '≈': '~=',
    '∼': '~',
    '≲': '<=',
    '≡': '=',
    '∝': ' prop. ',
    '⊣': '-|',
    '‡': '++',
    '×': 'x',
    '·': '.',
    '…': '...',
    '∅': '0',
    '∑': 'Somme ',
    '√': 'racine ',
    'α': 'alpha',
    'β': 'beta',
    'γ': 'gamma',
    'δ': 'delta',
    'Δ': 'Delta',
    'ε': 'epsilon',
    'ζ': 'zeta',
    'κ': 'kappa',
    'λ': 'lambda',
    'µ': 'u',
    'μ': 'u',
    'Π': 'Pi',
    'ρ': 'rho',
    'σ': 'sigma',
    'χ': 'chi',
    'ω': 'omega',
    'Ω': 'Ohm',
    '°': ' deg',
    '•': '-',
  };

  for (const [k, v] of Object.entries(replacements)) {
    clean = clean.split(k).join(v);
  }

  return clean;
}

export function buildPdfFileName(
  prefix: 'Cours' | 'TD' | 'Plan' | 'Memoire' | 'Soutenance' | 'Examen',
  chapitre: string
): string {
  const normalized = chapitre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);

  return `${prefix}_${normalized || 'Document'}.pdf`;
}
