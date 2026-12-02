#!/usr/bin/env node
// Checks a niche folder (app/lib/growth/niches/<niche>/) before it ships:
//   node scripts/check-niche.mjs roofing            all cluster files
//   node scripts/check-niche.mjs roofing calls      one cluster file
// Fails on: missing fields, slug/path mismatch, duplicate slugs (in the niche or anywhere else on the site),
// em/en dashes, unknown topics or services, internal /guides, /services and /marketing links that don't exist.
// Warns on: short guides, long titles, descriptions outside 110-160 characters.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const niche = process.argv[2];
const only = process.argv[3];
if (!niche) { console.error("usage: node scripts/check-niche.mjs <niche> [cluster]"); process.exit(2); }
const dir = join(ROOT, "app/lib/growth/niches", niche);
const CLUSTER_FILES = readdirSync(dir).filter((f) => f.endsWith(".mjs") && !["index.mjs", "hub.mjs"].includes(f));
const files = only ? CLUSTER_FILES.filter((f) => f === `${only}.mjs`) : CLUSTER_FILES;

const TOPICS = ["maps", "reviews", "crm", "calls", "booking", "repeat", "seo", "trades"];
const SERVICES = ["local-seo", "ai-search-optimization", "google-business-profile", "review-generation", "contractor-websites",
  "missed-call-text-back", "crm-automation", "online-booking", "estimates-invoices-payments", "maintenance-plans",
  "email-sms-campaigns", "unified-inbox", "call-tracking", "social-media-posting", "hiring-pages", "ai-answering-service"];
const GUIDE_FIELDS = ["slug", "path", "title", "description", "h1", "lede", "readMinutes", "article", "ctaTitle", "content", "faq"];
const COMBO_FIELDS = ["service", "title", "description", "h1", "lede", "why", "tactics", "faq"];

