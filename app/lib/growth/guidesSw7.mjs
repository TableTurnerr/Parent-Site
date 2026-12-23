// "<trade> software reviews" guides, seventh batch (added 2026-12-01 from Google Search Console: big impressions on
// "hvac software reviews" / "plumbing software reviews" with 0 clicks; these pages carry the same intent to more trades).
// Intent: an owner is shopping for SOFTWARE to run or grow the business and wants honest reviews of the options. It is
// NOT "software for managing reviews". Theme: field service / trade software runs the jobs you have; a CRM with
// automations gets you more jobs. Split by crew size (1-3 vs 5-10+). Each page is written for its trade's jobs, seasons
// and lead sources. Sibling pages (X vs Y, best CRM for <trade>, other software-review pages) are linked, not repeated.
//
// Queries targeted:
// 1. holiday-lighting-software-reviews: holiday lighting software reviews, christmas light installation software,
//    christmas light business software. Seasonal trade: rebooking last year's customers is the core of the page.
// 2. locksmith-software-reviews: locksmith software reviews, locksmith business software, workiz for locksmiths.
// 3. carpet-cleaning-software-reviews: carpet cleaning software reviews, best carpet cleaning business software,
//    servicemonster reviews.
// 4. moving-company-software-reviews: moving company software reviews, moving software, smartmoving vs supermove.
// 5. solar-installer-software-reviews: solar installer software reviews, solar CRM, solar design and proposal software.
// 6. flooring-contractor-software-reviews: flooring contractor software reviews, flooring business software, RFMS,
//    MeasureSquare.
//
// Sources read 2026-12-01: Jobber pricing page, Marketing Suite page, locksmith and carpet cleaning pages, Jobber Academy
// "how to start a Christmas light business"; Housecall Pro pricing page and its locksmith, carpet cleaning and flooring
// pages; Workiz pricing page and locksmith page; QuoteIQ holiday lighting page (its prices; its own blog posts show other
// prices, so readers are told to confirm); ServiceMonster home and pricing pages; SmartMoving home and pricing pages;
// Supermove home page (no public pricing page found); Aurora Solar home and pricing pages; OpenSolar home and "Why free"
// pages; Enerflo home page; Cyncly RFMS Core and Measure Desktop pages; MeasureSquare home page; Trustpilot pages for
// Jobber (4.1, 236 reviews), Housecall Pro (2.9, 714), Workiz (3.2, 140) and SmartMoving (no reviews).
// Left out (could not verify): G2/Capterra/Software Advice ratings (blocked or only seen in search snippets), Reddit
// threads, ServiceMonster/Supermove/Enerflo/RFMS/MeasureSquare prices, Service Autopilot's holiday lighting features.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
// Fact-check pass 2026-12-01: re-read Jobber, Housecall Pro, QuoteIQ, ServiceMonster, SmartMoving, Aurora, OpenSolar,
// RFMS Core, Measure Desktop, MeasureSquare, Workiz locksmith page and the Trustpilot pages above. Workiz's pricing page
// (/pricing-plans/) would not load for automated reading, so Workiz plan details are worded as "ask for a written quote".
// FieldTask features only as listed on https://fieldtask.io/features (read 2026-12-01); no FieldTask price, no claims
// about what it lacks.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// General field service software (read 2026-12-01)
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const JOBBER_MKT = (t = "Jobber's Marketing Suite") => A("https://www.getjobber.com/features/marketing-suite/", t);
const JOBBER_LOCK = (t = "Jobber's locksmith page") => A("https://www.getjobber.com/industries/locksmith-software/", t);
const JOBBER_CARPET = (t = "Jobber's carpet cleaning page") => A("https://www.getjobber.com/industries/carpet-cleaning-software/", t);
const JOBBER_LIGHTS = (t = "Jobber's guide to starting a Christmas light business") => A("https://www.getjobber.com/academy/holiday-lighting/how-to-start-christmas-light-business/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_LOCK = (t = "Housecall Pro's locksmith page") => A("https://www.housecallpro.com/industries/locksmith-software/", t);
const HCP_CARPET = (t = "Housecall Pro's carpet cleaning page") => A("https://www.housecallpro.com/industries/carpet-cleaning-software/", t);
const HCP_FLOOR = (t = "Housecall Pro's flooring page") => A("https://www.housecallpro.com/industries/flooring-software/", t);
const WORKIZ = (t = "Workiz's pricing page") => A("https://www.workiz.com/pricing-plans/", t);
const WORKIZ_LOCK = (t = "Workiz's locksmith page") => A("https://www.workiz.com/industries/locksmiths/", t);

// Trade-specific software (official sites, read 2026-12-01)
const QUOTEIQ = (t = "QuoteIQ's holiday lighting page") => A("https://myquoteiq.com/industries/holiday-lighting-software/", t);
const SM = (t = "ServiceMonster's site") => A("https://www.servicemonster.com/", t);
const SM_PRICE = (t = "ServiceMonster's pricing page") => A("https://www.servicemonster.com/pricing", t);
const SMARTMOVING = (t = "SmartMoving's site") => A("https://smartmoving.com/", t);
const SMARTMOVING_PRICE = (t = "SmartMoving's pricing page") => A("https://smartmoving.com/pricing", t);
const SUPERMOVE = (t = "Supermove's site") => A("https://www.supermove.com/", t);
const AURORA = (t = "Aurora Solar's site") => A("https://aurorasolar.com/", t);
const AURORA_PRICE = (t = "Aurora's pricing page") => A("https://aurorasolar.com/pricing/", t);
const OPENSOLAR = (t = "OpenSolar's site") => A("https://www.opensolar.com/", t);
const OPENSOLAR_FREE = (t = "OpenSolar's \"Why free\" page") => A("https://www.opensolar.com/why-free", t);
const ENERFLO = (t = "Enerflo's site") => A("https://enerflo.com/", t);
const RFMS = (t = "RFMS Core") => A("https://www.cyncly.com/en/products/rfms-core", t);
const CYNCLY_MEASURE = (t = "Measure Desktop") => A("https://www.cyncly.com/en/products/measure-desktop", t);
const MSQ = (t = "MeasureSquare's site") => A("https://www.measuresquare.com/", t);

// Trustpilot (scores read 2026-12-01)
const TP = (domain, t) => A(`https://www.trustpilot.com/review/${domain}`, t);

// FieldTask's official site (features read 2026-12-01)
const FT = (t = "FieldTask") => A("https://fieldtask.io/features", t);

// Shared facts (OWNER-FACTS.md only). Closings are written per trade; only this one line is shared.
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. Call (332) 333-1008 and an owner picks up.`;

export const guidesSw7 = [
  // ---------------------------------------------------------------- 1. Holiday lighting
  {
    slug: "holiday-lighting-software-reviews",
    path: "/guides/holiday-lighting-software-reviews",
    title: "Holiday Lighting Software Reviews: Jobber, QuoteIQ, CRM",
    description: "Holiday lighting software reviews for Christmas light installers: Jobber, QuoteIQ, Housecall Pro and a CRM, plus how to rebook last year's customers early.",
    h1: "Holiday lighting software reviews: what Christmas light installers should actually buy",
    lede: "Holiday lighting software reviews mostly cover general job software like Jobber and Housecall Pro, plus a few lighting-focused tools such as QuoteIQ. Any of them can schedule installs and takedowns and send invoices. What decides a lighting company's year is rebooking last season's customers before November, so judge the software on that first.",
    eyebrow: "Holiday lighting software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want last year's lighting customers rebooked before the rush?",
    content: `
<div class="callout"><p><strong>Short version:</strong> many Christmas light installers are lawn, landscaping or exterior cleaning companies that add lights for winter, and they usually run lights in the job software they already pay for, often Jobber. Lighting-focused tools like QuoteIQ add satellite roofline measuring and rebooking outreach. Whatever you choose, check two things: can it rebook last year's list in one go, and will you pay for twelve months to use it for three? A 1-3 person lighting crew often does fine with a CRM that handles the rebooking, booking and reviews, with no separate job software at all.</p></div>

<p>There aren't many reviews written by holiday lighting companies specifically. Most of what you'll find are reviews of general field service software, plus "best software" lists published by vendors that rank themselves first. So this page does something simpler: it looks at what a lighting season actually needs, checks what each tool says it does on its own site in December 2026, and summarizes what owners say about the bigger platforms on public review sites.</p>

<h2>What software do Christmas light installers use?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strong points</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Lawn and landscape companies already running it for summer work</td><td>Easy to learn; reviewers praise support; quote follow-ups and online booking</td><td>Key features on higher plans; price increases and limited reporting come up in complaints</td><td>Tiers by plan and user count, month to month available (${JOBBER()})</td></tr>
<tr><td>QuoteIQ</td><td>Lighting-first companies that quote from satellite images</td><td>Roofline measuring, recurring jobs with an end date, rebooking outreach, Google review requests</td><td>Features spread over five tiers; few independent reviews we could read</td><td>Five tiers by user count (${QUOTEIQ()})</td></tr>
<tr><td>Housecall Pro</td><td>Shops that want online booking and review requests built in</td><td>Review management and online booking on every plan</td><td>Billing, cancellation and support complaints on Trustpilot</td><td>Three tiers, 1 to 8 users (${HCP()})</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Rebooking, seasonal campaigns, fast replies to new leads, Google reviews</td><td>Built to win and rebook customers; one inbox for calls, texts and forms</td><td>Isn't job software by itself; someone has to set it up</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>What makes holiday lighting software different?</h2>
<p>A lighting season is short and packed. ${JOBBER_LIGHTS()} describes a holiday window of about two months and suggests starting your marketing in late October or when the weather turns cold. Inside that window you need software that handles a few things lawn care software doesn't usually think about:</p>
<ul>
<li><strong>Two visits per customer, months apart.</strong> An install in November and a takedown in January, ideally booked together so the takedown never gets forgotten.</li>
<li><strong>Last year's details on file.</strong> Roofline measurements, photos of the display, clip types and last year's price. Quoting a returning customer should take a minute, not a ladder trip.</li>
<li><strong>Storage and leasing.</strong> The Jobber guide treats takedown and storage as add-on services and calls leasing a recurring model. Your software should let you bill those as line items and note where each customer's lights are boxed.</li>
<li><strong>Tight routes.</strong> With a few weeks to install everything, grouping jobs by neighborhood is worth real money.</li>
</ul>

<h2>Is Jobber good for a holiday lighting business?</h2>
<p>For a company that already runs Jobber for mowing or landscaping, adding lights is the easy path: same customers, same app, same invoices. Jobber publishes a lot of holiday lighting material in its Academy, and it's well reviewed: on ${TP("getjobber.com", "Trustpilot")} it had a TrustScore of 4.1 from 236 reviews as of December 2026, with reviewers praising support and ease of use. The complaints there are about key features sitting on higher plans, price increases, limited reporting and the odd bug after an update.</p>
<p>${JOBBER()} lists Core at $49 a month for one user, Connect at $139 and Grow at $199 (one user each), and Plus at $499 for five users, month to month, with extra users at $29 in December 2026. Automated quote follow-ups start on Connect. Email campaigns and review requests sit in ${JOBBER_MKT()}, listed as a $99-a-month add-on; the Plus plan lists Marketing Suite among its features, so confirm what your plan includes before you add it. For a seasonal business, the month-to-month option matters: you can size the plan up for the rush and back down after.</p>
<p>For the summer side of the same business, see ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")}.</p>

<h2>Is QuoteIQ worth it for Christmas lights?</h2>
<p>QuoteIQ is the tool on this list that talks most directly to lighting companies. ${QUOTEIQ()} lists MapMeasure Pro (tracing rooflines and gutters on satellite images so you can quote without a site visit) from the Beginner plan up, recurring jobs with an end date on every plan, Google review requests after payment on every plan, follow-up automation from Pro up, and mass text and email campaigns plus route optimization from Elite up.</p>
<p>The page listed Essentials at $29.99 a month (1 user), Beginner at $99.99 (2 users), Pro at $199.99 (4 users), Elite at $299.99 (10 users) and Max at $699.99 (20 users) in December 2026, with extra users at $25 and yearly billing at ten times the monthly price. Some of QuoteIQ's own blog posts show different prices, so confirm on a call before you sign. The catch: the features a lighting company wants most, rebooking campaigns and route optimization, are on the upper tiers. We couldn't find enough independent reviews to report owner themes.</p>

<h2>The real job: rebooking last year's customers</h2>
<p>Returning customers are the cheapest jobs in this trade. They already trust you, you already have their measurements, and many want the same display again. The companies that do well treat rebooking as a campaign with dates on it, not a hope:</p>
<table>
<thead><tr><th>When</th><th>What to send</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Late summer</td><td>"Want the same display this year? Reply YES to hold your install week."</td><td>Your best customers fill the calendar before you spend a dollar on ads</td></tr>
<tr><td>Early fall</td><td>Second note to anyone who didn't answer, with an early-booking price</td><td>Most people need two nudges</td></tr>
<tr><td>October</td><td>Note to quotes that didn't book last year, and to neighbors of past installs</td><td>Old quotes are warm leads</td></tr>
<tr><td>After each install</td><td>Google review request with a link, same day</td><td>Night photos of a lit house are the best reviews you'll get</td></tr>
<tr><td>Takedown</td><td>"Want us to put you down for next year?"</td><td>Next season's list starts here</td></tr>
</tbody>
</table>
<p>This is the work we set up in a HighLevel CRM for seasonal businesses: the rebooking messages go out on schedule, replies land in one inbox, and anyone who says yes gets a booking link. Marketing texts need the customer's written consent, so check your list first: see ${A("/guides/text-messaging-for-contractors", "text messaging for contractors")}. For more on working an old list, see ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 people, lights only or lights as a side season:</strong> probably not a full platform. Your work is maybe a few dozen to a couple hundred installs, mostly repeat customers. What you need is a customer list with last year's details, a rebooking campaign, a booking link, reminders and invoices. A CRM covers the selling side, and if you want job tools too, ${FT()} is an add-on that runs inside HighLevel for ${A("/features/dispatch-scheduling-and-routes", "scheduling, dispatch and routes")}, work orders with customer history, recurring jobs (handy for pairing an install with its takedown), job photos and signatures, a time clock, and invoices from completed jobs.</p>
<p><strong>5 to 10+ installers across several crews:</strong> buy real job software and keep it. If you already run Jobber all year, adding lights to it beats switching. The gap is then the selling side: rebooking, quote follow-up and reviews. That's where a CRM behind your job software earns its keep. Not sure which is which? Read ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>What holiday lighting software doesn't do</h2>
<p>None of these tools put you in front of new homeowners in October. That comes from your Google Business Profile, a steady flow of reviews with photos, a website that shows real installs, and answering the phone while you're on a roof in the dark. A missed call in November is often a booked competitor by the next morning. Software organizes the season you win; it doesn't win it.</p>

<h2>Where we fit</h2>
<p>${WHO} With lighting companies, most of our work happens before the first ladder goes up: the rebooking messages to last year's list go out on the dates you choose, new quote requests get an answer within minutes, missed calls in the November rush get a text back, and every finished install triggers a Google review request while the house is still lit. The CRM side is {{PRICE:crm}}. If Jobber already runs your summer work, our CRM connects to it through an ${A("/integrations/jobber", "official Jobber integration")}, so the lighting list and the lawn list stay in one place; other tools connect through Zapier or Make where they support it, and with no software at all we import your customer list. More on ${A("/marketing/holiday-lighting", "marketing for holiday lighting companies")}.</p>
`,
    faq: [
      ["What is the best software for a Christmas light installation business?", "If you already run Jobber or similar software for summer work, add lights to it. If lights are your main business, look at a lighting-focused tool like QuoteIQ. Either way, make sure it can rebook last year's customers in one campaign, because repeat customers are the cheapest jobs in the trade."],
      ["Do Christmas light installers need field service software?", "Small crews often don't. A CRM that keeps last year's details, sends rebooking messages, takes bookings and sends invoices can be enough. Larger operations with several crews benefit from proper scheduling, routing and job software."],
      ["When should a holiday lighting company start marketing?", "Jobber's guide suggests late October or when the weather turns cold for new customers. Returning customers should hear from you earlier, in late summer or early fall, so their install weeks are held before the rush."],
      ["Should I pay for lighting software all year?", "Only if you use it all year. If lights are a side season, prefer month-to-month plans you can scale up for the rush, or software you already use for your main business."],
      ["Can job software send rebooking campaigns?", "Some can, often on higher plans or as an add-on. Jobber's email campaigns are in its Marketing Suite add-on, and QuoteIQ lists mass text and email campaigns from its Elite plan. A CRM is built around this kind of campaign."],
      ["Can I text last year's customers to rebook?", "Texts about a job they booked are fine, but marketing texts need written consent and every message needs a way to opt out. Check how your list was collected before you send a campaign."],
    ],
  },

  // ---------------------------------------------------------------- 2. Locksmith
  {
    slug: "locksmith-software-reviews",
    path: "/guides/locksmith-software-reviews",
    title: "Locksmith Software Reviews: Workiz, Jobber, Housecall Pro",
    description: "Locksmith software reviews: Workiz, Jobber and Housecall Pro compared on phones, dispatch, inventory and price, and what solo locksmiths need instead.",
    h1: "Locksmith software reviews: Workiz, Jobber, Housecall Pro and what a locksmith really needs",
    lede: "In locksmith software reviews, Workiz comes up most often because it's built around the phone, which is how lockout work arrives. Jobber and Housecall Pro both have locksmith pages and publish their prices; Workiz prices by quote. For a solo locksmith, answering every call matters more than any dispatch board.",
    eyebrow: "Locksmith software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every lockout call answered, day or night?",
    content: `
<div class="callout"><p><strong>Short version:</strong> for a locksmith, the software question is really a phone question. A locked-out customer calls the first number on Google and hires whoever answers. Workiz is the most phone-centered of the three big tools and has a locksmith page with van inventory, deposits before dispatch and chargeback evidence, but it prices by quote, so ask which of those tools come with the plan you're offered and which cost extra. Jobber and Housecall Pro are easier to price and both have locksmith pages. If you work alone or with one helper, set up call answering first; the job software can wait.</p></div>

<p>Most locksmith business software reviews compare the same three platforms. We read each one's locksmith page and pricing page in December 2026, plus their public reviews, and here's the plain version of who each fits.</p>

<h2>What software do locksmiths use?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Workiz</td><td>Call-driven shops with several vans and lead sources to track</td><td>Easy to learn, all-in-one, reporting by ad source, lead platform integrations</td><td>Add-on costs, contracts and auto-renewal, billing and porting support</td><td>Quote-based plans (${WORKIZ()})</td></tr>
<tr><td>Jobber</td><td>Locksmiths doing more scheduled work: rekeys, installs, commercial accounts</td><td>Ease of use and support; quote approval with deposits online</td><td>Features locked to higher plans, price increases, limited reporting</td><td>Published tiers, month to month (${JOBBER()})</td></tr>
<tr><td>Housecall Pro</td><td>Small shops that want a price book, online booking and review requests built in</td><td>All-in-one tools, mobile payments, regular updates</td><td>Billing after cancelling, hard-to-reach support, price increases</td><td>Published tiers, 1 to 8 users (${HCP()})</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Answering every call and text, follow-up, Google reviews</td><td>Built to catch and book new customers</td><td>Not job software on its own</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>What do Workiz reviews say?</h2>
<p>${WORKIZ_LOCK()} reads like it was written for lockout work. It lists Genius AI Answering to pick up and dispatch around the clock, inventory tracking across trucks, deposits collected before dispatch, "on my way" texts with the tech's location, Good/Better/Best quotes from the phone, dispute management that uses calls, signatures and location as chargeback evidence, and lead integrations with Angi, Thumbtack and Google Local Services Ads.</p>
<p>Two things to know before a demo. First, Workiz sells its plans by quote: the locksmith page points you to ${WORKIZ()} and a demo rather than listing prices, and third-party listings we found disagree on the numbers. The locksmith page describes the full kit, so ask which plan includes inventory tracking and whether the AI answering, phone system and marketing tools are part of the plan or priced on top. Second, reviews split hard: on ${TP("workiz.com", "Trustpilot")}, Workiz had a TrustScore of 3.2 from 140 reviews as of December 2026, with most reviews either 5 stars or 1 star. Happy reviewers like the ease of use and the all-in-one setup; unhappy ones describe add-on costs, annual commitments with automatic renewal, minimum user counts, and slow help with billing or moving their phone number. Ask for the contract terms in writing. More in our ${A("/guides/workiz-reviews", "Workiz reviews")}.</p>

<h2>Jobber or Housecall Pro for a locksmith?</h2>
<p>Both are solid if more of your work is booked ahead than called in at midnight.</p>
<ul>
<li><strong>Jobber.</strong> ${JOBBER_LOCK()} lists quotes with optional upsells and automated follow-ups, online quote approval with deposits, GPS-based assignment of the nearest tech, checklists, on-my-way texts, a client portal and QuickBooks, Mailchimp and Zapier connections. Prices on ${JOBBER()} ran from Core at $49 a month (1 user) to Plus at $499 (5 users), month to month, in December 2026. On ${TP("getjobber.com", "Trustpilot")} it had a 4.1 TrustScore from 236 reviews as of December 2026.</li>
<li><strong>Housecall Pro.</strong> ${HCP_LOCK()} lists scheduling and dispatch, online booking, a price book, QuickBooks, payments, invoicing, review management and the mobile app. ${HCP()} showed Basic at $79 a month (1 user), Essentials at $189 (5 users) and Max at $329 (8 users) on monthly billing in December 2026. Its AI call answering (CSR AI) is an add-on with no listed price. Trustpilot reviews are rougher: 2.9 from 714 as of December 2026, with billing and cancellation the most common complaint.</li>
</ul>
<p>Garage door companies share a lot of locksmith work patterns: see ${A("/guides/garage-door-software-reviews", "garage door software reviews")}.</p>

<h2>What does a locksmith need that a plumber doesn't?</h2>
<ul>
<li><strong>Proof of who you let in.</strong> A job record with notes, photos and a signature protects you when a lockout customer disputes a charge or a door you opened turns out to be the wrong one.</li>
<li><strong>Van stock.</strong> Key blanks, cylinders and hardware run out mid-day. Inventory tracking only helps if techs actually log what they use.</li>
<li><strong>Deposits on special orders.</strong> High-security hardware and access control parts should be paid for before you order them.</li>
<li><strong>Fast quoting by phone.</strong> Lockout callers ask "how much?" first. A clear trip fee and price range, said the same way every time, books more calls.</li>
</ul>

<h2>What to ask in a locksmith software demo</h2>
<ul>
<li><strong>"What's the full monthly price with everything on your locksmith page?"</strong> Phone, AI answering, inventory and marketing can each be a separate line.</li>
<li><strong>"Can I keep my phone number, and can I take it with me if I leave?"</strong> Your number is the business. Get the porting answer in writing.</li>
<li><strong>"How long is the contract, and does it renew on its own?"</strong> Put a reminder in your calendar 60 days before any renewal date.</li>
<li><strong>"How does a tech record ID checks and photos on a lockout?"</strong> Watch them do it on the phone app, not in a slide.</li>
<li><strong>"How do commercial accounts work?"</strong> Property managers and businesses want one bill for many doors and locations. Check that the software can group jobs under one account.</li>
<li><strong>"Who answers when I call support at 9 p.m.?"</strong> Your busiest hours may not be theirs.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<p><strong>Solo or 1 to 3 techs:</strong> the job itself is short and the paperwork is light. What loses you money is the call you didn't answer while you were drilling a lock. A CRM with missed-call text-back and AI answering, plus simple invoices and payments, covers most of it. If you also want dispatch, work orders with job photos and customer signatures (useful proof on a lockout), on-my-way texts, a time clock and invoices from completed jobs, ${FT()} runs inside HighLevel and lists those: see ${A("/features/work-orders-and-job-photos", "work orders and job photos")}.</p>
<p><strong>5 to 10+ vans, commercial accounts, a dispatcher:</strong> buy Workiz, Jobber or Housecall Pro and keep it. At that size you need live dispatch, inventory and reporting by tech. You'll still want a CRM behind it for the work job software isn't built for, covered next.</p>

<h2>What locksmith software doesn't do: win the 2 a.m. call</h2>
<p>Job software starts working once a job exists. Getting the job is a different stack: showing in the Google map pack when someone searches "locksmith near me", having more recent Google reviews than the next company, and answering instantly. That last part is where we usually start with locksmiths: AI answering that picks up when you're on another call or asleep, handles several calls at once, and books or passes the job to you. Hear it on our demo line, {{DEMO}}. For callers who prefer texting, missed-call text-back starts a conversation and tries to book. Read ${A("/guides/answering-service-for-contractors", "answering services for contractors")} and ${A("/guides/speed-to-lead-home-services", "why speed to lead matters")}.</p>

<h2>Where we fit</h2>
<p>${WHO} With locksmiths we start at the phone: AI answering that picks up a lockout call while you're elbow-deep in a door, missed-call text-back for people who'd rather text, Google Business Profile management so you show up for "locksmith near me", and a Google review request after each job, all from one HighLevel CRM. AI answering is {{PRICE:ai}}. Already on Workiz? Keep it: we ${A("/integrations/workiz", "connect to Workiz through Zapier or Make")}, not an official integration. Jobber is an official integration and Housecall Pro connects on its plan that allows integrations. Details on ${A("/services/ai-answering-service", "our AI answering service")}.</p>
`,
    faq: [
      ["What is the best software for a locksmith business?", "It depends on how your work arrives. Workiz is built around the phone and lists van inventory and deposits for locksmiths. Jobber and Housecall Pro suit locksmiths with more scheduled work and publish their prices. Solo locksmiths often get more from call answering and a simple CRM."],
      ["How much does Workiz cost for a locksmith?", "Workiz sells its plans by quote, and third-party price listings disagree, so the only reliable number is a written quote. Ask it to include everything on its locksmith page you plan to use, such as AI answering, the phone system and inventory, and the contract length."],
      ["Does Jobber work for locksmiths?", "Yes. Jobber has a locksmith page listing quoting with deposits, GPS-based dispatch, checklists, on-my-way texts and invoicing. It fits locksmiths doing rekeys, installs and commercial work better than pure emergency lockout shops."],
      ["Do I need field service software as a solo locksmith?", "Usually not at first. The bigger loss is unanswered calls. Start with call answering and missed-call text-back, and add job software or a lighter add-on when the paperwork gets heavy."],
      ["What are common complaints about locksmith software?", "Across Workiz, Jobber and Housecall Pro reviews: add-ons and higher plans needed for key features, price increases, contracts that auto-renew, and support that's slow on billing questions."],
      ["Can locksmith software answer my calls?", "Some offer it: Workiz lists Genius AI Answering on its locksmith page, and Housecall Pro lists CSR AI as an add-on on its pricing page. A CRM-based AI answering service is another option that also handles follow-up and review requests."],
    ],
  },

  // ---------------------------------------------------------------- 3. Carpet cleaning
  {
    slug: "carpet-cleaning-software-reviews",
    path: "/guides/carpet-cleaning-software-reviews",
    title: "Carpet Cleaning Software Reviews: ServiceMonster & More",
    description: "Carpet cleaning software reviews: ServiceMonster, Housecall Pro and Jobber on booking, upsells, rebooking and price, plus what a one-truck cleaner needs.",
    h1: "Carpet cleaning software reviews: ServiceMonster, Housecall Pro and Jobber compared",
    lede: "Carpet cleaning software reviews come down to three good options: ServiceMonster, built for carpet and exterior cleaners; Housecall Pro, strong on online booking and review requests; and Jobber, easy to learn with recurring billing. All three book and bill jobs well. The bigger money question in this trade is rebooking, and that's where owners should look hardest.",
    eyebrow: "Carpet cleaning software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want past customers rebooking without you chasing them?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ServiceMonster is the carpet-cleaning specialist (direct mail built in, QuickBooks Desktop sync, annual commitment). Housecall Pro has the strongest built-in booking from Google and review requests on every plan, but rough billing reviews. Jobber is the easiest to run and is well reviewed, with email campaigns as an add-on. A one-truck owner-operator can often skip all three and run a CRM that books, reminds, rebooks and asks for reviews.</p></div>

<p>Carpet cleaning is a repeat business. The same living room needs cleaning again in a year or so, the same family adds upholstery or tile when they're happy, and pet owners call more often. Good software makes that cycle easy. Most carpet cleaning software reviews focus on scheduling and invoicing, which every tool here handles. We read the vendors' own pages in December 2026 and the public reviews we could access, and focused on what changes your revenue.</p>

<h2>What's the best software for a carpet cleaning business?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strong points</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>ServiceMonster</td><td>Established carpet, rug and exterior cleaning companies</td><td>Built for cleaners; marketing campaigns; FillMySchedule direct mail; QuickBooks Online and Desktop sync</td><td>Annual commitment on every plan; few independent reviews we could read</td><td>Three flat tiers by user count (${SM_PRICE()})</td></tr>
<tr><td>Housecall Pro</td><td>Cleaners who want customers booking themselves from Google</td><td>Booking through Google search, automatic review requests, email and postcard campaigns</td><td>Billing and cancellation complaints, support access</td><td>Three tiers, 1 to 8 users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Owners who want simple quoting, recurring billing and a client portal</td><td>Easy to use; well rated for support; auto-charging for recurring work</td><td>Campaigns and reviews cost extra below the top plan; higher tiers for automation</td><td>Tiers by plan and users, month to month (${JOBBER()})</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Rebooking reminders, missed calls, Google reviews, slow-month campaigns</td><td>Built to bring customers back and win new ones</td><td>Not job software by itself; needs setting up</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>Is ServiceMonster good for carpet cleaners?</h2>
<p>It's one of the few tools aimed squarely at this trade. ${SM()} names carpet cleaning, pressure washing and window cleaning as its industries and lists invoicing and estimates, route building, online booking, client texting, before-and-after photos, automated marketing campaigns and FillMySchedule, its direct mail service. Syncing with QuickBooks Desktop as well as Online is a real plus for older shops that never moved their books to the cloud.</p>
<p>${SM_PRICE()} listed Basic at $99.99 a month (1 user), Grow at $199.99 (5 users) and Premier at $279.99 (10 users) on monthly billing in December 2026, with lower prices billed yearly. Every plan requires an annual commitment, so use the 14-day trial properly before you sign. We couldn't read enough independent reviews to report owner themes, so ask ServiceMonster for references from cleaners your size.</p>

<h2>What do carpet cleaners say about Housecall Pro?</h2>
<p>${HCP_CARPET()} covers the things that matter for this trade: customers booking and paying through Google search or your website, saved cards charged for scheduled services, automatic review requests, and automated email and postcard campaigns for repeat bookings. ${HCP()} lists review management and online booking on every plan; Basic was $79 a month (1 user), Essentials $189 (5 users) and Max $329 (8 users) on monthly billing in December 2026.</p>
<p>The product is strong; the account experience is where reviews turn. On ${TP("housecallpro.com", "Trustpilot")}, Housecall Pro had a TrustScore of 2.9 from 714 reviews as of December 2026. Recent negative reviews describe charges after cancelling, slow refunds, missed onboarding calls and price increases; positive ones praise the all-in-one tools and mobile payments. Read our full ${A("/guides/housecall-pro-reviews", "Housecall Pro reviews")}.</p>

<h2>Is Jobber good for carpet cleaning?</h2>
<p>${JOBBER_CARPET()} lists quotes with optional add-on services (handy for protector, pet treatment or upholstery), automated quote follow-ups, route mapping, on-my-way texts, batch invoicing, automatic charges for recurring work and a client portal. On ${TP("getjobber.com", "Trustpilot")} it had a 4.1 TrustScore from 236 reviews as of December 2026, the best of the three, with praise for support and ease of use and complaints about higher-tier pricing and price increases.</p>
<p>One thing to price carefully: on ${JOBBER()}, review requests and email campaigns are part of ${JOBBER_MKT()}, listed as a $99-a-month add-on in December 2026 (the top Plus plan lists Marketing Suite among its features). For a carpet cleaner that's the rebooking engine, so include it when you compare.</p>

<h2>What to test in a free trial</h2>
<ul>
<li><strong>Price by room or area online.</strong> Can a customer pick "3 rooms + hallway + pet treatment" and see a price before booking?</li>
<li><strong>Upsells on the quote.</strong> Protector, deodorizer, upholstery, tile and grout as optional lines the customer can tick.</li>
<li><strong>Rebooking reminders.</strong> Can it message every customer 6 or 12 months after their last cleaning, automatically, and stop when they book?</li>
<li><strong>Review request timing.</strong> Same day, after the carpet's dry and the customer has seen it.</li>
<li><strong>Photos.</strong> Before-and-after shots attached to the job protect you on stain disputes and make good review replies.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<p><strong>One truck, owner-operator, or 2-3 techs:</strong> often no. You know your schedule, and the job is one visit. What you need is online booking, reminders, invoices, rebooking and reviews. A HighLevel CRM handles those, and if you want job tools too, ${FT()} is an add-on inside HighLevel for scheduling and routes, work orders with customer history, before-and-after job photos and signatures, an estimate that turns into a job, and ${A("/features/time-tracking-and-invoicing", "time tracking and invoices")} from completed jobs.</p>
<p><strong>5 to 10+ techs or several trucks:</strong> get ServiceMonster, Housecall Pro or Jobber and keep it. Routing and dispatch across trucks is exactly what they're good at. Add a CRM behind it if your rebooking and review requests aren't running on their own. The ${A("/guides/cleaning-business-software-reviews", "cleaning business software reviews")} page covers the neighboring trades.</p>

<h2>What do carpet cleaning software reviews complain about most?</h2>
<p>Read enough reviews across these tools and the same few complaints come up, and almost none of them are about the calendar not working:</p>
<ul>
<li><strong>Paying for the whole kit.</strong> A one-truck cleaner on a five-user plan, or paying for dispatch features when the owner is the only tech.</li>
<li><strong>The good parts cost extra.</strong> Review requests, email campaigns and automation are often on a higher tier or an add-on, which is exactly the part that brings customers back.</li>
<li><strong>Contracts.</strong> Annual commitments are common. Fine if you're sure; painful if the software doesn't fit by month three.</li>
<li><strong>Getting help with billing.</strong> Trouble cancelling or getting refunds shows up far more than trouble scheduling a job.</li>
</ul>
<p>None of that means the software is bad. It means you should buy the plan that matches your truck count today, not the one the sales rep thinks you'll need in two years.</p>

<h2>Software won't refill a slow month by itself</h2>
<p>Every carpet cleaner knows the quiet weeks. Job software records the customers you had; it doesn't make them call. What fills the gaps is a campaign to past customers who are due, Google reviews that keep you near the top of the map, and answering the phone when you're mid-job with the wand running. Steady review requests to past customers work faster than most owners expect. For one of our HVAC clients, Cooling Comfort, review requests to a list of fewer than 100 past customers brought ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")}. Read ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For carpet cleaners, the setup we build in HighLevel is shaped around the cleaning cycle: a reminder to each customer when they're due again, online booking with appointment reminders, a Google review request once the carpet's dry, and a text back for every call you miss with the wand running. Review requests with missed-call text-back are {{PRICE:reviews}}; the full CRM is {{PRICE:crm}}. If you stay on Housecall Pro, it ${A("/integrations/housecall-pro", "connects on its plan that allows integrations")}; Jobber is an official integration, and ServiceMonster or other tools connect through Zapier or Make where they support it. See how we work with ${A("/industries/cleaning", "cleaning businesses")}.</p>
`,
    faq: [
      ["What is the best software for a carpet cleaning business?", "ServiceMonster is built for carpet and exterior cleaners, Housecall Pro is strongest on booking from Google and review requests, and Jobber is the easiest to use and best rated on Trustpilot. Pick by how you get and keep customers, not just by scheduling features."],
      ["How much does ServiceMonster cost?", "In December 2026 ServiceMonster listed Basic at $99.99 a month for 1 user, Grow at $199.99 for 5 users and Premier at $279.99 for 10 users on monthly billing, each with an annual commitment. Check its pricing page for current numbers."],
      ["Do carpet cleaners need field service software?", "One-truck operators often don't. A CRM that handles booking, reminders, invoices, rebooking and review requests can cover it. Companies with several trucks benefit from proper routing and dispatch software."],
      ["How do carpet cleaners get repeat customers?", "Remind every customer when they're due, usually 6 to 12 months after their last cleaning, offer the add-ons they skipped, and make rebooking one tap. Marketing texts need written consent."],
      ["Can carpet cleaning software send Google review requests?", "Yes. Housecall Pro includes review management on every plan, a CRM can send them after every job, and Jobber puts review requests in its Marketing Suite add-on on most plans."],
      ["Is Housecall Pro good for carpet cleaners?", "The tools fit well: booking through Google, saved cards, review requests and postcard campaigns. Its Trustpilot reviews are mixed, mostly over billing, cancellation and support, so read the terms before signing."],
    ],
  },

  // ---------------------------------------------------------------- 4. Moving companies
  {
    slug: "moving-company-software-reviews",
    path: "/guides/moving-company-software-reviews",
    title: "Moving Company Software Reviews: SmartMoving, Supermove",
    description: "Moving company software reviews: SmartMoving and Supermove compared on estimates, crews, storage, contracts and price, and when a small mover needs neither.",
    h1: "Moving company software reviews: SmartMoving, Supermove and what small movers need",
    lede: "Moving company software reviews mostly compare SmartMoving and Supermove, both built for movers: estimates from inventories, crews and trucks, storage and sales follow-up in one place. Neither publishes prices, and SmartMoving's terms run 12 to 36 months. Movers with one or two trucks may be better off with a lighter CRM until they grow.",
    eyebrow: "Moving software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every moving quote request answered in minutes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> moving is one trade where general field service software (Jobber, Housecall Pro) is usually the wrong buy, because a move is priced from an inventory, needs crews and trucks booked together, and often involves storage. SmartMoving and Supermove are built for that. Both are sold through demos with no public price, so get the full quote and the contract length in writing. A one- or two-truck mover may not need either yet: fast replies to quote requests and steady Google reviews will grow you more than a dispatch system.</p></div>

<p>A moving customer usually asks several companies for a quote in the same afternoon and books the one that answers first with a clear price. That shapes what moving software has to do: catch the lead, build an estimate fast, follow up until the customer picks a date, then put the right crew and truck on that date. We read SmartMoving's and Supermove's own sites in December 2026 and checked what public reviews we could find.</p>

<h2>What moving company software are owners comparing?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strong points</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>SmartMoving</td><td>Growing local and long-distance movers with an office team</td><td>Sales follow-up, estimates, dispatch, storage, accounting and a crew app in one; 90-day guided onboarding</td><td>12, 24 or 36-month terms; add-ons priced separately; no public price</td><td>Two plans by office users and crew licenses (${SMARTMOVING_PRICE()})</td></tr>
<tr><td>Supermove</td><td>Household and commercial movers who want heavy automation</td><td>AI voice agents for calls, estimator, crew and storage apps, payments</td><td>Big claims you should test in a demo; no public price</td><td>Quote only (${SUPERMOVE()})</td></tr>
<tr><td>Jobber / Housecall Pro</td><td>Movers that mostly do small hauling or labor-only jobs</td><td>Published prices, easy to learn</td><td>Their pricing pages don't list moving inventories or storage billing</td><td>Tiers by plan and users</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Small movers who need fast quote replies, follow-up and reviews</td><td>Built for answering and following up on leads</td><td>No inventory-based estimates or storage module</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>What do you get with SmartMoving?</h2>
<p>${SMARTMOVING()} calls itself an all-in-one moving software and CRM and lists sales automation, estimates that replace spreadsheet calculators and cube sheets, dispatch with crew and truck availability, accounting and payments, storage management, reporting and an online reputation tool.</p>
<p>${SMARTMOVING_PRICE()} showed two plans in December 2026 with no dollar amounts: Smart Growth with 3 office users and 3 crew app licenses, and Smart Pro (marked pre-sale) with 10 office users and 50 crew app licenses. Subscriptions run 12, 24 or 36 months, paid monthly, quarterly, yearly or upfront, with discounts for longer terms. Its Smart Scout, Smart Marketing, Smart Reputation and Smart Insights tools are optional add-ons, also unpriced. That's a real commitment for a small mover, so ask what happens to your data if you leave.</p>
<p>On reviews: SmartMoving's ${TP("smartmoving.com", "Trustpilot page")} had no reviews as of December 2026, so there's nothing to summarize there. Ask for references from movers with your truck count and check review sites like G2 and Capterra yourself.</p>

<h2>Is Supermove worth a look?</h2>
<p>${SUPERMOVE()} describes itself as an AI-enabled operating system for household goods and commercial movers. It lists AI voice agents that answer calls around the clock and book after-hours jobs, a view of every lead with its value and last contact, an estimator app, scheduling and dispatch with a shared capacity calendar, crew and storage apps, payments and invoicing, and reporting by crew and salesperson. The site also makes large performance claims; treat those as marketing until you see them working on your own leads in a demo. We couldn't find a public pricing page, so expect a quote.</p>

<h2>Why not just use Jobber or Housecall Pro?</h2>
<p>You can, if your work looks like service calls: labor-only loading help, single-item moves, junk hauling. Both are easy to learn and publish their prices. But their pricing pages don't list the things that define a real moving job, like inventory-based estimates, cube sheets, storage billing or crew-and-truck pairing, so a full-service mover will end up working around them. Junk haulers have a closer fit: see ${A("/guides/junk-removal-software-reviews", "junk removal software reviews")}.</p>

<h2>What to ask before you sign moving software</h2>
<ul>
<li><strong>Total cost for year one.</strong> Base plan, extra office users, extra crew licenses, add-ons, payment processing and any setup fee, added up on one page.</li>
<li><strong>Term and exit.</strong> How long is the commitment, what does leaving early cost, and can you export customers, jobs and storage records in a usable file?</li>
<li><strong>Your estimate, built live.</strong> Give them a real three-bedroom move from last month and watch them price it, including stairs, long carry and packing.</li>
<li><strong>Crew app on a bad day.</strong> What happens when a crew loses signal in a basement, or the job runs three hours over?</li>
<li><strong>Storage billing.</strong> If you store goods, see a monthly storage invoice go out automatically.</li>
<li><strong>References your size.</strong> Ask for two movers with the same number of trucks, and call them.</li>
</ul>

<h2>How do moving leads behave?</h2>
<ul>
<li><strong>They shop around fast.</strong> Many customers request several quotes at once. The first clear answer usually wins; see ${A("/guides/speed-to-lead-home-services", "speed to lead")}.</li>
<li><strong>The date drives everything.</strong> For most movers, summer weekends and month-end dates fill first. A good follow-up says "your date is still open" before it's gone.</li>
<li><strong>Estimates go quiet.</strong> People wait on a lease, a closing or a spouse. Two or three polite follow-ups bring a lot of them back: see ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Reviews carry extra weight.</strong> People are handing you everything they own. Recent Google reviews that mention care with furniture and on-time crews matter a lot.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 crews or trucks:</strong> probably not a full moving platform yet. Signing a multi-year term for software you'd use a fraction of is a lot of money tied up early. What you need is every quote request answered quickly, an estimate sent the same day, follow-up until they book, reminders, and a Google review request after the move. A HighLevel CRM does that. If you want work orders, job photos and customer signatures at delivery, a crew time clock and invoices from completed jobs, ${FT()} adds them inside HighLevel (see ${A("/features/work-orders-and-job-photos", "work orders and job photos")}). Cube-sheet estimates and storage billing are what a moving platform like SmartMoving or Supermove is built for; if those are core to your business, ask us what FieldTask covers for your setup before deciding.</p>
<p><strong>5 to 10+ crews, an office, storage:</strong> buy SmartMoving or Supermove and run the business in it. At that size the inventory estimates, dispatch and storage pay for themselves. Our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} guide explains how the two kinds of tools split the work.</p>

