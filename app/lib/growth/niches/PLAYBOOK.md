# Niche playbook

How we build out one trade (niche) so TableTurnerr shows up for everything that trade's owners search, then copy
the structure to the next trade. Roofing is the first and the template.

## Structure

```
app/lib/growth/niches/
  index.mjs                 registers every niche (guides, trade pages, hubs)
  <niche>/
    index.mjs               merges the cluster files, sets trade on every page
    hub.mjs                 problem-first hub shown on /marketing/<trade> ("Start from the problem...")
    found.mjs               Get found: SEO, AEO, websites, Google Business Profile (setup, verification, suspensions)
    trust.mjs               Get chosen: Google reviews, reputation, referrals, trust problems specific to the trade
    calls.mjs               Answer every lead: answering services, virtual assistants, AI texting, scripts, call surges
    software.mjs            Run the business: CRM and software comparisons, estimating, invoicing, sales tools
    growth.mjs              Get more leads: agencies, ads, lead sellers, budgets, seasonal marketing, hiring
```

Pages come out as:

- `/marketing/<trade>`: the trade hub (existing trade page) with the problem-first library.
- `/marketing/<trade>/<service>`: trade + service pages ("roofing SEO", "AI answering for roofers"). One per service.
- `/guides/<slug>`: everything else (comparisons, how-tos, templates, costs).

Every page automatically gets the floating chat/call widget and a lead magnet that matches its topic
(`app/lib/lead-offers.ts`, matched on the URL): Google profile pages get free verification help, call pages get the
live AI demo line, review pages get the first-10-reviews offer, software pages get a free 15-minute software consult,
ranking and marketing pages get the free Google Maps audit. Pick slugs with that in mind (see "Slugs" below).

Check a niche: `node scripts/check-niche.mjs <niche> [cluster]`. Print its sitemap: `node scripts/niche-sitemap.mjs <niche> > app/lib/growth/niches/<niche>/SITEMAP.md`.

## Thinking: start from the problem

Every page starts from the problem the owner has, in their words, not from our features.

1. Who is searching this and what just happened to them? (A storm hit. A profile got suspended. An estimate went quiet.)
2. What does it cost them? (A replacement is a month of revenue. A missed call after hail is a lost roof.)
3. What actually fixes it, from first principles? Give the real answer even when part of it is "do this yourself".
4. Where we fit, plainly, once. No feature dumps, no hype.

A searcher who reads the page should be able to fix their problem from the page alone. That is what earns the click,
the ranking and the call.

## Writing rules (hard)

- **No em dashes or en dashes.** Use commas, colons, periods or parentheses. The checker fails on them.
- Plain English, short sentences, US spelling, second person ("you"). Write like an owner explaining it to another owner.
- **Our prices only through tokens**: `{{PRICE:gbp}}`, `{{PRICE:reviews}}`, `{{PRICE:textback}}`, `{{PRICE:ai}}`,
  `{{PRICE:crm}}`, `{{PRICE:campaigns}}`, `{{PRICE:website}}`, `{{PRICE:seo}}`, `{{PRICE:aeo}}`, `{{PRICE:ads}}`,
  `{{PRICE:social}}`, `{{PRICE:plans}}`, `{{PRICE:from}}`, `{{PRICE:pkgGrowth}}` etc. (see `PRICE_TEXT` in
  `app/lib/pricing.ts`). Never type a TableTurnerr dollar amount. `{{DEMO}}` prints the AI demo phone line as a link.
- **Competitor facts**: only what you verified on the vendor's own site or help center, and say when ("as of December
  2026"). No competitor prices unless they're published on the vendor's pricing page; otherwise say pricing is quote-based
  or "check their current pricing". Never invent features, ratings, customer counts or review scores. Be fair: say what
  each tool is genuinely good at and who should pick it over us.
- **No made-up statistics.** If you cite a number, link the source. If unsure, don't use the number.
- **Proof we may use**: Presidential Roofing (Syracuse, Utah) went from 27 to 43 Google reviews in 20 days
  (`/results/presidential-roofing`). Cooling Comfort (HVAC, Inglewood, CA): Google profile verified 3 days after one free
  call after months stuck (`/results/cooling-comfort`), and 30 Google reviews in 25 days
  (`/results/cooling-comfort-google-reviews`). Nothing else. No invented testimonials or clients.
