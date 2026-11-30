// A small, casual "side note" that sells the service a guide is about, placed halfway through the article,
// plus the three ways to reach us (free audit, 15-minute call, phone) used around guides and blog posts.
// Copy rules: only owner-confirmed facts (research/OWNER-FACTS.md). No prices, no results, no guarantees.
import Link from "next/link";
import { ArrowRight, CalendarClock, Phone, SearchCheck } from "lucide-react";
import { AUDIT_PATH, growthSite } from "@/app/lib/growth";

const TEL = `tel:${growthSite.phoneE164}`;

export type Plug = { title: string; body: string; href: string; link: string };

const PLUGS = {
  gbp: {
    title: "Stuck fighting Google over your profile? Hand it to us.",
    body: "Send it our way and we'll sort out your Google Business Profile while you're out on jobs. You still own it. We just handle the annoying parts.",
    href: "/services/google-business-profile", link: "See how we handle Google profiles",
  },
  reviews: {
    title: "Asking for reviews feels awkward. Totally get it.",
    body: "We set it up so every finished job gets a friendly text with your Google review link. No chasing customers, no remembering to ask.",
    href: "/services/review-generation", link: "How our review texts work",
  },
  missedCalls: {
    title: "Can't answer from a roof or a crawlspace? Fair enough.",
    body: "When you miss a call, the customer gets a text back in seconds, so they wait for you instead of calling the next company on Google.",
    href: "/services/missed-call-text-back", link: "See missed-call text-back",
  },
  aiAnswering: {
    title: "Phone ringing while you're under a sink? Happens all day.",
    body: "Our AI answering picks up when you can't, even if you're already on another call or three people call at once. You can hear it yourself on our demo line.",
    href: "/services/ai-answering-service", link: "See AI answering",
  },
  localSeo: {
    title: "Rather fix things than learn SEO? Same, honestly.",
    body: "We do the local SEO work for you, month to month, at prices posted right on our site. You own your Google profile the whole time.",
    href: "/services/local-seo", link: "See how our local SEO works",
  },
  aiSearch: {
    title: "Want ChatGPT to mention you? That's part of what we do.",
    body: "AI assistants lean on the same things Google does: a full Google profile, steady reviews and clear service pages. We keep all of that in shape for you.",
    href: "/services/ai-search-optimization", link: "See AI search optimization",
  },
  websites: {
    title: "Website looks fine but the phone stays quiet? Usually fixable.",
    body: "We build and run contractor websites made for one job: getting people to call or book. Your number up top, clear services, no fluff.",
    href: "/services/contractor-websites", link: "See our contractor websites",
  },
  crm: {
    title: "Estimates going cold in a notebook? No judgment.",
    body: "We set up a simple CRM that follows up on estimates and past customers for you, so jobs stop slipping through the cracks.",
    href: "/services/crm-automation", link: "See CRM and follow-up",
  },
  payments: {
    title: "Chasing payments is nobody's favorite part of the job.",
    body: "We set up estimates, invoices and text-to-pay, so customers can pay from their phone and you're not stuck making reminder calls.",
    href: "/services/estimates-invoices-payments", link: "See estimates and payments",
  },
  booking: {
    title: "Tired of phone tag just to book a job?",
    body: "We set up online booking that fits your schedule, so a customer can grab a slot at 10pm without waiting on a call back.",
    href: "/services/online-booking", link: "See online booking",
  },
  maintenance: {
    title: "Want steadier work in the slow months?",
    body: "We set up maintenance plans with automatic reminders, so past customers come back each season instead of calling whoever shows up first on Google.",
    href: "/services/maintenance-plans", link: "See maintenance plans",
  },
  repeat: {
    title: "Your past customers are your easiest next jobs.",
    body: "We send friendly seasonal texts and emails to people who already know you, so they call you, not a stranger.",
    href: "/services/email-sms-campaigns", link: "See texts and email campaigns",
  },
  doneForYou: {
    title: "Would you rather someone just handled all this?",
    body: "That's what we do for home-service owners: Google profile, reviews, calls and follow-up, done for you, month to month.",
    href: "/services", link: "See what we do",
  },
} satisfies Record<string, Plug>;

/** The plug for a guide: picked by its slug first (more specific), then by its primary topic. */
export function plugFor(slug: string, topicKeys: readonly string[] = []): Plug {
  const s = slug.toLowerCase();
  if (/chatgpt|ai-search|ai-mode|perplexity|gemini|aeo|llm|ai-overview/.test(s)) return PLUGS.aiSearch;
  if (/ai-receptionist|answering|ai-phone|virtual-receptionist/.test(s)) return PLUGS.aiAnswering;
  if (/missed-call|phone-ringing|text-back|speed-to-lead|phone-script|a2p|(^|-)calls?(-|$)/.test(s)) return PLUGS.missedCalls;
  if (/flat-rate/.test(s)) return PLUGS.doneForYou;
  if (/website|landing-page/.test(s)) return PLUGS.websites;
  if (/invoic|payment|text-to-pay|deposit|get-paid|quote/.test(s)) return PLUGS.payments;
  if (/maintenance|membership|service-agreement/.test(s)) return PLUGS.maintenance;
  if (/booking|schedul/.test(s)) return PLUGS.booking;
  if (/review/.test(s)) return PLUGS.reviews;
  if (/google-business-profile|gbp|google-maps|map-pack|verify|verification|suspend/.test(s)) return PLUGS.gbp;
  for (const t of topicKeys) {
    if (t === "maps") return PLUGS.gbp;
    if (t === "reviews") return PLUGS.reviews;
    if (t === "calls") return PLUGS.missedCalls;
    if (t === "crm") return PLUGS.crm;
    if (t === "booking") return PLUGS.booking;
    if (t === "repeat") return PLUGS.repeat;
    if (t === "seo") return PLUGS.localSeo;
  }
  return PLUGS.doneForYou;
}

