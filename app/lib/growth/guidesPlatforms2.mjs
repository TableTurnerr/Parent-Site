// "Everything you need to know about <platform>" guides, batch 2 (added 2026-12-04 on the owner's request).
// Each page is the complete explainer and fit guide for one platform: what it is, who makes it, how a job moves
// through it, features, plans and prices as listed today, add-ons and hidden costs, contract and cancellation fine
// print, integrations, the mobile app, switching in, strengths, weaknesses, who it fits by crew size and trade, which
// platform to pick instead, and "Is it a good fit for you?" with the TableTurnerr angle. The opinion pages
// (housecall-pro-reviews, service-fusion-reviews), the alternatives page (housecall-pro-alternatives) and the vs pages
// (jobber-vs-housecall-pro, gohighlevel-vs-housecall-pro) are linked for detail, not repeated.
//
// Queries targeted:
// 1. housecall-pro-software-guide: what is housecall pro, housecall pro software, housecall pro pricing 2026, how does
//    housecall pro work, housecall pro features, is housecall pro good for small business, housecall pro for hvac /
//    plumbing / electrical / cleaning.
// 2. service-fusion-software-guide: what is service fusion, service fusion software, service fusion pricing 2026, how
//    does service fusion work, service fusion features, is service fusion good for small business, service fusion for
//    hvac / plumbing / garage door / electrical.
//
// Sources read 2026-12-04:
// Housecall Pro: pricing page (plans, users, add-ons, included features, FAQ on contracts, trial, plan changes, card
// processing, integrations); about page (founded 2013, 45,000+ businesses served); industries page (trade list);
// Terms of Service (last modified 07/01/2026: auto-renewal, cancellation by email, no proration or refunds, price
// changes on notice, data ownership, $25 chargeback fee, 1.5% late fee, 90-day number hold, domain transfer); help
// article "Connecting Housecall Pro and Zapier" (Essentials and Max, webhooks need Max); help article on options for
// importing customers (free basic transfer, Max data import team); CSR AI page; review management page; Pipeline page;
// Campaigns page; mobile app page (offline viewing only, English and Spanish); Zapier feature page.
// Service Fusion: pricing page (plans, unlimited users, add-ons by plan, FAQ: month to month, 15% annual discount,
// personalized onboarding, no trial mentioned); home page (trades, features, 6,500+ customers, 40,000+ users, 5M+
// jobs a year); why-service-fusion page; field service management features page (QuickBooks Online or Desktop sync,
// up to five estimate options, GPS); partners and integrations page; ServiceCall.ai page (VoIP, call tracking,
// recording, transcripts, up to 2,000 minutes per user pooled, no public price); blog post "Introducing Offline Mode"
// (June 22, 2026); Subscription Agreement (last modified March 23, 2026, FSM Technologies, LLC d/b/a Service Fusion:
// sections 4.1, 4.2, 7.1, 7.3, 8.1, 8.2); help article "Subscription and Billing Account Overview" (30-day notice for
// all account changes, 5/10/15% billing-cycle discounts); help article "Zapier" (updated April 22, 2025: Pro plan
// required); Zapier's Service Fusion app page (6 triggers, 3 actions); EverCommerce EverPro page (lists Service Fusion).
// Other: HighLevel help article on its Housecall Pro app (API key with Full Access, polling every 5 or 10 minutes,
// premium action credits). Make's integration directory had no Service Fusion app we could find, so Make is not claimed
// for Service Fusion. Jobber's pricing page was read but did not clearly label monthly vs annual prices, so no Jobber
// prices are quoted here. Review-site ratings are not quoted (see the reviews pages for those).
// TableTurnerr facts only from OWNER-FACTS.md; prices only via {{PRICE:crm}}. FieldTask claims limited to
// fieldtask.io/features as described in guidesSw3.mjs.
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Housecall Pro (read 2026-12-04)
const HCP_PRICE = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_ABOUT = (t = "its about page") => A("https://www.housecallpro.com/about/", t);
const HCP_IND = (t = "its industries page") => A("https://www.housecallpro.com/industries/", t);
const HCP_TERMS = (t = "Housecall Pro's Terms of Service") => A("https://www.housecallpro.com/terms/", t);
const HCP_ZAP = (t = "Housecall Pro's Zapier help article") => A("https://help.housecallpro.com/en/articles/5452973-connecting-housecall-pro-and-zapier", t);
const HCP_IMPORT = (t = "Housecall Pro's help center") => A("https://help.housecallpro.com/en/articles/136068-what-are-the-options-for-importing-my-customers-into-housecall-pro", t);
const HCP_CSR = (t = "the CSR AI page") => A("https://www.housecallpro.com/features/ai-team/csr-ai/", t);
const HCP_REV = (t = "its review management page") => A("https://www.housecallpro.com/features/reviews/", t);
const HCP_PIPE = (t = "the Pipeline page") => A("https://www.housecallpro.com/features/pipeline/", t);
const HCP_CAMP = (t = "the Campaigns page") => A("https://www.housecallpro.com/features/campaigns/", t);
const HCP_APP = (t = "its mobile app page") => A("https://www.housecallpro.com/features/mobile-app/", t);
const HL_HCP = (t = "HighLevel's Housecall Pro app") => A("https://help.gohighlevel.com/support/solutions/articles/155000008060", t);