- **What we do and don't do** (from `app/lib/growth/capabilities.ts`, read it): our CRM runs on HighLevel (GoHighLevel),
  set up and run for the client. Review requests go to Google only, to every customer, no gating, no rewards. We monitor
  and reply to Google reviews only (not Facebook, Yelp or Angi). We don't promise rankings, map positions or AI mentions.
  We don't replace job/production software (AccuLynx, JobNimbus, Jobber, etc.): we connect to Jobber officially, Housecall
  Pro on its plan that allows integrations, anything else through Zapier or Make. Paid ads only on the Partner package
  with ad spend billed separately. Texting needs A2P 10DLC registration. Done for you, month to month, you talk to an owner.
- Google Business Profile: only real locations, no virtual offices, no keyword-stuffed names, service-area businesses hide
  their address. Never suggest anything against Google's guidelines or the FTC fake-review rule.
- Roofing specifics: no scare tactics after storms, never promise insurance will pay, respect state rules on contractors
  and insurance claims (say "check your state's rules" rather than giving legal advice).

## Page shapes

Guide (`/guides/<slug>`), see `interface Guide` in `app/lib/growth/index.ts` and any file in `app/lib/growth/batch/`:

```js
{
  slug: "roofing-seo", path: "/guides/roofing-seo",
  title: "Roofing SEO: How Roofers Rank on Google (2026)",   // 50-60 chars, keyword first
  description: "...",                                         // 110-160 chars, says what the reader gets
  h1: "...", lede: "...",                                     // lede: the problem in one or two sentences
  eyebrow: "SEO for roofers", readMinutes: 8,
  article: { date: DATE },
  ctaTitle: "Want ... ?",                                      // shown on the book-a-call band
  content: `<div class="callout"><p><strong>Short version:</strong> ...</p></div>
<h2>...</h2><p>...</p> ...`,                                   // HTML: h2/h3/p/ul/ol/table/strong/a. h2s become the TOC.
  faq: [["Question?", "Answer."], ...],                        // 5-8, real questions people ask, answers stand alone
}
```

and a `meta` entry: `"roofing-seo": { topics: ["seo", "trades"] }` (first topic is the primary one).

Trade + service page (`/marketing/<trade>/<service>`), see `interface Combo` and `app/lib/growth/combos.mjs`:

```js
{ service: "local-seo", title, description, h1, lede, why: `<p>...</p>`, tactics: [["Name", "What and why"], ...5],
  faq: [[q, a], ...5] }   // trade and path are added by the niche index
```

Content guidance for guides: 1,200 to 2,500 words. Open with a "Short version" callout that answers the search in 2-3
sentences (this is what AI assistants quote). Then the problem, the real fix step by step, a table where comparing helps,
mistakes to avoid, and one short section on how we can do it for them. Link to 3-6 related pages on the site
(`/guides/...`, `/marketing/<trade>/...`, `/services/...`, `/free-google-maps-audit`, `/results/...`). Only link pages that exist.

## Slugs and lead magnets

The lead magnet is chosen from the URL (`app/lib/lead-offers.ts`). Words in the slug that pick each offer:

- Free Google profile verification help: `google-business-profile`, `verify`, `verification`, `claim`
- Live AI demo line: `answering-service`, `ai-receptionist`, `missed-call`, `virtual-assistant`, `ai-texting`,
  `text-message`, `phone-script`, `lead-response`, `call-volume`
- First 10 reviews free: `review`, `reputation`, `referral`, `storm-chasers`, `before-and-after`
- Free 15-minute software consult: `crm`, `software`, `-vs-`, `gohighlevel`, `invoicing`, `estimating`, `canvassing`
- Free Google Maps audit: `seo`, `rank`, `marketing`, `leads`, `ads`, `aeo`, `website`, `alternatives`, `software-reviews`

## Replicating for another niche

1. Copy `app/lib/growth/niches/roofing/` to `app/lib/growth/niches/<niche>/`, empty the cluster arrays.
2. Register it in `app/lib/growth/niches/index.mjs`.
3. Rewrite `hub.mjs`: same 7 problems, the trade's own words and paths.
4. Research the trade's searches (software they use, their lead sources, their seasonal spikes) and assign slugs per
   cluster, checking existing pages first (`grep -r "<slug>" app/lib`) so nothing competes with a page we already have.
5. One writer per cluster file. Run the checker, then `pnpm build`.
