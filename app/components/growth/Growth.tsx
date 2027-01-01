import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Phone, Star } from "lucide-react";
import Accordion from "@/app/components/site/Accordion";
import JsonLd from "@/app/components/site/JsonLd";
import VideoPlayer from "@/app/components/growth/VideoPlayer";
import { vslSchema } from "@/app/lib/growth/video";
import { topicIcon } from "@/app/components/visuals/icons";
import type { Client } from "@/app/lib/growth/clients";
import type { Tool } from "@/app/lib/growth/tools";
import { AUDIT_PATH, googleNow, growthSite, plain, topics, trades, type Guide, type Link3, type Pair } from "@/app/lib/growth";

/** Visual touches for content-file HTML: "1. Step" headings get a number badge, and tables get a scrolling frame. */
export function decorateProse(html: string): string {
  return html
    .replace(/<h2([^>]*)>\s*(\d{1,2})\.\s+/g, '<h2$1><span class="h2-num">$2</span>')
    .replace(/<table/g, '<div class="table-scroll"><table')
    .replace(/<\/table>/g, "</table></div>");
}

/** Trusted, first-party HTML from app/lib/growth content files. */
export function Html({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`growth-prose ${className}`} dangerouslySetInnerHTML={{ __html: decorateProse(html) }} />;
}

/** Inline HTML (headings/ledes in the content files contain entities and the odd tag). */
export function InlineHtml({ html, as: Tag = "span", className = "" }: { html: string; as?: "span" | "h1" | "p"; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Crumbs({ items }: { items: Pair[] }) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
      {items.map(([href, label], i) => (
        <span key={href} className="flex items-center gap-2">
          {i < items.length - 1 ? <Link href={href} className="hover:text-ink">{label}</Link> : <span className="font-medium text-ink" aria-current="page">{label}</span>}
          {i < items.length - 1 && <span aria-hidden>/</span>}
        </span>
      ))}
    </nav>
  );
}

export function AuditButtons({ light = false }: { light?: boolean }) {
  return (
    <div className={`mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${light ? "sm:justify-center" : ""}`}>
      <Link href={AUDIT_PATH} className={`btn ${light ? "btn-light" : "btn-primary"}`}>
        Get your free Google Maps audit <ArrowRight className="h-4 w-4" />
      </Link>
      <a href={growthSite.bookingUrl} className={`btn ${light ? "btn-outline-light" : "btn-ghost"}`}>Book a 15-minute call</a>
      <a href={`tel:${growthSite.phoneE164}`} className={`inline-flex items-center justify-center gap-2 px-2 py-3 font-semibold ${light ? "text-white hover:text-white/80" : "text-ink hover:text-primary"}`}>
        <Phone className="h-4 w-4" aria-hidden /> Call {growthSite.phoneDisplay}
      </a>
    </div>
  );
}

