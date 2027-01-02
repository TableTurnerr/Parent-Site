This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Branches and deploys

There are only two long-lived branches:

| Branch | Role | How it changes |
|---|---|---|
| `main` | Development. Every change lands here first. | Push directly, or merge a short-lived branch into it with a PR. |
| `release` | **Production.** Cloudflare Workers Builds deploys tableturnerr.com from this branch only. | Only through a PR from `main` → `release`. Direct pushes, force-pushes and deletion are blocked by branch protection (admins included), and the `SEO Content Governance` check must pass. |

1. Commit to `main` (with the usual separate `chore(version): bump ...` commit) and push.
2. Open a PR from `main` into `release`: `gh pr create --base release --head main`.
3. Merge it with a merge commit (not squash or rebase), so `release` keeps the same commits as `main`. Cloudflare then builds and deploys production.

### Short-lived branches (teammates and AI agents)

Branches like `seo/daily-2026-12-05` or `seo/roofing-niche-pages` are made by teammates and by our scheduled SEO agents. They're fine, as long as each one lives for one change only:

1. **Start from the latest `main`:** `git switch main && git pull && git switch -c seo/<short-topic>`. Use a prefix that says what it is: `seo/`, `content/`, `feat/`, `fix/`.
2. **One topic per branch.** Commit the change, then the separate `chore(version): bump root version to vX.Y.Z` commit.
3. **Open a PR into `main`, never into `release`.** `release` only accepts the `main` → `release` PR, so a branch PR'd straight into `release` would skip `main` and the two would drift apart.
4. **Merge it, then delete the branch** (the "Delete branch" button on the merged PR, or `git push origin --delete <branch>`). If a newer change made the branch's PR stale, close the PR and delete the branch instead of leaving it around.
5. **Ship to production** with the `main` → `release` PR above. One release PR can carry several merged branches.
6. **Before starting a new branch, check for an open one on the same topic** (`gh pr list`) and continue it rather than opening a duplicate.

Anything left on the remote that is fully merged into `main` can be deleted at any time; a merged PR keeps a "Restore branch" button if it's ever needed again. Re-apply the protection on `release` at any time with [`scripts/configure-release-protection.ps1`](scripts/configure-release-protection.ps1).

## Non-technical SEO manager workflow

SEO and marketing-content changes can be safely requested through a local AI coding agent. The agent rules are in [`AGENTS.md`](AGENTS.md), and the detailed operating skill is [`.claude/skills/non-technical-seo-changes/SKILL.md`](.claude/skills/non-technical-seo-changes/SKILL.md).

For a teammate's first machine setup, including cloning this repository and installing all JavaScript and Python dependencies, copy [Non Technical SEO Start Off Prompt](docs/Non%20Technical%20SEO%20Start%20Off%20Prompt.md) into their AI agent.

Workflow: SEO branch → local preview and manager confirmation → PR to `main` → PR from `main` to production `release`. The agent starts or reuses the single local preview with [`scripts/start-seo-preview.ps1`](scripts/start-seo-preview.ps1), then reports `http://localhost:3000` for the manager to review. Nothing is committed, pushed, or version-bumped until the manager explicitly asks to publish the previewed work. Publication creates a review PR only; production remains a separate, explicitly requested `main` → `release` PR. Each published change receives a standalone semantic patch-version commit (`X.Y.Z` → `X.Y.(Z+1)`) and GitHub checks validate commit messages and version progression. The release branch must be protected with the included [release-protection script](scripts/configure-release-protection.ps1); this needs a repository owner to authenticate GitHub CLI once.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

The site runs on Cloudflare Workers through the OpenNext adapter (`wrangler.jsonc`, Worker `parent-site`). Production deploys come from the `release` branch only; see [Branches and deploys](#branches-and-deploys) above.

---

## What this repository no longer holds

Until January 2027 the site also had a team admin (`/admin`), a client portal (`/portal`), a sign-in page, hosted client reports (`/report`) and an API. Their Supabase database no longer exists, so they were removed. Internal tools are at dash.tableturnerr.com, SEO reports at report.tableturnerr.com. The old code is in the history before v4.5.96.

The report skills and `scripts/` still write reports to `reports-archive/` on a PC, but the steps that push to or fetch from Supabase no longer work. `supabase/` is kept as a record of the old tables.

## Non-technical SEO manager workflow

The repository supports content and SEO updates by a non-technical teammate using a local AI coding agent. The three approved business references used to ground public copy are versioned at `dev-kit/SEO-Report.md`, `dev-kit/TableTurnerr Business Overview.md`, and `dev-kit/Overall-Plan.md`, so they are available after a normal clone. The agent must make changes locally, start or reuse the single preview at `http://localhost:3000`, and wait for an explicit “Publish these changes” or “Submit this for review” instruction before committing or opening a PR. See [Non Technical SEO Start Off Prompt](docs/Non%20Technical%20SEO%20Start%20Off%20Prompt.md) for first-time setup and the complete operating rules.
