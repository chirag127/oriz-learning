// Multiple-choice quiz and timed mock test logic. Pure functions.

export interface Mcq {
  readonly q: string;
  readonly options: readonly string[];
  /** 0-based index into options. */
  readonly answer: number;
  readonly explanation: string;
}

export interface QuizResult {
  readonly correct: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly total: number;
  readonly percent: number;
  /** Marks with the given scheme (for example +4 / -1). */
  readonly marks: number;
  readonly maxMarks: number;
}

export interface MarkingScheme {
  readonly correct: number;
  readonly wrong: number;
}

export const DEFAULT_SCHEME: MarkingScheme = { correct: 1, wrong: 0 };

/** Scores answers. `chosen[i]` is the picked option index, or -1 / undefined when skipped. */
export function scoreQuiz(
  questions: readonly Mcq[],
  chosen: readonly (number | undefined)[],
  scheme: MarkingScheme = DEFAULT_SCHEME,
): QuizResult {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  questions.forEach((question, index) => {
    const pick = chosen[index];
    if (pick === undefined || pick < 0) skipped += 1;
    else if (pick === question.answer) correct += 1;
    else wrong += 1;
  });
  const total = questions.length;
  return {
    correct,
    wrong,
    skipped,
    total,
    percent: total ? Math.round((correct / total) * 100) : 0,
    marks: correct * scheme.correct - wrong * scheme.wrong,
    maxMarks: total * scheme.correct,
  };
}

/** Deterministic pseudo-random numbers (mulberry32), so a seed gives the same test again. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle that returns a new array. */
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i] as T;
    out[i] = out[j] as T;
    out[j] = tmp;
  }
  return out;
}

/** Shuffles the options of one question and keeps `answer` pointing at the right option. */
export function shuffleOptions(question: Mcq, rng: () => number = Math.random): Mcq {
  const paired = question.options.map((text, i) => ({ text, correct: i === question.answer }));
  const mixed = shuffle(paired, rng);
  return { ...question, options: mixed.map((p) => p.text), answer: mixed.findIndex((p) => p.correct) };
}

/** Picks `count` questions from a pool and shuffles options; the same seed gives the same paper. */
export function buildPaper(pool: readonly Mcq[], count: number, seed: number): Mcq[] {
  const rng = seededRandom(seed);
  return shuffle(pool, rng)
    .slice(0, Math.max(0, Math.min(count, pool.length)))
    .map((q) => shuffleOptions(q, rng));
}

/** Seconds left on a timer that started at `startedAt` (ms) and lasts `durationSec`. Never negative. */
export function secondsLeft(startedAt: number, durationSec: number, now = Date.now()): number {
  return Math.max(0, Math.ceil(durationSec - (now - startedAt) / 1000));
}

/** Formats seconds as m:ss or h:mm:ss. */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}
