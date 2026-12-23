// TableTurnerr in every comparison (owner, 2026-12-05): every software review, "best X", "X vs Y" and alternatives
// guide shows TableTurnerr next to the options it compares, and says plainly who we fit.
// Positioning (owner): best fit for small to mid-size, owner-run home-service businesses. Not for large or
// multi-location companies with their own marketing team. Brand-new or very small businesses start with the free Google
// Maps audit and the smallest plan, and move up as they grow. Every plan includes the smaller ones. No free trial (owner,
// 2026-12-24): never offer one.
//
// Honesty rules, same as the rest of the guides:
// - On field service software pages we are NOT the job software. We're placed as the pick for getting and booking the
//   work, alongside whichever job app fits. The row never claims scheduling, dispatch or invoicing.
// - Columns that summarize public reviews ("What owners like", "Common complaints") never get invented praise for us:
//   our row says we don't rate ourselves and states what the service does and where it stops.
// - Prices only through {{PRICE:<key>}} tokens. No free trial anywhere.
//
// Usage: call addTableTurnerr(list) at the bottom of a guide file. It changes only the slugs listed in KIND below, and
// skips any table that already has a TableTurnerr row.

const KIND = {};
const set = (kind, slugs) => slugs.forEach((s) => (KIND[s] = kind));

// Field service software: trade software reviews, single-vendor reviews, alternatives and vendor-vs-vendor pages.
set("fsm", [
  "hvac-software-reviews", "plumbing-software-reviews", "electrical-contractor-software-reviews", "roofing-software-reviews",
  "handyman-software-reviews", "landscaping-software-reviews", "pest-control-software-reviews",
  "cleaning-business-software-reviews", "garage-door-software-reviews", "pool-service-software-reviews",
  "painting-contractor-software-reviews", "tree-service-software-reviews", "remodeling-software-reviews",
  "appliance-repair-software-reviews", "pressure-washing-software-reviews", "fence-company-software-reviews",
  "concrete-contractor-software-reviews", "deck-builder-software-reviews", "junk-removal-software-reviews",
  "lawn-care-software-reviews", "property-maintenance-software-reviews", "window-cleaning-software-reviews",
  "holiday-lighting-software-reviews", "locksmith-software-reviews", "carpet-cleaning-software-reviews",
  "moving-company-software-reviews", "solar-installer-software-reviews", "flooring-contractor-software-reviews",
  "chimney-sweep-software-reviews", "septic-service-software-reviews", "gutter-company-software-reviews",
  "insulation-contractor-software-reviews", "restoration-company-software-reviews", "irrigation-company-software-reviews",
  "general-contractor-software-reviews", "snow-removal-software-reviews", "foundation-repair-software-reviews",
  "paving-contractor-software-reviews", "duct-cleaning-software-reviews", "masonry-contractor-software-reviews",
  "jobber-reviews", "housecall-pro-reviews", "servicetitan-reviews", "workiz-reviews", "fieldedge-reviews",
  "service-fusion-reviews", "fieldpulse-reviews", "kickserv-reviews", "gorilladesk-reviews", "servicem8-reviews",
  "joist-reviews", "servicetrade-reviews", "fieldtask-vs-jobber", "jobber-alternatives", "housecall-pro-alternatives",
  "servicetitan-alternatives-for-small-hvac", "servicetitan-vs-housecall-pro-vs-jobber", "jobber-vs-housecall-pro",
  "best-invoicing-software-for-contractors",
]);
// CRM comparisons.
set("crm", [
  "best-crm-by-trade", "best-crm-for-home-service-business", "best-crm-for-plumbers", "gohighlevel-vs-jobber",
  "gohighlevel-vs-housecall-pro", "crm-vs-field-service-software",
  ...["handyman", "roofers", "hvac", "electricians", "landscapers", "cleaning-business", "pest-control", "painters",
    "remodelers", "contractors", "garage-door-companies", "tree-service", "pressure-washing", "fence-companies",
    "concrete-contractors", "deck-builders"].map((t) => `best-crm-for-${t}`),
]);
set("reviews", ["best-review-management-software-for-contractors"]);
set("answering", [
  "missed-call-text-back-vs-ai-receptionist", "best-ai-receptionist-for-contractors",
  ...["hvac", "plumbers", "electricians", "roofers", "handyman", "garage-door-companies", "pest-control", "landscapers",
    "cleaning-businesses", "fence-companies", "tree-service", "remodelers", "pressure-washing", "holiday-lighting",
    "painters", "deck-builders", "concrete-contractors"].map((t) => `best-ai-answering-service-for-${t}`),
]);
set("leads", ["angi-vs-thumbtack-vs-homeadvisor", "angi-vs-thumbtack-vs-local-services-ads", "thumbtack-vs-yelp-for-contractors"]);
set("web", ["ai-website-builder-vs-freelancer-vs-agency"]);
set("marketing", ["home-service-marketing-companies-compared", "best-aeo-services-for-contractors"]);

