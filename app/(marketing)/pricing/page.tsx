import { CallNowBand } from "@/app/components/growth/ContactCtas";
import Link from "next/link";
import type { Metadata } from "next";
import { pageTitle } from "@/app/lib/metadata";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { ClientLogoStrip } from "@/app/components/growth/Proof";
import Accordion from "@/app/components/site/Accordion";
import ReviewGrowthChart from "@/app/components/growth/ReviewGrowthChart";
import { VerifyTimelineVisual } from "@/app/components/growth/ResultVisuals";
import JsonLd from "@/app/components/site/JsonLd";
import CrossLinks from "@/app/components/site/CrossLinks";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/app/lib/schema";
import { DEMO_PHONE_DISPLAY, FIRST_PLAN, PLANS, PRICING_FAQS, TOP_PLAN, usd } from "@/app/lib/pricing";
import AiAnsweringDemo from "@/app/components/growth/AiAnsweringDemo";
import { VideoSection } from "@/app/components/growth/Growth";
import PlanPicker from "@/app/components/growth/PlanPicker";
import { CompareTable, EveryPlan } from "@/app/components/growth/PlanCompare";
import { AUDIT_PATH, getResult, growthSite } from "@/app/lib/growth";

// Prices as structured data, so search and AI tools can read each plan price.
const OFFERS = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "TableTurnerr pricing",
  url: "https://www.tableturnerr.com/pricing",
  itemListElement: PLANS.map((p) => ({
    "@type": "Offer",
    name: `${p.name} plan`,
    description: `For businesses doing ${p.revenueShort} a year. ${p.terms} ${p.get.join("; ")}.`,
    price: p.price,
    priceCurrency: "USD",
    priceSpecification: [
      { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
      ...(p.setup ? [{ "@type": "UnitPriceSpecification", name: "One-time setup", price: p.setup, priceCurrency: "USD" }] : []),
    ],
  })),
};

export const metadata: Metadata = {
  title: pageTitle(`Pricing: 4 Plans from ${usd(FIRST_PLAN.price)}/mo, by Business Size`),
  description: `Pick your yearly revenue and see the plan that fits: Get More Jobs ${usd(FIRST_PLAN.price)}/mo, Growth, Growth Partner and Market Leader ${usd(TOP_PLAN.price)}/mo. SEO, Google profile, website and 24/7 AI answering on every plan.`,
  alternates: { canonical: "https://www.tableturnerr.com/pricing" },
};

export default function PricingPage() {
  const base = "https://www.tableturnerr.com";
  const pr = getResult("presidential-roofing");
  return (
    <>
      <JsonLd
        data={[
          OFFERS,
          generateFAQSchema(PRICING_FAQS.map((f) => ({ question: f.q, answer: f.a }))),
          generateBreadcrumbSchema([
            { name: "Home", url: base },
            { name: "Pricing", url: `${base}/pricing` },
          ]),
        ]}
      />

      {/* Pick your size */}
      <section className="pb-16 pt-32 md:pb-24 md:pt-40" id="plans">
        <div className="container-tt flex flex-col gap-16 md:gap-20">
          <PlanPicker
            heading={<h1 className="display text-ink">How big is your business today?</h1>}
            intro={<p className="lead max-w-xl">Pick your yearly revenue. We&apos;ll show you the plan that fits and exactly what you get.</p>}
          />
          <EveryPlan />
          <CompareTable />
        </div>
      </section>

      {/* Proof: real clients and two real results */}
      <ClientLogoStrip />
      <section className="section" id="results">
        <div className="container-tt">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Real results</span>
            <h2 className="display-2 mt-5 text-ink">Real numbers from real businesses</h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {pr && (
              <Link href={pr.path} className="card card-hover group flex flex-col p-7">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  <Star className="h-4 w-4 fill-current text-star" aria-hidden /> {pr.trade} · {pr.location}
                </span>
                <span className="mt-3 text-xl font-bold text-ink">{pr.client}</span>
                <span className="mt-4 font-display text-4xl font-bold text-ink">{pr.reviewsBefore} → {pr.reviewsAfter}</span>
                <span className="mt-1 flex-1 text-sm text-ink-soft">Google reviews in {pr.days} days (+{pr.pct}%)</span>
                <ReviewGrowthChart id="pricing-pr-chart" compact className="mt-5 max-w-xs" />
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            )}
            <Link href="/results/cooling-comfort" className="card card-hover group flex flex-col p-7">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <BadgeCheck className="h-4 w-4 text-success" aria-hidden /> HVAC · Inglewood, California
              </span>
              <span className="mt-3 text-xl font-bold text-ink">Cooling Comfort Inc.</span>
              <span className="mt-4 font-display text-4xl font-bold text-ink">3 days</span>
              <span className="mt-1 flex-1 text-sm text-ink-soft">to a verified Google profile after one free call, after months stuck</span>
              <VerifyTimelineVisual id="pricing-cc-verify" compact className="mt-5 max-w-xs" />
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* AI answering */}
      <section className="section bg-surface" id="ai-answering">
        <div className="container-tt">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">AI answering service</span>
            <h2 className="display-2 mt-5 text-ink">See what your AI receptionist looks like</h2>
            <p className="lead mt-4">It answers in your business name, books the job and texts you a summary. Call <span className="whitespace-nowrap">{DEMO_PHONE_DISPLAY}</span> to hear it yourself.</p>
          </div>
          <div className="mt-12"><AiAnsweringDemo calculator={false} /></div>
        </div>
      </section>

      <VideoSection
        surface
        eyebrow="How we work"
        title="Hear how we work, from the owner"
        intro="A 6-minute walkthrough of what we do for local businesses and how the work runs month to month."
      />

      {/* FAQ */}
      <section className="section">
        <div className="container-tt grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">FAQ</span>
            <h2 className="display-2 mt-5 text-ink">Pricing questions</h2>
            <p className="lead mt-4">
              Anything else? <Link href="/contact" className="font-semibold text-primary">Ask us</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={PRICING_FAQS} />
          </div>
        </div>
      </section>

      <CallNowBand title="Rather just ask what it would cost? Call us" />

      <CrossLinks
        links={[
          { href: "/services", label: "Done-for-you services", sub: "What we run for you, month to month" },
          { href: "/marketing", label: "Marketing by trade", sub: "The plan for your kind of business" },
          { href: "/results", label: "Results", sub: "Real numbers from real clients" },
          { href: "/about", label: "About us", sub: "A small, owner-run team" },
        ]}
      />

      {/* CTA */}
      <section className="section">
        <div className="container-tt">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-7 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="display-2 text-white">Find out what your business actually needs</h2>
              <p className="lead mt-4 text-white/70">
                Start with the free Google Maps audit. We&apos;ll show you where you stand against your top competitors,
                tell you what we&apos;d do first and what it would cost.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href={AUDIT_PATH} className="btn btn-light">Get your free audit <ArrowRight className="h-4 w-4" /></Link>
                <a href={growthSite.bookingUrl} className="btn btn-outline-light">Book a 15-minute call</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
