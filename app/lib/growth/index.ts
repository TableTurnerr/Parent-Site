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
import { guidesSw9 } from "./guidesSw9.mjs";
import { guidesSw10 } from "./guidesSw10.mjs";
import { guidesSw8 } from "./guidesSw8.mjs";
import { guidesSw7 } from "./guidesSw7.mjs";
import { guidesSw6 } from "./guidesSw6.mjs";
import { guidesSw5 } from "./guidesSw5.mjs";
import { guidesSw4 } from "./guidesSw4.mjs";
import { guidesSw3 } from "./guidesSw3.mjs";
import { guidesSw2 } from "./guidesSw2.mjs";
import { guidesSw1 } from "./guidesSw1.mjs";
import { guidesGsc9 } from "./guidesGsc9.mjs";
import { guidesGsc8 } from "./guidesGsc8.mjs";
import { guidesGsc7 } from "./guidesGsc7.mjs";
import { guidesGsc6 } from "./guidesGsc6.mjs";
import { guidesGsc5 } from "./guidesGsc5.mjs";
import { guidesGsc4 } from "./guidesGsc4.mjs";
import { guidesGsc3 } from "./guidesGsc3.mjs";
import { guidesGsc2 } from "./guidesGsc2.mjs";
import { guidesGsc1 } from "./guidesGsc1.mjs";
import { guidesAi, AI_TRADE_GUIDES } from "./guidesAi.mjs";
import { batchCombos, batchGuides, batchGuideMeta } from "./batch/index.mjs";
import { nicheCombos, nicheGuides, nicheGuideMeta, nicheHubs } from "./niches/index.mjs";
import { guides14 } from "./guides14.mjs";
import { guides15 } from "./guides15.mjs";
import { guides12 } from "./guides12.mjs";
import { guides13 } from "./guides13.mjs";
import { services as servicesRaw } from "./services.mjs";
import { services2 } from "./services2.mjs";
import { services3 } from "./services3.mjs";
import { results as resultsRaw } from "./results.mjs";
import { combos as combos1 } from "./combos.mjs";
import { combos2 } from "./combos2.mjs";
import { combos3 } from "./combos3.mjs";
import { site as siteRaw } from "./config.mjs";
import { crmVsSection, crmVsFaq, TRADE_POSITIONING } from "./crmPositioning.mjs";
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
  whatWeDid: Pair[]; added: number; pct: number;
}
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
// Niche build-out guides (niches/<trade>/) carry their own topics and trade. Kept apart from BATCH_META so the trade
// page shows them in its problem-first hub instead of one long guide list.
const NICHE_META = nicheGuideMeta as Record<string, { topics: string[]; trade: string }>;
// AI answering guides (guidesAi.mjs) carry their own topics and trade-page placement, so architecture.mjs stays untouched.
const AI_GUIDE_TOPICS: Record<string, string[]> = Object.fromEntries(
  (guidesAi as { slug: string }[]).map((g) => [g.slug, g.slug.startsWith("best-") ? ["calls", "trades"] : ["calls"]]),
);
export const guides: Guide[] = (withPrices(toGuides([...guidesSw1, ...guidesSw2, ...guidesSw3, ...guidesSw4, ...guidesSw5, ...guidesSw6, ...guidesSw7, ...guidesSw8, ...guidesSw9, ...guidesSw10, ...guidesGsc1, ...guidesGsc2, ...guidesGsc3, ...guidesGsc4, ...guidesGsc5, ...guidesGsc6, ...guidesGsc7, ...guidesGsc8, ...guidesGsc9, ...guidesCrm, ...guides21, ...guides20, ...guides19, ...guides17, ...guides18, ...guides12, ...guides13, ...guides15, ...guides14, ...guides16, ...guides9, ...guides10, ...guides8, ...guides11, ...guides7, ...guides6, ...guides4, ...guides5, ...guides1, ...guides2, ...guides3, ...guidesAi, ...batchGuides, ...nicheGuides])) as Omit<Guide, "topics">[]).map((g: Omit<Guide, "topics">) => ({
  ...g,
  topics: (guideTopics as Record<string, string[]>)[g.slug] ?? AI_GUIDE_TOPICS[g.slug] ?? BATCH_META[g.slug]?.topics ?? NICHE_META[g.slug]?.topics ?? ["trades"],
})) as Guide[];
export const results: Result[] = toGuides(resultsRaw) as Result[];