const AUDIT = `<a href="/free-google-maps-audit">free Google Maps audit</a>`;

// One line that says who we are the pick for, per kind of page.
const VERDICT = {
  fsm: `<strong>Our pick for small to mid-size shops:</strong> the job software above that fits your crew, plus TableTurnerr on top to bring the work in and book it. We're not job software and won't pretend to be. We're biased, so here's who we fit and who we don't.`,
  crm: `<strong>Our pick for small to mid-size shops:</strong> a CRM that's set up and run for you, connected to the job software you already use. That's what TableTurnerr is. We're biased, so here's who we fit and who we don't.`,
  reviews: `<strong>Our pick for small to mid-size shops:</strong> review requests that go out after every job without anyone remembering to send them, done for you. That's what TableTurnerr does. We're biased, so here's who we fit and who we don't.`,
  answering: `<strong>Our pick for small to mid-size shops:</strong> AI answering that's set up, tested and tuned for you, with missed-call text-back and follow-up behind it. That's what TableTurnerr does. We're biased, so here's who we fit and who we don't.`,
  leads: `<strong>Where TableTurnerr fits:</strong> we don't sell leads. For a small to mid-size shop, we work on the jobs you can own: your Google profile, your reviews, every call answered and every quote followed up, so you lean less on paid leads. Here's who we fit and who we don't.`,
  web: `<strong>Our pick for small to mid-size shops:</strong> an agency that builds the site and keeps working on it with you, which is what TableTurnerr does. We're biased, so here's who we fit and who we don't.`,
  marketing: `<strong>Our pick for small to mid-size shops:</strong> a done-for-you team with published prices and no long contract. That's how TableTurnerr works. We're biased, so here's who we fit and who we don't.`,
};

// "Where to start" for our best-fit row, per kind.
const START = {
  fsm: `Keep the job software that fits you. We add review requests after every job, missed-call text-back, 24/7 AI answering and estimate follow-up on top, connected to it. That's {{PRICE:pkgGrowth}}.`,
  crm: `We set up and run the CRM: every lead answered, quotes chased, reviews asked for, past customers reminded, connected to your job software. It's in {{PRICE:pkgGrowth}}, with 24/7 AI answering included.`,
  reviews: `Review requests after every job, AI replies to every review and missed-call text-back, in the Get More Jobs plan at {{PRICE:from}}. {{PRICE:pkgGrowth}} adds 24/7 AI answering and estimate follow-up.`,
  answering: `AI answering on its own is {{PRICE:aiShort}}. {{PRICE:pkgGrowth}} puts it together with reviews, your website and estimate follow-up.`,
  leads: `Review requests, missed-call text-back, AI answering and follow-up, so more of the calls you already get turn into jobs. Most shops your size start with {{PRICE:pkgGrowth}}.`,
  web: `A website built for Google and AI search, with hosting and edits included, plus Google Business Profile management: {{PRICE:pkgJobs}}.`,
  marketing: `Reviews, website, Google profile, AI answering and follow-up, done for you and month to month. Most shops your size start with {{PRICE:pkgGrowth}}.`,
};

const BIG = {
  fsm: `Look at the larger systems on this page, with office staff to run them, and a marketing team built for your size.`,
  crm: `You'll likely want an enterprise system and your own staff to run it, or an agency that works with multi-location brands.`,
};

const fitBlock = (kind) => `
<h3>Is TableTurnerr the right size for you?</h3>
<p>${VERDICT[kind]}</p>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th><th>Where to start</th></tr></thead>
<tbody>
<tr><td>Small to mid-size and owner-run: a few trucks or crews, and more calls than you can always pick up</td><td><strong>Our best fit.</strong> It's who we built TableTurnerr for: owners who want more booked jobs without another app to learn or a marketer to hire.</td><td>${START[kind]}</td></tr>
<tr><td>Just starting out, or a one-person shop</td><td>A fit, on a small plan. You don't need a big system yet, and we won't sell you one.</td><td>Start with the ${AUDIT}, then the Get More Jobs plan at {{PRICE:from}}: review requests after every job, AI replies to reviews and missed-call text-back. Add more only as the work grows.</td></tr>
<tr><td>$5M+ or more than one location</td><td>A fit on our Market Leader plan ({{PRICE:priceLeader}}): we join your weekly meeting and work alongside your team. A national brand with a call center and a room of dispatchers is probably not us.</td><td>${BIG[kind] ?? BIG.crm}</td></tr>
</tbody>
</table>
<p>Every plan includes everything in the smaller plans ({{PRICE:list}}), so you move up when the business does, not before. See <a href="/pricing">pricing</a>.</p>
`;

