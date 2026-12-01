// Hero illustration for content pages (guides, services, trade pages): a small product-style mockup chosen by topic,
// labelled with the page's own title or searches so no two pages show the same picture.
// Pure HTML/SVG with CSS animation (no client JS). Colours come from the theme tokens, so it follows light and dark mode.
// Deliberately shows no ratings, review counts, prices or other numbers: it illustrates how the thing works, not a result.
import {
  BellRing, CalendarCheck, Check, CreditCard, Gift, Mail, MapPin, MessageSquareText, Navigation, Phone, PhoneMissed, Search,
  Sparkles, Star, type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { TOPIC_ICONS, type TopicKey } from "./icons";

type SceneProps = { title: string; queries: string[] };

const VOICE_LABEL = "an AI receptionist answering a live call, booking the job and texting the owner a summary";

const LABELS: Record<TopicKey, string> = {
  maps: "a Google Maps search with your business at the top of the map pack",
  reviews: "a review request text message and a new five-star Google review",
  crm: "a lead moving from new lead to quoted to won on a simple pipeline board",
  calls: "a missed call followed by an AI text conversation that turns into a booked job",
  booking: "a weekly calendar with an online booking and a paid invoice",
  repeat: "seasonal reminder and referral messages sent to past customers through the year",
  seo: "a Google search showing an AI overview citing your website and your site in the results",
  trades: "a marketing checklist being ticked off: Google profile, reviews, website and follow-up",
};

export default function TopicScene({ topic, title, query, voice = false, className = "" }: {
  topic: TopicKey;
  /** Calls topic only: show the talking AI answering a live call instead of the texting AI after a missed call. */
  voice?: boolean;
  /** Page-specific label shown in the mockup's title bar. */
  title: string;
  /** Search text for the search-style scenes (maps, seo). Several are shown in turn. Defaults to the title. */
  query?: string | string[];
  className?: string;
}) {
  const queries = (Array.isArray(query) ? query : [query ?? title]).filter(Boolean).slice(0, 3);
  const useVoice = voice && topic === "calls";
  const Body = useVoice ? VoiceScene : SCENES[topic] ?? SCENES.trades;
  const Icon = TOPIC_ICONS[topic] ?? TOPIC_ICONS.trades;
  const searchStyle = topic === "maps" || topic === "seo";

  return (
    <div role="img" aria-label={`Illustration: ${useVoice ? VOICE_LABEL : LABELS[topic]}`} className={`relative isolate mx-auto w-full max-w-sm lg:max-w-md ${className}`}>
      <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/15 blur-3xl sm:-inset-6" />
      <div aria-hidden className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[0_40px_90px_-50px_rgba(10,19,38,0.5)]">
        {searchStyle ? (
          <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <Cycle items={queries} className="min-w-0 flex-1 text-sm font-medium text-ink-soft" />
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              {topic === "maps" ? <><MapPin className="h-3 w-3" /> Maps</> : <><Sparkles className="h-3 w-3" /> AI</>}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 py-3">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{title}</span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><Icon className="h-3.5 w-3.5" /></span>
          </div>
        )}
        <div className="p-4 sm:p-5">
          <Body title={title} queries={queries} />
        </div>
      </div>
    </div>
  );
}

/** Shows each item in turn (CSS only). With reduced motion, only the first one shows. */
function Cycle({ items, className = "" }: { items: string[]; className?: string }) {
  if (items.length <= 1) return <span className={`truncate ${className}`}>{items[0]}</span>;
  return (
    <span className={`tt-cycle ${items.length === 2 ? "tt-cycle-2" : ""} ${className}`}>
      {items.map((q) => <span key={q} className="truncate">{q}</span>)}
    </span>
  );
}

function Skel({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-surface-2 ${className}`} style={{ width: w }} />;
}

function Stars({ animate = false, className = "" }: { animate?: boolean; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-star ${animate ? "tt-stars" : ""} ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
    </span>
  );
}

function Chip({ icon: Icon, children, tone = "primary", className = "" }: { icon: LucideIcon; children: ReactNode; tone?: "primary" | "success"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${tone === "success" ? "tt-good-soft" : "bg-primary-soft text-primary"} ${className}`}>
      <Icon className="h-3.5 w-3.5" /> {children}
    </span>
  );
}

