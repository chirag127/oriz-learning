'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Input, Label } from '@/components/ui/controls';
import {
  bestOfFive,
  cgpaToPercent,
  marksNeeded,
  percentage,
  percentToCgpa,
  type SubjectMarks,
} from '@/lib/grades';

function safe<T>(fn: () => T): { value?: T; error?: string } {
  try {
    return { value: fn() };
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
}

const START: SubjectMarks[] = [
  { name: 'English', obtained: 82, max: 100 },
  { name: 'Mathematics', obtained: 91, max: 100 },
  { name: 'Science', obtained: 88, max: 100 },
  { name: 'Social Science', obtained: 79, max: 100 },
  { name: 'Hindi', obtained: 85, max: 100 },
  { name: 'Computer', obtained: 95, max: 100 },
];

export function GradesCalculator() {
  const [rows, setRows] = useState<SubjectMarks[]>(START);
  const [cgpa, setCgpa] = useState(8.6);
  const [factor, setFactor] = useState(9.5);
  const [pct, setPct] = useState(85);
  const [target, setTarget] = useState({ target: 75, scored: 280, maxSoFar: 400, remaining: 100 });

  const pctResult = useMemo(() => safe(() => percentage(rows)), [rows]);
  const bestResult = useMemo(() => (rows.length >= 5 ? safe(() => bestOfFive(rows)) : {}), [rows]);
  const toPct = safe(() => cgpaToPercent(cgpa, factor));
  const toCgpa = safe(() => percentToCgpa(pct, factor));
  const needed = safe(() => marksNeeded(target.target, target.scored, target.maxSoFar, target.remaining));

  const setRow = (i: number, patch: Partial<SubjectMarks>) =>
    setRows((prev) => prev.map((r, k) => (k === i ? { ...r, ...patch } : r)));

  return (
    <div className="grid gap-6">
      <Card>
        <h2 className="text-lg font-semibold">Subject percentage and best of five</h2>
        <div className="grid gap-2">
          {rows.map((row, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: rows are edited in place
            <div key={i} className="grid grid-cols-[1fr_6rem_6rem_auto] items-end gap-2">
              <div className="grid gap-1">
                <Label htmlFor={`s-name-${i}`}>Subject</Label>
                <Input
                  id={`s-name-${i}`}
                  value={row.name}
                  onChange={(e) => setRow(i, { name: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor={`s-ob-${i}`}>Marks</Label>
                <Input
                  id={`s-ob-${i}`}
                  type="number"
                  value={row.obtained}
                  onChange={(e) => setRow(i, { obtained: Number(e.target.value) })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor={`s-max-${i}`}>Out of</Label>
                <Input
                  id={`s-max-${i}`}
                  type="number"
                  value={row.max}
                  onChange={(e) => setRow(i, { max: Number(e.target.value) })}
                />
              </div>
              <Button
                variant="ghost"
                aria-label={`Remove ${row.name}`}
                onClick={() => setRows(rows.filter((_, k) => k !== i))}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className="w-fit"
          onClick={() => setRows([...rows, { name: 'Subject', obtained: 0, max: 100 }])}
        >
          Add subject
        </Button>
        <div aria-live="polite">
          {pctResult.error ? (
            <Alert variant="destructive">{pctResult.error}</Alert>
          ) : (
            <p className="text-lg font-semibold" data-testid="percent-result">
              All subjects: {pctResult.value?.obtained} / {pctResult.value?.max} = {pctResult.value?.percent}%
            </p>
          )}
          {bestResult.value && <p>Best of five: {bestResult.value.percent}%</p>}
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">CGPA and percentage</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="grid gap-1">
            <Label htmlFor="cgpa">CGPA (out of 10)</Label>
            <Input
              id="cgpa"
              type="number"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(Number(e.target.value))}
            />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="pct">Percentage</Label>
            <Input
              id="pct"
              type="number"
              step="0.01"
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
            />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="factor">Conversion factor</Label>
            <Input
              id="factor"
              type="number"
              step="0.1"
              value={factor}
              onChange={(e) => setFactor(Number(e.target.value))}
            />
          </div>
        </div>
        <p aria-live="polite">
          {toPct.error ?? `CGPA ${cgpa} is about ${toPct.value}%.`}{' '}
          {toCgpa.error ?? `${pct}% is about CGPA ${toCgpa.value}.`}
        </p>
        <p className="text-xs text-muted-foreground">
          CBSE used CGPA × 9.5 for its CGPA years. Your university may use a different factor; check its
          rules.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Marks needed for a target</h2>
        <div className="grid gap-3 sm:grid-cols-4">
          {(
            [
              ['target', 'Target %'],
              ['scored', 'Marks so far'],
              ['maxSoFar', 'Maximum so far'],
              ['remaining', 'Marks left to write'],
            ] as const
          ).map(([k, label]) => (
            <div key={k} className="grid gap-1">
              <Label htmlFor={`t-${k}`}>{label}</Label>
              <Input
                id={`t-${k}`}
                type="number"
                value={target[k]}
                onChange={(e) => setTarget({ ...target, [k]: Number(e.target.value) })}
              />
            </div>
          ))}
        </div>
        <p aria-live="polite" className="font-medium">
          {needed.error ??
            (needed.value !== undefined && needed.value > target.remaining
              ? `You need ${needed.value} marks, more than the ${target.remaining} available.`
              : `You need ${needed.value} of the remaining ${target.remaining} marks.`)}
        </p>
      </Card>
    </div>
  );
}
