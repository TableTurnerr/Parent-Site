// "Everything you need to know about <platform>" guides, batch 1 (added 2026-12-04 on the owner's request): complete,
// honest explainers for the big field service platforms, ending with a fit check ("Is <platform> a good fit for you?").
// These are NOT review/complaint pages or head-to-head comparisons. Those already exist and are linked, not repeated:
// jobber-reviews, jobber-alternatives, jobber-vs-housecall-pro, jobber-automations, jobber-website-integration,
// gohighlevel-vs-jobber, fieldtask-vs-jobber, workiz-reviews, servicetitan-vs-housecall-pro-vs-jobber,
// crm-vs-field-service-software. Fit rule used on every page: about 3 to 5 or more techs or crews, a real field
// service platform earns its keep (pick by trade and size); under that, a HighLevel CRM run by TableTurnerr, with
// FieldTask for the job side, can cover everything. Either way, sales, marketing and automations sit in HighLevel.
//
// Queries targeted:
// 1. jobber-software-guide: what is jobber, jobber software, jobber pricing 2026, how does jobber work, jobber
//    features, is jobber good for small business, jobber for lawn care / cleaning / landscaping / hvac / plumbing.
//    Intent: an owner who wants the whole picture of Jobber before a trial, not just reviews or a comparison.
// 2. workiz-software-guide: what is workiz, workiz software, workiz pricing 2026, how does workiz work, workiz
//    features, is workiz good for small business, workiz for locksmiths / garage door / appliance repair / hvac.
//    Intent: an owner in a call-driven trade who wants to understand Workiz, its quote-only pricing and its terms.
//
// Sources read 2026-12-04:
// Jobber: getjobber.com/pricing (plan cards, comparison table, add-ons, payment rates, trial and billing FAQ);
// getjobber.com/plus/pricing (Plus tiers by team size, extra users); getjobber.com/features (feature list, add-ons,
// integrations); getjobber.com/features/ai-receptionist; getjobber.com/features/marketing-tools;
// getjobber.com/features/client-hub; getjobber.com/about (2011, 400k+ service pros, 50+ industries, 60+ countries,
// 1000+ employees); getjobber.com/industries; getjobber.com/terms-of-service (last updated September 22, 2026:
// section 3 fees, 14 days' notice of price changes, 30 days to cancel an annual plan before renewal); Jobber's own
// media page republishing the Globe and Mail article (founders Sam Pillar and Forrest Zeisler, Edmonton HQ; article
// dated 2019); help.getjobber.com articles on cancelling a subscription and importing clients; HighLevel help
// article "How to Integrate Jobber with HighLevel" (two-way client sync). The Jobber app marketplace
// (apps.getjobber.com) returned 403, so no marketplace count beyond the pricing page's "100+ tools" is used.
// Workiz: workiz.com/pricing (Request pricing on all plans, feature matrix, 7-day trial, 90% off first 3 months
// promo to Dec 24 2026, Zapier and open API on Ultimate only); workiz.com home page (120K+ pros, US and Canada);
// workiz.com/about-us (2015, locksmith founders in San Diego, about 150 employees); workiz.com/industries;
// workiz.com/integrations; workiz.com/integrations/zapier; workiz.com/features/genius-answering;
// workiz.com/features/phone-system; workiz.com/features/genius-marketing and its reputation-management page;
// workiz.com/terms-service (Terms version 1.9, last updated November 2, 2026: sections 13 and 18);
// zapier.com/apps/workiz/integrations (5 triggers, 2 actions); apps.make.com/workiz-qjn6e1 (community-developed
// Make app, 14 modules, needs Workiz API token and secret); pricingsaas.com/companies/workiz (third-party price
// tracker, used only for past list prices, labeled as such).
// Also fieldtask.io/features (FieldTask feature list). Capterra, G2 and the app stores were not read (blocked or
// not found), so no ratings are quoted. Jobber's main pricing page showed two prices per card with the lower one
// marked "Billed annually"; the month-to-month price was not stated in readable text, so the page says so.
// TableTurnerr facts from OWNER-FACTS.md only; TableTurnerr prices only via {{PRICE:crm}}.
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Jobber (read 2026-12-04)
const J_PRICE = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const J_PLUS = (t = "Jobber's Plus pricing page") => A("https://www.getjobber.com/plus/pricing/", t);
const J_FEAT = (t = "Jobber's features page") => A("https://www.getjobber.com/features/", t);
const J_REC = (t = "Jobber's Receptionist page") => A("https://www.getjobber.com/features/ai-receptionist/", t);
const J_MKT = (t = "Jobber's Marketing Suite page") => A("https://www.getjobber.com/features/marketing-tools/", t);
const J_HUB = (t = "Client Hub") => A("https://www.getjobber.com/features/client-hub/", t);
const J_ABOUT = (t = "Jobber's About page") => A("https://www.getjobber.com/about/", t);
const J_MEDIA = (t = "a Globe and Mail profile Jobber republishes") => A("https://www.getjobber.com/about/media/tech-firm-jobber-hits-it-big-by-thinking-little-as-in-plumbers-painters-and-electricians/", t);
const J_IND = (t = "Jobber's industries page") => A("https://www.getjobber.com/industries/", t);
const J_TOS = (t = "Jobber's Terms of Service") => A("https://www.getjobber.com/terms-of-service/", t);
const J_CANCEL = (t = "Jobber's help article on cancelling") => A("https://help.getjobber.com/en/articles/cancel-your-jobber-subscription/", t);
const J_IMPORT = (t = "Jobber's client import guide") => A("https://help.getjobber.com/en/articles/import-clients/", t);
const HL_JOBBER = (t = "HighLevel's Jobber integration article") => A("https://help.gohighlevel.com/support/solutions/articles/155000005429", t);

