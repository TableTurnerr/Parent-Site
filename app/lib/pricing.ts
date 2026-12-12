// Single source of truth for pricing, shared by the homepage pricing section, the /pricing page, the pricing
// calculator, service pages, /pricing.md and llms-full.txt. Plain data (no server imports) so client components can use it.
//
// Simplified pricing (owner, 2026-12-12): two plans instead of five packages and a price builder.
//   1. Get More Jobs ($497/mo + one-time setup): everything a home-service business needs to get found, trusted and
//      called back. Internal id "growth" so existing {{PRICE:pkgGrowth}} / {{PRICE:planGrowth}} tokens keep working.
//   2. Growth Partner (from $2,000/mo): everything, plus ads, local SEO/AEO, past-customer reactivation and strategy
//      calls. Internal id "partner" so {{PRICE:pkgPartner}} / {{PRICE:topFull}} tokens keep working.
// The old package ids (reviews, starter, complete) are aliases: reviews and starter resolve to Get More Jobs, complete
// (local SEO + AI search) resolves to Growth Partner. Smaller one-off offers (reviews only, AI answering only) are quoted
// on a call and are deliberately not published.
// Content files use {{PRICE:<key>}} tokens (see PRICE_TEXT below) and pages use the helpers below (usd, priceOf,
// PLANS_LIST, PRICE_RANGE), so a price change here updates every page. Never type a plan price anywhere else.

export const AI_MINUTE_RATE = 0.4;
/** One-time setup fee on Get More Jobs (website build, CRM, AI script, review cards). */
export const SETUP_FEE = 500;
/** The guarantee on every plan. */
export const GUARANTEE = { reviews: 20, days: 60 };
export const GUARANTEE_TEXT = `${GUARANTEE.reviews} new Google reviews in your first ${GUARANTEE.days} days, or your next month is free`;
export const DEMO_PHONE_E164 = "+12702079006";
export const DEMO_PHONE_DISPLAY = "(270) 207-9006";
export const PRICES_CHECKED = "2026-12-12";

type PlanId = "growth" | "partner";
/** Old package ids still used in content and pages; they resolve to one of the two plans. */
type LegacyId = "reviews" | "starter" | "complete";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  /** "from $2,000": the price is a starting point, confirmed on a call. */
  fromPrice?: boolean;
  /** One-time setup fee, if any. */
  setup?: number;
  /** AI answering minutes included each month. */
  aiMinutes: number;
  /** Shown as the recommended plan. */
  popular?: boolean;
  forWho: string;
  /** What this plan includes (Growth Partner: what it adds on top of Get More Jobs). */
  adds: string[];
  /** Top tier only: headline, who it's for, and the three growth levers it's built around. */
  title?: string;
  bestFor?: string;
  levers?: { t: string; d: string }[];
  /** Includes everything in the other plan. */
  allInclusive?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "growth",
    name: "Get More Jobs",
    price: 497,
    setup: SETUP_FEE,
    aiMinutes: 150,
    popular: true,
    forWho: "Get found on Google, look trusted, and never miss a call or a follow-up.",
    adds: [
      "Review requests after every job, by text and email, plus AI replies to every review",
      "Custom NFC review cards, free",
      "A website built for Google and AI search, with hosting and edits included",
      "Google Business Profile management with weekly posts, plus Facebook and Instagram posting",
      "Missed-call text-back",
      "AI answering, 24/7, with 150 minutes a month included",
      "CRM connected to your field-service software, with estimate reminders and follow-ups",
      "Seasonal campaigns to past customers: tune-ups, referrals, repeat jobs",
      "Monthly report in plain English",
    ],
  },
  {
    id: "partner",
    name: "Growth Partner",
    price: 2000,
    fromPrice: true,
    aiMinutes: 400,
    title: "Your In-House Marketing Department",
    forWho: "We become your marketing team: ads, SEO and AI search, and campaigns that bring past customers back, all aimed at more booked jobs.",
    bestFor: "Best fit for businesses doing $500K+ a year",
    allInclusive: true,
    adds: [
      "Everything in Get More Jobs, setup included",
      "Full-service paid ads: Google Ads, Local Services Ads and Meta (Facebook and Instagram) Ads, ad spend billed separately",
      "Local SEO and AI search: new service-and-town pages every month, so you show up in more towns and in ChatGPT and Google AI answers",
      "Reactivation campaigns that call and text your past customers and book them back in",
      "Weekly audits of your ads, rankings, calls, reviews and follow-ups",
      "3 strategy calls a month with the founders",
      "400 AI answering minutes a month",
      "Flat monthly fee, or a lower fee plus a share of the jobs we book: we agree it on a call",
    ],
    levers: [
      { t: "More new customers", d: "Ads, SEO, AI search and your Google profile working together to bring in new calls." },
      { t: "More repeat customers", d: "Reactivation, reminders, memberships and seasonal campaigns that bring past customers back." },
      { t: "Bigger tickets", d: "Upsells, bundles, offers and good/better/best quotes that raise what each job is worth." },
    ],
  },
];

