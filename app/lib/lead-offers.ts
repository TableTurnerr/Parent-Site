// Topic-matched lead magnets for the floating call widget, the phone sticky bar and the offer card inside guides.
// Each page gets the one offer that solves the problem the visitor searched for. Client-safe: no imports from
// @/app/lib/growth (that pulls every page's content into the browser bundle).
//
// Offers are owner-approved (2026-11-30): free Google Business Profile verification help ("Get verified for free in
// under 3 days", proven by the Cooling Comfort case study), the AI receptionist demo line, the first-10-reviews offer
// (only while it runs, and only shown after the page loads so it never sits in the page HTML), and the free audit.
// Software and CRM pages (added 2026-12-01 with the roofing niche) get a free 15-minute software consult on the same
// booking calendar as the "Book 15 minutes" bands.
import { DEMO_PHONE_DISPLAY, DEMO_PHONE_E164 } from "@/app/lib/pricing";
import { site } from "@/app/lib/growth/config.mjs";

export const MAIN_PHONE_E164 = "+13323331008";
export const MAIN_PHONE_DISPLAY = "(332) 333-1008";

export type OfferKind = "verify" | "answering" | "reviews" | "consult" | "audit" | "general";

export interface LeadOffer {
  kind: OfferKind;
  /** Floating button label (desktop). Keep it short. */
  pill: string;
  /** Phone sticky-bar primary button label. */
  mobile: string;
  title: string;
  lines: string[];
  primary: { label: string; href: string; action?: "open-review-offer" };
  secondary?: { label: string; href: string };
  /** Small proof line under the buttons. */
  proof?: { text: string; href: string };
}

const tel = (e164: string) => `tel:${e164}`;

