"use client";
// The all-inclusive top tier (owner, 2026-12-01): "Your In-House Marketing Department", for businesses doing $500K+ a
// year. A premium dark panel with two code-built visuals: the department around the owner's business (who does what)
// and the three growth levers multiplying into revenue. Facts and price come from TOP_PLAN in app/lib/pricing.ts; the
// visuals are diagrams of what's included, with no made-up numbers.
import {
  ArrowRight, Check, ClipboardCheck, Crown, Globe2, Megaphone, Repeat, Search, Send, TrendingUp, UserPlus, Users,
} from "lucide-react";
import { growthSite } from "@/app/lib/growth";
import { PLANS, TOP_PLAN } from "@/app/lib/pricing";
import { PriceTag, type Billing } from "@/app/components/growth/PricingExplorer";

/** The team around the business: label, what they do, icon, and position on the ring (% of the square). */
const ROLES = [
  { t: "Ads team", d: "Google, LSA & Meta", icon: Megaphone, x: 50, y: 8 },
  { t: "SEO + AEO", d: "Google & AI answers", icon: Search, x: 88, y: 30 },
  { t: "Web + CRM", d: "Site, inbox, follow-ups", icon: Globe2, x: 88, y: 72 },
  { t: "Campaigns", d: "Seasonal & win-back", icon: Send, x: 50, y: 93 },
  { t: "Weekly audits", d: "Ads, calls, reviews", icon: ClipboardCheck, x: 12, y: 72 },
  { t: "Strategy", d: "3 founder calls / mo", icon: Users, x: 12, y: 30 },
];

/** Everything from the other packages that comes with the top tier. */
const INCLUDED = ["Google reviews", "Missed-call text-back", "Website", "Google profile", "Social posts", "AI answering", "CRM + follow-ups", "Seasonal campaigns", "Town pages", "AI search"];

function DepartmentVisual() {
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <style>{`
        @keyframes tt-flow { to { stroke-dashoffset: -24; } }
        @keyframes tt-pulse { 0%,100% { transform: scale(1); opacity: .55 } 50% { transform: scale(1.18); opacity: 0 } }
        .tt-flow { animation: tt-flow 1.6s linear infinite; }
        .tt-pulse { animation: tt-pulse 2.8s ease-in-out infinite; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .tt-flow, .tt-pulse { animation: none; } }
      `}</style>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" role="img" aria-labelledby="dept-title dept-desc">
        <title id="dept-title">Your in-house marketing department</title>
        <desc id="dept-desc">Six roles around your business: ads team, SEO and AEO, web and CRM, campaigns, weekly audits and strategy calls.</desc>
        <defs>
          <radialGradient id="dept-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8f9bff" stopOpacity=".55" />
            <stop offset="100%" stopColor="#8f9bff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dept-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#8f9bff" />
            <stop offset="100%" stopColor="#d29bff" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="none" stroke="#ffffff" strokeOpacity=".08" strokeWidth=".4" />
        <circle cx="50" cy="50" r="26" fill="none" stroke="#ffffff" strokeOpacity=".06" strokeWidth=".4" strokeDasharray="1 2" />
        <circle cx="50" cy="50" r="22" fill="url(#dept-core)" />
        {ROLES.map((r) => (
          <line key={r.t} x1="50" y1="50" x2={r.x} y2={r.y} stroke="url(#dept-line)" strokeWidth=".55" strokeDasharray="2 2" strokeLinecap="round" className="tt-flow" opacity=".85" />
        ))}
        <circle cx="50" cy="50" r="13" fill="#8f9bff" fillOpacity=".25" className="tt-pulse" />
      </svg>

      {/* the business in the middle */}
      <div className="absolute left-1/2 top-1/2 grid h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-[#6d7cff] to-[#b46bff] text-center shadow-2xl shadow-[#6d7cff]/40 ring-4 ring-[#ffffff]/10">
        <span>
          <Crown className="mx-auto h-5 w-5 text-white" aria-hidden />
          <span className="mt-0.5 block text-[10px] font-bold uppercase leading-tight tracking-wide text-white sm:text-[11px]">Your<br />business</span>
        </span>
      </div>

      {ROLES.map((r) => {
        const Icon = r.icon;
        return (
          <div key={r.t} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
            <div className="flex w-[6.6rem] flex-col items-center rounded-xl border border-white/10 bg-[#ffffff]/[0.06] px-2 py-2 text-center backdrop-blur-sm sm:w-[7.4rem]">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ffffff]/10 text-[#c9cfff]"><Icon className="h-3.5 w-3.5" aria-hidden /></span>
              <span className="mt-1 text-[11px] font-bold leading-tight text-white">{r.t}</span>
              <span className="text-[9.5px] leading-tight text-white/60 sm:text-[10px]">{r.d}</span>
            </div>
          </div>
        );
      })}
    </figure>
  );
}

