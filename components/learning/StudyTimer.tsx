'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Input, Label } from '@/components/ui/controls';
import {
  DEFAULT_TIMER,
  initialState,
  nextPhase,
  phaseLabel,
  type TimerSettings,
  type TimerState,
  tick,
  validateSettings,
} from '@/lib/pomodoro';
import { formatClock } from '@/lib/quiz';
import { addMinutes, readData, writeData } from '@/lib/storage';

export function StudyTimer() {
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_TIMER);
  const [state, setState] = useState<TimerState>(() => initialState(DEFAULT_TIMER));
  const [error, setError] = useState('');
  const last = useRef(0);

  useEffect(() => {
    if (!state.running) return;
    last.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - last.current) / 1000);
      if (elapsed < 1) return;
      last.current += elapsed * 1000;
      setState((prev) => {
        const next = tick(prev, elapsed, settings);
        const finishedFocus = next.completed - prev.completed;
        if (finishedFocus > 0) writeData(addMinutes(readData(), finishedFocus * settings.focusMin));
        return next;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [state.running, settings]);

  const update = (key: keyof TimerSettings, value: number) => {
    const next = { ...settings, [key]: value };
    try {
      validateSettings(next);
      setError('');
      setSettings(next);
      if (!state.running) setState({ ...initialState(next), completed: state.completed });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const fields: { key: keyof TimerSettings; label: string }[] = [
    { key: 'focusMin', label: 'Focus (minutes)' },
    { key: 'shortBreakMin', label: 'Short break (minutes)' },
    { key: 'longBreakMin', label: 'Long break (minutes)' },
    { key: 'sessionsBeforeLong', label: 'Sessions before a long break' },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <p className="text-sm font-medium text-muted-foreground">{phaseLabel(state.phase)}</p>
        <p className="text-6xl font-bold tabular-nums" role="timer" aria-live="off" data-testid="timer-clock">
          {formatClock(state.remaining)}
        </p>
        <p className="text-sm text-muted-foreground">Focus sessions finished: {state.completed}</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setState((s) => ({ ...s, running: !s.running }))}>
            {state.running ? 'Pause' : 'Start'}
          </Button>
          <Button variant="outline" onClick={() => setState((s) => nextPhase(s, settings))}>
            Skip
          </Button>
          <Button variant="ghost" onClick={() => setState(initialState(settings))}>
            Reset
          </Button>
        </div>
      </Card>
      <Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.key} className="grid gap-1.5">
              <Label htmlFor={`t-${f.key}`}>{f.label}</Label>
              <Input
                id={`t-${f.key}`}
                type="number"
                min={1}
                defaultValue={settings[f.key]}
                onChange={(e) => update(f.key, Number(e.target.value))}
              />
            </div>
          ))}
        </div>
        {error && <Alert variant="destructive">{error}</Alert>}
        <p className="text-xs text-muted-foreground">
          Finished focus sessions add minutes to your progress page.
        </p>
      </Card>
    </div>
  );
}
