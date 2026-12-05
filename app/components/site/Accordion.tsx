"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { capture } from "@/app/lib/analytics/client";
import { ANALYTICS_EVENTS } from "@/app/lib/analytics/events";

/**
 * Smoothly animated FAQ accordion (height + fade), one item open at a time.
 * Every answer is rendered in the server HTML (collapsed with CSS, not removed),
 * so search engines and AI answer tools can read the answers that match the
 * FAQPage schema.
 */
export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-faq-${i}`;
        return (
          <div key={it.q}>
            <button
              type="button"
              onClick={() => { setOpen(isOpen ? null : i); capture(isOpen ? ANALYTICS_EVENTS.faqClosed : ANALYTICS_EVENTS.faqOpened, { faq_index: i + 1 }); }}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink transition-colors hover:text-primary"
            >
              <span>{it.q}</span>
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-soft text-primary transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className={`overflow-hidden ${isOpen ? "" : "invisible"}`}>
                <p className="pb-5 pr-10 text-sm leading-relaxed text-ink-soft">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
