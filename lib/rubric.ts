// No-AI short-answer checker: compares the learner's answer with the key points of a model answer
// written at build time. It gives feedback, not a final mark: the textbook is the authority.

export interface KeyPoint {
  /** What the point is about, shown in feedback. */
  readonly label: string;
  /** Any one of these phrases (case-insensitive, after normalising) counts as covering the point. */
  readonly anyOf: readonly string[];
}

export interface RubricResult {
  readonly covered: readonly string[];
  readonly missing: readonly string[];
  /** 0 to 100. */
  readonly percent: number;
  readonly verdict: 'strong' | 'partial' | 'weak' | 'empty';
}

/** Lower-cases, folds common symbols to words and keeps only letters, digits and single spaces. */
export function normalise(text: string): string {
  return ` ${text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/→|->/g, ' gives ')
    .replace(/[^a-z0-9+]+/g, ' ')
    .trim()} `;
}

function hasPhrase(normalisedAnswer: string, phrase: string): boolean {
  const p = normalise(phrase);
  return p.trim().length > 0 && normalisedAnswer.includes(p);
}

export function checkAnswer(answer: string, points: readonly KeyPoint[]): RubricResult {
  const text = normalise(answer);
  if (text.trim().length === 0) {
    return { covered: [], missing: points.map((p) => p.label), percent: 0, verdict: 'empty' };
  }
  const covered: string[] = [];
  const missing: string[] = [];
  for (const point of points) {
    if (point.anyOf.some((phrase) => hasPhrase(text, phrase))) covered.push(point.label);
    else missing.push(point.label);
  }
  const percent = points.length ? Math.round((covered.length / points.length) * 100) : 0;
  const verdict = percent >= 75 ? 'strong' : percent >= 40 ? 'partial' : 'weak';
  return { covered, missing, percent, verdict };
}
