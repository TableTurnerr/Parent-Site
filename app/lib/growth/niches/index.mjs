// Niche build-outs: one folder per trade with every page that trade needs (guides, trade + service pages) and a
// problem-first hub shown on /marketing/<trade>. Roofing is the template; copy its folder to add the next niche.
import * as roofing from "./roofing/index.mjs";

const niches = [roofing];

export const nicheGuides = niches.flatMap((n) => n.guides);
export const nicheCombos = niches.flatMap((n) => n.combos);
/** guide slug -> { topics, trade } */
export const nicheGuideMeta = Object.assign({}, ...niches.map((n) => n.meta));
/** trade slug -> hub */
export const nicheHubs = Object.fromEntries(niches.map((n) => [n.hub.trade, n.hub]));
