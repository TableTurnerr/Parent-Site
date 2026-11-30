"use client";
// Interactive pricing: a monthly/yearly switch that shows the saving, a "what do you need?" builder that picks the
// package for you (packages stay fixed: the builder only recommends one of the five, it never prices services one by
// one), and the five package cards, which follow the switch and highlight the match. Prices come from app/lib/pricing.ts.
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, BarChart3, Bot, Check, FileText, Globe2, Inbox, MapPin, Megaphone, MessageSquareReply, Phone, PhoneCall,
  PhoneMissed, Share2, Sparkles, Star, Target, Users,
} from "lucide-react";
import { growthSite } from "@/app/lib/growth";
import { PLANS, yearlyPrice, type Plan } from "@/app/lib/pricing";

type Billing = "monthly" | "yearly";
type Need = { id: string; plan: Plan["id"]; icon: typeof Star; t: string; b: string };

/** What an owner might want, and the first package that includes it (matches PLANS[].adds). */
const NEEDS: Need[] = [
  { id: "reviews", plan: "reviews", icon: Star, t: "More 5-star Google reviews", b: "Requests after every job, by text and email" },
  { id: "textback", plan: "reviews", icon: PhoneMissed, t: "Text back every missed call", b: "So callers don't move on to the next company" },
  { id: "replies", plan: "reviews", icon: MessageSquareReply, t: "Replies to every review", b: "Written by AI, in your voice" },
  { id: "website", plan: "starter", icon: Globe2, t: "A website that brings calls", b: "Built for Google and AI search, hosting and edits included" },
  { id: "gbp", plan: "starter", icon: MapPin, t: "Google Business Profile handled", b: "Kept accurate, with weekly posts" },
  { id: "social", plan: "starter", icon: Share2, t: "Facebook and Instagram posts", b: "Posted for you, so you look active" },
  { id: "ai", plan: "growth", icon: PhoneCall, t: "Every call answered, 24/7", b: "AI answering with 150 minutes a month included" },
  { id: "followup", plan: "growth", icon: FileText, t: "Estimates followed up", b: "Reminders and AI follow-ups until they decide" },
  { id: "inbox", plan: "growth", icon: Inbox, t: "One inbox and a CRM", b: "Calls, texts, chat and social messages in one place" },
  { id: "pages", plan: "complete", icon: Target, t: "Show up in more towns", b: "4 new service-and-town pages every month" },
  { id: "aeo", plan: "complete", icon: Bot, t: "Get named in ChatGPT and Google AI", b: "Optimization for AI search" },
  { id: "ads", plan: "partner", icon: Megaphone, t: "Google Ads and Local Services Ads", b: "Managed for you (ad spend billed separately)" },
  { id: "strategy", plan: "partner", icon: Users, t: "A monthly call with the founders", b: "Strategy, bigger jobs and membership plans" },
];

const tierOf = (id: Plan["id"]) => PLANS.findIndex((p) => p.id === id);
const money = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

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

