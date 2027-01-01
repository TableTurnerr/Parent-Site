// Single source of truth for pricing, shared by the /pricing page, the homepage pricing section, service pages,
// /pricing.md and llms-full.txt. Plain data (no server imports) so client components can use it.
//
// Four plans, picked by yearly revenue (owner, 2026-12-24, "layout A"): Get More Jobs $497 (+ $500 one-time setup),
// Growth $1,500, Growth Partner $3,000 and Market Leader $5,000. Each includes everything in the smaller plans.
// Get More Jobs and Growth are month to month; Growth Partner and Market Leader start with 90 days, then go month to
// month. Yearly = 10 months' price (2 months free); the setup fee doesn't change.
// Content files use {{PRICE:<key>}} tokens (see PRICE_TEXT below) and pages use the helpers below, so a price change
// here updates every page. Never type a plan price anywhere else.

/** Extra AI answering minutes, on every plan (owner, 2026-12-24; was $0.50). */
export const AI_MINUTE_RATE = 0.8;
/** "$0.80": the extra-minute price as shown on the site. */
export const AI_MINUTE_TEXT = `$${AI_MINUTE_RATE.toFixed(2)}`;
/** AI answering on its own: $197/mo with 100 minutes and the CRM included, then the minute rate above. */
export const ANSWERING = { price: 197, minutes: 100 };
/** Monthly cost of AI answering on its own at a given number of minutes. */
export const answeringAt = (m: number) => Math.round(ANSWERING.price + Math.max(0, m - ANSWERING.minutes) * AI_MINUTE_RATE);
export const DEMO_PHONE_E164 = "+12702079006";
export const DEMO_PHONE_DISPLAY = "(270) 207-9006";
export const PRICES_CHECKED = "2026-12-24";

/**
 * Ads management on the two larger plans. true = included (Google + Local Services Ads on Growth Partner, plus Meta
 * Ads on Market Leader). false = "Ads management available, quoted on a call" everywhere. Flip this one line.
 */
export const ADS_INCLUDED = true;
const ADS_QUOTED = "Ads management available, quoted on a call";

export type PlanId = "jobs" | "growth" | "partner" | "leader";

export interface Plan {
  id: PlanId;
  name: string;
  /** Monthly price in USD. */
  price: number;
  /** One-time setup fee, if any. */
  setup?: number;
  /** First commitment in days, then month to month. None = month to month from day one. */
  startDays?: number;
  /** AI answering minutes included each month. */
  aiMinutes: number;
  /** Revenue button: the yearly revenue, and who that usually is. */
  revenue: string;
  crew: string;
  /** Short revenue line for the comparison table header. */
  revenueShort: string;
  terms: string;
  promise: string;
  detail: string;
  /** "What you get". */
  get: string[];
  /** The line under the list. */
  plus: string;
}

const ai = (m: number) => `24/7 AI answering service, ${m} minutes a month, then ${AI_MINUTE_TEXT} a minute`;

