// "Everything you need to know about <platform>" guides, batch 3: JobNimbus and AccuLynx (added 2026-12-04, owner
// request: "write blogs on all these big platforms, then suggest if it's a good fit or not. Be honest"). These are the
// complete explainer and fit guides. Opinion pages (roofing-software-reviews), the best CRM for roofers page and the
// CRM vs field service page already exist and are linked, not repeated.
//
// Queries targeted:
// 1. jobnimbus-software-guide: what is jobnimbus, jobnimbus software, jobnimbus pricing 2026, how does jobnimbus work,
//    jobnimbus features, is jobnimbus good for small business, jobnimbus for roofers / roofing crm.
// 2. acculynx-software-guide: what is acculynx, acculynx software, acculynx pricing 2026, how does acculynx work,
//    acculynx features, is acculynx good for small business, acculynx for roofers / roofing software.
//
// Sources read 2026-12-04:
// JobNimbus: www.jobnimbus.com (pricing, roofing and terms pages) returned HTTP 403 / a CloudFront country block to
// every reader we tried, so no fact on these pages comes from jobnimbus.com itself. Read instead: the JobNimbus help
// center (support.jobnimbus.com): home, Integrations index, Zapier triggers and actions, Additional Resources, backup
// or copy account data, Settings index, cancel or downgrade (March 2026+ accounts), user roles and seats, manage
// subscription, terms and conditions pointer, Legacy index, legacy cancel, Engage index, what is Engage, Engage
// credits, Suppliers index, what are supplier integrations, JobNimbus Payments index, Payments fees, Jobs/Contacts/
// Boards index, board components, Financials index, Automations index, which measurement reports work, what is
// Xactimate, JobNimbus Marketing index and "Roofer Marketers is now JobNimbus Marketing". Zapier's JobNimbus app page.
// Utah Business press release (2026-11-03, JobNimbus Enterprise launch) and Utah Business profile (2025-08-14, Ben
// Hodson, funding). SuperDupr's JobNimbus review (read the pricing page 2026-09-12, updated 2026-10-24) and Projul's
// JobNimbus pricing analysis (a competitor) for plan names, user caps, trial and third-party price figures, all
// attributed. Trustpilot jobnimbus.com (2.8 from 400 reviews on 2026-12-04).
// AccuLynx: acculynx.com/pricing/ (redirects to a pricing request form), /plan-options/ (Pro vs Elite table, read in
// full in a browser), /add-ons/, /faq/, /about-acculynx/, /features/roofing-crm/, /features/roofing-production-
// management/, /features/roofing-finance/, /integrations/, /appconnections/, /accupay-payment-processing/,
// /text-messaging/, /roofing-app/, /mobile-crew-app/, the insurance restoration blog post (updated 2025-10-23), and the
// General Terms and Conditions at my.acculynx.com/signin/TermsView (updated January 23, 2026; billing, renewal,
// cancellation and data sections read word for word in a browser). Zapier's AccuLynx app page. Trustpilot acculynx.com
// (3.6 from 94 reviews on 2026-12-04). fieldtask.io/features (for what FieldTask does and doesn't list).
// Not verified and left out: any JobNimbus or AccuLynx price from the vendors themselves (neither publishes one),
// AccuLynx card/ACH rates, JobNimbus contract length and auto-renewal terms, any AccuLynx-Xactimate link (none listed).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:crm}}. No native integration claimed with either
// platform: both have Zapier apps (confirmed on zapier.com), so we only say "through Zapier or Make".
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// JobNimbus sources (read 2026-12-04)
const JN_HELP = (t = "JobNimbus's help center") => A("https://support.jobnimbus.com/", t);
const JN_INTEG = (t = "integrations list") => A("https://support.jobnimbus.com/integrations", t);
const JN_ZAP = (t = "help article on Zapier") => A("https://support.jobnimbus.com/what-zapier-triggers-and-actions-does-jobnimbus-support", t);
const ZAP_JN = (t = "Zapier's JobNimbus page") => A("https://zapier.com/apps/jobnimbus/integrations", t);
const JN_BACKUP = (t = "help article on backing up your data") => A("https://support.jobnimbus.com/backup-or-copy-account-data", t);
const JN_CANCEL = (t = "cancel or downgrade article") => A("https://support.jobnimbus.com/how-do-i-cancel-or-downgrade-my-jobnimbus-subscription", t);
const JN_SEATS = (t = "roles and seats article") => A("https://support.jobnimbus.com/what-are-user-roles-and-seats", t);
const JN_SUB = (t = "subscription article") => A("https://support.jobnimbus.com/how-do-i-manage-my-jobnimbus-subscription", t);
const JN_LEGACY = (t = "legacy cancellation article") => A("https://support.jobnimbus.com/how-do-i-cancel-my-account-legacy", t);
const JN_ENGAGE = (t = "Engage article") => A("https://support.jobnimbus.com/what-is-engage-and-how-do-i-add-it-to-my-jobnimbus-account", t);
const JN_CREDITS = (t = "Engage credits article") => A("https://support.jobnimbus.com/what-are-engage-credits-and-how-do-i-configure-them", t);
const JN_PAYFEES = (t = "JobNimbus Payments fee article") => A("https://support.jobnimbus.com/what-are-the-fees-associated-with-jobnimbus-payments", t);
const JN_SUPPLY = (t = "supplier integrations article") => A("https://support.jobnimbus.com/what-are-supplier-integrations-in-jobnimbus", t);
const JN_MEASURE = (t = "measurement reports article") => A("https://support.jobnimbus.com/which-measurement-reports-work-with-jobnimbus", t);
const JN_XACT = (t = "Xactimate article") => A("https://support.jobnimbus.com/what-is-xactimate", t);
const JN_AUTO = (t = "Automations section") => A("https://support.jobnimbus.com/automations", t);
const JN_BOARDS = (t = "boards article") => A("https://support.jobnimbus.com/what-are-the-different-components-of-a-board", t);
const JN_FIN = (t = "Financials section") => A("https://support.jobnimbus.com/financials", t);
const JN_MKT = (t = "JobNimbus Marketing") => A("https://support.jobnimbus.com/roofer-marketers-is-now-jobnimbus-marketing", t);
const JN_PR = (t = "JobNimbus's November 2026 Enterprise announcement") => A("https://www.utahbusiness.com/press-releases/2026/11/03/jobnimbus-launches-enterprise-solutions-multi-location-roofing-operators/", t);
const JN_UB = (t = "Utah Business") => A("https://www.utahbusiness.com/entrepreneurship/2025/08/14/jobnimbus-ben-hodson-software-platform-heroes-contractors/", t);
const JN_PRICE = (t = "JobNimbus's pricing page") => A("https://www.jobnimbus.com/pricing", t);
const SUPERDUPR = (t = "SuperDupr's JobNimbus review") => A("https://superdupr.com/blog/jobnimbus-review", t);
const PROJUL = (t = "Projul's JobNimbus pricing write-up") => A("https://projul.com/blog/jobnimbus-pricing-analysis-2026/", t);
const TP_JN = (t = "Trustpilot") => A("https://www.trustpilot.com/review/jobnimbus.com", t);

