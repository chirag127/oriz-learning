'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Input, Label, NativeSelect } from '@/components/ui/controls';
import { DECKS } from '@/lib/content/decks';
import {
  buildPaper,
  DEFAULT_SCHEME,
  formatClock,
  type MarkingScheme,
  type Mcq,
  scoreQuiz,
  secondsLeft,
} from '@/lib/quiz';
import { addTest, readData, writeData } from '@/lib/storage';

type Stage = 'setup' | 'running' | 'done';

const SCHEMES: Record<string, MarkingScheme> = {
  board: DEFAULT_SCHEME,
  entrance: { correct: 4, wrong: 1 },
};

export function MockTest() {
  const [stage, setStage] = useState<Stage>('setup');
  const [deckSlug, setDeckSlug] = useState('all');
  const [count, setCount] = useState(10);
  const [minutes, setMinutes] = useState(10);
  const [schemeId, setSchemeId] = useState('board');
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 100000));
  const [paper, setPaper] = useState<Mcq[]>([]);
  const [chosen, setChosen] = useState<(number | undefined)[]>([]);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);

  const pool = useMemo(
    () =>
      deckSlug === 'all'
        ? DECKS.flatMap((d) => d.mcqs)
        : (DECKS.find((d) => d.slug === deckSlug)?.mcqs ?? []),
    [deckSlug],
  );
  const duration = minutes * 60;
  const left = stage === 'running' ? secondsLeft(startedAt, duration, now) : duration;

  useEffect(() => {
    if (stage !== 'running') return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [stage]);

  const submit = () => {
    const result = scoreQuiz(paper, chosen, SCHEMES[schemeId]);
    const data = readData();
    writeData(
      addTest(data, {
        id: `${Date.now()}`,
        at: Date.now(),
        deck: deckSlug,
        correct: result.correct,
        total: result.total,
        seconds: Math.round((Date.now() - startedAt) / 1000),
      }),
    );
    setStage('done');
  };

  useEffect(() => {
    if (stage === 'running' && left === 0) submit();
  });

  const start = () => {
    const built = buildPaper(pool, count, seed);
    setPaper(built);
    setChosen(new Array(built.length).fill(undefined));
    const t = Date.now();
    setStartedAt(t);
    setNow(t);
    setStage('running');
  };

  if (stage === 'setup') {
    return (
      <Card className="max-w-xl">
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          <div className="grid gap-1.5">
            <Label htmlFor="mt-deck">Chapters</Label>
            <NativeSelect id="mt-deck" value={deckSlug} onChange={(e) => setDeckSlug(e.target.value)}>
              <option value="all">
                All chapters ({DECKS.reduce((n, d) => n + d.mcqs.length, 0)} questions)
              </option>
              {DECKS.map((d) => (
                <option key={d.slug} value={d.slug}>
                  Class {d.classNum} {d.subject}: {d.title} ({d.mcqs.length})
                </option>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="mt-count">Questions</Label>
              <Input
                id="mt-count"
                type="number"
                min={1}
                max={pool.length}
                value={Math.min(count, pool.length)}
                onChange={(e) => setCount(Number(e.target.value))}
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="mt-min">Time limit (minutes)</Label>
              <Input
                id="mt-min"
                type="number"
                min={1}
                max={180}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="mt-scheme">Marking</Label>
              <NativeSelect id="mt-scheme" value={schemeId} onChange={(e) => setSchemeId(e.target.value)}>
                <option value="board">+1 correct, 0 wrong (board style)</option>
                <option value="entrance">+4 correct, −1 wrong (entrance style)</option>
              </NativeSelect>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="mt-seed">Paper seed (same seed, same paper)</Label>
              <Input
                id="mt-seed"
                type="number"
                min={0}
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-fit" disabled={pool.length === 0}>
            Start test
          </Button>
        </form>
      </Card>
    );
  }

  if (stage === 'done') {
    const result = scoreQuiz(paper, chosen, SCHEMES[schemeId]);
    return (
      <div className="space-y-4">
        <Alert>
          <p className="text-lg font-semibold" data-testid="score">
            Score: {result.marks} / {result.maxMarks} ({result.percent}% correct)
          </p>
          <p>
            {result.correct} correct, {result.wrong} wrong, {result.skipped} skipped.
          </p>
        </Alert>
        <ol className="space-y-3">
          {paper.map((q, i) => {
            const pick = chosen[i];
            const ok = pick === q.answer;
            return (
              <li key={q.q}>
                <Card size="sm">
                  <p className="font-medium">
                    {i + 1}. {q.q}
                  </p>
                  <p className={ok ? 'text-green-700 dark:text-green-400' : 'text-destructive'}>
                    {pick === undefined ? 'Skipped.' : ok ? 'Correct.' : `Your answer: ${q.options[pick]}.`}{' '}
                    Right answer: {q.options[q.answer]}.
                  </p>
                  <p className="text-muted-foreground">{q.explanation}</p>
                </Card>
              </li>
            );
          })}
        </ol>
        <Button onClick={() => setStage('setup')}>New test</Button>
      </div>
    );
  }

  const answered = chosen.filter((c) => c !== undefined).length;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-lg font-semibold tabular-nums" role="timer" aria-live="off">
          Time left {formatClock(left)}
        </p>
        <p className="text-sm text-muted-foreground">
          {answered} of {paper.length} answered
        </p>
      </div>
      <ol className="space-y-3">
        {paper.map((q, i) => (
          <li key={q.q}>
            <Card size="sm">
              <fieldset>
                <legend className="font-medium">
                  {i + 1}. {q.q}
                </legend>
                <div className="mt-2 grid gap-2">
                  {q.options.map((opt, j) => (
                    <label key={opt} className="flex items-center gap-2 rounded-md border p-2 hover:bg-muted">
                      <input
                        type="radio"
                        name={`q${i}`}
                        checked={chosen[i] === j}
                        onChange={() => setChosen((prev) => prev.map((c, k) => (k === i ? j : c)))}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>
            </Card>
          </li>
        ))}
      </ol>
      <Button onClick={submit}>Submit test</Button>
    </div>
  );
}
