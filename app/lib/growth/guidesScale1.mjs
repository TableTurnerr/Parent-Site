// "Growing your company" cluster, batch 1 (added 2026-12-06). Audience: owners, GMs and ops/marketing managers of
// home-service companies with 5 to 40 technicians ($1M to $10M a year) who already run ServiceTitan, Housecall Pro or
// Jobber, have CSRs and a dispatcher, and pay an agency. They search in operator language. The rest of the cluster
// (call-booking-rate, call-overflow-home-services, unsold-estimates-follow-up, home-service-marketing-budget-by-revenue,
// google-business-profile-second-location, google-reviews-from-technicians) lives in sibling files.
//
// 1. home-service-business-stuck-at-2-million (PILLAR): "home service business stuck at 2 million", "hvac company
//    plateau", "how to grow a plumbing company past $3 million", "how to scale a home service business from 10 to 20
//    trucks". Intent: revenue flat-lined and the owner wants to know why. Gap: page 1 is mostly coaching-program sales
//    pages and podcasts with no KPI-by-KPI diagnosis and no pointers to where the numbers live in the owner's software.
//    Links every sibling in the cluster once.
// 2. marketing-manager-vs-agency-home-services: "marketing manager vs agency", "should I hire an in-house marketer hvac",
//    "marketing coordinator for plumbing company", "fractional CMO home services". Intent: deciding who runs marketing.
//    Gap: existing pages are agency sales pages that skip loaded cost math and never say when in-house wins.
// 3. is-my-marketing-agency-working: "how do I know if my marketing agency is working", "hvac marketing agency not
//    working", "marketing agency results red flags", "agency report doesn't match jobs". Intent: an owner who can't tie
//    an agency invoice to jobs. Gap: generic checklists with no cost-per-booked-job math and no "maybe it's your CSRs".
//
// Sources read 2026-12-06: ServiceTitan booking-rate data (2022), Service Fusion booking tiers, ServiceTitan Contractor
// Playbook KPI chapter (membership conversion 30% minimum; closing ratios by lead type), ServiceTitan help (Technician
// Scorecards, Technician Close Rate, opportunity job average), Housecall Pro help (KPI Dashboard, Tech Leaderboard,
// Average Job Size), Jobber help (Quotes report, Lead source report, Clients report), BLS OOH (marketing managers median
// $166,790 and market research analysts/marketing specialists median $78,760, May 2025), BLS ECEC (June 2026: wages 70.0%
// and benefits 30.0% of private-industry compensation), Coursera salary roundup (Glassdoor about $66,000 median total pay,
// Zippia about $48,000 for marketing coordinators, accessed by Coursera Aug 2026), MarketerHire fractional CMO cost
// ($4,000 to $7,000/mo advisory at about 10 hrs/week), Hook Agency hiring cost (up to 30% of first-year salary; SHRM
// cost per hire about $4,700) and budget page (5% to 7%), WebFX budget (10% to 20%), Pipeline On LSA management fees,
// Google Ads help 13020501 (learning never more than 7 days; evaluate over 2 conversion cycles or 2 weeks), Google
// Search Central "Do you need an SEO?" (no one can guarantee a #1 ranking), Google Business Profile owners and managers
// help, Google review policy. Hook Agency's internal-vs-agency page no longer shows the ~$85K / 1.25x figures, so they
// are not used. ACHR News blocked automated reads: linked as further reading only, nothing quoted from it.
// Worked examples use stated assumptions, not client results. TableTurnerr facts from OWNER-FACTS.md only; prices only
// via {{PRICE:<key>}} tokens. No em or en dashes.
const DATE = "2026-12-06";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const ST_BOOKING = (t = "ServiceTitan's 2022 booking-rate data") => A("https://www.servicetitan.com/blog/data-call-booking-rates", t);
const SF_BOOKING = (t = "Service Fusion") => A("https://www.servicefusion.com/blog/what-a-good-booking-rate-in-the-contractor-service-industry", t);
const ST_KPI = (t = "ServiceTitan's Contractor Playbook") => A("https://www.servicetitan.com/field-service-management/kpis", t);
const ST_SCORE = (t = "ServiceTitan's help docs") => A("https://help.servicetitan.com/docs/technician-performance-report-template", t);
const HCP_LEADER = (t = "Housecall Pro's Tech Leaderboard") => A("https://help.housecallpro.com/en/articles/16771982-tech-leaderboard", t);
const HCP_KPI = (t = "KPI Dashboard") => A("https://help.housecallpro.com/en/articles/16005366-kpi-dashboard", t);
const JOBBER_QUOTES = (t = "Quotes report") => A("https://help.getjobber.com/en/articles/quotes-report/", t);
const JOBBER_LEADS = (t = "Lead source report") => A("https://help.getjobber.com/en/articles/lead-source-report/", t);
const HOOK_BUDGET = (t = "Hook Agency") => A("https://hookagency.com/blog/how-much-should-you-spend-on-marketing/", t);
const WEBFX_BUDGET = (t = "WebFX") => A("https://www.webfx.com/industries/home-repair/home-services/budget/", t);
const HOOK_HIRE = (t = "Hook Agency") => A("https://hookagency.com/blog/hire-internal-marketing-vs-agency/", t);
const BLS_MGR = (t = "BLS") => A("https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm", t);
const BLS_SPEC = (t = "BLS") => A("https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm", t);
const BLS_ECEC = (t = "BLS employer cost data") => A("https://www.bls.gov/news.release/ecec.nr0.htm", t);
const COURSERA = (t = "Coursera's salary roundup") => A("https://www.coursera.org/articles/marketing-coordinator-salary", t);
const MH_CMO = (t = "MarketerHire") => A("https://marketerhire.com/blog/fractional-cmo-cost", t);
const PIPELINE_LSA = (t = "Pipeline On") => A("https://pipelineon.com/blog/local-service-ads-agency/", t);
const GBP_USERS = (t = "Google's owner and manager roles") => A("https://support.google.com/business/answer/3403100", t);
const GADS_LEARN = (t = "Google's Smart Bidding guidance") => A("https://support.google.com/google-ads/answer/13020501?hl=en", t);
const GOOGLE_SEO = (t = "Google's own SEO guidance") => A("https://developers.google.com/search/docs/fundamentals/do-i-need-seo", t);
const REVIEW_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const ACHR = (t = "ACHR News") => A("https://www.achrnews.com/articles/165745-how-hvac-contractors-can-tell-if-their-marketing-is-actually-working", t);

