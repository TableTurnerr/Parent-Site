// Shared "job software vs our sales and marketing CRM" positioning (owner request, 2026-12-05). Jobber, Housecall Pro and
// trade tools like them are built to organize jobs and technicians: schedule, dispatch, quotes, invoices, payments.
// TableTurnerr's CRM is built for sales and marketing: the automations that answer every lead, chase every quote and bring
// past customers back, so more jobs land on the calendar. Used on every best-crm-for-* guide, the CRM hub and the
// software comparison guides.
//
// Keep competitor claims to what their products are built around. Their marketing extras (review requests, AI answering,
// campaigns) differ by plan and add-on and change often, so the table says "depends on plan" rather than yes or no.

// Job software each trade commonly uses, naming Jobber or Housecall Pro where they're common in the trade, plus labels for
// the before/after stages of the job diagram. Keyed by /marketing trade slug, plus "contractors" for the general guide.
export const TRADE_POSITIONING = {
  handyman: { work: "handyman", tools: ["Jobber", "Housecall Pro"], call: "Call answered", quote: "Photo quote chased", repeat: "\"Anything else?\" job" },
  roofing: { work: "roofing", tools: ["AccuLynx", "JobNimbus", "Jobber"], call: "Lead answered in a minute", quote: "Inspection booked, estimate chased", repeat: "Storm check & referral" },
  hvac: { work: "HVAC", tools: ["ServiceTitan", "Housecall Pro", "Jobber"], call: "No-heat call answered", quote: "Replacement quote chased", repeat: "Tune-up & plan renewal" },
  electricians: { work: "electrical", tools: ["Jobber", "Housecall Pro", "ServiceTitan"], call: "Urgent call answered", quote: "Panel or EV quote chased", repeat: "Safety check & referral" },
  landscaping: { work: "landscaping", tools: ["Jobber", "LMN", "Aspire"], call: "Spring inquiry answered", quote: "Install quote chased", repeat: "Renewal & upsell" },
  "cleaning-services": { work: "cleaning", tools: ["Jobber", "ZenMaid", "BookingKoala"], call: "Quote request answered", quote: "First clean booked", repeat: "Win-back & referral" },
  "pest-control": { work: "pest control", tools: ["FieldRoutes", "PestPac", "GorillaDesk"], call: "Urgent call answered", quote: "One-time job turned into a plan", repeat: "Renewal & add-on" },
  painting: { work: "painting", tools: ["Jobber", "PaintScout", "DripJobs"], call: "Estimate visit booked", quote: "Proposal chased", repeat: "Next room & referral" },
  remodeling: { work: "remodeling", tools: ["Buildertrend", "JobTread", "Jobber"], call: "Lead qualified", quote: "Consult booked, nurtured", repeat: "Next project & referral" },
  plumbing: { work: "plumbing", tools: ["Jobber", "Housecall Pro", "ServiceTitan"], call: "Emergency call answered", quote: "Water heater quote chased", repeat: "Flush reminder & referral" },
  "holiday-lighting": { work: "holiday lighting", tools: ["Jobber", "Housecall Pro"], call: "Install inquiry answered", quote: "Design quote chased", repeat: "Next-season rebooking" },
  contractors: { work: "contracting", tools: ["Jobber", "Housecall Pro", "ServiceTitan"], call: "Call answered", quote: "Estimate followed up", repeat: "Repeat & referral" },
  "garage-door-repair": { work: "garage door", tools: ["Housecall Pro", "Workiz", "ServiceTitan"], call: "Broken-door call answered", quote: "Opener or door quote chased", repeat: "Tune-up reminder" },
  "tree-service": { work: "tree service", tools: ["Jobber", "ArboStar", "SingleOps"], call: "Storm call answered", quote: "Estimate chased", repeat: "Yearly pruning reminder" },
  "pressure-washing": { work: "pressure washing", tools: ["Jobber", "Housecall Pro"], call: "Instant quote sent", quote: "Booking confirmed", repeat: "Yearly repeat wash" },
  "fence-companies": { work: "fence", tools: ["Jobber", "Housecall Pro", "JobNimbus"], call: "Estimate visit booked", quote: "Quote chased, deposit taken", repeat: "Stain, gate & referral" },
  "concrete-contractors": { work: "concrete", tools: ["Jobber", "JobTread"], call: "Estimate booked", quote: "Quote chased, deposit taken", repeat: "Sealing & referral" },
  "deck-builders": { work: "deck", tools: ["Jobber", "Buildertrend", "JobTread"], call: "Consult booked", quote: "Winter nurture", repeat: "Staining & referral" },
};