/** Split article HTML at the <h2> nearest the middle, so the plug sits between two sections. */
export function splitForPlug(html: string): [string, string] {
  const starts: number[] = [];
  const re = /<h2[\s>]/g;
  for (let m = re.exec(html); m; m = re.exec(html)) starts.push(m.index);
  if (starts.length >= 3) {
    const at = starts[Math.floor(starts.length / 2)];
    return [html.slice(0, at), html.slice(at)];
  }
  // Short pieces: after the paragraph closest to the middle.
  const paras: number[] = [];
  const pr = /<\/p>/g;
  for (let m = pr.exec(html); m; m = pr.exec(html)) paras.push(m.index + 4);
  if (paras.length >= 4) {
    const at = paras[Math.floor(paras.length / 2)];
    return [html.slice(0, at), html.slice(at)];
  }
  return [html, ""];
}

/** Audit, call booking and phone, as one quiet line of links. */
function QuickOptions({ className = "" }: { className?: string }) {
  const a = "inline-flex items-center gap-1.5 font-semibold text-primary hover:underline underline-offset-4";
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft ${className}`}>
      <span>Or:</span>
      <Link href={AUDIT_PATH} className={a}><SearchCheck className="h-4 w-4" aria-hidden /> Free Google Maps audit</Link>
      <a href={growthSite.bookingUrl} className={a}><CalendarClock className="h-4 w-4" aria-hidden /> Book a 15-minute call</a>
      <a href={TEL} className={a}><Phone className="h-4 w-4" aria-hidden /> Call {growthSite.phoneDisplay}</a>
    </p>
  );
}

/** The casual mid-article side note. Not part of the prose, so it never inherits article styles. */
export function ServicePlug({ plug }: { plug: Plug }) {
  return (
    <aside
      aria-label="A note from TableTurnerr"
      data-analytics-section="guide_service_plug"
      className="not-prose my-10 rounded-2xl border border-primary/20 bg-primary-soft px-6 py-5 md:px-7 md:py-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Quick side note from us</p>
      <p className="mt-2 text-lg font-bold leading-snug text-ink">{plug.title}</p>
      <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">{plug.body}</p>
      <Link href={plug.href} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline">
        {plug.link} <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
      <QuickOptions className="mt-4 border-t border-primary/15 pt-4" />
    </aside>
  );
}

/** Three clear ways in, right under the article intro. */
export function TopContactOptions() {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3" data-analytics-section="guide_top_ctas">
      <Link href={AUDIT_PATH} className="btn btn-primary !px-5 !py-2.5 text-sm">
        <SearchCheck className="h-4 w-4" aria-hidden /> Free Google Maps audit
      </Link>
      <a href={growthSite.bookingUrl} className="btn btn-ghost !px-5 !py-2.5 text-sm">
        <CalendarClock className="h-4 w-4" aria-hidden /> Book a 15-minute call
      </a>
      <a href={TEL} className="inline-flex items-center gap-1.5 px-1 text-sm font-semibold text-ink hover:text-primary">
        <Phone className="h-4 w-4" aria-hidden /> or call {growthSite.phoneDisplay}
      </a>
    </div>
  );
}

/** End-of-article card: the same three options, each with one line on who it's for. */
export function EndContactOptions({ title = "Want help with this? Pick whatever's easiest." }: { title?: string }) {
  const items = [
    { href: AUDIT_PATH, Icon: SearchCheck, label: "Get a free Google Maps audit", note: "See how you stack up against the top competitors near you.", internal: true },
    { href: growthSite.bookingUrl, Icon: CalendarClock, label: "Book a 15-minute call", note: "Pick a time that suits you. Talk to an owner, not a sales rep.", internal: false },
    { href: TEL, Icon: Phone, label: `Call ${growthSite.phoneDisplay}`, note: "Ready now? Call us directly. If we're on another call, leave a message and we'll call you back.", internal: false },
  ];
  return (
    <div className="not-prose mt-12 rounded-2xl border border-border bg-surface p-6 md:p-7" data-analytics-section="guide_end_ctas">
      <p className="text-lg font-bold text-ink">{title}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {items.map(({ href, Icon, label, note, internal }) => {
          const inner = (
            <>
              <span className="flex items-center gap-2 font-semibold text-primary"><Icon className="h-4 w-4 shrink-0" aria-hidden /> {label}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{note}</span>
            </>
          );
          const cls = "block rounded-xl border border-border bg-white p-4 transition-colors hover:border-primary/50";
          return internal
            ? <Link key={label} href={href} className={cls}>{inner}</Link>
            : <a key={label} href={href} className={cls}>{inner}</a>;
        })}
      </div>
    </div>
  );
}
