"use client";
// Pricing (owner, 2026-12-12): two plans, no builder. A monthly/yearly switch, the Get More Jobs plan most businesses
// start on, a short card for Growth Partner, and the full Growth Partner showcase below. Prices and contents come from
// app/lib/pricing.ts.
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BadgeCheck, Check, Crown, Phone } from "lucide-react";
import { growthSite } from "@/app/lib/growth";
import { CORE_PLAN, GUARANTEE_TEXT, TOP_PLAN, usd } from "@/app/lib/pricing";
import EliteShowcase from "@/app/components/growth/EliteShowcase";

export type Billing = "monthly" | "yearly";
export const money = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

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

export function PriceTag({ monthly, billing, size = "text-5xl", from = false }: { monthly: number; billing: Billing; size?: string; from?: boolean }) {
  const yearly = billing === "yearly";
  const big = useCountTo(yearly ? monthly * 10 : monthly);
  return (
    <div>
      <p className="flex items-baseline gap-1.5">
        {from && <span className="text-sm font-semibold text-white/70">from</span>}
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


function CorePlan({ billing }: { billing: Billing }) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] bg-night p-6 text-white shadow-xl ring-1 ring-white/10 sm:p-8 lg:col-span-7">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative">
        <p className="inline-flex rounded-full bg-[#ffffff]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">Most businesses start here</p>
        <h3 className="mt-4 text-3xl font-bold text-white">{CORE_PLAN.name}</h3>
        <p className="mt-2 text-base leading-relaxed text-white/75">{CORE_PLAN.forWho}</p>
        <div className="mt-5"><PriceTag monthly={CORE_PLAN.price} billing={billing} /></div>
        {CORE_PLAN.setup ? <p className="mt-2 text-sm text-white/75">+ {usd(CORE_PLAN.setup)} one-time setup</p> : null}
        <ul className="mt-6 grid gap-2.5">
          {CORE_PLAN.adds.map((t) => (
            <li key={t} className="flex items-start gap-2 text-sm text-white/90">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-2 rounded-xl bg-[#ffffff]/10 px-4 py-3 text-sm font-semibold text-white">
          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
          Guarantee: {GUARANTEE_TEXT}.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a href={growthSite.bookingUrl} className="btn btn-light">Book a 15-minute call <ArrowRight className="h-4 w-4" aria-hidden /></a>
          <a href={`tel:${growthSite.phoneE164}`} className="btn btn-outline-light"><Phone className="h-4 w-4" aria-hidden /> Call {growthSite.phoneDisplay}</a>
        </div>
        <p className="mt-4 text-xs text-white/60">Month to month, no contract. Extra AI answering minutes are $0.40 each.</p>
      </div>
    </div>
  );
}

function PartnerCard({ billing }: { billing: Billing }) {
  const yearly = billing === "yearly";
  return (
    <div className="card flex flex-col p-6 sm:p-8 lg:col-span-5">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
        <Crown className="h-4 w-4" aria-hidden /> {TOP_PLAN.bestFor}
      </p>
      <h3 className="mt-3 text-2xl font-bold text-ink">{TOP_PLAN.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{TOP_PLAN.forWho}</p>
      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="text-sm font-semibold text-ink-soft">from</span>
        <span className="font-display text-4xl font-bold tabular-nums text-ink">{usd(yearly ? TOP_PLAN.price * 10 : TOP_PLAN.price)}</span>
        <span className="text-sm text-ink-soft">{yearly ? "/yr" : "/mo"}</span>
      </p>
      <ul className="mt-5 grid flex-1 gap-2">
        {TOP_PLAN.adds.slice(0, 6).map((t) => (
          <li key={t} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {t}
          </li>
        ))}
      </ul>
      <a href="#elite-title" className="btn btn-ghost mt-6 w-full">See what&apos;s in {TOP_PLAN.name} <ArrowRight className="h-4 w-4" aria-hidden /></a>
    </div>
  );
}

/** The pricing block: billing switch, the two plans and the Growth Partner showcase. */
export default function PricingExplorer() {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <div>
      <BillingSwitch billing={billing} setBilling={setBilling} />
      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        <CorePlan billing={billing} />
        <PartnerCard billing={billing} />
      </div>
      <EliteShowcase billing={billing} />
    </div>
  );
}
