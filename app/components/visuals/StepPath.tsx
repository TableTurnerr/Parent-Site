// Numbered steps joined by a line: a row from lg up (2 to 4 steps), a vertical timeline on phones and for longer lists.
// Items are [heading, text] pairs of trusted first-party HTML from app/lib/growth content files.
import type { Pair } from "@/app/lib/growth";

const COLS: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export default function StepPath({ items, label = "Steps", className = "" }: { items: Pair[]; label?: string; className?: string }) {
  const row = items.length >= 2 && items.length <= 4;
  return (
    <ol aria-label={label} className={`mt-10 grid gap-x-6 ${row ? COLS[items.length] : "max-w-3xl"} ${className}`}>
      {items.map(([h, p], i) => {
        const last = i === items.length - 1;
        return (
          <li key={h} className={`relative flex gap-4 ${last ? "" : "pb-8"} ${row ? "lg:flex-col lg:gap-0 lg:pb-0" : ""}`}>
            {/* connector: down to the next step on phones, across to the next step on wide screens */}
            {!last && <span aria-hidden className={`tt-step-line-v absolute bottom-0 left-[1.375rem] top-12 w-0.5 ${row ? "lg:hidden" : ""}`} />}
            {!last && row && <span aria-hidden className="tt-step-line-h absolute left-14 right-[-1.5rem] top-[1.375rem] hidden h-0.5 lg:block" />}
            <span className="relative z-[1] grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-base font-bold text-primary-ink shadow-[0_10px_24px_-10px_rgba(54,64,143,0.7)] ring-4 ring-primary-soft">
              {i + 1}
            </span>
            <div className={`card min-w-0 flex-1 p-6 ${row ? "lg:mt-5" : ""}`}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Step {i + 1}</p>
              <p className="mt-2 text-lg font-bold text-ink" dangerouslySetInnerHTML={{ __html: h }} />
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft" dangerouslySetInnerHTML={{ __html: p }} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
