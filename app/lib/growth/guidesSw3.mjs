// "Software reviews" guides, batch 3 (added 2026-12-01 from Google Search Console). Search Console showed large
// impression counts with no clicks for "<trade> software reviews" queries ("hvac software reviews" 611, "plumbing
// software reviews" 546 ...). The intent: an owner shopping for software to run or grow the business wants honest
// reviews of the options. It is NOT "software for managing reviews". Every page carries the same theme: field service
// software (Jobber, Housecall Pro, ServiceTitan) runs the jobs you already have; a CRM with automations is built to get
// more jobs. Small crews (1-3 techs) often don't need a field service tool at all; growing crews (5-10+) should keep
// theirs and add a CRM behind it. These pages sit next to (and link to, instead of repeating) the "X vs Y" and
// "best CRM for <trade>" guides.
//
// Queries targeted:
// 1. appliance-repair-software-reviews: appliance repair software reviews, best appliance repair software, software
//    for appliance repair business. Intent: an appliance repair owner comparing job software, including warranty work.
// 2. pressure-washing-software-reviews: pressure washing software reviews, best pressure washing software, pressure
//    washing business software. Intent: a pressure washing / soft wash owner choosing quoting and scheduling software.
// 3. fence-company-software-reviews: fence company software reviews, fence contractor software, best software for
//    fence companies. Intent: a fence contractor choosing estimating, drawing and job software.
// 4. jobber-reviews: jobber reviews, is jobber worth it, jobber pros and cons, jobber pricing complaints.
//    Intent: a home-service owner deciding whether to buy (or keep) Jobber.
// 5. housecall-pro-reviews: housecall pro reviews, is housecall pro worth it, housecall pro complaints.
//    Intent: a home-service owner deciding whether to buy (or keep) Housecall Pro.
// 6. servicetitan-reviews: servicetitan reviews, is servicetitan worth it, servicetitan contract, servicetitan for
//    small business. Intent: an owner (often HVAC/plumbing) deciding whether ServiceTitan fits their size.
//
// Sources read 2026-12-01: Jobber pricing page and its pressure-washing and fence industry pages; Housecall Pro pricing
// page and its appliance-repair and pressure-washing industry pages; ServiceTitan pricing page and Terms of Use
// (updated September 16, 2026); Trustpilot pages for getjobber.com, housecallpro.com and servicetitan.com (scores and
// review themes as shown on December 1, 2026); ResponsiBid home page; ArcSite fence page; Rossware ServiceDesk help docs
// (electronic claims); Asurion ServiceBench service-provider page; HighLevel help article on the Jobber app.
// Capterra, G2 and Software Advice blocked automated reads, so no ratings from those sites are quoted.
// Fact-checked and edited 2026-12-01: vendor prices, plan features, Trustpilot scores and ServiceTitan's Terms of Use
// (sections 5(a) and 5(c)) re-read against the linked pages; the HighLevel Jobber article confirms two-way client sync.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. FieldTask claims limited to OWNER-FACTS.md and fieldtask.io/features.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pages (read 2026-12-01)
const J_PRICE = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const J_PW = (t = "Jobber's pressure washing page") => A("https://www.getjobber.com/industries/pressure-washing-software/", t);
const J_FENCE = (t = "Jobber's fence page") => A("https://www.getjobber.com/industries/fence-software/", t);
const HCP_PRICE = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_APPL = (t = "Housecall Pro's appliance repair page") => A("https://www.housecallpro.com/industries/appliance-repair-software/", t);
const HCP_PW = (t = "Housecall Pro's pressure washing page") => A("https://www.housecallpro.com/industries/pressure-washing-software/", t);
const ST_PRICE = (t = "ServiceTitan's pricing page") => A("https://www.servicetitan.com/pricing", t);
const ST_TERMS = (t = "ServiceTitan's Terms of Use") => A("https://www.servicetitan.com/legal/terms-of-use", t);
const RBID = (t = "ResponsiBid") => A("https://www.responsibid.com/", t);
const ARCSITE = (t = "ArcSite") => A("https://www.arcsite.com/fencemag", t);
const ROSS = (t = "Rossware's ServiceDesk help docs") => A("https://rossware-help-center.netlify.app/docs/main/finished-forms/electronic-claims", t);
const SBENCH = (t = "ServiceBench") => A("https://www.asurion.com/servicebench/service-provider/", t);
const HL_JOBBER = (t = "HighLevel's Jobber app") => A("https://help.gohighlevel.com/support/solutions/articles/155000005429", t);

// Review sites (as shown December 1, 2026)
const TP_J = (t = "Trustpilot") => A("https://www.trustpilot.com/review/getjobber.com", t);
const TP_HCP = (t = "Trustpilot") => A("https://www.trustpilot.com/review/housecallpro.com", t);
const TP_ST = (t = "Trustpilot") => A("https://www.trustpilot.com/review/servicetitan.com", t);

// Shared pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software yet? We import your customer list.`;
const FIELDTASK = `If you also need the job side, ${A("https://fieldtask.io/features", "FieldTask")} is a separate add-on that runs inside HighLevel: dispatch, scheduling and routes, work orders with the customer's history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM. Ask us about it.`;

