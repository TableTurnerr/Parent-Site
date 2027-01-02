// First-10-reviews offer. Mentioned only in the popup (components/growth/OfferPopup.tsx), nowhere else on the site.
// Runs through the end of December 15, 2026, US Eastern time; it stops on its own after that.
export const REVIEW_OFFER_ENDS_AT = Date.parse("2026-12-16T00:00:00-05:00");
export const reviewOfferActive = (now = Date.now()) => now < REVIEW_OFFER_ENDS_AT;
