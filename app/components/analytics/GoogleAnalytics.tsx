"use client";
// Google Analytics 4: visits and where they come from, for the Analytics page of our internal tools.
// Mounted only in the marketing layout. Loads only after the visitor turns on "Analytics" in Privacy choices,
// and stops when that consent is withdrawn. Never used for advertising. See docs/analytics.md.
import { useEffect } from "react";
import { readConsent } from "./AnalyticsProvider";

// Public measurement ID of the "tableturnerr-com" property (not a secret). The env var wins if set.
const GA_MEASUREMENT_ID = "G-9XH1E85X8S";

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

const denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
const switchKey = (id: string) => `ga-disable-${id}`;

function load(id: string) {
  if (window.gtag) return;
  const layer: unknown[] = (window.dataLayer = window.dataLayer || []);
  // Google's script only understands the arguments object itself, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  window.gtag("consent", "default", { ...denied, analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export default function GoogleAnalytics() {
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || GA_MEASUREMENT_ID;
    if (process.env.NODE_ENV !== "production") return;
    const switches = window as unknown as Record<string, boolean>;
    const apply = () => {
      const allowed = Boolean(readConsent()?.analytics);
      switches[switchKey(id)] = !allowed;
      if (allowed) load(id);
      window.gtag?.("consent", "update", { ...denied, analytics_storage: allowed ? "granted" : "denied" });
    };
    apply();
    window.addEventListener("tt-consent-changed", apply);
    return () => {
      window.removeEventListener("tt-consent-changed", apply);
      // Leaving the marketing pages for the portal or a report: nothing there is measured.
      switches[switchKey(id)] = true;
    };
  }, []);
  return null;
}