const ALIAS: Record<LegacyId, PlanId> = { reviews: "growth", starter: "growth", complete: "partner" };
/** A plan by id. Old package ids resolve to the plan that now covers them. */
export const planById = (id: PlanId | LegacyId) => PLANS.find((p) => p.id === (ALIAS[id as LegacyId] ?? id))!;
export const yearlyPrice = (p: Plan) => p.price * 10;

/** "$2,000" */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
/** A plan's monthly price as text: priceOf("growth") -> "$497", priceOf("partner") -> "$2,000" (say "from" in the copy). */
export const priceOf = (id: PlanId | LegacyId) => usd(planById(id).price);
/** The core plan and the top (all-inclusive) plan. */
export const CORE_PLAN = PLANS[0];
export const TOP_PLAN = PLANS[PLANS.length - 1];
/** "Get More Jobs at $497/mo and Growth Partner from $2,000/mo" */
const priceWords = (p: Plan) => `${p.fromPrice ? "from " : "at "}${usd(p.price)}/mo`;
export const PLANS_LIST = PLANS.map((p) => `${p.name} ${priceWords(p)}`).join(" and ");
/** "$497–$2,000+/mo" */
export const PRICE_RANGE = `${usd(CORE_PLAN.price)}–${usd(TOP_PLAN.price)}+/mo`;
/** AI answering is part of Get More Jobs: what that plan costs at a given number of AI minutes a month. */
export const ANSWERING = { price: CORE_PLAN.price, minutes: CORE_PLAN.aiMinutes };
export const answeringAt = (m: number) => Math.round(ANSWERING.price + Math.max(0, m - ANSWERING.minutes) * AI_MINUTE_RATE);

const pkg = (id: PlanId | LegacyId) => {
  const p = planById(id);
  return `our ${p.name} plan (${p.fromPrice ? "from " : ""}${usd(p.price)}/mo)`;
};
/** "$497 a month as part of our Get More Jobs plan", for prose that reads "It costs ...". */
const costs = (id: PlanId | LegacyId) => {
  const p = planById(id);
  return `${p.fromPrice ? "from " : ""}${usd(p.price)} a month as part of our ${p.name} plan`;
};
const ALL_IN = "with reviews, your website, Google profile, CRM and 24/7 AI answering included";

/**
 * Text that replaces {{PRICE:<key>}} in content files (services, trade pages, guides). Written to read naturally after
 * "It costs ..." or "... is ...". Everything a home-service business needs is in Get More Jobs; ads, local SEO and AI
 * search are in Growth Partner. Anything smaller or different is custom pricing on a call.
 */
