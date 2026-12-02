"use client";
// In-article lead magnet for guides: the same topic-matched offer as the floating widget (app/lib/lead-offers.ts),
// as a card near the top of the article. Review pages render the free audit until the page loads, then switch to the
// first-10-reviews offer while it runs (that offer never appears in server-rendered HTML).
import Link from "next/link";
import { ArrowRight, BadgeCheck, Bot, CalendarCheck, MapPin, Phone, Star } from "lucide-react";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";
import { OPEN_REVIEW_OFFER_EVENT, offerFor, type OfferKind } from "@/app/lib/lead-offers";
import { useReviewOfferAvailable } from "@/app/components/growth/useReviewOffer";

const ICONS: Record<OfferKind, typeof Phone> = { verify: BadgeCheck, answering: Bot, reviews: Star, consult: CalendarCheck, audit: MapPin, general: Phone };

export default function OfferCard({ path }: { path: string }) {
  const offer = offerFor(path, useReviewOfferAvailable());
  if (offer.kind === "general") return null;
  const Icon = ICONS[offer.kind];
  const track = (cta: string) => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `offer_card_${offer.kind}_${cta}`, page: path });
  const cls = "btn btn-primary !px-5 !py-3 text-sm";

  return (
    <aside aria-label={offer.title} data-analytics-section="offer_card" data-offer={offer.kind} className="relative mb-10 overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-bg to-bg p-6 shadow-[0_24px_60px_-40px_rgba(54,64,143,0.7)] sm:p-7">
      <div className="flex items-start gap-4">
        <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white shadow-lg">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Free · takes a few minutes</p>
          <p className="mt-1 text-xl font-bold leading-snug text-ink sm:text-2xl">{offer.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{offer.lines.join(" ")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {offer.primary.action === "open-review-offer" ? (
              <button type="button" className={cls} onClick={() => { track("primary"); window.dispatchEvent(new Event(OPEN_REVIEW_OFFER_EVENT)); }}>
                <Star className="h-4 w-4" aria-hidden /> {offer.primary.label}
              </button>
            ) : offer.primary.href.startsWith("/") ? (
              <Link href={offer.primary.href} className={cls} onClick={() => track("primary")}>
                {offer.primary.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ) : (
              <a href={offer.primary.href} className={cls} onClick={() => track("primary")}>
                {offer.primary.href.startsWith("http") ? <CalendarCheck className="h-4 w-4" aria-hidden /> : <Phone className="h-4 w-4" aria-hidden />} {offer.primary.label}
              </a>
            )}
            {offer.secondary && !offer.secondary.href.startsWith("sms:") && (
              <a href={offer.secondary.href} className="text-sm font-semibold text-primary hover:underline" onClick={() => track("secondary")}>
                {offer.secondary.label}
              </a>
            )}
          </div>
          {offer.proof && (
            <Link href={offer.proof.href} className="mt-3 inline-block text-xs font-medium text-ink-soft underline decoration-line underline-offset-2 hover:text-primary" onClick={() => track("proof")}>
              {offer.proof.text}
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