<h2>What moving software doesn't do</h2>
<p>To be fair, the moving platforms reach further into sales than most trade software: both talk about lead follow-up, and SmartMoving sells a reputation add-on while Supermove lists AI call answering. If you buy and use those, you may not need another tool for that piece. What none of them does is make you show up when someone searches "movers near me": that's your ${A("/services/google-business-profile", "Google Business Profile")}, your review count, and a website that ranks in the towns you serve.</p>

<h2>Where we fit</h2>
<p>${WHO} Movers are the trade where we most often tell owners to buy the specialist software once they grow. Before that, for one- to three-truck movers, we run the lead side in HighLevel: an instant text when a quote request comes in, AI answering for the Sunday-night "are you free on the 30th?" call, follow-up that keeps the date in front of the customer, and a Google review request after each move. That's {{PRICE:crm}}; our packages are {{PRICE:plans}}. Once you're on SmartMoving or Supermove, we usually stay out of the sales pipeline and work on what those tools leave to you: Google Business Profile, reviews, website and local SEO. Moving software connects through Zapier or Make where it allows it, and with no software at all we import your customer list. See ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is the best software for a moving company?", "For full-service movers with several crews, moving-specific platforms like SmartMoving and Supermove, which handle inventory estimates, dispatch and storage. Small movers can often start with a CRM that answers and follows up on quote requests, and move up later."],
      ["How much does SmartMoving cost?", "SmartMoving didn't show dollar prices on its pricing page in December 2026. It listed two plans by office users and crew app licenses, on 12, 24 or 36-month terms, with add-ons priced separately. You get a price through a demo."],
      ["Is Supermove better than SmartMoving?", "They overlap a lot. Supermove leans harder on AI tools such as voice agents that answer calls; SmartMoving stresses guided onboarding and an all-in-one CRM. Demo both with your own real leads and compare written quotes and contract terms."],
      ["Can a moving company use Jobber or Housecall Pro?", "For labor-only or small hauling jobs, yes. Their pricing pages don't list inventory-based estimates or storage billing, so full-service movers usually outgrow them."],
      ["Does a small moving company need moving software?", "Not always. With one to three trucks, answering quote requests fast, following up and collecting Google reviews often matters more than inventory estimates and dispatch boards."],
      ["How fast should a mover reply to a quote request?", "As fast as you can, ideally within minutes. Customers often ask several movers at once and book the first clear answer. Automatic text replies and AI answering help when the office is busy or closed."],
    ],
  },

  // ---------------------------------------------------------------- 5. Solar installers
  {
    slug: "solar-installer-software-reviews",
    path: "/guides/solar-installer-software-reviews",
    title: "Solar Installer Software Reviews: Aurora, OpenSolar, CRM",
    description: "Solar installer software reviews: Aurora, OpenSolar and Enerflo for design, proposals and installs, plus where a CRM fits in long solar sales cycles.",
    h1: "Solar installer software reviews: design tools, sales platforms and the CRM in between",
    lede: "Solar installer software reviews mix two kinds of tools: design-and-proposal software such as Aurora and OpenSolar, and platforms that run the sale and install, such as Enerflo. Aurora publishes per-user prices, OpenSolar is free because partners pay for it, and Enerflo is quote-based. None of them is built to keep a homeowner warm for the weeks or months a solar decision can take.",
    eyebrow: "Solar software", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want solar leads followed up until they decide?",
    content: `
<div class="callout"><p><strong>Short version:</strong> most solar installers need a design-and-proposal tool first. Aurora is the established paid option (per-user plans listed on its site); OpenSolar does design, proposals and project tracking for free, paid for by partner companies. Sales organizations that juggle financing, contracts and install milestones look at Enerflo, which connects tools rather than replacing them. General field service software (Jobber, Housecall Pro) fits the service and maintenance side, not the sale. A small installer usually gets more from a CRM that answers leads fast and follows up for weeks than from another platform.</p></div>

<p>Solar is a long sale with a lot of paperwork after it. The homeowner compares quotes, checks financing, talks it over at home, and then the job still has to clear design, permits, install and utility approval. Different software covers different stretches of that road. We read the vendors' own sites in December 2026; we couldn't read G2 or Capterra reviews directly, so we haven't reported star ratings for these tools.</p>

<h2>What software do solar installers use?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strong points</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Aurora Solar</td><td>Installers who want accurate remote design and polished proposals</td><td>Design and shading, Sales Mode proposals, financing options side by side, e-sign contracts, permit plan sets</td><td>Per-seat cost adds up with a big sales team; projects per month capped on lower plans</td><td>Per user per month; Enterprise by quote (${AURORA_PRICE()})</td></tr>
<tr><td>OpenSolar</td><td>Small and mid-size installers watching costs</td><td>Free design, proposals, financing, e-signature and project management CRM</td><td>Funded by partners (manufacturers, lenders, distributors), so know who's paying</td><td>Free (${OPENSOLAR_FREE()})</td></tr>
<tr><td>Enerflo</td><td>Residential solar sales organizations and EPCs</td><td>Connects CRMs and design tools; financing, contracts and install tracking</td><td>Quote-based; US residential only; it connects tools, so you still need some of them</td><td>Quote via discovery call (${ENERFLO()})</td></tr>
<tr><td>Jobber / Housecall Pro</td><td>The service side: cleaning, repairs, maintenance visits</td><td>Scheduling, quotes, invoices, published prices</td><td>Not built for solar design, financing or permits</td><td>Tiers by plan and users</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Fast replies to leads and long follow-up</td><td>Speed-to-lead, follow-up sequences, appointment booking, reviews</td><td>No solar design or permitting</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>Is Aurora Solar worth the per-seat price?</h2>
<p>${AURORA()} covers design (roof modeling, panel layout, shading), Sales Mode proposals with usage, pricing, financing and savings, contracts sent for e-signature, permit plan sets, and integrations with CRMs and field tools. ${AURORA_PRICE()} listed Basic at $159 per user a month and Premium at $259 per user a month on monthly billing in December 2026 (lower on yearly plans), each including 50 projects a month, with Enterprise priced by quote. For a company that wins on proposal quality and design accuracy, that's usually money well spent. For a two-person shop, add up the seats before committing to a year.</p>

<h2>OpenSolar: what does "free" mean?</h2>
<p>${OPENSOLAR()} lists design tools, proposals with integrated finance and e-signature, a project management CRM and permitting integrations, all free. ${OPENSOLAR_FREE()} explains the model: manufacturers, finance providers, distributors and other partners pay to be part of the platform. That's a fair trade for many small installers; just know which partners show up in your proposals and whether you can use the suppliers and lenders you prefer.</p>

<h2>Is Enerflo for small installers?</h2>
<p>Mostly not. ${ENERFLO()} calls itself the operating system for residential solar and says it connects existing tools rather than replacing them: CRM integrations, design tools like Aurora, lead pipeline and quoting, its own financing and contract tools, and an install tracker with milestones and customer updates. It's built for sales organizations, installers and EPCs moving a lot of deals, and it's US-only. Pricing comes on a discovery call.</p>

<h2>How should a solar installer choose software?</h2>
<p>Start from where deals get stuck, not from the feature list. A few honest questions:</p>
<ul>
<li><strong>Are your designs slowing you down?</strong> If reps wait days for a layout, a design tool with fast remote modeling is the first buy. Run the same three roofs through Aurora and OpenSolar during a trial and compare the time and the result.</li>
<li><strong>Are proposals losing on clarity?</strong> Homeowners compare savings, payment and warranty side by side. Put your proposal next to a competitor's you've seen and ask which one a tired homeowner would understand at the kitchen table.</li>
<li><strong>Do signed deals stall after the sale?</strong> If customers keep calling to ask where their permit is, you need install tracking with automatic updates, whether in a sales platform or project software.</li>
<li><strong>Do leads go cold before anyone talks to them?</strong> Then no design or proposal tool will fix it. That's a response-time and follow-up problem, covered next.</li>
</ul>
<p>And check the contract on any paid tool: Aurora's yearly Basic and Premium plans carry a one-year commitment, while its monthly plans don't, according to its pricing page.</p>

<h2>Why solar sales need follow-up more than dispatch</h2>
<p>Install scheduling is a solved problem. The leaks are earlier:</p>
<ul>
<li><strong>Slow first reply.</strong> Solar leads from ads and quote sites usually go to several installers. The first real conversation tends to get the appointment. See ${A("/guides/speed-to-lead-home-services", "speed to lead for home services")}.</li>
<li><strong>Proposals that sit.</strong> A homeowner may take weeks to decide. A sequence of useful check-ins (answering the financing question, the roof-age question, the "what if I sell the house" question) keeps you in the running. See ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Not knowing which leads pay.</strong> Track which source each closed deal came from: ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}.</li>
<li><strong>Thin reviews.</strong> A five-figure purchase gets researched. Recent Google reviews that mention install quality and how the company handled the utility paperwork carry weight.</li>
</ul>
<p>This is where we usually help solar companies: a HighLevel CRM that texts a new lead within seconds, books the consult, and runs the long follow-up so proposals don't die in an inbox. It works next to your design tool rather than replacing it.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 install crews:</strong> you need a design and proposal tool (OpenSolar if budget matters, Aurora if you want the paid standard) and a CRM for the sale. Install days are few enough to schedule by hand. If you also want install scheduling, work orders with job photos and customer signatures, install checklists, a time clock and invoices from completed jobs, ${FT()} is an add-on that runs inside HighLevel (see ${A("/features/dispatch-scheduling-and-routes", "dispatch and scheduling")}). Solar design, financing and permit plan sets are what tools like Aurora or OpenSolar are built for; ask us what FieldTask covers alongside them.</p>
<p><strong>5 to 10+ crews or a sales team:</strong> you'll want a platform that tracks every deal from signature to utility approval, whether that's Enerflo, your design tool's project features, or project software. Keep the CRM behind it for the part those tools assume is already done: getting and following up on leads. Roofing companies adding solar should also read ${A("/guides/roofing-software-reviews", "roofing software reviews")}.</p>

<h2>What none of these tools do</h2>
<p>Design software assumes a homeowner already asked for a quote. It doesn't put you on Google when someone searches "solar installers near me", answer the call you missed while on a roof, or ask last year's customers for a review or a referral. Those come from your Google Business Profile, your reviews, your website and a CRM that never lets a lead sit. For a sense of what steady review requests do, one roofing client, Presidential Roofing, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Solar is a long sale, so with installers our work is mostly patience done by software: a reply to every new lead within minutes, consult booking, a follow-up sequence that answers the financing and roof questions over the weeks a homeowner takes to decide, AI answering when your reps are on roofs, and a Google review request after the system is switched on. Google Business Profile and local SEO are there if you want them. The CRM is {{PRICE:crm}}. Your design tool stays where it is; Aurora, OpenSolar and sales platforms connect through Zapier or Make where they allow it. More on ${A("/services/crm-automation", "CRM and automation")}.</p>
`,
    faq: [
      ["What software do solar installers use?", "Usually a design and proposal tool such as Aurora or OpenSolar, a CRM for leads and follow-up, and for larger companies a platform like Enerflo or project software to track deals through install and utility approval."],
      ["How much does Aurora Solar cost?", "In December 2026 Aurora's pricing page listed Basic at $159 per user a month and Premium at $259 per user a month on monthly billing, each with 50 projects a month, and Enterprise by quote. Yearly billing was lower."],
      ["Is OpenSolar really free?", "Yes for solar professionals, according to OpenSolar. It says partners such as manufacturers, lenders and distributors pay to be on the platform, which funds the free software."],
      ["Do solar companies need a CRM?", "Most do. Solar decisions take weeks, and leads often go to several installers. A CRM that replies instantly, books consults and follows up until the homeowner decides closes more of the leads you already paid for."],
      ["Can Jobber or Housecall Pro work for solar?", "For the service side, such as panel cleaning, repairs and maintenance visits, yes. They aren't built for solar design, financing or permitting."],
      ["Is Enerflo good for small solar installers?", "It's built mainly for sales organizations, installers and EPCs moving a lot of deals, and it connects other tools rather than replacing them. Small installers usually start with a design tool and a CRM."],
    ],
  },

  // ---------------------------------------------------------------- 6. Flooring contractors
  {
    slug: "flooring-contractor-software-reviews",
    path: "/guides/flooring-contractor-software-reviews",
    title: "Flooring Contractor Software Reviews: RFMS & MeasureSquare",
    description: "Flooring contractor software reviews: RFMS, MeasureSquare, Housecall Pro and Jobber compared for estimates, installs and billing, and what wins more jobs.",
    h1: "Flooring contractor software reviews: RFMS, MeasureSquare, Housecall Pro and Jobber",
    lede: "Flooring contractor software reviews split by the kind of business you run. Showroom retailers and commercial flooring firms use flooring-specific systems like RFMS and MeasureSquare for takeoffs, orders and job costing. Install-focused contractors usually do better with Housecall Pro or Jobber. Neither group's software chases the estimate that went quiet, which is where most flooring jobs are lost.",
    eyebrow: "Flooring software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your flooring estimates followed up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you run a showroom or do commercial and multi-family work, look at flooring-specific tools: RFMS Core from Cyncly for operations, and MeasureSquare or Cyncly's Measure for takeoffs and estimates. If you're an install-focused contractor working in homes, general field service software like Housecall Pro (which has a flooring page with staged billing and job costing) or Jobber is simpler and publishes its prices. Small crews often need estimate follow-up and reviews more than either.</p></div>

<p>A flooring job has a long front end. You measure, figure waste, price materials, send the estimate, wait while the homeowner looks at samples and two other quotes, order material, and then schedule a multi-day install around delivery. The software that fits depends on which part of that hurts most. We read each vendor's site in December 2026. G2 and Capterra blocked automated reading, so this page doesn't quote ratings for the flooring-specific tools.</p>

<h2>What software do flooring contractors use?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strong points</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>RFMS Core (Cyncly)</td><td>Flooring retailers and larger flooring operations</td><td>Flooring operations and ERP built for the industry</td><td>A big system to learn; more than an installer needs</td><td>Not published; demo (${RFMS()})</td></tr>
<tr><td>MeasureSquare</td><td>Estimators doing takeoffs for residential, commercial and multi-family</td><td>Desktop and mobile takeoff, seam and tile layouts, a CRM for bids, install scheduling and job costing</td><td>Prices not shown on its home page; the CRM is a separate product</td><td>Per product; trial and demo (${MSQ()})</td></tr>
<tr><td>Housecall Pro</td><td>Install-focused residential contractors</td><td>Flooring page lists staged billing for multi-day jobs, good/better/best options, job costing, financing</td><td>Billing and support complaints on Trustpilot</td><td>Three tiers, 1 to 8 users (${HCP()})</td></tr>
<tr><td>Jobber</td><td>Small residential installers who want something easy</td><td>Simple quotes with follow-ups, scheduling, invoicing; well reviewed</td><td>General tool, nothing flooring-specific; automation on higher tiers</td><td>Tiers by plan and users, month to month (${JOBBER()})</td></tr>
<tr><td>A CRM with automations (HighLevel)</td><td>Estimate follow-up, reviews, past-customer campaigns</td><td>Built to win the quote and the next room</td><td>No takeoffs or material ordering</td><td>Monthly; done-for-you options exist</td></tr>
</tbody>
</table>

<h2>RFMS and MeasureSquare: built for flooring</h2>
<p>${RFMS()} is Cyncly's flooring operations and ERP software, and the customer stories on its page are flooring retailers. Cyncly also sells ${CYNCLY_MEASURE()}, its flooring estimating tool. If you sell from a showroom, carry stock and run several crews and salespeople, this is the class of software built for you, and it's sold through demos.</p>
<p>${MSQ()} focuses on takeoffs: MeasureSquare 8 for carpet, sheet vinyl, tile and hardwood estimating, a mobile app for measuring and quoting on site with seam diagrams and tile layouts, a stone product, and MeasureSquare CRM, a web platform for bids, installation scheduling, job costing and profit tracking that pulls data from your takeoff drawings. Estimators who measure plans all day tend to like dedicated takeoff software because it cuts waste errors. Ask for a demo with one of your own floor plans and get prices for each product you'd actually use.</p>

<h2>Housecall Pro or Jobber for a flooring installer?</h2>
<p>${HCP_FLOOR()} is unusually specific for a general tool: estimates that pull labor and material costs, change orders, good/better/best options, staged billing for multi-day jobs, job costing, consumer financing, QuickBooks sync and a client portal. ${HCP()} listed Basic at $79 a month (1 user), Essentials at $189 (5 users) and Max at $329 (8 users) on monthly billing in December 2026. Its ${TP("housecallpro.com", "Trustpilot")} score was 2.9 from 714 reviews as of December 2026, with billing, cancellation and support the main complaints; the tools themselves get credit. See our ${A("/guides/housecall-pro-reviews", "Housecall Pro reviews")}.</p>
<p>Jobber has no flooring page we could find, but it handles quotes with automated follow-ups (from the Connect plan), scheduling, invoicing and payments well. ${JOBBER()} listed Core at $49 a month (1 user) through Plus at $499 (5 users), month to month, in December 2026, and reviewers on ${TP("getjobber.com", "Trustpilot")} gave it 4.1 from 236 reviews as of December 2026, praising support and ease of use while complaining about features on higher tiers and price increases.</p>

<h2>What to test before you buy flooring software</h2>
<ul>
<li><strong>A real job, start to finish.</strong> Take last month's three-room LVP job and run it through: measure, waste, materials, labor, estimate, deposit, install days, final invoice. Count the clicks.</li>
<li><strong>Multi-day installs.</strong> Can one job sit on the calendar across three days with the same crew, and move as a block when delivery slips?</li>
<li><strong>Staged billing.</strong> Deposit at signing, progress payment at material delivery, balance at completion, all from one estimate.</li>
<li><strong>Change orders.</strong> Subfloor damage under old carpet is common. Can the installer add it on site and get the homeowner's signature before continuing?</li>
<li><strong>Your accountant's view.</strong> Check the QuickBooks sync with a few real invoices and payments before you commit.</li>
</ul>

<h2>Where are flooring jobs won or lost?</h2>
<p>At the estimate. Homeowners often get more than one quote, take samples home, and wait on a decision about the kitchen too. The contractor who follows up politely, answers the "can you do it before the holidays?" question, and makes deposits easy usually gets the job. Some things that help:</p>
<ul>
<li>Send the estimate the same day as the measure, with options at two or three price points.</li>
<li>Follow up two or three times over the next couple of weeks, then once a month, and stop the moment they reply. Wording ideas are in ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li>Take a deposit when they say yes so material can be ordered.</li>
<li>After the install, ask for a Google review with photos, and note which rooms you didn't do yet.</li>
</ul>
<p>That follow-up is what we automate for flooring contractors in a HighLevel CRM: the estimate goes out, the reminders run on their own, and they stop the moment the customer answers.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 installers, mostly residential:</strong> you probably don't need an ERP or a full field service platform. Measuring with a laser and a simple estimate template (try our free ${A("/tools/estimate-template", "estimate template")}) plus a CRM for follow-up, booking, invoices and reviews covers most small flooring businesses. If you want job tools in the same place, ${FT()} runs inside HighLevel for scheduling, work orders with customer history, job photos and customer signatures, an estimate that turns into a job, a time clock and invoices from completed jobs. Takeoffs and material ordering are what a flooring tool like MeasureSquare or RFMS is built for; ask us what FieldTask covers for your setup.</p>
<p><strong>5 to 10+ installers, a showroom, or commercial bids:</strong> buy the real thing. RFMS and MeasureSquare for a showroom or commercial estimating shop; Housecall Pro or Jobber for a residential install company. Keep it, and put a CRM behind it for lead follow-up and reviews. Remodelers who do floors as part of bigger jobs should also read ${A("/guides/remodeling-software-reviews", "remodeling software reviews")}.</p>

<h2>What flooring software doesn't do</h2>
<p>None of these tools brings the homeowner to you. That happens on Google: your Business Profile with real install photos, a run of recent reviews, a website that shows the floors you lay in the towns you serve, and someone answering when a customer calls from a showroom aisle. Our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} guide covers how the two kinds of tools divide that work.</p>