function LeversVisual() {
  const icons = [UserPlus, Repeat, TrendingUp];
  const levers = TOP_PLAN.levers ?? [];
  return (
    <div className="mt-10">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Built around 3 growth levers</p>
      <div className="mt-5 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {levers.map((l, i) => {
          const Icon = icons[i];
          return (
            <div key={l.t} className="contents">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#ffffff]/[0.05] p-5">
                <div aria-hidden className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#8f9bff]/20 blur-2xl" />
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#6d7cff] to-[#b46bff] text-white shadow-lg"><Icon className="h-5 w-5" aria-hidden /></span>
                <p className="relative mt-3 font-bold text-white">{l.t}</p>
                <p className="relative mt-1 text-sm leading-relaxed text-white/70">{l.d}</p>
                {/* small rising bars: a picture of "up", not data */}
                <span aria-hidden className="relative mt-4 flex h-6 items-end gap-1">
                  {[30, 45, 60, 80, 100].map((h, k) => (
                    <span key={k} className="w-2 rounded-sm bg-gradient-to-t from-[#6d7cff] to-[#d29bff]" style={{ height: `${h}%`, opacity: 0.35 + k * 0.15 }} />
                  ))}
                </span>
              </div>
              <span aria-hidden className="hidden place-items-center font-display text-3xl font-bold text-white/40 md:grid">{i < 2 ? "×" : "="}</span>
            </div>
          );
        })}
        <div className="grid place-items-center rounded-2xl bg-gradient-to-br from-[#6d7cff] via-[#8f6bff] to-[#b46bff] p-5 text-center text-white shadow-xl shadow-[#6d7cff]/30">
          <span>
            <TrendingUp className="mx-auto h-7 w-7" aria-hidden />
            <span className="mt-2 block text-lg font-bold leading-tight">More revenue</span>
            <span className="mt-1 block text-xs text-white/80">Each lever multiplies the others</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function EliteShowcase({ billing, selected, onSelect }: { billing: Billing; selected: boolean; onSelect: () => void }) {
  const others = PLANS.slice(0, -1).map((p) => p.name).join(", ").replace(/, ([^,]+)$/, " and $1");
  return (
    <section aria-labelledby="elite-title" className="relative mt-14 overflow-hidden rounded-[2rem] bg-night px-5 py-10 text-white shadow-2xl sm:px-10 sm:py-14">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-30" />
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#6d7cff]/35 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#b46bff]/25 blur-3xl" />

      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#ffffff]/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
            <Crown className="h-3.5 w-3.5 text-star" aria-hidden /> {TOP_PLAN.name} · all-inclusive
          </span>
          <h3 id="elite-title" className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            <span className="bg-gradient-to-r from-white via-white to-[#c9b8ff] bg-clip-text text-transparent">{TOP_PLAN.title}</span>
          </h3>
          <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">{TOP_PLAN.forWho}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6d7cff]/30 to-[#b46bff]/30 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15">
            <TrendingUp className="h-4 w-4" aria-hidden /> {TOP_PLAN.bestFor}
          </p>

          <div className="mt-6"><PriceTag monthly={TOP_PLAN.price} billing={billing} size="text-5xl sm:text-6xl" /></div>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {[
              "Google Ads, LSA and Meta Ads, fully managed",
              "Aggressive SEO and AEO",
              "Weekly audits",
              "3 strategy calls a month",
              "Custom strategy and growth roadmap",
              "Seasonal campaigns",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-white/90">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-success/20"><Check className="h-3 w-3 text-success" aria-hidden /></span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/55">Ad spend is billed separately. 400 AI answering minutes a month included.</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={growthSite.bookingUrl} className="btn btn-light">
              Book a call about {TOP_PLAN.name} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <button type="button" onClick={onSelect} className="btn btn-outline-light" aria-pressed={selected}>
              {selected ? <><Check className="h-4 w-4" aria-hidden /> Selected in your plan</> : `Choose ${TOP_PLAN.name} in the builder`}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <DepartmentVisual />
        </div>
      </div>

      <div className="relative mt-10 rounded-2xl border border-white/10 bg-[#ffffff]/[0.04] p-5 sm:p-6">
        <p className="text-sm font-semibold text-white">
          Everything in {others} is included. No add-ons to pick.
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {INCLUDED.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff]/[0.08] px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/10">
              <Check className="h-3 w-3 text-success" aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <LeversVisual />
      </div>
    </section>
  );
}
