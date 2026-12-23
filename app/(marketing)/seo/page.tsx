// /seo: the SEO + AEO hub, and the site's most visited page. Rebuilt 2026-12-04 (owner): teach what actually ranks a
// local business (the website is one piece: the Google profile, reviews, social posting and listings matter as much or
// more), show proof from client sites we built, and compare the ways to get it done. Hands off to the detail pages
// (/services/local-seo, /services/ai-search-optimization, /services/google-business-profile, ...).
//
// Facts:
// - Ranking factor weights: Whitespark's 2026 Local Search Ranking Factors survey (published Nov 2025), grouped weights
//   as summarized by BrightLocal (read 2026-12-04): map pack GBP 32, reviews 20, on-page 15, behavioral 9, links 8,
//   citations 6, personalization 6, social 4. AI visibility: on-page 24, reviews 16, citations 13, links 13, GBP 12.
// - Client sites: page counts, town/service pages and schema types read from each live site's sitemap and home page
//   HTML on 2026-12-04; screenshots taken the same day (public/images/seo-proof). Only sites we built are listed.
// - Our own numbers: Google Search Console, Nov 30-Dec 3 2026 (1,000+ queries).
import { ClientLogoStrip } from "@/app/components/growth/Proof";
import { BookCallBand } from "@/app/components/growth/ContactCtas";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Check, Globe2, Link2, MapPin, Megaphone, Minus, Search, Star } from "lucide-react";
import JsonLd from "@/app/components/site/JsonLd";
import { AuditBand, FaqSection, Glance, GrowthHero, GuideCards, NextSteps, SectionHead, faqSchemaItems } from "@/app/components/growth/Growth";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/app/lib/schema";
import { AUDIT_PATH, guidesInTopic, results, type Pair } from "@/app/lib/growth";
import { PLANS_LIST, PRICE_TEXT, TERMS_LINE, priceOf } from "@/app/lib/pricing";

const base = "https://www.tableturnerr.com";
const description =
  "SEO and AEO for home-service businesses: what really ranks you on Google Maps, in search and in AI answers, and the profile, reviews, website and posts behind it.";

export const metadata: Metadata = {
  title: "SEO & AEO for Home-Service Businesses",
  description,
  alternates: { canonical: `${base}/seo` },
  openGraph: { title: "SEO & AEO Services for Home-Service Businesses", description, url: `${base}/seo` },
};

const SOURCE = "https://www.brightlocal.com/learn/key-ranking-factors-for-local-seo/";

/** Grouped Google Maps (local pack) ranking factors, Whitespark 2026 via BrightLocal. */
const FACTORS: { t: string; v: number; d: string; site?: boolean }[] = [
  { t: "Google Business Profile", v: 32, d: "Categories, services, photos, hours, posts" },
  { t: "Reviews", v: 20, d: "How many, how recent, how detailed, and your replies" },
  { t: "Your website", v: 15, d: "Service and town pages, titles, content, schema", site: true },
  { t: "Behavior", v: 9, d: "Clicks, calls and direction requests from searchers" },
  { t: "Links", v: 8, d: "Other websites linking to yours", site: true },
  { t: "Citations", v: 6, d: "Your name, address and phone on directories" },
  { t: "Personalization", v: 6, d: "Who is searching, and from where" },
  { t: "Social", v: 4, d: "Activity on Instagram, Facebook and other platforms" },
];

const PIECES = [
  { icon: MapPin, t: "Google Business Profile", why: "The biggest single factor for the map. Google reads your categories, services, service areas, photos and how often you post.", we: "We set it up properly and post to it every week.", href: "/services/google-business-profile" },
  { icon: Star, t: "Reviews", why: "How many you have, how recent they are, how much detail customers write, and whether you reply. A steady flow beats a burst.", we: "We ask every customer for a Google review after every job, and reply to every review.", href: "/services/review-generation" },
  { icon: Globe2, t: "Your website", why: "It decides Google's regular results and feeds AI answers: one page for each service and town, fast on a phone, with your business details marked up for search engines.", we: "We build it, host it and add new service-and-town pages.", href: "/services/contractor-websites" },
  { icon: Megaphone, t: "Instagram and Facebook posts", why: "A small direct factor, but posts show homeowners you're active before they call, give Google and AI tools fresh photos and mentions of your name, and send people back to search for you by name.", we: "We post your jobs, before-and-afters and seasonal tips for you.", href: "/services/social-media-posting" },
  { icon: Link2, t: "Listings and citations", why: "The same name, address and phone on Apple Maps, Bing, Yelp, Nextdoor and the directories AI tools read. Mismatches make Google and AI assistants less sure about you.", we: "We clean them up and keep them consistent.", href: "/services/local-seo" },
  { icon: Bot, t: "AI answers (AEO)", why: "ChatGPT, Gemini and Google AI Mode draw on your website, reviews and listings. In the same survey, website content, reviews and citations led the AI visibility factors.", we: "We write answer-first pages and check every month whether assistants name you.", href: "/services/ai-search-optimization" },
];

