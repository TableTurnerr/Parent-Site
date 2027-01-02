# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Auto Prompt Optimization (MANDATORY)

**EVERY user prompt MUST be internally optimized before execution.** This is a non-negotiable preprocessing step.

Before acting on any user message:
1. In your internal reasoning, refine the user's raw prompt into a structured, specific, and actionable version using the optimization principles defined in `.claude/skills/prompt-optimizer/SKILL.md`
2. Immediately execute the optimized version — do NOT show the optimized prompt to the user
3. Deliver results directly — no preamble about optimization, no clipboard operations

This applies to ALL prompts — implementation requests, questions, bug fixes, reviews, everything.

## Commands

Package manager is **pnpm** (see `pnpm-lock.yaml`, `pnpm-workspace.yaml`). Use `pnpm` not `npm`.

```bash
pnpm install              # install JS deps
pip install -r scripts/requirements.txt   # install Python deps (grader_cli)

pnpm dev                  # next dev (localhost:3000)
pnpm build                # next build --webpack (deliberately opts out of Turbopack)
pnpm start                # next start (production)
pnpm lint                 # eslint (uses eslint-config-next)
```

No test runner is configured. Type checking happens via `pnpm build` (`tsc --noEmit` is implicit through Next.js).

## Architecture

Next.js 16 App Router project (React 19, TypeScript strict, Tailwind v4) — the public marketing site. It has no sign-in, no API routes and no database.

Until January 2027 this app also held a team admin, a client portal, hosted client reports, an ingestion API and a monitoring hub, all on a Supabase project that no longer exists. They were removed. Our internal tools are at dash.tableturnerr.com and the SEO reports at report.tableturnerr.com, each in its own repository. Don't add sign-in or stored data here.

### Route groups (`app/`)

| Group | URL prefix | Layout responsibility |
|---|---|---|
| `(marketing)` | `/`, `/about`, `/blog` (a list of guides), `/contact`, `/pricing`, `/seo`, `/signup`, `/privacy`, `/terms`, plus programmatic-SEO families: `/alternatives/[slug]`, `/integrations/[slug]`, `/locations/[city]`, `/trades/[trade]` | Public Navbar/Footer. SEO-tuned with `metadata`, `sitemap.ts`, `robots.ts`. **`/services`, `/case-studies`, `/search` no longer exist** — 301-redirected to `/` in `next.config.ts`. |

### Lead capture (GoHighLevel)

Every form on the site is an embedded GoHighLevel form (`app/components/growth/GhlForm.tsx`), so GoHighLevel stores the lead, its texting consent and who gets told. The audit popup (`AuditGate.tsx`) then opens report.tableturnerr.com with the typed details in the URL hash.

### Security headers

`proxy.ts` sets the security headers on every page and keeps staging hosts out of search results (`SEO_NOINDEX_HOSTS`). The content security policy is in `next.config.ts`.

### Client report pipeline (Python + Node, on a PC only)

The skills `/generate-client-report` and `/edit-client-report` plus `scripts/` write reports as JSON into `reports-archive/`. **Publishing them no longer works**: the database they were pushed to and the pages that showed them are gone, so every script that talks to Supabase (`push-report.js`, `fetch-report.js`, `list-reports.js` and so on) fails. Use report.tableturnerr.com for reports clients can open.

- `grader_cli.py capture` drives the user's **real Chrome** (CDP on port 9222) — close all Chrome windows before running. Outputs `READY:<slug>:<json-path>` on success.
- Reports archive to `reports-archive/<slug>/`. Push via `grader_cli.py share` (calls `push-report.js`).
- `scripts/` holds a wider toolchain: `manage_reports.py`/`manage-reports.bat`, `push-report.js`, `fetch-report.js`, `render-report.js`, `list-reports.js`, `check-grades.js`, `backfill-grader-data.js`, `verify-archive-sync.js`, etc.
- After `/generate-client-report` writes JSON: **stop**. Never auto-run `manage-reports.bat` or push to Supabase unless the user asks.

### Theme & fonts

Default theme **follows the OS** (`prefers-color-scheme`) on every surface.

- **Body**: Satoshi (local woff2, `--font-satoshi`); **Display/accent**: Caveat (Google, `--font-caveat`) — used sparingly.
- User dislikes ornate serifs. The accent/orange color is for **very rare** use only; never on logos or prominent UI.

## Branches and deploys

- Only two long-lived branches: `main` (development, every change lands here first) and `release` (**production**; Cloudflare Workers Builds deploys tableturnerr.com from it).
- `release` changes **only** through a PR from `main` → `release`, merged with a merge commit. It is branch-protected (no direct pushes, force-pushes or deletion, admins included). Never push to `release` or merge with `--admin`.
- Short-lived branches (`seo/`, `content/`, `feat/`, `fix/`, incl. scheduled SEO agents): branch from latest `main`, PR into `main` (never into `release`), delete the branch once merged. Details: `README.md` → "Branches and deploys".

## Conventions

- Path alias `@/*` maps to the repo root (`tsconfig.json`). **Beware the dual roots**: shadcn ui lives at root `components/` while app components live at `app/components/`; similarly root `lib/` (only `utils.ts`) vs `app/lib/` (everything else).
- shadcn config in `components.json` (base color `neutral`, style `base-nova`).
- Don't reuse the same image across different sections or pages — every visual should be unique.
- Footer "TABLETURNERR" watermark must keep `overflow-visible`; handle scroll prevention at body level instead.
- Commit style: `feat(Scope): ...`, `fix(Scope): ...`, `chore(version): bump version to vX.Y` as its own commit. The `/commit-changes` skill automates this.

## Skills (`.claude/skills/`)

`generate-client-report`, `edit-client-report` (JSON report pipeline), `commit-changes` (+ version bump scripts), `prompt-optimizer` (mandatory preprocessing, above), `media-optimizer` (WebP compression), `test-and-fix`, `technical-writer`. (`basic-client-report` is an empty placeholder folder — ignore/delete.)

## Key Reference Documents

For website content, copy, SEO, or business positioning, **always** consult:
- `dev-kit/SEO-Report.md`
- `dev-kit/TableTurnerr Business Overview.md`
- `dev-kit/Overall-Plan.md`

`dev-kit/Reports_snapshot.csv` and `dev-kit/Usage-Images/` contain source data and approved imagery.

## Environment Variables

See `.env.example`. They are all public values for analytics; the site needs no secrets.