/** ["A"] -> "A", ["A","B"] -> "A and B", ["A","B","C"] -> "A, B and C" */
export const list = (items) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const DEFAULT_TOOLS = ["Jobber", "Housecall Pro"];

/** "a roofing", "an HVAC", "an electrical" */
const withArticle = (word) => `${/^(a|e|i|o|u|hvac)/i.test(word) ? "an" : "a"} ${word}`;

/**
 * A seven-stage diagram of one job. The middle (schedule, work, invoice) is what job software runs; both ends (getting the
 * job, and getting the next one) are what our CRM runs. Stage labels are trade-specific so each page reads as its own.
 */
export const jobFlow = ({
  tools = DEFAULT_TOOLS,
  call = "Call answered",
  quote = "Quote followed up",
  repeat = "Repeat & referral",
  who = "home-service",
} = {}) => {
  const t = list(tools);
  const esc = (x) => x.replace(/&(?!amp;)/g, "&amp;");
  [call, quote, repeat] = [call, quote, repeat].map(esc);
  return `
<div class="job-flow is-split" role="img" aria-label="The stages of ${withArticle(who)} job. Before the job: ${call.toLowerCase()}, then ${quote.toLowerCase()}. During the job: scheduling and dispatch, the work, and the invoice, which ${t} ${tools.length > 1 ? "are" : "is"} built to run. After the job: the Google review, then ${repeat.toLowerCase()}. Our sales and marketing CRM runs the stages before and after the job.">
<p class="job-flow-title">Who runs which part of ${withArticle(who)} job</p>
<ol class="job-flow-steps">
<li class="is-crm"><span class="job-flow-step">${call}</span><span class="job-flow-note">Our CRM: text-back and AI answering</span></li>
<li class="is-crm"><span class="job-flow-step">${quote}</span><span class="job-flow-note">Our CRM: automatic follow-up</span></li>
<li class="is-ops"><span class="job-flow-step">Schedule &amp; dispatch</span><span class="job-flow-note">Job software</span></li>
<li class="is-ops"><span class="job-flow-step">The work</span><span class="job-flow-note">Job software and your crew</span></li>
<li class="is-ops"><span class="job-flow-step">Invoice &amp; payment</span><span class="job-flow-note">Job software</span></li>
<li class="is-crm"><span class="job-flow-step">Google review</span><span class="job-flow-note">Our CRM: request after every job</span></li>
<li class="is-crm"><span class="job-flow-step">${repeat}</span><span class="job-flow-note">Our CRM: campaigns to past customers</span></li>
</ol>
<p class="job-flow-legend"><span class="job-flow-key is-crm">Getting more jobs: our sales and marketing CRM</span><span class="job-flow-key is-ops">Organizing the job: ${t}</span></p>
</div>`;
};

