"use client";
// Example numbers per trade for the free tools, picked by ?trade=<key> in the URL (guides link e.g.
// /tools/missed-call-calculator?trade=roofing). These are starting examples the visitor types over, labelled as
// examples on the page, not facts or averages we claim. Client-safe: no imports from @/app/lib/growth.
import { useMemo, useState, useSyncExternalStore } from "react";

export interface TradePreset {
  /** Plural noun for the business, as in "roofing companies". */
  label: string;
  /** "a roof replacement", used in sentences. */
  job: string;
  /** Example average job value in USD. */
  ticket: number;
  /** Example calls per week in a normal week. */
  calls: number;
  /** Example close rate on answered calls / estimates, percent. */
  close: number;
  /** The trade's busy spell and how much call volume rises in it (example multiplier). */
  peak: { name: string; times: number };
  /** Whether work is mostly quoted first (estimates) rather than booked straight away. */
  estimates: boolean;
}

export const TRADE_PRESETS: Record<string, TradePreset> = {
  roofing: { label: "roofing companies", job: "a roof", ticket: 9500, calls: 35, close: 30, peak: { name: "storm week", times: 3 }, estimates: true },
  hvac: { label: "HVAC companies", job: "an HVAC job", ticket: 450, calls: 60, close: 50, peak: { name: "heat wave", times: 2.5 }, estimates: false },
  plumbing: { label: "plumbing companies", job: "a plumbing job", ticket: 400, calls: 50, close: 55, peak: { name: "hard freeze", times: 2.5 }, estimates: false },
  electricians: { label: "electrical contractors", job: "an electrical job", ticket: 350, calls: 40, close: 50, peak: { name: "storm outage week", times: 2 }, estimates: false },
  "garage-door-repair": { label: "garage door companies", job: "a garage door repair", ticket: 350, calls: 40, close: 55, peak: { name: "cold snap", times: 1.8 }, estimates: false },
  "pest-control": { label: "pest control companies", job: "a pest treatment", ticket: 250, calls: 40, close: 50, peak: { name: "spring swarm season", times: 2 }, estimates: false },
  handyman: { label: "handyman businesses", job: "a handyman job", ticket: 300, calls: 30, close: 50, peak: { name: "spring rush", times: 1.5 }, estimates: true },
  landscaping: { label: "landscaping companies", job: "a landscaping job", ticket: 1500, calls: 30, close: 35, peak: { name: "spring rush", times: 2.5 }, estimates: true },
  painting: { label: "painting contractors", job: "a paint job", ticket: 3500, calls: 20, close: 35, peak: { name: "spring rush", times: 2 }, estimates: true },
  "cleaning-services": { label: "cleaning businesses", job: "a cleaning", ticket: 200, calls: 30, close: 50, peak: { name: "holiday rush", times: 1.8 }, estimates: false },
  "tree-service": { label: "tree service companies", job: "a tree job", ticket: 1200, calls: 25, close: 40, peak: { name: "storm week", times: 3 }, estimates: true },
  remodeling: { label: "remodeling contractors", job: "a remodel", ticket: 25000, calls: 15, close: 25, peak: { name: "new-year planning season", times: 1.5 }, estimates: true },
  "pressure-washing": { label: "pressure washing businesses", job: "a washing job", ticket: 350, calls: 25, close: 50, peak: { name: "spring rush", times: 2 }, estimates: true },
  "concrete-contractors": { label: "concrete contractors", job: "a concrete job", ticket: 4500, calls: 15, close: 30, peak: { name: "spring rush", times: 2 }, estimates: true },
  "deck-builders": { label: "deck builders", job: "a deck", ticket: 12000, calls: 12, close: 30, peak: { name: "spring rush", times: 2 }, estimates: true },
  "fence-companies": { label: "fence companies", job: "a fence", ticket: 4500, calls: 20, close: 30, peak: { name: "spring rush", times: 2 }, estimates: true },
  "holiday-lighting": { label: "holiday lighting companies", job: "a lighting install", ticket: 1500, calls: 25, close: 40, peak: { name: "October rush", times: 3 }, estimates: true },
};

const noSubscribe = () => () => {};
/** Other spellings guides use for the same trade (e.g. ?trade=electrical). */
const ALIASES: Record<string, string> = { electrical: "electricians", electrician: "electricians", plumber: "plumbing", plumbers: "plumbing", roofers: "roofing" };
const tradeFromUrl = () => {
  try {
    const raw = new URLSearchParams(window.location.search).get("trade") ?? "";
    return ALIASES[raw] ?? raw;
  } catch {
    return "";
  }
};

/** The preset named by ?trade= in the URL. Empty on the server and in the static HTML (pages are prerendered). */
export function useTradePreset(): { key: string; preset: TradePreset } | null {
  const key = useSyncExternalStore(noSubscribe, tradeFromUrl, () => "");
  return useMemo(() => (TRADE_PRESETS[key] ? { key, preset: TRADE_PRESETS[key] } : null), [key]);
}

/** Runs `apply` once when a trade preset appears, so a tool can fill its inputs with that trade's example numbers.
 *  Uses React's "adjust state while rendering" pattern instead of an effect. */
export function useApplyPreset(trade: { key: string; preset: TradePreset } | null, apply: (p: TradePreset) => void) {
  const [applied, setApplied] = useState("");
  if (trade && applied !== trade.key) {
    setApplied(trade.key);
    apply(trade.preset);
  }
}
