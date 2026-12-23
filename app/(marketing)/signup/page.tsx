import type { Metadata } from "next";
import Script from "next/script";
import SignupBookingWidget from "@/app/components/site/SignupBookingWidget";

export const metadata: Metadata = {
  title: "Book a Free Call",
  description:
    "Book a free call with TableTurnerr. Talk through your business and get practical advice, whether you work with us or not. Built for HVAC, roofing, plumbing and electrical pros.",
  alternates: { canonical: "https://www.tableturnerr.com/signup" },
  // Bing ranked /signup second for the brand, above every real page (ROADMAP 2026-11-16). It's a utility
  // page, so keep it out of search results but let crawlers follow its links.
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return (
    <section className="hero-wash relative overflow-hidden pt-36 pb-20 md:pt-44">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="container-tt relative">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <div className="mx-auto max-w-3xl text-center lg:pb-8">
            <span className="eyebrow">Book a free call</span>
            <h1 className="display-2 mt-6 text-ink">
              Start collecting 5-star reviews this week
            </h1>
            <p className="lead mx-auto mt-5 max-w-2xl">
              The conversation is completely free. Discuss anything about your
              business, whether you work with us or not, and get practical advice
              and reports. If we can help directly, we&apos;ll show you the plan
              that fits your business.
            </p>
          </div>

          <SignupBookingWidget />
        </div>
      </div>
      <Script
        src="https://portalapi.tableturnerr.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </section>
  );
}