// Workiz (read 2026-12-04)
const WZ_PRICE = (t = "Workiz's pricing page") => A("https://www.workiz.com/pricing/", t);
const WZ_HOME = (t = "Workiz's home page") => A("https://www.workiz.com/", t);
const WZ_ABOUT = (t = "Workiz's About page") => A("https://www.workiz.com/about-us/", t);
const WZ_IND = (t = "Workiz's industries page") => A("https://www.workiz.com/industries/", t);
const WZ_INT = (t = "Workiz's integrations page") => A("https://www.workiz.com/integrations/", t);
const WZ_ANS = (t = "Workiz's Genius Answering page") => A("https://www.workiz.com/features/genius-answering/", t);
const WZ_PHONE = (t = "Workiz's phone system page") => A("https://www.workiz.com/features/phone-system/", t);
const WZ_MKT = (t = "Workiz's Genius Marketing page") => A("https://www.workiz.com/features/genius-marketing/", t);
const WZ_REP = (t = "Workiz's reputation management page") => A("https://www.workiz.com/features/genius-marketing/reputation-management/", t);
const WZ_TERMS = (t = "Workiz's Terms and Conditions") => A("https://workiz.com/terms-service", t);
const ZAP_WZ = (t = "Zapier's Workiz page") => A("https://zapier.com/apps/workiz/integrations", t);
const MAKE_WZ = (t = "Make's Workiz app") => A("https://apps.make.com/workiz-qjn6e1", t);
const PSAAS_WZ = (t = "PricingSaaS, a third-party price tracker") => A("https://pricingsaas.com/companies/workiz", t);

// FieldTask (official site, read 2026-12-04)
const FT_FEAT = (t = "FieldTask") => A("https://fieldtask.io/features", t);

// Shared TableTurnerr pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run company. When you call (332) 333-1008, you talk to an owner.`;
const FIELDTASK = `For the job side, ${FT_FEAT()} is a separate add-on that runs inside HighLevel: dispatch, scheduling and routes, work orders with the customer's history, job photos and signatures, time tracking, and invoices from completed jobs, synced both ways with the CRM.`;

