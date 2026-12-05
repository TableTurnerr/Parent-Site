import type { Metadata } from "next";
import Script from "next/script";
import { Check } from "lucide-react";
import SignupBookingWidget from "@/app/components/site/SignupBookingWidget";

export const metadata: Metadata = {
  title: "Start Your Free Trial",
  description:
    "Try TableTurnerr free for 7 days: AI call answering, review requests, missed-call text-back or the CRM, set up for you. No credit card, no contract.",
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
            <span className="eyebrow">7-day free trial</span>
            <h1 className="display-2 mt-6 text-ink">
              Try TableTurnerr free for 7 days
            </h1>
            <p className="lead mx-auto mt-5 max-w-2xl">
              Pick a time for a 15-minute setup call, or fill in the form. Tell us
              what you want to try: AI call answering, review requests, missed-call
              text-back or the CRM. We set it up for you and you use it free for a
              week.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-soft">
              {["No credit card", "No contract", "Set up for you", "You talk to an owner"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-success" />{t}</li>
              ))}
            </ul>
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