// Our row for "Software | Best for | ... | Pricing model" style comparison tables, cell by header.
const cellFor = (header, i) => {
  const h = header.toLowerCase();
  if (i === 0) return `<strong>TableTurnerr (us)</strong>: done-for-you marketing and CRM`;
  if (/what it is/.test(h)) return `Done-for-you marketing and CRM that connects to your job software. Not job software itself`;
  if (/best for|built for/.test(h)) return `<strong>Our pick for small to mid-size, owner-run shops</strong> that want more booked jobs. Works alongside the job software on this list`;
  if (/like/.test(h)) return `We don't rate ourselves. What it does: review requests after every job, missed-call text-back, 24/7 AI answering and estimate follow-up, set up and run for you`;
  if (/strength|strong|well|stands out|built around|offers/.test(h)) return `Done for you: review requests after every job, missed-call text-back, 24/7 AI answering and estimate follow-up. You deal with an owner, not a sales team`;
  if (/complain|watch|check/.test(h)) return `Not field service software, so keep a job app for scheduling and invoices. Not built for national brands with their own call center`;
  if (/pric/.test(h)) return `Month to month, from {{PRICE:from}}. Start with the ${AUDIT}`;
  return "";
};

const VENDORS = /ServiceTitan|Housecall|Jobber|FieldEdge|Workiz|Service Fusion|HighLevel|FieldPulse|Kickserv|GorillaDesk|ServiceM8|Joist|AccuLynx|JobNimbus|Roofr|LMN|Aspire|Autopilot|Buildertrend|JobTread|Squeegee/;

/** Add our row to the page's main "Software | ..." comparison table, if it has one without us. */
function addRow(html) {
  const tables = html.match(/<table[\s\S]*?<\/table>/g) ?? [];
  let best = null;
  let score = 0;
  for (const t of tables) {
    const heads = [...(t.match(/<thead>[\s\S]*?<\/thead>/)?.[0] ?? "").matchAll(/<th>([\s\S]*?)<\/th>/g)].map((m) => m[1]);
    if (!/^(software|tool)/i.test(heads[0] ?? "") || heads.length < 3) continue;
    const s = [...t.matchAll(/<tr>\s*<td>([\s\S]*?)<\/td>/g)].filter((m) => VENDORS.test(m[1])).length;
    if (s > score) { score = s; best = { t, heads }; }
  }
  if (!best || /TableTurnerr/.test(best.t)) return html;
  const row = `<tr>${best.heads.map((h, i) => `<td>${cellFor(h, i)}</td>`).join("")}</tr>`;
  return html.replace(best.t, best.t.replace(/<tbody>\s*/, `<tbody>\n${row}\n`));
}

// Our existing "about us" section, if the page has one: the fit table goes at its end.
const OURS = /<h2[^>]*>\s*(Where we fit|What we do|How TableTurnerr fits|What we set up for[^<]*|Our take|Have it built for you|Where TableTurnerr fits)\s*<\/h2>/;
const LEAD = {
  fsm: `TableTurnerr isn't field service software. We run the part most of these tools leave to you: getting the phone to ring, answering it, and turning calls and quotes into booked jobs.`,
  crm: `TableTurnerr is a done-for-you CRM for home-service businesses. We set it up, write the follow-ups and run it, connected to the job software you already use.`,
  reviews: `TableTurnerr runs review requests and replies for home-service businesses, connected to the job software you already use.`,
  answering: `TableTurnerr sets up and runs AI answering for home-service businesses, with missed-call text-back and follow-up behind it.`,
  leads: `TableTurnerr is a marketing company for home-service businesses. We don't sell leads.`,
  web: `TableTurnerr builds and runs websites for home-service businesses, along with the Google profile and reviews behind them.`,
  marketing: `TableTurnerr is a small, owner-run marketing company for home-service businesses.`,
};

function addFit(html, kind) {
  if (html.includes("Is TableTurnerr the right size for you?")) return html;
  const m = html.match(OURS);
  if (!m) return `${html.trimEnd()}\n\n<h2>Where TableTurnerr fits</h2>\n<p>${LEAD[kind]}</p>${fitBlock(kind)}`;
  const start = m.index + m[0].length;
  const next = html.slice(start).search(/<h2[\s>]/);
  const at = next === -1 ? html.trimEnd().length : start + next;
  return `${html.slice(0, at).trimEnd()}\n${fitBlock(kind)}\n${html.slice(at)}`;
}

/** Add TableTurnerr to the comparison guides in a list (changes the listed slugs only, in place). */
export function addTableTurnerr(list) {
  for (const g of list) {
    const kind = KIND[g.slug];
    if (!kind || typeof g.content !== "string") continue;
    g.content = addFit(addRow(g.content), kind);
  }
  return list;
}
