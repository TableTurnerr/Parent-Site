// Single source of truth for pricing, shared by the homepage pricing section, the /pricing page, the pricing
// calculator, service pages, /pricing.md and llms-full.txt. Plain data (no server imports) so client components can use it.
//
// Five packages, each includes everything in the one before it. Since 2026-11-30 (owner) the price builder on /pricing
// and the homepage (app/components/growth/PricingExplorer.tsx) prices partial picks in steps between packages, never
// above the package that covers them; anyone who needs something else calls or books a call for a custom price.
// Content files use {{PRICE:<key>}} tokens (see PRICE_TEXT below) and pages use the helpers below (usd, priceOf,
// PLANS_LIST, PRICE_RANGE), so a price change here updates every page. Never type a package price anywhere else.
//
// Top tier (owner, 2026-12-01): the old $1,797 "Partner" package was replaced by "Elite", a $3,000/mo all-inclusive
// in-house marketing department for businesses doing $500K+ a year. It keeps the internal id "partner" so existing
// {{PRICE:pkgPartner}} / {{PRICE:planPartner}} tokens keep working.

// Extra AI answering minutes: $0.40 (owner, 2026-12-03). A move to $0.50 is waiting for the owner to confirm it
// (2026-12-23); change only this number when they do.
export const AI_MINUTE_RATE = 0.4;
/** "$0.40": the extra-minute price as shown on the site. Every price string below uses it, so the rate lives in one place. */
export const AI_MINUTE_TEXT = `$${AI_MINUTE_RATE.toFixed(2)}`;
/** AI answering on its own (owner, 2026-12-03): $197/mo with 100 minutes and the CRM included, then $0.40 a minute.
 *  The one individual price we quote. Packages from Growth up still include AI answering with their own minutes. */
export const ANSWERING = { price: 197, minutes: 100 };
/** Monthly cost of AI answering on its own at a given number of minutes. */
export const answeringAt = (m: number) => Math.round(ANSWERING.price + Math.max(0, m - ANSWERING.minutes) * AI_MINUTE_RATE);
export const DEMO_PHONE_E164 = "+12702079006";
export const DEMO_PHONE_DISPLAY = "(270) 207-9006";
export const PRICES_CHECKED = "2026-11-25";

export interface Plan {
  id: "reviews" | "starter" | "growth" | "complete" | "partner";
  name: string;
  price: number;
  /** AI answering minutes included each month (0 = AI answering not in this package). */
  aiMinutes: number;
  /** Shown as the recommended package. */
  popular?: boolean;
  forWho: string;
  /** What this package adds on top of the one before it. */
  adds: string[];
  /** Top tier only: headline, who it's for, and the three growth levers it's built around. */
  title?: string;
  bestFor?: string;
  levers?: { t: string; d: string }[];
  /** Includes everything in every other package. */
  allInclusive?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "reviews",
    name: "Reviews",
    price: 97,
    aiMinutes: 0,
    forWho: "More 5-star Google reviews, and no missed call left hanging.",
    adds: [
      "Review requests after every job, by text and email",
      "AI replies to every review",
      "Missed-call text-back",
      "Custom NFC review cards, free",
      "Monthly report in plain English",
    ],
  },
  {
    id: "starter",
    name: "Starter",
    price: 297,
    aiMinutes: 0,
    forWho: "Look trusted everywhere people check you out.",
    adds: [
      "A website built for Google and AI search, with hosting and edits included",
      "Google Business Profile management with weekly posts",
      "Social media posting on Facebook and Instagram",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 497,
    aiMinutes: 150,
    popular: true,
    forWho: "Every call answered and every estimate followed up.",
    adds: [
      "AI answering, 24/7, with 150 minutes a month included",
      "CRM connected to your field-service software",
      "Estimate reminders and AI follow-ups",
      "Seasonal campaigns to past customers: tune-ups, referrals, repeat jobs",
      "One inbox for calls, texts, chat and social messages",
    ],
  },
  {
    id: "complete",
    name: "Complete",
    price: 797,
    aiMinutes: 150,
    forWho: "Show up for every service, in every town, and in AI answers.",
    adds: [
      "4 new service-and-town pages every month",
      "Optimization for AI search: ChatGPT, Gemini and Google AI",
    ],
  },
  {
    id: "partner",
    name: "Elite",
    price: 3000,
    aiMinutes: 400,
    title: "Your In-House Marketing Department",
    forWho: "We become your marketing team and strategist: ads, SEO and AI search, all aimed at more customers, more repeat jobs and bigger tickets.",
    bestFor: "Best fit for businesses doing $500K+ a year",
    allInclusive: true,
    adds: [
      "Everything we offer, all included: website, CRM, AI answering and every feature from the other packages, set up as you need it",
      "Full-service paid ads: Google Ads, Local Services Ads and Meta (Facebook and Instagram) Ads, ad spend billed separately",
      "Aggressive SEO and AEO, so you show up in more towns, more searches and in ChatGPT and Google AI answers",
      "Weekly audits of your ads, rankings, calls, reviews and follow-ups",
      "3 strategy calls a month with the founders",
      "Custom marketing strategy, growth roadmap and seasonal campaigns",
      "400 AI answering minutes a month",
    ],
    levers: [
      { t: "More new customers", d: "Ads, SEO, AI search and your Google profile working together to bring in new calls." },
      { t: "More repeat customers", d: "Follow-ups, reminders, memberships and seasonal campaigns that bring past customers back." },
      { t: "Bigger tickets", d: "Upsells, bundles, offers and good/better/best quotes that raise what each job is worth." },
    ],
  },
];