/* ── Scenes ──────────────────────────────────────────────────────────── */

function MapsScene() {
  return (
    <>
      <svg viewBox="0 0 400 140" className="block h-auto w-full overflow-hidden rounded-xl">
        <rect width="400" height="140" className="fill-surface" />
        <path d="M-10 96 C 80 80, 150 118, 230 92 S 360 60, 410 74" className="stroke-bg" strokeWidth="14" fill="none" />
        <path d="M130 -10 L 168 150" className="stroke-bg" strokeWidth="10" fill="none" />
        <path d="M290 -10 C 300 40, 270 90, 300 150" className="stroke-bg" strokeWidth="8" fill="none" />
        <rect x="18" y="16" width="70" height="44" rx="8" className="fill-surface-2" />
        <rect x="196" y="14" width="64" height="38" rx="8" className="fill-surface-2" />
        <rect x="318" y="96" width="66" height="34" rx="8" className="fill-surface-2" />
        <circle cx="352" cy="34" r="20" className="tt-park" />
        {[[70, 104], [250, 118]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 0 C -9 -12, -9 -22, 0 -22 C 9 -22, 9 -12, 0 0 Z" className="fill-muted" opacity="0.55" />
            <circle cy="-15" r="3.2" className="fill-surface" />
          </g>
        ))}
        <g transform="translate(212 74)">
          <circle r="16" className="fill-primary tt-ping" opacity="0.25" />
          <g className="tt-pin">
            <path d="M0 0 C -13 -17, -13 -32, 0 -32 C 13 -32, 13 -17, 0 0 Z" className="fill-primary" />
            <circle cy="-21" r="5" className="fill-primary-ink" />
          </g>
        </g>
      </svg>
      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-primary-soft px-3 py-2.5 tt-pulse">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-ink">1</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold text-ink">Your business</span>
            <span className="mt-0.5 flex items-center gap-2"><Stars /><span className="text-[11px] font-semibold text-success">Open now</span></span>
          </span>
          <span className="hidden items-center gap-1.5 min-[380px]:flex">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-bg text-primary ring-1 ring-line"><Phone className="h-3.5 w-3.5" /></span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-bg text-primary ring-1 ring-line"><Navigation className="h-3.5 w-3.5" /></span>
          </span>
        </div>
        {[2, 3].map((n) => (
          <div key={n} className="flex items-center gap-3 rounded-2xl border border-line bg-surface/60 px-3 py-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-bold text-muted">{n}</span>
            <span className="flex-1 space-y-1.5"><Skel w={n === 2 ? "55%" : "45%"} /><Skel w="30%" /></span>
          </div>
        ))}
      </div>
    </>
  );
}

function ReviewsScene() {
  return (
    <div className="space-y-3">
      <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-surface px-3.5 py-2.5 text-[13px] leading-snug text-ink tt-rise">
        Thanks for choosing us today! Would you mind leaving a quick Google review? It really helps a small business.
        <span className="mt-2 flex w-fit items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-ink">
          <Star className="h-3 w-3 fill-current" /> Leave a review
        </span>
      </div>
      <div className="rounded-2xl border border-line bg-bg p-3.5 tt-rise" style={{ animationDelay: "0.5s" }}>
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">G</span>
          <span className="flex-1 space-y-1.5"><Skel w="40%" /><Stars animate /></span>
          <Chip icon={Check} tone="success">New</Chip>
        </div>
        <span className="mt-3 block space-y-1.5"><Skel w="95%" /><Skel w="80%" /></span>
        <div className="mt-3 border-l-2 border-primary/40 pl-3">
          <span className="text-[11px] font-bold text-primary">Reply from the owner</span>
          <span className="mt-1.5 block space-y-1.5"><Skel w="70%" /></span>
        </div>
      </div>
    </div>
  );
}

