'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Label, NativeSelect, Textarea } from '@/components/ui/controls';
import { allShortQuestions } from '@/lib/content/decks';
import { checkAnswer, type RubricResult } from '@/lib/rubric';

const QUESTIONS = allShortQuestions();

export function ShortAnswer() {
  const [id, setId] = useState(QUESTIONS[0]?.item.id ?? '');
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<RubricResult | null>(null);
  const entry = QUESTIONS.find((q) => q.item.id === id) ?? QUESTIONS[0];
  if (!entry) return null;

  return (
    <div className="space-y-4">
      <div className="grid max-w-2xl gap-1.5">
        <Label htmlFor="sa-q">Question</Label>
        <NativeSelect
          id="sa-q"
          value={id}
          onChange={(e) => {
            setId(e.target.value);
            setResult(null);
            setAnswer('');
          }}
        >
          {QUESTIONS.map((q) => (
            <option key={q.item.id} value={q.item.id}>
              {q.deck.title}: {q.item.question}
            </option>
          ))}
        </NativeSelect>
      </div>
      <Card className="max-w-2xl">
        <p className="font-medium">{entry.item.question}</p>
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setResult(checkAnswer(answer, entry.item.points));
          }}
        >
          <Label htmlFor="sa-answer">Your answer</Label>
          <Textarea id="sa-answer" value={answer} onChange={(e) => setAnswer(e.target.value)} rows={5} />
          <Button type="submit" className="w-fit">
            Check answer
          </Button>
        </form>
      </Card>
      {result && (
        <div className="max-w-2xl space-y-3" aria-live="polite">
          <Alert variant={result.verdict === 'strong' ? 'default' : 'destructive'}>
            <p className="font-semibold" data-testid="rubric-score">
              {result.verdict === 'empty'
                ? 'Write an answer first.'
                : `You covered ${result.covered.length} of ${entry.item.points.length} key points (${result.percent}%).`}
            </p>
          </Alert>
          {result.covered.length > 0 && (
            <div>
              <h2 className="font-medium">Covered</h2>
              <ul className="list-disc pl-5">
                {result.covered.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          {result.missing.length > 0 && (
            <div>
              <h2 className="font-medium">Add these points</h2>
              <ul className="list-disc pl-5">
                {result.missing.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium">Model answer</summary>
            <p className="mt-2">{entry.item.modelAnswer}</p>
          </details>
          <p className="text-xs text-muted-foreground">
            This is a keyword checklist, not a board mark. Check your answer against the NCERT textbook.
          </p>
        </div>
      )}
    </div>
  );
}