export const guidesScale1 = [
  {
    slug: "home-service-business-stuck-at-2-million",
    path: "/guides/home-service-business-stuck-at-2-million",
    title: "Home Service Business Stuck at $2 Million? Find the Leak",
    description: "Why home service companies stall at $2M to $3M: a KPI diagnostic for calls, booking rate, close rate, tickets, memberships and capacity, with examples.",
    h1: "Home service business stuck at $2 million? How to find what's capping growth",
    lede: "Most home service companies that stall at $2M to $3M have one main leak, not ten: not enough calls, calls that don't get booked, estimates that don't get sold, no repeat business, small tickets, not enough techs, or an owner who still touches everything. The fix depends on which one it is, so diagnose before you spend. This guide gives you the KPI to check for each, where to pull it in ServiceTitan, Housecall Pro or Jobber, and where the leak usually sits at 6, 15 and 30 techs.",
    eyebrow: "Growing your company", readMinutes: 11, article: { date: DATE },
    ctaTitle: "Want a marketing team that answers to your numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Pull 12 months of seven numbers: calls and new customers by source, call booking rate, estimate close rate, average ticket, memberships and repeat revenue, days booked out, and how much still runs through you. The one that went flat or down while the others held is your ceiling. Marketing can fix three things: demand, repeat business and ticket size. It can't fix a hiring problem, a dispatch problem or an owner who won't hand off.</p></div>

<h2>Why $2M to $3M is where so many shops stall</h2>
<p>Somewhere around 10 to 15 trucks, the habits that got you here stop working. You can't sell every big job yourself, take every escalated call, or see every unsold estimate. You added CSRs, a dispatcher and maybe a comfort advisor, so payroll grew before revenue did. Marketing spend usually went up too, often through an agency, and cost per job crept up as you bought clicks further from your best zip codes.</p>
<p>None of that is unusual. What makes it hard is that every leak shows up as the same symptom: flat revenue. "Get more leads" is the reflex, and it's often the wrong call. If your booking rate is 45%, buying 20% more calls also buys 20% more calls that don't book.</p>

<h2>The diagnostic table: where growth leaks</h2>
<p>Work down this table with 12 months of data. Software menus change, so treat the locations as a starting point. Where we list a healthy range, it comes from the linked source and it's directional. Where we don't, compare to your own last 12 months and the same month last year: that's the benchmark that matters most.</p>
<table>
<thead><tr><th>Leak</th><th>KPI to check</th><th>ServiceTitan</th><th>Housecall Pro</th><th>Jobber</th><th>Healthy range</th></tr></thead>
<tbody>
<tr><td><strong>Demand</strong>: not enough calls</td><td>Inbound calls and new-customer jobs per month, by lead source</td><td>Call and lead source reports; Marketing Pro attribution if you have it</td><td>${HCP_KPI()}: booked jobs by lead source</td><td>Insights, Reports, ${JOBBER_LEADS()}</td><td>Compare to your own last 12 months</td></tr>
<tr><td><strong>Phone conversion</strong>: calls not booked</td><td>Call booking rate: booked jobs divided by calls that were real job opportunities</td><td>Call booking reports</td><td>Your phone system or call tracking, matched to jobs created</td><td>Call logs matched to requests and jobs</td><td>${ST_BOOKING()}: 25+ tech shops averaged 59%, under 5 techs 24%. ${SF_BOOKING()} calls 50% to 70% average and 70%+ high performing</td></tr>
<tr><td><strong>Sales conversion</strong>: estimates not sold</td><td>Close rate by tech and comfort advisor, plus dollars in open estimates</td><td>Technician Scorecards dashboard, Sales tab, Close Rate column</td><td>KPI Dashboard close rate (approved divided by sent)</td><td>Insights, Reports, ${JOBBER_QUOTES()} (conversion rate)</td><td>${ST_KPI()} lists 25% to 35% on marketing leads and 75% to 85% on tech-generated leads for HVAC sales</td></tr>
<tr><td><strong>Ticket size</strong></td><td>Average ticket. ServiceTitan prefers opportunity job average, which leaves out no-charge, warranty and recall jobs</td><td>Technician Scorecards, Avg Ticket column</td><td>Average Job Size report; ${HCP_LEADER()} on plans that include it</td><td>Invoiced revenue divided by completed jobs</td><td>Compare to your own last 12 months, by job type</td></tr>
<tr><td><strong>Retention</strong>: no repeat business</td><td>Active memberships, renewal rate, share of revenue from repeat customers, membership sales on service calls</td><td>Technician Performance report (membership KPIs), per ${ST_SCORE()}</td><td>Service plan list; repeat customer as a lead source</td><td>Clients report, jobs per client</td><td>${ST_KPI()} says techs should convert at least 30% of calls to memberships. Renewals: compare to last year</td></tr>
<tr><td><strong>Capacity</strong>: techs, CSRs, trucks</td><td>Days booked out, hours sold per tech per day, calls pushed or turned away, overtime, open tech seats</td><td>Dispatch board and capacity planning</td><td>Schedule and dispatch view</td><td>Schedule view</td><td>Compare to last year's same season</td></tr>
<tr><td><strong>Owner bottleneck</strong></td><td>Share of sales, approvals and escalations that need you. Track it from your calendar and texts for two weeks</td><td>Not in the software</td><td>Not in the software</td><td>Not in the software</td><td>If revenue dips the week you're away, this is a leak</td></tr>
</tbody>
</table>

<h3>How to read it</h3>
<p>Look for the number that bent first. Calls up 15% but booked jobs up 2%: phone conversion. Booked jobs up but revenue flat: close rate or ticket. Calls flat, booking rate fine, techs booked three weeks out in season: capacity, not demand. Everything steady but the share of revenue from repeat customers sliding: retention. If two numbers bent at once, fix the one closer to the money first. A booked call that turns into an unsold estimate still isn't revenue.</p>

<h2>Worked example: where the leak usually sits at 6, 15 and 30 techs</h2>
<p>These are illustrative shops, not clients. For the math we assume about $200K of revenue per tech per year. Swap in your own numbers.</p>
<table>
<thead><tr><th></th><th>6 techs (about $1.2M)</th><th>15 techs (about $3M)</th><th>30 techs (about $6M)</th></tr></thead>
<tbody>
<tr><td>Who answers and sells</td><td>Owner plus one office person; owner sells most big jobs</td><td>2 to 3 CSRs, a dispatcher, maybe one comfort advisor</td><td>Call center, sales team, ops managers, maybe a second location</td></tr>
<tr><td>Where the leak usually is</td><td>The owner. Missed calls when the office is slammed. Memberships are an afterthought</td><td>Conversion. Booking rate drifts, nobody owns estimate follow-up, cost per booked job climbs</td><td>Retention and a saturated home market. Managers who don't own a number</td></tr>
<tr><td>First KPI to pull</td><td>Missed and unreturned calls; how many estimates the owner wrote</td><td>Booking rate by CSR; open estimate dollars older than 14 days</td><td>Membership renewals; repeat revenue share; new customers in core vs outer zip codes</td></tr>
<tr><td>What fixing it looks like</td><td>Techs sell repairs from a price book; overflow goes to a backup; start a membership</td><td>Call coaching and a script; an estimate follow-up sequence; cut channels with a high cost per booked job</td><td>Memberships run as a product; win-back campaigns; a properly set up second location; each manager owns a KPI</td></tr>
</tbody>
</table>
<p>Now the math at 15 techs. Say you get 1,000 inbound calls a month and 700 are real job opportunities (the rest are existing-job calls, vendors and spam). At a 55% booking rate, that's 385 booked jobs. At 65%, it's 455: 70 more jobs from the same ad spend. At an assumed $450 average ticket, that's $31,500 a month, or about $378,000 a year, before you buy one more click. Our guide to <a href="/guides/call-booking-rate">what a good call booking rate is</a> shows how to measure it without fooling yourself.</p>
<p>Same shop, estimate side. Say your techs and comfort advisor leave $150,000 a month in open estimates and close 30% of them. Closing 35% of that same pile is $7,500 more a month. Neither gain needs a single new lead. Here's <a href="/guides/unsold-estimates-follow-up">how to work unsold estimates</a> without annoying anyone.</p>
<p>At 6 techs the leak is often simpler: calls ring out while the office person is on another line or the owner is on a roof. See <a href="/guides/call-overflow-home-services">how to handle call overflow</a> before you hire another CSR for a problem that only happens 40 days a year.</p>

<h2>The marketing side: three levers</h2>
<p>Once you know the leak, marketing work falls into three buckets. Spend on the one that matches your diagnosis, not the one your vendor sells.</p>
<h3>1. More new customers</h3>
<ul>
<li><strong>Google profile and reviews.</strong> Customers compare review counts in the map pack before they call. If a competitor has 5x your reviews, your techs aren't asking. Fix that with <a href="/guides/google-reviews-from-technicians">a review process your technicians will actually run</a>.</li>
<li><strong>Paid search.</strong> Know which channel does what: <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>.</li>
<li><strong>A second market.</strong> If your core zip codes are saturated, a second location needs its own setup, done within Google's rules: <a href="/guides/google-business-profile-second-location">Google Business Profile for a second location</a>.</li>
<li><strong>Measure by booked job.</strong> None of this is worth judging until every job has a lead source: <a href="/guides/how-to-track-lead-sources">how to track lead sources</a>.</li>
</ul>
<h3>2. More repeat customers</h3>
<ul>
<li>Memberships are the base of a company that doesn't restart from zero every January. See <a href="/guides/how-to-sell-maintenance-plans">how to sell maintenance plans</a>.</li>
<li>Your customer list is the cheapest demand you have. Run <a href="/guides/win-back-past-customers">win-back campaigns to past customers</a> before your slow months.</li>
<li>Service reminders by text and email, tied to the equipment age and last visit in your software.</li>
</ul>
<h3>3. Bigger tickets</h3>
<ul>
<li>Good, better, best options on every estimate, priced from a flat-rate book. If you're still hourly, read <a href="/guides/flat-rate-vs-hourly-pricing">flat rate vs hourly pricing</a>.</li>
<li>A written follow-up sequence on every open estimate: <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.</li>
<li>Members buy more and argue less on price, so retention feeds ticket size too.</li>
</ul>
<p>How much to put behind all this? Agency sources disagree: ${HOOK_BUDGET()} says 5% to 7% of revenue for most home service companies, while ${WEBFX_BUDGET()} says 10% to 20%. We break it down by revenue band in <a href="/guides/home-service-marketing-budget-by-revenue">marketing budget by revenue</a>.</p>

<h2>Who should run it</h2>
<p>At this size you're choosing between doing it yourself, hiring a coordinator or manager, paying an agency, or a mix. Each has a real loaded cost and real blind spots: see <a href="/guides/marketing-manager-vs-agency-home-services">marketing manager vs agency</a>. If you already pay an agency and can't tie its invoice to booked jobs, run the audit in <a href="/guides/is-my-marketing-agency-working">how to know if your marketing agency is working</a> before you change anything.</p>

<h2>When marketing isn't the fix</h2>
<p>We're a marketing company, so take this as a fair warning against our own interest. Some plateaus are operations problems, and more leads make them worse:</p>
<ul>
<li><strong>You can't hire or keep techs.</strong> If you're booked three weeks out in season, more calls just means paying for jobs you can't run and teaching customers to call someone else.</li>
<li><strong>Dispatch and routing.</strong> Techs driving 90 minutes between calls cap revenue per truck no matter how many calls come in. See <a href="/guides/home-services-scheduling-and-dispatch">scheduling and dispatch for growing crews</a>.</li>
<li><strong>Pricing that doesn't cover your costs.</strong> Growth at a thin margin can shrink your cash.</li>
<li><strong>Callbacks and recalls.</strong> A training problem shows up as reviews and refunds, not as a marketing metric.</li>
<li><strong>The owner.</strong> If every sale, discount and hire still needs you, the company is the size of your calendar.</li>
</ul>

<h2>What to do this month</h2>
<ol>
<li>Put 12 months of the seven numbers from the table into one sheet. Mark the one that bent first.</li>
<li>Listen to 20 recorded calls that didn't book. Count real jobs lost vs junk calls.</li>
<li>Total your open estimates older than 14 days. Give one person the job of working them.</li>
<li>Count active memberships and last year's renewal rate.</li>
<li>Check how many days out you were booked in your last peak, and what happened to calls when the office was full.</li>
<li>Tie last quarter's marketing spend to booked jobs and revenue by source.</li>
<li>Write down every decision only you can make. Hand off two of them.</li>
<li>Pick one lever for the next 90 days, and one number that proves it worked.</li>
</ol>

<h2>Where TableTurnerr fits</h2>
<p>TableTurnerr is a small, owner-run marketing company. We started working with home-service businesses in June 2026, and the founders take the strategy calls themselves. For a shop past the owner-operator stage, the closest fit is {{PRICE:topFull}}. Ad spend is billed separately. It covers Google Ads, Local Services Ads and Meta ads, SEO and AI search, your website and CRM, 400 AI answering minutes, weekly audits of ads, rankings, calls, reviews and follow-ups, and three strategy calls a month, built on the same three levers above: more new customers, more repeat customers, bigger tickets. What it won't do: hire your techs, coach your CSRs on the floor, or fix your dispatch board. If your leak is operations, fix that first. See <a href="/pricing">pricing</a> for every package.</p>
`,
    faq: [
      ["Why do home service companies get stuck at $2 million?", "Around 10 to 15 trucks, the owner can no longer sell every job, answer every escalation and watch every estimate, and payroll grows before revenue. The plateau usually comes from one main leak: demand, booking rate, close rate, ticket size, retention, capacity or the owner as bottleneck."],
      ["How do I know if my plateau is a marketing problem?", "Pull 12 months of calls by source, booking rate, close rate, average ticket, memberships and days booked out. If calls are flat while booking and close rates hold and you have open capacity, it's demand, which marketing can fix. If you're booked weeks out or booking rate is falling, more leads won't help."],
      ["What is a good call booking rate for a home service company?", "ServiceTitan's 2022 data showed shops with 25 or more techs averaging 59% and shops under 5 techs averaging 24%. Service Fusion calls 50% to 70% average and 70% or more high performing. Measure it against real job opportunities, not every call."],
      ["Should I add more trucks to grow past $3 million?", "Only if you're turning away calls or booked out for long stretches in season. If techs have open hours, a new truck adds payroll before it adds revenue. Fix booking and close rates first, then add trucks when capacity is the limit."],
      ["How much should a $3 million HVAC or plumbing company spend on marketing?", "Agency sources disagree. Hook Agency says 5% to 7% of revenue for most home service companies, and WebFX says 10% to 20%. Whatever you spend, judge it by cost per booked job and revenue by channel."],
    ],
  },
  {
    slug: "marketing-manager-vs-agency-home-services",
    path: "/guides/marketing-manager-vs-agency-home-services",
    title: "Marketing Manager vs Agency for Home Services: Real Costs",
    description: "In-house marketing manager, coordinator, fractional CMO or agency? Loaded costs, what each can and can't do, and a pick for 5, 15 and 30 tech shops.",
    h1: "Marketing manager vs agency: who should run marketing for a home service company?",
    lede: "For most home service companies under about $4M to $5M in revenue, a full-time marketing manager costs close to the whole sensible marketing budget, so an agency, or a coordinator plus an agency, usually wins. Past that, with heavy ad spend and several trades or locations, an in-house manager who directs specialists starts to pay off. Here are the loaded costs (checked December 2026), what each option can and can't do, and a recommendation at 5, 15 and 30 techs.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want an in-house marketing team without the payroll?",
    content: `
<div class="callout"><p><strong>Short version:</strong> A marketing coordinator runs about $5,700 to $7,900 a month loaded. A marketing manager runs about $9,400 to $19,900 a month loaded. A fractional CMO adds strategy for about $4,000 to $7,000 a month but doesn't do the work. An agency brings specialists but needs someone in-house to hold it accountable. Under about 20 techs, an agency (with one internal owner of the numbers) is usually the better buy. With 20+ techs, heavy spend and several locations or trades, a full-time manager directing specialists makes sense.</p></div>

<h2>The six ways to staff marketing</h2>
<ul>
<li><strong>Owner does it.</strong> Free in cash, expensive in hours. Works until about the point you stop being on calls.</li>
<li><strong>Marketing coordinator.</strong> An entry-to-mid level hire who runs the calendar: review cards, photos, social posts, events, recruiting ads, vendor follow-up.</li>
<li><strong>Marketing manager.</strong> Owns the budget and the numbers, directs vendors, may run some channels hands-on.</li>
<li><strong>Fractional CMO.</strong> A senior strategist for a few hours a week. Sets the plan; someone else executes.</li>
<li><strong>Agency or agencies.</strong> A team of specialists on retainer. Quality varies more than price.</li>
<li><strong>Hybrid.</strong> An in-house coordinator or manager plus one or more agencies. A common setup past 20 techs.</li>
</ul>

<h2>What each option really costs</h2>
<p>Salary isn't cost. Per ${BLS_ECEC()} for June 2026, wages were 70% of what private employers spent on compensation and benefits were 30%. So total cost runs about 1.43 times salary on average. Your multiplier may be lower if you offer lean benefits, but payroll tax and workers' comp alone add a real chunk. Then add hiring: ${HOOK_HIRE()} cites estimates that hiring can cost up to 30% of a first-year salary, and SHRM's average cost per hire of about $4,700. Ad spend is extra in every row.</p>
<table>
<thead><tr><th>Option</th><th>Pay data</th><th>Loaded cost per month</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Owner does it</td><td>$0 cash</td><td>About $5,200 of your time, if you spend 8 hours a week and value your hour at $150 (an assumption)</td><td>The real cost is the jobs you didn't sell</td></tr>
<tr><td>Marketing coordinator</td><td>About $48,000 (Zippia) to about $66,000 median total pay (Glassdoor), per ${COURSERA()}</td><td>About $5,700 to $7,900</td><td>Plus tools; still needs an agency or specialist for ads</td></tr>
<tr><td>Marketing manager</td><td>Between the ${BLS_SPEC()} median for marketing specialists ($78,760) and the ${BLS_MGR()} median for marketing managers ($166,790), May 2025</td><td>About $9,400 to $19,900</td><td>The BLS manager median covers every industry, big corporate brands included. Check local job posts for your market</td></tr>
<tr><td>Fractional CMO</td><td>$4,000 to $7,000 a month for advisory work at about 10 hours a week, per ${MH_CMO()}</td><td>$4,000 to $7,000</td><td>MarketerHire's numbers are aimed at startups. Execution costs extra</td></tr>
<tr><td>Agency</td><td>LSA-only management runs $750 to $2,500 a month or 10% to 25% of spend, per ${PIPELINE_LSA()}</td><td>Varies with scope: see <a href="/guides/home-service-marketing-agency-cost">what a home service marketing agency costs</a></td><td>No hiring cost, no benefits, can be cancelled</td></tr>
<tr><td>Hybrid</td><td>Coordinator plus agency</td><td>About $5,700 to $7,900 plus agency fees</td><td>Splits on-site work from specialist work</td></tr>
</tbody>
</table>
<p>The loaded figures are salary times 1.43, divided by 12. Prices and pay data checked December 2026.</p>

<h2>What one person can and can't do</h2>
<p>The honest problem with a single hire: Google Ads, Local Services Ads, SEO, web development, CRM automation, review operations and creative are separate skills. A strong manager is expert in two or three and manages the rest. That's fine when they have budget for specialists. It's a problem when you expect one $70,000 hire to be all seven.</p>
<table>
<thead><tr><th>Work</th><th>Coordinator</th><th>Manager</th><th>Fractional CMO</th><th>Agency</th></tr></thead>
<tbody>
<tr><td>Google Ads and LSA management</td><td>Rarely</td><td>Sometimes hands-on, usually directs</td><td>Sets targets</td><td>Yes, if it's a specialty</td></tr>
<tr><td>SEO and website</td><td>Basic edits</td><td>Directs</td><td>Sets priorities</td><td>Yes</td></tr>
<tr><td>CRM automations and follow-up</td><td>Runs campaigns</td><td>Designs, may build</td><td>No</td><td>Depends on agency</td></tr>
<tr><td>Reviews, photos, on-site content</td><td>Yes, daily</td><td>Yes</td><td>No</td><td>Remote only</td></tr>
<tr><td>Events, trucks, community, recruiting</td><td>Yes</td><td>Yes</td><td>Plans it</td><td>Rarely</td></tr>
<tr><td>Owns the numbers and the budget</td><td>No</td><td>Yes</td><td>Advises</td><td>Reports, shouldn't own</td></tr>
<tr><td>Works with CSRs and techs face to face</td><td>Yes</td><td>Yes</td><td>Occasionally</td><td>No</td></tr>
</tbody>
</table>

<h2>Turnover and who owns the accounts</h2>
<p>Every option carries one big risk: when the person or the agency leaves, the logins, campaign history and know-how leave too. The defense is the same either way. The company owns every account, and people get user access:</p>
<ul>
<li>Google Ads and Local Services Ads in an account your company created, with admin access for you.</li>
<li>Google Business Profile with you as primary owner and the marketer or agency as a manager, using ${GBP_USERS()}.</li>
<li>Google Analytics, Search Console, Meta Business Manager and your domain registrar in the company's name.</li>
<li>Call tracking numbers you can keep or port when you leave.</li>
</ul>
<p>An in-house hire who quits takes their knowledge with them, and you'll spend months hiring and training again. An agency that churns staff puts a junior on your account. Plan for both. If you're already stuck with an agency holding your accounts, see <a href="/guides/how-to-leave-your-marketing-agency">how to leave your marketing agency</a>.</p>

<h2>Worked example at 5, 15 and 30 techs</h2>
<p>Assumptions: about $200K of revenue per tech per year, and a total marketing budget (people, fees and ad spend) of 5% to 7% of revenue, which is ${HOOK_BUDGET()}'s range for most home service companies. Agencies quote higher too: see <a href="/guides/home-service-marketing-budget-by-revenue">marketing budget by revenue</a>.</p>
<table>
<thead><tr><th></th><th>5 techs (about $1M)</th><th>15 techs (about $3M)</th><th>30 techs (about $6M)</th></tr></thead>
<tbody>
<tr><td>Total budget at 5% to 7%</td><td>$4,200 to $5,800 a month</td><td>$12,500 to $17,500 a month</td><td>$25,000 to $35,000 a month</td></tr>
<tr><td>Loaded manager ($9,400 to $19,900)</td><td>More than the whole budget</td><td>Most or all of the budget, little left for ads</td><td>Affordable, with room for spend and specialists</td></tr>
<tr><td>Loaded coordinator ($5,700 to $7,900)</td><td>About the whole budget</td><td>Possible alongside an agency, tight</td><td>Easy to add under a manager</td></tr>
<tr><td>Best fit</td><td>Owner plus one done-for-you agency; office manager handles review cards and photos</td><td>Agency, with the GM or office manager owning the numbers; add a coordinator if there's lots of local, on-site work</td><td>In-house manager owning the KPIs, plus a full-service agency or channel specialists</td></tr>
</tbody>
</table>
<p>The pattern: a full-time manager makes sense once their loaded cost is a modest slice of the budget, not most of it. Below that point, paying a manager means starving the ads they're supposed to run.</p>

<h2>Our recommendation by size</h2>
<ul>
<li><strong>Under about 8 techs:</strong> one done-for-you partner covering reviews, the Google profile, the website, follow-up and, if you run them, ads. Someone in the office owns review cards and photos.</li>
<li><strong>8 to 20 techs:</strong> an agency, plus one internal person who owns the scorecard: cost per booked job, booking rate and revenue by source. That can be the GM or office manager for a few hours a week. A fractional CMO makes sense here if you already juggle three or more vendors and nobody directs them.</li>
<li><strong>20+ techs, heavy spend, several locations or trades:</strong> a full-time marketing manager is the right call. Their job is to own the numbers and direct specialists, not to build every campaign. This is also when in-house creative, recruiting marketing and community work start to matter.</li>
<li><strong>Any size, if your marketing is mostly on-site:</strong> daily job photos, video, home shows and tech recruiting need someone in the building. A coordinator earns their pay here even at 10 techs.</li>
</ul>

<h2>Signs you've outgrown an agency-only setup</h2>
<p>An agency with nobody inside directing it works for a while. These are the signs it's time to add an in-house person, starting with a coordinator or a part-time owner of the scorecard:</p>
<ul>
<li><strong>You pay three or more marketing vendors</strong> and none of them talks to the others. Each one reports its own wins, and the totals add up to more jobs than you ran.</li>
<li><strong>Nobody can answer "what did a booked job cost last month?"</strong> within a day. That number should live with someone on your payroll, not only in a vendor's slide deck.</li>
<li><strong>Your techs and CSRs never hear from marketing.</strong> Review asks, job photos, membership offers and seasonal pushes all happen in the field and on the phone. Someone has to carry them from the plan to the people.</li>
<li><strong>Recruiting is now a marketing job.</strong> When hiring techs is the real limit on growth, job ads, careers pages and referral pushes need the same attention as customer ads.</li>
<li><strong>You're adding a location or a trade.</strong> Each one brings its own Google profile, budget split and reporting. That's where coordination time grows fastest.</li>
</ul>
<p>The opposite sign matters too. If your agency already reports in booked jobs, the accounts are yours and results hold, a new hire to "manage" it may add cost without adding jobs.</p>

<h2>Questions to ask before you hire either</h2>
<ul>
<li>Who will own cost per booked job, and how will they get booked-job data out of our software?</li>
<li>Which of these channels have you personally run for a home service company: Google Ads, LSA, SEO, CRM automation?</li>
<li>Whose name are the accounts in, and what happens to them if we part ways?</li>
<li>What does a monthly report look like? Ask for a redacted sample.</li>
<li>What will you need from our CSRs and techs each week?</li>
</ul>

<h2>What to do this week</h2>
<ol>
<li>Total last year's marketing cost: people, fees, tools and ad spend. Divide by revenue.</li>
<li>Price the options in the table above against that number.</li>
<li>Check who owns each account today. Move anything in someone else's name.</li>
<li>Decide who in the building owns the marketing scorecard, even if it's two hours a week.</li>
<li>Read the agency audit in <a href="/guides/is-my-marketing-agency-working">is my marketing agency working</a> before you replace anyone.</li>
<li>If revenue is flat and you're not sure marketing is the leak, start with <a href="/guides/home-service-business-stuck-at-2-million">why home service businesses stall at $2 million</a>.</li>
</ol>

<h2>Where TableTurnerr fits</h2>
<p>TableTurnerr built its top package to sit in the middle of this decision. It's {{PRICE:topFull}}. Ad spend is billed separately. You get Google Ads, Local Services Ads and Meta ads, aggressive SEO and AI search, your website and CRM, 400 AI answering minutes, weekly audits of ads, rankings, calls, reviews and follow-ups, and three strategy calls a month with the founders. That's less than the loaded cost of a marketing manager at the low end of the BLS range above, with more specialties covered. Be clear about the limits: we're a small, owner-run team, we started serving home services in June 2026, and we're not on site. We won't shoot daily video at your shop or run your home show booth. We work well alongside an in-house coordinator who handles the on-site work. Compare it with the other packages on our <a href="/pricing">pricing page</a>.</p>
`,
    faq: [
      ["Should I hire an in-house marketing manager or an agency for my HVAC company?", "Under about 20 techs, an agency plus one internal person who owns the numbers is usually the better buy, because a loaded manager costs most of a typical budget. With 20 or more techs, heavy ad spend and several locations or trades, a full-time manager directing specialists makes sense."],
      ["How much does an in-house marketing manager really cost?", "Using BLS medians from May 2025 ($78,760 for marketing specialists, $166,790 for marketing managers) and BLS data showing benefits are about 30% of total compensation, a manager runs roughly $9,400 to $19,900 a month loaded, before tools, hiring costs and ad spend."],
      ["What does a marketing coordinator do for a plumbing or HVAC company?", "A coordinator runs the day-to-day: review cards, job photos, social posts, events, recruiting ads and vendor follow-up. They rarely manage Google Ads or SEO well on their own, so most shops pair a coordinator with an agency."],
      ["Is a fractional CMO worth it for a home service company?", "It can be if you juggle several vendors and nobody directs them. MarketerHire puts advisory work at $4,000 to $7,000 a month for about 10 hours a week. A fractional CMO sets strategy but doesn't execute, so you still pay for the work."],
      ["Who should own my Google Ads and Google Business Profile accounts?", "Your company, always. Create the accounts in the company's name, keep yourself as primary owner or admin, and give your marketer or agency user access. That way nothing leaves when they do."],
    ],
  },
  {
    slug: "is-my-marketing-agency-working",
    path: "/guides/is-my-marketing-agency-working",
    title: "Is My Marketing Agency Working? A 60-Minute Owner Audit",
    description: "How to tell if your marketing agency is working: check account ownership, cost per booked job by channel, call recordings, red flags and fair timelines.",
    h1: "How do I know if my marketing agency is working?",
    lede: "Your agency is working if you can tie what you pay it, plus ad spend, to booked jobs and revenue by channel, and cost per booked job holds or falls as you grow. Leads, clicks and rankings don't answer the question on their own. Here's a 30 to 60 minute audit you can run this week: who owns the accounts, what each channel costs per booked job, whether the problem is lead quality or your own booking, and what to fix before you fire anyone.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want marketing that reports in booked jobs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Check five things. You own every account. Each channel has a cost per booked job, not just cost per lead. Call recordings show whether unbooked calls were junk or real jobs your team missed. The agency can show what it changed each month. The report matches your job software. If the first two fail, that's the agency. If the call recordings fail, it may be your CSRs.</p></div>

<h2>The audit at a glance</h2>
<table>
<thead><tr><th>Step</th><th>Time</th><th>What you need</th><th>What you're looking for</th></tr></thead>
<tbody>
<tr><td>1. Account ownership</td><td>10 min</td><td>Logins to each platform</td><td>Every account in your company's name, with you as admin or owner</td></tr>
<tr><td>2. Spend to booked jobs</td><td>20 min</td><td>Last 90 days of invoices, ad spend and your job software's lead source report</td><td>Cost per booked job and revenue by channel</td></tr>
<tr><td>3. Call recordings</td><td>15 min</td><td>20 to 30 recorded calls from paid channels</td><td>Junk leads vs good leads your team didn't book</td></tr>
<tr><td>4. Work log</td><td>10 min</td><td>Google Ads change history, profile posts, pages published</td><td>Real changes each month, not a frozen setup</td></tr>
<tr><td>5. Report check</td><td>5 min</td><td>Their last monthly report</td><td>Booked jobs and revenue, not only impressions and clicks</td></tr>
</tbody>
</table>

<h2>Step 1: Check who owns the accounts</h2>
<p>Do this first, because it decides how hard any change will be. Log in yourself, not through the agency's dashboard.</p>
<ul>
<li><strong>Google Ads and Local Services Ads:</strong> the account belongs to your company and you have admin access. The agency links in through its own manager account.</li>
<li><strong>Google Business Profile:</strong> you are the primary owner and the agency is a manager. Per ${GBP_USERS()}, managers can't add or remove users or delete the profile, which is the right level for an outside vendor.</li>
<li><strong>Google Analytics and Search Console:</strong> you're an admin.</li>
<li><strong>Website and domain:</strong> the domain is registered to your company. Know where the site is hosted and whether you can take it with you.</li>
<li><strong>Call tracking numbers:</strong> ask who owns them and whether they can be ported. Those numbers are printed on trucks and listings.</li>
<li><strong>Meta and CRM:</strong> your Business Manager, your ad account, your customer list export.</li>
</ul>
<p>If any of these live in the agency's name, that's not proof of bad intent, but fix it now while the relationship is friendly. Here's <a href="/guides/how-to-leave-your-marketing-agency">how to leave a marketing agency</a> cleanly if it comes to that.</p>

<h2>Step 2: Tie spend to booked jobs, by channel</h2>
<p>Cost per lead tells you what a phone ringing costs. Cost per booked job tells you what a job on the board costs. Only the second one pays bills. The formula: ad spend plus the agency fee for that channel, divided by booked jobs from that channel. Pull booked jobs from your own software's lead source field, not from the agency's report. If your CSRs don't fill in lead source, start there: <a href="/guides/how-to-track-lead-sources">how to track lead sources</a>. Separate tracking numbers per channel make it much easier: see <a href="/guides/call-tracking-for-contractors">call tracking for contractors</a>.</p>
<p>Here's a worked month for a 15-tech shop. All numbers are assumptions to show the math.</p>
<table>
<thead><tr><th>Channel</th><th>Spend plus fee</th><th>Leads (agency report)</th><th>Booked jobs (your software)</th><th>Cost per lead</th><th>Cost per booked job</th><th>Revenue</th></tr></thead>
<tbody>
<tr><td>Local Services Ads</td><td>$7,000</td><td>140</td><td>70</td><td>$50</td><td>$100</td><td>$35,000</td></tr>
<tr><td>Google Ads</td><td>$9,500</td><td>190</td><td>50</td><td>$50</td><td>$190</td><td>$30,000</td></tr>
<tr><td>SEO and Google profile</td><td>$2,500</td><td>50</td><td>25</td><td>$50</td><td>$100</td><td>$15,000</td></tr>
<tr><td>Meta ads</td><td>$2,500</td><td>100</td><td>10</td><td>$25</td><td>$250</td><td>$4,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$21,500</strong></td><td><strong>480</strong></td><td><strong>155</strong></td><td><strong>about $45</strong></td><td><strong>about $139</strong></td><td><strong>$84,000</strong></td></tr>
</tbody>
</table>
<p>Look what cost per lead hides. Three channels cost $50 a lead, but Google Ads costs nearly twice as much per booked job. Meta has the cheapest leads and the most expensive jobs. An agency reporting "480 leads at $45" is telling the truth and still missing the point. For what a lead should cost by channel, see <a href="/guides/cost-per-lead-for-contractors">cost per lead for contractors</a>.</p>

<h3>What this looks like at 5, 15 and 30 techs</h3>
<table>
<thead><tr><th>Size</th><th>What to check first</th><th>Common gap</th></tr></thead>
<tbody>
<tr><td>5 techs</td><td>Account ownership and whether any tracking exists</td><td>One agency does everything, there's no lead source on jobs, and the report is the only data you have</td></tr>
<tr><td>15 techs</td><td>Double counting across vendors, and booking rate by CSR</td><td>Two or three vendors each claim the same job; unbooked calls get blamed on lead quality</td></tr>
<tr><td>30 techs</td><td>Branded vs non-branded search, and cost per booked job by market</td><td>People who already know your name get counted as new leads from ads; outer markets cost far more per job than the core</td></tr>
</tbody>
</table>

<h2>Step 3: Listen to the calls</h2>
<p>Owners often skip this step, and it's the one that settles arguments. Pull 20 to 30 recorded calls from paid channels over the last two weeks and sort them into three piles:</p>
<ul>
<li><strong>Junk:</strong> spam, solicitors, out of your service area, a service you don't offer. This pile is the agency's problem: targeting, keywords, service area settings.</li>
<li><strong>Real job, not booked:</strong> no time offered, price given without value, long hold, caller sent to voicemail. This pile is yours.</li>
<li><strong>Booked.</strong></li>
</ul>
<p>If most unbooked calls were real jobs, firing the agency won't help. Your booking rate is the leak. ${ST_BOOKING()} showed shops with 25+ techs averaging a 59% booking rate, and ${SF_BOOKING()} treats 50% to 70% as average. See <a href="/guides/call-booking-rate">what a good call booking rate is</a> and our <a href="/guides/hvac-csr-phone-script">CSR phone script</a>. If calls ring out in busy hours, that's a coverage problem, not a marketing one: see <a href="/guides/call-overflow-home-services">how to handle call overflow</a>.</p>

<h2>Step 4: Check what was actually done</h2>
<p>Ask for a plain list of what changed last month. Then spot-check it. Google Ads keeps a change history showing every edit and who made it. Your Google profile shows posts, photos and replies with dates. Your site shows new pages. Some months really are maintenance, and that's fine if the results hold. Three months of no changes with flat or falling results is not maintenance.</p>

<h2>Red flags</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it matters</th><th>What to ask</th></tr></thead>
<tbody>
<tr><td>Accounts in the agency's name</td><td>You can't leave without starting over</td><td>"Transfer ownership to us this month."</td></tr>
<tr><td>Reports show clicks and leads, never booked jobs or revenue</td><td>Nobody is measuring what you pay for</td><td>"Use our lead source data and show cost per booked job."</td></tr>
<tr><td>Branded searches counted as new leads</td><td>Those customers were already calling you</td><td>"Split branded and non-branded search."</td></tr>
<tr><td>No call recordings or lead list you can check</td><td>You can't tell junk from real jobs</td><td>"Give us access to every recording and form fill."</td></tr>
<tr><td>Ad spend billed through the agency with no Google invoice</td><td>You can't see markup or real spend</td><td>"Show the invoices from Google and Meta."</td></tr>
<tr><td>Guaranteed rankings</td><td>${GOOGLE_SEO()} says no one can guarantee a #1 ranking</td><td>Walk away</td></tr>
<tr><td>Fake reviews or a "happy customers only" filter</td><td>${REVIEW_POLICY()} bans fake reviews and selective asking</td><td>Stop it today</td></tr>
<tr><td>Long contract with a fee to get your data out</td><td>Your own data is being used to keep you</td><td>"What exactly do we get if we leave?"</td></tr>
</tbody>
</table>

<h2>What a good monthly report shows</h2>
<ul>
<li>Spend by channel, with ad spend and agency fee shown separately.</li>
<li>Leads by channel, with recordings and form fills you can open.</li>
<li>Booked jobs and revenue by channel, matched to your job software.</li>
<li>Cost per booked job, this month vs the last three.</li>
<li>What changed and why, and what's planned next month.</li>
<li>Problems on your side, stated plainly, like "18 calls went to voicemail on Saturday."</li>
</ul>
<p>For an outside view on the same question from the trade press, ${ACHR()} has covered how HVAC contractors can tell if their marketing is working.</p>

<h2>Fair timelines: what to expect at 60 and 90 days</h2>
<table>
<thead><tr><th>Channel</th><th>First signal</th><th>Fair point to judge</th></tr></thead>
<tbody>
<tr><td>Google Ads</td><td>Calls within days of launch</td><td>Per ${GADS_LEARN()}, the Learning status never lasts more than 7 days, and you should judge over 2 conversion cycles or 2 weeks, whichever is longer. Judge cost per booked job at 60 days</td></tr>
<tr><td>Local Services Ads</td><td>Leads once you're verified and live</td><td>60 days, on booked jobs, after disputing bad leads. See <a href="/guides/local-services-ads-for-contractors">LSA for contractors</a></td></tr>
<tr><td>Google profile and reviews</td><td>Review count moves within weeks if every job gets asked</td><td>60 to 90 days for calls from the map</td></tr>
<tr><td>SEO and content</td><td>Pages published and indexed, impressions in Search Console</td><td>In our view, judge the work at 90 days and booked jobs over 6 months or more</td></tr>
<tr><td>Meta ads</td><td>Leads fast, often low intent</td><td>60 days, on booked jobs only</td></tr>
</tbody>
</table>

<h2>Fix or fire</h2>
<p><strong>Fix it</strong> when the accounts are yours, the reporting is honest, and the problem is specific: one channel with a high cost per booked job, a service area set too wide, landing pages that don't match the ads. Agree on a written plan with one number and a 30-day check-in. Make sure your side is clean too: lead source filled in on every job, CSRs booking.</p>
<p><strong>Fire them</strong> when they won't give you ownership or access, can't tie spend to booked jobs even after you hand them your job data, or skipped work you were paying for. Transfer the accounts first, then give notice. Before you hire a replacement, decide who in your building will own the scorecard: see <a href="/guides/marketing-manager-vs-agency-home-services">marketing manager vs agency</a>. And if flat growth is what sent you here, the agency may not be the main leak: <a href="/guides/home-service-business-stuck-at-2-million">why home service businesses stall at $2 million</a> walks through the full diagnosis.</p>

<h2>What to do this week</h2>
<ol>
<li>Log in to every account yourself. List what's in someone else's name.</li>
<li>Pull 90 days of spend, agency fees and booked jobs by lead source. Work out cost per booked job per channel.</li>
<li>Listen to 20 paid-channel calls and sort them into the three piles.</li>
<li>Ask the agency for last month's change list and spot-check two items.</li>
<li>Send the agency the "good monthly report" list above and ask for it next month.</li>
<li>Set a 30-day check-in with one number to hit.</li>
</ol>

<h2>Where TableTurnerr fits</h2>
<p>If you want this kind of checking done for you every week, the fit is {{PRICE:topFull}}. Ad spend is billed separately. It includes weekly audits of ads, rankings, calls, reviews and follow-ups, and the founders go through the numbers with you on three strategy calls a month. We're small and owner-run, and we've worked with home-service businesses since June 2026, so judge us by the same table above. Your Google Business Profile stays yours: you own it, we manage it. If you leave, you can buy your website for a one-time fee, while our CRM and automations stay with us, so ask us about that up front. Not ready for an agency change? Start with the free <a href="/free-google-maps-audit">Google Maps audit</a> for your Google profile, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How do I know if my marketing agency is working?", "Tie what you pay the agency, plus ad spend, to booked jobs and revenue by channel using your own job software's lead source data. If cost per booked job holds or falls as you grow, it's working. Leads and clicks alone don't tell you."],
      ["What's the difference between cost per lead and cost per booked job?", "Cost per lead divides spend by calls and forms. Cost per booked job divides spend by jobs that actually got scheduled. Two channels with the same cost per lead can differ a lot per booked job, so judge by the second number."],
      ["My agency's report doesn't match my jobs. What should I do?", "Ask the agency to use your job software's lead source data, split branded from non-branded search, and give you every call recording. If vendors claim the same jobs, use separate tracking numbers per channel and let your software be the record."],
      ["How long should I give a new marketing agency?", "Google Ads and LSA should show booked jobs within 60 days. Google says not to judge Smart Bidding until 2 conversion cycles or 2 weeks have passed. SEO is slower: judge the work at 90 days and booked jobs over 6 months or more."],
      ["Could the problem be my CSRs instead of the agency?", "Yes. Listen to 20 to 30 recorded calls from paid channels. If most unbooked calls were real jobs where no time was offered or the caller hit voicemail, your booking rate is the leak, and a new agency won't fix it."],
    ],
  },
];
