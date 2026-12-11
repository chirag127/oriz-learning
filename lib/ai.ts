'use client';

// Client-only AI helper for Oriz Learning.
// Enforces the round 20/21 learning kids safety rule:
// - Never calls Google Gemini (free-tier terms allow human review and restrict under-18/EEA use).
// - Uses the oz-ai 3 default chain (gpt4free, Pollinations, GrexLabs, on-device, own keys) with the user's
//   AI settings and shared once-per-device consent, minus Gemini.
// - Prompts come from children, so the study helper has a `no-log` privacy floor: tiers that may log prompts
//   (gpt4free, GrexLabs, AI Horde) are skipped. The user can only make it stricter in settings.
// - No ads are rendered anywhere on AI panels.

import {
  type AiFeature,
  type AiSettings,
  type AiSettingsStore,
  createAiSettingsStore,
  privacyFor,
} from '@chirag127/ai-settings';
import {
  AI_THIRD_PARTY_NOTICE,
  type AiClient,
  type ChainConfig,
  type ChatRequest,
  type ChatStream,
  createAiClient,
  type Privacy,
  type ProviderId,
} from '@chirag127/oz-ai';

export { AI_THIRD_PARTY_NOTICE };

/** Providers blocked in Oriz Learning (minors likely; skip Gemini). */
export const BLOCKED_PROVIDERS: readonly ProviderId[] = ['gemini'];

/** The AI study helper feature id, as listed on the shared settings page. */
export const AI_TUTOR_FEATURE = 'learning-ai-tutor';
/** Children type these prompts: never send them to tiers that may log prompts. */
export const AI_TUTOR_FLOOR: Privacy = 'no-log';

/** Every AI feature in this app, for `AiSettingsPanel features`. */
export const LEARNING_AI_FEATURES: readonly AiFeature[] = [
  { id: AI_TUTOR_FEATURE, label: 'Learning: AI study helper', floor: AI_TUTOR_FLOOR },
];

/** The chain config from the user's settings, with every blocked provider removed and forced off. */
export function learningChain(settings: AiSettings): ChainConfig {
  const order = settings.order.filter((id) => !BLOCKED_PROVIDERS.includes(id));
  const enabled: Partial<Record<ProviderId, boolean>> = { ...settings.enabled };
  for (const id of BLOCKED_PROVIDERS) {
    enabled[id] = false;
  }
  return {
    order,
    enabled,
    keys: settings.keys,
    models: settings.models,
    customUrl: settings.customUrl,
    ollamaUrl: settings.ollamaUrl || undefined,
    timeouts: settings.timeouts,
    retries: settings.retries,
  };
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
  const client = createAiClient({
    ...learningChain(store.get()),
    onAnswer: (provider) => {
      store.recordUsage(provider);
    },
  });
  const stop = store.subscribe(() => {
    client.configure(learningChain(store.get()));
  });
  cachedClient = Object.assign(client, { dispose: stop });
  return cachedClient;
}

/** The privacy level for the study helper: the user's choice, never looser than `no-log`. */
export function tutorPrivacy(settings: AiSettings): Privacy {
  return privacyFor(settings, AI_TUTOR_FEATURE, AI_TUTOR_FLOOR);
}

/** Streams a study-helper answer through the learning chain with the right privacy floor and language. */
export function streamLearningChat(req: Omit<ChatRequest, 'privacy'>): ChatStream {
  const settings = getLearningSettingsStore().get();
  return getLearningAiClient().chat({ english: settings.english, ...req, privacy: tutorPrivacy(settings) });
}