const PLACES = [
  { icon: MapPin, t: "The Google map pack", d: "The three businesses under the map. Driven by your Google Business Profile, reviews and distance. Where most local calls start.", href: "/services/google-business-profile", cta: "Google Business Profile" },
  { icon: Search, t: "Google's regular results", d: "The links below the map. Driven by your website: a page for each service and town, fast on a phone, with real proof.", href: "/services/local-seo", cta: "Local SEO" },
  { icon: Bot, t: "AI answers", d: "ChatGPT, Google AI Mode and Overviews, Gemini, Perplexity and Copilot. They name two or three businesses and say why. AEO is how you become one of them.", href: "/services/ai-search-optimization", cta: "AI search (AEO)" },
];

/** Client websites we built, with what's built into each (read from the live sites on 2026-12-04). */
const SITES = [
  { name: "Advanced Home Repairs", trade: "Handyman", place: "Inglewood, CA", url: "https://advancedhomerepairsllc.com/", img: "/images/seo-proof/advanced.webp", stats: [["35", "pages"], ["14", "town pages"], ["11", "service pages"]], built: ["Business details, hours and rating marked up", "FAQ answers marked up for Google and AI", "A page for every nearby town"] },
  { name: "Cooling Comfort Inc.", trade: "HVAC", place: "Inglewood, CA", url: "https://coolingcomforthvac.com/", img: "/images/seo-proof/cooling-comfort.webp", stats: [["24", "pages"], ["8", "town pages"], ["8", "service pages"]], built: ["Each service marked up as a service with an offer", "FAQ answers marked up for Google and AI", "Google profile verified 3 days after one call with us"] },
  { name: "Epermar Solar & Electrical", trade: "Electrician", place: "Woodbridge, VA", url: "https://epermarelectricalandsolar.com/", img: "/images/seo-proof/epermar.webp", stats: [["27", "pages"], ["17", "service pages"], ["1", "home town page"]], built: ["Marked up as an Electrician, with opening hours", "FAQ answers marked up for Google and AI", "Separate pages for repairs, panels, solar and batteries"] },
  { name: "Nalu Window Cleaning", trade: "Window cleaning", place: "Hilo, HI", url: "https://naluwindows.com/", img: "/images/seo-proof/nalu.webp", stats: [["1", "page"], ["9", "areas marked up"], ["4", "services marked up"]], built: ["A one-page site built for phones", "Business, services, hours and rating marked up", "Nine Big Island areas listed for Google"] },
  { name: "Sunshine & Pineapple", trade: "Café", place: "Honolulu, HI", url: "https://sunshineandpineapplecafe.com/", img: "/images/seo-proof/sunshine.webp", stats: [["21", "pages"], ["10", "neighborhood pages"], ["4", "dish pages"]], built: ["Marked up as a restaurant, with hours and location", "FAQ answers marked up for Google and AI", "A page for each nearby neighborhood"] },
];

type Cell = string | true | false;
const WAYS: { k: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { k: "Google Business Profile", cells: ["If you find the time", "Usually not included", false, "Set up, then posted to every week"] },
  { k: "Google reviews", cells: ["When you remember to ask", "Rarely included", "Reviews stay on their site", "A request after every job, replies to every review"] },
  { k: "Website pages", cells: ["Hard to keep adding", "Built, then little changes after launch", "No site of your own", "New service-and-town pages added"] },
  { k: "Instagram and Facebook", cells: ["Hard to keep up", "Often an extra", false, true] },
  { k: "AI answers (AEO)", cells: [false, "Rarely", "Their brand gets named, not yours", "Checked every month"] },
  { k: "Calls answered and followed up", cells: ["Between jobs", false, "Leads often go to several pros", "Missed-call text-back and a CRM"] },
  { k: "What it builds", cells: ["Your name, slowly", "A website", "Their marketplace", "Your name on Google and in AI answers"] },
];
const WAY_HEADS = ["Doing it yourself", "A website-only agency", "Lead sites (Angi, Thumbtack)", "A done-for-you local program"];

