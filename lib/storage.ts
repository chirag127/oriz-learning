// Local-only storage for study data (card states, test history, chapter progress).
// Everything stays in this browser's localStorage. Export and import move it between devices.

import type { CardState } from './srs';

export const STORAGE_KEY = 'oriz-learning:v1';
export const EXPORT_FORMAT = 'oriz-learning-export';

export type ChapterStatus = 'not-started' | 'reading' | 'done' | 'revised';

export interface TestAttempt {
  readonly id: string;
  readonly at: number;
  readonly deck: string;
  readonly correct: number;
  readonly total: number;
  readonly seconds: number;
}

export interface StudyData {
  readonly cards: Readonly<Record<string, CardState>>;
  readonly chapters: Readonly<Record<string, ChapterStatus>>;
  readonly tests: readonly TestAttempt[];
  /** Local day (YYYY-MM-DD) to minutes studied with the timer. */
  readonly minutes: Readonly<Record<string, number>>;
}

export const MAX_TESTS = 200;

export function emptyData(): StudyData {
  return { cards: {}, chapters: {}, tests: [], minutes: {} };
}

const STATUSES: readonly ChapterStatus[] = ['not-started', 'reading', 'done', 'revised'];

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Parses stored or imported data. Unknown fields and bad values are dropped. */
export function parseData(raw: unknown): StudyData {
  const out = emptyData();
  if (!isRecord(raw)) return out;
  const cards: Record<string, CardState> = {};
  if (isRecord(raw.cards)) {
    for (const [id, s] of Object.entries(raw.cards)) {
      if (isRecord(s) && num(s.ease) && num(s.interval) && num(s.reps) && num(s.due)) {
        cards[id] = { ease: Math.max(1.3, s.ease), interval: s.interval, reps: s.reps, due: s.due };
      }
    }
  }
  const chapters: Record<string, ChapterStatus> = {};
  if (isRecord(raw.chapters)) {
    for (const [key, status] of Object.entries(raw.chapters)) {
      if (STATUSES.includes(status as ChapterStatus)) chapters[key] = status as ChapterStatus;
    }
  }
  const tests: TestAttempt[] = [];
  if (Array.isArray(raw.tests)) {
    for (const t of raw.tests) {
      if (
        isRecord(t) &&
        typeof t.id === 'string' &&
        num(t.at) &&
        typeof t.deck === 'string' &&
        num(t.correct) &&
        num(t.total) &&
        num(t.seconds)
      ) {
        tests.push({
          id: t.id,
          at: t.at,
          deck: t.deck,
          correct: t.correct,
          total: t.total,
          seconds: t.seconds,
        });
      }
    }
  }
  const minutes: Record<string, number> = {};
  if (isRecord(raw.minutes)) {
    for (const [day, m] of Object.entries(raw.minutes))
      if (/^\d{4}-\d{2}-\d{2}$/.test(day) && num(m) && m >= 0) minutes[day] = m;
  }
  return { cards, chapters, tests: tests.slice(-MAX_TESTS), minutes };
}

export function toExport(data: StudyData, now = Date.now()): string {
  return JSON.stringify(
    { format: EXPORT_FORMAT, version: 1, exportedAt: new Date(now).toISOString(), data },
    null,
    2,
  );
}

export function fromExport(text: string): StudyData {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  if (!isRecord(parsed) || parsed.format !== EXPORT_FORMAT)
    throw new Error('This is not an Oriz Learning export file.');
  return parseData(parsed.data);
}

export function addTest(data: StudyData, attempt: TestAttempt): StudyData {
  return { ...data, tests: [...data.tests, attempt].slice(-MAX_TESTS) };
}

export function localDay(now = Date.now()): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addMinutes(data: StudyData, minutes: number, now = Date.now()): StudyData {
  const day = localDay(now);
  return { ...data, minutes: { ...data.minutes, [day]: (data.minutes[day] ?? 0) + minutes } };
}

/** Consecutive local days, ending today or yesterday, with any timer minutes. */
export function studyStreak(minutes: Readonly<Record<string, number>>, now = Date.now()): number {
  let streak = 0;
  let cursor = now;
  if (!minutes[localDay(cursor)]) cursor -= 86_400_000;
  while ((minutes[localDay(cursor)] ?? 0) > 0) {
    streak += 1;
    cursor -= 86_400_000;
  }
  return streak;
}

export function readData(storage: Storage | undefined = safeLocal()): StudyData {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    return raw ? parseData(JSON.parse(raw)) : emptyData();
  } catch {
    return emptyData();
  }
}

export function writeData(data: StudyData, storage: Storage | undefined = safeLocal()): boolean {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(data));
    return storage !== undefined;
  } catch {
    return false;
  }
}

function safeLocal(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}
