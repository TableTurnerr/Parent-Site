// Trade-specific pass over the blueprint guides (2026-12-04). The ChatGPT and suspended-profile families were copied
// from roofing and still shared about half their text word for word across 15 to 17 trades. This pass swaps the
// shared sections for trade facts: where outside proof about each trade lives (licenses, certifications, maker
// programs, associations: see ../tradeProof.mjs, each checked on the official site), the documents a real business in
// that trade can show Google, and the job software each trade actually runs (CRM_TRADE_TOOLS from ../guidesCrm.mjs).
// Applied once at load by ./index.mjs, so the source pages stay as written.
import { CRM_TRADE_TOOLS } from "../guidesCrm.mjs";
import { TRADE_PROOF, PLUMBING_TOOLS } from "../tradeProof.mjs";

/** blueprint trade key -> words and data keys */
export const TRADE_WORDS = {
  "cleaning-services": { single: "cleaning company", plural: "cleaning companies", crm: "cleaning-business", busy: "spring cleaning season and the weeks before the holidays" },
  "concrete-contractors": { single: "concrete contractor", plural: "concrete contractors", crm: "concrete-contractors", busy: "spring, before the pour season fills up" },
  "deck-builders": { single: "deck builder", plural: "deck builders", crm: "deck-builders", busy: "late winter, when homeowners plan summer decks" },
  electricians: { single: "electrician", plural: "electricians", crm: "electricians", busy: "storm season, when generator and outage calls pick up" },
  "fence-companies": { single: "fence company", plural: "fence companies", crm: "fence-companies", busy: "early spring" },
  "garage-door-repair": { single: "garage door company", plural: "garage door companies", crm: "garage-door-companies", busy: "the first cold weeks of winter" },
  handyman: { single: "handyman business", plural: "handymen", crm: "handyman", busy: "spring and the weeks before the holidays" },
  "holiday-lighting": { single: "holiday lighting company", plural: "holiday lighting companies", crm: null, busy: "late summer, before fall bookings fill" },
  hvac: { single: "HVAC company", plural: "HVAC companies", crm: "hvac", busy: "the first heat wave and the first cold snap" },
  landscaping: { single: "landscaping company", plural: "landscapers", crm: "landscapers", busy: "late winter, before spring sign-ups" },
  painting: { single: "painting company", plural: "painters", crm: "painters", busy: "late winter, before exterior season" },
  "pest-control": { single: "pest control company", plural: "pest control companies", crm: "pest-control", busy: "early spring, before bug season" },
  plumbing: { single: "plumber", plural: "plumbers", crm: null, busy: "late fall, before the first hard freeze" },
  "pressure-washing": { single: "pressure washing company", plural: "pressure washing companies", crm: "pressure-washing", busy: "early spring" },
  remodeling: { single: "remodeler", plural: "remodelers", crm: "remodelers", busy: "the new year, when homeowners plan spring projects" },
  roofing: { single: "roofer", plural: "roofers", crm: "roofers", busy: "spring and storm season" },
  "tree-service": { single: "tree service", plural: "tree services", crm: "tree-service", busy: "storm season" },
};

