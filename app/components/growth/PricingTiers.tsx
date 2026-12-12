import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { growthSite } from "@/app/lib/growth";
export function CustomPricingBar() {
  return (
    <div className="mt-8 rounded-3xl border-2 border-primary bg-primary-soft/40 p-6 sm:p-8" id="custom">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            <MessageSquare className="h-4 w-4" aria-hidden /> Custom pricing
          </p>
          <h3 className="mt-2 text-2xl font-bold text-ink">Only need one piece? Call us for custom pricing.</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Just reviews, just AI answering, or more than one location? Tell us about your business and we&apos;ll price it honestly.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <a href={`tel:${growthSite.phoneE164}`} className="btn btn-primary w-full">
            <Phone className="h-4 w-4" aria-hidden /> Call us: {growthSite.phoneDisplay}
          </a>
          <a href={growthSite.bookingUrl} className="btn btn-ghost w-full">
            Book a call <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/** One line under the plans: the terms. */
export function PricingNote() {
  return (
    <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-ink-soft">
      Month to month, no contracts and no penalties. Pay yearly and get 2 months free.
    </p>
  );
}
