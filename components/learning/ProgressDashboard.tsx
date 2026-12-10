'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Progress } from '@/components/ui/controls';
import { DECKS } from '@/lib/content/decks';
import { dueIds } from '@/lib/srs';
import {
  emptyData,
  fromExport,
  readData,
  type StudyData,
  studyStreak,
  toExport,
  writeData,
} from '@/lib/storage';

export function ProgressDashboard() {
  const [data, setData] = useState<StudyData | null>(null);
  const [message, setMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setData(readData()), []);
  if (!data) return <p className="text-muted-foreground">Loading your progress...</p>;

  const chapters = Object.values(data.chapters);
  const done = chapters.filter((s) => s === 'done' || s === 'revised').length;
  const allCards = DECKS.flatMap((d) => d.cards.map((c) => c.id));
  const seen = allCards.filter((id) => data.cards[id]).length;
  const due = dueIds(allCards, data.cards).filter((id) => data.cards[id]).length;
  const minutes = Object.values(data.minutes).reduce((a, b) => a + b, 0);
  const recent = [...data.tests].reverse().slice(0, 10);

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([toExport(data)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `oriz-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importFile = async (file: File) => {
    try {
      const next = fromExport(await file.text());
      writeData(next);
      setData(next);
      setMessage('Backup restored.');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card size="sm">
          <p className="text-sm text-muted-foreground">Chapters done</p>
          <p className="text-3xl font-bold">{done}</p>
        </Card>
        <Card size="sm">
          <p className="text-sm text-muted-foreground">Flashcards studied</p>
          <p className="text-3xl font-bold">
            {seen} / {allCards.length}
          </p>
          <Progress value={allCards.length ? (seen / allCards.length) * 100 : 0} label="Flashcards studied" />
          <p className="text-xs text-muted-foreground">{due} due for review now</p>
        </Card>
        <Card size="sm">
          <p className="text-sm text-muted-foreground">Study streak</p>
          <p className="text-3xl font-bold">{studyStreak(data.minutes)} days</p>
        </Card>
        <Card size="sm">
          <p className="text-sm text-muted-foreground">Timer minutes</p>
          <p className="text-3xl font-bold">{minutes}</p>
        </Card>
      </div>
      <Card>
        <h2 className="text-lg font-semibold">Recent mock tests</h2>
        {recent.length === 0 ? (
          <p className="text-muted-foreground">No tests yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Chapters</th>
                <th scope="col">Score</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((t) => (
                <tr key={t.id} className="border-t">
                  <td>{new Date(t.at).toLocaleString('en-IN')}</td>
                  <td>
                    {t.deck === 'all' ? 'All' : (DECKS.find((d) => d.slug === t.deck)?.title ?? t.deck)}
                  </td>
                  <td>
                    {t.correct} / {t.total}
                  </td>
                  <td>{Math.round(t.seconds / 60)} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Backup</h2>
        <p className="text-muted-foreground">
          Your progress lives only in this browser. Export a file to keep it safe or move it to another
          device.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={exportFile}>Export backup</Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            Import backup
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              if (window.confirm('Delete all study progress on this device?')) {
                writeData(emptyData());
                setData(emptyData());
                setMessage('Progress cleared.');
              }
            }}
          >
            Clear progress
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            aria-label="Backup file"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importFile(f);
              e.target.value = '';
            }}
          />
        </div>
        {message && <Alert>{message}</Alert>}
      </Card>
    </div>
  );
}
