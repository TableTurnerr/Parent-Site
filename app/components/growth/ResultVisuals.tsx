// Small inline-SVG visuals for the client results that aren't Presidential Roofing (that one has ReviewGrowthChart).
// Same frame as ReviewGrowthChart (320x200 viewBox, `compact` drops the caption) and theme-token colours only, so they
// follow light and dark mode. Every number here is owner-confirmed and already on the case pages:
//   - Cooling Comfort reviews: 30 Google reviews in 25 days, 5.0 stars, from fewer than 100 past customers.
//   - Cooling Comfort verification: stuck unverified for months, verified 3 days after one free call.
//   - Seasons Taiwanese Eatery: 500+ customers brought in (2025).
// Nothing is plotted between real numbers: no daily counts, no dates, no curves. Add nothing without the owner's OK.
import { Phone } from "lucide-react";

type VisualProps = {
  /** Unique per page: used for the SVG title/description ids (and pattern ids). */
  id?: string;
  /** Smaller version without the caption, for use inside a card. */
  compact?: boolean;
  className?: string;
};

/** Points for a five-point star centred on (cx, cy). */
function starPoints(cx: number, cy: number, r: number) {
  const inner = r * 0.46;
  return Array.from({ length: 10 }, (_, i) => {
    const rad = ((i * 36 - 90) * Math.PI) / 180;
    const len = i % 2 === 0 ? r : inner;
    return `${(cx + len * Math.cos(rad)).toFixed(2)},${(cy + len * Math.sin(rad)).toFixed(2)}`;
  }).join(" ");
}

/**
 * Cooling Comfort, Google reviews: a 10x10 grid where each dot is one past customer and 30 of them are gold stars
 * (one per review), next to the 5.0 rating and the headline count. He had fewer than 100 customers, so drawing a full
 * 100 understates the real share: at least 3 in 10 left a review.
 */