function CallsScene() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-2 tt-rise">
        <span className="tt-bad-soft grid h-8 w-8 place-items-center rounded-full"><PhoneMissed className="h-4 w-4" /></span>
        <span className="flex-1"><span className="block text-[13px] font-bold text-ink">Missed call</span><span className="text-[11px] text-muted">You were on a job</span></span>
        <span className="text-[11px] text-muted">just now</span>
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-[13px] leading-snug text-primary-ink tt-rise" style={{ animationDelay: "0.6s" }}>
        <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider opacity-80"><MessageSquareText className="h-3 w-3" /> AI text</span>
        Sorry we missed your call! We&apos;re on a job right now. What can we help you with?
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-surface px-3.5 py-2.5 text-[13px] leading-snug text-ink tt-rise" style={{ animationDelay: "1.2s" }}>
        Can someone come out this week for a quote?
      </div>
      <div className="flex items-center justify-between gap-2 tt-rise" style={{ animationDelay: "1.8s" }}>
        <span className="tt-typing inline-flex gap-1 rounded-full bg-surface px-3 py-2"><i /><i /><i /></span>
        <Chip icon={CalendarCheck} tone="success">Booked</Chip>
      </div>
    </div>
  );
}


function VoiceScene() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5 rounded-xl border border-primary/40 bg-primary-soft px-3 py-2 tt-rise">
        <span className="tt-good-soft grid h-8 w-8 place-items-center rounded-full tt-pulse"><Phone className="h-4 w-4" /></span>
        <span className="flex-1"><span className="block text-[13px] font-bold text-ink">Call answered by AI</span><span className="text-[11px] text-muted">While you&apos;re on a job</span></span>
        <span aria-hidden className="tt-wave flex h-5 items-end gap-0.5"><i /><i /><i /><i /><i /></span>
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-surface px-3.5 py-2.5 text-[13px] leading-snug text-ink tt-rise" style={{ animationDelay: "0.6s" }}>
        <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted">Caller</span>
        Hi, I need someone to come take a look this week.
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-[13px] leading-snug text-primary-ink tt-rise" style={{ animationDelay: "1.2s" }}>
        <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider opacity-80"><Sparkles className="h-3 w-3" /> AI voice</span>
        I can set that up. What&apos;s the address, and does Thursday morning work?
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2 tt-rise" style={{ animationDelay: "1.8s" }}>
        <Chip icon={MessageSquareText}>Summary texted to you</Chip>
        <Chip icon={CalendarCheck} tone="success">Booked</Chip>
      </div>
    </div>
  );
}

function CrmScene() {
  const cols = ["New lead", "Quoted", "Won"];
  return (
    <div>
      <div className="relative grid grid-cols-3">
        {cols.map((c, i) => (
          <div key={c} className={`px-1.5 ${i > 0 ? "border-l border-dashed border-line" : ""}`}>
            <span className="block truncate text-[11px] font-bold uppercase tracking-wider text-muted">{c}</span>
            <div className="mt-2 space-y-2 pb-14">
              {[0, 1].slice(0, i === 2 ? 1 : 2).map((k) => (
                <div key={k} className="rounded-lg border border-line bg-bg p-2"><Skel w="80%" /><Skel w="50%" className="mt-1.5" /></div>
              ))}
            </div>
          </div>
        ))}
        {/* the lead that moves across the board */}
        <div className="absolute bottom-1 left-0 w-1/3 px-1.5 tt-advance">
          <div className="rounded-lg border border-primary/50 bg-primary-soft p-2 shadow-sm">
            <span className="block truncate text-[11px] font-bold text-ink">Homeowner</span>
            <Skel w="60%" className="mt-1.5" />
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip icon={MessageSquareText}>Follow-up text sent</Chip>
        <Chip icon={Check} tone="success">Nothing slips</Chip>
      </div>
    </div>
  );
}

