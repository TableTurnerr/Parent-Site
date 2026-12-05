// "Best CRM for <trade>" guides plus a hub (added 2026-11-30, owner request): one page per trade we serve, answering
// "best crm for handyman / roofers / hvac ..." searches. Each page explains field-service software vs a CRM for that
// trade, names software commonly used in the trade (no competitor prices or feature claims: those change), and sells
// our HighLevel (GoHighLevel) CRM setup with the automations we build. TableTurnerr prices only via {{PRICE:<key>}}.
// Integration facts (owner, 2026-11-26): Jobber official; Housecall Pro on its plan that allows integrations; anything
// else through Zapier or Make; no software at all = we import the contact list. Review requests go to Google only.
// Positioning refresh (owner request, 2026-12-05): every page now spells out that Jobber, Housecall Pro and trade job
// software organize jobs and technicians, while our CRM is built for sales and marketing (the automations that bring in
// more work). Shared section, diagram, table and FAQ live in crmPositioning.mjs; per-trade tools and stage labels below.
import { crmVsSection, crmVsFaq, crmVsCallout, TRADE_POSITIONING } from "./crmPositioning.mjs";

const DATE = "2026-11-30";
const UPDATED = "2026-12-05";

// Per-trade job software and diagram labels live in crmPositioning.mjs (keyed by /marketing trade slug).
const GUIDE_TO_TRADE = { roofers: "roofing", landscapers: "landscaping", "cleaning-business": "cleaning-services", painters: "painting", remodelers: "remodeling", "garage-door-companies": "garage-door-repair" };

const SETUP = (t) => `
<h2>The sales and marketing system we build for ${t.plural}</h2>
<p>We're not job software, and we don't want to be. We don't dispatch crews, run payroll or cost out jobs. We focus on the part that grows a ${t.shop}: getting more people to call, making sure every one of them hears back, and turning finished jobs into reviews, referrals and repeat work.</p>
<p>Our CRM runs on HighLevel (often called GoHighLevel). You don't learn it or build it. We set it up for your ${t.shop}, connect your phone number, and build the automations for you, including:</p>
<ul>
<li><strong>Missed-call text-back</strong> within seconds, so a caller you couldn't answer gets a reply before they ring the next ${t.single}.</li>
<li><strong>24/7 AI answering</strong> that takes the details, books the visit or passes the call to you.</li>
<li><strong>Speed-to-lead</strong> for website forms and chat: a reply within a minute, plus a task for whoever calls back.</li>
<li><strong>Estimate follow-up</strong> that stops the moment the customer replies.</li>
<li><strong>A simple lead board</strong> showing every open lead and quote, so you know who's worth a call today.</li>
<li><strong>A Google review request after every job</strong>, by text and email, plus replies to every review.</li>
<li><strong>Seasonal and win-back campaigns</strong> to past customers, written for ${t.plural}.</li>
<li><strong>One inbox</strong> for calls, texts, email, web chat, Facebook and Instagram, on your phone.</li>
</ul>
<p>Already on job software? Keep it. We connect to <a href="/integrations/jobber">Jobber</a> directly, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to most other tools through Zapier or Make. No software yet? We import your contacts from your phone or a spreadsheet. The CRM is part of our pricing: {{PRICE:crm}}. See <a href="/services/everything-we-set-up">everything we set up</a> or <a href="/services/crm-automation">how our CRM service works</a>.</p>`;

const LINKS = (t) => `
<p>More reading: <a href="/guides/crm-vs-field-service-software">field service management software vs CRM</a>, <a href="/guides/gohighlevel-for-contractors">GoHighLevel for contractors</a>, <a href="/guides/best-crm-by-trade">the best CRM for every trade</a>${t.marketing ? ` and our <a href="${t.marketing}">marketing plan for ${t.plural}</a>` : ""}.</p>`;

