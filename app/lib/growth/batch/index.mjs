// Pages written in the 2026-12-01 batch (one file per writer, see each file's header):
//  - Trade + service pages (/marketing/<trade>/<service>) for AI answering, missed-call text-back, Google Business
//    Profile and review automation for the 9 trades that didn't have them, plus CRM + automations for all 17 trades.
//  - Guides: more Google reviews by trade, Google Business Profile verification, review automation, missed-call
//    text-back, and "how to rank higher on Google Maps" by trade (these sell the free Google Maps audit).
// Each guides file exports `guides` plus `meta` ({ topics, trade? }): topics feed the guide hubs, `trade` lists the
// guide on that trade's page. Registered in ../index.ts.
import { combos as aiA } from "./combos-ai-a.mjs";
import { combos as aiB } from "./combos-ai-b.mjs";
import { combos as aiC } from "./combos-ai-c.mjs";
import { combos as tbA } from "./combos-textback-a.mjs";
import { combos as tbB } from "./combos-textback-b.mjs";
import { combos as tbC } from "./combos-textback-c.mjs";
import { combos as gbpA } from "./combos-gbp-a.mjs";
import { combos as gbpB } from "./combos-gbp-b.mjs";
import { combos as gbpC } from "./combos-gbp-c.mjs";
import { combos as revA } from "./combos-reviews-a.mjs";
import { combos as revB } from "./combos-reviews-b.mjs";
import { combos as revC } from "./combos-reviews-c.mjs";
import { combos as auto1 } from "./combos-automation-1.mjs";
import { combos as auto2 } from "./combos-automation-2.mjs";
import { combos as auto3 } from "./combos-automation-3.mjs";
import * as reviewsTrades from "./guides-reviews-trades.mjs";
import * as verify from "./guides-verify.mjs";
import * as reviewAutomation from "./guides-review-automation.mjs";
import * as textback from "./guides-textback.mjs";
import { refineRankGuide } from "../blueprint/refine.mjs";
import * as rank1 from "./guides-rank-1.mjs";
import * as rank2 from "./guides-rank-2.mjs";
import * as rank3 from "./guides-rank-3.mjs";
import * as rank4 from "./guides-rank-4.mjs";

export const batchCombos = [
  ...aiA, ...aiB, ...aiC, ...tbA, ...tbB, ...tbC, ...gbpA, ...gbpB, ...gbpC, ...revA, ...revB, ...revC, ...auto1, ...auto2, ...auto3,
];

const guideFiles = [rank1, rank2, rank3, rank4, reviewsTrades, verify, reviewAutomation, textback];
// Rank pages get the trade's own listings (see ../blueprint/refine.mjs).
export const batchGuides = guideFiles.flatMap((m) => m.guides).map((g) => refineRankGuide(g));
/** slug -> { topics: string[], trade?: string } */
export const batchGuideMeta = Object.assign({}, ...guideFiles.map((m) => m.meta));
