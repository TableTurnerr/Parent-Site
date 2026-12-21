// "Best CRM for <trade>" guides plus a hub (added 2026-11-30, owner request): one page per trade we serve, answering
// "best crm for handyman / roofers / hvac ..." searches. Each page explains field-service software vs a CRM for that
// trade, names software commonly used in the trade (no competitor prices or feature claims: those change), and sells
// our HighLevel (GoHighLevel) CRM setup with the automations we build.
// 2026-12-04 (owner: "genuinely customized to the niche"): every trade entry was rewritten from research, with a
// `tools` list of software made for or used in that trade (fence: Fence Cloud, ArcSite, Visual Fence Pro; garage
// doors: Workiz, Service Fusion, Clopay MyDoor; tree: ArboStar, SingleOps...), each checked on the maker's own site.
// Tone: teach first; TableTurnerr appears as the layer that catches calls and follows up, not as a pitch. TableTurnerr prices only via {{PRICE:<key>}}.
// Integration facts (owner, 2026-11-26): Jobber official; Housecall Pro on its plan that allows integrations; anything
// else through Zapier or Make; no software at all = we import the contact list. Review requests go to Google only.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-11-30";
const UPDATED = "2026-12-05";
// 2026-12-05 SEO upgrade (Search Console: cleaning 36 impressions @27.9, hvac 22 @22.5, handyman 22 @25.9, garage door 24
// @15.9, 0 clicks). Ranking pages for "best crm for <trade>" are numbered listicles, so every trade page now opens with
// numbered "best for" picks (job software from its tools list, plus a marketing CRM), states how we picked, links the
// priced comparison (/guides/best-crm-for-home-service-business) and answers cost and free-CRM questions. Still no
// competitor prices on these pages.
/** Job, dispatch and CRM software (not drawing, measuring or pricing tools). Also used by guidesAi.mjs. */
export const JOB_SOFTWARE = new Set(["Jobber", "Housecall Pro", "ServiceTitan", "Workiz", "Service Fusion", "FieldEdge", "Successware", "FieldPulse", "JobNimbus", "AccuLynx", "Roofr", "Leap", "Buildertrend", "JobTread", "Projul", "Houzz Pro", "ArboStar", "SingleOps", "Arborgold", "LMN", "Aspire", "RealGreen (by WorkWave)", "RealGreen", "Service Autopilot", "FieldRoutes", "PestPac by WorkWave", "PestPac", "GorillaDesk", "Briostack", "Pocomos", "ZenMaid", "Launch27", "BookingKoala", "Swept (janitorial)", "Swept", "ResponsiBid", "QuoteIQ", "DripJobs", "PaintScout", "Markate", "Joist"]);

const SETUP = (t) => `
<h2>What we set up for ${t.plural}</h2>
<p>Our CRM runs on HighLevel (often called GoHighLevel). You don't learn it or build it. We set it up for your ${t.shop}, connect your phone number, and build the automations for you, including:</p>
<ul>
<li><strong>Missed-call text-back</strong> within seconds, so a caller you couldn't answer gets a reply before they ring the next ${t.single}.</li>
<li><strong>24/7 AI answering</strong> that takes the details, books the visit or passes the call to you.</li>
<li><strong>Estimate follow-up</strong> that stops the moment the customer replies.</li>
<li><strong>A Google review request after every job</strong>, by text and email, plus replies to every review.</li>
<li><strong>Seasonal and win-back campaigns</strong> to past customers, written for ${t.plural}.</li>
<li><strong>One inbox</strong> for calls, texts, email, web chat, Facebook and Instagram, on your phone.</li>
</ul>
<p>Already on job software? Keep it. We connect to <a href="/integrations/jobber">Jobber</a> directly, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to most other tools through Zapier or Make. No software yet? We import your contacts from your phone or a spreadsheet. The CRM is part of our pricing: {{PRICE:crm}}. See <a href="/services/everything-we-set-up">everything we set up</a> or <a href="/services/crm-automation">how our CRM service works</a>.</p>`;

const LINKS = (t) => `
<p>More reading: <a href="/guides/crm-vs-field-service-software">field service management software vs CRM</a>, <a href="/guides/gohighlevel-for-contractors">GoHighLevel for contractors</a>, <a href="/guides/best-crm-by-trade">the best CRM for every trade</a>${t.marketing ? ` and our <a href="${t.marketing}">marketing plan for ${t.plural}</a>` : ""}.</p>`;

/** The job software in a trade's tools list, in the order listed (cost guides, design and pricing tools left out). */
const picks = (t) => t.tools.filter(([n]) => JOB_SOFTWARE.has(n));

const page = (t) => ({
  slug: `best-crm-for-${t.key}`,
  path: `/guides/best-crm-for-${t.key}`,
  title: t.title,
  description: t.description,
  h1: t.h1,
  lede: t.lede,
  eyebrow: `CRM for ${t.plural}`,
  readMinutes: 6,
  article: { date: DATE, updated: UPDATED },
  ctaTitle: t.cta || `Want your ${t.single} CRM built for you?`,
  content: `
<div class="callout"><p><strong>Short version:</strong> ${t.short}</p></div>
<h2>The best CRM for ${t.plural} at a glance</h2>
<ol>
${picks(t).map(([n, , f]) => `<li><strong>${n.replace(/ \(.*\)$/, "")}:</strong> best for ${f.charAt(0).toLowerCase() + f.slice(1)}.</li>`).join("\n")}
<li><strong>TableTurnerr (us), a done-for-you marketing CRM:</strong> our pick for small to mid-size ${t.plural} who want every lead answered, quotes chased and reviews asked for without running another app. It connects to any of the above. Built on HighLevel, which you can also set up yourself.</li>
</ol>
<p><strong>How we picked:</strong> we listed software built for ${t.what} or widely used in it, and matched each to the size of business it fits. We don't earn anything from these vendors. TableTurnerr is ours, so it's listed last and marked, and it doesn't replace the job software above. Published prices by team size for Jobber, Housecall Pro, Service Fusion and others are in <a href="/guides/best-crm-for-home-service-business">our comparison of home service CRMs</a>.</p>
<h2>What makes ${t.what} different</h2>
<ul>
${t.pains.map(([h, p]) => `<li><strong>${h}</strong> ${p}</li>`).join("\n")}
</ul>
<h2>Software made for ${t.what}</h2>
<p>These are tools ${t.plural} use to measure, quote and run the work. We looked each one up in December 2026. Plans and prices change often, so check them on the maker's site.</p>
<table>
<tr><th>Tool</th><th>What it does</th><th>Best fit</th></tr>
${t.tools.map(([n, d, f, u]) => `<tr><td><a href="${u}" rel="noopener">${n}</a></td><td>${d}</td><td>${f}</td></tr>`).join("\n")}
</table>
<h2>Best fit by business size</h2>
<table>
<tr><th>Your business</th><th>What you need</th><th>What to look at</th></tr>
${t.sizes.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("\n")}
</table>
<h2>Field service software or a CRM?</h2>
<p>${t.fsm}</p>
<p>The setup that works for most ${t.plural}: one system runs the jobs (schedule, quotes, invoices), the other runs the conversation (calls, follow-up, reviews, repeat work), and they share the customer list.</p>
<h2>The automations that pay for themselves</h2>
${t.autos.map(([h, p]) => `<h3>${h}</h3>\n<p>${p}</p>`).join("\n")}
<h2>Reminders that bring customers back</h2>
<ul>
${t.seasonal.map((s) => `<li>${s}</li>`).join("\n")}
</ul>
<h2>What you can skip</h2>
<ul>
${t.skip.map((s) => `<li>${s}</li>`).join("\n")}
</ul>
${SETUP(t)}
${LINKS(t)}`,
  faq: [
    ...t.faq,
    [`How much does CRM software cost for ${t.plural}?`, `It depends on how many users you need and which features. Entry plans for one person are usually tens of dollars a month, team plans and trade-specific systems cost more, and some are quote-based. Our comparison of home service CRMs lists published prices by team size. Our own done-for-you CRM is {{PRICE:crm}}.`],
    [`Is there a free CRM for ${t.plural}?`, `Some general CRMs have free tiers, but they don't schedule work or send invoices. Most job software built for ${t.plural} charges from the first user, often after a free trial. Until you have more leads than you can remember, a simple spreadsheet works.`],
  ],
});