export const PRICE_TEXT: Record<string, string> = {
  ai: `${costs("growth")}, with ${CORE_PLAN.aiMinutes} AI answering minutes, your website, Google profile, reviews and CRM included, then $0.40 for each extra minute`,
  aiShort: `${usd(CORE_PLAN.price)}/mo with ${CORE_PLAN.aiMinutes} min, the website, reviews and CRM incl., then $0.40/min`,
  aiGrowth: `${costs("growth")}, with ${CORE_PLAN.aiMinutes} AI answering minutes included alongside reviews, your website, Google profile and CRM`,
  textback: `${costs("growth")}, ${ALL_IN}`,
  reviews: `${costs("growth")}, together with missed-call text-back, your website, Google profile and 24/7 AI answering`,
  gbp: `${costs("growth")}, together with your website, social posting, reviews and 24/7 AI answering`,
  social: `included with Google Business Profile management in ${pkg("growth")}`,
  website: `${costs("growth")}, with hosting, edits, Google Business Profile management, reviews and 24/7 AI answering included`,
  campaigns: `${costs("growth")}, together with the CRM, follow-ups and 24/7 AI answering`,
  crm: `${costs("growth")}, with follow-ups, seasonal campaigns and 24/7 AI answering included`,
  seo: `${costs("partner")}: new service-and-town pages every month plus AI search work, with ads and everything in Get More Jobs`,
  aeo: `${costs("partner")}, together with local SEO pages and ads`,
  ads: `managed in ${pkg("partner")}, our all-inclusive in-house marketing department, with ad spend billed separately`,
  // {{PRICE:top}} -> "Growth Partner"; {{PRICE:topFull}} -> "our Growth Partner plan (from $2,000/mo), our all-inclusive in-house marketing department"
  top: TOP_PLAN.name,
  topFull: `${pkg("partner")}, our all-inclusive in-house marketing department`,
  list: PLANS_LIST,
  range: PRICE_RANGE,
  minute: "$0.40",
  // Get More Jobs at a given number of AI answering minutes, e.g. {{PRICE:aiAt300}} -> "$557".
  ...Object.fromEntries([100, 200, 300, 600, 1000].map((m) => [`aiAt${m}`, usd(answeringAt(m))])),
  plans: `two plans, ${PLANS_LIST}, month to month`,
  // {{PRICE:pkgGrowth}} -> "our Get More Jobs plan ($497/mo)"; {{PRICE:planStarter}} -> "$497/mo (Get More Jobs plan)".
  ...Object.fromEntries((["reviews", "starter", "growth", "complete", "partner"] as const).flatMap((id) => {
    const p = planById(id);
    const key = `${id[0].toUpperCase()}${id.slice(1)}`;
    return [[`pkg${key}`, pkg(id)], [`plan${key}`, `${p.fromPrice ? "from " : ""}${usd(p.price)}/mo (${p.name} plan)`]];
  })),
  from: `${usd(CORE_PLAN.price)} a month`,
};

const DEMO_LINK = `<a href="tel:${DEMO_PHONE_E164}">${DEMO_PHONE_DISPLAY}</a>`;

/** Replace {{PRICE:key}} and {{DEMO}} tokens in a content string (HTML allowed). Unknown keys fall back to the plans line. */
export function fillPriceTokens(s: string, html = true): string {
  return s
    .replace(/\{\{PRICE:([a-zA-Z0-9]+)\}\}/g, (_m, k: string) => PRICE_TEXT[k] ?? PRICE_TEXT.plans)
    .replace(/\{\{DEMO\}\}/g, html ? DEMO_LINK : DEMO_PHONE_DISPLAY);
}

/** Price line shown on each service page, by service slug. */
const IN_CORE = `Included in ${pkg("growth")}, with everything else a home-service business needs`;
const IN_TOP = `Included in ${pkg("partner")}, with ads and everything in Get More Jobs`;
export const SERVICE_PRICE: Record<string, string> = {
  "ai-answering-service": `Included in ${pkg("growth")}, with ${CORE_PLAN.aiMinutes} minutes a month, then $0.40 a minute`,
  "missed-call-text-back": IN_CORE,
  "review-generation": IN_CORE,
  "google-business-profile": IN_CORE,
  "social-media-posting": `Included in ${pkg("growth")}, with Google Business Profile management`,
  "contractor-websites": `Included in ${pkg("growth")}, with hosting and edits`,
  "crm-automation": IN_CORE,
  "email-sms-campaigns": `Included in ${pkg("growth")}. Carrier and message fees depend on volume`,
  "local-seo": IN_TOP,
  "ai-search-optimization": IN_TOP,
};
/** Services that run on the CRM: included in Get More Jobs. */
export const ON_CRM_PRICE = `Runs on the CRM, included in ${pkg("growth")}. We confirm what's included, and any usage or processing fees, in writing before you start`;

