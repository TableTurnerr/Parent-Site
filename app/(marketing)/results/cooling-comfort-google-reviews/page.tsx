// Cooling Comfort Inc. (Inglewood, CA), second case study: Google reviews. Facts from the TableTurnerr owner (2026-11-30):
// 30 Google reviews in 25 days on the newly verified profile (see /results/cooling-comfort for the verification), asked
// from a list of fewer than 100 past customers, on track for 100+ reviews in under 3 months; his new website (built by us)
// brings in customers and we post on his social media. Google showed 5.0 stars and 31 reviews on 2026-11-30 (the 31st
// predates the campaign). The review photo shows only a customer first name (owner OK, 2026-11-30); CRM screenshot names and numbers blurred. Add nothing beyond this without the owner's OK.
// 2027-01-01: owner asked for the current count; Google showed 71 reviews at 5.0 stars that day (results.mjs googleNow).
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Camera, Globe, MessageSquareText, Send, Share2, Star, Users } from "lucide-react";
import PlainImage from "@/app/components/site/PlainImage";
import JsonLd from "@/app/components/site/JsonLd";
import { CallNowBand } from "@/app/components/growth/ContactCtas";
import { AuditBand, Crumbs, NextSteps } from "@/app/components/growth/Growth";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/app/lib/schema";
import { googleNow } from "@/app/lib/growth";

const base = "https://www.tableturnerr.com";
const now = googleNow["cooling-comfort"];
const path = "/results/cooling-comfort-google-reviews";
const h1 = "30 Google reviews in 25 days for an Inglewood HVAC company";
const description =
  `How Cooling Comfort Inc. got 30 Google reviews in 25 days from fewer than 100 past customers, and reached ${now.reviews} at ${now.rating} stars by ${now.checked}.`;
const IMG = "/images/results";

export const metadata: Metadata = {
  title: { absolute: "Cooling Comfort: 30 Google Reviews in 25 Days" },
  description,
  alternates: { canonical: `${base}${path}` },
  openGraph: { title: h1, description, url: `${base}${path}`, type: "article" },
};

const STATS: [string, string][] = [
  ["30", "new Google reviews"],
  ["25 days", "start to 30"],
  ["<100", "past customers asked"],
  [String(now.reviews), `reviews at ${now.rating} stars today`],
];

const STEPS: { icon: typeof Users; title: string; body: React.ReactNode }[] = [
  {
    icon: BadgeCheck,
    title: "Got the profile verified first",
    body: (
      <>
        Reviews only count on a profile you control. Cooling Comfort&apos;s had been stuck unverified for months; after one
        free call with us it was verified in 3 days. <Link href="/results/cooling-comfort">Read that story</Link>.
      </>
    ),
  },
  {
    icon: Users,
    title: "Brought in his past customers",
    body: <>We imported his customer list, fewer than 100 people, into the CRM we set up for him. No buying lists, no strangers: only people he had already worked for.</>,
  },
  {
    icon: Camera,
    title: "Sent a personal request with a photo",
    body: (
      <>
        Every customer got a text in Sylvester&apos;s name with a photo made just for them: Sylvester and his twins saying
        &quot;Hey&quot; plus the customer&apos;s first name. People answer a friendly face much faster than a template.
      </>
    ),
  },
  {
    icon: Send,
    title: "Tracked every click, followed up once",
    body: <>The CRM moves each customer from &quot;review requested&quot; to &quot;review link clicked&quot;, so a single polite reminder went only to the people who hadn&apos;t got to it yet. Every customer was asked, not just the happy ones, which keeps the profile within Google&apos;s rules.</>,
  },
];

/** Progress bar: today's Google count (results.mjs googleNow) against the 100-review goal. */
function ProgressToGoal() {
  return (
    <figure className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">On track</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">100+ reviews in under 3 months</p>
        </div>
        <p className="text-sm text-ink-soft"><strong className="text-ink">{now.reviews}</strong> of 100 on {now.checked}</p>
      </div>
      <div className="relative mt-8" aria-hidden>
        <div className="h-4 overflow-hidden rounded-full bg-line/70">
          <div className="h-full rounded-full bg-gradient-to-r from-primary to-[#f5b400]" style={{ width: `${Math.min(now.reviews, 100)}%` }} />
        </div>
        <div className="absolute -top-2 h-8 w-1 -translate-x-1/2 rounded-full bg-ink" style={{ left: `${Math.min(now.reviews, 100)}%` }} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-ink-soft sm:text-sm">
        <span><strong className="block text-ink">Day 0</strong>Profile verified</span>
        <span className="text-center"><strong className="block text-ink">Day 25</strong>30 new reviews</span>
        <span className="text-right"><strong className="block text-ink">{now.checked}</strong>{now.reviews} reviews, {now.rating} stars</span>
      </div>
      <figcaption className="sr-only">30 new Google reviews after 25 days and {now.reviews} in total on {now.checked}. The goal is 100 or more in under three months.</figcaption>
    </figure>
  );
}

