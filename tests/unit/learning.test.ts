import { defaultSettings } from '@chirag127/ai-settings';
import { allowsPrivacy } from '@chirag127/oz-ai';
import { describe, expect, it } from 'vitest';
import {
  AI_TUTOR_FEATURE,
  AI_TUTOR_FLOOR,
  LEARNING_AI_FEATURES,
  learningChain,
  tutorPrivacy,
} from '@/lib/ai';
import { DECKS } from '@/lib/content/decks';
import { bestOfFive, cgpaToPercent, marksNeeded, percentage, percentToCgpa, weightedGpa } from '@/lib/grades';
import {
  BOOKS,
  bookPageUrl,
  chapterPdfUrl,
  classFromCode,
  getBook,
  parseClassSlug,
} from '@/lib/ncert/catalog';
import { DEFAULT_TIMER, initialState, nextPhase, tick, validateSettings } from '@/lib/pomodoro';
import { buildPaper, formatClock, scoreQuiz, secondsLeft, shuffleOptions } from '@/lib/quiz';
import { checkAnswer } from '@/lib/rubric';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildWebAppJsonLd,
} from '@/lib/seo';
import { DAY_MS, dueIds, newCardState, schedule } from '@/lib/srs';
import { addMinutes, addTest, emptyData, fromExport, localDay, studyStreak, toExport } from '@/lib/storage';

describe('NCERT catalogue', () => {
  it('matches every book code first letter to its class number', () => {
    for (const book of BOOKS) {
      expect(classFromCode(book.code)).toBe(book.classNum);
      expect(book.chapters).toBeGreaterThan(0);
      if (book.chapterTitles) expect(book.chapterTitles.length).toBe(book.chapters);
      if (book.hindiCode) expect(getBook(book.hindiCode)?.lang).toBe('hi');
    }
  });

  it('builds ncert.nic.in chapter and book URLs', () => {
    expect(chapterPdfUrl('jesc1', 1)).toBe('https://ncert.nic.in/textbook/pdf/jesc101.pdf');
    expect(chapterPdfUrl('jesc1', 13)).toBe('https://ncert.nic.in/textbook/pdf/jesc113.pdf');
    expect(() => chapterPdfUrl('jesc1', 0)).toThrow();
    expect(bookPageUrl({ code: 'jesc1', chapters: 13 })).toBe('https://ncert.nic.in/textbook.php?jesc1=0-13');
    expect(parseClassSlug('class-10')).toBe(10);
    expect(parseClassSlug('class-13')).toBeNull();
  });

  it('keeps every deck chapter within its book', () => {
    const seen = new Set<string>();
    for (const d of DECKS) {
      const b = getBook(d.book);
      expect(b).toBeDefined();
      expect(d.chapter).toBeLessThanOrEqual(b?.chapters ?? 0);
      for (const c of d.cards) {
        expect(seen.has(c.id)).toBe(false);
        seen.add(c.id);
      }
      for (const q of d.mcqs) expect(q.answer).toBeLessThan(q.options.length);
    }
  });
});

describe('SM-2 spaced repetition', () => {
  it('schedules 1 day, 6 days, then ease multiples, and resets on lapse', () => {
    const t0 = 1_000_000;
    const c1 = schedule(newCardState(t0), 4, t0);
    expect(c1.interval).toBe(1);
    expect(c1.due).toBe(t0 + DAY_MS);
    const c2 = schedule(c1, 4, c1.due);
    expect(c2.interval).toBe(6);
    const c3 = schedule(c2, 5, c2.due);
    expect(c3.interval).toBe(Math.round(6 * c2.ease));
    const lapsed = schedule(c3, 1, c3.due);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.interval).toBe(1);
  });

  it('never drops ease below 1.3 and orders due cards before new ones', () => {
    let s = newCardState(0);
    for (let i = 0; i < 20; i++) s = schedule(s, 3, i * DAY_MS);
    expect(s.ease).toBeGreaterThanOrEqual(1.3);
    const order = dueIds(['new', 'late', 'soon'], { late: { ...s, due: 10 }, soon: { ...s, due: 5 } }, 20);
    expect(order).toEqual(['soon', 'late', 'new']);
  });
});

describe('quiz and mock tests', () => {
  const sample = DECKS[0]?.mcqs ?? [];

  it('scores board and entrance schemes with skipped questions', () => {
    const picks = sample.map((q, i) => (i === 0 ? q.answer : i === 1 ? (q.answer + 1) % 4 : undefined));
    const r = scoreQuiz(sample, picks, { correct: 4, wrong: 1 });
    expect(r.correct).toBe(1);
    expect(r.wrong).toBe(1);
    expect(r.marks).toBe(3);
    expect(r.skipped).toBe(sample.length - 2);
  });

  it('keeps the right option after shuffling and reproduces seeded papers', () => {
    for (const q of sample) {
      const right = q.options[q.answer];
      const m = shuffleOptions(q, () => 0.1);
      expect(m.options[m.answer]).toBe(right);
    }
    expect(buildPaper(sample, 4, 42)).toEqual(buildPaper(sample, 4, 42));
    expect(secondsLeft(1000, 60, 61_000)).toBe(0);
    expect(formatClock(3661)).toBe('1:01:01');
  });
});

