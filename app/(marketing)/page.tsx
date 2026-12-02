import { ClientLogoStrip, HeroProof, HomeResult } from "@/app/components/growth/Proof";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, ArrowRight, Plug } from "lucide-react";
import Reveal from "@/app/components/site/Reveal";
import ShortPlayer from "@/app/components/growth/ShortPlayer";
import { HERO_SHORT, clientShortSchema } from "@/app/lib/growth/video";
import Accordion from "@/app/components/site/Accordion";
import JsonLd from "@/app/components/site/JsonLd";
import { generateFAQSchema, generateServiceSchema } from "@/app/lib/schema";
import { PricingNote } from "@/app/components/growth/PricingTiers";
import PricingExplorer from "@/app/components/growth/PricingExplorer";
import { HomeWhatWeDo } from "@/app/components/growth/HomeSections";
import HowItWorksFlow, { type FlowStep } from "@/app/components/growth/HowItWorksFlow";
import { growthSite } from "@/app/lib/growth";
import { PLANS } from "@/app/lib/pricing";
import { AuditPreview, MapPackShare } from "@/app/components/visuals/RankVisuals";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export const metadata: Metadata = {
  // Absolute title so the root "%s | TableTurnerr" template doesn't double-brand
  // the homepage. Keyword-first so the crawler reads the target phrase first.
  title: { absolute: "Home-Service Marketing Agency, SEO & Reviews | TableTurnerr" },
  description:
    "Done-for-you marketing for home-service businesses: websites and SEO, Google profile, reviews, CRM, automations and seasonal campaigns. Get a free Maps audit.",
  alternates: { canonical: "https://www.tableturnerr.com" },
};

