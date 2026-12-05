// "Software reviews" guides, batch 11 (added 2026-12-01 evening by the daily growth run). Next idea from
// research/gsc-keywords-2026-11-30.md ("more product reviews: GorillaDesk, Kickserv, ..."). Same theme as the other
// software-review pages: field service software runs the jobs you already have; a CRM with automations is built to get
// more jobs. Small crews often need less than they're sold; growing crews should keep their job software and add a CRM.
//
// Query targeted:
// 1. kickserv-reviews: kickserv reviews, kickserv pricing, is kickserv worth it, kickserv vs jobber.
//    Intent: a small contractor (handyman, cleaning, HVAC, plumbing, pest, appliance repair) looking for cheaper job
//    software than Jobber or Housecall Pro and checking whether Kickserv is any good.
//    Page 1 on 2026-12-01: review sites (Capterra, G2, GetApp, Software Advice) quoting conflicting starting prices
//    ($19, $39, $60), plus ServiceTitan's competitor review (Mar 2026). Nobody explains the per-user maths, the
//    QuickBooks Desktop surcharge or that review requests sit on the top plan. That's the gap this page fills.
//
// Sources read 2026-12-01: Kickserv pricing page (Start $60/mo 5 users, Run $119/mo 10 users, Scale $199/mo 20 users,
// 20% off annual, 30-day free trial, QuickBooks Desktop +$50/mo on Run, "Reviews" listed under Scale, Kickback 5% discount
// with online-payment minimums, integrations Mailchimp/Podium/QuickBooks/Stripe); ServiceTitan's Kickserv review
// (Mar 26 2026, accurate as of Feb 2026: G2 4.5/5, TrustRadius 9.3/10, pros and cons from G2 reviewers);
// Trustpilot kickserv.com (claimed profile, 0 reviews); Make's community-built Kickserv integration page.
// Capterra and G2 blocked automated reads, so no ratings are quoted from them directly.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. FieldTask claims limited to OWNER-FACTS.md and fieldtask.io/features.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const KS_PRICE = (t = "Kickserv's pricing page") => A("https://www.kickserv.com/pricing", t);
const ST_REVIEW = (t = "ServiceTitan's Kickserv review") => A("https://www.servicetitan.com/blog/kickserv-review", t);
const TP = (t = "Trustpilot") => A("https://www.trustpilot.com/review/kickserv.com", t);
const MAKE = (t = "a community-built Kickserv app on Make") => A("https://www.make.com/integrations/kickserv-community", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software yet? We import your customer list.`;
const FIELDTASK = `If you also need the job side, ${A("https://fieldtask.io/features", "FieldTask")} is a separate add-on that runs inside HighLevel: dispatch, scheduling and routes, work orders with the customer's history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM. Ask us about it.`;

export const guidesSw11 = [
  // ---------------------------------------------------------------- 1. Kickserv reviews
  {
    slug: "kickserv-reviews",
    path: "/guides/kickserv-reviews",
    title: "Kickserv Reviews 2026: Real Pricing, Pros, Cons & Who It Fits",
    description: "Kickserv reviewed for contractors: the real plan prices ($60 to $199 a month), cost per user, what's only on the top plan, what reviewers like and dislike, and who it fits.",
    h1: "Kickserv reviews: is Kickserv worth it for a small contractor?",
    lede: "Kickserv is low-cost job software for small home-service crews: its own pricing page lists three plans, Start at $60 a month for 5 users, Run at $119 for 10 users and Scale at $199 for 20 users, with a 30-day free trial and 20% off if you pay yearly. Reviewers like how easy scheduling and invoicing are; the common complaints are a cluttered calendar, no built-in CRM and no inventory tracking. It fits a 2- to 10-person shop that wants simple scheduling and QuickBooks Online sync without paying Jobber or Housecall Pro prices.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Cheap job software is fine. Is your phone ringing enough?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Kickserv publishes its prices, and they're low for what you get: $60, $119 or $199 a month, each covering a set number of users. Scheduling, estimates, invoices, reminders and QuickBooks Online sync are on every plan. Dispatch mapping and GPS check-ins start on Run. Review features are listed only on Scale. QuickBooks Desktop costs $50 a month extra on Run. It's a good pick for a small crew on a budget. It won't bring you new customers on its own.</p></div>

<p>This Kickserv review looks at it the way a home-service owner would before signing up: what it costs once you add your crew, what each plan leaves out, what reviewers say, and where you'd need something else. We don't sell Kickserv and don't get paid if you buy it. Prices are from ${KS_PRICE()}, read December 1, 2026. Check it again before you buy, because software prices change.</p>

<h2>What is Kickserv?</h2>
<p>Kickserv is field service management software for small service businesses: plumbers, HVAC techs, handymen, cleaners, pest control, appliance repair and similar trades. It covers the basic life of a job: the customer record, estimate, schedule, the tech's mobile app, invoice and online payment. It has been around for years and sells mostly to small crews, not big call-center shops.</p>
<p>The pitch is simple: the main job tools for a flat monthly price that covers a group of users, instead of paying per tech. For a crew of four or five, that's often much cheaper than the per-user plans of bigger tools.</p>

<h2>How much does Kickserv cost?</h2>
<p>Review sites quote different starting prices for Kickserv (we saw $19, $39 and $60 on December 1, 2026). Go by Kickserv's own page. Here's what it lists:</p>
<table>
<thead><tr><th>Plan</th><th>Monthly price</th><th>Users included</th><th>Cost per user if you fill it</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Start</td><td>$60</td><td>5</td><td>$12.00</td><td>Contact form for your site, automated email and text reminders, 20+ reports, time and expense tracking, QuickBooks Online sync</td></tr>
<tr><td>Run</td><td>$119</td><td>10</td><td>$11.90</td><td>Everything in Start, plus dispatch mapping, GPS check-ins, custom fields and custom reports. QuickBooks Desktop sync costs $50 a month extra.</td></tr>
<tr><td>Scale</td><td>$199</td><td>20</td><td>$9.95</td><td>Everything in Run, plus custom templates and review features</td></tr>
</tbody>
</table>
<p>Other things the pricing page says:</p>
<ul>
<li><strong>Free trial:</strong> 30 days on every plan.</li>
<li><strong>Pay yearly:</strong> save 20%. The page doesn't show the yearly dollar amount. 20% off $60 works out to about $48 a month, but confirm the exact figure at checkout.</li>
<li><strong>"Kickback":</strong> a 5% discount on your monthly fee if you take enough online payments through Kickserv each month ($1,000 on Start, $2,000 on Run, $3,000 on Scale).</li>
<li><strong>Integrations named:</strong> QuickBooks Online, QuickBooks Desktop, Stripe, Mailchimp and Podium.</li>
</ul>
<p>What the page doesn't spell out: contract or cancellation terms, setup or training fees, and card processing rates. Ask before you put your customer list in.</p>

<div class="plan-ladder" role="img" aria-label="Kickserv cost per user if each plan is full: Start 12 dollars, Run 11 dollars 90, Scale 9 dollars 95. Run plus QuickBooks Desktop is 16 dollars 90 per user. With fewer people than the plan allows, the real cost per user is higher: Run with 6 people is about 19 dollars 83 each.">
<p class="plan-ladder-title">Kickserv: what you really pay per person</p>
<ul class="plan-ladder-rows">
<li><span class="plan-ladder-label">Start, 5 people</span><span class="plan-ladder-bar" style="--w: 61%"></span><span class="plan-ladder-value">$12.00</span></li>
<li><span class="plan-ladder-label">Run, 10 people</span><span class="plan-ladder-bar" style="--w: 60%"></span><span class="plan-ladder-value">$11.90</span></li>
<li><span class="plan-ladder-label">Scale, 20 people</span><span class="plan-ladder-bar" style="--w: 50%"></span><span class="plan-ladder-value">$9.95</span></li>
<li class="is-extra"><span class="plan-ladder-label">Run + QuickBooks Desktop, 10 people</span><span class="plan-ladder-bar" style="--w: 85%"></span><span class="plan-ladder-value">$16.90</span></li>
<li class="is-extra"><span class="plan-ladder-label">Run, only 6 people</span><span class="plan-ladder-bar" style="--w: 100%"></span><span class="plan-ladder-value">$19.83</span></li>
</ul>
<p class="plan-ladder-note">Monthly list price divided by people using it. Top three rows: plan full. Dashed rows: common real-life cases. Prices from Kickserv's pricing page, December 1, 2026, before the 20% yearly discount.</p>
</div>

<p>The lesson in that chart: Kickserv is cheapest when you fill the plan. A shop with six people pays for ten on Run. A shop that needs QuickBooks Desktop pays $50 more. A shop that wants review features has to jump to Scale even with five people. None of that makes it expensive, but it's the real number to compare against our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")}.</p>

<h2>What do owners like about Kickserv?</h2>
<p>${ST_REVIEW()} (March 2026, written by a competitor, so read it with that in mind) cites a 4.5 out of 5 rating on G2 and 9.3 out of 10 on TrustRadius. Kickserv's own pricing page says it has 700+ reviews across Google, Capterra, Software Advice and G2. The praise that comes up most from G2 reviewers, as summed up in that article:</p>
<ul>
<li><strong>Easy scheduling.</strong> Booking and moving jobs is quick, even for an office person who isn't technical.</li>
<li><strong>Invoices you can see.</strong> Owners can tell what's been billed, paid and still owed without digging.</li>
<li><strong>Short learning curve.</strong> Techs pick up the app fast, which matters when you can't afford a week of training.</li>
<li><strong>Price.</strong> Flat plans that cover a group of users are friendly to a small crew.</li>
</ul>

<h2>What do owners complain about in Kickserv reviews?</h2>
<p>These are reviewers' experiences and what the vendor's own page shows, not verified facts:</p>
<ul>
<li><strong>No real CRM.</strong> G2 reviewers note there's no built-in CRM. You get customer records, but not the follow-up, pipelines and campaigns a CRM runs.</li>
<li><strong>Cluttered calendar.</strong> Busy weeks get hard to read on the calendar view.</li>
<li><strong>No inventory tracking.</strong> A problem if you stock parts on trucks, less so for service-only trades.</li>
<li><strong>App reliability.</strong> Some reviewers report the mobile app being unreliable at times.</li>
<li><strong>Features locked to higher plans.</strong> Dispatch mapping and GPS check-ins start on Run; review features are on Scale; QuickBooks Desktop costs extra. Small shops can end up paying for users they don't have to get one feature.</li>
<li><strong>No Trustpilot record.</strong> ${TP()} showed a claimed profile with 0 reviews on December 1, 2026. That's not a bad sign on its own, just one less place to check.</li>
</ul>

<h2>Kickserv vs Jobber vs Housecall Pro: which is right for a small crew?</h2>
<table>
<thead><tr><th></th><th>Kickserv</th><th>Jobber</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>How it's priced</td><td>Flat plans covering 5, 10 or 20 users</td><td>Plans with a set number of users, extra users cost more</td><td>Plans with a set number of users, extra users cost more</td></tr>
<tr><td>Free trial</td><td>30 days</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Best at</td><td>Simple scheduling and invoicing on a budget</td><td>Easy start, polished app, quotes and client hub</td><td>Marketing extras and a big user community</td></tr>
<tr><td>Weak spot</td><td>No CRM, no inventory, some features locked to higher plans</td><td>Costs climb as you add users and features</td><td>Many features are add-ons</td></tr>
<tr><td>Works with TableTurnerr</td><td>Through Make (community app) or a customer list import</td><td>Official integration</td><td>On its plan that allows integrations</td></tr>
</tbody>
</table>
<p>See the full breakdowns in ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} and ${A("/guides/jobber-alternatives", "Jobber alternatives")}.</p>

<h2>Is Kickserv worth it? It depends on your crew</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Start covers 5 users, so you'd pay for four seats you don't use. Still cheap. But if your real problem is missed calls and quiet estimates, a CRM does more for you than job software.</td></tr>
<tr><td>2 to 5 people</td><td>Kickserv's sweet spot. Start is one of the cheapest ways to get scheduling, invoicing and QuickBooks Online sync for a small crew.</td></tr>
<tr><td>6 to 10 people</td><td>Run at $119 is fair. Add $50 if you're on QuickBooks Desktop. Compare against Jobber and Housecall Pro at your real head count.</td></tr>
<tr><td>10+ techs, parts on trucks, a dispatcher</td><td>You'll likely miss inventory and heavier dispatch. Look at ${A("/guides/fieldpulse-reviews", "FieldPulse")} or ${A("/guides/servicetitan-reviews", "ServiceTitan")}.</td></tr>
</tbody>
</table>

<h2>What Kickserv doesn't do: get you new customers</h2>
<p>Kickserv runs the jobs you've already won. Most of what fills the schedule happens before a job exists and after it's paid:</p>
<ul>
<li>A verified Google Business Profile with the right categories, photos and fresh reviews. That's where most local calls start.</li>
<li>A Google review request after every job, sent the same way every time, and a reply to every review.</li>
<li>Answering every call, or texting back within a minute when you can't. A missed call is usually a lost job.</li>
<li>Following up on estimates for weeks until the customer says yes or no.</li>
<li>Seasonal and win-back campaigns to everyone who's ever booked.</li>
</ul>
<p>Kickserv's reminders and its Mailchimp and Podium connections help with some of this. Someone still has to set it up, write the messages and keep it running. See ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} and ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you pay for Kickserv</h2>
<ol>
<li>Is it month to month, and how do I cancel? Is there a fee to leave?</li>
<li>What's the exact yearly price for my plan, and is it refundable if I leave early?</li>
<li>Are there setup, data import or training fees?</li>
<li>What are the card processing rates, and do I have to use Kickserv payments?</li>
<li>Which features I need are only on a higher plan?</li>
<li>Can I export my customers, jobs and invoices if I leave?</li>
</ol>

<h2>If you already run Kickserv</h2>
<p>Keep it if it works for your crew. It isn't why your phone is quiet. Put a CRM behind it for the part that brings jobs in: missed-call text-back, estimate follow-up, a Google review request after every job and campaigns to past customers. There's ${MAKE()} (built by users, not maintained by Make), and Make is one of the ways we connect to job software that doesn't have an official integration with us. Where that doesn't fit, we import your customer list.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that gets you more jobs: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, and on higher packages AI answering, your website and campaigns to past customers. ${CONNECT}</p>
<p>${FIELDTASK} For a one- to three-tech shop, a CRM plus FieldTask can cover what you'd otherwise buy job software for. See ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}.</p>
<p>Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers. We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}, or compare packages on ${A("/pricing", "pricing")}.</p>
<p>More software reviews: ${A("/guides/handyman-software-reviews", "handyman software reviews")}, ${A("/guides/cleaning-business-software-reviews", "cleaning business software reviews")}, ${A("/guides/plumbing-software-reviews", "plumbing software reviews")}, ${A("/guides/field-service-software-for-one-person-business", "software for a one-person business")} and ${A("/guides/workiz-reviews", "Workiz reviews")}.</p>
`,
    faq: [
      ["How much does Kickserv cost?", "Kickserv's pricing page lists three plans: Start at $60 a month for up to 5 users, Run at $119 a month for up to 10 users and Scale at $199 a month for up to 20 users (December 2026). Paying yearly saves 20%. QuickBooks Desktop sync costs $50 a month extra on Run. There's a 30-day free trial."],
      ["Is Kickserv worth it?", "For a crew of about 2 to 10 people that wants simple scheduling, invoicing and QuickBooks Online sync on a budget, usually yes. Reviewers praise easy scheduling and a short learning curve. If you need inventory, heavy dispatch or a real CRM, look elsewhere or add a CRM behind it."],
      ["Does Kickserv have a free trial?", "Yes. Kickserv's pricing page offers a 30-day free trial on all three plans."],
      ["Is Kickserv cheaper than Jobber?", "Often, for a small crew, because one flat Kickserv plan covers 5, 10 or 20 users. Compare at your real head count and the features you need: on Kickserv, dispatch mapping starts on Run and review features are on Scale."],
      ["What are the downsides of Kickserv?", "Reviewers on G2 (as summarized by ServiceTitan in March 2026) mention no built-in CRM, a cluttered calendar view, no inventory tracking and an app that's unreliable at times. Some features are locked to higher plans."],
      ["Does Kickserv integrate with QuickBooks?", "Yes. QuickBooks Online sync is included from the Start plan. QuickBooks Desktop sync is listed at $50 a month extra on the Run plan."],
      ["Will Kickserv get me more customers?", "Not on its own. It runs the jobs you win. New customers mostly come from your Google Business Profile, Google reviews, answering every call fast and following up on estimates, which is the work a CRM and someone running it cover."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw11);
