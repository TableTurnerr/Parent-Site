// "<trade> software reviews" guides, first batch (added 2026-12-01 from Google Search Console: big impressions, 0 clicks).
// Intent: an owner is shopping for SOFTWARE to run or grow the business and wants honest reviews of the options
// (ServiceTitan, Housecall Pro, Jobber, FieldEdge, Service Fusion, Workiz, trade-specific tools, GoHighLevel). It is NOT
// "software for managing reviews". Theme of every page: field service software (runs the jobs you have) vs a CRM with
// automations (gets you more jobs), split by crew size. Sibling pages (X vs Y, best CRM for <trade>) are linked, not repeated.
//
// Queries targeted (Search Console impressions, as of 2026-12-01):
// 1. hvac-software-reviews: hvac software reviews 611, hvac service software reviews 308.
// 2. plumbing-software-reviews: plumbing software reviews 546.
// 3. electrical-contractor-software-reviews: electrical contractor software reviews / electrician software reviews.
// 4. roofing-software-reviews: roofing software reviews (AccuLynx, JobNimbus, Roofr, plus Jobber / Housecall Pro).
// 5. handyman-software-reviews: handyman software reviews (Joist, Jobber, Housecall Pro).
// 6. landscaping-software-reviews: landscaping software reviews, lawn care software reviews (Jobber, LMN, Aspire,
//    Service Autopilot).
//
// 2026-12-05 upgrade of plumbing-software-reviews (avg position 29.4 from Search Console): fit-by-crew-size table and a
// monthly vs annual price table from Jobber's and Housecall Pro's own pricing pages (read 2026-12-05; ServiceTitan
// still quote only), 3 FAQs. No Capterra/G2 ratings quoted (not verifiable).
// 2026-12-09 (hvac-software-reviews): added price/size table and "how each tool asks for Google reviews" table from
// vendor help pages (ServiceTitan Reputation FAQ + setup guide, HCP Reviews FAQ, Jobber Reviews help, FieldEdge pricing +
// 2018 Customer Lobby news, Service Fusion reputation page, FieldPulse help, ServiceM8 support, Workiz Genius page).
// Workiz help center returned 403, so no Workiz trigger is stated. No G2/Capterra star ratings (not fetchable).
// Fact-checked 2026-12-01 (second pass): HCP, Jobber, LMN/Granum, Service Autopilot/Xplor, Service Fusion, Roofr, Joist,
// Aspire, Workiz, FieldEdge, ServiceTitan, HighLevel pricing pages and the Trustpilot scores quoted below re-read.
// Housecall Pro's electrical page showed different (higher) plan prices than its main pricing page, so the electrical
// guide gives no HCP prices. FieldTask capabilities only as listed on fieldtask.io/features (linked).
// Sources read 2026-12-01: pricing pages of Jobber, Housecall Pro, ServiceTitan, Workiz, FieldEdge, Service Fusion,
// HighLevel, Joist, Roofr, AccuLynx, LMN (Granum), Aspire, Service Autopilot; Jobber Marketing Suite and lawn care pages;
// ServiceTitan electrical page; Housecall Pro electrical page; Workiz and Roofr home pages; Trustpilot pages for Jobber,
// Housecall Pro, ServiceTitan, Workiz, FieldEdge, Service Fusion, HighLevel, AccuLynx, JobNimbus, Roofr and Service
// Autopilot. G2, Capterra and Software Advice blocked automated reads, so no ratings from them are quoted. Reddit could
// not be read either, so no "owners on Reddit say" claims are made. JobNimbus pricing could not be read: no price stated.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pages (read 2026-12-01)
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const JOBBER_MKT = (t = "Jobber's Marketing Suite page") => A("https://www.getjobber.com/features/marketing-suite/", t);
const JOBBER_LAWN = (t = "Jobber's lawn care page") => A("https://www.getjobber.com/industries/lawn-care-software/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_ELEC = (t = "Housecall Pro's electrical page") => A("https://www.housecallpro.com/industries/electrical-contractor-software/", t);
const ST = (t = "ServiceTitan's pricing page") => A("https://www.servicetitan.com/pricing", t);
const ST_ELEC = (t = "ServiceTitan's electrical page") => A("https://www.servicetitan.com/electrical-software", t);
const WORKIZ = (t = "Workiz's pricing page") => A("https://www.workiz.com/pricing/", t);
const WORKIZ_HOME = (t = "Workiz's site") => A("https://www.workiz.com/", t);
const FE = (t = "FieldEdge's pricing page") => A("https://fieldedge.com/pricing/", t);
const SF = (t = "Service Fusion's pricing page") => A("https://www.servicefusion.com/pricing", t);
const HL = (t = "HighLevel's pricing page") => A("https://www.gohighlevel.com/pricing", t);
const JOIST = (t = "Joist's pricing page") => A("https://www.joist.com/pricing/", t);
const ROOFR = (t = "Roofr's pricing page") => A("https://roofr.com/pricing", t);
const ACCULYNX = (t = "AccuLynx's pricing page") => A("https://acculynx.com/pricing/", t);
const JOBNIMBUS = (t = "JobNimbus") => A("https://www.jobnimbus.com/", t);
const LMN = (t = "LMN's pricing page") => A("https://granum.com/lmn/pricing/", t);
const ASPIRE = (t = "Aspire's plans page") => A("https://www.youraspire.com/aspire-plans", t);
const SA = (t = "Service Autopilot's pricing page") => A("https://www.serviceautopilot.com/pricing/", t);

// Review-request and pricing pages for the HVAC guide (read 2026-12-09)
const ST_REP = (t = "ServiceTitan's Reputation FAQ") => A("https://help.servicetitan.com/docs/reputation-faq", t);
const ST_REP_SETUP = (t = "ServiceTitan's reputation setup guide") => A("https://help.servicetitan.com/docs/reputation-management-setup-and-best-practices-in-servicetitan-max", t);
const HCP_REV = (t = "Housecall Pro's Reviews FAQ") => A("https://help.housecallpro.com/en/articles/11481139-reviews-faqs", t);
const JOBBER_REV = (t = "Jobber's Reviews help article") => A("https://help.getjobber.com/en/articles/reviews-marketing-tools/", t);
const FE_CL = (t = "FieldEdge's 2018 Customer Lobby announcement") => A("https://fieldedge.com/news/customer-lobby-partnership/", t);
const SF_REV = (t = "Service Fusion's reputation page") => A("https://www.servicefusion.com/online-reputation-management-software", t);
const FP_REV = (t = "FieldPulse's review management help article") => A("https://help.fieldpulse.com/customers/reviews-referrals/management", t);
const FP_PRICE = (t = "FieldPulse's pricing page") => A("https://www.fieldpulse.com/pricing", t);
const SM8_REV = (t = "ServiceM8's Customer Feedback Automation article") => A("https://support.servicem8.com/hc/en-us/articles/360002067236-Customer-Feedback-Automation", t);
const SM8_PRICE = (t = "ServiceM8's US pricing page") => A("https://www.servicem8.com/us/pricing", t);
const WORKIZ_REP = (t = "Workiz's reputation management page") => A("https://www.workiz.com/features/genius-marketing/reputation-management/", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);

// Trustpilot (scores read 2026-12-01)
const TP = (domain, t) => A(`https://www.trustpilot.com/review/${domain}`, t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner, not a sales team.`;
const CONNECT = `If you already run ${A("/integrations/jobber", "Jobber")}, we connect to it as an official integration. Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;
const FT_SITE = (t = "FieldTask's features page") => A("https://fieldtask.io/features", t);
const FIELDTASK = `For small crews that also need the job side, FieldTask is an add-on that installs inside HighLevel: ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}, work orders with customer history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM (see ${FT_SITE()}).`;
const FT_ASK = `If you'd rather skip separate job software, ask us what FieldTask covers for your setup.`;

const TRUST_NOTE = `Trustpilot scores for software tend to run low: someone with a billing fight is more likely to post than someone whose invoices simply go out. Trustpilot also flags some of these companies as not recently inviting customers to review, so their scores may not be representative. Read the themes, not just the number, and check G2 and Capterra too.`;

export const guidesSw1 = [
  // ---------------------------------------------------------------- 1. HVAC
  {
    slug: "hvac-software-reviews",
    path: "/guides/hvac-software-reviews",
    title: "HVAC Software Reviews (2026): Prices, Pros & Cons, No Affiliates",
    description: "Neutral HVAC software reviews: ServiceTitan, Housecall Pro, Jobber, FieldEdge and more. Prices, size fit, complaints and how each asks for Google reviews.",
    h1: "HVAC software reviews: what owners like, what they complain about, and who each tool fits",
    lede: "HVAC software reviews, boiled down: ServiceTitan fits bigger shops with an office team, Housecall Pro and Jobber fit most 2 to 10 tech shops, and FieldEdge, Service Fusion and Workiz each suit a specific kind of shop in between. If you run 1 to 3 trucks, you may not need any of them yet. All six run the jobs you already have; none of them, on its own, is built to bring in new customers. Below: what owners praise, what they complain about, and how each one prices.",
    eyebrow: "HVAC software", readMinutes: 13, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Not sure which HVAC software fits your shop?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you have 5 to 10+ techs and an office, buy real field service software (Housecall Pro, Jobber, FieldEdge, Service Fusion or, for larger shops, ServiceTitan) and keep it. If you're 1 to 3 techs, you may not need it yet: a good CRM that answers calls, follows up and books jobs often does more for you. The most common complaints across HVAC software reviews are price going up as you add users or tiers, features locked behind higher plans, contracts that auto-renew, and support that's hard to reach. Almost none of the complaints are "the scheduling didn't work".</p></div>

<p>Most HVAC service software reviews compare the same handful of tools, and most of them are written by the vendors themselves. This page is different: we don't sell any of these products, we have no affiliate deals with any of them (we earn nothing if you pick one), we read their pricing pages and their public reviews in December 2026, and we're telling you who each one fits. If the right answer for you is "just buy Housecall Pro", you should leave knowing that.</p>

<p>One thing to know first. There are two kinds of software HVAC owners mix up:</p>
<ul>
<li><strong>Field service management (FSM) software</strong> runs the jobs you already got: scheduling, dispatch, quotes, invoices, payments, maintenance agreements. ServiceTitan, Housecall Pro, Jobber, FieldEdge, Service Fusion and Workiz are all in this group.</li>
<li><strong>A CRM with automations</strong> is built to get you more jobs: answering every call, texting back missed calls, following up on quotes, asking for Google reviews, and reminding past customers about tune-ups. GoHighLevel (HighLevel) is the best-known one in home services.</li>
</ul>
<p>A lot of the frustration in HVAC software reviews comes from buying one and expecting it to do the other. Our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software guide")} explains the difference in full.</p>

<h2>What HVAC software are owners actually comparing?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>ServiceTitan</td><td>Larger residential HVAC companies with an office and a dispatcher</td><td>Deep reporting, job tracking, price book, everything in one place</td><td>Cost, contracts and renewals, hard to reach a person, needs staff to run it</td><td>Quote only; packages Core, Demand AI, Field AI and MAX (${ST()})</td></tr>
<tr><td>Housecall Pro</td><td>Small to mid-size HVAC shops</td><td>Scheduling, mobile payments, all-in-one feel</td><td>Billing after cancelling, support wait times, cluttered screens</td><td>Three tiers by number of users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Solo owners to mid-size crews who want something simple</td><td>Easy to use, friendly support</td><td>Price increases, review requests and marketing behind higher tiers or add-ons, limited reporting</td><td>Tiers priced by number of users, plus add-ons (${JOBBER()})</td></tr>
<tr><td>FieldEdge</td><td>HVAC, plumbing and electrical shops running several trucks</td><td>Dispatch board, mobile app, payment tools</td><td>Annual contracts and renewals, support response, changes after updates</td><td>Quote only; Select, Premier, Elite (${FE()})</td></tr>
<tr><td>Service Fusion</td><td>Growing shops that want to add office staff and techs without per-user fees</td><td>Unlimited users on every plan</td><td>Few public reviews to judge by; the ones on Trustpilot are about billing and support</td><td>Flat monthly tiers, unlimited users (${SF()})</td></tr>
<tr><td>Workiz</td><td>Phone-heavy service shops that want calls and jobs in one app</td><td>Easy to learn, job reports by ad source</td><td>Pricing not public, paid add-ons, contract minimums</td><td>Quote only; Standard, Pro, Ultimate (${WORKIZ()})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Getting more jobs: calls, follow-up, reviews, campaigns</td><td>Automation, flat price with unlimited users</td><td>Learning curve; built for agencies, so most owners have someone set it up</td><td>Flat monthly plans plus usage for texts, calls and AI (${HL()})</td></tr>
</tbody>
</table>

<h2>HVAC software prices and size fit at a glance</h2>
<p>Starting prices as listed on each vendor's own pricing page, checked December 2026. "Not published" means the vendor only gives prices after a demo or quote. The size fit is our reading of the page and the reviews, except where a vendor says it in its own words.</p>
<table>
<thead><tr><th>Software</th><th>Starting price</th><th>How it's priced</th><th>Size fit</th></tr></thead>
<tbody>
<tr><td>ServiceTitan</td><td>Not published (${ST()})</td><td>Quote; Core, Demand AI, Field AI and MAX packages</td><td>ServiceTitan's page says it covers contractors from four trucks in a single shop up to thousands across locations</td></tr>
<tr><td>Housecall Pro</td><td>$79 a month, or $59 a month paid yearly (${HCP()})</td><td>Basic 1 user, Essentials 5, Max 8; extra users $35 on Max</td><td>2 to 10 techs</td></tr>
<tr><td>Jobber</td><td>$49 a month, or $29 a month paid yearly (${JOBBER()})</td><td>Per-user tiers plus paid add-ons</td><td>Solo to small crews</td></tr>
<tr><td>FieldEdge</td><td>Not published (${FE()})</td><td>Quote; Select, Premier, Elite with 2, 4 or 6 mobile licenses</td><td>Multi-truck HVAC, plumbing and electrical</td></tr>
<tr><td>Service Fusion</td><td>$259 a month, or $220 a month paid yearly (${SF()})</td><td>Flat tiers, unlimited users</td><td>Shops adding office staff and techs</td></tr>
<tr><td>FieldPulse</td><td>Not published (${FP_PRICE()})</td><td>Seat-based quote</td><td>Growing crews selling maintenance agreements</td></tr>
<tr><td>Workiz</td><td>Not published (${WORKIZ()})</td><td>Quote; Genius tools sold separately</td><td>Phone-heavy service shops</td></tr>
<tr><td>ServiceM8</td><td>$29 a month for 50 jobs (${SM8_PRICE()})</td><td>By jobs a month, unlimited users on paid plans</td><td>Small crews with a steady job count</td></tr>
</tbody>
</table>

<h2>How each HVAC software asks for Google reviews</h2>
<p>Almost every vendor says its software "gets you more reviews". What matters is when the request goes out, how, and whether it sends everyone to Google. This is what each vendor's own help or feature pages say, checked December 2026. Where a page didn't say, we say so.</p>
<table>
<thead><tr><th>Software</th><th>Automatic request after the job?</th><th>What triggers it</th><th>How it's sent</th><th>Worth knowing</th></tr></thead>
<tbody>
<tr><td>ServiceTitan</td><td>Yes, in Marketing Pro, which ${ST_REP()} says is sold as one package</td><td>Job completion, or sent by hand</td><td>Text or email, one channel per business unit</td><td>${ST_REP_SETUP()} says to send after the final walkthrough, not when the tech leaves</td></tr>
<tr><td>Housecall Pro</td><td>Yes; review management is on every plan (${HCP()})</td><td>Job marked finished by default, or switch to job paid (fully paid if it has several invoices)</td><td>Email and text</td><td>${HCP_REV()}, in its Premium Reviews section, says customers with an @gmail.com address go straight to Google; others go to a Housecall review unless you change the settings</td></tr>
<tr><td>Jobber</td><td>Yes, with the Marketing Suite add-on, or on Plus (${JOBBER_REV()})</td><td>You choose: job closed, visit completed or invoice paid (fully paid)</td><td>Email, text or both</td><td>Up to two reminders, 3 and 5 days later, if the customer doesn't click</td></tr>
<tr><td>FieldEdge</td><td>Not shown: its ${FE("pricing page")} feature table has no review-request row</td><td>Through partners. ${FE_CL()} says Customer Lobby asks for Google reviews once service is complete</td><td>Set by the partner tool</td><td>Ask the rep which review tool they integrate with today</td></tr>
<tr><td>Service Fusion</td><td>Yes (${SF_REV()})</td><td>Invoice marked paid</td><td>Email</td><td>The page says happy customers go to Google and unhappy ones are asked for private feedback. ${G_POLICY()} doesn't let businesses selectively ask happy customers for reviews, so ask how to send everyone the same link</td></tr>
<tr><td>FieldPulse</td><td>Yes, included in the subscription (${FP_REV()})</td><td>A job status change you pick; "Completed" is the suggested one</td><td>Email, plus text if turned on</td><td>Separate links for Google, Yelp and Facebook, each switched on or off</td></tr>
<tr><td>ServiceM8</td><td>Yes (${SM8_REV()})</td><td>Invoice paid; no request on $0 invoices</td><td>Email and/or text</td><td>With the Customer Feedback add-on and a Google link set, the feedback link goes straight to Google</td></tr>
<tr><td>Workiz</td><td>${WORKIZ_REP()} mentions a "Review Nudge" that reminds clients until they review</td><td>Not stated on its public pages</td><td>Not stated</td><td>Part of Genius Marketing, which ${WORKIZ()} lists as sold separately</td></tr>
</tbody>
</table>
<p><strong>Job closed or invoice paid: which trigger is better for HVAC?</strong> For a service call paid on the spot, it barely matters. It matters for installs and anything on terms. An "invoice paid" trigger waits for financing to fund or a commercial customer to pay, which can be weeks after the homeowner was happiest. A "job closed" trigger can fire before the final walkthrough on a multi-visit install. A common setup: job closed for service calls, and a request after the final walkthrough for installs. Whatever tool you use, send the same request to every customer, with nothing offered in return; Google's policy rules out incentives and selectively asking for positive reviews.</p>

<h2>What do the public reviews say? (Trustpilot, December 2026)</h2>
<p>G2, Capterra and Software Advice all have their own scores, worth reading alongside these. Here's what Trustpilot showed when we checked in December 2026:</p>
<ul>
<li>${TP("getjobber.com", "Jobber")}: 4.1 out of 5 from 236 reviews.</li>
<li>${TP("servicetitan.com", "ServiceTitan")}: 3.9 out of 5 from 426 reviews.</li>
<li>${TP("workiz.com", "Workiz")}: 3.2 out of 5 from 140 reviews.</li>
<li>${TP("housecallpro.com", "Housecall Pro")}: 2.9 out of 5 from 714 reviews.</li>
<li>${TP("fieldedge.com", "FieldEdge")}: 2.8 out of 5 from 47 reviews.</li>
<li>${TP("servicefusion.com", "Service Fusion")}: only 6 reviews on an unclaimed profile, too few to mean anything.</li>
</ul>
<p>${TRUST_NOTE}</p>

<h2>Is ServiceTitan worth it for a small HVAC shop?</h2>
<p>Usually not, and ServiceTitan doesn't really pitch itself that way. It's the most complete system on this list: price book, memberships, detailed job and technician reporting, and now AI add-on packages for marketing (Demand AI) and the field (Field AI). ${ST("ServiceTitan's pricing page")} lists no prices and asks you to request a quote (as of December 2026).</p>
<p>On ${TP("servicetitan.com", "Trustpilot")}, owners and office managers praise the scheduling, job tracking and reporting, and many name customer success managers who helped them. The complaints are about the price ("cost prohibitive" comes up), add-ons with their own price tags, auto-renewal and billing disputes, being sent to a bot or help articles instead of a person, and the amount of manual setup it takes, which reviewers say is hard on small businesses.</p>
<p><strong>Who it fits:</strong> HVAC companies with a dispatcher, a CSR or two and enough trucks that a few extra percent of efficiency pays for the system. If you're under 5 techs, you'll likely pay for a lot you won't use. Our ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber comparison")} goes feature by feature.</p>

<h2>What do HVAC owners say about Housecall Pro?</h2>
<p>Housecall Pro is the tool most small HVAC shops end up on. ${HCP()} lists three plans in December 2026: Basic ($79 a month month-to-month, 1 user), Essentials ($189, 5 users) and Max ($329, 8 users, with extra users at $35 each), with lower prices if you pay yearly. Review management and online booking are on every plan. Flat-rate pricing and QuickBooks Online sync start at Essentials. Recurring service plans, open API access and Zapier are on Max.</p>
<p>On ${TP("housecallpro.com", "Trustpilot")}, the praise is for the calendar, scheduling and the "everything in one app" feel, plus taking card payments in the field. The complaints are mostly about the company, not the software: charges after cancelling, refunds that were slow, long waits for support, and onboarding calls that got moved. Some reviewers also mention a cluttered screen, messages split across threads and weak reporting.</p>
<p><strong>Who it fits:</strong> HVAC shops with 2 to 10 techs who want scheduling, flat-rate pricing and maintenance plans without ServiceTitan's price or setup. Check which plan has the feature you need before you sign: the features HVAC shops care about most (flat-rate pricing, service plans) are not on the cheapest plan.</p>

<h2>What do HVAC owners say about Jobber?</h2>
<p>Jobber is the easiest of the bunch to learn, and its support team gets more praise than most. ${JOBBER()} lists Core at $49 a month for 1 user (month to month), Connect at $139 for 1 user, Grow at $199 for 1 user, and Plus at $499 for 5 users, with extra users at $29 each and lower prices on a yearly commitment. Automated quote follow-ups and client reminders start at Connect. The pricing page lists the Marketing Suite (automatic review requests, email campaigns, referrals; details on ${JOBBER_MKT("its Marketing Suite page")}) and the Receptionist as $99 a month add-ons below the Plus plan, which includes both.</p>
<p>On ${TP("getjobber.com", "Trustpilot")}, owners praise friendly, knowledgeable support and an app their techs actually use. The complaints: prices that keep going up, review requests locked behind higher tiers, hours lost moving customer and equipment history in, and limited reporting.</p>
<p><strong>Who it fits:</strong> owner-operators and small crews who want clean quotes, invoices and scheduling. HVAC shops that live on memberships, flat-rate price books and equipment history often outgrow it toward Housecall Pro, FieldEdge or ServiceTitan. See ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} if those two are your shortlist.</p>

<h2>FieldEdge, Service Fusion and Workiz: who are they for?</h2>
<h3>FieldEdge</h3>
<p>FieldEdge is built for HVAC, plumbing and electrical shops. ${FE()} lists three tiers (Select, Premier and Elite, with 2, 4 and 6 mobile app licenses) and no prices; you get a quote after a demo, and the fine print refers to annual memberships (as of December 2026). On ${TP("fieldedge.com", "Trustpilot")}, older reviews praise the dispatch board, mobile app and named support staff. Other reviews complain about slow support, changes after updates, and annual renewals that are hard to get out of. Trustpilot also notes FieldEdge hasn't replied to negative reviews. Fit: multi-truck HVAC shops that want an HVAC-focused tool short of ServiceTitan, and that read the contract carefully.</p>
<h3>Service Fusion</h3>
<p>Service Fusion's selling point is simple: ${SF()} says every plan has unlimited users. Plans are flat monthly prices (Starter $259, Plus $399 and Pro $649 month to month in December 2026, about 15% less paid yearly). For a shop adding office staff and techs, that can beat per-user pricing quickly. Public reviews are thin, so ask for references from shops your size.</p>
<h3>FieldPulse</h3>
<p>FieldPulse is aimed at growing HVAC, plumbing and electrical crews that sell maintenance agreements and bill multi-visit jobs in stages. Its pricing page shows no prices: it's seat-based, seats are bought up front for a contract term, there's no free trial, and AI answering, phones and fleet tracking are add-ons. Capterra showed 4.6 from 534 reviews in late November 2026. Full breakdown in our ${A("/guides/fieldpulse-reviews", "FieldPulse review")}.</p>
<h3>Workiz</h3>
<p>${WORKIZ_HOME("Workiz")} serves HVAC, plumbing, electrical, garage door, locksmith and appliance repair, and leans hard into phones and AI: Genius Phone, Genius AI Answering and Genius Marketing. ${WORKIZ()} lists Standard, Pro and Ultimate with no prices (request pricing) and lists the Genius tools as sold separately, as of December 2026. On ${TP("workiz.com", "Trustpilot")}, owners like that it's easy to learn and reports jobs by ad source. Complaints are about price, paid add-ons, and one reviewer's five-user minimum with automatic yearly renewal.</p>
<h3>ServiceM8</h3>
<p>ServiceM8 is the odd one out on pricing: its US pricing page charges by jobs a month, not by user, with unlimited users on paid plans (Starter $29 for 50 jobs, Growing $79 for 150, Premium $149 for 500, as of December 2026). For a small HVAC crew with a steady job count and a couple of office people, that can be cheaper than per-user software. The catch is the jump at each job cap, which a busy July or January can push you over. It's lighter on HVAC-specific tools such as memberships and flat-rate price books. Plan-by-plan math in our ${A("/guides/servicem8-reviews", "ServiceM8 review")}.</p>
<h3>ServiceTrade (commercial HVAC and mechanical)</h3>
<p>If most of your revenue is commercial maintenance agreements rather than homeowner calls, the tools above may not be the right comparison. ServiceTrade is built for commercial HVAC, mechanical, refrigeration and fire protection contractors: a tech logs a deficiency with photos on a maintenance visit, it becomes an online repair quote, and the customer approves it. Its pricing page lists Select, Premium and Enterprise suites with no public prices; cost scales mainly with technician count (as of December 2026). What each suite adds and who it fits is in our ${A("/guides/servicetrade-reviews", "ServiceTrade review")}.</p>

<h2>Where does GoHighLevel fit for an HVAC company?</h2>
<p>GoHighLevel (HighLevel) isn't field service software. It's a CRM and automation platform: calls, texts, email, missed-call text-back, follow-up sequences, review requests, AI answering and campaigns, with unlimited users and contacts on every plan per ${HL()} (December 2026). Texting, phone numbers, email and AI are charged by use on top.</p>
<p>On ${TP("gohighlevel.com", "Trustpilot")} it scored 4.9 from more than 15,000 reviews as of December 2026, but read that carefully: HighLevel sells heavily to marketing agencies, and much of the praise is about its support team. The honest downside for an HVAC owner is the learning curve. It can do a lot, and almost nothing is built for you out of the box, which is why most trade owners have someone set it up and run it.</p>

<h2>Do you need field service software at your size?</h2>
<p>This is our rule of thumb, not a law. Your service mix matters as much as your headcount.</p>
<table>
<thead><tr><th>Your shop</th><th>What we'd suggest</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo owner or 1 to 3 techs</td><td>A CRM that answers, follows up and books; add light job tools only if you need them</td><td>Your problem is usually missed calls and quiet months, not dispatch. You can schedule three techs from one calendar.</td></tr>
<tr><td>4 to 5 techs</td><td>Decision point: Jobber or Housecall Pro, or a CRM with job tools added</td><td>Dispatch and invoicing start eating office hours</td></tr>
<tr><td>5 to 10+ techs with an office</td><td>Real FSM software (Housecall Pro, FieldEdge, Service Fusion, ServiceTitan) plus a CRM behind it</td><td>The FSM runs the crew well; the CRM keeps new jobs coming in</td></tr>
</tbody>
</table>
<p>For a 1 to 3 tech shop, paying for a mid-tier FSM plan to send a few invoices is where a lot of "it's too expensive for what I use" reviews come from. A CRM in HighLevel can handle leads, booking, follow-up, texting and Google reviews. ${FIELDTASK}</p>
<p>Be honest with yourself, though: if your shop runs on a flat-rate price book, membership agreements and truck inventory, that's exactly what Housecall Pro, FieldEdge and ServiceTitan are good at. Keep it.</p>

<h2>What HVAC software doesn't do: get you new customers</h2>
<p>Every tool above now sells some marketing: Jobber's Marketing Suite, Housecall Pro's follow-up campaigns, Workiz's Genius Marketing, ServiceTitan's Demand AI. They're useful, mostly for customers already in your system. What they don't do on their own:</p>
<ul>
<li><strong>Answer the call you missed at 6 p.m. in July.</strong> A homeowner with no AC doesn't leave a voicemail; they call the next company on the list.</li>
<li><strong>Win the Google Maps fight.</strong> Your Google Business Profile, your review count and your service-area pages decide who gets the call.</li>
<li><strong>Chase the quote.</strong> A $12,000 system replacement quote needs three or four follow-ups over two weeks, which most shops never send.</li>
<li><strong>Fill the shoulder seasons.</strong> Tune-up reminders and win-back campaigns to every past customer, sent before the slow months hit. See <a href="/guides/hvac-service-reminder-software">HVAC service reminder software</a> for the timing and texts.</li>
</ul>
<p>Reviews are the fastest of these to fix. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. More on that in our ${A("/guides/hvac-review-management", "HVAC review management guide")}.</p>

<h2>How to pick HVAC software without regretting it</h2>
<ol>
<li><strong>Count users honestly.</strong> Techs, office staff and you. Per-user pricing is where a cheap plan stops being cheap.</li>
<li><strong>Find the plan that has your must-haves.</strong> Flat-rate pricing, service agreements, QuickBooks sync and review requests are often one tier up.</li>
<li><strong>Ask about the contract in writing.</strong> Monthly or annual? Does it auto-renew? What does cancelling cost? Several complaints above are about exactly this.</li>
<li><strong>Put a tech in the demo.</strong> If the person in the truck hates the app, it won't get used.</li>
<li><strong>Ask how you get your data out.</strong> Customer list, equipment history, invoices. You'll want them if you ever switch.</li>
<li><strong>Decide where new business comes from.</strong> If the answer is "the software will handle it", read the section above again.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We don't sell field service software. We build and run the "get more jobs" side for HVAC companies in HighLevel: missed-call text-back, AI answering that picks up when you're on another call, quote follow-up, Google review requests after every job, tune-up and win-back campaigns, plus Google Business Profile and SEO work. The CRM costs {{PRICE:crm}}. ${CONNECT} ${FT_ASK}</p>
<p>If you're still choosing a CRM, see ${A("/guides/best-crm-for-hvac", "the best CRM for HVAC")}.</p>
`,
    faq: [
      ["What is the best HVAC software for a small business?", "For most shops with 2 to 10 techs, Housecall Pro or Jobber is the practical choice: easier to learn and cheaper than ServiceTitan. If you're 1 to 3 techs, a CRM that answers calls, follows up and books jobs may matter more than dispatch software."],
      ["Is ServiceTitan worth it for a small HVAC company?", "In our view, usually not under about 5 techs. ServiceTitan is the most complete option, but it's quote-priced, takes real setup, and reviewers often say it needs office staff to get full value. It fits larger residential shops with a dispatcher and CSRs."],
      ["What do HVAC owners complain about most in software reviews?", "Price going up as you add users or move up a tier, needed features locked behind higher plans, annual contracts that auto-renew, charges after cancelling, and support that is hard to reach. Complaints about scheduling itself not working are rare."],
      ["Is Housecall Pro or Jobber better for HVAC?", "Housecall Pro has more HVAC-friendly features such as flat-rate pricing and recurring service plans on its higher plans. Jobber is simpler and its support gets better reviews. Small crews that want easy quotes and invoices often prefer Jobber."],
      ["Does HVAC software bring in new customers?", "Not on its own. Field service software runs the jobs you already have. New customers come from answering every call, your Google Business Profile and reviews, quote follow-up and reminders to past customers. Some tools sell marketing add-ons for this."],
      ["Do I need field service software if I only have 2 techs?", "Often not. Two techs can run from one shared calendar. A CRM that texts back missed calls, follows up on quotes and asks for reviews usually pays off sooner. Add job software when dispatch and invoicing start eating office time."],
      ["Which HVAC software sends Google review requests automatically?", "Per their own help pages in December 2026: ServiceTitan (Marketing Pro), Housecall Pro, Jobber (Marketing Suite add-on or Plus), Service Fusion, FieldPulse and ServiceM8 can all send a request after a job or payment. FieldEdge points to partner tools. Check what triggers it and whether every customer gets the same Google link."],
      ["Are Trustpilot ratings reliable for HVAC software?", "Use them for themes, not as a final score. Unhappy customers post more, and Trustpilot notes some vendors don't invite customers to review. Compare with G2 and Capterra and ask the vendor for references from shops your size."],
    ],
  },

  // ---------------------------------------------------------------- 2. Plumbing
  {
    slug: "plumbing-software-reviews",
    path: "/guides/plumbing-software-reviews",
    title: "Plumbing Software Reviews 2026: What Plumbers Really Say",
    description: "Honest plumbing software reviews: Housecall Pro, Jobber, ServiceTitan, Workiz and more. Real monthly and annual prices, common complaints, fit by crew size.",
    h1: "Plumbing software reviews: honest pros, common complaints and who each one fits",
    lede: "Plumbing software reviews mostly agree: Housecall Pro and Jobber fit small and mid-size plumbing shops, ServiceTitan fits big shops with an office team, and Workiz, Service Fusion and FieldEdge each suit a particular kind of company. The common complaints are about price, contracts and support, not about scheduling. And none of these tools, by itself, makes the phone ring.",
    eyebrow: "Plumbing software", readMinutes: 13, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want a second opinion on your plumbing software?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a plumbing shop with 5 to 10+ plumbers and an office should run real field service software and keep it. Housecall Pro is the most common pick, ServiceTitan for bigger shops. A shop with 1 to 3 plumbers often gets more out of a CRM that answers emergency calls, texts back missed calls and follows up on water heater and repipe quotes. Read every plan page closely: the features plumbers want most (flat-rate price book, service plans, QuickBooks sync) are rarely on the cheapest plan.</p></div>

<p>We read the pricing pages and public reviews of the plumbing software owners actually shortlist, in December 2026, so you don't have to. We don't sell any of them. Where a tool is good, we say so. Where the reviews show a pattern of complaints, we say that too, and link to where we saw it.</p>

<p>Plumbing is a little different from other trades when it comes to software. Much of your money comes from emergency calls that land at bad times. Much of your profit comes from a flat-rate price book and from big tickets (water heaters, repipes, sewer lines) that need a quote and a follow-up. And a lot of your best customers are people you helped once and never heard from again. Keep those three things in mind as you read.</p>

<h2>Which plumbing software do owners compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Housecall Pro</td><td>Small to mid-size residential plumbing shops</td><td>Scheduling, payments in the field, one app for everything</td><td>Charges after cancelling, slow refunds, support waits</td><td>Three tiers by number of users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Solo plumbers and small crews</td><td>Easy to learn, helpful support</td><td>Price increases, key features on higher tiers or add-ons, limited reporting</td><td>Tiers by users, plus add-ons (${JOBBER()})</td></tr>
<tr><td>ServiceTitan</td><td>Larger plumbing companies with dispatch and CSRs</td><td>Price book, reporting, job tracking</td><td>Cost, contracts, setup work, reaching a person</td><td>Quote only (${ST()})</td></tr>
<tr><td>Workiz</td><td>Service and emergency shops that live on the phone</td><td>Calls and jobs in one app, ad-source reporting</td><td>Pricing not public, paid add-ons, contract minimums</td><td>Quote only (${WORKIZ()})</td></tr>
<tr><td>Service Fusion</td><td>Growing shops adding office staff</td><td>Unlimited users on every plan</td><td>Thin public review record</td><td>Flat monthly tiers (${SF()})</td></tr>
<tr><td>FieldEdge</td><td>Multi-truck plumbing, HVAC and electrical shops</td><td>Dispatch board, mobile app</td><td>Annual renewals, support response</td><td>Quote only (${FE()})</td></tr>
<tr><td>A CRM (GoHighLevel)</td><td>Getting more calls booked and quotes closed</td><td>Automation, unlimited users</td><td>Needs someone to set it up</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>Plumbing software by crew size: which reviews to trust</h2>
<p>Reviews of the same tool swing from glowing to angry mostly because the reviewers run different-sized shops. Read the reviews written by shops your size.</p>
<table>
<thead><tr><th>Your shop</th><th>What usually fits</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo plumber</td><td>Jobber Core or Housecall Pro Basic, or a CRM that answers calls</td><td>You need quotes, invoices and payments from your phone, and every call answered. A big system is overhead.</td></tr>
<tr><td>2 to 4 plumbers</td><td>Jobber Connect or Grow, or Housecall Pro Essentials</td><td>Scheduling across trucks, automatic quote follow-up and, on Housecall Pro Essentials, a flat-rate price book.</td></tr>
<tr><td>5 to 10 plumbers with an office</td><td>Housecall Pro Essentials or Max, Service Fusion, FieldEdge</td><td>Dispatch, service plans and more users. Service Fusion's unlimited users help when office staff grows.</td></tr>
<tr><td>10+ trucks, dispatchers and CSRs</td><td>ServiceTitan, FieldEdge</td><td>Deep price book, memberships and reporting. Worth the cost and setup at this size.</td></tr>
<tr><td>Phone-heavy emergency shop</td><td>Workiz, or any of the above plus a CRM</td><td>Calls and jobs in one place, or a CRM that answers and texts back every caller.</td></tr>
</tbody>
</table>

<h2>What plumbing software costs: monthly vs annual</h2>
<p>Official prices from each vendor's own pricing page, checked December 5, 2026. Paying yearly is cheaper, but it usually locks you in for 12 months.</p>
<table>
<thead><tr><th>Plan</th><th>Users included</th><th>Billed monthly</th><th>Billed yearly (per month)</th></tr></thead>
<tbody>
<tr><td>Jobber Core (${JOBBER("pricing")})</td><td>1</td><td>$49</td><td>$29</td></tr>
<tr><td>Jobber Connect</td><td>1</td><td>$139</td><td>$99</td></tr>
<tr><td>Jobber Grow</td><td>1</td><td>$199</td><td>$149</td></tr>
<tr><td>Housecall Pro Basic (${HCP("pricing")})</td><td>1</td><td>$79</td><td>$59</td></tr>
<tr><td>Housecall Pro Essentials</td><td>5</td><td>$189</td><td>$149</td></tr>
<tr><td>Housecall Pro Max</td><td>8 (extra users $35 a month each)</td><td>$329</td><td>$299</td></tr>
<tr><td>ServiceTitan (${ST("pricing")})</td><td>By quote</td><td>Not published</td><td>Not published</td></tr>
</tbody>
</table>
<p>The headline price is rarely what you pay. For a plumber the real price is the cheapest plan with the features you need (flat-rate pricing, quote follow-up, QuickBooks sync), with your real number of users, plus add-ons like review requests or AI answering. Price that, for 12 months, before you compare.</p>

<h2>What are the most common complaints in plumbing software reviews?</h2>
<p>We read the Trustpilot pages for each tool in December 2026. The same five themes show up again and again, across almost every vendor:</p>
<ol>
<li><strong>Price creep.</strong> Prices go up at renewal, or the plan you need is one tier higher than the one you priced.</li>
<li><strong>Features behind paywalls.</strong> Review requests, marketing, AI answering and integrations are often add-ons.</li>
<li><strong>Contracts.</strong> Annual terms that auto-renew, and cancellation that takes several calls.</li>
<li><strong>Support.</strong> Long waits, being passed around, or a chatbot instead of a person.</li>
<li><strong>Moving in and out.</strong> Hours spent importing customer history, and trouble getting data out later.</li>
</ol>
<p>Notice what's missing: hardly anyone says the schedule didn't work. The software mostly does its job. The pain is in how it's sold and billed, and in paying for a big system when a small shop uses a fraction of it.</p>
<p>Trustpilot scores as of December 2026: ${TP("getjobber.com", "Jobber")} 4.1 (236 reviews), ${TP("servicetitan.com", "ServiceTitan")} 3.9 (426), ${TP("workiz.com", "Workiz")} 3.2 (140), ${TP("housecallpro.com", "Housecall Pro")} 2.9 (714), ${TP("fieldedge.com", "FieldEdge")} 2.8 (47). ${TRUST_NOTE}</p>

<h2>What do plumbers say about Housecall Pro?</h2>
<p>Housecall Pro shows up on a lot of small residential plumbing shortlists. For a plumber, the plan that matters is usually Essentials: as listed on ${HCP()} in December 2026, that's where flat-rate pricing, QuickBooks Online sync, photo reports and GPS tracking start, at $189 a month month to month with 5 users included. Basic ($79, 1 user) covers scheduling, quotes, invoicing, online booking and review management. Max ($329, 8 users, extra users $35 each) adds recurring service plans, the sales proposal tool and open API access. Paying yearly lowers each price.</p>
<p>What plumbers like, per its ${TP("housecallpro.com", "Trustpilot reviews")}: the calendar, the all-in-one feel, and taking a card on the spot, even with weak signal. What they don't: billing after cancelling, refunds that took a long time, slow support, and some clutter in the app.</p>
<p><strong>Who it fits:</strong> a 2 to 10 plumber residential shop that wants a flat-rate price book in the field without ServiceTitan's cost. If flat-rate is the reason you're buying, budget for Essentials at least.</p>

<h2>Is Jobber good for plumbers?</h2>
<p>Yes, for the right shop. Jobber is clean, quick to learn, and its support gets better reviews than most. For plumbers the catch is follow-up on big tickets: on ${JOBBER()} (December 2026, month to month), the $49 Core plan doesn't include automated quote follow-ups. Those start on Connect ($139 for 1 user). Grow is $199 for 1 user and Plus $499 for 5, with extra users at $29 each. The Marketing Suite (automatic review requests, campaigns, referrals) and the Receptionist are $99 a month add-ons below Plus.</p>
<p>On ${TP("getjobber.com", "Trustpilot")}, owners praise support and the team app. Complaints are price increases, review requests on higher tiers only, a painful import of customer history, and limited reports.</p>
<p><strong>Who it fits:</strong> solo plumbers and small crews doing service and small installs who value simple quotes and invoices. Shops that run on a detailed flat-rate price book usually look at Housecall Pro or ServiceTitan instead. We compare the two head to head in ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}.</p>

<h2>Is ServiceTitan worth it for a plumbing company?</h2>
<p>For a big shop, often yes. For a small one, usually no. ServiceTitan has a plumbing-focused price book, memberships, deep reporting and new AI packages for marketing and the field. ${ST("Its pricing page")} shows no prices, only a quote request. Trustpilot reviewers praise how much it tracks and the account managers who helped them; they complain about cost, add-on pricing, auto-renewals, being routed to a bot, and how much manual setup it needs. If you have a dispatcher, CSRs and 10+ trucks, it may pay for itself. If you're answering your own phone, it's probably more system than you need. More in ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</p>

<h2>Workiz, Service Fusion and FieldEdge for plumbers</h2>
<ul>
<li><strong>Workiz</strong> is built around the phone: ${WORKIZ_HOME("its site")} lists plumbing among its trades and sells Genius Phone, AI answering and marketing as add-ons. Plans are Standard, Pro and Ultimate, quote only. Reviewers like how easy it is and the ad-source reports; complaints are price, add-ons and contract terms.</li>
<li><strong>Service Fusion</strong> charges a flat monthly price with unlimited users (${SF("Starter $259, Plus $399, Pro $649 month to month")} in December 2026). Good math for a shop adding dispatchers and office staff. Public reviews are too few to judge.</li>
<li><strong>FieldEdge</strong> targets HVAC, plumbing and electrical, quote-priced with Select, Premier and Elite tiers. Reviewers like the dispatch board; complaints are slow support and renewals.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 plumbers:</strong> often not yet. Your biggest leak is usually the emergency call you couldn't answer from under a sink, and the water heater quote nobody followed up. A CRM in HighLevel handles that side: missed-call text-back, AI answering, booking, quote follow-up, Google review requests and reminders to past customers. ${FIELDTASK}</p>
<p><strong>4 to 5 plumbers:</strong> as a rule of thumb, this is the decision point. If the office spends hours a day dispatching and chasing invoices, buy Jobber or Housecall Pro.</p>
<p><strong>5 to 10+ plumbers with an office:</strong> real field service software is worth every dollar. Keep it. A price book, service plans and dispatch across a dozen trucks is exactly what Housecall Pro, Service Fusion, FieldEdge and ServiceTitan are built for. You'll still want a CRM behind it for the jobs you don't have yet.</p>

<h2>What plumbing software doesn't do</h2>
<p>All of these tools have added some marketing, mostly aimed at customers already in your system. What still falls through the cracks for most plumbing shops:</p>
<ul>
<li><strong>Emergency calls you miss.</strong> A burst pipe at 9 p.m. calls the next plumber on Google, not your voicemail.</li>
<li><strong>Your Google Maps ranking.</strong> Reviews, your Google Business Profile and local pages decide who gets the emergency call.</li>
<li><strong>Big-ticket follow-up.</strong> Water heater, repipe and sewer quotes need several follow-ups, stopped the moment the customer replies.</li>
<li><strong>Past customers.</strong> Drain cleaning and water heater flush reminders, sent to everyone you've helped.</li>
</ul>
<p>Picture a typical week: a Tuesday-night slab leak call goes to voicemail, a Thursday water heater quote never gets a second text, and forty drain customers from last year never hear from you again. Your scheduling software handled every job you did get perfectly. It just never saw the ones you lost. That gap is the reason so many plumbing shops run a CRM next to their job software.</p>
<p>We wrote more on the review side in ${A("/guides/plumbing-review-management", "plumbing review management")} and on the whole picture in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you sign</h2>
<ul>
<li>Which plan includes flat-rate pricing, service plans and QuickBooks sync?</li>
<li>How many users does that plan include, and what does each extra one cost?</li>
<li>Is it monthly or annual? Does it auto-renew? What does cancelling cost?</li>
<li>Are review requests, texting, AI answering or marketing extra?</li>
<li>How do I export my customers, history and invoices if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} We don't sell plumbing software. For plumbing companies we build and run the side that brings in jobs, in HighLevel: missed-call text-back, AI answering that picks up when you're on another call, quote follow-up, a Google review request after every job, and reminder campaigns to past customers, plus Google Business Profile and SEO work. The CRM costs {{PRICE:crm}}. ${CONNECT} ${FT_ASK}</p>
<p>More: ${A("/guides/best-crm-for-plumbers", "the best CRM for plumbers")}.</p>
`,
    faq: [
      ["What is the best plumbing software for a small business?", "For most residential shops with 2 to 10 plumbers, Housecall Pro or Jobber. Housecall Pro has more plumbing-friendly features like flat-rate pricing on its middle plan; Jobber is simpler. A 1 to 3 plumber shop may get more from a CRM that answers calls and follows up on quotes."],
      ["Is ServiceTitan good for plumbers?", "For larger plumbing companies with dispatchers and CSRs, it's the most complete option. For small shops, reviewers often say the cost, contract and setup work outweigh the benefit. Pricing is quote only."],
      ["What do plumbers complain about in software reviews?", "Price increases, needed features on higher plans or add-ons, annual contracts that auto-renew, charges after cancelling, slow support and painful data imports. Complaints that the scheduling itself failed are rare."],
      ["Does Housecall Pro have a flat-rate price book?", "Its pricing page lists flat-rate pricing starting on the Essentials plan, not the Basic plan, as of December 2026. Check the current plan page before you buy, since features move between tiers."],
      ["Can plumbing software help me get more customers?", "Some offer marketing add-ons, mostly aimed at existing customers. New emergency calls come from answering every call, Google reviews, your Google Business Profile and following up on quotes, which is CRM work."],
      ["Do I need plumbing software as a one-man shop?", "Not necessarily. Many solo plumbers do fine with a CRM that texts back missed calls, books jobs and sends invoices, adding field service software once dispatching several plumbers becomes a daily job."],
      ["How much does plumbing software cost per month?", "On December 5, 2026, Jobber listed $49 to $199 a month for one user billed monthly ($29 to $149 billed yearly), and Housecall Pro listed $79 (1 user), $189 (5 users) and $329 (8 users) billed monthly. ServiceTitan is quote only. Add-ons and extra users cost more."],
      ["Jobber or Housecall Pro for plumbers?", "Jobber is simpler and suits solo plumbers and small crews doing service and small installs. Housecall Pro suits residential shops that want a flat-rate price book in the field, which starts on its Essentials plan with 5 users."],
      ["Is there free plumbing software?", "Not among the tools plumbers usually shortlist. Most offer a free trial instead. A spreadsheet plus a phone that texts back missed calls can carry a brand-new shop until the paperwork gets heavy."],
    ],
  },

  // ---------------------------------------------------------------- 3. Electrical
  {
    slug: "electrical-contractor-software-reviews",
    path: "/guides/electrical-contractor-software-reviews",
    title: "Electrical Contractor Software Reviews: 2026 Owner Guide",
    description: "Electrical contractor software reviews: ServiceTitan, Housecall Pro, Jobber, FieldEdge, Workiz and a CRM. What electricians like, complaints, who each fits.",
    h1: "Electrical contractor software reviews: what fits a service shop vs a project shop",
    lede: "In electrical contractor software reviews, the first question is what kind of electrician you are. Service and residential shops do well on Housecall Pro, Jobber, Workiz or FieldEdge. Larger shops with commercial and project work look at ServiceTitan for job costing and progress billing. None of them, by themselves, bring in new customers.",
    eyebrow: "Electrician software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want help choosing software for your electrical business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> residential service electricians with up to 10 techs usually land on Housecall Pro or Jobber. Shops doing commercial work, service agreements and construction projects need job costing and progress billing, which is where ServiceTitan's electrical product aims. If you're 1 to 3 electricians, you may not need field service software yet: a CRM that answers calls, follows up on quotes and asks for reviews often matters more. Most complaints in reviews are about price, contracts and support, not the scheduling.</p></div>

<p>Electricians have two very different businesses under one license. Service work (panel swaps, EV chargers, troubleshooting, generators) looks like HVAC or plumbing: lots of short jobs, dispatch, on-the-spot payments. Project work (remodels, new construction, tenant fit-outs) looks more like a contractor: estimates, phases, change orders, progress billing. The best electrical contractor software for one is often wrong for the other. We read the vendors' pages and public reviews in December 2026; we don't sell any of these tools.</p>

<h2>Which electrical software do owners compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>ServiceTitan</td><td>Larger shops mixing service, commercial agreements and projects</td><td>Job costing, project tracking, inventory, reporting</td><td>Cost, contracts, setup work, reaching a person</td><td>Quote only (${ST()})</td></tr>
<tr><td>Housecall Pro</td><td>Residential service electricians, 2 to 10 techs</td><td>Scheduling, good/better/best proposals, payments</td><td>Billing after cancelling, support waits</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Solo electricians and small crews</td><td>Easy, strong support</td><td>Price increases, features on higher tiers or add-ons</td><td>Tiers by users plus add-ons (${JOBBER()})</td></tr>
<tr><td>FieldEdge</td><td>Multi-truck service shops</td><td>Dispatch board, mobile app</td><td>Annual renewals, support response</td><td>Quote only (${FE()})</td></tr>
<tr><td>Workiz</td><td>Phone-heavy service shops</td><td>Calls and jobs in one app</td><td>Pricing not public, paid add-ons</td><td>Quote only (${WORKIZ()})</td></tr>
<tr><td>A CRM (GoHighLevel)</td><td>Getting more calls booked and quotes closed</td><td>Automation, unlimited users</td><td>Needs someone to set it up</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>
<p>Mostly commercial service and inspection work, not projects? Look at ServiceTrade too. It lists electrical among its commercial trades and is built around turning problems found on a service visit into approved repair quotes. Pricing is quote-only. Details in our ${A("/guides/servicetrade-reviews", "ServiceTrade review")}.</p>

<h2>Is ServiceTitan good for electricians?</h2>
<p>For the right shop, it's the most complete option. ${ST_ELEC()} lists things most service tools don't: project management with cost and progress tracking, job costing on materials, labor and purchase orders, warehouse and truck inventory, phased billing in line with AIA standards, and integrations with accounting tools such as QuickBooks, Sage Intacct and Viewpoint Vista. If you run commercial service agreements and construction projects alongside service calls, that matters.</p>
<p>The trade-off shows up in its ${TP("servicetitan.com", "Trustpilot reviews")} (3.9 from 426 reviews as of December 2026): cost, add-ons priced separately, auto-renewal disputes, being routed to a bot, and setup work that reviewers say is hard on small businesses. Pricing is quote only. A 3-truck residential shop will likely pay for a lot it never touches.</p>

<h2>What do electricians say about Housecall Pro?</h2>
<p>${HCP_ELEC()} pitches dispatch with live maps and on-my-way texts, price-book estimates with good/better/best options, split invoicing for big jobs, job costing and time tracking, safety checklists with photos, and QuickBooks sync. ${HCP()} sells three plans (Basic, Essentials and MAX, with 1, 5 and 8 users included), and flat-rate pricing and QuickBooks sync start at Essentials. We're not quoting a price here: when we checked in December 2026, the electrical page and the main pricing page showed different prices for the same plans. Ask Housecall Pro for a written quote for your team size.</p>
<p>On ${TP("housecallpro.com", "Trustpilot")} (2.9 from 714 reviews as of December 2026), owners like the scheduling and payments; complaints are mostly billing after cancelling, refunds and support response. Fit: residential service electricians who want proposals with options and quick payments.</p>

<h2>Is Jobber good for electricians?</h2>
<p>For a solo electrician or small crew doing residential work, yes. It's the easiest to learn and its ${TP("getjobber.com", "Trustpilot score")} (4.1 from 236 reviews as of December 2026) was the highest of the field service tools we checked, mostly thanks to support. On ${JOBBER()} in December 2026, the one-user plans run from Core ($49 a month, month to month) to Grow ($199), and Plus starts at $499 for 5 users, with extra users at $29. The plan an electrician chasing panel and EV charger quotes probably wants is Connect ($139), where automated quote follow-ups start; review requests come with the $99 a month Marketing Suite add-on below Plus. Complaints: price increases, features gated by tier, limited reporting. If you bill construction projects in phases, ask Jobber to show you exactly how that works in the demo.</p>

<h2>FieldEdge and Workiz</h2>
<p><strong>FieldEdge</strong> lists electricians among its trades, with quote-only Select, Premier and Elite tiers (2, 4 and 6 mobile licenses) per ${FE()}. Reviewers like the dispatch board and mobile app; complaints on ${TP("fieldedge.com", "Trustpilot")} (2.8 from 47 as of December 2026) are about support and annual renewals. <strong>Workiz</strong> lists electrical too, with its Genius phone, AI answering and marketing tools sold separately; plans are request-pricing only (${WORKIZ("pricing page")}). Its ${TP("workiz.com", "Trustpilot")} (3.2 from 140 as of December 2026) shows praise for ease of use and complaints about price and add-ons.</p>
<p>${TRUST_NOTE}</p>

<h2>Do you need field service software at your size?</h2>
<ul>
<li><strong>1 to 3 electricians:</strong> often no. You can schedule three people from one calendar. What usually costs you money is the call you missed on a job site and the panel-upgrade quote nobody followed up. A CRM in HighLevel covers that: missed-call text-back, AI answering, booking, follow-up and review requests. ${FIELDTASK}</li>
<li><strong>5 to 10+ electricians:</strong> yes. Dispatch, job costing and invoicing across that many people needs a real system, and Housecall Pro, Jobber, FieldEdge or ServiceTitan earn their price. Keep yours, and put a CRM behind it for new business.</li>
</ul>

<h2>What electrical software doesn't do</h2>
<p>Field service tools organize the jobs you have. Winning the next one is a different job:</p>
<ul>
<li>Answering the homeowner who calls about a tripping breaker while you're in an attic.</li>
<li>Following up on EV charger, generator and panel quotes until the customer says yes or no.</li>
<li>Getting Google reviews from every job so you show up on Google Maps. See ${A("/guides/electrician-review-management", "electrician review management")}.</li>
<li>Reminding past customers about generator maintenance, surge protection or smoke detector checks.</li>
</ul>
<p>The full split is in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions electricians should ask in every demo</h2>
<ol>
<li><strong>Service or projects?</strong> Show me a panel swap from call to payment, then show me a three-phase remodel with change orders and progress billing. If you only do one, only watch that one.</li>
<li><strong>Which plan has it?</strong> Price book, good/better/best proposals, job costing and QuickBooks sync are often a tier or two above the cheapest plan.</li>
<li><strong>How many users, and what's an extra one?</strong> Count apprentices and office staff, not just licensed electricians.</li>
<li><strong>What's the contract?</strong> Monthly or annual, auto-renewal, and what cancelling costs. Several complaints in the reviews above are about exactly this.</li>
<li><strong>How do I get my data out?</strong> Customer list, job history, photos and invoices.</li>
<li><strong>Will my techs use the app?</strong> Bring one to the demo. A tool the field hates becomes double entry for the office.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We don't sell electrical software. We build and run the CRM side for electricians in HighLevel: missed-call text-back, AI answering, quote follow-up, Google review requests after every job and campaigns to past customers, plus Google Business Profile and SEO. It costs {{PRICE:crm}}. ${CONNECT} ${FT_ASK}</p>
<p>See ${A("/guides/best-crm-for-electricians", "the best CRM for electricians")} and ${A("/marketing/electricians", "marketing for electricians")}.</p>
`,
    faq: [
      ["What is the best software for a small electrical contractor?", "For residential service shops with up to about 10 techs, Housecall Pro or Jobber. If you're 1 to 3 electricians, a CRM that answers calls and follows up on quotes may help more than dispatch software."],
      ["Is ServiceTitan good for electrical contractors?", "For larger shops mixing service, commercial agreements and construction projects, yes: its electrical product lists job costing, project tracking, inventory and AIA-style progress billing. For small residential shops it's usually more system and cost than needed."],
      ["Does Jobber work for electricians?", "Yes for solo electricians and small residential crews. It's easy to learn and well reviewed for support. If you bill construction projects in phases, have Jobber show you how in a demo."],
      ["What do electricians complain about in software reviews?", "Price increases, features locked behind higher tiers or add-ons, annual contracts that renew automatically, and slow support. Very few complaints say the scheduling itself fails."],
      ["Will electrical contractor software get me more jobs?", "Not by itself. It runs the jobs you have. New jobs come from answering every call, Google reviews and your Business Profile, quote follow-up and reminders to past customers."],
    ],
  },

  // ---------------------------------------------------------------- 4. Roofing
  {
    slug: "roofing-software-reviews",
    path: "/guides/roofing-software-reviews",
    title: "Roofing Software Reviews: AccuLynx, JobNimbus, Roofr (2026)",
    description: "Roofing software reviews: AccuLynx, JobNimbus and Roofr, plus Jobber and Housecall Pro for repair crews. What roofers like, complaints and who each one fits.",
    h1: "Roofing software reviews: AccuLynx, JobNimbus, Roofr and the rest",
    lede: "Roofing software reviews split into two camps. Roofing-specific tools like AccuLynx, JobNimbus and Roofr are built for the long sales cycle of replacements: measurements, proposals, production boards. General tools like Jobber and Housecall Pro suit repair and maintenance crews. Neither camp, by itself, brings in the leads.",
    eyebrow: "Roofing software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want help picking roofing software?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if most of your money is replacements, look at roofing-specific software: Roofr if you want published prices and measurement reports, AccuLynx or JobNimbus if you want a full roofing CRM and production system (both quote-priced). If you mostly do repairs and maintenance, Jobber or Housecall Pro is simpler. Small crews may not need any of them yet: a CRM that answers every storm-season call and follows up on every estimate often does more. Common complaints across roofing software reviews are billing, add-on fees and support.</p></div>

<p>Roofing is a sales business with a production crew attached. A replacement can take weeks from first call to signed contract, and the companies that win are the ones that measure fast, send a clear proposal and keep following up. That's why roofers use different software than plumbers. We read the vendors' pages and public reviews in December 2026. We don't sell any of these tools.</p>

<h2>Which roofing software do roofers compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What roofers like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>AccuLynx</td><td>Established replacement roofers with sales reps and production crews</td><td>Easy interface, apps, real people on support</td><td>Billing for inactive users, price, getting data out after cancelling</td><td>Quote only (${ACCULYNX()})</td></tr>
<tr><td>JobNimbus</td><td>Roofers and exterior contractors wanting a visual job board CRM</td><td>Jobs, notes and tasks in one place</td><td>Support response, add-on and per-user fees, bugs</td><td>Ask for a quote (${JOBNIMBUS()})</td></tr>
<tr><td>Roofr</td><td>Roofers who want fast measurements and proposals at a published price</td><td>Measurement reports, proposals, no per-seat fees</td><td>Too few public reviews to judge</td><td>Free tier plus flat plans, reports paid per roof (${ROOFR()})</td></tr>
<tr><td>Jobber / Housecall Pro</td><td>Repair and maintenance crews</td><td>Simple scheduling, quotes and invoices</td><td>Price increases, features on higher tiers</td><td>Tiers by users (${JOBBER("Jobber")}, ${HCP("Housecall Pro")})</td></tr>
<tr><td>A CRM (GoHighLevel)</td><td>Lead follow-up, storm-season call handling, reviews</td><td>Automation, unlimited users</td><td>Needs someone to set it up</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>What do roofers say about AccuLynx?</h2>
<p>AccuLynx calls itself all-in-one roofing software. Its ${ACCULYNX("pricing page")} lists sales and CRM, production, finance, document automation, texting, a customer portal, payments, crew management and custom reporting, but no prices: you request a quote. On ${TP("acculynx.com", "Trustpilot")} it scored 3.3 from 92 reviews in December 2026. Roofers praise the easy interface, the web and mobile apps, and being able to reach a real person on the phone. Complaints include billing disputes (including charges for inactive users), price, and difficulty getting data out after cancelling.</p>
<p><strong>Who it fits:</strong> established replacement roofers with sales reps, office staff and multiple crews.</p>

<h2>What do roofers say about JobNimbus?</h2>
<p>JobNimbus is a CRM and job board many roofing and exterior contractors use. We couldn't read its pricing page, so we won't quote a price; ask them. On ${TP("jobnimbus.com", "Trustpilot")} it scored 2.8 from 400 reviews in December 2026. People like that it's easy to use and keeps jobs, notes and team tasks together, and some praise the setup staff. Complaints are slow support, add-on fees, per-user charges and price increases, bugs with photo uploads and documents, and billing after cancelling. Trustpilot notes JobNimbus hasn't replied to negative reviews.</p>

<h2>Is Roofr worth it?</h2>
<p>Roofr is the easiest of the three to price because it publishes everything. ${ROOFR()} in December 2026 shows a free Starter plan (measurement reports $19 each), Essentials at $249 a month billed monthly ($209 yearly) with unlimited proposals, invoices and users, and Scale at $349 a month ($299 yearly) adding crew management, more automations, job costing and QuickBooks. Paid plans drop measurement reports to $13 each. Roofr says it does not charge per seat. An instant estimator, websites and an AI receptionist are add-ons, and there's also a measurement-focused Measure+ plan. Roofr had no Trustpilot reviews when we checked, so there's not much public review history to go on.</p>
<p><strong>Who it fits:</strong> small and mid-size roofers who want fast measurements and good-looking proposals without a sales call.</p>

<h2>Jobber or Housecall Pro for roofers?</h2>
<p>If your work is mostly repairs, inspections and maintenance, a general tool is often enough and simpler. Jobber and Housecall Pro both do quotes, scheduling, invoicing and payments well. They don't do aerial measurements or a replacement sales pipeline the way roofing tools do. See ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} for that choice.</p>
<p>${TRUST_NOTE}</p>

<h2>Do you need field service software at your size?</h2>
<ul>
<li><strong>Owner plus 1 to 3 crew:</strong> often not a full system. Measurement reports can be bought per roof. What you need most is to answer every call after a hailstorm and follow up on every estimate. A CRM in HighLevel does that, with a pipeline from inspection to signed job. ${FIELDTASK}</li>
<li><strong>Multiple crews, sales reps and an office (roughly 5 to 10+ people in the field):</strong> yes. AccuLynx, JobNimbus or Roofr's higher plans earn their keep on production and job costing. Keep yours, and run lead follow-up in a CRM next to it.</li>
</ul>

<h2>What roofing software doesn't do</h2>
<ul>
<li><strong>Answer the storm rush.</strong> After a hailstorm, the roofer who answers first books the inspection. Missed-call text-back and AI answering cover the calls you can't.</li>
<li><strong>Get you reviews.</strong> Roofing is a trust purchase. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. More in ${A("/guides/roofing-review-management", "roofing review management")}.</li>
<li><strong>Rank you on Google Maps.</strong> That's your Google Business Profile, reviews and local pages.</li>
<li><strong>Follow up forever.</strong> Many roof replacements close months after the estimate. A CRM keeps checking in until they say yes or no.</li>
</ul>
<p>The longer version is in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>How to compare roofing software in a demo</h2>
<ul>
<li><strong>Run one real job through it.</strong> From the first call to the inspection, measurement, proposal, signed contract, material order, crew schedule and final invoice. Where does it make you type the same thing twice?</li>
<li><strong>Price the whole year.</strong> Base plan, users, add-ons, and measurement reports at your real volume. Per-report pricing looks small until storm season.</li>
<li><strong>Check the contract.</strong> Annual or monthly, auto-renewal, and what happens to your photos and documents if you leave. Getting data out is a recurring complaint in roofing reviews.</li>
<li><strong>Ask your sales reps.</strong> They live in the pipeline and the proposal tool. If they won't use it on a roof, it won't get used.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} We don't sell roofing software. We build and run the lead side for roofers in HighLevel: missed-call text-back, AI answering for storm-season spikes, estimate follow-up, Google review requests after every job and campaigns to past customers, plus Google Business Profile and SEO. It costs {{PRICE:crm}}. ${CONNECT} If you run AccuLynx, JobNimbus or Roofr, tell us and we'll check whether it connects through Zapier or Make before promising anything. ${FT_ASK}</p>
<p>See ${A("/guides/best-crm-for-roofers", "the best CRM for roofers")}.</p>
`,
    faq: [
      ["What is the best roofing software for a small company?", "If you mostly do replacements and want published prices, Roofr is the easiest to start with: a free tier, paid measurement reports, and flat plans with no per-seat fee. Mostly repairs? Jobber or Housecall Pro. Very small crews may get more from a CRM that answers calls and follows up on estimates."],
      ["Is AccuLynx worth it?", "For established replacement roofers with sales reps and production crews, many reviewers find it easy to use with good phone support. Pricing is quote only, and Trustpilot complaints center on billing and getting data out after cancelling."],
      ["What do roofers complain about with JobNimbus?", "On Trustpilot, the common complaints are slow support, add-on and per-user fees, price increases, bugs with photos and documents, and charges after cancelling. People do like how it organizes jobs and tasks."],
      ["Does Roofr charge per user?", "No. Roofr's pricing page says it does not charge per seat. You pay a flat plan (or use the free tier) and pay per measurement report."],
      ["Will roofing software get me more leads?", "Not on its own. It helps you measure, quote and build jobs. Leads come from answering every call, Google reviews, your Business Profile and steady estimate follow-up."],
      ["Do I need roofing software and a CRM?", "Many growing roofers run both: roofing software for measurements, proposals and production, and a CRM for answering calls, estimate follow-up and review requests. Small crews often start with the CRM and buy measurement reports per roof."],
    ],
  },

  // ---------------------------------------------------------------- 5. Handyman
  {
    slug: "handyman-software-reviews",
    path: "/guides/handyman-software-reviews",
    title: "Handyman Software Reviews: Joist, Jobber, Housecall Pro",
    description: "Handyman software reviews: Joist, Jobber, Housecall Pro and a CRM, compared for solo handymen and small crews. Prices, pros, complaints and what you can skip.",
    h1: "Handyman software reviews: what a solo handyman or small crew actually needs",
    lede: "For most handymen, software reviews point to three choices: Joist for cheap estimates and invoices, Jobber for an easy all-round tool, and Housecall Pro once you have a few techs. But most handymen are solo or run a small crew, and the bigger problem is usually missed calls and forgotten customers, not scheduling.",
    eyebrow: "Handyman software", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want help setting up the right tools for your handyman business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> solo handymen can start with a low-cost estimate and invoice app like Joist, or Jobber's Core plan. Once you have 3 or more people in the field and dispatch eats your evenings, Jobber's higher plans or Housecall Pro make sense. Before you pay for a big plan, ask what's actually costing you money: usually it's calls you couldn't answer from a ladder and past customers who forgot your name. That's a CRM job, not a scheduling job.</p></div>

<p>Handyman work is lots of small jobs, many of them from people you've helped before. A $200 job can't carry 20 minutes of paperwork, and the homeowner who hired you for a door has a list of ten more things. Good handyman software keeps the admin small and keeps you in front of past customers. We read the vendors' pages and public reviews in December 2026; we don't sell any of these tools.</p>

<h2>Which handyman software is worth looking at?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Joist</td><td>Solo handymen who mainly need estimates and invoices</td><td>Low monthly cost, estimates and invoices from the phone</td><td>No free plan any more (14-day trial instead); bigger features sit on higher tiers</td><td>Low-cost monthly tiers (${JOIST()})</td></tr>
<tr><td>Jobber</td><td>Solo to small crews wanting quotes, scheduling and invoices in one place</td><td>Easy to learn, helpful support</td><td>Price increases, review requests and marketing on higher tiers or add-ons</td><td>Tiers by users plus add-ons (${JOBBER()})</td></tr>
<tr><td>Housecall Pro</td><td>Handyman companies with several techs</td><td>Scheduling, online booking, payments</td><td>Billing after cancelling, support waits</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>A CRM (GoHighLevel)</td><td>Missed calls, quote follow-up, reviews, repeat work</td><td>Automation, unlimited users</td><td>Needs someone to set it up</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>Is Kickserv good for a handyman business?</h2>
<p>Kickserv is one of the cheaper ways to get scheduling, invoices, reminders and QuickBooks Online sync for a small crew: its pricing page lists Start at $60 a month for up to 5 users, with a 30-day free trial (December 2026). There's no built-in CRM, and review features sit on the $199 Scale plan. Full breakdown in our ${A("/guides/kickserv-reviews", "Kickserv review")}.</p>

<h2>What do handymen say about Joist?</h2>
<p>Joist is built around one thing contractors do every day: estimates and invoices from the phone. ${JOIST()} lists Handyman among its industries and shows four paid tiers in December 2026 (Basics, Pro, Elite and a newer Run plan for growing workloads) at low monthly prices, plus an AI receptionist add-on. One thing to know: the page says Joist's free plan is no longer available; there's a 14-day free trial instead. It's a good fit if you mainly need professional-looking quotes and invoices and do your own scheduling. If you're about to hire and dispatch a crew, check whether the Run plan covers what you need or whether you'd move to a bigger tool.</p>

<h2>Is Jobber good for a handyman business?</h2>
<p>Jobber is the usual step up from an invoicing app. For a one-person handyman business, Core ($49 a month month to month, 1 user, per ${JOBBER()} in December 2026) covers online booking, quotes, invoices with online payment, a simple website and basic reports. What it leaves out is the stuff that brings a handyman back to the same house: automated reminders and quote follow-ups start on Connect ($139), and automatic review requests and campaigns come with the Marketing Suite, a $99 a month add-on below Plus. Grow is $199 for 1 user, Plus $499 for 5, and extra users are $29 each.</p>
<p>On ${TP("getjobber.com", "Trustpilot")} (4.1 from 236 reviews in December 2026), owners like the support and the team app. Complaints: prices that keep rising, review requests locked to higher tiers, and limited reporting. That gap between Core and the repeat-work features is where a lot of "too expensive for what I use" frustration comes from. Read more in ${A("/guides/jobber-automations", "Jobber automations")}.</p>

<h2>What about Housecall Pro for handymen?</h2>
<p>Housecall Pro fits handyman companies that have grown into several techs and want online booking and dispatch. ${HCP()} lists Basic ($79 a month, 1 user), Essentials ($189, 5 users) and Max ($329, 8 users) on monthly billing in December 2026, with review management and online booking on every plan. Its ${TP("housecallpro.com", "Trustpilot")} score was 2.9 from 714 reviews as of December 2026, with complaints mostly about billing after cancelling and support waits, and praise for the scheduling and payments. ${TRUST_NOTE}</p>

<h2>What do handymen complain about in software reviews?</h2>
<p>Across the Trustpilot pages we read, the complaints aren't really about handyman work at all. They're the same ones every trade raises: prices that rise at renewal, the useful features (review requests, automated follow-ups, marketing) sitting one tier up or in a paid add-on, charges after cancelling, and support that's slow when something breaks. For a solo handyman those hit harder, because you're paying for a system built for a crew of ten to send a handful of invoices a week. The honest fix is to buy for the size you are now, month to month if you can, and upgrade when the work forces you to.</p>

<h2>What a lean handyman setup looks like</h2>
<p>Here's a week for a solo handyman with the basics in place, no big system needed:</p>
<ol>
<li>A homeowner calls while you're mid-job. They get a text back right away asking what they need and for a photo.</li>
<li>You reply at lunch with a rough price and a booking link. They pick Thursday morning.</li>
<li>They get a reminder the day before. You show up, finish, and send the invoice by text before you leave the driveway.</li>
<li>That evening they get a short Google review request with your direct link.</li>
<li>Three months later, everyone you've worked for gets an "anything on your list?" text before the season changes.</li>
</ol>
<p>Every step there is about winning or keeping a customer. Only one (the invoice) is classic "field service software". That's why so many solo handymen feel they're overpaying for a big plan.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>Solo or 1 to 3 people:</strong> probably not a big system. You need to answer calls (or text back the ones you miss), send a quote fast, get paid, and stay in touch with past customers. A CRM in HighLevel does most of that: missed-call text-back, booking, follow-up, invoices sent by text, Google review requests and reminders to past customers. ${FIELDTASK}</p>
<p><strong>5 to 10+ techs with an office:</strong> buy Jobber or Housecall Pro and keep it. Dispatching that many people across a city every day is what they're built for. You'll still want the CRM side for new work.</p>

<h2>What handyman software doesn't do</h2>
<ul>
<li><strong>Answer while you're on the ladder.</strong> Every unanswered call is a homeowner trying the next handyman on Google.</li>
<li><strong>Bring back past customers.</strong> A "spring to-do list" text to everyone you've helped often fills a slow week.</li>
<li><strong>Get you reviews and Maps visibility.</strong> Handyman searches are local; reviews and a well-run Google Business Profile decide who gets the call. Ideas in ${A("/guides/handyman-marketing-ideas", "handyman marketing ideas")}.</li>
</ul>
<p>The bigger picture is in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't sell handyman software. We build and run the side that brings work in, in HighLevel: missed-call text-back, AI answering, quote follow-up, a Google review request after every job and seasonal reminders to past customers. The CRM costs {{PRICE:crm}}. ${CONNECT} ${FT_ASK}</p>
<p>See ${A("/guides/best-crm-for-handyman", "the best CRM for a handyman business")} and ${A("/marketing/handyman", "handyman marketing")}.</p>
`,
    faq: [
      ["What is the best software for a solo handyman?", "Something light: a low-cost estimate and invoice app like Joist, or Jobber's Core plan. Add automation that texts back missed calls and reminds past customers, since repeat work is where most handymen make their money."],
      ["Is Joist still free?", "No. Joist's pricing page says its free plan is no longer available. It offers a 14-day free trial and low-cost monthly plans."],
      ["Is Jobber worth it for a handyman?", "For a crew that needs quotes, scheduling and invoicing in one place, yes. Solo handymen should check which plan has the features they want, since quote follow-ups start on Connect and review requests are a Marketing Suite add-on below the Plus plan."],
      ["Jobber or Housecall Pro for a handyman business?", "Jobber is simpler and better reviewed for support. Housecall Pro has online booking and review management on every plan and suits companies with several techs. Both are good; pick the one your techs find easier in a demo."],
      ["Does handyman software help get more customers?", "Not by itself. It organizes the jobs you have. New and repeat work come from answering every call, Google reviews, your Business Profile and staying in touch with past customers."],
    ],
  },

  // ---------------------------------------------------------------- 6. Landscaping / lawn care
  {
    slug: "landscaping-software-reviews",
    path: "/guides/landscaping-software-reviews",
    title: "Landscaping Software Reviews: Jobber, LMN, Aspire and More",
    description: "Landscaping and lawn care software reviews: Jobber, LMN, Aspire and Service Autopilot. Prices, who each fits, common complaints, and what none of them do.",
    h1: "Landscaping and lawn care software reviews: Jobber, LMN, Aspire, Service Autopilot",
    lede: "Landscaping and lawn care software reviews come down to company size. Jobber suits owner-operators and small lawn care crews. LMN is built for landscape companies that live on estimating and budgets. Aspire is enterprise-level software for big maintenance and commercial companies. Service Autopilot sits in between with automation-heavy plans.",
    eyebrow: "Landscaping software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want help choosing landscaping software?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a lawn care owner with one or two crews should start simple: Jobber has recurring visits, route optimization and bulk rescheduling for rain days. A design-build or maintenance company under 10 employees that wants serious estimating and job costing should look at LMN. Large commercial companies look at Aspire. Service Autopilot suits shops that want heavy automation and accept an annual subscription. None of them, on their own, fill your route with new customers.</p></div>

<p>Landscaping and lawn care run on recurring visits, weather delays and tight routes. The software that fits a solo mower with 80 weekly accounts is very different from what a 60-person commercial maintenance company needs. We read the vendors' pricing pages and public reviews in December 2026. Public reviews on Trustpilot are thin for most landscaping tools, so we mostly lean on what the vendors publish and say plainly where we couldn't check something. We don't sell any of these tools.</p>

<h2>Which landscaping software do owners compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strengths</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Owner-operators and small lawn care crews</td><td>Recurring visits, route optimization, weather rescheduling, easy app</td><td>Price increases, marketing tools on higher tiers or add-ons</td><td>Tiers by users plus add-ons (${JOBBER()})</td></tr>
<tr><td>LMN (Granum)</td><td>Landscape companies focused on estimating, budgets and job costing</td><td>Built for landscaping, crew licenses included</td><td>One-time onboarding fee; extra licenses cost more</td><td>Per-plan license bundles (${LMN()})</td></tr>
<tr><td>Aspire</td><td>Large maintenance, commercial and multi-branch companies</td><td>Enterprise-level, unlimited users on one license</td><td>Quote only; payments, payroll and GPS priced separately</td><td>Quote based on company size (${ASPIRE()})</td></tr>
<tr><td>Service Autopilot</td><td>Lawn care shops wanting heavy automation</td><td>Route optimization, chemical tracking, snow dispatch on Pro</td><td>Sign-up fee, annual subscription rates</td><td>Tiered, annual (${SA()})</td></tr>
<tr><td>A CRM (GoHighLevel)</td><td>New accounts, estimate follow-up, reviews, upsells</td><td>Automation, unlimited users</td><td>Needs someone to set it up</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>Is Jobber good for lawn care?</h2>
<p>For small lawn care companies, it's the usual first choice. ${JOBBER_LAWN()} lists automatic recurring visits with reminders, route optimization, bulk rescheduling for weather delays, batch invoicing, credit card and ACH payments, a client hub for approving quotes and paying, and a crew app with property notes and photos. ${JOBBER()} lists Core at $49 a month for 1 user through Plus at $499 for 5 users (month to month), with extra users at $29. Automatic review requests and campaigns come with the Marketing Suite, a $99 a month add-on below Plus.</p>
<p>On ${TP("getjobber.com", "Trustpilot")} (4.1 from 236 reviews in December 2026), owners praise support and ease of use. Complaints are price increases, review requests on higher tiers, and limited reporting. One pest control reviewer there said they couldn't add chemicals to jobs or invoices in the mobile app, which is worth checking in a demo if you apply fertilizer or weed control.</p>

<p><strong>Who it fits:</strong> mowing and lawn care companies with one to a handful of crews, and owners who want their first real system without a long setup. Larger design-build or commercial companies that bid on budgets and track labor hours per job usually outgrow it toward LMN or Aspire.</p>

<h2>What is LMN, and who is it for?</h2>
<p>LMN, now part of Granum, is landscaping business software built around estimating, budgeting and job costing. ${LMN()} in December 2026 lists LMN Starter at $297 a month (1 office or crew lead license and 5 crew member licenses, aimed at companies under 10 employees), LMN Professional at $648 a month (3 office licenses and 15 crew licenses, for 10+ employees), and Enterprise by quote, all after a one-time onboarding fee. Extra licenses cost more. It fits design-build and maintenance companies that want to know their real numbers on every job. A solo mower probably doesn't need it.</p>

<h2>Is Aspire worth it?</h2>
<p>Aspire describes its core product as end-to-end, enterprise-level business management software designed for enterprise-level landscape businesses. Per ${ASPIRE()} in December 2026, pricing depends on company size and complexity: one license fee billed monthly, unlimited users, with payments, payroll and GPS fleet tracking quoted separately. Its demo form asks for revenue from under $1M to over $8M, and it offers Crew Control as a lighter option for small to medium businesses. Aspire fits large commercial maintenance companies. For a small residential lawn care business it's likely far more than you need.</p>

<h2>What about Service Autopilot?</h2>
<p>Service Autopilot is now an Xplor brand (its site footer says so). In December 2026 ${SA()} lists Startup at $49 a month, Pro at $199, Pro Plus at $499 (with automations and 5 mobile licenses) and Elite by quote, each with a sign-up fee, and says all pricing is based on annual subscription rates. Pro adds route optimization, job costing, chemical tracking and snow dispatch, which suits lawn care. We couldn't find enough public reviews on Trustpilot to judge it when we checked, so ask for references from lawn care companies your size.</p>

<h2>Lawn care software reviews: what to check before you buy</h2>
<ul>
<li><strong>Recurring visits and rain days.</strong> Can you push a whole day's route by one day in a click?</li>
<li><strong>Routing.</strong> Is route optimization on your plan or only a higher one?</li>
<li><strong>Chemical records.</strong> If you apply products, can you record what went down on each property?</li>
<li><strong>Licenses and contracts.</strong> How many crew members are included, what's an extra license, and is the subscription annual?</li>
<li><strong>Getting out.</strong> Can you export customers, properties and history if you switch?</li>
</ul>

<p>One more tip from us: if you can, switch software in winter, not April. Expect any new tool to take a while to set up properties, services and routes, and nobody has time for that once the grass is growing.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 people:</strong> a simple tool, or none at all at first. A solo lawn care owner can run a recurring route from a CRM with booking, reminders, invoices by text and review requests. ${FIELDTASK}</p>
<p><strong>5 to 10+ people and multiple crews:</strong> buy real landscaping or lawn care software (Jobber, LMN, Service Autopilot, or Aspire at the large end) and keep it. Routes, crews and job costing at that size need it. You'll still want the CRM side for new accounts.</p>

<h2>What landscaping software doesn't do</h2>
<ul>
<li><strong>Answer spring calls.</strong> March and April calls come while you're on a mower. Missed-call text-back and AI answering keep those leads.</li>
<li><strong>Win new accounts on Google.</strong> Reviews and your Google Business Profile decide who shows up for "lawn care near me". See ${A("/guides/landscaping-reputation-management", "landscaping reputation management")}.</li>
<li><strong>Sell the extras.</strong> Aeration, overseeding, cleanups and lighting offers sent to every current customer at the right time of year.</li>
<li><strong>Follow up on design quotes.</strong> Hardscape and install estimates need several follow-ups.</li>
</ul>
<p>More in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't sell landscaping software. We build and run the side that brings work in, in HighLevel: missed-call text-back, AI answering, estimate follow-up, Google review requests after every visit, and seasonal upsell campaigns to your customer list, plus Google Business Profile and SEO. It costs {{PRICE:crm}}. ${CONNECT} ${FT_ASK}</p>
<p>See ${A("/guides/best-crm-for-landscapers", "the best CRM for landscapers")} and ${A("/marketing/landscaping", "landscaping marketing")}.</p>
`,
    faq: [
      ["What is the best lawn care software for a small business?", "For owner-operators and small crews, Jobber is the usual pick: recurring visits, route optimization and weather rescheduling in an easy app. Service Autopilot is an option if you want heavier automation and accept annual pricing."],
      ["Is LMN good for small landscaping companies?", "LMN's Starter plan is aimed at companies under 10 employees and includes 1 office license and 5 crew licenses. It suits companies that care about estimating and job costing. A solo mowing business probably doesn't need it."],
      ["Who is Aspire landscaping software for?", "Large landscape maintenance and commercial companies. Aspire calls its core product enterprise-level software, prices it by company size and complexity, and includes unlimited users on one license."],
      ["How much does Service Autopilot cost?", "Its pricing page listed Startup at $49 a month, Pro at $199 and Pro Plus at $499, with Elite by quote, each plus a sign-up fee and based on annual subscription rates, as of December 2026."],
      ["Does lawn care software find new customers?", "Mostly no. It runs routes, visits and invoices. New accounts come from answering calls in spring, Google reviews, your Business Profile and offers to current customers."],
      ["Are there honest lawn care software reviews online?", "Fewer than for HVAC and plumbing tools. Trustpilot reviews are thin for most landscaping software, so ask vendors for references from companies your size and check G2 and Capterra."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw1);
