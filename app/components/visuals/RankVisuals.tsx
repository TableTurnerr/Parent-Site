// Ranking explainers that sell the free Google Maps audit:
//  - MapPackShare: why the top 3 on the map matter (one sourced stat: SOCi 2022, 300,000+ listings).
//  - RankLevers: Google's three local ranking factors (relevance, distance, prominence) and the work behind each.
//  - AuditPreview: what the free audit report looks like (an illustrative layout, clearly labelled, no real data)
//    with the instant self-serve scan as the call to action.
// Server components; the only client piece is OpenAuditButton. Colours come from theme tokens (light and dark).
import Link from "next/link";
import {
  ArrowRight, Bot, Camera, Check, Globe, LayoutList, MapPin, MessageSquareText, Navigation, PhoneCall, Search, Star, Tags, X,
  type LucideIcon,
} from "lucide-react";
import { OpenAuditButton } from "@/app/components/growth/AuditGate";

const SOCI_URL = "https://www.soci.ai/insights/top-ranking-and-conversion-factors-for-local-search-fb/";
const GOOGLE_RANKING_URL = "https://support.google.com/business/answer/7091";

/* ── Who gets the call ──────────────────────────────────────────────── */

export function MapPackShare({ query = "contractor near me" }: { query?: string }) {
  const rows = [
    { name: "Top result", top: true },
    { name: "Second result", top: true },
    { name: "Third result", top: true },
  ];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2" data-analytics-section="map_pack_share">
      <div className="max-w-xl">
        <span className="eyebrow">Who gets the call</span>
        <h2 className="display-2 mt-5 text-ink">The top 3 on Google Maps get the calls. Everyone else waits.</h2>
        <p className="lead mt-4">
          When someone searches for your trade, Google shows three businesses on the map. Most people call one of them
          and never scroll to the rest.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ["126%", "more search traffic"],
            ["93%", "more calls, website clicks and direction requests"],
          ].map(([n, t]) => (
            <div key={t} className="card p-5">
              <p className="text-4xl font-bold tracking-tight text-primary">+{n}</p>
              <p className="mt-1 text-sm leading-snug text-ink-soft">{t} for businesses in the top 3, compared with those further down</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">
          Source: <a href={SOCI_URL} target="_blank" rel="noopener" className="underline hover:text-ink">SOCi, 2022</a>, a study of over 300,000 Google listings.
        </p>
      </div>

      <div role="img" aria-label={`Illustration: a Google Maps search for "${query}" showing three businesses in the map pack getting calls, and the rest hidden under "More places".`} className="relative isolate mx-auto w-full max-w-md">
        <div aria-hidden className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-primary/15 blur-3xl" />
        <div aria-hidden className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[0_40px_90px_-50px_rgba(10,19,38,0.5)]">
          <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 py-3">
            <Search className="h-4 w-4 text-muted" />
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-soft">{query}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary"><MapPin className="h-3 w-3" /> Maps</span>
          </div>
          <svg viewBox="0 0 400 110" className="block h-auto w-full">
            <rect width="400" height="110" className="fill-surface" />
            <path d="M-10 70 C 80 52, 150 96, 230 66 S 360 40, 410 52" className="stroke-bg" strokeWidth="12" fill="none" />
            <path d="M150 -10 L 182 120" className="stroke-bg" strokeWidth="9" fill="none" />
            {[[90, 58], [222, 46], [318, 74]].map(([x, y], i) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="12" className="fill-primary tt-ping" opacity="0.35" style={{ animationDelay: `${i * 0.5}s` }} />
                <path d="M0 0 C -10 -13, -10 -24, 0 -24 C 10 -24, 10 -13, 0 0 Z" className="fill-primary" />
                <text y="-12.5" textAnchor="middle" className="fill-primary-ink text-[10px] font-bold">{i + 1}</text>
              </g>
            ))}
          </svg>
          <ul className="divide-y divide-line">
            {rows.map((r, i) => (
              <li key={r.name} className="flex items-center gap-3 px-4 py-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-ink">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block h-2.5 w-28 rounded-full bg-ink/70" />
                  <span className="mt-1.5 flex items-center gap-1 text-star">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-3 w-3 fill-current" />)}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold tt-good-soft">
                  <PhoneCall className={`h-3.5 w-3.5 ${i === 0 ? "tt-wiggle" : ""}`} /> Call
                </span>
              </li>
            ))}
            <li className="flex items-center justify-between bg-surface px-4 py-3 text-xs font-semibold text-muted">
              <span>More places: everyone else</span>
              <span className="tt-bad-soft rounded-full px-2 py-0.5">Rarely seen</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── How to rank higher ─────────────────────────────────────────────── */

type Lever = { icon: LucideIcon; name: string; text: string; href?: string };
const FACTORS: { name: string; what: string; levers: Lever[] }[] = [
  {
    name: "Relevance",
    what: "Does your profile match what they searched?",
    levers: [
      { icon: Tags, name: "Right categories", text: "The primary category Google matches searches to, plus the right secondary ones.", href: "/guides/google-business-profile-categories" },
      { icon: LayoutList, name: "Every service listed", text: "Each job you do, on your profile and on its own page of your website.", href: "/services/google-business-profile" },
      { icon: Globe, name: "A website built for search", text: "Service and town pages that say exactly what you do and where.", href: "/services/local-seo" },
    ],
  },
  {
    name: "Distance",
    what: "How close are you to the person searching?",
    levers: [
      { icon: MapPin, name: "A clear service area", text: "Set up as a service-area business, with the towns you really cover.", href: "/guides/google-business-profile-service-area" },
      { icon: Navigation, name: "Town pages", text: "You can't move your shop, but pages for each town you serve help you show up there.", href: "/services/local-seo" },
    ],
  },
  {
    name: "Prominence",
    what: "How well known and trusted are you?",
    levers: [
      { icon: Star, name: "Steady new reviews", text: "Reviews after every job that mention the work and the town, with replies.", href: "/services/review-generation" },
      { icon: Camera, name: "Posts and photos", text: "Real job photos and regular posts that keep the profile active.", href: "/guides/google-business-profile-photos-and-posts" },
      { icon: Bot, name: "Found by AI search", text: "Consistent details everywhere, so ChatGPT and Google's AI answers mention you.", href: "/services/ai-search-optimization" },
    ],
  },
];

export function RankLevers({ trade }: { trade?: string }) {
  return (
    <div data-analytics-section="rank_levers">
      <div className="max-w-2xl">
        <span className="eyebrow">How to rank higher</span>
        <h2 className="display-2 mt-5 text-ink">Google ranks the map on three things. Here&apos;s what moves each one.</h2>
        <p className="lead mt-4">
          Google says it ranks local results by{" "}
          <a href={GOOGLE_RANKING_URL} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">relevance, distance and prominence</a>.
          Distance is mostly out of your hands. The other two are work you can do every month{trade ? `, and it's the work we do for ${trade}` : ""}.
        </p>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {FACTORS.map((f, i) => (
          <div key={f.name} className="card relative flex flex-col overflow-hidden p-6">
            <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1" />
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-ink">{i + 1}</span>
              <span>
                <span className="block text-xl font-bold text-ink">{f.name}</span>
                <span className="text-sm text-muted">{f.what}</span>
              </span>
            </div>
            {/* A gauge that fills as the levers are pulled. */}
            <div aria-hidden className="mt-5 h-2 overflow-hidden rounded-full bg-surface-2">
              <span className="tt-fill block h-full rounded-full tt-band" style={{ animationDelay: `${0.3 + i * 0.4}s` }} />
            </div>
            <ul className="mt-5 flex-1 space-y-4">
              {f.levers.map((l) => (
                <li key={l.name} className="flex gap-3">
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><l.icon className="h-4 w-4" /></span>
                  <span className="text-sm">
                    {l.href ? <Link href={l.href} className="font-bold text-ink hover:text-primary">{l.name}</Link> : <span className="font-bold text-ink">{l.name}</span>}
                    <span className="mt-0.5 block leading-relaxed text-ink-soft">{l.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 text-sm text-ink-soft">
        <MessageSquareText aria-hidden className="h-5 w-5 shrink-0 text-primary" />
        <span className="min-w-0 flex-1">Ranking gets the call. Answering it gets the job: <Link href="/services/missed-call-text-back" className="font-semibold text-primary hover:underline">missed-call text-back</Link> and <Link href="/services/ai-answering-service" className="font-semibold text-primary hover:underline">AI answering</Link> make sure the calls you earn don&apos;t go to voicemail.</span>
      </div>
    </div>
  );
}

/* ── What the free audit looks like ─────────────────────────────────── */

// 7 x 7 rank grid: strong in the middle (where the shop is), weaker toward the edges. Illustrative only.
const GRID = Array.from({ length: 49 }, (_, i) => {
  const x = (i % 7) - 3, y = Math.floor(i / 7) - 3;
  const d = Math.sqrt(x * x + (y + 0.6) * (y + 0.6)) + (x > 1 ? 0.8 : 0);
  return d < 1.6 ? "good" : d < 3 ? "mid" : "bad";
});

export function AuditPreview({ trade, query }: { trade?: string; query?: string }) {
  const q = query ?? (trade ? `${trade} near me` : "contractor near me");
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12" data-analytics-section="audit_preview">
      <div className="lg:col-span-5">
        <span className="eyebrow">Free Google Maps audit</span>
        <h2 className="display-2 mt-5 text-ink">See where you rank, street by street. Free.</h2>
        <p className="lead mt-4">
          Run the instant scan yourself in a couple of minutes: pick your business, up to 3 searches and your area. Then we
          walk you through the full report on a 15-minute call, owner to owner. You keep it either way.
        </p>
        <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
          {[
            "A ranking heatmap across your whole service area",
            "Your top 5 competitors, with their ratings and review counts next to yours",
            "Whether ChatGPT, Gemini, Perplexity and other AI assistants recommend you",
            "A homepage check and what to fix first",
          ].map((t) => (
            <li key={t} className="flex gap-2.5"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-success" />{t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <OpenAuditButton className="btn btn-primary">Run my free scan <ArrowRight className="h-4 w-4" /></OpenAuditButton>
          <Link href="/free-google-maps-audit#example-report" className="text-sm font-semibold text-primary hover:underline">See a real example report</Link>
        </div>
        <p className="mt-3 text-xs text-muted">Free, no credit card. No access to your accounts needed.</p>
      </div>

      <div className="lg:col-span-7">
        <div role="img" aria-label="Illustration of the free audit report layout: a ranking heatmap across a service area, a competitor comparison, an AI assistant check and a website check. Example layout, not real data." className="relative isolate">
          <div aria-hidden className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-primary/15 blur-3xl" />
          <div aria-hidden className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[0_40px_90px_-50px_rgba(10,19,38,0.5)]">
            <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 py-3">
              <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /></span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">Your Google Maps audit</span>
              <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">Example</span>
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
              {/* Heatmap */}
              <div className="rounded-xl bg-surface p-3 sm:row-span-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted"><MapPin className="h-3.5 w-3.5" /> Rank heatmap</p>
                <p className="mt-1 truncate text-xs text-ink-soft">&ldquo;{q}&rdquo;</p>
                <div className="relative mt-3">
                  <svg viewBox="0 0 140 140" className="block h-auto w-full rounded-lg">
                    <rect width="140" height="140" className="fill-bg" />
                    <path d="M-5 80 C 40 64, 70 98, 145 70" className="stroke-surface-2" strokeWidth="7" fill="none" />
                    <path d="M58 -5 L 74 145" className="stroke-surface-2" strokeWidth="5" fill="none" />
                    {GRID.map((g, i) => (
                      <circle
                        key={i}
                        cx={16 + (i % 7) * 18}
                        cy={16 + Math.floor(i / 7) * 18}
                        r="6.5"
                        className={`tt-rise ${g === "good" ? "fill-[#16a34a]" : g === "mid" ? "fill-[#f59e0b]" : "fill-[#dc2626]"}`}
                        style={{ animationDelay: `${0.2 + (i % 7) * 0.06 + Math.floor(i / 7) * 0.06}s` }}
                      />
                    ))}
                  </svg>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-semibold text-ink-soft">
                  <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#16a34a]" /> Top 3</span>
                  <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#f59e0b]" /> Page 1</span>
                  <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#dc2626]" /> Not seen</span>
                </div>
              </div>
              {/* Competitors */}
              <div className="rounded-xl bg-surface p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Top competitors</p>
                <ul className="mt-2.5 space-y-2">
                  {[92, 78, 64, 40, 52].map((w, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className={`w-9 shrink-0 text-[10px] font-bold ${i === 3 ? "text-primary" : "text-muted"}`}>{i === 3 ? "You" : `#${i + (i > 3 ? 0 : 1)}`}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-bg">
                        <span className={`tt-grow-x block h-full rounded-full ${i === 3 ? "bg-primary" : "bg-ink/25"}`} style={{ width: `${w}%`, animationDelay: `${0.3 + i * 0.12}s` }} />
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[10px] text-muted">Reviews compared side by side</p>
              </div>
              {/* AI + website */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted">AI search</p>
                  <ul className="mt-2 space-y-1.5 text-[11px] text-ink-soft">
                    {["ChatGPT", "Gemini", "Perplexity"].map((n, i) => (
                      <li key={n} className="flex items-center justify-between gap-1">{n}{i === 1 ? <Check className="h-3.5 w-3.5 text-success" /> : <X className="h-3.5 w-3.5 text-[#dc2626]" />}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-surface p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Website</p>
                  <ul className="mt-2 space-y-1.5 text-[11px] text-ink-soft">
                    {["Title", "H1", "Schema"].map((n, i) => (
                      <li key={n} className="flex items-center justify-between gap-1">{n}{i < 2 ? <Check className="h-3.5 w-3.5 text-success" /> : <X className="h-3.5 w-3.5 text-[#dc2626]" />}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <p className="border-t border-line bg-surface px-4 py-2.5 text-[11px] text-muted">Example layout. Your report uses your business, your searches and your area.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The three ranking visuals stacked, for trade pages, local SEO pages and ranking guides. */
export function RankStory({ trade, query, surface = false }: { trade?: string; query?: string; surface?: boolean }) {
  return (
    <>
      <section className="section">
        <div className="container-tt"><MapPackShare query={query} /></div>
      </section>
      <section className={`section ${surface ? "bg-surface" : ""}`}>
        <div className="container-tt"><RankLevers trade={trade} /></div>
      </section>
      <section className="section bg-surface">
        <div className="container-tt"><AuditPreview trade={trade} query={query} /></div>
      </section>
    </>
  );
}
