import { BookCallBand } from "@/app/components/growth/ContactCtas";
import { softLower } from "@/app/lib/text";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toolsForPage } from "@/app/lib/growth/tools";
import JsonLd from "@/app/components/site/JsonLd";
import OfferCard from "@/app/components/growth/OfferCard";
import TopicScene from "@/app/components/visuals/TopicScene";
import GuideRoadmap from "@/app/components/visuals/GuideRoadmap";
import { ServiceExplainer, guideExplainerService } from "@/app/components/visuals/Explainers";
import { AuditPreview, MapPackShare, RankLevers } from "@/app/components/visuals/RankVisuals";
import { DemoCallCard, DemoCallFloat } from "@/app/components/visuals/DemoCall";
import { DEMO_PHONE_DISPLAY, DEMO_PHONE_E164 } from "@/app/lib/pricing";
import type { TopicKey } from "@/app/components/visuals/icons";
import { AuditBand, Crumbs, FaqSection, ToolCallout, GuideCards, Html, InlineHtml, SectionHead, TradeChips, faqSchemaItems } from "@/app/components/growth/Growth";
import { EndContactOptions, ServicePlug, TopContactOptions, plugFor, splitForPlug } from "@/app/components/growth/GuidePlugs";
import { generateArticleSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/app/lib/schema";
import { getGuide, guides, plain, relatedGuides, services, slugify, topics, tradeForGuide, withToc } from "@/app/lib/growth";

const base = "https://www.tableturnerr.com";
// Guides about AI answering get the live demo line (the lead magnet) as the hero visual plus the floating call button.
// Other guides that mention the demo line in their text get the floating button only.
const AI_ANSWERING_EXTRA = new Set(["speed-to-lead-home-services"]);
const isAiAnsweringGuide = (slug: string) => /ai-receptionist|answering-service/.test(slug) || AI_ANSWERING_EXTRA.has(slug);
const mentionsDemoLine = (html: string) => html.includes(DEMO_PHONE_E164) || html.includes(DEMO_PHONE_DISPLAY);
// Guides about showing up on Google Maps get the map-pack stat, the ranking levers and the audit example.
const isRankGuide = (slug: string, topics: string[]) => topics[0] === "maps" || /rank|google-maps|map-pack/.test(slug);
const sellsAudit = (topics: string[]) => topics.some((t) => t === "maps" || t === "seo" || t === "trades");
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// Only the slugs built at deploy time exist; anything else is a real 404, not a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const updated = g.article.updated ?? g.article.date;
  return {
    // Guide titles are already 50-60 characters; the root "| TableTurnerr" template would push them past what Google shows.
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: `${base}${g.path}` },
    openGraph: { title: g.title, description: g.description, url: `${base}${g.path}`, type: "article", publishedTime: g.article.date, modifiedTime: updated },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const { html, toc } = withToc(g.content);
  const primary = topics[g.topics[0]];
  const updated = g.article.updated ?? g.article.date;
  const pillarLabel = primary.pillar === "/marketing" ? "marketing plans by trade" : services.find((s) => s.path === primary.pillar)?.short ?? "our services";
  const related = relatedGuides(g);
  const [firstHalf, secondHalf] = splitForPlug(html);
  const plug = plugFor(g.slug, g.topics);
  const explainer = guideExplainerService(g.slug, g.topics);
  const trade = tradeForGuide(g.slug);
  const query = trade?.searches[0];
  const crumbLabel = plain(g.h1).split(":")[0].replace(/\?$/, "");

  return (
    <>
      <JsonLd
        data={[
          { ...generateArticleSchema({ title: plain(g.title), description: g.description, url: `${base}${g.path}`, datePublished: g.article.date, dateModified: updated }), wordCount: plain(html).split(" ").length },
          generateFAQSchema(faqSchemaItems(g.faq)),
          generateBreadcrumbSchema([
            { name: "Home", url: base },
            { name: "Guides", url: `${base}/guides` },
            { name: crumbLabel, url: `${base}${g.path}` },
          ]),
        ]}
      />
      <article>
        <section className="hero-wash relative overflow-hidden pt-36 md:pt-44">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
          <div className="container-tt relative pb-10">
            <Crumbs items={[["/", "Home"], ["/guides", "Guides"], [g.path, crumbLabel]]} />
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="max-w-3xl lg:col-span-7">
                <Link href={`/guides#${slugify(primary.name)}`} className="eyebrow">{g.eyebrow ?? primary.name}</Link>
                <InlineHtml as="h1" html={g.h1} className="display mt-6 text-ink" />
                <InlineHtml as="p" html={g.lede} className="lead mt-6" />
                <p className="mt-6 text-sm text-muted">
                  By the <Link href="/about" className="font-semibold text-primary">TableTurnerr team</Link> · <time dateTime={updated}>Updated {fmt(updated)}</time> · {g.readMinutes} min read
                </p>
                <TopContactOptions />
              </div>
              <div className="min-w-0 lg:col-span-5">
                {isAiAnsweringGuide(g.slug) ? <DemoCallCard /> : <TopicScene topic={g.topics[0] as TopicKey} title={crumbLabel} />}
              </div>
            </div>
          </div>
        </section>
        <section className="pb-16">
          <div className="container-tt max-w-3xl">
            {toc.length >= 4 && <GuideRoadmap toc={toc} minutes={g.readMinutes} />}
            {!isAiAnsweringGuide(g.slug) && <OfferCard path={g.path} />}
            <Html html={firstHalf} />
            <ServicePlug plug={plug} />
            {secondHalf && <Html html={secondHalf} />}
            <EndContactOptions />
            <p className="mt-10 text-sm text-muted">
              Part of our guides on <Link href={`/guides#${slugify(primary.name)}`} className="font-semibold text-primary">{softLower(primary.name)}</Link>. Want it done for you? See <Link href={primary.pillar} className="font-semibold text-primary">{pillarLabel}</Link>.
            </p>
          </div>
        </section>
      </article>
      {isRankGuide(g.slug, g.topics) ? (
        <>
          <section className="section pt-0 md:pt-0"><div className="container-tt"><MapPackShare query={query} /></div></section>
          <section className="section bg-surface"><div className="container-tt"><RankLevers trade={trade?.plural} /></div></section>
        </>
      ) : explainer && !isAiAnsweringGuide(g.slug) ? (
        <ServiceExplainer service={explainer} trade={trade?.slug} className="pt-0 md:pt-0" />
      ) : null}
      {(isAiAnsweringGuide(g.slug) || mentionsDemoLine(g.content)) && <DemoCallFloat />}
      <ToolCallout items={toolsForPage(g.path)} />
      <BookCallBand title={g.ctaTitle} />
      <FaqSection faq={g.faq} heading="Quick answers" />
      {sellsAudit(g.topics) ? <section className="section bg-surface"><div className="container-tt"><AuditPreview trade={trade ? softLower(trade.name) : undefined} query={query} /></div></section> : <AuditBand />}
      {related.length > 0 && (
        <section className="section">
          <div className="container-tt">
            <SectionHead title="Keep reading" />
            <GuideCards list={related} />
          </div>
        </section>
      )}
      <section className="section bg-surface">
        <div className="container-tt">
          <SectionHead title="Marketing plans by trade" />
          <TradeChips />
        </div>
      </section>
    </>
  );
}
