// One free offer per page, matched to what the visitor came for. Used by the floating widget, the phone sticky bar,
// the offer card in guides, the header button and every in-page CTA button and band. Client-safe: no imports from
// @/app/lib/growth (that pulls every page's content into the browser bundle).
//
// Owner decision 2026-12-05: free trials are the main lead magnet; the free audit stays only on ranking and SEO pages.
// Four offers, nothing else:
//   - trial   7-day free trial, no credit card (the default; its wording follows the page topic: AI answering, CRM, reviews)
//   - audit   free Google Maps audit, on ranking, SEO, local marketing and location pages only
//   - reviews first 10 Google reviews free, on review pages while the offer runs (only shown after the page loads, never
//             in the page HTML). When it ends or this browser claimed it, those pages get the reviews trial instead.
//   - verify  free Google profile verification help (proven by the Cooling Comfort case study)
import { DEMO_PHONE_DISPLAY, DEMO_PHONE_E164 } from "@/app/lib/pricing";

export const MAIN_PHONE_E164 = "+13323331008";
export const MAIN_PHONE_DISPLAY = "(332) 333-1008";
export const TRIAL_PATH = "/signup";
export const AUDIT_PATH = "/free-google-maps-audit";
export const TRIAL_DAYS = 7;

export type OfferKind = "trial" | "audit" | "reviews" | "verify";
/** What the page is about. Decides the offer and the trial's wording. */
export type Topic = "verify" | "answering" | "reviews" | "software" | "ranking" | "general";

export interface LeadOffer {
  kind: OfferKind;
  topic: Topic;
  /** Floating button label (desktop). Keep it short. */
  pill: string;
  /** Phone sticky-bar and header button label. Two or three words. */
  mobile: string;
  title: string;
  lines: string[];
  primary: { label: string; href: string; action?: "open-review-offer" };
  secondary?: { label: string; href: string };
  /** Small proof line under the buttons. */
  proof?: { text: string; href: string };
}

const tel = (e164: string) => `tel:${e164}`;
const callMain = { label: `Or call ${MAIN_PHONE_DISPLAY}`, href: tel(MAIN_PHONE_E164) };

const TRIAL_BASE = {
  kind: "trial" as const,
  pill: `Try it free for ${TRIAL_DAYS} days`,
  mobile: "Free trial",
  primary: { label: `Start my ${TRIAL_DAYS}-day free trial`, href: TRIAL_PATH },
  secondary: callMain,
};

/** The trial, worded for the page topic. Same trial, same sign-up page. */
const TRIALS: Record<"answering" | "software" | "reviews" | "general", LeadOffer> = {
  answering: {
    ...TRIAL_BASE,
    topic: "answering",
    title: `Try our AI receptionist free for ${TRIAL_DAYS} days`,
    lines: [
      `We set it up for your business and it answers your calls for ${TRIAL_DAYS} days, 24/7. No credit card.`,
      `Want to hear it first? Call the demo line and talk to it like a customer would.`,
    ],
    secondary: { label: `Call the AI demo ${DEMO_PHONE_DISPLAY}`, href: tel(DEMO_PHONE_E164) },
  },
  software: {
    ...TRIAL_BASE,
    topic: "software",
    title: `Try our CRM free for ${TRIAL_DAYS} days`,
    lines: [
      "We connect it to the job software you already use and turn on estimate follow-ups and reminders.",
      `Use it for ${TRIAL_DAYS} days, free. No credit card, no contract.`,
    ],
  },
  reviews: {
    ...TRIAL_BASE,
    topic: "reviews",
    title: `Try review automation free for ${TRIAL_DAYS} days`,
    lines: [
      "We text your customers for an honest Google review after every job and reply to every review for you.",
      `${TRIAL_DAYS} days free. No credit card, no contract.`,
    ],
    proof: { text: "Cooling Comfort: 30 Google reviews in 25 days.", href: "/results/cooling-comfort-google-reviews" },
  },
  general: {
    ...TRIAL_BASE,
    topic: "general",
    title: `Try TableTurnerr free for ${TRIAL_DAYS} days`,
    lines: [
      "Pick what you want to try: AI call answering, review requests, missed-call text-back or the CRM.",
      `We set it up, you use it free for ${TRIAL_DAYS} days. No credit card, no contract.`,
    ],
  },
};

const AUDIT: LeadOffer = {
  kind: "audit",
  topic: "ranking",
  pill: "Free Google Maps audit",
  mobile: "Free audit",
  title: "See where you rank on Google Maps, free",
  lines: [
    "We check your Google profile, reviews and website against the companies ranking above you.",
    "You get a short plan of what to fix first. Or call and get a straight answer in a few minutes.",
  ],
  primary: { label: "Get my free audit", href: AUDIT_PATH },
  secondary: callMain,
};