export const PRICING_TERMS = [
  ["The review guarantee", `${GUARANTEE_TEXT}.`],
  ["No contracts", "Month to month. Cancel any time, with no penalties."],
  ["2 months free on yearly", "Pay 12 months up front and you pay for 10."],
];

export const PRICING_FAQS = [
  {
    q: "How much does TableTurnerr cost?",
    a: `Two plans, month to month: Get More Jobs is ${usd(CORE_PLAN.price)} a month plus a one-time ${usd(SETUP_FEE)} setup, and ${TOP_PLAN.name} starts at ${usd(TOP_PLAN.price)} a month. Most home-service businesses start on Get More Jobs.`,
  },
  {
    q: "What's included in Get More Jobs?",
    a: `Everything you need to get found, look trusted and never miss a job: review requests and replies, free NFC review cards, a website, Google Business Profile and social posting, missed-call text-back, 24/7 AI answering with ${CORE_PLAN.aiMinutes} minutes a month, a CRM connected to your job software, follow-ups and seasonal campaigns.`,
  },
  {
    q: "What is the guarantee?",
    a: `${GUARANTEE_TEXT[0].toUpperCase()}${GUARANTEE_TEXT.slice(1)}. No gating and no incentives: we ask every customer, the way Google allows.`,
  },
  {
    q: "How much does the AI answering service cost?",
    a: `It's included in Get More Jobs (${usd(CORE_PLAN.price)} a month) with ${CORE_PLAN.aiMinutes} minutes a month, then $0.40 for each extra minute, and in ${TOP_PLAN.name} with 400 minutes. Hear it on our demo line, ${DEMO_PHONE_DISPLAY}.`,
  },
  {
    q: "What does the setup fee cover?",
    a: `The one-time ${usd(SETUP_FEE)} covers building your website, connecting the CRM to your job software, writing and tuning your AI receptionist's script, and designing your review cards. It's included in ${TOP_PLAN.name}.`,
  },
  {
    q: `What is ${TOP_PLAN.name}?`,
    a: `${TOP_PLAN.name} (from ${usd(TOP_PLAN.price)} a month) makes us your in-house marketing department. It includes everything in Get More Jobs, plus Google, Local Services and Meta Ads, local SEO and AI search, reactivation campaigns to your past customers, weekly audits and 3 strategy calls a month. It can be a flat fee, or a lower fee plus a share of the jobs we book. It's the best fit for businesses doing $500K or more a year.`,
  },
  {
    q: "I only need one thing. Can I get just that?",
    a: "Call us or book a call. If you only need one piece, like reviews or AI answering, we'll tell you honestly whether it's worth it on its own and price it for you.",
  },
  {
    q: "Is there a contract?",
    a: "No. Month to month, cancel any time, no penalties.",
  },
  {
    q: "What happens to my website if I cancel?",
    a: "If you cancel, you can buy your website from us for a one-time fee (ask us for the amount). Our CRM, the backend and the automations stay with us.",
  },
  {
    q: "Is there a discount for paying yearly?",
    a: "Yes. Pay 12 months up front and get 2 months free.",
  },
  {
    q: "What are the free review cards?",
    a: "Custom NFC review cards with your logo, designed and shipped free to new clients. Your crew hands one to the customer after the job. The customer taps it with their phone, or scans the QR code, and lands on your Google review page.",
  },
  {
    q: "Do you run ads?",
    a: `Yes, on ${TOP_PLAN.name} (from ${usd(TOP_PLAN.price)} a month): Google Ads, Local Services Ads and Meta Ads, with ad spend billed separately. Get More Jobs works without an ad budget.`,
  },
  {
    q: "Does it work with my job software?",
    a: "Yes. Jobber has an official integration, Housecall Pro connects on its plan that allows integrations, and any other software connects through Zapier or Make, so review requests and follow-ups go out when a job is marked done. No software? We import your customer list.",
  },
];
