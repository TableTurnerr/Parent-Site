"use client";

// Mobile-only bottom bar. The first button is the page's free offer (app/lib/lead-offers.ts: the 7-day free trial,
// the free audit on ranking and SEO pages, free verification help or the first-10-reviews offer), then call and book a
// call. Appears after the visitor scrolls past the hero, never on the audit or sign-up pages, and is hidden from 1024px
// up where the nav already shows the CTA. Not a pop-up: it never covers content (a spacer reserves its height).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { AUDIT_PATH, MAIN_PHONE_E164, OPEN_REVIEW_OFFER_EVENT, TRIAL_PATH, offerFor } from "@/app/lib/lead-offers";
import { site } from "@/app/lib/growth/config.mjs";
import { useReviewOfferAvailable } from "@/app/components/growth/useReviewOffer";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";

const HIDE_ON = [AUDIT_PATH, TRIAL_PATH, "/login", "/blog/preview"];

export default function StickyCta() {
  const pathname = usePathname() ?? "/";
  const [show, setShow] = useState(false);
  const offer = offerFor(pathname, useReviewOfferAvailable());

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDE_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  const cls = "btn btn-primary min-w-0 flex-1 !px-3 !py-2.5 !text-sm";
  const ghost = "btn btn-ghost min-w-0 flex-1 !px-3 !py-2.5 !text-sm";
  const track = () => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `sticky_${offer.kind}`, page: pathname });
  const primary =
    offer.primary.action === "open-review-offer" ? (
      <button type="button" tabIndex={show ? 0 : -1} onClick={() => { track(); window.dispatchEvent(new Event(OPEN_REVIEW_OFFER_EVENT)); }} className={cls}>{offer.mobile}</button>
    ) : offer.primary.href.startsWith("/") ? (
      <Link href={offer.primary.href} tabIndex={show ? 0 : -1} onClick={track} className={cls}>{offer.mobile}</Link>
    ) : (
      <a href={offer.primary.href} tabIndex={show ? 0 : -1} onClick={track} className={cls}><Phone className="h-4 w-4" aria-hidden /> {offer.mobile}</a>
    );
  // Verification help is already a call to the main line, so the second button is the free audit instead of a second "Call".
  const second = offer.kind === "verify" ? (
    <Link href={AUDIT_PATH} tabIndex={show ? 0 : -1} className={ghost}>Free audit</Link>
  ) : (
    <a href={`tel:${MAIN_PHONE_E164}`} tabIndex={show ? 0 : -1} className={ghost}><Phone className="h-4 w-4" aria-hidden /> Call now</a>
  );

  return (
    <>
      <div aria-hidden className="h-[4.5rem] lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!show}
        data-analytics-section="sticky_cta"
      >
        <div className="mx-auto flex max-w-xl gap-2">
          {primary}
          {second}
          <a href={site.bookingUrl} tabIndex={show ? 0 : -1} className="btn btn-ghost shrink-0 !px-3 !py-2.5 !text-sm">
            Book a call
          </a>
        </div>
      </div>
    </>
  );
}
