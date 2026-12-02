"use client";
// Floating lead-magnet widget (desktop and tablet; phones get the same offer in the sticky bar instead). A small
// chat-style card with the offer that matches the page: free Google profile verification help on Google Business
// Profile pages, the AI receptionist demo line on call-answering pages, the first-10-reviews offer on review pages,
// the free audit on marketing and SEO pages, and a plain "call us" everywhere else (see app/lib/lead-offers.ts).
// It opens by itself once per browser session after the visitor has spent a little time on the page, and folds
// back into a labelled button when closed.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, Bot, CalendarCheck, MapPin, MessageSquareText, Phone, Star, X } from "lucide-react";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";
import { OPEN_REVIEW_OFFER_EVENT, offerFor, type OfferKind } from "@/app/lib/lead-offers";
import { useReviewOfferAvailable } from "@/app/components/growth/useReviewOffer";

const HIDE_ON = ["/free-google-maps-audit", "/signup", "/login", "/blog/preview"];
const SEEN_KEY = "tt-call-widget-seen";
const AUTO_OPEN_MS = 25000;
const AUTO_OPEN_TOPIC_MS = 15000;

const ICONS: Record<OfferKind, typeof Phone> = { verify: BadgeCheck, answering: Bot, reviews: Star, consult: CalendarCheck, audit: MapPin, general: Phone };

export default function CallWidget() {
  const pathname = usePathname() ?? "/";
  const reviewsOk = useReviewOfferAvailable();
  const offer = offerFor(pathname, reviewsOk);
  const topic = offer.kind !== "general";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch {}
    if (seen) return;
    const t = window.setTimeout(() => {
      // Don't stack this on a visitor who just got the offer popup.
      try { if (sessionStorage.getItem("tt-offer-shown") === "1") return; } catch {}
      if (window.innerWidth < 1024 || document.querySelector("dialog[open]") || document.querySelector('[role="dialog"][aria-label="Privacy choices"]')) return;
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
      capture(ANALYTICS_EVENTS.promotionViewed, { promotion: `call_widget_${offer.kind}`, trigger: "auto" });
    }, topic ? AUTO_OPEN_TOPIC_MS : AUTO_OPEN_MS);
    return () => window.clearTimeout(t);
  }, [offer.kind, topic]);

  if (HIDE_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  const toggle = (next: boolean) => {
    setOpen(next);
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    capture(next ? ANALYTICS_EVENTS.promotionViewed : ANALYTICS_EVENTS.promotionClosed, { promotion: `call_widget_${offer.kind}`, trigger: "click" });
  };
  const clicked = (cta: string) => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `call_widget_${offer.kind}_${cta}`, page: pathname });
  const Icon = ICONS[offer.kind];

  const primaryClass = "btn btn-primary w-full";
  const primary = offer.primary.action === "open-review-offer" ? (
    <button type="button" className={primaryClass} onClick={() => { clicked("primary"); setOpen(false); window.dispatchEvent(new Event(OPEN_REVIEW_OFFER_EVENT)); }}>
      <Star className="h-4 w-4" aria-hidden /> {offer.primary.label}
    </button>
  ) : offer.primary.href.startsWith("/") ? (
    <Link href={offer.primary.href} onClick={() => clicked("primary")} className={primaryClass}>
      {offer.primary.label} <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  ) : (
    <a href={offer.primary.href} onClick={() => clicked("primary")} className={primaryClass}>
      {offer.primary.href.startsWith("http") ? <CalendarCheck className="h-4 w-4" aria-hidden /> : <Phone className="h-4 w-4" aria-hidden />} {offer.primary.label}
    </a>
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-3 lg:flex" data-analytics-section="call_widget" data-offer={offer.kind} data-call-widget-open={open ? "true" : "false"}>
      {open && (
        <div role="dialog" aria-labelledby="call-widget-title" className="w-[22rem] overflow-hidden rounded-2xl border border-line bg-bg text-ink shadow-2xl">
          <div className="flex items-center gap-3 bg-night px-4 py-3.5 text-white">
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-sm font-bold">
              {topic ? <Icon className="h-4 w-4" /> : "TT"}
            </span>
            <div className="min-w-0 flex-1">
              <p id="call-widget-title" className="text-sm font-semibold leading-snug">{offer.title}</p>
              <p className="text-xs text-white/70">{topic ? "Free · talk to an owner, not a sales rep" : "Talk to an owner, not a sales rep"}</p>
            </div>
            <button type="button" onClick={() => toggle(false)} aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3 p-4">
            {offer.lines.map((l) => (
              <p key={l} className="max-w-[92%] rounded-2xl rounded-tl-sm bg-surface px-4 py-3 text-sm leading-relaxed text-ink-soft">{l}</p>
            ))}
            {primary}
            {offer.secondary && (
              <a href={offer.secondary.href} onClick={() => clicked("secondary")} className="btn btn-ghost w-full !py-2.5 text-sm">
                {offer.secondary.href.startsWith("sms:") ? <MessageSquareText className="h-4 w-4" aria-hidden /> : <Phone className="h-4 w-4" aria-hidden />} {offer.secondary.label}
              </a>
            )}
            {offer.proof && (
              <Link href={offer.proof.href} onClick={() => clicked("proof")} className="block text-center text-xs font-medium text-primary hover:underline">
                {offer.proof.text}
              </Link>
            )}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => toggle(!open)}
        aria-expanded={open}
        aria-label={open ? "Close" : offer.pill}
        className="relative inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-xl transition-transform hover:-translate-y-0.5"
      >
        {topic && !open && (
          <span aria-hidden className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-bg bg-success" />
          </span>
        )}
        {open ? <X className="h-5 w-5" aria-hidden /> : <Icon className="h-5 w-5" aria-hidden />}
        {open ? "Close" : offer.pill}
      </button>
    </div>
  );
}