const TRADES = [
  {
    key: "handyman",
    single: "handyman",
    plural: "handymen",
    shop: "handyman business",
    what: "a handyman business",
    marketing: "/marketing/handyman",
    title: "Best CRM for Handyman Businesses: 5 Picks Compared (2026)",
    description: "The apps handymen use to quote, schedule, invoice and price odd jobs, and where a CRM fits for missed calls, quote follow-up and repeat customers.",
    "h1": "Best CRM for a handyman business: 5 picks compared",
    lede: "A handyman business is a lot of small jobs, a lot of quotes and a lot of repeat customers. The software that fits is light, works from a phone and remembers people for you.",
    short: "most handymen run quotes and invoices in Jobber, Housecall Pro, Joist or Markate, and price odd jobs from their own rates or a cost guide. Those tools do less to answer the call you miss on a ladder or bring past customers back for the next item on their list. A marketing CRM connected to them covers that.",
    pains: [
      ["Small tickets, lots of them.","A faucet, a sticking door, a TV mount. Each job is small, so quoting and invoicing can't take longer than the work."],
      ["Every job is different.","There is no fixed price for \"fix whatever is wrong with the deck rail\". You need a fast way to price odd jobs, often from a photo."],
      ["The phone rings when your hands are full.","You're on a ladder or under a sink. A homeowner who gets voicemail calls the next handyman or asks the neighborhood app."],
      ["Repeat customers are the business.","The person who hired you to hang a mirror has a list. Stay in touch and the rest of the list comes to you."],
      ["\"While you're here\" happens on every job.","A one-hour job turns into three. Add-ons need to land on the invoice, not get forgotten on the drive home."],
    ],
    tools: [
      ["Jobber","Quotes, scheduling, invoicing and payments, with automatic reminders and a mobile app that works offline.","Solo handymen to small crews","https://www.getjobber.com/industries/handyman/"],
      ["Housecall Pro","Scheduling, online booking, estimates, invoices and payments, with a setup aimed at handyman businesses.","Solo handymen to small crews","https://www.housecallpro.com/industries/handyman-software/"],
      ["Joist","A phone app for writing estimates on site and sending the invoice before you leave, with online card payment.","Solo handymen who mostly need quotes and invoices","https://www.joist.com/estimating-invoicing-software/handyman/"],
      ["Markate","Field service software with a client list, scheduling, dispatch, routing and payments, listing handyman under home improvement.","Handyman businesses adding crews","https://www.markate.com/"],
      ["National Repair & Remodeling Estimator","A yearly cost guide from Craftsman Book Company with crew sizes, production rates and labor and material costs for repair and remodeling work.","Pricing jobs you don't do every week","https://craftsman-book.com/national-repair-remodeling-estimator"],
    ],
    sizes: [
      ["Just you","Quotes and invoices from your phone, a customer list, text-back","Joist, or an entry plan of Jobber or Housecall Pro"],
      ["2 to 4 people","Scheduling, job notes and photos, card payments","Jobber, Housecall Pro or Markate"],
      ["Taking bigger repair jobs","Pricing work you don't do often","A cost guide such as the National Repair & Remodeling Estimator, plus your job software"],
      ["Any size, slow weeks","Google review requests, \"anything else on the list?\" texts, one inbox","A marketing CRM connected to your job software"],
    ],
    fsm: "Job software such as Jobber, Housecall Pro, Joist or Markate is built to price the job, schedule it and get paid. For a handyman that covers most of the paperwork. It is less built for the part that keeps the calendar full: replying in seconds to a call you missed, nudging a quote that went quiet and checking back with past customers who have more on their list. A marketing CRM handles that, using the customer list your job software already has. Keep the app you quote in, and add that layer for calls and repeat work.",
    autos: [
      ["Missed-call text-back","\"Sorry I missed you, I'm on a job. What do you need done?\" goes out in seconds. Most people reply instead of calling the next handyman. Run your own numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Photo quote requests","A short form asks for photos, a description and the address, so you can price small jobs without driving out."],
      ["Quote follow-up","A reminder two days after a quote and one more a week later, stopping as soon as the customer replies."],
      ["The \"anything else?\" text","Two weeks after a job: \"Thanks again for having us. Anything else on the list we can knock out?\" It books repeat work with no ad spend."],
      ["Google review request after every job","A text with your Google review link the same day, while they're happy with the shelf you hung. See <a href=\"/guides/how-to-get-more-google-reviews\">how to get more Google reviews</a>."],
    ],
    seasonal: [
      "Spring: screens, deck and fence repairs, outdoor fixes",
      "Summer: ceiling fans, outdoor lights, paint touch-ups",
      "Fall: weatherstripping, caulking and gutter cleaning before winter",
      "Before the holidays: TV mounting, shelves, guest-room fixes",
      "January: a \"start the year with your fix-it list\" message to every past customer",
    ],
    skip: [
      "Sales pipelines with ten stages",
      "Construction project software built for months-long builds",
      "Lead scoring",
      "Anything you can't use one-handed from your truck",
    ],
    faq: [
      ["What CRM do handymen use?","Most handymen use job software with a customer list built in. Jobber, Housecall Pro, Joist and Markate are common. Some price unusual jobs from a cost guide such as the National Repair & Remodeling Estimator. Handymen who lose work to missed calls or want more repeat customers add a marketing CRM such as HighLevel."],
      ["What is the best CRM for a solo handyman?","One you'll actually use from your phone. Pair a simple quoting and invoicing app such as Joist or an entry plan of Jobber with missed-call text-back and Google review requests."],
      ["Is Jobber a good CRM for handymen?","Jobber is field service software with a client list built in. It's strong for quotes, scheduling and invoices. Many handymen add a marketing CRM for missed calls, follow-up and repeat customers."],
      ["How do handymen price small jobs?","Many set a minimum charge or first-hour rate and price from there, and quote from photos before driving out. A cost guide helps with jobs you don't do often. Either way, send a written quote the customer can approve on their phone."],
      ["Do handymen need a CRM?","Once you're busy enough to forget people, yes. Repeat customers are the cheapest work a handyman gets, and a CRM is what reminds them you exist."],
      ["Can you set this up for my handyman business?","Yes. We set up a HighLevel CRM with missed-call text-back, AI answering, quote follow-up and Google review requests, connected to the job software you use."],
    ],
  },
  {
    key: "roofers",
    single: "roofer",
    plural: "roofers",
    shop: "roofing company",
    what: "roofing",
    marketing: "/marketing/roofing",
    title: "Best CRM for Roofers: AccuLynx, JobNimbus, Roofr and More",
    description: "The software roofers really use: AccuLynx, JobNimbus, Roofr, EagleView, Hover, Xactimate and CompanyCam, what each does and where follow-up fits in.",
    "h1": "Best CRM for roofers and roofing companies",
    lede: "Roofing has its own software: job platforms built for roofers, aerial measurement reports, claim estimating and photo apps. Here's what each one does, and the gap most roofers still have.",
    cta: "Want every roofing lead answered in a minute?",
    short: "most roofing companies run jobs in roofing software such as AccuLynx, JobNimbus or Roofr, price roofs from EagleView or Hover measurements, and use Xactimate on insurance work. What those tools don't always do well is answer every lead in a minute and follow up for weeks, which is where a marketing CRM fits.",
    pains: [
      ["Insurance and retail are two different sales.","A storm job runs through an inspection, the adjuster meeting, the claim and often a supplement. A retail job is an estimate and a decision. Your follow-up has to know which one it is talking to."],
      ["You measure before you price.","Most roofers now order an aerial report or scan the house before quoting, so the first call needs to capture the address and book the inspection right away."],
      ["Storms bring a flood, then quiet.","After hail or high wind the phone rings all week and the whole street is comparing names. A month later it goes quiet, and the leads you didn't close are still out there."],
      ["Replacements get several bids.","A new roof is a big decision. Homeowners collect quotes and decide weeks later, and the roofer still following up is often the one still in the running."],
      ["Every finished roof is on display.","Neighbors see the dumpster, the crew and the yard sign. A Google review and good photos turn that attention into the next inspection on the same street."],
    ],
    tools: [
      ["AccuLynx","Roofing business software that tracks each job from lead to final payment, with crew scheduling, supplier ordering, invoicing and reporting in one place.","Retail and insurance roofers with several reps and crews","https://acculynx.com/"],
      ["JobNimbus","A CRM and job board built for roofing and exterior contractors, with job tracking, estimates, photos and production management.","Roofers who like a visual board of every job","https://www.jobnimbus.com/roofing/"],
      ["Roofr","Roofing software from a roofer-founded company that pairs roof measurement reports and proposals with a job pipeline and payments.","Small and mid-size retail roofers","https://www.roofr.com/"],
      ["EagleView","Aerial roof measurement reports, so you can price a roof and order material without climbing it first.","Any roofer quoting replacements","https://www.eagleview.com/industry/roofing/"],
      ["Hover","Turns phone photos of a house into a 3D model with roof and siding measurements and material lists.","Roofers who also sell siding, gutters or windows","https://hover.to/"],
      ["Xactimate","The property claim estimating program widely used by insurance carriers. Roofers doing insurance work use it, or work from its line items, to write and check claim estimates.","Storm and insurance restoration roofers","https://www.verisk.com/products/xactimate/"],
      ["CompanyCam","A job photo app that files every photo under the address, used by roofers for damage documentation, progress shots and before-and-after proof.","Any roofer, from one truck up","https://companycam.com/"],
    ],
    sizes: [
      ["Owner selling, one or two crews","Measurements, quick proposals, a lead list, follow-up","Roofr or EagleView reports, CompanyCam for photos, plus a follow-up CRM"],
      ["A few reps, retail and insurance","Lead board, rep assignment, claim tracking, production schedule","AccuLynx or JobNimbus, with EagleView or Hover measurements and Xactimate for claim work"],
      ["Several crews or offices","Supplier orders, job costing, reporting across crews","AccuLynx or JobNimbus, connected to your accounting software"],
      ["Any size, leads going cold","Fast replies, inspection booking, long follow-up, reviews, past-customer campaigns","A marketing CRM connected to your roofing software"],
    ],
    fsm: "Roofing platforms such as AccuLynx, JobNimbus and Roofr are built around the job: the measurement, the estimate, the claim, the material order, the crew and the final invoice. Measurement tools such as EagleView and Hover feed those estimates, and Xactimate handles the insurance side. A marketing CRM is built around the person before and after the job: replying to a new lead in a minute, booking the inspection, following up on a quote for weeks, asking for the review and checking in years later. Keep the roofing software that runs your production; the CRM is the layer that makes sure no lead or past customer goes quiet.",
    autos: [
      ["Speed-to-lead","A new web, ad or missed-call lead gets a text within a minute and a call task for your rep: \"Thanks for reaching out. When's a good time for a free roof inspection?\" Run your own numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Inspection booking with the address up front","The booking page asks for the address first, so you can order the measurement report before you arrive. Confirmation and day-before reminders cut no-shows."],
      ["Long estimate follow-up","Retail roof decisions take weeks. A sequence of short messages over 30 to 45 days, stopping the moment they reply. Copy the wording from <a href=\"/guides/how-to-follow-up-on-an-estimate\">how to follow up on an estimate</a>."],
      ["Claim-stage check-ins","For insurance jobs, messages follow the claim instead of asking \"still interested?\": adjuster meeting booked, waiting on the carrier, approved and ready to schedule."],
      ["Review request at final payment","When the job closes, a Google review request goes out with a link straight to your profile. Read <a href=\"/guides/how-to-get-more-roofing-customers\">how to get more roofing customers</a> for why reviews matter so much in roofing."],
    ],
    seasonal: [
      "After a hail or wind storm: an inspection offer to past customers in the affected area",
      "After a storm: a reminder that many policies set a time limit for filing a claim, so an early inspection helps",
      "Spring: post-winter roof and gutter checks",
      "Late summer and early fall: book replacements before the weather turns cold",
      "Every few years: check-ins with past customers about maintenance and their warranty",
    ],
    skip: [
      "Generic sales CRMs built for software companies",
      "A second production system if AccuLynx, JobNimbus or Roofr already runs your jobs",
      "Cold texting lists of people who never contacted you (it breaks texting rules)",
      "Anything that needs a laptop on the roof",
    ],
    faq: [
      ["What CRM do roofers use?","Roofing companies commonly run jobs in roofing software such as AccuLynx, JobNimbus or Roofr, order measurements from EagleView or Hover, write insurance estimates in Xactimate and keep job photos in CompanyCam. Many add a marketing CRM for lead response, follow-up and reviews."],
      ["Are AccuLynx and JobNimbus CRMs?","Both include a lead and job board built for roofing, so yes in part. Their strength is the job itself. Roofers who want instant text replies, long automated follow-up and review requests often connect a marketing CRM alongside them."],
      ["Do I need EagleView or Hover if I have roofing software?","They do different jobs. Measurement reports tell you what the roof is; roofing software tracks the sale and the build. Many roofing platforms can pull measurement reports in, so check what yours connects to."],
      ["Is GoHighLevel good for roofers?","For lead response, follow-up, booking and reviews, yes. It isn't built for measurements, claims, material orders or crew production, so roofers usually keep a roofing tool for that."],
      ["How fast should a roofer respond to a lead?","As fast as possible, ideally within minutes. An automatic text buys you time until someone can call."],
      ["Can you set this up for my roofing company?","Yes. We set up HighLevel with speed-to-lead, inspection booking, estimate follow-up and review requests. Roofing software usually connects through Zapier or Make, and we check what yours allows before we build it."],
    ],
  },
  {
    key: "hvac",
    single: "HVAC company",
    plural: "HVAC companies",
    shop: "HVAC business",
    what: "HVAC",
    marketing: "/marketing/hvac",
    title: "Best CRM for HVAC Companies: 5 Picks Compared (2026)",
    description: "ServiceTitan, FieldEdge, Successware and Housecall Pro compared for HVAC: who each fits by size, agreements, and where a CRM fits for calls and tune-ups.",
    "h1": "Best CRM for HVAC companies: 5 picks compared",
    lede: "HVAC software does two jobs: running the trucks, and keeping the phone, the quotes and the maintenance list working. Here is what HVAC shops use for each, and how they fit together.",
    short: "most HVAC shops run jobs in HVAC field software such as ServiceTitan, FieldEdge, Successware or Housecall Pro, price repairs from a flat-rate book and size systems with a load calc tool. What that software rarely does well is answer every call in a heat wave, chase replacement quotes and fill spring and fall. That is the job of a marketing CRM connected to it.",
    pains: [
      ["The phone rings hardest when you can least answer it.","The first hot week brings more no-cool calls than the office can pick up, and an unanswered caller rings the next company on Google Maps."],
      ["Maintenance agreements are the business.","Agreement customers fill the shoulder seasons and get priority in a rush. Renewals, visit scheduling and twice-a-year reminders have to run without someone remembering."],
      ["Replacement quotes are big and get shopped.","A homeowner with an old system collects two or three quotes, often good-better-best, and decides within a week or two. The company still following up is often the one that gets it."],
      ["Repair or replace is a conversation.","Equipment age, repair history and whether it still runs on R-22 shape the advice. Your field software holds that history; your follow-up should use it."],
      ["A sold install can sit for days.","A proper replacement needs a Manual J load calculation, equipment selection and often a permit. Customers want to hear from you in that gap."],
    ],
    tools: [
      ["ServiceTitan","Field software for call booking, dispatch, pricebook estimates and maintenance agreements with automated billing.","Residential and commercial shops with four or more trucks","https://www.servicetitan.com/industries/hvac-software"],
      ["FieldEdge","Scheduling and dispatch, flat-rate pricing, good-better-best proposals and service agreement tools for HVAC, plumbing and electrical.","Multi-truck service shops","https://www.fieldedge.com/"],
      ["Successware","Business software for home service contractors, first built for a family heating and air business, with booking, dispatch, accounting and an agreement manager for renewals and visit lists.","Established residential service shops","https://www.successware.com/industries/"],
      ["Housecall Pro","Scheduling, dispatch, estimates, invoices and membership plans in one app.","Owner-operators and small crews","https://www.housecallpro.com/industries/hvac-software/"],
      ["Profit Rhino","A flat-rate digital price book for residential HVAC, plumbing and electrical, so every tech quotes the same price up front.","Service shops moving to flat-rate pricing","https://www.profitrhino.com/"],
      ["Wrightsoft Right-Suite Universal","Manual J load calculations, Manual S equipment selection and Manual D duct design, with drawing and proposal tools.","Install-heavy and design-heavy shops","https://www.wrightsoft.com/"],
      ["CoolCalc","Browser-based Manual J, S and D software for sizing a system and its ducts.","Smaller shops that size their own replacements","https://coolcalc.com/"],
    ],
    sizes: [
      ["1 to 3 trucks","Scheduling, invoices, simple membership plans, every call answered","Housecall Pro or Jobber, CoolCalc for sizing, and a CRM for calls and follow-up"],
      ["4 to 15 trucks","Dispatch board, agreement management, flat-rate pricing, reporting","ServiceTitan, FieldEdge or Successware, often with a Profit Rhino price book"],
      ["Install-heavy shop","Load calcs and proposals that turn into sold jobs","Wrightsoft or CoolCalc for design, field software for the job, a CRM for quote follow-up"],
      ["Any size, slow spring or fall","AI answering, tune-up campaigns, quote follow-up, Google reviews","A marketing CRM connected to your field software"],
    ],
    fsm: "HVAC field software such as ServiceTitan, FieldEdge, Successware or Housecall Pro is the record of the work: who goes where, what equipment is in the house, what the agreement covers and what was charged. It is built for that. It is usually less focused on the conversation around the work: picking up the call the office missed at 7 pm, texting a homeowner over two weeks after a replacement quote, or sending a tune-up offer to everyone whose system is past ten years old. A marketing CRM handles that side and reads from the customer list your field software already holds, so nobody types a job twice. Keep the field software, and add the layer that catches every call and keeps quotes and agreement customers warm.",
    autos: [
      ["AI answering for no-heat and no-cool calls","Calls at 9 pm in January still get answered. The AI takes the address, the symptoms and the equipment, then books the visit or passes it to your on-call tech. Hear it on our demo line, {{DEMO}}, or read about the <a href=\"/services/ai-answering-service\">AI answering service</a>."],
      ["Missed-call text-back on peak days","When every line is busy, the caller gets a text in seconds: \"Sorry we missed you. Is your system not cooling at all, or just not keeping up?\" Most reply instead of calling the next shop. See <a href=\"/services/missed-call-text-back\">missed-call text-back</a>."],
      ["Agreement renewals and tune-up reminders","Renewal notices before an agreement lapses, then spring and fall reminders with a booking link, built from the agreement list in your field software. See <a href=\"/guides/how-to-sell-maintenance-plans\">how to sell maintenance plans</a>."],
      ["Replacement quote follow-up","After a good-better-best proposal, short messages over two to three weeks that answer the usual questions about financing, install time and warranty. They stop the moment the customer replies."],
      ["Google review request after every visit","A text with your Google review link when the job closes. HVAC customers pick from the map; read <a href=\"/guides/how-to-get-more-hvac-customers\">how to get more HVAC customers</a>."],
    ],
    seasonal: [
      "Late winter: AC tune-up campaign to agreement and past customers before the first heat",
      "First hot week and first cold snap: text-back and AI answering take the overflow",
      "Early fall: furnace and heat pump tune-ups, with a safety check offer for gas furnaces",
      "Year-round: check-ins to customers whose equipment is past ten years or still on R-22",
      "Shoulder months: indoor air quality offers such as filters, humidifiers and purifiers",
    ],
    skip: [
      "A second dispatch board inside your CRM when your field software already dispatches",
      "Generic sales pipelines with stages nobody updates",
      "Tools that make techs type long notes in the attic",
      "Sending everyone the same offer: agreement customers and one-time callers need different messages",
    ],
    faq: [
      ["What CRM do HVAC companies use?","Most run their jobs in HVAC field service software. ServiceTitan, FieldEdge and Successware are common in established shops, and Housecall Pro and Jobber in smaller ones. Many price repairs from a flat-rate book such as Profit Rhino and size systems in Wrightsoft or CoolCalc. Shops that want stronger call handling and follow-up add a marketing CRM such as HighLevel."],
      ["Is ServiceTitan a CRM?","It is field service software with customer records built in, covering booking, dispatch, pricebook estimates and maintenance agreements, and it is aimed at bigger shops. Whether you also need a separate marketing CRM depends on how well your calls, quote follow-up and reviews are covered today."],
      ["What software do HVAC companies use for load calculations?","Wrightsoft Right-Suite Universal and CoolCalc are two common choices. Both do ACCA Manual J load calculations, plus Manual S and Manual D for equipment and ducts. The load calc is separate from your CRM, but the proposal it produces is what your follow-up chases."],
      ["Can a CRM help an HVAC company in the slow season?","Yes. Tune-up campaigns, agreement renewals, older-system check-ins and indoor air quality offers fill the schedule when the weather doesn't."],
      ["Do you work with ServiceTitan, FieldEdge or Successware?","We connect through Zapier or Make where the software's access allows it, and we check that before we build. Jobber connects directly, and Housecall Pro connects on its plan that allows integrations."],
      ["Can you set this up for my HVAC company?","Yes. We set up a HighLevel CRM with AI answering, missed-call text-back, quote follow-up, tune-up campaigns and Google review requests, connected to the field software you already run."],
    ],
  },
  {
    key: "electricians",
    single: "electrician",
    plural: "electricians",
    shop: "electrical business",
    what: "electrical work",
    marketing: "/marketing/electricians",
    title: "Best CRM for Electricians: Software Electrical Shops Use",
    description: "The software electricians use for service calls, flat-rate pricing and bid estimating, and where a CRM fits for urgent calls, upgrade quotes and reviews.",
    "h1": "Best CRM for electricians",
    lede: "Electrical shops run two kinds of work: service calls priced on the spot and bid work priced from drawings. Each needs different software. Here is what electricians use and where a CRM fits.",
    short: "service electricians usually run jobs in field software such as ServiceTitan, Housecall Pro, Jobber or FieldPulse, often with a flat-rate price book. Bid work runs through estimating software such as Trimble Accubid or McCormick. A marketing CRM sits next to them to answer urgent calls, chase upgrade quotes and ask for Google reviews.",
    pains: [
      ["Service and bid work are two businesses.","A panel swap is priced at the kitchen table. A new build or tenant fit-out is priced from drawings with a takeoff. One tool rarely does both well."],
      ["Some calls cannot wait.","Half the house is out, a breaker keeps tripping, something smells hot. The caller wants a person now, and the next electrician on Google is one tap away."],
      ["Upgrade quotes stall.","Panel upgrades, EV chargers, generators and whole-home surge protection are big decisions, often waiting on the utility, a permit or a spouse. Without follow-up they quietly die."],
      ["Permits and inspections stretch the job.","Between the permit, the rough-in inspection and the final, a customer can go weeks without hearing from you. Short updates stop the worried calls."],
      ["Trust decides who gets in the door.","People are letting a stranger work on their wiring. Recent Google reviews that mention clean, safe work make that choice easier."],
    ],
    tools: [
      ["ServiceTitan","Scheduling, dispatch, estimates, invoicing and job costing for residential, commercial and construction electrical shops.","Larger multi-van shops","https://www.servicetitan.com/industries/electrical-software"],
      ["Housecall Pro","Scheduling, estimates and proposals, invoicing, payments and job costing, with a setup aimed at electrical contractors.","Solo electricians to growing teams","https://www.housecallpro.com/industries/electrical-contractor-software/"],
      ["Jobber","Quotes, scheduling, invoicing and payments, with a mobile app for the van and tools for review and referral requests.","Small residential service shops","https://www.getjobber.com/industries/electrical-contractor-software/"],
      ["FieldPulse","Field service software that lists electrical among its trades, covering scheduling, dispatch, estimates, invoices and custom workflows.","Growing service shops","https://www.fieldpulse.com/"],
      ["Profit Rhino","A flat-rate digital price book for residential electrical service, so every tech quotes the same price up front.","Service shops moving off time and materials","https://www.profitrhino.com/"],
      ["Trimble Accubid","Electrical estimating and takeoff software for bidding jobs from drawings, from the estimate through bid submittal.","Shops that bid new construction or commercial work","https://www.trimble.com/en/products/trimble-accubid-classic"],
      ["McCormick Systems","Takeoff and estimating software for electrical contractors, with residential, commercial, industrial and low-voltage databases.","Estimators bidding from plans","https://www.mccormicksys.com/"],
    ],
    sizes: [
      ["Just you","Phone quotes, invoices, a way to never miss the urgent call","Jobber or Housecall Pro, plus missed-call text-back"],
      ["2 to 6 vans, mostly service","Dispatch, flat-rate pricing, payments, job history","Housecall Pro, FieldPulse or ServiceTitan, with a Profit Rhino price book"],
      ["Service plus bid work","Takeoffs and bids from drawings, alongside service dispatch","Trimble Accubid or McCormick for bids, field software for service"],
      ["Any size, quotes stalling","Urgent call handling, upgrade follow-up, Google reviews","A marketing CRM connected to your field software"],
    ],
    fsm: "Field software such as ServiceTitan, Housecall Pro, Jobber or FieldPulse runs the service side: which van goes where, what was quoted and what was paid. Estimating software such as Accubid or McCormick runs the bid side: device counts, labor units and material pricing. Neither is mainly built to pick up a 6 pm call about a dead circuit, text a homeowner a week after an EV charger quote, or ask every finished customer for a Google review. A marketing CRM does that, using the customer list your field software already holds. Most shops keep the software that runs the jobs and add that layer for calls, follow-up and repeat work.",
    autos: [
      ["Urgent call triage","AI answering asks what is happening: no power, a tripping breaker, a burning smell. Real emergencies go straight to your phone and everything else gets booked. See the <a href=\"/services/ai-answering-service\">AI answering service</a>."],
      ["Missed-call text-back","\"Sorry we missed you, we're on a job. What's going on with your electrical?\" goes out in seconds, so the caller waits for you. See <a href=\"/services/missed-call-text-back\">missed-call text-back</a>."],
      ["Upgrade quote follow-up","Panel, EV charger, generator and surge protection quotes get short follow-ups over two to three weeks that answer the usual questions about permits, utility approval and timing. They stop on reply."],
      ["Permit and inspection updates","A text when the permit is filed, when the inspection is booked and when it passes, so the customer always knows where the job stands."],
      ["Google review request after every job","A text with your Google review link the same day. See <a href=\"/guides/electrician-review-management\">review management for electricians</a>."],
    ],
    seasonal: [
      "Before storm season: generator and surge protection offers to past customers",
      "Spring: outdoor and landscape lighting, outdoor outlets",
      "Fall: holiday lighting circuits and extra outlets before guests arrive",
      "When a customer mentions a new EV or solar: a charger and panel capacity check-in",
      "Older homes: panel and smoke detector check reminders to past customers",
    ],
    skip: [
      "A bid estimating suite if nearly all your work is service calls",
      "Paying for dispatch in two systems",
      "Long online forms for someone whose power is out",
      "Anything that makes the office retype jobs from one system into another",
    ],
    faq: [
      ["What CRM do electricians use?","Service electricians mostly run jobs in field software such as ServiceTitan, Housecall Pro, Jobber or FieldPulse, often with a flat-rate price book such as Profit Rhino. Shops that bid from drawings use estimating software such as Trimble Accubid or McCormick. Many add a marketing CRM such as HighLevel for call handling, quote follow-up and reviews."],
      ["What is the difference between electrical estimating software and a CRM?","Estimating software counts devices and prices labor and material from drawings to build a bid. A CRM keeps track of people: who called, who got a quote, who needs a follow-up and who should be asked for a review."],
      ["Should a residential electrician use flat-rate pricing?","Many service shops do, because every tech quotes the same price and the customer approves it before work starts. The price book sits inside or alongside your field software, not your CRM."],
      ["Can AI answer calls for electricians?","Yes. It can take details, book visits and pass urgent calls to you. Emergencies should always reach a person."],
      ["Can you connect a CRM to my electrical software?","Jobber connects directly, and Housecall Pro connects on its plan that allows integrations. ServiceTitan, FieldPulse and others connect through Zapier or Make where their access allows it. We check before we build."],
      ["Can you set this up for my electrical business?","Yes. We set up a HighLevel CRM with AI answering, missed-call text-back, quote follow-up and Google review requests, connected to the software you already use."],
    ],
  },
  {
    key: "landscapers",
    single: "landscaper",
    plural: "landscapers",
    shop: "landscaping or lawn care business",
    what: "landscaping and lawn care",
    marketing: "/marketing/landscaping",
    title: "Best CRM for Landscape Companies: LMN, Aspire, Jobber & More (2026)",
    description: "The best CRM for a landscape company depends on how you make money: routes (Jobber, RealGreen, Service Autopilot) or bids (LMN, Aspire). Plus the follow-up gap.",
    "h1": "Best CRM for landscaping and lawn care businesses",
    lede: "The best CRM for a landscape company depends on how it makes money. Route-based lawn and fertilization companies usually run Jobber, RealGreen or Service Autopilot; maintenance and design-build companies that live on bids and job costing usually run LMN or Aspire. Whichever one runs your crews, renewals, add-on offers and bid follow-up are where most landscapers lose money. Here's how the main tools differ and where a follow-up system fits.",
    short: "it depends on how you make money. Route-based lawn and fertilization companies lean on RealGreen, Service Autopilot or Jobber, while maintenance and design-build companies that live on bids and job costing lean on LMN or Aspire. Whichever runs your crews, the usual gap is renewals, enhancement offers and bid follow-up that nobody has time to send.",
    pains: [
      ["Your price lives or dies on the takeoff.","Square footage of turf, beds and hardscape decides the bid. Measuring from aerial imagery saves trips, but a wrong measurement eats the margin all season."],
      ["Maintenance, enhancements and installs are three different sales.","A weekly mow is a contract you renew. Mulch, aeration and seasonal color are add-ons you sell to people already on the route. A patio or full design is a bid that gets compared for weeks."],
      ["Crew hours decide whether you made money.","If a property priced at an hour takes an hour and a half every week, you lose on it all year and only find out at season's end. That's why landscapers care so much about job costing and crew time tracking."],
      ["Programs run in rounds.","Fertilization and weed control go out in rounds through the season, each one logged and billed, often with the product records many states require. Skip the reminders and customers forget what they're paying for."],
      ["The year resets every spring.","Customers who don't hear from you in February may sign with whoever knocks first in March. Renewals have to go out before the grass grows."],
    ],
    tools: [
      ["LMN","Landscape estimating built on your own budget (labor, equipment, overhead), plus crew time tracking and job costing against the estimate.","Maintenance and design-build companies, one crew and up","https://granum.com/lmn/"],
      ["Aspire","Estimating, job costing, scheduling and a bid pipeline for landscape maintenance, construction and snow work.","Larger landscape companies, often commercial","https://www.youraspire.com"],
      ["RealGreen","Lawn care software from WorkWave for recurring programs: routing, estimating with a measurement tool, billing and customer messaging.","Lawn care, fertilization and tree care companies with routes","https://www.realgreen.com"],
      ["Service Autopilot","Scheduling, routing, bids and automated reminders for recurring lawn, landscape and snow work.","Growing route-based lawn and landscape companies","https://www.serviceautopilot.com"],
      ["Jobber","General field service software with a lawn care setup: quotes with add-ons, scheduling, online booking and invoices.","Owner-operators and small crews","https://www.getjobber.com/industries/lawn-care-software/"],
      ["PropertyIntel by Aspire","Measures turf, beds and paved areas from aerial imagery and turns the takeoff into an estimate. The old Go iLawn site now redirects to it.","Companies bidding many properties a month","https://www.youraspire.com/products/propertyintel"],
    ],
    sizes: [
      ["Owner and one crew","Quotes, a route, invoices, a customer list","Jobber, plus aerial measuring for bids"],
      ["Route-based lawn care, several trucks","Recurring rounds, routing, autopay, program billing","RealGreen, Service Autopilot or Jobber"],
      ["Maintenance and design-build, several crews","Budget-based estimating, crew time tracking, job costing","LMN or Aspire, with PropertyIntel for takeoffs"],
      ["Any size, sign-ups or bids slipping","Renewal campaigns, enhancement offers, bid follow-up, reviews","A marketing CRM connected to the software above"],
    ],
    fsm: "LMN, Aspire, RealGreen, Service Autopilot and Jobber are built to run the work: measure the property, price it against your budget, route the crews, log the rounds and bill the customer. Most of them can send reminders and some marketing messages too. What they aren't built around is the conversation before and after the job: the call that comes in while you're on a mower, the design bid that went quiet three weeks ago, the customer who didn't renew and never said why. A marketing CRM like HighLevel owns that part. For a landscaping company the sensible split is to keep the software your crews already use and let the CRM handle calls, follow-up and campaigns from the same customer list.",
    autos: [
      ["Spring renewal sequence","In late January or February, every customer from last season gets a renewal message with a one-tap confirm link. Anyone who hasn't answered gets a reminder a week later and a call task after that, so nobody drifts to a competitor by default."],
      ["Enhancement offers by property","Aeration and overseeding to lawn customers in late summer, mulch and bed cleanup in early spring, leaf cleanup in fall. Sent only to the customers who fit, using the service history your field software already holds."],
      ["Design and install bid follow-up","Patio, planting and lighting bids get short follow-ups over three to four weeks, with photos of similar jobs, and stop the moment the customer replies."],
      ["Missed-call text-back in peak season","In April the phone rings while every crew is out. A text in seconds keeps the caller from trying the next company. Run your own numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Review request after the first visit","New customers get a Google review request after their first service, when the change in the yard is most visible. See <a href=\"/services/review-generation\">review generation</a>."],
    ],
    seasonal: [
      "Late winter: renewals, early-bird booking and program sign-ups before the first round",
      "Early spring: cleanups, mulch, bed edging and irrigation start-ups",
      "Late summer: aeration and overseeding offers to lawn customers",
      "Fall: leaf cleanup, fall fertilization and irrigation winterization",
      "Late fall: snow contracts or holiday lighting, if you offer them",
    ],
    skip: [
      "A second routing or scheduling tool on top of the one your crews use",
      "Sales pipelines built for software companies",
      "Sending every customer every offer: a mowing-only customer doesn't need a patio pitch each week",
      "Enterprise job costing if you run one crew and bill by the visit",
    ],
    faq: [
      ["What CRM do landscapers use?","It depends on the business. Lawn and fertilization companies often run RealGreen, Service Autopilot or Jobber for routes and recurring rounds. Maintenance and design-build companies often use LMN or Aspire for budget-based estimating and job costing, and many measure properties from aerial imagery with a tool such as PropertyIntel. A marketing CRM is often added alongside for calls, renewals and follow-up."],
      ["What's the difference between LMN and Jobber for landscaping?","LMN is built around your company budget: estimates are priced from labor, equipment and overhead, and crew time is tracked against them. Jobber is general field service software that handles quotes, scheduling, routing and invoices for many trades, including lawn care. Companies focused on job costing tend to look at LMN; owner-operators who want something quick to run often start with Jobber."],
      ["How do landscapers measure properties for bids?","Many measure from aerial imagery before visiting. Some landscaping software has measuring built in, such as RealGreen's measurement tool, and separate tools such as PropertyIntel measure turf, beds and paved areas for larger bid volumes. A site visit still catches what the map can't, like slopes, access and drainage."],
      ["How do I get lawn customers to renew every year?","Contact them before the season starts, make renewing one tap, and follow up with anyone who doesn't reply. Remind them what you did last year, not just what it costs."],
      ["Is GoHighLevel good for landscaping companies?","For calls, renewals, enhancement campaigns, bid follow-up and reviews, yes. It isn't built for routing, crew time or job costing, so landscapers keep LMN, Aspire, RealGreen, Service Autopilot or Jobber for that."],
      ["Can you set this up for my landscaping company?","Yes. We set up and run a HighLevel CRM with renewals, enhancement offers, bid follow-up, missed-call text-back and Google review requests, and connect it to your landscaping software. Jobber connects directly; others connect through Zapier or Make where the software allows."],
    ],
  },
  {
    key: "cleaning-business",
    single: "cleaning company",
    plural: "cleaning companies",
    shop: "cleaning business",
    what: "a cleaning business",
    marketing: "/marketing/cleaning-services",
    title: "Best CRM for Cleaning Businesses: 7 Picks Compared (2026)",
    description: "Cleaning business software compared: ZenMaid, Launch27, BookingKoala, Jobber, Swept and Aspire for house and janitorial work, and how to keep clients.",
    "h1": "Best CRM for a cleaning business: 7 picks compared",
    lede: "House cleaning and commercial janitorial are two different businesses, and the software follows that split. Here's what each kind of cleaning company uses, and where a follow-up system fits.",
    short: "for house cleaning, the common picks are ZenMaid, Launch27 or BookingKoala for online booking and recurring schedules, or Jobber if you want a broader tool. For commercial janitorial work, Swept and Aspire are built for multi-site contracts and inspections. Either way, the leaks are slow replies to new inquiries and regulars who quietly stop booking.",
    pains: [
      ["Pricing has to happen in the first reply.","Residential leads want a number by bedrooms, bathrooms and square footage before they'll book. The company that answers with a price or a booking link first usually gets the first clean."],
      ["The first clean is a deep clean.","New clients often need a first visit that takes far longer than a regular one. Quote it separately, or the recurring price never pays for the time."],
      ["Staffing is the real bottleneck.","Cleaners call out, quit and change availability. Reshuffling a week of recurring clients is where owners lose their evenings."],
      ["Keys, codes and trust.","Clients hand over door codes, alarm codes and access to their pets. Those notes have to follow the job to whichever cleaner shows up."],
      ["Commercial work is won on the walkthrough and kept on proof.","Office and janitorial contracts start with a site walk and a bid, then renew based on inspections and complaints. Night crews nobody sees need checklists and photos to show the work was done."],
    ],
    tools: [
      ["ZenMaid","Scheduling and business software for residential maid services: online booking form, automatic confirmations and reminders, invoicing and a cleaner app.","Residential maid services","https://get.zenmaid.com/"],
      ["Launch27","Maid service software with an embeddable booking form that prices by bedrooms and bathrooms, hourly or by square footage, plus stored cards and recurring bookings.","House cleaners who want clients to book and pay online","https://www.launch27.com"],
      ["BookingKoala","Booking platform with booking forms, a website builder, scheduling and email and text campaigns, used across cleaning and other home services.","New and growing residential cleaning companies","https://bookingkoala.com"],
      ["Jobber","General field service software with a cleaning setup: online booking, quotes, scheduling with drive time, checklists, time tracking and invoicing.","Cleaning companies that also quote one-off or commercial jobs","https://www.getjobber.com/industries/cleaning-service-software/"],
      ["Swept","Janitorial software for commercial cleaning: geofenced clock-ins, shift schedules, photo inspections, team and client messaging with translation, and margin by location.","Commercial cleaners with recurring building contracts","https://www.sweptworks.com"],
      ["Aspire","Field service software for landscaping and commercial cleaning, with estimating, job costing, scheduling and a bid pipeline.","Larger janitorial companies that need job costing","https://www.youraspire.com"],
    ],
    sizes: [
      ["Owner cleaning, first few clients","Online booking with prices, reminders, card on file","Launch27, BookingKoala or ZenMaid"],
      ["A few residential teams","Recurring schedules, team calendars, cleaner app, time tracking","ZenMaid or Jobber"],
      ["Commercial janitorial","Shift schedules, clock-in proof, inspections, margin by building","Swept, or Aspire for larger companies"],
      ["Any size, inquiries or regulars slipping","Instant replies, review requests, win-back, referral offers","A marketing CRM connected to your cleaning software"],
    ],
    fsm: "Cleaning software is built for the schedule: who cleans where, how often, at what price, and whether the card got charged. ZenMaid, Launch27 and BookingKoala do that for houses; Swept and Aspire do it for buildings. Many of them send reminders and some send campaigns. What tends to fall through is everything around the schedule: the inquiry that came in at 9 pm, the move-out client who should be offered a regular clean, the weekly client who hasn't booked in six weeks. A marketing CRM like HighLevel is built for that, so the usual setup is to keep the booking software you have and let the CRM handle replies, reviews and win-back from the same client list.",
    autos: [
      ["Instant reply with a price or booking link","A new inquiry gets a text in seconds with a starting price or your booking link. Calls you miss get the same through <a href=\"/services/missed-call-text-back\">missed-call text-back</a>."],
      ["One-time to recurring offer","After a deep clean or move-out clean, the client gets an offer for a regular weekly, biweekly or monthly visit while the house still looks its best."],
      ["Win-back for quiet regulars","If a recurring client hasn't booked in six weeks: \"We miss you. Want us back this week?\" See <a href=\"/guides/win-back-past-customers\">how to win back past customers</a>."],
      ["Review request after the first clean","New clients get a Google review request after their first visit, when the difference is easiest to see."],
      ["Commercial bid follow-up","Office and janitorial bids get short follow-ups after the walkthrough, stopping on reply, and a check-in before the contract comes up for renewal."],
    ],
    seasonal: [
      "March and April: spring cleaning offers to past and one-time clients",
      "May to August: move-in and move-out cleans as leases turn over",
      "Back to school: a reset clean for families",
      "November and December: deep cleans before holiday hosting",
      "January: a fresh-start offer to clients who stopped booking",
    ],
    skip: [
      "Booking forms with twenty questions",
      "Anything clients have to download an app for",
      "Long B2B sales pipelines, unless you bid commercial contracts",
      "Paying for two scheduling tools",
    ],
    faq: [
      ["What CRM do cleaning companies use?","House cleaning companies commonly use ZenMaid, Launch27 or BookingKoala for booking and recurring schedules, or Jobber as a broader field service tool. Commercial janitorial companies often use Swept or Aspire. Many add a marketing CRM for instant replies, reviews and win-back."],
      ["Is ZenMaid or Jobber better for a cleaning business?","ZenMaid is built only for residential maid services, so its booking and scheduling fit that work closely. Jobber covers many trades and also handles quotes, one-off jobs and commercial work. A house-cleaning-only company often prefers the focused tool; a company mixing residential, move-outs and commercial work often prefers the broader one."],
      ["What software do janitorial companies use?","Commercial cleaners need clock-in proof, inspections and margin by building. Swept is built for that; Aspire suits larger companies that also want estimating and job costing."],
      ["How do I keep cleaning clients from leaving?","Notice when they stop booking and reach out quickly, and keep the same cleaner on the same home where you can. An automatic win-back message handles the first part."],
      ["Does a solo cleaner need a CRM?","A booking tool and a client list cover most of it. Add instant replies, review requests and missed-call text-back as soon as you can."],
      ["Can you set this up for my cleaning business?","Yes. We set up and run a HighLevel CRM with instant replies, missed-call text-back, win-back messages and Google review requests, connected to Jobber directly or to other booking software through Zapier or Make."],
    ],
  },
  {
    key: "pest-control",
    single: "pest control company",
    plural: "pest control companies",
    shop: "pest control business",
    what: "pest control",
    marketing: "/marketing/pest-control",
    title: "Best CRM for Pest Control Companies: Software Guide (2026)",
    description: "Pest control software in plain words: FieldRoutes, PestPac, GorillaDesk, Briostack and Pocomos, and how to keep first calls, plans and renewals covered.",
    "h1": "Best CRM for pest control companies",
    lede: "Pest control is a recurring service sold on an urgent call. The software that runs routes and chemical records isn't the same as the system that wins the call and keeps the plan. Here's how they fit together.",
    short: "most pest control companies run a pest-specific system such as FieldRoutes, PestPac, GorillaDesk, Briostack or Pocomos for routes, recurring service, billing and chemical records. The weak spot is usually the start and end of the customer's life: answering the first call, turning one-time jobs into plans, and catching cancellations before they happen.",
    pains: [
      ["The first call decides the customer.","Someone who just found wasps by the door or droppings in the pantry calls companies until a person answers. That call is the start of a plan that can last years, or it's gone."],
      ["Chemical records aren't optional.","Many states require a record of what was applied, where and how much, and commercial accounts often expect inspection and device reports. That's why pest software tracks products per visit and general job apps often fall short."],
      ["Recurring service is the business, and it's quiet.","Quarterly or bi-monthly visits happen while the customer is at work. If they never see you, they forget what they pay for, and the cancellation comes at renewal or when money gets tight."],
      ["Re-services eat route time.","A customer who still sees ants a week after treatment wants someone back fast. Free return visits are part of the promise, but each one costs a stop on a full route."],
      ["Some leads don't start with a phone call.","Summer door-to-door sales and termite (WDO) inspections for home sales bring in customers who behave differently from a homeowner calling about mice. Each needs its own follow-up."],
    ],
    tools: [
      ["FieldRoutes","Pest control software for routing, recurring service scheduling, autopay and customer reminders, with marketing add-ons.","Growing companies running several routes","https://www.fieldroutes.com"],
      ["PestPac by WorkWave","Long-running pest control software with scheduling, route optimization, payments and commercial IPM tools such as inspections and device scanning.","Residential and commercial operators, often larger","https://www.pestpac.com/features"],
      ["GorillaDesk","Pest control and field service software with scheduling, routing, subscription billing, a customer portal and AI agents for answering and route planning.","Owner-operators and small to midsize companies","https://gorilladesk.com"],
      ["Briostack","Software built by a pest control company for pest and lawn operators: routing, a technician app that tracks chemical use offline, and tools for territory sales.","Pest and lawn companies, including door-to-door sellers","https://www.briostack.com"],
      ["Pocomos","Pest control software with routing, recurring scheduling, chemical tracking with compliance reports, WDO/WDI forms and door-to-door sales tools.","Companies selling door to door or doing termite work","https://pocomos.com"],
    ],
    sizes: [
      ["Owner and one truck","Answering, scheduling, recurring billing, application records","GorillaDesk or Pocomos"],
      ["Several routes","Route optimization, autopay, technician app, chemical tracking","FieldRoutes, GorillaDesk, Briostack or Pocomos"],
      ["Commercial accounts or several branches","IPM inspections, device scanning, multi-unit service tracking","PestPac"],
      ["Any size, plans slipping","First-call answering, one-time-to-plan follow-up, cancellation saves, reviews","A marketing CRM connected to your pest software"],
    ],
    fsm: "Pest control software is built for the regulated, recurring side of the work: routes, service intervals, products applied, inspection reports and autopay. Several of these tools now include texting and marketing features, and some offer AI answering too. A marketing CRM is built around the customer's decisions instead: the after-hours call about a wasp nest, the one-time customer who should be offered a plan, the quarterly customer who stopped opening the door. For most pest control companies the clean split is to keep FieldRoutes, PestPac, GorillaDesk or whatever runs the routes, and let the CRM own calls, follow-up and win-back from the same customer list.",
    autos: [
      ["Answering the first call, day or night","AI answering takes the pest, the address and how bad it is, then books the inspection or passes urgent jobs to you. See <a href=\"/services/ai-answering-service\">AI answering</a>."],
      ["One-time to plan follow-up","After a one-time treatment, the customer gets an offer to switch to a recurring plan while the problem is fresh, then one reminder a week later if they don't answer."],
      ["\"What we did today\" notes","A short text after each recurring visit says what was treated and what to watch for. Customers who never see the tech still see the work, which makes the renewal easier."],
      ["Cancellation saves and win-back","When a plan is paused or canceled in your pest software, the CRM sends a personal note from the owner and, months later, an offer before the next bug season."],
      ["Review request after the first service","A Google review request goes out after the initial treatment, while the relief is fresh. See <a href=\"/guides/how-many-google-reviews-to-rank\">how many reviews you need to rank</a>."],
    ],
    seasonal: [
      "Early spring: termite swarm season and inspection offers",
      "Spring: ants and the start of the recurring season",
      "Summer: mosquito, wasp and tick services",
      "Fall: rodent exclusion as mice move indoors",
      "Before renewal: a recap of what the plan covered this year",
    ],
    skip: [
      "A second routing tool on top of your pest software",
      "Generic sales pipelines with ten stages",
      "Texting lists of people who never contacted you (it breaks texting rules)",
      "Messages that keep going after someone replies",
    ],
    faq: [
      ["What CRM do pest control companies use?","Most use pest control software such as FieldRoutes, PestPac, GorillaDesk, Briostack or Pocomos for routes, recurring service, billing and chemical records. Many add a marketing CRM for answering calls, plan sign-ups, renewals and reviews."],
      ["Why not use general field service software for pest control?","You can when you're small, but pest software is built around things general tools often lack: product and application records, recurring service intervals, termite and WDO paperwork, and commercial inspection reports."],
      ["How do I turn one-time pest customers into plans?","Offer the plan right after the first treatment, while the problem is fresh, and follow up once or twice. Explain what the plan prevents, not just what it costs."],
      ["How do pest control companies cut cancellations?","Make the work visible. A short note after each visit, a reminder before the next one and a yearly recap of what the plan covered give customers a reason to keep paying."],
      ["Can AI answer pest control calls?","Yes. It can take the details, book the visit and pass anything urgent to you. Complaints and health worries should still reach a person."],
      ["Can you set this up for my pest control company?","Yes. We set up and run a HighLevel CRM with AI answering, plan follow-up, visit notes, win-back and Google review requests, connected to your pest software through Zapier or Make where it allows."],
    ],
  },
  {
    key: "painters",
    single: "painting contractor",
    plural: "painters",
    shop: "painting business",
    what: "painting",
    marketing: "/marketing/painting",
    title: "Best CRM for Painters: PaintScout, DripJobs, Jobber, More",
    description: "The software painting contractors use: PaintScout, DripJobs, Jobber, Hover, CompanyCam and Houzz Pro, what each does, and how to keep quotes from going quiet.",
    "h1": "Best CRM for painting contractors",
    lede: "Painters have their own estimating tools, plus the field software, measuring apps and photo apps the trade has adopted. Here's what each one does, and where follow-up fits.",
    short: "many painters estimate in PaintScout or DripJobs, run crews in Jobber, measure exteriors with Hover and keep job photos in CompanyCam. A marketing CRM covers what those tools leave thin: answering every call, chasing quotes until there's an answer and bringing past customers back when it's time to repaint.",
    pains: [
      ["Every quote is a measuring job.","Walls, ceilings, trim, doors, prep and coats inside; siding area, height and access outside. Estimates take real time, so the lead has to be real and the visit has to happen."],
      ["Exterior work follows the weather.","Paint needs dry surfaces and temperatures the product allows, so the exterior season is short and rain pushes the schedule. Customers need to hear about date changes before they ask."],
      ["Quotes go quiet.","Homeowners collect several painting quotes and decide on their own timeline. Painters lose plenty of jobs to silence rather than price."],
      ["Colors stall the start.","A signed job can sit for weeks while the customer picks colors. A friendly reminder keeps the start date from slipping."],
      ["Past customers repaint.","Rooms and exteriors come due again a few years later, and a customer who liked your crew usually wants the same crew, if they remember your name."],
    ],
    tools: [
      ["PaintScout","Estimating and proposal software built for painting contractors, with fast estimates, branded proposals clients can e-sign, a sales pipeline and production scheduling.","Painting companies that want consistent, quick estimates","https://www.paintscout.com/"],
      ["DripJobs","A sales and follow-up CRM for contractors, including painters, with drip text and email follow-ups, proposals with e-signatures, payments and scheduling.","Painters who want sales follow-up and proposals in one tool","https://www.dripjobs.com/"],
      ["Jobber","Field service software with a page for painting contractors, covering quotes, crew scheduling, job costing, invoices and online payments.","Painting companies running more than one crew","https://www.getjobber.com/industries/painting-contractor-software/"],
      ["Hover","Turns phone photos of a house into a 3D model with exterior measurements, so siding and trim areas come from the model instead of a ladder and tape.","Painters who bid a lot of exteriors","https://hover.to/"],
      ["CompanyCam","A job photo app that lists painting among its trades, used for before-and-after photos, prep documentation and progress updates.","Any painter who sells with photos","https://companycam.com/"],
      ["Houzz Pro","Business software for contractors and designers that lists painters, with estimates, a CRM, scheduling and a Houzz profile for leads.","Painters who get leads from Houzz or work with designers","https://pro.houzz.com/pro"],
    ],
    sizes: [
      ["Owner estimating, one crew","Fast estimates, proposals, quote follow-up","PaintScout or DripJobs, or Jobber, plus a follow-up CRM"],
      ["Two to five crews","Crew scheduling, hours, job costing, deposits","Jobber or DripJobs, with PaintScout for estimating and CompanyCam for photos"],
      ["Mostly exteriors","Measurements without a ladder, weather reschedules","Hover for measurements, plus your job software"],
      ["Any size, quotes stalling","Quote follow-up, deposits, reviews, repaint reminders","A marketing CRM connected to your painting software"],
    ],
    fsm: "Painting tools such as PaintScout are built to turn a walkthrough into a priced, signed proposal; DripJobs leans into sales follow-up; field software such as Jobber runs crews, schedules and invoices; Hover and CompanyCam handle measuring and photos. A marketing CRM is built for the customer around those jobs: booking the estimate, chasing the decision, telling customers when rain moves their start date, asking for the review and reminding them years later that it's time to repaint. Most painters keep their estimating tool and add the CRM as the layer that catches every call and keeps quotes and past customers warm.",
    autos: [
      ["Online estimate booking","Leads pick an estimate time from your real openings and can send a few photos of the rooms or the house first, with reminders so you aren't stood up."],
      ["Quote follow-up","Short, friendly messages over two to three weeks after the proposal, stopping the moment the homeowner replies."],
      ["Deposit and color reminders","A deposit link with the approval locks the date, then a reminder to finalize colors a week or two before the start. See <a href=\"/guides/contractor-deposits\">how contractors take deposits</a>."],
      ["Rain-day reschedule text","When weather moves an exterior job, one message goes to every affected customer with the new date, so the office isn't making ten calls."],
      ["Review and photo request","After the final walk-through, a Google review request goes out, ideally with a before-and-after photo. More on <a href=\"/services/review-generation\">how we handle reviews</a>."],
    ],
    seasonal: [
      "Late winter: book exterior jobs before the spring rush",
      "Spring: exterior season opens, so follow up on last year's open exterior quotes",
      "Early fall: last call for exteriors before it gets too cold",
      "Late fall and winter: interiors, cabinets and rooms to finish before the holidays",
      "A few years after each job: a repaint or next-room check-in with past customers",
    ],
    skip: [
      "Complex job costing if you run one crew",
      "Long proposal templates nobody reads",
      "Paying for two estimating tools",
      "Generic sales CRMs built for office sales teams",
    ],
    faq: [
      ["What CRM do painters use?","Many painting contractors estimate in PaintScout or DripJobs, run crews and invoices in Jobber, measure exteriors with Hover and keep job photos in CompanyCam. Some use Houzz Pro. Many add a marketing CRM for call answering, follow-up and reviews."],
      ["What's the difference between PaintScout and DripJobs?","PaintScout is built around estimating painting jobs and producing proposals. DripJobs is built around sales follow-up and proposals for contractors across several trades. Features change, so book a demo of each with a real job you've quoted."],
      ["How do painters follow up on estimates?","Short, friendly messages over a few weeks, stopping as soon as the homeowner replies. A CRM sends them for you."],
      ["Should painters take deposits?","Many do, to lock the date. Check what's normal and allowed where you work."],
      ["Do painters need a CRM if they have PaintScout or Jobber?","Those tools handle the estimate and the job. If calls go to voicemail, quotes go quiet or past customers never hear from you again, a marketing CRM fixes that side."],
      ["Can you set this up for my painting business?","Yes. We set up HighLevel with estimate booking, quote follow-up, deposit and color reminders and review requests, and connect it to your painting software."],
    ],
  },
  {
    key: "remodelers",
    single: "remodeler",
    plural: "remodelers",
    shop: "remodeling company",
    what: "remodeling",
    marketing: "/marketing/remodeling",
    title: "Best CRM for Remodelers and Home Improvement (2026)",
    description: "The best CRM for remodelers and home improvement contractors: Buildertrend, JobTread, Houzz Pro, Leap and more, and how to keep long-cycle leads from going cold.",
    "h1": "Best CRM for remodelers and home improvement contractors",
    lede: "Remodelers have real construction software for selections, change orders and budgets. Here's what each common tool does, and why so many leads still cool off before the contract.",
    short: "most remodelers run projects in construction software such as Buildertrend or JobTread, sell with Houzz Pro or Leap, measure with Hover and document with CompanyCam. A marketing CRM covers the months before the contract: qualifying leads, booking consults and staying in touch until they're ready.",
    pains: [
      ["Design comes before price.","A kitchen or bath can't be priced until layout, scope and selections are settled, so the sale takes several meetings."],
      ["Not every lead has the budget.","A few questions about budget range and timing up front save evenings spent on consults that were never going to sign."],
      ["Selections and change orders cause friction.","Homeowners change their minds. Every change needs a price, an approval and a record, or it turns into an argument at the final payment."],
      ["Long gaps between first call and signing.","Design, financing, permits and family decisions can stretch a sale over months. Leads go cold in the gaps if nobody checks in."],
      ["The finished project is your best ad.","Neighbors watch the dumpster for weeks. Photos and a Google review turn that into the next consult."],
    ],
    tools: [
      ["Buildertrend","Construction project software with an offering for remodelers, covering selections, change orders, a client portal, schedules, estimates and job costing.","Remodelers running several projects with office staff","https://www.buildertrend.com/remodelers/"],
      ["JobTread","Estimating and project management software for remodelers, with budgets, change orders, selections, customer portals and job costing.","Remodelers who want estimates and job costing tied together","https://www.jobtread.com/who-we-serve/remodelers"],
      ["Houzz Pro","Business software for remodelers and designers with 3D floor plans, estimates, schedules, a CRM and a Houzz profile for leads.","Design-build, kitchen and bath remodelers who sell with visuals","https://pro.houzz.com/pro"],
      ["Leap","In-home sales and job software for remodeling, kitchen and bath, windows, doors and siding contractors, with on-the-spot estimates, digital contracts and financing.","Remodelers who sell at the kitchen table in one visit","https://www.leaptodigital.com/"],
      ["Hover","Scans a home with a phone into measurements and a 3D model, including interior scans of walls, cabinets and ceilings.","Remodelers who want measurements before design starts","https://hover.to/interiors/"],
      ["CompanyCam","A job photo app that lists restoration and remodeling among its trades, used for progress photos, client updates and before-and-after shots.","Every crew, from one project up","https://companycam.com/"],
    ],
    sizes: [
      ["Owner selling and running jobs","Consult booking, estimates, contracts, follow-up","JobTread or Houzz Pro, CompanyCam for photos, plus a follow-up CRM"],
      ["Design-build team, several projects","Selections, change orders, client portal, schedules","Buildertrend or JobTread"],
      ["One-visit sales (baths, windows, siding)","In-home estimate, contract and financing on the spot","Leap, with Hover for measurements"],
      ["Any size, leads cooling","Qualification, long follow-up, deposits, reviews","A marketing CRM connected to your project software"],
    ],
    fsm: "Construction software such as Buildertrend and JobTread is built for the project once it's real: budgets, selections, change orders, schedules and the client portal. Houzz Pro and Leap lean toward the sale with visuals, estimates and contracts. A marketing CRM is built for the long stretch before and after that: answering the first call, qualifying the lead, booking the consult, checking in monthly while the homeowner plans, and asking for the review and the referral at the end. Keep your project software for the build; the CRM is the layer that keeps leads warm until they sign and keeps past clients in touch.",
    autos: [
      ["Lead qualification form","A short form asks project type, budget range, timing and a few photos before you spend an evening on a consult."],
      ["Consult booking and prep reminders","Qualified leads book a consult online. The reminder asks them to have inspiration photos, rough measurements and a budget in mind, so the first meeting gets somewhere."],
      ["Proposal follow-up","After the design meeting or proposal, short check-ins over several weeks that stop the moment they reply."],
      ["Long nurture","Monthly project photos and short notes for leads planning months out, stopping when they reply. Missed the first call? <a href=\"/services/missed-call-text-back\">Missed-call text-back</a> keeps it from starting cold."],
      ["Contract, deposit and review","E-signature with a deposit link at signing, and a Google review request at project close. See <a href=\"/services/review-generation\">how we handle reviews</a>."],
    ],
    seasonal: [
      "January: planning season, check in with leads who said \"after the holidays\"",
      "Spring: kitchens, baths and outdoor projects get booked",
      "Late summer: \"want it finished before the holidays?\" to open proposals",
      "Fall and winter: basements and interior projects",
      "One year after: a check-in with every past client, and a referral ask",
    ],
    skip: [
      "Tools that need a full-time admin to keep updated",
      "Sending every lead the same message",
      "Paying for two project systems",
      "Pipelines with more stages than your sale really has",
    ],
    faq: [
      ["What CRM do remodelers use?","Many remodelers run projects in Buildertrend or JobTread, sell with Houzz Pro or Leap, measure with Hover and keep project photos in CompanyCam. Many add a marketing CRM for lead response, long follow-up and reviews."],
      ["Is Buildertrend a CRM?","Buildertrend is construction project software with sales and client features. Remodelers often add a marketing CRM for fast lead response and months-long nurture."],
      ["Buildertrend or JobTread?","Both are construction software that serve remodelers, with selections, change orders and client portals. Features change, so demo each with a real past project and see which one your team will actually keep updated."],
      ["How long should remodelers follow up with leads?","As long as the lead is real and hasn't said no. Monthly check-ins for leads planning months out work well."],
      ["Do I need a CRM if I already have project software?","Project software shines once a job is sold. If leads cool off between the first call and the contract, a marketing CRM handles that stretch."],
      ["Can you set this up for my remodeling company?","Yes. We build lead qualification, consult booking, proposal follow-up, nurture and review requests in HighLevel, connected to your project software."],
    ],
  },
  {
    key: "contractors",
    single: "contractor",
    plural: "contractors",
    shop: "contracting business",
    what: "contracting",
    marketing: "/marketing",
    title: "Best CRM for Contractors: Software by Type of Work",
    description: "Which software contractors use for service jobs, remodels and builds, plus job photos and measuring, and where a CRM fits for calls, follow-up and reviews.",
    "h1": "Best CRM for contractors",
    lede: "\"Best CRM for contractors\" has no single answer. A service contractor, a remodeler and a builder run different software. Here is what each type uses, and where a CRM fits.",
    short: "match the software to how your work runs. Short service jobs fit field software such as Jobber, Housecall Pro or ServiceTitan. Projects that run for weeks fit construction software such as Buildertrend, JobTread or Houzz Pro. Either way, a marketing CRM connected to it handles missed calls, estimate follow-up and reviews.",
    pains: [
      ["Service jobs and projects run differently.","A same-day repair needs dispatch and a quick invoice. A six-week remodel needs a budget, change orders, a schedule and a client portal. Software built for one is awkward for the other."],
      ["Calls come while you're working.","Every trade loses jobs to the phone it couldn't answer, and most callers don't leave a voicemail."],
      ["Estimates go quiet.","Bigger jobs get compared, and homeowners decide on their own schedule. Most contractors follow up once, if at all."],
      ["Job photos live on five phones.","Before and after photos, measurements and notes get scattered, which hurts when a customer questions the work or you want to show past jobs."],
      ["Past customers forget you.","Repeat work and referrals are the cheapest jobs you'll get, and they only come if you stay in touch."],
    ],
    tools: [
      ["Jobber","Quotes, scheduling, invoicing and payments for general contracting and other service-style trades.","Service-heavy contractors and small crews","https://www.getjobber.com/industries/general-contracting/"],
      ["Housecall Pro","Scheduling, estimates, invoicing and payments, with versions pitched at builders, remodelers and general contractors.","Small remodelers and service contractors","https://www.housecallpro.com/industries/general-contractor-software/"],
      ["Buildertrend","Construction management with sales tracking, scheduling, change orders, job costing and a client portal.","Established home builders, remodelers and specialty contractors","https://buildertrend.com/"],
      ["JobTread","Construction estimating, job costing and project management, with a customer portal for documents, e-signatures and online payment.","Smaller builders, remodelers and specialty contractors","https://www.jobtread.com/"],
      ["Houzz Pro","Business software for builders, remodelers and designers with estimates, takeoffs, 3D floor plans and project management.","Remodelers and design-build firms","https://pro.houzz.com/pro"],
      ["CompanyCam","A photo and video app that keeps job photos organized by project and shared with your crew and clients.","Any contractor with crews in the field","https://companycam.com/"],
      ["Hover","Turns a phone scan of a house into a 3D model with exterior measurements.","Exterior contractors such as roofing and siding","https://hover.to/"],
    ],
    sizes: [
      ["Just you, mostly service","Phone quotes, invoices, text-back, review requests","An entry plan of Jobber or Housecall Pro"],
      ["Small crew, short jobs","Scheduling, dispatch, payments, job photos","Jobber, Housecall Pro or software built for your trade, plus CompanyCam"],
      ["Projects that run for weeks","Estimates, budgets, change orders, schedules, a client portal","Buildertrend, JobTread or Houzz Pro"],
      ["Any size, leads leaking","AI answering, estimate follow-up, Google reviews, campaigns","A marketing CRM connected to your job software"],
    ],
    fsm: "Field service software such as Jobber, Housecall Pro or ServiceTitan is built around the visit: book it, send the crew, invoice it. Construction software such as Buildertrend, JobTread or Houzz Pro is built around the project: estimate, budget, change orders, schedule and a portal the client logs into. A marketing CRM is built around the person before and after the job: answering the first call, following up on the estimate, asking for the Google review and checking in a year later. Your job software stays the record of the work; the CRM is the layer that catches every call and keeps quotes and past customers warm.",
    autos: [
      ["Missed-call text-back","A text in seconds when you can't pick up, so the caller waits for you instead of calling the next contractor. Run your numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["AI answering after hours","Nights and weekends, the AI takes the details, asks what kind of job it is, and books an estimate visit or passes urgent calls to you. See the <a href=\"/services/ai-answering-service\">AI answering service</a>."],
      ["Estimate follow-up","Short messages after the estimate goes out, spaced over a few weeks for bigger jobs, that stop on reply. See <a href=\"/guides/how-to-follow-up-on-an-estimate\">how to follow up on an estimate</a>."],
      ["Google review request after every job","A review request when the job closes or the final invoice is paid. See <a href=\"/guides/how-to-get-more-google-reviews\">how to get more Google reviews</a>."],
      ["Seasonal and referral campaigns","The right offer to the right past customers at the right time, plus a referral ask after the review. See the <a href=\"/guides/home-service-marketing-calendar\">home service marketing calendar</a>."],
    ],
    seasonal: [
      "Late winter: reach past customers before spring project season fills up",
      "Spring and summer: exterior work such as roofs, siding, decks and fences",
      "Fall: interior projects and anything that has to finish before the holidays",
      "A year after each job: a check-in and a referral ask",
      "Win back customers you haven't heard from in two years",
    ],
    skip: [
      "CRMs built for software sales teams",
      "Construction project software if most of your jobs finish in a day",
      "Features you'll set up \"someday\"",
      "Two tools that do the same job",
    ],
    faq: [
      ["What CRM do contractors use?","Service contractors mostly use field software such as Jobber, Housecall Pro or ServiceTitan. Builders and remodelers tend to use construction software such as Buildertrend, JobTread or Houzz Pro. Many also use CompanyCam for job photos and Hover for exterior measurements, and add a marketing CRM such as HighLevel for calls, follow-up and reviews."],
      ["What's the difference between a CRM and field service software?","Field service software manages jobs: schedules, quotes, invoices. A CRM manages people: leads, follow-up, reviews and repeat work."],
      ["Should I use field service software or construction software?","If your jobs run for weeks with budgets, change orders and a client who wants updates, construction software such as Buildertrend or JobTread is built for that. If most jobs finish in a day or two, field service software such as Jobber or Housecall Pro is usually simpler."],
      ["Is GoHighLevel good for contractors?","It's strong for lead capture, follow-up, booking, texting and reviews. It isn't built for dispatch, change orders or job costing, so contractors usually keep job software too."],
      ["Can you set this up for my contracting business?","Yes. We set up and run a HighLevel CRM with the automations for your trade, connected to the software you already use."],
    ],
  },
  {
    key: "garage-door-companies",
    single: "garage door company",
    plural: "garage door companies",
    shop: "garage door business",
    what: "garage door repair",
    marketing: "/marketing/garage-door-repair",
    title: "Garage Door CRM Software: 5 Best Picks Compared (2026)",
    description: "Garage door CRM and customer management software compared: Housecall Pro, Workiz, ServiceTitan or Service Fusion for dispatch, Clopay's MyDoor, and a CRM for calls.",
    "h1": "Best CRM for garage door companies: 5 picks compared",
    lede: "Garage door work is mostly urgent repairs plus some big door and opener sales. Here's the software garage door companies run, what each piece does, and where a CRM fits.",
    short: "most garage door companies run dispatch software (Housecall Pro, Workiz, ServiceTitan, Service Fusion or Jobber) and, if they sell new doors, a manufacturer's quoting tool such as Clopay's MyDoor. What those don't cover well is answering every call fast, chasing door and opener quotes, and bringing past customers back for a tune-up.",
    pains: [
      ["The first company to answer usually gets the job.","A broken spring or a door off its track means a car stuck inside. The homeowner calls down the list until someone picks up."],
      ["Callers want a price before you've seen the door.","\"How much for a spring?\" is hard to answer on the phone. Quote badly and they hang up; quote too low and your tech has to explain the difference in the driveway."],
      ["The repair visit is where the bigger sale starts.","Worn rollers, frayed cables or an old opener show up on a spring call. Good, better and best options on the tech's phone let the homeowner choose without pressure."],
      ["New doors take a design talk and a wait.","Homeowners want to see styles and colors on their own house, then wait weeks for the door to arrive. Without follow-up, a new-door quote gets forgotten."],
      ["Homeowners are wary.","Garage door repair is a heavily advertised search, and many people have heard of bait-and-switch pricing. Real Google reviews, a local presence and a straight answer on the phone set you apart."],
    ],
    tools: [
      ["Housecall Pro","Scheduling, dispatch, a flat-rate price book and estimates the customer signs on their phone, with support for recurring tune-ups and safety checks.","Owner-operators and small fleets","https://www.housecallpro.com/industries/garage-door-software/"],
      ["Workiz","Field service software with a garage door setup: dispatch, a price book, good-better-best proposals techs build on their phones, and a built-in phone system.","Repair shops that live on the phone","https://www.workiz.com/industries/garage-door/"],
      ["ServiceTitan","A full platform for larger shops: dispatch, price books, memberships, reporting, plus commercial proposals and service agreements.","Bigger residential and commercial operations","https://www.servicetitan.com/garage-door-software"],
      ["Service Fusion","Dispatch, estimates from preloaded line items, payments in the field, GPS tracking with a \"track my tech\" link, and call recording.","Growing shops adding techs","https://www.servicefusion.com/garage-door-software"],
      ["Clopay MyDoor","Clopay's dealer tool for showing doors, quoting and ordering. It now works inside ServiceTitan Mobile, so a tech can quote a new door in the driveway.","Clopay dealers selling new doors","https://www.servicetitan.com/partners/clopay"],
      ["Clopay EZDoor","A free homeowner visualizer: upload a photo of the house, try door styles and colors, then email the specs to a local dealer for a quote.","Dealers who want quote requests that arrive with a door picked out","https://www.clopaydoor.com/Pressreleases/details/2025/06/27/find-a-garage-door-get-a-quote-with-clopays-new-ezdoor-visualizer"],
    ],
    sizes: [
      ["Owner and a van","Calls answered, fast booking, a price book, card payments","Housecall Pro, Workiz or Jobber, plus missed-call text-back"],
      ["Three to ten techs","A dispatch board, good-better-best options on the tech's phone, call recording","Workiz, Service Fusion or Housecall Pro"],
      ["Large or commercial work","Service agreements, commercial proposals, reporting by tech","ServiceTitan, with Clopay MyDoor if you're a Clopay dealer"],
      ["Any size, calls slipping","24/7 answering, door and opener quote follow-up, tune-up reminders, reviews","A marketing CRM connected to your field software"],
    ],
    fsm: "Dispatch software such as Housecall Pro, Workiz, ServiceTitan or Service Fusion is built to get a tech to the door with the right price book and get paid before he leaves. Manufacturer tools such as Clopay's MyDoor help sell and order new doors. None of them answers the phone at 9 pm on a Sunday, follows up on a new-door quote for two weeks, or reminds last year's spring customer that the door is due for a tune-up. That's the job of a marketing CRM. Keep the dispatch software; add the layer that catches the call and keeps past customers coming back.",
    autos: [
      ["24/7 AI answering","Answers every call, asks what's wrong (spring, cable, opener, off track), takes the address and books the visit, or sends a door stuck open at night straight to your on-call tech. See <a href=\"/services/ai-answering-service\">how AI answering works</a>, and <a href=\"/guides/local-services-ads-vs-google-ads\">Local Services Ads vs Google Ads</a> if you're paying for those calls."],
      ["Missed-call text-back","If a call still slips, a text goes out in seconds: \"Sorry we missed you. Is your door stuck open or closed?\" Most people reply instead of calling the next listing. Run your own numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["New door and opener quote follow-up","Short messages over one to two weeks after a replacement quote, with a photo of a similar door you installed nearby. It stops the moment they reply."],
      ["Yearly tune-up reminder","A year after any visit, past customers get a tune-up and safety check offer. It fills slow weeks with work you already know how to price."],
      ["Review request after every job","A Google review request by text the same day, while they're glad the door works. See <a href=\"/services/review-generation\">review generation</a>."],
    ],
    seasonal: [
      "Fall, before the first cold snap: tune-ups, lubrication and spring checks",
      "Early winter: weather seal and bottom seal replacements",
      "Spring: new doors and opener upgrades, when homeowners start outside projects",
      "Every year: a tune-up and safety check reminder on the anniversary of each visit",
      "Customers with older openers: replacement offers with newer safety and smartphone features",
    ],
    skip: [
      "A second phone system if your dispatch software already records calls",
      "Generic sales pipelines built for long business-to-business deals",
      "Anything that adds steps between the call and the booked visit",
      "Paying for dispatch twice",
    ],
    faq: [
      ["What CRM do garage door companies use?","For dispatch and payments, common choices are Housecall Pro, Workiz, ServiceTitan, Service Fusion and Jobber. Clopay dealers often quote new doors with Clopay's MyDoor, which also works inside ServiceTitan Mobile. Many add a marketing CRM for 24/7 answering, quote follow-up, tune-up reminders and reviews."],
      ["Is ServiceTitan right for a small garage door company?","It's built for larger operations, with a setup process to match. Owner-operators and small fleets often find Housecall Pro, Workiz or Jobber easier to start with, and move up when dispatch gets complicated."],
      ["Should I give prices over the phone?","Many garage door companies give a service-call fee or a range and price the repair on site, because the problem isn't always what the caller thinks. Whatever you choose, say it the same way every time. A written script or AI answering helps with that."],
      ["Can AI answer garage door repair calls?","Yes. It can ask what's wrong, take the address, book the visit and pass urgent calls, like a door stuck open at night, straight to you."],
      ["How do garage door companies get repeat business?","Yearly tune-up reminders, opener upgrade offers to customers with older units, and staying in touch after a repair. Most homeowners don't think about the door until it breaks, so a reminder is often all it takes."],
      ["Can you set this up for my garage door company?","Yes. We set up HighLevel with AI answering, missed-call text-back, quote follow-up, tune-up reminders and Google review requests, and connect it to Housecall Pro on its plan that allows integrations, to Jobber, or to other dispatch software through Zapier or Make."],
    ],
  },
  {
    key: "tree-service",
    single: "tree service",
    plural: "tree service companies",
    shop: "tree service business",
    what: "tree service",
    marketing: "/marketing/tree-service",
    title: "Best CRM for Tree Service: ArboStar, SingleOps and More",
    description: "The software tree service companies use: ArboStar, SingleOps, Arborgold, ArborNote and Jobber, what each does, and how to catch storm calls and quiet quotes.",
    "h1": "Best CRM for tree service companies",
    lede: "Tree care has software built for arborists: tree-by-tree estimates, tree inventories, crew and equipment scheduling. Here's what each common tool does, and what still slips through.",
    short: "tree service companies commonly run on arborist software such as ArboStar, SingleOps or Arborgold, map trees in ArborNote for commercial work, or use Jobber for a simpler setup. A marketing CRM covers the phone and the follow-up: storm calls answered, quotes chased and plant health customers reminded every year.",
    pains: [
      ["Storms flood the phone.","After a big storm the calls pile up: trees on roofs, cars and fences. You need every caller's address and how urgent it is, even while you're in a tree."],
      ["Every quote needs a site visit.","Tree size, lean, what's underneath and whether the chipper, bucket truck or crane can reach it all decide the price. Grouping estimates by area saves whole days."],
      ["Equipment shapes the schedule.","A crane day, a bucket truck and a stump grinder all have to line up with the right crew. Customers need to know when their date moves."],
      ["Removals get compared.","Big removals are expensive and homeowners get several bids. The company still following up two weeks later often wins."],
      ["Plant health care is the repeat work.","Pruning cycles, fertilization and treatments bring customers back every year, but only if someone reminds them."],
    ],
    tools: [
      ["ArboStar","Business software built for tree care and landscaping companies, with a CRM, estimates with automated follow-ups, crew scheduling, a live GPS job map and equipment management.","Tree companies with office staff and several crews","https://arbostar.com/"],
      ["SingleOps","Software built specifically for tree care, with tree inventory, estimating, automated client follow-ups, scheduling and routing, crew work orders and plant health care.","Arborist companies with plant health care programs","https://granum.com/singleops/"],
      ["Arborgold","Field service software for green industry businesses, including tree care and plant health care, with bidding, scheduling, routing, job costing and crew apps.","Tree companies that also do lawn, PHC or snow","https://www.arborgold.com/"],
      ["ArborNote","Tree mapping and inventory software that places each tree on a GPS map and builds estimates, proposals and work orders from it.","Commercial, HOA and municipal tree work","https://www.arbornote.com/"],
      ["Jobber","General field service software with a tree care page, covering quotes, crew scheduling, a field app, automated follow-ups and online invoices.","Owner-operators and small crews","https://www.getjobber.com/industries/tree-care-software/"],
    ],
    sizes: [
      ["Owner and one crew","Call capture, estimate visits, quotes, invoices","Jobber, plus a follow-up CRM"],
      ["Several crews and equipment","Crew and equipment scheduling, tree-by-tree estimates, routing","ArboStar, SingleOps or Arborgold"],
      ["Commercial, HOA or municipal","Tree inventories, maps, multi-year work plans","ArborNote or SingleOps"],
      ["Any size, quotes stalling","AI answering, quote follow-up, plant health reminders, reviews","A marketing CRM connected to your tree software"],
    ],
    fsm: "Arborist software such as ArboStar, SingleOps and Arborgold is built for the tree work itself: tree-by-tree estimates, inventories, plant health programs, crews, routes and equipment. ArborNote adds mapping for larger properties, and Jobber covers the basics for smaller outfits. A marketing CRM is built for the customer around the work: answering every storm call, booking estimate visits, following up on removal quotes and reminding plant health customers when it's time. Keep the tree software that runs your crews; the CRM is the layer that catches every call and keeps quotes and past customers warm.",
    autos: [
      ["Storm-day answering","<a href=\"/services/ai-answering-service\">AI answering</a> takes every caller's address and what's damaged, asks whether anyone is in danger, tells callers to contact the utility about downed lines, flags emergencies and books estimate visits."],
      ["Estimate booking by area","Leads book estimate visits on the days you're in their part of town, with a request for a photo of the tree and a reminder the day before."],
      ["Quote follow-up","Short messages over two weeks after a removal or pruning quote, stopping the moment they reply."],
      ["Plant health and pruning reminders","Each customer gets a reminder when their treatment window or pruning cycle comes around, so repeat work books itself."],
      ["Review request after cleanup","A Google review request after the job, with a before-and-after photo if they like. See <a href=\"/services/review-generation\">how we handle reviews</a>."],
    ],
    seasonal: [
      "Late winter: dormant-season pruning, and oak pruning in areas with oak wilt",
      "Spring: plant health care programs start",
      "Before storm or hurricane season: hazard tree checks for past customers",
      "After every storm: a check-in with past customers in the affected area",
      "Fall and winter: removals and crane work, and frozen ground in cold areas makes backyard access easier",
    ],
    skip: [
      "Generic sales CRMs built for office sales teams",
      "Messages that keep going after a reply",
      "Tree inventory mapping if you mostly do one-off residential jobs",
      "Complex tools for a one-crew company",
    ],
    faq: [
      ["What CRM do tree service companies use?","Common choices are arborist software such as ArboStar, SingleOps and Arborgold, ArborNote for tree mapping on larger properties, and Jobber for smaller crews. Many add a marketing CRM for answering, follow-up and reviews."],
      ["Should a tree service use arborist software or Jobber?","Arborist software adds tree-specific features such as tree inventories, plant health care programs and equipment scheduling. Jobber is general and simpler. Pick by how much of your work is plant health care and multi-crew scheduling."],
      ["How do tree services handle storm calls?","With AI answering or missed-call text-back, so every caller's address and problem is captured and urgent jobs are flagged."],
      ["Do tree services need a CRM?","Once quotes start slipping, storm calls go unanswered or plant health customers forget to rebook, yes."],
      ["Can you set this up for my tree service?","Yes. We build storm answering, estimate booking, quote follow-up, plant health reminders and review requests in HighLevel, connected to your tree software."],
    ],
  },
  {
    key: "pressure-washing",
    single: "pressure washing company",
    plural: "pressure washing companies",
    shop: "pressure washing business",
    what: "pressure washing",
    marketing: "/marketing/pressure-washing",
    title: "Best CRM for Pressure Washing Companies (2026 Guide)",
    description: "Pressure washing software compared: Jobber, Housecall Pro, ResponsiBid and QuoteIQ for quoting by the square foot, and how to rebook last year's customers.",
    "h1": "Best CRM for pressure washing businesses",
    lede: "Pressure washing is quoted from a satellite view, priced by the square foot and repeated every year. Here's what owners use to quote and schedule, and how to keep last year's customers coming back.",
    short: "most pressure washing companies run Jobber or Housecall Pro for scheduling and invoices, and many add a quoting tool such as ResponsiBid for instant website quotes or QuoteIQ for satellite measuring. The part that usually leaks is the yearly rebook and the follow-up on quotes that never got an answer.",
    pains: [
      ["Most quotes start on a satellite map.","Driveways, patios and house walls get measured from aerial imagery before anyone drives out. Fast, accurate measuring decides whether you can quote the same day."],
      ["Soft wash and pressure wash are priced differently.","Roofs and siding get low-pressure chemical cleaning; concrete gets surface cleaners and hot water. One flat price per job hides which surfaces actually make money."],
      ["Weather moves the schedule.","Rain, freezing temperatures and wind push jobs around, especially roof work. Every reschedule is a message that has to go out the same morning."],
      ["Bundles make the ticket.","A house wash plus driveway, gutters, windows or a roof clean turns a small job into a good day. Quotes that show options sell more of them."],
      ["Every customer repeats, and so do commercial pads.","Houses green up again, and storefronts, dumpster pads and drive-thrus often want monthly or quarterly service. Remind homeowners yearly and put commercial work on a schedule."],
    ],
    tools: [
      ["Jobber","General field service software with a pressure washing setup: online booking, quotes with photos and optional add-ons, routing, before-and-after photos and invoicing.","Owner-operators to multi-rig companies","https://www.getjobber.com/industries/pressure-washing-software/"],
      ["Housecall Pro","Field service software with a pressure washing setup: recurring washes, rain-delay rescheduling, price book quotes with options and photo invoices.","Owner-operators and growing crews","https://www.housecallpro.com/industries/pressure-washing-software/"],
      ["ResponsiBid","Quoting software for exterior cleaning: instant website quotes, packages and add-ons, proposals and automatic quote follow-up. It connects to Jobber and Housecall Pro.","Companies that want customers to price jobs online","https://www.responsibid.com"],
      ["QuoteIQ","Field service app with satellite measuring (MapMeasure Pro) for square footage and perimeter, plus estimates, scheduling and invoicing.","Owner-operators who quote from a map","https://myquoteiq.com"],
      ["GorillaDesk","Route-based field service software that lists pressure washing among its trades, with recurring scheduling and subscription billing.","Companies with recurring commercial routes","https://gorilladesk.com"],
    ],
    sizes: [
      ["Owner operator","Satellite measuring, fast quotes, booking, invoices","QuoteIQ, Jobber or Housecall Pro"],
      ["Several rigs","Crew scheduling, routing, price books, job photos","Jobber or Housecall Pro, with ResponsiBid for instant quotes"],
      ["Commercial routes","Recurring monthly or quarterly service, autopay","Jobber, Housecall Pro or GorillaDesk"],
      ["Any size, slow season or quiet quotes","Yearly rebook reminders, quote follow-up, add-on offers, reviews","A marketing CRM connected to your software"],
    ],
    fsm: "Jobber, Housecall Pro, QuoteIQ and ResponsiBid are built to price and run the job: measure, quote, schedule around the weather, collect payment. Some include quote follow-up and review requests of their own. A marketing CRM like HighLevel is built around the customer over the years: catching the call while the machine is running, nudging the quote that went quiet, rebooking last spring's house wash and offering the roof clean they didn't buy. For a pressure washing company the practical split is to keep the quoting and scheduling tool you like and let the CRM handle calls, rebooking and reviews from the same customer list.",
    autos: [
      ["Missed-call text-back while you're spraying","You can't hear the phone over an engine. A text in seconds asks for the address and what needs cleaning, so you can measure it on the map and quote back. See <a href=\"/services/missed-call-text-back\">missed-call text-back</a>."],
      ["Quote follow-up with options","Quotes that haven't been accepted get two or three short reminders over a week or two, stopping on reply. The last one can mention the add-on they skipped."],
      ["Yearly rebook reminder","Eleven or twelve months after the job: \"Time for this year's house wash? Reply YES and we'll get you on the schedule.\""],
      ["Add-on offers to past customers","Driveway customers get a house wash offer; house wash customers get gutters or a roof soft wash, if you do them."],
      ["Review request with the after photo","A Google review request the day of the job, with your before-and-after photo attached. See <a href=\"/services/review-generation\">review generation</a>."],
    ],
    seasonal: [
      "Early spring: house washes as mildew and algae show after winter",
      "Late spring: pollen washes and deck cleaning before summer",
      "Summer: driveways, patios, pool decks and fences",
      "Fall: gutters, roof soft washing and curb appeal before the holidays",
      "Winter, where it's mild: commercial flatwork, and holiday lighting if you offer it",
    ],
    skip: [
      "Long quote forms customers abandon",
      "Generic sales CRMs with deal stages",
      "Paying for two scheduling tools",
      "Texting lists of people who never contacted you (it breaks texting rules)",
    ],
    faq: [
      ["What CRM do pressure washing companies use?","Many run Jobber or Housecall Pro for scheduling, quotes and invoices. Some add ResponsiBid for instant website quotes, or use QuoteIQ for satellite measuring. A marketing CRM is often added for missed calls, quote follow-up, yearly rebooking and reviews."],
      ["How do pressure washing companies quote without a site visit?","Most measure from satellite imagery, either with a measuring feature in their quoting app, such as QuoteIQ's MapMeasure Pro, or with free map tools, then price by square foot or by surface. Photos from the customer catch stains, access and oxidation the map won't show."],
      ["Should pressure washers offer instant online quotes?","For standard jobs like house washes and driveways, it helps. Tools like ResponsiBid let customers build a price on your site. Larger or unusual jobs still need a look."],
      ["How do pressure washing companies get repeat customers?","Remind every past customer about a year later with a simple reply-to-book message, and offer the add-on they skipped last time."],
      ["Is GoHighLevel good for pressure washing?","For calls, quote follow-up, rebooking and reviews, yes. It isn't built for satellite measuring, routing or price books, so most owners keep a field service or quoting tool for that."],
      ["Can you set this up for my pressure washing business?","Yes. We set up and run a HighLevel CRM with missed-call text-back, quote follow-up, yearly rebook reminders and Google review requests, connected to Jobber directly, to Housecall Pro on its plan that allows integrations, or to other tools through Zapier or Make."],
    ],
  },
  {
    key: "fence-companies",
    single: "fence company",
    plural: "fence companies",
    shop: "fence business",
    what: "fencing",
    marketing: "/marketing/fence-companies",
    title: "Best CRM for Fence Companies: The Software Fence Pros Use",
    description: "The software fence companies use: Fence Cloud, ArcSite and Visual Fence Pro for estimates, Jobber or JobNimbus for jobs, and a CRM for calls and follow-up.",
    "h1": "Best CRM for fence companies",
    lede: "Most fence companies run two kinds of software: one to measure and price the fence, one to run the crews. Here's what each does, which tools fence contractors use, and where a CRM fits.",
    short: "there isn't one tool that does it all. Most fence companies pair an estimating tool that measures the run and builds the material list (Fence Cloud, ArcSite or Visual Fence Pro) with job software for scheduling and invoices (Jobber or JobNimbus). The gap both leave is the phone and the follow-up: calls you miss while setting posts, and quotes that go quiet.",
    pains: [
      ["Every quote starts with a measurement.","You walk the line, count posts, corners and gates, and turn it into a material list. Doing that by hand at night is where quotes get slow and mistakes creep in."],
      ["The homeowner is comparing three bids.","They're weighing vinyl against wood against aluminum, and your price against two others. The company that explains the options clearly and follows up usually wins."],
      ["Lots of steps sit between yes and install.","811 locates, HOA approval, permits, sometimes a survey, then materials. Weeks can pass, and a customer who hears nothing starts to wonder if they picked the right company."],
      ["Property lines cause trouble.","Many customers don't know exactly where their line is. Settling it before the dig, and putting it in writing, saves arguments with neighbors later."],
      ["Spring hits all at once.","Leads pile up just as crews get busiest, so calls go to voicemail and estimates wait days. That's when most jobs are lost."],
    ],
    tools: [
      ["Fence Cloud","Estimating software made only for fence companies: pick the fence style and run lengths and it builds the material list and the price.","Fence companies that want estimating built around fence materials","https://fence.cloud/"],
      ["ArcSite","Draw the fence to scale over a satellite view on a tablet, count posts, panels and gates from the drawing, and hand over a proposal and take the deposit on site. It is the American Fence Association's software partner.","Salespeople who quote in the customer's yard","https://arcsite.com/industries/fencing"],
      ["Visual Fence Pro","Draw fence lines on a satellite map by address and get the material list, with a visualizer that shows the new fence on the customer's yard.","Owners who want to price some jobs before driving out","https://www.visualfencepro.com/"],
      ["Jobber","General field service software with a fence setup: quotes with optional upgrades, online approval and deposits, crew scheduling, checklists and invoices.","Small and mid-size crews that want one simple job app","https://getjobber.com/industries/fence-software/"],
      ["JobNimbus","A contractor CRM and job board, best known in roofing, that offers a fence version for tracking each job from lead to install.","Fence companies running many jobs through stages","https://www.jobnimbus.com/industries/fence-software"],
    ],
    sizes: [
      ["Owner who sells and installs","Fast measuring, quotes from the truck, deposits, a customer list","Visual Fence Pro or ArcSite for the drawing, Jobber for quotes and invoices, plus missed-call text-back"],
      ["A salesperson and two or three crews","A material list every crew trusts, a shared schedule, locate and permit tracking","Fence Cloud or ArcSite for estimating, Jobber or JobNimbus for jobs"],
      ["Several crews and a yard of material","Supplier catalogs, gate cut sheets, job stages from sale to install","Fence Cloud with Jobber or JobNimbus, and QuickBooks"],
      ["Any size, quotes going quiet","Every call answered, follow-up for weeks, updates between sale and install, reviews","A marketing CRM connected to your job software"],
    ],
    fsm: "Fence estimating tools such as Fence Cloud, ArcSite and Visual Fence Pro are built to get the fence right: the length, the posts, the gates and the price. Job software such as Jobber or JobNimbus is built to schedule crews and send invoices. Neither is built to catch the call you miss while you're running an auger, to keep checking in on a quote for three weeks, or to ask every customer for a Google review. That's the job of a marketing CRM, and it works alongside the tools above rather than replacing them.",
    autos: [
      ["Missed-call text-back","\"Sorry we missed you, we're on an install. Is this about a new fence or a repair?\" goes out in seconds, so a spring caller doesn't move on to the next fence company. See <a href=\"/services/missed-call-text-back\">how missed-call text-back works</a>."],
      ["Address and photo request before the estimate","New leads get a text asking for the address, a photo of the yard and what the fence is for: pets, privacy or a pool. You arrive knowing the job, or price it from the satellite view first."],
      ["Quote follow-up that stops on reply","Short messages over two to three weeks after the quote: a note on material choices, your next open install dates, a simple check-in. It stops the moment they answer."],
      ["Sale-to-install updates","Automatic texts as the job moves: locates called in, HOA or permit approved, materials ordered, install date set. Fewer \"any update?\" calls and fewer cancellations."],
      ["Review request after install","A Google review request the day the fence goes in, while the neighbors are looking at it. See the <a href=\"/guides/fence-company-marketing-guide\">fence company marketing guide</a> for the rest."],
    ],
    seasonal: [
      "Late winter: message last year's unsold quotes before the spring rush",
      "Spring: privacy and pet fences, when most homeowners start calling",
      "Late spring: pool fences and self-closing gates before swimming season",
      "Late summer and fall: staining and sealing offers to wood fence customers",
      "After big storms: repair offers to past customers in the area",
    ],
    skip: [
      "A second estimating tool when your fence software already builds the material list",
      "Generic sales CRMs with deal stages that don't match locates, permits and installs",
      "Job costing modules a one-crew company won't keep up",
      "Follow-up that keeps texting after the customer has answered",
    ],
    faq: [
      ["What CRM do fence companies use?","For estimating, fence-specific tools such as Fence Cloud, ArcSite and Visual Fence Pro are common: they measure the run and build the material list. For running jobs, many use Jobber or JobNimbus. Many add a marketing CRM for missed calls, quote follow-up and reviews, because estimating and job tools aren't built for that."],
      ["Do I need fence-specific estimating software?","If you build material lists by hand in the evening, it usually pays off. Tools made for fence know posts, rails, panels, gates and hardware, so the list comes out of the drawing instead of your notebook. A one-crew shop doing mostly one style can start with Jobber's quotes."],
      ["Can I quote a fence from a satellite view?","Often, for a first price. Visual Fence Pro and ArcSite both let you draw on satellite imagery. Most companies still confirm on site, because grade changes, trees, old posts and the real property line don't show from above."],
      ["How long should a fence company follow up on a quote?","Two to three weeks of short, useful messages is a good start, stopping when the customer replies. Many fence buyers are waiting on an HOA, a neighbor or a budget, so a later check-in can still win the job."],
      ["Should fence companies take deposits?","Many do, to cover materials ordered for that job. Some states limit how much a contractor can collect up front, so check what's allowed where you work."],
      ["Can you set this up for my fence company?","Yes. We set up HighLevel with missed-call text-back, AI answering, quote follow-up, install updates and Google review requests, and connect it to Jobber, or to your other software through Zapier or Make. Your estimating tool stays as it is."],
    ],
  },
  {
    key: "concrete-contractors",
    single: "concrete contractor",
    plural: "concrete contractors",
    shop: "concrete business",
    what: "concrete work",
    marketing: "/marketing/concrete-contractors",
    title: "Best CRM for Concrete Contractors: Software Guide (2026)",
    description: "The software concrete contractors use: ArcSite or QuoteIQ to measure and bid, Jobber, Projul or JobTread to run pours, and a CRM for calls and bid follow-up.",
    "h1": "Best CRM for concrete contractors",
    lede: "Concrete work is measured, priced by the square foot and the yard, and scheduled around trucks and weather. Here's the software concrete contractors use and where a CRM fits.",
    short: "most residential concrete contractors pair a measuring and estimating tool (ArcSite or QuoteIQ, which both measure from a satellite view) with job software for scheduling and invoices (Jobber, Projul or JobTread). What those don't handle well is the phone during a pour, the driveway bid that sits for a month, and the past customer whose patio is due for sealing.",
    pains: [
      ["Every bid is math.","Square feet, thickness, yards, base, rebar or mesh, forms, finish and tear-out. Measuring from a satellite view and pricing from saved numbers keeps bids consistent and your evenings free."],
      ["Pour day depends on things you don't control.","The ready-mix plant, the pump, the inspector and the weather all have to line up. When rain moves a pour, every customer that day needs to know fast."],
      ["You can't answer the phone during a pour.","Concrete doesn't wait. Calls that come in while you're finishing a slab go to voicemail, and that caller may not try twice."],
      ["Big bids sit a long time.","A new driveway or a stamped patio is a big purchase. Homeowners get several bids and think about it for weeks."],
      ["Finish options change the price.","Broom, exposed aggregate, colored or stamped. Showing the options on one bid lets the customer choose instead of shopping your price."],
    ],
    tools: [
      ["ArcSite","Draw driveways, patios and slabs over a satellite view, get square footage and cubic yards from the drawing, and turn it into a proposal with good, better and best options.","Contractors who bid in the customer's driveway","https://www.arcsite.com/industries/concrete"],
      ["QuoteIQ","A flatwork-focused app that measures areas on a satellite map, prices by the square foot with finish upcharges, takes deposits and shows the forecast on the schedule.","Small residential flatwork crews","https://myquoteiq.com/industries/concrete-contractor-software/"],
      ["Jobber","General field service software with a concrete setup: quotes with automatic follow-up and deposits, jobs with several visits for forming, pouring and finishing, and invoices.","Owner-run crews that want one simple job app","https://getjobber.com/industries/concrete-contractor-software/"],
      ["Projul","Construction software with concrete features: pour scheduling around weather and batch plant lead times, yardage in estimates, job costing for rebar and forms, and a client portal.","Growing crews doing flatwork and structural work","https://projul.com/industries/concrete-contractor/"],
      ["JobTread","Estimating and project software with a cost catalog, takeoffs, proposals, job costing and a customer portal, used by outdoor living and specialty contractors.","Concrete companies doing larger patios and outdoor living projects","https://www.jobtread.com/"],
    ],
    sizes: [
      ["Owner who bids and pours","Quick measuring, square-foot pricing, deposits, a customer list","QuoteIQ or ArcSite for measuring, or Jobber for quotes and invoices, plus missed-call text-back"],
      ["Two or three crews","Pour scheduling, multi-day jobs, crew time, job costing","Jobber or Projul, with ArcSite for bids"],
      ["Larger or mixed residential and commercial","Batch plant and pump coordination, inspections, change orders","Projul or JobTread"],
      ["Any size, bids going quiet","Calls answered during pours, long bid follow-up, weather texts, reviews","A marketing CRM connected to your job software"],
    ],
    fsm: "Estimating tools such as ArcSite and QuoteIQ get the measurement and the price right. Job software such as Jobber, Projul or JobTread schedules pours and sends invoices. None of them is built to answer the phone while you're finishing a slab, to keep checking in on a driveway bid for a month, or to remind a customer from three summers ago that their stamped patio needs resealing. A marketing CRM does that part and shares the customer list with your job software.",
    autos: [
      ["Missed-call text-back during pours","\"Sorry we missed you, we're on a pour. Is this for a driveway, a patio or a repair?\" goes out in seconds. See <a href=\"/services/missed-call-text-back\">missed-call text-back</a> and run your numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Address and photo request","New leads get a text asking for the address and photos of the area. You can measure from the satellite view and send a ballpark before the site visit."],
      ["Bid follow-up that stops on reply","Short messages over three to four weeks: what's included, the finish options, when your calendar fills. It stops the moment they answer."],
      ["Weather reschedule texts","When rain or cold moves a pour, one message reaches every customer booked that day, with the new date or a link to pick one."],
      ["Review request after the pour","A Google review request once the forms are off and the site is clean, with a photo of the finished work. See <a href=\"/services/review-generation\">review generation</a>."],
    ],
    seasonal: [
      "Late winter: message last year's unsold bids before the season opens",
      "Spring: driveways, walkways and patios",
      "Summer: stamped and decorative patios for outdoor living",
      "Early fall: last call for pours before cold weather",
      "Every few years: resealing offers to stamped and decorative concrete customers",
    ],
    skip: [
      "Commercial takeoff software built for plan sets, if you mostly pour driveways and patios",
      "Generic sales CRMs with stages that don't match bid, schedule and pour",
      "Two estimating tools that both measure the same driveway",
      "Tools that need an office manager to run",
    ],
    faq: [
      ["What CRM do concrete contractors use?","Many residential concrete contractors measure and bid with ArcSite or QuoteIQ and run jobs in Jobber, Projul or JobTread. Many add a marketing CRM for missed calls, bid follow-up, weather texts and reviews, because estimating and job tools aren't built for that."],
      ["Can I measure a driveway from a satellite view?","For a first number, often yes. ArcSite and QuoteIQ both let you outline areas on satellite imagery. Confirm on site, because slope, base, tear-out and truck access don't show from above."],
      ["How do I figure cubic yards for a slab?","Multiply length by width in feet, then by thickness in feet, and divide by 27. A 4-inch slab is a third of a foot thick. Add a waste allowance on top. Good estimating software does this from the drawing."],
      ["How long should I follow up on a concrete bid?","Three to four weeks of short, useful messages is reasonable for a driveway or patio, stopping when they reply. Big concrete jobs often wait on a budget, a spouse or another project at the house."],
      ["Can a CRM handle weather delays?","Yes. One message can reach everyone booked that day, with a link to pick a new date."],
      ["Can you set this up for my concrete business?","Yes. We set up HighLevel with missed-call text-back, AI answering, bid follow-up, weather texts and Google review requests, and connect it to Jobber directly or to your other software through Zapier or Make."],
    ],
  },
  {
    key: "deck-builders",
    single: "deck builder",
    plural: "deck builders",
    shop: "deck building business",
    what: "deck building",
    marketing: "/marketing/deck-builders",
    title: "Best CRM for Deck Builders: Design and Job Software Guide",
    description: "The software deck builders use: ArcSite, Chief Architect and free Trex, TimberTech and Simpson planners for design, JobTread or Buildertrend for jobs.",
    "h1": "Best CRM for deck builders",
    lede: "Deck builders sell with drawings and build in a short season. Here's the design, estimating and job software deck builders use, and where a CRM fits.",
    short: "most deck builders use two or three tools: a design tool to show the deck and get the framing and material list right (ArcSite, Chief Architect, or the free Trex, TimberTech and Simpson Strong-Tie planners), and job software for proposals, schedules and payments (JobTread, Buildertrend or Jobber). The missing piece is usually follow-up: winter leads who aren't ready yet, and past clients who could send you the next deck.",
    pains: [
      ["Homeowners buy what they can picture.","A 3D view of the deck on their house, in the board color they picked, often does more selling than a line-item quote."],
      ["Framing and permits are where mistakes cost money.","Footing size and depth, beam spans, ledger attachment and railing height all have to pass inspection. Your drawings need to satisfy the building department, not just the homeowner."],
      ["Material choice drives the price.","Pressure-treated, cedar or composite, and which composite line, can move a quote a long way. Good, better and best options let the customer choose instead of shopping you."],
      ["Leads come in winter, builds happen in spring and summer.","People plan for months, then everyone wants the deck by summer. A lead you didn't follow up in January signs with someone else in April."],
      ["Every deck is your best ad.","Neighbors see it and the homeowner shows it off. Photos and a Google review from that job bring the next one."],
    ],
    tools: [
      ["ArcSite","Draw the deck and framing to scale on a tablet starting from a satellite view, count boards, joists and fasteners from the drawing, and turn it into a proposal with permit-ready documents.","Builders who design and sell at the first visit","https://www.arcsite.com/industries/decks-patios"],
      ["Chief Architect","Full 3D home design software that builds deck posts, beams, joists and planking automatically, which you can then edit.","Design-build firms doing complex or multi-level decks","https://www.chiefarchitect.com/support/article/KB-00794/customizing-deck-planking-and-framing.html"],
      ["Simpson Strong-Tie Deck Planner","A free browser tool that lays out the deck, points out critical connections, recommends hardware, and prints a bill of materials and permit submittal pages.","Smaller builders who need permit drawings without CAD","https://strongtie.com/deckplanner"],
      ["Trex Deck Designer","A free 3D designer from Trex that produces a materials list, a blueprint for permits and a cost estimate. Homeowners often arrive with a design from it.","Builders who install Trex","https://trex.com/deck-designer"],
      ["TimberTech Deck Designer","A free 3D designer that produces an itemized list of boards, fasteners and railings, and lets homeowners share the design with a contractor for a quote.","Builders who install TimberTech","https://timbertech.com/inspiration/deck-designer-app"],
      ["JobTread","Estimating and project software for outdoor living contractors: cost catalog, proposals with selections and upgrades, schedules, a customer portal and payments. Deckorators Certified Pros get the Deckorators catalog and deck templates built in.","Deck and outdoor living companies with several crews","https://www.jobtread.com/deckorators"],
      ["Buildertrend","Construction management for builders, remodelers and outdoor contractors: leads, proposals, schedules, change orders, job costing and a client portal.","Larger firms building decks with pergolas, patios or outdoor kitchens","https://buildertrend.com/"],
    ],
    sizes: [
      ["Owner who designs and builds","Quick layouts, permit drawings, clear proposals, deposits","Simpson Strong-Tie Deck Planner or the Trex and TimberTech designers for layouts, Jobber for quotes and invoices"],
      ["A salesperson and two or three crews","Designs at the first meeting, material lists from the drawing, a shared schedule","ArcSite for design and takeoff, JobTread for proposals and scheduling"],
      ["Design-build or outdoor living firm","Complex framing, change orders, job costing, a client portal","Chief Architect for design, Buildertrend or JobTread for the project"],
      ["Any size, leads slipping between winter and spring","Long follow-up, consult booking, deposits, reviews","A marketing CRM connected to your job software"],
    ],
    fsm: "Design tools such as ArcSite, Chief Architect and the Simpson Strong-Tie planner get the deck right on paper. Construction software such as JobTread or Buildertrend runs proposals, schedules and payments. Both assume the customer is already talking to you. A marketing CRM handles the part before and after: answering the call, booking the design consult, staying in touch with a January lead until they're ready in March, and asking every finished client for a Google review. Keep the design and job tools; the CRM sits beside them and shares the customer list.",
    autos: [
      ["Design consult booking","Leads pick a consult time online and get a text asking for photos of the yard, the rough size they want and whether they're leaning toward wood or composite. You arrive with a starting design."],
      ["Winter nurture for spring builds","Leads who aren't ready get a short note every few weeks: a finished deck photo, a material comparison, your remaining spring dates. It stops the moment they reply."],
      ["Proposal follow-up","Short messages over two to three weeks after the design and price, reminding them which options they picked. Many deck buyers are choosing between materials, not between builders."],
      ["Deposit and build-date updates","When they sign: the deposit link, then texts as the permit is filed and approved and the build date is set. Fewer calls asking where things stand."],
      ["Review request at completion","A Google review request with a photo of their new deck on the day you finish. See <a href=\"/services/review-generation\">review generation</a>."],
    ],
    seasonal: [
      "Winter: design season. Book consults and lock spring build dates with deposits",
      "Early spring: last call for decks finished before summer",
      "Late summer: book fall builds for homeowners who missed the spring",
      "Spring and fall: cleaning, staining and sealing offers to wood deck customers",
      "Every few years: railing, lighting and pergola add-ons for past clients",
    ],
    skip: [
      "Generic sales CRMs with stages that don't match consult, design, permit and build",
      "A full construction platform for a one-crew builder",
      "A second takeoff tool if your design software already counts the boards",
      "Follow-up that keeps going after a reply",
    ],
    faq: [
      ["What CRM do deck builders use?","Deck builders usually run a design tool and a job tool. For design, ArcSite, Chief Architect, the Simpson Strong-Tie Deck Planner and the free Trex and TimberTech designers are common. For proposals, schedules and payments, JobTread, Buildertrend and Jobber are common. Many add a marketing CRM for consult booking, long follow-up and reviews."],
      ["Is there free deck design software for contractors?","Yes. The Simpson Strong-Tie Deck Planner is free and prints a bill of materials and permit submittal pages. Trex and TimberTech have free 3D designers that produce materials lists, mainly for their own products. Paid tools add more control over framing and branded proposals."],
      ["Does my software need to make permit drawings?","In many areas a deck attached to a house needs a permit, and the building department will want a plan showing footings, framing and railings. Software that prints those drawings saves an evening per job. Check your local requirements."],
      ["How do deck builders fill the spring?","Start in winter. Book design consults, follow up with every lead who isn't ready, and use deposits to lock build dates. The builders with full calendars in spring are usually the ones who kept talking to people in January."],
      ["Should I join a decking manufacturer's pro program?","Programs such as TrexPro and Deckorators Certified Pro can bring referrals, training and tools. JobTread, for example, gives Deckorators Certified Pros the Deckorators catalog and deck templates. Check what each program asks of you before signing up."],
      ["Can you set this up for my deck business?","Yes. We set up HighLevel with consult booking, missed-call text-back, AI answering, winter nurture, proposal follow-up and Google review requests, and connect it to your job software through Zapier or Make, or to Jobber directly. Your design tools stay as they are."],
    ],
  },
];

const tradePages = TRADES.map(page);

/** A few tool names for the hub table (plumbing's guide lives in guides5.mjs). */
const toolNames = (k) => k === "plumbers" ? "ServiceTitan, Housecall Pro, Jobber" : (TRADES.find((t) => t.key === k)?.tools ?? []).slice(0, 3).map(([n]) => n.replace(/ \(.*\)$/, "")).join(", ");

const hub = {
  slug: "best-crm-by-trade",
  path: "/guides/best-crm-by-trade",
  title: "Best CRM by Trade: Home Service Software Guide (2026)",
  description: "The best CRM for each home service trade, from handymen and roofers to HVAC and cleaning: what each trade needs, the software commonly used, and how to choose.",
  h1: "The best CRM for every home service trade",
  lede: "Every trade needs something different from a CRM. Pick yours below for a plain-English guide, or read the short version first.",
  eyebrow: "CRM by trade",
  readMinutes: 4,
  article: { date: DATE },
  ctaTitle: "Tell us your trade. We'll show you the setup.",
  content: `
<div class="callout"><p><strong>Short version:</strong> field service software runs your jobs (schedule, quotes, invoices). A marketing CRM runs your leads and customers (calls, follow-up, reviews, repeat work). Choose the one that fixes your biggest leak first, then connect the other.</p></div>
<h2>Pick your trade</h2>
<table>
<tr><th>Trade</th><th>What matters most</th><th>Software made for it</th><th>Guide</th></tr>
${[
  ["Handyman", "Fast phone quotes and repeat customers", "handyman"],
  ["Plumbing", "Answering urgent calls and water heater follow-up", "plumbers"],
  ["HVAC", "Peak-season calls and maintenance plans", "hvac"],
  ["Electrical", "Urgent calls and upgrade quote follow-up", "electricians"],
  ["Roofing", "Speed-to-lead and long estimate follow-up", "roofers"],
  ["Landscaping and lawn care", "Spring renewals and upsells", "landscapers"],
  ["Cleaning", "Instant quotes and keeping recurring clients", "cleaning-business"],
  ["Pest control", "Turning first calls into service plans", "pest-control"],
  ["Painting", "Estimate booking and quote follow-up", "painters"],
  ["Remodeling", "Lead qualification and long nurture", "remodelers"],
  ["Garage doors", "Answering every urgent call", "garage-door-companies"],
  ["Tree service", "Storm calls and estimate booking", "tree-service"],
  ["Pressure washing", "Instant quotes and yearly repeats", "pressure-washing"],
  ["Fencing", "Quote follow-up and install updates", "fence-companies"],
  ["Concrete", "Deposits and weather reschedules", "concrete-contractors"],
  ["Deck building", "Winter nurture for spring builds", "deck-builders"],
  ["Any contractor", "How to choose, step by step", "contractors"],
].map(([t, m, k]) => `<tr><td>${t}</td><td>${m}</td><td>${toolNames(k)}</td><td><a href="/guides/best-crm-for-${k}">Best CRM for ${t === "Any contractor" ? "contractors" : t.toLowerCase()}</a></td></tr>`).join("\n")}
</table>
<h2>Field service management software vs CRM</h2>
<p>Field service management (FSM) software such as Jobber, Housecall Pro, Workiz or ServiceTitan schedules and dispatches the work, sends quotes and invoices and stores job history. A marketing CRM such as HighLevel catches every lead, answers and follows up, asks for reviews and brings past customers back. The full comparison is in <a href="/guides/crm-vs-field-service-software">field service management software vs CRM</a>.</p>
<h2>Three questions that decide it</h2>
<ol>
<li><strong>Where do you lose money?</strong> Messy schedules and late invoices point to FSM. Missed calls and quiet estimates point to a CRM.</li>
<li><strong>Who uses it?</strong> If techs need it in the field, FSM matters more. If the phone and follow-up are the bottleneck, a CRM matters more.</li>
<li><strong>Will it get set up?</strong> The best software is the one that's actually running. Most CRMs fail because nobody builds the automations.</li>
</ol>
${SETUP({ plural: "home service businesses", shop: "business", single: "company" })}
<p>More reading: <a href="/guides/best-crm-for-home-service-business">how to choose a home service CRM</a>, <a href="/guides/gohighlevel-vs-jobber">GoHighLevel vs Jobber</a>, <a href="/guides/gohighlevel-vs-housecall-pro">GoHighLevel vs Housecall Pro</a>.</p>`,
  faq: [
    ["What is the best CRM for home service businesses?", "It depends on the trade and the problem. Field service software suits running jobs; a marketing CRM suits catching leads, follow-up and reviews. Many businesses connect one of each."],
    ["Is field service management software the same as a CRM?", "No. FSM software manages jobs and technicians. A CRM manages leads and customer relationships. FSM tools include a basic customer list, but usually less follow-up."],
    ["Do I need both a CRM and field service software?", "Often, once you're growing. Let one own the schedule and invoice and the other own calls, follow-up and reviews, and connect them."],
    ["Can you set up a CRM for my trade?", "Yes. We set up and run a HighLevel CRM with the automations for your trade, connected to your job software."],
  ],
};

export const guidesCrm = [hub, ...tradePages];
export const CRM_TRADE_GUIDES = Object.fromEntries(TRADES.map((t) => [t.key, `best-crm-for-${t.key}`]));
/** Software each trade runs (researched 2026-12-04), keyed by CRM guide key: [name, what it does, best fit, url]. */
export const CRM_TRADE_TOOLS = Object.fromEntries(TRADES.map((t) => [t.key, t.tools]));

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesCrm);