const faq: Pair[] = [
  ["Will a new website get me to the top of Google Maps?", `Usually not on its own. In Whitespark's 2026 survey of local SEO experts, website signals were about 15% of what decides map rankings, and links another 8%. Your Google Business Profile (32%) and reviews (20%) counted for more. A good website matters most for Google's regular results and for AI answers, and it works best next to an active profile and a steady flow of reviews.`],
  ["Does posting on Instagram and Facebook help SEO?", "A little directly, more indirectly. Social activity was rated about 4% of map rankings. But regular posts show homeowners you're active and real, give Google and AI tools fresh photos and mentions of your name, and lead people to search for you by name, which feeds the behavior signals Google watches."],
  ["What is the difference between SEO and AEO?", "SEO gets your website and Google profile to rank in Google. AEO (answer engine optimization) gets your business named inside AI answers from ChatGPT, Google AI Mode, Gemini, Perplexity and Copilot. The foundation is shared: reviews, a strong profile, clear pages and consistent listings."],
  ["Do I need both?", "For most home-service businesses, yes. Google still sends most local calls, but more homeowners now ask an AI assistant first. The same work (reviews, a strong profile, clear pages, consistent listings) helps both, so doing them together costs less than doing them apart."],
  ["How much do SEO and AEO cost?", `SEO and AI search optimization are in every plan, from ${priceOf("jobs")} a month on Get More Jobs (the setup) to ${priceOf("growth")} on Growth (every service page optimized) and ${priceOf("partner")} on Growth Partner (new town pages every month, plus a monthly check of what ChatGPT and Google AI say about you). Market Leader (${priceOf("leader")}) covers every location. ${TERMS_LINE}`],
  ["How long until I see results?", "Profile, review and listing fixes can move things in weeks. New pages usually take 2 to 4 months to rank, and AI assistants pick up changes on their own schedule, so expect a few months for steady mentions."],
  ["Can you guarantee rankings or ChatGPT mentions?", "No. Nobody controls Google's rankings or what an AI assistant says. We commit to the work, show you exactly what we did and report the results every month."],
];

function CellView({ c }: { c: Cell }) {
  if (c === true) return <span className="inline-flex items-center gap-1.5 font-semibold text-success"><Check className="h-4 w-4" aria-hidden /> Included</span>;
  if (c === false) return <span className="inline-flex items-center gap-1.5 text-muted"><Minus className="h-4 w-4" aria-hidden /> No</span>;
  return <>{c}</>;
}

