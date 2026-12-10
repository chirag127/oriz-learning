'use client';

import { useEffect, useState } from 'react';
import { NativeSelect } from '@/components/ui/controls';
import { type ChapterStatus, readData, writeData } from '@/lib/storage';

const LABELS: Record<ChapterStatus, string> = {
  'not-started': 'Not started',
  reading: 'Reading',
  done: 'Done',
  revised: 'Revised',
};

/** Per-chapter reading status, saved only in this browser. */
export function ChapterTracker({
  chapterKey,
  label,
}: {
  readonly chapterKey: string;
  readonly label: string;
}) {
  const [status, setStatus] = useState<ChapterStatus>('not-started');
  useEffect(() => {
    setStatus(readData().chapters[chapterKey] ?? 'not-started');
  }, [chapterKey]);

  const change = (next: ChapterStatus) => {
    setStatus(next);
    const data = readData();
    writeData({ ...data, chapters: { ...data.chapters, [chapterKey]: next } });
  };

  return (
    <NativeSelect
      aria-label={`Status for ${label}`}
      value={status}
      onChange={(e) => change(e.target.value as ChapterStatus)}
      className="h-8 w-32 text-xs"
    >
      {(Object.keys(LABELS) as ChapterStatus[]).map((s) => (
        <option key={s} value={s}>
          {LABELS[s]}
        </option>
      ))}
    </NativeSelect>
  );
}
