// Growth content: done-for-you marketing pages (/marketing, /services), guides (/guides), case studies (/results)
// and the free Google Maps audit. The copy lives in the .mjs files next to this one (plain data, easy to edit);
// this module types it and wires up the cross-links.
//
// Guides are served at /guides/<slug> because /blog is the Supabase-driven CMS blog. The source files were written
// for /blog/<slug>, so internal links are rewritten here (external URLs such as webfx.com/blog/... are untouched).
import { trades as trades1 } from "./trades.mjs";
import { trades2 } from "./trades2.mjs";
import { guides as guides1 } from "./guides.mjs";
import { guides2 } from "./guides2.mjs";
import { guides3 } from "./guides3.mjs";
import { guides4 } from "./guides4.mjs";
import { guides5 } from "./guides5.mjs";
import { guides6 } from "./guides6.mjs";
import { guides7 } from "./guides7.mjs";
import { guides11 } from "./guides11.mjs";
import { guides8 } from "./guides8.mjs";
import { guides10 } from "./guides10.mjs";
import { guides9 } from "./guides9.mjs";
import { guides16 } from "./guides16.mjs";
import { guides17 } from "./guides17.mjs";
import { guides18 } from "./guides18.mjs";
import { guides19 } from "./guides19.mjs";
import { guides20 } from "./guides20.mjs";
import { guides21 } from "./guides21.mjs";
import { guidesCrm } from "./guidesCrm.mjs";
import { guidesPlatforms1 } from "./guidesPlatforms1.mjs";
import { guidesPlatforms2 } from "./guidesPlatforms2.mjs";
import { guidesPlatforms3 } from "./guidesPlatforms3.mjs";
import { guidesPlatforms4 } from "./guidesPlatforms4.mjs";
import { guidesTr19 } from "./guidesTr19.mjs";
import { guidesTr18 } from "./guidesTr18.mjs";
import { guidesTr17 } from "./guidesTr17.mjs";
import { guidesTr16 } from "./guidesTr16.mjs";
import { guidesTr15 } from "./guidesTr15.mjs";
import { guidesTr14 } from "./guidesTr14.mjs";
import { guidesTr13 } from "./guidesTr13.mjs";
import { guidesTr12 } from "./guidesTr12.mjs";
import { guidesTr11 } from "./guidesTr11.mjs";
import { guidesTr10 } from "./guidesTr10.mjs";
import { guidesTr9 } from "./guidesTr9.mjs";
import { guidesTr8 } from "./guidesTr8.mjs";
import { guidesTr7 } from "./guidesTr7.mjs";
import { guidesTr6 } from "./guidesTr6.mjs";
import { guidesTr5 } from "./guidesTr5.mjs";
import { guidesTr4 } from "./guidesTr4.mjs";
import { guidesTr3 } from "./guidesTr3.mjs";
import { guidesTr2 } from "./guidesTr2.mjs";
import { guidesTr1 } from "./guidesTr1.mjs";
import { guidesSw9 } from "./guidesSw9.mjs";
import { guidesSw10 } from "./guidesSw10.mjs";
import { guidesSw11 } from "./guidesSw11.mjs";
import { guidesSw12 } from "./guidesSw12.mjs";
import { guidesSw15 } from "./guidesSw15.mjs";
import { guidesCost1 } from "./guidesCost1.mjs";
import { guidesSw14 } from "./guidesSw14.mjs";
import { guidesSw13 } from "./guidesSw13.mjs";
import { guidesWeb1 } from "./guidesWeb1.mjs";
import { guidesSw8 } from "./guidesSw8.mjs";
import { guidesSw7 } from "./guidesSw7.mjs";
import { guidesSw6 } from "./guidesSw6.mjs";
import { guidesSw5 } from "./guidesSw5.mjs";
import { guidesSw4 } from "./guidesSw4.mjs";
import { guidesSw3 } from "./guidesSw3.mjs";
import { guidesSw2 } from "./guidesSw2.mjs";
import { guidesSw1 } from "./guidesSw1.mjs";
import { guidesGsc9 } from "./guidesGsc9.mjs";
import { guidesGsc10 } from "./guidesGsc10.mjs";
import { guidesGsc11 } from "./guidesGsc11.mjs";
import { guidesGsc12 } from "./guidesGsc12.mjs";
import { guidesGsc13 } from "./guidesGsc13.mjs";
import { guidesGsc14 } from "./guidesGsc14.mjs";
import { guidesMaps1 } from "./guidesMaps1.mjs";
import { guidesGsc8 } from "./guidesGsc8.mjs";
import { guidesGsc7 } from "./guidesGsc7.mjs";
import { guidesGsc6 } from "./guidesGsc6.mjs";
import { guidesGsc5 } from "./guidesGsc5.mjs";
import { guidesGsc4 } from "./guidesGsc4.mjs";
import { guidesGsc3 } from "./guidesGsc3.mjs";
import { guidesGsc2 } from "./guidesGsc2.mjs";
import { guidesGsc1 } from "./guidesGsc1.mjs";
import { guidesRoof1 } from "./guidesRoof1.mjs";
import { guidesAi, AI_TRADE_GUIDES } from "./guidesAi.mjs";
import { batchCombos, batchGuides, batchGuideMeta } from "./batch/index.mjs";
import { blueprintGuides, blueprintMeta } from "./blueprint/index.mjs";
import { guidesReviewsHub, reviewTextUpgradesFsm } from "./guidesReviewsHub.mjs";
import { guidesReviewsNew1 } from "./guidesReviewsNew1.mjs";
import { guidesReviewsNew2 } from "./guidesReviewsNew2.mjs";
import { reviewTextUpgrades1 } from "./reviewTextUpgrades1.mjs";
import { reviewTextUpgrades2 } from "./reviewTextUpgrades2.mjs";
import { reviewTextUpgrades3 } from "./reviewTextUpgrades3.mjs";
import { applyReviewTextUpgrade } from "./reviewTextKit.mjs";
import { withGuideUpgrades, withComboUpgrades } from "./upgrades/index.mjs";
import { guides14 } from "./guides14.mjs";
import { guides15 } from "./guides15.mjs";
import { guides12 } from "./guides12.mjs";
import { guides13 } from "./guides13.mjs";
import { services as servicesRaw } from "./services.mjs";
import { services2 } from "./services2.mjs";
import { services3 } from "./services3.mjs";
import { googleNow as googleNowRaw, results as resultsRaw } from "./results.mjs";
import { combos as combos1 } from "./combos.mjs";
import { combos2 } from "./combos2.mjs";
import { combos3 } from "./combos3.mjs";
import { site as siteRaw } from "./config.mjs";
import { fillPriceTokens } from "../pricing";
import {
  SITE_UPDATED as SITE_UPDATED_RAW,
  topics as topicsRaw,
  guideTopics,
  serviceTopics as serviceTopicsRaw,
  tradeGuides as tradeGuidesRaw,
  defaultTradeGuides as defaultTradeGuidesRaw,
} from "./architecture.mjs";