// AccuLynx sources (read 2026-12-04)
const AL_PRICE = (t = "AccuLynx's pricing page") => A("https://acculynx.com/pricing/", t);
const AL_PLANS = (t = "AccuLynx's plan options page") => A("https://acculynx.com/plan-options/", t);
const AL_ADDONS = (t = "add-ons page") => A("https://acculynx.com/add-ons/", t);
const AL_FAQ = (t = "AccuLynx's FAQ") => A("https://acculynx.com/faq/", t);
const AL_ABOUT = (t = "AccuLynx's about page") => A("https://acculynx.com/about-acculynx/", t);
const AL_CRM = (t = "CRM features page") => A("https://acculynx.com/features/roofing-crm/", t);
const AL_PROD = (t = "production page") => A("https://acculynx.com/features/roofing-production-management/", t);
const AL_FIN = (t = "finance page") => A("https://acculynx.com/features/roofing-finance/", t);
const AL_INTEG = (t = "integrations page") => A("https://acculynx.com/integrations/", t);
const AL_APPCONN = (t = "AppConnections page") => A("https://acculynx.com/appconnections/", t);
const ZAP_AL = (t = "Zapier's AccuLynx page") => A("https://zapier.com/apps/acculynx/integrations", t);
const AL_PAY = (t = "AccuPay page") => A("https://acculynx.com/accupay-payment-processing/", t);
const AL_TEXT = (t = "texting page") => A("https://acculynx.com/text-messaging/", t);
const AL_APP = (t = "Field App page") => A("https://acculynx.com/roofing-app/", t);
const AL_CREW = (t = "Crew App page") => A("https://acculynx.com/mobile-crew-app/", t);
const AL_INS = (t = "AccuLynx's insurance restoration article") => A("https://acculynx.com/5-ways-acculynx-can-help-streamline-your-insurance-restoration-process", t);
const AL_TERMS = (t = "AccuLynx's Terms and Conditions") => A("https://my.acculynx.com/signin/TermsView", t);
const TP_AL = (t = "Trustpilot") => A("https://www.trustpilot.com/review/acculynx.com", t);

// Shared (facts from OWNER-FACTS.md and fieldtask.io/features only)
const FT = (t = "FieldTask") => A("https://fieldtask.io/features", t);
const WHO = `TableTurnerr is a small, owner-run company. When you call (332) 333-1008, you talk to an owner.`;

