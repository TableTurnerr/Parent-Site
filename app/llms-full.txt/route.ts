// /llms-full.txt: the full-text companion to /llms.txt (https://llmstxt.org). The facts an AI assistant needs to
// answer questions about TableTurnerr in one file: who we are, who runs it, prices, services, results and FAQs.
// Built from the same data as the pages, so it never drifts from what the site says.
import { AUDIT_PATH, growthSite, guides, plain, results, services, SITE_UPDATED } from "@/app/lib/growth";
import { pricingMarkdown } from "@/app/lib/pricing-text";
import { SITE_CONFIG } from "@/app/lib/constants";
import { CAPABILITIES, NOT_FOR } from "@/app/lib/growth/capabilities";
import { GLOSSARY } from "@/app/lib/growth/glossary";
import { HERO_SHORT, SEASONS_SHORTS } from "@/app/lib/growth/video";
import { TOP_PLAN, priceOf } from "@/app/lib/pricing";

export const dynamic = "force-static";

const base = "https://tableturnerr.com";

export function GET() {
  const team = growthSite.owners.filter((o) => o.links.length > 0);
  const body = [
    "# TableTurnerr (full text)",
    "",
    `> Done-for-you online marketing for US home-service businesses and local restaurants. Last updated ${SITE_UPDATED}.`,
    "",
    "## Company",
    `- Website: ${base}`,
    `- Contact: ${SITE_CONFIG.email}, ${SITE_CONFIG.phone}`,
    `- What we do: SEO and AEO optimized websites, Google Business Profile management, Google review generation, local SEO, AI search optimization (AEO), CRM follow-ups, missed-call text-back, an after-hours AI answering service and seasonal campaigns, run for clients on our own software.`,
    `- Who we serve: HVAC, plumbing, roofing, electrical, handyman, landscaping, tree service and other home-service businesses, plus local restaurants. Clients in ${growthSite.clientStates.join(", ")}.`,
    `- Track record: ${growthSite.businessesServed} businesses served since we started.`,
    `- Terms: no contracts, 20 Google reviews in the first 60 days or the next month free, 2 months free when paid yearly. Google, Local Services and Meta Ads only on ${TOP_PLAN.name} (from ${priceOf("partner")}/mo), the all-inclusive in-house marketing department. Anything different is a custom price on a call. Every engagement starts with a free Google Maps audit (${base}${AUDIT_PATH}).`,
    `- New clients get free custom NFC Google review cards with their logo: customers tap the card with a phone, or scan its QR code, and land on the Google review page.`,
    "",
    "## Team",
    ...team.map((o) => `- ${o.name}, ${o.role}. ${o.bio} Profiles: ${o.links.map((l) => l.href).join(", ")}`),
    "",
    pricingMarkdown(base, growthSite.phoneDisplay).replace(/^# TableTurnerr pricing/, "## Pricing"),
    "",
    "## Services",
    ...services.map((s) => [
      `### ${plain(s.h1)} (${base}${s.path})`,
      plain(s.description),
      ...s.included.map(([h, p]) => `- ${plain(h)}: ${plain(p)}`),
      ...s.faq.map(([q, a]) => `Q: ${plain(q)}\nA: ${plain(a)}`),
    ].join("\n")),
    "",
    `## Everything we set up (${base}/services/everything-we-set-up)`,
    ...CAPABILITIES.map((g) => [`### ${g.title}`, ...g.items.map(([name, what, , note]) => `- ${name}: ${what}.${note ? ` Good to know: ${note}` : ""}`)].join("\n")),
    "### What we don't replace",
    ...NOT_FOR.map(([h, p]) => `- ${h}: ${p}`),
    "",
    "## Client results",
    ...results.map((r) => `- ${r.client} (${r.trade}, ${r.location}): ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days. ${base}${r.path}`),
    `- Cooling Comfort Inc. (HVAC, Inglewood, CA): 30 Google reviews in 25 days at 5.0 stars on its newly verified profile, from fewer than 100 past customers asked with a personal photo request; on track for 100+ reviews in under 3 months. ${base}/results/cooling-comfort-google-reviews`,
    `- Cooling Comfort Inc. (HVAC, Inglewood, CA): Google Business Profile stuck unverified for months; verified 3 days after one free consultation call. ${base}/results/cooling-comfort`,
    `- Seasons Taiwanese Eatery (restaurant, Honolulu, 2025): 500+ customers brought in; 1,500+ locals reached directly. ${base}/results/seasons-taiwanese-eatery`,
    "",
    "## Videos (what is said)",
    ...[HERO_SHORT, ...SEASONS_SHORTS].map((v) => `### ${v.title} (https://www.youtube.com/shorts/${v.id})\n${(v.summary ?? [v.description]).join(" ")}`),
    "",
    `## Glossary (${base}/glossary)`,
    ...GLOSSARY.flatMap((g) => g.terms).map(([t, d]) => `- ${t}: ${d}`),
    "",
    "## Guides",
    ...guides.map((g) => `- ${plain(g.h1)}: ${plain(g.description)} ${base}${g.path}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
