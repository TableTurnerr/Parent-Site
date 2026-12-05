// "Software reviews" guides, batch 14 (added 2026-12-04 evening by the daily growth run).
//
// Both come from the owner's next-ideas list in research/gsc-keywords-2026-11-30.md ("more product reviews: mHelpDesk,
// ServiceM8, Joist, Markate, ServiceTrade"). Software-review searches are where Google already shows us most
// (hvac software reviews 38 @ 13.3, plumbing software reviews, jobber reviews), so each product review adds a page in a
// cluster Google rates, and links into the trade software-review hubs.
// 1. servicem8-reviews. Page 1 for "servicem8 reviews": Capterra, G2, GetApp, Software Advice, the App Store and
//    ServiceM8's own pages. Listings quote prices but none works out what you pay per job at each plan's cap or which
//    US shops the jobs-per-month model suits. That's the gap.
//    Source read 2026-12-04: servicem8.com/us/pricing (USD): Free $0 (1 user, 30 jobs/mo), Starter $29 (50 jobs),
//    Growing $79 (150), Premium $149 (500), Premium Plus $349 (1,500+, 20 cents per extra job); unlimited users on paid
//    plans; 14-day trial; texting "Free" on paid plans and 10 cents per text on Free in its table; Forms & Certificates
//    and Proposals from Growing; Job Costing from Premium; Office Agent Pro $39/mo on Growing and up; ServiceM8 Phone
//    "from $19/mo"; QuickBooks Online and Xero sync on all plans; iOS and Android apps. Capterra blocked the automated
//    read, so no star rating is quoted.
// 2. joist-reviews. Page 1: Capterra, G2, the app stores, Joist's own pages and "Joist alternatives" posts from rival
//    vendors. None shows what Joist's card fees cost on a real contractor invoice, or when an estimate app stops being
//    enough. That's the gap.
//    Sources read 2026-12-04: joist.com/pricing (Basics $10 / Pro $17 / Elite $32 / Run $100 a month billed monthly;
//    annual $7.50 / $12.75 / $24 / $70 a month; Basics capped at 5 documents a month; free plan discontinued; 14-day
//    trial of Run features, no card; AI Receptionist add-on from $49/mo); joist.com/features/payments (cards 3.49% + 49
//    cents, ACH 1% capped at $15, Pay Later 4.99% + 49 cents); joist.com (part of EverPro; "over 1.3M contractors";
//    its own claim of 4.9 from 12k App Store ratings). Capterra and the App Store listing blocked the automated read.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const SM8_PRICE = (t = "ServiceM8's US pricing page") => A("https://www.servicem8.com/us/pricing", t);
const JOIST_PRICE = (t = "Joist's pricing page") => A("https://www.joist.com/pricing/", t);
const JOIST_PAY = (t = "Joist's payments page") => A("https://www.joist.com/features/payments/", t);
const JOIST_HOME = (t = "Joist's home page") => A("https://www.joist.com/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software yet? We import your customer list.`;
const PROOF = `Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.`;

export const guidesSw14 = [
  // ---------------------------------------------------------------- 1. ServiceM8 reviews
  {
    slug: "servicem8-reviews",
    path: "/guides/servicem8-reviews",
    title: "ServiceM8 Reviews 2026: Pricing Per Job, Pros, Cons & Fit",
    description: "ServiceM8 reviewed for US trade shops: plans from free to $349 a month priced by jobs, not users, what each plan leaves out, add-on costs and who it really fits.",
    h1: "ServiceM8 reviews: is ServiceM8 worth it for a US home-service business?",
    lede: "ServiceM8 is job management software for trades that charges by how many jobs you run each month, not by how many people use it. Its US pricing page lists a free plan (1 user, 30 jobs), then Starter $29 (50 jobs), Growing $79 (150 jobs), Premium $149 (500 jobs) and Premium Plus $349 (1,500+ jobs) a month, with unlimited users on every paid plan. That makes it cheap for a small crew doing a modest number of jobs, and a plan-jump every time your job count crosses a cap.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Jobs organized? Let's get you more of them.",
    content: `
<div class="callout"><p><strong>Short version:</strong> ServiceM8 prices by jobs a month and gives unlimited users on paid plans. A 3-tech shop doing 120 jobs a month fits the $79 Growing plan; the same shop doing 160 jobs needs the $149 Premium plan. Forms, certificates and proposals start on Growing, job costing on Premium. It came out of Australia and serves the US, UK, Canada and others. It's a good fit for small crews with steady job counts. It runs your jobs; it won't bring new ones in.</p></div>

<p>This ServiceM8 review looks at it the way a US owner would before signing up: what it costs at your real job count, what each plan leaves out, what to check in a trial, and where you'd need something else. We don't sell ServiceM8 and don't get paid if you buy it. Prices are from ${SM8_PRICE()} (in US dollars), read December 4, 2026. Software prices change, so check again before you buy.</p>

<h2>What is ServiceM8?</h2>
<p>ServiceM8 is field service software for trade businesses: plumbers, electricians, HVAC techs, handymen, cleaners and similar. It covers quotes, scheduling and dispatch, job cards with photos and notes, invoicing and payments, and a mobile app for the techs. ServiceM8 lists iOS and Android apps plus a desktop app; check that the features you need work on the phones your crew carries before you commit.</p>
<p>What makes it different from Jobber or Housecall Pro is the pricing model. Most job software charges per user, so every hire raises the bill. ServiceM8 charges by the number of jobs you create in a month. Hire a second office person and the price doesn't move. Book more jobs and it does.</p>

<h2>How much does ServiceM8 cost?</h2>
<table>
<thead><tr><th>Plan</th><th>Price a month</th><th>Jobs a month</th><th>Users</th><th>Worth knowing</th></tr></thead>
<tbody>
<tr><td>Free</td><td>$0</td><td>30</td><td>1</td><td>Texts cost 10 cents each on this plan</td></tr>
<tr><td>Starter</td><td>$29</td><td>50</td><td>Unlimited</td><td>Progress invoicing and supplier invoice import start here</td></tr>
<tr><td>Growing</td><td>$79</td><td>150</td><td>Unlimited</td><td>Adds forms and certificates, proposals, asset tracking</td></tr>
<tr><td>Premium</td><td>$149</td><td>500</td><td>Unlimited</td><td>Adds job costing and markup billing</td></tr>
<tr><td>Premium Plus</td><td>$349</td><td>1,500+</td><td>Unlimited</td><td>The only plan with a listed price for extra jobs: 20 cents each</td></tr>
</tbody>
</table>
<p>Other things the pricing page lists:</p>
<ul>
<li><strong>Free trial:</strong> 14 days.</li>
<li><strong>Accounting:</strong> QuickBooks Online and Xero sync on every plan.</li>
<li><strong>Online booking:</strong> shown on every plan.</li>
<li><strong>Add-ons:</strong> Office Agent Pro at $39 a month (Growing and up) and ServiceM8 Phone from $19 a month. Call usage on top isn't priced on the page.</li>
<li><strong>Texting:</strong> the table shows texts as free on paid plans and 10 cents each on Free. The page also mentions a monthly text cap with an overage fee, without saying how big the cap is. Ask before a busy season.</li>
</ul>
<p>What the page doesn't spell out: card processing rates, and what happens on the lower plans when you go past your job cap. Plan on moving up a plan, and ask sales.</p>

<div class="sm8-ladder" role="img" aria-label="ServiceM8 cost per job if you use every job in your plan. Starter 29 dollars for 50 jobs is 58 cents a job. Growing 79 dollars for 150 jobs is 53 cents. Premium 149 dollars for 500 jobs is 30 cents. Premium Plus 349 dollars for 1,500 jobs is 23 cents.">
<p class="sm8-title">ServiceM8: what each job costs if you use your whole plan</p>
<ul class="sm8-rows">
<li class="sm8-row" style="--w: 100%"><span class="sm8-plan">Starter</span><span class="sm8-bar"><b>58¢</b></span><span class="sm8-cap">$29 ÷ 50 jobs</span></li>
<li class="sm8-row" style="--w: 91%"><span class="sm8-plan">Growing</span><span class="sm8-bar"><b>53¢</b></span><span class="sm8-cap">$79 ÷ 150 jobs</span></li>
<li class="sm8-row" style="--w: 52%"><span class="sm8-plan">Premium</span><span class="sm8-bar"><b>30¢</b></span><span class="sm8-cap">$149 ÷ 500 jobs</span></li>
<li class="sm8-row" style="--w: 40%"><span class="sm8-plan">Premium Plus</span><span class="sm8-bar"><b>23¢</b></span><span class="sm8-cap">$349 ÷ 1,500 jobs</span></li>
</ul>
<p class="sm8-note">Worked out from ServiceM8's US pricing page, December 4, 2026. Add-ons, card fees and text overage are extra. A plan you only half use costs twice as much per job.</p>
</div>

<p>The lesson: ServiceM8 is cheap per job when your job count sits near the top of a plan, and poor value right after a jump. A shop doing 160 jobs a month pays $149 for a 500-job plan, which works out to about 93 cents a job. Count your real jobs for the last 3 months, including the busy month, before picking a plan. Then compare it with per-user pricing in our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")}.</p>

<h2>What do owners like about ServiceM8?</h2>
<p>Review-site listings and owner forums tend to repeat the same points. Treat these as owners' opinions, not tested facts:</p>
<ul>
<li><strong>Unlimited users.</strong> Adding an office person or apprentice doesn't add a monthly fee.</li>
<li><strong>Clean mobile app.</strong> Techs can see the job, take photos, get a signature and invoice on site.</li>
<li><strong>Low starting price.</strong> A small shop can start on $29 or even the free plan.</li>
<li><strong>Add-on store.</strong> A big library of forms and add-ons lets you bolt on what you need.</li>
</ul>

<h2>What do owners complain about in ServiceM8 reviews?</h2>
<ul>
<li><strong>Job caps force plan jumps.</strong> The step from 150 to 500 jobs nearly doubles the price, and busy months can push you over.</li>
<li><strong>Extras add up.</strong> Forms, proposals and job costing sit on higher plans, and phones and Office Agent Pro are paid add-ons.</li>
<li><strong>Built outside the US.</strong> It started in Australia. US support hours, US-specific forms and partners near you are worth asking about.</li>
<li><strong>Light on marketing.</strong> It has online booking and texts, but it isn't built to get you found on Google or follow up on leads.</li>
</ul>

<h2>ServiceM8 vs Jobber vs Housecall Pro</h2>
<table>
<thead><tr><th></th><th>ServiceM8</th><th>Jobber</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>How it's priced</td><td>By jobs a month; unlimited users on paid plans</td><td>Plans with a set number of users; extra users cost more</td><td>Plans with a set number of users; extra users cost more</td></tr>
<tr><td>Cheapest paid plan</td><td>$29 a month (50 jobs)</td><td>See our ${A("/guides/jobber-reviews", "Jobber review")}</td><td>See our ${A("/guides/housecall-pro-reviews", "Housecall Pro review")}</td></tr>
<tr><td>Best at</td><td>Small crews with steady job counts and several office users</td><td>Easy start, quotes and client hub across many trades</td><td>Marketing extras and a big user community</td></tr>
<tr><td>Weak spot</td><td>Plan jumps at each job cap; built outside the US</td><td>Costs climb as you add users and features</td><td>Many features are add-ons</td></tr>
<tr><td>Works with TableTurnerr</td><td>Through Zapier or Make, or a customer list import</td><td>Official integration</td><td>On its plan that allows integrations</td></tr>
</tbody>
</table>

<h2>Is ServiceM8 worth it? It depends on your job count</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Owner-operator, under 50 jobs a month</td><td>Starter at $29 is a cheap way to get job cards, invoices and payments on your phone. If your real problem is too few calls, fix that first.</td></tr>
<tr><td>2 to 5 people, 50 to 150 jobs a month</td><td>ServiceM8's sweet spot. Growing at $79 with unlimited users can beat per-user pricing. Watch the 150-job line in your busy season.</td></tr>
<tr><td>150 to 500 jobs a month</td><td>Premium at $149 is fair value once you're well past 150 jobs. Just past the line, it's expensive per job.</td></tr>
<tr><td>Flat-rate price book, memberships, big office</td><td>Compare it with the HVAC- and plumbing-heavy platforms in our ${A("/guides/hvac-software-reviews", "HVAC software reviews")} and ${A("/guides/plumbing-software-reviews", "plumbing software reviews")}.</td></tr>
</tbody>
</table>

<h2>What ServiceM8 doesn't do: bring in the jobs</h2>
<p>Job software organizes the work you've already won. The jobs come from what happens before a customer is ever in ServiceM8:</p>
<ul>
<li>A verified Google Business Profile with the right categories and recent reviews, where most "near me" calls start.</li>
<li>A Google review request after every finished job, sent the same way every time.</li>
<li>Every call answered, or texted back within a minute when you can't pick up.</li>
<li>Quotes followed up until the customer says yes or no.</li>
<li>Past customers reminded when the next service is due.</li>
</ul>
<p>See ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} and ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you pay for ServiceM8</h2>
<ol>
<li>How many jobs did I run in my busiest month last year, and which plan does that put me on?</li>
<li>What happens when I go over my plan's job cap mid-month?</li>
<li>How big is the monthly text cap on my plan, and what's the overage fee?</li>
<li>What are the card processing rates, and can I use my own processor?</li>
<li>Do the features I need work on Android as well as iPhone?</li>
<li>What are your US support hours, and is there a partner near me for setup?</li>
<li>Can I export my customers, jobs and invoices if I leave?</li>
</ol>

<h2>If you already run ServiceM8</h2>
<p>Keep it if your jobs run well. Put a CRM behind it for the part that brings work in: missed-call text-back, quote follow-up, a Google review request after every job and campaigns to past customers. ServiceM8 isn't one of our official integrations, so we connect through Zapier or Make, or start from an export of your customer list.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that gets you more customers: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, and on higher packages AI answering, your website and campaigns to past customers. ${CONNECT}</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or call us.</p>
<p>More software reviews: ${A("/guides/jobber-alternatives", "Jobber alternatives")}, ${A("/guides/joist-reviews", "Joist review")}, ${A("/guides/kickserv-reviews", "Kickserv review")}, ${A("/guides/gorilladesk-reviews", "GorillaDesk review")} and ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
`,
    faq: [
      ["How much does ServiceM8 cost in the US?", "ServiceM8's US pricing page lists Free ($0, 1 user, 30 jobs a month), Starter $29 (50 jobs), Growing $79 (150 jobs), Premium $149 (500 jobs) and Premium Plus $349 (1,500+ jobs) a month, as of December 2026. Paid plans include unlimited users."],
      ["Does ServiceM8 charge per user?", "No. Paid plans include unlimited users. ServiceM8 charges by the number of jobs you run in a month, so more jobs, not more people, is what moves you up a plan."],
      ["Does ServiceM8 have a free plan?", "Yes. The free plan covers 1 user and 30 jobs a month, and texts cost 10 cents each on it. There's also a 14-day free trial of the paid features."],
      ["Does ServiceM8 work on Android?", "ServiceM8 lists iOS and Android apps plus a desktop app. Check that the specific features your techs need work on the phones they carry during the free trial."],
      ["Does ServiceM8 integrate with QuickBooks?", "Yes. Its pricing page lists QuickBooks Online and Xero sync on all plans."],
      ["Is ServiceM8 good for a US plumbing or HVAC company?", "For a small crew with a steady number of jobs a month, it can be good value thanks to unlimited users. Shops running a flat-rate price book, memberships and a big office should compare it with HVAC- and plumbing-focused platforms."],
      ["Will ServiceM8 get me more customers?", "Not on its own. It organizes your jobs. New customers mostly come from your Google Business Profile, Google reviews, answering every call fast and following up on quotes."],
    ],
  },

  // ---------------------------------------------------------------- 2. Joist reviews
  {
    slug: "joist-reviews",
    path: "/guides/joist-reviews",
    title: "Joist Reviews 2026: Plans From $10, Card Fees & When to Upgrade",
    description: "Joist reviewed for contractors: Basics, Pro, Elite and the new Run plan, what card payments really cost on a job, the AI receptionist add-on and when an estimate app stops being enough.",
    h1: "Joist reviews: is the Joist estimate and invoice app worth it for contractors?",
    lede: "Joist is an estimate and invoice app for contractors, built to send a professional quote from your phone and get paid online. Its pricing page lists Basics $10, Pro $17, Elite $32 and a new Run plan with scheduling at $100 a month billed monthly, less when paid yearly. The free plan is gone; there's a 14-day free trial. It's a strong pick for a solo remodeler or handyman. Card fees of 3.49% + 49 cents per payment are the cost most owners overlook.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Quotes going out fast? Let's get more people asking for them.",
    content: `
<div class="callout"><p><strong>Short version:</strong> Joist's Basics plan ($10) caps you at 5 documents a month, so almost every working contractor needs Pro ($17) or Elite ($32). Elite adds change orders, license and insurance on documents, reports and Joist Reviews. Run ($100) adds jobs and scheduling. Card payments cost 3.49% + 49 cents; bank transfers cost 1%, capped at $15. On a $5,000 job, that difference is about $160. Joist makes quoting fast. It doesn't make the phone ring.</p></div>

<p>This Joist review is written for owners deciding whether Joist is enough to run the business, or whether they've outgrown it. We don't sell Joist and don't get paid if you buy it. Plans and fees are from ${JOIST_PRICE()} and ${JOIST_PAY()}, read December 4, 2026. Prices and promotions change, so check before you buy.</p>

<h2>What is Joist?</h2>
<p>Joist is an app for writing estimates, turning them into invoices and collecting payment. ${JOIST_HOME("Joist")} says it's built for contractors and lists general contractors, remodelers, carpenters, electricians, handymen, HVAC, landscaping, painting, plumbing and roofing. It says more than 1.3 million contractors use it and that it's part of EverPro, the company behind several contractor software brands.</p>
<p>It started as a quoting tool and has added more over time: homeowner financing, deposits and milestone payments, change orders, review requests, and in 2026 a Run plan with scheduling and an AI receptionist add-on.</p>

<h2>How much does Joist cost?</h2>
<table>
<thead><tr><th>Plan</th><th>Billed monthly</th><th>Billed yearly (per month)</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Basics</td><td>$10</td><td>$7.50</td><td>Up to 5 documents a month, online payments, estimates to invoices, homeowner financing, AI tools</td></tr>
<tr><td>Pro</td><td>$17</td><td>$12.75</td><td>Unlimited documents and clients, your logo, line items and photos, client activity tracking, work orders</td></tr>
<tr><td>Elite</td><td>$32</td><td>$24</td><td>License and insurance on documents, change orders, business and sales reports, Joist Reviews, social integrations</td></tr>
<tr><td>Run (new)</td><td>$100</td><td>$70</td><td>Organize jobs, schedule visits, link jobs to estimates, invoices and clients</td></tr>
</tbody>
</table>
<p>Other things the pricing page says:</p>
<ul>
<li><strong>Free plan:</strong> no longer offered. Every new user gets a 14-day free trial of the Run plan with no credit card.</li>
<li><strong>Contract:</strong> monthly plans have no long-term contract and no setup fee. Yearly plans are billed up front and work out about two months free.</li>
<li><strong>AI Receptionist:</strong> an add-on from $49 a month, billed monthly.</li>
<li><strong>Promotions:</strong> when we checked, Elite was marked as an introductory price and the home page offered 25% off for 3 months on monthly Basics, Pro and Elite. Check what's running when you sign up, and what the price becomes after.</li>
</ul>

<h2>What do Joist payments cost?</h2>
<p>The plan price is small. The card fee usually isn't. ${JOIST_PAY("Joist's payments page")} lists:</p>
<table>
<thead><tr><th>How the customer pays</th><th>Fee</th></tr></thead>
<tbody>
<tr><td>Credit or debit card (Stripe or PayPal)</td><td>3.49% + 49¢ per payment</td></tr>
<tr><td>PayPal or Venmo</td><td>3.49% + 49¢</td></tr>
<tr><td>Buy now, pay later</td><td>4.99% + 49¢</td></tr>
<tr><td>Tap to Pay in person</td><td>2.79% + 49¢</td></tr>
<tr><td>Bank transfer (ACH, US only)</td><td>1%, capped at $15</td></tr>
</tbody>
</table>
<p>Joist also lets you pass processing fees on to the customer's invoice. Check your state's rules on card surcharges before you do.</p>

<div class="jst-fees" role="img" aria-label="What you keep from a 5,000 dollar job paid through Joist. Card: 174 dollars 99 cents in fees, you keep 4,825 dollars 1 cent. Tap to Pay: 139 dollars 99 cents in fees, you keep 4,860 dollars 1 cent. Bank transfer: 15 dollars in fees, you keep 4,985 dollars.">
<p class="jst-title">A $5,000 job paid through Joist: what the fee takes</p>
<div class="jst-cols">
<div class="jst-col"><span class="jst-way">Card online</span><span class="jst-fee">−$174.99</span><span class="jst-keep">You keep $4,825.01</span><span class="jst-rule">3.49% + 49¢</span></div>
<div class="jst-col"><span class="jst-way">Tap to Pay</span><span class="jst-fee">−$139.99</span><span class="jst-keep">You keep $4,860.01</span><span class="jst-rule">2.79% + 49¢</span></div>
<div class="jst-col is-best"><span class="jst-way">Bank transfer</span><span class="jst-fee">−$15.00</span><span class="jst-keep">You keep $4,985.00</span><span class="jst-rule">1%, capped at $15</span></div>
</div>
<p class="jst-note">Worked out from Joist's payments page, December 4, 2026. On this one job, a bank transfer instead of a card saves about $160.</p>
</div>

<p>The lesson: for bigger jobs, the payment method matters more than the plan. A remodeler billing $20,000 a month by card pays about $700 in fees. The same money by bank transfer costs a few dollars per payment, up to $15 each. Offer both, and steer large deposits to bank transfer.</p>

<h2>What do contractors like about Joist?</h2>
<p>Joist's own site shows a 4.9 rating from about 12,000 App Store ratings and 4.7 from about 12,600 on Google Play (its figures; we couldn't open the store listings to confirm). The praise that comes up most:</p>
<ul>
<li><strong>Fast, professional estimates from a phone.</strong> Quote in the driveway, not at the kitchen table that night.</li>
<li><strong>Simple to learn.</strong> No long setup or training.</li>
<li><strong>Getting paid online.</strong> Deposits, milestone payments and financing in the same app.</li>
<li><strong>Cheap to start.</strong> Pro at $17 is one of the lowest prices for unlimited estimates and invoices.</li>
</ul>

<h2>What do contractors complain about in Joist reviews?</h2>
<p>These are common themes in owner discussions, not verified facts:</p>
<ul>
<li><strong>Basics is too limited.</strong> Five documents a month runs out in the first week for a working contractor.</li>
<li><strong>The free plan is gone.</strong> Long-time free users now have to pay.</li>
<li><strong>Card fees.</strong> 3.49% + 49 cents is higher than some processors charge directly.</li>
<li><strong>Not built to run a crew.</strong> Scheduling is new and only on Run. Dispatch, routes and multi-tech job tracking are thinner than in Jobber or Housecall Pro.</li>
</ul>

<h2>Joist vs Jobber vs Housecall Pro</h2>
<table>
<thead><tr><th></th><th>Joist</th><th>Jobber</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>Estimate, invoice and payment app; scheduling on Run</td><td>Full field service software</td><td>Full field service software</td></tr>
<tr><td>Starting price</td><td>$10 a month (5 documents)</td><td>See our ${A("/guides/jobber-reviews", "Jobber review")}</td><td>See our ${A("/guides/housecall-pro-reviews", "Housecall Pro review")}</td></tr>
<tr><td>Best for</td><td>Solo remodelers, handymen and project contractors</td><td>Small crews across many trades</td><td>Growing crews that want built-in marketing extras</td></tr>
<tr><td>Weak spot</td><td>Thin on dispatch and crew management</td><td>Costs climb with users and features</td><td>Many features are add-ons</td></tr>
<tr><td>Works with TableTurnerr</td><td>Through a customer list import, or Zapier where available</td><td>Official integration</td><td>On its plan that allows integrations</td></tr>
</tbody>
</table>

<h2>When have you outgrown Joist?</h2>
<table>
<thead><tr><th>Sign</th><th>What it means</th></tr></thead>
<tbody>
<tr><td>You have 2+ techs on different jobs every day</td><td>You need dispatch and a tech app. Compare Run with ${A("/guides/jobber-alternatives", "Jobber and its alternatives")}.</td></tr>
<tr><td>You sell maintenance plans or recurring service</td><td>Recurring billing and reminders live in field service software.</td></tr>
<tr><td>Office staff answer phones and book jobs</td><td>They need a shared calendar, call history and lead follow-up, which is CRM territory.</td></tr>
<tr><td>You're quoting plenty but winning too few</td><td>The problem is follow-up, not the estimate. See ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</td></tr>
</tbody>
</table>

<h2>What Joist doesn't do: get people asking for quotes</h2>
<p>Joist starts working once a homeowner asks for a price. Getting them to ask is a different job:</p>
<ul>
<li>A verified Google Business Profile with the right categories and recent reviews.</li>
<li>A Google review request after every finished job. Joist Reviews on Elite helps here; someone still has to make sure it goes out every time.</li>
<li>Every call answered, or texted back within a minute when you're on a roof or under a sink.</li>
<li>Estimates followed up by text until the customer decides.</li>
<li>A website that shows your work and turns visitors into calls.</li>
</ul>
<p>See ${A("/guides/field-service-software-doesnt-get-you-customers", "why job software doesn't get you customers")}.</p>

<h2>Questions to ask before you pay for Joist</h2>
<ol>
<li>How many estimates and invoices do I send a month? (Over 5 means Pro at least.)</li>
<li>Do I need change orders or license and insurance on documents? (That's Elite.)</li>
<li>How do my customers pay, and what will card fees cost me a year?</li>
<li>Is today's price a promotion, and what does it become after?</li>
<li>Does Joist sync with my accounting software on the plan I'm buying?</li>
<li>Can I export my clients, estimates and invoices if I leave?</li>
</ol>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell estimate or job software. We run the part that brings in the people who ask for quotes: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, estimate follow-up, and on higher packages AI answering, your website and campaigns to past customers. ${CONNECT}</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or call us.</p>
<p>More software reviews: ${A("/guides/best-invoicing-software-for-contractors", "best invoicing software for contractors")}, ${A("/guides/servicem8-reviews", "ServiceM8 review")}, ${A("/guides/remodeling-software-reviews", "remodeling software reviews")}, ${A("/guides/handyman-software-reviews", "handyman software reviews")} and ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
`,
    faq: [
      ["How much does Joist cost?", "Joist's pricing page lists Basics $10, Pro $17, Elite $32 and Run $100 a month billed monthly, or $7.50, $12.75, $24 and $70 a month billed yearly (December 2026). Basics is limited to 5 documents a month."],
      ["Is Joist still free?", "No. Joist says its free plan is no longer available. New users get a 14-day free trial of the Run plan with no credit card."],
      ["What are Joist's credit card fees?", "Joist's payments page lists 3.49% + 49 cents per card payment, 2.79% + 49 cents for Tap to Pay, 4.99% + 49 cents for buy now, pay later, and 1% capped at $15 for US bank transfers."],
      ["Does Joist have scheduling?", "Yes, on the Run plan ($100 a month billed monthly): organize jobs, schedule visits and link jobs to estimates, invoices and clients. Lower plans are estimates, invoices and payments."],
      ["Does Joist have an AI receptionist?", "Joist lists an AI Receptionist add-on from $49 a month, billed monthly, on top of a plan."],
      ["Is Joist good for remodelers?", "For a solo remodeler or a small project contractor, yes: fast estimates, change orders on Elite, deposits, milestone payments and homeowner financing. With several crews on different jobs every day, compare it with full field service software."],
      ["Will Joist get me more customers?", "Not on its own. It helps you quote and get paid. New customers mostly come from your Google Business Profile, Google reviews, answering every call and following up on estimates."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw14);