<h2>Where we fit</h2>
<p>${WHO} Flooring jobs are lost at the quiet estimate, so that's where we start with flooring contractors: follow-up that runs after every estimate and stops when the homeowner answers, missed-call text-back for the customer calling from a showroom aisle, AI answering, a Google review request with install photos, and a note to past customers about the rooms you didn't do yet. The CRM is {{PRICE:crm}}. Housecall Pro users keep it and ${A("/integrations/housecall-pro", "connect on its plan that allows integrations")}; Jobber is an official integration, and RFMS, MeasureSquare or other tools connect through Zapier or Make where they allow it. More on ${A("/services/crm-automation", "CRM and automation")}.</p>
`,
    faq: [
      ["What is the best software for a flooring contractor?", "It depends on the business. Showroom retailers and commercial flooring firms use flooring-specific tools like RFMS and MeasureSquare. Residential install contractors usually do better with Housecall Pro or Jobber, plus a CRM for estimate follow-up."],
      ["What is RFMS used for?", "RFMS Core, now sold by Cyncly, is flooring operations and ERP software. The customer stories on its page are flooring retailers. Cyncly also sells Measure Desktop for flooring estimates."],
      ["Is MeasureSquare worth it?", "For estimators who do a lot of takeoffs from plans, dedicated takeoff software usually saves time and waste errors. MeasureSquare also sells a CRM for bids, install scheduling and job costing. Ask for a demo using one of your own plans and get prices per product."],
      ["Does Housecall Pro work for flooring?", "Yes. Its flooring page lists estimates with labor and material costs, change orders, good/better/best options, staged billing for multi-day jobs, job costing and consumer financing."],
      ["Do small flooring contractors need field service software?", "Often not. With one to three installers, an estimate template plus a CRM for follow-up, booking, invoices and reviews covers most of the work. Add job software when scheduling across crews gets hard."],
      ["How do flooring contractors win more estimates?", "Send the estimate the same day, give two or three options, follow up a few times until the customer answers, take a deposit to order material, and ask for a Google review with photos after the install."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw7);