const page = (t) => {
  const pos = { ...TRADE_POSITIONING[GUIDE_TO_TRADE[t.key] || t.key], plural: t.plural };
  pos.who = pos.work;
  return {
  slug: `best-crm-for-${t.key}`,
  path: `/guides/best-crm-for-${t.key}`,
  title: t.title,
  description: t.description,
  h1: t.h1,
  lede: t.lede,
  eyebrow: `CRM for ${t.plural}`,
  readMinutes: 6,
  article: { date: DATE, updated: UPDATED },
  ctaTitle: t.cta || `Want more ${pos.work} jobs on the calendar?`,
  content: `
<div class="callout"><p><strong>Short version:</strong> ${t.short}</p>${crmVsCallout(pos)}</div>
<h2>What makes ${t.what} different</h2>
<ul>
${t.pains.map(([h, p]) => `<li><strong>${h}</strong> ${p}</li>`).join("\n")}
</ul>
<h2>Best fit by business size</h2>
<table>
<tr><th>Your business</th><th>What you need</th><th>What to look at</th></tr>
${t.sizes.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("\n")}
</table>
${crmVsSection({ ...pos, intro: t.fsm })}
<h2>The sales automations that win more ${pos.work} jobs</h2>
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
  faq: [...crmVsFaq(pos), ...t.faq],
  };
};

const TRADES = [
  {
    key: "handyman", single: "handyman", plural: "handymen", shop: "handyman business", what: "a handyman business",
    marketing: "/marketing/handyman",
    title: "Best CRM for Handyman Businesses (2026 Guide)",
    description: "What a handyman business needs from a CRM: fast quotes, small-job follow-up and repeat customers. Which software fits a solo handyman or a small crew.",
    h1: "Best CRM for a handyman business",
    lede: "Handymen live on small jobs and repeat customers. The right CRM answers the call you can't, sends the quote fast and reminds people you exist. Here's what to pick.",
    short: "a solo handyman needs missed-call text-back, quick quotes from a phone and a customer list. A crew of three or more adds scheduling. Every size wins with automatic review requests and reminders to past customers, because a handyman's best lead is someone you already helped.",
    pains: [
      ["Lots of small jobs.", "A $180 job can't take 20 minutes of admin. Quotes and invoices have to come from your phone."],
      ["Customers come back, if they remember you.", "The person who hired you for a door hinge has a honey-do list. Stay in touch and the list comes to you."],
      ["Calls land while you're on a ladder.", "Every unanswered call is a homeowner trying the next name on Google."],
    ],
    sizes: [
      ["Just you", "Text-back, phone quotes and invoices, customer list", "Joist or an entry plan of Jobber or Housecall Pro, plus a follow-up CRM"],
      ["2 to 4 people", "Scheduling, job photos, card payments", "Jobber or Housecall Pro"],
      ["Any size, slow weeks", "Review requests, win-back texts, one inbox", "A marketing CRM connected to your job software"],
    ],
    fsm: "Field service software such as Jobber or Housecall Pro is built to schedule visits, send quotes and take payment. A marketing CRM such as HighLevel is built to catch every lead and keep past customers coming back. A solo handyman can start with either; the question is whether you lose more money on messy jobs or on missed calls and quiet customers.",
    autos: [
      ["Missed-call text-back", "\"Sorry I missed you, I'm on a job. What do you need done?\" goes out in seconds. Most people reply instead of calling the next handyman. Run your own numbers in the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Photo quote requests", "A short form asks for photos and the address, so you can quote small jobs without a site visit."],
      ["The \"anything else?\" text", "Two weeks after a job: \"Thanks again for having us. Anything else on the list we can knock out?\" It books repeat work with no ad spend."],
      ["Review request after every job", "A text with your Google review link the same day, while they're happy with the shelf you hung. See <a href=\"/guides/how-to-get-more-google-reviews\">how to get more Google reviews</a>."],
    ],
    seasonal: ["Spring: gutters, screens, outdoor repairs", "Before the holidays: TV mounting, lights, guest-room fixes", "Fall: weatherstripping, caulking, furnace filters", "A yearly \"home check\" offer to every past customer"],
    skip: ["Sales pipelines with ten stages", "Lead scoring", "Anything you can't use one-handed from your truck"],
    faq: [
      ["What is the best CRM for a solo handyman?", "One you'll actually use from your phone. Pair a simple quoting and invoicing app with missed-call text-back and review requests, or have both set up in one system."],
      ["Is Jobber a good CRM for handymen?", "Jobber is field service software with a client list built in. It's strong for quotes, scheduling and invoices. Many handymen add a marketing CRM for missed calls, follow-up and reviews."],
      ["Do handymen need a CRM?", "Once you're busy enough to forget people, yes. Repeat customers are the cheapest work a handyman gets, and a CRM is what reminds them you exist."],
      ["Can you set up a CRM for my handyman business?", "Yes. We set up a HighLevel CRM with text-back, AI answering, follow-up and review requests, and connect it to your job software."],
    ],
  },
  {
    key: "roofers", single: "roofer", plural: "roofers", shop: "roofing company", what: "roofing", marketing: "/marketing/roofing",
    title: "Best CRM for Roofers and Roofing Companies (2026)",
    description: "What a roofing company needs from a CRM: fast lead response, inspection booking, estimate follow-up and reviews. Which software fits by company size.",
    h1: "Best CRM for roofers and roofing companies",
    lede: "Roofing leads are expensive and comparison-shopped. The roofer who calls back first and follows up longest usually wins. Here's what to look for in a CRM.",
    short: "roofers win on speed and follow-up. You need instant replies to new leads, easy inspection booking, estimate follow-up for weeks, and a review request after every roof. Roofing software runs the production side; a marketing CRM makes sure no lead goes cold.",
    pains: [
      ["Leads cost real money.", "A lead from ads or lead sites can cost a lot. Letting one sit for an hour throws that money away."],
      ["Big tickets get compared.", "Homeowners collect three quotes and decide weeks later. Whoever is still following up is still in the running."],
      ["Reviews decide close calls.", "Two similar quotes? The roofer with more recent Google reviews often gets the job."],
    ],
    sizes: [
      ["Owner selling, small crew", "Lead capture, inspection booking, estimate follow-up", "A marketing CRM, plus a roofing estimate tool"],
      ["A few sales reps", "Lead board, assignment, job tracking from sale to install", "Roofing software such as AccuLynx, JobNimbus or Roofr"],
      ["Any size, leads leaking", "Instant response, long follow-up, reviews, past-customer campaigns", "A marketing CRM connected to your roofing software"],
    ],
    fsm: "Roofing-specific software such as AccuLynx, JobNimbus or Roofr is built around the job: measurements, estimates, material orders, crews and production. A marketing CRM is built around the lead: answering fast, booking the inspection, following up and asking for the review. Many roofing companies use one of each.",
    autos: [
      ["Speed-to-lead", "A new web or ad lead gets a text within a minute and a call task for your rep. \"Thanks for reaching out. When's a good time for a free inspection?\""],
      ["Inspection booking", "An online booking page with your real openings, plus confirmation and day-before reminders so fewer inspections are no-shows."],
      ["Long estimate follow-up", "Roof decisions take weeks. A sequence of short messages over 30 to 45 days, stopping when they reply. Copy the wording from <a href=\"/guides/how-to-follow-up-on-an-estimate\">how to follow up on an estimate</a>."],
      ["Review request at final payment", "The moment the job closes, a Google review request goes out. Read <a href=\"/guides/how-to-get-more-roofing-customers\">how to get more roofing customers</a> for why reviews matter so much in roofing."],
    ],
    seasonal: ["After a hail or wind storm: an inspection offer to past customers in the affected area", "Spring and fall: gutter and roof check-ups", "Insurance season: reminders to customers with open claims", "Every few years: check-ins with past customers whose roof you replaced"],
    skip: ["Generic sales CRMs built for software companies", "Features that need a laptop on the roof", "Cold texting lists of people who never contacted you (it breaks texting rules)"],
    cta: "Want every roofing lead answered in a minute?",
    faq: [
      ["What CRM do most roofing companies use?", "Roofing companies commonly use roofing software such as AccuLynx, JobNimbus or Roofr for production, and many add a marketing CRM for lead response, follow-up and reviews."],
      ["Is GoHighLevel good for roofers?", "For lead response, follow-up, booking and reviews, yes. It isn't built for measurements, material orders or crew production, so roofers usually keep a roofing tool for that."],
      ["How fast should a roofer respond to a lead?", "As fast as possible, ideally within minutes. An automatic text buys you time until someone can call."],
      ["Can you connect a CRM to my roofing software?", "Usually through Zapier or Make. We check what your software allows before we build it."],
    ],
  },
  {
    key: "hvac", single: "HVAC company", plural: "HVAC companies", shop: "HVAC business", what: "HVAC", marketing: "/marketing/hvac",
    title: "Best CRM for HVAC Companies: How to Choose (2026)",
    description: "What an HVAC company needs from a CRM: answering every no-heat call, maintenance plans, tune-up reminders and estimate follow-up. Best fit by company size.",
    h1: "Best CRM for HVAC companies",
    lede: "HVAC runs on two things: answering the emergency call and keeping maintenance customers coming back. Here's how to choose a CRM that does both.",
    short: "HVAC companies need every call answered in peak season, maintenance plan reminders that run on their own, and follow-up on system replacement quotes. Field service software runs dispatch; a marketing CRM fills the schedule in the slow months.",
    pains: [
      ["Peak season floods the phones.", "On the first hot or cold week, missed calls turn straight into competitors' jobs."],
      ["Slow seasons hurt.", "Spring and fall need tune-ups, plans and past-customer campaigns to keep techs busy."],
      ["Replacement quotes are big and slow.", "A new system gets compared. Follow-up decides who gets it."],
    ],
    sizes: [
      ["1 to 3 techs", "Call capture, scheduling, invoices, tune-up reminders", "Housecall Pro or Jobber, plus a follow-up CRM"],
      ["4 to 15 techs", "Dispatch, memberships, reporting by tech", "ServiceTitan, FieldEdge or Housecall Pro"],
      ["Any size, slow season", "AI answering, maintenance campaigns, estimate follow-up, reviews", "A marketing CRM connected to your field software"],
    ],
    fsm: "HVAC field service software such as ServiceTitan, FieldEdge or Housecall Pro is built to dispatch techs, price jobs and manage equipment history. A marketing CRM is built to answer the phone, follow up on replacement quotes, run tune-up campaigns and ask for reviews. Most growing HVAC companies need both, connected.",
    autos: [
      ["AI answering for no-heat and no-cool calls", "Calls at 9 pm in January still get answered, the details taken and the visit booked or passed to your on-call tech. Hear it on our demo line, {{DEMO}}."],
      ["Maintenance plan sign-ups and reminders", "A sign-up page with automatic billing, then tune-up reminders twice a year. See <a href=\"/guides/how-to-sell-maintenance-plans\">how to sell maintenance plans</a>."],
      ["Replacement quote follow-up", "Short messages over two to three weeks after a system quote, stopping on reply."],
      ["Review request after every call", "Every finished visit triggers a Google review request. HVAC is picked off Google Maps; read <a href=\"/guides/how-to-get-more-hvac-customers\">how to get more HVAC customers</a>."],
    ],
    seasonal: ["Early spring: AC tune-up campaign before the first heat wave", "Early fall: furnace tune-up campaign", "Filter-change reminders", "Older systems: a check-in to customers whose equipment is past ten years"],
    skip: ["Tools that make techs type long notes", "Paying for dispatch twice", "Reports nobody reads"],
    faq: [
      ["What is the best CRM for a small HVAC company?", "For dispatch and invoicing, field service software such as Housecall Pro or Jobber is common. Add a marketing CRM for answering calls, tune-up campaigns, quote follow-up and reviews."],
      ["Is ServiceTitan a CRM?", "ServiceTitan is field service software with customer management built in. It's built for larger HVAC, plumbing and electrical shops."],
      ["Can a CRM help HVAC companies in the slow season?", "Yes. Tune-up campaigns, maintenance plan reminders and past-customer offers fill the schedule when the weather doesn't."],
      ["Do you work with ServiceTitan?", "We connect through Zapier or Make where ServiceTitan's access allows it, and run the marketing side around it."],
    ],
  },
  {
    key: "electricians", single: "electrician", plural: "electricians", shop: "electrical business", what: "electrical work", marketing: "/marketing/electricians",
    title: "Best CRM for Electricians and Electrical Contractors",
    description: "What an electrical contractor needs from a CRM: urgent call handling, quote follow-up for panels and EV chargers, and reviews. Best fit by shop size.",
    h1: "Best CRM for electricians",
    lede: "Electricians get two kinds of calls: urgent ones that can't wait and big quotes that take a while. A good CRM handles both. Here's how to choose.",
    short: "electricians need urgent calls answered, quotes for panel upgrades, EV chargers and generators followed up, and a review request after every job. Field service software runs the jobs; a marketing CRM wins the ones you'd otherwise lose.",
    pains: [
      ["Some calls are urgent.", "Lost power and burning smells can't wait for a callback tomorrow."],
      ["Upgrades get quoted, then forgotten.", "Panels, EV chargers and generators are big decisions. Follow-up closes them."],
      ["Trust matters.", "People let you work on their wiring based on reviews. Recent Google reviews make the call happen."],
    ],
    sizes: [
      ["Just you", "Call capture, phone quotes, invoices", "Jobber or Housecall Pro entry plans, plus text-back"],
      ["A few vans", "Scheduling, dispatch, job history, payments", "Jobber, Housecall Pro or ServiceTitan"],
      ["Any size, quotes stalling", "Quote follow-up, reviews, past-customer offers", "A marketing CRM connected to your field software"],
    ],
    fsm: "Field service software such as Jobber, Housecall Pro or ServiceTitan is built to schedule electricians, quote jobs and take payment. A marketing CRM is built to answer and route calls, follow up on upgrade quotes and keep past customers in touch. Most electrical shops with more than one van benefit from both.",
    autos: [
      ["Urgent call routing", "AI answering asks what's happening, flags emergencies to you right away and books the rest."],
      ["Upgrade quote follow-up", "Panel, EV charger and generator quotes get short follow-ups over two to three weeks, with a link to approve on their phone."],
      ["Review request after every job", "A Google review request the same day. See <a href=\"/guides/electrician-review-management\">review management for electricians</a>."],
      ["Missed-call text-back", "A text in seconds when you can't pick up, so the caller waits for you."],
    ],
    seasonal: ["Before storm season: generator and surge protection offers to past customers", "Spring: outdoor lighting and outlets", "Year-round: EV charger offers when customers mention a new car", "Older homes: panel and safety check reminders"],
    skip: ["Complex estimating suites if you mostly do service work", "Long forms for customers", "Anything that makes the office retype jobs"],
    faq: [
      ["What CRM do electricians use?", "Many use field service software such as Jobber, Housecall Pro or ServiceTitan, and add a marketing CRM for call handling, quote follow-up and reviews."],
      ["Does an electrician need a CRM?", "Once quotes start slipping or calls go unanswered, yes. The follow-up alone usually pays for it."],
      ["Can AI answer calls for electricians?", "Yes. It can take details, book visits and pass urgent calls to you. Emergencies should always reach a person."],
      ["Can you set this up for my electrical business?", "Yes. We build a HighLevel CRM with answering, follow-up and reviews, and connect it to the software you use."],
    ],
  },
  {
    key: "landscapers", single: "landscaper", plural: "landscapers", shop: "landscaping or lawn care business", what: "landscaping and lawn care", marketing: "/marketing/landscaping",
    title: "Best CRM for Landscaping and Lawn Care Businesses",
    description: "What landscapers and lawn care companies need from a CRM: recurring service renewals, design quote follow-up, seasonal upsells and reviews. Best fit by size.",
    h1: "Best CRM for landscaping and lawn care businesses",
    lede: "Landscaping is seasonal and recurring. The CRM that pays is the one that renews customers every spring and sells the extras. Here's how to pick.",
    short: "lawn care companies need recurring route scheduling and spring renewals. Landscape design and install companies need quote follow-up. Both win with seasonal campaigns to past customers and review requests. Landscaping software runs routes and crews; a marketing CRM fills them.",
    pains: [
      ["The year resets every spring.", "Customers who don't hear from you in February may sign with someone else in March."],
      ["Extras make the margin.", "Aeration, mulch, cleanups and lighting sell best to people already on your route."],
      ["Install quotes are big.", "Patios and full designs get compared for weeks."],
    ],
    sizes: [
      ["Owner and one crew", "Customer list, quotes, invoices, renewal reminders", "Jobber or Yardbook, plus a follow-up CRM"],
      ["Several crews", "Routes, recurring jobs, crew tracking, estimating", "LMN, Service Autopilot, Aspire or Jobber"],
      ["Any size, slow sign-ups", "Renewal campaigns, upsells, quote follow-up, reviews", "A marketing CRM connected to your landscaping software"],
    ],
    fsm: "Landscaping software such as LMN, Aspire, Service Autopilot, Yardbook or Jobber is built for routes, recurring visits, crews and estimates. A marketing CRM is built for renewals, upsell campaigns, quote follow-up and reviews. The software keeps crews moving; the CRM keeps the list full.",
    autos: [
      ["Spring renewal campaign", "In late winter, every past customer gets a renewal message with a link to confirm. Non-replies get a reminder a week later."],
      ["Upsells to current customers", "Aeration in fall, mulch in spring, cleanups before the holidays, sent only to the right customers."],
      ["Design quote follow-up", "Install and design quotes get follow-ups over three to four weeks, stopping on reply."],
      ["Review request after the first visit", "New customers get a Google review request after their first service, when the change is most visible."],
    ],
    seasonal: ["Late winter: renewals and early-bird offers", "Spring: cleanups, mulch, planting", "Fall: aeration, overseeding, leaf removal", "Late fall: holiday lighting or snow removal, if you offer it"],
    skip: ["Generic sales pipelines", "Paying for routing twice", "Messages to everyone about everything"],
    faq: [
      ["What is the best CRM for a lawn care business?", "For routes and recurring visits, landscaping software such as Jobber, Yardbook or Service Autopilot is common. A marketing CRM adds renewals, upsells and reviews."],
      ["What software do big landscaping companies use?", "Larger companies often use LMN or Aspire for estimating, crews and job costing, sometimes with a separate marketing CRM."],
      ["How do I get lawn customers to renew every year?", "Contact them before the season starts, make renewing one tap, and follow up with anyone who doesn't reply."],
      ["Can you set up renewal campaigns for my landscaping company?", "Yes. We build them in a HighLevel CRM, connected to your landscaping software where it allows."],
    ],
  },
  {
    key: "cleaning-business", single: "cleaning company", plural: "cleaning companies", shop: "cleaning business", what: "a cleaning business", marketing: "/marketing/cleaning-services",
    title: "Best CRM for a Cleaning Business (2026 Guide)",
    description: "What a house or commercial cleaning business needs from a CRM: instant quotes, online booking, recurring clients, reviews and win-back. Best fit by size.",
    h1: "Best CRM for a cleaning business",
    lede: "Cleaning clients book fast and leave quietly. The right CRM quotes instantly, books online and notices when a regular stops. Here's what to choose.",
    short: "cleaning companies need instant quotes or booking, reminders that cut no-shows, and a way to keep recurring clients. Cleaning software handles schedules and teams; a marketing CRM brings in new clients and wins back the ones who drift.",
    pains: [
      ["People book whoever answers first.", "Cleaning leads shop fast. A reply in an hour can be too late."],
      ["Recurring clients are the business.", "One weekly client is worth dozens of one-off cleans over a year."],
      ["Churn is quiet.", "Clients rarely cancel loudly. They just stop booking."],
    ],
    sizes: [
      ["Owner cleaning", "Booking, reminders, invoices, client list", "BookingKoala, ZenMaid or Jobber, plus text-back"],
      ["A few teams", "Team schedules, recurring jobs, payroll hours", "ZenMaid, Jobber or Housecall Pro"],
      ["Any size, slow growth", "Instant replies, reviews, win-back, referrals", "A marketing CRM connected to your cleaning software"],
    ],
    fsm: "Cleaning software such as ZenMaid, BookingKoala or Jobber is built for bookings, recurring schedules and teams. A marketing CRM is built to answer every inquiry fast, ask for reviews, run referral offers and win back clients who stop booking.",
    autos: [
      ["Instant quote reply", "A new inquiry gets a text right away with a price range or a booking link."],
      ["Booking reminders", "Confirmation and day-before reminders, so fewer cleans are canceled at the door."],
      ["Win-back for quiet clients", "If a regular hasn't booked in six weeks: \"We miss you. Want us back this week?\" See <a href=\"/guides/win-back-past-customers\">how to win back past customers</a>."],
      ["Review request after the first clean", "New clients get a Google review request after their first visit."],
    ],
    seasonal: ["Spring cleaning offers in March", "Move-out cleans in summer", "Before the holidays: deep cleans for hosting", "Referral offer for regulars twice a year"],
    skip: ["Sales tools built for long B2B deals (unless you sell commercial contracts)", "Long booking forms", "Anything clients need an app for"],
    faq: [
      ["What is the best CRM for a house cleaning business?", "For booking and recurring schedules, cleaning software such as ZenMaid, BookingKoala or Jobber is common. A marketing CRM adds instant replies, reviews and win-back."],
      ["How do I keep cleaning clients from leaving?", "Notice when they stop booking and reach out quickly. An automatic win-back message does that for you."],
      ["Does a solo cleaner need a CRM?", "A booking tool and a client list cover most of it. Add review requests and text-back as soon as you can."],
      ["Can you set up booking and reviews for my cleaning business?", "Yes. We set up a HighLevel CRM with booking, reminders, review requests and win-back messages."],
    ],
  },
  {
    key: "pest-control", single: "pest control company", plural: "pest control companies", shop: "pest control business", what: "pest control", marketing: "/marketing/pest-control",
    title: "Best CRM for Pest Control Companies (2026)",
    description: "What a pest control company needs from a CRM: fast call handling, recurring service plans, renewals and reviews. Which software fits by company size.",
    h1: "Best CRM for pest control companies",
    lede: "Pest control is a subscription business that starts with an urgent call. The CRM has to win the first call and keep the plan running. Here's how to choose.",
    short: "pest control companies need urgent calls answered, recurring service plans billed and reminded automatically, and renewals that don't slip. Pest control software runs routes and treatments; a marketing CRM wins new plans and keeps old ones.",
    pains: [
      ["The first call is urgent.", "Someone who just saw a mouse or wasps calls until somebody answers."],
      ["Plans are the profit.", "A one-time treatment is a job. A quarterly plan is a customer for years."],
      ["Cancellations creep.", "Customers who don't see you often forget why they pay."],
    ],
    sizes: [
      ["Owner and a truck", "Call capture, scheduling, recurring billing", "GorillaDesk or Jobber, plus text-back"],
      ["Several routes", "Routing, treatment records, recurring plans", "FieldRoutes, PestPac or GorillaDesk"],
      ["Any size, plans slipping", "AI answering, plan sign-ups, renewal reminders, reviews", "A marketing CRM connected to your pest software"],
    ],
    fsm: "Pest control software such as FieldRoutes, PestPac or GorillaDesk is built for routes, chemicals, treatment records and recurring service. A marketing CRM is built to answer the urgent first call, turn one-time jobs into plans, remind customers what they get and ask for reviews.",
    autos: [
      ["AI answering for the first call", "The caller gets answered, describes the problem and books, even after hours."],
      ["One-time to plan follow-up", "After a one-time treatment, an offer to switch to a quarterly plan, with a sign-up link."],
      ["Visit reminders and \"what we did\" notes", "Customers get a heads-up before each visit and a short note after, so they see the value."],
      ["Review request after service", "A Google review request after the first visit. See <a href=\"/guides/how-many-google-reviews-to-rank\">how many reviews you need to rank</a>."],
    ],
    seasonal: ["Spring: ants and termites", "Summer: mosquitoes and wasps", "Fall: rodents moving indoors", "Before renewal: a reminder of what the plan covered this year"],
    skip: ["Generic sales pipelines", "Paying twice for routing", "Messages that don't stop when someone replies"],
    faq: [
      ["What software do pest control companies use?", "Common choices include FieldRoutes, PestPac and GorillaDesk for routes and treatments. Many add a marketing CRM for calls, plan sign-ups and reviews."],
      ["How do I turn one-time pest customers into plans?", "Offer the plan right after the first treatment, while the problem is fresh, and follow up once or twice."],
      ["Can AI answer pest control calls?", "Yes. It can take the details and book the visit, and pass anything urgent to you."],
      ["Can you set up a CRM for my pest control company?", "Yes. We build a HighLevel CRM with answering, plan follow-up and reviews, connected to your software where it allows."],
    ],
  },
  {
    key: "painters", single: "painting contractor", plural: "painters", shop: "painting business", what: "painting", marketing: "/marketing/painting",
    title: "Best CRM for Painting Contractors (2026 Guide)",
    description: "What a painting contractor needs from a CRM: fast estimate booking, follow-up on quotes, deposits, reviews and repeat work. Best fit by company size.",
    h1: "Best CRM for painting contractors",
    lede: "Painting jobs are won on the estimate and lost to silence afterward. Here's what a painter needs from a CRM, and what to skip.",
    short: "painters need estimate visits booked fast, quotes followed up until there's an answer, deposits collected and review requests sent. Painting estimating tools build the quote; a marketing CRM makes sure the quote gets signed.",
    pains: [
      ["Every job starts with an estimate visit.", "Booking it fast and showing up on time already sets you apart."],
      ["Quotes go quiet.", "Homeowners get three painting quotes and take their time."],
      ["Photos sell.", "Before-and-after pictures and reviews win the next job on the same street."],
    ],
    sizes: [
      ["Owner estimating", "Estimate booking, quotes, follow-up", "PaintScout or DripJobs, or Jobber, plus a follow-up CRM"],
      ["Several crews", "Scheduling, job tracking, deposits, crew hours", "Jobber, Housecall Pro or DripJobs"],
      ["Any size, quotes stalling", "Quote follow-up, deposits, reviews, repeat offers", "A marketing CRM connected to your software"],
    ],
    fsm: "Painting tools such as PaintScout and DripJobs are built for estimates and proposals; field service software such as Jobber handles scheduling and invoices. A marketing CRM is built to book the estimate, chase the decision, collect the deposit and ask for the review.",
    autos: [
      ["Online estimate booking", "Leads pick an estimate time from your real openings, with reminders so you aren't stood up."],
      ["Quote follow-up", "Short messages over two to three weeks, stopping on reply. Painters lose more jobs to silence than to price."],
      ["Deposit at signing", "A deposit link sent with the approval locks the date. See <a href=\"/guides/contractor-deposits\">how contractors take deposits</a>."],
      ["Review and photo request", "After the final walk-through, a Google review request, ideally with a photo."],
    ],
    seasonal: ["Late winter: book exterior jobs early", "Spring: exterior season opens", "Fall: interior projects before the holidays", "Two to three years later: touch-up and next-room offers to past customers"],
    skip: ["Complex job costing if you're one crew", "Long proposal templates nobody reads", "Generic sales CRMs"],
    faq: [
      ["What CRM do painting contractors use?", "Painters often use estimating tools such as PaintScout or DripJobs, field service software such as Jobber, and a marketing CRM for follow-up and reviews."],
      ["How do painters follow up on estimates?", "Short, friendly messages over a few weeks, stopping as soon as the homeowner replies. A CRM sends them for you."],
      ["Should painters take deposits?", "Many do, to lock the date. Check what's normal and allowed where you work."],
      ["Can you set up a CRM for my painting business?", "Yes. We set up HighLevel with estimate booking, quote follow-up, deposits and review requests."],
    ],
  },
  {
    key: "remodelers", single: "remodeler", plural: "remodelers", shop: "remodeling company", what: "remodeling", marketing: "/marketing/remodeling",
    title: "Best CRM for Remodelers and Remodeling Companies",
    description: "What a remodeling company needs from a CRM: lead qualification, consult booking, long follow-up, deposits and reviews. Which software fits by company size.",
    h1: "Best CRM for remodelers",
    lede: "Remodeling sales take weeks and involve big money. The right CRM keeps every lead warm until they're ready. Here's how to choose.",
    short: "remodelers need leads qualified and consults booked fast, long follow-up through design and budgeting, signed contracts with deposits, and reviews. Construction project software runs the build; a marketing CRM wins the contract.",
    pains: [
      ["Long sales cycles.", "Kitchens and baths can take months from first call to signed contract."],
      ["Not every lead is a fit.", "Budget and timeline questions up front save wasted consults."],
      ["Projects are public.", "Neighbors watch your dumpster. A review and a photo turn that into the next lead."],
    ],
    sizes: [
      ["Owner selling", "Lead capture, consult booking, follow-up, e-signatures", "A marketing CRM, plus JobTread or similar for estimates"],
      ["A team with projects running", "Schedules, budgets, selections, client portal", "Buildertrend or JobTread"],
      ["Any size, leads cooling", "Qualification, long follow-up, deposits, reviews", "A marketing CRM connected to your project software"],
    ],
    fsm: "Construction software such as Buildertrend or JobTread is built for the project: schedules, budgets, selections and change orders. A marketing CRM is built for the sale: qualifying leads, booking consults, following up for months and asking for reviews when the project ends.",
    autos: [
      ["Lead qualification form", "A short form asks project type, budget range and timing before you spend an evening on a consult."],
      ["Consult booking and reminders", "Qualified leads book a consult online, with reminders for both sides."],
      ["Long nurture", "Monthly check-ins, project photos and helpful notes for leads who aren't ready yet, stopping when they reply."],
      ["Contract, deposit and review", "E-signature with a deposit link, and a Google review request at project close."],
    ],
    seasonal: ["January: planning season for spring projects", "Spring: outdoor and kitchen projects", "Late summer: book before the holidays", "One year after: a check-in with every past client"],
    skip: ["Tools that require a full-time admin", "Sending every lead the same message", "Paying for two project systems"],
    faq: [
      ["What CRM do remodelers use?", "Many use construction software such as Buildertrend or JobTread for projects, and a marketing CRM for leads, follow-up and reviews."],
      ["Is Buildertrend a CRM?", "Buildertrend is construction project software with sales and client features. Remodelers often add a marketing CRM for lead response and nurture."],
      ["How long should remodelers follow up with leads?", "As long as the lead is real and hasn't said no. Monthly check-ins for leads planning months out work well."],
      ["Can you set this up for my remodeling company?", "Yes. We build lead qualification, consult booking, nurture and reviews in HighLevel."],
    ],
  },
  {
    key: "contractors", single: "contractor", plural: "contractors", shop: "contracting business", what: "contracting", marketing: "/marketing",
    title: "Best CRM for Contractors: How to Choose (2026)",
    description: "How contractors should choose a CRM: field service software vs a marketing CRM, what each trade needs, the automations that pay, and best fit by size.",
    h1: "Best CRM for contractors",
    lede: "\"Best CRM for contractors\" has no single answer, because a roofer and a cleaner run very different businesses. Here's how to choose for yours.",
    short: "pick the type of software for the problem you have. Messy schedules and invoices need field service software. Missed calls, quiet estimates and few reviews need a marketing CRM. Most growing contractors end up with both, connected.",
    pains: [
      ["Calls come while you're working.", "Every trade loses jobs to the phone it couldn't answer."],
      ["Estimates go quiet.", "Most contractors follow up once, if at all."],
      ["Past customers forget you.", "The cheapest job is repeat work, and it only comes if you stay in touch."],
    ],
    sizes: [
      ["Just you", "Text-back, phone quotes, invoices, review requests", "An entry plan of Jobber or Housecall Pro, plus a follow-up CRM"],
      ["A small crew", "Scheduling, dispatch, payments, job history", "Jobber, Housecall Pro, Workiz, or software built for your trade"],
      ["Bigger shops", "Call booking, memberships, reporting, projects", "ServiceTitan, Buildertrend or JobTread, depending on the work"],
      ["Any size, leads leaking", "AI answering, follow-up, reviews, campaigns", "A marketing CRM connected to your job software"],
    ],
    fsm: "Field service management software such as Jobber, Housecall Pro, Workiz or ServiceTitan runs the work: schedules, dispatch, quotes, invoices. A marketing CRM such as HighLevel runs the relationship: catching leads, following up, asking for reviews and bringing customers back. They do different jobs, which is why so many contractors use both.",
    autos: [
      ["Missed-call text-back", "The single highest-value automation for most contractors. See the <a href=\"/tools/missed-call-calculator\">missed call calculator</a>."],
      ["Estimate follow-up", "Short messages that stop on reply. See <a href=\"/guides/how-to-follow-up-on-an-estimate\">how to follow up on an estimate</a>."],
      ["Review request after every job", "Google reviews decide who gets the call. See <a href=\"/guides/how-to-get-more-google-reviews\">how to get more Google reviews</a>."],
      ["Seasonal campaigns", "The right offer to the right past customers at the right time. See the <a href=\"/guides/home-service-marketing-calendar\">home service marketing calendar</a>."],
    ],
    seasonal: ["Plan offers around your trade's busy and slow months", "Message past customers at least twice a year", "Ask happy customers for referrals", "Win back customers you haven't heard from in a year"],
    skip: ["CRMs built for software sales teams", "Features you'll set up \"someday\"", "Buying two tools that do the same job"],
    faq: [
      ["What is the best CRM for a small contractor?", "The one that fixes your biggest leak. For messy jobs, field service software. For missed calls and quiet estimates, a marketing CRM. Many contractors connect one of each."],
      ["What's the difference between a CRM and field service software?", "Field service software manages jobs: schedules, quotes, invoices. A CRM manages people: leads, follow-up, reviews and repeat work."],
      ["Is GoHighLevel good for contractors?", "It's strong for lead capture, follow-up, booking, texting and reviews. It isn't built for dispatch or job costing, so contractors usually keep job software too."],
      ["Can you set up a CRM for my contracting business?", "Yes. We set up and run a HighLevel CRM with the automations for your trade, connected to the software you use."],
    ],
  },
  {
    key: "garage-door-companies", single: "garage door company", plural: "garage door companies", shop: "garage door business", what: "garage door repair", marketing: "/marketing/garage-door-repair",
    title: "Best CRM for Garage Door Companies (2026)",
    description: "What a garage door repair company needs from a CRM: urgent call handling, fast dispatch, tune-up plans, quote follow-up and reviews. Best fit by size.",
    h1: "Best CRM for garage door companies",
    lede: "A stuck garage door means a homeowner calling down the list until someone answers. Here's how to choose a CRM that answers first and books the job.",
    short: "garage door companies win on answering speed and reviews. You need every call answered, fast booking, follow-up on opener and door replacement quotes, and tune-up reminders. Field service software runs dispatch; a marketing CRM wins the call.",
    pains: [
      ["Most calls are urgent.", "A car stuck in the garage can't wait for tomorrow."],
      ["Competition is heavy on Google.", "Reviews and fast answers decide who gets the call."],
      ["Replacements get quoted.", "New doors and openers get compared, so follow-up matters."],
    ],
    sizes: [
      ["Owner and a van", "Call capture, booking, invoices", "Housecall Pro, Jobber or Workiz, plus text-back"],
      ["Several techs", "Dispatch, price books, payments", "ServiceTitan, Workiz or Housecall Pro"],
      ["Any size, calls slipping", "AI answering, quote follow-up, tune-up plans, reviews", "A marketing CRM connected to your field software"],
    ],
    fsm: "Field service software such as ServiceTitan, Workiz or Housecall Pro is built to dispatch techs, use price books and take payment. A marketing CRM is built to answer every call, follow up on replacement quotes, run tune-up campaigns and ask for reviews.",
    autos: [
      ["24/7 AI answering", "Calls get answered, details taken and the visit booked, or passed to your tech. Read <a href=\"/guides/local-services-ads-vs-google-ads\">Local Services Ads vs Google Ads</a> if you're paying for those calls."],
      ["Replacement quote follow-up", "Short messages over one to two weeks after a door or opener quote."],
      ["Yearly tune-up reminder", "Every past customer gets a tune-up offer once a year."],
      ["Review request after every job", "A Google review request the same day."],
    ],
    seasonal: ["Before winter: tune-ups and weather seals", "Spring: door replacements and upgrades", "Yearly: safety check reminders", "Older openers: replacement offers"],
    skip: ["Tools that slow down booking", "Generic sales pipelines", "Paying twice for dispatch"],
    faq: [
      ["What software do garage door companies use?", "Common choices include ServiceTitan, Workiz and Housecall Pro for dispatch and payments. Many add a marketing CRM for answering, follow-up and reviews."],
      ["How do garage door companies get more calls?", "Strong Google reviews, a well-run Google Business Profile and answering every call. A CRM handles the answering and reviews."],
      ["Can AI answer garage door repair calls?", "Yes. It can book the visit and pass urgent calls to you."],
      ["Can you set this up for my garage door company?", "Yes. We set up HighLevel with AI answering, follow-up, tune-up reminders and reviews."],
    ],
  },
  {
    key: "tree-service", single: "tree service", plural: "tree service companies", shop: "tree service business", what: "tree service", marketing: "/marketing/tree-service",
    title: "Best CRM for Tree Service Companies (2026)",
    description: "What a tree service company needs from a CRM: storm call handling, estimate booking, quote follow-up, plant health plans and reviews. Best fit by size.",
    h1: "Best CRM for tree service companies",
    lede: "Tree work comes in bursts after storms and in quotes the rest of the year. Here's how to choose a CRM that handles both.",
    short: "tree services need storm calls answered, estimate visits booked, quotes followed up and reviews requested. Arborist software runs crews and equipment; a marketing CRM fills the schedule between storms.",
    pains: [
      ["Storms flood the phone.", "After a big storm, you can't answer every call yourself."],
      ["Most jobs need a visit to quote.", "Booking estimate visits efficiently saves whole days."],
      ["Quotes go quiet.", "Removals and big prunes get compared."],
    ],
    sizes: [
      ["Owner and a crew", "Call capture, estimate booking, quotes, invoices", "Jobber, plus a follow-up CRM"],
      ["Several crews", "Crew scheduling, equipment, estimates", "ArboStar, SingleOps or Jobber"],
      ["Any size, quotes stalling", "AI answering, quote follow-up, plans, reviews", "A marketing CRM connected to your software"],
    ],
    fsm: "Tree service software such as ArboStar, SingleOps or Jobber is built for estimates, crews and equipment. A marketing CRM is built to answer storm calls, book estimates, follow up and ask for reviews.",
    autos: [
      ["Storm-day answering", "AI answering takes every caller's address and problem, flags emergencies and books estimate visits."],
      ["Estimate booking by area", "Book estimates in the same part of town on the same day, with reminders."],
      ["Quote follow-up", "Short messages over two weeks, stopping on reply."],
      ["Review request after cleanup", "A Google review request after the job, with a photo if they like."],
    ],
    seasonal: ["Late winter: pruning and dormant-season work", "Before storm season: hazard tree checks for past customers", "Fall: cleanups and removals", "Yearly: plant health care reminders"],
    skip: ["Generic sales CRMs", "Messages that keep going after a reply", "Complex tools for a one-crew company"],
    faq: [
      ["What software do tree service companies use?", "Common choices include ArboStar, SingleOps and Jobber. Many add a marketing CRM for answering, follow-up and reviews."],
      ["How do tree services handle storm calls?", "With AI answering or text-back, so every caller is captured and urgent jobs are flagged."],
      ["Do tree services need a CRM?", "Once quotes start slipping or storm calls go unanswered, yes."],
      ["Can you set this up for my tree service?", "Yes. We build answering, estimate booking, follow-up and reviews in HighLevel."],
    ],
  },
  {
    key: "pressure-washing", single: "pressure washing company", plural: "pressure washing companies", shop: "pressure washing business", what: "pressure washing", marketing: "/marketing/pressure-washing",
    title: "Best CRM for Pressure Washing Businesses (2026)",
    description: "What a pressure washing business needs from a CRM: instant quotes, online booking, yearly repeat reminders, reviews and upsells. Best fit by size.",
    h1: "Best CRM for pressure washing businesses",
    lede: "Pressure washing is quick to quote and easy to repeat. The right CRM quotes fast and books the same customers every year. Here's what to pick.",
    short: "pressure washing companies need instant quotes, online booking, yearly repeat reminders and review requests with photos. Quoting and scheduling tools run the jobs; a marketing CRM keeps the calendar full every season.",
    pains: [
      ["Leads want a price now.", "Homeowners compare quotes the same day."],
      ["Every customer repeats.", "Houses and driveways get dirty again. Remind them yearly and you won't need new leads for half your work."],
      ["Before-and-after photos sell.", "Nothing shows the result like a photo, on Google and social."],
    ],
    sizes: [
      ["Owner operator", "Instant quotes, booking, invoices", "Jobber or Housecall Pro, plus text-back"],
      ["Several rigs", "Scheduling, bidding, crew tracking", "Jobber, Housecall Pro or ResponsiBid for bids"],
      ["Any size, slow season", "Repeat reminders, upsells, reviews", "A marketing CRM connected to your software"],
    ],
    fsm: "Field service software such as Jobber or Housecall Pro handles scheduling and invoices, and bidding tools such as ResponsiBid help quote. A marketing CRM is built for instant replies, yearly reminders, upsells and reviews.",
    autos: [
      ["Instant quote reply", "A new lead gets a text with a price range or a photo request in seconds."],
      ["Yearly repeat reminder", "Twelve months after the job: \"Time for this year's wash? Same price as last year.\""],
      ["Upsell offers", "House wash customers get offers for windows, gutters or roof cleaning, if you do them."],
      ["Review request with photo", "A Google review request after the job, with your before-and-after photo."],
    ],
    seasonal: ["Early spring: house washes and decks", "Summer: driveways and patios", "Fall: gutters and roof cleaning", "Before the holidays: holiday lighting, if you offer it"],
    skip: ["Generic sales CRMs", "Long quote forms", "Paying for two scheduling tools"],
    faq: [
      ["What is the best CRM for a pressure washing business?", "Many use Jobber or Housecall Pro for scheduling and invoices, and a marketing CRM for instant replies, yearly reminders and reviews."],
      ["How do pressure washing companies get repeat customers?", "Remind every past customer once a year with a simple rebook link."],
      ["Do pressure washers need online booking?", "It helps, especially for standard jobs like house washes and driveways."],
      ["Can you set this up for my pressure washing business?", "Yes. We set up HighLevel with instant replies, booking, yearly reminders and reviews."],
    ],
  },
  {
    key: "fence-companies", single: "fence company", plural: "fence companies", shop: "fence business", what: "fencing", marketing: "/marketing/fence-companies",
    title: "Best CRM for Fence Companies (2026 Guide)",
    description: "What a fence company needs from a CRM: fast estimate booking, quote follow-up, deposits, permit-to-install updates and reviews. Best fit by size.",
    h1: "Best CRM for fence companies",
    lede: "Fence jobs are high-ticket, compared and slow to close. Here's what a fence company needs from a CRM to win more of them.",
    short: "fence companies need estimate visits booked fast, quotes followed up for weeks, deposits collected and customers updated from permit to install. Job software runs the install; a marketing CRM wins the job.",
    pains: [
      ["Every job gets quoted against others.", "Homeowners compare fence quotes on price, material and timing."],
      ["Waits frustrate customers.", "Permits and materials take time. Updates keep customers from canceling."],
      ["New fences are visible.", "Neighbors notice. A review and a yard sign bring the next job."],
    ],
    sizes: [
      ["Owner selling", "Estimate booking, quotes, follow-up, deposits", "Jobber or Housecall Pro, plus a follow-up CRM"],
      ["Several crews", "Scheduling, materials, job tracking", "Jobber, Housecall Pro or JobNimbus"],
      ["Any size, quotes stalling", "Follow-up, deposits, updates, reviews", "A marketing CRM connected to your software"],
    ],
    fsm: "Field service software such as Jobber, Housecall Pro or JobNimbus handles scheduling, quotes and invoices. A marketing CRM is built to book estimates, follow up, take deposits, send updates and ask for reviews.",
    autos: [
      ["Estimate booking", "Leads book an estimate visit online, with reminders."],
      ["Quote follow-up", "Messages over two to three weeks, stopping on reply."],
      ["Deposit and status updates", "A deposit link with the approval, then automatic updates: permit filed, materials ordered, install date."],
      ["Review request after install", "A Google review request when the fence is done. See the <a href=\"/guides/fence-company-marketing-guide\">fence company marketing guide</a>."],
    ],
    seasonal: ["Late winter: book spring installs", "Spring: pet and privacy fences", "Before summer: pool fences", "A few years later: stain and repair offers"],
    skip: ["Generic sales pipelines", "Complex job costing for small crews", "Messages with no stop on reply"],
    faq: [
      ["What CRM do fence companies use?", "Many use Jobber, Housecall Pro or JobNimbus for jobs, and add a marketing CRM for follow-up and reviews."],
      ["How do fence companies follow up on quotes?", "Short messages over a few weeks, stopping on reply. A CRM sends them automatically."],
      ["Should fence companies take deposits?", "Many do, to cover materials. Check what's normal where you work."],
      ["Can you set this up for my fence company?", "Yes. We set up HighLevel with estimate booking, follow-up, deposits, updates and reviews."],
    ],
  },
  {
    key: "concrete-contractors", single: "concrete contractor", plural: "concrete contractors", shop: "concrete business", what: "concrete work", marketing: "/marketing/concrete-contractors",
    title: "Best CRM for Concrete Contractors (2026)",
    description: "What a concrete contractor needs from a CRM: estimate booking, quote follow-up, deposits, weather rescheduling and reviews. Best fit by company size.",
    h1: "Best CRM for concrete contractors",
    lede: "Concrete jobs depend on quotes, deposits and the weather. Here's what a concrete contractor needs from a CRM, and what to skip.",
    short: "concrete contractors need estimates booked fast, quotes followed up, deposits collected and customers told quickly when weather moves a pour. Job software tracks the work; a marketing CRM wins it and keeps customers informed.",
    pains: [
      ["Big quotes, slow decisions.", "Driveways and patios get compared and delayed."],
      ["Weather moves pours.", "Customers need to know fast when the date changes."],
      ["Work lasts years.", "Past customers and their neighbors are your best future leads."],
    ],
    sizes: [
      ["Owner selling", "Estimate booking, quotes, follow-up, deposits", "Jobber, plus a follow-up CRM"],
      ["Several crews", "Scheduling, job tracking, estimates", "Jobber or JobTread"],
      ["Any size, quotes stalling", "Follow-up, deposits, weather texts, reviews", "A marketing CRM connected to your software"],
    ],
    fsm: "Job software such as Jobber or JobTread handles estimates, schedules and invoices. A marketing CRM is built to book estimates, follow up, take deposits, send weather updates and ask for reviews.",
    autos: [
      ["Estimate booking", "Leads book an estimate time online, with reminders."],
      ["Quote follow-up", "Messages over two to three weeks, stopping on reply."],
      ["Weather reschedule texts", "One message to everyone booked that day when rain moves the pour."],
      ["Review request after the pour", "A Google review request once the job is done."],
    ],
    seasonal: ["Early spring: book the season", "Summer: patios and driveways", "Fall: last pours before the cold", "A few years later: sealing offers to past customers"],
    skip: ["Generic sales CRMs", "Tools that need an office manager to run", "Paying for two estimating tools"],
    faq: [
      ["What software do concrete contractors use?", "Many use Jobber or JobTread for estimates and jobs, and add a marketing CRM for follow-up and reviews."],
      ["How do concrete contractors get more jobs?", "Answer fast, follow up on every quote, and ask every customer for a Google review."],
      ["Can a CRM handle weather delays?", "Yes. One message can reach everyone booked that day, with a link to pick a new date."],
      ["Can you set this up for my concrete business?", "Yes. We set up HighLevel with estimate booking, follow-up, deposits and reviews."],
    ],
  },
  {
    key: "deck-builders", single: "deck builder", plural: "deck builders", shop: "deck building business", what: "deck building", marketing: "/marketing/deck-builders",
    title: "Best CRM for Deck Builders (2026 Guide)",
    description: "What a deck builder needs from a CRM: design consult booking, long quote follow-up, deposits, project updates and reviews. Best fit by company size.",
    h1: "Best CRM for deck builders",
    lede: "Decks are planned for months and built in a short season. Here's how a deck builder should choose a CRM to fill that season early.",
    short: "deck builders need consults booked, quotes followed up through the planning months, deposits that lock the build date and updates during the project. Construction software runs the build; a marketing CRM fills the calendar before spring.",
    pains: [
      ["The season is short.", "Most people want their deck by summer, so spring fills fast."],
      ["Planning takes months.", "Leads from winter don't decide until spring."],
      ["Every deck is a showcase.", "Photos and reviews sell the next one."],
    ],
    sizes: [
      ["Owner selling", "Consult booking, quotes, follow-up, deposits", "Jobber, plus a follow-up CRM"],
      ["Several crews", "Project schedules, budgets, client updates", "Buildertrend or JobTread"],
      ["Any size, slow sign-ups", "Long follow-up, deposits, updates, reviews", "A marketing CRM connected to your software"],
    ],
    fsm: "Construction software such as Buildertrend or JobTread handles schedules, budgets and selections; Jobber suits smaller builders. A marketing CRM is built to book consults, nurture leads through winter, take deposits and ask for reviews.",
    autos: [
      ["Consult booking", "Leads book a design consult online, with reminders."],
      ["Winter nurture", "Monthly notes with photos and material ideas for leads planning ahead, stopping on reply."],
      ["Deposit to lock the date", "A deposit link with the signed quote."],
      ["Review request at completion", "A Google review request with photos when the deck is done."],
    ],
    seasonal: ["Winter: plan and book spring builds", "Spring: build season opens", "Late summer: book fall builds", "Every few years: staining and repair offers"],
    skip: ["Generic sales CRMs", "Tools you won't keep updated", "Messages without a stop on reply"],
    faq: [
      ["What CRM do deck builders use?", "Smaller builders often use Jobber; larger ones use Buildertrend or JobTread. Many add a marketing CRM for follow-up and reviews."],
      ["How do deck builders fill the spring?", "Start following up in winter with leads who are planning, and lock dates with deposits."],
      ["Do deck builders need a CRM?", "Once leads start slipping between winter inquiry and spring decision, yes."],
      ["Can you set this up for my deck business?", "Yes. We set up HighLevel with consult booking, nurture, deposits and reviews."],
    ],
  },
];

const tradePages = TRADES.map(page);

const hub = {
  slug: "best-crm-by-trade",
  path: "/guides/best-crm-by-trade",
  title: "Best CRM by Trade: Home Service Software Guide (2026)",
  description: "The best CRM for each home service trade, from handymen and roofers to HVAC and cleaning: what each trade needs, the software commonly used, and how to choose.",
  h1: "The best CRM for every home service trade",
  lede: "Every trade needs something different from a CRM. But in every trade, the same mix-up costs owners jobs: buying software that organizes work when the real problem is getting more of it. Pick your trade below, or read the short version first.",
  eyebrow: "CRM by trade",
  readMinutes: 5,
  article: { date: DATE, updated: UPDATED },
  ctaTitle: "Tell us your trade. We'll show you the setup.",
  content: `
<div class="callout"><p><strong>Short version:</strong> field service software runs your jobs (schedule, quotes, invoices). A sales and marketing CRM runs your leads and customers (calls, follow-up, reviews, repeat work). Choose the one that fixes your biggest leak first, then connect the other.</p>${crmVsCallout({})}</div>
<h2>Pick your trade</h2>
<table>
<tr><th>Trade</th><th>What matters most</th><th>Guide</th></tr>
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
].map(([t, m, k]) => `<tr><td>${t}</td><td>${m}</td><td><a href="/guides/best-crm-for-${k}">Best CRM for ${t === "Any contractor" ? "contractors" : t.toLowerCase()}</a></td></tr>`).join("\n")}
</table>
${crmVsSection({
  heading: "Jobber and Housecall Pro vs a sales and marketing CRM",
  intro: `Field service management (FSM) software such as Jobber, Housecall Pro, Workiz or ServiceTitan is built around technicians and the job: it schedules and dispatches the work, sends quotes and invoices and stores job history. A sales and marketing CRM such as the one we build on HighLevel is built around growth: it catches every lead, answers and follows up, asks for reviews and brings past customers back. The full comparison is in <a href="/guides/crm-vs-field-service-software">field service management software vs CRM</a>.`,
})}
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
    ...crmVsFaq({}),
    ["Is field service management software the same as a CRM?", "No. FSM software manages jobs and technicians. A sales and marketing CRM manages leads and customer relationships and runs the follow-up. FSM tools include a basic customer list, but usually less follow-up."],
    ["Do I need both a CRM and field service software?", "Often, once you're growing. Let one own the schedule and invoice and the other own calls, follow-up and reviews, and connect them."],
    ["Can you set up a CRM for my trade?", "Yes. We set up and run a HighLevel CRM with the automations for your trade, connected to your job software."],
  ],
};

export const guidesCrm = [hub, ...tradePages];
export const CRM_TRADE_GUIDES = Object.fromEntries(TRADES.map((t) => [t.key, `best-crm-for-${t.key}`]));
