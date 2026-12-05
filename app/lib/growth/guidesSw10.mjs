// "Software reviews" guides, batch 10 (added 2026-12-01 by the daily growth run). Next idea from
// research/gsc-keywords-2026-11-30.md ("more product reviews: GorillaDesk, Kickserv, ... FieldPulse"). Same theme as the
// other software-review pages: field service software runs the jobs you already have; a CRM with automations is built to
// get more jobs. Small crews often need less than they're sold; growing crews should keep their job software and add a
// CRM behind it.
//
// Query targeted:
// 1. fieldpulse-reviews: fieldpulse reviews, fieldpulse pricing, is fieldpulse worth it, fieldpulse vs jobber.
//    Intent: an HVAC, plumbing, electrical or garage door owner (FieldPulse's own target trades) deciding whether to buy
//    FieldPulse, usually after outgrowing Jobber or Housecall Pro, and trying to find out what it costs.
//    Page 1 on 2026-12-01 was review sites only (Capterra, G2, Software Advice, GetApp, TechnologyAdvice): ratings and
//    snippets, no owner's-eye take on price, contract or what the tool doesn't do. That's the gap this page fills.
//
// Sources read 2026-12-01: FieldPulse pricing page and its pricing FAQ (seat-based, seats bought up front for the
// contract term, no free trial, add-on list, says third-party prices aren't accurate); FieldPulse Operator AI page;
// FieldPulse "FieldPulse vs. Jobber" comparison page; Capterra FieldPulse reviews page (4.6 from 534 reviews, ease of use
// 4.5, customer service 4.6, "last updated November 27th, 2026"); Trustpilot fieldpulse.com (3 reviews, 2.8); Zapier's
// FieldPulse app page. G2 and Software Advice blocked automated reads, so no ratings from them are quoted.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. FieldTask claims limited to OWNER-FACTS.md and fieldtask.io/features.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor and review pages (read 2026-12-01)
const FP_PRICE = (t = "FieldPulse's pricing page") => A("https://www.fieldpulse.com/pricing", t);
const FP_OPERATOR = (t = "FieldPulse's Operator AI page") => A("https://www.fieldpulse.com/features/operator-ai", t);
const FP_VS_JOBBER = (t = "FieldPulse's own Jobber comparison") => A("https://www.fieldpulse.com/comparison/jobber", t);
const CAPTERRA = (t = "Capterra") => A("https://www.capterra.com/p/153475/FieldPulse/reviews/", t);
const TP = (t = "Trustpilot") => A("https://www.trustpilot.com/review/fieldpulse.com", t);
const ZAPIER = (t = "Zapier's FieldPulse app") => A("https://zapier.com/apps/fieldpulse/integrations", t);

// Shared pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software yet? We import your customer list.`;
const FIELDTASK = `If you also need the job side, ${A("https://fieldtask.io/features", "FieldTask")} is a separate add-on that runs inside HighLevel: dispatch, scheduling and routes, work orders with the customer's history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM. Ask us about it.`;