/** Smallest first. The /pricing page shows them largest first. */
export const PLANS: Plan[] = [
  {
    id: "jobs",
    name: "Get More Jobs",
    price: 497,
    setup: 500,
    aiMinutes: 150,
    revenue: "Under $500K",
    crew: "Just you or a small crew",
    revenueShort: "Under $500K",
    terms: "Plus $500 one-time setup. Month to month.",
    promise: "Get found on Google and stop missing calls.",
    detail: "We build your site, set you up for Google and AI search, keep your Google profile active and answer the phone when you can’t.",
    get: [
      "SEO and AI search engine optimization setup",
      "Google profile optimization, with content posted every week",
      "Website design, built to bring in calls",
      "Google review requests after every job, and a reply to every review",
      ai(150),
      "Missed-call text-back",
      "Monthly report",
    ],
    plus: "Plus everything on every plan, including free custom review cards",
  },
  {
    id: "growth",
    name: "Growth",
    price: 1500,
    aiMinutes: 250,
    revenue: "$500K to $1M",
    crew: "A few crews on the road",
    revenueShort: "$500K to $1M",
    terms: "Month to month.",
    promise: "Turn a busy month into a steady year.",
    detail: "We add social posts and chase every open estimate, connected to the job software you already use.",
    get: [
      "SEO and AI search engine optimization on every service page",
      "Google profile optimization, with content posted every week",
      "Social media content posted regularly",
      "Full website design, with a page for each service",
      ai(250),
      "Estimate follow-ups, connected to your job software",
      "Win-back campaign to past customers in your first 30 days",
      "Monthly report, reviewed on a call",
    ],
    plus: "Plus everything in Get More Jobs",
  },
  {
    id: "partner",
    name: "Growth Partner",
    price: 3000,
    startDays: 90,
    aiMinutes: 400,
    revenue: "$1M to $5M",
    crew: "No marketing team in-house",
    revenueShort: "$1M to $5M",
    terms: "90-day start, then month to month.",
    promise: "We are your marketing department.",
    detail: "We plan it, run it and report the jobs it booked. You approve the plan and run the business.",
    get: [
      "SEO and AI search engine optimization, town by town",
      "New town pages written and added every month",
      "Google profile optimization, with competitor tracking",
      ADS_INCLUDED ? "Google and Local Services Ads management" : ADS_QUOTED,
      ai(400),
      "Seasonal campaigns to bring back past customers",
      "Booked jobs reported by source",
      "Strategy call every 2 weeks and a 90-day growth plan",
    ],
    plus: "Plus everything in Growth",
  },
  {
    id: "leader",
    name: "Market Leader",
    price: 5000,
    startDays: 90,
    aiMinutes: 750,
    revenue: "$5M+",
    crew: "Or more than one location",
    revenueShort: "$5M+ or multi-location",
    terms: "90-day start, then month to month.",
    promise: "We become your marketing team, or plug into the one you have.",
    detail: "We join your weekly meeting, get every location found on Google and in AI answers, work from one shared plan and take on what your team can’t get to.",
    get: [
      "SEO and AI search engine optimization for every location: blog posts, new pages and updates to existing pages based on what’s working",
      "Google profile optimization for every location",
      ADS_INCLUDED ? "Google, Local Services and Meta Ads management" : ADS_QUOTED,
      ai(750),
      "Results dashboard, broken down by location",
      "Weekly strategy call and a shared Slack channel",
      "Planning session every quarter",
    ],
    plus: "Plus everything in Growth Partner",
  },
];

/** "Yours on every plan". */
export const EVERY_PLAN = [
  { t: "Custom review cards", d: "Tap-to-review cards with your logo, designed and shipped free." },
  { t: "A monthly report", d: "What we did, what it brought in and what we do next, in plain English." },
  { t: "Every review answered", d: "We reply to new Google reviews within one business day." },
  { t: "A direct line to an owner", d: "Text or call the people who run the company, not a ticket desk." },
];

/** "Compare every plan": one row per line, cells in PLANS order (smallest first). */
export const COMPARE_ROWS: { label: string; cells: [string, string, string, string] }[] = [
  { label: "Per month", cells: ["$497 + $500 setup", "$1,500", "$3,000", "$5,000"] },
  { label: "Website design", cells: ["Simple site, built to bring in calls", "Full site with service pages", "New town pages every month", "Pages for every location"] },
  {
    label: "SEO and AI search engine optimization",
    cells: [
      "Full setup, so Google and AI tools understand your business",
      "Every service page optimized so Google and AI tools can quote it",
      "Town-by-town optimization, plus a monthly check of what ChatGPT and Google AI say about you",
      "Every location optimized for Google and AI search, tracked monthly",
    ],
  },
  {
    label: "Google profile optimization",
    cells: ["Weekly content, review requests and replies", "Weekly content, plus social media posts", "Weekly content, plus competitor tracking", "Every location optimized, with weekly content"],
  },
  { label: "24/7 AI answering service", cells: ["150 minutes", "250 minutes", "400 minutes", "750 minutes"] },
  { label: "Follow-up", cells: ["Missed-call text-back", "Estimate follow-ups, connected to your job software", "Seasonal campaigns to past customers", "Campaigns by location and service"] },
  {
    label: "Ads management",
    cells: ADS_INCLUDED
      ? ["Not included", "Not included", "Google and Local Services Ads", "Google, Local Services and Meta Ads"]
      : ["Available, quoted on a call", "Available, quoted on a call", "Available, quoted on a call", "Available, quoted on a call"],
  },
  { label: "Reporting", cells: ["Monthly report", "Monthly report, reviewed on your call", "Booked jobs by source", "Dashboard by location"] },
  { label: "Talk to us", cells: ["Text or call an owner", "Monthly call", "Call every 2 weeks", "Weekly call and shared Slack"] },
  {
    label: "Bonus",
    cells: ["Google profile cleanup in your first week", "Win-back campaign to past customers in your first 30 days", "90-day growth plan in your first 2 weeks", "Planning session every quarter"],
  },
];