export type Pair = [string, string];
export type Link3 = [string, string, string];

export interface Trade {
  slug: string; name: string; plural: string; path: string;
  title: string; description: string; h1: string; lede: string;
  problemHeading: string; problemIntro: string; problems: Pair[];
  searchIntro: string; searches: string[];
  planIntro: string; plan: Pair[];
  deepDive: string; ctaTitle: string; faq: Pair[]; related: Link3[];
}
export interface Service {
  slug: string; short: string; path: string; title: string; description: string;
  eyebrow: string; h1: string; lede: string; includedIntro: string; included: Pair[];
  steps: Pair[]; deepDive: string; faq: Pair[];
}
export interface Guide {
  slug: string; path: string; title: string; description: string; h1: string; lede: string;
  eyebrow?: string; readMinutes: number; article: { date: string; updated?: string };
  ctaTitle: string; content: string; faq: Pair[]; topics: string[];
}
export interface Result {
  slug: string; path: string; client: string; person: string; trade: string; location: string;
  tradePath: string; reviewsBefore: number; reviewsAfter: number; days: number; quote: string;
  whatWeDid: Pair[]; added: number; pct: number; now: GoogleNow;
}
/** A client's public Google review count on the day it was checked. */
export interface GoogleNow { reviews: number; rating: string; checked: string; iso: string }
export interface Topic { name: string; pillar: string; intro: string }

/** Point internal "/blog/..." and "/blog#..." links at /guides. Only touches paths that start right after a quote. */
function toGuides(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value).replace(/"\/blog(?=[\/#"])/g, '"/guides').replace(/\\"\/blog(?=[\/#])/g, '\\"/guides'));
}

/** Replace {{PRICE:key}} and {{DEMO}} tokens in every string, so prices live only in app/lib/pricing.ts. */
function withPrices<T>(value: T): T {
  if (typeof value === "string") return fillPriceTokens(value) as T;
  if (Array.isArray(value)) return value.map(withPrices) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withPrices(v)])) as T;
  return value;
}

