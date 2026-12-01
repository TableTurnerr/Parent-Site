"use client";
// The AI demo line as the lead magnet on AI answering pages (owner request 2026-11-30: make "call our AI right now"
// impossible to miss). Two pieces:
//  - DemoCallCard: a big, animated "call our AI now" card for the hero.
//  - DemoCallFloat: a floating, gently ringing call button that follows the visitor down the page. Bottom-left on
//    desktop (the "talk to us" widget owns bottom-right), just above the sticky CTA bar on phones. Dismissible for
//    the rest of the browser session.
// The number comes from app/lib/pricing.ts (client-safe), so it is the same everywhere on the site.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneCall, Sparkles, X } from "lucide-react";
import { DEMO_PHONE_DISPLAY, DEMO_PHONE_E164 } from "@/app/lib/pricing";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";

const DISMISS_KEY = "tt-demo-float-dismissed";

function useTrackCall(where: string) {
  const pathname = usePathname() ?? "/";
  return () => capture(ANALYTICS_EVENTS.primaryCtaClicked, { cta: `ai_demo_line_${where}`, page: pathname });
}

function RingingPhone({ size = "lg" }: { size?: "lg" | "sm" }) {
  const box = size === "lg" ? "h-16 w-16" : "h-11 w-11";
  const icon = size === "lg" ? "h-7 w-7" : "h-5 w-5";
  return (
    <span aria-hidden className={`relative grid ${box} shrink-0 place-items-center`}>
      <span className="tt-ring absolute inset-0 rounded-full bg-success/40" />
      <span className="tt-ring absolute inset-0 rounded-full bg-success/30" style={{ animationDelay: "0.8s" }} />
      <span className={`relative grid ${box} place-items-center rounded-full bg-success text-white shadow-[0_10px_30px_-8px_rgba(20,115,58,0.7)]`}>
        <PhoneCall className={`tt-wiggle ${icon}`} />
      </span>
    </span>
  );
}

export function DemoCallCard({ className = "" }: { className?: string }) {
  const track = useTrackCall("hero_card");
  return (
    <div className={`relative isolate mx-auto w-full max-w-sm lg:max-w-md ${className}`} data-analytics-section="ai_demo_card">
      <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-success/20 blur-3xl sm:-inset-6" />
      <div className="relative overflow-hidden rounded-[1.75rem] bg-night p-6 text-white shadow-[0_40px_90px_-40px_rgba(10,19,38,0.8)] sm:p-8">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white/85">
            <span className="h-2 w-2 rounded-full bg-success tt-blink" /> Live demo line
          </span>
          <div className="mt-6 flex items-center gap-4">
            <RingingPhone />
            <p className="text-2xl font-bold leading-tight sm:text-[1.7rem]">Call our AI receptionist right now</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            It picks up and answers like a receptionist would. Ask it anything, the way your customers would.
          </p>
          <a
            href={`tel:${DEMO_PHONE_E164}`}
            onClick={track}
            className="tt-glow mt-6 flex items-center justify-center gap-3 rounded-2xl bg-[#ffffff] px-5 py-4 text-2xl font-bold tracking-tight text-[#161a33] transition-transform hover:scale-[1.02] sm:text-3xl"
          >
            <PhoneCall className="h-6 w-6 text-[#14733a]" aria-hidden />
            {DEMO_PHONE_DISPLAY}
          </a>
          <div aria-hidden className="mt-5 flex items-center gap-3 rounded-xl bg-white/[0.06] px-4 py-3">
            <Sparkles className="h-4 w-4 shrink-0 text-white/70" />
            <span className="tt-wave tt-wave-light flex h-5 flex-1 items-end gap-1"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>
            <span className="text-xs font-semibold text-white/70">AI talking</span>
          </div>
          <p className="mt-4 text-center text-xs text-white/55">Free to try. No sign-up, just call.</p>
        </div>
      </div>
    </div>
  );
}

export function DemoCallFloat() {
  const track = useTrackCall("float");
  const [show, setShow] = useState(false);
  const [barUp, setBarUp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Slides in a moment after the page loads (so it's seen on the first screen, even on phones), unless the
    // visitor hid it earlier this session. On phones it sits above the sticky CTA bar once that bar is up.
    // Waits while the first-visit privacy banner is open, so the two never stack.
    const t = window.setInterval(() => {
      if (document.querySelector('[role="dialog"][aria-label="Privacy choices"]')) return;
      window.clearInterval(t);
      let d = false;
      try { d = sessionStorage.getItem(DISMISS_KEY) === "1"; } catch {}
      setShow(!d);
    }, 1200);
    const onScroll = () => setBarUp(window.scrollY > 600); // same threshold as StickyCta
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearInterval(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch {}
    capture(ANALYTICS_EVENTS.promotionClosed, { promotion: "ai_demo_float", trigger: "click" });
  };

  return (
    <div
      className={`fixed inset-x-3 z-40 transition-all duration-500 sm:inset-x-auto sm:left-5 sm:w-[22rem] lg:bottom-5 ${barUp ? "bottom-[5.25rem]" : "bottom-4"} ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-hidden={!show}
      data-analytics-section="ai_demo_float"
    >
      <div className="tt-float-bob relative flex items-center gap-3 rounded-2xl border border-white/10 bg-night py-2.5 pl-2.5 pr-10 text-white shadow-[0_24px_60px_-20px_rgba(10,19,38,0.75)]">
        <RingingPhone size="sm" />
        <a href={`tel:${DEMO_PHONE_E164}`} onClick={track} tabIndex={show ? 0 : -1} className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">Hear our AI answer, live</span>
          <span className="block truncate text-lg font-bold leading-tight">Call {DEMO_PHONE_DISPLAY}</span>
        </a>
        <button
          type="button"
          onClick={dismiss}
          tabIndex={show ? 0 : -1}
          aria-label="Hide the demo line button"
          className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