export const guidesPlatforms3 = [
  // ---------------------------------------------------------------- 1. JobNimbus
  {
    slug: "jobnimbus-software-guide",
    path: "/guides/jobnimbus-software-guide",
    title: "JobNimbus Software: Everything You Need to Know (2026)",
    description: "What is JobNimbus? How the roofing CRM works, 2026 plans and pricing, Engage and payment fees, integrations, contracts, and who it fits by crew size.",
    h1: "What is JobNimbus? Everything roofers need to know in 2026",
    lede: "JobNimbus is a CRM and job board built for roofing and exterior contractors. This guide covers how it works, what the plans and add-ons cost (as far as anyone outside a sales call can tell), what it connects to, and whether your crew is big enough to need it.",
    eyebrow: "Software guide", readMinutes: 13, article: { date: DATE },
    ctaTitle: "Not sure you need JobNimbus yet?",
    content: `
<div class="callout"><p><strong>Short version:</strong> JobNimbus is roofing software from Lehi, Utah that tracks a job from the first lead to the final payment: boards, measurements, estimates, supplier orders, work orders, invoices and payments. It's genuinely built for how roofers sell and build. Prices aren't published, all four plans are "request pricing", and texting and card processing cost extra. If you run about 3 to 5 crews or a couple of sales reps, it can pay for itself. If it's you and one or two crews, you probably don't need it yet. Either way, it runs the jobs you already have. It won't do much to get you the next one.</p></div>

<p>What is JobNimbus? JobNimbus software is a CRM (customer list and sales pipeline) and production tool made for roofers, with gutters, siding and fencing contractors as the next ring out. Instead of a generic calendar, you get a board of cards, one per job, that moves from lead to inspection to signed to built to paid. This page explains how JobNimbus works, its main features, JobNimbus pricing in 2026, the add-ons, contracts, integrations and who it fits.</p>
<p>We read ${JN_HELP()}, its press releases and a few outside reviews on December 4, 2026. We don't sell JobNimbus and we don't get paid if you buy it. If you want to read what roofers complain about, that's on our ${A("/guides/roofing-software-reviews", "roofing software reviews")} page. This page is the full explainer.</p>

<h2>What is JobNimbus, and who makes it?</h2>
<p>JobNimbus started in 2013, after founder and CEO Ben Hodson had lunch with a group of roofers who showed him how little software existed for their trade, according to ${JN_UB()}. The company is based in Lehi, Utah. It ran without outside money for about seven years, then raised a round led by Mainsail Partners in 2021 and a $330 million Series B led by Sumeru Equity Partners in November 2024, per the same article.</p>
<p>In ${JN_PR()}, the company calls itself the "#1 AI-enabled CRM for roofing and exterior contractors" and says over 8,000 contractors use it. It also runs ${JN_MKT()}, a digital marketing team for roofing companies that used to be called Roofer Marketers. That's a service, not part of the software.</p>
<p>Who it's built for: roofers first, doing retail and insurance work. Exterior trades fit too, and the help center even has a fence measurement tool. If you're a plumber or HVAC shop, this isn't your software.</p>

<h2>How does JobNimbus work day to day?</h2>
<p>Here's a roof replacement from first call to final payment, using the steps JobNimbus describes in its help center.</p>
<ol>
<li><strong>The lead comes in.</strong> From your web form, Angi, a door-knocking app like SalesRabbit or Spotio, or typed in by hand. It becomes a contact or a job.</li>
<li><strong>It lands on a board.</strong> Per the ${JN_BOARDS()}, each column is tied to a status, and statuses roll up into workflow stages from Lead to Completed. Each card shows how many days it has sat in that status, its tasks, attachments and who's assigned. You move the card, the job moves.</li>
<li><strong>Inspection and measurements.</strong> You can order EagleView reports inside JobNimbus, connect Hover (Hover Pro plan), or upload a GAF QuickMeasure, Roofr or RoofSnap file. The numbers fill "measurement tokens" so your estimate quantities calculate themselves. RoofScope reports attach as a PDF, but you type those numbers in. Details are in the ${JN_MEASURE()}.</li>
<li><strong>Estimate and signature.</strong> Estimates use your margin and markup settings, can let the homeowner pick colors or product options, can show financing, and can be signed in person or sent for e-signature. A signed estimate can't be edited. See the ${JN_FIN()}.</li>
<li><strong>Order materials.</strong> If you have an account with ABC Supply, SRS Distribution or QXO, linked items price from the supplier's current price and you can turn the estimate into a material order. The ${JN_SUPPLY()} says the supplier sends status updates back to JobNimbus.</li>
<li><strong>Build it.</strong> Work orders go to your crew or subs. Field and Subcontractor users work from the mobile app.</li>
<li><strong>Get paid.</strong> Invoices, deposits, progress payments, card and eCheck payments through JobNimbus Payments, and homeowner financing through partners such as Wisetack.</li>
<li><strong>Follow up.</strong> Automations can send emails (welcome, appointment reminders, payment reminders, review requests), create tasks and move statuses. Texting needs the Engage add-on.</li>
</ol>

<h3>What about insurance jobs and supplements?</h3>
<p>JobNimbus's ${JN_XACT()} says it imports completed Xactimate claims through XactAnalysis assignments into the job's documents, but also says Xactimate "is only compatible with JobNimbus legacy financials." We didn't find a dedicated supplement tracker in the help center, so you'd track claim stages (adjuster meeting, approved, supplement sent, supplement approved) with your own statuses and custom fields. In a demo, ask them to walk one insurance job with a supplement from start to finish.</p>

<h2>What are JobNimbus's main features?</h2>
<p>Besides the boards, measurements, estimates, supplier orders, work orders and payments above:</p>
<ul>
<li><strong>Automations</strong>, event-based (status changed, estimate signed, new lead) and time-based (stuck in a status too long, before an appointment). See the ${JN_AUTO()}.</li>
<li><strong>Calendar and tasks</strong> for inspections, installs and follow-up calls.</li>
<li><strong>Reports and analytics.</strong> The November 2026 release says new analytics came to every plan.</li>
<li><strong>Engage</strong>, a paid texting add-on.</li>
</ul>

<h2>How much does JobNimbus cost in 2026?</h2>
<p>JobNimbus doesn't publish prices. On December 4, 2026, ${JN_PRICE()} returned an access error to us (it blocked our location), so we couldn't read it ourselves. The plan names and limits below come from ${SUPERDUPR()}, which read the pricing page on September 12, 2026 and updated on October 24, 2026. ${PROJUL()} lists the same plans and user caps. Both say every plan shows "Request pricing."</p>
<table>
<thead><tr><th>Plan</th><th>Users</th><th>Limits reported</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Essentials</td><td>Up to 3</td><td>3 boards, 10 active automations, 2 integrations, 1 location</td><td>Request pricing</td></tr>
<tr><td>Pro</td><td>Up to 10</td><td>5 boards, 30 automations, 5 integrations, up to 2 locations</td><td>Request pricing</td></tr>
<tr><td>Premium</td><td>Up to 19</td><td>Unlimited boards, 100 automations, unlimited integrations, up to 5 locations, premium implementation and a technical account manager</td><td>Request pricing</td></tr>
<tr><td>Enterprise</td><td>20 or more</td><td>Unlimited boards, automations, integrations and locations</td><td>Request pricing</td></tr>
</tbody>
</table>
<p>Source: third-party reviews of JobNimbus's pricing page (SuperDupr, September and October 2026). Not read on JobNimbus's own site on December 4, 2026. Ask for a written quote.</p>
<p>About the dollar figures you'll find online: Projul, which sells competing contractor software, cites ITQlick figures of $225 a month for the older Growing plan and $550 for Established, before per-user fees of $20 to $75 a user. Those are third-party numbers for plan names JobNimbus has since replaced. They are not JobNimbus's published prices.</p>
<p>Enterprise launched on November 3, 2026. The announcement lists a dedicated implementation specialist, roll-up reporting across branches, Analytics AI, QuickBooks sync (NetSuite and Sage in beta), supplier ordering and integrated payments and financing.</p>

<h2>What costs extra on top of the plan?</h2>
<ul>
<li><strong>Seats.</strong> You pay per seat, by role (Admin, Sales, Field, Subcontractor). The ${JN_SEATS()} says deactivating a person doesn't lower your billed seat count. You have to ask your account executive to remove seats, and there are no refunds or credits if you forget during a billing cycle.</li>
<li><strong>Engage texting.</strong> A separate monthly plan, and the ${JN_ENGAGE()} says plans "aren't refundable once you confirm." The ${JN_CREDITS()} lists 200, 2,000 and 10,000 included credits on the Starter, Premium and Enterprise Engage plans. Every incoming and outgoing message uses credits (one credit per 160 characters, one per photo). Extra credits cost $0.05 or $0.03 each depending on your plan. Plan prices are shown inside your account, not in the help center. You also have to register your business before carriers deliver texts (our ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC guide")} explains why).</li>
<li><strong>Card and eCheck fees.</strong> The ${JN_PAYFEES()} lists 3.2% plus $0.29 per card payment, 1% per ACH payment capped at $50, a one-time $20 boarding fee taken from your first payout, and $15 per chargeback. Your company pays the fee on debit cards. On a $15,000 roof paid by card, 3.2% is $480 plus the 29 cents. On big jobs, it's worth offering ACH or check.</li>
<li><strong>Measurement reports.</strong> Paid to the provider. EagleView works through your own connected account, and the Hover integration needs Hover's Pro plan.</li>
<li><strong>Zapier</strong>, if you use it, is its own subscription.</li>
<li><strong>Services.</strong> SuperDupr lists professional services and marketing bundles as add-ons, and Projul says premium support and custom training cost extra. JobNimbus Marketing is a separate service with no published price.</li>
</ul>

<h2>Is there a contract, a free trial, and how do you cancel?</h2>
<ul>
<li><strong>Trial.</strong> SuperDupr and Projul both mention a 14-day free trial from JobNimbus's FAQ. We couldn't confirm it on JobNimbus's site.</li>
<li><strong>Contract.</strong> SuperDupr quotes the FAQ as saying "contract terms vary by plan selection." JobNimbus's terms page was blocked for us too, so ask for the term, renewal and cancellation rules in writing.</li>
<li><strong>Changing your plan.</strong> The ${JN_SUB()} says you can't add or remove seats yourself. You schedule a call, sign a quote and check out. Mid-cycle changes are prorated, and removing seats gives a credit toward your next bill, not a refund.</li>
<li><strong>Cancelling.</strong> For accounts that signed up from March 2026 on, the ${JN_CANCEL()} says to contact your Customer Account Executive. For older accounts, the ${JN_LEGACY()} warns that JobNimbus "does not guarantee to hold data for canceled accounts."</li>
<li><strong>Getting your data out.</strong> Per the ${JN_BACKUP()}, you export contacts and jobs through custom reports, and photos and documents through "Download All" one contact or job at a time. There's no one-click export of everything. If you have 2,000 jobs with photos, plan that before you cancel.</li>
</ul>

<h2>What does JobNimbus integrate with?</h2>
<p>The help center's ${JN_INTEG()} covers a lot of roofing tools:</p>
<ul>
<li><strong>Measurements:</strong> EagleView, Hover, RoofScope (plus file uploads from GAF QuickMeasure, Roofr and RoofSnap).</li>
<li><strong>Suppliers:</strong> ABC Supply, SRS Distribution, QXO.</li>
<li><strong>Insurance:</strong> Xactimate (legacy financials only).</li>
<li><strong>Door knocking and storms:</strong> SalesRabbit, Spotio, HailTrace.</li>
<li><strong>Photos, forms and estimates:</strong> CompanyCam, naturalForms, ArcSite, Leap, SumoQuote, mySalesman.</li>
<li><strong>Payments and financing:</strong> Global Payments, Wisetack, Sunlight Financial.</li>
<li><strong>Leads, reviews and messaging:</strong> Angi, BirdEye, Podium, Get The Referral.</li>
<li><strong>Accounting:</strong> QuickBooks.</li>
<li><strong>Everything else:</strong> an open API with API keys, and Zapier.</li>
</ul>
<p>JobNimbus has an official Zapier app. Per ${ZAP_JN()} and its own ${JN_ZAP()}, it can start a Zap when a contact or job is created, changed or deleted, and a Zap can create jobs, create or update contacts and add attachments in JobNimbus. One thing to ask: if you're on Essentials with a reported cap of 2 integrations, does Zapier count as one?</p>

<h2>Does JobNimbus have a mobile app?</h2>
<p>Yes, for iPhone and Android. Field users are mobile only: photos, forms, work orders, crew schedules, contacts, jobs and documents. Subcontractors get a narrower view (schedules, work orders, photos, forms and shared files, but no pricing or financials). Boards and estimates work on mobile too. The November 2026 announcement cites a 4.8-star app rating, which is the company's own claim.</p>

<h2>Setting up JobNimbus and switching to it</h2>
<ul>
<li><strong>Map your statuses first.</strong> Write down every stage a job goes through (retail and insurance separately) before you build boards. Changing them later means retraining everyone.</li>
<li><strong>Name your measurement tokens carefully.</strong> Uploaded reports only fill tokens whose names match exactly, including spaces and plurals.</li>
<li><strong>Connect suppliers early.</strong> You need your own ABC, SRS or QXO account, then you import templates.</li>
<li><strong>Register Engage before you need it.</strong> Texts won't send until carriers approve your business and campaign.</li>
</ul>
<p>Help with setup depends on the plan: Premium reportedly includes premium implementation and a technical account manager, and Enterprise includes a dedicated implementation specialist.</p>

<h2>What JobNimbus does well</h2>
<ul>
<li>It follows the roofing sale: inspection, measurement, estimate, supplier order, build, collect.</li>
<li>Boards show where every job is stuck, and for how many days.</li>
<li>Measurements flow into estimates, and estimates into material orders with live supplier pricing.</li>
<li>A long list of roofing integrations, plus Zapier and an open API.</li>
</ul>

<h2>Where JobNimbus falls short</h2>
<ul>
<li><strong>No published prices, and extras add up.</strong> Seats, Engage credits, card fees and measurement reports sit on top of the plan.</li>
<li><strong>Changes go through a rep.</strong> Seats, plans and (for newer accounts) cancelling.</li>
<li><strong>Data export is piecemeal.</strong> Reports for records, one job at a time for files.</li>
<li><strong>Insurance depth.</strong> The Xactimate import only works with legacy financials, and there's no dedicated supplement tracker in the help center.</li>
<li><strong>Reviews are mixed.</strong> On ${TP_JN()} it showed 2.8 from 400 reviews on December 4, 2026. People like how easy it is to organize jobs. Complaints mention support, bugs with photos and uploads, and billing, and Trustpilot notes JobNimbus hasn't replied to negative reviews. The longer opinion roundup is on our ${A("/guides/roofing-software-reviews", "roofing software reviews")} page.</li>
</ul>

<h2>Is JobNimbus good for a small roofing business?</h2>
<p>Our rough rule: roofing software starts paying for itself when the office can't keep every job in its head anymore. That's about 3 to 5 crews, or 2 or more sales reps, or more open jobs than one person can track (we'd say once you're past 15 to 20 at a time). Below that, you're paying for boards and seats to organize work you can already see.</p>
<table>
<thead><tr><th>Your roofing business</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>Owner selling, 1 or 2 crews, a handful of jobs a month</td><td>You probably don't need JobNimbus yet. A CRM that answers every call, books inspections and follows up on every estimate does more for you. Buy measurement reports per roof. For the job side, ${FT()} adds scheduling, work orders, job photos, signatures, time tracking and invoices inside the same CRM.</td></tr>
<tr><td>3 to 5+ crews or 2+ sales reps, retail and insurance</td><td>JobNimbus or ${A("/guides/acculynx-software-guide", "AccuLynx")}. This is the size they're built for.</td></tr>
<tr><td>Gutters, siding or fencing alongside roofing</td><td>JobNimbus is a good fit. It's sold to exterior contractors, and its help center includes a fence measurement tool.</td></tr>
<tr><td>Several branches</td><td>JobNimbus Enterprise or AccuLynx Elite, both built for multiple locations.</td></tr>
<tr><td>Mostly repairs, inspections and maintenance</td><td>A general tool is simpler: ${A("/guides/jobber-software-guide", "Jobber")} or ${A("/guides/housecall-pro-software-guide", "Housecall Pro")}.</td></tr>
</tbody>
</table>

<h2>JobNimbus or something else?</h2>
<ul>
<li><strong>JobNimbus vs AccuLynx.</strong> Both are quote-priced roofing platforms. AccuLynx publishes a two-plan feature table (Pro and Elite) and offers a monthly option it calls "no contracts". JobNimbus sorts its plans by team size. Insurance-heavy roofers should compare supplement tracking side by side. Read our ${A("/guides/acculynx-software-guide", "AccuLynx guide")}.</li>
<li><strong>Roofr</strong> is the other roofing tool people compare. See ${A("/guides/roofing-software-reviews", "roofing software reviews")}.</li>
<li><strong>Jobber or Housecall Pro</strong> if your work is short repair jobs and you don't need supplier ordering or a long sales pipeline.</li>
<li><strong>ServiceTitan</strong> is for big HVAC, plumbing and electrical shops, not roofers (${A("/guides/servicetitan-software-guide", "ServiceTitan guide")}).</li>
</ul>

<h2>What JobNimbus won't do for you</h2>
<p>JobNimbus organizes a job once it exists. Getting the job is mostly a different set of work: answering the phone the week after a hailstorm when you're on a roof, texting back the call you missed, following up on an estimate for six weeks, getting a Google review from every finished roof, and keeping your Google Business Profile busy. JobNimbus can send email reminders and review requests through automations, and texts with Engage. That's real overlap, so be fair about it. What it doesn't do is answer calls for you, and a stock review email gets ignored more than a personal text from the owner. More on this in ${A("/guides/field-service-software-doesnt-get-you-customers", "field service software doesn't get you customers")} and ${A("/guides/how-to-get-more-roofing-customers", "how to get more roofing customers")}.</p>

<h2>Is JobNimbus a good fit for you?</h2>
<p>Honest answer: if you've got several crews and reps and your office is drowning in spreadsheets and texts, JobNimbus is a solid pick. Get a written quote with seats, Engage and card fees, run one real insurance job through the demo, and ask how you'd get your photos out if you ever leave.</p>
<p>If it's mostly you and a crew or two, you probably don't need it yet. That's where we come in. We can run the whole thing for you: CRM, every call answered, estimate follow-up, Google reviews, your website and your Google Business Profile, plus the job side through FieldTask. One system, not two bills.</p>
<p>And if you do go with JobNimbus, think of it as the production side. For sales, marketing and automations, put HighLevel (GoHighLevel) next to it. We set that up and run it, so you don't have to learn it. For a sense of what that side does: one of our roofing clients in Utah, Presidential Roofing, went from 27 to 43 Google reviews in 20 days.</p>

<h2>Where we fit</h2>
<p>${WHO} We build and run a CRM on HighLevel for home-service businesses: missed-call text-back, AI answering (voice or texting), estimate follow-up, Google review requests, reminders, websites and Google Business Profile management. We don't sell JobNimbus and we don't have a native integration with it. JobNimbus has a Zapier app, so we can connect the two through Zapier or Make. Tell us what you want synced and we'll confirm it works before we build. Pricing is {{PRICE:crm}}, see ${A("/pricing", "pricing")}. More for roofers: ${A("/guides/best-crm-for-roofers", "the best CRM for roofers")}, ${A("/guides/gohighlevel-for-construction", "GoHighLevel for construction")}, ${A("/guides/roofing-review-management", "roofing review management")} and ${A("/marketing/roofing", "roofing marketing")}.</p>
`,
    faq: [
      ["What is JobNimbus used for?", "JobNimbus is a CRM and job management tool for roofing and exterior contractors. It tracks each job on a board from lead to payment, with measurements, estimates, supplier material orders, work orders, invoices and payments."],
      ["How much does JobNimbus cost in 2026?", "JobNimbus doesn't publish prices. Reviews that read its pricing page in fall 2026 list four plans (Essentials up to 3 users, Pro up to 10, Premium up to 19, Enterprise 20 or more), all marked request pricing. Texting, card fees and measurement reports cost extra."],
      ["Does JobNimbus have a free trial?", "Third-party reviews mention a 14-day free trial from JobNimbus's FAQ. We couldn't confirm it on JobNimbus's own site in December 2026, so ask when you book a demo."],
      ["Does JobNimbus charge per user?", "Yes, by seat and role. Its help center says deactivating a user doesn't lower your seat count; you ask your account executive to remove seats."],
      ["Can JobNimbus send text messages?", "Yes, through Engage, a paid monthly add-on with a set number of message credits. Incoming and outgoing texts both use credits, and extra credits cost $0.05 or $0.03 each depending on the plan."],
      ["Does JobNimbus work with Xactimate?", "It can import completed Xactimate claims through XactAnalysis, but the help center says this only works with JobNimbus legacy financials. Ask to see a full insurance job in the demo."],
      ["Does JobNimbus integrate with Zapier?", "Yes. Zapier lists a JobNimbus app that triggers when contacts or jobs are created, changed or deleted, and can create jobs and contacts in JobNimbus."],
      ["Is JobNimbus good for a small roofing company?", "It works, but an owner with one or two crews often pays for more than they use. Around 3 to 5 crews or a couple of sales reps is where it usually earns its keep."],
    ],
  },

  // ---------------------------------------------------------------- 2. AccuLynx
  {
    slug: "acculynx-software-guide",
    path: "/guides/acculynx-software-guide",
    title: "AccuLynx Pricing and Review (2026): Plans, Add-ons, Contract",
    description: "AccuLynx pricing is quote-only. What the Pro and Elite plans include, which add-ons cost extra, the contract terms, and the four numbers to ask for in your quote.",
    h1: "What is AccuLynx? A plain guide for roofing contractors",
    lede: "AccuLynx is all-in-one roofing software for contractors with sales reps, production crews and an office. Here's how it works, what's in the Pro and Elite plans, which add-ons cost extra, what the contract actually says, and whether you're big enough to need it.",
    eyebrow: "Software guide", readMinutes: 13, article: { date: DATE },
    ctaTitle: "Too small for AccuLynx right now?",
    content: `
<div class="callout"><p><strong>Short version:</strong> AccuLynx is roofing software built around the job file: leads, aerial measurements, estimates and contracts, supplier orders, crew scheduling, invoices and job costing. It has two plans, Pro and Elite, both quote-only, and a long list of paid add-ons (texting, e-sign documents, payments, the crew app, API access). The production calendar and supplement tracking are Elite only. It fits established roofers with several reps and crews. If you're an owner with one or two crews, it's more system than you need. And like every job platform, it doesn't go out and get you the next roof.</p></div>

<p>What is AccuLynx? AccuLynx software is a roofing business platform made by a Wisconsin company that has been building roofing software since 2008. It keeps everything about a job in one "job file" and follows that job from the first lead to the final payment, for retail and insurance work. This guide covers how AccuLynx works day to day, its features by plan, AccuLynx pricing in 2026, add-ons, the contract terms, integrations, and who it fits.</p>
<p>Everything here comes from AccuLynx's own site, its terms and a couple of outside pages we read on December 4, 2026. We don't sell AccuLynx. For what roofers say about it in reviews, see ${A("/guides/roofing-software-reviews", "roofing software reviews")}. This page is the explainer.</p>

<h2>What is AccuLynx, and who makes it?</h2>
<p>According to ${AL_ABOUT()}, AccuLynx was founded in 2008 by Rich Spanton and has offices in Beloit, Wisconsin and Chicago. The company says it serves thousands of roofing companies in the U.S. and Canada and has managed over $50 billion in contracts. Those are its own numbers. The site's copyright line names ExactLogix, Inc.</p>
<p>${AL_FAQ()} says it works with companies "from growing startups with as little as 3 users to multi-location operations with hundreds of users." In practice it's built for roofers who sell replacements, often with insurance claims involved, and who have more than one person selling and more than one crew building.</p>

<h2>How does AccuLynx work day to day?</h2>
<ol>
<li><strong>A lead comes in.</strong> From a web form (embedded forms are Elite only), CallRail, HubSpot, Angi, Roofle, Hatch, or door-knocking apps like SalesRabbit and Spotio. The ${AL_CRM()} says built-in AI ranks leads by "likelihood to buy" so reps know who to call first.</li>
<li><strong>A job file starts.</strong> Contacts, notes, photos, documents and every email and text live in one place, with a live activity feed and job message board.</li>
<li><strong>Measure the roof.</strong> Order aerial reports from EagleView, GAF QuickMeasure, Hover or Geospan, and the measurements feed the estimate.</li>
<li><strong>Estimate, contract, signature.</strong> Build the estimate from the job data, turn it into a contract and collect an e-signature without another trip. On the Field App, customer signatures need the Smart(er) Docs add-on.</li>
<li><strong>Order materials.</strong> The ${AL_PROD()} says you build material orders and send them straight to QXO, SRS or ABC Supply, then track them in the Order Manager.</li>
<li><strong>Schedule the crew.</strong> The production calendar shows appointments, deliveries and labor in one view (Elite). The labor manager tracks crews and subs, and the Crew App sends them job requests.</li>
<li><strong>Bill and collect.</strong> Invoices age receivables automatically. AccuPay takes card, debit and ACH payments, and AccuFi offers homeowner financing. QuickBooks sync is listed on the ${AL_FIN()}.</li>
<li><strong>Know if you made money.</strong> Job costing forecasts profit as the job moves, and commissions show what each rep has earned, been approved for and been paid (commissions are Elite only).</li>
</ol>

<h3>How AccuLynx handles insurance jobs</h3>
<p>${AL_INS()} describes storing the claim number and adjuster details in the job file, a Supplement Tracker with six statuses (requested, under review, pending re-inspection, needs more information from the rep, approved, completed), and a Mortgage Check Tracker for checks waiting on the lender's signature. Both trackers are Elite features on ${AL_PLANS()}. We didn't find Xactimate on AccuLynx's integrations page, so if you live in Xactimate, ask how estimates move between the two.</p>

<h2>AccuLynx features: Pro vs Elite</h2>
<p>AccuLynx has two plans. Both include automations, custom reporting and dashboards, custom fields, aerial measurement ordering, AI lead scoring, a materials library, estimates and contracts, invoicing, work orders, supplier direct ordering, the mobile field app, unlimited photo and document storage, job costing, profit forecasting and profit and loss analysis. Here's what Elite adds, as listed on the plan options page on December 4, 2026:</p>
<table>
<thead><tr><th>Feature</th><th>Pro</th><th>Elite</th></tr></thead>
<tbody>
<tr><td>Custom workflow manager</td><td>No</td><td>Yes</td></tr>
<tr><td>Multiple company locations</td><td>No</td><td>Yes</td></tr>
<tr><td>Embedded web forms</td><td>No</td><td>Yes</td></tr>
<tr><td>Production calendar</td><td>No</td><td>Yes</td></tr>
<tr><td>Supplement tracking</td><td>No</td><td>Yes</td></tr>
<tr><td>Mortgage check tracking</td><td>No</td><td>Yes</td></tr>
<tr><td>Permits tracking</td><td>No</td><td>Yes</td></tr>
<tr><td>Production status, trade, prospecting, pipeline and closing percentage reports</td><td>No</td><td>Yes</td></tr>
<tr><td>Commissions, advances and paybacks</td><td>No</td><td>Yes</td></tr>
<tr><td>Price</td><td>Custom quote</td><td>Custom quote</td></tr>
</tbody>
</table>
<p>The practical takeaway: an insurance roofer who wants supplements, mortgage checks and a production calendar is looking at Elite, not Pro.</p>

<h2>How much does AccuLynx cost in 2026?</h2>
<p>AccuLynx doesn't publish prices. On December 4, 2026, ${AL_PRICE()} was a contact form ("so we can contact you with pricing information") with a promotion on top: "Get $50 just to demo. Free Solo Stove on sign-up." The plan page says the sales team gives you "a custom price quote." We didn't find a dollar figure anywhere on AccuLynx's site, and we're not going to repeat guesses from other sites.</p>
<p>What the ${AL_TERMS()} (updated January 23, 2026) do tell you is how you're billed:</p>
<ul>
<li>A monthly license fee per user.</li>
<li>A minimum number of users agreed with AccuLynx. You pay for that minimum "even if You decide to remove Users below this minimum."</li>
<li>Extra users above your subscribed amount at a rate agreed with AccuLynx.</li>
<li>Add-on services, each priced when you turn it on.</li>
<li>Fees for additional file storage.</li>
</ul>
<p>So when you get a quote, ask for four numbers: price per user, the minimum user count, each add-on you'll need, and storage. That's your real monthly cost.</p>

<h2>Which AccuLynx add-ons cost extra?</h2>
<p>The ${AL_ADDONS()} lists these, all with "get pricing" instead of a price:</p>
<table>
<thead><tr><th>Add-on</th><th>What it does</th></tr></thead>
<tbody>
<tr><td>Smart(er) Docs</td><td>Proposals, e-signatures and reusable document templates. Needed for signatures in the Field App.</td></tr>
<tr><td>Text Messaging</td><td>Two-way texts from the job file, plus automated texts on job events, milestone changes and order events (${AL_TEXT()}).</td></tr>
<tr><td>Customer Portal</td><td>A homeowner page to check job status, message your team and pay.</td></tr>
<tr><td>AccuPay</td><td>Card, debit and ACH payments. Card payments process by the end of the next business day. Rates aren't published (${AL_PAY()}).</td></tr>
<tr><td>Crew App</td><td>Scheduling, work orders, messaging, GPS check-in and checklists for crews and subs, in English and Spanish.</td></tr>
<tr><td>ReportsPlus and DataMart</td><td>Deeper dashboards and custom reporting.</td></tr>
<tr><td>AppConnections</td><td>Preconfigured app connections, Zapier and the API.</td></tr>
</tbody>
</table>
<p>Price only the ones you'll use in the first month. You can add the rest later.</p>

<h2>Is there a contract? What happens if you cancel?</h2>
<p>${AL_PLANS()} says "No contracts" and describes a monthly option so you're "not locked in." There are annual terms too. Here's what the Terms and Conditions say, in plain words:</p>
<ul>
<li><strong>Monthly plans</strong> renew every month. Cancel with the "Cancel Service" button in your account settings, at least 30 days before the billing period ends, or you owe the next month.</li>
<li><strong>Annual plans</strong> renew automatically at the end of the year, on monthly billing at the standard rates then. Prepaid annual fees are nonrefundable. To set up another annual term, ask sales for a quote at least 30 days before the year ends.</li>
<li><strong>Removing users</strong> only stops their charges if you deactivate them at least 30 days before the next billing period, and never below your minimum.</li>
<li><strong>Price changes</strong> to per-user fees, add-ons and storage can come with notice on your billing statement.</li>
<li><strong>Leaving with more than 15 base users</strong> can mean a monthly data storage fee to keep the account active.</li>
<li><strong>Your data:</strong> after termination AccuLynx "may delete such data" unless you ask in writing before the termination date for a copy, and it may charge "a reasonable fee" for that.</li>
</ul>
<p>Our advice: before you sign, ask how you'd get every job file, photo and document out in a usable format, and get the answer in writing. Before you cancel, send that written data request first.</p>
<p>We didn't see a free trial offered. AccuLynx sells through demos, and its FAQ says new customers get free one-on-one training and can be set up and trained "in as little as a day."</p>

<h2>What does AccuLynx integrate with?</h2>
<p>From the ${AL_INTEG()}:</p>
<ul>
<li><strong>Suppliers:</strong> ABC Supply, QXO, SRS Distribution.</li>
<li><strong>Measurements:</strong> EagleView, GAF QuickMeasure, Geospan, Hover, RoofSnap, RoofScope.</li>
<li><strong>Accounting:</strong> QuickBooks, Sage Intacct.</li>
<li><strong>Financing:</strong> AccuFi (powered by Acorn Finance), GreenSky.</li>
<li><strong>Leads and marketing:</strong> HubSpot, Hatch, Angi, Roofle, SalesRabbit, Spotio, CallRail.</li>
<li><strong>Photos:</strong> CompanyCam.</li>
<li><strong>Hail data:</strong> HailWatch, CoreLogic Hail Maps.</li>
<li><strong>Calendars and maps:</strong> Google, Apple and Outlook calendars, Google Maps.</li>
<li><strong>Automation:</strong> Zapier.</li>
</ul>
<p>Zapier and the API need the AppConnections add-on, per the ${AL_APPCONN()}. The API covers jobs, financials and webhook notifications. ${ZAP_AL()} shows 16 triggers (job created, milestone changed, appointment created, rep assigned and more) and 6 actions, including Create Lead and Create Job. Make isn't listed.</p>

<h2>Does AccuLynx have a mobile app?</h2>
<p>Two. The Field App comes with every account, for iPhone, iPad and Android. Per the ${AL_APP()}, reps can capture and annotate unlimited job photos, order aerial measurements, build estimates with material, labor and margin, and show proposals with financing. The Crew App (an add-on) is for your crews and subs: they accept or reject job requests, see work orders, message the office, check in and out with GPS, and work through checklists, in English or Spanish (${AL_CREW()}).</p>

<h2>Setting up AccuLynx</h2>
<ul>
<li><strong>Get the user count right.</strong> Your minimum users become a floor you pay for. Start with the people who'll log in every day, not everyone who might.</li>
<li><strong>Decide Pro or Elite on your insurance volume.</strong> If supplements and mortgage checks are weekly work, Pro will frustrate you.</li>
<li><strong>Pick add-ons up front.</strong> E-sign, texting and the crew app change how your reps and crews work on day one.</li>
<li><strong>Use the training.</strong> It's included for as long as you're a customer. Support is by phone or email, Monday to Friday, 7am to 5pm Central.</li>
<li><strong>Plan your import.</strong> Customer lists move easily. Old job photos and documents rarely move cleanly from any system.</li>
</ul>

<h2>What AccuLynx does well</h2>
<ul>
<li>One job file per roof with everything in it, which is what a busy office needs.</li>
<li>Measurements, estimates and supplier orders are connected, so there's less retyping.</li>
<li>Real insurance tools on Elite: supplement and mortgage check tracking.</li>
<li>Job costing and commissions for owners who want to know which reps and jobs make money.</li>
<li>Free ongoing training and live phone support. On ${TP_AL()} (3.6 from 94 reviews on December 4, 2026), reviewers often praise reaching a real person.</li>
</ul>

<h2>Where AccuLynx falls short</h2>
<ul>
<li><strong>No public prices,</strong> and the useful stuff is split across a higher plan and many add-ons.</li>
<li><strong>Minimum users and 30-day notice</strong> on removing users and cancelling.</li>
<li><strong>Data after you leave</strong> isn't guaranteed: you must ask in writing before termination, possibly for a fee, and bigger accounts may pay storage to keep access.</li>
<li><strong>Pro is thin for insurance work.</strong> Production calendar and supplement tracking are Elite only.</li>
<li><strong>Review complaints</strong> on Trustpilot center on cost, being billed for inactive users, and getting data out after cancelling, which lines up with what the terms say. More in ${A("/guides/roofing-software-reviews", "roofing software reviews")}.</li>
</ul>

<h2>AccuLynx vs JobNimbus at a glance</h2>
<table>
<thead><tr><th></th><th>AccuLynx</th><th>JobNimbus</th></tr></thead>
<tbody>
<tr><td>Published prices</td><td>No, custom quote</td><td>No, request pricing</td></tr>
<tr><td>Plans</td><td>Pro and Elite, split by features</td><td>Essentials, Pro, Premium, Enterprise, split by team size (per third-party reviews)</td></tr>
<tr><td>Supplement tracking</td><td>Yes, Elite</td><td>No dedicated tracker found in its help center</td></tr>
<tr><td>Texting</td><td>Add-on</td><td>Engage add-on with message credits</td></tr>
<tr><td>Cancelling</td><td>Button in settings, 30 days' notice</td><td>Through your account executive (newer accounts)</td></tr>
<tr><td>Zapier</td><td>Yes, needs AppConnections add-on</td><td>Yes</td></tr>
</tbody>
</table>
<p>The full JobNimbus picture is in our ${A("/guides/jobnimbus-software-guide", "JobNimbus guide")}.</p>

<h2>Is AccuLynx good for a small roofing company?</h2>
<p>AccuLynx says it works for teams as small as 3 users. Working and paying off are different things. Our rule of thumb for roofers: you need a platform like this once you're running about 3 to 5 crews, have 2 or more people selling, or have more open jobs than one person can track without losing a supplement or a material order.</p>
<table>
<thead><tr><th>Your roofing business</th><th>What usually works</th></tr></thead>
<tbody>
<tr><td>Owner selling, 1 or 2 crews</td><td>Skip AccuLynx for now. Answer every call, book inspections fast, follow up on every estimate, and buy measurement reports per roof. ${FT()} can handle scheduling, work orders, photos, signatures, time tracking and invoices inside one CRM.</td></tr>
<tr><td>3 to 5+ crews, a few reps, mostly retail</td><td>AccuLynx Pro or JobNimbus. Get both quotes.</td></tr>
<tr><td>Heavy insurance and storm work</td><td>AccuLynx Elite, for supplement and mortgage check tracking and the production calendar.</td></tr>
<tr><td>Several branches</td><td>AccuLynx Elite (multiple locations) or JobNimbus Enterprise.</td></tr>
<tr><td>Mostly repairs and maintenance</td><td>${A("/guides/jobber-software-guide", "Jobber")} or ${A("/guides/housecall-pro-software-guide", "Housecall Pro")} are simpler to learn and run.</td></tr>
<tr><td>Big HVAC or plumbing shop</td><td>Not a roofing tool problem. Look at ${A("/guides/servicetitan-software-guide", "ServiceTitan")}.</td></tr>
</tbody>
</table>

<h2>What AccuLynx won't do for you</h2>
<p>AccuLynx is about running the roof once someone says yes. Getting to yes is a different job. After a hailstorm, the roofer who picks up the phone first usually gets the inspection. Replacements often close weeks after the estimate, so someone has to keep following up. And a lot of homeowners pick a roofer by its Google reviews. AccuLynx's texting add-on can send automated texts on job events, so there's some overlap, and that's worth using. But it doesn't answer calls for you or run a steady Google review program, and an automatic text from "the system" gets ignored more than a personal one. See ${A("/guides/roofing-answering-service-cost", "roofing answering service cost")} and ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</p>

<h2>Is AccuLynx a good fit for you?</h2>
<p>If you've got several crews, reps who need a pipeline, and a lot of insurance work, AccuLynx Elite is one of the most complete roofing platforms out there. Go in knowing the terms: minimum users, 30 days' notice, and get your data-export answer in writing.</p>
<p>If you're smaller than that, you probably don't need it yet. We can cover the whole thing for you: CRM, AI answering and missed-call text-back, estimate follow-up, Google review requests, your website and your Google Business Profile, with FieldTask for the job side. One system, one bill.</p>
<p>And if you're already on AccuLynx, keep it for production. For sales, marketing and automations, put HighLevel (GoHighLevel) next to it, set up and run by us. For a sense of what that side does: Presidential Roofing, a roofing client of ours in Utah, went from 27 to 43 Google reviews in 20 days.</p>

<h2>Where we fit</h2>
<p>${WHO} We build and run a CRM on HighLevel for home-service businesses: missed-call text-back, AI answering, follow-up, Google review requests, reminders, websites and Google Business Profile management. We don't have a native AccuLynx integration. AccuLynx has a Zapier app (with its AppConnections add-on), so we connect through Zapier or Make, and we confirm what your account allows before we build. Pricing is {{PRICE:crm}}, see ${A("/pricing", "pricing")}. Also worth reading: ${A("/guides/best-crm-for-roofers", "the best CRM for roofers")}, ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} and ${A("/marketing/roofing", "roofing marketing")}.</p>
`,
    faq: [
      ["What is AccuLynx used for?", "AccuLynx is roofing business software. It tracks each job in one job file from lead to final payment, with aerial measurements, estimates and contracts, supplier ordering, crew scheduling, invoicing, payments and job costing."],
      ["How much does AccuLynx cost?", "AccuLynx doesn't publish prices. Both plans, Pro and Elite, are custom quotes. Its terms show you pay a monthly fee per user, with a minimum user count, plus any add-ons and extra storage."],
      ["What is the difference between AccuLynx Pro and Elite?", "Elite adds a custom workflow manager, multiple locations, embedded web forms, a production calendar, supplement and mortgage check tracking, permits tracking, more sales and production reports, and commissions."],
      ["Does AccuLynx require a contract?", "Its plan page says there's a monthly option with no contract. Annual plans also exist. The terms require 30 days' notice to avoid the next charge, and prepaid annual fees are nonrefundable."],
      ["Can I get my data out of AccuLynx if I cancel?", "Its terms say AccuLynx may delete your data after termination unless you request a copy in writing before the termination date, and it may charge a reasonable fee. Ask about export before you sign."],
      ["Does AccuLynx have a free trial?", "We didn't see one on AccuLynx's site in December 2026. It offers demos, and new customers get free one-on-one training."],
      ["Does AccuLynx integrate with Zapier?", "Yes, through its AppConnections add-on. Zapier lists AccuLynx triggers such as job created and milestone changed, and actions such as Create Lead and Create Job."],
      ["Is AccuLynx good for a small roofing company?", "It can work with as few as 3 users, but an owner with one or two crews usually pays for more than they use. It earns its keep around 3 to 5 crews or several sales reps."],
    ],
  },
];
