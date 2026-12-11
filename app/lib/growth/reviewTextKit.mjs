// Shared pieces for the "your job software already sends a review text, so why so few reviews?" upgrade (owner request
// 2026-12-04): most owners already have Jobber, Housecall Pro, ServiceTitan or an invoicing tool that sends a stock review
// text, and it reads like every other automated message. These helpers render:
//   - textCompare(): a side-by-side of a stock text and a personal one. Every trade passes its own wording, so the visual
//     is different on every page.
//   - ccProof(): the Cooling Comfort strategy with the real personalized photo (owner OK to show it, 2026-11-30) and a link
//     to the case study. Facts only from OWNER-FACTS.md: 30 Google reviews in 25 days, fewer than 100 past customers,
//     5.0 stars, a personal photo of the owner and his twins saying "Hey" plus the customer's first name, clicks tracked,
//     one reminder to people who hadn't clicked, every customer asked, Google review page only.
//   - applyReviewTextUpgrade(): drops a trade section into an existing guide just before its closing "where we fit" part.
export const A = (href, text) => `<a href="${href}">${text}</a>`;

const esc = (s) => s.replace(/&(?![a-z#0-9]+;)/gi, "&amp;");

/**
 * Stock text vs personal text, as two phone bubbles.
 * @param {{ title: string, stockFrom?: string, stock: string, personalFrom: string, personal: string, notes: string[] }} o
 *   stock: the kind of message job software sends by default (written as an illustration, never as a quote of a product).
 *   personal: the same request, written by a person for one customer and one job. notes: what changed, 3-5 short items.
 */
export function textCompare(o) {
  return `
<figure class="rv-texts" aria-label="${esc(o.title)}">
<p class="rv-texts-title">${o.title}</p>
<div class="rv-texts-grid">
<div class="rv-phone is-stock">
<p class="rv-phone-head"><span class="rv-phone-tag">Stock text</span> ${o.stockFrom ?? "Sent by your job software"}</p>
<p class="rv-bubble">${o.stock}</p>
<p class="rv-phone-foot">Same words for every customer</p>
</div>
<div class="rv-phone is-personal">
<p class="rv-phone-head"><span class="rv-phone-tag">Personal text</span> ${o.personalFrom}</p>
<p class="rv-bubble">${o.personal}</p>
<p class="rv-phone-foot">Written for one customer and one job</p>
</div>
</div>
<ul class="rv-texts-notes">
${o.notes.map((n) => `<li>${n}</li>`).join("\n")}
</ul>
<figcaption class="rv-texts-note">Illustration, not a real customer. The stock text shows the kind of message software sends by default, not the exact wording of any one product.</figcaption>
</figure>`;
}

/**
 * The Cooling Comfort strategy, with the real personalized photo.
 * @param {string} lead one or two sentences tying the case to this trade (plain HTML, no outer <p>).
 */
export function ccProof(lead) {
  return `
<figure class="rv-proof" aria-label="How Cooling Comfort got 30 Google reviews in 25 days">
<div class="rv-proof-media">
<img src="/images/results/cooling-comfort-review-photo-named.webp" width="601" height="600" loading="lazy" decoding="async" alt="Sylvester, the owner of Cooling Comfort, with his twins in a holiday photo captioned 'Hey Chauncy!!' with the customer's first name" />
<span class="rv-proof-chip">Real request, sent with the owner's OK</span>
</div>
<div class="rv-proof-body">
<p class="rv-proof-kicker">Case study · HVAC · Inglewood, CA</p>
<p class="rv-proof-title">Cooling Comfort: 30 Google reviews in 25 days</p>
<p class="rv-proof-lead">${lead}</p>
<ol class="rv-proof-steps">
<li><strong>Profile verified first.</strong> Reviews only help a profile you control.</li>
<li><strong>Past customers brought in.</strong> Fewer than 100 people he had already worked for. No bought lists.</li>
<li><strong>One personal text each.</strong> In the owner's name, with a photo of him and his twins saying "Hey" plus that customer's first name.</li>
<li><strong>Clicks tracked, one reminder.</strong> Only people who hadn't opened the link got a second, polite nudge. Everyone was asked, and every link went to the Google review page.</li>
</ol>
<p class="rv-proof-result"><b>30</b> new reviews · <b>25</b> days · <b>5.0</b> stars · from <b>fewer than 100</b> customers</p>
<p class="rv-proof-link">${A("/results/cooling-comfort-google-reviews", "See the full Cooling Comfort case study, with his CRM inbox")}</p>
</div>
</figure>`;
}

/**
 * Insert `section` into a guide's HTML just before its closing pitch ("Where we fit", "How we automate it...",
 * "How TableTurnerr...", "Done for you"), or before the last <h2> if none of those exist.
 */
export function insertSection(content, section) {
  const closers = [/<h2>Where we fit/i, /<h2>How we automate/i, /<h2>How TableTurnerr/i, /<h2>Done for you/i, /<h2>Want this done for you/i, /<h2>If you'd rather/i];
  for (const re of closers) {
    const m = content.match(re);
    if (m && m.index !== undefined) return content.slice(0, m.index) + section.trim() + "\n\n" + content.slice(m.index);
  }
  const last = content.lastIndexOf("<h2>");
  return last === -1 ? content + section : content.slice(0, last) + section.trim() + "\n\n" + content.slice(last);
}

/**
 * Apply an upgrade ({ section, faq, title?, description?, updated }) to a guide object. FAQ items are added at the front
 * (they target the new searches), duplicates by question are skipped.
 */
export function applyReviewTextUpgrade(guide, up) {
  if (!up) return guide;
  const seen = new Set(guide.faq.map(([q]) => q.toLowerCase()));
  const extra = (up.faq ?? []).filter(([q]) => !seen.has(q.toLowerCase()));
  return {
    ...guide,
    title: up.title ?? guide.title,
    description: up.description ?? guide.description,
    content: insertSection(guide.content, up.section),
    faq: [...extra, ...guide.faq],
    readMinutes: guide.readMinutes + (up.addMinutes ?? 2),
    article: { ...guide.article, updated: up.updated ?? "2026-12-04" },
  };
}
