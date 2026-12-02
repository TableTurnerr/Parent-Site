// The roofing playbook: every roofing page on the site, grouped by the problem it solves (not by feature).
// Rendered on /marketing/roofing as "Start from your problem" and used to print the roofing sitemap
// (node scripts/niche-sitemap.mjs roofing). Paths that don't exist yet are skipped at render time, so a cluster can
// list a planned page before it's written.
//
// To replicate for another niche: copy this folder, keep the 7 problems, rewrite the words and paths for that trade.

export const hub = {
  trade: "roofing",
  heading: "Start from the problem that's costing you roofs",
  intro:
    "Every page we've written for roofers, grouped by the problem it fixes. Pick the one that sounds like your week, fix that first, then move to the next.",
  clusters: [
    {
      id: "found",
      problem: "Homeowners searching for a roofer don't find you",
      pain: "After a storm, people search \"roofer near me\" and call one of the first names they see. If that isn't you, the job is gone before you knew it existed.",
      fix: [
        "/marketing/roofing/google-business-profile",
        "/marketing/roofing/local-seo",
        "/marketing/roofing/ai-search-optimization",
        "/marketing/roofing/contractor-websites",
        "/marketing/roofing/social-media-posting",
      ],
      read: [
        "/guides/how-to-rank-higher-on-google-maps-for-roofers",
        "/guides/roofing-seo",
        "/guides/roofing-seo-keywords",
        "/guides/roofing-google-business-profile",
        "/guides/aeo-for-roofers",
        "/guides/best-roofing-websites",
        "/guides/roofing-website-cost",
        "/guides/google-business-profile-for-siding-and-gutter-companies",
      ],
    },
    {
      id: "verify",
      problem: "Your Google profile won't verify, or it got suspended",
      pain: "Roofing is one of the categories Google watches hardest because of storm chasers. A profile stuck in review or suspended means zero calls from the map.",
      fix: ["/marketing/roofing/google-business-profile"],
      read: [
        "/guides/roofing-google-business-profile-verification",
        "/guides/roofing-google-business-profile-suspended",
      ],
    },
    {
      id: "chosen",
      problem: "They find you, then hire someone else",
      pain: "A roof is a big, rare purchase. Homeowners compare reviews, photos and how long you've been around. Fewer, older reviews lose to the roofer down the road.",
      fix: ["/marketing/roofing/review-generation"],
      read: [
        "/guides/how-to-get-more-google-reviews-for-roofers",
        "/guides/roofing-review-management",
        "/guides/roofing-review-request-templates",
        "/guides/roofing-negative-reviews",
        "/guides/best-review-software-for-roofers",
        "/guides/roofing-storm-chasers",
        "/guides/roofing-before-and-after-photos",
        "/guides/roofing-referral-program",
      ],
      proof: "/results/presidential-roofing",
    },
    {
      id: "answer",
      problem: "Calls go to voicemail while you're on a roof",
      pain: "Most homeowners won't leave a message. They call the next roofer. One missed call after a hailstorm can be a full replacement.",
      fix: [
        "/marketing/roofing/missed-call-text-back",
        "/marketing/roofing/ai-answering-service",
        "/marketing/roofing/unified-inbox",
        "/marketing/roofing/call-tracking",
      ],
      read: [
        "/guides/best-answering-service-for-roofers",
        "/guides/best-ai-answering-service-for-roofers",
        "/guides/roofing-answering-service-cost",
        "/guides/best-virtual-assistant-for-roofers",
        "/guides/ai-texting-for-roofers",
        "/guides/roofing-text-message-templates",
        "/guides/roofing-phone-script",
        "/guides/roofing-lead-response-time",
        "/guides/roofing-storm-call-volume",
        "/guides/why-isnt-my-phone-ringing",
      ],
    },
    {
      id: "follow-up",
      problem: "Estimates go out and never come back",
      pain: "Roofing quotes get compared for weeks. The roofer who follows up politely for longest usually wins, and most roofers stop after one call.",
      fix: [
        "/marketing/roofing/crm-automation",
        "/marketing/roofing/estimates-invoices-payments",
        "/marketing/roofing/online-booking",
        "/marketing/roofing/email-sms-campaigns",
      ],
      read: [
        "/guides/best-crm-for-roofers",
        "/guides/gohighlevel-for-roofers",
        "/guides/best-roofing-sales-software",
        "/guides/how-to-follow-up-on-an-estimate",
      ],
    },
    {
      id: "software",
      problem: "You're not sure which software to run the business on",
      pain: "Measurements, estimates, crews, invoices, leads. There's a tool for each, and picking wrong means paying for two years of something your crew won't use.",
      fix: ["/marketing/roofing/crm-automation", "/marketing/roofing/estimates-invoices-payments"],
      read: [
        "/guides/best-roofing-software",
        "/guides/roofing-software-reviews",
        "/guides/acculynx-vs-jobnimbus",
        "/guides/acculynx-alternatives",
        "/guides/jobnimbus-alternatives",
        "/guides/best-roofing-estimating-software",
        "/guides/roofing-invoicing-software",
        "/guides/roofing-canvassing-apps",
        "/guides/gutter-company-software-reviews",
      ],
    },
    {
      id: "leads",
      problem: "You're paying for marketing and leads that don't turn into roofs",
      pain: "Shared leads sold to five roofers, an agency report full of impressions, ads that eat the budget in a week. The money goes out and the calendar stays thin.",
      fix: [
        "/marketing/roofing/maintenance-plans",
        "/marketing/roofing/hiring-pages",
      ],
      read: [
        "/guides/how-to-get-more-roofing-customers",
        "/guides/roofing-marketing-company",
        "/guides/roofing-marketing-ideas",
        "/guides/roofing-marketing-budget",
        "/guides/roofing-lead-generation-companies",
        "/guides/google-local-services-ads-for-roofers",
        "/guides/google-ads-for-roofers",
        "/guides/facebook-ads-for-roofers",
        "/guides/storm-damage-roofing-marketing",
      ],
    },
  ],
};
