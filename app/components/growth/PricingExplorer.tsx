"use client";
// Interactive pricing: a monthly/yearly switch that shows the saving, a "what do you need?" builder whose price climbs
// in stages as needs are switched on (owner, 2026-11-30), and the all-inclusive top tier (owner, 2026-12-01).
//
// The maths: price = the Reviews package price + the add-on value of every need switched on, capped at the price of the
// smallest package that covers all of them. So "website" takes $97 to $197, adding "Google Business Profile" reaches
// $297 (the full Starter price), "every call answered" alone is $297 (owner, 2026-12-02), and once enough
// is on it locks to the package price ($497 for Growth: calls + website + profile). Adding a need never lowers the price.
// The top tier is all-inclusive: switching it on includes every other row automatically (they lock as "Included") and
// the price is the top package's price. Package prices come from app/lib/pricing.ts; the add-on values below only
// decide the steps between them.
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Crown, Globe2, MapPin, Phone, PhoneCall, Sparkles, Star, Target } from "lucide-react";
import { growthSite } from "@/app/lib/growth";
import { ANSWERING, PLANS, TOP_PLAN, type Plan } from "@/app/lib/pricing";
import EliteShowcase from "@/app/components/growth/EliteShowcase";

export type Billing = "monthly" | "yearly";
type Need = { id: string; plan: Plan["id"]; add: number; icon: typeof Star; t: string; b: string };

/** Always on: every plan starts with the Reviews package. */
const BASE = { icon: Star, t: "More Google reviews", b: "Plus missed-call text-back. Included in every plan" };

/** Kept short on purpose (owner: "simplify"): one switch per step up, each named after the package that first has it. */
const NEEDS: Need[] = [
  { id: "website", plan: "starter", add: 100, icon: Globe2, t: "A website", b: "Built to bring calls" },
  { id: "gbp", plan: "starter", add: 100, icon: MapPin, t: "Google Business Profile handled", b: "Posts and updates done for you" },
  { id: "calls", plan: "growth", add: 200, icon: PhoneCall, t: "Every call answered, 24/7", b: "AI answering, plus estimate follow-ups" },
  { id: "towns", plan: "complete", add: 300, icon: Target, t: "Show up in more towns", b: "New town pages, plus ChatGPT and Google AI" },
];

const tierOf = (id: Plan["id"]) => PLANS.findIndex((p) => p.id === id);
export const money = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

/** The monthly price for a set of needs (or the all-inclusive top tier), plus the package that covers them. */
function quote(picked: ReadonlySet<string>, elite: boolean) {
  if (elite) return { tier: PLANS.length - 1, plan: TOP_PLAN, price: TOP_PLAN.price, full: true };
  const chosen = NEEDS.filter((n) => picked.has(n.id));
  const tier = chosen.reduce((m, n) => Math.max(m, tierOf(n.plan)), 0);
  const plan = PLANS[tier];
  // AI answering switched on by itself is its own plan (owner, 2026-12-03): $197 with 100 minutes and the CRM.
  if (chosen.length === 1 && chosen[0].id === "calls") return { tier, plan, price: ANSWERING.price, full: false };
  const sum = PLANS[0].price + chosen.reduce((s, n) => s + n.add, 0);
  return { tier, plan, price: Math.min(sum, plan.price), full: sum >= plan.price };
}

/** Counts from the old number to the new one; jumps straight there for people who prefer less motion. */
function useCountTo(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = ms === 0 ? 1 : Math.min(1, (t - t0) / ms);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = Math.round(start + (target - start) * eased);
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

function BillingSwitch({ billing, setBilling }: { billing: Billing; setBilling: (b: Billing) => void }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div role="radiogroup" aria-label="Billing" className="relative inline-grid grid-cols-2 rounded-full border border-line bg-bg p-1 shadow-sm">
        <span
          aria-hidden
          className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none ${billing === "yearly" ? "translate-x-full" : ""}`}
        />
        {(["monthly", "yearly"] as const).map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={billing === b}
            onClick={() => setBilling(b)}
            className={`relative z-10 rounded-full px-5 py-2 text-sm font-bold transition-colors sm:px-7 ${billing === b ? "text-primary-ink" : "text-ink-soft hover:text-ink"}`}
          >
            {b === "monthly" ? "Monthly" : "Yearly"}
          </button>
        ))}
      </div>
      <p className={`text-xs font-semibold transition-colors ${billing === "yearly" ? "text-success" : "text-muted"}`}>
        {billing === "yearly" ? "2 months free applied: you pay for 10 months" : "Pay yearly and get 2 months free"}
      </p>
    </div>
  );
}

export function PriceTag({ monthly, billing, size = "text-5xl" }: { monthly: number; billing: Billing; size?: string }) {
  const yearly = billing === "yearly";
  const big = useCountTo(yearly ? monthly * 10 : monthly);
  return (
    <div>
      <p className="flex items-baseline gap-1.5">
        <span className={`font-display ${size} font-bold tabular-nums text-white`}>${big.toLocaleString("en-US")}</span>
        <span className="text-sm text-white/70">{yearly ? "/yr" : "/mo"}</span>
      </p>
      <p className="mt-1 text-xs text-white/70">
        {yearly
          ? <>Works out to {money((monthly * 10) / 12)}/mo · <span className="font-semibold text-white">save {money(monthly * 2)}</span></>
          : <>or {money(monthly * 10)}/yr, 2 months free</>}
      </p>
    </div>
  );
}

function Switch({ on, light = false }: { on: boolean; light?: boolean }) {
  return (
    <span aria-hidden className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${on ? (light ? "bg-[#ffffff]/90" : "bg-primary") : "bg-muted/40"}`}>
      <span className={`absolute left-0.5 h-5 w-5 rounded-full shadow transition-transform duration-200 motion-reduce:transition-none ${on ? `translate-x-5 ${light ? "bg-night" : "bg-[#ffffff]"}` : "bg-[#ffffff]"}`} />
    </span>
  );
}