describe('short-answer rubric', () => {
  const q = DECKS[0]?.shortQuestions[0];
  it('marks covered and missing points without AI', () => {
    if (!q) throw new Error('missing sample question');
    expect(checkAnswer('   ', q.points).verdict).toBe('empty');
    const full = checkAnswer(q.modelAnswer, q.points);
    expect(full.percent).toBe(100);
    expect(full.missing).toEqual([]);
    const half = checkAnswer('Magnesium reacts with oxygen.', q.points);
    expect(half.covered.length).toBe(1);
    expect(half.missing.length).toBe(1);
  });
});

describe('grades and CGPA', () => {
  it('computes percentage, best of five, CGPA, GPA and target marks', () => {
    const subs = [
      { name: 'A', obtained: 90, max: 100 },
      { name: 'B', obtained: 80, max: 100 },
      { name: 'C', obtained: 70, max: 100 },
      { name: 'D', obtained: 60, max: 100 },
      { name: 'E', obtained: 50, max: 100 },
      { name: 'F', obtained: 100, max: 100 },
    ];
    expect(percentage(subs).percent).toBe(75);
    expect(bestOfFive(subs).percent).toBe(80);
    expect(() => percentage([{ name: 'Bad', obtained: 101, max: 100 }])).toThrow();
    expect(cgpaToPercent(8)).toBe(76);
    expect(percentToCgpa(76)).toBe(8);
    expect(
      weightedGpa([
        { credits: 4, gradePoint: 9 },
        { credits: 2, gradePoint: 6 },
      ]),
    ).toBe(8);
    expect(marksNeeded(80, 300, 400, 100)).toBe(100);
  });
});

describe('Pomodoro timer', () => {
  it('rolls focus into short and long breaks', () => {
    let s = { ...initialState(DEFAULT_TIMER), running: true };
    for (let i = 0; i < 3; i++) {
      s = tick(s, 25 * 60, DEFAULT_TIMER);
      expect(s.phase).toBe('short-break');
      s = nextPhase(s, DEFAULT_TIMER);
    }
    s = tick(s, 25 * 60, DEFAULT_TIMER);
    expect(s.phase).toBe('long-break');
    expect(s.completed).toBe(4);
    expect(() => validateSettings({ ...DEFAULT_TIMER, focusMin: 0 })).toThrow();
  });
});

describe('study storage and SEO', () => {
  it('round-trips export files and computes streaks', () => {
    const now = new Date('2026-12-11T10:00:00Z').getTime();
    let d = addMinutes(emptyData(), 25, now - DAY_MS);
    d = addMinutes(d, 25, now);
    d = addTest(d, { id: '1', at: now, deck: 'all', correct: 5, total: 5, seconds: 60 });
    expect(studyStreak(d.minutes, now)).toBe(2);
    expect(localDay(now)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(fromExport(toExport(d, now)).tests.length).toBe(1);
    expect(() => fromExport('{}')).toThrow();
  });

  it('includes /learning in canonical and JSON-LD URLs', () => {
    expect(absoluteUrl('/')).toBe('https://oriz.in/learning/');
    expect(absoluteUrl('/ncert/')).toBe('https://oriz.in/learning/ncert/');
    expect(buildWebAppJsonLd({ name: 'T', description: 'D', pathname: '/timer/' }).url).toBe(
      'https://oriz.in/learning/timer/',
    );
    expect(buildBreadcrumbJsonLd([{ label: 'Home', href: '/' }])).toHaveProperty('itemListElement');
    expect(
      buildHowToJsonLd({
        name: 'H',
        description: 'D',
        toolName: 'T',
        pathname: '/timer/',
        steps: [{ title: '1', text: 't' }],
      })['@type'],
    ).toBe('HowTo');
    expect(buildFaqJsonLd([{ question: 'Q', answer: 'A' }])['@type']).toBe('FAQPage');
  });
});

describe('learning AI safety and privacy floor', () => {
  it('blocks Gemini and forwards timeouts, retries and ollamaUrl from settings', () => {
    const base = defaultSettings();
    const chain = learningChain({
      ...base,
      enabled: { ...base.enabled, gemini: true },
      ollamaUrl: 'http://localhost:11434',
      timeouts: { pollinations: 12_000 },
      retries: { pollinations: 2 },
    });
    expect(chain.order).not.toContain('gemini');
    expect(chain.enabled?.gemini).toBe(false);
    expect(chain.ollamaUrl).toBe('http://localhost:11434');
    expect(chain.timeouts?.pollinations).toBe(12_000);
    expect(chain.retries?.pollinations).toBe(2);
  });

  it('keeps at least the no-log privacy floor for the study helper', () => {
    const base = defaultSettings();
    expect(AI_TUTOR_FLOOR).toBe('no-log');
    expect(LEARNING_AI_FEATURES).toEqual([
      { id: AI_TUTOR_FEATURE, label: 'Learning: AI study helper', floor: 'no-log' },
    ]);
    expect(tutorPrivacy({ ...base, featurePrivacy: { [AI_TUTOR_FEATURE]: 'any' } })).toBe('no-log');
    expect(tutorPrivacy({ ...base, featurePrivacy: { [AI_TUTOR_FEATURE]: 'local' } })).toBe('local');
    expect(allowsPrivacy('g4f', 'no-log')).toBe(false);
    expect(allowsPrivacy('grexlabs', 'no-log')).toBe(false);
    expect(allowsPrivacy('pollinations', 'no-log')).toBe(true);
    expect(allowsPrivacy('chrome-ai', 'no-log')).toBe(true);
  });
});
