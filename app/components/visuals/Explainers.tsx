// "How it works" explainers: one animated flow per service, used on service pages, trade + service pages and guides.
// Each step lights up in turn (CSS only, see .tt-seq in globals.css) so the eye follows the order. No numbers, prices,
// ratings or names: the mockups show how the thing works, not a result. With reduced motion every step simply shows.
import {
  BadgeCheck, BellRing, CalendarCheck, Camera, Check, ClipboardCheck, Clock, FileText, Image as ImageIcon, LayoutList, MapPin,
  MessageSquareReply, MessageSquareText, PhoneIncoming, PhoneMissed, Repeat, Send, Star, Tags, UserCheck, type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

type Step = { icon: LucideIcon; label: string; caption: string; mock: ReactNode };

/* ── Small mock pieces ───────────────────────────────────────────────── */

function Bubble({ children, from = "you", className = "" }: { children: ReactNode; from?: "you" | "them"; className?: string }) {
  return (
    <span
      className={`block max-w-[15rem] rounded-2xl px-3 py-2 text-[12px] leading-snug ${
        from === "you" ? "rounded-bl-md bg-primary-soft text-ink" : "ml-auto rounded-br-md bg-primary text-primary-ink"
      } ${className}`}
    >
      {children}
    </span>
  );
}

function Stars({ animate = true }: { animate?: boolean }) {
  return (
    <span className={`inline-flex gap-0.5 text-star ${animate ? "tt-stars" : ""}`}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </span>
  );
}

function Pill({ icon: Icon, children, tone = "primary" }: { icon: LucideIcon; children: ReactNode; tone?: "primary" | "good" | "bad" }) {
  const cls = tone === "good" ? "tt-good-soft" : tone === "bad" ? "tt-bad-soft" : "bg-primary-soft text-primary";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${cls}`}>
      <Icon className="h-3.5 w-3.5" /> {children}
    </span>
  );
}

function Skel({ w }: { w: string }) {
  return <span className="block h-2 rounded-full bg-surface-2" style={{ width: w }} />;
}

/* ── The flow frame ──────────────────────────────────────────────────── */

function Flow({ eyebrow, title, intro, steps, label }: { eyebrow: string; title: string; intro: string; steps: Step[]; label: string }) {
  const n = Math.min(Math.max(steps.length, 4), 6);
  return (
    <div data-analytics-section="explainer">
      <div className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display-2 mt-5 text-ink">{title}</h2>
        <p className="lead mt-4">{intro}</p>
      </div>
      <ol role="img" aria-label={label} className={`tt-seq tt-seq-${n} relative mt-10 grid gap-4 sm:grid-cols-2 ${n === 6 ? "lg:grid-cols-3" : n === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
        {steps.map((s, i) => (
          <li key={s.label} className="card relative flex flex-col overflow-hidden p-4" style={{ animationDelay: `${i * 1.6}s` }}>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-ink">{i + 1}</span>
              <s.icon aria-hidden className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm font-bold leading-tight text-ink">{s.label}</span>
            </div>
            <div aria-hidden className="mt-4 flex min-h-[6.5rem] flex-1 flex-col justify-center gap-2 rounded-xl bg-surface p-3">{s.mock}</div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{s.caption}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Per-trade example lines (illustrative customer texts, not quotes) ── */

const NEEDS: Record<string, string> = {
  hvac: "Our AC is blowing warm air",
  plumbing: "Water heater is leaking",
  electricians: "Need a quote for an EV charger",
  roofing: "Storm took some shingles off",
  handyman: "Can you mount a TV and fix a door?",
  "garage-door-repair": "Garage door won't open",
  "pest-control": "Seeing mice in the kitchen",
  landscaping: "Looking for weekly mowing",
  "fence-companies": "Need a quote for a backyard fence",
  "tree-service": "A big limb is hanging over the house",
  remodeling: "Thinking about redoing our kitchen",
  "pressure-washing": "Can you wash our driveway and siding?",
  "holiday-lighting": "Want lights up before Thanksgiving",
  painting: "Need two bedrooms painted",
  "cleaning-services": "Need a move-out clean Friday",
  "deck-builders": "Want a quote on a new deck",
  "concrete-contractors": "Need a new driveway poured",
};
const needFor = (trade?: string) => (trade && NEEDS[trade]) || "Can I get a quote this week?";

/* ── Explainers ──────────────────────────────────────────────────────── */

export function ReviewFlow({ who = "you" }: { who?: string }) {
  return (
    <Flow
      eyebrow="How it works"
      title="How a finished job turns into a Google review"
      intro={`It runs on its own after every job, in ${who === "you" ? "your" : `${who}'s`} name. The customer only ever lands on your Google review page.`}
      label="Illustration: a job is marked done, the customer gets a review request text in the business's name, taps through to the Google review page, gets one reminder if they forget, and the owner replies to the review."
      steps={[
        { icon: ClipboardCheck, label: "Job marked done", caption: "In your job software or our app. Nothing else to remember.", mock: <><span className="flex items-center gap-2 text-[12px] font-semibold text-ink"><span className="tt-check grid h-5 w-5 place-items-center rounded-full bg-success text-white"><Check className="h-3 w-3" /></span> Job complete</span><Skel w="80%" /><Skel w="55%" /></> },
        { icon: Send, label: "A text in your name", caption: "A short, personal thank-you with one link.", mock: <Bubble>Thanks for having us out today! Would you leave a quick Google review? It really helps a small business.</Bubble> },
        { icon: Star, label: "Straight to Google", caption: "The link opens your Google review form. No gating, no detours.", mock: <><span className="text-[11px] font-semibold text-muted">Rate your experience</span><Stars /><Skel w="90%" /><Skel w="70%" /></> },
        { icon: BellRing, label: "One friendly reminder", caption: "If they forget, one follow-up. Then it stops.", mock: <><Pill icon={Clock}>A couple of days later</Pill><Bubble>Just a reminder in case it got buried. Thanks again!</Bubble></> },
        { icon: MessageSquareReply, label: "You reply, Maps notices", caption: "Replies show you care, and fresh reviews help you rank.", mock: <><span className="flex items-center gap-2"><Stars animate={false} /></span><Skel w="85%" /><span className="mt-1 block rounded-lg border-l-2 border-primary bg-bg px-2 py-1 text-[11px] text-ink-soft">Owner reply: thank you, it was great working with you!</span></> },
      ]}
    />
  );
}

export function TextBackFlow({ trade }: { trade?: string }) {
  return (
    <Flow
      eyebrow="How it works"
      title="What happens when you miss a call"
      intro="The texting AI picks up the conversation within seconds. Good for customers who'd rather text than talk to an AI."
      label="Illustration: a call is missed, the caller gets a text within seconds, replies with what they need, the AI asks the right questions by text, and the job is booked or handed to the owner."
      steps={[
        { icon: PhoneMissed, label: "You miss a call", caption: "On a job, on another call, or after hours.", mock: <><Pill icon={PhoneMissed} tone="bad">Missed call</Pill><Skel w="60%" /></> },
        { icon: MessageSquareText, label: "A text in seconds", caption: "From your business number, in your name.", mock: <Bubble>Sorry we missed your call! What can we help you with?</Bubble> },
        { icon: MessageSquareReply, label: "They reply", caption: "Most people would rather text than leave a voicemail.", mock: <Bubble from="them">{needFor(trade)}</Bubble> },
        { icon: LayoutList, label: "The AI keeps it going", caption: "It asks what you'd ask: address, timing, details.", mock: <><Bubble>{"Got it. What's the address, and is morning or afternoon better?"}</Bubble><span className="tt-typing ml-1 flex gap-1"><i /><i /><i /></span></> },
        { icon: CalendarCheck, label: "Booked, or handed to you", caption: "It books a time, or holds them until you call back.", mock: <><Pill icon={CalendarCheck} tone="good">Booked</Pill><Pill icon={UserCheck}>{"You're notified"}</Pill></> },
      ]}
    />
  );
}

export function ProfileFlow() {
  return (
    <Flow
      eyebrow="How it works"
      title="What we set up on your Google Business Profile"
      intro="You own the profile. We get it verified, fill in every part Google reads, and keep it active."
      label="Illustration: a Google Business Profile being verified, given the right category and services, a service area, photos and posts, and reviews with replies."
      steps={[
        { icon: BadgeCheck, label: "Verified", caption: "We help you through Google's verification. Google decides.", mock: <><Pill icon={BadgeCheck} tone="good">Verified</Pill><Skel w="70%" /><Skel w="45%" /></> },
        { icon: Tags, label: "Right category and services", caption: "The category Google matches searches against, plus every service you offer.", mock: <span className="flex flex-wrap gap-1.5"><span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-ink">Primary category</span><span className="rounded-full bg-bg px-2 py-0.5 text-[11px] text-ink-soft">Services</span><span className="rounded-full bg-bg px-2 py-0.5 text-[11px] text-ink-soft">Secondary</span></span> },
        { icon: MapPin, label: "Service area", caption: "The towns you serve, with no storefront address shown.", mock: <svg viewBox="0 0 160 70" className="h-auto w-full"><rect width="160" height="70" rx="8" className="fill-bg" /><path d="M30 40 C 40 12, 95 8, 120 22 S 140 58, 100 60 S 22 66, 30 40 Z" className="fill-primary/15 stroke-primary" strokeWidth="1.5" strokeDasharray="4 3" /><circle cx="78" cy="36" r="5" className="fill-primary tt-ping" /><circle cx="78" cy="36" r="3.5" className="fill-primary" /></svg> },
        { icon: Camera, label: "Photos and posts", caption: "Real job photos and regular posts keep the profile active.", mock: <span className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="grid aspect-square place-items-center rounded-md bg-surface-2"><ImageIcon className="h-4 w-4 text-muted" /></span>)}</span> },
        { icon: Star, label: "Reviews and replies", caption: "New reviews come in and every one gets a reply.", mock: <><Stars /><Skel w="80%" /><Skel w="60%" /></> },
      ]}
    />
  );
}

export function AutomationFlow({ trade }: { trade?: string }) {
  return (
    <Flow
      eyebrow="How it works"
      title="From first call to repeat customer, on autopilot"
      intro="Each step sends the right message at the right time, so leads don't go cold and past customers come back."
      label="Illustration: a new lead gets an instant reply, a quote gets follow-ups, the customer gets a reminder before the visit, a review request after the job, and a reminder when it's time for the next service."
      steps={[
        { icon: PhoneIncoming, label: "New lead comes in", caption: "Call, text, form or Google. All in one inbox.", mock: <><Pill icon={PhoneIncoming}>New lead</Pill><Bubble from="them">{needFor(trade)}</Bubble></> },
        { icon: Send, label: "Instant reply", caption: "A reply in seconds, day or night.", mock: <Bubble>{"Thanks for reaching out! When's a good time for us to come take a look?"}</Bubble> },
        { icon: FileText, label: "Quote follow-up", caption: "Polite nudges until they decide, then it stops.", mock: <><Pill icon={FileText}>Estimate sent</Pill><Bubble>Any questions on the estimate? Happy to walk through it.</Bubble></> },
        { icon: BellRing, label: "Reminder before the visit", caption: "Fewer no-shows and \"I forgot\" calls.", mock: <><Pill icon={CalendarCheck} tone="good">Visit booked</Pill><Bubble>{"Reminder: we'll see you tomorrow morning."}</Bubble></> },
        { icon: Star, label: "Review request", caption: "Sent when the job is done, straight to Google.", mock: <><Bubble>Thanks for choosing us! Would you leave a quick Google review?</Bubble><Stars /></> },
        { icon: Repeat, label: "Back next season", caption: "A reminder when it's time for the next service.", mock: <><Pill icon={Repeat}>Next season</Pill><Bubble>{"It's that time of year again. Want us to get you on the schedule?"}</Bubble></> },
      ]}
    />
  );
}

/** Picks the explainer for a service slug. Returns null for services without one. */
export function ServiceExplainer({ service, trade, className = "" }: { service: string; trade?: string; className?: string }) {
  const body =
    service === "review-generation" ? <ReviewFlow /> :
    service === "missed-call-text-back" ? <TextBackFlow trade={trade} /> :
    service === "google-business-profile" ? <ProfileFlow /> :
    service === "crm-automation" || service === "email-sms-campaigns" ? <AutomationFlow trade={trade} /> :
    null;
  if (!body) return null;
  return (
    <section className={`section ${className}`}>
      <div className="container-tt">{body}</div>
    </section>
  );
}

/** For guides: the explainer that matches the guide's subject, if any. */
export function guideExplainerService(slug: string, topics: string[]): string | null {
  if (/missed-call|text-back/.test(slug)) return "missed-call-text-back";
  if (/verif|google-business-profile|claim|google-places/.test(slug)) return "google-business-profile";
  if (/automation|crm|follow-up|speed-to-lead/.test(slug) && !/review/.test(slug)) return "crm-automation";
  if (topics[0] === "reviews" || /review/.test(slug)) return /software-reviews|-reviews$/.test(slug) ? null : "review-generation";
  return null;
}