/* ── Hero ───────────────────────────────────────────────── */
// One message, one main action, and a real client beside it.
function Hero() {
  return (
    <section data-analytics-section="hero" className="hero-wash relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="container-tt relative grid items-center gap-12 pb-16 md:pb-20 lg:grid-cols-12">
        <div className="text-center lg:col-span-7 lg:text-left">
          <HeroProof />
          <h1 className="display mt-6 text-ink">
            We get home-service businesses{" "}
            <span className="text-primary">more calls from Google</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-2xl lg:mx-0">
            We run your website, Google profile, reviews and follow-ups, so homeowners find you first and every lead gets an
            answer. Done for you, month to month.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/free-google-maps-audit" className="btn btn-primary">
              Get your free Google Maps audit <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={growthSite.bookingUrl} className="btn btn-ghost">Book a 15-minute call</a>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-soft lg:justify-start">
            {["Month to month, no contracts", "You talk to an owner, not a rep"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-success" /> {t}</li>
            ))}
          </ul>
        </div>
        {/* Real client, real result: Adrian (Presidential Roofing, Utah) in his own words. */}
        <div className="mx-auto w-full max-w-[19rem] lg:col-span-5 lg:max-w-[20rem]">
          <JsonLd data={clientShortSchema(HERO_SHORT)} />
          <ShortPlayer video={HERO_SHORT} summary />
          <p className="mt-4 text-center text-sm text-ink-soft">
            <span className="font-semibold text-ink">Adrian, Presidential Roofing (Utah)</span>: from 27 reviews in 4.5 years to the first roofer on Google in his area
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── How it works ───────────────────────────────────────── */
const STEPS: [FlowStep, FlowStep, FlowStep] = [
  { t: "Free Google Maps audit", b: "We map where you rank across your service area, compare you with your top competitors and show you what's missing." },
  { t: "We fix and set up", b: "You might not need a new website, or SEO, or reviews. We only quote what will move the needle, and set it all up for you." },
  { t: "We run it every month", b: "Content, reviews, campaigns and follow-ups keep running. You get a plain-English report on rankings, reviews and calls." },
];
function How() {
  return (
    <section id="how" data-analytics-section="how_it_works" className="section bg-night text-white">
      <div className="container-tt">
        <div className="max-w-2xl">
          <span className="eyebrow border-white/15 bg-white/5 text-white">How working with us works</span>
          <h2 className="display-2 mt-5 text-white">Audit first. Then we do the work, every month.</h2>
        </div>
        <Reveal className="mt-12">
          <HowItWorksFlow steps={STEPS} tone="dark" />
        </Reveal>
        <div id="integrations" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/55">
          <span className="inline-flex items-center gap-2 font-medium text-white/80"><Plug className="h-4 w-4 text-primary" /> Connects with</span>
          {["Jobber (official integration)", "Housecall Pro (on its integrations plan)", "ServiceTitan, Workiz, QuickBooks and more through Zapier or Make", "No software? We import your customer list"].map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pricing ────────────────────────────────────────────── */
function Pricing() {
  return (
    <section id="pricing" data-analytics-section="pricing" className="section bg-surface">
      <div className="container-tt">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Pricing</span>
          <h2 className="display-2 mt-5 text-ink">Simple packages. No contracts.</h2>
          <p className="lead mt-4">
            Each one includes everything in the one before it, from {usd(PLANS[0].price)} a month.
          </p>
        </div>
        <Reveal className="mt-12">
          <PricingExplorer />
        </Reveal>
        <PricingNote />
        <p className="mt-4 text-center text-sm text-ink-soft">
          Need something different? We do custom pricing on a call.{" "}
          <Link href="/pricing" className="font-semibold text-primary hover:underline">
            See full pricing details
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────────── */
const FAQS = [
  { q: "Is TableTurnerr software or a marketing agency?", a: "A marketing agency first. We're a done-for-you team for home-service businesses, and we built our own software to do the work: websites and SEO, Google Business Profile, reviews, CRM and automations, seasonal campaigns and missed-call text-back. The software is included, so there's nothing extra to buy." },
  { q: "What does the free Google Maps audit include?", a: "A ranking heatmap across your service area, your top 5 competitors' ratings and review counts next to yours, whether AI assistants like ChatGPT recommend you, a homepage check, and what to fix first. We walk you through it on a short call and you keep the report." },
  { q: "How fast will I see new reviews?", a: "Usually as soon as the past-customer campaign goes out. For example, Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days, and new jobs keep the reviews coming after that. Every request goes to your Google review page: no gating, no fake reviews." },
  { q: "Does it work with my software?", a: "Yes. Jobber has an official integration, Housecall Pro connects on its plan that allows integrations, and any other software (ServiceTitan, Workiz, QuickBooks and more) connects through Zapier or Make. No software? We import your customer list." },
  { q: "How much does it cost?", a: `${PLANS.length} packages, each with everything in the one before it: ${PLANS.map((p) => `${p.name} ${usd(p.price)}`).join(", ")} a month. Need something different? Call us for custom pricing. No contracts, and 2 months free if you pay yearly.` },
  { q: "Do I need a contract?", a: "No. Move up or down whenever you need: drop a plan in the slow season and step back up when it gets busy. No penalties." },
];
function FAQ() {
  return (
    <section className="section">
      <div className="container-tt grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="display-2 mt-5 text-ink">Questions, answered</h2>
          <p className="lead mt-4">Still unsure? <Link href="/contact" className="font-semibold text-primary">Talk to us</Link>.</p>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ──────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className="section">
      <div className="container-tt">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-7 py-14 text-center md:px-16 md:py-20">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <div className="stars mb-5 text-2xl" aria-hidden>★★★★★</div>
            <h2 className="display-2 text-white">See exactly why competitors get the call</h2>
            <p className="lead mt-4 text-white/70">
              Get a free Google Maps audit: where you rank across your service
              area, how you compare to the top competitors near you, and what to
              fix first. Owner to owner, and you keep the report.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/free-google-maps-audit" className="btn btn-light">
                Get your free audit <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={growthSite.bookingUrl} className="btn btn-outline-light">
                Book a 15-minute call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          generateServiceSchema({
            name: "Done-for-you marketing for home-service businesses",
            description:
              "Websites and local SEO, Google Business Profile management, Google review generation, CRM and automations, seasonal campaigns and missed-call text-back, run for you on TableTurnerr's own software. Month to month.",
            url: "https://www.tableturnerr.com",
          }),
          generateServiceSchema({
            name: "Review Automation for Home Services",
            description:
              "Ask every customer for a Google review after every finished job, with follow-ups, replies and NFC review cards. Built for HVAC, roofing, plumbing and electrical pros.",
            url: "https://www.tableturnerr.com/features",
          }),
          generateFAQSchema(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Hero />
      <div id="clients" className="scroll-mt-24"><ClientLogoStrip /></div>
      {/* The problem (who gets the calls), what we do about it, proof, how it works, then the free audit offer. */}
      <section className="section"><div className="container-tt"><MapPackShare query="roofer near me" /></div></section>
      <HomeWhatWeDo />
      <HomeResult />
      <How />
      <section className="section"><div className="container-tt"><AuditPreview /></div></section>
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
