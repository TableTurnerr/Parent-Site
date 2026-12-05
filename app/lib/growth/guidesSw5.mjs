// "Software reviews" guides, batch 5 (added 2026-12-01 from Google Search Console). Searchers here are home-service
// owners shopping for software to run or grow the business, not software for managing Google reviews. The theme of
// every page: field service management software (Jobber, Housecall Pro, ServiceTitan...) organizes the jobs you have;
// a CRM with automations (we run HighLevel) is built to get more jobs. Small crews often don't need full FSM at all.
// Sibling pages (other files): hvac-software-reviews, jobber-reviews, housecall-pro-reviews, servicetitan-reviews,
// jobber-alternatives, fieldtask-vs-jobber, workiz-reviews, fieldedge-reviews, service-fusion-reviews.
//
// Queries and intent:
// 1. housecall-pro-alternatives: "housecall pro alternatives", "housecall pro competitors", "apps like housecall pro".
//    Intent: an owner unhappy with price, plan limits or support wants honest options, and to know if switching is worth it.
// 2. servicetitan-alternatives-for-small-hvac: "servicetitan alternatives", "servicetitan for small hvac business",
//    "hvac service software reviews". Intent: a small HVAC shop wonders if ServiceTitan is overkill and what to use instead.
// 3. field-service-software-for-one-person-business: "do I need jobber as a one man business", "field service software
//    for small business", "best software for 1-3 technicians". Intent: a solo owner deciding whether to pay for FSM at all.
// 4. field-service-software-for-growing-crews: "field service software for growing business", "software for 10
//    technicians", "jobber vs servicetitan for growing company". Intent: a 5-10+ tech shop picking a system and wondering
//    what else it needs to keep growing.
// 5. why-contractors-leave-jobber-and-housecall-pro: "jobber complaints", "housecall pro complaints", "why i left jobber",
//    "housecall pro price increase". Intent: an owner checking whether their frustration is common and what to do about it.
// 6. field-service-software-doesnt-get-you-customers: "does jobber get you customers", "how to get more customers home
//    service business", "field service software marketing". Intent: an owner who bought software and the phone still
//    isn't ringing more.
//
// Sources read 2026-12-01: getjobber.com/pricing, housecallpro.com/pricing (plans, users, MAX = Zapier + open API, no
// long-term contracts, CSR AI add-on), housecallpro.com/features/reviews, servicetitan.com/pricing (quote-based; Core,
// Demand AI, Field AI, MAX), workiz.com/pricing (request pricing; Standard, Pro, Ultimate), servicefusion.com/pricing
// (published, unlimited users), fieldedge.com/pricing (quote-based; Select, Premier, Elite), Trustpilot pages for
// Housecall Pro, Jobber and ServiceTitan (scores and review counts as shown on 2026-12-01), Google's local ranking help
// page (business/answer/7091). Capterra, G2, Software Advice and Reddit blocked automated reads, so nothing from them is
// stated. FieldTask capabilities are limited to OWNER-FACTS (dispatch, scheduling and routes, work orders with customer
// history, job photos and signatures, time tracking, invoices from completed jobs, synced to HighLevel).
// TableTurnerr prices only via {{PRICE:<key>}} tokens.
// Fact-checked 2026-12-01 (second pass): HCP pricing page (Basic/Essentials/MAX $79/$189/$329 monthly, $59/$149/$299
// yearly; Zapier + open API on MAX; no long-term contracts), Jobber pricing (Core $49/$29; follow-ups on Connect; two-way
// texting on Grow; crew scheduling and Marketing Suite on Plus), Service Fusion, FieldEdge, Workiz, ServiceTitan pricing,
// Trustpilot scores for HCP/Jobber/ServiceTitan and Jobber review themes, Google help 7091. HCP's reviews page says it
// collects feedback on "sites like Facebook and Google" (it doesn't say where requests send people). FieldTask: only
// fieldtask.io/features capabilities, linked; no FieldTask price; no claims about what it lacks.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pricing pages (read 2026-12-01)
const JOBBER_P = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const HCP_P = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const HCP_REV = (t = "Housecall Pro's reviews feature") => A("https://www.housecallpro.com/features/reviews/", t);
const ST_P = (t = "ServiceTitan's pricing page") => A("https://www.servicetitan.com/pricing", t);
const WORKIZ_P = (t = "Workiz's pricing page") => A("https://www.workiz.com/pricing/", t);
const SF_P = (t = "Service Fusion's pricing page") => A("https://www.servicefusion.com/pricing", t);
const FE_P = (t = "FieldEdge's pricing page") => A("https://fieldedge.com/pricing/", t);

// Review sites (read 2026-12-01)
const TP_HCP = (t = "Housecall Pro's Trustpilot page") => A("https://www.trustpilot.com/review/housecallpro.com", t);
const TP_JOBBER = (t = "Jobber's Trustpilot page") => A("https://www.trustpilot.com/review/getjobber.com", t);
const TP_ST = (t = "ServiceTitan's Trustpilot page") => A("https://www.trustpilot.com/review/servicetitan.com", t);

