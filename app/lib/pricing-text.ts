// Plain-text price list shared by /pricing.md and /llms-full.txt, built from app/lib/pricing.ts.
import {
  AI_MINUTE_TEXT, COMPARE_ROWS, DEMO_PHONE_DISPLAY, EVERY_PLAN, PLANS, PRICES_CHECKED, PRICING_FAQS, PRICING_FOOTNOTE, PRICING_TERMS, usd,
  yearlyPrice,
} from "./pricing";

export function pricingMarkdown(base = "https://www.tableturnerr.com", phone = ""): string {
  const order = [...PLANS].reverse();
  const cols = order.map((p) => PLANS.indexOf(p));
  return [
    "# TableTurnerr pricing",
    "",
    `Done-for-you marketing, websites and 24/7 AI answering for US home-service businesses. Prices in USD, updated ${PRICES_CHECKED}.`,
    "Four plans, picked by your yearly revenue. Each includes everything in the smaller plans. Pay 12 months up front and get 2 months free.",
    `Not sure which fits? Book a call at ${base}/pricing${phone ? ` or call ${phone}` : ""}.`,
    "",
    "## Plans",
    "",
    "| Plan | Yearly revenue | Price | Yearly (2 months free) | Terms | AI answering minutes |",
    "|---|---|---|---|---|---|",
    ...order.map(
      (p) => `| ${p.name} | ${p.revenueShort} | ${usd(p.price)}/mo${p.setup ? ` + ${usd(p.setup)} setup` : ""} | ${usd(yearlyPrice(p))}/yr | ${p.terms} | ${p.aiMinutes} |`,
    ),
    "",
    ...order.flatMap((p) => [`### ${p.name}: ${usd(p.price)} a month`, "", `${p.promise} ${p.detail}`, "", ...p.get.map((g) => `- ${g}`), `- ${p.plus}`, ""]),
    "## Yours on every plan",
    "",
    ...EVERY_PLAN.map((x) => `- ${x.t}: ${x.d}`),
    "",
    "## Compare every plan",
    "",
    `| | ${order.map((p) => p.name).join(" | ")} |`,
    `|---|${order.map(() => "---").join("|")}|`,
    ...COMPARE_ROWS.map((r) => `| ${r.label} | ${cols.map((c) => r.cells[c]).join(" | ")} |`),
    "",
    PRICING_FOOTNOTE,
    "",
    `Extra AI answering minutes: ${AI_MINUTE_TEXT} each, on every plan. Live demo of the AI receptionist: call ${DEMO_PHONE_DISPLAY} and ask it anything.`,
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