// Job and field software (not estimating add-ons or design tools) a trade's office would connect to us.
const JOB_SOFTWARE = /^(ServiceTitan|Workiz|Service Fusion|FieldEdge|Successware|FieldPulse|JobNimbus|AccuLynx|Roofr|Leap|Buildertrend|JobTread|Projul|ArboStar|SingleOps|Arborgold|LMN|Aspire|RealGreen|Service Autopilot|FieldRoutes|PestPac|GorillaDesk|Briostack|ZenMaid|Launch27|BookingKoala|ResponsiBid|QuoteIQ|DripJobs|PaintScout|Markate|Joist)/;
const clean = (n) => n.replace(/ \(.*\)$/, "").replace(/ by WorkWave$/, "");
export const tradeJobSoftware = (trade) => {
  const w = TRADE_WORDS[trade];
  const tools = trade === "plumbing" ? PLUMBING_TOOLS.map((t) => [t.name]) : (CRM_TRADE_TOOLS[w?.crm] ?? []);
  return [...new Set(tools.map(([n]) => clean(n)).filter((n) => JOB_SOFTWARE.test(n)))].slice(0, 3);
};
const an = (s) => (/^(HVAC|[aeiou])/i.test(s) ? "an " : "a ") + s;
const list = (xs, and = "and") => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + ` ${and} ` + xs[xs.length - 1]);
const esc = (s) => s.replace(/&(?!amp;|#)/g, "&amp;");

const split = (html) => html.split(/(?=<h2>)/);
const heading = (part) => (part.match(/^<h2>(.*?)<\/h2>/) || [])[1] || "";
const findIdx = (parts, re) => parts.findIndex((p) => re.test(heading(p)));

const proofRows = (rows) =>
  rows
    .map((r) => `<tr><td><a href="${r.url}" rel="noopener">${esc(r.name)}</a></td><td>${esc(r.shows)}</td><td>${r.lookup ? "Yes" : "No"}</td></tr>`)
    .join("\n");

// ChatGPT family: the "how does ChatGPT pick" section becomes a short summary plus where proof about this trade lives.
const chatgptPick = (h, trade) => {
  const w = TRADE_WORDS[trade];
  const rows = TRADE_PROOF[trade] ?? [];
  return `<h2>${h}</h2>
<p>When a homeowner asks for ${w.plural} near them, ChatGPT turns the question into web searches (<a href="https://help.openai.com/en/articles/9237897-chatgpt-search" rel="noopener">OpenAI's help page</a> says it ranks results "using multiple factors" and doesn't guarantee placement), and <a href="https://developers.google.com/search/docs/appearance/ai-features" rel="noopener">Google's AI answers</a> draw on the same index as Search. So the ${w.plural} it names are the ones trusted pages already describe clearly. Our <a href="/blog/how-to-get-recommended-by-chatgpt" rel="noopener">guide to getting recommended by ChatGPT</a> covers the general side; this page sticks to the trade.</p>
${rows.length ? `<h3>Where outside proof about ${w.plural} lives</h3>
<p>Beyond Google reviews and your own site, these are the pages that vouch for ${w.plural} specifically. Get on the ones you genuinely qualify for, with the same business name, phone and towns as your Google profile:</p>
<table>
<thead><tr><th>Where</th><th>What it tells a homeowner</th><th>Public lookup?</th></tr></thead>
<tbody>
${proofRows(rows)}
</tbody>
</table>
<p>No one outside OpenAI and Google knows how much each of these counts, but ${an(w.single)} with none of them gives an AI tool little to repeat beyond its own website.</p>
` : ""}`;
};

const chatgptWhen = (h, trade) => {
  const w = TRADE_WORDS[trade];
  return `<h2>${h}</h2>
<p>No one publishes a timeline for ${w.plural} or anyone else: profile edits wait for Google's approval, new pages and trade listings take weeks to be picked up, and reviews build over months. Re-run the 5 prompts monthly, and once more ahead of ${w.busy}, so there's time to fix what's missing before your busiest calls start.</p>
`;
};

const chatgptWhere = (trade) => {
  const w = TRADE_WORDS[trade];
  const rows = TRADE_PROOF[trade] ?? [];
  return `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for ${w.plural} and other home-service businesses. Our <a href="/free-google-maps-audit" rel="noopener">free Google Maps audit</a> checks your Google presence and whether AI assistants name you${rows.length ? `, and shows which of the listings above you're missing` : ""}, before you spend anything. If you want help after that, <a href="/services/ai-search-optimization" rel="noopener">AI search optimization</a> builds the pages, listings and reviews AI tools draw on, for {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`;
};

const chatgptFaq = (trade) => {
  const w = TRADE_WORDS[trade];
  const rows = TRADE_PROOF[trade] ?? [];
  const pick = ["maker", "association", "certification"].map((t) => rows.find((r) => r.type === t && r.lookup)).find(Boolean);
  if (!pick) return null;
  return [
    `Do trade listings like ${pick.name.replace(/ \(.*\)$/, "")} help ${an(w.single)} show up in AI answers?`,
    `They can help, though no one outside OpenAI and Google knows by how much. A listing there is a trusted page describing your ${w.single} with your trade and towns, the kind of outside mention AI tools repeat, and homeowners check it too. Keep the name and phone on it the same as on your Google profile.`,
  ];
};

// Suspended family: trade documents replace the generic "what not to do" list; the HVAC case study shrinks to one line.
const suspendedDocs = (part, trade) => {
  const w = TRADE_WORDS[trade];
  const rows = (TRADE_PROOF[trade] ?? []).filter((r) => r.type !== "other");
  const kept = (part.match(/<li>[\s\S]*?<\/li>/g) || []).filter((li) => !/Don't create a new profile|Don't keep editing|Don't pay for/.test(li));
  return `<h2>Documents that prove you're a real ${w.single}</h2>
<p>${rows.length ? `Google's help pages list business registration, a business license, tax certificates and utility bills. For ${w.plural}, trade records add weight because they're hard to fake and most can be checked by anyone, including the reviewer reading your appeal:` : `Google's help pages list business registration, a business license, tax certificates and utility bills. Holiday lighting has no trade license or certification, so add an insurance certificate and dated invoices or photos from past installs.`}</p>
${rows.length ? `<table>
<thead><tr><th>Record</th><th>What it shows</th><th>Public lookup?</th></tr></thead>
<tbody>
${proofRows(rows)}
</tbody>
</table>
` : ""}<h3>What not to do while suspended</h3>
<p>No second profile for the same ${w.single} (Google's suspension page says not to), no edits after you appeal, and no paying anyone for "guaranteed reinstatement", since only Google decides.</p>
${kept.length ? `<ul>\n${kept.join("\n")}\n</ul>\n` : ""}
`;
};

const COOLING = ` One example: <a href="/results/cooling-comfort" rel="noopener">Cooling Comfort</a>, an HVAC company in Inglewood stuck unverified for months, was verified 3 days after that call.`;

// Every family: name the trade in the brand line and the trade's own job software in the integration line.
const whereWeFit = (part, trade) => {
  const w = TRADE_WORDS[trade];
  let p = part.replace("owner-run marketing company for home-service businesses.", `owner-run marketing company for ${w.plural} and other home-service businesses.`);
  const tools = tradeJobSoftware(trade).filter((n) => n !== "Jobber" && n !== "Housecall Pro");
  if (tools.length) {
    p = p.replace(/(to )?ServiceTitan, (Workiz, )?QuickBooks and others( connect)? through Zapier or Make/, (_m, to, _wk, verb) => `${to ?? ""}tools like ${list([...tools, "QuickBooks"])}${verb ?? ""} through Zapier or Make where the software allows it`);
  }
  return p;
};

export function refineGuide(g, trade) {
  if (!TRADE_WORDS[trade] || typeof g.content !== "string") return g;
  let parts = split(g.content);
  let faq = g.faq;

  if (g.slug.startsWith("chatgpt-recommend")) {
    const pick = findIdx(parts, /^How does ChatGPT pick/);
    if (pick >= 0) parts[pick] = chatgptPick(heading(parts[pick]), trade);
    else {
      const fix = findIdx(parts, /^What to fix first/);
      parts.splice(fix >= 0 ? fix : parts.length - 1, 0, chatgptPick(`Where AI finds outside proof about ${TRADE_WORDS[trade].plural}`, trade).replace(/<p><a href="https:\/\/help\.openai[\s\S]*?<\/p>\n/, "").replace(/<h3>.*?<\/h3>\n/, ""));
    }
    const when = findIdx(parts, /^How long until AI/);
    if (when >= 0) parts[when] = chatgptWhen(heading(parts[when]), trade);
    const where = findIdx(parts, /^Where we fit/);
    if (where >= 0) parts[where] = chatgptWhere(trade);
    const extra = chatgptFaq(trade);
    if (Array.isArray(faq) && extra) {
      const i = faq.findIndex((f) => /pay to be recommended/i.test(Array.isArray(f) ? f[0] : f.q));
      faq = faq.slice();
      if (i >= 0) faq[i] = Array.isArray(faq[i]) ? extra : { q: extra[0], a: extra[1] };
      else faq.push(Array.isArray(faq[0]) ? extra : { q: extra[0], a: extra[1] });
    }
  }

  if (g.slug.startsWith("google-business-profile-suspended")) {
    const dont = findIdx(parts, /^What not to do/);
    if (dont >= 0) parts[dont] = suspendedDocs(parts[dont], trade);
    // FAQ: the appeal-count question repeats the steps above; ask the trade's documents question instead.
    const recs = (TRADE_PROOF[trade] ?? []).filter((r) => r.type === "license" || r.type === "certification").map((r) => r.name.replace(/ \(.*\)$/, ""));
    if (Array.isArray(faq)) {
      const i = faq.findIndex((f) => /How many times can I appeal/i.test(Array.isArray(f) ? f[0] : f.q));
      const w = TRADE_WORDS[trade];
      const qa = [
        `What documents prove to Google that ${an(w.single)} is real?`,
        `Start with what Google's help pages list: business registration, a business license, tax certificates or a utility bill, all in the exact name on the profile. ${recs.length ? `Trade records help too, because they're hard to fake: ${list(recs, "or")}.` : "There's no trade license for hanging seasonal lights, so add an insurance certificate and dated invoices from past installs."} Google says it emails you the decision, and an appeal can only be submitted once per decision, so send everything the first time.`,
      ];
      const hasDocs = faq.some((f) => /documents/i.test(Array.isArray(f) ? f[0] : f.q));
      if (i >= 0) { faq = faq.slice(); if (hasDocs) faq.splice(i, 1); else faq[i] = Array.isArray(faq[i]) ? qa : { q: qa[0], a: qa[1] }; }
    }
    // The "new profile" question is answered in the section above.
    if (Array.isArray(faq)) faq = faq.filter((f) => !/Should I (make|create) a new profile/i.test(Array.isArray(f) ? f[0] : f.q));
    // Appeal steps: the generic steps shrink; the trade's own "fix the cause" and example note stay.
    const fix = findIdx(parts, /^How to fix/);
    if (fix >= 0) {
      let p = parts[fix];
      const li = (label) => (p.match(new RegExp(`<li><strong>${label}[\\s\\S]*?</li>\\n?`)) || [])[0];
      const read = li("Read the decision"), docs = li("Gather matching documents"), submit = li("Submit once"), denied = li("If it's denied");
      if (read) p = p.replace(read, `<li><strong>Read the decision</strong> in the <a href="https://support.google.com/business/?p=manage_appeals" rel="noopener">appeals tool</a>, signed in as the profile's owner, and note the reason and policy.</li>\n`);
      if (docs) p = p.replace(docs, `<li><strong>Gather matching documents</strong> in the profile's exact name: the general ones Google lists, plus the trade records in the table further down this page.</li>\n`);
      if (submit) p = p.replace(submit, `<li><strong>Submit once.</strong> Google says an appeal can only be submitted once per decision and emails you the result. If it's denied, Google may review again, so bring evidence you didn't send the first time.</li>\n`);
      if (submit && denied) p = p.replace(denied, "");
      parts[fix] = p;
    }
    // Video rules: Google's three generic rules shrink to one line; the trade's own equipment and proof lines stay.
    const vid = findIdx(parts, /^Stuck unverified/);
    if (vid >= 0) {
      const lis = parts[vid].match(/<li><strong>(One take|Where you're based|Never show)[\s\S]*?<\/li>\n?/g) || [];
      if (lis.length === 3) {
        let p = parts[vid];
        lis.forEach((li, i) => { p = p.replace(li, i === 0 ? `<li><strong>Google's basics.</strong> One live, unedited take of at least 30 seconds that shows where you're based (signs and landmarks near home are fine if you work from home), with no ID, bank or tax numbers and no other people's faces.</li>\n` : ""); });
        parts[vid] = p;
      }
    }
    if (trade !== "hvac") {
      const ex = findIdx(parts, /^A real .*example/);
      const where = findIdx(parts, /^Where we fit/);
      if (ex >= 0 && where >= 0) {
        parts[where] = /After that,/.test(parts[where]) ? parts[where].replace(" After that,", `${COOLING} After that,`) : parts[where].replace(/<\/p>\s*$/, `${COOLING}</p>\n`);
        parts.splice(ex, 1);
      }
    }
  }

  const where = findIdx(parts, /^Where we fit/);
  if (where >= 0) parts[where] = whereWeFit(parts[where], trade);

  return { ...g, content: parts.join(""), faq };
}

// "How to rank higher on Google Maps for <trade>" pages (batch/guides-rank-*.mjs): add the trade's own listings, which
// count as outside mentions (citations) and are often the pages homeowners check before they call.
const RANK_TRADE = {
  hvac: "hvac", plumbers: "plumbing", electricians: "electricians", roofers: "roofing", "garage-door-companies": "garage-door-repair",
  "pest-control": "pest-control", landscapers: "landscaping", "fence-companies": "fence-companies", "tree-service": "tree-service",
  remodelers: "remodeling", "pressure-washing": "pressure-washing", "holiday-lighting": "holiday-lighting", painters: "painting",
  "cleaning-businesses": "cleaning-services", "deck-builders": "deck-builders", "concrete-contractors": "concrete-contractors",
};
export function refineRankGuide(g) {
  const key = RANK_TRADE[g.slug.replace("how-to-rank-higher-on-google-maps-for-", "")];
  const rows = (TRADE_PROOF[key] ?? []).filter((r) => r.type !== "license");
  if (!g.slug.startsWith("how-to-rank-higher-on-google-maps-for-") || !rows.length) return g;
  const w = TRADE_WORDS[key];
  const block = `<h3>Trade listings that vouch for ${an(w.single)}</h3>
<p>General directories (Bing, Apple Maps, Yelp, BBB, Facebook) keep your details consistent. The listings below are specific to ${w.plural}: each is a page about your business on a site homeowners already trust, which is the kind of outside mention Google counts toward prominence. Join the ones you genuinely qualify for, and use the exact name, phone and towns on your Google profile.</p>
<table>
<thead><tr><th>Listing</th><th>What it tells a homeowner</th><th>Public lookup?</th></tr></thead>
<tbody>
${proofRows(rows)}
</tbody>
</table>
`;
  const c = g.content;
  // Levers are h3s on most pages and h2s on a few: match the listings lever and insert right after it, at its level.
  const m = c.match(/<h([23])>[^<]*(same name|same everywhere|consistent|old listings|details the same)[^<]*<\/h[23]>/i);
  if (!m) return g;
  const start = c.indexOf(m[0]) + m[0].length;
  const next = c.slice(start).search(m[1] === "3" ? /<h[23]>/ : /<h2>/);
  if (next < 0) return g;
  const at = start + next;
  const html = m[1] === "2" ? block.replace(/<(\/?)h3>/g, "<$1h2>") : block;
  return { ...g, content: c.slice(0, at) + html + c.slice(at) };
}
