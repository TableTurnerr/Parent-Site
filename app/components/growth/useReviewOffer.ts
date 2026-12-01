"use client";
// True in the browser if the first-10-reviews offer is still running and this browser hasn't claimed it. Always false
// on the server, so the offer never appears in server-rendered HTML (it's only ever shown after the page loads).
import { useSyncExternalStore } from "react";
import { reviewOfferActive } from "@/app/lib/review-offer";

const noop = () => () => {};
function available(): boolean {
  let claimed = false;
  try { claimed = localStorage.getItem("tt-offer-10-reviews") === "claimed"; } catch {}
  return reviewOfferActive() && !claimed;
}

export function useReviewOfferAvailable(): boolean {
  return useSyncExternalStore(noop, available, () => false);
}
