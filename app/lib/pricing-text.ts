// Plain-text price list shared by /pricing.md and /llms-full.txt, built from app/lib/pricing.ts.
import {
  AI_MINUTE_RATE, answeringAt, DEMO_PHONE_DISPLAY, GUARANTEE_TEXT, PLANS, PRICES_CHECKED, PRICING_FAQS, PRICING_TERMS, SETUP_FEE, planById, yearlyPrice,
} from "./pricing";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function pricingMarkdown(base = "https://tableturnerr.com", phone = ""): string {
  const nm = planById("growth");
  return [
    "# TableTurnerr pricing",
    "",
    `Done-for-you marketing, CRM and AI answering for US home-service businesses. Prices in USD, updated ${PRICES_CHECKED}.`,
    `Two plans. Get More Jobs has everything a home-service business needs; Growth Partner adds ads, SEO and a marketing team. No contracts. Guarantee: ${GUARANTEE_TEXT}. Pay 12 months up front and get 2 months free.`,
    `Exact pricing for your business: book a call at ${base}/pricing${phone ? ` or call ${phone}` : ""}. Plans are fixed. Need just one piece? Call or book a call for custom pricing.`,
    "",
    "## Plans (per month)",
    "",
    "| Plan | Price | Yearly (2 months free) | Setup | AI answering minutes included | Includes |",
    "|---|---|---|---|---|---|",
    ...PLANS.map((p) => `| ${p.name} | ${p.fromPrice ? "from " : ""}${usd(p.price)}/mo | ${p.fromPrice ? "from " : ""}${usd(yearlyPrice(p))}/yr | ${p.setup ? usd(p.setup) + " one-time" : "included"} | ${p.aiMinutes} | ${p.adds.join("; ")} |`),
    "",
    `AI answering is included in ${nm.name} with ${nm.aiMinutes} minutes a month. One-time setup on ${nm.name}: ${usd(SETUP_FEE)}.`,
    "",
    `Extra AI answering minutes: $${AI_MINUTE_RATE.toFixed(2)} each, on both plans.`,
    "",
    "## Worked examples: AI answering",
    "",
    ...[100, 300, 600].map((m) => `- ${m} minutes a month: ${usd(answeringAt(m))}/mo on ${nm.name}, with reviews, website, Google profile and CRM included.`),
    "",
    `Live demo of the AI receptionist: call ${DEMO_PHONE_DISPLAY} and ask it anything.`,
    "",
    "## Terms",
    "",
    ...PRICING_TERMS.map(([h, p]) => `- ${h}: ${p}`),
    "",
    "## Questions",
    "",
    ...PRICING_FAQS.map((f) => `**${f.q}**\n${f.a}\n`),
  ].join("\n");
}