function IncludedChip() {
  return <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-ink">Included</span>;
}

/** How far along each package step the price is: full steps up to the last package reached, part of the next one. */
function fillFor(i: number, price: number) {
  const lo = i === 0 ? 0 : PLANS[i - 1].price;
  const hi = PLANS[i].price;
  return Math.max(0, Math.min(1, (price - lo) / (hi - lo)));
}

function Builder({ billing, picked, toggle, elite, setElite }: {
  billing: Billing; picked: Set<string>; toggle: (id: string) => void; elite: boolean; setElite: (v: boolean) => void;
}) {
  const { tier, plan, price, full } = quote(picked, elite);
  const shownPrice = billing === "yearly" ? `$${(price * 10).toLocaleString("en-US")}/yr` : `$${price.toLocaleString("en-US")}/mo`;
  const solo = !elite && picked.size === 1 && picked.has("calls");
  const label = elite ? `${TOP_PLAN.name}: everything included` : solo ? `AI answering + CRM, ${ANSWERING.minutes} minutes included` : full ? `The full ${plan.name} package` : "Your custom plan";
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="card p-4 sm:p-6 lg:col-span-7">
        <h3 className="px-1 text-lg font-bold text-ink">What do you need?</h3>
        <ul className="mt-4 grid gap-2.5">
          <li className="flex items-center gap-3 rounded-xl border border-primary/40 bg-primary-soft/60 p-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-ink">
              <BASE.icon className="h-5 w-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink">{BASE.t}</span>
              <span className="block text-xs text-ink-soft">{BASE.b}</span>
            </span>
            <IncludedChip />
          </li>
          {NEEDS.map((n) => {
            const on = elite || picked.has(n.id);
            const Icon = n.icon;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-disabled={elite}
                  onClick={() => !elite && toggle(n.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${on ? "border-primary/40 bg-primary-soft/60" : "border-line bg-bg hover:border-primary/30 hover:bg-surface"} ${elite ? "cursor-default" : ""}`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${on ? "bg-primary text-primary-ink" : "bg-surface text-ink-soft"}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">{n.t}</span>
                    <span className="block text-xs text-ink-soft">{n.b}</span>
                  </span>
                  {elite ? <IncludedChip /> : <Switch on={on} />}
                </button>
              </li>
            );
          })}

          {/* The all-inclusive top tier: one switch that includes everything above. */}
          <li className="pt-2">
            <p className="mb-2 flex items-center gap-3 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              <span className="h-px flex-1 bg-line" /> or get everything <span className="h-px flex-1 bg-line" />
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={elite}
              onClick={() => setElite(!elite)}
              className={`group relative w-full overflow-hidden rounded-2xl p-[1.5px] text-left transition-shadow ${elite ? "shadow-xl shadow-primary/25" : "hover:shadow-lg"}`}
            >
              <span aria-hidden className="absolute inset-0 bg-[conic-gradient(from_120deg,#6d7cff,#b46bff,#f4a100,#6d7cff)] opacity-90" />
              <span className={`relative flex items-center gap-3 rounded-[calc(1rem-1.5px)] p-4 transition-colors ${elite ? "bg-night text-white" : "bg-bg"}`}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#6d7cff] to-[#b46bff] text-white shadow-md">
                  <Crown className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-bold ${elite ? "text-white" : "text-ink"}`}>
                    {TOP_PLAN.name}: {TOP_PLAN.title}
                  </span>
                  <span className={`mt-0.5 block text-xs ${elite ? "text-white/75" : "text-ink-soft"}`}>
                    Everything above and more: Google &amp; Meta Ads, weekly audits, 3 strategy calls a month
                  </span>
                  <span className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${elite ? "bg-[#ffffff]/15 text-white" : "bg-primary-soft text-primary"}`}>
                    For businesses doing $500K+ a year
                  </span>
                </span>
                <Switch on={elite} light={elite} />
              </span>
            </button>
          </li>
        </ul>
        {/* Phones: the summary card sits below the list, so keep the answer in view while toggling (above the StickyCta bar). */}
        <a
          href="#your-package"
          className="sticky bottom-[5.25rem] z-10 mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-night px-4 py-3 text-white shadow-lg lg:hidden"
        >
          <span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">Your price</span>
            <span className="block font-bold">{elite ? `${TOP_PLAN.name} package` : full ? `${plan.name} package` : "Your custom plan"}</span>
          </span>
          <span className="flex items-center gap-2 font-bold tabular-nums">
            {shownPrice}
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden />
          </span>
        </a>
      </div>

      <div className="scroll-mt-24 lg:col-span-5" id="your-package">
        <div className={`relative overflow-hidden rounded-[1.5rem] bg-night p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-28 ${elite ? "ring-2 ring-[#b46bff]/70" : "ring-1 ring-white/10"}`} aria-live="polite">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
          {elite && <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#b46bff]/30 blur-3xl" />}
          <div className="relative">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
              {elite ? <Crown className="h-4 w-4 text-star" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />} Your price
            </p>
            <p className="mt-3 text-2xl font-bold">{label}</p>
            <div className="mt-4"><PriceTag monthly={price} billing={billing} /></div>

            <ol className="mt-6 grid grid-cols-5 gap-1.5" aria-label={`Price stage: ${full ? plan.name : `on the way to ${plan.name}`}`}>
              {PLANS.map((p, i) => (
                <li key={p.id} className="min-w-0">
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[#ffffff]/15">
                    <span
                      className={`block h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${elite ? "bg-gradient-to-r from-[#8f9bff] to-[#d29bff]" : "bg-[#ffffff]"}`}
                      style={{ width: `${fillFor(i, price) * 100}%` }}
                    />
                  </span>
                  <span className={`mt-1.5 block truncate text-[10px] font-semibold ${i === tier ? "text-white" : "text-white/50"}`}>{p.name}</span>
                </li>
              ))}
            </ol>

            {elite ? (
              <ul className="mt-5 grid gap-1.5 rounded-xl bg-[#ffffff]/10 px-4 py-3 text-sm text-white/90">
                {["Every package's features, website and CRM included", "Google, Local Services and Meta Ads (ad spend extra)", "Weekly audits and 3 strategy calls a month"].map((t) => (
                  <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {t}</li>
                ))}
              </ul>
            ) : !full && (
              <p className="mt-5 rounded-xl bg-[#ffffff]/10 px-4 py-3 text-sm text-white/90">
                For {money(plan.price - price)} more a month, get the full <strong className="text-white">{plan.name}</strong> package with everything in it.
              </p>
            )}

            <div className="mt-6 flex flex-col gap-2.5">
              <a href={growthSite.bookingUrl} className="btn btn-light w-full">
                {elite ? `Book a call about ${TOP_PLAN.name}` : "Book a call about this plan"} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={`tel:${growthSite.phoneE164}`} className="btn btn-outline-light w-full">
                <Phone className="h-4 w-4" aria-hidden /> Call {growthSite.phoneDisplay}
              </a>
            </div>
            <p className="mt-4 text-center text-xs text-white/60">Month to month, no contract. We confirm your price on a quick call.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The pricing block: billing switch, the build-your-plan calculator and the all-inclusive top tier. */
export default function PricingExplorer() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const [elite, setElite] = useState(false);
  const toggle = (id: string) =>
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const chooseElite = () => {
    setElite(true);
    document.getElementById("your-package")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  };

  return (
    <div>
      <BillingSwitch billing={billing} setBilling={setBilling} />
      <div className="mt-10">
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <h3 className="text-2xl font-bold text-ink sm:text-3xl">Build your plan</h3>
          <p className="mt-2 text-sm text-ink-soft sm:text-base">Switch on what you need and watch the price.</p>
        </div>
        <Builder billing={billing} picked={picked} toggle={toggle} elite={elite} setElite={setElite} />
      </div>
      <EliteShowcase billing={billing} selected={elite} onSelect={chooseElite} />
    </div>
  );
}