const OFFERS: Record<OfferKind, LeadOffer> = {
  verify: {
    kind: "verify",
    pill: "Get verified free in under 3 days",
    mobile: "Get verified free",
    title: "Get verified for free in under 3 days",
    lines: [
      "Google profile stuck unverified, suspended or claimed by someone else?",
      "Give us a quick call. We'll go through it with you on the phone, free, and tell you exactly what to fix.",
    ],
    primary: { label: `Call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
    secondary: { label: "Text us instead", href: `sms:${MAIN_PHONE_E164}` },
    proof: { text: "Cooling Comfort was stuck for months. Verified 3 days after one free call.", href: "/results/cooling-comfort" },
  },
  answering: {
    kind: "answering",
    pill: "Hear our AI answer a call",
    mobile: "Hear the AI live",
    title: "Hear our AI receptionist answer, live",
    lines: [
      "Call our demo line and talk to it like a customer would: ask a price, book a job, report an emergency.",
      "It answers 24/7, takes several calls at once and picks up when you're already on the phone.",
    ],
    primary: { label: `Call the AI demo ${DEMO_PHONE_DISPLAY}`, href: tel(DEMO_PHONE_E164) },
    secondary: { label: `Talk to an owner ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
  },
  reviews: {
    kind: "reviews",
    pill: "Get 10 Google reviews free",
    mobile: "10 free reviews",
    title: "Get your first 10 Google reviews free",
    lines: [
      "We ask your past customers for an honest Google review, by text, in your name.",
      "You don't pay for the first 10. Limited time.",
    ],
    primary: { label: "Claim 10 free reviews", href: tel(MAIN_PHONE_E164), action: "open-review-offer" },
    secondary: { label: `Or call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
    proof: { text: "Cooling Comfort: 30 Google reviews in 25 days.", href: "/results/cooling-comfort-google-reviews" },
  },
  consult: {
    kind: "consult",
    pill: "Free 15-min software consult",
    mobile: "Free consult",
    title: "Not sure which software you need? Ask us first",
    lines: [
      "Tell us what you run today and where leads or estimates slip through.",
      "In 15 minutes we'll tell you straight whether to keep it, add to it or switch, even if the answer isn't us.",
    ],
    primary: { label: "Book a free 15-min call", href: site.bookingUrl },
    secondary: { label: `Or call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
  },
  audit: {
    kind: "audit",
    pill: "Free Google Maps audit",
    mobile: "Free audit",
    title: "See where you rank on Google Maps, free",
    lines: [
      "We check your Google profile, reviews and website against the companies ranking above you.",
      "You get a short plan of what to fix first. Or call and get a straight answer in a few minutes.",
    ],
    primary: { label: "Get my free audit", href: "/free-google-maps-audit" },
    secondary: { label: `Call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
  },
  general: {
    kind: "general",
    pill: "Talk to us now",
    mobile: "Free audit",
    title: "TableTurnerr",
    lines: [
      "Hi 👋 Wondering why competitors get the calls, or what this would cost you?",
      "Skip the forms. Call us now and get a straight answer in a few minutes.",
    ],
    primary: { label: `Call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) },
    secondary: { label: "Text us instead", href: `sms:${MAIN_PHONE_E164}` },
  },
};

// Order matters: the first rule that matches wins.
const RULES: [OfferKind, RegExp][] = [
  // Google Business Profile: verification, claiming, ownership, suspensions, the old "Google Places" name.
  ["verify", /^\/(guides\/[^/]*(google-business-profile|verify|verification|claim|google-places|request-ownership|google-my-business)[^/]*|services\/google-business-profile|marketing\/[^/]+\/google-business-profile|results\/cooling-comfort|tools\/google-business-description-generator)$/],
  // Calls: AI answering, answering services, missed calls, phone handling.
  ["answering", /^\/(guides\/[^/]*(answering-service|ai-receptionist|missed-call|speed-to-lead|phone-script|phone-ringing|virtual-assistant|ai-texting|text-message|lead-response|call-volume)[^/]*|services\/(ai-answering-service|missed-call-text-back)|marketing\/[^/]+\/(ai-answering-service|missed-call-text-back|unified-inbox)|tools\/(missed-call-calculator|phone-scripts|missed-call-text-templates|lead-response-calculator))$/],
  // Job-software reviews and alternatives ("plumbing software reviews", "jobber reviews"): these readers are shopping for
  // software, not for Google reviews, so they get the free audit. Must sit above the reviews rule.
  ["audit", /^\/guides\/[^/]*(software-reviews|(jobber|housecall-pro|servicetitan|workiz|fieldedge|fieldpulse|service-fusion|gohighlevel)-reviews|fieldtask|field-service-software|leave-jobber|alternatives)[^/]*$/],
  // Reviews and reputation.
  ["reviews", /^\/(guides\/[^/]*(review|reputation|referral|storm-chasers|before-and-after)[^/]*|services\/review-generation|marketing\/[^/]+\/review-generation|features\/(review-reactivation|why-reviews-matter|ai-review-requests-and-replies|review-widgets-and-social-posts)|tools\/(google-review-calculator|google-review-link-generator|review-request-templates|review-response-templates)|alternatives\/[^/]+|results\/(cooling-comfort-google-reviews|presidential-roofing))$/],
  // Choosing software: CRM, job software head-to-heads, estimating, invoicing, canvassing. A short consult beats a form.
  ["consult", /^\/(guides\/[^/]*(crm|software|gohighlevel|invoicing|estimating|canvassing|follow-up-on-an-estimate|acculynx|jobnimbus|roofr|jobber|housecall-pro|servicetitan)[^/]*|services\/(crm-automation|estimates-invoices-payments|online-booking)|marketing\/[^/]+\/(crm-automation|estimates-invoices-payments|online-booking))$/],
  // Ranking, SEO, marketing plans, leads and ads: the free audit is the natural next step.
  ["audit", /^\/(guides\/[^/]*(seo|rank|google-maps|marketing|lead|ads|listings|aeo|chatgpt|website|customers|ai-mode|thumbtack|homeadvisor|lead-sources)[^/]*|services\/(local-seo|ai-search-optimization|contractor-websites)|marketing(\/.*)?|seo|locations(\/.*)?|industries(\/.*)?)$/],
];

export function offerKindFor(pathname: string): OfferKind {
  const p = pathname.replace(/\/+$/, "") || "/";
  for (const [kind, re] of RULES) if (re.test(p)) return kind;
  return "general";
}

/** The offer for a page. Pass reviewsActive=false (offer ended or already claimed) to fall back to the free audit. */
export function offerFor(pathname: string, reviewsActive = true): LeadOffer {
  const kind = offerKindFor(pathname);
  if (kind === "reviews" && !reviewsActive) return OFFERS.audit;
  return OFFERS[kind];
}

/** Event the review-offer popup listens for, so other components can open it. */
export const OPEN_REVIEW_OFFER_EVENT = "tt:open-review-offer";