// Service Fusion (read 2026-12-04)
const SF_PRICE = (t = "Service Fusion's pricing page") => A("https://www.servicefusion.com/pricing", t);
const SF_HOME = (t = "Service Fusion's home page") => A("https://www.servicefusion.com/", t);
const SF_WHY = (t = "its Why Service Fusion page") => A("https://www.servicefusion.com/why-service-fusion", t);
const SF_FEAT = (t = "its features page") => A("https://www.servicefusion.com/field-service-management-software", t);
const SF_PARTNERS = (t = "its partners and integrations page") => A("https://www.servicefusion.com/partners-and-integrations", t);
const SF_CALL = (t = "the ServiceCall.ai page") => A("https://www.servicefusion.com/servicecall", t);
const SF_OFFLINE = (t = "Service Fusion's Offline Mode announcement") => A("https://www.servicefusion.com/blog/introducing-offline-mode", t);
const SF_AGREE = (t = "Service Fusion's Subscription Agreement") => A("https://www.servicefusion.com/subscription-agreement", t);
const SF_BILLING = (t = "its billing help article") => A("https://servicefusion.zendesk.com/hc/en-us/articles/360029403592-Service-Fusion-Subscription-and-Billing-Account-Overview", t);
const SF_ZAP_HELP = (t = "Service Fusion's Zapier help article") => A("https://servicefusion.zendesk.com/hc/en-us/articles/4404612613005-Zapier", t);
const ZAP_SF = (t = "Zapier's Service Fusion page") => A("https://zapier.com/apps/service-fusion/integrations", t);
const EVERPRO = (t = "EverCommerce's EverPro page") => A("https://www.evercommerce.com/everpro", t);

// TableTurnerr (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run team. When you call (332) 333-1008, you talk to an owner.`;
const FT = (t = "FieldTask") => A("https://fieldtask.io/features", t);

