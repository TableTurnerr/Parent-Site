// Real-numbers strip for service and trade pages. Every figure is owner-confirmed: Presidential Roofing's review counts
// come from app/lib/growth/results.mjs, the Cooling Comfort "3 days" matches the case study, and the states list is
// growthSite.clientStates. Do not add a tile without a real, checkable source.
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import { getResult, growthSite } from "@/app/lib/growth";

export default function ProofStats({ title = "Real results, real clients", className = "" }: { title?: string; className?: string }) {
  const r = getResult("presidential-roofing");
  const states = growthSite.clientStates;
  const before = r?.reviewsBefore ?? 27;
  const after = r?.reviewsAfter ?? 43;

  return (
    <section className={`py-12 md:py-16 ${className}`} data-analytics-section="proof_stats">
      <div className="container-tt">
        <p className="eyebrow">{title}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {r && (
            <Link href="/results/presidential-roofing" className="card card-hover group relative flex flex-col overflow-hidden p-6">
              <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
              <span className="flex items-end justify-between gap-4">
                <span className="font-display text-4xl font-bold tracking-tight text-ink">{before}<span className="mx-1.5 text-primary">→</span>{after}</span>
                <span aria-hidden className="flex h-12 items-end gap-1.5">
                  <span className="w-3 rounded-t bg-primary/25" style={{ height: `${(before / after) * 100}%` }} />
                  <span className="tt-grow w-3 rounded-t bg-primary" style={{ height: "100%" }} />
                </span>
              </span>
              <span className="mt-3 flex-1 text-sm leading-snug text-ink-soft">Google reviews in {r.days} days for {r.client}, a Utah roofer</span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          )}
          <Link href="/results/cooling-comfort" className="card card-hover group relative flex flex-col overflow-hidden p-6">
            <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-4xl font-bold tracking-tight text-ink">3 days</span>
              <span aria-hidden className="flex items-center gap-1 pb-2">
                <span className="h-2 w-2 rounded-full bg-primary/40" /><span className="h-0.5 w-3 bg-line" />
                <span className="h-2 w-2 rounded-full bg-primary/70" /><span className="h-0.5 w-3 bg-line" />
                <span className="grid h-5 w-5 place-items-center rounded-full bg-success text-white"><Check className="h-3 w-3" /></span>
              </span>
            </span>
            <span className="mt-3 flex-1 text-sm leading-snug text-ink-soft">to get Cooling Comfort&apos;s stuck Google profile verified, after one free call</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
          <div className="card relative flex flex-col overflow-hidden p-6">
            <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-4xl font-bold tracking-tight text-ink">{states.length} states</span>
              <span aria-hidden className="grid grid-cols-4 gap-1 pb-1.5">
                {states.map((s) => <span key={s} className="h-2.5 w-2.5 rounded-full bg-primary" />)}
              </span>
            </span>
            <span className="mt-3 flex-1 text-sm leading-snug text-ink-soft">where our clients work today: {states.join(", ").replace(/, ([^,]*)$/, " and $1")}</span>
          </div>
          <div className="card relative flex flex-col overflow-hidden p-6">
            <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-3xl font-bold leading-tight tracking-tight text-ink">Month to month</span>
              <CalendarCheck aria-hidden className="mb-1 h-8 w-8 shrink-0 text-primary" />
            </span>
            <span className="mt-3 flex-1 text-sm leading-snug text-ink-soft">No long-term contracts. Done for you, and you talk to an owner, not a rep.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