export const SITE_UPDATED: string = SITE_UPDATED_RAW;
export interface Owner { name: string; role: string; photo: string; bio: string; links: { label: string; href: string }[] }
export const growthSite = siteRaw as {
  bookingUrl: string; auditFormEmbed: string; clientStates: string[]; indexNowKey: string; email: string;
  phoneE164: string; phoneDisplay: string; businessesServed: string;
  owners: Owner[]; profiles: Record<string, string>; trustpilotUrl: string;
};
/** True once every owner has a real name and bio (see config.mjs). */
export const ownersReady = growthSite.owners.every((o) => o.name && !o.name.startsWith("TODO") && o.bio);
/** "Washington, Oregon, ... and Hawaii" */
export const clientStatesText = growthSite.clientStates.join(", ").replace(/, ([^,]*)$/, " and $1");
export const topics = toGuides(topicsRaw) as Record<string, Topic>;
export const serviceTopics = serviceTopicsRaw as Record<string, string>;

export const trades: Trade[] = withPrices(toGuides([...trades1, ...trades2])) as Trade[];
export const services: Service[] = withPrices(toGuides([...servicesRaw, ...services2, ...services3])) as Service[];
const BATCH_META = batchGuideMeta as Record<string, { topics: string[]; trade?: string }>;
const BLUEPRINT_META = blueprintMeta as Record<string, { topics: string[]; trade: string }>;
// AI answering guides (guidesAi.mjs) carry their own topics and trade-page placement, so architecture.mjs stays untouched.
const AI_GUIDE_TOPICS: Record<string, string[]> = Object.fromEntries(
  (guidesAi as { slug: string }[]).map((g) => [g.slug, g.slug.startsWith("best-") ? ["calls", "trades"] : ["calls"]]),
);
// Page upgrades (2026-12-05, ./upgrades): per-page rewrites of the copied trade-series pages, applied after the review-text sections.
// "Your software already sends a stock review text" sections (2026-12-04), dropped into the existing review guides by slug.
const REVIEW_TEXT_UPGRADES = { ...reviewTextUpgrades1, ...reviewTextUpgrades2, ...reviewTextUpgrades3, ...reviewTextUpgradesFsm } as Record<string, unknown>;
const withReviewText = <T extends { slug: string }>(list: T[]): T[] => list.map((g) => applyReviewTextUpgrade(g, REVIEW_TEXT_UPGRADES[g.slug]) as T);
export const guides: Guide[] = (withPrices(toGuides(withGuideUpgrades(withReviewText([...guidesReviewsHub, ...guidesReviewsNew1, ...guidesReviewsNew2, ...guidesPlatforms1, ...guidesPlatforms2, ...guidesPlatforms3, ...guidesPlatforms4, ...guidesTr1, ...guidesTr2, ...guidesTr3, ...guidesTr4, ...guidesTr5, ...guidesTr6, ...guidesTr7, ...guidesTr8, ...guidesTr9, ...guidesTr10, ...guidesTr11, ...guidesTr12, ...guidesTr13, ...guidesTr14, ...guidesTr15, ...guidesTr16, ...guidesTr17, ...guidesTr18, ...guidesTr19, ...guidesSw1, ...guidesSw2, ...guidesSw3, ...guidesSw4, ...guidesSw5, ...guidesSw6, ...guidesSw7, ...guidesSw8, ...guidesSw9, ...guidesSw10, ...guidesSw11, ...guidesSw12, ...guidesSw13, ...guidesSw14, ...guidesSw15, ...guidesCost1, ...guidesWeb1, ...guidesGsc1, ...guidesGsc2, ...guidesGsc3, ...guidesGsc4, ...guidesGsc5, ...guidesGsc6, ...guidesGsc7, ...guidesGsc8, ...guidesGsc9, ...guidesGsc10, ...guidesGsc11, ...guidesGsc12, ...guidesGsc13, ...guidesGsc14, ...guidesMaps1, ...guidesRoof1, ...guidesCrm, ...guides21, ...guides20, ...guides19, ...guides17, ...guides18, ...guides12, ...guides13, ...guides15, ...guides14, ...guides16, ...guides9, ...guides10, ...guides8, ...guides11, ...guides7, ...guides6, ...guides4, ...guides5, ...guides1, ...guides2, ...guides3, ...guidesAi, ...batchGuides, ...blueprintGuides])))) as Omit<Guide, "topics">[]).map((g: Omit<Guide, "topics">) => ({
  ...g,
  topics: (guideTopics as Record<string, string[]>)[g.slug] ?? AI_GUIDE_TOPICS[g.slug] ?? BATCH_META[g.slug]?.topics ?? BLUEPRINT_META[g.slug]?.topics ?? ["trades"],
})) as Guide[];
export const googleNow = googleNowRaw as Record<"presidential-roofing" | "cooling-comfort", GoogleNow>;
export const results: Result[] = toGuides(resultsRaw) as Result[];

