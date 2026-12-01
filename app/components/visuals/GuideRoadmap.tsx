// "In this guide" table of contents drawn as a numbered route: dots joined by a line, two columns on wide screens.
// toc items are [id, heading HTML] from withToc() in app/lib/growth.
import type { Pair } from "@/app/lib/growth";

export default function GuideRoadmap({ toc, minutes }: { toc: Pair[]; minutes?: number }) {
  const half = Math.ceil(toc.length / 2);
  const columns = toc.length >= 8 ? [toc.slice(0, half), toc.slice(half)] : [toc];
  return (
    <nav aria-label="On this page" className="card relative mb-10 overflow-hidden p-6 sm:p-7">
      <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold text-ink">In this guide</p>
        <p className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
          {toc.length} sections{minutes ? ` · ${minutes} min read` : ""}
        </p>
      </div>
      <div className={`mt-5 grid gap-x-8 ${columns.length > 1 ? "md:grid-cols-2" : ""}`}>
        {columns.map((col, c) => (
          <ol key={c} start={c === 0 ? 1 : half + 1} className="text-sm">
            {col.map(([id, t], i) => {
              const n = (c === 0 ? 0 : half) + i + 1;
              const last = i === col.length - 1;
              return (
                <li key={id} className="relative flex gap-3 pb-3">
                  {!last && <span aria-hidden className="tt-step-line-v absolute bottom-0 left-[0.6875rem] top-6 w-0.5" />}
                  <span aria-hidden className="relative z-[1] grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-primary ring-2 ring-bg">
                    {n}
                  </span>
                  <a href={`#${id}`} className="pt-0.5 font-medium leading-snug text-ink-soft transition-colors hover:text-primary" dangerouslySetInnerHTML={{ __html: t.replace(/^\s*\d+\.\s+/, "") }} />
                </li>
              );
            })}
          </ol>
        ))}
      </div>
    </nav>
  );
}