// Google
const G_RANK = (t = "Google's own help page on local ranking") => A("https://support.google.com/business/answer/7091", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `If you keep your job software, we connect to it: Jobber as an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software at all? We import your customer list.`;
const FIELDTASK = `FieldTask is a separate add-on that installs inside HighLevel. Per ${A("https://fieldtask.io/features", "FieldTask's features page")}, it covers dispatch, scheduling and routes, work orders with customer history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM. Ask us what it covers for your setup.`;

export const guidesSw5 = [
  // ---------------------------------------------------------------- 1. Housecall Pro alternatives
  {
    slug: "housecall-pro-alternatives",
    path: "/guides/housecall-pro-alternatives",
    title: "Housecall Pro Alternatives: Honest Picks by Crew Size",
    description: "The best Housecall Pro alternatives for home-service shops: Jobber, ServiceTitan, Workiz, FieldEdge, Service Fusion, or a CRM. Who each fits and when to stay.",
    h1: "Housecall Pro alternatives: what to switch to, and when to stay",
    lede: "The main Housecall Pro alternatives are Jobber (the closest match), ServiceTitan and FieldEdge (bigger, quote-priced systems), Workiz and Service Fusion. For a 1 to 3 person shop, a CRM with a simple field add-on is often enough. Before switching, check whether a different plan or an added CRM fixes what's actually bothering you.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Not sure whether to switch or fix what you have?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Housecall Pro is good at scheduling, dispatch, invoicing and getting paid in the field. People look for Housecall Pro alternatives mostly because of price as the team grows, features locked in higher plans, and support or billing frustrations. Jobber is the closest like-for-like swap. ServiceTitan and FieldEdge suit bigger HVAC and plumbing shops. Service Fusion charges a flat price with unlimited users. Solo owners and 1 to 3 tech crews may not need any of them.</p></div>

<p>If you're searching for Housecall Pro alternatives, you're probably in one of two spots: the bill keeps going up and you use half of what you pay for, or the software runs your jobs fine but the phone isn't ringing more. Those are different problems with different fixes. This page covers both, with the facts we could check on each vendor's own pages in December 2026.</p>

<h2>Why do owners look for Housecall Pro alternatives?</h2>
<p>Start with the pricing model. As listed on ${HCP_P()} in December 2026, Basic includes 1 user, Essentials includes 5, and MAX includes 8, with extra users on MAX at $35 a month each. Zapier and open API access, the usual ways to connect outside tools, are listed on MAX only. So a growing shop, or one that wants to plug in other software, tends to end up on the top plan.</p>
<p>Then the reviews. On ${TP_HCP()}, Housecall Pro showed a TrustScore of 2.9 from 714 reviews as of December 2026, with a split picture: more than half 5-star and about a quarter 1-star. The repeat complaints we saw:</p>
<ul>
<li><strong>Billing and cancelling.</strong> Several reviewers describe charges after they cancelled or trouble getting a cancellation done. (Housecall Pro's pricing FAQ says it has no long-term contracts and that cancelling is simple.)</li>
<li><strong>Price increases</strong> that reviewers felt were steep.</li>
<li><strong>Support and onboarding</strong>: slow answers, missed onboarding calls.</li>
<li><strong>Day-to-day use</strong>: messaging that splits conversations, reporting that's hard to export, QuickBooks sync that needs cleanup.</li>
</ul>
<p>To be fair, the positive reviews on the same page praise exactly what Housecall Pro is built for: smooth scheduling and automation, an all-in-one setup, helpful support for some, and tap-to-pay in the field. Plenty of shops are happy on it.</p>

<h2>What are the best Housecall Pro alternatives?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What stands out</th><th>Watch out for</th><th>Pricing model (Dec 2026)</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Owner-operators to mid-size crews in most trades</td><td>Clean quotes, invoices and scheduling; a cheap 1-user Core plan</td><td>Automated follow-ups, two-way texting and marketing sit in higher plans or add-ons</td><td>Tiers plus a per-user charge (${JOBBER_P("pricing page")})</td></tr>
<tr><td>ServiceTitan</td><td>Larger HVAC, plumbing and electrical shops with office staff</td><td>Deep tools for dispatchers, sales and reporting</td><td>Big setup; some small-business reviewers find it heavy</td><td>Quote only (${ST_P("pricing page")})</td></tr>
<tr><td>FieldEdge</td><td>HVAC, plumbing and electrical shops</td><td>Trade-focused, three plans</td><td>No public prices; marketing add-ons are "call for pricing"</td><td>Quote only, varies with team size (${FE_P("pricing page")})</td></tr>
<tr><td>Workiz</td><td>Fast-moving service shops that live on the phone</td><td>Built-in phone options and an AI answering add-on</td><td>Zapier and open API are on the top plan only</td><td>Request pricing (${WORKIZ_P("pricing page")})</td></tr>
<tr><td>Service Fusion</td><td>Crews adding people often</td><td>Unlimited users on every plan</td><td>Higher starting price than per-user tools</td><td>Published tiers, flat price (${SF_P("pricing page")})</td></tr>
<tr><td>HighLevel CRM (+ FieldTask)</td><td>Solo owners and 1 to 3 tech crews</td><td>Leads, booking, texting, follow-up and reviews in one place; FieldTask adds field tools</td><td>Aimed at small crews; a big dispatch team usually keeps dedicated FSM</td><td>Usually set up by an agency</td></tr>
</tbody>
</table>
<p>For a deeper look at the closest rival, read our ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro comparison")}. For the big-shop option, see ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</p>

<h2>Which Housecall Pro alternative fits your situation?</h2>
<ul>
<li><strong>"I just want the same thing, cheaper or with better support."</strong> Jobber. It's the closest match in how it works, and your crew will pick it up quickly.</li>
<li><strong>"We're an HVAC or plumbing shop with an office team and big plans."</strong> Get quotes from ServiceTitan and FieldEdge. Ask both what setup costs and how long it takes.</li>
<li><strong>"We hire a lot and hate per-user pricing."</strong> Service Fusion lists unlimited users on every plan. Compare its starting price with what you pay today for your real headcount.</li>
<li><strong>"Our phones are chaos."</strong> Workiz leans into phone and answering add-ons. A CRM with missed-call text-back and AI answering also fixes this, and it works next to whatever job software you keep.</li>
<li><strong>"It's me and one helper."</strong> You may not need job software at all. Read on.</li>
</ul>
<p>Whatever you pick, sign up for the free trial with a real week of jobs, not the demo data. Have your tech use the app on a live job before you decide.</p>

<h2>Should you switch, or just change how you use Housecall Pro?</h2>
<p>Switching job software is real work: moving customers, open jobs, price lists and payment setup, then retraining the crew. Before you do it, match the fix to the problem:</p>
<ul>
<li><strong>Paying for MAX but only using scheduling and invoicing?</strong> Check whether Essentials covers your team size. Many shops move up for one feature and never look back down.</li>
<li><strong>Paying for MAX only to connect a marketing tool?</strong> That can still be worth it if the marketing pays for itself. If not, it's a reason to rethink.</li>
<li><strong>Want more leads, reviews and follow-up?</strong> That's not a job software problem. Switching to Jobber won't change it much. Adding a CRM behind your software will.</li>
<li><strong>Support or billing has burned you more than once?</strong> That's a fair reason to move, and Jobber is the shortest jump.</li>
</ul>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 technicians or solo:</strong> often no. What a small shop really needs is to answer every lead fast, book it, text the customer, send an invoice and ask for a Google review. A CRM does all of that. If you also want dispatch, work orders, job photos, signatures, time tracking and invoices from finished jobs, FieldTask adds those inside the same CRM. See ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
<p><strong>5 to 10+ technicians:</strong> yes. Housecall Pro, Jobber or ServiceTitan earn their cost once someone is running a dispatch board all day. Keep it, and put a CRM behind it for the growth work. See ${A("/guides/field-service-software-for-growing-crews", "field service software for growing crews")}.</p>

<h2>What none of these apps do: bring in new customers</h2>
<p>Every tool in the table organizes jobs you already won. Some have review requests (${HCP_REV()} talks about collecting feedback on sites like Google and Facebook) or marketing add-ons, and a few sell phone or AI answering add-ons. What they're not built around is the work before a job exists: your Google Business Profile and local SEO, and CRM-style follow-up that keeps texting a lead who went quiet. That's the job of a CRM with automations and of local marketing. More on that in ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")}.</p>

<h2>How do you switch from Housecall Pro without losing anything?</h2>
<ol>
<li><strong>Export first.</strong> Customer list with phone, email and address, job history, open estimates, unpaid invoices and your price book.</li>
<li><strong>Check your renewal date</strong> if you're on an annual plan, so you don't pay for months you won't use.</li>
<li><strong>Overlap the two for a while.</strong> Our suggestion is two to four weeks: finish open jobs in the old system and book new ones in the new one.</li>
<li><strong>Keep your phone number.</strong> Your number is on your trucks, your Google profile and every past invoice.</li>
<li><strong>Move your automations on purpose.</strong> Reminders, follow-ups and review requests should come from one system only, so customers don't get two texts.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We don't sell job software. We build and run the CRM side on HighLevel: missed-call text-back, speed-to-lead follow-up, AI answering, Google review requests after every job, and seasonal campaigns to past customers, plus Google Business Profile and SEO work behind it. ${CONNECT} For small crews who'd rather drop job software altogether, ${FIELDTASK} The CRM costs {{PRICE:crm}}. See ${A("/pricing", "our pricing")}: {{PRICE:plans}}.</p>
`,
    faq: [
      ["What is the best alternative to Housecall Pro?", "For most shops it's Jobber, because it does the same core jobs (quotes, scheduling, invoices, payments) with a cheap single-user plan. Bigger HVAC and plumbing shops look at ServiceTitan or FieldEdge. Shops adding people often look at Service Fusion, which lists unlimited users. Solo owners may only need a CRM."],
      ["Why are people leaving Housecall Pro?", "On Trustpilot the common complaints are billing and cancellation trouble, price increases, slow support and some day-to-day issues like reporting. Others leave because they pay for the top plan mainly to connect outside tools, which Housecall Pro lists on MAX only."],
      ["Is Jobber cheaper than Housecall Pro?", "For one user, Jobber's Core plan is listed lower than Housecall Pro's Basic plan on their pricing pages in December 2026. As you add users and features, both climb, so compare the plan you'd actually need, not the entry price."],
      ["Does Housecall Pro have a contract?", "Housecall Pro's pricing FAQ says it does not require long-term contracts. If you pay yearly, check your renewal date before switching."],
      ["Can I keep Housecall Pro and add a CRM?", "Yes. That's often the best fix when the complaint is not enough leads. The job software keeps running jobs and the CRM handles follow-up, missed calls, reviews and campaigns. We connect on Housecall Pro's plan that allows integrations."],
      ["Do I need Housecall Pro if I'm a one-person business?", "Often not. A CRM can handle leads, booking, texting, follow-up and reviews. If you also want work orders, job photos, signatures and time tracking, a field add-on such as FieldTask inside HighLevel covers that."],
    ],
  },

  // ---------------------------------------------------------------- 2. ServiceTitan alternatives for small HVAC
  {
    slug: "servicetitan-alternatives-for-small-hvac",
    path: "/guides/servicetitan-alternatives-for-small-hvac",
    title: "ServiceTitan Alternatives for Small HVAC Shops (2026)",
    description: "Is ServiceTitan worth it for a small HVAC shop? Honest alternatives by size: Housecall Pro, Jobber, FieldEdge, Workiz, Service Fusion, or a CRM for 1-3 techs.",
    h1: "ServiceTitan alternatives for small HVAC shops",
    lede: "For an HVAC shop with fewer than about 5 technicians, ServiceTitan is usually more system than you'll use. Housecall Pro and Jobber are the common step-down picks, FieldEdge is the HVAC-focused option, and a 1 to 3 tech shop can often run on a CRM with a simple field add-on. ServiceTitan earns its cost when you have dispatchers, CSRs and a sales process to manage.",
    eyebrow: "HVAC software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want an honest read on what your HVAC shop needs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ServiceTitan is a strong system for HVAC companies with an office team. For a small HVAC shop, the risk is paying for, and setting up, far more than you'll use. Alternatives: Housecall Pro or Jobber (simpler, published prices), FieldEdge (built around HVAC and plumbing), Workiz, Service Fusion (unlimited users). With 1 to 3 techs, a CRM plus a field add-on such as FieldTask often covers it. None of these tools fill your schedule in the shoulder season on their own.</p></div>

<p>Small HVAC owners search for ServiceTitan alternatives for a simple reason: they've heard ServiceTitan is the big name, then they see the onboarding and the quote and wonder if it's meant for them. Here's an honest answer, based on what vendors publish and what reviewers say.</p>

<h2>Is ServiceTitan worth it for a small HVAC shop?</h2>
<p>ServiceTitan doesn't publish prices. ${ST_P()} asks you to request a quote and, in December 2026, showed packages called Core, Demand AI, Field AI and MAX. That alone tells you it's sold like a big-business system: a sales call, a custom price and a setup project.</p>
<p>Reviews back up the "great for bigger shops" view. On ${TP_ST()}, ServiceTitan showed a TrustScore of 3.9 from 426 reviews as of December 2026. Positive reviewers credit it with better scheduling, job tracking, invoicing and dashboards, and many name helpful customer success managers. On the other side, reviewers mention high cost with extra features priced separately, heavy manual setup that some small businesses find hard, being sent to a bot or help articles instead of a person, changing account managers, and auto-renewal disputes.</p>
<p>Our read: if you have a dispatcher, a couple of CSRs, a sales process for replacements and someone who'll own the reports, ServiceTitan can pay off. If the owner is still on the phone and in the attic, it's probably too much right now.</p>

<h2>What does a small HVAC shop actually need from software?</h2>
<ul>
<li><strong>Answer every call</strong>, including the ones during a heat wave when you're already on a job.</li>
<li><strong>Book and confirm</strong> the visit with a time window and a reminder text.</li>
<li><strong>Know where each tech is going</strong> and what the customer's system history is.</li>
<li><strong>Quote, invoice and get paid</strong> without a second trip to the office.</li>
<li><strong>Bring past customers back</strong> for spring and fall tune-ups.</li>
<li><strong>Ask every customer for a Google review.</strong></li>
</ul>
<p>Notice that half of that list is about winning and keeping customers, not running the job. That's why the software choice is only part of the answer.</p>

<h2>What are the best ServiceTitan alternatives for small HVAC companies?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What stands out</th><th>Watch out for</th><th>Pricing model (Dec 2026)</th></tr></thead>
<tbody>
<tr><td>Housecall Pro</td><td>2 to 8 tech shops</td><td>Easy scheduling, field payments, review requests</td><td>Zapier and API on the top plan only; mixed reviews on billing and support</td><td>Tiers by users included (${HCP_P("pricing page")})</td></tr>
<tr><td>Jobber</td><td>Owner-operators to mid-size crews</td><td>Simple quotes and invoices, cheap 1-user plan</td><td>Not HVAC-specific; automations and texting need higher tiers</td><td>Tiers plus per-user (${JOBBER_P("pricing page")})</td></tr>
<tr><td>FieldEdge</td><td>HVAC and plumbing shops wanting a trade-focused tool</td><td>Three plans with set numbers of mobile licenses</td><td>No public prices</td><td>Quote only (${FE_P("pricing page")})</td></tr>
<tr><td>Workiz</td><td>Phone-heavy service shops</td><td>Phone and AI answering add-ons; service plans on the top tier</td><td>Zapier and API on the top plan only</td><td>Request pricing (${WORKIZ_P("pricing page")})</td></tr>
<tr><td>Service Fusion</td><td>Shops hiring steadily</td><td>Unlimited users on every plan</td><td>Higher starting price</td><td>Published flat tiers (${SF_P("pricing page")})</td></tr>
<tr><td>HighLevel CRM + FieldTask</td><td>1 to 3 tech HVAC shops</td><td>Calls, texts, booking, follow-up, reviews and tune-up campaigns in one place, field tools added</td><td>Aimed at small shops; ask us whether it fits your team</td><td>Usually set up by an agency</td></tr>
</tbody>
</table>
<p>More detail in our ${A("/guides/hvac-software-reviews", "HVAC software reviews")} and ${A("/guides/servicetitan-reviews", "ServiceTitan reviews")}.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 technicians:</strong> often not a full system. A CRM can catch every call and text, book the visit, send reminders and invoices, run tune-up reminders and ask for reviews. If you also want dispatch, work orders with customer history, job photos, signatures, time tracking and invoices from finished jobs, FieldTask adds that inside the same CRM. See the ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")} feature.</p>
<p><strong>5 to 10+ technicians:</strong> yes. At that size Housecall Pro, Jobber or ServiceTitan pays for itself in dispatch time alone. The question becomes which one, and what sits behind it for growth.</p>

<h2>What should you ask before signing a ServiceTitan quote?</h2>
<p>If you do take a ServiceTitan demo, or a FieldEdge one, go in with a list. Because the price is custom, the answers matter more than the sticker:</p>
<ul>
<li><strong>What's the setup or onboarding cost</strong>, and is it separate from the monthly price?</li>
<li><strong>How long is the contract</strong>, and what happens at renewal?</li>
<li><strong>How is the price counted</strong>: per technician, per office user, or by package?</li>
<li><strong>Which features in the demo are add-ons</strong> with their own monthly charge?</li>
<li><strong>How long until we're fully live</strong>, and who on our side has to do the work?</li>
<li><strong>Can we export all our customer and equipment data</strong> if we leave?</li>
</ul>
<p>Get the answers in writing. Then compare the full first-year cost, not the monthly number, against Housecall Pro or Jobber at your real team size.</p>

<h2>What are the signs you've outgrown simpler HVAC software?</h2>
<ul>
<li>You have a full-time dispatcher and at least one CSR.</li>
<li>You sell replacements with a sales process and want to track close rates by person.</li>
<li>You run several hundred maintenance members and need them managed in detail.</li>
<li>You want reports by tech, by job type and by marketing source, and someone will actually read them.</li>
</ul>
<p>If most of those are true, ServiceTitan or FieldEdge belongs on your list. If not, a simpler tool plus good marketing will do more for you.</p>

<h2>How do small HVAC shops handle maintenance agreements without ServiceTitan?</h2>
<p>Maintenance plans are where HVAC shops get steady work, and it's one of the reasons owners look at bigger software. You have two simple routes. Some job software includes plans (${WORKIZ_P("Workiz lists service plans")} on its top tier). Or you keep the member list in a CRM and let it send the spring and fall reminders, book the visit and follow up with anyone who didn't answer. For most small shops the hard part isn't tracking the plan, it's getting people to book. A reminder sequence by text does more than a feature buried in a dashboard.</p>

<h2>What software won't do: fill the schedule in the slow season</h2>
<p>The first 80-degree week and the first cold snap fill your board on their own. The weeks in between don't. Job software shows you the empty slots; it doesn't fill them. What does: tune-up campaigns to past customers, fast replies to new leads, a busy Google Business Profile and a steady flow of Google reviews. See ${A("/guides/hvac-slow-season-marketing", "HVAC slow season marketing")} for a plan.</p>

<h2>Where we fit</h2>
<p>${WHO} For HVAC shops we build and run the CRM on HighLevel: missed-call text-back, AI answering that picks up when you're on another call, speed-to-lead follow-up, Google review requests after every job, and tune-up campaigns to past customers. For example, ${A("/results/cooling-comfort-google-reviews", "Cooling Comfort, an HVAC company in Inglewood, got 30 Google reviews in 25 days")}. ${CONNECT} For small shops that would rather skip full job software, ${FIELDTASK} The CRM costs {{PRICE:crm}}.</p>
`,
    faq: [
      ["Is ServiceTitan good for small HVAC businesses?", "It can work, but it's sold like a system for shops with dispatchers and office staff, and some small-business reviewers say the setup is heavy. In our view, most HVAC shops under about 5 techs are better served by Housecall Pro, Jobber, FieldEdge or a CRM with field tools."],
      ["How much does ServiceTitan cost?", "ServiceTitan doesn't publish prices. Its pricing page asks you to request a quote and lists packages named Core, Demand AI, Field AI and MAX as of December 2026."],
      ["What is the best HVAC software for a small business?", "For 2 to 8 techs, Housecall Pro and Jobber are the common picks, with FieldEdge as an HVAC-focused option. For 1 to 3 techs, a CRM that answers calls, books, follows up and runs tune-up reminders may be all you need."],
      ["Is FieldEdge cheaper than ServiceTitan?", "Neither publishes prices. FieldEdge's pricing page says price depends on things like how many technicians you have. Get quotes from both for your exact team size."],
      ["Can a CRM replace ServiceTitan?", "For a small shop, often yes, especially with a field add-on such as FieldTask for dispatch, work orders, photos, signatures, time tracking and invoices. For a large shop with dispatchers and a sales team, no: keep ServiceTitan and add a CRM for marketing."],
      ["Does TableTurnerr connect to ServiceTitan?", "Yes, through Zapier or Make, so new jobs and finished jobs can trigger follow-up, review requests and campaigns in the CRM."],
    ],
  },

  // ---------------------------------------------------------------- 3. One-person business
  {
    slug: "field-service-software-for-one-person-business",
    path: "/guides/field-service-software-for-one-person-business",
    title: "Do I Need Jobber as a One-Person Business? Honest Answer",
    description: "Field service software for a one-person business or 1-3 techs: when Jobber is worth it, when it isn't, and what a solo owner actually needs to get more jobs.",
    h1: "Do you need Jobber (or any field service software) as a one-person business?",
    lede: "Often no. A one-person business or a crew of 1 to 3 technicians mostly needs to answer every lead, book it, text the customer, invoice and ask for a review, and a CRM does all of that. If you only want clean quotes and invoices, Jobber's entry plan is a fair, cheap choice. Full field service software starts to pay off when you have a crew to dispatch.",
    eyebrow: "Software for small crews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a setup that fits a one-truck business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> as a solo owner you don't need a dispatch board. You need to stop losing leads you can't answer while you're working, and to get paid without paperwork. If quotes and invoices are your only pain, Jobber's Core plan (one user) is a cheap, fair fix. If missed calls, slow follow-up and too few reviews are the pain, a CRM fits better, and FieldTask can add work orders, photos, signatures, time and invoices when you need them.</p></div>

<p>"Do I need Jobber as a one man business?" is one of the most honest questions an owner can ask, because most software is priced and built for the shop you might be in five years. Here's how to decide based on what you do all day, not what the demo shows.</p>

<h2>What does a one-person service business actually need?</h2>
<p>Look at where money leaks in a one-truck business:</p>
<ul>
<li><strong>Calls you can't answer</strong> because you're under a sink or on a roof. That caller rings the next company.</li>
<li><strong>Quotes that go quiet</strong> because you never had time to follow up.</li>
<li><strong>Invoices sent late</strong> or chased for weeks.</li>
<li><strong>Too few Google reviews</strong>, so you show up below shops with more.</li>
<li><strong>Past customers who forget you</strong> when the same problem comes back next year.</li>
</ul>
<p>Only one of those (invoicing) is what field service software is mainly built for. The rest are lead and customer problems. That's the core of our ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")} explainer.</p>

<h2>When is Jobber worth it for a one-man business?</h2>
<p>Jobber is good software, and for some solo owners its entry plan is the right call. As listed on ${JOBBER_P()} in December 2026, the Core plan is for 1 user and starts at $29 a month billed annually ($49 with no commitment). Core covers professional quotes, online invoices and payments, online booking and scheduling, a simple website and basic reports.</p>
<p>Two things to know before you buy. First, automated quote and invoice follow-ups and client reminders are listed on the Connect plan, and two-way texting and custom automations on Grow, so the cheap plan doesn't chase leads for you. Second, adding people costs more: the page says to add users for $29 a month each, and bigger plans are priced by team size.</p>
<p><strong>Jobber Core is a good fit if:</strong> you mostly do scheduled work, your leads already come in fine, and you want quotes and invoices that look professional and get paid by card. For a fuller look, see our ${A("/guides/jobber-reviews", "Jobber reviews")}.</p>

<h2>What about Housecall Pro for a one-person business?</h2>
<p>Housecall Pro's Basic plan is also built for one user. As listed on its pricing page in December 2026, it starts at $59 a month billed annually ($79 month to month). It's a reasonable pick if you like its app and want scheduling, invoicing and review requests in one place. The same caution applies as with Jobber: connecting outside tools through Zapier or the open API is listed on the top MAX plan, so a small shop that wants to plug in other software pays for a plan built for a bigger team.</p>

<h2>What's the best software for 1 to 3 technicians?</h2>
<table>
<thead><tr><th>Setup</th><th>Best for</th><th>What it covers</th><th>What it misses</th></tr></thead>
<tbody>
<tr><td>Phone, calendar and an invoicing app</td><td>Brand-new solo owners</td><td>Cheap; invoices and card payments</td><td>Missed calls, follow-up, reviews, customer history</td></tr>
<tr><td>Jobber Core</td><td>Solo owners who want clean quotes and invoices</td><td>Quotes, invoices, payments, scheduling, booking</td><td>Automated follow-ups and two-way texting sit in higher plans</td></tr>
<tr><td>Housecall Pro Basic</td><td>Solo owners who like its app</td><td>One user, scheduling, invoicing, review requests (${HCP_P("pricing page")})</td><td>Integrations are listed on the top plan only</td></tr>
<tr><td>CRM (HighLevel)</td><td>Owners whose pain is leads and follow-up</td><td>Missed-call text-back, booking, follow-up, texting, review requests, campaigns</td><td>Field work (dispatch, work orders, photos) needs an add-on</td></tr>
<tr><td>CRM + FieldTask</td><td>1 to 3 techs who want both in one place</td><td>All of the above plus dispatch, work orders, job photos, signatures, time tracking and invoices from jobs</td><td>Aimed at small crews; larger teams usually keep dedicated FSM</td></tr>
</tbody>
</table>
<p>For invoicing alone, see the ${A("/guides/best-invoicing-software-for-contractors", "best invoicing software for contractors")}.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>Solo to 3 technicians:</strong> usually no full system. Most owners at this size know where everyone is going today. What costs them money is the lead that never got a reply. A CRM catches that, and if you want field tools too, FieldTask adds ${A("/features/work-orders-and-job-photos", "work orders, job photos and signatures")} plus ${A("/features/time-tracking-and-invoicing", "time tracking and invoices from completed jobs")}, synced back to the CRM.</p>
<p><strong>5 to 10+ technicians:</strong> yes. Once someone runs the board all day, Jobber, Housecall Pro or ServiceTitan earns its cost. Read ${A("/guides/field-service-software-for-growing-crews", "field service software for growing crews")}.</p>

<h2>What actually gets a one-person business more jobs?</h2>
<ul>
<li><strong>Missed-call text-back</strong>, so a caller you can't answer gets a text in seconds instead of calling someone else. See ${A("/services/missed-call-text-back", "missed-call text-back")}.</li>
<li><strong>Fast follow-up</strong> on every quote, two or three times, stopping when they reply.</li>
<li><strong>A Google review request after every job</strong>, sent the same day.</li>
<li><strong>A complete Google Business Profile</strong> with photos and the right categories.</li>
<li><strong>A yearly reminder</strong> to past customers for the work that comes back every season.</li>
</ul>
<p>None of these depend on which job app you pick.</p>

<h2>What does a simple setup for a one-truck business look like?</h2>
<p>Here's a normal day with a lean setup, no full job software needed:</p>
<ol>
<li><strong>7:30am:</strong> a homeowner fills in your website form. They get a text within a minute asking what's going on and offering two times. They pick one, and it lands on your calendar.</li>
<li><strong>10:15am:</strong> you're on a job and miss a call. The caller gets a text back right away, describes the problem, and a texting AI offers a time or tells them you'll call at lunch.</li>
<li><strong>12:30pm:</strong> you call back the two people who asked for it, from the same number, with the whole text thread in front of you.</li>
<li><strong>3:00pm:</strong> job done. You snap photos, get a signature and send the invoice from your phone.</li>
<li><strong>5:00pm:</strong> the customer gets a short thank-you text with your Google review link.</li>
<li><strong>Next spring:</strong> that customer gets a reminder for the yearly service, and books by replying.</li>
</ol>
<p>Every step there is either CRM work (replies, follow-up, reviews, reminders) or light field work (photos, signatures, invoices). That's why a CRM with a field add-on suits this size better than a tool built for a ten-truck dispatch board.</p>

<h2>How much should a one-person business spend on software?</h2>
<p>Judge it by jobs, not by the monthly fee. If a tool wins you one extra job a month that you'd otherwise have lost to voicemail, it has probably paid for itself. If it only makes invoices prettier, it should be cheap. A good test: list what you pay for today, then next to each line write what it got you last month. Cut anything with a blank next to it, and put that money toward whatever answers your missed calls.</p>

<h2>When should a solo owner move up to full field service software?</h2>
<ul>
<li>You've hired your second or third tech and someone else books the day.</li>
<li>You're losing time to who-goes-where questions and paper job sheets.</li>
<li>You rely on things like a detailed price book, inventory or payroll reports. Check what your current tools cover; for FieldTask, ask us what it covers for your setup.</li>
<li>Your office person spends the day scheduling, not answering leads.</li>
</ul>
<p>When those show up, Jobber or Housecall Pro is a sensible move, and you keep the CRM for growth.</p>

<h2>Where we fit</h2>
<p>${WHO} For a lot of solo owners the gap isn't more software; it's getting the phone answered and the follow-up done. We build and run a HighLevel CRM for you with missed-call text-back, a texting or voice AI that tries to book the job, quote follow-up, Google review requests and seasonal campaigns. ${FIELDTASK} Already on Jobber? Keep it: we connect to it as an official integration. Missed-call text-back costs {{PRICE:textback}}, and the full CRM costs {{PRICE:crm}}.</p>
`,
    faq: [
      ["Do I need Jobber as a one-man business?", "Not necessarily. If quotes and invoices are your main pain, Jobber's Core plan for one user is a cheap, fair choice. If missed calls, follow-up and reviews are the pain, a CRM fits better, because Jobber's automated follow-ups and two-way texting are listed on higher plans."],
      ["What is the cheapest field service software for a one-person business?", "Among the big names, Jobber Core was listed from $29 a month billed annually for one user on its pricing page in December 2026, and Housecall Pro Basic from $59 a month billed annually. Check what each plan leaves out before choosing on price."],
      ["What software do I need for 1 to 3 technicians?", "Something that answers and follows up on every lead, books and reminds customers, invoices and asks for reviews. A CRM covers that. Add a field tool such as FieldTask if you want dispatch, work orders, job photos, signatures and time tracking."],
      ["Can a CRM replace Jobber for a small business?", "For many 1 to 3 person shops, yes, especially with FieldTask added for work orders, photos, signatures, time and invoices from jobs. If you rely on a detailed price book, inventory or payroll reports, ask us what FieldTask covers for your setup before you drop your job software."],
      ["When should I upgrade to field service software?", "When someone other than you is scheduling the day, you have several techs to dispatch, or paper job sheets are costing you time. Our rough rule of thumb is that this happens around 4 to 5 technicians, but your work mix matters more than the number."],
      ["Does field service software get me more customers?", "Not by itself. It organizes jobs you already have. New customers come from answering every call, following up fast, Google reviews, your Google Business Profile and reminders to past customers."],
    ],
  },

  // ---------------------------------------------------------------- 4. Growing crews
  {
    slug: "field-service-software-for-growing-crews",
    path: "/guides/field-service-software-for-growing-crews",
    title: "Field Service Software for Growing Crews (5-10+ Techs)",
    description: "Field service software for growing crews of 5-10+ techs: Jobber, Housecall Pro or ServiceTitan to run jobs, plus a CRM for growth. What runs where.",
    h1: "Field service software for growing crews: what to run, and what runs where",
    lede: "Once you have 5 to 10 or more technicians, field service software like Jobber, Housecall Pro or ServiceTitan is worth it: it runs dispatch, jobs, invoices and payments far better than a CRM. What it isn't built for is winning new business, so growing shops put a CRM behind it for follow-up, missed calls, reviews and campaigns.",
    eyebrow: "Software for growing shops", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a CRM that works alongside your job software?",
    content: `
<div class="callout"><p><strong>Short version:</strong> our advice is to keep (or pick) real field service software once you pass about 5 techs. In our view Jobber and Housecall Pro suit most crews up to 10 to 15; ServiceTitan fits shops with dispatchers, CSRs and a sales team. Let it run jobs, dispatch, invoices and payments. Add a CRM for the growth jobs: speed-to-lead, missed-call text-back, AI answering, Google review requests and seasonal campaigns. Decide which system sends which text so customers never get two.</p></div>

<p>At 5 to 10+ technicians your problems change. You're no longer the one answering every call and you can't keep the day in your head. Someone needs a board, techs need job details on their phones, and invoices have to go out the day the job closes. That's exactly what field service software is for, and the big names are good at it.</p>

<h2>Which field service software is best for a growing crew?</h2>
<table>
<thead><tr><th>Software</th><th>Best for</th><th>What growing shops like</th><th>Watch out for</th><th>Pricing model (Dec 2026)</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>5 to 15 person crews in most trades</td><td>Easy for techs to learn; quotes, scheduling, invoices; crew scheduling on Plus</td><td>Marketing Suite and AI receptionist are add-ons or on the top plan</td><td>Tiers by team size (${JOBBER_P("pricing page")})</td></tr>
<tr><td>Housecall Pro</td><td>Up to about 8 users before extra-user charges</td><td>Scheduling, field payments, automation</td><td>Zapier and API on MAX only; mixed reviews on billing and support</td><td>Tiers by users included, $35 per extra user on MAX (${HCP_P("pricing page")})</td></tr>
<tr><td>ServiceTitan</td><td>Shops with dispatchers, CSRs and a sales process</td><td>Deep dispatch, sales and reporting tools</td><td>Bigger setup; quote-based price</td><td>Quote only (${ST_P("pricing page")})</td></tr>
<tr><td>Service Fusion</td><td>Shops hiring steadily</td><td>Unlimited users on every plan</td><td>Fewer integrations on lower plans; open API on Pro</td><td>Published flat tiers (${SF_P("pricing page")})</td></tr>
</tbody>
</table>
<p>For a head-to-head, read ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}.</p>

<h2>Is Jobber or ServiceTitan better for a growing company?</h2>
<p>It depends less on how many techs you have and more on who's in the office. Jobber (and Housecall Pro) suit a shop where the owner or one office person runs scheduling, and techs need a simple app that just works. You can be up and running quickly, and the published prices make it easy to plan.</p>
<p>ServiceTitan suits a shop that's building departments: dispatch, a call center, a sales team for big-ticket jobs, and a manager who lives in the reports. It's sold by quote, and some small-business reviewers say the setup is heavy, so it pays off best when you have the people to use it fully. If you're at 8 techs and plan to be at 25, it's worth a demo. If you're at 8 and happy there, Jobber or Housecall Pro will likely serve you better per dollar.</p>
<p>Whichever you pick, run a real week of jobs in the free trial (or a pilot) before you commit, and have your best and least techy tech both try it.</p>

<h2>What runs where: field service software vs CRM</h2>
<p>The simplest way to avoid paying twice and texting customers twice is to give every job to one system.</p>
<table>
<thead><tr><th>Task</th><th>Runs in</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Dispatch board, tech schedules, routes</td><td>Field service software</td><td>Built for it; techs already use the app</td></tr>
<tr><td>Work orders, job notes, photos, checklists</td><td>Field service software</td><td>Lives with the job</td></tr>
<tr><td>Quotes, invoices, payments</td><td>Field service software</td><td>Ties to the job and your books</td></tr>
<tr><td>Price book, job costing, payroll hours</td><td>Field service software</td><td>Depends on job data</td></tr>
<tr><td>New lead replies within a minute</td><td>CRM</td><td>Speed-to-lead automations and one inbox</td></tr>
<tr><td>Missed-call text-back and AI answering</td><td>CRM</td><td>Catches callers your team can't pick up</td></tr>
<tr><td>Follow-up on quotes that went quiet</td><td>CRM</td><td>Multi-step texts and emails that stop when they reply</td></tr>
<tr><td>Google review request after every job</td><td>CRM (triggered by a finished job)</td><td>One flow, one link, every customer</td></tr>
<tr><td>Seasonal, maintenance and win-back campaigns</td><td>CRM</td><td>Built for lists, timing and replies</td></tr>
<tr><td>Appointment reminders and on-my-way texts</td><td>Pick one</td><td>Either can do it; never both</td></tr>
</tbody>
</table>

<h2>Why add a CRM if you already pay for Jobber or Housecall Pro?</h2>
<p>Because job software is built around a job, and growth happens before there is one. A lead who calls at 6:40pm, a homeowner who got your quote and went quiet, a customer from two summers ago whose AC is due: none of these is a job yet. Some job software has marketing add-ons (Jobber lists a Marketing Suite on its top plan or as an add-on; Housecall Pro sells add-ons too), and they can be enough for simple email blasts. A CRM goes further on the lead side: instant replies, multi-step follow-up, AI answering and one inbox for calls, texts and messages. See ${A("/guides/jobber-automations", "what Jobber automations can and can't do")}.</p>

<h2>How do you connect a CRM to Jobber, Housecall Pro or ServiceTitan?</h2>
<ul>
<li><strong>Jobber:</strong> we connect through an ${A("/integrations/jobber", "official Jobber integration")}.</li>
<li><strong>Housecall Pro:</strong> on its plan that allows integrations. In December 2026, ${HCP_P()} listed Zapier and open API access on MAX. See ${A("/integrations/housecall-pro", "our Housecall Pro integration")}.</li>
<li><strong>ServiceTitan, Workiz, QuickBooks and others:</strong> through Zapier or Make. See ${A("/integrations/servicetitan", "ServiceTitan integration")}.</li>
</ul>
<p>Typical flows: a finished job triggers the review request; a new customer goes into the right campaign list; an estimate marked sent starts follow-up.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 technicians:</strong> often no. A CRM handles leads, booking, follow-up, reviews and texting, and FieldTask can add dispatch, work orders, photos, signatures, time tracking and invoices. See ${A("/guides/field-service-software-for-one-person-business", "field service software for a one-person business")}.</p>
<p><strong>5 to 10+ technicians:</strong> yes, and this page is for you. The mistake at this size isn't buying job software, it's expecting it to grow the business.</p>

<h2>How do you roll out new software to a growing crew?</h2>
<p>The software is rarely the reason a rollout fails. People are. Here's the plan we'd suggest for a 5 to 15 tech shop:</p>
<ol>
<li><strong>Pick one owner of the system.</strong> Usually the office manager or lead dispatcher. They set it up and answer "how do I" questions.</li>
<li><strong>Load clean data.</strong> Customers, addresses, equipment notes and your price list. Bad data in the first week makes techs stop trusting the app.</li>
<li><strong>Start with three things.</strong> The daily schedule, job notes and photos, and invoicing. Add the rest once those are habits.</li>
<li><strong>Train techs on a real job</strong>, side by side, not in a meeting room.</li>
<li><strong>Turn on customer texts last</strong>, after you've decided which system sends which message.</li>
<li><strong>Review after 30 days.</strong> What isn't being used? Is the plan right for how you actually work?</li>
</ol>

<h2>What should the owner look at every week?</h2>
<p>Between the job software and the CRM, a growing owner needs about five numbers, not fifty:</p>
<ul>
<li><strong>New leads</strong> and where they came from.</li>
<li><strong>Missed calls</strong> and how many got a reply.</li>
<li><strong>Quotes sent vs quotes won.</strong></li>
<li><strong>Jobs completed and revenue</strong>, from the job software.</li>
<li><strong>New Google reviews</strong> this week.</li>
</ul>
<p>If leads are flat while jobs are full, you're fine for now. If leads are flat and the board has gaps, the fix is on the CRM and marketing side, not in your dispatch software.</p>

<h2>What mistakes do growing crews make with software?</h2>
<ul>
<li><strong>Buying the top tier for one feature.</strong> Check whether the feature is sold as an add-on or covered by another tool you already have.</li>
<li><strong>Two systems texting the same customer.</strong> Decide who owns reminders, on-my-way texts and review requests.</li>
<li><strong>Nobody owns the setup.</strong> Automations break quietly when a phone number or template changes. Give someone the job.</li>
<li><strong>Slow replies to new leads.</strong> A bigger crew means more calls go to voicemail at peak times. Read ${A("/guides/speed-to-lead-home-services", "speed to lead for home services")}.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For growing crews we don't replace your job software. We build and run the CRM behind it on HighLevel: speed-to-lead follow-up, missed-call text-back, AI answering that handles several calls at once, Google review requests after every finished job, and seasonal and win-back campaigns, plus Google Business Profile and SEO work. ${CONNECT} The CRM costs {{PRICE:crm}}. See ${A("/services/crm-automation", "CRM automation")}.</p>
`,
    faq: [
      ["What is the best field service software for 10 technicians?", "Jobber and Housecall Pro both handle 10 techs well, with team-size plans. ServiceTitan fits better if you have dispatchers, CSRs and a sales team. Service Fusion lists unlimited users, which helps if you hire often."],
      ["Should a growing service company use a CRM and field service software?", "Usually yes. Field service software runs dispatch, jobs, invoices and payments. A CRM handles the work before a job exists: fast replies, missed calls, quote follow-up, reviews and campaigns."],
      ["Can Jobber or Housecall Pro do marketing?", "Some. Jobber lists a Marketing Suite on its top plan or as an add-on, and Housecall Pro sends review requests and sells add-ons. They're fine for basics; a CRM goes further on instant replies, multi-step follow-up and AI answering."],
      ["How do I stop customers getting duplicate texts?", "Give each message to one system. For example, reminders and on-my-way texts from your job software, and lead follow-up, review requests and campaigns from the CRM."],
      ["When is ServiceTitan worth it?", "When you have an office team to use it: dispatchers, CSRs, a sales process for replacements and someone who reads the reports. Some small-business reviewers say the setup is heavy for a small team."],
      ["Does TableTurnerr replace my job software?", "No. For crews of 5 or more we keep your job software and connect our CRM to it: Jobber officially, Housecall Pro on its plan that allows integrations, and others through Zapier or Make."],
    ],
  },

  // ---------------------------------------------------------------- 5. Why contractors leave
  {
    slug: "why-contractors-leave-jobber-and-housecall-pro",
    path: "/guides/why-contractors-leave-jobber-and-housecall-pro",
    title: "Why Contractors Leave Jobber and Housecall Pro (and Fixes)",
    description: "Why contractors leave Jobber and Housecall Pro: cost that climbs with users and tiers, unused features, support and billing. What reviews say, and the fixes.",
    h1: "Why contractors leave Jobber and Housecall Pro, and how to fix each reason",
    lede: "Contractors mostly leave Jobber and Housecall Pro over cost that climbs as they add users or move up a plan, paying for features they don't use, and support or billing frustrations. Most of those have a fix short of switching: the right plan, a CRM for the marketing side, or, for small crews, dropping full job software. Both tools are good at running jobs.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Frustrated with your job software? Talk it through first.",
    content: `
<div class="callout"><p><strong>Short version:</strong> the common complaints in public reviews are rising cost as you grow, key features placed in higher plans, slow support, billing or cancellation trouble, and reporting limits. Before you switch, check whether a different plan fixes it, whether the real problem is leads (a CRM fixes that, not new job software), and whether a 1 to 3 person crew needs full job software at all.</p></div>

<p>Jobber and Housecall Pro are two of the most popular field service apps for home-service businesses, and lots of owners are happy on them. But "Jobber complaints" and "Housecall Pro complaints" get searched for a reason. Here's what reviewers actually say, where it's fair, and what to do about each.</p>

<h2>What do the reviews say about Jobber and Housecall Pro?</h2>
<p>We read the public review pages we could access in December 2026. On ${TP_JOBBER()}, Jobber showed a TrustScore of 4.1 from 236 reviews. On ${TP_HCP()}, Housecall Pro showed 2.9 from 714 reviews, with more than half 5-star and about a quarter 1-star. (Capterra, G2 and Reddit wouldn't load for our checks, so we're not quoting them.)</p>
<p>Both pages have plenty of praise: Jobber reviewers call it easy to use and its support responsive; Housecall Pro reviewers like the scheduling, automation and paying in the field. The complaints cluster into a few themes.</p>

<h2>What are the most common complaints, and how do you fix each one?</h2>
<table>
<thead><tr><th>Complaint</th><th>What reviewers and pricing pages show</th><th>Fix without switching</th><th>When switching makes sense</th></tr></thead>
<tbody>
<tr><td>Cost climbs as you grow</td><td>Jobber adds users at $29/mo each and prices bigger plans by team size; Housecall Pro includes 1, 5 or 8 users by plan, then $35 per extra user on MAX (${JOBBER_P("Jobber pricing")}, ${HCP_P("Housecall Pro pricing")})</td><td>Give office-only staff a login only if they need one; check the plan that fits your real headcount</td><td>You hire often; a flat-price tool like Service Fusion may cost less</td></tr>
<tr><td>Paying for features you don't use</td><td>A Jobber reviewer objected to key features being in higher tiers; Jobber lists two-way texting and custom automations on Grow, marketing on Plus</td><td>Drop to the plan you actually use and get the missing piece elsewhere</td><td>You need one feature that only the top plan has, every month</td></tr>
<tr><td>Price increases</td><td>Reviewers on both pages say prices kept going up</td><td>Lock in annual pricing if you're staying; review your plan each renewal</td><td>The increase pushes you past what the software earns you</td></tr>
<tr><td>Billing and cancelling</td><td>Several Housecall Pro reviewers report charges after cancelling or trouble cancelling; one Jobber reviewer says they were refused a cancellation and refund on an annual plan</td><td>Cancel in writing, keep the confirmation, know your renewal date</td><td>It happened to you and wasn't made right</td></tr>
<tr><td>Slow or unhelpful support</td><td>Appears on both pages, alongside reviewers who praise support</td><td>Use written tickets and the help center; ask for an account manager on bigger plans</td><td>Support failures are costing you jobs</td></tr>
<tr><td>Reporting and day-to-day issues</td><td>Reporting limits on both; split message threads and QuickBooks cleanup for Housecall Pro; app errors such as duplicated quote lines for Jobber</td><td>Export to a spreadsheet or your accountant's tool for the reports you need</td><td>You can't run the business without a report it can't give you</td></tr>
<tr><td>It doesn't bring in more work</td><td>Marketing is an add-on: Jobber lists a Marketing Suite add-on; Housecall Pro sells add-ons</td><td>Add a CRM for follow-up, missed calls, reviews and campaigns</td><td>Switching job software won't fix this</td></tr>
</tbody>
</table>

<h2>What do Jobber and Housecall Pro do well?</h2>
<p>It's worth saying plainly, because a complaints page can make any tool sound bad. Both apps are good at the core job: scheduling, getting the job to the tech's phone, sending a clean quote, invoicing on site and collecting card payments. Positive reviewers on both pages talk about saving office time and looking more professional to customers. For a crew of 5 or more, either one is usually a big step up from paper, a whiteboard and a shared calendar.</p>
<p>So if you're thinking of leaving, the first question isn't "to what?" It's "what exactly is bothering me?" In our view the answer usually falls into one of three buckets: the plan, the leads, or the size of the business.</p>

<h2>Is the real problem the software, or the plan?</h2>
<p>Many complaints come down to plan fit. These tools are sold in tiers, and the features owners want most (automated follow-up, two-way texting, marketing, integrations) tend to sit higher up. Housecall Pro lists Zapier and open API access on MAX only; Jobber lists automated quote and invoice follow-ups on Connect and two-way texting on Grow. So a small shop either lives without those or pays for a plan built for a bigger one. Write down the five things you use every week. If your plan covers them and you're paying for more, step down.</p>

<h2>Is the real problem leads?</h2>
<p>A lot of "this software isn't worth it" is really "my phone isn't ringing more since I bought it." Job software doesn't get you customers; it organizes the ones you have. If that's you, switching from Jobber to Housecall Pro or the other way round changes nothing. Adding a CRM does: instant replies to new leads, missed-call text-back, AI answering, Google review requests and seasonal campaigns. See ${A("/guides/gohighlevel-vs-jobber", "GoHighLevel vs Jobber")} and ${A("/guides/gohighlevel-vs-housecall-pro", "GoHighLevel vs Housecall Pro")} for how the two kinds of software differ.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 technicians:</strong> maybe not. If you're paying for a crew tool to run a one-truck business, a CRM can handle leads, booking, follow-up, reviews and texting, and FieldTask can add dispatch, work orders, photos, signatures, time tracking and invoices inside it.</p>
<p><strong>5 to 10+ technicians:</strong> keep it. Jobber and Housecall Pro are genuinely good at running a crew. Fix the plan, add a CRM for growth, and only switch if support or billing has truly failed you.</p>

<h2>What do owners who stay happy on Jobber or Housecall Pro do differently?</h2>
<ul>
<li><strong>They use it for what it's built for</strong>: schedule, jobs, quotes, invoices, payments. They don't expect it to be their marketing department.</li>
<li><strong>They check their plan once a year.</strong> Team size and needs change; the plan should too.</li>
<li><strong>They give one person ownership</strong> of the setup, so templates, price lists and automations stay current.</li>
<li><strong>They keep good records of billing</strong>: plan, renewal date and any changes, in writing.</li>
<li><strong>They pair it with a CRM</strong> for the work that happens before a job exists.</li>
</ul>
<p>None of that is complicated, and it heads off most of the complaints in the table above.</p>

<h2>If you do switch, what are the options?</h2>
<p>Jobber and Housecall Pro are each other's most common replacement; compare them in ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}. Our ${A("/guides/jobber-alternatives", "Jobber alternatives")} and ${A("/guides/housecall-pro-alternatives", "Housecall Pro alternatives")} pages cover the rest. Before you cancel: export customers, jobs, open quotes, unpaid invoices and your price list; note your renewal date; and plan which system will send reminders and review requests so customers don't get two texts.</p>

<h2>Where we fit</h2>
<p>${WHO} If you call us about these complaints, the honest answer is often "keep your software, fix the plan, and add what it doesn't do." We build and run the CRM side on HighLevel: missed-call text-back, AI answering, speed-to-lead follow-up, Google review requests and seasonal campaigns. ${CONNECT} For small crews leaving job software, ${FIELDTASK} The CRM costs {{PRICE:crm}}. Read more about ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>
`,
    faq: [
      ["Why do contractors leave Jobber?", "Public reviews mention price increases, key features placed in higher plans, cost rising as you add users, some support and reporting gaps, and the occasional app error. Many reviewers also praise its ease of use and support, so it's often a plan-fit issue."],
      ["Why do contractors leave Housecall Pro?", "Its Trustpilot reviews most often mention billing and cancellation trouble, price increases, slow support and day-to-day issues like reporting. Some owners also move up to the top plan mainly for integrations, which Housecall Pro lists on MAX."],
      ["Is Jobber or Housecall Pro better rated?", "On Trustpilot in December 2026, Jobber showed 4.1 from 236 reviews and Housecall Pro 2.9 from 714. Ratings on other review sites can differ, so read the reviews from shops your size."],
      ["Should I switch from Jobber to Housecall Pro or the other way?", "Only if the problem is the software itself, such as support or billing. If the problem is cost, try the right plan first. If the problem is too few leads, add a CRM; switching job software won't fix that."],
      ["Do small contractors need Jobber or Housecall Pro?", "Not always. A 1 to 3 person shop can often run on a CRM for leads, booking, follow-up and reviews, with FieldTask added for work orders, photos, signatures, time and invoices."],
      ["How do I cancel Jobber or Housecall Pro safely?", "Export your customers, jobs, quotes and invoices first, cancel in writing, keep the confirmation and check your renewal date if you pay yearly."],
    ],
  },

  // ---------------------------------------------------------------- 6. FSM doesn't get you customers
  {
    slug: "field-service-software-doesnt-get-you-customers",
    path: "/guides/field-service-software-doesnt-get-you-customers",
    title: "Field Service Software Won't Get You Customers. This Will",
    description: "Field service software organizes the jobs you have but won't make the phone ring. What does: Google profile, reviews, speed to lead, text-back, campaigns.",
    h1: "Field service software doesn't get you customers. Here's what does.",
    lede: "Field service software like Jobber, Housecall Pro or ServiceTitan organizes the jobs you already have: scheduling, dispatch, invoices and payments. It doesn't make the phone ring. New customers come from your Google Business Profile, Google reviews, replying to leads in minutes, missed-call text-back, AI answering, seasonal campaigns and local SEO.",
    eyebrow: "Getting more customers", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want the phone ringing more, not just better organized?",
    content: `
<div class="callout"><p><strong>Short version:</strong> job software is for running jobs. It's good at that, and some of it can send review requests or emails. But most new home-service customers find you on Google, call two or three companies and book whoever answers first and looks trustworthy. Win that: a strong Google Business Profile, a steady flow of Google reviews, replies within minutes, a text to every missed call, an answer after hours, campaigns to past customers and service-area pages that rank.</p></div>

<p>A lot of owners buy Jobber or Housecall Pro hoping it will grow the business, then six months later the calendar looks the same, just neater. That's not the software failing. Field service software was built to organize work, and it does. Getting more work is a different job.</p>

<h2>Does field service software help you get more customers?</h2>
<p>A little, at the edges. Some tools send review requests after a job (${HCP_REV()} talks about collecting feedback on sites like Google and Facebook) and some offer marketing add-ons (${JOBBER_P("Jobber lists a Marketing Suite")} on its top plan or as an add-on). These help keep past customers coming back. What they're not built around is the work before a job exists: ranking you on Google Maps, catching the call you missed at 7pm, and texting a new lead within a minute while you're on a roof.</p>
<p>Here's the gap in plain words:</p>
<table>
<thead><tr><th>Job</th><th>Field service software</th><th>What gets you customers</th></tr></thead>
<tbody>
<tr><td>Being found on Google</td><td>Limited (some offer Google posting or profile tools)</td><td>Google Business Profile, reviews, local SEO</td></tr>
<tr><td>Answering every call</td><td>Some add-ons</td><td>AI answering, missed-call text-back</td></tr>
<tr><td>Replying to a web lead in a minute</td><td>Partly</td><td>Speed-to-lead automation in a CRM</td></tr>
<tr><td>Following up on quiet quotes</td><td>Basic, on higher plans</td><td>Multi-step follow-up that stops when they reply</td></tr>
<tr><td>Scheduling, dispatch, invoices</td><td>Yes, this is its job</td><td>Keep using it</td></tr>
<tr><td>Bringing back past customers</td><td>Some add-ons</td><td>Seasonal and win-back campaigns</td></tr>
</tbody>
</table>

<h2>Why do owners expect job software to bring in work?</h2>
<p>Partly because of how it's sold. Software websites talk about "growing your business", and it's true in one sense: organized shops can handle more jobs without chaos. But handling more jobs and getting more jobs are different. A clean dispatch board with gaps in it is still a board with gaps.</p>
<p>The other reason is that the customer-getting work is invisible. A missed call doesn't show up anywhere. A homeowner who picked another plumber because you had 12 reviews and they had 140 never tells you. A quote that went quiet just sits there. Job software only sees what happens after someone says yes, so it can't show you what you lost before that. The rest of this page is about those lost jobs.</p>

<h2>What actually gets a home-service business more customers?</h2>

<h3>1. A Google Business Profile that's complete and active</h3>
<p>When someone searches "AC repair near me", the map results come first. ${G_RANK()} says local results are mainly based on relevance, distance and how well known a business is. You can't move your shop, but you can fill in every category and service, add real photos, post updates and keep your hours right. Start with ${A("/guides/google-business-profile-optimization", "Google Business Profile optimization")}.</p>

<h3>2. Google reviews, every week</h3>
<p>The same Google page says more reviews and positive ratings can help your local ranking. Reviews also decide who gets the call when three shops show up side by side. Ask every customer, the same day, with a direct link: no gating, no gifts. See ${A("/guides/how-to-get-more-google-reviews", "how to get more Google reviews")}.</p>

<h3>3. Speed to lead</h3>
<p>Homeowners with a problem often contact more than one company, and the one that replies first has the best shot at the job. An automatic text within a minute of a web form, plus a follow-up if they don't answer, beats a perfect reply three hours later. Read ${A("/guides/speed-to-lead-home-services", "speed to lead for home services")}.</p>

<h3>4. Missed-call text-back</h3>
<p>If you're on a job, the call goes to voicemail and the caller tries the next number. A text back within seconds ("Sorry we missed you, what can we help with?") keeps them talking to you. Better versions use a texting AI that asks questions and tries to book. See ${A("/services/missed-call-text-back", "missed-call text-back")}.</p>

<h3>5. AI answering</h3>
<p>Some callers want to talk, not text. A voice AI can pick up when you're on another call, answer several calls at once, take the details and book the visit or pass it to you. Hear it on our demo line: {{DEMO}}. More in ${A("/services/ai-answering-service", "AI answering service")}.</p>

<h3>6. Seasonal and win-back campaigns</h3>
<p>Your cheapest customers are the ones you already served. A text before the season ("Furnace tune-up time, want a slot next week?") fills slow weeks. Job software holds the list; a CRM sends the campaign, handles replies and books. See ${A("/guides/hvac-slow-season-marketing", "slow season marketing")} for the HVAC version.</p>

<h3>7. Local SEO</h3>
<p>Pages for each service and town you cover help you show up beyond your immediate neighborhood and in AI search answers. It's slower than the others but compounds. See ${A("/services/local-seo", "local SEO")}.</p>

<h2>Do you need field service software at your size?</h2>
<p><strong>1 to 3 technicians:</strong> often not. A CRM handles the customer-getting work above and can book, text and invoice. If you also want dispatch, work orders, job photos, signatures, time tracking and invoices from jobs, FieldTask adds those inside the same CRM.</p>
<p><strong>5 to 10+ technicians:</strong> yes, keep Jobber, Housecall Pro or ServiceTitan for running the crew. Then put a CRM behind it for everything in this guide.</p>

<h2>How do you know which of these is working?</h2>
<p>Ask every new customer how they found you, and write it down in the same place every time. Better still, give your Google Business Profile, website and ads their own tracking numbers so calls are counted automatically. Then once a month look at three things: where new leads came from, how many calls you missed, and how many of those got a reply. The first time you look, you may find more leads than you thought, and more of them lost to slow replies than you'd like.</p>

<h2>What's a simple weekly routine for getting more customers?</h2>
<ul>
<li><strong>Monday:</strong> post one photo of last week's work to your Google Business Profile and check your hours.</li>
<li><strong>Every job:</strong> the review request goes out the same day, automatically.</li>
<li><strong>Every review:</strong> reply within a couple of days, good or bad.</li>
<li><strong>Every missed call:</strong> text back in seconds, call back within the hour.</li>
<li><strong>Every quote:</strong> two or three follow-ups over two weeks, then stop.</li>
<li><strong>Each season:</strong> one campaign to past customers for the work that's due.</li>
</ul>
<p>None of that is hard. It's just hard to do by hand while you're also running jobs, which is why it should be automated in a CRM rather than left to memory.</p>

<h2>So what should you do with your job software?</h2>
<p>Keep using it for what it's great at, and let it feed your marketing. Finished jobs can trigger review requests. Your customer list can power seasonal campaigns. Job types tell you which services to build pages for. The software holds the data; the growth work uses it.</p>

<h2>Where we fit</h2>
<p>${WHO} This is the part we do. We build and run your CRM on HighLevel with missed-call text-back, AI answering, speed-to-lead follow-up, Google review requests after every job and seasonal campaigns, and we manage your Google Business Profile and local SEO. Results so far include ${A("/results/presidential-roofing", "Presidential Roofing going from 27 to 43 Google reviews in 20 days")} and Cooling Comfort, an Inglewood HVAC company, getting 30 Google reviews in 25 days. ${CONNECT} We offer {{PRICE:plans}}. Google review automation costs {{PRICE:reviews}}; the full CRM costs {{PRICE:crm}}.</p>
`,
    faq: [
      ["Does Jobber get you customers?", "Not directly. Jobber runs quotes, scheduling, invoices and payments for the customers you already have, and it offers marketing as an add-on or on its top plan. New customers mostly come from Google, reviews and how fast you answer."],
      ["Does Housecall Pro help with marketing?", "Partly. It sends review requests and sells add-ons. It isn't built to manage your Google Business Profile or run local SEO, and a CRM goes further on instant replies and multi-step follow-up for new leads."],
      ["What is the fastest way for a home-service business to get more customers?", "Answer every lead fast. Missed-call text-back, a one-minute reply to web forms and AI answering after hours win jobs you're already being offered. Reviews and your Google Business Profile build on that."],
      ["Do Google reviews really help me get more calls?", "Yes. Google's own help page says more reviews and positive ratings can help local ranking, and reviews affect who people call when several shops appear side by side."],
      ["Should I replace my field service software with a CRM?", "For a 1 to 3 person shop, maybe, especially with a field add-on such as FieldTask. For 5 or more techs, keep your job software and add a CRM for the customer-getting work."],
      ["What is missed-call text-back?", "An automatic text sent seconds after a call you couldn't answer, so the caller replies to you instead of calling the next company. Some versions use a texting AI that holds the conversation and tries to book."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw5);
