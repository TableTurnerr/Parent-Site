// Card grid with an icon on every card, picked from the card's own heading (see icons.ts pickIcon).
// tone="problem" marks the cards as pain points (warning colour); the default tone uses the brand colour.
import type { Pair } from "@/app/lib/growth";
import { pickIcon } from "./icons";

export default function IconCardGrid({ items, cols = 3, tone = "default" }: { items: Pair[]; cols?: 2 | 3; tone?: "default" | "problem" }) {
  const problem = tone === "problem";
  return (
    <div className={`mt-10 grid gap-5 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(([h, p]) => {
        const Icon = pickIcon(h, tone);
        return (
          <div key={h} className={`card relative overflow-hidden p-7 ${problem ? "tt-problem-card" : ""}`}>
            <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${problem ? "tt-bad-band" : "tt-band"}`} />
            <span aria-hidden className={`grid h-11 w-11 place-items-center rounded-xl ${problem ? "tt-bad-soft" : "bg-primary-soft text-primary"}`}>
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-5 text-lg font-bold text-ink" dangerouslySetInnerHTML={{ __html: h }} />
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft" dangerouslySetInnerHTML={{ __html: p }} />
          </div>
        );
      })}
    </div>
  );
}
