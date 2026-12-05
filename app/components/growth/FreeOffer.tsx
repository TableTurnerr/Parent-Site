"use client";
// In-page free-offer buttons and the dark CTA band. They read the URL and show the page's offer from
// app/lib/lead-offers.ts: the free Google Maps audit on ranking and SEO pages, the 7-day free trial everywhere else
// (worded for AI answering, CRM or review pages). Server-rendered with the right offer, so no flash on load.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Star } from "lucide-react";
import { pageOfferFor, TRIAL_DAYS } from "@/app/lib/lead-offers";
import { site } from "@/app/lib/growth/config.mjs";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";

export function usePageOffer() {
  return pageOfferFor(usePathname() ?? "/");
}

/** The page's free offer as a primary button, with "Book a 15-minute call" beside it unless `single`. */
export function OfferButtons({ light = false, single = false, className = "mt-8" }: { light?: boolean; single?: boolean; className?: string }) {
  const pathname = usePathname() ?? "/";
  const offer = pageOfferFor(pathname);
  return (
    <div className={`${className} flex flex-col gap-3 sm:flex-row sm:flex-wrap`}>
      <Link
        href={offer.primary.href}
        className={`btn ${light ? "btn-light" : "btn-primary"}`}
        onClick={() => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `page_${offer.kind}`, page: pathname })}
      >
        {offer.kind === "audit" ? "Get your free Google Maps audit" : offer.primary.label} <ArrowRight className="h-4 w-4" />
      </Link>
      {!single && <a href={site.bookingUrl} className={`btn ${light ? "btn-outline-light" : "btn-ghost"}`}>Book a 15-minute call</a>}
    </div>
  );
}

/** One-line note under a button: what the offer is, in plain words. */
export function OfferNote({ className = "" }: { className?: string }) {
  const offer = usePageOffer();
  return (
    <p className={className}>
      {offer.kind === "audit"
        ? "Free · where you rank, your top competitors and what to fix first"
        : `${TRIAL_DAYS} days free · no credit card · no contract`}
    </p>
  );
}

/**
 * Dark end-of-page CTA band. `title` and `text` are the audit wording and apply on audit pages only; trial pages use
 * the trial's own title and lines unless `trialTitle` / `trialText` are given.
 */
export function OfferBand({
  title = "See exactly why competitors get the call",
  text = "We'll pull your Google Maps rankings, reviews and profile against the top competitors in your area, then walk you through it on a short call, owner to owner. Free, and you keep the report.",
  trialTitle,
  trialText,
}: { title?: string; text?: string; trialTitle?: string; trialText?: string }) {
  const offer = usePageOffer();
  const audit = offer.kind === "audit";
  return (
    <section className="section" data-analytics-section={`offer_band_${offer.kind}`}>
      <div className="container-tt">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-7 py-14 text-center md:px-16 md:py-20">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <div className="mb-5 flex justify-center gap-1 text-star" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
            <h2 className="display-2 text-white">{audit ? title.replace(/<[^>]+>/g, "") : trialTitle ?? offer.title}</h2>
            <p className="lead mt-4 text-white/70">{audit ? text : trialText ?? offer.lines.join(" ")}</p>
            <div className="flex justify-center"><OfferButtons light /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
