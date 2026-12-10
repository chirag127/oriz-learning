'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label, NativeSelect } from '@/components/ui/controls';
import { DECKS } from '@/lib/content/decks';
import { dueIds, GRADE_BUTTONS, type Grade, newCardState, schedule } from '@/lib/srs';
import { readData, type StudyData, writeData } from '@/lib/storage';

function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function Flashcards() {
  const [deckSlug, setDeckSlug] = useState(DECKS[0]?.slug ?? '');
  const [data, setData] = useState<StudyData | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reviewAll, setReviewAll] = useState(false);

  useEffect(() => setData(readData()), []);

  const deck = DECKS.find((d) => d.slug === deckSlug) ?? DECKS[0];
  const queue = useMemo(() => {
    if (!deck || !data) return [];
    const ids = deck.cards.map((c) => c.id);
    return reviewAll ? ids : dueIds(ids, data.cards);
  }, [deck, data, reviewAll]);

  const current = deck?.cards.find((c) => c.id === queue[0]);

  const grade = useCallback(
    (g: Grade) => {
      if (!current || !data) return;
      const prev = data.cards[current.id] ?? newCardState();
      const next: StudyData = { ...data, cards: { ...data.cards, [current.id]: schedule(prev, g) } };
      writeData(next);
      setData(next);
      setRevealed(false);
    },
    [current, data],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === ' ' && !revealed) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        const button = GRADE_BUTTONS[Number(e.key) - 1];
        if (button) grade(button.grade);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [revealed, grade]);

  const exportCsv = () => {
    if (!deck) return;
    const rows = ['front,back', ...deck.cards.map((c) => `${csvCell(c.front)},${csvCell(c.back)}`)];
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${deck.slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!deck) return null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="deck">Deck</Label>
          <NativeSelect
            id="deck"
            value={deckSlug}
            onChange={(e) => {
              setDeckSlug(e.target.value);
              setRevealed(false);
            }}
            className="w-72"
          >
            {DECKS.map((d) => (
              <option key={d.slug} value={d.slug}>
                Class {d.classNum} {d.subject}: {d.title}
              </option>
            ))}
          </NativeSelect>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={reviewAll} onChange={(e) => setReviewAll(e.target.checked)} />
          Review all cards, not only due ones
        </label>
        <Button variant="outline" onClick={exportCsv}>
          Export CSV
        </Button>
      </div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {data ? `${queue.length} of ${deck.cards.length} cards to review now.` : 'Loading your cards...'}
      </p>
      {current ? (
        <Card className="min-h-56" data-testid="flashcard">
          <Badge variant="secondary">Question</Badge>
          <p className="text-lg font-medium">{current.front}</p>
          {revealed ? (
            <>
              <Badge variant="outline">Answer</Badge>
              <p className="text-base">{current.back}</p>
              <fieldset className="flex flex-wrap gap-2">
                <legend className="mb-2 text-sm text-muted-foreground">
                  How well did you recall it? (keys 1 to 4)
                </legend>
                {GRADE_BUTTONS.map((b) => (
                  <Button
                    key={b.label}
                    variant={b.grade < 3 ? 'outline' : 'default'}
                    onClick={() => grade(b.grade)}
                  >
                    {b.label}
                  </Button>
                ))}
              </fieldset>
            </>
          ) : (
            <Button className="w-fit" onClick={() => setRevealed(true)}>
              Show answer (Space)
            </Button>
          )}
        </Card>
      ) : (
        data && (
          <Card>
            <p className="font-medium">All caught up for this deck.</p>
            <p className="text-muted-foreground">
              Come back later, or tick "Review all cards" to practise again now.
            </p>
          </Card>
        )
      )}
    </div>
  );
}
