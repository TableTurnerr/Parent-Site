// "<trade> software reviews" guides, ninth batch (added 2026-12-01 from Google Search Console: "hvac software reviews",
// "plumbing software reviews" and similar queries with big impressions and 0 clicks; these pages extend the set to
// more trades). Intent: an owner is shopping for SOFTWARE to run or grow the business and wants honest reviews of the
// options. It is NOT "software for managing reviews". Theme of every page: field service / project software (runs the
// jobs you have) vs a CRM with automations (gets you more jobs), split by crew size. Sibling "X vs Y" and "best CRM
// for <trade>" pages are linked, not repeated.
//
// Queries targeted (as of 2026-12-01):
// 1. general-contractor-software-reviews: general contractor software reviews, construction software reviews,
//    Procore vs Buildertrend vs JobTread for GCs. Kept distinct from remodeling-software-reviews (sibling) by focusing on
//    subs, bids, commercial vs residential work and how GC work comes in (architects, repeat clients, bid invites).
// 2. snow-removal-software-reviews: snow removal software reviews, snow plow software, per-push billing tools
//    (Jobber, Service Autopilot, Sitefotos).
// 3. foundation-repair-software-reviews: foundation repair software reviews, foundation repair CRM (in-home sales
//    tools Leap, MarketSharp, improveit 360 vs Jobber / Housecall Pro).
// 4. paving-contractor-software-reviews: paving contractor software reviews, asphalt / sealcoating software
//    (Jobber, Bitumio, Go iPave, STACK).
// 5. duct-cleaning-software-reviews: duct cleaning software reviews, air duct cleaning software (Housecall Pro,
//    ServiceTitan, Jobber).
// 6. masonry-contractor-software-reviews: masonry contractor software reviews, masonry software (Jobber, JobTread,
//    STACK takeoff).
//
// Sources read 2026-12-01: Jobber pricing page and its snow removal and paving industry pages; Housecall Pro pricing
// page and air duct cleaning page; ServiceTitan air duct cleaning page; Service Autopilot pricing page; Sitefotos home
// page; Buildertrend home and pricing pages; JobTread home and pricing pages; Procore pricing page; Leap (leaptodigital)
// home page and its MarketSharp page; improveit 360 home page; Bitumio home page; Go iPave page on Aspire's site;
// STACK paving estimating and masonry pages; Trustpilot pages for Buildertrend (11 reviews), Procore (1) and JobTread (1).
// G2, Capterra and Reddit blocked automated reads, so no ratings or "owners on Reddit" claims from them are made.
// Not verified, so left out: ServiceMonster (site blocked), Houzz Pro features and prices, Aspire snow features, any
// prices for Leap, MarketSharp, improveit 360, Bitumio, Go iPave, STACK, Sitefotos, Buildertrend and Procore.
// Fact-check pass 2026-12-01: every vendor price above re-read on the vendor's pricing page (Jobber, Housecall Pro,
// JobTread, Service Autopilot, Buildertrend, Procore, HighLevel); Sitefotos, Leap, MarketSharp, improveit 360, Bitumio,
// Go iPave, STACK, Jobber snow/paving, Housecall Pro and ServiceTitan duct pages re-read; Trustpilot counts re-checked.
// FieldTask features only as listed on fieldtask.io/features (read 2026-12-01); never a FieldTask price, never claims
// about what it lacks ("ask us").
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pages (read 2026-12-01)
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const JOBBER_SNOW = (t = "Jobber's snow removal page") => A("https://getjobber.com/industries/snow-removal/", t);
const JOBBER_PAVE = (t = "Jobber's paving page") => A("https://getjobber.com/industries/paving-software/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_DUCT = (t = "Housecall Pro's air duct cleaning page") => A("https://www.housecallpro.com/industries/air-duct-cleaning-software/", t);
const ST_DUCT = (t = "ServiceTitan's air duct cleaning page") => A("https://www.servicetitan.com/air-duct-cleaning-software", t);
const SA = (t = "Service Autopilot's pricing page") => A("https://www.serviceautopilot.com/pricing/", t);
const SITEFOTOS = (t = "Sitefotos") => A("https://www.sitefotos.com/", t);
const BT = (t = "Buildertrend") => A("https://buildertrend.com/", t);
const BT_PRICE = (t = "Buildertrend's pricing page") => A("https://buildertrend.com/pricing/", t);
const JT = (t = "JobTread") => A("https://www.jobtread.com/", t);
const JT_PRICE = (t = "JobTread's pricing page") => A("https://www.jobtread.com/pricing", t);
const PROCORE = (t = "Procore's pricing page") => A("https://www.procore.com/pricing", t);
const LEAP = (t = "Leap") => A("https://leaptodigital.com/", t);
const MSHARP = (t = "MarketSharp") => A("https://leaptodigital.com/marketsharp/", t);
const IMP360 = (t = "improveit 360") => A("https://www.improveit360.com/", t);
const BITUMIO = (t = "Bitumio") => A("https://www.bitumio.com/", t);
const GOIPAVE = (t = "Go iPave") => A("https://www.youraspire.com/products/go-ipave", t);
const STACK_PAVE = (t = "STACK's paving estimating page") => A("https://stackct.com/paving-estimating-software", t);
const STACK_MASON = (t = "STACK's masonry page") => A("https://www.stackct.com/masonry-construction-software", t);
const HL = (t = "HighLevel's pricing page") => A("https://www.gohighlevel.com/pricing", t);
const TP = (domain, t) => A(`https://www.trustpilot.com/review/${domain}`, t);
// FieldTask's own feature list (read 2026-12-01). Only features listed there are stated; never a price ("ask us").
const FT = (t = "FieldTask's feature list") => A("https://fieldtask.io/features", t);

export const guidesSw9 = [
  // ---------------------------------------------------------------- 1. General contractor
  {
    slug: "general-contractor-software-reviews",
    path: "/guides/general-contractor-software-reviews",
    title: "General Contractor Software Reviews: Procore, Buildertrend",
    description: "General contractor software reviews: Procore, Buildertrend, JobTread and Jobber compared for subs, bids and budgets, plus what none of them do: bring in work.",
    h1: "General contractor software reviews: Procore, Buildertrend, JobTread and the lighter options",
    lede: "General contractor software reviews come down to the kind of GC you are. Commercial GCs running large projects with many stakeholders tend to land on Procore; residential GCs and custom builders compare Buildertrend and JobTread; small GCs doing repairs and short jobs often do fine with Jobber or Housecall Pro. All of them manage work you already won. Winning the next job is a separate problem.",
    eyebrow: "General contractor software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more bid requests without more office hours?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Procore is priced by your annual construction volume, includes unlimited users and is built for commercial jobs with owners, architects and subs in the loop. Buildertrend (custom quote, unlimited users) and JobTread (public price: a monthly base plus a fee per office user) are the two names residential GCs compare most. If your work is mostly small jobs under two weeks, a field service app like Jobber is cheaper and simpler. None of these makes the phone ring: that's a CRM's job.</p></div>

<p>A general contractor's day is mostly coordination: getting the framer, electrician and drywall crew in the right order, keeping the owner informed, tracking change orders and making sure the draw request matches the work in place. That's why general contractor software reviews read so differently from HVAC or plumbing reviews. A plumber needs a dispatch board. A GC needs schedules that depend on other people's schedules, budgets that move and a paper trail that holds up when someone disputes an invoice.</p>

<p>We read the vendors' own pricing and product pages in December 2026, plus what public reviews we could find. We don't sell any of these tools, so this page is written to help you pick the one that fits, even if that's the one you're already paying for.</p>

<h2>What general contractor software do GCs compare?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What owners like</th><th>Common complaints</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Procore</td><td>Commercial GCs and larger builders with many stakeholders per job</td><td>Unlimited users, so subs, owners and architects can all be in it</td><td>Too much system for a small residential GC; cost depends on your volume</td><td>Annual fee per product, based on annual construction volume; quote only (${PROCORE("pricing page")})</td></tr>
<tr><td>Buildertrend</td><td>Residential GCs and builders running 5+ projects a year</td><td>Sales, scheduling, budgets and a client portal in one place</td><td>Contract renewals and cancellation terms, in its small Trustpilot sample (11 reviews in December 2026)</td><td>Custom quote, unlimited users (${BT_PRICE("pricing page")})</td></tr>
<tr><td>JobTread</td><td>Residential and specialty GCs who want a published price</td><td>Every feature in one plan; subs, vendors and clients get free portal access</td><td>No free trial (a 30-day money-back guarantee on monthly plans instead); few public reviews yet</td><td>Monthly base plus a fee per internal user (${JT_PRICE("pricing page")})</td></tr>
<tr><td>Jobber / Housecall Pro</td><td>Small GCs and handyman-style contractors doing short jobs</td><td>Easy quotes, scheduling, invoices and card payments</td><td>Light on budgets, change orders and sub coordination</td><td>Tiers by number of users (${JOBBER("Jobber")}, ${HCP("Housecall Pro")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Getting more bid requests and following them up</td><td>Automations, texting, review requests, unlimited users</td><td>Not project management; needs someone to set it up</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>Is Procore worth it for a small general contractor?</h2>
<p>For most small residential GCs, no, and Procore's own pricing tells you why. ${PROCORE()} says each product carries an upfront annual fee based on your annual construction volume, meaning the total dollar value of the work across your projects. In exchange, the page says every contract includes unlimited users (subs, clients and vendors included), unlimited storage and 24/7 support. No prices are published; you get a quote. The quote form lists general contractors, specialty contractors, owners and developers, and government, which tells you who it's mainly built for.</p>
<p>That model makes sense when you have a superintendent, a project manager, an owner's rep and fifteen subs who all need to see the same drawings and RFIs. It's a lot of system for a two-person GC building additions. ${TP("procore.com", "Trustpilot")} had just one Procore review when we checked in December 2026, too few to judge by, so ask Procore for references from GCs your size.</p>

<h2>Buildertrend vs JobTread for a residential GC</h2>
<p>These two come up in almost every residential GC conversation.</p>
<p><strong>${BT()}</strong> covers sales (CRM, proposals, email drips), project management (schedules, change orders, plans and specs), financials (bids, estimates, job costing budgets) and communication (daily logs, a sub portal and a client portal). ${BT_PRICE()} says it's built for builders who oversee five or more projects a year or complex multi-phase builds, includes unlimited users, and gives pricing only after a short form and a call, with 10% off for paying a year up front. On ${TP("buildertrend.com", "Trustpilot")} there were only 11 reviews in December 2026, and most of them were about annual renewals, billing and cancellations rather than the software itself. That's a small sample, so treat it as a reason to read the contract closely, not as a verdict.</p>
<p><strong>${JT()}</strong> is the one with a public price. ${JT_PRICE()} listed, in December 2026, $199 a month with one internal user included and $20 a month for each extra internal user from 2 to 10 (cheaper per user beyond that), 20% off on an annual plan, no contract and no setup fee. Subs, vendors and customers use the portals free, which matters a lot for a GC who works with a rotating bench of trade partners. Features include estimating and takeoff, a cost catalog, contracts and e-signatures, budgets, job costing, change orders, scheduling and customer portals with selections.</p>
<p>If you mostly do remodels rather than ground-up or multi-trade work, our ${A("/guides/remodeling-software-reviews", "remodeling software reviews")} look at the same tools from a remodeler's side.</p>

<h2>Can a general contractor just use Jobber or Housecall Pro?</h2>
<p>If your "general contracting" is mostly repairs, punch lists, small additions and insurance work that finishes in days, yes. ${JOBBER()} listed Core at $49 a month for one user in December 2026 (monthly billing, no commitment), with automated quote follow-ups starting on Connect ($139 for one user) and job costing starting on Grow ($199 for one user); each extra user was $29. ${HCP()} listed, the same month, Basic at $79 a month for one user, Essentials at $189 for five and Max at $329 for eight on monthly billing. Both are very good at quoting, scheduling a crew and getting paid. Where they fall short for a true GC: multi-phase schedules that depend on subs, budgets with change orders and draws, and portals for trade partners. Our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro guide")} compares the two head to head.</p>

<h2>Do you need construction software at your size?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Owner plus 1 to 3 people, a few jobs at a time</td><td>A CRM for leads and follow-up, with light job tools added if needed</td><td>You can hold the schedule in your head. What slips is the callback to the homeowner who asked for a bid on Saturday.</td></tr>
<tr><td>5 to 10+ people, several projects open, regular subs</td><td>Buildertrend, JobTread or (commercial) Procore, plus a CRM in front</td><td>Budgets, change orders and sub schedules save real money at this size. Keep the project tool; add a CRM for new business.</td></tr>
</tbody>
</table>
<p>For the small GC, a CRM in HighLevel can take care of lead intake, booking site visits, bid follow-up, texting and Google reviews. If you also want ${A("/features/dispatch-scheduling-and-routes", "scheduling and dispatch")}, work orders with job photos and signatures, time tracking and invoices from finished jobs, FieldTask is an add-on that runs inside HighLevel and syncs back to the CRM; ${FT()} also includes turning an approved estimate into a job. We set that up for small crews. For budgets, change orders and draws on a custom home, Buildertrend and JobTread are built for exactly that, so ask us what FieldTask would cover for your kind of work before deciding.</p>

<h2>What GC software doesn't do: win the next job</h2>
<p>GC work comes in from a few places: repeat clients, architects and designers, bid invitations, referrals, and homeowners searching "general contractor near me". Project software is built for after the contract is signed. These gaps are on you:</p>
<ul>
<li><strong>Answering the first call.</strong> A homeowner planning an addition calls three GCs. The one who calls back first usually gets the site visit. See ${A("/guides/speed-to-lead-home-services", "speed to lead")}.</li>
<li><strong>Chasing bids.</strong> A $90,000 proposal deserves more than one email. Most GCs send it and wait. Our ${A("/guides/how-to-follow-up-on-an-estimate", "estimate follow-up guide")} has a schedule that works.</li>
<li><strong>Google reviews with project photos.</strong> Homeowners judge GCs on Google before they ever call. Few GCs ask every client.</li>
<li><strong>Staying in touch with past clients and referral partners.</strong> The client who built with you in 2023 is your best source of the next job, if they still remember your name.</li>
</ul>
<p>Our ${A("/guides/gohighlevel-for-construction", "GoHighLevel for construction guide")} covers how a CRM handles long sales cycles like these.</p>

<h2>How to choose without regretting it</h2>
<ol>
<li><strong>Price it at next year's size.</strong> Volume-based and per-user pricing both grow with you. Ask what the bill looks like with double the volume or users.</li>
<li><strong>Read the renewal terms.</strong> Annual commitments and auto-renewals were the most common complaint in the Buildertrend reviews we read on Trustpilot, and they're worth asking about with any vendor.</li>
<li><strong>Bring your PM and one sub to the demo.</strong> If the people in the field won't use it, the daily logs won't get filled in.</li>
<li><strong>Ask how your data comes out.</strong> Budgets, photos, logs and contracts are records you may need years later.</li>
</ol>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses; call (332) 333-1008 and you reach an owner. We don't sell project software. We build and run the part that brings work in, on HighLevel: missed-call text-back, AI answering that picks up when you're on a jobsite call, bid follow-up that stops when the client replies, Google review requests after every project, past-client campaigns, plus Google Business Profile, SEO and websites. The CRM is {{PRICE:crm}}. Jobber connects to it as an official integration, Housecall Pro connects on its plan that allows integrations, other tools connect through Zapier or Make where they support it, and if you have no software we import your client list.</p>
<p>See ${A("/guides/best-crm-for-contractors", "the best CRM for contractors")} or ${A("/pricing", "our pricing")}.</p>
`,
    faq: [
      ["What is the best software for a general contractor?", "It depends on the work. Commercial GCs with many stakeholders often use Procore. Residential GCs and builders usually compare Buildertrend and JobTread. Small GCs doing short repair-type jobs often do fine with Jobber or Housecall Pro."],
      ["How much does Procore cost?", "Procore doesn't publish prices. Its pricing page says each product has an annual fee based on your annual construction volume, with unlimited users included. You need a quote."],
      ["Is JobTread cheaper than Buildertrend?", "JobTread publishes its price: in December 2026 it listed $199 a month with one internal user plus a per-user fee for more, while subs and clients use portals free. Buildertrend gives a custom quote, so you have to compare quotes for your own size."],
      ["What do general contractors complain about in software reviews?", "In the public reviews we could read in December 2026, the common themes were annual contracts and auto-renewals, pricing that's hard to see before a sales call, and tools that feel more complex than a small company needs. Samples were small, so ask each vendor for references at your size."],
      ["Does construction software help a GC get more jobs?", "Mostly not. It manages work after the contract. Getting more jobs depends on fast callbacks, bid follow-up, Google reviews and staying in touch with past clients and referral partners, which is what a CRM is built for."],
      ["Do I need construction management software as a small GC?", "If you run one or two jobs at a time with a small crew, often not yet. A CRM for leads and follow-up usually pays off first. Add project software when budgets, change orders and sub schedules start slipping."],
    ],
  },

  // ---------------------------------------------------------------- 2. Snow removal
  {
    slug: "snow-removal-software-reviews",
    path: "/guides/snow-removal-software-reviews",
    title: "Snow Removal Software Reviews: Jobber, Sitefotos and More",
    description: "Snow removal software reviews: Jobber, Service Autopilot and Sitefotos compared on routes, storm billing and photo proof, plus how to sell seasonal contracts.",
    h1: "Snow removal software reviews: what plow and shovel businesses should buy",
    lede: "Snow removal software reviews boil down to three needs: routing crews fast when a storm hits, billing correctly (per push, per event or seasonal), and proving the work was done. Jobber covers routing and invoicing for residential routes, Service Autopilot adds snow dispatch on its Pro plan, and Sitefotos is built around GPS-stamped photo proof for commercial snow. None of them sells next season's contracts for you.",
    eyebrow: "Snow removal software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your seasonal contracts signed before the first storm?",
    content: `
<div class="callout"><p><strong>Short version:</strong> for residential driveway routes, Jobber or a similar field service app handles routing, on-my-way texts and batch invoicing. For landscapers who plow in winter, Service Autopilot puts snow dispatch on its Pro plan and up. For commercial lots where a slip-and-fall claim is the real risk, a photo-documentation platform like Sitefotos is the specialist pick. Whatever you choose, much of a snow season's money is decided in the fall, when seasonal contracts get signed, and no plow software does that selling for you.</p></div>

<p>Snow is the strangest business in home services. You might go two weeks with nothing, then work 30 hours straight. The software has to handle that rhythm: build routes for a storm at 3 a.m., track which properties got pushed and when, and turn a night of pushes into correct invoices. It also has to protect you when a property manager or a lawyer asks, three months later, whether the lot was salted before 6 a.m.</p>

<p>We read each vendor's own pages in December 2026. Most snow software reviews online are written by vendors ranking themselves first, so we've stuck to what each company says it does and who it fits.</p>

<h2>Snow removal software compared</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strengths</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Residential routes, solo plowers, small crews</td><td>Map and routing, on-my-way texts, batch invoicing, client hub</td><td>General field service tool; snow-specific billing is something you set up yourself</td><td>Tiers by number of users (${JOBBER("pricing page")})</td></tr>
<tr><td>Service Autopilot</td><td>Lawn and landscape companies that plow in winter</td><td>Snow dispatch and route optimization from the Pro plan</td><td>Annual subscription rates plus a sign-up fee</td><td>Tiers billed annually (${SA("pricing page")})</td></tr>
<tr><td>Sitefotos</td><td>Commercial snow and ice contractors</td><td>GPS-timestamped, geofenced photos, snow maps, live snow totals, route building</td><td>Built for commercial work; price not published</td><td>Contact the vendor (${SITEFOTOS("site")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Selling seasonal contracts and handling storm-day calls</td><td>Pre-season campaigns, missed-call text-back, review requests</td><td>Doesn't route plows; needs setup</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>Is Jobber good for snow removal?</h2>
<p>For a residential route business, it's a solid choice. ${JOBBER_SNOW()} lists quoting with optional line items (handy for offering salting or walkways on top of the driveway), a drag-and-drop calendar, map and routing, on-my-way texts, job checklists, invoicing with batch invoicing, online card payments and automatic payments, plus a client hub where customers can see quotes and pay. It talks about monthly snow packages and contracts, but doesn't list per-push or per-inch billing as its own feature, so ask how they'd set up your pricing before you commit.</p>
<p>${JOBBER()} listed, in December 2026 on monthly billing, Core at $49 a month for one user, Connect at $139 for one user (that's where automated quote follow-ups and client reminders start), Grow at $199 for one user, and Plus at $499 for five users, with extra users at $29 each. Annual billing was cheaper. Many plow businesses only need it for four or five months, so check how pausing or downgrading works in the off-season. For more owner feedback on Jobber in general, see our ${A("/guides/jobber-reviews", "Jobber reviews")}.</p>

<h2>What about Service Autopilot for snow?</h2>
<p>Service Autopilot is a lawn and landscape tool that many landscapers already run all year, which is its main appeal for snow: one system, two seasons. ${SA()} listed, in December 2026, Startup at $49 a month, Pro at $199, Pro Plus at $499 and Elite by quote, and the page said prices are based on annual subscription rates, with a sign-up fee on every plan (the amount isn't listed). Snow dispatch sits on Pro and above, along with route optimization, multi-day jobs and job costing. The page doesn't mention per-push or per-inch billing, so confirm it in the demo. If your summer side is mowing and maintenance, our ${A("/guides/landscaping-software-reviews", "landscaping software reviews")} and ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")} look at it next to the other lawn and landscape tools.</p>

<h2>Why commercial plow contractors use Sitefotos</h2>
<p>Commercial snow has a different risk: if someone slips in a parking lot, the property owner and their insurer will want proof of when you plowed and salted. ${SITEFOTOS()} calls itself an end-to-end field services platform and says it's the preferred software of the top 100 snow contractors (their claim). What its home page lists is built around that proof: a GPS-timestamped photo app with geofences that tag photos to each site, interactive snow maps, a live snow-totals dashboard, a route builder for plowing, shoveling and deicing crews, a proposal builder with per-push, per-event and seasonal pricing, an optional work-order system that connects with facility work-order platforms such as ServiceChannel and Corrigo, and storm summaries and invoices with a QuickBooks integration. Pricing isn't on the page (December 2026). For a 20-driveway residential route it's more than you need; for a book of retail lots, it's worth a demo.</p>

<h2>What should snow removal software handle that summer software doesn't?</h2>
<p>A lawn route repeats every week on a predictable day. A snow route fires whenever the weather says so, all at once, often overnight. That difference shows up in a few places worth testing before you buy:</p>
<ul>
<li><strong>Trigger depth.</strong> Contracts usually say "plow at 2 inches" or "salt at any accumulation". Your crew needs to see each property's trigger on the route, not in a filing cabinet.</li>
<li><strong>Priority order.</strong> Commercial lots that open at 7 a.m. go first, driveways after. Routes should sort by priority, not just by distance.</li>
<li><strong>Return visits in one storm.</strong> A 14-inch storm can mean three pushes at the same address. Each push needs its own time stamp if you bill per push.</li>
<li><strong>Salt and materials.</strong> If you charge for salt by the bag or ton, someone has to log it at each stop.</li>
<li><strong>Subcontracted plows.</strong> Many snow businesses add owner-operator subs in big storms. Check whether they can use the app without paying for a full user seat.</li>
</ul>
<p>Most general field service apps can be bent to do these things. Specialist tools do more of it out of the box. That trade-off is the whole decision.</p>

<h2>Do you need snow removal software at your size?</h2>
<p><strong>One truck, or 1 to 3 people on driveways.</strong> Your route fits on a phone. The pain isn't dispatch; it's the customers who call after a storm when you're already booked, and the ones who didn't sign up in the fall because nobody reminded them. A CRM in HighLevel handles the fall sign-up push, contracts, texting and reviews. If you want ${A("/features/dispatch-scheduling-and-routes", "scheduling and routes")}, work orders with photos and signatures, time tracking and invoices from completed jobs, FieldTask is an add-on that runs inside HighLevel and syncs back to it; ${FT()} also includes route optimization, job checklists (handy for each property's trigger depth and salt notes) and one-tap on-my-way texts. We set that up for small crews. Snow billing varies a lot from one plow business to the next, so ask us how FieldTask would handle your seasonal, per-push or per-event pricing before you count on it.</p>
<p><strong>5 to 10+ trucks, subcontracted plows, commercial lots.</strong> Use real snow or field service software: Service Autopilot if you're already a landscaper on it, Sitefotos if photo proof and commercial clients are the business, Jobber for residential volume. Keep it, and put a CRM behind it for selling contracts.</p>

<h2>What snow software doesn't do: sell next winter</h2>
<p>A snow business is easier to run when most of its seasonal contracts are signed before the first flake, because a contract is predictable money and a storm-day caller is not. That selling happens in a short window, and it's exactly what route software isn't built for. Here's a simple calendar you can run with any CRM (adjust the months to your climate):</p>
<ul>
<li><strong>Late summer: sort last winter's list.</strong> Split customers into three groups: seasonal contract holders, per-push or will-call customers, and people who called once in a storm and never signed. Note each one's driveway or lot size, extras (walks, salt) and last price, so the renewal message can name their property and their number.</li>
<li><strong>Early fall: renewals first.</strong> Text and email last year's contract holders with their price for the coming season and a clear sign-by date. Give them a reason to sign early that you can afford, like holding last year's price or a guaranteed spot on the route. Send one reminder a week before the date, then a phone call to anyone who hasn't answered.</li>
<li><strong>Mid fall: convert the will-call customers.</strong> The people who paid per push last winter already trust you. Show them what last season cost them per push against a seasonal price, and ask if they'd like the contract this year.</li>
<li><strong>Before the first storm: decide your cap.</strong> Count how many contracts your trucks can clear within your promised window. Once you hit it, keep a waitlist instead of overselling, and tell storm-day callers honestly whether you can fit them in.</li>
<li><strong>Storm days: catch every call.</strong> When it dumps 10 inches, everyone without a contract calls at once. A ${A("/services/missed-call-text-back", "missed-call text back")} that asks for the address, driveway size and whether they want one push or the rest of the season keeps those people from calling the next plow, and gives you next year's contract list.</li>
<li><strong>After the first big push: ask for reviews.</strong> Homeowners search "snow removal near me" in a hurry and lean toward whoever has recent reviews. Ask your contract customers right after a storm, while the clear driveway is fresh in their minds.</li>
<li><strong>Spring: reactivation and the hand-off.</strong> Message customers who didn't renew to ask why, and save the answers for next fall. If you also do lawns, clean-ups or landscaping, offer snow customers a spring clean-up first; they're the easiest sale you'll make. Our ${A("/guides/home-service-marketing-calendar", "home service marketing calendar")} maps out the timing.</li>
</ul>

<h2>How to pick snow software</h2>
<ol>
<li><strong>Write down your billing types first.</strong> Seasonal, per push, per event, per inch, hourly for salt. Make the vendor show you each one.</li>
<li><strong>Test it on a storm, not a sunny demo.</strong> Can you reroute 40 stops in five minutes when a truck breaks down?</li>
<li><strong>Ask about off-season billing.</strong> Paying full price in July for a winter tool stings.</li>
<li><strong>Decide how you'll prove service.</strong> Timestamped photos matter more for commercial lots than driveways.</li>
</ol>

<h2>What we do</h2>
<p>TableTurnerr is a small marketing company run by its owners for home-service businesses; at (332) 333-1008 you talk to one of them. We don't route plows. We set up and run the side that gets contracts signed and storm calls answered, in HighLevel: fall renewal and sign-up campaigns, missed-call text-back or AI answering for storm nights, Google review requests, and Google Business Profile and SEO work. The CRM with follow-ups and seasonal campaigns is {{PRICE:crm}}. We plug into Jobber through its official integration, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make.</p>
<p>See ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} or ${A("/pricing", "our pricing")}.</p>
`,
    faq: [
      ["What is the best snow removal software?", "For residential driveway routes, a general field service app like Jobber handles routing, on-my-way texts and batch invoicing. Landscapers who plow often use Service Autopilot, which has snow dispatch on its Pro plan. Commercial contractors who need photo proof often look at Sitefotos."],
      ["Can snow removal software bill per push?", "Some can, some need workarounds. Sitefotos lists per-push, per-event and seasonal pricing in its proposal builder. Jobber's and Service Autopilot's pages (December 2026) don't name per-push billing as a feature, so ask any vendor to show you your own billing types before you sign."],
      ["Why do snow contractors need photo proof?", "Slip-and-fall claims. On commercial lots, property owners and insurers may ask when you plowed and salted. GPS-timestamped photos tied to each site are the easiest record to produce."],
      ["Is Jobber good for snow removal?", "For residential routes, yes. Its snow removal page lists map and routing, on-my-way texts, batch invoicing and online payments. It's a general field service tool, so set up your snow pricing with them during the trial."],
      ["How do snow removal companies get more contracts?", "Start in the fall: renew last year's contract holders first with their price and a sign-by date, then offer per-push customers a seasonal contract. Reply fast on storm days, ask for Google reviews after the first big push, and message the customers who didn't renew in spring. Route software doesn't do this selling."],
      ["Do I need snow removal software for one truck?", "Usually not. One truck's route fits in a phone. A CRM that runs your fall sign-up campaign, texts back missed storm calls and asks for reviews tends to pay off sooner."],
    ],
  },

  // ---------------------------------------------------------------- 3. Foundation repair
  {
    slug: "foundation-repair-software-reviews",
    path: "/guides/foundation-repair-software-reviews",
    title: "Foundation Repair Software Reviews: CRMs & Sales Tools",
    description: "Foundation repair software reviews: in-home sales CRMs like Leap, MarketSharp and improveit 360 vs Jobber and Housecall Pro, and how inspections become jobs.",
    h1: "Foundation repair software reviews: what fits a high-ticket, inspection-first trade",
    lede: "Foundation repair software reviews look different from most trades because the work is sold in the home: an inspection, a measured proposal, often financing, and a homeowner who wants to think about a five-figure repair. Home improvement sales tools like Leap, MarketSharp and improveit 360 are built for that kind of selling, while Jobber and Housecall Pro handle the scheduling and invoicing side well. No tool on its own follows up with the homeowner who said \"we'll think about it\".",
    eyebrow: "Foundation repair software", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more of your inspections to turn into signed repairs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a foundation repair company has two jobs for software: help the inspector sell a large repair in the home, and run the crews once it's sold. In-home sales platforms (Leap, MarketSharp, improveit 360) are made for home improvement selling: estimates at the kitchen table, financing and lead tracking. Jobber and Housecall Pro are simpler and cheaper for scheduling, invoicing and payments. We didn't find software built only for foundation repair that we could verify. The biggest leak in this trade is usually follow-up after the inspection, not the software.</p></div>

<p>Foundation leads are fear-driven. A homeowner notices a stair-step crack in the block wall, a sticking door or a sloping floor, searches "foundation repair near me", and calls two or three companies. The inspector measures, explains the cause, and quotes piers, wall anchors or bracing. Then the homeowner gets a second opinion, talks to a spouse, checks financing and maybe waits for spring. That cycle is why the software questions in this trade are about selling and follow-up more than dispatch.</p>

<p>We read each vendor's own site in December 2026 and stuck to what they say. We don't sell any of these tools.</p>

<h2>Foundation repair software at a glance</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strengths</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Leap (SalesPro + Leap CRM)</td><td>Companies that sell in the home with financing</td><td>Estimates, proposals, contracts and financing during the appointment</td><td>Marketed to roofing, remodeling, siding and similar trades; foundation repair isn't named</td><td>Not on its home page; 14-day free trial of the Essential plan (${LEAP("site")})</td></tr>
<tr><td>MarketSharp</td><td>Home improvement companies tracking leads and sales reps</td><td>Lead tracking, automated appointments and follow-up, reporting</td><td>A sales CRM; check how crew scheduling and invoicing would work</td><td>Not listed (${MSHARP("page")})</td></tr>
<tr><td>improveit 360</td><td>Larger home improvement companies with a call center</td><td>Lead management, block scheduling, marketing automation, ROI reports, financing</td><td>Pitched as an enterprise CRM, so likely more than a small shop needs</td><td>Not listed (${IMP360("site")})</td></tr>
<tr><td>Jobber / Housecall Pro</td><td>Small foundation and waterproofing crews</td><td>Quotes, scheduling, invoices, card payments; easy to learn</td><td>Not built for long in-home sales cycles</td><td>Tiers by number of users (${JOBBER("Jobber")}, ${HCP("Housecall Pro")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Follow-up after inspections, reviews, marketing</td><td>Long automated follow-up, texting, AI answering, unlimited users</td><td>No in-home estimating tool; needs setup</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>What is the best CRM for a foundation repair company?</h2>
<p>That depends on who sells. If you have trained inspectors or sales reps running appointments, look at home improvement sales platforms:</p>
<ul>
<li><strong>${LEAP()}</strong> sells two connected products: Leap CRM and SalesPro, an in-home sales app for building estimates, proposals, contracts and financing options so a rep can price the job, present options and get a signature in one appointment. Leap describes the whole platform as running from the first inspection to the final payment. The trades its home page names are roofing, remodeling, siding, windows and doors, kitchen and bath and residential construction; foundation repair isn't one of them, so ask how others in your trade set up pier and anchor pricing.</li>
<li><strong>${MSHARP()}</strong> is described as a web-based CRM for remodelers, contractors and home improvement companies, with lead tracking, automated appointments and follow-ups, review tools, reporting and a mobile app. That page sits on Leap's site and presents MarketSharp as an integration partner, with the two pitched together as a paperless in-home sales process.</li>
<li><strong>${IMP360()}</strong> calls itself an all-in-one enterprise CRM for remodelers and home improvement companies, with lead management, automated campaigns, call center tools, block scheduling, quoting, project management, financing and ROI reports. In our view it suits a company with an appointment-setting team more than an owner who inspects and sells.</li>
</ul>
<p>None of the three showed prices on the pages we read in December 2026, so plan on a demo and a quote.</p>

<h2>Are Jobber or Housecall Pro enough for foundation repair?</h2>
<p>For a small company where the owner inspects and sells, often yes. They quote, schedule crews, invoice and take payments with very little training. On monthly billing in December 2026, ${JOBBER()} listed Core at $49 a month for one user, with automated quote follow-ups starting on Connect ($139 for one user) and job costing on Grow ($199 for one user). ${HCP()} listed Basic at $79 for one user, Essentials at $189 for five users and Max at $329 for eight; flat-rate pricing started at Essentials, while review management, online booking and the price book were on every plan. What they're thinner on is the in-home selling: presenting good-better-best repair options, financing at the table and tracking a rep's close rate. Our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro comparison")} goes into the differences.</p>

<h2>What should foundation repair software track?</h2>
<p>Whatever you buy, these are the numbers that tell a foundation company whether it's healthy. If your software can't show them, you'll end up keeping them in a spreadsheet:</p>
<ul>
<li><strong>Inspection-to-sale rate.</strong> Of every 10 inspections, how many sign? By inspector, if you have more than one. This is the single most useful number in the trade.</li>
<li><strong>Lead source per signed job.</strong> Google, referrals from realtors and home inspectors, Angi, yard signs. You want cost per signed repair, not cost per lead. See ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}.</li>
<li><strong>Proposals still open.</strong> Every unsigned proposal older than a week is money you can still win with a phone call.</li>
<li><strong>Financing applications.</strong> Approved, declined, pending. Declined often means "offer a smaller first phase".</li>
<li><strong>Warranty records.</strong> If your warranty transfers when the house sells, clean records by address help when a buyer's inspector calls years later.</li>
<li><strong>Crew time against the estimate.</strong> If pier jobs keep running long, your pricing is off.</li>
</ul>

<h2>Do you need foundation repair software at your size?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Owner-inspector plus 1 to 3 installers</td><td>A CRM for leads, booking inspections and follow-up; light job tools if needed</td><td>You do a handful of inspections a week. The money is in the ones that go quiet.</td></tr>
<tr><td>5 to 10+ people, dedicated inspectors or reps</td><td>An in-home sales platform or Jobber / Housecall Pro for operations, plus a CRM in front</td><td>Rep tracking, financing and crew scheduling matter now. Keep it, and automate the follow-up.</td></tr>
</tbody>
</table>
<p>For the smaller shop, HighLevel can handle lead intake, inspection booking, follow-up for months, texting and reviews. Need the job side too? FieldTask is an add-on that runs inside HighLevel for scheduling, ${A("/features/work-orders-and-job-photos", "work orders with customer history, job photos and signatures")}, time tracking and invoices from completed jobs, synced back to the CRM. We set that up for small crews.</p>

<h2>What foundation software doesn't do: close the "we'll think about it"</h2>
<p>Most foundation companies lose more jobs after the inspection than before it. The homeowner liked you, got the proposal, and went quiet. Software that stores the estimate doesn't chase it. What does:</p>
<ul>
<li><strong>A follow-up sequence that runs for weeks</strong>, by text and email, and stops the moment the homeowner replies. Our ${A("/guides/how-to-follow-up-on-an-estimate", "guide to following up on an estimate")} has the timing.</li>
<li><strong>Answering the first call.</strong> A worried homeowner calls the next company quickly if nobody picks up. AI answering or a missed-call text back keeps that lead.</li>
<li><strong>Reviews that mention the repair.</strong> "They fixed our bowing wall and the basement is dry" is what the next homeowner wants to read. Ask every finished customer for a Google review.</li>
<li><strong>Explaining deposits and financing clearly.</strong> See our ${A("/guides/contractor-deposits", "contractor deposits guide")}.</li>
</ul>

<h2>How to choose</h2>
<ol>
<li><strong>Map your sales process first.</strong> Who books the inspection, who presents, how financing works. Pick software that fits that, not the other way round.</li>
<li><strong>Have a vendor build one real proposal.</strong> Piers, anchors, drainage, warranty. If it's painful in the demo, it's worse at a kitchen table.</li>
<li><strong>Ask how leads get in.</strong> Website forms, calls, Google, Angi. Every source should land in one place.</li>
<li><strong>Check contract terms.</strong> Ask whether it's monthly or annual, how renewals work and what leaving costs, before the demo ends.</li>
</ol>

<h2>Where we fit</h2>
<p>We're TableTurnerr, an owner-run marketing company for home-service businesses. Call (332) 333-1008 and an owner answers. We don't sell estimating or in-home sales software. We set up and run the part that turns more inspections into jobs, on HighLevel: AI answering and missed-call text-back so fewer worried homeowners hit voicemail, inspection reminders, long follow-up after the proposal, Google review requests, plus Google Business Profile and SEO for "foundation repair near me" searches. The CRM is {{PRICE:crm}}. Jobber connects through its official integration, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make.</p>
<p>Related: ${A("/guides/remodeling-software-reviews", "remodeling software reviews")}, ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} and ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What software do foundation repair companies use?", "Companies that sell in the home often use home improvement sales platforms such as Leap, MarketSharp or improveit 360. Smaller crews often run on Jobber or Housecall Pro for scheduling and invoicing, with a CRM for lead follow-up."],
      ["Is there software made just for foundation repair?", "We didn't find foundation-only software we could verify on the vendor's own site in December 2026. Most companies use home improvement CRMs or general field service tools and set up their own pier and anchor pricing."],
      ["Are Jobber or Housecall Pro good for foundation repair?", "For a small company where the owner inspects and sells, yes: they handle quotes, scheduling, invoices and payments well. They're thinner on in-home selling, financing at the table and tracking sales reps."],
      ["Why do foundation repair estimates go unsigned?", "The repair is expensive and stressful, so homeowners get second opinions, talk it over and check financing. Without steady follow-up for several weeks, many simply go quiet or sign with whoever called back."],
      ["How do foundation repair companies get more leads?", "Answer every call fast, keep a strong Google Business Profile with recent reviews that describe real repairs, show up for local searches, and follow up on every inspection. Software that stores estimates doesn't do this by itself."],
      ["How much does foundation repair CRM software cost?", "Leap, MarketSharp and improveit 360 don't list prices on the pages we read, so expect a demo and quote. Jobber and Housecall Pro publish tiered prices by number of users."],
    ],
  },

  // ---------------------------------------------------------------- 4. Paving
  {
    slug: "paving-contractor-software-reviews",
    path: "/guides/paving-contractor-software-reviews",
    title: "Paving Contractor Software Reviews: Jobber, Bitumio & More",
    description: "Paving contractor software reviews: Jobber, Bitumio, Go iPave and STACK compared for measuring, estimating and scheduling asphalt and sealcoating work, 2026.",
    h1: "Paving contractor software reviews: measuring, estimating and running asphalt crews",
    lede: "Paving contractor software reviews split into two groups. Measuring and estimating tools (Go iPave from aerial imagery, STACK from plans, Bitumio for asphalt proposals) help you price a lot or driveway fast and accurately. Field service apps like Jobber run the quotes, schedule and invoices for driveway and sealcoating crews. None of them fills your spring calendar, which is the hard part in a weather-bound trade.",
    eyebrow: "Paving software", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want your paving season booked before the asphalt plants open?",
    content: `
<div class="callout"><p><strong>Short version:</strong> if you price commercial lots, a measuring tool saves trips and mistakes: Go iPave measures from aerial imagery and STACK does takeoffs from digital plans. Bitumio is built specifically for asphalt paving and maintenance proposals, scheduling and job costing. For residential driveways, sealcoating and crack filling, Jobber covers quotes, scheduling and payments well. Your season is short, so the real question is whether your estimates get followed up and your past customers hear from you before spring.</p></div>

<p>Paving has a short, weather-bound season and a lot of price shopping. Residential leads ask "how much for my driveway?" and want a number fast. Commercial work means measuring parking lots, counting stalls for striping, and bidding against two or three other paving outfits. In colder regions the asphalt plants shut down for winter, and those months are when next year's work gets lined up. Software matters most where it speeds up the estimate and stops good bids from going cold.</p>

<p>We read each vendor's own pages in December 2026 and only list what they say. We don't sell any of these products.</p>

<h2>Paving and asphalt software compared</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strengths</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Bitumio</td><td>Asphalt paving, maintenance and striping contractors</td><td>Asphalt-focused estimates covering travel, working time, trucking and materials; map measurements, scheduling, job costing</td><td>Niche tool; few public reviews to judge by</td><td>"Start for free" sign-up; prices not on the home page in December 2026 (${BITUMIO("site")})</td></tr>
<tr><td>Go iPave (Aspire)</td><td>Measuring lots and driveways without a site visit</td><td>Aerial and satellite measurements, exports, shareable site maps</td><td>A measuring tool, not a full business system</td><td>Subscription plus search credits; 14-day trial (${GOIPAVE("product page")})</td></tr>
<tr><td>STACK</td><td>Bid work from plans</td><td>Area, linear and volume takeoffs, assemblies, estimates</td><td>Works from plans, not aerial photos</td><td>Free trial and demo; prices on request (${STACK_PAVE("paving page")})</td></tr>
<tr><td>Jobber</td><td>Driveway, sealcoating and small-lot crews</td><td>Quotes with options, scheduling and routing, invoicing, payments</td><td>Its paving page doesn't describe measuring or tonnage tools</td><td>Tiers by number of users (${JOBBER("pricing page")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Pre-season campaigns and estimate follow-up</td><td>Automations, texting, review requests</td><td>Doesn't estimate or schedule crews; needs setup</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>What is the best paving estimating software?</h2>
<p>It depends on whether you bid from the sky or from plans.</p>
<p><strong>${GOIPAVE()}</strong> is a property-measuring tool from Aspire Software. You enter an address, measure any outdoor surface on aerial and satellite imagery, export to Excel, and share an interactive site map with the customer or property manager. It runs on a subscription with search credits (each property search uses one) and offers a 14-day trial. It's a measuring tool; you'll still need something for scheduling and invoices.</p>
<p><strong>${STACK_PAVE()}</strong> describes a cloud takeoff and estimating tool: upload digital plans, measure area, linear and volume quantities, use assemblies, then add material and labor pricing to build a bid. It suits paving contractors bidding commercial or GC work that comes with drawings.</p>
<p><strong>${BITUMIO()}</strong> is the one built only for asphalt. Its home page lists automated estimates of travel time, working time, trucking and materials, map measurements you can attach to work orders, customer management for contacts, proposals and jobs, crew scheduling, job costing, automated notifications and sales follow-ups, a crew app, shop tasks and daily vehicle inspections, and it shows QuickBooks and Zapier among its integrations. It names paving, maintenance (sealcoat and crack seal) and line striping as the work it covers. Public reviews are thin, so ask for references.</p>

<h2>Is Jobber good for paving and sealcoating?</h2>
<p>For a residential crew, yes. ${JOBBER_PAVE()} lists quotes with optional line items (good for offering crack fill or a second sealcoat coat as add-ons), quote follow-ups, a drag-and-drop calendar with map and routing, job forms and checklists, on-my-way texts, invoicing with follow-ups, online card payments and a client hub, plus QuickBooks Online and Zapier integrations. The page talks about margins and markups on estimates but doesn't describe measuring or tonnage tools, so pairing it with a measuring tool is a common setup.</p>
<p>${JOBBER()} listed, in December 2026 on monthly billing, Core at $49 a month for one user, Connect at $139 for one user (automated quote and invoice follow-ups start here), Grow at $199 for one user (adds job costing) and Plus at $499 for five users, with each extra user at $29. If you're comparing it with a concrete-focused setup, our ${A("/guides/concrete-contractor-software-reviews", "concrete contractor software reviews")} cover the overlap.</p>

<h2>What does paving work need that general job software skips?</h2>
<p>A driveway quote looks simple until you price it properly. These are the details that separate a paving-specific tool from a general field service app, and worth checking in any demo:</p>
<ul>
<li><strong>Tonnage and depth.</strong> Square footage alone doesn't price asphalt. You need depth, compaction and tons, plus base work if the old surface is failing.</li>
<li><strong>Trucking and mobilization.</strong> Distance from the plant and the number of trucks change the price of the same lot. Bitumio's proposals build this in; with Jobber, you'd add it as line items yourself.</li>
<li><strong>Striping counts.</strong> Stalls, handicap symbols, arrows and curb paint for commercial lots.</li>
<li><strong>Weather days.</strong> Rain pushes jobs. Rescheduling a week of crews and telling every customer should take minutes, not an afternoon of phone calls.</li>
<li><strong>Maintenance cycles.</strong> Sealcoat every couple of years, crack fill each spring. The job record should remember when you were last there.</li>
</ul>

<h2>Do you need paving software at your size?</h2>
<p><strong>Owner plus 1 to 3 people, mostly driveways and sealcoating.</strong> You can measure a driveway with a wheel and price it in your head. What costs you is the quote you texted in April and never followed up, and the 200 past customers you didn't remind that their sealcoat is due. A CRM in HighLevel handles lead intake, estimates follow-up, texting, reviews and seasonal reminders. If you want scheduling, ${A("/features/work-orders-and-job-photos", "work orders with job photos and signatures")}, time tracking and invoices too, FieldTask is an add-on that runs inside HighLevel and syncs back to the CRM; ${FT()} also includes recurring jobs, which suits crack-fill and sealcoat customers you see on a cycle. We set that up for small crews, and you can ask us how it would fit the way you price and schedule.</p>
<p><strong>5 to 10+ people, commercial lots, multiple crews.</strong> Measuring and estimating software pays for itself here, and so does job costing. Bitumio, Go iPave or STACK plus a field service tool is a sensible setup. Keep it, and add a CRM for the selling.</p>

<h2>What paving software doesn't do: fill the season</h2>
<p>Paving has a built-in repeat customer: every driveway you pave or seal needs crack fill and sealcoat again on the cycle you recommend. Software stores the job; it doesn't turn that history into next season's calendar. A plan that does:</p>
<ul>
<li><strong>Tag every past job in winter.</strong> Address, service (new paving, sealcoat, crack fill, striping), date and price. That one list is your whole repeat business.</li>
<li><strong>Build a "due this year" list.</strong> Pull every driveway or lot that hits your recommended sealcoat interval this season, plus anything paved last year that should get its first crack fill.</li>
<li><strong>Text them in late winter, before the season opens.</strong> Name the address and the last service ("we sealed your driveway in 2024"), quote a price or a range, and offer early-season dates. Customers who book early fill your first weeks, which are otherwise the hardest to fill. See ${A("/guides/win-back-past-customers", "how to win back past customers")}.</li>
<li><strong>Group the work by street.</strong> When several past customers on one street say yes, schedule them together and ask if a neighbor wants a quote while the crew is there.</li>
<li><strong>Send commercial maintenance proposals before budgets are set.</strong> Ask each property manager when next year's budget gets approved, and send the sealcoat-and-restripe proposal ahead of it. Then follow up; a manager collecting three bids needs a reminder or two, and many contractors send one email.</li>
<li><strong>Answer when you're on the roller.</strong> Nobody hears a phone over a paver. A missed-call text back or AI answering catches those calls.</li>
<li><strong>Ask for reviews while it looks new.</strong> Homeowners search "asphalt paving near me" and judge by reviews and photos. Ask every customer for a Google review the day the driveway is finished, with a photo.</li>
</ul>
<p>Our page on ${A("/marketing/concrete-contractors", "marketing for concrete and paving-style contractors")} goes deeper on the marketing side.</p>

<h2>How to pick paving software</h2>
<ol>
<li><strong>Price three real jobs in the trial.</strong> A driveway, a sealcoat-and-stripe lot and a patch job. Compare the time it takes.</li>
<li><strong>Check measurements against a wheel once.</strong> Aerial measurements are fast; know their accuracy for your area.</li>
<li><strong>Ask about winter billing.</strong> If you sit idle for three months, find out whether you can pause.</li>
<li><strong>Make sure estimates flow to invoices.</strong> Re-typing numbers between tools is where mistakes come from.</li>
</ol>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and calls to (332) 333-1008 go to an owner. We don't measure lots or estimate asphalt. We build and run the selling side on HighLevel: spring reminder campaigns to past customers, estimate follow-up that stops when someone replies, missed-call text-back and AI answering, Google review requests, plus Google Business Profile and SEO. The CRM is {{PRICE:crm}}. We work alongside Jobber through its official integration, connect other tools through Zapier or Make, and import your customer list if you've been running on paper.</p>
<p>See ${A("/guides/best-crm-for-concrete-contractors", "the best CRM for concrete contractors")} or ${A("/pricing", "our pricing")}.</p>
`,
    faq: [
      ["What software do paving contractors use?", "Many use a measuring or estimating tool (Go iPave for aerial measuring, STACK for takeoffs from plans, Bitumio for asphalt proposals) alongside a field service app like Jobber for scheduling, invoices and payments."],
      ["Is there asphalt-specific software?", "Yes. Bitumio is built for asphalt paving, maintenance and striping contractors, with proposals that calculate trucking and materials, map measurements, scheduling and job costing."],
      ["Can I measure a parking lot without visiting it?", "Aerial measuring tools such as Go iPave let you measure outdoor surfaces from satellite and aerial imagery and share a site map. Check accuracy against a wheel measurement on a job you know."],
      ["Is Jobber good for sealcoating?", "For residential sealcoating and driveway crews, yes: quotes with optional add-ons, follow-ups, scheduling with routing, invoices and online payments. Its paving page doesn't describe measuring or tonnage tools, so crews often pair it with a measuring tool."],
      ["How do paving companies get more customers?", "Start with past customers: list every driveway and lot due for sealcoat or crack fill this year and text them before the season opens. Send commercial maintenance proposals before budgets are set, follow up on every bid, answer calls you miss on the job, and ask for a Google review with a photo when each job is done."],
      ["Do small paving companies need software?", "A 1 to 3 person driveway and sealcoating crew often needs a CRM for follow-up and reminders more than estimating software. Add measuring tools when commercial bids become a big part of the work."],
    ],
  },

  // ---------------------------------------------------------------- 5. Duct cleaning
  {
    slug: "duct-cleaning-software-reviews",
    path: "/guides/duct-cleaning-software-reviews",
    title: "Duct Cleaning Software Reviews: Housecall Pro, ServiceTitan",
    description: "Duct cleaning software reviews: Housecall Pro, ServiceTitan and Jobber compared for air duct and dryer vent companies, plus how to win repeat jobs and trust.",
    h1: "Duct cleaning software reviews: Housecall Pro, ServiceTitan, Jobber and what small crews need",
    lede: "Duct cleaning software reviews usually land on the same three names. Housecall Pro has a dedicated air duct cleaning page with service plans, online booking and review requests; ServiceTitan pitches pricebooks, memberships and estimate follow-up to bigger operations; Jobber is the simple option for small crews. They all run jobs well. The harder problem in this trade is getting picked over the $99 coupon companies and getting customers back years later.",
    eyebrow: "Duct cleaning software", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want more booked duct cleanings without competing on coupons?",
    content: `
<div class="callout"><p><strong>Short version:</strong> for a small air duct and dryer vent company, Housecall Pro or Jobber is plenty: booking, reminders, invoices, card payments. Housecall Pro's duct cleaning page leans in with recurring service plans and review requests after every job. ServiceTitan makes sense once you have a call center, memberships and several trucks. The real growth problems in duct cleaning are trust (homeowners have seen the bait-and-switch ads) and bringing customers back in a few years, and that's where a CRM earns its keep.</p></div>

<p>Duct cleaning is a trust business with a long repeat cycle. Many homeowners have seen too-good-to-be-true whole-house prices and are wary of the upsell when the truck arrives. Good companies win by looking credible online (real photos, real reviews, clear pricing) and by being the name the customer remembers when the ducts need it again, or when the dryer vent clogs. Most jobs are one visit, so scheduling is simple. Bringing the customer back is not.</p>

<p>Everything below comes from the vendors' own duct cleaning and pricing pages as they read in December 2026. We have no stake in which one you pick.</p>

<h2>Duct cleaning software compared</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What it offers duct cleaners</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Housecall Pro</td><td>Small to mid-size duct and vent companies</td><td>Online booking, service plans, seasonal email and postcard campaigns, review requests</td><td>Recurring service plans only on Max, the top plan (December 2026)</td><td>Three tiers by number of users (${HCP("pricing page")})</td></tr>
<tr><td>ServiceTitan</td><td>Larger operations with CSRs and several trucks</td><td>Pricebook, memberships, call tracking, unsold-estimate follow-up, financing</td><td>Quote only; much more than a small crew needs</td><td>Quote only (${ST_DUCT("duct cleaning page")})</td></tr>
<tr><td>Jobber</td><td>Owner-operators and small crews</td><td>Quotes, scheduling, invoices, payments, simple to learn</td><td>Automated reminders and follow-ups start on the second tier</td><td>Tiers by number of users (${JOBBER("pricing page")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Repeat-customer campaigns, reviews, missed calls</td><td>Automations, texting, AI answering, unlimited users</td><td>Doesn't dispatch on its own; needs setup</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>Is Housecall Pro good for air duct cleaning?</h2>
<p>It's the most duct-specific of the big names. ${HCP_DUCT()} lists drag-and-drop scheduling with booking reminders, on-my-way texts with GPS vehicle tracking, 24/7 online booking, email and postcard campaigns including seasonal reminders, automatic review requests after every job, saved cards for recurring services and tipping in the customer portal, and service plans that auto-schedule recurring duct cleaning visits.</p>
<p>The catch is which plan has what. On monthly billing in December 2026, ${HCP()} listed Basic at $79 a month for one user, Essentials at $189 for five users and Max at $329 for eight, with extra users on Max at $35 each. Review management and online booking were on every plan; recurring service plans were on Max only. Owner feedback on the company as a whole (billing after cancelling, support waits) is covered in our ${A("/guides/housecall-pro-reviews", "Housecall Pro reviews")}.</p>

<h2>Is ServiceTitan worth it for duct cleaning?</h2>
<p>For most duct cleaning companies, not until you're big. ${ST_DUCT()} pitches a drag-and-drop dispatch board, call booking and call tracking, a visual pricebook with multi-option estimates, memberships and service contracts, a mobile app where techs see notes on past cleanings and upload photos, financing applications on the tech's tablet, campaign automation and review tools (through its Marketing Pro products), a way to filter unsold estimates for follow-up, and a phone system add-on. That's a strong list for a company with CSRs taking calls all day and techs selling add-ons like dryer vent cleaning or sanitizing. It's quote-priced and takes real setup. Our ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")} guide compares the three side by side.</p>

<h2>Is Jobber enough for a duct cleaning business?</h2>
<p>For an owner with a truck and a helper, yes. Jobber quotes, schedules, sends on-my-way texts, invoices and takes card payments, and it's the easiest of the three to learn. ${JOBBER()} listed Core at $49 a month for one user in December 2026 (monthly billing). Automated client reminders and quote follow-ups start on Connect ($139 for one user), and the Marketing Suite came with the Plus plan ($499 for five users) or as a $99-a-month add-on on the others. If you're also cleaning carpets, see ${A("/guides/carpet-cleaning-software-reviews", "carpet cleaning software reviews")}; duct and carpet companies often run the same stack.</p>

<h2>How should duct cleaning software handle add-ons and pricing?</h2>
<p>Duct cleaning pricing is where trust is won or lost, so the way your software builds a quote matters more than in most trades. Look for:</p>
<ul>
<li><strong>Clear options on one page.</strong> Supply and return vents, main trunk lines, furnace or air handler, dryer vent, sanitizing. A homeowner who sees the options up front trusts the final number. ServiceTitan's pricebook and multi-option estimates are built for this; Jobber's optional line items do a simpler version.</li>
<li><strong>Photos attached to the invoice.</strong> A picture of the debris pulled from a return line explains the price better than any sales talk.</li>
<li><strong>Per-vent or per-system pricing that's easy to change.</strong> House sizes vary; a fixed "whole house" price either loses money on big homes or scares off small ones.</li>
<li><strong>Dryer vent as its own recurring job.</strong> It's a yearly or every-other-year service for many households, and the easiest way back into the home.</li>
<li><strong>Customer notes.</strong> Pets, allergies, attic access, last cleaning date. The tech walking in should already know.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<table>
<thead><tr><th>Your company</th><th>What usually works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo or 1 to 3 techs</td><td>A CRM for booking, reminders, reviews and repeat campaigns; light job tools if you need them</td><td>Most jobs are one visit. The money is in getting the call and the repeat visit.</td></tr>
<tr><td>5 to 10+ techs with a phone team</td><td>Housecall Pro or ServiceTitan, plus a CRM behind it</td><td>Dispatch, pricebooks and memberships matter now. Keep the tool; add automations for new and returning customers.</td></tr>
</tbody>
</table>
<p>A small duct company can run leads, booking, texting and Google reviews in HighLevel. FieldTask, an add-on that runs inside HighLevel, adds scheduling, dispatch and routes, work orders with customer history, job photos and signatures, time tracking and invoices from completed jobs, all synced to the CRM. ${FT()} also lists recurring jobs, which is how you'd put a yearly dryer vent visit on the calendar. We set that up for small crews.</p>

<h2>What duct cleaning software doesn't do: earn trust and bring customers back</h2>
<ul>
<li><strong>Look credible before the call.</strong> Wary homeowners check Google reviews and photos first. A steady flow of recent reviews from real jobs, ideally mentioning the dryer vent or the before-and-after photos, does more than any coupon.</li>
<li><strong>Remind people years later.</strong> The customer you cleaned for in 2023 won't remember your name in 2026. A yearly dryer-vent reminder and a "time for a check" text keep you top of mind. See ${A("/guides/win-back-past-customers", "how to win back past customers")}.</li>
<li><strong>Catch the call during a job.</strong> You can't talk over a negative-air machine. A missed-call text back or AI answering keeps the caller from moving on.</li>
<li><strong>Cross-sell to HVAC customers.</strong> If you're part of an HVAC company, our ${A("/guides/hvac-software-reviews", "HVAC software reviews")} cover the bigger systems.</li>
</ul>

<h2>How to choose</h2>
<ol>
<li><strong>Decide if you sell plans.</strong> If recurring service agreements are core, check which tier includes them.</li>
<li><strong>Test the booking page on your phone.</strong> Most duct cleaning bookings happen on a phone in the evening.</li>
<li><strong>Look at how photos are stored.</strong> Before-and-after photos are your best answer to a skeptical customer.</li>
<li><strong>Ask about cancelling.</strong> Find out how cancellation, refunds and any annual commitment work before you sign, not after.</li>
</ol>

<h2>Where we fit</h2>
<p>TableTurnerr is a small marketing company for home-service businesses, run by its owners; call (332) 333-1008 to talk to one. We don't sell dispatch software. We set up and run the part that books more cleanings, on HighLevel: missed-call text-back and AI answering, Google review requests after every job, yearly reminder and win-back campaigns, plus Google Business Profile and SEO so you look trustworthy before the call. For one HVAC client, Cooling Comfort in Inglewood, that meant ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Google review requests are {{PRICE:reviews}}; the full CRM is {{PRICE:crm}}. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan through Zapier or Make.</p>
<p>If you want the longer version of why job software and a CRM do different jobs, read ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}; package prices are on ${A("/pricing", "our pricing page")}.</p>
`,
    faq: [
      ["What is the best software for an air duct cleaning business?", "For small to mid-size companies, Housecall Pro is the most duct-focused of the big tools, with online booking, service plans and review requests. Jobber is simpler for owner-operators. ServiceTitan fits larger companies with a phone team and memberships."],
      ["Does Housecall Pro support recurring duct cleaning plans?", "Yes. Its air duct cleaning page lists service plans that auto-schedule recurring visits. On its December 2026 pricing page, recurring service plans were on the Max plan."],
      ["Is ServiceTitan too much for duct cleaning?", "For most small duct cleaning companies, yes. It offers pricebooks, memberships, call tracking and estimate follow-up, but it's quote-priced and takes real setup. It fits companies with CSRs and several trucks."],
      ["How do duct cleaning companies get repeat customers?", "Keep every customer in a CRM and send reminders on a schedule, such as yearly dryer vent checks and a duct cleaning reminder a few years out. Ask for a Google review after every job so they remember your name."],
      ["How can a duct cleaning company stand out from $99 coupon ads?", "Show real proof: recent Google reviews, before-and-after photos and clear pricing on your website and Google Business Profile. Answer calls fast and follow up politely. Trust beats the lowest number for many homeowners."],
      ["Do I need field service software as a one-truck duct cleaner?", "Often not. Most jobs are one visit. A CRM that handles booking, reminders, missed calls and review requests usually helps more. Add job software when scheduling several techs starts eating your day."],
    ],
  },

  // ---------------------------------------------------------------- 6. Masonry
  {
    slug: "masonry-contractor-software-reviews",
    path: "/guides/masonry-contractor-software-reviews",
    title: "Masonry Contractor Software Reviews: Jobber, JobTread, STACK",
    description: "Masonry contractor software reviews: Jobber, JobTread and STACK compared for brick, block, stone and repair work, by crew size, plus how masons win more jobs.",
    h1: "Masonry contractor software reviews: tools for repair crews and project masons",
    lede: "Masonry contractor software reviews depend on what you lay. Repair masons doing tuckpointing, chimney rebuilds and steps need fast quotes and scheduling, which Jobber or Housecall Pro handle well. Masons on new construction and larger hardscape projects need takeoffs, budgets and change orders, which is where STACK and JobTread come in. Neither kind of software finds the homeowner with a crumbling chimney for you.",
    eyebrow: "Masonry software", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want more masonry leads followed up without the paperwork?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a residential repair mason is best served by a simple field service app (Jobber or Housecall Pro) for quotes, photos, scheduling and invoices. A commercial or new-construction mason bidding from plans needs takeoff and estimating software such as STACK, and possibly project software like JobTread for budgets and change orders. The masonry-focused tools we found are about estimating and project tracking, not winning homeowner work. Whatever you run, most lost work is lost at the quote stage, not on the wall.</p></div>

<p>Masonry covers two very different businesses under one name. One is the repair mason: tuckpointing, chimney crowns and rebuilds, brick steps, cracked stone veneer, retaining walls. Jobs last a day to a week, leads come from homeowners searching Google or referrals from chimney sweeps and home inspectors, and quotes are priced on a site visit. The other is the production mason: block and brick on new buildings, bidding to general contractors from drawings, with crews on one site for weeks. They need very different software, which is why masonry software reviews can seem to contradict each other.</p>

<p>We read the vendors' own pages in December 2026 and only state what they say. We don't sell any of these products.</p>

<h2>Masonry contractor software compared</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>Strengths</th><th>Watch out for</th><th>Pricing model</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Repair masons and small hardscape crews</td><td>Quotes with options, scheduling, job photos and checklists, invoices, payments</td><td>No takeoffs; light on project budgets</td><td>Tiers by number of users (${JOBBER("pricing page")})</td></tr>
<tr><td>Housecall Pro</td><td>Repair masons who want booking and reviews built in</td><td>Scheduling, online booking, review requests, card payments</td><td>Mixed reviews on billing and support</td><td>Tiers by number of users (${HCP("pricing page")})</td></tr>
<tr><td>JobTread</td><td>Masons running multi-week projects with budgets and change orders</td><td>Estimating and takeoff, budgets, change orders, job costing, portals</td><td>More system than a repair crew needs</td><td>Monthly base plus a fee per internal user (${JT_PRICE("pricing page")})</td></tr>
<tr><td>STACK</td><td>Masons bidding from plans</td><td>Takeoff and estimating product; separate masonry project tools</td><td>Bidding and project tool, not a CRM or dispatch system</td><td>Free trial and demo; no prices on the pages we read (${STACK_MASON("masonry page")})</td></tr>
<tr><td>GoHighLevel (CRM)</td><td>Winning more homeowner jobs</td><td>Quote follow-up, texting, review requests, AI answering</td><td>Doesn't estimate or schedule crews on its own; needs setup</td><td>Flat monthly plans plus usage (${HL("pricing page")})</td></tr>
</tbody>
</table>

<h2>What's the best software for a masonry repair business?</h2>
<p>For most repair masons, a simple field service app. ${JOBBER()} listed Core at $49 a month for one user in December 2026 on monthly billing, with automated quote follow-ups and client reminders starting on Connect ($139 for one user), job costing on Grow ($199 for one user), and Plus at $499 for five users; extra users are $29 each. Jobber's strength for masons is quoting with optional line items (repoint the whole chimney, or just the worst face), job photos and checklists, and getting paid on the spot.</p>
<p>${HCP()} listed, the same month, Basic at $79 a month for one user, Essentials at $189 for five and Max at $329 for eight, with review management and online booking on every plan. It suits masons who want homeowners to book estimates online. Our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")} guide covers which one fits which kind of shop, and ${A("/guides/jobber-reviews", "our Jobber reviews")} sum up what owners say about it.</p>

<h2>What software do commercial masons use for estimating?</h2>
<p>Production masons live and die by the takeoff: counting block, brick, mortar and rebar from drawings, then pricing labor. ${STACK_MASON()} describes project tools for masonry contractors (centralized project management, custom workflows, a mobile app for viewing and marking up plans, daily reports), and STACK sells takeoff and estimating as a separate product; its ${STACK_PAVE("paving estimating page")} describes the same takeoff engine working from uploaded digital plans with area, linear and volume measurements. Pricing isn't listed on those pages; there's a free trial and a demo.</p>
<p>For running the project after you win it, ${JT()} is worth a look. ${JT_PRICE()} listed, in December 2026, $199 a month with one internal user and $20 a month for each additional internal user from 2 to 10, 20% off on annual billing, and free, unlimited portal access for subcontractors, vendors and customers. It includes estimating and takeoff, a cost catalog, budgets, change orders, job costing and scheduling. ${JT("Its site")} lists specialty contractors among the businesses it serves, naming plumbers and electricians as examples rather than masons, so ask for a reference in your trade.</p>

<h2>How the masonry year affects your software choice</h2>
<p>Mortar doesn't cure well in freezing weather, so in much of the country masonry is a seasonal trade with a winter slowdown. Freeze-thaw cycles also create the next year's work: spalled brick, cracked crowns and loose steps show up in early spring, and homeowners notice them all at once. Fall brings chimney inspections before the heating season, which feed repair work too.</p>
<p>That rhythm has two consequences for software. First, the spring rush is when quotes pile up and get forgotten, so automated follow-up and fast quoting matter more than fancy scheduling. Second, the slow months are the right time to switch tools, import your customer list and set up reminders, not April. If you pay per user, ask whether you can drop seasonal workers from the plan in winter without losing their job history.</p>
<p>Commercial masons on enclosed or heated jobsites feel the season less, but they still bid most of next year's work over the winter, which is when takeoff software earns its keep.</p>

<h2>Do you need masonry software at your size?</h2>
<p><strong>Owner plus 1 to 3 masons doing repairs.</strong> Your calendar is a few jobs a week. What you need most is a way to catch every inquiry, send the quote the same day, follow up, and ask for a review with a photo of the finished chimney. A CRM in HighLevel does that. For the job side, FieldTask is an add-on that runs inside HighLevel: scheduling, ${A("/features/work-orders-and-job-photos", "work orders with job photos and signatures")}, time tracking and invoices from completed jobs, synced back to the CRM. We set that up for small crews.</p>
<p><strong>5 to 10+ masons, multiple projects, GC work.</strong> Takeoff software and project budgets pay for themselves at this size. Run STACK or JobTread (or Jobber, if your jobs stay short) and keep it. A CRM in front still helps with the homeowner side and repeat customers.</p>

<h2>What masonry software doesn't do: bring in the next chimney</h2>
<ul>
<li><strong>Answer while your hands are in mortar.</strong> A homeowner with a leaning chimney calls two masons. The one who answers or texts back first usually gets the estimate visit. See ${A("/guides/answering-service-for-contractors", "answering options for contractors")}.</li>
<li><strong>Follow up on quotes.</strong> Masonry repairs get put off ("maybe next spring"). A polite text a week later and again a month later wins a lot of those back. Our ${A("/guides/how-to-follow-up-on-an-estimate", "estimate follow-up guide")} has the timing.</li>
<li><strong>Collect reviews with photos.</strong> Before-and-after brickwork is the most convincing thing a homeowner can see on your Google profile.</li>
<li><strong>Keep referral partners close.</strong> Chimney sweeps, home inspectors and roofers send masons a lot of work. Our ${A("/guides/chimney-sweep-software-reviews", "chimney sweep software reviews")} show what those partners run.</li>
</ul>

<h2>How to choose</h2>
<ol>
<li><strong>Decide which mason you are.</strong> Repair and residential, or production and commercial. Most bad software choices come from buying the other one's tool.</li>
<li><strong>Quote a real job in the trial.</strong> A chimney rebuild or a block wall you priced last month. Time it.</li>
<li><strong>Check photo handling.</strong> You'll want before-and-after shots on the job, the invoice and your Google profile.</li>
<li><strong>Read the contract.</strong> Monthly vs annual, and what cancelling costs.</li>
</ol>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses; ring (332) 333-1008 and an owner picks up. We don't do takeoffs. We run the part that brings in homeowner jobs, built in HighLevel: missed-call text-back and AI answering, same-day quote follow-up that stops when the customer replies, Google review requests after every job, past-customer campaigns, plus Google Business Profile, SEO and websites. The CRM is {{PRICE:crm}}. Jobber connects as an official integration and Housecall Pro on its plan that allows integrations; other tools link through Zapier or Make where they support it; and if your customers live in a notebook, we import them.</p>
<p>Still deciding on the CRM side? ${A("/guides/best-crm-for-contractors", "Our contractor CRM comparison")} walks through the options, and ${A("/pricing", "the pricing page")} lists our packages.</p>
`,
    faq: [
      ["What software do masonry contractors use?", "Repair masons often use field service apps like Jobber or Housecall Pro for quotes, scheduling and invoices. Masons bidding from plans use takeoff and estimating software such as STACK, and some use project tools like JobTread for budgets and change orders."],
      ["Is there masonry estimating software?", "Yes. STACK sells takeoff and estimating software that measures quantities from digital plans, and it has project tools aimed at masonry contractors. Prices weren't listed on the pages we read in December 2026."],
      ["Is Jobber good for masonry contractors?", "For repair and residential work, yes. It handles quotes with optional items, scheduling, job photos, invoices and payments. It doesn't do takeoffs from plans, so production masons usually add an estimating tool."],
      ["How much does masonry software cost?", "In December 2026, Jobber's pricing page listed plans from $49 a month for one user on monthly billing, and JobTread's listed $199 a month plus a fee per extra office user. STACK didn't list prices on the pages we read."],
      ["How do masons get more jobs?", "Answer or text back every inquiry fast, follow up on quotes that stall, collect Google reviews with before-and-after photos, and stay in touch with referral partners like chimney sweeps, home inspectors and roofers."],
      ["Does a small masonry crew need field service software?", "Often not at first. A crew of one to three can schedule from a shared calendar. A CRM that catches calls, follows up on quotes and asks for reviews usually pays off sooner."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw9);