export const PRICING_FOOTNOTE = `Each plan includes everything in the smaller plans. Ad spend is billed separately. Extra AI answering minutes are ${AI_MINUTE_TEXT} each.`;

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;
export const yearlyPrice = (p: Plan) => p.price * 10;

/** "$3,000" */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
/** Monthly price of a plan as text: priceOf("growth") -> "$1,500". */
export const priceOf = (id: PlanId) => usd(planById(id).price);
/** The smallest and the largest plan. */
export const FIRST_PLAN = PLANS[0];
export const TOP_PLAN = PLANS[PLANS.length - 1];
/** "Get More Jobs $497, Growth $1,500, Growth Partner $3,000 and Market Leader $5,000" */
export const PLANS_LIST = PLANS.map((p) => `${p.name} ${usd(p.price)}`).join(", ").replace(/, ([^,]+)$/, " and $1");
/** "$497–$5,000/mo" */
export const PRICE_RANGE = `${usd(FIRST_PLAN.price)}–${usd(TOP_PLAN.price)}/mo`;
/** The terms in one sentence. */
export const TERMS_LINE = "Get More Jobs and Growth are month to month. Growth Partner and Market Leader start with 90 days, then go month to month.";
/** "$497 a month plus a $500 one-time setup" */
export const FROM_TEXT = `${usd(FIRST_PLAN.price)} a month plus a ${usd(FIRST_PLAN.setup!)} one-time setup`;

/** "our $1,500/mo Growth plan" */
const pkg = (id: PlanId) => `our ${usd(planById(id).price)}/mo ${planById(id).name} plan`;
/** "$1,500 a month as part of our Growth plan", for prose that reads "It costs ...". */
const costs = (id: PlanId) =>
  id === "jobs"
    ? `${usd(FIRST_PLAN.price)} a month (plus a ${usd(FIRST_PLAN.setup!)} one-time setup) as part of our ${FIRST_PLAN.name} plan`
    : `${usd(planById(id).price)} a month as part of our ${planById(id).name} plan`;
const ADS_TEXT = ADS_INCLUDED
  ? `managed in ${pkg("partner")} (Google and Local Services Ads) and ${pkg("leader")} (Meta Ads too), with ad spend billed separately`
  : "available on any plan, quoted on a call, with ad spend billed separately";

