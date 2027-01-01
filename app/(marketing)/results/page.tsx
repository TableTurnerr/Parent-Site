import { ClientWall } from "@/app/components/growth/Proof";
import { CallNowBand } from "@/app/components/growth/ContactCtas";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import ReviewGrowthChart from "@/app/components/growth/ReviewGrowthChart";
import { CustomersVisual, ReviewDotsVisual, VerifyTimelineVisual } from "@/app/components/growth/ResultVisuals";
import JsonLd from "@/app/components/site/JsonLd";
import { AuditBand, GrowthHero, NextSteps, SectionHead } from "@/app/components/growth/Growth";
import { generateBreadcrumbSchema } from "@/app/lib/schema";
import { googleNow, results } from "@/app/lib/growth";

const base = "https://www.tableturnerr.com";

export const metadata: Metadata = {
  title: "Client Results",
  description: "Real results from businesses we work with: Google review growth, Maps rankings, more calls and more customers, shared with each client's permission.",
  alternates: { canonical: `${base}/results` },
};

export default function Page() {
  return (
    <>
      <JsonLd data={generateBreadcrumbSchema([{ name: "Home", url: base }, { name: "Results", url: `${base}/results` }])} />
      <GrowthHero
        crumbs={[["/", "Home"], ["/results", "Results"]]}
        eyebrow="Results"
        h1="Client results"
        lede="Real numbers from real home-service businesses, shared with their permission. No made-up testimonials."
        trust={false}
      />
      <section className="section bg-surface">
        <div className="container-tt">
          <SectionHead title="Case studies" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {results.map((r) => (
              <Link key={r.slug} href={r.path} className="card card-hover group flex flex-col p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{r.trade} · {r.location}</span>
                <span className="mt-3 text-xl font-bold text-ink">{r.client}</span>
                <span className="mt-4 font-display text-4xl font-bold text-ink">{r.reviewsBefore} → {r.reviewsAfter}</span>
                <span className="mt-1 flex-1 text-sm text-ink-soft">Google reviews in {r.days} days (+{r.pct}%). Now {r.now.reviews} at {r.now.rating} stars.</span>
                {r.slug === "presidential-roofing" && <ReviewGrowthChart id="results-card-chart" compact className="mt-5 max-w-xs" />}
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
            <Link href="/results/cooling-comfort-google-reviews" className="card card-hover group flex flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">HVAC · Inglewood, California</span>
              <span className="mt-3 text-xl font-bold text-ink">Cooling Comfort Inc.</span>
              <span className="mt-4 font-display text-4xl font-bold text-ink">30 reviews</span>
              <span className="mt-1 flex-1 text-sm text-ink-soft">on Google in 25 days, at 5.0 stars, from fewer than 100 past customers. Now {googleNow["cooling-comfort"].reviews} at {googleNow["cooling-comfort"].rating} stars.</span>
              <ReviewDotsVisual id="results-card-review-dots" compact className="mt-5 max-w-xs" />
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/results/cooling-comfort" className="card card-hover group flex flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">HVAC · Inglewood, California</span>
              <span className="mt-3 flex flex-wrap items-center gap-2 text-xl font-bold text-ink">
                Cooling Comfort Inc.
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Verified
                </span>
              </span>
              <span className="mt-4 font-display text-4xl font-bold text-ink">3 days</span>
              <span className="mt-1 flex-1 text-sm text-ink-soft">to a verified Google profile, after months stuck</span>
              <VerifyTimelineVisual id="results-card-verify" compact className="mt-5 max-w-xs" />
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/results/seasons-taiwanese-eatery" className="card card-hover group flex flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Restaurant · Honolulu, Hawaii</span>
              <span className="mt-3 text-xl font-bold text-ink">Seasons Taiwanese Eatery</span>
              <span className="mt-4 font-display text-4xl font-bold text-ink">500+</span>
              <span className="mt-1 flex-1 text-sm text-ink-soft">customers brought in (2025), with video</span>
              <CustomersVisual id="results-card-customers" compact className="mt-5 max-w-xs" />
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>
      <ClientWall title="Every business we work with" />
      <AuditBand title="Want results like these?" />
      <CallNowBand title="Want to be next on this page? Call us" />
      <NextSteps
        items={[
          ["/services", "Done-for-you services", "Google Business Profile, reviews, local SEO, websites and missed-call text-back."],
          ["/marketing", "Marketing plans by trade", "How homeowners search for your trade, and what we'd do first."],
          ["/about", "How we work", "A small, owner-run team with clear rules: no fake reviews, no review gating."],
        ]}
      />

    </>
  );
}
