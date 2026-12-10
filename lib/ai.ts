'use client';

// Client-only AI helper for Oriz Learning.
// Enforces the round 20/21 learning kids safety rule:
// - Never calls Google Gemini (free-tier terms allow human review and restrict under-18/EEA use).
// - Uses @chirag127/oz-ai and @chirag127/ai-settings with shared once-per-device consent.
// - No ads are rendered anywhere on AI panels.

import { type AiSettings, type AiSettingsStore, createAiSettingsStore } from '@chirag127/ai-settings';
import {
  AI_THIRD_PARTY_NOTICE,
  type AiClient,
  type ChatRequest,
  type ChatStream,
  createAiClient,
  type ProviderId,
} from '@chirag127/oz-ai';

export { AI_THIRD_PARTY_NOTICE };

/** Providers blocked in Oriz Learning (minors likely; skip Gemini). */
export const BLOCKED_PROVIDERS: readonly ProviderId[] = ['gemini'];

export function stripBlockedProviders(settings: AiSettings): {
  order: ProviderId[];
  enabled: Partial<Record<ProviderId, boolean>>;
} {
  const order = settings.order.filter((id) => !BLOCKED_PROVIDERS.includes(id));
  const enabled: Partial<Record<ProviderId, boolean>> = { ...settings.enabled };
  for (const id of BLOCKED_PROVIDERS) {
    enabled[id] = false;
  }
  return { order, enabled };
}

let cachedStore: AiSettingsStore | null = null;
let cachedClient: (AiClient & { dispose(): void }) | null = null;

export function getLearningSettingsStore(): AiSettingsStore {
  if (!cachedStore) {
    cachedStore = createAiSettingsStore();
  }
  return cachedStore;
}

/**
 * Returns a shared oz-ai client configured from the user's AI settings,
 * with Gemini permanently disabled for Oriz Learning.
 */
export function getLearningAiClient(): AiClient {
  if (cachedClient) return cachedClient;
  const store = getLearningSettingsStore();
  const initial = store.get();
  const safeInitial = stripBlockedProviders(initial);

  const client = createAiClient({
    order: safeInitial.order,
    enabled: safeInitial.enabled,
    keys: initial.keys,
    models: initial.models,
    customUrl: initial.customUrl,
    onAnswer: (provider) => {
      store.recordUsage(provider);
    },
  });

  const stop = store.subscribe(() => {
    const next = store.get();
    const safeNext = stripBlockedProviders(next);
    client.configure({
      order: safeNext.order,
      enabled: safeNext.enabled,
      keys: next.keys,
      models: next.models,
      customUrl: next.customUrl,
    });
  });

  cachedClient = Object.assign(client, { dispose: stop });
  return cachedClient;
}

/** Small wrapper that ensures Gemini stays off even if a caller passes a custom client. */
export function streamLearningChat(req: ChatRequest): ChatStream {
  return getLearningAiClient().chat(req);
}
