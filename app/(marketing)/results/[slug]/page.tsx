import { ClientPodcast } from "@/app/components/growth/Proof";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import JsonLd from "@/app/components/site/JsonLd";
import { AuditBand, Crumbs, NextSteps } from "@/app/components/growth/Growth";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/app/lib/schema";
import { getResult, results, trades } from "@/app/lib/growth";

const base = "https://www.tableturnerr.com";

// Only the slugs built at deploy time exist; anything else is a real 404, not a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return results.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = getResult((await params).slug);
  if (!r) return {};
  const description = `${r.client}, a ${r.trade.toLowerCase()} in ${r.location}, grew from ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days, and has ${r.now.reviews} at ${r.now.rating} stars as of ${r.now.checked}.`;
  return {
    title: { absolute: `${r.client}: ${r.reviewsBefore} to ${r.reviewsAfter} Google Reviews in ${r.days} Days` },
    description,
    alternates: { canonical: `${base}${r.path}` },
    openGraph: { title: `How ${r.client} went from ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days`, description, url: `${base}${r.path}`, type: "article" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const r = getResult((await params).slug);
  if (!r) notFound();
  const trade = trades.find((t) => t.path === r.tradePath);
  const h1 = `How ${r.client} went from ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days`;

  return (
    <>
      <JsonLd
        data={[
          generateArticleSchema({ title: h1, description: `${r.client} grew from ${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days.`, url: `${base}${r.path}`, datePublished: "2026-11-16", dateModified: r.now.iso }),
          generateBreadcrumbSchema([{ name: "Home", url: base }, { name: "Results", url: `${base}/results` }, { name: r.client, url: `${base}${r.path}` }]),
        ]}
      />
      <section className="hero-wash relative overflow-hidden pt-36 md:pt-44">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-tt relative pb-14 md:pb-20">
          <Crumbs items={[["/", "Home"], ["/results", "Results"], [r.path, r.client]]} />
          <div className="max-w-3xl">
            <span className="eyebrow">Case study · {r.trade}</span>
            <h1 className="display mt-6 text-ink">{h1}</h1>
            <p className="lead mt-6">{r.person} runs {r.client}, a {r.trade.toLowerCase()} in {r.location}. The work was good. The Google profile just didn&apos;t show it.</p>
          </div>
          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
            {[[String(r.reviewsBefore), "reviews when we started"], [String(r.reviewsAfter), `reviews ${r.days} days later`], [`+${r.pct}%`, `more reviews in ${r.days} days`], [String(r.now.reviews), `reviews at ${r.now.rating} stars today`]].map(([v, l]) => (
              <div key={l} className="card min-w-0 p-2.5 min-[375px]:p-3.5 sm:p-5">
                <p className="font-display text-xl font-bold text-ink min-[375px]:text-2xl sm:text-3xl md:text-4xl">{v}</p>
                <p className="mt-1 text-xs text-ink-soft sm:text-sm">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-surface">
        <div className="container-tt growth-prose max-w-3xl">
          <h2>The problem</h2>
          <p>Roofing is a trust purchase. Before homeowners let anyone on their roof, they compare the local roofers on Google: star rating, how many reviews, and how recent they are. With {r.reviewsBefore} reviews, {r.client} looked thinner than it deserved next to competitors, even with happy customers behind it. Like most roofers, the team was busy on jobs, and asking every customer for a review kept falling through the cracks.</p>
          <h2>What we did</h2>
          <ul className="not-list">
            {r.whatWeDid.map(([h, p]) => (
              <li key={h} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-success" /><span><strong>{h}.</strong> {p}</span></li>
            ))}
          </ul>
          <h2>The result</h2>
          <p>In {r.days} days, {r.client} went from <strong>{r.reviewsBefore} to {r.reviewsAfter} Google reviews</strong>, {r.added} new reviews, a {r.pct}% increase. Since roofs last decades, every new review has to come from a customer who just finished a job, and now that happens automatically.</p>
          <h2>Where it stands now</h2>
          <p>The reviews didn&apos;t stop when the past-customer campaign ended. On {r.now.checked}, Google showed <strong>{r.now.reviews} reviews at {r.now.rating} stars</strong> for {r.client}, {r.now.reviews - r.reviewsBefore} more than when we started. That&apos;s the part that matters: a one-time push fades, while a request after every finished job keeps the profile recent.</p>
          {r.quote && (
            <blockquote className="callout"><p>&ldquo;{r.quote}&rdquo;</p><p className="text-sm">{r.person}, {r.client}</p></blockquote>
          )}
          <h2>Why it matters for a roofer</h2>
          <p>
            Recent reviews help on two fronts. They&apos;re one of the signals Google uses to decide who shows up in the map pack, and they&apos;re what homeowners read before deciding who to call for an inspection.{" "}
            {trade && <>See our full <Link href={trade.path}>roofing marketing plan</Link>.</>}
          </p>
        </div>
      </section>
      {r.slug === "presidential-roofing" && <ClientPodcast caseStudyLink={false} />}
      <AuditBand title={`Where would you be in ${r.days} days?`} text="Our free audit shows your review count and Maps ranking next to the top competitors in your area, and how many reviews it would take to pass them." />
      <NextSteps
        items={[
          ["/services/review-generation", "How our review generation works", "Requests after every job, a past-customer campaign, and nothing that breaks Google's rules."],
          ["/guides/how-many-google-reviews-to-rank", "How many reviews do you need?", "What it takes to pass the businesses above you in the map pack."],
          [trade?.path ?? "/marketing", trade ? "Roofing marketing plan" : "Marketing plans by trade", "How homeowners search for your trade, and what we'd do first."],
        ]}
      />

    </>
  );
}
