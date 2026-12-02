// Homepage "what we do" section: the three jobs we do for a client, each with the services behind it.
// Replaces the old service scroll row, software bento, AI demo and compliance blocks with one plain overview.
import Link from "next/link";
import { ArrowRight, MapPin, PhoneCall, Repeat2, type LucideIcon } from "lucide-react";
import { DEMO_PHONE_DISPLAY, DEMO_PHONE_E164 } from "@/app/lib/pricing";
import { TradeChips } from "@/app/components/growth/Growth";

type Pillar = { icon: LucideIcon; t: string; why: string; items: [string, string][] };

const PILLARS: Pillar[] = [
  {
    icon: MapPin,
    t: "Get found on Google",
    why: "Homeowners call one of the top few businesses on the map. We work on everything Google looks at to get you there.",
    items: [
      ["A website built to rank", "/services/contractor-websites"],
      ["Google Business Profile, run for you", "/services/google-business-profile"],
      ["Google reviews after every job", "/services/review-generation"],
      ["Local SEO and AI search", "/services/local-seo"],
    ],
  },
  {
    icon: PhoneCall,
    t: "Answer every lead",
    why: "A call you miss while you're on a job usually becomes a job for someone else. Every caller gets an answer.",
    items: [
      ["AI answering, day and night", "/services/ai-answering-service"],
      ["Missed-call text-back", "/services/missed-call-text-back"],
      ["CRM with automatic follow-ups", "/services/crm-automation"],
    ],
  },
  {
    icon: Repeat2,
    t: "Bring customers back",
    why: "Past customers are the easiest jobs to win. We remind them you exist, at the right time of year.",
    items: [
      ["Seasonal campaigns and tune-up reminders", "/services/email-sms-campaigns"],
      ["Maintenance plans", "/services/maintenance-plans"],
      ["Regular social and Google posts", "/services/social-media-posting"],
    ],
  },
];

export function HomeWhatWeDo() {
  return (
    <section id="services" data-analytics-section="what_we_do" className="section bg-surface">
      <div className="container-tt">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we do</span>
          <h2 className="display-2 mt-5 text-ink">Everything between a Google search and a booked job</h2>
          <p className="lead mt-4">One owner-run team does all of it for you, month to month. The software is included.</p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <li key={p.t} className="card relative flex flex-col overflow-hidden p-7">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-primary/30" />
              <div className="flex items-center gap-3">
                <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><p.icon className="h-5 w-5" /></span>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Step {i + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.why}</p>
              <ul className="mt-5 flex-1 divide-y divide-line border-t border-line">
                {p.items.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="group flex items-center justify-between gap-3 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:text-primary">
                      {label}
                      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
              {i === 1 && (
                <a href={`tel:${DEMO_PHONE_E164}`} className="mt-5 rounded-xl border border-line bg-bg px-4 py-3 text-sm text-ink-soft transition-colors hover:border-primary">
                  Hear our AI answer a call: <span className="whitespace-nowrap font-bold text-primary">{DEMO_PHONE_DISPLAY}</span>
                </a>
              )}
            </li>
          ))}
        </ol>

        <div id="industries" className="mt-12 text-center">
          <p className="text-sm font-semibold text-ink">Built for your trade</p>
          <div className="mx-auto max-w-4xl [&>ul]:justify-center"><TradeChips /></div>
        </div>
      </div>
    </section>
  );
}