export const guidesSw10 = [
  // ---------------------------------------------------------------- 1. FieldPulse reviews
  {
    slug: "fieldpulse-reviews",
    path: "/guides/fieldpulse-reviews",
    title: "FieldPulse Reviews 2026: Pricing, Pros, Cons & Who It Fits",
    description: "FieldPulse reviews from a contractor's view: what owners praise, what they complain about, how its seat-based pricing and contract work, and who it fits.",
    h1: "FieldPulse reviews: is FieldPulse worth it in 2026?",
    lede: "FieldPulse is a well-rated field service platform for growing HVAC, plumbing, electrical and garage door companies: on Capterra it scored 4.6 out of 5 from 534 reviews in late November 2026, with customer service rated 4.6 and the all-in-one setup praised by reviewers. It doesn't publish prices: you get a custom, seat-based quote, buy your seats up front for a contract term, and there's no free trial. It fits a crew that has outgrown a starter tool; a one- to three-tech shop should check it will use enough of it first.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a CRM that wins jobs, whatever job software you pick?",
    content: `
<div class="callout"><p><strong>Short version:</strong> FieldPulse is good software for running a crew: scheduling and dispatch, estimates and invoices, multi-visit projects, maintenance agreements, inventory and reports. Reviewers like it and like the support. The catches are about buying it: no public price, no free trial, seats paid up front for a contract term, and AI answering, phones, fleet tracking and pricebook sold as add-ons. Ask for the full quote in writing, including the term and what happens at renewal. And like every job tool, it runs the work you win; it doesn't do your marketing for you.</p></div>

<p>This FieldPulse review looks at it the way a home-service owner would before signing: what it does, what reviewers praise and complain about, how the pricing and contract work, and where you'd need something else. If FieldPulse fits your shop, buy it. We don't sell it and we don't get paid if you do.</p>

<h2>What is FieldPulse?</h2>
<p>FieldPulse is field service management software built in Dallas, Texas. It runs the life of a job: customer record, estimate, schedule, dispatch, the tech's mobile app, invoice and payment. Its own site lists HVAC, electrical, plumbing, garage door, locksmith, appliance repair, septic, fire and security and commercial equipment among its trades.</p>
<p>On ${FP_VS_JOBBER()}, FieldPulse describes itself as built for "growing companies that have moved past one-visit jobs": multi-visit projects billed in stages with progress invoices, maintenance agreements with renewal reminders, equipment and inventory tracking, custom reports on every plan, and two-way QuickBooks sync with Online or Desktop. The same page says Jobber may be the better fit for a solo business or small crew doing mostly one-visit jobs, and credits Jobber with automatic route optimization and a highly rated mobile app. That's a fair split, coming from a competitor.</p>

<h2>What do owners like about FieldPulse?</h2>
<ul>
<li><strong>It's well rated.</strong> On ${CAPTERRA()}, FieldPulse showed 4.6 out of 5 from 534 reviews (page last updated November 27, 2026), with 4.5 for ease of use and 4.6 for customer service.</li>
<li><strong>One place for the whole job.</strong> Reviewers on Capterra praise having customers, scheduling, work orders, estimates, invoices and team messages in one system instead of several.</li>
<li><strong>Support and onboarding.</strong> FieldPulse sells "tailored support" and "fast onboarding" on its pricing page, and Capterra reviewers rate its customer service 4.6 out of 5.</li>
<li><strong>Built for bigger jobs.</strong> Progress invoicing, maintenance agreements and equipment history matter to HVAC and electrical shops doing installs and service contracts, and those are core features, not workarounds.</li>
<li><strong>Help switching.</strong> FieldPulse says it helps you bring your client base, locations and job history across from Jobber.</li>
</ul>

<h2>What do owners complain about in FieldPulse reviews?</h2>
<p>These are individual reviewers' experiences and what the vendor's own pages show, not verified facts. Still worth knowing before you book a demo:</p>
<ul>
<li><strong>You can't see the price first.</strong> FieldPulse doesn't publish prices. Its pricing FAQ says numbers on third-party review sites aren't accurate and to ask them directly. That makes it hard to compare without sitting through a sales call.</li>
<li><strong>No free trial.</strong> The pricing FAQ says so plainly and offers a demo built around your trade instead. A demo isn't the same as your techs using it for two weeks.</li>
<li><strong>Some views can't be customized.</strong> One Capterra reviewer (office admin, small construction company) wanted to choose which fields show in certain views and couldn't.</li>
<li><strong>Add-ons add up.</strong> The pricing FAQ lists Operator AI, Chat AI, Engage (phones), Fleet Tracking, Pricebook, Dynamic Proposals and Custom Forms as add-ons, priced flat, by use or by seat. Budget for the ones you'll actually need.</li>
<li><strong>Thin Trustpilot record.</strong> ${TP()} showed only 3 reviews averaging 2.8 on December 1, 2026. That's too few to mean much either way, but it's the score some owners see first.</li>
</ul>

<h2>How much does FieldPulse cost?</h2>
<p>There's no number to quote, and anyone who gives you one without a quote is guessing. Here's how ${FP_PRICE()} says pricing works (read December 1, 2026):</p>
<table>
<thead><tr><th>Question</th><th>What FieldPulse says</th><th>What to ask for</th></tr></thead>
<tbody>
<tr><td>How is it priced?</td><td>Seat-based. The rate depends on what each seat needs access to.</td><td>A price per seat type (office, tech, view-only) in writing</td></tr>
<tr><td>When do I pay?</td><td>You buy a set number of seats up front for your contract term.</td><td>The term length, renewal terms and notice period</td></tr>
<tr><td>Can I add seats?</td><td>Yes, as you grow.</td><td>Whether added seats co-term or start a new term</td></tr>
<tr><td>Free trial?</td><td>No. A demo built around your trade instead.</td><td>A sandbox or a reference customer in your trade and size</td></tr>
<tr><td>Add-ons?</td><td>Operator AI, Chat AI, Engage, Fleet Tracking, Pricebook, Dynamic Proposals, Custom Forms</td><td>Each add-on priced separately, and which you can drop later</td></tr>
<tr><td>Hidden fees?</td><td>Says none: seats, rates and add-ons are laid out before you sign.</td><td>Setup, onboarding, data import and payment processing rates</td></tr>
</tbody>
</table>
<p>Compare that with tools that publish prices: see our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} for their plan tables. If the FieldPulse quote lands close to those, the deciding factor is fit, not price.</p>

<h2>Where FieldPulse fits in the life of a job</h2>
<p>Every job goes through the same stages. Job software like FieldPulse is strong in the middle. The stages that decide how many jobs you get sit at both ends.</p>
<div class="job-flow" role="img" aria-label="Stages of a home-service job. Before the job: the call gets answered, the estimate gets followed up. During the job: schedule and dispatch, the work, invoice and payment, which FieldPulse covers. After the job: the Google review and the repeat or referral call, which job software mostly leaves to you.">
<p class="job-flow-title">Where the money is won and lost on a home-service job</p>
<ol class="job-flow-steps">
<li class="is-gap"><span class="job-flow-step">Call answered</span><span class="job-flow-note">Add-on (Operator AI) or your office</span></li>
<li class="is-gap"><span class="job-flow-step">Estimate followed up</span><span class="job-flow-note">Partly; long follow-up is on you</span></li>
<li class="is-core"><span class="job-flow-step">Schedule &amp; dispatch</span><span class="job-flow-note">FieldPulse core</span></li>
<li class="is-core"><span class="job-flow-step">The work</span><span class="job-flow-note">FieldPulse core</span></li>
<li class="is-core"><span class="job-flow-step">Invoice &amp; payment</span><span class="job-flow-note">FieldPulse core</span></li>
<li class="is-gap"><span class="job-flow-step">Google review</span><span class="job-flow-note">Needs a set routine</span></li>
<li class="is-gap"><span class="job-flow-step">Repeat &amp; referral</span><span class="job-flow-note">Campaigns to past customers</span></li>
</ol>
<p class="job-flow-note-all">Solid = what FieldPulse is built to run. Dashed = where new jobs come from, which a CRM and someone running it cover. Based on FieldPulse's own product pages, December 2026.</p>
</div>

<h2>Is FieldPulse worth it? It depends on your crew</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Probably more than you need, and no trial to find out cheaply. Start with something lighter. If your real problem is missed calls and quiet estimates, a CRM does more for you.</td></tr>
<tr><td>1 to 3 techs</td><td>Only if you sell service agreements or multi-visit installs. Otherwise count the features you'll really open before you commit to a term.</td></tr>
<tr><td>5 to 15 techs, HVAC, plumbing, electrical</td><td>This is who FieldPulse is built for: crews, maintenance agreements, progress billing, inventory. Worth a demo next to Housecall Pro and ServiceTitan.</td></tr>
<tr><td>20+ techs with a call center</td><td>Compare against heavier tools. See ${A("/guides/servicetitan-reviews", "our ServiceTitan review")} and ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</td></tr>
</tbody>
</table>

<h2>What FieldPulse doesn't do: get you new customers</h2>
<p>FieldPulse sells AI tools to capture leads. ${FP_OPERATOR()} describes Operator AI as a 24/7 AI dispatcher that answers after-hours, declined or overloaded calls and books jobs straight into the schedule. That's useful, and it's an add-on. But most of what grows a home-service business happens outside the job record:</p>
<ul>
<li>Your Google Business Profile: verified, with the right categories, photos and fresh reviews. That's where most local calls start.</li>
<li>A Google review request after every job, sent the same way every time, and a reply to every review.</li>
<li>Following up on big estimates for weeks, by text, until the customer says yes or no.</li>
<li>Seasonal tune-up and win-back campaigns to everyone who's ever booked.</li>
<li>A website and pages for the towns and services you want more of.</li>
</ul>
<p>Software can automate some of this. Somebody still has to set the timing, write the messages, keep the profile active and check what's working. See ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} and ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask on the FieldPulse demo</h2>
<ol>
<li>What's the price per seat for office users, techs and view-only users, in writing?</li>
<li>How long is the contract term, does it renew automatically, and how much notice do I give to leave?</li>
<li>Which features in this demo are add-ons, and what does each cost at my size?</li>
<li>Can my techs try the mobile app on real jobs before we sign?</li>
<li>How do you import my customers, equipment and job history, and is there a fee?</li>
<li>Can I export all my data, including job history and photos, if I leave?</li>
<li>Can you give me a reference customer in my trade with a crew my size?</li>
</ol>

<h2>If you already run FieldPulse</h2>
<p>Keep it. Switching job software is painful, and it isn't the reason your phone is quiet. Put a CRM behind it for the work that brings jobs in: missed-call text-back, estimate follow-up, Google review requests after every job, and campaigns to past customers. FieldPulse has ${ZAPIER()}, and Zapier is one of the ways we connect to job software that doesn't have an official integration with us, so completed jobs can trigger review requests.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that gets you more jobs: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, and on higher packages AI answering, your website and campaigns to past customers. ${CONNECT}</p>
<p>${FIELDTASK} For a one- to three-tech shop, a CRM plus FieldTask can cover what you'd otherwise buy a full field service package for. See ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}.</p>
<p>Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers. We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}, or compare packages on ${A("/pricing", "pricing")}.</p>
<p>More software reviews: ${A("/guides/hvac-software-reviews", "HVAC software reviews")}, ${A("/guides/plumbing-software-reviews", "plumbing software reviews")}, ${A("/guides/electrical-contractor-software-reviews", "electrical contractor software reviews")}, ${A("/guides/fieldedge-reviews", "FieldEdge reviews")} and ${A("/guides/jobber-alternatives", "Jobber alternatives")}.</p>
`,
    faq: [
      ["Is FieldPulse worth it?", "For a growing HVAC, plumbing, electrical or garage door crew that sells maintenance agreements or bills multi-visit jobs in stages, usually yes: it's well rated (4.6 from 534 reviews on Capterra in late November 2026) and its customer service is rated 4.6 there. For a solo owner or a small crew doing one-visit jobs, a lighter tool or a CRM may fit better, and there's no free trial to test it cheaply."],
      ["How much does FieldPulse cost?", "FieldPulse doesn't publish prices. Its pricing page says it's seat-based, priced by what each seat needs access to, and that you buy a set number of seats up front for your contract term. Add-ons such as Operator AI, Engage phones and Fleet Tracking are priced separately. Ask for a written quote per seat type, plus the term and renewal terms."],
      ["Does FieldPulse have a free trial?", "No. FieldPulse's pricing FAQ says it doesn't offer a free trial and offers a demo built around your trade, team size and workflow instead."],
      ["Is FieldPulse better than Jobber?", "They fit different stages. Jobber is easier to start with (free trial, published prices) and suits solo owners and small crews doing one-visit jobs. FieldPulse is aimed at growing crews with multi-visit projects, progress invoicing, maintenance agreements and inventory. FieldPulse's own comparison page says much the same."],
      ["Does FieldPulse answer calls with AI?", "Yes, as an add-on. FieldPulse's Operator AI answers after-hours, declined or overloaded calls and books jobs into the FieldPulse schedule. It's priced separately from the core seats."],
      ["Will FieldPulse get me more customers?", "Not on its own. It runs the jobs you win. New customers mostly come from your Google Business Profile, reviews, fast replies to every call and estimate follow-up, which is the work a CRM and someone running it cover."],
      ["Does TableTurnerr work with FieldPulse?", "FieldPulse has a Zapier app, and we connect to job software without an official integration through Zapier or Make, so completed jobs can trigger Google review requests. Jobber is our official integration."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw10);
