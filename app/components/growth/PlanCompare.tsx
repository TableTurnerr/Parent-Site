// "Yours on every plan" and "Compare every plan", under the plan picker on /pricing. Data from app/lib/pricing.ts.
// The table keeps the picker's order (largest plan first) and scrolls sideways in its own box on phones.
import { COMPARE_ROWS, EVERY_PLAN, PLANS, PRICING_FOOTNOTE } from "@/app/lib/pricing";

const ORDER = [...PLANS].reverse();
/** Column index into COMPARE_ROWS cells (smallest first) for each column shown (largest first). */
const COLS = ORDER.map((p) => PLANS.indexOf(p));

export function EveryPlan() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="display-2 text-ink">Yours on every plan</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {EVERY_PLAN.map((x) => (
          <div key={x.t} className="flex flex-col gap-1.5 border-t-2 border-primary pt-4">
            <h3 className="text-xl font-bold text-ink">{x.t}</h3>
            <p className="text-ink-soft">{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompareTable() {
  const cell = "border-b border-line px-5 py-4 align-top";
  return (
    <div className="flex flex-col gap-5" id="compare">
      <h2 className="display-2 text-ink">Compare every plan</h2>
      <div className="overflow-x-auto rounded-2xl border border-line" tabIndex={0} role="region" aria-label="Compare every plan (scrolls sideways)">
        <table className="w-full min-w-[58rem] border-collapse text-left text-base leading-snug">
          <caption className="sr-only">What each TableTurnerr plan includes, by yearly revenue</caption>
          <thead>
            <tr>
              <th scope="col" className={`${cell} w-[16%] align-bottom font-medium text-ink-soft`}>Yearly revenue</th>
              {ORDER.map((p) => (
                <th key={p.id} scope="col" className={`${cell} align-bottom ${p.id === "partner" ? "bg-raised" : ""}`}>
                  <span className="block text-lg font-bold text-ink">{p.name}</span>
                  <span className="block font-medium text-ink-soft">{p.revenueShort}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((r, i) => (
              <tr key={r.label} className="last:[&>*]:border-b-0">
                <th scope="row" className={`${cell} font-bold text-ink`}>{r.label}</th>
                {COLS.map((c, k) => (
                  <td key={k} className={`${cell} ${ORDER[k].id === "partner" ? "bg-raised" : ""} ${i === 0 ? "font-bold text-ink" : "text-ink-soft"}`}>
                    {r.cells[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-ink-soft">{PRICING_FOOTNOTE}</p>
    </div>
  );
}