export const planById = (id: Plan["id"]) => PLANS.find((p) => p.id === id)!;
export const yearlyPrice = (p: Plan) => p.price * 10;

/** "$3,000" */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
/** Monthly price of a package as text: priceOf("growth") -> "$497". */
export const priceOf = (id: Plan["id"]) => usd(planById(id).price);
/** The top (all-inclusive) package. */
export const TOP_PLAN = PLANS[PLANS.length - 1];
/** "Reviews $97, Starter $297, Growth $497, Complete $797 and Elite $3,000" */
export const PLANS_LIST = PLANS.map((p) => `${p.name} ${usd(p.price)}`).join(", ").replace(/, ([^,]+)$/, " and $1");
/** "$97–$3,000/mo" */
export const PRICE_RANGE = `${usd(PLANS[0].price)}–${usd(TOP_PLAN.price)}/mo`;
const pkg = (id: Plan["id"]) => `our ${usd(planById(id).price)}/mo ${planById(id).name} package`;
/** "$497 a month as part of our Growth package", for prose that reads "It costs ...". */
const costs = (id: Plan["id"]) => `${usd(planById(id).price)} a month as part of our ${planById(id).name} package`;
const CUSTOM = "Need something different? Call us for custom pricing";

/**
 * Text that replaces {{PRICE:<key>}} in content files (services, trade pages, guides). Written to read naturally after
 * "It costs ..." or "... is ...". Packages, plus one individual price: AI answering on its own (ANSWERING). Anything else
 * different is custom pricing on a call.
 */
export const PRICE_TEXT: Record<string, string> = {
  ai: `$${ANSWERING.price} a month, with ${ANSWERING.minutes} minutes, our CRM, missed-call text-back and Google review requests included, then ${AI_MINUTE_TEXT} for each extra minute`,
  aiShort: `$${ANSWERING.price}/mo with ${ANSWERING.minutes} min and the CRM incl., then ${AI_MINUTE_TEXT}/min`,
  // AI answering inside the Growth package, for pages that talk about the bundle.
  aiGrowth: `${costs("growth")}, with 150 AI answering minutes included alongside reviews, your website, Google profile and CRM`,
  textback: `${costs("reviews")}, which also includes review automation, and it's in every package`,
  reviews: `${costs("reviews")}, which also includes missed-call text-back`,
  gbp: `${costs("starter")}, together with your website and social posting`,
  social: `included with Google Business Profile management in ${pkg("starter")}`,
  website: `${costs("starter")}, with hosting, edits, Google Business Profile management and social posting included`,
  campaigns: `${costs("growth")}, together with the CRM, follow-ups and 24/7 AI answering`,
  crm: `${costs("growth")}, with follow-ups, seasonal campaigns and 24/7 AI answering included`,
  seo: `${costs("complete")}: 4 new service-and-town pages a month plus AI search work`,
  aeo: `${costs("complete")}, together with local SEO pages`,
  ads: `managed in ${pkg("partner")}, our all-inclusive in-house marketing department, with ad spend billed separately`,
  // {{PRICE:top}} -> "Elite"; {{PRICE:topFull}} -> "our $3,000/mo Elite package, our all-inclusive in-house marketing department"
  top: TOP_PLAN.name,
  topFull: `${pkg("partner")}, our all-inclusive in-house marketing department`,
  list: PLANS_LIST,
  range: PRICE_RANGE,
  minute: AI_MINUTE_TEXT,
  // AI answering on its own at a given number of minutes, e.g. {{PRICE:aiAt300}} -> "$277".
  ...Object.fromEntries([100, 200, 300, 600, 1000].map((m) => [`aiAt${m}`, usd(answeringAt(m))])),
  plans: `five packages from ${usd(PLANS[0].price)} to ${usd(PLANS[PLANS.length - 1].price)} a month, month to month`,
  // Short package names for mid-sentence use: {{PRICE:pkgGrowth}} -> "our $497/mo Growth package"; {{PRICE:from}} -> "$97 a month".
  ...Object.fromEntries(PLANS.map((p) => [`pkg${p.id[0].toUpperCase()}${p.id.slice(1)}`, pkg(p.id)])),
  // {{PRICE:planStarter}} -> "$297/mo (Starter package)", for tables and "Ours: ..." lines.
  ...Object.fromEntries(PLANS.map((p) => [`plan${p.id[0].toUpperCase()}${p.id.slice(1)}`, `${usd(p.price)}/mo (${p.name} package)`])),
  from: `${usd(PLANS[0].price)} a month`,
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
  "ai-answering-service": `$${ANSWERING.price} a month on its own, with ${ANSWERING.minutes} minutes and the CRM included, then ${AI_MINUTE_TEXT} a minute. Also included in ${pkg("growth")} and up, with 150 minutes`,
  "missed-call-text-back": `Included in every package, from ${pkg("reviews")}`,
  "review-generation": `Included in every package, from ${pkg("reviews")}`,
  "google-business-profile": `Included from ${pkg("starter")}`,
  "social-media-posting": `Included from ${pkg("starter")}, with Google Business Profile management`,
  "contractor-websites": `Included from ${pkg("starter")}, with hosting and edits`,
  "crm-automation": `Included from ${pkg("growth")}`,
  "email-sms-campaigns": `Included from ${pkg("growth")}. Carrier and message fees depend on volume`,
  "local-seo": `Included from ${pkg("complete")}`,
  "ai-search-optimization": `Included from ${pkg("complete")}, with local SEO`,
};
/** Services that run on the CRM: included from the Growth package. */
export const ON_CRM_PRICE = `Runs on the CRM, included from ${pkg("growth")}. We confirm what's included, and any usage or processing fees, in writing before you start`;