export const getTrade = (slug: string) => trades.find((t) => t.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const getResult = (slug: string) => results.find((r) => r.slug === slug);

export const guidesInTopic = (topic: string, except?: string) =>
  guides.filter((g) => g.topics.includes(topic) && g.slug !== except);

/** The trade a batch guide was written for (e.g. the "rank higher on Google Maps for roofers" guide), if any. */
export function tradeForGuide(guideSlug: string): Trade | undefined {
  const t = BATCH_META[guideSlug]?.trade ?? BLUEPRINT_META[guideSlug]?.trade;
  return t ? trades.find((x) => x.slug === t) : undefined;
}

export function guidesForTrade(slug: string): Guide[] {
  const base = (tradeGuidesRaw as Record<string, string[]>)[slug] ?? (defaultTradeGuidesRaw as string[]);
  // Put the trade's "best AI answering service" guide just before its answering-service cost guide (or at the end).
  const ai = (AI_TRADE_GUIDES as Record<string, string>)[slug];
  const list = [...base];
  // Batch guides written for this trade (ranking, reviews) go right after the first featured guide.
  const extra = Object.entries(BATCH_META).filter(([g, m]) => m.trade === slug && !list.includes(g)).map(([g]) => g)
    .sort((a, b) => Number(b.startsWith("how-to-rank")) - Number(a.startsWith("how-to-rank")));
  list.splice(Math.min(1, list.length), 0, ...extra);
  // Blueprint guides (missed calls, follow-up, leads, slow season...) for this trade go before the answering-cost guide.
  const bp = Object.entries(BLUEPRINT_META).filter(([g, m]) => m.trade === slug && !list.includes(g)).map(([g]) => g);
  const cost = list.findIndex((s) => s.endsWith("-answering-service-cost"));
  list.splice(cost === -1 ? list.length : cost, 0, ...bp);
  if (ai && !list.includes(ai)) {
    const at = list.findIndex((s) => s.endsWith("-answering-service-cost"));
    list.splice(at === -1 ? list.length : at, 0, ai);
  }
  return list.map(getGuide).filter((g): g is Guide => Boolean(g));
}

/** The 3 services most relevant to a trade: those its `related` list names, then GBP / reviews / local SEO. */
export function servicesForTrade(t: Trade): Service[] {
  const want = [...t.related.map(([h]) => h), "/services/google-business-profile", "/services/review-generation", "/services/local-seo"];
  return [...new Set(want)].map((h) => services.find((s) => s.path === h)).filter((s): s is Service => Boolean(s)).slice(0, 3);
}

export function relatedGuides(g: Guide, n = 3): Guide[] {
  const seen = new Set<string>();
  const out: Guide[] = [];
  for (const t of g.topics) for (const x of guidesInTopic(t, g.slug)) if (!seen.has(x.slug)) { seen.add(x.slug); out.push(x); }
  return out.slice(0, n);
}

export const slugify = (s: string) =>
  s.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Give every <h2> an id (jump links can show in Google results) and return a table of contents. */
export function withToc(html: string): { html: string; toc: Pair[] } {
  const toc: Pair[] = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => {
    const id = slugify(inner);
    toc.push([id, inner]);
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export const plain = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim();

/** How we connect to job software (owner-confirmed): Jobber official; Housecall Pro on its plan that allows integrations; anything else via Zapier or Make. */
export const FSM = "Jobber (official integration), Housecall Pro, and any other software through Zapier or Make";
export const AUDIT_PATH = "/free-google-maps-audit";

/** Software industry slug (/industries/<slug>) to its done-for-you trade page (/marketing/<slug>), where one exists. */
const INDUSTRY_TO_TRADE: Record<string, string> = {
  hvac: "hvac", roofing: "roofing", plumbing: "plumbing", electrical: "electricians", handyman: "handyman",
  "garage-door-repair": "garage-door-repair", "pest-control": "pest-control", landscaping: "landscaping",
  "lawn-care": "landscaping", cleaning: "cleaning-services", painting: "painting", "pressure-washing": "pressure-washing",
};
export function tradeForIndustry(industrySlug: string): Trade | undefined {
  const slug = INDUSTRY_TO_TRADE[industrySlug];
  return slug ? getTrade(slug) : undefined;
}

/** Trade + service pages (/marketing/<trade>/<service>), see combos.mjs. */
export interface Combo {
  trade: string; service: string; path: string; title: string; description: string; h1: string; lede: string;
  why: string; tactics: Pair[]; faq: Pair[];
}
export const combos = withPrices(withComboUpgrades([...combos1, ...combos2, ...combos3, ...batchCombos])) as Combo[];
export const getCombo = (trade: string, service: string) => combos.find((c) => c.trade === trade && c.service === service);
export const combosForTrade = (trade: string) => combos.filter((c) => c.trade === trade);
export const combosForService = (service: string) => combos.filter((c) => c.service === service);
