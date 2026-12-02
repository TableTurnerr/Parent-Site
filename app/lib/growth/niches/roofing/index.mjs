// Roofing niche: every page written for roofers in the niche build-out, plus the problem-first hub.
// One file per cluster so writers never touch the same file. Registered in ../index.mjs.
import * as found from "./found.mjs";
import * as trust from "./trust.mjs";
import * as calls from "./calls.mjs";
import * as software from "./software.mjs";
import * as growth from "./growth.mjs";
import { hub } from "./hub.mjs";

const TRADE = "roofing";
const files = [found, trust, calls, software, growth];

export const guides = files.flatMap((m) => m.guides);
export const combos = files.flatMap((m) => m.combos).map((c) => ({ ...c, trade: TRADE, path: `/marketing/${TRADE}/${c.service}` }));
/** slug -> { topics, trade } */
export const meta = Object.fromEntries(
  files.flatMap((m) => Object.entries(m.meta)).map(([slug, v]) => [slug, { topics: v.topics, trade: TRADE }]),
);
export { hub };