// ---- What already exists on the site (outside this niche folder) -------------------------------------------------
function walk(d, out = []) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(mjs|ts|tsx)$/.test(f)) out.push(p);
  }
  return out;
}
const libFiles = walk(join(ROOT, "app/lib")).filter((p) => !p.includes(join("niches", niche)));
const existingSlugs = new Set();
const existingCombos = new Set();
for (const p of libFiles) {
  const src = readFileSync(p, "utf8");
  for (const m of src.matchAll(/slug:\s*["'`]([a-z0-9-]+)["'`]/g)) existingSlugs.add(m[1]);
  // Generated slugs like slug: `best-crm-for-${t.key}` expand over every key: "..." in the same file.
  const keys = [...src.matchAll(/\bkey:\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1]);
  for (const m of src.matchAll(/slug:\s*`([a-z0-9-]*)\$\{[a-z]+\.key\}([a-z0-9-]*)`/g)) for (const k of keys) existingSlugs.add(`${m[1]}${k}${m[2]}`);
  for (const m of src.matchAll(/trade:\s*["']([a-z0-9-]+)["'],\s*service:\s*["']([a-z0-9-]+)["']/g)) existingCombos.add(`${m[1]}/${m[2]}`);
}
// Generated combos (e.g. combos-ai-*.mjs build one page per trade) are listed by trade key in the same way.
for (const p of libFiles.filter((f) => /combos/.test(f))) {
  const src = readFileSync(p, "utf8");
  const svc = src.match(/service:\s*["']([a-z0-9-]+)["']/);
  if (svc && /trade:\s*t\./.test(src)) for (const m of src.matchAll(/\btrade:\s*["']([a-z0-9-]+)["']/g)) existingCombos.add(`${m[1]}/${svc[1]}`);
}

// ---- Load the niche ---------------------------------------------------------------------------------------------
const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);
const nicheGuides = [];
const nicheCombos = [];
for (const f of CLUSTER_FILES) {
  const mod = await import(pathToFileURL(join(dir, f)).href);
  for (const g of mod.guides ?? []) nicheGuides.push({ file: f, g, meta: mod.meta?.[g.slug] });
  for (const c of mod.combos ?? []) nicheCombos.push({ file: f, c });
}
const nicheSlugs = new Set(nicheGuides.map((x) => x.g.slug));
const allGuideSlugs = new Set([...existingSlugs, ...nicheSlugs]);
const allCombos = new Set([...existingCombos, ...nicheCombos.map((x) => `${niche === "roofing" ? "roofing" : niche}/${x.c.service}`)]);

const strings = (v, out = []) => {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
};
const words = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").length;

function checkText(file, label, value) {
  const text = strings(value).join("\n");
  if (/[\u2014\u2013]|&mdash;|&ndash;/.test(text)) err(file, `${label}: em/en dash found (house rule: use commas, colons or periods)`);
  for (const m of text.matchAll(/href=\\?["'](\/[^"'#?\\]*)/g)) {
    const href = m[1].replace(/\/$/, "");
    let mm;
    if ((mm = href.match(/^\/(?:guides|blog)\/([a-z0-9-]+)$/)) && !allGuideSlugs.has(mm[1])) err(file, `${label}: link to missing guide ${href}`);
    if ((mm = href.match(/^\/services\/([a-z0-9-]+)$/)) && !SERVICES.includes(mm[1]) && mm[1] !== "everything-we-set-up") err(file, `${label}: link to missing service ${href}`);
    if ((mm = href.match(/^\/marketing\/([a-z0-9-]+)\/([a-z0-9-]+)$/)) && !allCombos.has(`${mm[1]}/${mm[2]}`)) err(file, `${label}: link to missing trade page ${href}`);
  }
}

const seen = new Map();
for (const { file, g, meta } of nicheGuides) {
  if (only && file !== `${only}.mjs`) continue;
  const id = g.slug ?? "(no slug)";
  for (const k of GUIDE_FIELDS) if (g[k] === undefined || g[k] === "") err(file, `${id}: missing ${k}`);
  if (g.path !== `/guides/${g.slug}`) err(file, `${id}: path must be /guides/${g.slug}`);
  if (seen.has(g.slug)) err(file, `${id}: duplicate slug (also in ${seen.get(g.slug)})`);
  seen.set(g.slug, file);
  if (existingSlugs.has(g.slug)) err(file, `${id}: slug already exists elsewhere on the site`);
  if (!meta) err(file, `${id}: no meta entry`);
  else for (const t of meta.topics ?? []) if (!TOPICS.includes(t)) err(file, `${id}: unknown topic ${t}`);
  if (meta && !(meta.topics ?? []).length) err(file, `${id}: meta.topics is empty`);
  if (!Array.isArray(g.faq) || g.faq.length < 4) warn(file, `${id}: fewer than 4 FAQs`);
  if (g.title?.length > 62) warn(file, `${id}: title is ${g.title.length} chars (aim for 50-60)`);
  if (g.description && (g.description.length < 110 || g.description.length > 160)) warn(file, `${id}: description is ${g.description.length} chars (aim for 110-160)`);
  const n = g.content ? words(g.content) : 0;
  if (n < 1000) warn(file, `${id}: ${n} words (aim for 1,200+)`);
  checkText(file, id, g);
}
const seenCombo = new Set();
for (const { file, c } of nicheCombos) {
  if (only && file !== `${only}.mjs`) continue;
  const id = `combo ${c.service}`;
  for (const k of COMBO_FIELDS) if (c[k] === undefined || c[k] === "") err(file, `${id}: missing ${k}`);
  if (!SERVICES.includes(c.service)) err(file, `${id}: unknown service`);
  if (existingCombos.has(`${niche}/${c.service}`)) err(file, `${id}: /marketing/${niche}/${c.service} already exists`);
  if (seenCombo.has(c.service)) err(file, `${id}: duplicate`);
  seenCombo.add(c.service);
  checkText(file, id, c);
}

const count = { guides: nicheGuides.filter((x) => !only || x.file === `${only}.mjs`).length, combos: nicheCombos.filter((x) => !only || x.file === `${only}.mjs`).length };
for (const w of warns) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`\n${relative(ROOT, dir)}${only ? `/${only}.mjs` : ""}: ${count.guides} guides, ${count.combos} trade pages, ${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