export function GrowthHero({ crumbs, eyebrow, h1, lede, trust = true, children, aside }: {
  crumbs: Pair[]; eyebrow: string; h1: string; lede: string; trust?: boolean; children?: ReactNode;
  /** Optional visual beside the text on large screens (below it on phones). */
  aside?: ReactNode;
}) {
  return (
    <section className="hero-wash relative overflow-hidden pt-36 md:pt-44">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="container-tt relative pb-14 md:pb-20">
        <Crumbs items={crumbs} />
        <div className={aside ? "grid items-center gap-14 lg:grid-cols-12 lg:gap-10" : ""}>
        <div className={aside ? "max-w-3xl lg:col-span-7" : "max-w-3xl"}>
          <span className="eyebrow">{eyebrow}</span>
          <InlineHtml as="h1" html={h1} className="display mt-6 text-ink" />
          <InlineHtml as="p" html={lede} className="lead mt-6" />
          {children ?? <AuditButtons />}
          {trust && (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              {["Done for you", "Month to month", "You talk to an owner, not a rep"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-success" />{t}</li>
              ))}
            </ul>
          )}
        </div>
        {aside && <div className="min-w-0 pb-4 lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** "At a glance" facts: short, self-contained statements that answer engines can quote as-is. */
export function Glance({ rows, heading = "At a glance" }: { rows: (readonly [string, ReactNode] | null)[]; heading?: string }) {
  return (
    <section className="border-y border-line bg-surface py-12">
      <div className="container-tt">
        <h2 className="text-xl font-bold text-ink">{heading}</h2>
        <dl className="glance mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {rows.filter((r): r is readonly [string, ReactNode] => Boolean(r)).map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{k}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CardGrid({ items, numbered = false, cols = 3 }: { items: Pair[]; numbered?: boolean; cols?: 2 | 3 }) {
  return (
    <div className={`mt-10 grid gap-5 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(([h, p], i) => (
        <div key={h} className="card p-7">
          {numbered && <span className="mb-4 grid h-9 w-9 place-items-center rounded-xl bg-primary-soft font-bold text-primary">{i + 1}</span>}
          <InlineHtml as="p" html={h} className="text-lg font-bold text-ink" />
          <InlineHtml as="p" html={p} className="mt-2.5 text-sm leading-relaxed text-ink-soft" />
        </div>
      ))}
    </div>
  );
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`display-2 text-ink ${eyebrow ? "mt-5" : ""}`}>{title}</h2>
      {intro && <InlineHtml as="p" html={intro} className="lead mt-4" />}
    </div>
  );
}

/**
 * `compact` drops the topic row and SVG icons. The /guides hub lists hundreds of guides under
 * per-topic headings, where the icon and topic label repeat on every card; the SVGs alone were
 * ~0.9MB of HTML + RSC payload on that one page.
 */
export function GuideCards({ list, compact = false }: { list: Guide[]; compact?: boolean }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {list.map((g) => {
        if (compact) {
          return (
            <Link key={g.slug} href={g.path} className="card card-hover group flex h-full flex-col p-6">
              <InlineHtml as="p" html={g.h1} className="text-lg font-bold text-ink" />
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{g.description}</p>
              <span className="mt-5 flex justify-between gap-3 text-sm font-semibold text-primary">
                Read the guide →<span className="text-xs font-medium text-muted">{g.readMinutes} min</span>
              </span>
            </Link>
          );
        }
        const Icon = topicIcon(g.topics[0]);
        return (
          <Link key={g.slug} href={g.path} className="card card-hover group relative flex h-full flex-col overflow-hidden p-6">
            <span aria-hidden className="tt-band absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] transition-transform duration-300 group-hover:scale-x-100" />
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-ink">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{topics[g.topics[0]]?.name}</span>
            </span>
            <InlineHtml as="p" html={g.h1} className="mt-3 text-lg font-bold text-ink" />
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{g.description}</p>
            <span className="mt-5 flex items-center justify-between gap-3 text-sm font-semibold text-primary">
              <span className="inline-flex items-center gap-1">Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              <span className="text-xs font-medium text-muted">{g.readMinutes} min</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function TradeChips({ except }: { except?: string }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {trades.filter((t) => t.path !== except).map((t) => (
        <li key={t.slug}>
          <Link href={t.path} className="inline-block rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:border-primary hover:text-ink">
            {t.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AuditBand({
  title = "See exactly why competitors get the call",
  text = "We'll pull your Google Maps rankings, reviews and profile against the top competitors in your area, then walk you through it on a short call, owner to owner. Free, and you keep the report.",
}: { title?: string; text?: string }) {
  return (
    <section className="section">
      <div className="container-tt">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-7 py-14 text-center md:px-16 md:py-20">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <div className="mb-5 flex justify-center gap-1 text-star" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
            <h2 className="display-2 text-white">{plain(title)}</h2>
            <p className="lead mt-4 text-white/70">{text}</p>
            <div className="flex justify-center"><AuditButtons light /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faq, heading = "Questions owners ask us" }: { faq: Pair[]; heading?: string }) {
  return (
    <section className="section bg-surface">
      <div className="container-tt grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="display-2 mt-5 text-ink">{heading}</h2>
        </div>
        <div className="lg:col-span-8"><Accordion items={faq.map(([q, a]) => ({ q: plain(q), a: plain(a) }))} /></div>
      </div>
    </section>
  );
}

export const faqSchemaItems = (faq: Pair[]) => faq.map(([q, a]) => ({ question: plain(q), answer: plain(a) }));

/** The explainer video (click-to-play facade) with its VideoObject schema. Use once per page. */
export function VideoSection({
  eyebrow = "Watch first",
  title = "How we get home-service businesses chosen on Google, and what it costs",
  intro = "A 6-minute walkthrough from the owner: reviews, one inbox for calls and texts, missed-call text-back, staying active online, what's in your free audit and pricing.",
  surface = false,
}: { eyebrow?: string; title?: string; intro?: string; surface?: boolean }) {
  return (
    <section className={`section ${surface ? "bg-surface" : ""}`} data-analytics-section="vsl">
      <JsonLd data={vslSchema()} />
      <div className="container-tt grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-2 mt-5 text-ink">{title}</h2>
          <p className="lead mt-4">{intro}</p>
          <AuditButtons />
        </div>
        <div className="min-w-0 lg:col-span-7"><VideoPlayer /></div>
      </div>
    </section>
  );
}

/** Done-for-you bridge on the software pages (industries, integrations, alternatives, features): the free audit
 *  plus the matching done-for-you page, so no software page is a dead end for owners who'd rather not DIY. */
export function DoneForYouBand({ tradePath, label }: { tradePath?: string; label?: string }) {
  return (
    <section className="section pt-0" data-analytics-section="done_for_you_bridge">
      <div className="container-tt">
        <div className="card grid gap-8 p-7 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow">Rather we run it for you?</span>
            <h2 className="mt-4 text-2xl font-bold text-ink md:text-3xl">Software, or a team that does the marketing for you</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              TableTurnerr is also a done-for-you marketing agency for home-service businesses. We run your Google Business
              Profile, review generation, local SEO, website and missed-call text-back on our own software, month to month.
              Start with a free Google Maps audit to see where you stand against the top competitors near you.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {tradePath && <li><Link href={tradePath} className="text-primary hover:underline">{label ?? "Marketing plan for your trade"}</Link></li>}
              <li><Link href="/services" className="text-primary hover:underline">Done-for-you services</Link></li>
              <li><Link href="/results/presidential-roofing" className="text-primary hover:underline">Client result: 27 to 43 reviews in 20 days</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-5"><AuditButtons /></div>
        </div>
      </div>
    </section>
  );
}

/** End-of-page next steps so no page is a dead end. */
export function NextSteps({ items }: { items: Link3[] }) {
  return (
    <section className="section bg-surface" data-analytics-section="next_steps">
      <div className="container-tt">
        <SectionHead title="Where to go next" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map(([href, h, p]) => (
            <Link key={href} href={href} className="card card-hover group flex h-full flex-col p-6">
              <span className="text-lg font-bold text-ink">{h}</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p}</span>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Go <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Now at 62 reviews and 4.8 stars (January 1, 2027)." from results.mjs. */
const now = (slug: keyof typeof googleNow) => `Now at ${googleNow[slug].reviews} reviews and ${googleNow[slug].rating} stars (${googleNow[slug].checked}).`;

/** Owner-confirmed case studies by trade slug (OWNER-FACTS.md). Only real results; add a trade only with a real client. */
const TRADE_PROOF: Record<string, { href: string; who: string; where: string; result: string; detail: string }> = {
  hvac: {
    href: "/results/cooling-comfort-google-reviews", who: "Cooling Comfort Inc.", where: "HVAC company · Inglewood, CA",
    result: "30 Google reviews in 25 days",
    detail: `Their newly verified Google profile got 30 reviews in 25 days, from a list of fewer than 100 past customers. Every request went to their Google review page. ${now("cooling-comfort")}`,
  },
  roofing: {
    href: "/results/presidential-roofing", who: "Presidential Roofing", where: "Roofing contractor · Syracuse, UT",
    result: "27 to 43 Google reviews in 20 days",
    detail: `Review requests to past customers and after every finished job, all sent to their Google review page. ${now("presidential-roofing")}`,
  },
};

/** Named clients in trades without a case study: what we do for them, with no result claimed. */
const TRADE_CLIENT: Record<string, { who: string; where: string; detail: string }> = {
  plumbing: {
    who: "Waterheaters Plus Plumbing", where: "Fallbrook, CA",
    detail: "We run their website, with pages for the services they offer and the towns they cover, along with their CRM and marketing automations.",
  },
};

function TradeClientCard({ trade, tradeName }: { trade: string; tradeName?: string }) {
  const c = TRADE_CLIENT[trade];
  if (!c) return null;
  return (
    <section className="section pt-0" data-analytics-section="trade_client">
      <div className="container-tt">
        <Link href="/results#clients" className="card card-hover group grid gap-4 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <span>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{tradeName ? `A ${tradeName} client` : "One of our clients"} · {c.where}</span>
            <span className="mt-2 block text-xl font-bold text-ink">{c.who}</span>
            <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{c.detail}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">See our clients <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </div>
    </section>
  );
}

/** Real review results from other home-service clients, for trades without their own case study yet. */
function HomeServiceProof() {
  const items = [TRADE_PROOF.hvac, TRADE_PROOF.roofing];
  return (
    <section className="section pt-0" data-analytics-section="trade_proof">
      <div className="container-tt">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Real results from our home-service clients</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {items.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{p.where}</span>
              <span className="mt-2 block text-xl font-bold text-ink">{p.who}: {p.result}</span>
              <span className="mt-2 block flex-1 text-sm leading-relaxed text-ink-soft">{p.detail}</span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * A real client result for this trade, if we have one. Trades without a case study render nothing, or, with
 * `fallback`, the review results from our other home-service clients (clearly labelled as other trades).
 */
export function TradeProof({ trade, tradeName, fallback }: { trade: string; tradeName?: string; fallback?: boolean }) {
  const p = TRADE_PROOF[trade];
  if (!p) return <><TradeClientCard trade={trade} tradeName={tradeName} />{fallback && <HomeServiceProof />}</>;
  return (
    <section className="section pt-0" data-analytics-section="trade_proof">
      <div className="container-tt">
        <Link href={p.href} className="card card-hover group grid gap-4 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <span>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Real result{tradeName ? ` from a ${tradeName} client` : ""} · {p.where}</span>
            <span className="mt-2 block text-xl font-bold text-ink">{p.who}: {p.result}</span>
            <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{p.detail}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </div>
    </section>
  );
}

/** Named clients (see app/lib/growth/clients.ts), with an optional line tying them to the page's city. */
export function ClientProof({ clients, title, intro }: { clients: Client[]; title: string; intro?: string }) {
  return (
    <section className="section" data-analytics-section="client_proof">
      <div className="container-tt">
        <SectionHead eyebrow="Who we work with" title={title} intro={intro} />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {clients.map((c) => (
            <div key={c.name} className="card flex flex-col p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{c.type} · {c.city}, {c.state}</span>
              <span className="mt-2 text-lg font-bold text-ink">{c.name}</span>
              {c.fact && <span className="mt-1 font-semibold text-primary">{c.fact}</span>}
              <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{c.whatWeDo}</span>
              <a href={c.url} target="_blank" rel="noopener" className="mt-4 text-sm font-semibold text-primary hover:underline">Visit their site</a>
            </div>
          ))}
          <Link href="/results/presidential-roofing" className="card card-hover group flex flex-col p-6">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Roofing contractor · Syracuse, UT</span>
            <span className="mt-2 text-lg font-bold text-ink">Presidential Roofing</span>
            <span className="mt-1 font-semibold text-primary">27 to 43 Google reviews in 20 days</span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">Review requests to past customers and after every job.</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** "Try the free tool" strip on service and guide pages that have a matching calculator or template (tools.ts RELATED). */
export function ToolCallout({ items }: { items: Tool[] }) {
  if (!items.length) return null;
  return (
    <section className="pb-4 pt-12" data-analytics-section="tool_callout">
      <div className="container-tt">
        <div className={`grid gap-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((t) => (
            <Link key={t.slug} href={t.path} className="card card-hover group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Free tool</span>
                <span className="mt-1.5 block text-lg font-bold text-ink">{t.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{t.card}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">Open it <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
