// SM-2 spaced repetition (ported from oriz-quiz). Pure functions, no side effects.
// Reference: https://super-memory.com/english/ol/sm2.htm

export interface CardState {
  /** Easiness factor, never below 1.3. */
  readonly ease: number;
  /** Days until the next review. */
  readonly interval: number;
  /** Successful reviews in a row. */
  readonly reps: number;
  /** Epoch ms of the next review. */
  readonly due: number;
}

export type Grade = 0 | 1 | 2 | 3 | 4 | 5;

export const DAY_MS = 86_400_000;
export const MIN_EASE = 1.3;

export function newCardState(now = Date.now()): CardState {
  return { ease: 2.5, interval: 0, reps: 0, due: now };
}

/** Returns the next state after a review. Grades 3 and up count as recalled. */
export function schedule(state: CardState, grade: Grade, now = Date.now()): CardState {
  if (!Number.isInteger(grade) || grade < 0 || grade > 5)
    throw new Error(`Grade must be 0 to 5, got ${grade}`);
  let { ease, interval, reps } = state;
  if (grade < 3) {
    reps = 0;
    interval = 1;
  } else {
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 6;
    else interval = Math.round(interval * ease);
    ease = Math.max(MIN_EASE, ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
  }
  return { ease, interval, reps, due: now + interval * DAY_MS };
}

/** The four buttons shown to the learner, mapped to SM-2 grades. */
export const GRADE_BUTTONS: readonly { readonly label: string; readonly grade: Grade }[] = [
  { label: 'Again', grade: 1 },
  { label: 'Hard', grade: 3 },
  { label: 'Good', grade: 4 },
  { label: 'Easy', grade: 5 },
];

export function isDue(state: CardState | undefined, now = Date.now()): boolean {
  return state === undefined || state.due <= now;
}

/** Ids of cards due now (new cards included), soonest first, new cards last. */
export function dueIds(
  ids: readonly string[],
  states: Readonly<Record<string, CardState>>,
  now = Date.now(),
): string[] {
  const due = ids.filter((id) => isDue(states[id], now));
  return due.sort((a, b) => {
    const sa = states[a];
    const sb = states[b];
    if (!sa && !sb) return 0;
    if (!sa) return 1;
    if (!sb) return -1;
    return sa.due - sb.due;
  });
}