const REVIEWS: LeadOffer = {
  kind: "reviews",
  topic: "reviews",
  pill: "Get 10 Google reviews free",
  mobile: "10 free reviews",
  title: "Get your first 10 Google reviews free",
  lines: [
    "We ask your past customers for an honest Google review, by text, in your name.",
    "You don't pay for the first 10. Limited time.",
  ],
  primary: { label: "Claim 10 free reviews", href: tel(MAIN_PHONE_E164), action: "open-review-offer" },
  secondary: callMain,
  proof: { text: "Cooling Comfort: 30 Google reviews in 25 days.", href: "/results/cooling-comfort-google-reviews" },
};

const VERIFY: LeadOffer = {
  kind: "verify",
  topic: "verify",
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
};

// Order matters: the first rule that matches wins. Anything unmatched is "general" and gets the general trial.
const RULES: [Topic, RegExp][] = [
  // Google Business Profile: verification, claiming, ownership, suspensions, the old "Google Places" name.
  ["verify", /^\/(guides\/[^/]*(google-business-profile|verify|verification|claim|google-places|request-ownership|google-my-business)[^/]*|services\/google-business-profile|marketing\/[^/]+\/google-business-profile|results\/cooling-comfort|tools\/google-business-description-generator)$/],
  // Calls: AI answering, answering services, missed calls, phone handling.
  ["answering", /^\/(guides\/[^/]*(answering-service|ai-receptionist|missed-call|speed-to-lead|phone-script|phone-ringing|virtual-assistant|ai-texting|text-message|lead-response|call-volume)[^/]*|services\/(ai-answering-service|missed-call-text-back|unified-inbox|call-tracking)|marketing\/[^/]+\/(ai-answering-service|missed-call-text-back|unified-inbox)|tools\/(missed-call-calculator|phone-scripts|missed-call-text-templates|lead-response-calculator))$/],
  // Choosing software: job-software reviews and alternatives ("jobber reviews" readers shop for software, not Google
  // reviews, so this sits above the reviews rule), CRM, estimating, invoicing, booking, canvassing.
  ["software", /^\/(guides\/[^/]*(software|crm|gohighlevel|invoicing|estimating|canvassing|follow-up-on-an-estimate|acculynx|jobnimbus|roofr|jobber|housecall-pro|servicetitan|workiz|fieldedge|fieldpulse|service-fusion|fieldtask|leave-jobber|alternatives)[^/]*|services\/(crm-automation|estimates-invoices-payments|online-booking|maintenance-plans|email-sms-campaigns)|marketing\/[^/]+\/(crm-automation|estimates-invoices-payments|online-booking))$/],
  // Reviews and reputation, including the review-software pages: industries ("review management for HVAC"),
  // integrations ("connect Jobber and start collecting reviews") and alternatives (Podium, Birdeye and the like).
  ["reviews", /^\/(industries(\/.*)?|integrations(\/.*)?|guides\/[^/]*(review|reputation|referral|storm-chasers|before-and-after)[^/]*|services\/review-generation|marketing\/[^/]+\/review-generation|features\/(review-reactivation|why-reviews-matter|ai-review-requests-and-replies|review-widgets-and-social-posts)|tools\/(google-review-calculator|google-review-link-generator|review-request-templates|review-response-templates)|alternatives\/[^/]+|results\/(cooling-comfort-google-reviews|presidential-roofing))$/],
  // Ranking, SEO, local marketing and location pages: the only pages that offer the free audit.
  ["ranking", /^\/(guides\/[^/]*(seo|rank|google-maps|marketing|lead|ads|listings|aeo|chatgpt|website|customers|ai-mode|thumbtack|homeadvisor|lead-sources)[^/]*|services\/(local-seo|ai-search-optimization|contractor-websites)|marketing(\/.*)?|seo|locations(\/.*)?|restaurants|free-google-maps-audit)$/],
];

export function topicFor(pathname: string): Topic {
  const p = pathname.replace(/\/+$/, "") || "/";
  for (const [topic, re] of RULES) if (re.test(p)) return topic;
  return "general";
}

/**
 * The page's offer for the floating widget, phone bar and guide offer card. Pass reviewsActive=false (offer ended,
 * already claimed, or rendering on the server) and review pages get the reviews trial.
 */
export function offerFor(pathname: string, reviewsActive = true): LeadOffer {
  const topic = topicFor(pathname);
  if (topic === "verify") return VERIFY;
  if (topic === "ranking") return AUDIT;
  if (topic === "reviews") return reviewsActive ? REVIEWS : TRIALS.reviews;
  return TRIALS[topic];
}

/**
 * The offer for in-page buttons, bands and the header: trial or audit only (no phone-call or popup offers, so it is
 * the same in the server HTML and in the browser). Google profile pages get the audit, as their next step after verifying.
 */
export function pageOfferFor(pathname: string): LeadOffer {
  const topic = topicFor(pathname);
  if (topic === "ranking" || topic === "verify") return AUDIT;
  return TRIALS[topic === "reviews" ? "reviews" : topic];
}

/** Event the review-offer popup listens for, so other components can open it. */
export const OPEN_REVIEW_OFFER_EVENT = "tt:open-review-offer";