export const guidesPlatforms1 = [
  // ---------------------------------------------------------------- 1. Jobber
  {
    slug: "jobber-software-guide",
    path: "/guides/jobber-software-guide",
    title: "Jobber Software: Everything You Need to Know (2026)",
    description: "What is Jobber software, how it works, 2026 pricing and add-ons, contracts, integrations, who it fits by crew size, and when a CRM makes more sense.",
    h1: "Jobber software: everything you need to know in 2026",
    lede: "Jobber is field service software that runs a home-service job from the first request to the paid invoice, and it's known for being easy to learn. This guide covers how it works, what each plan includes and costs, the add-ons and contract terms, and who it really fits. It ends with an honest answer to whether it's right for your size.",
    eyebrow: "Software guide", readMinutes: 15, article: { date: DATE },
    ctaTitle: "Not sure Jobber fits your size?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Jobber is solid field service software for home-service businesses: requests, quotes, scheduling, invoices and payments, with a good mobile app and a customer portal. Plans run from a one-user Core plan up to Plus for crews of 15 and more, and marketing, an AI receptionist and a sales pipeline are paid add-ons below Plus. If you run about 3 to 5 or more techs or crews, it's one of the safest picks there is. If you're smaller, you may be paying for a second system you don't need yet. And like all job software, it runs the work you already have; it doesn't go out and get you more.</p></div>

<p>What is Jobber? Jobber software is a field service management (FSM) app for home-service businesses: lawn care, cleaning, landscaping, HVAC, plumbing, pressure washing, handyman and dozens of other trades. It keeps your customers, quotes, schedule, jobs, invoices and payments in one place, on the office computer and on every tech's phone. This guide explains how Jobber works day to day, what each plan includes, what Jobber pricing looks like in 2026, the costs people miss, and who should and shouldn't buy it.</p>
<p>If you want to know what owners complain about, read our ${A("/guides/jobber-reviews", "Jobber reviews")} page. If you're deciding between two tools, see ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}. This page is the full explainer, so you understand the product before you get to those questions.</p>

<h2>What is Jobber, and who makes it?</h2>
<p>Jobber is made by a Canadian company founded in 2011. ${J_MEDIA()} names the founders as Sam Pillar and Forrest Zeisler and puts the headquarters in Edmonton, Alberta. ${J_ABOUT()} lists 400k+ service pros, 50+ industries, 60+ countries, 1,000+ employees and more than $100 billion invoiced. In practice: the company isn't going anywhere, and the product is built for the broad middle of the market rather than one trade.</p>
<p>You sign up online, there's a free trial, and you can buy it without a sales call. That's different from tools like ${A("/guides/servicetitan-software-guide", "ServiceTitan")}, where sales and onboarding come first.</p>

<h2>Who is Jobber built for?</h2>
<p>${J_IND()} lists 48 industries, featuring cleaning, construction, general contracting, landscaping, lawn care and plumbing, and its FAQ names residential cleaning, lawn care, HVAC, plumbing, electrical contractors, pest control and tree care. In practice, Jobber is strongest for:</p>
<ul>
<li><strong>Recurring residential work.</strong> Lawn care, landscaping, cleaning, pool service, window cleaning and pest control: the same customers on a schedule, with routes that matter.</li>
<li><strong>Quote-then-schedule trades.</strong> Pressure washing, fencing, painting, handyman: you quote, the customer approves online, you book it.</li>
<li><strong>Small to mid-size service trades.</strong> HVAC, plumbing and electrical shops that want something simpler than ServiceTitan.</li>
</ul>
<p>It's less of a natural fit for insurance-heavy roofing, long-cycle remodeling sales, or large call-center HVAC operations.</p>

<h2>How does Jobber work day to day?</h2>
<p>Here's the life of one job in Jobber, from first contact to repeat business:</p>
<ol>
<li><strong>A request comes in</strong> through your ${A("/guides/jobber-website-integration", "website request form")}, online booking, the ${J_HUB()} customer portal, or a phone call you type in.</li>
<li><strong>You quote it</strong> from your products and services list, with optional line items on Grow and up. The customer approves online, and automated quote follow-ups (Connect and up) nudge the quiet ones.</li>
<li><strong>You schedule it.</strong> The approved quote becomes a job on the calendar and map, assigned to a tech or crew. Routing and GPS tracking aren't on Core, per the comparison table on ${J_PRICE()}.</li>
<li><strong>The tech does the work</strong> on the mobile app: job details, an "on my way" text, the job checklist (Connect and up) and time tracking.</li>
<li><strong>You invoice it</strong> from the finished job, or batch-invoice a week of recurring visits at once.</li>
<li><strong>You get paid</strong> online by card or bank transfer, or in the field with Tap to Pay. Invoice follow-ups (Connect and up) chase late payers.</li>
<li><strong>You follow up.</strong> With the Marketing Suite add-on (included on Plus), Jobber can ask for a Google review, run email campaigns and track referrals.</li>
</ol>
<p>Everything after the job depends on the tech closing it on the app. Make that a rule from day one.</p>

<h2>What are Jobber's main features?</h2>
<p>${J_FEAT()} groups everything into four buckets. In plain words:</p>
<ul>
<li><strong>Win jobs:</strong> request forms, online booking, quotes with optional items and financing, invoices with reminders and batch invoicing.</li>
<li><strong>Run the work:</strong> calendar and job scheduling, map and routing, work orders and checklists, time and GPS tracking, team permissions, two-way texting (Grow and up), and a client manager with job and message history.</li>
<li><strong>Get paid and see the numbers:</strong> online payments, automatic card charges, Tap to Pay, instant payouts, a business dashboard, expense tracking, job costing (Grow and up) and QuickBooks Online sync (Connect and up).</li>
<li><strong>Get noticed:</strong> a website builder and Google Business Profile tools included on every plan, plus reviews, email campaigns, referrals and social posting in the paid Marketing Suite.</li>
</ul>
<p>Plus adds crew scheduling and crew time tracking, job profit alerts, a custom report builder, supplier invoice scanning and an AI voice feature for field workers, per ${J_PRICE()}.</p>

<h2>How much does Jobber cost in 2026?</h2>
<p>Here's Jobber pricing as listed on ${J_PRICE()} on December 4, 2026, in US dollars, for one user. The page opens on annual prepaid prices; switch its billing menu to "Monthly, no commitment" and you get the higher numbers. There's also a monthly option with a 1-year commitment.</p>
<table>
<thead><tr><th>Plan</th><th>Monthly, no commitment</th><th>Billed annually (per month)</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Core</td><td>$49 a month</td><td>$29 a month</td><td>Online booking and scheduling, quotes, invoices with online payments, a website builder, built-in reporting, the app marketplace</td></tr>
<tr><td>Connect</td><td>$139 a month</td><td>$99 a month</td><td>Automated reminders, automatic payment collection, job checklists, quote and invoice follow-ups, QuickBooks Online sync, time and expense tracking, 2 onboarding sessions</td></tr>
<tr><td>Grow</td><td>$199 a month</td><td>$149 a month</td><td>Richer quotes, optional line-item upsells, automatic time tracking, job costing, two-way texting, custom workflow automations, 3 onboarding sessions</td></tr>
<tr><td>Plus</td><td>By team size (below)</td><td>From $399 a month</td><td>Everything, including crew scheduling, custom reports, and the Marketing Suite, Receptionist and Pipeline add-ons</td></tr>
</tbody>
</table>
<p>Plus is priced by team size. As listed on ${J_PLUS()} on December 4, 2026, billed annually:</p>
<table>
<thead><tr><th>Team size</th><th>Plus price</th><th>Users included</th></tr></thead>
<tbody>
<tr><td>2 to 5 people</td><td>$399 a month</td><td>5</td></tr>
<tr><td>6 to 10 people</td><td>$449 a month</td><td>10</td></tr>
<tr><td>11 to 15 people</td><td>$529 a month</td><td>15</td></tr>
<tr><td>16 or more</td><td>"Let's chat" (no price listed)</td><td>Not stated</td></tr>
</tbody>
</table>
<p>The same page says extra users are $29 a month each, and counts a user as anyone who logs in to view or manage the schedule, in the office or in the field. Franchise and multi-location pricing is custom.</p>

<h2>What adds to the Jobber bill?</h2>
<p>The plan price is the start. These are the costs to count before you sign, all from ${J_PRICE()} unless noted:</p>
<ul>
<li><strong>Add-ons on Core, Connect and Grow:</strong> Marketing Suite $99 a month, Receptionist (AI call and text answering) $99 a month, Pipeline $49 a month. Plus includes all three.</li>
<li><strong>Card processing:</strong> 2.9% + 30¢ per online card payment, 2.7% + 30¢ with Tap to Pay, 1% for bank (ACH) payments, and an extra 1% if you want instant payouts.</li>
<li><strong>Extra users:</strong> $29 a month each beyond what your plan includes (${J_PLUS("Plus pricing page")}).</li>
<li><strong>Onboarding and data import:</strong> Core gets no white glove onboarding. Connect gets 2 sessions, Grow 3, Plus unlimited. A data import service (listed as a $499 value), an API tour and premium support are Plus-only.</li>
<li><strong>Sales tax</strong> where it applies, per the page's footnote.</li>
</ul>
<p>A quick example using those listed prices: a solo owner on Connect billed annually ($99) who adds Marketing Suite ($99) and Receptionist ($99) is at $297 a month before card fees. That's not a criticism; it's just the number to compare against whatever else you're considering.</p>

<h2>Free trial, contracts and cancelling Jobber</h2>
<p><strong>Trial.</strong> ${J_PRICE()} offers a 14-day free trial with full Plus features (paid add-ons excluded) and no credit card. If the trial runs out without billing details, it says nothing is deleted.</p>
<p><strong>Billing options.</strong> The pricing FAQ lists three:</p>
<ul>
<li><strong>Monthly, no commitment:</strong> cancel any time; the subscription ends at the close of the current billing period.</li>
<li><strong>Monthly with a 1-year commitment:</strong> a 12-month minimum billed monthly. Cancelling mid-term doesn't stop billing until the term ends.</li>
<li><strong>Annual, prepaid:</strong> billed up front for the year; the payment is non-refundable.</li>
</ul>
<p><strong>The fine print.</strong> ${J_TOS()} (last updated September 22, 2026) say fees are non-refundable, prices can change on 14 days' notice, annual plans must be cancelled at least 30 days before renewal, and you can't downgrade during a 1-year commitment billed monthly. Subscriptions renew automatically.</p>
<p><strong>Cancelling.</strong> Per ${J_CANCEL()}, only an admin can cancel. Access lasts to the end of the billing period (or the full term on commitment plans), then you lose access to your clients, jobs and invoices. App-store subscriptions are cancelled in the app, with refunds through Apple or Google. Export your data first.</p>
<p>None of this is unusual. Start month to month, and commit only once your crew uses it every day.</p>

<h2>What does Jobber integrate with?</h2>
<p>${J_FEAT()} highlights QuickBooks Online, Zapier (1,500+ web apps), FleetSharp GPS, Stripe, CompanyCam and Mailchimp, and the pricing page mentions 100+ tools in its app marketplace. The comparison table shows QuickBooks and Xero sync, Zapier, Google and Gusto are not on Core, so if integrations matter, plan on Connect or higher.</p>
<p>Jobber also has an official app inside HighLevel (GoHighLevel). ${HL_JOBBER()} describes a two-way client sync of names, emails, phones, addresses, lead source and tags, matched by Jobber client ID so you don't get duplicates. Custom fields, notes and attachments don't sync, and one Jobber account connects to one HighLevel account. For what else you can automate with Zapier or Make, see ${A("/guides/jobber-automations", "Jobber automations")}.</p>

<h2>The Jobber mobile app</h2>
<p>Most of your crew will only see Jobber on their phone. Techs get their schedule and job details, send "on my way" texts, work through checklists, track time, take payments with Tap to Pay and get push notifications when something changes. ${J_REC()} says Receptionist settings can be changed from web or mobile. If you buy your subscription inside the app, billing runs through Apple or Google.</p>

<h2>Setting up Jobber, or switching to it</h2>
<ol>
<li><strong>Import your customers.</strong> ${J_IMPORT()} accepts CSV, TSV or PSV files under 2.5MB (roughly 5,000 rows), admins only. If they're in QuickBooks, sync QuickBooks first to avoid duplicates.</li>
<li><strong>Build your services list</strong> with real prices, plus quote templates for your five most common jobs.</li>
<li><strong>Turn on reminders and follow-ups</strong> on day one if your plan has them.</li>
<li><strong>Connect payments and QuickBooks</strong> before your first invoice.</li>
<li><strong>Book your onboarding sessions</strong> (Connect and up) during the trial, while you can still change plans.</li>
</ol>
<p>Job history from an old platform is the hard part. The client import guide covers clients only, so a simple approach is to import customers, start fresh on jobs, and keep the old system around read-only for a few months.</p>

<h2>What Jobber does well</h2>
<ul>
<li><strong>It's easy to learn.</strong> Ease of use is the most common praise in owner reviews (see our ${A("/guides/jobber-reviews", "Jobber reviews")}).</li>
<li><strong>Quotes and invoices look professional,</strong> and customers approve and pay online, which shortens the time to get paid.</li>
<li><strong>Recurring work and routes.</strong> For lawn, cleaning and maintenance businesses, recurring visits and batch invoicing cut real office time.</li>
<li><strong>Published prices and self-serve signup.</strong> You can see the plans, try it free without a card, and buy it without a sales call.</li>
<li><strong>A good customer portal.</strong> Client Hub lets customers request work, approve quotes, see appointments, pay, tip and refer friends.</li>
</ul>

<h2>Where Jobber falls short</h2>
<ul>
<li><strong>Cost climbs with features and people.</strong> The automations most owners want start on Connect, two-way texting and custom workflows on Grow, and crew scheduling on Plus. Add users and add-ons and the bill moves fast.</li>
<li><strong>Marketing is a separate purchase.</strong> Review requests, email campaigns and referrals sit in the $99 Marketing Suite unless you're on Plus.</li>
<li><strong>Read the contract.</strong> Annual prepaid is non-refundable, commitment plans bill to the end of the term, and prices can change on 14 days' notice.</li>
<li><strong>It's built around the job.</strong> Long sales cycles (roof replacements, big remodels, insurance claims) need months of follow-up, which is why some trades pick other tools.</li>
<li><strong>Big operations may outgrow it.</strong> Shops with a call center and memberships at scale often look at ServiceTitan.</li>
</ul>
<p>What owners say about these trade-offs is on our ${A("/guides/jobber-reviews", "Jobber reviews")} page, and why some leave is in ${A("/guides/why-contractors-leave-jobber-and-housecall-pro", "why contractors leave Jobber and Housecall Pro")}.</p>

<h2>Jobber's marketing tools vs a CRM: where they overlap</h2>
<p>To be fair to Jobber, it has moved into our territory. ${J_MKT()} describes a Marketing Suite with a marketing plan built from your Jobber data, email campaigns, Facebook and Instagram posting, Google posts, job showcases, referrals and automatic Google review requests after every job, with AI-drafted replies you approve. ${J_REC()} describes an AI that answers calls and texts 24/7, books visits, takes requests, texts back callers who hang up and transfers urgent calls based on keywords you set. A website and Google Business Profile optimization come with every plan.</p>
<p>If those tools cover you, use them. The honest differences with what we do:</p>
<ul>
<li><strong>Included vs extra.</strong> Below Plus, Marketing Suite and Receptionist are $99 a month each on top of your plan.</li>
<li><strong>Software vs someone running it.</strong> Jobber gives you the tools; you still write the messages and set the timing. We build and run it for you.</li>
<li><strong>Stock vs personal.</strong> A stock "please review us" text gets ignored more than a short, personal ask in your own words. See ${A("/blog/jobber-google-reviews", "Jobber and Google reviews")}.</li>
<li><strong>Jobs vs leads.</strong> Chasing a big estimate for six weeks, or reviving people who called once and never booked, is CRM work.</li>
</ul>
<p>So Jobber runs the jobs. For sales, marketing and automations, HighLevel (GoHighLevel) sitting next to it is an easy add, and we're happy to set it up and run it.</p>

<h2>Is Jobber good for a small business? Fit by crew size</h2>
<table>
<thead><tr><th>Your business</th><th>Do you need Jobber?</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Probably not yet. Core is cheap, but reminders and follow-ups start on Connect. If your real problem is missed calls and quiet quotes, a CRM does more. See ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</td></tr>
<tr><td>1 to 3 techs</td><td>Often not. A HighLevel CRM with FieldTask can handle booking, follow-up, reviews, work orders, photos, time tracking and invoices in one system.</td></tr>
<tr><td>3 to 5 techs or crews</td><td>The gray zone. If scheduling and routing are what hurt, trial Jobber on Connect or Grow. If leads and follow-up hurt more, start with a CRM.</td></tr>
<tr><td>5 to 15 techs</td><td>Jobber's sweet spot. Plus is priced for teams up to 15, and crew scheduling and job costing earn their keep at this size. Keep Jobber and put a CRM behind it.</td></tr>
<tr><td>16+ with dispatchers</td><td>Plus is "let's chat" pricing here. Jobber still works, but compare heavier tools. See ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</td></tr>
</tbody>
</table>

<h2>Jobber or another platform? Picks by situation</h2>
<table>
<thead><tr><th>Your situation</th><th>What we'd look at first</th></tr></thead>
<tbody>
<tr><td>Lawn care, landscaping, cleaning, pool or window cleaning with recurring routes</td><td>Jobber</td></tr>
<tr><td>General residential service crews (HVAC, plumbing, electrical, handyman), 3 to 15 techs</td><td>Jobber or ${A("/guides/housecall-pro-software-guide", "Housecall Pro")}; trial both</td></tr>
<tr><td>Call-driven trades (locksmith, garage door, appliance repair) with an office answering phones</td><td>${A("/guides/workiz-software-guide", "Workiz")}</td></tr>
<tr><td>Roofing, siding, exteriors, insurance claims</td><td>${A("/guides/jobnimbus-software-guide", "JobNimbus")} or ${A("/guides/acculynx-software-guide", "AccuLynx")}</td></tr>
<tr><td>Large HVAC or plumbing shop with a call center and memberships</td><td>${A("/guides/servicetitan-software-guide", "ServiceTitan")}</td></tr>
<tr><td>Under about 3 techs, any trade</td><td>A HighLevel CRM run for you, with FieldTask for the job side</td></tr>
</tbody>
</table>
<p>For a wider list, see ${A("/guides/jobber-alternatives", "Jobber alternatives")} and ${A("/guides/fieldtask-vs-jobber", "FieldTask vs Jobber")}.</p>

<h2>Is Jobber a good fit for you?</h2>
<p>Yes, if you have about 3 to 5 or more techs or crews, do residential service or recurring maintenance, and your biggest headache is scheduling, invoicing and getting paid. Run the trial with real jobs, pick the plan you'll use in month one, and stay month to month until you're sure.</p>
<p>Probably not yet, if you're solo or running one to three techs and most of your lost money is missed calls and quotes nobody chases. You'd be paying for two systems when one could cover it.</p>
<p>Either way, Jobber doesn't make your phone ring. See ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} for where one ends and the other begins.</p>

<h2>Where we fit</h2>
<p>${WHO} We build and run a CRM on HighLevel for home-service businesses: missed-call text-back, AI answering (a voice AI, or a texting AI for customers who'd rather not talk to one), estimate follow-up, Google review requests after every job, reminders, your website and your Google Business Profile. If you keep Jobber, we connect through Jobber's official integration, so clients stay in sync both ways. If you're small enough that Jobber is overkill, we can run the whole thing in one place. ${FIELDTASK} It costs {{PRICE:crm}}. See ${A("/integrations/jobber", "how we work with Jobber")}, ${A("/guides/gohighlevel-vs-jobber", "GoHighLevel vs Jobber")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is Jobber software?", "Jobber is field service management software for home-service businesses. It handles requests, quotes, scheduling, jobs, invoices and payments in one system, with a mobile app for techs and a customer portal called Client Hub. It was founded in 2011 and is based in Edmonton, Canada."],
      ["How much does Jobber cost in 2026?", "As listed on Jobber's pricing page on December 4, 2026, one-user plans showed $29, $99 and $149 a month billed annually for Core, Connect and Grow (with higher figures of $49, $139 and $199 also shown). Plus started at $399 a month billed annually for up to 5 users. Extra users were $29 a month each."],
      ["What Jobber add-ons cost extra?", "On Core, Connect and Grow, Marketing Suite and Receptionist were $99 a month each and Pipeline was $49 a month. Plus includes all three. Card processing was 2.9% + 30 cents online, 2.7% + 30 cents with Tap to Pay and 1% for bank payments."],
      ["Does Jobber have a free trial?", "Yes. Jobber's pricing page offered a 14-day free trial with full Plus features (paid add-ons excluded) and no credit card required."],
      ["Can I cancel Jobber any time?", "On the monthly, no-commitment option, yes: it ends at the close of the billing period. On a 1-year commitment you're billed to the end of the term, and annual prepaid plans are non-refundable. Only an admin can cancel."],
      ["Is Jobber good for a small business?", "It's built for small businesses, but a solo owner or a one- to three-tech shop may not use enough of it to justify the cost. It earns its keep best at about 3 to 5 or more techs or crews."],
      ["Does Jobber integrate with GoHighLevel?", "Yes. HighLevel has an official Jobber app with a two-way client sync of names, emails, phones, addresses, lead source and tags. Custom fields, notes and attachments don't sync."],
      ["Does Jobber send Google review requests?", "Yes, through its Marketing Suite, which can send automatic Google review requests after every job and draft AI replies. It's a $99 a month add-on below the Plus plan."],
    ],
  },

  // ---------------------------------------------------------------- 2. Workiz
  {
    slug: "workiz-software-guide",
    path: "/guides/workiz-software-guide",
    title: "Workiz Review and Pricing (2026): Plans and Add-ons",
    description: "Workiz pricing is quote-only. What each plan includes, the Genius add-ons, contract terms, integrations, and who Workiz fits by trade and crew size.",
    h1: "Workiz software: everything you need to know in 2026",
    lede: "Workiz is field service software built around the phone call, made for trades like locksmith, garage door, appliance repair, HVAC and plumbing. This guide explains how it works, what each plan includes, why you can't see a price, what the contract says and what costs extra. It finishes with who it fits, who it doesn't, and what to pick instead.",
    eyebrow: "Software guide", readMinutes: 15, article: { date: DATE },
    ctaTitle: "Is Workiz more than you need?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Workiz is field service software for call-driven home-service trades. It does scheduling, dispatch, estimates, invoices and payments, and its real difference is the phone side: its own phone system, an AI that answers calls and texts, and lead-source connections. All three plans are quote-only, the phone, AI answering and marketing tools are sold separately, and the standard terms run 12 months and renew automatically. With a few techs and an office answering calls all day, it's a strong fit. As a small crew, get the written quote first and compare it with running everything in one CRM.</p></div>

<p>What is Workiz? Workiz software is a field service management platform for home-service businesses, built by former locksmiths for trades where work arrives as a phone call: "I'm locked out," "the garage door won't open," "the fridge stopped cooling." It schedules and dispatches jobs, sends estimates and invoices, takes payments, and ties all of that to the phone line the call came in on. This guide covers how Workiz works, its features, Workiz pricing in 2026, the contract, integrations and who it's a good fit for.</p>
<p>For what owners say about it (the praise and the complaints), read our ${A("/guides/workiz-reviews", "Workiz reviews")}. This page is the complete explainer you'd want before you take the demo call.</p>

<h2>What is Workiz, and who's behind it?</h2>
<p>${WZ_ABOUT()} tells the founding story: in 2015 a couple of locksmith pros in San Diego, California, couldn't find software that fit their business, so they built their own. Workiz is still headquartered in San Diego and says it has about 150 employees. ${WZ_HOME()} says it's trusted by 120K+ home service pros in the US and Canada and works with businesses in over 50 industries.</p>
<p>That origin explains the product. Locksmiths live and die on answering the phone fast and getting a tech moving, so Workiz put the phone, the lead and the job in one place from the start. Jobber and Housecall Pro grew up around quotes and recurring visits; Workiz grew up around the inbound call.</p>

<h2>Who is Workiz built for?</h2>
<p>${WZ_IND()} features HVAC, plumbing, electrical, appliance repair, locksmith and garage doors, and also lists junk removal, carpet cleaning, air duct cleaning, alarm and security, chimney sweep, handyman, window cleaning, landscaping, lawn care, moving, roofing, pressure washing, painting, restoration and a few more. The best fits share three things:</p>
<ul>
<li><strong>Work comes in by phone,</strong> often urgent, often from people who will call the next company if nobody answers.</li>
<li><strong>Lots of short jobs a day,</strong> where dispatching the nearest free tech matters more than a beautiful quote.</li>
<li><strong>Paid lead sources</strong> like Google, Yelp, Thumbtack and Angi, where you want to know which one each job came from.</li>
</ul>
<p>Workiz for locksmiths, Workiz for garage door companies and Workiz for appliance repair are its home turf. HVAC and plumbing shops use it too, though flat-rate pricing and service plans (memberships) are only on the top plan, which matters for those trades (more below).</p>

<h2>How does Workiz work day to day?</h2>
<ol>
<li><strong>The call comes in</strong> on your Workiz number, and call flows decide which phones ring first. If nobody picks up, or you're closed, Genius Answering (Workiz's AI) can answer. ${WZ_PHONE()} says every call is recorded, summarized and searchable.</li>
<li><strong>It becomes a lead or a job,</strong> next to leads from Thumbtack, Yelp, Angi and Reserve with Google, tagged by source.</li>
<li><strong>You schedule and dispatch</strong> by dragging the job onto a tech's calendar, or with Genius Scheduling (Pro and up).</li>
<li><strong>The tech heads out.</strong> The customer gets an "on my way" message, and call masking keeps both numbers private.</li>
<li><strong>The tech estimates and does the work,</strong> presenting good-better-best options on site, as ${WZ_HOME()} describes.</li>
<li><strong>Invoice and payment</strong> through Workiz Pay: card, tap to pay, deposits or consumer financing.</li>
<li><strong>Follow-up.</strong> With Genius Marketing, email and text campaigns go out to win repeat work.</li>
</ol>
<p>The whole design assumes speed: the faster a call becomes a booked job, the more calls you keep.</p>

<h2>What are Workiz's main features?</h2>
<p>It helps to split Workiz into the core platform and the "Genius" add-ons, because that's how the pricing works.</p>
<p><strong>Core platform</strong> (all plans, per ${WZ_PRICE()}): unlimited jobs, estimates, invoices and clients; a local number; recurring jobs; online booking; a client portal; a price book; built-in reports; custom fields; lead tracking; subcontractor management; service areas; fleet and team location tracking; QuickBooks sync; an SEO report tool; and the mobile app.</p>
<p><strong>Pro adds:</strong> multi-location management, roles and permissions, Genius Scheduling, performance pay for techs, "On my way Plus" and custom reports.</p>
<p><strong>Ultimate adds:</strong> flat rate pricing, multi-day jobs, sales proposals, checklists, inventory, purchase orders, equipment tracking, service plans, tasks, custom documents, franchise management, the Zapier integration and the open API.</p>
<p><strong>The Genius add-ons</strong> (listed as "sold separately"):</p>
<ul>
<li><strong>Genius Phone:</strong> the business phone system with call recording and summaries, call tags, smart call flows, two-way texting, call masking, ad tracking and 10DLC text registration.</li>
<li><strong>Genius Answering:</strong> ${WZ_ANS()} says it answers calls, texts, emails, lead sources and website forms 24/7, books, reschedules or cancels jobs, live-transfers calls during business hours, handles simultaneous calls and speaks English, Spanish or French.</li>
<li><strong>Genius Marketing:</strong> ${WZ_MKT()} describes email and text campaigns to win back past clients and lost leads, trade templates, an AI writer and a reputation manager for Google reviews.</li>
</ul>

<h2>How much does Workiz cost in 2026?</h2>
<p>Workiz doesn't publish prices. As listed on ${WZ_PRICE()} on December 4, 2026, all three plans showed "Request pricing," which sends you to book a demo. Here's what the page did show:</p>
<table>
<thead><tr><th>Plan</th><th>Price</th><th>Built for (per Workiz)</th><th>Automations</th><th>Stand-out features</th></tr></thead>
<tbody>
<tr><td>Standard</td><td>Request pricing</td><td>Growing teams</td><td>5</td><td>Scheduling, estimates, invoices, payments, online booking, price book, QuickBooks sync, mobile app</td></tr>
<tr><td>Pro</td><td>Request pricing</td><td>Mid-size teams</td><td>10</td><td>Adds Genius Scheduling, roles and permissions, performance pay, custom reports, multi-location</td></tr>
<tr><td>Ultimate</td><td>Request pricing</td><td>Multi-location teams and franchises</td><td>30</td><td>Adds flat rate, service plans, inventory, checklists, purchase orders, Zapier and open API</td></tr>
</tbody>
</table>
<p>Other pricing facts from the same page: a 7-day free trial with no credit card, annual plans described as saving "$400+," a footnote that prices exclude sales tax, and a promotion of 90% off your first 3 months for new accounts that subscribe by December 24, 2026. The promo applies to the Workiz plan, not to add-ons. The page doesn't list user counts per plan.</p>
<p>What did Workiz cost when it showed prices? ${PSAAS_WZ()}, logged Workiz briefly listing Kickstart at $225, Standard at $275 and Pro at $325 a month in spring 2026 before hiding them again. Those are not Workiz's published prices today; treat them as a rough idea of the range and get your own written quote.</p>

<h2>Add-ons and costs to ask about</h2>
<ul>
<li><strong>Genius Phone, Genius Answering and Genius Marketing</strong> are each marked "sold separately," with no prices shown. The pricing page's comparison table also checks their features under every plan, so ask plainly which ones are in your quote.</li>
<li><strong>Card readers</strong> are sold separately, per the pricing page footnote.</li>
<li><strong>Payment processing rates</strong> for Workiz Pay weren't listed on the pages we read. Ask for them in writing.</li>
<li><strong>Extra users.</strong> No per-user price was shown. Ask what each added tech or office seat costs, and whether there's a minimum.</li>
<li><strong>The promo.</strong> 90% off three months is real money, but it doesn't touch add-ons, and month four is the price you'll live with.</li>
</ul>
<p>Ask for one written quote showing the plan, users, every add-on, processing rates, billing cycle and contract term, and compare the twelve-month total.</p>

<h2>Does Workiz have a contract?</h2>
<p>Read this part before you sign. ${WZ_TERMS()} (version 1.9, last updated November 2, 2026) say:</p>
<ul>
<li><strong>12-month term.</strong> Unless your Sales Order says otherwise, the agreement runs 12 months and then renews automatically for successive 12-month periods (section 18.1).</li>
<li><strong>30 days' written notice</strong> before the end of the term to stop it renewing.</li>
<li><strong>Cancelling early</strong> means emailing support@workiz.com; termination takes effect at the end of the current term, prepaid fees aren't refunded and amounts due for the term stay due (section 18.4).</li>
<li><strong>Fees are non-refundable</strong> (sections 13.1 and 13.5).</li>
<li><strong>Price increases</strong> of up to 10% a year, with at least 30 days' notice (section 13.2).</li>
<li><strong>Downgrades</strong> on standard packages are only allowed on a monthly billing cycle (section 13.3).</li>
<li><strong>Your data.</strong> You're responsible for backing up your own content, and after termination Workiz may permanently delete it (sections 4 and 19). Export before you leave.</li>
</ul>
<p>Your Sales Order can set different terms, which is exactly why you want it in writing. If you're unsure you'll stay, ask for a monthly billing cycle and a short initial term. Contract complaints are one of the themes on our ${A("/guides/workiz-reviews", "Workiz reviews")} page.</p>

<h2>What does Workiz integrate with?</h2>
<p>${WZ_INT()} groups them like this:</p>
<ul>
<li><strong>Lead sources:</strong> Reserve with Google, Yelp, Thumbtack, Angi Leads.</li>
<li><strong>Accounting:</strong> QuickBooks Online.</li>
<li><strong>Financing:</strong> Sunbit and Wisetack.</li>
<li><strong>Marketing:</strong> Mailchimp, NiceJob, SearchKings.</li>
<li><strong>Field and other:</strong> Google Calendar, CompanyCam, Linxup fleet tracking, JB Warranties, Dispatch.me for OEM jobs, Nexa and AnswerConnect answering services, and UHS Hardware for locksmith supplies.</li>
<li><strong>Automation:</strong> Zapier.</li>
</ul>
<p>The catch for anything custom: ${WZ_PRICE()} lists the Zapier integration and the open API on Ultimate only. ${ZAP_WZ()} shows five triggers (new job, job status change, job done, new lead, lead status change) and two actions (create job, create lead). ${MAKE_WZ()} is community-developed rather than built by Make, offers 14 modules (create, get, search and update jobs and leads, assign users, watch new jobs and leads), and connects with a Workiz API token and secret. If you need Workiz to talk to a CRM, confirm your plan includes Zapier or API access before you count on it.</p>

<h2>The Workiz mobile app</h2>
<p>The mobile app is on every plan. Techs see their jobs, send "on my way" messages, reach customers through masked numbers, present estimates, invoice and take payment. Fleet and team location tracking are on every plan too, so the office can send the closest tech when an urgent call comes in. That's the point of the whole system.</p>

<h2>Setting up Workiz, or switching to it</h2>
<ol>
<li><strong>Use the 7-day trial on purpose.</strong> Route real calls through it, book real jobs, invoice them.</li>
<li><strong>Sort out phone numbers early.</strong> If your main number moves onto Genius Phone, ask in writing how you'd move it back out if you leave. The terms we read don't spell that out.</li>
<li><strong>Set up lead sources</strong> so every job is tagged with where it came from.</li>
<li><strong>Load your price book,</strong> and decide whether you need flat rate (Ultimate only).</li>
<li><strong>Write your call flows:</strong> hours, who rings first, when the AI answers.</li>
<li><strong>Pick the plan last,</strong> after the trial shows what you actually used.</li>
</ol>

<h2>What Workiz does well</h2>
<ul>
<li><strong>Phone and jobs in one place.</strong> Recorded, summarized calls tied to the lead and the job are genuinely useful for a busy office.</li>
<li><strong>Lead-source tracking</strong> for shops spending on Thumbtack, Yelp, Angi or Google.</li>
<li><strong>Built for fast dispatch,</strong> with location tracking and AI scheduling for same-day work.</li>
<li><strong>An AI answering option built in,</strong> in three languages, that can book jobs.</li>
<li><strong>Unlimited jobs, estimates, invoices and clients</strong> on every plan.</li>
</ul>

<h2>Where Workiz falls short</h2>
<ul>
<li><strong>No public prices.</strong> You can't compare without a sales call, and the useful parts (phone, AI answering, marketing) are add-ons.</li>
<li><strong>Annual terms by default.</strong> A 12-month term that auto-renews, 30 days' notice, non-refundable fees and up to 10% yearly increases is a lot of commitment for a small shop.</li>
<li><strong>Key features sit on the top plan.</strong> Flat rate, service plans, checklists, inventory, Zapier and the API are Ultimate only. An HVAC or plumbing shop selling maintenance plans may be pushed to the top tier.</li>
<li><strong>Short trial.</strong> Seven days isn't long to test a phone system and a dispatch board.</li>
<li><strong>Built for the job and the call,</strong> not for long sales cycles or multi-week estimate follow-up.</li>
</ul>

<h2>Workiz's Genius tools vs a CRM: where they overlap</h2>
<p>Workiz has moved well into marketing, so it's worth being straight about the overlap. Genius Answering covers calls and messages 24/7. Genius Marketing runs email and text campaigns. ${WZ_REP()} describes alerts for new reviews, AI-drafted replies you post in one click, and a "Review Nudge" playbook that reminds clients to leave a review.</p>
<p>If you're buying those add-ons, they may cover you. The fair differences:</p>
<ul>
<li><strong>Add-on prices aren't published,</strong> so compare a real quote, not a feature list.</li>
<li><strong>Software vs someone running it.</strong> Campaigns and review asks only work if someone writes them well and keeps them going.</li>
<li><strong>Stock vs personal asks.</strong> A generic review reminder gets ignored more than a short, personal text that sounds like you. One HVAC client of ours got 30 Google reviews in 25 days on a newly verified profile, from a list of fewer than 100 past customers (${A("/results/cooling-comfort-google-reviews", "the Cooling Comfort story")}).</li>
<li><strong>Getting found.</strong> Workiz includes an SEO report tool, but managing your Google Business Profile and website is a different job.</li>
</ul>
<p>Workiz runs the calls and jobs you already have. For sales, marketing and automations, HighLevel (GoHighLevel) next to it is a relaxed, sensible add, and that's the part we set up and run.</p>

<h2>Is Workiz good for a small business? Fit by crew size</h2>
<table>
<thead><tr><th>Your business</th><th>Does Workiz make sense?</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Usually not. A 12-month term plus phone and AI add-ons is a lot for one truck. A CRM with missed-call text-back or AI answering covers the phone side; FieldTask covers jobs and invoices.</td></tr>
<tr><td>1 to 3 techs</td><td>Only if you're truly call-heavy and someone works the phones all day. Otherwise one CRM with FieldTask is simpler.</td></tr>
<tr><td>3 to 5 techs, office person on phones</td><td>Worth a demo. This is where the phone-plus-dispatch design starts paying for itself.</td></tr>
<tr><td>5 to 20 techs, dispatcher, paid lead sources</td><td>Workiz's sweet spot. Keep it and put a CRM behind it for follow-up, reviews and campaigns.</td></tr>
<tr><td>Multi-location or franchise</td><td>Ultimate is built for this, with franchise management. Compare against ServiceTitan if you're large.</td></tr>
</tbody>
</table>

<h2>Workiz or another platform? Picks by situation</h2>
<table>
<thead><tr><th>Your situation</th><th>What we'd look at first</th></tr></thead>
<tbody>
<tr><td>Locksmith, garage door, appliance repair: urgent calls, quick jobs</td><td>Workiz</td></tr>
<tr><td>Recurring residential routes (lawn, cleaning, pools)</td><td>${A("/guides/jobber-software-guide", "Jobber")}</td></tr>
<tr><td>General residential service crews wanting simple, published pricing</td><td>Jobber or ${A("/guides/housecall-pro-software-guide", "Housecall Pro")}</td></tr>
<tr><td>Large HVAC or plumbing with a call center and memberships at scale</td><td>${A("/guides/servicetitan-software-guide", "ServiceTitan")}</td></tr>
<tr><td>Roofing and exteriors with insurance work</td><td>${A("/guides/jobnimbus-software-guide", "JobNimbus")} or ${A("/guides/acculynx-software-guide", "AccuLynx")}</td></tr>
<tr><td>Under about 3 techs, any trade</td><td>A HighLevel CRM run for you, with FieldTask for the job side</td></tr>
</tbody>
</table>
<p>For HVAC-specific choices, see ${A("/guides/hvac-software-reviews", "HVAC software reviews")}; for garage doors, ${A("/guides/garage-door-software-reviews", "garage door software reviews")}; for locksmiths, ${A("/guides/locksmith-software-reviews", "locksmith software reviews")}.</p>

<h2>Is Workiz a good fit for you?</h2>
<p>Yes, if you run about 3 to 5 or more techs in a call-driven trade, someone answers the phone all day, you pay for leads from several sources, and you want the call, the job and the invoice tied together. Get a written quote with every add-on, ask for monthly billing or a short first term, and use the 7-day trial with real calls.</p>
<p>Probably not yet, if you're a solo tech or a crew of one to three. Between a 12-month term, add-ons and top-plan features, you could pay for a big system plus a separate marketing tool. One CRM that answers calls, books jobs, follows up and asks for reviews, with a light job add-on, usually fits better.</p>
<p>Either way, Workiz helps you keep the calls you get. Getting more of them is a separate job.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't sell Workiz and won't ask you to drop it. We build and run a CRM on HighLevel: missed-call text-back, AI answering (voice, or a texting AI for customers who'd rather not talk to an AI), estimate follow-up, Google review requests after every job, reminders, websites and Google Business Profile management. If you keep Workiz, we connect through Zapier or Make, and we check first what your Workiz plan allows, since Zapier and the API are listed on Ultimate. If you're small enough that Workiz is more than you need, we can run everything in one place. ${FIELDTASK} It costs {{PRICE:crm}}. See ${A("/integrations/workiz", "how we work with Workiz")}, ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is Workiz?", "Workiz is field service management software for home-service businesses, founded in 2015 in San Diego by locksmiths. It handles scheduling, dispatch, estimates, invoices and payments, and adds its own phone system, AI answering and marketing tools as separately sold add-ons."],
      ["How much does Workiz cost in 2026?", "Workiz doesn't publish prices. On December 4, 2026, its pricing page showed \"Request pricing\" for Standard, Pro and Ultimate, with Genius Phone, Genius Answering and Genius Marketing sold separately. Ask for a written quote with every add-on."],
      ["Does Workiz have a free trial?", "Yes. Workiz's pricing page listed a 7-day free trial with no credit card required. It also showed 90% off the first 3 months on the plan (not add-ons) for new accounts subscribing by December 24, 2026."],
      ["Does Workiz have a contract?", "Its Terms and Conditions (updated November 2, 2026) set a 12-month term that renews automatically unless your Sales Order says otherwise. You need to give written notice at least 30 days before the term ends, and fees are non-refundable."],
      ["Is Workiz good for locksmiths and garage door companies?", "Yes, those are core trades for Workiz. Its phone system, call recording, lead-source tracking and fast dispatch suit urgent, call-driven work with lots of short jobs."],
      ["Does Workiz have AI answering?", "Yes. Genius Answering answers calls, texts, emails and web forms 24/7, can book or reschedule jobs, transfers calls during business hours and speaks English, Spanish or French. It's sold separately."],
      ["Does Workiz work with Zapier or GoHighLevel?", "Workiz has a Zapier integration with five triggers and two actions, and a community-built Make app. Its pricing page lists Zapier and the open API on the Ultimate plan, so check your plan before connecting a CRM like HighLevel."],
      ["Is Workiz good for a small business?", "It's built for small to mid-size shops, but a solo owner or a crew of one to three may be paying for more than they use, especially with a 12-month term and paid add-ons. It fits best at about 3 to 5 or more techs with steady inbound calls."],
    ],
  },
];