/** 100 dots, 30 lit: even counting a full 100 past customers, 3 in 10 left a review. */
function CustomerDots() {
  return (
    <figure className="card p-6 sm:p-8">
      <div className="grid grid-cols-10 gap-1.5 sm:gap-2" aria-hidden>
        {Array.from({ length: 100 }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-full ${i < 30 ? "bg-[#f5b400] shadow-[0_0_10px_rgba(245,180,0,0.55)]" : "bg-line/80"}`}
          />
        ))}
      </div>
      <figcaption className="mt-5 text-sm text-ink-soft">
        <strong className="text-ink">3 in 10, at least.</strong> Each dot is one past customer. He had fewer than 100, so
        30 reviews means more than 3 in every 10 people he asked left one.
      </figcaption>
    </figure>
  );
}

/** Phone-style mockup of the request, using the real personalized photo. */
function RequestMockup() {
  return (
    <div className="mx-auto w-full max-w-[22rem] rounded-[2.2rem] border border-line bg-bg p-3 shadow-[0_40px_90px_-45px_rgba(10,19,38,0.7)]">
      <div className="rounded-[1.7rem] bg-surface p-3">
        <div className="flex items-center gap-2 border-b border-line pb-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">CC</span>
          <span className="text-sm font-semibold text-ink">Cooling Comfort Inc.</span>
        </div>
        <div className="mt-3 overflow-hidden rounded-2xl rounded-br-sm bg-primary/15">
          <span className="relative block aspect-square">
            <PlainImage
              src={`${IMG}/cooling-comfort-review-photo-named.webp`}
              alt="Sylvester, the owner of Cooling Comfort, with his twins in a holiday photo captioned 'Hey Chauncy!!' with the customer's first name"
              width={601}
              height={600}
              className="absolute inset-0 h-full w-full object-cover"
              priority
            />
          </span>
          <p className="px-3 py-2.5 text-[0.8rem] leading-snug text-ink">
            Hey Chauncy, this is Sylvester with Cooling Comfort Inc. Would you mind taking a second to leave us a review? Here&apos;s the link:
            <span className="text-primary underline"> review link</span>
          </p>
        </div>
        <p className="mt-2.5 w-fit rounded-2xl rounded-bl-sm bg-bg px-3 py-2 text-[0.8rem] text-ink">Loved an image</p>
        <p className="mx-auto mt-3 w-fit rounded-full border border-line bg-bg px-3 py-1 text-[0.75rem] text-ink-soft">
          <span className="text-star">★★★★★</span> New Google review
        </p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          generateArticleSchema({ title: h1, description, url: `${base}${path}`, datePublished: "2026-11-30", dateModified: now.iso }),
          generateBreadcrumbSchema([
            { name: "Home", url: base },
            { name: "Results", url: `${base}/results` },
            { name: "Cooling Comfort: Google reviews", url: `${base}${path}` },
          ]),
        ]}
      />
      <section className="hero-wash relative overflow-hidden pt-36 md:pt-44">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-tt relative pb-14 md:pb-20">
          <Crumbs items={[["/", "Home"], ["/results", "Results"], [path, "Cooling Comfort: Google reviews"]]} />
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <span className="eyebrow">Case study · HVAC · Google reviews</span>
              <h1 className="display mt-6 text-ink">{h1}</h1>
              <p className="lead mt-6">
                First we got Cooling Comfort&apos;s Google profile verified. Then we asked his past customers for a review,
                with a personal photo from the owner. 25 days later: 30 new Google reviews. On {now.checked}, Google
                showed {now.reviews}, still at {now.rating} stars.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
                {STATS.map(([v, l]) => (
                  <div key={l} className="card min-w-0 p-3.5 sm:p-5">
                    <p className="font-display text-2xl font-bold text-ink sm:text-3xl">{v}</p>
                    <p className="mt-1 text-xs text-ink-soft sm:text-sm">{l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <RequestMockup />
              <p className="mx-auto mt-4 max-w-[22rem] text-center text-sm text-ink-soft">
                A real request. Every photo and every text says &quot;Hey&quot; plus that customer&apos;s own first name.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-tt grid gap-8 lg:grid-cols-2">
          <ProgressToGoal />
          <CustomerDots />
        </div>
      </section>

      <section className="section">
        <div className="container-tt growth-prose max-w-3xl">
          <h2>The starting point</h2>
          <p>
            Cooling Comfort Inc. is a veteran-owned HVAC company in Inglewood, California, run by Sylvester. Its Google
            profile had only just been verified, after months stuck (we helped with that on a free call). A brand-new
            profile with no reviews loses to every competitor on the map, because homeowners pick the company with the
            stars.
          </p>
          <p>
            Sylvester had happy customers, fewer than 100 of them, but like most owners he had never asked for reviews. The
            goal: turn that list into Google reviews quickly, without breaking Google&apos;s rules.
          </p>
        </div>
        <div className="container-tt mt-10 grid max-w-5xl gap-5 sm:grid-cols-2">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">Step {i + 1}</p>
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-tt">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Behind the scenes</span>
            <h2 className="display-2 mt-5 text-ink">What it looks like in his CRM</h2>
            <p className="lead mt-4">
              A real conversation from Cooling Comfort&apos;s inbox. Customer names and numbers are blurred. The request
              goes out, the customer reacts, and the CRM moves them along on its own.
            </p>
          </div>
          <figure className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-line shadow-[0_40px_90px_-50px_rgba(10,19,38,0.6)]">
            <PlainImage
              src={`${IMG}/cooling-comfort-crm-inbox.webp`}
              alt="Cooling Comfort's CRM inbox: a personal review request with a photo, the customer's reaction, and the contact moving from Review Requested to Review Link Clicked. Names and numbers blurred."
              width={1600}
              height={858}
              className="h-auto w-full"
            />
          </figure>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-ink-soft">
            Tags like <em>first-time-import</em>, <em>review-reactivation</em> and <em>review-link-clicked</em> show where
            each customer is, so nobody gets asked twice by accident.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-tt grid items-center gap-10 lg:grid-cols-12">
          <div className="growth-prose lg:col-span-6">
            <h2>The result</h2>
            <p>
              <strong>30 new Google reviews in 25 days, at 5.0 stars.</strong> Google now shows Cooling Comfort with a full
              five-star rating, and the reviews keep arriving. At this pace he&apos;s on track for more than 100 reviews in
              under three months.
            </p>
            <p>
              For a local HVAC company, that changes what a homeowner sees when the AC quits: a verified profile, a 5.0
              rating and dozens of recent reviews, instead of a blank listing.
            </p>
            <p>
              Want to know how many you&apos;d need to pass your competitors? Try the{" "}
              <Link href="/tools/google-review-calculator">Google review calculator</Link>, or read{" "}
              <Link href="/guides/ask-past-customers-for-google-reviews">how to ask past customers for reviews</Link>.
            </p>
          </div>
          <figure className="lg:col-span-6">
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-line bg-[#202124] shadow-[0_40px_90px_-50px_rgba(10,19,38,0.7)]">
              <PlainImage
                src={`${IMG}/cooling-comfort-google-rating.webp`}
                alt="Cooling Comfort Inc. on Google: 5.0 stars, 31 Google reviews, HVAC contractor"
                width={481}
                height={344}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-ink-soft">
              Cooling Comfort on Google, November 30, 2026. One of the 31 reviews was there before the campaign.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-tt">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">And the rest of the system</span>
            <h2 className="display-2 mt-5 text-ink">A website and social posts that bring in customers too</h2>
          </div>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            <figure className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-line shadow-[0_40px_90px_-50px_rgba(10,19,38,0.6)]">
                <div className="flex items-center gap-1.5 border-b border-line bg-bg px-4 py-2.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 truncate text-xs text-ink-soft">coolingcomforthvac.com</span>
                </div>
                <PlainImage
                  src={`${IMG}/cooling-comfort-website.webp`}
                  alt="The Cooling Comfort Inc. website we built: Dependable HVAC Contractor in Inglewood, CA, with Get a Free Quote and Call buttons"
                  width={1040}
                  height={628}
                  className="h-auto w-full"
                />
              </div>
            </figure>
            <div className="space-y-5 lg:col-span-5">
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary"><Globe className="h-5 w-5" aria-hidden /></span>
                  <h3 className="text-lg font-bold text-ink">A new website that books jobs</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  We built <a href="https://coolingcomforthvac.com/" target="_blank" rel="noopener">coolingcomforthvac.com</a>:
                  fast on a phone, with call and free-quote buttons up top and pages for his services and the towns he serves.
                  It&apos;s bringing him customers on its own.
                </p>
              </div>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary"><Share2 className="h-5 w-5" aria-hidden /></span>
                  <h3 className="text-lg font-bold text-ink">Social posts, done for him</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  We post content to his social media for him, so people who look him up see an active, real business.
                  See <Link href="/services/social-media-posting">social media posting</Link>.
                </p>
              </div>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary"><MessageSquareText className="h-5 w-5" aria-hidden /></span>
                  <h3 className="text-lg font-bold text-ink">Every lead in one inbox</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Calls, texts and replies land in the same CRM that sends the review requests. See{" "}
                  <Link href="/services/crm-automation">CRM and follow-up automation</Link>.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link href="/services/review-generation" className="btn btn-primary">
              <Star className="h-4 w-4" aria-hidden /> Get reviews like this <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CallNowBand title="Want 30 reviews in a month? Call us" />
      <AuditBand title="See how your Google profile stacks up first" />
      <NextSteps
        items={[
          ["/results/cooling-comfort", "Cooling Comfort: verified in 3 days", "How we got his Google profile verified after months stuck."],
          ["/results/presidential-roofing", "Presidential Roofing", "How a Utah roofer went from 27 to 43 Google reviews in 20 days."],
          ["/services/review-generation", "Google review generation", "A personal request after every job, to every customer."],
        ]}
      />
    </>
  );
}
