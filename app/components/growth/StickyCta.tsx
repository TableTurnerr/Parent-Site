"use client";

// Mobile-only bottom bar. The first button is the page's lead magnet (app/lib/lead-offers.ts: free verification help,
// the AI demo line, the first-10-reviews offer or the free audit), then call and book a call. Appears after the
// visitor scrolls past the hero, never on the audit or sign-up pages, and is hidden from 1024px up where the
// nav already shows the CTA. Not a pop-up: it never covers content (a spacer reserves its height).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { AUDIT_PATH, growthSite } from "@/app/lib/growth";
import { OPEN_REVIEW_OFFER_EVENT, offerFor } from "@/app/lib/lead-offers";
import { useReviewOfferAvailable } from "@/app/components/growth/useReviewOffer";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";

const HIDE_ON = [AUDIT_PATH, "/signup", "/login", "/blog/preview"];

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
  const track = () => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `sticky_${offer.kind}`, page: pathname });
  // Verification help is a call to the main line, so the second button becomes the audit instead of a second "Call".
  const mainLineFirst = offer.kind === "verify";
  const primary =
    offer.kind === "general" || offer.kind === "audit" ? (
      <Link href={AUDIT_PATH} tabIndex={show ? 0 : -1} onClick={track} className={cls}>Free audit</Link>
    ) : offer.primary.action === "open-review-offer" ? (
      <button type="button" tabIndex={show ? 0 : -1} onClick={() => { track(); window.dispatchEvent(new Event(OPEN_REVIEW_OFFER_EVENT)); }} className={cls}>{offer.mobile}</button>
    ) : (
      <a href={offer.primary.href} tabIndex={show ? 0 : -1} onClick={track} className={cls}><Phone className="h-4 w-4" aria-hidden /> {offer.mobile}</a>
    );

  return (
    <>
      <div aria-hidden className="h-[4.5rem] lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 pl-4 pr-[5rem] py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!show}
        data-analytics-section="sticky_cta"
      >
        <div className="mx-auto flex max-w-xl gap-2">
          {primary}
          {mainLineFirst ? (
            <Link href={AUDIT_PATH} tabIndex={show ? 0 : -1} className="btn btn-ghost min-w-0 flex-1 !px-3 !py-2.5 !text-sm">
              Free audit
            </Link>
          ) : (
            <a href={`tel:${growthSite.phoneE164}`} tabIndex={show ? 0 : -1} className="btn btn-ghost min-w-0 flex-1 !px-3 !py-2.5 !text-sm">
              <Phone className="h-4 w-4" aria-hidden /> Call now
            </a>
          )}
          <a href={growthSite.bookingUrl} tabIndex={show ? 0 : -1} className="btn btn-ghost shrink-0 !px-3 !py-2.5 !text-sm">
            Book a call
          </a>
        </div>
      </div>
    </>
  );
}