export const getTrade = (slug: string) => trades.find((t) => t.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const getResult = (slug: string) => results.find((r) => r.slug === slug);

export const guidesInTopic = (topic: string, except?: string) =>
  guides.filter((g) => g.topics.includes(topic) && g.slug !== except);

/** The trade a batch guide was written for (e.g. the "rank higher on Google Maps for roofers" guide), if any. */
export function tradeForGuide(guideSlug: string): Trade | undefined {
  const t = BATCH_META[guideSlug]?.trade ?? NICHE_META[guideSlug]?.trade;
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
export const combos = (withPrices([...combos1, ...combos2, ...combos3, ...batchCombos, ...nicheCombos]) as Combo[]).map((c) =>
  // Every CRM page answers "how is this different from Jobber or Housecall Pro?" (sales and marketing vs job management).
  c.service === "crm-automation" ? { ...c, faq: [...crmVsPositioning(c.trade).faq, ...c.faq] } : c,
);

/** Job software vs our sales and marketing CRM, for a /marketing trade slug: section HTML (no heading) plus FAQ. */
export function crmVsPositioning(trade: string): { html: string; tools: string[]; faq: Pair[] } {
  const pos = (TRADE_POSITIONING as Record<string, { work: string; tools: string[]; call: string; quote: string; repeat: string }>)[trade]
    ?? TRADE_POSITIONING.contractors;
  const plural = trades.find((t) => t.slug === trade)?.plural ?? "home-service businesses";
  const opts = { ...pos, who: pos.work, plural };
  return { html: crmVsSection({ ...opts, heading: false }), tools: pos.tools, faq: crmVsFaq(opts) as Pair[] };
}
export const getCombo = (trade: string, service: string) => combos.find((c) => c.trade === trade && c.service === service);
export const combosForTrade = (trade: string) => combos.filter((c) => c.trade === trade);
export const combosForService = (service: string) => combos.filter((c) => c.service === service);

/** Problem-first hub for a niche build-out (niches/<trade>/hub.mjs), with every path resolved to its page. Paths that
 *  don't exist yet are dropped, so a hub can list planned pages. Returns undefined for trades without a niche build-out. */
export interface HubLink { path: string; title: string; blurb: string }
export interface HubCluster { id: string; problem: string; pain: string; fix: HubLink[]; read: HubLink[]; proof?: HubLink }
export interface NicheHub { trade: string; heading: string; intro: string; clusters: HubCluster[] }
interface RawHub { trade: string; heading: string; intro: string; clusters: { id: string; problem: string; pain: string; fix: string[]; read: string[]; proof?: string }[] }

function hubLink(path: string): HubLink | undefined {
  const combo = combos.find((c) => c.path === path);
  if (combo) return { path, title: combo.title, blurb: plain(combo.lede) };
  const svc = services.find((s) => s.path === path);
  if (svc) return { path, title: svc.short, blurb: svc.description };
  const g = guides.find((x) => x.path === path);
  if (g) return { path, title: plain(g.h1), blurb: g.description };
  const r = results.find((x) => x.path === path);
  if (r) return { path, title: `${r.client}: ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days`, blurb: `${r.trade}, ${r.location}` };
  return undefined;
}

export function nicheHub(trade: string): NicheHub | undefined {
  const raw = (nicheHubs as Record<string, RawHub>)[trade];
  if (!raw) return undefined;
  const resolve = (list: string[]) => list.map(hubLink).filter((x): x is HubLink => Boolean(x));
  return {
    ...raw,
    clusters: raw.clusters
      .map((c) => ({ ...c, fix: resolve(c.fix), read: resolve(c.read), proof: c.proof ? hubLink(c.proof) : undefined }))
      .filter((c) => c.fix.length + c.read.length > 0),
  };
}

/** Every page of a niche build-out, for its sitemap: the trade hub plus each cluster's pages, deduplicated. */
export function nichePaths(trade: string): string[] {
  const hub = nicheHub(trade);
  if (!hub) return [];
  const t = getTrade(trade);
  return [...new Set([...(t ? [t.path] : []), ...hub.clusters.flatMap((c) => [...c.fix, ...c.read, ...(c.proof ? [c.proof] : [])].map((l) => l.path))])];
}
