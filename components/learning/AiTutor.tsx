'use client';

// Optional AI study helper. No ads on this screen (learning kids rule). Gemini is never used.
import { AiConsentDialog, useAiConsent } from '@chirag127/ai-settings';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, Label, NativeSelect, Textarea } from '@/components/ui/controls';

const TASKS = {
  explain:
    'Explain this NCERT topic simply for a school student, in 4 to 6 short sentences with an everyday example.',
  questions:
    'Write 5 practice questions on this NCERT topic. Mix recall and application. Number them. Questions only.',
  followup: 'Answer this study question for a school student clearly and briefly. If unsure, say so.',
} as const;
type Task = keyof typeof TASKS;

const MAX_INPUT = 2000;

/** The fallback shown when no AI service that meets the privacy level could answer. */
export const AI_BUSY_MESSAGE =
  'No private AI service could answer right now. Try again in a minute, or turn on an on-device model in Settings.';

function aiErrorMessage(e: unknown): string {
  if (e instanceof Error && /^All AI providers/.test(e.message)) return AI_BUSY_MESSAGE;
  return e instanceof Error && e.message ? e.message : AI_BUSY_MESSAGE;
}

export function AiTutor() {
  const consent = useAiConsent();
  const [task, setTask] = useState<Task>('explain');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [asking, setAsking] = useState(false);
  const abort = useRef<AbortController | null>(null);

  const run = async () => {
    abort.current?.abort();
    const ctl = new AbortController();
    abort.current = ctl;
    setBusy(true);
    setError('');
    setOutput('');
    try {
      const { streamLearningChat } = await import('@/lib/ai');
      let text = '';
      const stream = streamLearningChat({
        messages: [
          { role: 'system', content: `${TASKS[task]} Keep it age-appropriate and accurate to NCERT.` },
          { role: 'user', content: input.slice(0, MAX_INPUT) },
        ],
        signal: ctl.signal,
        maxTokens: 800,
      });
      for await (const d of stream) {
        text += d.content;
        setOutput(text);
      }
    } catch (e) {
      if (!ctl.signal.aborted) setError(aiErrorMessage(e));
    } finally {
      if (abort.current === ctl) setBusy(false);
    }
  };

  const go = () => {
    if (busy) {
      abort.current?.abort();
      setBusy(false);
      return;
    }
    if (!input.trim()) {
      setError('Type a topic or question first.');
      return;
    }
    if (consent.granted) void run();
    else setAsking(true);
  };

  return (
    <div className="max-w-3xl space-y-4">
      <Alert>
        AI answers come from third-party AI services (never Google Gemini in this app). Do not type your name,
        school or other personal details. AI can be wrong: check the NCERT textbook.
      </Alert>
      <Card>
        <div className="grid gap-1.5">
          <Label htmlFor="ai-task">What should the AI do?</Label>
          <NativeSelect id="ai-task" value={task} onChange={(e) => setTask(e.target.value as Task)}>
            <option value="explain">Explain a topic simply</option>
            <option value="questions">Make practice questions</option>
            <option value="followup">Answer a follow-up question</option>
          </NativeSelect>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="ai-input">Topic or question</Label>
          <Textarea
            id="ai-input"
            maxLength={MAX_INPUT}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="For example: Why is the sky blue? (Class 10 Science, The Human Eye and the Colourful World)"
          />
        </div>
        <Button className="w-fit" onClick={go} aria-busy={busy}>
          {busy ? 'Stop' : 'Ask AI'}
        </Button>
      </Card>
      {error && <Alert variant="destructive">{error}</Alert>}
      {(output || busy) && (
        <Card aria-live="polite">
          <p className="whitespace-pre-wrap">{output || 'Thinking...'}</p>
          <p className="text-xs text-muted-foreground">AI-generated. Verify against the textbook.</p>
        </Card>
      )}
      <AiConsentDialog
        open={asking}
        onAccept={() => {
          consent.accept();
          setAsking(false);
          void run();
        }}
        onDecline={() => {
          consent.decline();
          setAsking(false);
        }}
      />
    </div>
  );
}
