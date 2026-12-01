// "Two ways we answer for you": the talking AI (voice answering) and the texting AI (missed-call text-back),
// side by side. Owner-confirmed 2026-11-30: which one fits depends on the business and its customers; people who
// don't want to talk to an AI (often older homeowners) get the text option. `current` highlights the page's own option.
import Link from "next/link";
import { ArrowRight, Check, MessageSquareText, PhoneCall } from "lucide-react";

const OPTIONS = [
  {
    key: "voice",
    href: "/services/ai-answering-service",
    icon: PhoneCall,
    name: "AI voice answering",
    tag: "A talking AI picks up",
    how: "When you can't get to the phone, an AI receptionist answers the call, talks with the caller, books the job or takes the details, and texts you a summary.",
    fit: ["Customers who are used to talking with AI", "Busy lines and several calls at once", "Callers who want an answer right now"],
  },
  {
    key: "text",
    href: "/services/missed-call-text-back",
    icon: MessageSquareText,
    name: "AI text conversation",
    tag: "Missed-call text-back",
    how: "When a call is missed, the AI texts the caller within seconds and keeps the conversation going by text: it tries to book a time, or holds them until you call back.",
    fit: ["Customers who don't want to talk to an AI, often older homeowners", "Owners who'd rather call back themselves", "Neighborhoods where AI on the phone still feels odd"],
  },
] as const;

export default function AnswerOptions({ current }: { current?: "voice" | "text" }) {
  return (
    <section className="section" id="two-ways" data-analytics-section="answer_options">
      <div className="container-tt">
        <div className="max-w-2xl">
          <span className="eyebrow">Two ways to answer</span>
          <h2 className="display-2 mt-5 text-ink">A talking AI or a texting AI: we pick what suits your customers</h2>
          <p className="lead mt-4">Some homeowners are happy to talk to an AI. Others hang up. We look at your business and your customers and set up the one that fits.</p>
        </div>
        <div className="relative mt-10 grid gap-5 md:grid-cols-2">
          {OPTIONS.map((o) => {
            const active = current === o.key;
            return (
              <div key={o.key} className={`card relative flex flex-col overflow-hidden p-7 ${active ? "border-primary/50 ring-2 ring-primary/30" : ""}`}>
                <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
                <div className="flex items-center gap-3">
                  <span aria-hidden className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${active ? "bg-primary text-primary-ink" : "bg-primary-soft text-primary"}`}>
                    <o.icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xl font-bold text-ink">{o.name}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{o.tag}</span>
                  </span>
                  {active && <span className="ml-auto rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">This page</span>}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">{o.how}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-muted">Best for</p>
                <ul className="mt-2 flex-1 space-y-2">
                  {o.fit.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-ink-soft"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-success" />{f}</li>
                  ))}
                </ul>
                {!active && (
                  <Link href={o.href} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    See {o.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            );
          })}
          <span aria-hidden className="absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg text-xs font-bold text-muted md:grid">or</span>
        </div>
        <p className="mt-6 text-sm text-ink-soft">Not sure which one fits? We&apos;ll suggest one on a short call, owner to owner.</p>
      </div>
    </section>
  );
}
