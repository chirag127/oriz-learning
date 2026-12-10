---
type: architecture
title: Oriz Learning architecture
description: Routes, base path, static export and Cloudflare static Worker setup for oriz.in/learning.
provenance:
  source: repository code
  author: Claude Code
created: 2026-12-11
updated: 2026-12-11
---

# Architecture

## Routes (all under `/learning`)

| Route | What it does | Code |
| --- | --- | --- |
| `/` | Home: class strip and tool cards | `app/page.tsx` |
| `/ncert/` and `/ncert/class-N/` | 12 class pages, chapter PDF links, chapter status | `lib/ncert/catalog.ts`, `components/learning/ChapterTracker.tsx` |
| `/flashcards/` | SM-2 review of built-in decks, CSV export | `lib/srs.ts`, `components/learning/Flashcards.tsx` |
| `/mock-tests/` | Timed MCQ test, +1/0 or +4/-1, seeded papers | `lib/quiz.ts`, `components/learning/MockTest.tsx` |
| `/explainers/` and `/explainers/<slug>/` | Step-by-step chapter notes, English and Hindi PDF links | `lib/content/decks.ts` |
| `/short-answer/` | Keyword rubric check against a model answer (no AI) | `lib/rubric.ts` |
| `/ai-tutor/` | Optional AI helper, consent once per device, no Gemini, no ads | `lib/ai.ts`, `components/learning/AiTutor.tsx` |
| `/timer/` | Pomodoro timer, logs minutes | `lib/pomodoro.ts` |
| `/grades/` | Percentage, best of five, CGPA, marks needed | `lib/grades.ts` |
| `/progress/` | Dashboard, JSON export and import, clear | `lib/storage.ts` |
| `/privacy/` | Privacy notes | `app/privacy/page.tsx` |

## Build and hosting

- `next.config.mjs` sets `basePath: '/learning'`, so assets live at `/learning/_next/...` and `out/` is flat.
- `wrangler.jsonc`: Worker `oriz-learning`, `assets.base_path` `/learning`, `not_found_handling` `404-page`,
  no `main` script, `workers_dev: true`.
- `scripts/postbuild.ts` flattens RSC segment folders, rejects unprefixed `/_next/` URLs and fails above 19,000 files.
- `scripts/check-budget.ts` measures gzip first-load JS per page (220 KB limit). It URL-decodes chunk paths
  because dynamic route chunks appear as `%5Bcls%5D` in HTML.
- `scripts/serve-out.ts` mimics the Worker locally on port 4347 for Playwright.
- Canonical URLs and JSON-LD use `https://oriz.in/learning/...` (`lib/seo.ts`). Tool pages carry
  WebApplication, HowTo, FAQPage and BreadcrumbList JSON-LD.

## Data

- All learner data is in localStorage key `oriz-learning:v1` (`lib/storage.ts`). No server, no account.