function PriceTag({ p, billing, light = false }: { p: Plan; billing: Billing; light?: boolean }) {
  const yearly = billing === "yearly";
  const big = useCountTo(yearly ? yearlyPrice(p) : p.price);
  return (
    <div>
      <p className="flex items-baseline gap-1.5">
        <span className={`font-display text-4xl font-bold tabular-nums ${light ? "text-white" : "text-ink"}`}>${big.toLocaleString("en-US")}</span>
        <span className={`text-sm ${light ? "text-white/70" : "text-ink-soft"}`}>{yearly ? "/yr" : "/mo"}</span>
      </p>
      <p className={`mt-0.5 text-xs ${light ? "text-white/70" : "text-muted"}`}>
        {yearly
          ? <>Works out to {money(yearlyPrice(p) / 12)}/mo · <span className={light ? "font-semibold text-white" : "font-semibold text-success"}>save {money(p.price * 2)}</span></>
          : <>or {money(yearlyPrice(p))}/yr, 2 months free</>}
      </p>
    </div>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${on ? "bg-primary" : "bg-muted/40"}`}>
      <span className={`absolute left-0.5 h-5 w-5 rounded-full bg-[#ffffff] shadow transition-transform duration-200 motion-reduce:transition-none ${on ? "translate-x-5" : ""}`} />
    </span>
  );
}

function Builder({ billing, picked, toggle }: { billing: Billing; picked: Set<string>; toggle: (id: string) => void }) {
  const chosen = NEEDS.filter((n) => picked.has(n.id));
  const tier = chosen.reduce((m, n) => Math.max(m, tierOf(n.plan)), 0);
  const plan = PLANS[tier];
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="card p-4 sm:p-6 lg:col-span-7">
        <div className="flex items-baseline justify-between gap-3 px-1">
          <h3 className="text-lg font-bold text-ink">What do you need?</h3>
          <span className="text-xs text-muted">{chosen.length} picked</span>
        </div>
        <ul className="mt-4 grid gap-2">
          {NEEDS.map((n) => {
            const on = picked.has(n.id);
            const Icon = n.icon;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => toggle(n.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${on ? "border-primary/40 bg-primary-soft/60" : "border-line bg-bg hover:border-primary/30 hover:bg-surface"}`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${on ? "bg-primary text-primary-ink" : "bg-surface text-ink-soft"}`}>
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{n.t}</span>
                    <span className="block text-xs text-ink-soft">{n.b}</span>
                  </span>
                  <span className="hidden text-[10px] font-bold uppercase tracking-wide text-muted sm:inline">{PLANS[tierOf(n.plan)].name}+</span>
                  <Switch on={on} />
                </button>
              </li>
            );
          })}
        </ul>
        {/* Phones: the summary card sits below the list, so keep the answer in view while toggling (above the StickyCta bar). */}
        <a
          href="#your-package"
          className="sticky bottom-[5.25rem] z-10 mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-night px-4 py-3 text-white shadow-lg lg:hidden"
        >
          <span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">Your package</span>
            <span className="block font-bold">{plan.name}</span>
          </span>
          <span className="flex items-center gap-2 font-bold tabular-nums">
            {billing === "yearly" ? `$${yearlyPrice(plan).toLocaleString("en-US")}/yr` : `$${plan.price.toLocaleString("en-US")}/mo`}
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden />
          </span>
        </a>
      </div>

      <div className="scroll-mt-24 lg:col-span-5" id="your-package">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-night p-6 text-white shadow-xl ring-1 ring-white/10 sm:p-8 lg:sticky lg:top-28" aria-live="polite">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
              <Sparkles className="h-4 w-4" aria-hidden /> Your package
            </p>
            <p className="mt-3 text-3xl font-bold">{plan.name}</p>
            <p className="mt-1 text-sm text-white/70">{plan.forWho}</p>
            <div className="mt-5"><PriceTag p={plan} billing={billing} light /></div>

            <ol className="mt-6 grid grid-cols-5 gap-1.5" aria-label={`Package ${tier + 1} of ${PLANS.length}`}>
              {PLANS.map((p, i) => (
                <li key={p.id} className="min-w-0">
                  <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= tier ? "bg-[#ffffff]" : "bg-[#ffffff]/15"}`} />
                  <span className={`mt-1.5 block truncate text-[10px] font-semibold ${i === tier ? "text-white" : "text-white/50"}`}>{p.name}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Covers what you picked</p>
              {chosen.length ? (
                <ul className="mt-3 space-y-2">
                  {chosen.map((n) => (
                    <li key={n.id} className="flex items-start gap-2 text-sm text-white/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {n.t}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-white/70">Switch on what you need and we&apos;ll show the package that covers it.</p>
              )}
              <p className="mt-4 text-xs text-white/60">
                Plus everything else in {plan.name}{tier > 0 ? ` and the ${tier} package${tier > 1 ? "s" : ""} before it` : ""}. Packages are fixed, so you never pay extra per feature.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a href={growthSite.bookingUrl} className="btn btn-light w-full">
                Book a call about {plan.name} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={`tel:${growthSite.phoneE164}`} className="btn btn-outline-light w-full">
                <Phone className="h-4 w-4" aria-hidden /> Call {growthSite.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <li className={`flex items-start gap-2 text-sm ${strong ? "font-semibold text-ink" : "text-ink-soft"}`}>
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {children}
    </li>
  );
}

function Badge({ children, tone }: { children: React.ReactNode; tone: "primary" | "match" }) {
  return (
    <span className={`absolute -top-3 left-6 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${tone === "match" ? "bg-success text-bg" : "bg-primary text-primary-ink"}`}>
      {children}
    </span>
  );
}

function Cards({ billing, match }: { billing: Billing; match: Plan["id"] }) {
  const main = PLANS.slice(0, -1);
  const top = PLANS[PLANS.length - 1];
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {main.map((p, i) => {
          const isMatch = p.id === match;
          return (
            <div
              key={p.id}
              className={`card relative flex flex-col p-6 transition-shadow duration-300 ${isMatch ? "ring-2 ring-success shadow-lg" : p.popular ? "ring-2 ring-primary" : ""}`}
            >
              {isMatch ? <Badge tone="match">Your match</Badge> : p.popular ? <Badge tone="primary">Most popular</Badge> : null}
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-ink">{p.name}</h3>
                {p.aiMinutes > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                    <PhoneCall className="h-3 w-3" aria-hidden /> AI 24/7
                  </span>
                )}
              </div>
              <div className="mt-3"><PriceTag p={p} billing={billing} /></div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.forWho}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {i > 0 && <Feature strong>Everything in {main[i - 1].name}</Feature>}
                {p.adds.map((f) => <Feature key={f}>{f}</Feature>)}
              </ul>
              <a href={growthSite.bookingUrl} className={`btn mt-6 w-full ${isMatch || p.popular ? "btn-primary" : "btn-ghost"}`}>
                Get {p.name}
              </a>
            </div>
          );
        })}
      </div>

      <div className={`card relative grid gap-6 p-6 transition-shadow duration-300 md:grid-cols-12 md:p-8 ${match === top.id ? "ring-2 ring-success shadow-lg" : ""}`}>
        {match === top.id && <Badge tone="match">Your match</Badge>}
        <div className="md:col-span-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-ink">{top.name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
              <BarChart3 className="h-3 w-3" aria-hidden /> Ads + strategy
            </span>
          </div>
          <div className="mt-3"><PriceTag p={top} billing={billing} /></div>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{top.forWho}</p>
          <a href={growthSite.bookingUrl} className={`btn mt-5 w-full ${match === top.id ? "btn-primary" : "btn-ghost"}`}>Get {top.name}</a>
        </div>
        <ul className="grid content-start gap-2 sm:grid-cols-2 md:col-span-8">
          <Feature strong>Everything in {PLANS[PLANS.length - 2].name}</Feature>
          {top.adds.map((f) => <Feature key={f}>{f}</Feature>)}
        </ul>
      </div>
    </div>
  );
}

/** The whole pricing block: billing switch, package builder and the five cards. */
export default function PricingExplorer({ builder = true }: { builder?: boolean }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [picked, setPicked] = useState<Set<string>>(() => new Set(["reviews", "textback"]));
  const toggle = (id: string) =>
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const tier = NEEDS.filter((n) => picked.has(n.id)).reduce((m, n) => Math.max(m, tierOf(n.plan)), 0);

  return (
    <div>
      <BillingSwitch billing={billing} setBilling={setBilling} />
      {builder && (
        <div className="mt-10">
          <div className="mx-auto mb-6 max-w-2xl text-center">
            <h3 className="text-2xl font-bold text-ink sm:text-3xl">Build your package</h3>
            <p className="mt-2 text-sm text-ink-soft sm:text-base">Switch on what your business needs. We&apos;ll show the package that covers all of it, and its price.</p>
          </div>
          <Builder billing={billing} picked={picked} toggle={toggle} />
        </div>
      )}
      <div className="mt-12">
        {builder && <h3 className="mb-6 text-center text-2xl font-bold text-ink sm:text-3xl">Or compare all five</h3>}
        <Cards billing={billing} match={builder ? PLANS[tier].id : "growth"} />
      </div>
    </div>
  );
}