export const guidesSw3 = [
  // ---------------------------------------------------------------- 1. Appliance repair
  {
    slug: "appliance-repair-software-reviews",
    path: "/guides/appliance-repair-software-reviews",
    title: "Appliance Repair Software Reviews: Honest Picks for 2026",
    description: "Appliance repair software reviews: Jobber, Housecall Pro, ServiceDesk and ServiceBench for warranty work, and what none of them do to bring in new customers.",
    h1: "Appliance repair software reviews: what fits your shop",
    lede: "For most appliance repair shops, Jobber or Housecall Pro handles scheduling, quotes, invoices and payments well, and shops doing a lot of manufacturer warranty work look at tools like Rossware's ServiceDesk that send claims to ServiceBench and ServicePower. A one- or two-tech shop often needs less than it's sold. None of these tools bring in new customers on their own, which is where a CRM comes in.",
    eyebrow: "Software reviews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a CRM that wins more repair calls?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you do mostly retail (homeowner-paid) repairs, Jobber or Housecall Pro will run your jobs well. If a big share of your work is manufacturer warranty, look at software that files claims with the warranty processors directly. If you're one to three techs, you may not need a full field service package at all: a CRM that answers every call, books the visit and asks for a Google review often matters more. Whatever you run, it won't make the phone ring by itself.</p></div>

<p>Appliance repair software reviews tend to mix two different jobs together: running the work you already have (schedule, parts, invoice, payment) and getting more work (calls answered, follow-up, reviews, repeat customers). Most job software is very good at the first. This page reviews the common options from an appliance repair owner's point of view, and is honest about where each one stops.</p>

<h2>What makes appliance repair software different?</h2>
<ul>
<li><strong>Two-visit jobs.</strong> Diagnose, order the part, come back. Your software has to track jobs waiting on parts so nothing gets lost.</li>
<li><strong>Model and serial numbers.</strong> You want them on the job record so the part order and any warranty claim are right the first time.</li>
<li><strong>Warranty work.</strong> Manufacturer and extended-warranty jobs come with their own paperwork and payment processors. Retail jobs don't.</li>
<li><strong>Diagnostic fees.</strong> Customers need to hear the fee before you arrive, and whether it comes off the repair.</li>
<li><strong>Repeat households.</strong> A family with a washer, dryer, fridge and range will call again if they remember your name.</li>
</ul>

<h2>Appliance repair software compared</h2>
<p>Prices and features below are as listed on each vendor's site on December 1, 2026. Check before you buy, because plans change.</p>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Retail repair shops, solo to mid-size crews</td><td>Clean quotes and invoices, online booking, easy to learn</td><td>Price climbs with users and tiers; some features are add-ons</td><td>Tiered, priced by number of users (${J_PRICE("pricing page")})</td></tr>
<tr><td>Housecall Pro</td><td>Retail repair shops that want a price book and parts tracking</td><td>Scheduling, dispatch, payments; ${HCP_APPL("its appliance page")} lists parts and inventory tracking and equipment details</td><td>Support and cancellation complaints on ${TP_HCP()}</td><td>Three tiers by users, add-ons priced separately (${HCP_PRICE("pricing page")})</td></tr>
<tr><td>Rossware ServiceDesk</td><td>Shops with lots of manufacturer warranty work</td><td>${ROSS()} describe handing claims directly to ServiceBench and ServicePower (other processors use an uploaded claims file)</td><td>Built around warranty work; the help docs are partly older, so ask for a demo of your own workflow</td><td>Ask the vendor</td></tr>
<tr><td>ServiceBench (Asurion)</td><td>Warranty claims, parts and manufacturer work</td><td>${SBENCH()} lists claims and invoicing, OEM interfaces and parts ordering for service providers</td><td>Ask how it fits with the tool you use for scheduling and invoicing</td><td>Ask the vendor</td></tr>
<tr><td>A CRM (we use HighLevel)</td><td>Getting and keeping customers</td><td>Missed-call text-back, AI answering, follow-up, Google review requests, reminders</td><td>Doesn't file warranty claims or manage parts</td><td>Monthly</td></tr>
</tbody>
</table>

<h2>Jobber for appliance repair</h2>
<p>Jobber is a general field service tool, not an appliance-specific one, and that's fine for most retail repair shops. ${J_PRICE()} listed Core at $49 a month for one user (no commitment), with online booking, quotes and invoices with online payments. Automated reminders, quote and invoice follow-ups and QuickBooks Online sync start on Connect, at $139 a month for one user. Every extra user is $29 a month. What owners like is that it's easy to learn. What they push back on is the bill growing as they add techs and add-ons. Our full ${A("/guides/jobber-reviews", "Jobber review")} covers the pros and cons in detail.</p>

<h2>Housecall Pro for appliance repair</h2>
<p>${HCP_APPL()} lists drag-and-drop scheduling, flat-rate estimates from a price book, parts and inventory tracking with parts recorded on site, equipment details, payments and QuickBooks sync. It doesn't name warranty tracking or model and serial fields, so ask in the demo. ${HCP_PRICE()} listed Basic at $79, Essentials at $189 and Max at $329 a month (billed monthly), with 1, 5 and 8 users. See our ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} for what owners say.</p>

<h2>What about manufacturer warranty work?</h2>
<p>If warranty jobs are a big part of your week, the claim side matters more than a pretty invoice. Claims usually go through processors such as ServiceBench and ServicePower. Software built around that, like Rossware's ServiceDesk, can hand each claim directly to ServiceBench or ServicePower instead of making you upload a claims file afterward. General tools like Jobber and Housecall Pro don't advertise that on the pages we read. Ask any vendor one simple question: <em>"Show me filing a warranty claim with my processor, start to finish."</em></p>

<h2>Do you need field service software at your size?</h2>
<table>
<thead><tr><th>Your shop</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>Solo or 1 to 3 techs, mostly retail</td><td>You may not need Jobber or Housecall Pro at all. A CRM can answer and text back every call, book the visit, send reminders and ask for a Google review. If you want work orders, job photos, signatures, time tracking and invoices too, FieldTask adds them inside the same CRM. See ${A("/features/work-orders-and-job-photos", "work orders and job photos")}.</td></tr>
<tr><td>5 to 10+ techs, a dispatcher</td><td>Keep Jobber or Housecall Pro (or the tool you already use). It's good at running a crew. Add a CRM behind it for the customer side.</td></tr>
<tr><td>Heavy warranty volume</td><td>A claims-focused system for warranty work, plus a CRM so retail customers keep calling you.</td></tr>
</tbody>
</table>
<p>Paying for features you never open is the most common reason small shops end up unhappy with their software. Count what you'll actually use in the first month.</p>

<h2>What appliance repair software doesn't do: get you customers</h2>
<p>Job software starts working once a customer is in the system. The money leaks happen before that:</p>
<ul>
<li><strong>Missed calls.</strong> A homeowner with a dead fridge calls the next shop if you don't pick up. A missed-call text or an AI that answers while you're on another call keeps them.</li>
<li><strong>Quotes that go quiet.</strong> "Is the $380 compressor repair worth it on a 9-year-old fridge?" needs a follow-up, not silence.</li>
<li><strong>Reviews.</strong> People pick an appliance tech from the Google map, and the map rewards recent reviews.</li>
<li><strong>Repeat households.</strong> A dryer vent or maintenance reminder months later brings back customers who already trust you.</li>
</ul>
<p>That's what a CRM with automations is for. Read ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} for where one ends and the other begins.</p>

<h2>How to set up appliance repair software so it pays off</h2>
<p>Whichever tool you pick, the same few settings decide whether it saves you time or just becomes another screen to update:</p>
<ol>
<li><strong>Add an "awaiting parts" status.</strong> Every diagnosed job that needs a part goes there, with the part number and the expected date. Look at that list every morning.</li>
<li><strong>Text the customer when the part arrives</strong> with two return times to pick from. Second visits that get booked fast are second visits that don't get cancelled.</li>
<li><strong>Put the diagnostic fee in writing before the visit,</strong> in the booking confirmation, and say whether it comes off the repair. Surprise fees turn into one-star reviews.</li>
<li><strong>Make model and serial number required</strong> on the job before the tech can close it. It saves the wrong-part reorder and the warranty rejection.</li>
<li><strong>Close every job the same day.</strong> The invoice, the payment link and the review request all depend on the job being marked done.</li>
<li><strong>Tag the appliance type and brand.</strong> A year later you can remind every household with an older washer, or every customer with a brand you service often.</li>
</ol>
<p>Repair-or-replace calls are part of the job too. When a repair costs close to a new machine, say so honestly. Customers who hear "it's not worth fixing" from you tend to call you first next time, and that's worth more than one repair ticket.</p>

<h2>Questions to ask before you buy</h2>
<ul>
<li>Can I track jobs waiting on parts, and see them all on one screen?</li>
<li>Where do model and serial numbers go, and do they show up on the invoice and the claim?</li>
<li>What does each extra tech cost, and which features are add-ons?</li>
<li>Is there a monthly option with no annual commitment?</li>
<li>Can I export my customers if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} We build and run a CRM on HighLevel for appliance repair shops: missed-call text-back, AI answering, booking with diagnostic-fee wording, estimate follow-up, a Google review request after every job and reminders that bring households back. It costs {{PRICE:crm}}. ${CONNECT} ${FIELDTASK}</p>
<p>See ${A("/industries/appliance-repair", "marketing for appliance repair")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is the best software for an appliance repair business?", "For mostly retail repairs, Jobber or Housecall Pro run scheduling, quotes, invoices and payments well. Shops with heavy manufacturer warranty work often want software that files claims with processors such as ServiceBench and ServicePower directly. Small shops may only need a CRM."],
      ["Does Jobber or Housecall Pro handle appliance warranty claims?", "Neither advertised direct warranty claim filing on the pages we read in December 2026. Rossware's ServiceDesk documents sending claims directly to ServiceBench and ServicePower. Ask any vendor to show you a claim from start to finish."],
      ["How much does appliance repair software cost?", "In December 2026, Jobber's pricing page listed plans from $49 a month for one user, and Housecall Pro's listed Basic at $79, Essentials at $189 and Max at $329 a month billed monthly. Warranty-focused tools quote on request."],
      ["Do I need field service software as a one-person appliance repair shop?", "Often not. A CRM that answers missed calls, books visits, sends reminders and asks for Google reviews may matter more. If you also want work orders, photos, signatures and invoices, an add-on like FieldTask can run them inside the same CRM."],
      ["Will appliance repair software get me more customers?", "Not by itself. It organizes jobs you already have. Getting more calls comes from answering every call, following up on quotes, getting Google reviews and reminding past customers, which is what a CRM with automations does."],
      ["Can I keep Jobber or Housecall Pro and add a CRM?", "Yes. That's the usual setup for growing shops: the job software runs the crew and the CRM handles calls, follow-up and reviews, sharing the same customer list."],
    ],
  },

  // ---------------------------------------------------------------- 2. Pressure washing
  {
    slug: "pressure-washing-software-reviews",
    path: "/guides/pressure-washing-software-reviews",
    title: "Pressure Washing Software Reviews: What Owners Should Buy",
    description: "Pressure washing software reviews: Jobber, Housecall Pro and ResponsiBid compared on quoting, scheduling and price, plus what a small crew really needs.",
    h1: "Pressure washing software reviews: what to buy at your size",
    lede: "For pressure washing and soft wash companies, Jobber and Housecall Pro both cover quotes with photos, scheduling, routes, invoices and payments, and ResponsiBid is the specialist for instant online quoting with packages and upsells. A one- or two-rig operation often doesn't need a full field service package. And no quoting tool fills your calendar in March: that takes reviews, follow-up and reminders.",
    eyebrow: "Software reviews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want more pressure washing jobs booked?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Jobber and Housecall Pro are solid all-rounders for a crew with a few rigs. ResponsiBid is worth a look if instant online quotes and add-on upsells are how you sell. If you're solo or running one or two rigs, a CRM that answers every call, follows up on quotes and asks every customer for a Google review usually does more for revenue than a bigger job package.</p></div>

<p>Most pressure washing software reviews compare feature lists. The better question for an owner is: <strong>what's actually costing you jobs?</strong> If it's messy scheduling and late invoices, buy job software. If it's quotes nobody follows up, calls you miss from a ladder, and a thin Google profile, software that runs jobs won't fix it. Here's an honest look at the options.</p>

<h2>What does a pressure washing business need from software?</h2>
<ul>
<li><strong>Fast quotes, ideally with photos.</strong> House wash, roof soft wash, driveway, deck, gutters: customers want a number quickly and like options.</li>
<li><strong>Add-ons.</strong> Gutter brightening, window rinse or sealing on top of the main job is where margin lives.</li>
<li><strong>Routes and weather.</strong> Rain days mean moving a whole day of jobs. Rescheduling has to be painless.</li>
<li><strong>Before-and-after photos</strong> for the customer, your website and your Google profile.</li>
<li><strong>Repeat work.</strong> Annual house washes and spring driveway cleanings are the easiest jobs you'll ever sell.</li>
</ul>

<h2>Pressure washing software compared</h2>
<p>Features and prices as listed on each vendor's site on December 1, 2026.</p>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Solo operators to multi-crew companies</td><td>${J_PW()} lists photo quotes with optional add-ons, automatic quote follow-ups, route optimization, before-and-after photos and Tap to Pay</td><td>Cost rises as you add users and add-ons</td><td>Tiered by users; ${J_PRICE("from $49 a month")} for one user</td></tr>
<tr><td>Housecall Pro</td><td>Crews that want recurring jobs and a price book</td><td>${HCP_PW()} lists one-time and recurring jobs, route optimization, multi-option quotes, on-my-way texts and review requests</td><td>Support and cancellation complaints on ${TP_HCP()}</td><td>Three tiers by users (${HCP_PRICE("pricing page")})</td></tr>
<tr><td>ResponsiBid</td><td>Companies that sell through instant online quotes</td><td>${RBID()} lists instant website quoting, packages and upsells, automatic follow-up, and connections to Jobber and Housecall Pro</td><td>It's another tool to pay for if you also run job software</td><td>Plans on its own pricing page; free account offered</td></tr>
<tr><td>A CRM (we use HighLevel)</td><td>Winning more jobs and repeat washes</td><td>Missed-call text-back, AI answering, follow-up, Google review requests, seasonal campaigns</td><td>Not built for route optimization unless you add a field tool</td><td>Monthly</td></tr>
</tbody>
</table>

<h2>Jobber for pressure washing</h2>
<p>Jobber is the name most pressure washing owners hear first, and for good reason: quotes look professional, customers approve and pay online, and the app is easy for a new hire. The catch for a pressure washing company is where the selling features sit. On ${J_PRICE()} in December 2026 (monthly, no commitment), automatic quote follow-ups started on Connect ($139 a month for one user), and optional line items, the feature that lets a customer tick gutter brightening or sealing onto a house wash, were listed on Grow ($199 for one user). Core at $49 covers booking, quotes and invoices without those. Extra users were $29 each. Read our full ${A("/guides/jobber-reviews", "Jobber review")}.</p>

<h2>Housecall Pro for pressure washing</h2>
<p>Housecall Pro covers the same ground with a slightly different split. ${HCP_PRICE()} listed Basic at $79 a month for one user with online booking, scheduling, estimates and review management; routes and QuickBooks sync from Essentials ($189, 5 users); and route optimization and recurring service plans on Max ($329, 8 users). Reviewers on ${TP_HCP()} praise the scheduling and calendar and complain most about support and cancelling. Our ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} has the detail.</p>