export function ReviewDotsVisual({ id = "review-dots", compact = false, className = "" }: VisualProps) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const x0 = 16, y0 = 22, cell = 14;
  const reviews = 30;

  return (
    <figure className={className}>
      <svg viewBox="0 0 320 200" role="img" aria-labelledby={`${titleId} ${descId}`} className="h-auto w-full">
        <title id={titleId}>Cooling Comfort Inc.: 30 Google reviews in 25 days at 5.0 stars</title>
        <desc id={descId}>
          A grid of 100 dots, one per past customer, with 30 of them drawn as gold stars for 30 Google reviews. Cooling
          Comfort had fewer than 100 past customers, so at least 3 in 10 of the people asked left a review. Rating: 5.0 stars.
        </desc>

        {/* 100 customers, the first 30 are reviews */}
        {Array.from({ length: 100 }, (_, i) => {
          const cx = x0 + (i % 10) * cell + cell / 2;
          const cy = y0 + Math.floor(i / 10) * cell + cell / 2;
          return i < reviews ? (
            <polygon key={i} points={starPoints(cx, cy, 6.2)} className="fill-star" />
          ) : (
            <circle key={i} cx={cx} cy={cy} r="3.2" className="fill-line" />
          );
        })}

        {/* legend under the grid */}
        <polygon points={starPoints(21, 182, 5)} className="fill-star" />
        <text x="30" y="186" className="fill-muted" fontSize="10.5">1 review</text>
        <circle cx="88" cy="182" r="3.2" className="fill-line" />
        <text x="96" y="186" className="fill-muted" fontSize="10.5">1 past customer</text>

        {/* rating */}
        {[0, 1, 2, 3, 4].map((s) => (
          <polygon key={s} points={starPoints(184 + s * 15, 34, 6.5)} className="fill-star" />
        ))}
        <text x="258" y="38.5" className="fill-ink" fontSize="13" fontWeight="700">5.0</text>

        {/* headline */}
        <text x="176" y="98" className="fill-ink" fontSize="48" fontWeight="700" letterSpacing="-1">30</text>
        <text x="178" y="120" className="fill-ink-soft" fontSize="12.5" fontWeight="600">reviews · 25 days</text>
        <line x1="178" x2="306" y1="136" y2="136" className="stroke-line" strokeWidth="1" />
        <text x="178" y="157" className="fill-success" fontSize="13" fontWeight="700">At least 3 in 10</text>
        <text x="178" y="173" className="fill-muted" fontSize="11">customers left one</text>
      </svg>
      {!compact && (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
          Each dot is one past customer and each star is one Google review. Cooling Comfort had fewer than 100 customers,
          so 30 reviews means at least 3 in every 10 people asked left one, all at 5.0 stars.
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Cooling Comfort, verification: a before/after track. A long hatched "months stuck" stretch (shortened, with a break
 * mark, since we don't have exact dates), the one free call, then a short green 3-day stretch to the verified badge.
 */
export function VerifyTimelineVisual({ id = "verify-timeline", compact = false, className = "" }: VisualProps) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const hatchId = `${id}-hatch`;
  const y = 102;         // track centre line
  const a = 34;          // start: unverified
  const b = 206;         // the free call
  const c = 282;         // verified
  const mid = (a + b) / 2;

  return (
    <figure className={className}>
      <svg viewBox="0 0 320 200" role="img" aria-labelledby={`${titleId} ${descId}`} className="h-auto w-full">
        <title id={titleId}>Cooling Comfort Inc.: Google profile verified 3 days after one free call, after months stuck</title>
        <desc id={descId}>
          A timeline, not to scale. A long grey stretch: months with the Google Business Profile stuck unverified. Then one
          free consultation call. Then a short green stretch of 3 days, ending with the profile verified.
        </desc>
        <defs>
          <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" className="stroke-line" strokeWidth="2.5" />
          </pattern>
        </defs>

        <text x="16" y="26" className="fill-muted" fontSize="10.5" fontWeight="700" letterSpacing="1.2">GOOGLE BUSINESS PROFILE</text>

        {/* months stuck: hatched, with a break mark to show it's shortened */}
        <rect x={a} y={y - 7} width={b - a} height="14" rx="7" className="fill-surface-2" />
        <rect x={a} y={y - 7} width={b - a} height="14" rx="7" fill={`url(#${hatchId})`} className="stroke-line" strokeWidth="1" />
        <g>
          <path d={`M ${mid - 6} ${y + 12} L ${mid - 1} ${y - 12} M ${mid + 2} ${y + 12} L ${mid + 7} ${y - 12}`} className="stroke-bg" strokeWidth="6" />
          <path d={`M ${mid - 6} ${y + 12} L ${mid - 1} ${y - 12} M ${mid + 2} ${y + 12} L ${mid + 7} ${y - 12}`} className="stroke-muted" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* 3 days: short and solid */}
        <rect x={b} y={y - 7} width={c - b} height="14" className="fill-success" />

        {/* start badge: unverified */}
        <circle cx={a} cy={y} r="15" style={{ fill: "var(--tt-bad-soft)", stroke: "var(--tt-bad)" }} strokeWidth="1.5" />
        <path d={`M ${a - 5} ${y - 5} L ${a + 5} ${y + 5} M ${a + 5} ${y - 5} L ${a - 5} ${y + 5}`} style={{ stroke: "var(--tt-bad)" }} strokeWidth="2.4" strokeLinecap="round" />
        <text x={a - 15} y={y - 26} className="fill-ink-soft" fontSize="11.5" fontWeight="600">Unverified</text>

        {/* the call */}
        <circle cx={b} cy={y} r="14" className="fill-primary stroke-bg" strokeWidth="3" />
        <Phone x={b - 7} y={y - 7} width={14} height={14} strokeWidth={2.4} className="text-primary-ink" aria-hidden />
        <text x={b} y={y - 26} textAnchor="middle" className="fill-primary" fontSize="11.5" fontWeight="700">1 free call</text>

        {/* end badge: verified, with a soft halo */}
        <circle cx={c} cy={y} r="25" className="fill-success" opacity="0.15" />
        <circle cx={c} cy={y} r="17" className="fill-success" />
        <path d={`M ${c - 7} ${y + 0.5} L ${c - 2} ${y + 5.5} L ${c + 7.5} ${y - 5}`} fill="none" className="stroke-primary-ink" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x={c} y={y - 32} textAnchor="middle" className="fill-success" fontSize="11.5" fontWeight="700">Verified</text>

        {/* duration brackets */}
        <path d={`M ${a} ${y + 26} V ${y + 31} H ${b - 6} V ${y + 26}`} fill="none" className="stroke-line" strokeWidth="1.5" />
        <text x={mid} y={y + 52} textAnchor="middle" className="fill-ink-soft" fontSize="16" fontWeight="700">Months</text>
        <text x={mid} y={y + 68} textAnchor="middle" className="fill-muted" fontSize="11">stuck, trying alone</text>

        <path d={`M ${b + 6} ${y + 26} V ${y + 31} H ${c} V ${y + 26}`} fill="none" className="stroke-success" strokeWidth="1.5" />
        <text x={(b + 6 + c) / 2} y={y + 52} textAnchor="middle" className="fill-success" fontSize="16" fontWeight="700">3 days</text>
        <text x={(b + 6 + c) / 2} y={y + 68} textAnchor="middle" className="fill-muted" fontSize="11">after the call</text>
      </svg>
      {!compact && (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
          Months stuck unverified, one free call, then verified 3 days later. The grey stretch is shortened to fit: we
          show the two lengths we know, not dates.
        </figcaption>
      )}
    </figure>
  );
}

/** One small person: head and shoulders, centred on (cx, cy). */
function Person({ cx, cy, className }: { cx: number; cy: number; className: string }) {
  return (
    <g className={className}>
      <circle cx={cx} cy={cy - 4.5} r="3.8" />
      <path d={`M ${cx - 7} ${cy + 9} A 7 7 0 0 1 ${cx + 7} ${cy + 9} Z`} />
    </g>
  );
}

/**
 * Seasons Taiwanese Eatery: 50 figures in a 10x5 grid, each standing for 10 customers (500), then a dashed "+" for
 * the "plus" in 500+. No breakdown by month or channel, because we don't have one.
 */
export function CustomersVisual({ id = "customers", compact = false, className = "" }: VisualProps) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const x0 = 16, y0 = 40, cw = 24, ch = 23;

  return (
    <figure className={className}>
      <svg viewBox="0 0 320 200" role="img" aria-labelledby={`${titleId} ${descId}`} className="h-auto w-full">
        <title id={titleId}>Seasons Taiwanese Eatery: 500+ customers brought in during 2025</title>
        <desc id={descId}>
          Fifty person icons in five rows of ten, each standing for 10 customers, so 500 in all, followed by a plus sign for
          more than 500. Seasons Taiwanese Eatery in Honolulu, 2025.
        </desc>

        <text x="16" y="26" className="fill-muted" fontSize="10.5" fontWeight="700" letterSpacing="1.2">CUSTOMERS BROUGHT IN · 2025</text>

        {Array.from({ length: 50 }, (_, i) => (
          <Person
            key={i}
            cx={x0 + (i % 10) * cw + cw / 2}
            cy={y0 + Math.floor(i / 10) * ch + ch / 2 - 1}
            className={Math.floor(i / 10) % 2 === 0 ? "fill-primary" : "fill-primary opacity-80"}
          />
        ))}

        {/* the "+" in 500+ */}
        <circle cx="286" cy={y0 + (5 * ch) / 2 - 6} r="17" fill="none" className="stroke-primary" strokeWidth="1.8" strokeDasharray="4 3.5" />
        <path d={`M 286 ${y0 + (5 * ch) / 2 - 13} V ${y0 + (5 * ch) / 2 + 1} M 279 ${y0 + (5 * ch) / 2 - 6} H 293`} className="stroke-primary" strokeWidth="2.6" strokeLinecap="round" />
        <text x="286" y={y0 + (5 * ch) / 2 + 26} textAnchor="middle" className="fill-muted" fontSize="10.5">and more</text>

        {/* legend and total */}
        <line x1="16" x2="304" y1="166" y2="166" className="stroke-line" strokeWidth="1" />
        <Person cx={24} cy={182} className="fill-primary" />
        <text x="36" y="189" className="fill-muted" fontSize="11">= 10 customers</text>
        <text x="304" y="191" textAnchor="end" className="fill-ink" fontSize="20" fontWeight="700">500+</text>
      </svg>
      {!compact && (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
          Each figure stands for 10 customers: 500+ brought in for Seasons in 2025, the number we published with their
          videos at the time.
        </figcaption>
      )}
    </figure>
  );
}
