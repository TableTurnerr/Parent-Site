"use client";
// The pricing picker (owner, 2026-12-24, "layout A"): pick your yearly revenue, see the plan that fits. Four revenue
// buttons (largest first, the first selected on load), a Monthly/Yearly switch and one plan panel. All four panels are
// in the HTML (the ones not picked are `hidden`), so search engines and AI tools can read every plan. Data comes from
// app/lib/pricing.ts.
import { useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { growthSite } from "@/app/lib/growth";
import { PLANS, usd, yearlyPrice } from "@/app/lib/pricing";

const ORDER = [...PLANS].reverse();
const FOCUS = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink";

export default function PlanPicker({ heading, intro }: { heading: ReactNode; intro?: ReactNode }) {
  const [picked, setPicked] = useState(ORDER[0].id);
  const [yearly, setYearly] = useState(false);

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <div className="flex flex-wrap items-end justify-between gap-7">
        <div className="flex max-w-[44rem] flex-[1_1_30rem] flex-col gap-4">
          {heading}
          {intro}
        </div>
        <div role="group" aria-label="Billing" className="flex gap-1 rounded-xl border border-line bg-surface p-1.5">
          {[
            ["Monthly", false],
            ["Yearly, 2 months free", true],
          ].map(([label, y]) => {
            const on = yearly === y;
            return (
              <button
                key={label as string}
                type="button"
                aria-pressed={on}
                onClick={() => setYearly(y as boolean)}
                className={`min-h-11 cursor-pointer rounded-lg px-5 text-base font-bold transition-colors ${FOCUS} ${
                  on ? "bg-primary text-primary-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label as string}
              </button>
            );
          })}
        </div>
      </div>

      <div role="group" aria-label="Your yearly revenue" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ORDER.map((p) => {
          const on = p.id === picked;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              aria-controls={`plan-${p.id}`}
              onClick={() => setPicked(p.id)}
              className={`flex cursor-pointer flex-col items-start gap-1 rounded-2xl border p-5 text-left transition-colors ${FOCUS} ${
                on ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface text-ink-soft hover:border-ink-soft"
              }`}
            >
              <span className={`text-[1.625rem] font-bold leading-tight tracking-[-0.02em] ${on ? "text-primary-ink" : "text-ink"}`}>{p.revenue}</span>
              <span className="text-[0.95rem] font-medium">{p.crew}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {ORDER.map((p) => {
          const price = yearly ? yearlyPrice(p) : p.price;
          return (
            <section
              key={p.id}
              id={`plan-${p.id}`}
              aria-label={`${p.name} plan`}
              hidden={p.id !== picked}
              className="overflow-hidden rounded-[1.25rem] border border-line bg-surface"
            >
              <div className="flex flex-wrap">
                <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-5 p-7 sm:p-10">
                  <h2 className="text-[2rem] font-bold leading-tight tracking-[-0.02em] text-ink">{p.name}</h2>
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span className="text-6xl font-bold leading-none tracking-[-0.04em] text-ink tabular-nums sm:text-7xl">{usd(price)}</span>
                    <span className="text-xl text-ink-soft">{yearly ? "a year" : "a month"}</span>
                  </p>
                  <p className="text-base font-medium text-primary">{p.terms}</p>
                  <p className="text-[1.2rem] text-ink">{p.promise}</p>
                  <p className="text-ink-soft">{p.detail}</p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-3">
                    <a href={growthSite.bookingUrl} className={`btn btn-primary ${FOCUS}`}>Book a call</a>
                    <a href={`tel:${growthSite.phoneE164}`} className={`btn btn-ghost ${FOCUS}`}>Call {growthSite.phoneDisplay}</a>
                  </div>
                </div>
                <div className="flex min-w-0 flex-[1.35_1_26rem] flex-col gap-5 bg-raised p-7 sm:p-10">
                  <h3 className="text-[1.375rem] font-bold text-ink">What you get</h3>
                  <ul className="flex flex-col gap-4">
                    {p.get.map((g) => (
                      <li key={g} className="flex items-start gap-3.5 text-[1.05rem] leading-snug text-ink">
                        <Check className="mt-0.5 h-6 w-6 flex-none text-primary" strokeWidth={2.5} aria-hidden />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto border-t border-line pt-4 font-medium text-ink-soft">{p.plus}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