function BookingScene() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const filled = new Set(["0-0", "1-1", "2-0", "3-2", "4-1"]);
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5 text-center">
        {days.map((d) => <span key={d} className="text-[11px] font-bold text-muted">{d}</span>)}
        {[0, 1, 2].map((row) =>
          days.map((_, col) => {
            const key = `${col}-${row}`;
            const booked = key === "2-1";
            return (
              <span
                key={key}
                className={`h-8 rounded-md ${booked ? "tt-pulse bg-primary" : filled.has(key) ? "bg-surface-2" : "border border-dashed border-line"}`}
              />
            );
          }),
        )}
      </div>
      <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-primary/40 bg-primary-soft px-3 py-2 tt-rise">
        <CalendarCheck className="h-4 w-4 shrink-0 text-primary" />
        <span className="flex-1 text-[13px] font-bold text-ink">Booked online, Wednesday</span>
      </div>
      <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-2 tt-rise" style={{ animationDelay: "0.6s" }}>
        <CreditCard className="h-4 w-4 shrink-0 text-muted" />
        <span className="flex-1 text-[13px] font-semibold text-ink">Invoice</span>
        <Chip icon={Check} tone="success">Paid</Chip>
      </div>
    </div>
  );
}

function RepeatScene() {
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const marks = new Set([2, 6, 9]);
  const msgs: [LucideIcon, string][] = [[BellRing, "Spring tune-up reminder"], [Gift, "Thanks for the referral"], [Mail, "Fall check-up offer"]];
  return (
    <div>
      <div className="grid grid-cols-12 items-end gap-1 text-center">
        {months.map((m, i) => (
          <span key={i} className="flex flex-col items-center gap-1">
            <span className={`w-full rounded-sm ${marks.has(i) ? "h-6 bg-primary" : "h-2.5 bg-surface-2"}`} />
            <span className="text-[10px] font-semibold text-muted">{m}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {msgs.map(([Icon, t], i) => (
          <div key={t} className="flex items-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-2 tt-rise" style={{ animationDelay: `${i * 0.45}s` }}>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><Icon className="h-3.5 w-3.5" /></span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">{t}</span>
            <span className="text-[11px] font-bold text-success">Sent</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeoScene({ title }: SceneProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-primary/30 bg-primary-soft/60 p-3 tt-rise">
        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary"><Sparkles className="h-3.5 w-3.5" /> AI overview</span>
        <span className="mt-2 block space-y-1.5"><Skel w="95%" /><Skel w="88%" /><Skel w="60%" /></span>
        <span className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-ink">yourbusiness.com</span>
          <span className="h-4 w-16 rounded-full bg-surface-2" /><span className="h-4 w-12 rounded-full bg-surface-2" />
        </span>
      </div>
      <div className="tt-rise" style={{ animationDelay: "0.5s" }}>
        <span className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-soft text-primary"><MapPin className="h-3 w-3" /></span>
          <span className="text-[11px] text-ink-soft">yourbusiness.com</span>
        </span>
        <span className="mt-1 block truncate text-[15px] font-semibold text-primary">{title}</span>
        <span className="mt-1.5 block space-y-1.5"><Skel w="92%" /><Skel w="70%" /></span>
      </div>
      <div className="opacity-60">
        <Skel w="35%" /><Skel w="75%" className="mt-2 h-2.5" /><Skel w="85%" className="mt-1.5" />
      </div>
    </div>
  );
}

function TradesScene() {
  const items = ["Google Business Profile", "Review requests after every job", "Website and town pages", "Missed-call text-back"];
  return (
    <div>
      <ul className="space-y-2">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2.5">
            <span className="tt-check grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-ink" style={{ animationDelay: `${0.3 + i * 0.5}s` }}>
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">{t}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2"><span className="tt-fill block h-full rounded-full bg-primary" /></div>
    </div>
  );
}

const SCENES: Record<TopicKey, (p: SceneProps) => ReactNode> = {
  maps: MapsScene,
  reviews: ReviewsScene,
  crm: CrmScene,
  calls: CallsScene,
  booking: BookingScene,
  repeat: RepeatScene,
  seo: SeoScene,
  trades: TradesScene,
};