<h2>ResponsiBid and instant quoting</h2>
<p>If your website gets traffic and customers want a price without a phone call, an instant quote tool can close jobs while you're on a roof. ResponsiBid is built around window cleaning and pressure washing, with packages and add-ons so every quote is priced the same way. Many companies pair it with Jobber or Housecall Pro. Just add up the two bills before you commit, and remember instant quotes only help if people find your website in the first place.</p>

<h2>How should you quote in pressure washing software?</h2>
<p>Whatever tool you use, set up quotes the same way every time so your prices don't depend on how tired you were when you wrote them:</p>
<ul>
<li><strong>Build packages, not one-off line items.</strong> House wash, house wash plus driveway, full exterior. Customers choose faster from three clear options.</li>
<li><strong>Price add-ons in advance:</strong> gutter brightening, window rinse, deck sealing, fence cleaning. Offer them on every quote.</li>
<li><strong>Use photos.</strong> A photo of the north wall with algae on it explains the price better than a paragraph.</li>
<li><strong>Write the weather rule into the quote:</strong> what happens on a rain day and how you'll reschedule.</li>
<li><strong>Ask for the deposit on big jobs</strong> (roofs, commercial flatwork) when they approve.</li>
</ul>

<h2>Rain days, routes and repeat work</h2>
<p>A rain day can push a week of jobs. Pick software where moving a job is a drag on the calendar and the customer gets a text automatically. Group jobs by area so a rescheduled day doesn't send you across town. And mark every residential customer for a reminder 11 or 12 months later: an annual house wash is the cheapest job you'll ever book, if you remember to ask (with the customer's OK to text them).</p>

<h2>Do you need field service software at your size?</h2>
<table>
<thead><tr><th>Your business</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>Solo or 1 to 3 people, one or two rigs</td><td>Often no Jobber or Housecall Pro needed. A CRM can take bookings, text quotes, follow up, collect Google reviews and remind last year's customers. If you want scheduling and routes, work orders, job photos and invoices too, FieldTask runs those inside the same CRM. See ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}.</td></tr>
<tr><td>5 to 10+ people, several rigs</td><td>Jobber or Housecall Pro earns its keep running the crews. Keep it, and put a CRM behind it for the selling side.</td></tr>
</tbody>
</table>

<h2>What pressure washing software doesn't do: get you customers</h2>
<p>Every tool above starts after someone asks for a quote. The jobs you lose before that never show up in any report:</p>
<ul>
<li><strong>Calls missed on the job.</strong> You can't answer with a wand in your hand. A text back or an AI answer in seconds keeps the lead.</li>
<li><strong>Quotes that stall.</strong> "Still want the house and driveway done before the party?" closes jobs that silence loses.</li>
<li><strong>Google reviews with photos.</strong> Before-and-after pictures in reviews sell the next job on the map.</li>
<li><strong>Spring reminders.</strong> A text to last year's customers in March fills April. Do it with their consent.</li>
</ul>
<p>Those are CRM jobs. More on what to automate in ${A("/guides/best-crm-for-pressure-washing", "the best CRM for pressure washing")}, and the difference in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you buy</h2>
<ul>
<li>Which plan includes quote follow-ups, reminders and routes, and what does it cost for my number of users?</li>
<li>Can customers see options and add-ons and approve them online?</li>
<li>How easy is it to move a whole day of jobs when it rains?</li>
<li>Which features are add-ons with their own monthly price?</li>
<li>Is there a month-to-month option, and can I export my customers if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For pressure washing companies we set up and run a HighLevel CRM: missed-call text-back, AI answering, quote follow-up that stops when the customer replies, a Google review request after every job and spring and fall campaigns to past customers. It costs {{PRICE:crm}}. ${CONNECT} ${FIELDTASK}</p>
<p>See ${A("/marketing/pressure-washing", "marketing for pressure washing companies")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is the best software for a pressure washing business?", "Jobber and Housecall Pro are the common all-rounders for quotes, scheduling, routes and payments. ResponsiBid is a specialist for instant online quoting with packages and upsells. Solo operators often do better with a CRM that answers calls, follows up and gets Google reviews."],
      ["How much does pressure washing software cost?", "In December 2026, Jobber's pricing page listed plans from $49 a month for one user, and Housecall Pro listed $79, $189 and $329 a month billed monthly. ResponsiBid lists its plans on its own pricing page and offers a free account."],
      ["Does Jobber work for pressure washing?", "Yes. Jobber's pressure washing page lists photo quotes with optional add-ons, quote follow-ups, route optimization, before-and-after photos and on-site payment. Some of those sit on higher plans, so check which plan you need."],
      ["Do I need ResponsiBid if I already have Jobber?", "Only if instant online quotes are a big part of how you sell. ResponsiBid connects to Jobber and Housecall Pro, so they can work together, but it's a second bill."],
      ["Will software get my pressure washing business more customers?", "Job software organizes the work you already won. More customers come from answering every call, following up on quotes, Google reviews and reminding past customers each season, which is what a CRM with automations does."],
      ["Can a one-person pressure washing business skip Jobber?", "Often, yes. A CRM can handle booking, quotes by text, follow-up and reviews, and an add-on like FieldTask can add scheduling, routes, job photos and invoices inside the same system."],
    ],
  },

  // ---------------------------------------------------------------- 3. Fence companies
  {
    slug: "fence-company-software-reviews",
    path: "/guides/fence-company-software-reviews",
    title: "Fence Company Software Reviews: Estimating, Jobs and Leads",
    description: "Fence company software reviews: Jobber, Housecall Pro and ArcSite for drawings and takeoffs, and why steady quote follow-up wins more fence jobs.",
    h1: "Fence company software reviews: what to use for quotes, jobs and leads",
    lede: "Fence contractors usually need two kinds of software: something to draw the fence line and turn it into a material list and price, and something to schedule crews, invoice and get paid. ArcSite covers the drawing side, and Jobber or Housecall Pro covers the jobs. Neither one follows up on the quote the homeowner is sitting on, and that's where most fence jobs are lost.",
    eyebrow: "Software reviews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every fence quote followed up?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if drawing and material takeoffs eat your evenings, a fence drawing tool like ArcSite earns its keep. For scheduling crews, invoices and payments, Jobber and Housecall Pro are both good. Small fence companies with one or two crews often don't need a full field service package; they need every lead answered and every quote followed up. That part is a CRM's job.</p></div>

<p>Fence company software reviews often skip the part of the business that decides whether you grow: the weeks between the estimate and the yes. Homeowners collect three quotes, wait for the HOA, talk to the neighbor about splitting the cost, and pick whoever stayed in touch. Here's an honest look at the software fence contractors use, and where each one stops.</p>

<h2>What does a fence company need from software?</h2>
<ul>
<li><strong>Drawing and takeoffs.</strong> Linear feet, posts, panels, gates, concrete. Getting the material list right protects your margin.</li>
<li><strong>Options on the quote.</strong> Wood vs vinyl vs aluminum, 4 ft vs 6 ft, an extra gate. Good-better-best sells.</li>
<li><strong>Deposits</strong> before you order materials.</li>
<li><strong>Crew scheduling</strong> around material delivery, utility locates and weather.</li>
<li><strong>Follow-up</strong> through HOA approval and neighbor conversations, which can take weeks.</li>
</ul>
<p>There's also the paperwork around the job: utility locate requests before you dig, permits in some towns, HOA approval letters, and a property-line conversation now and then. You don't need software for every one of those, but you do need one place where the job notes, photos and documents live, so whoever goes to the site knows what was promised and where the lines are.</p>

<h2>Fence company software compared</h2>
<p>Features and prices as listed on each vendor's site on December 1, 2026.</p>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Running jobs, quotes and payments</td><td>${J_FENCE()} lists optional line items, quote follow-ups, wood, chain link and electric fence checklists, on-my-way texts and consumer financing</td><td>Price grows with users and tiers; no fence drawing tool</td><td>Tiered by users (${J_PRICE("pricing page")})</td></tr>
<tr><td>Housecall Pro</td><td>Running jobs with a price book</td><td>Scheduling, estimates, payments, consumer financing and a price book on every plan</td><td>Support and cancellation complaints on ${TP_HCP()}</td><td>Three tiers by users (${HCP_PRICE("pricing page")})</td></tr>
<tr><td>ArcSite</td><td>Drawing the fence and building the takeoff on site</td><td>${ARCSITE()} says you can draw the layout, generate the material takeoff and send a proposal before leaving the property; it names Jobber, Housecall Pro and QuickBooks among its integrations</td><td>A separate tool and bill on top of your job software</td><td>Plans on its pricing page; 14-day trial</td></tr>
<tr><td>A CRM (we use HighLevel)</td><td>Winning the job: answering leads, following up, reviews</td><td>Missed-call text-back, AI answering, long quote follow-up, Google review requests</td><td>Doesn't draw fences or do takeoffs</td><td>Monthly</td></tr>
</tbody>
</table>

<h2>Jobber for fence companies</h2>
<p>Jobber markets directly to fence contractors, and the pieces fit the trade: optional line items for upgrades, quote approvals and deposits, follow-ups on unapproved quotes and checklists by fence type. Check the plan, though: on ${J_PRICE()} in December 2026, automated quote follow-ups started on Connect ($139 a month for one user, no commitment), optional line items on Grow ($199), and extra users were $29 a month each. What it doesn't do is draw the fence. Owners who measure with a wheel and sketch on paper still type the material list by hand. Our ${A("/guides/jobber-reviews", "Jobber review")} covers the pros and cons in more depth.</p>

<h2>Housecall Pro for fence companies</h2>
<p>Housecall Pro is a general home-service tool. ${HCP_PRICE()} listed scheduling, estimates, payments, consumer financing and a price book on every plan, from Basic at $79 a month for one user. It's a reasonable choice for a fence company that already likes how it works, but it isn't built around fence drawings either.</p>

<h2>Fence drawing and estimating tools</h2>
<p>For bigger fence companies, the drawing tool is often the one the estimators love most. ArcSite lets you sketch the layout on a tablet, place panels, posts and gates, and turn it into a material list and a proposal with the drawing attached. <a href="https://fence.cloud/" rel="noopener">Fence Cloud</a> is estimating software made only for fence companies: pick the style and run lengths and it builds the material list and the price. <a href="https://www.visualfencepro.com/" rel="noopener">Visual Fence Pro</a> draws fence lines on a satellite map by address, so you can price some jobs before you drive out, and shows the new fence on the customer's yard. ArcSite is also the American Fence Association's software partner. Ask any vendor to quote one of your real jobs live in the demo. If the material list it produces matches what you'd order, it's worth a trial.</p>

<h2>Do you need field service software at your size?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>Owner plus one or two crews</td><td>Often no Jobber or Housecall Pro needed. A CRM can answer leads, book estimates, send the quote, follow up for weeks and ask for a Google review after install. If you want work orders, job photos, signatures and invoices too, FieldTask runs those inside the same CRM. See ${A("/features/work-orders-and-job-photos", "work orders and job photos")}.</td></tr>
<tr><td>Several crews, an office person, 5 to 10+ installers</td><td>Keep Jobber or Housecall Pro for crews and payments, and a drawing tool if your estimators need it. Add a CRM behind them for leads and follow-up.</td></tr>
</tbody>
</table>

<h2>What fence software doesn't do: get you customers</h2>
<p>A fence is a considered purchase. The company that wins is usually the one that answered first and stayed in touch:</p>
<ul>
<li><strong>Answer every lead fast.</strong> Fence leads call several companies. A text back in seconds puts you first in line.</li>
<li><strong>Follow up for weeks, not days.</strong> Check in after HOA approval, before material prices change, before spring. Stop the moment they reply. See ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Google reviews with photos</strong> of finished fences sell the next job in the same neighborhood.</li>
<li><strong>Neighbors.</strong> A new fence is visible from the street. A referral ask a few weeks after install is cheap marketing.</li>
</ul>
<p>Job software sends a few reminders on a quote. A CRM runs the whole conversation. More on that in ${A("/guides/best-crm-for-fence-companies", "the best CRM for fence companies")}.</p>

<h2>A quote follow-up plan for fence jobs</h2>
<p>Whatever software you use, this is the follow-up that wins fence jobs. Stop the moment the homeowner replies:</p>
<ol>
<li><strong>Same day:</strong> send the quote with the drawing, the options and the price for each.</li>
<li><strong>Day 2:</strong> answer the question they're probably asking: "Do you handle the HOA paperwork?" or "How long does vinyl last?"</li>
<li><strong>Day 5:</strong> a short call from the person who measured.</li>
<li><strong>Day 10:</strong> photos of a finished fence of the same style nearby.</li>
<li><strong>Day 21:</strong> "Did the HOA approve it? Happy to send anything they need."</li>
<li><strong>Monthly after that:</strong> a light check-in before spring or before a material price change, until they say yes or no.</li>
</ol>
<p>Job software usually sends a few automatic reminders on an open quote. A longer, more personal sequence like this one is where a CRM earns its keep.</p>

<h2>Questions to ask before you buy</h2>
<ul>
<li>Can I put good-better-best options on one quote and let the homeowner pick?</li>
<li>Can I collect a deposit when the quote is approved, before I order materials?</li>
<li>Does it connect to my drawing or estimating tool, or will I retype the material list?</li>
<li>Can I attach the drawing, HOA letter and locate ticket to the job so the crew sees them?</li>
<li>What does each extra crew lead or office user cost, and can I take my customers and quotes with me if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For fence companies we set up and run a HighLevel CRM: missed-call text-back, AI answering, estimate booking, quote follow-up that runs for weeks and stops when the homeowner replies, Google review requests after install and referral asks. It costs {{PRICE:crm}}. ${CONNECT} ${FIELDTASK}</p>
<p>See ${A("/marketing/fence-companies", "marketing for fence companies")}, the ${A("/guides/fence-company-marketing-guide", "fence company marketing guide")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is the best software for a fence company?", "Most fence companies pair a job tool (Jobber or Housecall Pro) for scheduling, invoices and payments with a drawing and takeoff tool such as ArcSite if estimating takes a lot of time. A CRM handles leads, quote follow-up and reviews."],
      ["Does Jobber work for fence contractors?", "Yes. Jobber's fence page lists optional line items, quote follow-ups, fence-type checklists, on-my-way texts and consumer financing. It doesn't draw fences or build material takeoffs."],
      ["What software draws fence layouts and material lists?", "ArcSite says it lets you draw the layout, generate the material takeoff and send a proposal on site, and lists Jobber, Housecall Pro and QuickBooks among its integrations. Other fence-specific estimating tools exist; test them on a real job."],
      ["Do small fence companies need field service software?", "Often not. With one or two crews, answering every lead and following up on every quote matters more. A CRM can do that, and an add-on like FieldTask can add work orders, job photos and invoices inside it."],
      ["Why do fence quotes go cold?", "Homeowners wait on HOA approval, neighbors and other quotes. The company that keeps in touch for weeks, politely and with answers, usually wins. One quote and one reminder isn't enough."],
      ["How much does fence company software cost?", "In December 2026, Jobber listed plans from $49 a month for one user and Housecall Pro from $79 a month billed monthly. ArcSite lists its plans on its own pricing page and offers a 14-day trial."],
    ],
  },

  // ---------------------------------------------------------------- 4. Jobber reviews
  {
    slug: "jobber-reviews",
    path: "/guides/jobber-reviews",
    title: "Jobber Reviews 2026: Is Jobber Worth It for Home Services?",
    description: "Jobber reviews from a home-service owner's view: what it does well, what owners complain about, pricing by crew size, and what it won't do to win jobs.",
    h1: "Jobber reviews: is Jobber worth it in 2026?",
    lede: "Jobber is worth it for most home-service businesses with a few techs or more: it makes quoting, scheduling, invoicing and getting paid simple, and reviewers often praise how easy it is and how helpful support is. The common complaints are about cost, which climbs as you add users and move up tiers, and features split across plans and add-ons. Solo owners and 1-3 tech shops should check whether they'll use enough of it to justify the bill.",
    eyebrow: "Software reviews", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a CRM working behind Jobber?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Jobber is good software. It runs quotes, scheduling, invoices and payments cleanly, and it's easy for techs to learn. It gets more expensive as you add people and want automations: on its pricing page in December 2026, Core started at $49 a month for one user, Connect (where automated reminders and quote follow-ups begin) at $139, and each extra user cost $29. For a growing crew it's usually money well spent. For a solo owner, it can be more than you need. And like any job software, it organizes the work you win; it doesn't do your marketing for you.</p></div>

<p>This Jobber review looks at it from a home-service owner's side: what you get on each plan, what reviewers praise and complain about, what it costs at your crew size, and where you'd need something else. It's meant to help you decide, not to talk you out of it. If Jobber fits, buy it.</p>

<h2>What is Jobber?</h2>
<p>Jobber is field service management software for home-service businesses: lawn care, cleaning, HVAC, plumbing, pressure washing, handyman and more. It handles the life of a job: a request comes in, you send a quote, the customer approves it online, you schedule the visit, the tech does the work on the app, and you invoice and get paid. Customers get a Client Hub where they can request work, approve quotes and pay.</p>

<h2>What do owners like about Jobber?</h2>
<ul>
<li><strong>It's easy.</strong> Positive reviews on ${TP_J()} often describe it as easy to use and helpful for running the business.</li>
<li><strong>Quotes and invoices look professional.</strong> Customers approve and pay online, which shortens the time to get paid.</li>
<li><strong>Support.</strong> Responsive, friendly support is the most common praise in those reviews, and in December 2026 Trustpilot showed Jobber replying to 92% of negative reviews.</li>
<li><strong>A low starting price and a trial.</strong> Core is the cheapest way in, and the 14-day trial gives full Grow-plan access without a credit card.</li>
<li><strong>Month-to-month is available.</strong> You can pay a bit more and cancel any time, or commit for a year to get a lower rate.</li>
</ul>
<p>As of December 1, 2026, ${TP_J("Jobber's Trustpilot page")} showed a TrustScore of 4.1 from 236 reviews (70% five-star, 19% one-star). Trustpilot notes that Jobber hasn't recently invited customers to review, so the reviews may not be representative either way.</p>

<h2>What do owners complain about in Jobber reviews?</h2>
<p>Negative reviews cluster around a few themes. These are individual owners' experiences, not verified facts, but they're worth knowing before you buy:</p>
<ul>
<li><strong>Price going up.</strong> Some reviewers on ${TP_J()} say Jobber keeps raising prices.</li>
<li><strong>Features locked to higher tiers.</strong> One reviewer complained that review requests sit behind a higher plan. That matches the pricing page, where most automations start on Connect or Grow and marketing tools are add-ons.</li>
<li><strong>Reporting.</strong> Limited reporting comes up in complaints.</li>
<li><strong>Moving data.</strong> One reviewer described trouble moving customer records and history in.</li>
<li><strong>Support, sometimes.</strong> Most reviewers praise support, but a few say an issue went unanswered.</li>
</ul>

<h2>How much does Jobber cost?</h2>
<p>Here's what ${J_PRICE()} listed in December 2026, billed monthly with no commitment. Committing for a year or paying annually lowers these prices.</p>
<table>
<thead><tr><th>Plan</th><th>1 user</th><th>5 users</th><th>15 users</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Core</td><td>$49</td><td>n/a</td><td>n/a</td><td>Online booking, scheduling, quotes, invoices with online payments, a website, reporting</td></tr>
<tr><td>Connect</td><td>$139</td><td>$199</td><td>$399</td><td>Automated reminders, quote and invoice follow-ups, QuickBooks Online sync, time and expense tracking</td></tr>
<tr><td>Grow</td><td>$199</td><td>$299</td><td>$499</td><td>Upsell line items, job costing, two-way texting, custom workflow automations</td></tr>
<tr><td>Plus</td><td>n/a</td><td>$499</td><td>$699</td><td>Crew scheduling, custom reports, Pipeline, Marketing Suite, AI Receptionist, dedicated onboarding</td></tr>
</tbody>
</table>
<p>Extra users were $29 a month each. Add-ons listed: Marketing Suite ($99 a month), AI Receptionist ($99) and Pipeline ($49), all included on Plus. Two contract notes from the same page: on the 1-year commitment, canceling during the year doesn't stop billing until the term ends, and annual prepayment is non-refundable. The page also says subscriptions renew automatically unless you turn off auto-renewal. None of that is unusual, but pick the month-to-month option until you're sure.</p>

<h2>Is Jobber worth it? It depends on crew size</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Core is cheap, but the automations most owners want (reminders, quote follow-ups) start at $139 a month. If your real problem is missed calls and quiet quotes, a CRM may do more for you.</td></tr>
<tr><td>1 to 3 techs</td><td>Worth a trial, but count the features you'll use. Many small shops pay for a lot they never open. A CRM plus a light job add-on can cover the same ground.</td></tr>
<tr><td>5 to 10+ techs</td><td>This is where Jobber shines: scheduling a crew, keeping techs on the app, getting paid faster. Connect or Grow for 5 to 10 users ran $199 to $399 a month. Keep it.</td></tr>
<tr><td>20+ techs with dispatchers</td><td>Jobber still works, but compare against heavier tools. See ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</td></tr>
</tbody>
</table>

<h2>What Jobber doesn't do: get you new customers</h2>
<p>Jobber has been adding sales and marketing tools: a website on every plan, Marketing Suite and an AI Receptionist as add-ons, and Pipeline on Plus. If those cover what you need, good. But Jobber is built around the job, and the work that grows a home-service business mostly happens before a job exists and long after it's done:</p>
<ul>
<li>Answering or texting back every missed call within seconds, from every source.</li>
<li>Following up on estimates for weeks until the customer says yes or no.</li>
<li>Asking every customer for a Google review, and replying to reviews.</li>
<li>Seasonal and win-back campaigns to everyone who's ever booked.</li>
<li>Your Google Business Profile, local SEO and website, which is where the calls come from.</li>
</ul>
<p>Software can automate some of this. Somebody still has to write the messages, set up the timing, keep the profile active and watch what works. That's the gap a CRM with someone running it fills. See ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} and ${A("/guides/jobber-automations", "the Jobber automations worth setting up")}.</p>

<h2>Which problem are you trying to solve?</h2>
<table>
<thead><tr><th>If your problem is...</th><th>Jobber helps?</th><th>What else you need</th></tr></thead>
<tbody>
<tr><td>Double-booked techs, paper schedules</td><td>Yes, this is its strength</td><td>Nothing</td></tr>
<tr><td>Slow invoices and late payments</td><td>Yes: online invoices, payments, follow-ups (from Connect)</td><td>Nothing</td></tr>
<tr><td>Calls going to voicemail</td><td>Partly, with the AI Receptionist add-on</td><td>Missed-call text-back and answering across every number and channel</td></tr>
<tr><td>Quotes that go quiet</td><td>Yes for automatic follow-ups (from Connect)</td><td>Longer, personal follow-up for big-ticket jobs</td></tr>
<tr><td>Too few Google reviews</td><td>Depends on plan and add-ons</td><td>A review request after every job, sent the same way every time</td></tr>
<tr><td>Not enough new leads</td><td>Not really</td><td>Google Business Profile, local SEO, website, campaigns</td></tr>
</tbody>
</table>

<h2>If you buy Jobber: setup tips</h2>
<ol>
<li><strong>Start month-to-month.</strong> Switch to a commitment once you know you'll stay.</li>
<li><strong>Put Jobber's request form on your website</strong> so web leads land in Jobber by themselves. See our <a href="/guides/jobber-website-integration">Jobber website integration guide</a>.</li>
<li><strong>Turn on quote and invoice follow-ups on day one,</strong> if your plan has them. They're the fastest payback in the product.</li>
<li><strong>Build quote templates</strong> for your five most common jobs so every tech prices the same way.</li>
<li><strong>Connect QuickBooks Online</strong> before you send your first invoice, not after three months of double entry.</li>
<li><strong>Make "close the job on the app" a rule.</strong> Invoices, payments and anything automated after the job depend on it.</li>
<li><strong>Clean up your customer list when you import it.</strong> One record per household, with a mobile number and email.</li>
</ol>

<h2>Small shops: do you need Jobber at all?</h2>
<p>For a one- to three-tech business, a common pattern goes like this: Jobber gets bought for scheduling and invoicing, the owner uses a fraction of it, and the real problem (calls going to voicemail, quotes nobody chases) stays the same. A CRM in HighLevel can take leads, book visits, follow up, collect reviews and text customers. If you also need the job side, FieldTask runs dispatch, scheduling and routes, work orders, job photos and signatures, time tracking and invoices inside it. See ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")}. For a head-to-head, read ${A("/guides/gohighlevel-vs-jobber", "GoHighLevel vs Jobber")}.</p>

<h2>Who should skip Jobber?</h2>
<ul>
<li><strong>Owners who mostly need the phone answered.</strong> If you lose more work to voicemail than to scheduling mistakes, fix that first.</li>
<li><strong>Shops that live on long sales cycles</strong> (remodeling, roofing replacements, big installs), where months of follow-up decide the job. A CRM pipeline fits that better.</li>
<li><strong>Large shops with a call center and memberships</strong> that need heavier reporting and payroll, who may outgrow it.</li>
<li><strong>Anyone who won't use the app daily.</strong> Job software only pays off if techs close jobs on it.</li>
</ul>
<p>Everyone else, especially a crew of five or more doing repeat residential work, should at least run the free trial.</p>

<h2>Jobber vs the alternatives</h2>
<p>The usual comparison is Housecall Pro: similar job features, a different split across plans, and a different set of complaints. Our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} guide covers it. If Jobber isn't right for you, see ${A("/guides/jobber-alternatives", "Jobber alternatives")}.</p>