export default function Page() {
  const guides = guidesInTopic("seo").slice(0, 6);
  const r = results[0];
  const max = FACTORS[0].v;
  return (
    <>
      <JsonLd
        data={[
          generateServiceSchema({ name: "SEO and AEO for home-service businesses", description, url: `${base}/seo` }),
          generateFAQSchema(faqSchemaItems(faq)),
          generateBreadcrumbSchema([{ name: "Home", url: base }, { name: "SEO & AEO", url: `${base}/seo` }]),
        ]}
      />
      <GrowthHero
        crumbs={[["/", "Home"], ["/seo", "SEO & AEO"]]}
        eyebrow="SEO & AEO"
        h1="Get found on Google and recommended by AI"
        lede="Ranking isn't a website project. Google ranks a local business on its Google profile, its reviews, its website and the signals people leave when they find it. Here's how each piece works, with proof from sites we built, and how we run all of them together."
      />
      <Glance
        rows={[
          ["What it is", "Local SEO (Google Maps and search) plus answer engine optimization (AEO) for AI assistants, run as one program for home-service businesses."],
          ["What's included", "Google Business Profile, review requests and replies, service and town pages, Instagram and Facebook posting, listings and citations, schema and a monthly AI visibility check."],
          ["What it costs", <span key="p">In every plan, from {PRICE_TEXT.from}. See <Link href="/pricing" className="font-semibold text-primary">pricing</Link>.</span>],
          ["Terms", "Month to month. Starts with a free Google Maps audit that also checks whether AI assistants recommend you."],
        ]}
      />
      <ClientLogoStrip />

      <section className="section" id="what-ranks-you">
        <div className="container-tt grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="What actually ranks you" title="Your website is about a quarter of it" />
            <p className="lead mt-4">Every year Whitespark asks local SEO experts what decides who shows up in the Google map pack. In the 2026 survey, your Google Business Profile and your reviews made up more than half. Your website&apos;s own signals and the links pointing to it came to about 23%.</p>
            <p className="mt-4 text-ink-soft">That&apos;s why a new website on its own rarely moves you up the map, and why a business with a plain site, an active profile and a steady stream of reviews often outranks one with a beautiful site and nothing else. The website still matters: it carries Google&apos;s regular results and feeds AI answers. It just isn&apos;t the whole job.</p>
          </div>
          <figure className="card p-5 sm:p-7 lg:col-span-7">
            <figcaption className="text-sm font-semibold text-ink">What decides Google map pack rankings</figcaption>
            <ul className="mt-5 grid gap-3.5">
              {FACTORS.map((f) => (
                <li key={f.t}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold text-ink">{f.t}</span>
                    <span className="tabular-nums font-bold text-ink">{f.v}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-line" aria-hidden>
                    <div className={`h-full rounded-full ${f.site ? "bg-star" : "bg-primary"}`} style={{ width: `${(f.v / max) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted">{f.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-xs text-ink-soft">
              <span className="inline-block h-2.5 w-5 rounded-full bg-star" aria-hidden /> Website signals (15% + 8% links)
            </p>
            <p className="mt-2 text-xs text-muted">
              Source: Whitespark 2026 Local Search Ranking Factors, grouped weights as summarized by{" "}
              <a href={SOURCE} target="_blank" rel="noopener" className="underline">BrightLocal</a>. Expert survey, not Google data.
            </p>
          </figure>
        </div>
      </section>

      <section className="section bg-surface" id="six-pieces">
        <div className="container-tt">
          <SectionHead eyebrow="The full picture" title="Six pieces of local SEO, and what each one does" intro="Most companies sell one piece. Rankings come from all six working at once, which is why we run them together." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PIECES.map((p) => (
              <div key={p.t} className="card flex flex-col p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><p.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-lg font-bold text-ink">{p.t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.why}</p>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-bg px-3.5 py-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {p.we}
                </p>
                <Link href={p.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Learn more <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="proof">
        <div className="container-tt">
          <SectionHead eyebrow="Proof" title="Websites we built, and the SEO inside them" intro="A good local website is mostly invisible work: a page for each service and town, business details marked up so Google and AI tools can read them, and answers to the questions customers ask. Here's what's inside a few we built, read from the live sites in December 2026." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SITES.map((s) => (
              <article key={s.name} className="card flex flex-col overflow-hidden">
                <a href={s.url} target="_blank" rel="noopener" className="group relative block border-b border-line bg-bg" aria-label={`${s.name} website (opens in a new tab)`}>
                  <Image src={s.img} alt={`${s.name} home page`} width={1200} height={750} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{s.trade} · {s.place}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-ink">{s.name}</h3>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                    {s.stats.map(([v, l]) => (
                      <div key={l} className="rounded-xl bg-surface px-2 py-2.5">
                        <dd className="font-display text-xl font-bold text-ink">{v}</dd>
                        <dt className="text-[11px] leading-tight text-ink-soft">{l}</dt>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-4 grid flex-1 gap-1.5 text-sm text-ink-soft">
                    {s.built.map((b) => <li key={b} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {b}</li>)}
                  </ul>
                  <a href={s.url} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Visit the site <ArrowUpRight className="h-4 w-4" /></a>
                </div>
              </article>
            ))}
            <article className="card flex flex-col justify-between bg-night p-7 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Our own site</p>
                <h3 className="mt-1.5 text-lg font-bold">tableturnerr.com, built the same way</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">More than 800 answer-first guides, tools and trade pages. In four days at the start of December 2026, Google showed it for more than 1,000 different searches, with page-one spots for questions like &quot;best review management software for contractors 2026&quot;.</p>
              </div>
              <Link href="/guides" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">Browse the guides <ArrowRight className="h-4 w-4" /></Link>
            </article>
          </div>
          {r && (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Link href={r.path} className="card card-hover group flex items-center gap-5 p-6">
                <span className="font-display text-3xl font-bold text-ink">{r.reviewsBefore} → {r.reviewsAfter}</span>
                <span className="text-sm text-ink-soft"><strong className="text-ink">{r.client}</strong>, {r.trade.toLowerCase()} in {r.location}: Google reviews in {r.days} days, the second-biggest map factor. <span className="font-semibold text-primary">Read the case study</span></span>
              </Link>
              <div className="card flex items-center gap-5 p-6">
                <span className="font-display text-3xl font-bold text-ink">3 days</span>
                <span className="text-sm text-ink-soft"><strong className="text-ink">Cooling Comfort Inc.</strong>, HVAC in Inglewood, CA: a Google profile stuck unverified for months, verified 3 days after one free call with us.</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-surface" id="where">
        <div className="container-tt">
          <SectionHead eyebrow="Where homeowners look" title="Three places to show up, one program" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PLACES.map((p) => (
              <Link key={p.t} href={p.href} className="card card-hover group flex flex-col p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary"><p.icon className="h-5 w-5" aria-hidden /></span>
                <span className="mt-5 text-lg font-bold text-ink">{p.t}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.d}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">{p.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="compare">
        <div className="container-tt">
          <SectionHead eyebrow="Compare" title="Four ways to get local SEO done" intro="Each one can work. The difference is how many of the six pieces it covers, and whose name it builds." />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-bg">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-ink">
                  <th className="p-4 font-semibold"><span className="sr-only">Piece</span></th>
                  {WAY_HEADS.map((h, i) => (
                    <th key={h} className={`p-4 font-semibold ${i === 3 ? "bg-primary-soft text-primary" : ""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WAYS.map((w) => (
                  <tr key={w.k} className="border-b border-line align-top last:border-0">
                    <th scope="row" className="p-4 font-semibold text-ink">{w.k}</th>
                    {w.cells.map((c, i) => (
                      <td key={i} className={`p-4 ${i === 3 ? "bg-primary-soft/40 text-ink" : "text-ink-soft"}`}><CellView c={c} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-ink-soft">
            Doing it yourself is the cheapest way if you have the hours. Most owners don&apos;t, which is the gap a done-for-you program fills. More on the trade-offs in{" "}
            <Link href="/guides/contractor-seo-cost" className="font-semibold text-primary">what contractor SEO costs</Link> and{" "}
            <Link href="/guides/home-service-marketing-companies-compared" className="font-semibold text-primary">home services marketing agencies compared</Link>.
          </p>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-tt">
          <SectionHead title="SEO vs AEO" intro="Different places, same foundation. That's why we run them together." />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-bg">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-ink">
                  <th className="p-4 font-semibold"><span className="sr-only">Topic</span></th>
                  <th className="p-4 font-semibold">SEO</th>
                  <th className="p-4 font-semibold">AEO</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Goal", "Rank your pages and profile on Google", "Get your business named inside AI answers"],
                  ["Where it shows", "Google Maps and Google search results", "ChatGPT, Google AI Mode and Overviews, Gemini, Perplexity, Copilot"],
                  ["What moves it", "Google Business Profile, reviews, service and town pages, technical fixes, citations", "Website content, detailed reviews, consistent listings, links and mentions on other sites, schema"],
                  ["How we measure it", "Calls, form fills and rankings across your service area", "Whether each assistant names you for your trade and town, checked every month"],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-b border-line align-top last:border-0">
                    <th scope="row" className="p-4 font-semibold text-ink">{k}</th>
                    <td className="p-4 text-ink-soft">{a}</td>
                    <td className="p-4 text-ink-soft">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/services/local-seo" className="btn btn-ghost">Local SEO in detail</Link>
            <Link href="/services/ai-search-optimization" className="btn btn-ghost">AEO in detail</Link>
            <Link href={AUDIT_PATH} className="btn btn-primary">Check where you show up <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="section">
          <div className="container-tt">
            <SectionHead eyebrow="Guides" title="SEO and AI search, in plain English" />
            <GuideCards list={guides} />
          </div>
        </section>
      )}
      <BookCallBand title="Want to know which pieces you're missing? Book 15 minutes" />
      <FaqSection faq={faq} />
      <AuditBand title="See if Google and ChatGPT recommend you" text="Your free audit shows where you rank on Google Maps across your service area, your top competitors, and whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity name you. Free, and you keep the report." />
      <NextSteps
        items={[
          ["/guides/how-to-get-recommended-by-chatgpt", "Get recommended by ChatGPT", "Where each AI assistant looks, and the 10-step checklist we use."],
          ["/guides/contractor-seo-cost", "What contractor SEO costs", "Typical prices, what you should get and the red flags."],
          ["/pricing", "Pricing", `Four plans, matched to your size: ${PLANS_LIST} a month.`],
        ]}
      />
    </>
  );
}