/** Side-by-side: what job software is built for vs what our CRM is built for. */
export const crmVsTable = ({ tools = DEFAULT_TOOLS, plural = "home-service businesses" } = {}) => `
<table>
<thead><tr><th></th><th>${list(tools)} (job software)</th><th>TableTurnerr's sales and marketing CRM</th></tr></thead>
<tbody>
<tr><td><strong>Built to</strong></td><td>Organize the jobs you've already won</td><td>Win more jobs and bring customers back</td></tr>
<tr><td><strong>Mostly used by</strong></td><td>Your office and your techs in the field</td><td>Runs in the background on your phone line, inbox and customer list</td></tr>
<tr><td><strong>The question it answers</strong></td><td>"Who goes where today, and did we get paid?"</td><td>"Where does next month's work come from?"</td></tr>
<tr><td><strong>A call you can't answer</strong></td><td>Voicemail, unless you buy an answering add-on</td><td>A text back in seconds, or AI answers 24/7 and books it</td></tr>
<tr><td><strong>A quote that goes quiet</strong></td><td>Basic reminders on some plans; the rest is up to you</td><td>Texts and emails for weeks, written for ${plural}, that stop when they reply</td></tr>
<tr><td><strong>Past customers</strong></td><td>Saved as job history</td><td>Seasonal, maintenance and win-back campaigns that book repeat work</td></tr>
<tr><td><strong>Google reviews</strong></td><td>Depends on plan and add-ons</td><td>A request after every job, sent straight to your Google profile</td></tr>
<tr><td><strong>Who sets it up</strong></td><td>You switch features on and run them</td><td>We build every automation, write the messages and keep it running</td></tr>
<tr><td><strong>A good month looks like</strong></td><td>Smooth days, no double bookings, invoices paid fast</td><td>More calls answered, more quotes signed, more repeat jobs</td></tr>
</tbody>
</table>`;

/**
 * The full section: heading, trade-specific intro, diagram, table and the "keep both" rule.
 * @param {{ tools?: string[], plural?: string, intro?: string, heading?: string | false, call?: string, quote?: string, repeat?: string, who?: string, work?: string }} [opts]
 */
export const crmVsSection = ({
  tools = DEFAULT_TOOLS,
  plural = "home-service businesses",
  intro = "",
  heading,
  ...flow
} = {}) => `
${heading === false ? "" : `<h2>${heading || `${list(tools)} vs a sales and marketing CRM`}</h2>`}
${intro ? `<p>${intro}</p>
<p><strong>The short way to say it:</strong> ${list(tools)} keep a busy schedule running smoothly. Our CRM is what keeps the schedule full.</p>` : `<p>Here's the plain difference. ${list(tools)} ${tools.length > 1 ? "are" : "is"} built to organize work: who goes where, what the job costs, what got done and whether it's paid. That's operations. Our CRM is built for sales and marketing: catching every lead, chasing every quote, asking for every review and reminding past customers you exist. That's growth. One keeps a busy schedule running smoothly. The other is what keeps the schedule full.</p>`}
${jobFlow({ tools, ...flow })}
${crmVsTable({ tools, plural })}
<p>That's why we don't ask ${plural} to switch. Keep running jobs where you run them today. We add the sales and marketing side next to it, connect the two, and let finished jobs trigger the review request and the follow-up automatically.</p>`;

/** FAQ entries that every CRM page should answer. */
export const crmVsFaq = ({ tools = DEFAULT_TOOLS, plural = "home-service businesses" } = {}) => [
  [
    `How is TableTurnerr's CRM different from ${list(tools)}?`,
    `${list(tools)} ${tools.length > 1 ? "are" : "is"} built to organize jobs and technicians: scheduling, dispatch, quotes, invoices and payments. Our CRM is built for sales and marketing: answering every lead, following up on quotes, getting Google reviews and running campaigns that bring past customers back. Most ${plural} keep their job software and add ours next to it.`,
  ],
];

/** One-line positioning for the top-of-page summary callout. */
export const crmVsCallout = ({ tools = DEFAULT_TOOLS } = {}) =>
  `<p><strong>How we're different:</strong> ${list(tools)} organize the jobs you've already won. Our CRM is built for sales and marketing: automations that answer every lead, follow up on every quote and bring past customers back, so more jobs land on your calendar.</p>`;