<h2>Questions to ask before you buy Jobber</h2>
<ul>
<li>Which plan has the features I'll use in month one, not month twelve?</li>
<li>How many users will I need in a year, and what will that cost?</li>
<li>Which features are add-ons on my plan?</li>
<li>Monthly with no commitment, or a year's commitment for a lower price?</li>
<li>Can I export customers, jobs and invoices if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} If you run Jobber, keep it. We connect our HighLevel CRM to ${A("/integrations/jobber", "Jobber as an official integration")}, and ${HL_JOBBER()} keeps client details (names, phones, emails, addresses) in sync both ways. We run the parts Jobber isn't built around: missed-call text-back, AI answering, estimate follow-up, Google review requests after every job, seasonal campaigns, and your Google Business Profile and SEO if you want them. The CRM costs {{PRICE:crm}}. If you're a small shop that doesn't need Jobber, we can set up the CRM with FieldTask instead.</p>
`,
    faq: [
      ["Is Jobber worth it?", "For most home-service businesses with several techs, yes: it makes quoting, scheduling, invoicing and payments easy. Solo owners and very small shops should check whether they'll use enough of it, because the automations most owners want start on the Connect plan."],
      ["How much does Jobber cost per month?", "On Jobber's pricing page in December 2026, billed monthly with no commitment, Core was $49 for one user, Connect $139 for one user up to $399 for 15, Grow $199 to $499 and Plus $499 to $699, with extra users at $29 a month each. Committing for a year lowers the price."],
      ["What are the most common complaints about Jobber?", "On review sites, owners mention price increases, features locked to higher tiers or add-ons, limited reporting and occasional trouble moving data in. Many reviewers also praise its ease of use and support."],
      ["Does Jobber have a contract?", "You can choose monthly with no commitment, a 1-year commitment billed monthly, or annual prepayment. On the 1-year option, canceling doesn't stop billing until the term ends, and annual prepayment is non-refundable, according to Jobber's pricing page."],
      ["Does Jobber help you get more customers?", "It has some marketing tools, including a website and add-ons such as Marketing Suite and an AI Receptionist. It's built around running jobs, though. Answering every lead, long estimate follow-up, Google reviews, campaigns and SEO are usually handled by a CRM and someone running it."],
      ["Can I use a CRM with Jobber?", "Yes. We connect our HighLevel CRM to Jobber as an official integration. HighLevel's own help article on its Jobber app describes a two-way sync of client details such as names, phones, emails and addresses."],
      ["Is Jobber good for a one-person business?", "It can be, especially on Core. But if your bigger problem is missed calls and quotes that go quiet, a CRM may help more, and an add-on like FieldTask can cover scheduling, work orders and invoices inside it."],
    ],
  },

  // ---------------------------------------------------------------- 5. Housecall Pro reviews
  {
    slug: "housecall-pro-reviews",
    path: "/guides/housecall-pro-reviews",
    title: "Housecall Pro Reviews 2026: Is It Worth It for Your Crew?",
    description: "Housecall Pro reviews from an owner's view: what it does well, common complaints, pricing by plan and crew size, and what it won't do to win customers.",
    h1: "Housecall Pro reviews: is Housecall Pro worth it?",
    lede: "Housecall Pro is a capable all-in-one tool for running a home-service crew: scheduling, dispatch, estimates, invoices, payments and a price book are on every plan, and owners like the mobile app and payment tools. The complaints in reviews are mostly about support, cancellations and cost as you add add-ons. It fits crews of about 3 to 10+ best; solo owners may pay for more than they use.",
    eyebrow: "Software reviews", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a CRM working behind Housecall Pro?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Housecall Pro does the job side well. On its pricing page in December 2026, billed monthly, Basic was $79 for one user, Essentials $189 for five, and Max $329 for eight, with a 14-day free trial and no long-term contract. Reviews are split: owners praise scheduling, dispatch and payments, and complain about support, cancellation and add-ons. It's a good fit for a growing crew. It won't bring you new customers on its own.</p></div>

<p>This Housecall Pro review gives it credit where it's earned, lays out the complaints that show up in reviews, and explains who it fits by crew size. If it's right for you, buy it.</p>

<h2>What is Housecall Pro?</h2>
<p>Housecall Pro is field service management software for home-service trades: HVAC, plumbing, electrical, cleaning, pressure washing, appliance repair and more. It covers booking, scheduling and dispatching, estimates, invoices, payments and financing, a price book, job costing and a mobile app for techs. It also sells add-ons, from an AI call answering service to payroll, websites and marketing campaigns.</p>
<p>A few details matter more than they look on a feature list. The pricing page says every plan includes live phone and chat support, the iOS and Android app, a Spanish app language option and offline viewing, which helps techs in basements and rural areas. Consumer financing is on every plan too, which can help close bigger repair and replacement tickets. Like any job software, it pays off most when the office books and dispatches in it and every tech closes every job on the app.</p>

<h2>What do owners like about Housecall Pro?</h2>
<ul>
<li><strong>Core job tools.</strong> Positive reviews on ${TP_HCP()} credit scheduling, the calendar, dispatch, invoicing and customer communication.</li>
<li><strong>Getting paid in the field.</strong> Card payments and tap to pay are built into the app, and one reviewer who switched from another tool says tap to pay works even with a weak signal.</li>
<li><strong>A lot on the base plan.</strong> ${HCP_PRICE()} listed online booking, scheduling and dispatch, estimates and invoices with automated reminders, payments and consumer financing, a price book, job costing and review management on Basic.</li>
<li><strong>No long-term contract.</strong> The pricing page says you can cancel any time, and the 14-day trial gives full Max access without a credit card.</li>
<li><strong>Frequent updates.</strong> Some reviewers like how often new features arrive.</li>
</ul>

<h2>What do owners complain about in Housecall Pro reviews?</h2>
<p>As of December 1, 2026, ${TP_HCP("Housecall Pro's Trustpilot page")} showed a TrustScore of 2.9 from 714 reviews, with 56% five-star and 26% one-star. Trustpilot notes the company hasn't recently invited reviews, so they may not be representative, and Housecall Pro replied to 95% of negative reviews. The complaint themes, which are individual owners' accounts:</p>
<ul>
<li><strong>Support.</strong> Slow responses and missed onboarding appointments.</li>
<li><strong>Cancellation and billing.</strong> Several reviewers describe trouble cancelling, including being put on hold status instead of cancelled, and charges after cancelling.</li>
<li><strong>Price changes.</strong> At least one reviewer reported a steep price increase.</li>
<li><strong>Feature changes.</strong> Split message threads, limited search, a redesigned menu and clunky payroll and QuickBooks reporting.</li>
</ul>
<p>Review sites skew toward people with a problem, and plenty of shops run Housecall Pro happily. Still, read the cancellation terms and test support during your trial.</p>

<h2>How much does Housecall Pro cost?</h2>
<p>What ${HCP_PRICE()} listed in December 2026:</p>
<table>
<thead><tr><th>Plan</th><th>Billed monthly</th><th>Billed annually</th><th>Users</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Basic</td><td>$79/mo</td><td>$59/mo</td><td>1</td><td>Online booking, scheduling and dispatch, estimates, invoices, payments, price book, job costing, review management</td></tr>
<tr><td>Essentials</td><td>$189/mo</td><td>$149/mo</td><td>5</td><td>Routes, flat-rate pricing, checklists, photo reports, employee GPS tracking, commissions, QuickBooks Online sync</td></tr>
<tr><td>Max</td><td>$329/mo</td><td>$299/mo</td><td>8</td><td>Sales proposals, recurring service plans, route optimization, Open API and Zapier, dedicated onboarding</td></tr>
</tbody>
</table>
<p>Extra users on Max were $35 a month each. The page also listed add-ons without prices: CSR AI (call answering), Pipeline, Payroll, Accounting, Voice, Campaigns, vehicle GPS and Websites, among others. If you want several of them, get the full number in writing before you sign up. Card processing was listed from 2.59%.</p>

<h2>Housecall Pro vs Jobber on price</h2>
<p>The two get compared more than any other pair. Using each pricing page in December 2026, billed monthly with no commitment:</p>
<table>
<thead><tr><th>Crew</th><th>Housecall Pro</th><th>Jobber</th></tr></thead>
<tbody>
<tr><td>1 user</td><td>Basic $79 (booking, scheduling, estimates, invoices, review management)</td><td>Core $49 (booking, quotes, invoices); Connect $139 adds reminders and follow-ups</td></tr>
<tr><td>5 users</td><td>Essentials $189 (adds routes, GPS, QuickBooks sync)</td><td>Connect $199 or Grow $299</td></tr>
<tr><td>8 users</td><td>Max $329 (adds route optimization, API and Zapier)</td><td>No 8-user tier: Connect $299 or Grow $399 at 10 users, or a 5-user plan plus extra users at $29 each</td></tr>
</tbody>
</table>
<p>Prices are close at five users. The real difference is which features sit on which plan, and which add-ons you'll want. The full comparison is in ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}.</p>

<h2>Is Housecall Pro worth it? It depends on crew size</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo owner</td><td>Basic covers a lot for $79 a month. But if your bottleneck is missed calls and follow-up rather than scheduling, a CRM may matter more.</td></tr>
<tr><td>1 to 3 techs</td><td>Essentials is where routes and QuickBooks sync start. Check you'll use them. Many small shops pay for a big job package and use a fraction of it.</td></tr>
<tr><td>5 to 10+ techs</td><td>Good fit. Dispatch, GPS, flat-rate pricing and commissions earn their keep with a real crew. Keep it.</td></tr>
<tr><td>Large shops with call centers</td><td>Compare it against heavier tools such as ServiceTitan before you commit.</td></tr>
</tbody>
</table>

<h2>What Housecall Pro doesn't do: get you new customers</h2>
<p>Housecall Pro sells marketing add-ons (Campaigns, Websites, CSR AI), and its review management sends review requests. Those are real tools, and if you buy them and someone in the office owns them, they can work. The catch is usually time, not software. Ask yourself who in your shop will:</p>
<ul>
<li>Write the campaign to every customer whose system is due for service, then check who booked?</li>
<li>Call or text back the web form that came in at 9 p.m. before a competitor does?</li>
<li>Chase the big replacement estimate in week three, when the homeowner has gone quiet?</li>
<li>Post photos, answer questions and reply to reviews on your Google Business Profile?</li>
<li>Look after the website and local SEO that decide whether the phone rings at all?</li>
</ul>
<p>If the honest answer is "nobody," that's the gap a CRM with someone running it fills.</p>
<p>For a side-by-side, see ${A("/guides/gohighlevel-vs-housecall-pro", "GoHighLevel vs Housecall Pro")}, and for the Google reviews piece specifically, ${A("/guides/housecall-pro-google-reviews", "getting Google reviews with Housecall Pro")}.</p>

<h2>Housecall Pro by trade</h2>
<p>Housecall Pro has pages for many trades, and the features it highlights change by trade. For example, ${HCP_APPL()} lists parts and inventory tracking and equipment details, and ${HCP_PW()} lists one-time and recurring jobs, route optimization and before-and-after photos. Read the page for your trade, then ask in the demo which plan each feature is on. If you're comparing software for a specific trade, see our ${A("/guides/appliance-repair-software-reviews", "appliance repair software reviews")} for an example of what to check.</p>

<h2>What to test during the 14-day trial</h2>
<p>The trial gives full Max access, which is great for exploring and risky for deciding, because you'll see features you won't pay for on a cheaper plan. Use the two weeks to check the things reviews complain about:</p>
<ol>
<li><strong>Call and chat support</strong> with a real question, twice, at different times. Note how long it takes.</li>
<li><strong>Run a real job end to end:</strong> booking, dispatch, on-my-way text, estimate, invoice, payment on a tech's phone.</li>
<li><strong>Write down the plan you'd actually buy</strong> and check every feature you used is on it.</li>
<li><strong>Get add-on prices in writing</strong> for anything you'd want (AI call answering, Campaigns, Websites).</li>
<li><strong>Ask how cancellation works</strong> and what notice they need, and keep the answer in writing.</li>
<li><strong>Try the export.</strong> Make sure you can get your customer list out.</li>
</ol>

<h2>Which problem are you trying to solve?</h2>
<table>
<thead><tr><th>If your problem is...</th><th>Housecall Pro helps?</th><th>What else you need</th></tr></thead>
<tbody>
<tr><td>Scheduling and dispatch chaos</td><td>Yes, this is its strength</td><td>Nothing</td></tr>
<tr><td>Getting paid in the field</td><td>Yes: card, tap to pay, financing</td><td>Nothing</td></tr>
<tr><td>Calls going to voicemail</td><td>Partly, with the CSR AI add-on</td><td>Missed-call text-back and answering across every channel</td></tr>
<tr><td>Quotes that go quiet</td><td>Automated estimate and invoice reminders</td><td>Longer, personal follow-up for big-ticket jobs</td></tr>
<tr><td>Not enough new leads</td><td>Marketing add-ons</td><td>Google Business Profile, local SEO, website and someone to run campaigns</td></tr>
</tbody>
</table>

<h2>Small shops: do you need Housecall Pro at all?</h2>
<p>For one to three techs, often not. A CRM in HighLevel can take leads, book visits, send reminders, follow up and ask for reviews. If you also need work orders, job photos and signatures, scheduling and routes, time tracking and invoices, FieldTask adds them inside the same CRM, synced to the customer record, so the office and the techs work from one system. The difference between the two kinds of software is in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you buy Housecall Pro</h2>
<ul>
<li>Which features do I need on day one, and which plan has them?</li>
<li>Which add-ons will I want, and what do they cost?</li>
<li>How do I cancel, and what notice do you need?</li>
<li>How do I reach support, and how fast do they answer? (Test it during the trial.)</li>
<li>Can I export customers, jobs and invoices if I leave?</li>
</ul>
<p>If you've already decided Housecall Pro isn't for you, see ${A("/guides/housecall-pro-alternatives", "Housecall Pro alternatives")}.</p>

<h2>Where we fit</h2>
<p>${WHO} If Housecall Pro runs your crew well, keep it. We connect our HighLevel CRM to ${A("/integrations/housecall-pro", "Housecall Pro on its plan that allows integrations")} (in December 2026, ${HCP_PRICE("its pricing page")} listed Open API and Zapier access on Max), and we run what it isn't built around: missed-call text-back, AI answering, estimate follow-up, Google review requests, seasonal campaigns and, if you want, your Google Business Profile and SEO. The CRM costs {{PRICE:crm}}. For a small shop that doesn't need Housecall Pro, we can set up the CRM with FieldTask instead. See ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["Is Housecall Pro worth it?", "For a crew of about 3 to 10 or more techs, it's a capable tool for scheduling, dispatch, estimates, invoices and payments. Solo owners and very small shops should check whether they'll use enough of it, and everyone should test support and read the cancellation terms during the trial."],
      ["How much does Housecall Pro cost?", "On its pricing page in December 2026, billed monthly: Basic $79 for one user, Essentials $189 for five users and Max $329 for eight users, with extra Max users at $35 a month. Annual billing was lower. Add-ons were listed without prices."],
      ["What are the most common complaints about Housecall Pro?", "On Trustpilot, complaints focus on slow support, missed onboarding appointments, difficulty cancelling, charges after cancelling and some feature changes. Positive reviews praise scheduling, dispatch, invoicing and mobile payments."],
      ["Does Housecall Pro have a contract?", "Its pricing page says there are no long-term contracts and you can cancel any time, with downgrades taking effect at the end of the billing period. There's a 14-day free trial with full Max access."],
      ["Does Housecall Pro get you new customers?", "It has review management and marketing add-ons, but it's built to run jobs. Answering every lead quickly, long estimate follow-up, campaigns, Google Business Profile work and SEO are usually handled by a CRM and someone running it."],
      ["Can I connect a CRM to Housecall Pro?", "Yes. We connect our HighLevel CRM to Housecall Pro on its plan that allows integrations. In December 2026, Housecall Pro's pricing page listed Open API and Zapier access on the Max plan, so check your plan before you set it up."],
    ],
  },

  // ---------------------------------------------------------------- 6. ServiceTitan reviews
  {
    slug: "servicetitan-reviews",
    path: "/guides/servicetitan-reviews",
    title: "ServiceTitan Reviews 2026: Worth It for Your Size of Shop?",
    description: "ServiceTitan reviews from an owner's view: what it does well, contract and cancellation complaints, how pricing works and who it fits by crew size.",
    h1: "ServiceTitan reviews: is ServiceTitan worth it?",
    lede: "ServiceTitan is a powerful platform for larger HVAC, plumbing and electrical companies with dispatchers, a call center and memberships to manage, and some owners who use it fully say it's worth the cost. The complaints in reviews are about price and add-ons, renewals and cancelling, support, and promises from the sale that weren't kept. For 1 to 5 techs, it's usually more software than you need.",
    eyebrow: "Software reviews", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a CRM working behind ServiceTitan?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ServiceTitan is built for big residential and commercial shops, and it's very good at that: dispatch, call booking, price book, memberships, payroll and reporting in one place. Pricing is quote-based. Its own Terms of Use call for at least 30 days' written notice of non-renewal before the renewal date and say that ending the agreement early means a termination fee equal to all remaining payments, so read your order form closely. Several reviewers praise their customer success managers; complaints are about cost, contracts, cancelling and support. Small shops rarely need it.</p></div>

<p>Most of the people searching "ServiceTitan reviews" are owners of growing HVAC, plumbing or electrical companies who've had a demo and want to know what they're signing up for. This review gives ServiceTitan real credit, sets out what owners complain about, and explains who it fits.</p>

<h2>What is ServiceTitan?</h2>
<p>ServiceTitan is field service management software for the trades, aimed mainly at larger residential and commercial contractors. ${ST_PRICE()} described four packages in December 2026:</p>
<table>
<thead><tr><th>Package</th><th>What it includes (as listed)</th></tr></thead>
<tbody>
<tr><td>Core</td><td>Scheduling, dispatching, call booking, invoicing, pricebook, reporting, mobile estimates, payroll, commission tracking, memberships</td></tr>
<tr><td>Demand AI</td><td>Core plus demand automation: campaign automation, ad targeting and spend, online scheduling, voice and text agents, smart dispatching</td></tr>
<tr><td>Field AI</td><td>Core plus field automation: AI sales coaching, equipment intelligence, AI estimates and presentations, job prep</td></tr>
<tr><td>MAX</td><td>All of the above plus office automation: AI payment collections, AP approvals, owner analytics</td></tr>
</tbody>
</table>
<p>The page shows no dollar amounts. You get a quote after a sales conversation. It also says all packages are available to in-home residential businesses, while MAX was still in a pilot rollout for other business types, and it describes its customers as running anything from a single shop with four trucks to multi-location operations. In other words, what you're quoted depends on your business and on which packages and add-ons you take. Quote-based pricing is common for software at this level, but it means you can't compare it to Jobber or Housecall Pro until you have a written quote in hand.</p>

<h2>What do owners like about ServiceTitan?</h2>
<ul>
<li><strong>It does a lot in one place.</strong> The Core package alone lists scheduling, dispatching, call booking, invoicing, a pricebook, reporting, payroll, commission tracking and memberships, so a big shop isn't stitching tools together.</li>
<li><strong>Account managers.</strong> Several positive reviews on ${TP_ST()} praise a customer success manager who was responsive and knew the product.</li>
<li><strong>Worth it when used fully.</strong> One reviewer says it was hard to learn and implement but worth the effort; another says it may be worth it if you have the staff to use it fully.</li>
<li><strong>Built for the trades.</strong> Memberships, a trade price book, call booking and commission tracking are core features, not afterthoughts.</li>
</ul>
<p>As of December 1, 2026, ${TP_ST("ServiceTitan's Trustpilot page")} showed a TrustScore of 3.9 from 426 reviews, with 66% five-star and 19% one-star. Trustpilot notes the company hasn't recently invited reviews, so the sample may not be representative.</p>

<h2>What do owners complain about in ServiceTitan reviews?</h2>
<p>These are individual reviewers' accounts on ${TP_ST()}, not verified findings:</p>
<ul>
<li><strong>Cost.</strong> Reviewers call it expensive and say add-ons feel like being nickel-and-dimed.</li>
<li><strong>Renewals and invoices.</strong> One reviewer disputes an auto-renewal they say their contract didn't mention, and another calls invoices vague, with charges they couldn't explain.</li>
<li><strong>Cancellation.</strong> One reviewer says cancelling took about two months of back-and-forth.</li>
<li><strong>Sales vs delivery.</strong> Some say the company didn't follow through on what was promised during the sale.</li>
<li><strong>Support.</strong> Some say it's hard to reach a live person, and one says their account manager kept changing.</li>
</ul>

<h2>Does ServiceTitan have a contract?</h2>
<p>Your order form sets the term. ${ST_TERMS()} (updated September 16, 2026) say that subscriptions governed only by those terms are month-to-month and renew automatically, and that where an order form applies, the term is the one in the order form. Either side can stop the renewal by giving at least 30 days' written notice of non-renewal before the renewal date, and the terms name an email address for that notice. If you want to end the agreement before the term is over, the terms say you owe a termination fee equal to all remaining payments, which they describe as based on an agreed minimum usage commitment. They also list exceptions, such as ServiceTitan materially breaching the agreement and not fixing it within 30 days of your written notice.</p>
<p>In plain words: before you sign, know your term length, your renewal date and how to give notice, and put the notice date in your calendar. Ask what onboarding costs and how long it takes, since the pricing page doesn't say.</p>

<h2>Is ServiceTitan worth it? It depends on your size</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Solo to 3 techs</td><td>Usually not. You'd pay for a call center, payroll and reporting system you don't have the staff to use. A CRM, with FieldTask if you need work orders and dispatch, or a lighter tool like Jobber or Housecall Pro fits better. See ${A("/guides/servicetitan-alternatives-for-small-hvac", "ServiceTitan alternatives for small HVAC shops")}.</td></tr>
<tr><td>5 to 10 techs</td><td>A real decision. If you have a dispatcher, sell memberships and want detailed reporting, it can pay off. Get the full price and terms in writing and compare against Jobber and Housecall Pro.</td></tr>
<tr><td>10 to 20+ techs, a call center</td><td>This is who it's built for. The reviewers who say it's worth it are the ones who put the work into onboarding and use it fully.</td></tr>
</tbody>
</table>
<p>For the three-way comparison, read ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}, and for the HVAC-specific picture, ${A("/guides/hvac-software-reviews", "HVAC software reviews")}.</p>

<h2>ServiceTitan vs Jobber and Housecall Pro at a glance</h2>
<table>
<thead><tr><th></th><th>ServiceTitan</th><th>Jobber</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>Built for</td><td>Larger residential and commercial trade shops</td><td>Owner-operators to mid-size crews</td><td>Owner-operators to mid-size crews</td></tr>
<tr><td>Pricing</td><td>Quote-based, four packages</td><td>Listed tiers by number of users, from $49 a month</td><td>Listed tiers, $79 to $329 a month billed monthly</td></tr>
<tr><td>Commitment</td><td>Set in your order form; 30 days' notice of non-renewal</td><td>Month-to-month or a 1-year commitment for a lower price</td><td>No long-term contract, per its pricing page</td></tr>
<tr><td>Free trial</td><td>Demo, then a quote</td><td>14 days</td><td>14 days</td></tr>
<tr><td>Strength</td><td>Dispatch, memberships, payroll and reporting at scale</td><td>Ease of use, quotes and payments</td><td>Scheduling, dispatch, payments in the field</td></tr>
</tbody>
</table>
<p>Jobber and Housecall Pro details are from their pricing pages in December 2026. Our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")} cover each one.</p>

<h2>What ServiceTitan doesn't do for getting new customers</h2>
<p>To be fair, ServiceTitan sells more marketing than most job software: its Demand AI package lists campaign automation, ad targeting and online scheduling, and it offers add-on "Pro" products for marketing. If you buy those and staff them, they can work. What owners still need help with, whatever their software:</p>
<ul>
<li><strong>Someone to run it.</strong> Campaigns, follow-up and review requests only work if someone writes them, sets the timing and watches results.</li>
<li><strong>Google Business Profile and local SEO.</strong> The map and local search are where most residential calls start, and a profile only stays active if someone posts, adds photos and answers questions on it.</li>
<li><strong>Every lead answered fast,</strong> including after hours and when the office is busy.</li>
<li><strong>Google reviews after every job,</strong> sent to every customer the same way, with no gating and no incentives.</li>
</ul>
<p>The difference between running jobs and getting them is laid out in ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>If you buy ServiceTitan: how to make it worth the money</h2>
<p>The reviewers who sound happiest with ServiceTitan describe onboarding as hard work that paid off. Treat it as a project, not a login. If you sign:</p>
<ol>
<li><strong>Name one person to own the rollout</strong> and give them real hours each week. Onboarding competes with the busy season, so plan it for your slow months if you can.</li>
<li><strong>Clean your data first.</strong> Customers, equipment, memberships and price book. Bad data in a powerful system is still bad data.</li>
<li><strong>Train the CSRs and techs on the few screens they use daily</strong> before anything fancy.</li>
<li><strong>Roll out one area at a time</strong> and check it's being used before paying for the next.</li>
<li><strong>Review usage well before renewal.</strong> More than 30 days before the renewal date, list which add-ons and seats you actually used and discuss the rest.</li>
</ol>

<h2>Which problem are you trying to solve?</h2>
<table>
<thead><tr><th>If your problem is...</th><th>ServiceTitan helps?</th><th>What else you need</th></tr></thead>
<tbody>
<tr><td>Dispatching 15 techs from a whiteboard</td><td>Yes, this is what it's built for</td><td>Time and staff for onboarding</td></tr>
<tr><td>Memberships, payroll and commissions in one place</td><td>Yes</td><td>Nothing</td></tr>
<tr><td>Missed calls after hours</td><td>With the voice and text agents listed in Demand AI</td><td>Or a simpler missed-call text-back and AI answering</td></tr>
<tr><td>Few Google reviews, weak map ranking</td><td>Not on its own</td><td>Review requests after every job, Google Business Profile management, local SEO</td></tr>
<tr><td>A 3-tech shop that wants to look organized</td><td>Too much</td><td>A lighter tool or a CRM with a field add-on</td></tr>
</tbody>
</table>

<h2>Questions to ask before you sign with ServiceTitan</h2>
<ul>
<li>What's the total monthly cost for my number of techs and office users, including every add-on I'll need?</li>
<li>What does onboarding cost, how long does it take, and how much of my team's time does it need?</li>
<li>What's the term, when is the renewal date, and how do I give notice?</li>
<li>What happens if I need to leave early?</li>
<li>Can I export my customers, equipment history and invoices if I leave?</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} If ServiceTitan runs your shop, keep it. We connect our HighLevel CRM to ServiceTitan through Zapier or Make (see ${A("/integrations/servicetitan", "our ServiceTitan integration page")}) and run the customer side: missed-call text-back, AI answering, estimate follow-up, Google review requests, seasonal campaigns and, if you want, Google Business Profile management and SEO. The CRM costs {{PRICE:crm}}, month to month. If you're a small shop weighing ServiceTitan, we can show you what a CRM plus FieldTask would cover instead. See ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["Is ServiceTitan worth it?", "For larger HVAC, plumbing and electrical shops with dispatchers, memberships and an office team that will use it fully, it can be, and some reviewers say so. For 1 to 5 techs it's usually more software and cost than needed."],
      ["How much does ServiceTitan cost?", "ServiceTitan doesn't list prices. Its pricing page in December 2026 described four packages (Core, Demand AI, Field AI and MAX) and asked buyers to request pricing. Get the full cost, including add-ons and onboarding, in writing."],
      ["Does ServiceTitan require a contract?", "The term is set in your order form. ServiceTitan's Terms of Use (updated September 16, 2026) call for at least 30 days' written notice of non-renewal before the renewal date, and say that ending the agreement before the term is over means a termination fee equal to all remaining payments, with some listed exceptions. Read your order form and the terms before you sign."],
      ["What are the most common complaints about ServiceTitan?", "On Trustpilot in December 2026, complaints covered cost and add-ons, a disputed auto-renewal, vague invoices, a slow cancellation, promises made in the sale that weren't kept, and support that's hard to reach. Several positive reviews praise their customer success managers."],
      ["Is ServiceTitan good for a small HVAC company?", "Usually not for 1 to 5 techs. Lighter tools such as Jobber or Housecall Pro, or a CRM with a field add-on like FieldTask, fit small shops better and cost less."],
      ["Does ServiceTitan bring in new customers?", "It sells marketing packages and add-ons, which can work if someone runs them. Google Business Profile management, local SEO, fast replies to every lead and review requests after every job still need someone to set up and run them."],
      ["Can I connect a CRM to ServiceTitan?", "Yes. We connect our HighLevel CRM to ServiceTitan through Zapier or Make, so new customers and jobs flow between the two."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw3);
