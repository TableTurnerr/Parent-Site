import Link from "next/link";
import { ArrowRight, BookOpen, Wrench, BadgeCheck } from "lucide-react";
import type { NicheHub as Hub } from "@/app/lib/growth";
import { SectionHead } from "@/app/components/growth/Growth";

/**
 * Problem-first library for a niche build-out (app/lib/growth/niches/<trade>/hub.mjs): every page we have for the
 * trade, grouped by the problem it fixes. Each problem shows the done-for-you pages ("We fix it") and the guides
 * ("Fix it yourself"), so the visitor starts from their week, not from our feature list.
 */
export default function NicheHub({ hub }: { hub: Hub }) {
  return (
    <section className="section" id="playbook" aria-labelledby="playbook-title">
      <div className="container-tt">
        <div id="playbook-title"><SectionHead eyebrow="The playbook" title={hub.heading} intro={hub.intro} /></div>

        <nav aria-label="Problems" className="mt-8 flex flex-wrap gap-2">
          {hub.clusters.map((c, i) => (
            <a key={c.id} href={`#problem-${c.id}`} className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm text-ink-soft transition-colors hover:border-primary hover:text-primary">
              <span className="mr-1.5 font-semibold text-primary">{i + 1}</span>{c.problem}
            </a>
          ))}
        </nav>

        <ol className="mt-10 space-y-6">
          {hub.clusters.map((c, i) => (
            <li key={c.id} id={`problem-${c.id}`} className="card scroll-mt-28 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-base font-bold text-primary">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-ink md:text-2xl">{c.problem}</h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">{c.pain}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {c.fix.length > 0 && (
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      <Wrench aria-hidden className="h-4 w-4" /> We fix it for you
                    </p>
                    <ul className="mt-3 space-y-2">
                      {c.fix.map((l) => (
                        <li key={l.path}>
                          <Link href={l.path} className="group flex items-start justify-between gap-3 rounded-xl border border-line bg-bg p-3.5 transition-colors hover:border-primary">
                            <span className="min-w-0">
                              <span className="block font-semibold text-ink">{l.title}</span>
                              <span className="mt-0.5 line-clamp-2 text-sm text-ink-soft">{l.blurb}</span>
                            </span>
                            <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {c.read.length > 0 && (
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      <BookOpen aria-hidden className="h-4 w-4" /> Fix it yourself
                    </p>
                    <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-bg">
                      {c.read.map((l) => (
                        <li key={l.path}>
                          <Link href={l.path} className="group flex items-center justify-between gap-3 px-3.5 py-3 text-sm font-medium text-ink transition-colors hover:text-primary">
                            <span className="min-w-0">{l.title}</span>
                            <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {c.proof && (
                <Link href={c.proof.path} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <BadgeCheck aria-hidden className="h-4 w-4" /> {c.proof.title}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
