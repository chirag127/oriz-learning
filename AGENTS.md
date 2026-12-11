# Oriz Learning: agent instructions

Free study tools that run in the browser at `oriz.in/learning/`: NCERT chapter PDF browser (links to
ncert.nic.in, nothing re-hosted), SM-2 flashcards, timed mock tests, chapter explainers, a no-AI
short-answer checker, a study timer, a marks and CGPA calculator, a progress page with JSON backup, and
an optional AI study helper. Read `okf/index.md` first.

## Stack

- Next.js 16.5.1 App Router, `output: 'export'`, `basePath: '/learning'`, `trailingSlash: true`, webpack build.
- React 19, Tailwind 4, shadcn-style components, Lucide icons, system font, light and dark.
- Shell from `@chirag127/layout` 0.2.1 (collapsible sidebar rail); AI from `@chirag127/oz-ai` 3.0.0 and
  `@chirag127/ai-settings` 0.2.1. The oriz-kit tarballs (kit HEAD 4c246dd) are vendored in `vendor/`
  (`file:` dependencies) until they are on npm. Delete `.next` before a build after a kit update.
- Cloudflare Worker, static assets only (`wrangler.jsonc`, `assets.base_path` `/learning`, no `main`).
- TypeScript strict, Biome, Vitest, Playwright with axe. pnpm 12, Node 22.14 or newer.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  N passed (N)` |
| Build | `pnpm build` | `postbuild: N output files (limit 19000), N HTML pages, no unprefixed /_next/ URLs.` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 220 KB gzip per page, N pages)` |
| E2E | `pnpm test:e2e` | `N passed` |
| Preview | `pnpm preview` | serves `out/` at `http://127.0.0.1:4347/learning/` |

Run `pnpm build` before `pnpm check:budget` and `pnpm test:e2e`.

## Rules

- Every page stays at or under 220 KB gzip first-load JS. AI code loads only with dynamic `import()`.
- Never re-host NCERT PDFs. Link to `https://ncert.nic.in/textbook/pdf/<code><NN>.pdf`.
- Learning rules for children: the AI helper never uses Google Gemini (`lib/ai.ts`), uses at least the
  `no-log` privacy floor, AI screens show no ads, and study data stays in localStorage.
- Study content (`lib/content/decks.ts`) is written by hand. No AI runs in CI.
- Deploy only to `*.workers.dev` from this repo. The `oriz.in/learning/*` route is added by the Finalize stage.
- Commit identity: `76880977+chirag127@users.noreply.github.com`.

## Knowledge

- OKF v0.3 bundle in `okf/`. Update notes in place. Never create `log.md`.
