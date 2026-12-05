// Page upgrades (2026-12-05), one file per page family, merged here and applied in ../index.ts. Format: ./apply.mjs.
import { applyGuideUpgrade, applyComboUpgrade } from "./apply.mjs";
import * as aeo from "./aeo-chatgpt.mjs";
import * as gbp from "./gbp-suspended.mjs";
import * as ai from "./ai-answering.mjs";
import * as revive from "./revive-estimates.mjs";
import * as web from "./websites.mjs";
import * as reviews from "./reviews-batch.mjs";

const files = [ai, aeo, gbp, revive, web, reviews];
const merge = (key) => {
  const out = {};
  for (const f of files) for (const [k, v] of Object.entries(f[key] ?? {})) {
    if (out[k]) throw new Error(`page upgrade defined twice: ${k}`);
    out[k] = v;
  }
  return out;
};
export const guideUpgrades = merge("guideUpgrades");
export const comboUpgrades = merge("comboUpgrades");

/** Apply guide upgrades by slug. Throws if an upgrade names a slug that doesn't exist (typo guard). */
export function withGuideUpgrades(list) {
  const slugs = new Set(list.map((g) => g.slug));
  for (const k of Object.keys(guideUpgrades)) if (!slugs.has(k)) throw new Error(`page upgrade for unknown guide: ${k}`);
  return list.map((g) => applyGuideUpgrade(g, guideUpgrades[g.slug]));
}
/** Apply combo upgrades by path (/marketing/<trade>/<service>). */
export function withComboUpgrades(list) {
  const paths = new Set(list.map((c) => c.path));
  for (const k of Object.keys(comboUpgrades)) if (!paths.has(k)) throw new Error(`page upgrade for unknown combo: ${k}`);
  return list.map((c) => applyComboUpgrade(c, comboUpgrades[c.path]));
}
