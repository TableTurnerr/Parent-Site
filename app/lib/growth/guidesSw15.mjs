// "Software reviews" guides, batch 15 (added 2026-12-05 early by the daily growth run).
//
// From the owner's next-ideas list in research/gsc-keywords-2026-11-30.md ("more product reviews: mHelpDesk, Markate,
// ServiceTrade"). ServiceTrade was picked over mHelpDesk because it serves commercial HVAC, mechanical, electrical,
// refrigeration and fire protection contractors: higher-ticket shops on service agreements, which are our best clients.
// mHelpDesk publishes no prices and little product detail, so a page on it would be thin.
// Page 1 for "servicetrade reviews" / "servicetrade pricing": Capterra, Software Advice, GetApp, pricing aggregators
// (several disagree on a starting price) and ServiceTrade's own pages. None explains how the inspection -> deficiency ->
// quote loop makes money for a commercial shop, or what ServiceTrade leaves to you (winning new accounts). That's the gap.
// Sources read 2026-12-05: servicetrade.com/pricing (Select / Premium / Enterprise suites, separate Commercial &
// Mechanical and Fire Protection versions, "Pricing is driven mainly by the number of technicians you support", no
// dollar amounts, "Request pricing"; its own claims "Trusted by 1,300+ happy customers", "13 years"), servicetrade.com
// (industries: mechanical service, fire protection & life safety, commercial HVAC, electrical, refrigeration, kitchen
// exhaust cleaning; "Take a free demo today"; Capterra "4.6 (343 ratings)" shown on its own page), and
// servicetrade.com/integrations (QuickBooks, Sage Intacct, Microsoft Dynamics 365, Acumatica, Viewpoint Vista, Trimble
// Spectrum, NetSuite, Foundation, Sage 300 CRE, Sage 100 Contractor, Avalara, Brycer Compliance Engine, Procore, eSUB,
// Azuga, FieldLogix, Broadly, LeadsNearby; "Additional setup, subscription, implementation, or third-party fees may
// apply"). Its "#1 choice" line is its own marketing and is not repeated as fact.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md. ServiceTrade is NOT one
// of our named integrations: the page says so and offers Zapier/Make or a list import only as "ask us".
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-05";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const ST_PRICE = (t = "ServiceTrade's pricing page") => A("https://servicetrade.com/pricing/", t);
const ST_HOME = (t = "ServiceTrade's home page") => A("https://servicetrade.com/", t);
const ST_INT = (t = "ServiceTrade's integrations page") => A("https://servicetrade.com/integrations/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service and trade businesses. When you call (332) 333-1008, you talk to an owner.`;
const PROOF = `Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got its stuck Google Business Profile ${A("/results/cooling-comfort", "verified 3 days after one free call")}.`;

export const guidesSw15 = [
  {
    slug: "servicetrade-reviews",
    path: "/guides/servicetrade-reviews",
    title: "ServiceTrade Reviews 2026: Pricing, Plans & Who It Fits",
    description: "ServiceTrade reviewed for commercial HVAC, mechanical and fire protection contractors: Select, Premium and Enterprise, how pricing works, the inspection-to-quote loop and what it leaves out.",
    h1: "ServiceTrade reviews: is ServiceTrade right for a commercial service contractor?",
    lede: "ServiceTrade is field service software built for commercial contractors: mechanical and commercial HVAC, fire protection, electrical, refrigeration and kitchen exhaust cleaning. It comes in three suites, Select, Premium and Enterprise, and doesn't publish prices: its pricing page says cost is driven mainly by how many technicians you run. It's a strong fit for shops that live on inspections, service agreements and repair quotes. It isn't built for residential call-and-book work, and it won't win you new accounts.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Contracts running smoothly? Let's bring in more of them.",
    content: `
<div class="callout"><p><strong>Short version:</strong> ServiceTrade is made for commercial service work, where money comes from finding problems on a visit and turning them into approved repair quotes. Select covers dispatch, the tech app, equipment history, deficiency capture, online quotes and QuickBooks. Premium adds project management, timecards, a customer portal and smarter quoting (and, for fire protection, digital inspections and compliance reporting). Enterprise adds multi-branch tools, capacity planning, recurring contract pricing and inventory. Prices are quote-only and scale with technician count. If most of your calls come from homeowners, look at residential tools instead.</p></div>

<p>This ServiceTrade review is for owners and service managers deciding whether it fits their shop. We don't sell ServiceTrade and don't get paid if you buy it. Product facts are from ${ST_PRICE()}, ${ST_HOME()} and ${ST_INT()}, read December 5, 2026. ServiceTrade doesn't publish dollar prices, so neither do we: third-party listings disagree with each other, and the only reliable number is your own quote.</p>

<h2>What is ServiceTrade?</h2>
<p>ServiceTrade is software for running commercial service: scheduling and dispatch, a technician app for Android and iOS, equipment and asset history, inspections, deficiency tracking, quoting, invoicing and a customer portal. ${ST_HOME("Its home page")} lists six industries: mechanical service, fire protection and life safety, commercial HVAC, electrical, refrigeration and kitchen exhaust cleaning. Its pricing page says it has supported "1,300+" commercial service contractors over 13 years. That is ServiceTrade's own figure.</p>
<p>The idea behind it is simple. On a commercial account, the scheduled visit is rarely where the profit is. The profit is in what the tech finds: a failing compressor, a corroded sprinkler head, a belt about to snap. ServiceTrade is built to capture that finding with photos, turn it into a quote the customer can approve online, and schedule the repair.</p>

<div class="stx-loop" role="img" aria-label="The commercial service money loop ServiceTrade is built around: 1, scheduled inspection or maintenance visit. 2, tech logs a deficiency with photos. 3, online quote sent to the customer. 4, customer approves. 5, repair scheduled and invoiced. 6, equipment history updated for the next visit. Outside the loop, and not covered by ServiceTrade: winning the account in the first place, through Google search, reviews, answering every call and following up on bids.">
<p class="stx-title">The loop ServiceTrade runs, and the part it doesn't</p>
<ol class="stx-steps">
<li class="stx-step"><span class="stx-n">1</span><span>Scheduled visit or inspection</span></li>
<li class="stx-step"><span class="stx-n">2</span><span>Tech logs a deficiency, with photos</span></li>
<li class="stx-step"><span class="stx-n">3</span><span>Repair quote sent online</span></li>
<li class="stx-step"><span class="stx-n">4</span><span>Customer approves</span></li>
<li class="stx-step"><span class="stx-n">5</span><span>Repair scheduled and invoiced</span></li>
<li class="stx-step"><span class="stx-n">6</span><span>Equipment history ready for next visit</span></li>
</ol>
<div class="stx-outside"><strong>Not in the loop:</strong> winning the account. A property manager searching Google, reading your reviews, calling at 4:55pm about a down rooftop unit, or waiting on your bid follow-up. That happens before ServiceTrade ever sees the customer.</div>
<p class="stx-note">Built from ServiceTrade's product and pricing pages, December 5, 2026.</p>
</div>

<h2>ServiceTrade plans: Select, Premium and Enterprise</h2>
<p>${ST_PRICE("The pricing page")} shows two versions of each suite, one for commercial and mechanical service and one for fire protection. Here's what each adds, in plain words:</p>
<table>
<thead><tr><th>Suite</th><th>What you get</th><th>Fire protection version adds</th></tr></thead>
<tbody>
<tr><td>Select</td><td>Unlimited office users, tech app (Android and iOS), dispatch board and map scheduler, equipment history, deficiency capture, online quotes, phone/chat/email support, QuickBooks integration</td><td>Same base</td></tr>
<tr><td>Premium</td><td>Everything in Select plus AI features and in-app insights, technician timecards, subcontract work, project management and budgets, advanced quoting and invoicing, customer service portal, custom integrations</td><td>Digital inspection and compliance workflows, compliance reporting, Brycer integration, API access</td></tr>
<tr><td>Enterprise</td><td>Everything in Premium plus multi-brand and multi-region operations, technician capacity planner, advanced pipeline and sales workflows, recurring contract pricing, parts and inventory management</td><td>Recurring contract invoices</td></tr>
</tbody>
</table>
<p>Things to know about cost:</p>
<ul>
<li><strong>No public prices.</strong> Every plan says "Request pricing". The page says price is driven mainly by the number of technicians.</li>
<li><strong>Office users are unlimited</strong> on every suite, so adding a dispatcher or service coordinator shouldn't raise the bill.</li>
<li><strong>Extra fees can apply.</strong> The integrations page says "additional setup, subscription, implementation, or third-party fees may apply." Ask for setup, training and each integration in writing.</li>
<li><strong>Demo, not a self-serve trial.</strong> The home page offers a free demo. We found no free trial or free plan.</li>
</ul>

<h2>Integrations: built for the accounting a commercial shop already runs</h2>
<p>This is one of ServiceTrade's real strengths. Residential job tools usually stop at QuickBooks. ${ST_INT("ServiceTrade lists")} construction and mid-market accounting systems as well: Sage Intacct, Sage 300 CRE, Sage 100 Contractor, Microsoft Dynamics 365, Acumatica, NetSuite, Viewpoint Vista, Trimble Spectrum and Foundation, plus Avalara for tax, Procore and eSUB for construction, and fleet tracking through Azuga and FieldLogix. If your controller lives in Sage or Viewpoint, that list matters more than any feature on the dispatch board.</p>

<h2>Who ServiceTrade fits, and who it doesn't</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Commercial HVAC or mechanical shop with maintenance agreements</td><td>Its core fit. The deficiency-to-quote loop and equipment history are built for exactly this work.</td></tr>
<tr><td>Fire protection and life safety inspections</td><td>Strong fit, especially on Premium with digital inspections, compliance reporting and Brycer.</td></tr>
<tr><td>Mixed shop: some commercial contracts, mostly residential calls</td><td>Compare carefully. Residential tools are built around homeowner booking, flat-rate price books and memberships. See our ${A("/guides/hvac-software-reviews", "HVAC software reviews")} and ${A("/guides/servicetitan-reviews", "ServiceTitan review")}.</td></tr>
<tr><td>Residential owner-operator or small crew</td><td>Not the right tool. Start with our ${A("/guides/jobber-reviews", "Jobber review")}, ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} or ${A("/guides/field-service-software-for-one-person-business", "software for a one-person business")}.</td></tr>
<tr><td>Multi-branch commercial contractor</td><td>Look at Enterprise for multi-region operations, capacity planning and recurring contract pricing.</td></tr>
</tbody>
</table>

<h2>What owners praise and what they question</h2>
<p>ServiceTrade's home page shows a Capterra rating of 4.6 from 343 ratings (its own display, December 2026). Review sites and contractor forums tend to land on the same themes. Treat these as opinions to test in your demo, not facts:</p>
<ul>
<li><strong>Praised:</strong> photo-backed deficiency quotes that customers approve faster; equipment history that the next tech can actually use; a customer portal that cuts "where's my report?" calls; unlimited office users.</li>
<li><strong>Questioned:</strong> no published pricing, so budgeting takes a sales call; setup and integration fees on top of the subscription; many of the stronger features sit on Premium or Enterprise.</li>
</ul>

<h2>Questions to ask in a ServiceTrade demo</h2>
<ol>
<li>What's the price per technician on Select, Premium and Enterprise, and is there a minimum number of techs?</li>
<li>What are the setup, training and implementation fees, and what does each integration cost?</li>
<li>What's the contract length, and how does renewal work?</li>
<li>Can you show a deficiency going from a tech's photo to a customer approval on a real account like mine?</li>
<li>Does my accounting system sync both ways, and what doesn't sync?</li>
<li>Which features I saw today are Premium or Enterprise only?</li>
<li>If I leave, how do I export customers, equipment history and reports?</li>
</ol>

<h2>What ServiceTrade doesn't do: win the account</h2>
<p>ServiceTrade has sales tools, such as estimating, proposals and a sales CRM for bids you're already chasing. It doesn't get a facility manager to find you. On ${ST_INT("its integrations page")}, marketing shows up only as third-party add-ons. For a commercial shop, new accounts still start in the same places:</p>
<ul>
<li><strong>Google search and Maps.</strong> Property managers and facility directors search "commercial HVAC repair" or "fire sprinkler inspection" plus a city, just like homeowners do. A verified Google Business Profile with the right categories and recent reviews decides who gets the call.</li>
<li><strong>Reviews from real customers.</strong> A review that mentions a fast response on a down unit does more than any brochure. Ask every satisfied customer, every time, by text or email, with a direct Google review link.</li>
<li><strong>Every call answered.</strong> Commercial emergencies don't wait for office hours. A missed call at 5pm can cost a whole service agreement.</li>
<li><strong>Bid follow-up.</strong> Most bids are lost to silence, not price. A follow-up schedule that runs every time keeps you in the conversation.</li>
</ul>
<p>More on this: ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} and ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that brings in work: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, and on higher packages AI answering, your website and campaigns to past customers. ServiceTrade isn't one of our official integrations: we connect officially to Jobber, to Housecall Pro on its plan that allows integrations, and to tools like ServiceTitan, Workiz and QuickBooks through Zapier or Make. Ask us how we'd set it up for your shop, or we can start from an export of your customer list.</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how you show up against the commercial shops near you, or call us.</p>
<p>More software reviews: ${A("/guides/servicem8-reviews", "ServiceM8 review")}, ${A("/guides/fieldedge-reviews", "FieldEdge review")}, ${A("/guides/electrical-contractor-software-reviews", "electrical contractor software reviews")} and ${A("/guides/servicetitan-alternatives-for-small-hvac", "ServiceTitan alternatives for small HVAC shops")}.</p>
`,
    faq: [
      ["How much does ServiceTrade cost?", "ServiceTrade doesn't publish prices. Its pricing page lists three suites, Select, Premium and Enterprise, all marked \"Request pricing\", and says cost is driven mainly by the number of technicians you support. It also notes that setup, implementation and third-party fees may apply. Get a written quote that includes them."],
      ["Who is ServiceTrade for?", "Commercial service contractors. Its site lists mechanical service, fire protection and life safety, commercial HVAC, electrical, refrigeration and kitchen exhaust cleaning. It isn't built around residential call-and-book work."],
      ["What's the difference between ServiceTrade Select and Premium?", "Select covers dispatch, the tech app, equipment history, deficiency capture, online quotes and QuickBooks. Premium adds AI features and insights, timecards, subcontract work, project management, advanced quoting and invoicing, and a customer portal. The fire protection version of Premium adds digital inspections, compliance reporting and Brycer integration."],
      ["Does ServiceTrade have a free trial?", "We found no free trial or free plan on its site, as of December 5, 2026. It offers a free demo."],
      ["What accounting software does ServiceTrade integrate with?", "Its integrations page lists QuickBooks, Sage Intacct, Sage 300 CRE, Sage 100 Contractor, Microsoft Dynamics 365, Acumatica, NetSuite, Viewpoint Vista, Trimble Spectrum and Foundation, among others."],
      ["Is ServiceTrade good for residential HVAC or plumbing?", "It's built for commercial work. A shop that mostly serves homeowners will usually do better with a residential tool built around online booking, flat-rate pricing and memberships."],
      ["Will ServiceTrade help me get new commercial customers?", "Not on its own. It runs the accounts you have and helps with bids you're chasing. New accounts mostly come from Google search and Maps, real reviews, answering every call and following up on bids."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw15);
