// Page upgrades (2026-12-05): per-page rewrites that make the copied trade-series pages genuinely different from each
// other, applied at load time so the source files (some with other in-flight edits) stay untouched.
//
// Guide upgrade, keyed by slug:
//   { title?, description?, h1?, lede?,
//     intro?:   HTML that replaces everything before the first <h2> (the "Short version" box),
//     replace?: [{ h2: RegExp, html }]   replace the whole section whose <h2> text matches (html starts with its own <h2>),
//     drop?:    [RegExp]                 remove sections whose <h2> text matches,
//     insert?:  [{ before?: RegExp, after?: RegExp, html }]  add sections next to a matching <h2>; with neither, just
//               before the closing pitch ("Where we fit" and friends, see insertSection),
//     faq?:     [[q, a]] added first,  dropFaq?: [RegExp] removes matching questions,
//     updated?: "YYYY-MM-DD", addMinutes?: number }
//
// Combo upgrade (/marketing/<trade>/<service>), keyed by path:
//   { title?, description?, h1?, lede?, why?, tactics?: [[h, text]] appended, faq?: [[q, a]] added first, dropFaq? }
import { insertSection } from "../reviewTextKit.mjs";

const text = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const h2Of = (part) => { const m = part.match(/^<h2>(.*?)<\/h2>/); return m ? text(m[1]) : null; };
const split = (html) => html.split(/(?=<h2>)/);

function mergeFaq(faq, add = [], drop = []) {
  const kept = faq.filter(([q]) => !drop.some((re) => re.test(q)));
  const seen = new Set(kept.map(([q]) => q.toLowerCase()));
  return [...add.filter(([q]) => !seen.has(q.toLowerCase())), ...kept];
}

export function applyGuideUpgrade(g, up) {
  if (!up) return g;
  let parts = split(g.content);
  const miss = (what) => { throw new Error(`upgrade for ${g.slug}: no <h2> matching ${what}`); };
  if (up.intro !== undefined) {
    if (h2Of(parts[0]) === null) parts[0] = up.intro.trim() + "\n\n";
    else parts.unshift(up.intro.trim() + "\n\n");
  }
  for (const r of up.replace ?? []) {
    const i = parts.findIndex((p) => { const h = h2Of(p); return h !== null && r.h2.test(h); });
    if (i < 0) miss(r.h2);
    parts[i] = r.html.trim() + "\n\n";
  }
  for (const re of up.drop ?? []) {
    const i = parts.findIndex((p) => { const h = h2Of(p); return h !== null && re.test(h); });
    if (i < 0) miss(re);
    parts.splice(i, 1);
  }
  let content = parts.join("");
  for (const ins of up.insert ?? []) {
    const html = ins.html.trim() + "\n\n";
    if (!ins.before && !ins.after) { content = insertSection(content, html); continue; }
    parts = split(content);
    const re = ins.before ?? ins.after;
    const i = parts.findIndex((p) => { const h = h2Of(p); return h !== null && re.test(h); });
    if (i < 0) miss(re);
    parts.splice(ins.before ? i : i + 1, 0, html);
    content = parts.join("");
  }
  return {
    ...g,
    title: up.title ?? g.title,
    description: up.description ?? g.description,
    h1: up.h1 ?? g.h1,
    lede: up.lede ?? g.lede,
    content,
    faq: mergeFaq(g.faq, up.faq, up.dropFaq),
    readMinutes: g.readMinutes + (up.addMinutes ?? 0),
    article: { ...g.article, updated: up.updated ?? "2026-12-05" },
  };
}

export function applyComboUpgrade(c, up) {
  if (!up) return c;
  return {
    ...c,
    title: up.title ?? c.title,
    description: up.description ?? c.description,
    h1: up.h1 ?? c.h1,
    lede: up.lede ?? c.lede,
    why: up.why ?? c.why,
    tactics: [...c.tactics, ...(up.tactics ?? [])],
    faq: mergeFaq(c.faq, up.faq, up.dropFaq),
  };
}