export const guidesPlatforms2 = [
  // ---------------------------------------------------------------- 1. Housecall Pro
  {
    slug: "housecall-pro-software-guide",
    path: "/guides/housecall-pro-software-guide",
    title: "Housecall Pro Software: Everything You Need to Know (2026)",
    description: "What is Housecall Pro? How the software works, 2026 pricing and add-ons, contracts, integrations, who it fits by crew size and trade, and when to skip it.",
    h1: "Housecall Pro software: everything you need to know",
    lede: "Housecall Pro is field service software that runs the day of the job for home-service crews: booking, scheduling and dispatch, estimates, invoices and payments, with a mobile app for your techs. This guide explains how it works, what it costs today, what's extra, and whether it fits your size and trade.",
    eyebrow: "Software guide", readMinutes: 14, article: { date: DATE },
    ctaTitle: "Is Housecall Pro right for your crew?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Housecall Pro is a solid all-in-one job tool for HVAC, plumbing, electrical, cleaning and dozens of other home-service trades. As listed on its pricing page on December 4, 2026, plans run $79, $189 and $329 a month billed monthly (with 1, 5 and 8 users), there's a 14-day free trial and no long-term contract. It earns its keep once you run about 3 to 5 techs or more. Under that, you may be paying for a dispatch board you don't really need. And like every field service tool, it runs the jobs you already have. It doesn't do much to bring in new ones.</p></div>

<p>If you searched "what is Housecall Pro" or "Housecall Pro software", this is the full explainer: who makes it, how a job moves through it, what each plan and add-on gets you, the contract fine print, the mobile app, switching in, and who it fits. What owners say about it (the praise and the complaints) lives in our ${A("/guides/housecall-pro-reviews", "Housecall Pro reviews")}. This page is the plain guide to how it works and whether it's right for you.</p>

<h2>What is Housecall Pro?</h2>
<p>Housecall Pro is field service management software for home-service businesses. According to ${HCP_ABOUT()}, it was founded in 2013 and serves over 45,000 HVAC, plumbing, electrical, cleaning and other home service businesses (the same page also says "over 40,000" in its FAQ, so treat the number as rough). ${HCP_IND("Its industries page")} lists close to 40 trades, from HVAC, plumbing and electrical to pool and spa, pest control, garage door, junk removal, roofing, restoration and commercial services.</p>
<p>The important thing to understand: it's one general product for every trade. A plumber and a window cleaner get the same software. The trade pages just highlight different features. That's a strength if your business is a fairly standard "book it, do it, bill it" service business, and a limit if your trade has special paperwork (like insurance roofing or heavy warranty work).</p>

<h2>How does Housecall Pro work day to day?</h2>
<p>Here's how a typical job moves through it, with the plan each piece sits on as listed on ${HCP_PRICE()} on December 4, 2026:</p>
<ol>
<li><strong>The lead comes in.</strong> A customer books online (Online booking is on every plan), calls, or you add them by hand. If you buy the ${HCP_CSR("CSR AI")} add-on, an AI answers calls and website chats 24/7 and books jobs from your availability. The ${HCP_PIPE("Pipeline")} add-on puts leads, estimates and jobs on a visual board with automated follow-ups.</li>
<li><strong>You quote it.</strong> Estimates come from your price book (every plan). Flat-rate pricing starts on Essentials. The sales proposal tool, for multi-option quotes, is on Max.</li>
<li><strong>You schedule and dispatch.</strong> Drag the job onto the calendar and assign a tech (every plan). Routes and employee GPS tracking from the tech's phone start on Essentials. Route optimization is on Max.</li>
<li><strong>The tech does the job on the app.</strong> They see job details, clock in and out, and follow checklists. Checklist automations and photo reports with annotations start on Essentials.</li>
<li><strong>You invoice and get paid.</strong> Invoices, card payments (from 2.59%) and consumer financing are on every plan. Bank payments carry a 1% fee, and techs can deposit checks in the app.</li>
<li><strong>You follow up.</strong> Review management (every plan) sends review requests after the job or payment. Recurring service plans are on Max. Email, text and postcard campaigns are a separate add-on.</li>
</ol>
<p>Job costing and commissions round out the office side: job costing is on every plan, commissions start on Essentials. QuickBooks Online sync starts on Essentials too.</p>

<h2>How much does Housecall Pro cost in 2026?</h2>
<p>As listed on ${HCP_PRICE()} on December 4, 2026 (US dollars, before sales tax). Plans change, so check before you buy.</p>
<table>
<thead><tr><th>Plan</th><th>Billed monthly</th><th>Billed annually (per month)</th><th>Users included</th><th>Main things it adds</th></tr></thead>
<tbody>
<tr><td>Basic</td><td>$79</td><td>$59</td><td>1</td><td>Online booking, scheduling and dispatch, estimates and proposals, invoices and payments, consumer financing, price book, job costing, review management</td></tr>
<tr><td>Essentials</td><td>$189</td><td>$149</td><td>5</td><td>Routes, flat-rate pricing, checklist automations, photo reports, employee GPS tracking, commissions, QuickBooks Online sync</td></tr>
<tr><td>Max</td><td>$329</td><td>$299</td><td>8</td><td>Sales proposal tool, recurring service plans, route optimization, open API access, dedicated onboarding specialist, escalated phone support</td></tr>
</tbody>
</table>
<p>Extra users on Max were listed at $35 a month each. The extra-user price on Basic and Essentials showed as a placeholder ("$XX/mo"), so ask. Every plan includes live phone and chat support, the iOS and Android app, English and Spanish, offline viewing, financing access and what Housecall Pro calls "AI team members".</p>
<p>The page was also running a promotion that day: 50% off for 3 months, plus a $50 gift card for booking a demo. Nice, but price your decision on the regular rate, because that's what you'll pay in month four.</p>

<h2>What costs extra? Add-ons and fees to know about</h2>
<p>The base plan isn't the whole bill. The pricing page lists these add-ons, all without prices: CSR AI, Sales Proposal Tool, Pipeline, Payroll, Accounting, Business Coaching, Voice, Campaigns, vehicle GPS and dashcams, Tap to Pay, and Websites. Then there are the money-side fees from ${HCP_TERMS()}:</p>
<ul>
<li><strong>Card processing</strong> from 2.59%, and the terms say Housecall Pro can change processing fees at any time.</li>
<li><strong>Chargebacks:</strong> a non-refundable $25 fee for each one, whatever the outcome.</li>
<li><strong>Refunds to customers:</strong> Housecall Pro may keep the processing fee it already charged.</li>
<li><strong>Late payment:</strong> unpaid fees can draw a late fee of up to 1.5% a month.</li>
</ul>
<p>A quick example with listed prices: an 8-person crew on Max pays $329 a month. Hire two more and it's $399. Add a couple of add-ons and card fees on every job, and the real monthly number is well above the sticker. None of that is unusual for this kind of software. Just get the add-on prices in writing before you sign up.</p>

<h2>Does Housecall Pro have a contract? Trial, renewals and cancelling</h2>
<p>The short answer from the pricing page FAQ: no long-term contracts, cancel anytime, and a 14-day free trial with full Max access and no credit card. Upgrades take effect right away; downgrades take effect at the end of your billing period.</p>
<p>The Terms of Service (last modified July 1, 2026) add detail worth knowing:</p>
<ul>
<li><strong>Auto-renewal.</strong> Subscriptions renew automatically for the same period you signed up for, at the then-current price. Pay annually and you've committed to a year.</li>
<li><strong>How to cancel.</strong> By email to cancellations@housecallpro.com. Keep the reply.</li>
<li><strong>No partial refunds.</strong> Subscription fees aren't prorated or refunded, except as the agreement says.</li>
<li><strong>Price changes.</strong> Housecall Pro can change pricing with notice.</li>
<li><strong>After you leave.</strong> Your notification phone numbers are held for 90 days, and if you used a Housecall Pro website, they'll transfer your domain on written request.</li>
<li><strong>Your data.</strong> Customer data you enter stays yours, but the terms also say you're responsible for keeping your own records. Export your customer list and job history before you cancel.</li>
</ul>
<p>Trial tip: the trial unlocks Max, so you'll see features that aren't on Basic or Essentials. Write down the plan you'd actually buy and check that what you liked is on it.</p>

<h2>What does Housecall Pro integrate with?</h2>
<p>The pricing FAQ names QuickBooks, Google and Thumbtack among its integrations, and says Zapier and the open API are available on Max. The help center is a bit broader: ${HCP_ZAP()} says the Zapier connection works on Essentials and Max, but webhook-based zaps need Max plus a premium Zapier account. The listed Zapier triggers are "Job Scheduled" and "Job Finished", with one action, "Create New Customer".</p>
<p>${HL_HCP()} connects with an API key that has Full Access, checks for new events every 5 to 10 minutes and uses premium action credits on the HighLevel side. Its help article says it works on paid Housecall Pro plans that support those API keys.</p>
<p>In plain terms: if you plan to connect other software to Housecall Pro, the pricing page points you to Max. Check your plan before you count on any connection.</p>

<h2>The Housecall Pro mobile app</h2>
<p>Per ${HCP_APP()}, the app runs on iOS and Android, in English or Spanish (it follows the phone's language). Techs can clock in and out, see the schedule and job details, and take cards, checks, bank payments and financing. Owners set permissions, so a tech can't edit the schedule or see reports unless you allow it.</p>
<p>One limit to know: offline mode is view-only. The FAQ says editing offline "is not supported at this time." If your techs work in basements, rural areas or big commercial buildings with no signal, test that on a real job during the trial.</p>

<h2>Setting up Housecall Pro and switching from other software</h2>
<p>${HCP_IMPORT()} lists four ways to add customers: a CSV or spreadsheet file (including an export from your old software), QuickBooks Online or Desktop, phone or Google contacts, or one at a time. The basic transfer is free; extra fees may apply when your export has several files or needs formatting. On Max, a data import team can bring in customers, job history, equipment and your price book for you.</p>
<p>What makes setup go well:</p>
<ol>
<li><strong>Import from one source only,</strong> the most up to date one (Housecall Pro says the same). Two imports means duplicates.</li>
<li><strong>Clean the list first:</strong> one record per household, a mobile number and an email.</li>
<li><strong>Build the price book before the first estimate,</strong> so every tech prices the same way.</li>
<li><strong>Connect QuickBooks on day one</strong> if you're on Essentials or Max, not three months in.</li>
<li><strong>Run five real jobs end to end</strong> during the trial: booking, dispatch, estimate, invoice, payment on a tech's phone.</li>
</ol>

<h2>What Housecall Pro does well</h2>
<ul>
<li><strong>A lot on the base plan.</strong> Basic covers online booking, scheduling and dispatch, estimates, invoicing, payments, financing, a price book, job costing and review requests.</li>
<li><strong>Getting paid in the field.</strong> Cards, checks, bank payments and financing from the app.</li>
<li><strong>Crew tools at five users.</strong> Routes, GPS, checklists, photo reports and commissions on Essentials.</li>
<li><strong>Recurring work.</strong> Service plans and route optimization on Max suit maintenance agreements and route-based trades.</li>
<li><strong>Spanish in the app,</strong> for every role, which matters for many crews.</li>
<li><strong>No long-term contract</strong> on monthly billing, and a real trial.</li>
</ul>

<h2>Honest weaknesses</h2>
<ul>
<li><strong>Features climb with the plan, not just users.</strong> Routes and QuickBooks sync need Essentials; recurring plans, route optimization and the open API need Max. Plenty of shops end up on Max for one or two features.</li>
<li><strong>Add-ons aren't priced on the page.</strong> AI answering, Pipeline, Campaigns and Websites are all "ask us".</li>
<li><strong>Read-only offline mode.</strong> Techs can't edit jobs without a signal.</li>
<li><strong>Contract details.</strong> Auto-renewal and no partial refunds, as above.</li>
<li><strong>Support and cancelling.</strong> These are the most common complaints in owner reviews. We cover them in ${A("/guides/housecall-pro-reviews", "Housecall Pro reviews")} and ${A("/guides/why-contractors-leave-jobber-and-housecall-pro", "why contractors leave Jobber and Housecall Pro")}.</li>
<li><strong>It's built around the job.</strong> Marketing tools exist, mostly as add-ons, but it's not a growth engine.</li>
</ul>

<h2>Reviews, AI answering and marketing: where it overlaps with a CRM</h2>
<p>To be fair to Housecall Pro, it does more than scheduling now. Review management is on every plan: ${HCP_REV()} says it sends automated review requests after every job or payment, follows up with people who didn't respond, writes personalized messages with AI, and covers Google and Facebook. ${HCP_CAMP("Campaigns")} runs email, text and postcard campaigns. ${HCP_CSR("CSR AI")} answers calls and chats (its page says text answering is still coming).</p>
<p>So where's the difference? Three things. Review requests are included, but Campaigns, Pipeline and CSR AI are extra. Somebody in your shop still has to write the messages, set the timing and watch what works. And a stock "please review us" text tends to get ignored more than one that sounds like you, sent right after a job went well. If you already use Housecall Pro's review requests and they're working, keep them, and don't send customers two different requests.</p>

<h2>Who is Housecall Pro a good fit for?</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Basic at $79 a month is reasonable, but you're paying mostly for a calendar and invoices. If your real problem is missed calls and quotes nobody chases, fix that first.</td></tr>
<tr><td>2 to 3 techs</td><td>Borderline. You'd likely need Essentials ($189) to give everyone a login. Many shops this size use a fraction of it.</td></tr>
<tr><td>3 to 5 techs, someone dispatching</td><td>This is where it starts to pay: routes, GPS, checklists and QuickBooks sync on Essentials save real hours.</td></tr>
<tr><td>6 to 15 techs</td><td>Good fit on Max, especially with service plans or route-based work. Budget for extra users at $35 each past eight.</td></tr>
<tr><td>20+ techs, call center, memberships</td><td>Compare it with heavier tools before you commit. See ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</td></tr>
</tbody>
</table>

<h2>Is Housecall Pro good for HVAC, plumbing, electrical and cleaning?</h2>
<p>For residential service work, yes. Those are the trades its about page names first, and the features line up: flat-rate pricing for plumbers and electricians, service plans and recurring jobs for HVAC maintenance agreements and cleaning routes, photo reports for before-and-after work. Where it fits less well: insurance roofing and big exterior projects, very large HVAC shops with a call center, and shops that live on long sales cycles. Here's who we'd point to instead.</p>
<table>
<thead><tr><th>Your situation</th><th>What we'd look at</th></tr></thead>
<tbody>
<tr><td>Residential HVAC, plumbing, electrical or cleaning, 3 to 15 techs</td><td>Housecall Pro or Jobber. Trial both on real jobs. See ${A("/guides/jobber-software-guide", "our Jobber guide")} and ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}.</td></tr>
<tr><td>Large HVAC or plumbing shop with dispatchers and memberships</td><td>${A("/guides/servicetitan-software-guide", "ServiceTitan")}, with ${A("/guides/fieldedge-software-guide", "FieldEdge")} as a second quote</td></tr>
<tr><td>Roofing, siding and exteriors</td><td>${A("/guides/jobnimbus-software-guide", "JobNimbus")} or ${A("/guides/acculynx-software-guide", "AccuLynx")}, built around that kind of project</td></tr>
<tr><td>Hiring often and tired of per-user pricing</td><td>${A("/guides/service-fusion-software-guide", "Service Fusion")}, which lists unlimited users on every plan</td></tr>
<tr><td>Phone-heavy trades like garage door or locksmith</td><td>Compare with ${A("/guides/workiz-software-guide", "Workiz")}</td></tr>
<tr><td>Solo or 1 to 3 people</td><td>Probably no field service platform yet. A CRM that answers, books, follows up and asks for reviews, with a light job add-on if you need it (below).</td></tr>
</tbody>
</table>
<p>Already decided Housecall Pro isn't for you? ${A("/guides/housecall-pro-alternatives", "Housecall Pro alternatives")} goes deeper on switching.</p>

<h2>Is Housecall Pro a good fit for you?</h2>
<p>If you run about 3 to 5 techs or more and the pain is scheduling, dispatch and getting paid, Housecall Pro is a good pick. Start on monthly billing, test support and the offline app during the trial, and get add-on prices in writing.</p>
<p>If you're under that, think twice. A one- to three-person shop usually loses more money to missed calls, quiet estimates and a thin Google profile than to scheduling. You can run the whole business on one system instead: a HighLevel CRM for calls, follow-up and reviews, with ${FT()} added inside it for dispatch, scheduling and routes, work orders with customer history, job photos and signatures, time tracking and invoices from completed jobs. One login, one bill, no paying for two systems. See ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
<p>Either way, Housecall Pro runs jobs you've already won. Getting more of them (calls answered fast, estimates followed up for weeks, Google reviews, campaigns to past customers) is a sales and marketing job. The easy fix is HighLevel sitting next to Housecall Pro, set up and run by someone who does it every day. More on the split in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We build and run a CRM on HighLevel for home-service businesses: missed-call text-back, AI answering (a voice AI, or a texting AI for customers who'd rather not talk to a bot), estimate follow-up, Google review requests (Google only), reminders, your website and your Google Business Profile. If you keep Housecall Pro, we connect to ${A("/integrations/housecall-pro", "Housecall Pro on its plan that allows integrations")}, so finished jobs can trigger the follow-up and review request. If you're small enough not to need it, we set up the CRM with FieldTask instead. The CRM costs {{PRICE:crm}}; see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is Housecall Pro?", "Housecall Pro is field service management software for home-service businesses. It handles online booking, scheduling and dispatch, estimates, invoices, payments and financing, with a mobile app for technicians. Its about page says it was founded in 2013 and serves over 45,000 businesses."],
      ["How much does Housecall Pro cost in 2026?", "As listed on its pricing page on December 4, 2026: Basic $79 a month (1 user), Essentials $189 (5 users) and Max $329 (8 users) billed monthly, or $59, $149 and $299 a month billed annually. Extra users on Max are $35 a month. Add-ons are priced separately."],
      ["Does Housecall Pro have a free trial?", "Yes. The pricing page lists a 14-day free trial with full access to the Max plan and no credit card required."],
      ["Can you cancel Housecall Pro anytime?", "Its pricing page says there are no long-term contracts. Its Terms of Service say subscriptions auto-renew for the same period, fees aren't prorated or refunded, and cancellation is by email to cancellations@housecallpro.com. If you pay annually, you're committed for the year."],
      ["Which Housecall Pro plan includes Zapier and the API?", "The pricing page lists Zapier and the open API on Max. Housecall Pro's help center says the basic Zapier connection also works on Essentials, while webhook triggers need Max."],
      ["Does the Housecall Pro app work offline?", "Partly. Its mobile app page says you can view schedules and job details without a signal, but editing offline is not supported."],
      ["Is Housecall Pro good for a small business?", "For a crew of about 3 to 5 techs or more, yes. For a solo owner or 2 to 3 people, it can be more than you need. A CRM with a light job add-on often covers a small shop for less hassle."],
      ["Does Housecall Pro help get new customers?", "It includes automated review requests on every plan and sells add-ons for AI call answering, campaigns and a sales pipeline. It's still built around running jobs, so most shops pair it with a CRM and someone running it for calls, follow-up and marketing."],
    ],
  },

  // ---------------------------------------------------------------- 2. Service Fusion
  {
    slug: "service-fusion-software-guide",
    path: "/guides/service-fusion-software-guide",
    title: "Service Fusion Software: Everything You Need to Know (2026)",
    description: "What is Service Fusion? How it works, 2026 pricing with unlimited users, add-ons, the 30-day notice rule, integrations, and who it fits by crew size.",
    h1: "Service Fusion software: everything you need to know",
    lede: "Service Fusion is field service management software sold at a flat monthly price with unlimited users, made by a company in EverCommerce's group of home-service brands. Here's how it works, what each plan includes today, what costs extra, the contract terms worth reading, and who it actually fits.",
    eyebrow: "Software guide", readMinutes: 14, article: { date: DATE },
    ctaTitle: "Is Service Fusion worth it at your size?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Service Fusion's big idea is a flat price: every plan includes unlimited users. As listed on its pricing page on December 4, 2026, Starter is $259, Plus $399 and Pro $649 a month billed monthly. That math works for a crew with lots of techs and office staff, and it's steep for a one- or two-truck shop. Plans are month to month, but the subscription agreement asks for 30 days' written notice, so read it before you sign. Like every field service tool, it runs your jobs; it won't bring you new customers by itself.</p></div>

<p>Searching "what is Service Fusion" or "Service Fusion software" usually means you've seen the unlimited-users pitch and want to know what's behind it. This guide explains the product, the plans, the fine print and who it suits. If you want what owners say about it, read our ${A("/guides/service-fusion-reviews", "Service Fusion reviews")}. This page is the plain explainer and fit guide.</p>

<h2>What is Service Fusion, and who makes it?</h2>
<p>Service Fusion is all-in-one field service management software: scheduling and dispatch, estimates, jobs, invoicing, payments, customer records and a technician app. Its subscription agreement names the company as FSM Technologies, LLC, doing business as Service Fusion. It's part of a bigger family: ${EVERPRO()} lists Service Fusion alongside other EverPro brands such as pulseM, Customer Lobby, Profit Rhino, Kickserv and RoofSnap, and the app itself is called "Service Fusion by EverPro".</p>
<p>On size, ${SF_HOME()} and ${SF_WHY()} claim 6,500+ customers, 40,000+ active users and over 5 million jobs created a year. Those are the vendor's own numbers.</p>

<h2>Who is Service Fusion built for?</h2>
<p>Its main industry pages are HVAC and refrigeration, garage door, plumbing, locksmith, electrical and appliance repair. The product menu goes much wider: pool, irrigation, remodeling, cleaning, solar, water treatment, landscaping, air duct, painting, alarm, septic, roofing, gutter, handyman, carpet cleaning, commercial food, chimney, tree care, carpentry, snow removal, window cleaning, pressure washing and concrete.</p>
<p>The trade list matters less than the pricing model. Because users are unlimited, Service Fusion fits best when you have lots of people who need a login: techs, a dispatcher, a CSR, a bookkeeper, maybe a sales tech. It's also stronger than most on project-style billing, with progress billing, recurring invoicing, custom documents and e-sign on Pro. That makes it worth a look for service-and-install shops and light commercial work, not just quick residential calls.</p>

<h2>How does Service Fusion work, from call to payment?</h2>
<ol>
<li><strong>The call or request.</strong> Customer records hold contacts, multiple service locations and communication preferences. If you add ${SF_CALL("ServiceCall.ai")}, calls are tracked to their source and linked to the job or estimate, with recordings and transcripts.</li>
<li><strong>The estimate.</strong> ${SF_FEAT("Its features page")} says you can build estimates from templates, offer up to five options and turn an approved estimate into a job with one click. (The pricing page lists "Estimate Option" on Starter and "Estimate Options" on Plus, so confirm how many options your plan gets.)</li>
<li><strong>Scheduling and dispatch.</strong> One board shows jobs and estimates; you drag to change times and send job details to the tech by text or call. Customers can get text alerts and on-the-way messages.</li>
<li><strong>The job.</strong> The tech app shows the schedule and customer info, lets techs accept jobs, close work orders, create invoices and take payment. Job photos, inventory and job costing start on Plus.</li>
<li><strong>Invoice and payment.</strong> Invoicing, integrated payments and QuickBooks sync (Online or Desktop) are on every plan. Progress billing and recurring invoicing are on Pro.</li>
<li><strong>After the job.</strong> Service agreements with e-sign, a customer web portal and recurring billing sit on Pro. Review requests and marketing come from partner tools (more below).</li>
</ol>

<h2>Service Fusion pricing in 2026</h2>
<p>Service Fusion publishes its prices, which is more than many competitors do. As listed on ${SF_PRICE()} on December 4, 2026:</p>
<table>
<thead><tr><th>Plan</th><th>Billed monthly</th><th>Billed annually (per month)</th><th>Users</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Starter</td><td>$259</td><td>$220</td><td>Unlimited</td><td>Customer management, estimates and jobs, scheduling and dispatch, integrated payments, QuickBooks, invoicing, project management, reporting, text alerts</td></tr>
<tr><td>Plus</td><td>$399</td><td>$339</td><td>Unlimited</td><td>Job photo uploads, inventory, job costing, integrated voice and text</td></tr>
<tr><td>Pro</td><td>$649</td><td>$552</td><td>Unlimited</td><td>Open API, custom documents, e-sign, customer web portal, progress billing and recurring invoicing</td></tr>
</tbody>
</table>
<p>The annual price is a 15% discount, charged up front. Every plan includes "personalized onboarding". The pricing page doesn't mention a free trial; it offers a free demo instead. Online booking isn't listed on the pricing page either, so ask which plan includes it if customers book themselves today.</p>

<h2>What costs extra with Service Fusion?</h2>
<p>The pricing page lets lower plans buy some higher-plan features, but shows no prices for any add-on:</p>
<table>
<thead><tr><th>Add-on</th><th>Starter</th><th>Plus</th><th>Pro</th></tr></thead>
<tbody>
<tr><td>Job photos, inventory, job costing</td><td>Add-on</td><td>Included</td><td>Included</td></tr>
<tr><td>Custom documents, e-sign, customer web portal, progress and recurring billing</td><td>Add-on</td><td>Add-on</td><td>Included</td></tr>
<tr><td>ServiceCall.ai</td><td>Add-on</td><td>Add-on</td><td>Add-on</td></tr>
<tr><td>GPS fleet tracking</td><td>Add-on</td><td>Add-on</td><td>Add-on</td></tr>
</tbody>
</table>
<p>Two details people miss. First, ${SF_CALL("ServiceCall.ai")} is a phone system: local and toll-free numbers, call tracking, call recording and transcripts. Its page says the standard plan includes up to 2,000 minutes per user, pooled across users, billed on top of your subscription, with no price published. Second, the ${SF_AGREE()} says payment processing fees can change at Service Fusion's discretion (section 3.2), and data exports at the end are a paid professional service (section 4.2). Ask for every add-on and fee in writing.</p>

<h2>Unlimited users: when does the flat price actually win?</h2>
<p>Here's the honest math against a per-user tool, using Housecall Pro's list prices from ${HCP_PRICE("its pricing page")} on the same day (Essentials $189 for 5 users, Max $329 for 8 users plus $35 per extra user), billed monthly. The plans don't have identical features, so treat this as a starting point.</p>
<table>
<thead><tr><th>People who need a login</th><th>Service Fusion Starter / Pro</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>3</td><td>$259 / $649</td><td>$189 (Essentials)</td></tr>
<tr><td>8</td><td>$259 / $649</td><td>$329 (Max)</td></tr>
<tr><td>12</td><td>$259 / $649</td><td>$469 (Max plus 4 users)</td></tr>
<tr><td>20</td><td>$259 / $649</td><td>$749 (Max plus 12 users)</td></tr>
</tbody>
</table>
<p>At three people, Service Fusion costs more. Once you pass five logins and would need Housecall Pro's Max plan, Starter gets cheaper, and the gap grows with every hire. Pro, where the API, customer portal and e-sign live, only beats per-user pricing for bigger teams. Count your office people too, not just techs. That's where the flat price helps most.</p>

<h2>Contracts, notice and cancelling</h2>
<p>The pricing FAQ says all plans are month to month with no contract requirement. The signed paperwork adds rules you should know:</p>
<ul>
<li><strong>Auto-renewal.</strong> The ${SF_AGREE("Subscription Agreement")} (last modified March 23, 2026) says the term renews automatically for periods equal to the initial term (section 8.1).</li>
<li><strong>30 days' written notice.</strong> Either side can end it with 30 days' written notice before the end of the current term (section 8.2). ${SF_BILLING("Its billing help article")} also says Service Fusion needs 30 days' notice for all account changes, sent by email to support.</li>
<li><strong>Non-refundable fees.</strong> Fees are non-refundable, and upgrades or downgrades don't bring a prorated refund (sections 7.1 and 7.3).</li>
<li><strong>Price changes.</strong> Service Fusion can change fees on notice (section 7.1).</li>
<li><strong>Your data after you leave.</strong> After termination, it may deactivate the account and delete the data (section 4.1). Export before you give notice.</li>
<li><strong>Billing cycles.</strong> The billing article lists 5% off quarterly, 10% off semi-annual and 15% off annual billing. Card changes are done by phone only.</li>
</ul>
<p>None of this is shady; it's standard business software paperwork. But "month to month" with 30 days' notice means the last month is effectively locked in. Put a reminder in your calendar if you ever plan to leave.</p>

<h2>What does Service Fusion integrate with?</h2>
<ul>
<li><strong>QuickBooks:</strong> invoice data syncs to QuickBooks Online or Desktop, on every plan.</li>
<li><strong>Partners:</strong> ${SF_PARTNERS()} lists Profit Rhino (flat-rate pricing), pulseM (reviews), Customer Lobby (customer re-engagement), Nexa (virtual receptionists), Gusto (payroll), Clyr (receipts and job costing), LSArespond (Google Local Services Ads leads), Coast fleet cards and others.</li>
<li><strong>Open API:</strong> Pro plan only.</li>
<li><strong>Zapier:</strong> yes. ${ZAP_SF()} lists six triggers (Job Status Updated, New Customer, New Estimate, New Invoice, New Job, New Tech) and three actions (Create Calendar Task, Create Customer, Create Job). But ${SF_ZAP_HELP()} says your account must be on the Pro plan to use it.</li>
<li><strong>Make:</strong> we couldn't find a Service Fusion app in Make's directory, so don't count on one.</li>
</ul>
<p>Bottom line: if connecting outside tools matters to you, plan for Pro.</p>

<h2>The Service Fusion mobile app and offline mode</h2>
<p>The technician app ("Service Fusion by EverPro", iOS and Android) shows the schedule, lets techs accept or reject jobs, see customer info, create and close work orders, build invoices and take payments. ${SF_OFFLINE()}, dated June 22, 2026, says the updated app switches to offline mode by itself when the signal drops, for every customer on any plan. Offline, techs can view jobs, notes, photos and equipment for up to 1,000 recently visited customers, add notes and photos, and work checklists. Creating jobs or estimates, changing job status and taking payments don't work offline yet; the company calls those a near-term follow-up.</p>

<h2>Setting up Service Fusion</h2>
<p>Every plan includes personalized onboarding. Neither the pricing page nor the Why Service Fusion page explains data migration, so ask these in the demo:</p>
<ol>
<li>What will you import for me (customers, equipment, open estimates, job history), and is there a fee?</li>
<li>How long until we're running live jobs, and who on your side owns the setup?</li>
<li>Which add-ons will my workflow need (photos, e-sign, portal, GPS, phones), and what's the monthly total?</li>
<li>Does my plan include online booking and the customer portal?</li>
<li>How do I export everything if I leave, and what does that cost?</li>
</ol>
<p>Because there's no trial listed, ask to talk to a shop your size that has used it for a year. That's the closest thing to a test drive.</p>

<h2>What Service Fusion does well</h2>
<ul>
<li><strong>The bill doesn't grow when you hire.</strong> Unlimited users on every plan is rare, and real money for a big crew.</li>
<li><strong>Published prices.</strong> You can do the math before talking to sales.</li>
<li><strong>QuickBooks Online or Desktop,</strong> on the cheapest plan.</li>
<li><strong>Project-friendly billing on Pro:</strong> progress billing, recurring invoicing, custom documents and e-sign.</li>
<li><strong>A working offline mode</strong> as of mid-2026, which matters in basements, attics and rural routes.</li>
<li><strong>A deep partner bench</strong> for flat rate, payroll, LSA leads and reviews.</li>
</ul>

<h2>Honest weaknesses</h2>
<ul>
<li><strong>High floor.</strong> $259 a month is a lot for one or two people.</li>
<li><strong>Key features sit on Pro.</strong> The API, Zapier, portal and e-sign push connected shops to $649.</li>
<li><strong>Unpriced add-ons.</strong> Phones, GPS and feature add-ons are all "call us".</li>
<li><strong>No listed trial.</strong> You decide from a demo.</li>
<li><strong>Notice and refund rules.</strong> 30 days' written notice and non-refundable fees.</li>
<li><strong>Support and the mobile app</strong> come up often in owner complaints. See ${A("/guides/service-fusion-reviews", "Service Fusion reviews")}.</li>
</ul>

<h2>Reviews and marketing: what Service Fusion covers</h2>
<p>Service Fusion's own plans are about running jobs. The marketing pieces come from its ecosystem: pulseM, which says it can "automatically generate a high volume of online reviews", Customer Lobby for win-back messages, LSArespond for Local Services Ads leads, and referral-source tracking with call tracking numbers. Its home page also links to reputation management and AI phone answering products. These are separate products with separate bills, so you'd be stitching together three or four tools.</p>
<p>That's the honest difference with a CRM: one system handling the call, the text-back, the follow-up, the review request and the campaign, with one person watching it. And a review request that sounds like your shop, sent right after a good job, gets answered more than a generic one.</p>

<h2>Who is Service Fusion a good fit for?</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo or 2 people</td><td>Not yet. The flat price is built for teams. A CRM with a light job add-on is cheaper and does more for growth.</td></tr>
<tr><td>3 to 5 techs</td><td>Price it against per-user tools at the headcount you expect in a year. Per-user is usually cheaper here.</td></tr>
<tr><td>6 to 15 techs plus office staff</td><td>The sweet spot. Starter or Plus can undercut per-user software, and nobody has to share a login.</td></tr>
<tr><td>Service and install, light commercial, project billing</td><td>Look hard at Pro: progress billing, custom documents, e-sign and a customer portal.</td></tr>
<tr><td>Big HVAC or plumbing operation with a call center</td><td>Get a ServiceTitan quote too.</td></tr>
</tbody>
</table>

<h2>Which platform should you pick instead?</h2>
<table>
<thead><tr><th>Your situation</th><th>What we'd look at</th></tr></thead>
<tbody>
<tr><td>3 to 10 techs, mostly residential service, want the easiest app</td><td>${A("/guides/housecall-pro-software-guide", "Housecall Pro")} or ${A("/guides/jobber-software-guide", "Jobber")}</td></tr>
<tr><td>Large HVAC, plumbing or electrical shop with dispatchers and memberships</td><td>${A("/guides/servicetitan-software-guide", "ServiceTitan")} or ${A("/guides/fieldedge-software-guide", "FieldEdge")}</td></tr>
<tr><td>Roofing and exteriors</td><td>${A("/guides/jobnimbus-software-guide", "JobNimbus")} or ${A("/guides/acculynx-software-guide", "AccuLynx")}</td></tr>
<tr><td>Phone-heavy garage door or locksmith shop</td><td>Compare with ${A("/guides/workiz-software-guide", "Workiz")}</td></tr>
<tr><td>Growing fast, lots of office staff, hate per-user pricing</td><td>Service Fusion</td></tr>
<tr><td>Solo or 1 to 3 people</td><td>Skip field service software for now (see below)</td></tr>
</tbody>
</table>
<p>For a wider look at the options, see ${A("/guides/field-service-software-for-growing-crews", "field service software for growing crews")}.</p>

<h2>Is Service Fusion a good fit for you?</h2>
<p>If you have about 6 or more people who need a login and you're tired of paying per seat, Service Fusion is worth a demo, and possibly a strong buy. Go in with your headcount, the add-ons you'll need and the 30-day notice rule in mind.</p>
<p>If you're under about 3 to 5 techs, you probably don't need it, or any field service platform, yet. The cheaper move is one system that runs the whole business: a HighLevel CRM for calls, follow-up, reviews and your website, with ${FT()} inside it for dispatch, scheduling and routes, work orders with customer history, job photos and signatures, time tracking and invoices from completed jobs. No second bill. See ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
<p>And at any size, Service Fusion won't fill your schedule on its own. For sales, marketing and automations, put HighLevel next to it and have someone run it. Why that matters: ${A("/guides/field-service-software-doesnt-get-you-customers", "field service software doesn't get you customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't sell Service Fusion. We set up and run a HighLevel CRM for home-service businesses: missed-call text-back, AI answering by voice or text, estimate follow-up, Google review requests (Google only), reminders, your website and Google Business Profile management. If you're on Service Fusion's Pro plan, we can connect through Zapier, which Service Fusion supports on Pro. On Starter or Plus, ask us and we'll tell you what's possible for your setup. If you're small enough to skip Service Fusion, we run the CRM with FieldTask instead. The CRM costs {{PRICE:crm}}; see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is Service Fusion?", "Service Fusion is field service management software for scheduling and dispatch, estimates, jobs, invoicing, payments and a technician app. It's made by FSM Technologies, LLC and listed among EverCommerce's EverPro brands. Every plan includes unlimited users."],
      ["How much does Service Fusion cost in 2026?", "As listed on its pricing page on December 4, 2026: Starter $259, Plus $399 and Pro $649 a month billed monthly, or $220, $339 and $552 a month billed annually (a 15% discount). Add-ons such as GPS and ServiceCall.ai are priced separately."],
      ["Does Service Fusion charge per user?", "No. Every plan includes unlimited users, so the price stays the same as you add techs and office staff."],
      ["Does Service Fusion have a free trial?", "Its pricing page doesn't mention one. It offers a free demo instead."],
      ["Does Service Fusion have a contract?", "Its pricing FAQ says plans are month to month. Its Subscription Agreement says terms renew automatically, either side must give 30 days' written notice before the end of the term, and fees are non-refundable."],
      ["Does Service Fusion integrate with Zapier?", "Yes. Zapier lists a Service Fusion app with triggers such as New Job and New Invoice, but Service Fusion's help article says your account must be on the Pro plan to use it. The open API is also Pro only."],
      ["Does the Service Fusion app work offline?", "Yes, partly. Since June 2026 the updated app switches to offline mode automatically. Techs can view jobs and add notes and photos, but can't create jobs, change job status or take payments offline yet."],
      ["Is Service Fusion good for a small business?", "For 1 to 3 people, the $259 starting price is high. It makes the most sense for crews with about 6 or more people who need a login, where unlimited users beats per-user pricing."],
    ],
  },
];
