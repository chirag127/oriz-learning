// Study timer (Pomodoro-style) as a pure state machine, so it can be tested without real time.

export type Phase = 'focus' | 'short-break' | 'long-break';

export interface TimerSettings {
  readonly focusMin: number;
  readonly shortBreakMin: number;
  readonly longBreakMin: number;
  /** A long break comes after this many focus sessions. */
  readonly sessionsBeforeLong: number;
}

export const DEFAULT_TIMER: TimerSettings = {
  focusMin: 25,
  shortBreakMin: 5,
  longBreakMin: 15,
  sessionsBeforeLong: 4,
};

export interface TimerState {
  readonly phase: Phase;
  /** Focus sessions finished so far. */
  readonly completed: number;
  /** Seconds left in the current phase. */
  readonly remaining: number;
  readonly running: boolean;
}

export function validateSettings(s: TimerSettings): TimerSettings {
  const ok = (n: number, lo: number, hi: number) => Number.isFinite(n) && n >= lo && n <= hi;
  if (!ok(s.focusMin, 1, 180)) throw new Error('Focus must be 1 to 180 minutes');
  if (!ok(s.shortBreakMin, 1, 60)) throw new Error('Short break must be 1 to 60 minutes');
  if (!ok(s.longBreakMin, 1, 90)) throw new Error('Long break must be 1 to 90 minutes');
  if (!ok(s.sessionsBeforeLong, 1, 12)) throw new Error('Sessions before a long break must be 1 to 12');
  return s;
}

export function phaseSeconds(phase: Phase, s: TimerSettings): number {
  const minutes = phase === 'focus' ? s.focusMin : phase === 'short-break' ? s.shortBreakMin : s.longBreakMin;
  return Math.round(minutes * 60);
}

export function initialState(s: TimerSettings = DEFAULT_TIMER): TimerState {
  return { phase: 'focus', completed: 0, remaining: phaseSeconds('focus', s), running: false };
}

/** Moves to the next phase (called when the time runs out or when the learner skips). */
export function nextPhase(state: TimerState, s: TimerSettings): TimerState {
  if (state.phase === 'focus') {
    const completed = state.completed + 1;
    const phase: Phase = completed % s.sessionsBeforeLong === 0 ? 'long-break' : 'short-break';
    return { phase, completed, remaining: phaseSeconds(phase, s), running: state.running };
  }
  return {
    phase: 'focus',
    completed: state.completed,
    remaining: phaseSeconds('focus', s),
    running: state.running,
  };
}

/** Advances a running timer by `seconds`, rolling into the next phases as needed. */
export function tick(state: TimerState, seconds: number, s: TimerSettings): TimerState {
  if (!state.running || seconds <= 0) return state;
  let current = state;
  let left = seconds;
  while (left > 0) {
    if (left < current.remaining) return { ...current, remaining: current.remaining - left };
    left -= current.remaining;
    current = nextPhase(current, s);
  }
  return current;
}

export function phaseLabel(phase: Phase): string {
  return phase === 'focus' ? 'Focus' : phase === 'short-break' ? 'Short break' : 'Long break';
}
