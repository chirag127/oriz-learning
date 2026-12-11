---
type: decision
title: Oriz Learning decisions
description: Migration from oriz-ncert and oriz-quiz, AI rules for children, build-time content and open items.
provenance:
  source: grill rounds 20 and 21 decision files; ncert.nic.in probes on 2026-12-11
  author: Claude Code
created: 2026-12-11
updated: 2026-12-11
---

# Decisions

## Migration

- `oriz-ncert` (Astro) gave the NCERT directory idea. Its `data/books.json` pointed at GitHub release PDFs,
  which breaks the "never re-host" rule, so it was not reused. The new catalogue links only to ncert.nic.in.
- Book codes and chapter counts were probed on 2026-12-11: a chapter counts when
  `https://ncert.nic.in/textbook/pdf/<code><NN>.pdf` returns `application/pdf`. Chapter titles are shown only
  for rationalised Class 10 to 12 books where the title list matches the probed count. Others show "Chapter N".
- `oriz-quiz` gave SM-2 scheduling, quiz scoring and option shuffling (`lib/srs.ts`, `lib/quiz.ts`).
  Its runtime AI quiz generation was replaced by hand-written build-time decks (round 21: no AI in CI).

## AI and children (rounds 20 and 21)

- The AI helper is optional and asks for consent once per device (`@chirag127/ai-settings`).
- Gemini is removed from the order and forced off in `lib/ai.ts` for every request.
- Kit move (2026-12-11, oz-ai 3.0.0, ai-settings 0.2.0, layout 0.2.0): the helper uses the default chain
  (gpt4free, Pollinations, GrexLabs, on-device, own keys) minus Gemini, and forwards the user's timeouts,
  retries and Ollama URL. Feature id `learning-ai-tutor` has a `no-log` privacy floor because children type
  the prompts, so gpt4free, GrexLabs and AI Horde are skipped. Pollinations, on-device tiers and own keys can
  answer. `LEARNING_AI_FEATURES` in `lib/ai.ts` is the list to pass to `AiSettingsPanel features` on the
  shared settings page. This app renders no settings panel itself; the header gear links to `oriz.in/settings/`.
- Kit update (2026-12-11, layout 0.2.1, ai-settings 0.2.1, kit 4c246dd): ai-settings fixes the List button
  name (WCAG 2.5.3) and the render-time localStorage reads behind React #418. This app had no local
  workarounds for either, and it has no header search box, so no CSS was removed.
- No ads anywhere in this app yet; AI screens must stay ad-free when ads are added.
- Short-answer grading is a keyword rubric from model answers (no AI).

## Content

- `lib/content/decks.ts` holds 6 chapter decks (Class 10 Science ch 1, 2, 11; Class 10 Maths ch 1, 5;
  Class 12 Physics ch 1): 48 flashcards, 33 MCQs, 8 short-answer questions, 23 explainer sections.
- Owner spot check is still needed for factual accuracy.

## Not done yet

- Decks for the other chapters and classes.
- Firestore progress sync for signed-in users (`@chirag127/sync`) and the shared settings page link.
- Ads (`@chirag127/ads`) and consent banner (`@chirag127/consent`).
- Pagefind or minisearch site search, PWA service worker, custom user decks.
- The `oriz.in/learning/*` route (Finalize stage).