export const PRICING_TERMS = [
  ["Move up or down any time", "Slow season? Drop a package. Busy season? Step back up. No contracts and no penalties."],
  ["2 months free on yearly", "Pay 12 months up front and you pay for 10."],
  ["Custom packages on a call", "Just one service, a different mix or more than one location? Book a call or call us and we'll price it for you."],
];

export const PRICING_FAQS = [
  {
    q: "How much does TableTurnerr cost?",
    a: `Five packages, month to month: ${PLANS.map((p) => `${p.name} ${usd(p.price)}`).join(", ")} a month. Each includes everything in the one before it. Need something different for your business? Call us or book a call for custom pricing.`,
  },
  {
    q: "How much does the AI answering service cost?",
    a: `On its own it's $${ANSWERING.price} a month with ${ANSWERING.minutes} minutes included, plus our CRM and missed-call text-back, then ${AI_MINUTE_TEXT} for each extra minute. It's also included in the Growth (${usd(planById("growth").price)}) and Complete (${usd(planById("complete").price)}) packages with 150 minutes a month, and in ${TOP_PLAN.name} (${usd(TOP_PLAN.price)}) with 400 minutes. Hear it on our demo line, ${DEMO_PHONE_DISPLAY}.`,
  },
  {
    q: "Can I pick and choose services?",
    a: `Yes. Every plan starts with Google reviews at ${usd(PLANS[0].price)} a month. Switch on what else you need in the price builder on our pricing page and the price climbs in steps, but it never goes above the full package that covers everything you picked. We confirm your price on a quick call.`,
  },
  {
    q: "Can I get an exact price for my business?",
    a: "Yes. Book a 15-minute call or call us. We'll look at what your business needs and give you a custom price.",
  },
  {
    q: "Is there a contract?",
    a: "No. Move up or down whenever you need. Slow season? Drop a package. Busy season? Step back up. No contracts and no penalties.",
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
    a: `Yes, on ${TOP_PLAN.name} (${usd(TOP_PLAN.price)} a month), our all-inclusive in-house marketing department: Google Ads, Local Services Ads and Meta Ads, with ad spend billed separately. Every other package works without an ad budget.`,
  },
  {
    q: `What is the ${TOP_PLAN.name} package?`,
    a: `${TOP_PLAN.name} (${usd(TOP_PLAN.price)} a month) makes us your in-house marketing department. It includes everything we offer (website, CRM, AI answering and every other package's features), plus Google, Local Services and Meta Ads, aggressive SEO and AI search work, weekly audits, 3 strategy calls a month and a custom growth roadmap. It's built around three levers: more new customers, more repeat customers and bigger tickets. It's the best fit for businesses doing $500K or more a year.`,
  },
  {
    q: "Does it work with my job software?",
    a: "Yes. Jobber has an official integration, Housecall Pro connects on its plan that allows integrations, and any other software connects through Zapier or Make, so review requests and follow-ups go out when a job is marked done. No software? We import your customer list.",
  },
];
