// "<trade> software reviews" guides, eighth batch (added 2026-12-01 from Google Search Console: "hvac software reviews",
// "plumbing software reviews" and similar queries had big impressions and 0 clicks, so we cover the smaller trades too).
// Intent: an owner is shopping for SOFTWARE to run or grow the business and wants honest reviews of the options. It is
// NOT "software for managing reviews". Theme of every page: field service / trade software (runs the jobs you have) vs a
// CRM with automations (gets you more jobs), split by crew size, written around each trade's own jobs and seasons.
//
// Queries targeted (one guide each):
// 1. chimney-sweep-software-reviews: chimney sweep software reviews, chimney sweep software, chimney business software.
// 2. septic-service-software-reviews: septic software reviews, septic pumping software, septic business software.
// 3. gutter-company-software-reviews: gutter company software reviews, gutter cleaning software, gutter business software.
// 4. insulation-contractor-software-reviews: insulation contractor software reviews, insulation estimating software.
// 5. restoration-company-software-reviews: restoration software reviews, water damage restoration software.
// 6. irrigation-company-software-reviews: irrigation software reviews, sprinkler / irrigation business software.
//
// Sources read 2026-12-01: Jobber pricing page and its chimney sweep, septic, irrigation and Marketing Tools pages;
// Housecall Pro pricing page and its gutter page (its chimney page and Workiz's and ServiceTitan's chimney pages were
// checked to exist); ServiceTitan pricing and irrigation pages; Service Fusion pricing page; HighLevel pricing page;
// ServiceCore septic page; Tank Track home page; PumpDocket home page; Albi (Albiware) home page (no prices shown);
// Encircle home and pricing pages; Cotality DASH page; Verisk Xactimate page; Builder Prime
// insulation page; Projul insulation page; EPA "How to Care for Your Septic System"; CSIA homeowner resources;
// Trustpilot pages for Jobber (4.1, 236 reviews) and Housecall Pro (2.9, 714 reviews). G2, Capterra and Software Advice
// were not read, so no ratings from them are quoted. No Reddit claims are made. Left out because they could not be
// verified on official sites: Workiz pricing, ServiceCore and DASH pricing, Albi pricing, gutter-specific and
// irrigation-specific niche tools (QuoteIQ, Smart Service and others seen only in roundups), and any chimney-only software.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
// Fact-check pass 2026-12-01: vendor pages re-read (Jobber, HCP, ServiceTitan pricing; Trustpilot; Tank Track; PumpDocket;
// Albi; DASH; Encircle; Builder Prime; Projul; EPA; CSIA; Jobber/HCP/ServiceTitan trade pages). ServiceCore's page would
// not render for us, so only features its site states in search snippets are kept (tank records, auto pump-out reminders,
// QuickBooks Online sync). FieldTask features per https://fieldtask.io/features; no FieldTask price, no negative claims.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Field service software (read 2026-12-01)
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const JOBBER_CHIMNEY = (t = "Jobber's chimney sweep page") => A("https://getjobber.com/industries/chimney-sweep-software/", t);
const JOBBER_SEPTIC = (t = "Jobber's septic page") => A("https://www.getjobber.com/industries/septic-business-software/", t);
const JOBBER_IRR = (t = "Jobber's irrigation page") => A("https://www.getjobber.com/industries/irrigation-service-software/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_CHIMNEY = (t = "Housecall Pro") => A("https://www.housecallpro.com/industries/chimney-sweep-service-software/", t);
const HCP_GUTTER = (t = "Housecall Pro's gutter page") => A("https://www.housecallpro.com/industries/gutter-business-software/", t);
const ST = (t = "ServiceTitan's pricing page") => A("https://www.servicetitan.com/pricing", t);
const ST_CHIMNEY = (t = "ServiceTitan") => A("https://www.servicetitan.com/industries/chimney-sweep-software", t);
const ST_IRR = (t = "ServiceTitan's irrigation page") => A("https://www.servicetitan.com/industries/irrigation-business-software", t);
const WORKIZ_CHIMNEY = (t = "Workiz") => A("https://www.workiz.com/industries/chimney-sweep/", t);
const SF = (t = "Service Fusion's pricing page") => A("https://www.servicefusion.com/pricing", t);
const HL = (t = "HighLevel's pricing page") => A("https://www.gohighlevel.com/pricing", t);

// Trade-specific software (read 2026-12-01)
const SERVICECORE = (t = "ServiceCore") => A("https://servicecore.com/septic-business-software/", t);
const TANKTRACK = (t = "Tank Track") => A("https://tank-track.com/", t);
const PUMPDOCKET = (t = "PumpDocket") => A("https://www.pumpdocket.com/", t);
const ALBI = (t = "Albi") => A("https://www.albiware.com/", t);
const ENCIRCLE = (t = "Encircle") => A("https://www.getencircle.com/", t);
const ENCIRCLE_PRICE = (t = "Encircle's pricing page") => A("https://www.getencircle.com/pricing/", t);
const DASH = (t = "DASH from Cotality") => A("https://www.cotality.com/products/dash", t);
const XACT = (t = "Xactimate") => A("https://www.verisk.com/products/xactimate/", t);
const BUILDERPRIME = (t = "Builder Prime") => A("https://www.builderprime.com/industries/insulation", t);
const PROJUL = (t = "Projul") => A("https://projul.com/industries/insulation-contractor/", t);

// Background sources
const EPA_SEPTIC = (t = "the EPA") => A("https://www.epa.gov/septic/how-care-your-septic-system", t);
const CSIA = (t = "the Chimney Safety Institute of America") => A("https://www.csia.org/homeowner-resources", t);
const TP = (domain, t) => A(`https://www.trustpilot.com/review/${domain}`, t);

export const guidesSw8 = [
  // ---------------------------------------------------------------- 1. Chimney sweeps
  {
    slug: "chimney-sweep-software-reviews",
    path: "/guides/chimney-sweep-software-reviews",
    title: "Chimney Sweep Software Reviews: Jobber, HCP & More (2026)",
    description: "Chimney sweep software reviews: Jobber, Housecall Pro, ServiceTitan and Service Fusion compared for sweeps, plus what none of them do about the fall rush.",
    h1: "Chimney sweep software reviews: what fits a sweep business, and what it won't fix",
    lede: "Most chimney sweeps run on general field service software: Jobber or Housecall Pro for small outfits, Service Fusion or ServiceTitan for bigger ones. All of them handle the booking, the inspection notes and the invoice well. None of them answers the phone for you in October or fills your calendar in June, and that's the part that decides a sweep's year.",
    eyebrow: "Chimney sweep software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a fuller summer and fewer missed fall calls?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a one- or two-truck sweep business can run fine on Jobber or Housecall Pro, or skip field service software entirely and use a CRM with simple job tools. A sweep company with 5 or more techs and an office should buy real field service software and keep it. Either way, the money in chimney work comes from two things software rarely does on its own: catching every call in the fall rush, and getting last year's customers to book their annual inspection before the rush starts.</p></div>

<p>We searched for chimney sweep software reviews the way an owner would and found mostly vendor pages. ${JOBBER_CHIMNEY("Jobber")}, ${HCP_CHIMNEY()}, ${ST_CHIMNEY()}, ${A("https://www.servicefusion.com/chimney-sweep-business-software", "Service Fusion")} and ${WORKIZ_CHIMNEY()} all have a chimney sweep page. We didn't find a chimney-only product with a real track record, so this page reviews the general tools sweeps actually use, through the lens of a sweep's year: slow summer, slammed fall, steady winter repairs.</p>

<h2>What software do chimney sweeps use?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Owner-operators and crews up to about 5</td><td>Easy to learn, quotes with add-on options, helpful support</td><td>Price climbs with each tier and user; marketing tools are only included on the top plan, otherwise a paid add-on</td><td>Four tiers priced by users, extra users $29 a month as listed in December 2026 (${JOBBER()})</td></tr>
<tr><td>Housecall Pro</td><td>Small to mid-size sweep companies</td><td>Calendar, card payments in the field, review tools on every plan</td><td>Billing after cancelling, slow support, cluttered screens</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>Service Fusion</td><td>Growing companies adding office staff</td><td>Unlimited users on every plan</td><td>Thin public reviews, so ask for references</td><td>Flat monthly tiers (${SF()})</td></tr>
<tr><td>ServiceTitan</td><td>Large hearth and chimney companies with a call center</td><td>Reporting, price book, memberships</td><td>Cost, setup work, quote-only pricing</td><td>Quote only (${ST()})</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Winning more jobs: calls, follow-up, reviews, reminders</td><td>Automation, unlimited users</td><td>Learning curve; most owners have someone set it up</td><td>Flat plans plus usage for texts and calls (${HL()})</td></tr>
</tbody>
</table>

<h2>What do chimney sweeps get from Jobber?</h2>
<p>${JOBBER_CHIMNEY()} is one of the more specific ones. It shows quotes where the homeowner can tick optional add-ons such as an annual fireplace inspection or a chimney cap, photos of the chimney saved to the client file so the tech knows what he's walking into, custom checklists for each chimney service, and a feedback survey after the job. What it doesn't describe is an inspection report built for chimneys or an automatic "your annual inspection is due" reminder, so ask about both on the demo.</p>
<p>Price is the usual sticking point. ${JOBBER()} listed Core at $49 a month for one user, Connect at $139, Grow at $199 and Plus at $499 with 5 users included in December 2026 (month to month, cheaper with a yearly commitment), plus $29 for each added user. Automated client reminders and QuickBooks Online sync start at Connect. Jobber's Marketing Suite and its AI Receptionist are included on Plus and sold as paid add-ons on the lower plans. On ${TP("getjobber.com", "Trustpilot")} Jobber scored 4.1 from 236 reviews in December 2026; people praise the support team and ease of use and complain about rising prices, tools locked in higher tiers and moving old records in. Our ${A("/guides/jobber-reviews", "full Jobber review")} goes deeper.</p>

<h2>Is Housecall Pro good for a chimney business?</h2>
<p>It's a solid fit for a sweep company with a few trucks. ${HCP()} listed Basic at $79 a month (1 user), Essentials at $189 (5 users) and Max at $329 (8 users, $35 per extra) in December 2026, with discounts for paying yearly. Review requests and online booking are on every plan. Routes and job checklists start at Essentials. Recurring service plans, which is how you'd sell an annual sweep-and-inspect agreement, are on Max.</p>
<p>${TP("housecallpro.com", "Trustpilot")} showed 2.9 from 714 reviews in December 2026. The scheduling and the all-in-one app get praise. The complaints are mostly about the company: charges after cancelling, slow refunds, missed onboarding calls and long waits for support. If you sign up, put your cancellation request in writing and keep the email.</p>

<h2>Is ServiceTitan overkill for a chimney sweep?</h2>
<p>For most sweeps, yes. ${ST_CHIMNEY()} markets to chimney companies, and its ${ST("pricing page")} listed packages (Core, Demand AI, Field AI and MAX) with no prices in December 2026, only a quote. It earns its cost when you have CSRs booking calls all day, a dispatcher and a big hearth sales side. A three-truck sweep would be paying for a call center it doesn't have.</p>

<h2>What should a chimney sweep ask on a software demo?</h2>
<p>Sales demos show the calendar and the invoice. A sweep needs to see a few other things before signing:</p>
<ul>
<li><strong>Annual reminders.</strong> Can it flag every customer whose last inspection was 11 months ago and text them, without you building a report by hand each month?</li>
<li><strong>Inspection write-ups.</strong> Can a tech attach photos from the flue camera and send the homeowner a clean summary with the repair quote in it?</li>
<li><strong>Multi-day jobs.</strong> Relining, rebuilds and crown repairs take more than one visit and sometimes wait on parts. Check how it handles a job split over several days and crews.</li>
<li><strong>Agreements.</strong> If you sell yearly sweep-and-inspect plans, find out which tier includes them. Our ${A("/guides/how-to-sell-maintenance-plans", "guide to selling maintenance plans")} covers how to price one.</li>
<li><strong>Leaving.</strong> Ask how you export customers and job history if you cancel, and get the cancellation terms in writing.</li>
</ul>

<h2>What chimney sweep software reviews leave out: the fall rush</h2>
<p>Chimney work is seasonal in a way most trades aren't. The first cold week of fall, everyone who skipped their inspection calls at once. Your techs are on roofs, the office line rings out, and the homeowner calls the next sweep on Google. In June the same phone barely rings.</p>
<p>${CSIA()} points homeowners to the NFPA 211 standard, which says chimneys, fireplaces and vents should be inspected at least once a year. That's a gift to a sweep business: every customer you served last year has a reason to book again. Scheduling software stores that list. It doesn't, by itself, work it. The sweeps with full calendars text and email last year's customers in summer, offer the slow-season dates first, and save the October slots for new calls.</p>

<h2>Does a small chimney sweep company need field service software?</h2>
<table>
<thead><tr><th>Your business</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo sweep or 1 to 3 techs</td><td>A CRM that answers calls, books inspections and sends reminders, with light job tools added if needed</td><td>Your bottleneck is calls and the summer gap, not dispatch. You can see three trucks on one calendar.</td></tr>
<tr><td>5 to 10+ techs, an office, masonry and relining crews</td><td>Jobber, Housecall Pro or Service Fusion (ServiceTitan if you're large) plus a CRM behind it</td><td>Multi-day relining jobs, crews and parts need real scheduling. The CRM keeps new and returning customers coming.</td></tr>
</tbody>
</table>
<p>For the small sweep who still wants job tools, there's a lighter path. ${A("https://fieldtask.io/features", "FieldTask")} is an add-on that runs inside HighLevel and covers ${A("/features/dispatch-scheduling-and-routes", "scheduling, dispatch and routes")}, ${A("/features/work-orders-and-job-photos", "work orders with customer history, job photos and signatures")}, time tracking and invoices from finished jobs, all synced to the CRM. One login instead of two. If you outgrow it, Jobber is still there.</p>

<h2>What doesn't chimney sweep software do?</h2>
<ul>
<li><strong>Pick up during the rush.</strong> A missed call in October is a lost inspection, and often the cleaning and the cap repair that would have followed.</li>
<li><strong>Fill the summer.</strong> Reminder campaigns to past customers need to be written, timed and sent. Most tools leave that to you or sell it as a top-tier extra.</li>
<li><strong>Win the Google search.</strong> Homeowners search "chimney sweep near me" and pick from the map. Reviews and a well-run Google Business Profile decide who they call. See our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software guide")} for how the two kinds of software split the work.</li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and our CRM runs on HighLevel. For a sweep company we'd set up missed-call text-back and AI answering for the fall rush, a summer "book your annual inspection" campaign to last year's customers, quote follow-up for relining and masonry jobs, and a Google review request after every visit. The CRM is {{PRICE:crm}}. Already on Jobber? Keep it; we connect to it as an official integration, and to Housecall Pro on its plan that allows integrations. Want to hear the AI answer a call? Dial our demo line, {{DEMO}}. Or call (332) 333-1008 and talk to an owner.</p>
`,
    faq: [
      ["What is the best software for a chimney sweep business?", "For a small sweep company, Jobber or Housecall Pro covers booking, quotes, checklists and invoices. Larger companies with an office look at Service Fusion or ServiceTitan. If you're 1 to 3 techs, a CRM that answers calls and sends annual reminders may help more than job software."],
      ["Is there software made only for chimney sweeps?", "We didn't find a chimney-only product with a real public track record. Jobber, Housecall Pro, ServiceTitan, Service Fusion and Workiz all publish chimney sweep pages, and those general tools are what most sweeps use."],
      ["How much does Jobber cost for a chimney sweep?", "Jobber's pricing page listed Core at $49 a month for one user, Connect at $139, Grow at $199 and Plus at $499 with five users in December 2026, month to month, with $29 for each added user. Yearly commitments cost less."],
      ["How do chimney sweeps get more customers in summer?", "Contact last year's customers before fall. Homeowners are told to inspect chimneys once a year, so a summer text or email offering early dates fills slow weeks and frees fall slots for new calls."],
      ["Do chimney sweeps need ServiceTitan?", "Usually not. ServiceTitan is quote-only and built for companies with call takers and dispatchers. A sweep business with a few trucks pays for a lot it won't use."],
      ["Can software answer my phone during the fall rush?", "Field service software mostly doesn't, unless you buy an answering add-on. A missed-call text-back or AI answering setup replies to callers while your techs are on roofs."],
    ],
  },

  // ---------------------------------------------------------------- 2. Septic
  {
    slug: "septic-service-software-reviews",
    path: "/guides/septic-service-software-reviews",
    title: "Septic Service Software Reviews: ServiceCore, Tank Track",
    description: "Septic service software reviews: ServiceCore, Tank Track, PumpDocket and Jobber for pumping companies. Tank records, pump reports, pricing and who fits.",
    h1: "Septic service software reviews: pumping software vs general job software",
    lede: "For a septic company, the honest answer is that septic-built software usually wins: ServiceCore, Tank Track and PumpDocket keep tank records, pump-out reminders and disposal paperwork in one place, which Jobber-style tools aren't built around. What none of them does well is win you the emergency call at 7 p.m. or the realtor's inspection job, and that's where a CRM earns its place.",
    eyebrow: "Septic software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every backup and home-sale call answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you pump tanks and have to log gallons, disposal sites and county or state reports, look at septic-specific software first (ServiceCore, Tank Track, PumpDocket). General tools like Jobber work for septic repair and install outfits with lighter paperwork. Whatever you pick, it organizes the trucks. It doesn't answer the phone when a homeowner's drains back up, and it doesn't get you reviews on Google.</p></div>

<p>Septic service software reviews are scarce compared with HVAC or plumbing, so we went to the vendors' own pages in December 2026 and compared what each one says it does. Septic is different from most home services in three ways that shape the software choice: you price and plan by the truck, not the tech; every job leaves a paper trail about where the waste went; and the same customer comes back every few years. ${EPA_SEPTIC("The EPA")} says household tanks are typically pumped every three to five years, which means your customer list is your future schedule.</p>

<h2>What septic software do pumping companies compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What it's built around</th><th>Things to check</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>ServiceCore</td><td>Septic pumping and service companies</td><td>Tank records, automatic pump-out reminders, QuickBooks Online sync</td><td>No prices shown; it books demos</td><td>Ask on a demo</td></tr>
<tr><td>Tank Track</td><td>Septic, grease trap and portable toilet companies</td><td>Service-due reminders, waste manifest reports, checklists, invoicing</td><td>Routing isn't listed as a headline feature</td><td>Per truck: $180 a month for the first, $150 for each added truck, listed in December 2026 (${TANKTRACK("Tank Track's site")})</td></tr>
<tr><td>PumpDocket</td><td>Pumpers who want dispatch plus compliance paperwork</td><td>Trip tickets, regulatory profiles by state, recurring jobs</td><td>A newer name; ask for references and which plan includes compliance trip tickets</td><td>Unlimited users on every plan, no per-user fees, first month free, as listed in December 2026 (${PUMPDOCKET("PumpDocket's site")})</td></tr>
<tr><td>Jobber</td><td>Septic repair and install companies, small pumping outfits</td><td>Recurring jobs, routing by drive time, quotes with add-ons</td><td>No manifest or disposal reports described</td><td>Tiers by users (${JOBBER()})</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Getting the call and the review</td><td>Missed-call text-back, AI answering, review requests, campaigns</td><td>Not job software; usually set up for you</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>ServiceCore: what pumpers get</h2>
<p>${SERVICECORE()} reads like it was written by someone who has dug for a lid. Its septic pages describe a record for each tank with details like where the access is, digging requirements, hose length, risers, how much was pumped and when the next cleaning is due. When a tank comes due, a pump-out reminder goes out on its own, and the software syncs with QuickBooks Online. We didn't see prices, and we found too few independent reviews to summarize, so ask for a reference customer near your size and ask to see the pump report your county or state requires filled out live.</p>

<h2>Tank Track: what pumpers get</h2>
<p>${TANKTRACK()} covers septic, grease trap and portable toilet companies. Its site lists automatic service-due reminders by text and email, customer records with equipment history, checklists for pumping, inspections and repairs, and waste manifest reports that show where waste was pumped, how much and where it went. Pricing on its home page in December 2026 was per truck ($180 a month for the first truck, $150 for each one after, 10% off yearly) with unlimited users and tanks, free setup and no contract. Per-truck pricing is easy to plan around: adding an office person costs nothing.</p>

<h2>PumpDocket: what pumpers get</h2>
<p>${PUMPDOCKET()} pitches itself as "software for pumpers, not plumbers." It dispatches jobs to routes, closes them out from any phone, generates trip tickets backed by state regulatory profiles, auto-fills recurring jobs and invoices the same day. Every plan includes unlimited users with no per-user fees, and the first month was free in December 2026. It was also running an intro discount when we looked; ask what the price becomes after it ends. Its page lists compliance trip tickets and recurring scheduling under an upgraded plan, so ask which plan you'd actually need.</p>

<h2>Is Jobber good enough for a septic company?</h2>
<p>For some, yes. ${JOBBER_SEPTIC()} describes recurring septic pumping set up once, routing by drive time, offline checklists for crews, quotes with add-ons like filter replacements or baffle and leach field repairs, financing for big repairs, and email campaigns to past customers through its Marketing Suite (included on Plus, an add-on on lower plans per ${JOBBER()}). What it doesn't describe is disposal tracking, manifests or county pump reports. If most of your revenue is installs, repairs and inspections, Jobber is a fair pick and easier to learn. If you run vacuum trucks every day and a regulator can ask for your logs, a septic-built tool will save the office hours of retyping.</p>

<h2>Questions to ask any septic software vendor</h2>
<ul>
<li><strong>Your forms.</strong> Will it reproduce your county's pump report or your state's manifest exactly, or will you be retyping numbers into a PDF?</li>
<li><strong>Dead zones.</strong> Rural routes lose signal. Can drivers see the tank record and fill out the report offline and sync later?</li>
<li><strong>Old records.</strong> Years of pump dates sit in notebooks or QuickBooks. Will they import them, and who does the work?</li>
<li><strong>Mixed fleets.</strong> If you also run portable toilets or grease traps, does one account cover all of it or do you pay twice?</li>
<li><strong>Pricing as you grow.</strong> Per truck, per user or flat? A second truck and an office helper change the bill differently under each.</li>
</ul>

<h2>What should a septic company run at one truck vs ten?</h2>
<table>
<thead><tr><th>Your operation</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>1 to 3 trucks, owner drives one of them</td><td>A septic tool if you file pump reports (Tank Track's per-truck pricing is built for this), or a CRM with simple job tools if you mostly do repairs. Add call answering, because the owner is the one with his hands full.</td></tr>
<tr><td>5 to 10+ trucks with dispatch and an office</td><td>A septic platform such as ServiceCore or PumpDocket, kept as the system for trucks and paperwork, with a CRM behind it for calls, reviews and win-back.</td></tr>
</tbody>
</table>
<p>One honest note on our side: ${A("https://fieldtask.io/features", "FieldTask")}, the add-on we set up inside HighLevel, handles ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}, work orders, job photos, signatures, time tracking and invoices. If you file state pump reports and waste manifests, a septic tool like Tank Track, ServiceCore or PumpDocket is built for that job; ask us what FieldTask covers for your setup before you treat it as a replacement. Plenty of pumpers keep septic software for the trucks and let the CRM handle the customers.</p>

<h2>What septic software doesn't do: win the call</h2>
<p>Septic leads come in three flavors, and each one is decided on the phone:</p>
<ul>
<li><strong>Emergencies.</strong> Slow drains, a backup, a wet spot in the yard. The homeowner calls down the Google list until someone answers. A missed call here is usually the most expensive job of the week.</li>
<li><strong>Home sales.</strong> Realtors and buyers need an inspection on a deadline. Answer fast and the realtor remembers you for the next listing.</li>
<li><strong>Routine pumping.</strong> Reminders bring these back, and ServiceCore and Tank Track already send them. Good. That's one job you don't need a CRM for.</li>
</ul>
<p>What's left for a CRM: picking up or texting back while every driver is on a truck, following up on install and drainfield quotes, asking every customer for a Google review, and keeping your Google Business Profile active so you show up when someone searches in a panic. Our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software guide")} lays out who does what, and ${A("/guides/how-to-get-more-google-reviews", "how to get more Google reviews")} covers the review side. Our guide to ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} explains the gap, and ${A("/guides/speed-to-lead-home-services", "speed to lead")} explains why the first company to answer wins.</p>

<h2>Where we fit</h2>
<p>We're TableTurnerr, a small, owner-run marketing company for home-service businesses. For a pumping company we'd leave your septic software alone and build the customer side in HighLevel: AI answering that takes the address and the problem at night, a texting AI for callers who'd rather not talk to a machine, quote follow-up on installs, and Google review requests after every job. Septic software connects through Zapier or Make where the vendor supports it; we'd check yours before promising anything. Pricing is {{PRICE:plans}}. Call (332) 333-1008 and an owner picks up.</p>
`,
    faq: [
      ["What is the best software for a septic pumping company?", "If you file pump reports and track disposal, septic-built tools like ServiceCore, Tank Track or PumpDocket fit best because they keep tank records and manifests. Repair and install companies with lighter paperwork often do fine on Jobber."],
      ["How much does septic software cost?", "Tank Track listed $180 a month for the first truck and $150 for each added truck in December 2026, with unlimited users. PumpDocket listed unlimited users on every plan with no per-user fees and a free first month. ServiceCore didn't show prices; it books demos."],
      ["Can Jobber handle septic manifests and pump reports?", "Jobber's septic page describes recurring pumping, routing, checklists and quotes, but not manifests or disposal reports. If you need those for your county or state, look at septic-specific software."],
      ["How often do septic customers need service?", "The EPA says household septic tanks are typically pumped every three to five years and inspected at least every three years. That makes reminders to past customers a steady source of work."],
      ["Does septic software answer emergency calls?", "No. It schedules the truck once the job is booked. To catch backups and after-hours calls, add missed-call text-back or AI answering in front of it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Gutters
  {
    slug: "gutter-company-software-reviews",
    path: "/guides/gutter-company-software-reviews",
    title: "Gutter Company Software Reviews: Cleaning & Install (2026)",
    description: "Gutter company software reviews: Housecall Pro, Jobber and ServiceTitan for gutter cleaning and gutter installation. What owners like, complaints, who fits.",
    h1: "Gutter company software reviews: cleaning routes vs installation quotes",
    lede: "Gutter companies usually run one of two businesses, and the software choice follows. Cleaning outfits need recurring spring and fall routes, so Housecall Pro or Jobber fit well. Installers live on measurements, quotes and follow-up, which is where a CRM pulls more weight than any job tool.",
    eyebrow: "Gutter software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more gutter quotes turned into jobs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a gutter cleaning company with a couple of trucks does well on Housecall Pro or Jobber: recurring visits, routes and card payments. A gutter installation company spends its days on estimates, so quote follow-up and fast replies matter more than dispatch. Small crews of 1 to 3 can often skip field service software and run on a CRM with light job tools. Crews of 5 to 10+ should keep real field service software and add a CRM behind it.</p></div>

<p>Most gutter company software reviews online are "top 10" lists written by software vendors that rank themselves first. We skipped those and read the vendors' own pages and pricing in December 2026. Here's what we found, sorted by the kind of gutter work you do.</p>

<h2>Gutter cleaning or gutter installation: why it changes the software</h2>
<ul>
<li><strong>Cleaning</strong> is volume work. Many small tickets, two busy seasons (spring and after the leaves drop), and customers who want the same thing again next year. You need recurring jobs, tight routes and quick payment.</li>
<li><strong>Installation</strong> (seamless gutters, guards, downspouts) is sales work. Fewer, bigger jobs, a measurement visit, a quote, and a homeowner who's comparing you with two other companies. You need fast replies and steady follow-up.</li>
</ul>
<p>Plenty of companies do both, cleaning in the off-months of the install calendar. That's fine; pick software for whichever side pays the bills, and make sure the other side isn't dropped.</p>

<h2>What gutter software are owners comparing?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Housecall Pro</td><td>Gutter cleaning companies with a few trucks</td><td>Recurring bookings, routes, seasonal campaigns, review tools</td><td>Billing after cancelling, slow support</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Owner-operators and small crews doing cleaning and installs</td><td>Clean quotes, easy app, support</td><td>Price rises as you add users and tiers</td><td>Four tiers by users (${JOBBER()})</td></tr>
<tr><td>ServiceTitan</td><td>Large exterior companies with sales reps and a call center</td><td>Reporting, sales tools</td><td>Cost and setup</td><td>Quote only (${ST()})</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Turning quotes into jobs; reviews; seasonal reminders</td><td>Automation, unlimited users</td><td>Setup takes skill</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>What does Housecall Pro offer gutter companies?</h2>
<p>${HCP_GUTTER()} is one of the more complete trade pages we read. It lists one-time and recurring cleaning, maintenance and installation jobs on one calendar, estimates with options and margin shown as you build them, remote gutter estimates, automated reminders on overdue invoices or charging a saved card, seasonal email and text campaigns to past customers, a customer portal, and live virtual assistants who answer calls and book jobs.</p>
<p>That's a lot, and it's fair to credit it: if you're already on Housecall Pro, try its campaign tools before buying anything else. Two things to check. First, the plan: ${HCP()} listed Basic at $79 a month for 1 user, Essentials at $189 for 5 users and Max at $329 for 8 users in December 2026, and routes start at Essentials while recurring service plans are on Max. Ask which plan each feature on the gutter page needs, and whether the answering service costs extra. Second, the company: on ${TP("housecallpro.com", "Trustpilot")} it showed 2.9 from 714 reviews, with the software itself praised and billing, cancellations and support waits criticized.</p>

<h2>Is Jobber good for a gutter business?</h2>
<p>Jobber is easy to start with and its support team is well liked; ${TP("getjobber.com", "Trustpilot")} showed 4.1 from 236 reviews in December 2026. For a gutter outfit, its quotes with optional line items work well (add guards to a cleaning quote, or a downspout extension to an install). ${JOBBER()} listed Core at $49 a month for 1 user, Connect at $139 and Grow at $199, each with one user included, and Plus at $499 with five, plus $29 per added user. Automated quote follow-ups start at Connect, two-way texting at Grow, and Jobber's marketing tools and AI Receptionist are included on Plus or sold as paid add-ons below it. The common complaint is exactly that stacking: the features a growing company wants keep landing one tier up. See ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} if those two are your shortlist.</p>

<h2>What should a gutter company check before signing up?</h2>
<ul>
<li><strong>Measuring.</strong> If you install, can you build a quote from linear feet, downspouts, corners and guards quickly, ideally from the truck? Housecall Pro mentions remote gutter estimates; ask what that uses and what it costs.</li>
<li><strong>Two price lists.</strong> Cleaning is priced per house or per story; installs per foot. Make sure the price book handles both without workarounds.</li>
<li><strong>Recurring cleanings.</strong> Can a customer be set to "every spring and fall" once, with reminders going out on their own?</li>
<li><strong>Roofer partners.</strong> If roofers send you installs, can you track which partner sent which job? If roofing is half your work, also read our ${A("/guides/roofing-software-reviews", "roofing software reviews")}.</li>
<li><strong>Seasonal staff.</strong> Per-user pricing hurts a company that triples its crew in fall. Ask whether part-time helpers need a paid seat.</li>
</ul>

<h2>Is field service software worth it for a small gutter crew?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>1 to 3 people, mostly cleaning or small installs</td><td>A CRM for calls, quotes, reviews and "it's that time again" texts, plus light job tools</td><td>You can run two seasons off one calendar. Your losses come from missed calls and quotes nobody followed up.</td></tr>
<tr><td>5 to 10+ people, several trucks, an office</td><td>Housecall Pro or Jobber (ServiceTitan if you're big) as the job system, with a CRM behind it</td><td>Routing dozens of cleanings a day and scheduling install crews needs real dispatch.</td></tr>
</tbody>
</table>
<p>For small crews, ${A("https://fieldtask.io/features", "FieldTask")} runs inside the same HighLevel account as the CRM and covers ${A("/features/dispatch-scheduling-and-routes", "scheduling, dispatch and routes")}, work orders with customer history, ${A("/features/work-orders-and-job-photos", "job photos and signatures")} and ${A("/features/time-tracking-and-invoicing", "time tracking and invoices from completed jobs")}. Before-and-after photos of a cleaned gutter go a long way with an absentee homeowner.</p>

<h2>What gutter software doesn't do for you</h2>
<p>The hard part of the gutter business is the first week of fall and the week after a big storm. Calls stack up, the crew is on ladders, and every unanswered call goes to the next listing on the map. Then, months later, the quiet stretch arrives and nobody's calling at all. Field service software records the jobs you got. It's not built to:</p>
<ul>
<li>reply to the caller you couldn't answer, within seconds, so they don't move on;</li>
<li>follow up three times on an install quote and stop when the homeowner replies (our ${A("/guides/how-to-follow-up-on-an-estimate", "estimate follow-up guide")} has the timing);</li>
<li>ask every customer for a Google review the same day, so your profile beats the newer company down the road;</li>
<li>keep your Google Business Profile posted and accurate. Our ${A("/guides/google-business-profile-for-siding-and-gutter-companies", "Google Business Profile guide for siding and gutter companies")} covers what to put there.</li>
</ul>
<p>There's also money hiding in your own job history. The homeowner whose clogged gutters you cleared last fall is the most likely person to buy guards or replace sagging sections this year, and the one who bought seamless gutters from you is a natural cleaning customer. Software stores both lists. A short, well-timed text to each is what turns them into work. Reviews compound too: Presidential Roofing, a Utah roofer, went from 27 to 43 Google reviews in 20 days by asking every customer (${A("/results/presidential-roofing", "see the Presidential Roofing results")}).</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our CRM is built on HighLevel and we set it up and run it for you. For gutter companies the setup is usually missed-call text-back for storm weeks, install-quote follow-up, a spring and fall reminder campaign to past cleaning customers, and a review request after every job. If you're on Jobber we connect as an official integration; Housecall Pro connects on its plan that allows integrations; anything else goes through Zapier or Make. Review requests and missed-call text-back come in our smallest package, {{PRICE:from}}. Questions? Call (332) 333-1008.</p>
`,
    faq: [
      ["What is the best software for a gutter cleaning business?", "Housecall Pro and Jobber both handle recurring cleanings, routes and card payments well. Housecall Pro's gutter page also lists seasonal campaigns and an answering service, so check which plan includes each."],
      ["What software do gutter installers use?", "Many use Jobber or Housecall Pro for quotes and scheduling. Because installs are quote-heavy, a CRM that follows up on every estimate and answers calls fast often adds more revenue than extra job features."],
      ["How much does Housecall Pro cost for a gutter company?", "Its pricing page listed Basic at $79 a month for 1 user, Essentials at $189 for 5 users and Max at $329 for 8 users in December 2026, with discounts for paying yearly. Routes start at Essentials."],
      ["Do small gutter companies need field service software?", "Not always. With 1 to 3 people, a CRM with light job tools can handle calls, quotes, reviews and reminders. Real dispatch software pays off once you're routing several trucks a day."],
      ["How do gutter companies get repeat customers?", "Remind last season's cleaning customers before spring and fall by text and email, and offer the first open dates. Recurring jobs in your software help, but someone has to send the reminder."],
    ],
  },

  // ---------------------------------------------------------------- 4. Insulation
  {
    slug: "insulation-contractor-software-reviews",
    path: "/guides/insulation-contractor-software-reviews",
    title: "Insulation Contractor Software Reviews: Builder Prime & More",
    description: "Insulation contractor software reviews: Builder Prime, Projul, Jobber and Housecall Pro for retrofit and new-construction work. What fits, what it costs.",
    h1: "Insulation contractor software reviews: retrofit sales vs builder schedules",
    lede: "Insulation software splits along the same line insulation companies do. Retrofit contractors selling attic and crawl space jobs to homeowners need estimating and follow-up, which Builder Prime is built for. New-construction installers chasing builder schedules need crew scheduling, which is Projul's pitch. Jobber and Housecall Pro sit in between for smaller shops.",
    eyebrow: "Insulation software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more homeowners saying yes to your insulation quote?",
    content: `
<div class="callout"><p><strong>Short version:</strong> retrofit insulation companies selling to homeowners should look at Builder Prime (estimating by bags, board feet and R-value, plus follow-up). New-construction installers working for builders should look at Projul (crew scheduling around framing and drywall). Small crews of 1 to 3 can run on Jobber, Housecall Pro or a CRM with light job tools. None of these tools answer the homeowner who calls during a heat wave while your crew is in an attic, and few of them get you Google reviews without someone running it.</p></div>

<p>Insulation contractor software reviews tend to lump everyone together, but a company blowing cellulose into existing attics and a company spraying foam in new homes have almost nothing in common day to day. We read the insulation pages of the main tools in December 2026 and sorted them by the kind of work you do.</p>
<p>A quick way to know which side you're on: who signs your checks? If it's mostly homeowners, you're in the sales business, and the software that matters is the one that helps you measure, price, present options and follow up. If it's mostly builders, you're in the scheduling business, and the software that matters is the one that keeps crews and rigs in the right subdivision on the right day. Many companies do some of each, which is fine, as long as you buy for the side that brings in most of the revenue.</p>

<h2>What insulation software are contractors comparing?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What it does well</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Builder Prime</td><td>Retrofit companies selling to homeowners</td><td>Estimates by R-value, board feet, square feet and bags; good/better/best options; follow-up texts and emails; job costing by measure</td><td>A sales-and-production system: more setup than a simple job app</td><td>Not shown on its insulation page; ask on a demo</td></tr>
<tr><td>Projul</td><td>New-construction installers working for builders</td><td>Crew scheduling around framing and drywall, R-value and code notes per job, equipment booking</td><td>Built as construction project management, not for quick service calls</td><td>Flat-rate, no per-user fees, per ${PROJUL("its insulation page")} in December 2026</td></tr>
<tr><td>Jobber</td><td>Small retrofit crews, owner-operators</td><td>Quotes with optional add-ons, simple scheduling, payments</td><td>No insulation-specific estimating; price climbs by tier and user</td><td>Tiers by users (${JOBBER()})</td></tr>
<tr><td>Housecall Pro</td><td>Small to mid-size service-style insulation shops</td><td>Scheduling, financing, price book, review tools</td><td>Billing and support complaints on Trustpilot</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Lead response, follow-up, reviews, seasonal campaigns</td><td>Automation across calls, texts and email</td><td>Not an estimating tool</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>Builder Prime: for retrofit insulation sales</h2>
<p>${BUILDERPRIME()} has the most insulation-specific page we found. It talks about the real problems: measurements and before-and-after photos scattered across phones and texts, estimating bags of cellulose and board feet of spray foam in spreadsheets, and rebate and incentive documentation that has to be right between sale and install. Its answer is one system for leads (with lead source tracking), estimating by R-value and material with good/better/best options for attic, wall, crawl space and air-sealing work in one proposal, e-signatures, crew and subcontractor scheduling, and job costing by measure.</p>
<p>Credit where it's due: Builder Prime also sends automatic follow-up texts and emails on open estimates. If you're a retrofit company with salespeople and you're choosing one system, it deserves a demo. Its insulation page didn't list prices in December 2026 (it offered a 14-day free trial), and we didn't find enough independent reviews to summarize fairly, so ask for references from an insulation company your size.</p>

<h2>Projul: for new-construction installers</h2>
<p>${PROJUL()} speaks to the builder side. Its insulation page is about the install window between framing inspection and drywall, scheduling batt, blown-in and spray foam crews into it, logging R-value and energy code details with inspector sign-offs per job, and keeping blower trucks and spray rigs from being double-booked. It says pricing is flat-rate with no per-user fees. For a company whose customers are builders, not homeowners, that's the right set of problems. It's less suited to a homeowner calling about a cold bedroom.</p>

<h2>Are Jobber and Housecall Pro good for insulation contractors?</h2>
<p>For a small retrofit crew, yes, with a caveat. Both do quotes, scheduling, invoicing and card payments well. ${JOBBER()} listed Core at $49 a month for one user in December 2026, up to Plus at $499 with five users, plus $29 per added user; ${HCP()} listed Basic at $79 for one user, Essentials at $189 for five and Max at $329 for eight. Neither builds an estimate in bags or board feet for you; you'd set your own line items. That's fine when you sell a handful of standard packages ("R-49 attic top-off, up to 1,000 sq ft") and painful when every job is custom. Read our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} for the complaints owners raise about each.</p>

<h2>Questions to ask on an insulation software demo</h2>
<ul>
<li><strong>Bring a real job.</strong> Hand them last month's attic-plus-crawl-space estimate and ask them to rebuild it live. How long it takes tells you more than any feature list.</li>
<li><strong>Material math.</strong> Does it turn square footage and target R-value into bags or board feet, and update your cost when material prices change?</li>
<li><strong>Rebate documents.</strong> Where do the before photos, depth readings and certificates live, and can you send them to the homeowner or program in one step?</li>
<li><strong>Builders vs homeowners.</strong> If you do both, can one system handle a builder's 40-home schedule and a homeowner's one-day retrofit?</li>
<li><strong>Who sets it up.</strong> Estimating templates take work to build. Ask whether onboarding includes building yours or just showing you where the buttons are.</li>
</ul>
<p>If you also do general contracting or remodeling, our ${A("/guides/remodeling-software-reviews", "remodeling software reviews")} compare the project-management side.</p>

<h2>How much software does an insulation crew of your size need?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>1 to 3 installers, owner does the estimates</td><td>A CRM that catches leads, sends the estimate follow-ups and asks for reviews, with light job tools. You probably don't need a dispatch board for one or two crews.</td></tr>
<tr><td>5 to 10+ installers, salespeople, builder accounts</td><td>Builder Prime (retrofit) or Projul (new construction) as the system of record, with a CRM behind it for speed, reviews and win-back.</td></tr>
</tbody>
</table>
<p>For the small crew that wants scheduling and paperwork without a second login, ${A("https://fieldtask.io/features", "FieldTask")} runs inside HighLevel: ${A("/features/dispatch-scheduling-and-routes", "dispatch and scheduling")}, work orders with customer history, ${A("/features/work-orders-and-job-photos", "job photos and signatures")} (attic before-and-afters sell the next job), time tracking and invoices from completed work. If your estimates need takeoffs by R-value, bags and board feet, a tool like Builder Prime is built for that; ask us what FieldTask covers for your setup.</p>

<h2>What insulation software doesn't do</h2>
<p>Retrofit insulation demand comes in waves. The first hot week of summer and the first cold snap of winter send homeowners searching, usually after a high energy bill. They call two or three companies and go with whoever answers and sends a clear price first. Then the quote sits on the kitchen table while they think it over.</p>
<ul>
<li><strong>Answering in the wave.</strong> Your crew is in a 130-degree attic. A missed call needs a text back in seconds, or an AI that takes the address and books the measure.</li>
<li><strong>Following up on the quote.</strong> Builder Prime does this; most general job tools only do it on higher plans. See ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Google reviews.</strong> "Insulation contractor near me" is a map search. The company with recent reviews mentioning lower bills gets the call.</li>
<li><strong>Coming back.</strong> A past attic customer may want crawl space, rim joists or air sealing next year. Someone has to ask.</li>
</ul>
<p>Our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software guide")} explains why most companies end up with one of each.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For insulation contractors we build the lead side in HighLevel: AI answering or missed-call text-back during heat waves and cold snaps, estimate follow-up that stops when the homeowner replies, Google review requests after every install, and seasonal campaigns to past customers. If you use Builder Prime or Projul, we'd check whether they connect through Zapier or Make and keep them as your job system. The CRM is {{PRICE:crm}}. Call (332) 333-1008 to talk to an owner, not a sales rep.</p>
`,
    faq: [
      ["What is the best software for an insulation contractor?", "Retrofit companies selling to homeowners should look at Builder Prime for insulation estimating and follow-up. New-construction installers working for builders should look at Projul for crew scheduling. Small crews often do fine on Jobber or Housecall Pro."],
      ["Is there insulation estimating software?", "Yes. Builder Prime's insulation page describes estimates by R-value, board feet, square footage and bags with good/better/best options. Jobber and Housecall Pro don't do insulation takeoffs; you set your own line items."],
      ["Does insulation software help with rebate paperwork?", "Builder Prime's insulation page mentions rebate and incentive documentation and keeps photos and documents attached to each job, but doesn't describe a dedicated rebate feature. Ask any vendor to show you exactly how it tracks the documents your local programs require."],
      ["Do small insulation companies need field service software?", "With 1 to 3 installers and the owner estimating, a CRM that answers leads, follows up on quotes and asks for reviews often matters more. Add dedicated software when you have salespeople and several crews."],
      ["How do insulation contractors get more leads?", "Answer fast in the hot and cold spells when homeowners search, follow up on every quote, collect Google reviews after each job, and contact past customers about the next area of the house."],
    ],
  },

  // ---------------------------------------------------------------- 5. Restoration
  {
    slug: "restoration-company-software-reviews",
    path: "/guides/restoration-company-software-reviews",
    title: "Restoration Software Reviews: Albi, DASH, Encircle (2026)",
    description: "Restoration company software reviews: Albi, DASH, Encircle and Xactimate for water and fire jobs. What each does, pricing models, and the 2 a.m. call gap.",
    h1: "Restoration company software reviews: job management, documentation and estimating",
    lede: "Restoration companies almost always need restoration-built software, not Jobber or Housecall Pro: insurance work runs on photos, moisture readings, drying logs and an Xactimate estimate. Albi and DASH run the job, Encircle documents it, and Xactimate prices it. What they don't do is answer the 2 a.m. flooded-basement call when your on-call tech is already on a job.",
    eyebrow: "Restoration software", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want every emergency call answered, day or night?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you bill insurance, use restoration software: Albi or DASH to run the jobs, often with Encircle for field documentation, and Xactimate for the estimate the carrier expects. General field service tools aren't built around drying logs and claim files. Those systems manage the job once you have it. Winning the job, which means answering emergency calls instantly at any hour, earning Google reviews and staying on referral partners' minds, is the part a CRM covers.</p></div>

<p>Restoration company software reviews are different from other trades because the customer who pays is often an insurance carrier, not the homeowner. That changes what software has to prove: not just that the job got done, but that it was documented, dried to standard and priced in a way an adjuster will accept. We read the vendors' own pages in December 2026; here's what each one is for.</p>

<h2>What software do restoration companies use?</h2>
<table>
<thead><tr><th>Software</th><th>What it is</th><th>Best for</th><th>Things to check</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Albi</td><td>Restoration job management with CRM</td><td>Water, fire and mold companies wanting one system for jobs, documentation and the office</td><td>Prices not shown on its site</td><td>Three plans: Base, Pro, Enterprise (ask for prices)</td></tr>
<tr><td>DASH (Cotality)</td><td>Restoration job management, web and mobile</td><td>Restoration companies wanting job files, documentation and compliance in one place</td><td>Prices not public</td><td>Ask Cotality</td></tr>
<tr><td>Encircle</td><td>Field documentation to scope and estimate</td><td>Photos, floor plans, drying logs, moisture maps, contents</td><td>12-month term on its pricing page</td><td>Priced by jobs per year, unlimited users, as listed in December 2026 (${ENCIRCLE_PRICE()})</td></tr>
<tr><td>Xactimate (Verisk)</td><td>Property claims estimating software</td><td>Writing estimates for insurance claims</td><td>A skill of its own; plan for training</td><td>Ask Verisk</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Calls, texts, follow-up, reviews</td><td>Winning the emergency call and the review</td><td>Not a claims or drying tool</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>Albi: what restoration owners get</h2>
<p>${ALBI()} calls itself the system to run your entire restoration business, and it was built by restorers. Its plans, as listed on its site in December 2026: Base includes photo documentation, a mobile scheduler, e-signatures, equipment scanning, a timeclock and moisture mapping; Pro adds call tracking and recording, analytics and financials; Enterprise adds in-person onboarding and a dedicated account manager. It also lists customer management, automations, payments and integrations (Zapier and QuickBooks among them). Prices weren't shown on its site, so you'll get them on a demo.</p>
<p>To be fair to Albi: it already covers some of what a marketing CRM does, like tracking contacts and recording calls. If you're shopping for one system and you're under ten people, start there and see what's left over.</p>

<h2>DASH: what restoration owners get</h2>
<p>${DASH()} (formerly DASH by Next Gear Solutions) is a web and mobile job management system for restoration companies. Cotality's page describes it as a command center from field to office, with job files holding photos and video, document storage, stakeholder sharing and compliance support. Prices weren't shown on that page in December 2026. Ask how it handles your carrier programs and whether it connects with the documentation tool you already use.</p>

<h2>Encircle and Xactimate: documentation and the estimate</h2>
<p>${ENCIRCLE()} is field documentation more than job management: photos, video and notes, 2D floor plans, drying logs and moisture maps, contents inventories and pack-outs, carrier-ready reports, and an AI-generated scope "from first inspection to an Xactimate estimate." ${ENCIRCLE_PRICE()} prices by how many jobs you run a year, includes unlimited users and, in December 2026, listed plans on a 12-month term, billed monthly or yearly. Many companies run Encircle next to Albi or DASH rather than instead of them.</p>
<p>${XACT()} is Verisk's property claims estimating software. If you work insurance claims, you'll run into it, and your estimator needs to know it well. It's not job management, and it won't schedule a tech.</p>

<h2>Can a restoration company use Jobber or Housecall Pro?</h2>
<p>For cash jobs, small mold remediation or a side business in odor removal, yes, they'll schedule and invoice fine. For insurance water and fire work, we'd steer you to restoration software: neither tool is built around drying logs, moisture maps or claim files. Use our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro comparison")} only if most of your revenue doesn't go through an adjuster.</p>

<h2>What to ask on a restoration software demo</h2>
<ul>
<li><strong>Your carriers and TPAs.</strong> Which insurance programs and third-party administrators does it already work with, and how do files get to them?</li>
<li><strong>Documentation to estimate.</strong> How do photos, moisture readings and the floor plan get into Xactimate? Copying by hand is where hours and money disappear.</li>
<li><strong>Equipment.</strong> Can techs scan dehumidifiers and air movers in and out of each job, so nothing sits forgotten in a basement?</li>
<li><strong>The contract.</strong> Encircle lists a 12-month term; ask every vendor about length, renewal and how you export your job files if you leave.</li>
<li><strong>Training.</strong> Restoration tools are deep. Ask what onboarding is included for your estimator and your field crew separately.</li>
</ul>
<p>For how a job system and a customer system split the work, see our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software guide")}.</p>

<h2>What does a restoration company need at 3 techs vs 10?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>1 to 3 techs, owner on call</td><td>Encircle (or Albi's Base plan) for documentation if you bill insurance, plus a CRM for calls and reviews. Skip anything with a dispatch board; you are the dispatch board.</td></tr>
<tr><td>5 to 10+ techs, project managers, an estimator</td><td>Albi or DASH as the job system, Encircle for the field if you like it, Xactimate for estimates, and a CRM behind them for lead response, reviews and partner follow-up.</td></tr>
</tbody>
</table>
<p>One honest note: ${A("https://fieldtask.io/features", "FieldTask")}, the job add-on we set up inside HighLevel, does scheduling, ${A("/features/work-orders-and-job-photos", "work orders, job photos and signatures")}, time tracking and invoices. For insurance restoration, drying logs, moisture maps and Xactimate estimates are what tools like Encircle, Albi, DASH and Xactimate are built for; ask us what FieldTask covers for your setup rather than assuming it replaces them.</p>

<h2>What restoration software doesn't do: win the emergency</h2>
<p>A burst pipe at 2 a.m. is a race. The homeowner, or the property manager, calls down the Google results until a person answers. Restoration software starts working once someone has the job. Before that, three things decide whether it's yours:</p>
<ul>
<li><strong>Answering every call, at any hour.</strong> Your on-call tech can't pick up while extracting water on another job. AI answering that takes the address, the source of water and the insurance details, then pages the tech, keeps the call from going to the next company. Our ${A("/guides/answering-service-for-contractors", "answering service guide for contractors")} compares the options.</li>
<li><strong>Google reviews.</strong> In an emergency, people skim the stars and the most recent reviews. A review request after every job, sent to Google only, builds that steadily.</li>
<li><strong>Referral partners.</strong> Plumbers, insurance agents and property managers send a lot of restoration work. A CRM keeps those relationships warm with regular check-ins, not just when you need a job.</li>
</ul>
<p>Albi's call tracking tells you which calls came from where, which is useful. It isn't the same as a system that answers, texts back and books. See ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} for which fits your callers.</p>
<p>One more gap worth naming: the rebuild. Many restoration companies do the mitigation and then lose the reconstruction to a general contractor because nobody followed up while the homeowner was still deciding. A short sequence of check-ins after drying ends, by text and email, keeps your name in front of them while they talk to the adjuster about repairs.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, with a CRM built on HighLevel. For a restoration company we'd keep your Albi, DASH or Encircle setup exactly as it is and build what sits in front of it: voice AI that answers several calls at once and picks up when you're already on the phone, a texting AI for people who prefer text, Google review requests after every job, and follow-up campaigns to referral partners. AI answering is {{PRICE:ai}}. Try the demo line at {{DEMO}}, or call (332) 333-1008 to talk to an owner. Restoration tools connect through Zapier or Make where they support it; we'll check yours first.</p>
`,
    faq: [
      ["What is the best software for a restoration company?", "For insurance water and fire work, restoration-built software: Albi or DASH for job management, Encircle for field documentation, and Xactimate for claim estimates. Which job system fits best depends on your size and the carrier programs you work with."],
      ["Is Encircle a job management system?", "Not exactly. Encircle is field documentation: photos, floor plans, drying logs, moisture maps, contents and carrier-ready reports, with AI scoping toward an Xactimate estimate. Many companies use it alongside Albi or DASH."],
      ["How much does Albi cost?", "Albi lists three plans (Base, Pro and Enterprise) on its site, but prices weren't shown when we checked in December 2026. You get prices on a demo."],
      ["Can restoration companies use Jobber or Housecall Pro?", "For cash jobs, yes. For insurance work they aren't built around drying logs, moisture maps or claim files, so restoration software is the better choice."],
      ["How do restoration companies get more emergency jobs?", "Answer every call instantly at any hour, collect Google reviews after every job, and stay in regular touch with plumbers, insurance agents and property managers who refer work."],
      ["Does restoration software answer after-hours calls?", "No. It runs the job after it's booked. Albi's Pro plan lists call tracking and recording, but answering and booking at 2 a.m. needs an answering service or AI answering in front of it."],
    ],
  },

  // ---------------------------------------------------------------- 6. Irrigation
  {
    slug: "irrigation-company-software-reviews",
    path: "/guides/irrigation-company-software-reviews",
    title: "Irrigation Company Software Reviews: Jobber, ServiceTitan",
    description: "Irrigation company software reviews: Jobber, ServiceTitan and Housecall Pro for sprinkler start-ups, blowouts, repairs and installs. Who fits, what it costs.",
    h1: "Irrigation company software reviews: start-ups, blowouts and everything between",
    lede: "Most irrigation companies run on Jobber, Housecall Pro or, at the big end, ServiceTitan, and all three handle recurring start-ups, blowouts and repair calls. The software choice matters less than how you fill the two crunch seasons: get last year's customers booked before spring and fall, and answer the repair calls in July while your crews are out.",
    eyebrow: "Irrigation software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your start-ups and blowouts booked before the rush?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a sprinkler company with 1 to 3 techs can run on a CRM with light job tools, or on Jobber's lower tiers. With 5 to 10+ techs and an office, Jobber, Housecall Pro or ServiceTitan earn their keep for routing hundreds of seasonal visits. The thing none of them do on their own is pre-book your spring start-ups and fall blowouts from last year's list, chase install quotes, and get you Google reviews. That's CRM work.</p></div>

<p>Irrigation is two short sprints with a long middle. Spring start-ups, a summer of broken heads, leaks and controller problems, then fall blowouts or winterizations in cold climates, often with backflow testing wherever the local water provider requires it. Irrigation company software reviews should be judged against that calendar, so that's how we read the vendors' pages in December 2026.</p>

<h2>What irrigation software do owners compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Owner-operators to mid-size sprinkler companies</td><td>Easy app, route optimization, quotes with add-ons</td><td>Price climbs with tier and users</td><td>Four tiers by users (${JOBBER()})</td></tr>
<tr><td>Housecall Pro</td><td>Small to mid-size service companies</td><td>Scheduling, payments, review tools</td><td>Billing and support complaints</td><td>Three tiers by users (${HCP()})</td></tr>
<tr><td>ServiceTitan</td><td>Large residential and commercial irrigation companies with CSRs</td><td>Bulk booking, reporting, sales options for techs</td><td>Cost and setup</td><td>Quote only (${ST()})</td></tr>
<tr><td>Landscape platforms</td><td>Companies where irrigation is part of full landscape maintenance</td><td>Crew and contract management</td><td>Bigger systems than a sprinkler-only company needs</td><td>Varies; see our ${A("/guides/landscaping-software-reviews", "landscaping software reviews")}</td></tr>
<tr><td>GoHighLevel (a CRM)</td><td>Pre-booking seasons, quote follow-up, reviews</td><td>Automation, unlimited users</td><td>Not a routing tool; usually set up for you</td><td>Flat plans plus usage (${HL()})</td></tr>
</tbody>
</table>

<h2>What does Jobber offer irrigation companies?</h2>
<p>${JOBBER_IRR()} covers the basics an irrigation crew needs. Interactive estimates let a homeowner add a smart irrigation system or a maintenance package and watch the total change before approving. Scheduling includes route optimization for the fastest, most fuel-efficient route, and same-day requests can go to the closest employee by GPS. Techs can see property notes and photos in the field, which matters when the controller is in the garage and the valve box is under a hedge.</p>
<p>${JOBBER()} listed Core at $49 a month for 1 user in December 2026, Connect at $139, Grow at $199 and Plus at $499 (5 users), plus $29 for each extra user. Automated client reminders start at Connect. For a seasonal business that hires extra hands each spring, per-user pricing adds up; ask whether seasonal staff need a full user seat. Owners' praise and complaints are summarized in our ${A("/guides/jobber-reviews", "Jobber review")}.</p>

<h2>Is ServiceTitan worth it for an irrigation company?</h2>
<p>For a large company, it can be. ${ST_IRR()} is written for the seasonal crunch: CSRs can bulk-book appointments, and route optimization and smart scheduling are pitched for the spring start-up and fall winterizing rushes. Techs can present good-better-best options with financing in the field, and its Marketing Pro tool can email customers about renewals or next season's services. Pricing is quote-only on ${ST("its pricing page")}. If you don't have people whose full-time job is booking calls, you're likely paying for capacity you won't use.</p>

<h2>What about Housecall Pro?</h2>
<p>Housecall Pro is a reasonable middle option. ${HCP()} listed Basic at $79 a month (1 user), Essentials at $189 (5 users, with routes) and Max at $329 (8 users, with recurring service plans and route optimization by live traffic) in December 2026. If you want to sell annual "start-up plus blowout" plans, that's a Max feature. Its ${TP("housecallpro.com", "Trustpilot")} reviews praise the scheduling and fault the billing and support experience.</p>

<h2>Sprinkler-only or part of a landscape company?</h2>
<p>This matters more than any feature list. A sprinkler-only company lives on short service visits: dozens of start-ups a day in April, repairs all summer, blowouts in October. Jobber or Housecall Pro fit that rhythm well. A landscape company that also runs irrigation has weekly mowing routes, maintenance contracts and enhancement sales, and irrigation is one line on a bigger account. Those companies often do better on landscape-focused platforms, which we cover in our ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")}. Pick the tool that fits most of your hours, not the one with the longest irrigation page.</p>

<h2>What should an irrigation company ask before buying?</h2>
<ul>
<li><strong>Property records.</strong> Can each property hold its zone count, controller model and location, valve box spots and backflow device, and show them to the tech on site?</li>
<li><strong>Backflow paperwork.</strong> If you test backflow devices, can the test results be recorded per device and sent to the customer or water provider without retyping?</li>
<li><strong>Season-in-a-batch.</strong> Can you create 400 blowout visits from last year's list in one step, rather than one at a time?</li>
<li><strong>Annual plans.</strong> If you sell a yearly start-up, mid-season check and blowout package, which tier includes recurring plans? Our ${A("/guides/how-to-sell-maintenance-plans", "guide to selling maintenance plans")} helps you price one.</li>
<li><strong>Seasonal seats.</strong> Will spring helpers cost a full user license each month, or can you switch seats off in winter?</li>
</ul>

<h2>Does a 1-to-3-tech sprinkler company need field service software?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>1 to 3 techs</td><td>A CRM that books start-ups and blowouts, answers repair calls and asks for reviews, plus light job tools</td><td>You can route a couple of trucks from one map. Your biggest lever is booking the season early.</td></tr>
<tr><td>5 to 10+ techs, an office</td><td>Jobber, Housecall Pro or ServiceTitan as the job system, with a CRM behind it</td><td>Hundreds of seasonal visits in a few weeks need real routing and dispatch.</td></tr>
</tbody>
</table>
<p>For the smaller company, ${A("https://fieldtask.io/features", "FieldTask")} is an add-on inside HighLevel that handles ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}, work orders that keep each property's history (handy for zone and controller notes), job photos and signatures, time tracking and invoices from finished jobs, all synced to the CRM. It keeps the customer list and the route in one place.</p>

<h2>What irrigation software doesn't do: fill the season early</h2>
<p>Every irrigation owner knows the fall phone call: "Can you blow out my system before the freeze this weekend?" When everyone calls the same week, you either turn people away or run crews into the dark. The fix isn't more routing. It's booking earlier.</p>
<ul>
<li><strong>Pre-booking campaigns.</strong> Text and email last year's customers in late summer with a booking link for blowouts, and again in late winter for start-ups. Then build routes from a full calendar instead of a ringing phone. Our ${A("/guides/home-service-marketing-calendar", "home service marketing calendar")} lays out the timing.</li>
<li><strong>Summer repair calls.</strong> A broken line or a dead zone in July is urgent to the homeowner. A missed-call text-back keeps them from calling someone else while your techs are digging.</li>
<li><strong>Install follow-up.</strong> New systems and smart controller upgrades are quoted and then forgotten. Two or three follow-ups win a share of them back.</li>
<li><strong>Reviews and the map.</strong> "Sprinkler repair near me" is a Google Maps search. Reviews and an active Google Business Profile decide the click. Asking every customer adds up quickly: Cooling Comfort, an HVAC company in Inglewood, got 30 Google reviews in 25 days from a list of past customers (${A("/results/cooling-comfort-google-reviews", "see the Cooling Comfort results")}). A blowout season gives you hundreds of chances to ask.</li>
</ul>
<p>For irrigation companies that also mow and maintain landscapes, our ${A("/guides/best-crm-for-landscapers", "best CRM for landscapers")} guide covers the wider picture.</p>

<h2>Where we fit</h2>
<p>We're TableTurnerr, a small, owner-run marketing company for home-service businesses. For an irrigation company we'd build the seasonal side in HighLevel: start-up and blowout pre-booking campaigns to your past customers, missed-call text-back or AI answering for summer repair calls, follow-up on install quotes, and a Google review request after every visit. Seasonal campaigns are part of {{PRICE:campaigns}}. If you already run Jobber, keep it; we connect through Jobber's official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan through Zapier or Make. Call (332) 333-1008 and you'll talk to an owner.</p>
`,
    faq: [
      ["What is the best software for an irrigation company?", "Jobber and Housecall Pro suit small to mid-size sprinkler companies; ServiceTitan suits large companies with call takers. Companies that also do landscape maintenance may prefer a landscaping platform. Small crews can run on a CRM with light job tools."],
      ["Can irrigation software schedule spring start-ups and fall blowouts?", "Yes. Jobber, Housecall Pro and ServiceTitan all handle recurring visits and routing, and ServiceTitan's irrigation page specifically pitches bulk booking for start-up and winterizing seasons. Getting customers to book early is the part you still have to drive."],
      ["How much does Jobber cost for an irrigation business?", "Jobber's pricing page listed Core at $49 a month for one user, Connect at $139, Grow at $199 and Plus at $499 with five users in December 2026, with $29 for each added user and lower prices on a yearly commitment."],
      ["How do irrigation companies avoid the fall blowout rush?", "Send last year's customers a booking link in late summer, fill the calendar early, then route from booked jobs. Late callers get the remaining open dates instead of overtime."],
      ["Does a small sprinkler company need field service software?", "Not always. With 1 to 3 techs, a CRM that books the season, answers repair calls and asks for reviews often does more. Dedicated field service software pays off once you're routing several crews."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw8);