/** Old package ids still used by tokens in content files, mapped to the plan that now covers them. */
const LEGACY: Record<string, PlanId> = { reviews: "jobs", starter: "jobs", complete: "partner", elite: "leader" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/**
 * Text that replaces {{PRICE:<key>}} in content files (services, trade pages, guides). Written to read naturally after
 * "It costs ..." or "... is ...".
 */
export const PRICE_TEXT: Record<string, string> = {
  ai: `$${ANSWERING.price} a month on its own, with ${ANSWERING.minutes} minutes and our CRM included, then ${AI_MINUTE_TEXT} for each extra minute. It's also in every plan, from ${FIRST_PLAN.aiMinutes} minutes a month on ${pkg("jobs")}`,
  aiShort: `$${ANSWERING.price}/mo with ${ANSWERING.minutes} min and the CRM incl., then ${AI_MINUTE_TEXT}/min`,
  aiGrowth: `${costs("growth")}, with ${planById("growth").aiMinutes} AI answering minutes a month alongside your website, Google profile and estimate follow-ups`,
  textback: `${costs("jobs")}, with your website, Google profile, review requests and 24/7 AI answering, and it's in every plan`,
  reviews: `${costs("jobs")}, which also includes missed-call text-back, your website and 24/7 AI answering`,
  gbp: `${costs("jobs")}, together with your website, review requests and 24/7 AI answering`,
  social: `included in ${pkg("growth")}, with weekly Google profile posts`,
  website: `${costs("jobs")}, with your Google profile, review requests and 24/7 AI answering included`,
  campaigns: `${costs("growth")}, starting with a win-back campaign to past customers in your first 30 days; seasonal campaigns come with ${pkg("partner")}`,
  crm: `${costs("growth")}, with estimate follow-ups connected to your job software and 24/7 AI answering included`,
  seo: `from ${usd(FIRST_PLAN.price)} a month in every plan, with every service page optimized on ${pkg("growth")} and new town pages every month on ${pkg("partner")}`,
  aeo: `from ${usd(FIRST_PLAN.price)} a month in every plan, with a monthly check of what ChatGPT and Google AI say about you on ${pkg("partner")}`,
  ads: ADS_TEXT,
  top: TOP_PLAN.name,
  topFull: `${pkg("leader")}, for businesses doing $5M+ a year or running more than one location`,
  list: PLANS_LIST,
  range: PRICE_RANGE,
  minute: AI_MINUTE_TEXT,
  terms: TERMS_LINE,
  // AI answering on its own at a given number of minutes, e.g. {{PRICE:aiAt300}} -> "$357".
  ...Object.fromEntries([100, 200, 300, 600, 1000].map((m) => [`aiAt${m}`, usd(answeringAt(m))])),
  plans: `four plans from ${usd(FIRST_PLAN.price)} to ${usd(TOP_PLAN.price)} a month, matched to the size of your business`,
  // {{PRICE:pkgGrowth}} -> "our $1,500/mo Growth plan"; {{PRICE:planGrowth}} -> "$1,500/mo (Growth plan)".
  ...Object.fromEntries(PLANS.map((p) => [`pkg${cap(p.id)}`, pkg(p.id)])),
  ...Object.fromEntries(PLANS.map((p) => [`plan${cap(p.id)}`, `${usd(p.price)}/mo (${p.name} plan)`])),
  ...Object.fromEntries(Object.entries(LEGACY).map(([o, n]) => [`pkg${cap(o)}`, pkg(n)])),
  ...Object.fromEntries(Object.entries(LEGACY).map(([o, n]) => [`plan${cap(o)}`, `${usd(planById(n).price)}/mo (${planById(n).name} plan)`])),
  // {{PRICE:priceGrowth}} -> "$1,500 a month"; {{PRICE:priceJobs}} -> "$497 a month plus a $500 one-time setup".
  ...Object.fromEntries(PLANS.map((p) => [`price${cap(p.id)}`, p.setup ? FROM_TEXT : `${usd(p.price)} a month`])),
  from: FROM_TEXT,
  // {{PRICE:setupFee}} -> "$500": the one-time setup on the smallest plan.
  setupFee: usd(FIRST_PLAN.setup!),
};

const DEMO_LINK = `<a href="tel:${DEMO_PHONE_E164}">${DEMO_PHONE_DISPLAY}</a>`;

/** Replace {{PRICE:key}} and {{DEMO}} tokens in a content string (HTML allowed). Unknown keys fall back to the plans line. */
export function fillPriceTokens(s: string, html = true): string {
  return s
    .replace(/\{\{PRICE:([a-zA-Z0-9]+)\}\}/g, (_m, k: string) => PRICE_TEXT[k] ?? PRICE_TEXT.plans)
    .replace(/\{\{DEMO\}\}/g, html ? DEMO_LINK : DEMO_PHONE_DISPLAY);
}

/** Price line shown on each service page, by service slug. */
export const SERVICE_PRICE: Record<string, string> = {
  "ai-answering-service": `In every plan, from ${FIRST_PLAN.aiMinutes} minutes a month on ${pkg("jobs")}, then ${AI_MINUTE_TEXT} a minute. On its own: $${ANSWERING.price} a month with ${ANSWERING.minutes} minutes and the CRM included`,
  "missed-call-text-back": `Included in every plan, from ${pkg("jobs")}`,
  "review-generation": `Included in every plan, from ${pkg("jobs")}`,
  "google-business-profile": `Included in every plan, from ${pkg("jobs")}`,
  "social-media-posting": `Included from ${pkg("growth")}`,
  "contractor-websites": `Included in every plan, from ${pkg("jobs")}; a full site with a page for each service from ${pkg("growth")}`,
  "crm-automation": `Included from ${pkg("growth")}`,
  "email-sms-campaigns": `Included from ${pkg("growth")}. Carrier and message fees depend on volume`,
  "local-seo": `Included in every plan, from ${pkg("jobs")}; new town pages every month on ${pkg("partner")}`,
  "ai-search-optimization": `Included in every plan, from ${pkg("jobs")}`,
};
/** Services that run on the CRM: included from the Growth plan. */
export const ON_CRM_PRICE = `Runs on the CRM, included from ${pkg("growth")}. We confirm what's included, and any usage or processing fees, in writing before you start`;

export const PRICING_TERMS = [
  ["Month to month on the smaller plans", "Get More Jobs and Growth have no contract. Move up or down whenever you need."],
  ["90-day start on the larger plans", "Growth Partner and Market Leader start with 90 days, then go month to month."],
  ["2 months free on yearly", `Pay 12 months up front and you pay for 10. The ${usd(FIRST_PLAN.setup!)} setup fee on Get More Jobs stays the same.`],
];

const ADS_FAQ = ADS_INCLUDED
  ? `Yes. Growth Partner (${priceOf("partner")} a month) includes Google Ads and Local Services Ads management, and Market Leader (${priceOf("leader")} a month) adds Meta Ads. Ad spend is billed separately. Get More Jobs and Growth work without an ad budget.`
  : "Yes. Ads management is available on any plan and quoted on a call, with ad spend billed separately. Every plan works without an ad budget.";

export const PRICING_FAQS = [
  {
    q: "How much does TableTurnerr cost?",
    a: `Four plans, matched to your yearly revenue: ${PLANS_LIST} a month. Get More Jobs also has a ${usd(FIRST_PLAN.setup!)} one-time setup. Each plan includes everything in the smaller plans.`,
  },
  {
    q: "Which plan is right for my business?",
    a: `Start from your yearly revenue. Under $500K, usually just you or a small crew: Get More Jobs. $500K to $1M, a few crews on the road: Growth. $1M to $5M with no marketing team in-house: Growth Partner. $5M+ or more than one location: Market Leader. Not sure? Book a call and we'll tell you which one fits.`,
  },
  {
    q: "Is there a contract?",
    a: `${TERMS_LINE} You can move between plans as the business changes.`,
  },
  {
    q: "Is there a setup fee?",
    a: `Only on Get More Jobs: ${usd(FIRST_PLAN.setup!)} one time, to build your site and set up your Google profile and AI answering. The other plans have no setup fee.`,
  },
  {
    q: "How much does the AI answering service cost?",
    a: `It's in every plan: ${PLANS.map((p) => `${p.aiMinutes} minutes a month on ${p.name}`).join(", ")}. Extra minutes are ${AI_MINUTE_TEXT} each. Hear it on our demo line, ${DEMO_PHONE_DISPLAY}.`,
  },
  { q: "Do you run ads?", a: ADS_FAQ },
  {
    q: "Is there a discount for paying yearly?",
    a: `Yes. Pay 12 months up front and you pay for 10, so 2 months are free. The ${usd(FIRST_PLAN.setup!)} setup fee doesn't change.`,
  },
  {
    q: "What are the free review cards?",
    a: "Tap-to-review cards with your logo, designed and shipped free on every plan. Your crew hands one to the customer after the job. The customer taps it with their phone, or scans the QR code, and lands on your Google review page.",
  },
  {
    q: "What happens to my website if I cancel?",
    a: "If you cancel, you can buy your website from us for a one-time fee (ask us for the amount). Our CRM, the backend and the automations stay with us.",
  },
  {
    q: "Does it work with my job software?",
    a: "Yes. Jobber has an official integration, Housecall Pro connects on its plan that allows integrations, and any other software connects through Zapier or Make, so review requests and follow-ups go out when a job is marked done. No software? We import your customer list.",
  },
  {
    q: "Can I get a custom price?",
    a: "If none of the plans fits, book a 15-minute call or call us. We'll look at what your business needs and tell you what it would cost.",
  },
];
