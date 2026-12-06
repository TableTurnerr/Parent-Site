// "Growing your company" guides, batch 2 (added 2026-12-06). Audience: owners, GMs and ops managers of home-service
// companies with 5 to 40 technicians who have CSRs, a dispatcher and often comfort advisors, and who think in operator
// KPIs. Pillar: /guides/home-service-business-stuck-at-2-million (each guide links to it once).
//
// Queries and intent:
// 1. call-booking-rate: "what is a good call booking rate", "csr booking rate hvac", "booking rate benchmark plumbing",
//    "how to calculate booking rate", "how to improve call booking rate". Intent: a KPI report shows a booking rate and
//    the owner wants to know if it's good, whether it's calculated right, and what moving it is worth. Gap: page 1 is
//    vendor blogs that quote one benchmark each without saying their denominators differ, so the numbers can't be
//    compared, and none does the revenue math by crew size.
// 2. call-overflow-home-services: "call overflow hvac peak season", "too many calls csr can't answer", "overflow
//    answering service for contractors", "hire csr vs answering service vs ai". Intent: a 10 to 40 tech shop whose CSR
//    team drowns on the first heat wave, freeze or storm. Gap: results are answering-service sales pages; none compares
//    hiring, temps, live service and AI side by side with peak-month cost math.
// 3. unsold-estimates-follow-up: "unsold estimates follow up", "open estimates report servicetitan", "how to follow up
//    on unsold hvac estimates", "comfort advisor follow up process", "estimate close rate". Intent: a shop with comfort
//    advisors and a pile of open replacement estimates. Gap: our existing /guides/how-to-follow-up-on-an-estimate is the
//    small-shop version; this one covers ownership, an age-bucket report and a 90-day cadence for a sales team.
//
// Sources read 2026-12-06: ServiceTitan "data-call-booking-rates" blog (June 2022 data, 3,000+ ServiceTitan shops,
// published Oct 25 2022: 42% overall; plumbing 43%, electrical 41%, HVAC 38%, garage door and water treatment 31%;
// 25+ techs 59%, under 5 techs 24%; peak vs after 6 p.m. 61%/21% large and 26%/9% small; 5 points worth about $100K
// for 5 to 14 techs); ServiceTitan help "Dashboard call metrics" (call lead = incoming call of 60+ seconds or marked
// Is Lead; inbound call booking rate = % of call leads booked); Service Fusion booking-rate blog (40-50% needs
// improvement, 50-70% average, 70%+ high performing; inquiries-based example 120/200 = 60%); ServiceTitan Bonney
// Plumbing case study (35% to 41%, vendor case study, per brief research). Live answering per-minute ranges come from
// our own /guides/answering-service-cost (PATLive, Ruby, Smith.ai pricing pages checked Nov 30 and Dec 3 2026);
// the overflow cost table uses a clearly labeled assumed range, not a quote. Jobber quote follow-ups on Connect and up
// per getjobber.com/pricing (read 2026-12-01 for guidesSw5.mjs).
//
// Rules followed: all worked examples use stated assumptions and are not TableTurnerr results; no invented stats,
// clients or testimonials; rebates and tax credits mentioned only in general terms; TableTurnerr prices only via
// {{PRICE:<key>}} tokens; no em or en dashes.
const DATE = "2026-12-06";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const ST_DATA = (t = "ServiceTitan's 2022 booking-rate data") => A("https://www.servicetitan.com/blog/data-call-booking-rates", t);
const ST_HELP = (t = "ServiceTitan's help page on dashboard call metrics") => A("https://help.servicetitan.com/docs/dashboard-call-metrics", t);
const SF_BR = (t = "Service Fusion") => A("https://www.servicefusion.com/blog/what-a-good-booking-rate-in-the-contractor-service-industry", t);
const BONNEY = (t = "a ServiceTitan case study") => A("https://www.servicetitan.com/blog/success-story-bonney-plumbing-contact-center-pro", t);
const JOBBER_P = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);


export const guidesScale2 = [
  {
    slug: "call-booking-rate",
    path: "/guides/call-booking-rate",
    title: "What Is a Good Call Booking Rate? Benchmarks and Math",
    description: "How to calculate call booking rate, 2022 benchmarks by trade and shop size, what 5 to 10 points is worth at 6, 15 and 30 techs, and how to fix it.",
    h1: "What is a good call booking rate for a home-service company?",
    lede: "A good call booking rate is 70% or higher of real opportunity calls, and ServiceTitan's booking-rate article mentions a top shop at about 77%. ServiceTitan's 2022 data put the average across its customers at 42%, with 25+ tech shops at 59% and shops under 5 techs at 24%. Before you compare yourself to any benchmark, check your denominator: the same month can read 35% or 75% depending on which calls you count.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want every overflow and after-hours call answered and booked?",
    content: `
<div class="callout"><p><strong>Short version:</strong> booking rate = booked jobs divided by opportunity calls. Opportunity calls are new-work calls from people who could book: not existing-job calls, vendors, spam or wrong numbers. Published benchmarks run from about 40% to 70%+, but they count calls differently, so track your own trend by CSR, hour and lead source. Each point is worth real money: at 15 techs and 1,000 opportunity calls a month, 5 points at a $400 average ticket is about $20,000 a month. The fixes are boring and they work: listen to 10 unbooked calls a week, offer two time slots, cover overflow and after hours, and call back every unbooked caller within 5 minutes.</p></div>

<h2>How to calculate call booking rate</h2>
<p>The formula is simple:</p>
<p><strong>Booking rate = jobs booked from calls ÷ opportunity calls × 100</strong></p>
<p>If 640 opportunity calls came in last month and 352 turned into a booked job, your booking rate is 55%. The hard part is the bottom number. Three common versions:</p>
<table>
<thead><tr><th>Denominator</th><th>What it counts</th><th>What it hides</th></tr></thead>
<tbody>
<tr><td>All inbound calls</td><td>Every ring, including existing customers checking on a tech, vendors, spam, wrong numbers</td><td>Makes a good team look bad. Your rate swings with how many "where's my tech" calls you get.</td></tr>
<tr><td>Answered calls</td><td>Only calls a person picked up</td><td>Makes a bad phone setup look good. Missed and abandoned calls vanish from the math, and that's often where the money is.</td></tr>
<tr><td>Opportunity calls (use this)</td><td>New-work calls from callers who could book, answered or not</td><td>Needs someone to classify calls. Without that, the number drifts.</td></tr>
</tbody>
</table>
<p>Leave these out of the denominator: calls about an existing job or invoice, reschedules, vendors and suppliers, job applicants, spam and robocalls, wrong numbers, and calls for services you don't offer or areas you don't cover. Keep these in: missed calls and abandoned calls from new callers, price shoppers, and after-hours calls. If you leave missed calls out, you are grading the CSR on the calls that reached them and ignoring the ones that didn't.</p>
<p>Track two numbers side by side: <strong>CSR booking rate</strong> (booked ÷ answered opportunity calls, which coaches the person) and <strong>company booking rate</strong> (booked ÷ all opportunity calls, including missed and abandoned, which tells you what the phones cost you).</p>

<h2>What is a good call booking rate? Benchmarks</h2>
<table>
<thead><tr><th>Source</th><th>What it says</th><th>Data and date</th></tr></thead>
<tbody>
<tr><td>${ST_DATA()}</td><td>42% average. Plumbing 43%, electrical 41%, HVAC 38%, garage door and water treatment 31%.</td><td>June 2022, 3,000+ ServiceTitan shops in the US and Canada</td></tr>
<tr><td>Same ServiceTitan data, by size</td><td>25+ techs 59%. Fewer than 5 techs 24%. Rates fall as shops get smaller.</td><td>June 2022</td></tr>
<tr><td>Same ServiceTitan data, by hour</td><td>Large shops 61% at the morning peak, 21% after 6 p.m. Small shops 26% at peak, 9% after 6 p.m.</td><td>June 2022</td></tr>
<tr><td>${SF_BR("Service Fusion's booking-rate guide")}</td><td>40% to 50% needs improvement, 50% to 70% average, 70%+ high performing</td><td>Tiers from a vendor blog, counted against inquiries</td></tr>
</tbody>
</table>
<p>Treat all of this as vendor data and directional. ServiceTitan's averages count any incoming call of 60 seconds or more as a lead unless it's classified otherwise (per ${ST_HELP()}), which pulls the number down if CSRs don't classify calls. Service Fusion's tiers count inquiries. So a 45% on one scale and a 60% on the other can be the same shop.</p>
<p>The useful read: if your opportunity-call booking rate is under 50%, you have a process problem. 60% to 70% is solid. Above 75% on cleanly classified calls is excellent. ServiceTitan's article mentions a top shop at about 77%. The size gap matters too: larger shops book better mostly because they have dedicated CSRs, longer hours and someone watching the number, not because their callers are different.</p>

<h2>How to measure booking rate in your system</h2>
<h3>ServiceTitan</h3>
<p>The Call Metrics tile on the dashboard charts inbound call booking rate and lists unbooked and abandoned calls with the CSR who answered. A "call lead" is an incoming call of at least 60 seconds or one marked as a lead. That means the number is only as good as your classification. Make CSRs set a call reason on every call, review unclassified calls weekly, and check whether your account shows the newer bookable rate and booking rate split, since ServiceTitan has changed how it reports this across versions.</p>
<h3>Housecall Pro and Jobber</h3>
<p>Check what your plan's phone or call reporting shows. If it doesn't tie each call to a job, build the number yourself: pull the count of opportunity calls from your phone system or call tracking, and the count of new jobs booked from phone calls from your job software, by week. A shared sheet with one row per week and one column per CSR is enough.</p>
<h3>Call tracking</h3>
<p>Call tracking numbers by source (Google Ads, LSA, Google Business Profile, website, trucks, mailers) give you booking rate by source, which tells you whether a channel sends bookable calls or tire kickers. See our guides on <a href="/guides/call-tracking-for-contractors">call tracking for contractors</a> and <a href="/guides/how-to-track-lead-sources">tracking lead sources</a>.</p>
<p>Whatever system you use, review the same cuts every week: by CSR, by hour of day, by day of week, and by lead source. The hour view usually shows the leak: lunch, 4 to 6 p.m., and after hours.</p>

<h2>What 5 to 10 points is worth at 6, 15 and 30 techs</h2>
<p>A worked example, not a result. Assumptions: an average service ticket of $400, first visit only (no replacements, no memberships), and opportunity calls of 400 a month at 6 techs, 1,000 at 15 techs and 2,000 at 30 techs. Swap in your own numbers.</p>
<table>
<thead><tr><th>Shop</th><th>Opportunity calls / month</th><th>+5 points</th><th>+10 points</th></tr></thead>
<tbody>
<tr><td>6 techs</td><td>400</td><td>20 more jobs, $8,000/mo, about $96,000/yr</td><td>40 more jobs, $16,000/mo, about $192,000/yr</td></tr>
<tr><td>15 techs</td><td>1,000</td><td>50 more jobs, $20,000/mo, about $240,000/yr</td><td>100 more jobs, $40,000/mo, about $480,000/yr</td></tr>
<tr><td>30 techs</td><td>2,000</td><td>100 more jobs, $40,000/mo, about $480,000/yr</td><td>200 more jobs, $80,000/mo, about $960,000/yr</td></tr>
</tbody>
</table>
<p>That's in line with ServiceTitan's own estimate that 5 points is worth about $100,000 a year for a 5 to 14 tech shop. Two more effects make it bigger. Some of those service calls turn into replacement estimates and memberships. And your cost per booked job drops without spending more: at $15,000 a month in marketing and 400 opportunity calls, a 45% booking rate is 180 jobs at about $83 each, and 55% is 220 jobs at about $68 each. Before you chase more calls, check capacity: 40 extra jobs a month at 6 techs is about 2 a working day, which most shops can fit, but at 30 techs 200 extra jobs may need another truck.</p>

<h2>Why calls don't book</h2>
<ul>
<li><strong>Nobody answered.</strong> Rings out, voicemail, or the caller hung up on hold. These callers usually call the next shop. Look at abandoned calls by hour.</li>
<li><strong>After hours.</strong> ServiceTitan's data shows booking rates fall to roughly a third of the morning peak after 6 p.m. Voicemail at 7 p.m. books almost nothing.</li>
<li><strong>Price shoppers.</strong> "How much to replace a water heater?" A CSR who quotes a number and hangs up loses the call. A CSR who explains the diagnostic or trip fee, what the tech checks and what the customer gets books more of them.</li>
<li><strong>No time offered.</strong> "We'll have someone call you" or "the schedule's full this week" without a specific slot. Callers book when they hear a time.</li>
<li><strong>The script, or no script.</strong> No name and address early, no question about the problem, no close. Or a script so rigid the caller feels processed.</li>
<li><strong>No follow-up on unbooked calls.</strong> The caller said "let me check with my wife" and nobody called back. This is the cheapest leak to fix.</li>
</ul>

<h2>How to improve call booking rate</h2>
<h3>1. Listen to 10 unbooked calls a week</h3>
<p>Pull the unbooked opportunity calls from last week, pick 10 at random, and listen with the CSR lead. Tag each one with a reason: no slot offered, price objection, transferred and lost, outside area, caller wasn't ready. After a month you'll know your top two reasons, and those are your training plan. ServiceTitan's article makes the same point: review recorded calls and hold one-on-ones with CSRs.</p>
<h3>2. Tighten the script</h3>
<p>Get name, number and address in the first minute, so a dropped call can still be called back. Ask what's going on, show you understand, then close with a time. Our <a href="/guides/hvac-csr-phone-script">HVAC CSR phone script</a> has word-for-word versions, including price-shopper and emergency calls.</p>
<h3>3. Offer two time slots</h3>
<p>"I can have a tech out tomorrow between 8 and 10, or Thursday between 1 and 3. Which works better?" A choice between two times books more than "when works for you?" It also keeps dispatch in control of the board.</p>
<h3>4. Cover overflow and after hours</h3>
<p>If abandoned calls spike at lunch, in the late afternoon or on the first hot week, the fix is routing, not coaching. Send calls to a second line after a set number of rings or when every CSR is busy, and cover nights and weekends. Our guide to <a href="/guides/call-overflow-home-services">handling call overflow</a> compares hiring, temps, live answering services and AI with peak-month cost math.</p>
<h3>5. Call back every unbooked caller within 5 minutes</h3>
<p>Make a callback list: every missed, abandoned or unbooked opportunity call goes on it automatically, and someone owns it. A text within a minute ("Sorry we missed you, this is Smith Heating, want us to call you back or book a time here?") plus a call within 5 minutes saves a share of those callers before they reach a competitor. See <a href="/guides/speed-to-lead-home-services">speed to lead for home services</a> for why the first few minutes matter most.</p>
<h3>6. Measure CSRs and reward the right thing</h3>
<p>Show each CSR their own booking rate weekly, on classified calls only, and reward improvement. Don't pay on raw bookings alone, or you'll get junk jobs booked to hit a number. In ${BONNEY()}, Bonney Plumbing moved from 35% to 41% on ServiceTitan's Contact Center Pro. It's vendor data, but it gives a useful sense of scale: a real gain is often a handful of points, not a jump from 40% to 80%.</p>

<h2>What to do this week</h2>
<ol>
<li>Write down your definition of an opportunity call and the exclusion list, and share it with CSRs.</li>
<li>Pull last month's opportunity calls and booked jobs, and work out both the CSR rate and the company rate.</li>
<li>Break it down by hour. Mark every hour under 40%.</li>
<li>Listen to 10 unbooked calls with your CSR lead and tag the reasons.</li>
<li>Start a callback list for missed and unbooked calls with one owner and a 5-minute target.</li>
<li>Decide who or what answers when every CSR is busy and after 6 p.m.</li>
</ol>
<p>Booking rate is one of the first numbers to fix when growth stalls. Our guide to <a href="/guides/home-service-business-stuck-at-2-million">why home-service companies get stuck around $2 million</a> covers the others.</p>

<h2>Where TableTurnerr fits</h2>
<p>We don't replace your CSRs. Your team should take the calls they can, and for many shops ServiceTitan's own contact center tools or a good CSR lead will move the number most. Where we help is the leak around them: AI answering that picks up overflow and after-hours calls, handles several calls at once, books or captures name, address and issue, and passes it to your team. Callers who won't talk to an AI get a missed-call text-back that holds a conversation and tries to book. AI answering on its own costs {{PRICE:ai}}. Call our demo line at {{DEMO}} to hear it on a real call, or see <a href="/services/ai-answering-service">how our AI answering service works</a>.</p>
`,
    faq: [
      ["What is a good call booking rate for HVAC?", "On cleanly classified opportunity calls, 60% to 70% is solid and 75% or more is excellent. ServiceTitan's June 2022 data put the HVAC average at 38%, but that counts more calls in the denominator, so compare your own trend first."],
      ["How do you calculate booking rate?", "Divide jobs booked from calls by opportunity calls and multiply by 100. Opportunity calls are new-work calls from callers who could book, including missed and abandoned ones, and exclude existing-job calls, vendors, spam and wrong numbers."],
      ["Should missed calls count in booking rate?", "Yes for the company booking rate, because missed callers were real opportunities. For coaching a CSR, also track a CSR booking rate on answered calls only, so they're graded on the calls that reached them."],
      ["Why is my ServiceTitan booking rate so low?", "Often it's classification. ServiceTitan counts an incoming call of 60 seconds or more as a lead unless it's marked otherwise, so existing-customer and vendor calls drag the rate down. Set call reasons on every call and review unclassified calls weekly."],
      ["What is the fastest way to raise booking rate?", "Call back every missed and unbooked caller within 5 minutes, and offer two specific time slots on every call. Then fix the hours where calls go unanswered, usually lunch, late afternoon and after hours."],
    ],
  },

  {
    slug: "call-overflow-home-services",
    path: "/guides/call-overflow-home-services",
    title: "Call Overflow for HVAC and Plumbing: Peak Season Options",
    description: "Handle call overflow when CSRs can't keep up: routing rules, hiring vs answering service vs AI, and peak-month cost math at 300 to 1,000 minutes.",
    h1: "How to handle call overflow in peak season when your CSRs can't keep up",
    lede: "To handle call overflow, route calls to a second answering layer after a set number of rings or when every CSR is busy, instead of letting them sit on hold or hit voicemail. That layer can be more CSRs, temps, a live answering service, AI answering or a text-back, and most 10 to 40 tech shops end up using two of them. Here's how each option compares, what a peak month costs, and what to set up before the first heat wave or freeze.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want overflow calls answered on the first hot day?",
    content: `
<div class="callout"><p><strong>Short version:</strong> peak season arrives faster than you can hire and train CSRs. Set an overflow rule (for example, after 4 rings or 20 seconds, or whenever every CSR is busy) and send those calls to a layer that can take several calls at once. Live answering services bill about $1.40 to $5 a minute (published prices we checked in November and December 2026). AI answering costs a fraction of that and books into your system. Whatever you pick, it has to capture name, address and issue, triage emergencies, follow your rules and hand off cleanly to your CSRs. Test it before the season, not during it.</p></div>

<h2>Signs you have an overflow problem, not a CSR problem</h2>
<p>Coaching fixes a CSR who answers and doesn't book. It doesn't fix a phone nobody can reach. You have an overflow problem if:</p>
<ul>
<li>Abandoned calls cluster in a few hours: Monday morning, lunch, 4 to 6 p.m., the first hot or freezing day.</li>
<li>Booking rate looks fine in the morning and drops in the afternoon, while the same CSRs are on shift.</li>
<li>Your dispatcher answers phones during peak and the board falls behind.</li>
<li>CSRs rush calls and skip the script because three more are ringing.</li>
<li>After-hours calls go to voicemail and get returned the next morning.</li>
</ul>
<p>The hour matters a lot. In ${ST_DATA()}, larger shops booked about 61% of calls at the morning peak and 21% after 6 p.m., and small shops 26% and 9%. The callers didn't get worse at 6 p.m. Coverage did.</p>

<h2>Queue vs overflow: know which one you have</h2>
<p>A <strong>queue</strong> holds callers until a CSR is free. Fine at 30 seconds. At 3 minutes, callers hang up and call the next shop on the map. An <strong>overflow</strong> rule routes the call somewhere else when your team can't get to it. Most phone systems and VoIP providers let you set this up. The common triggers:</p>
<table>
<thead><tr><th>Trigger</th><th>Example rule</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Rings or seconds</td><td>Route after 4 rings or 20 seconds unanswered</td><td>Small teams where CSRs also do dispatch</td></tr>
<tr><td>All agents busy</td><td>Route when every CSR is on a call</td><td>Teams of 3+ CSRs with a call center setup</td></tr>
<tr><td>Queue length or hold time</td><td>Route when 2 callers are waiting or hold passes 60 seconds</td><td>Storm days and heat waves</td></tr>
<tr><td>Time of day</td><td>Route everything after 6 p.m., weekends and holidays</td><td>After-hours coverage</td></tr>
<tr><td>Manual switch</td><td>Dispatcher flips overflow on for the day</td><td>Predictable spikes, like the first 95-degree week</td></tr>
</tbody>
</table>
<p>Start with rings plus time of day. Add the queue-length rule once you know your peak patterns. Your phone reports or ServiceTitan's abandoned call list will show the hours that need it.</p>

<h2>Your overflow options compared</h2>
<table>
<thead><tr><th>Option</th><th>Time to start</th><th>How you pay</th><th>Handles a spike of 10 calls at once?</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Hire and train more CSRs</td><td>Weeks to ramp. Peak may be over by the time they're good.</td><td>Wages and benefits year round</td><td>Only as many as you staffed</td><td>Steady growth you'll still have in the off-season</td></tr>
<tr><td>Temp or seasonal CSRs</td><td>1 to 3 weeks, plus training on your system and pricing</td><td>Hourly, during shifts only</td><td>One call each, during their shift</td><td>Long, predictable peaks</td></tr>
<tr><td>Cross-train office staff</td><td>Days, if they already know the business</td><td>No new cost, but their other work slips</td><td>A few calls</td><td>Short spikes and lunch coverage</td></tr>
<tr><td>Live answering service</td><td>Days to a couple of weeks</td><td>Per minute or per call, plan plus overage</td><td>Usually yes</td><td>Callers who want a person, emergency-heavy trades</td></tr>
<tr><td>AI answering</td><td>Days</td><td>Monthly plan plus per minute</td><td>Yes, several calls at once</td><td>Routine booking, overflow and after hours</td></tr>
<tr><td>Missed-call text-back</td><td>Same day</td><td>Usually included in your CRM or answering setup</td><td>Yes</td><td>A safety net behind any of the above</td></tr>
<tr><td>Callback queue</td><td>Same day</td><td>Staff time</td><td>Caller waits for a call</td><td>Non-urgent calls, if callbacks happen within minutes</td></tr>
</tbody>
</table>
<p>Hiring is the right long-term answer if your call volume has grown for good. It's the wrong answer for a peak that lasts six weeks. For per-minute and per-call pricing across live services, see our <a href="/guides/answering-service-cost">answering service cost guide</a>.</p>

<h2>What a peak month of overflow costs</h2>
<p>A worked example, not a quote. Assumptions: overflow minutes in your busiest month of about 300 at a 10-tech shop, 600 at 20 techs and 1,000 at 40 techs (calls your CSRs couldn't reach, at about 3 minutes each). For live answering we assume <strong>$1.50 to $2.50 a minute</strong>, inside the range we found on PATLive, Ruby and Smith.ai's pricing pages (details and dates in our <a href="/guides/answering-service-cost">answering service cost guide</a>). For a seasonal CSR we assume $22 an hour loaded, 40 hours a week. Swap in your own quotes.</p>
<table>
<thead><tr><th>Peak-month overflow</th><th>About how many calls</th><th>Live service (assumed $1.50 to $2.50/min)</th><th>Our AI answering on its own</th><th>One seasonal CSR (assumed)</th></tr></thead>
<tbody>
<tr><td>300 minutes (10 techs)</td><td>100</td><td>$450 to $750</td><td>{{PRICE:aiAt300}}</td><td>About $3,800, one call at a time, shift hours only</td></tr>
<tr><td>600 minutes (20 techs)</td><td>200</td><td>$900 to $1,500</td><td>{{PRICE:aiAt600}}</td><td>About $3,800, one call at a time, shift hours only</td></tr>
<tr><td>1,000 minutes (40 techs)</td><td>330</td><td>$1,500 to $2,500</td><td>{{PRICE:aiAt1000}}</td><td>About $3,800 each, and you'd need more than one</td></tr>
</tbody>
</table>
<p>Two things the table doesn't show. First, live plans often price extra minutes higher than plan minutes, and if you buy a big plan to cover July you may pay for it in October too. Ask whether you can change plans month to month. Second, the real comparison is against the jobs you lose. At a $400 average ticket, 100 overflow calls with even 40 booked is $16,000 of first-visit revenue. Our <a href="/guides/call-booking-rate">call booking rate guide</a> shows the same math at different crew sizes.</p>

<h2>How overflow looks at 10, 20 and 40 techs</h2>
<h3>10 techs: 1 or 2 CSRs who also dispatch</h3>
<p>Route after 4 rings or 20 seconds, plus everything after hours. One overflow layer that takes several calls at once, with a missed-call text-back behind it. The office manager owns the callback list and checks it at lunch and end of day.</p>
<h3>20 techs: 3 or 4 CSRs and a dispatcher</h3>
<p>Route when all CSRs are busy and after hours. Keep the dispatcher off the phones. Decide which calls the overflow layer books straight onto the board (tune-ups, routine repairs) and which it hands to a CSR (replacement inquiries, commercial, unhappy customers). One CSR owns overflow handoffs each shift.</p>
<h3>40 techs: a call center with a CSR lead</h3>
<p>Add a queue-length or hold-time rule, and use a manual switch for storm days. Many shops this size split overflow: a live service or on-call staff for emergencies, AI for routine booking and after hours. Plan staffing from last year's hourly call data, and treat overflow as the buffer, not the plan.</p>

<h2>What the overflow layer must do</h2>
<p>Whoever or whatever answers, hold it to the same standard as a CSR:</p>
<ul>
<li><strong>Book, or capture enough to book.</strong> Name, phone, service address, the problem, and the best time. If it can see your schedule, offer two slots. If it can't, promise a callback window and keep it.</li>
<li><strong>Triage emergencies.</strong> No heat with a baby in the house, a burst pipe, a gas smell, sparking panels. Your rules decide what gets escalated to the on-call tech right away and what waits for morning. Gas smells get the gas company and 911 instructions first.</li>
<li><strong>Follow your rules.</strong> Service area by ZIP, trip or diagnostic fee wording, what you don't do, membership priority, which jobs need a comfort advisor instead of a tech.</li>
<li><strong>Push into your system.</strong> A booked job or a lead in ServiceTitan, Housecall Pro, Jobber or your CRM, not an email someone has to retype. Typing it twice is where calls get lost.</li>
<li><strong>Hand off cleanly.</strong> CSRs see what was said, what was promised and what's still open, at the start of the next shift or right away for hot leads.</li>
<li><strong>Report.</strong> Calls handled, booked, escalated and abandoned, by day, so you can see whether it's working.</li>
</ul>

<h2>A fair note on AI answering</h2>
<p>AI answering isn't right for every caller. Some customers, often older ones, hang up the moment they hear a bot. Give them another path: a missed-call text-back that holds a conversation and tries to book, or a quick route to a person for emergencies. If most of your overflow is long, emotional emergency calls, or commercial accounts that expect a human, a live service may be the better fit for that slice. Many shops split it: AI for routine booking and after-hours capture, people for emergencies and big-ticket calls.</p>

<h2>Setup checklist before peak season</h2>
<ol>
<li>Pull last summer's or last winter's call data. Find the peak days and hours with the most abandoned calls.</li>
<li>Pick your overflow rule: rings or seconds, all-busy, queue length, after hours.</li>
<li>Write the rules sheet: service area ZIPs, emergency definitions, fee wording, what you don't do, who's on call.</li>
<li>Connect the overflow layer to your job software or CRM, so bookings and leads land where CSRs work.</li>
<li>Make at least 10 test calls: a routine tune-up, a price shopper, an out-of-area caller, an emergency, an angry customer, someone who won't talk to a bot. Our guide on <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service</a> has a full test script.</li>
<li>Agree on the handoff: who checks overflow bookings and when, and who calls back the hot leads.</li>
<li>Turn it on two weeks before the season, while volume is low, and fix what you find.</li>
<li>Review the overflow report weekly during peak.</li>
</ol>
<p>Missed peak-season calls are one of the quiet reasons shops plateau. Our guide to <a href="/guides/home-service-business-stuck-at-2-million">getting unstuck around $2 million</a> covers the rest.</p>

<h2>Where TableTurnerr fits</h2>
<p>Our AI answering picks up 24/7, takes several calls at once, follows your rules, books or captures the job, and passes it to your team. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and ServiceTitan connects through Zapier or Make. Callers who won't talk to an AI get a texting AI instead. AI answering on its own costs {{PRICE:ai}}. Call {{DEMO}} to hear the demo on your phone, then read <a href="/services/ai-answering-service">how our AI answering service works</a>. If a live service fits your callers better, use one: the checklist above works the same way.</p>
`,
    faq: [
      ["What is call overflow?", "Call overflow is a routing rule that sends calls to a second answering layer when your team can't pick up, for example after 4 rings, when every CSR is busy, or after hours. It's different from a queue, which keeps callers on hold until someone is free."],
      ["Should I hire more CSRs or use an answering service for peak season?", "Hire if your volume has grown for good and will still be there in the off-season. For a peak of a few weeks, hiring and training takes too long, so an answering service or AI answering usually covers the gap at lower cost."],
      ["How much does an overflow answering service cost?", "Live answering services we checked cost about $1.40 to $5 a minute in published plans, so at an assumed $1.50 to $2.50 a minute a 600-minute peak month runs $900 to $1,500. AI answering costs a fraction of that per minute."],
      ["Can AI answering handle emergency calls?", "It can triage them using your rules, such as escalating no-heat or burst-pipe calls to the on-call tech right away. If most of your overflow is long emergency calls, a live service may fit that slice better."],
      ["What if callers won't talk to an AI?", "Offer a text option. A missed-call text-back holds a conversation by text and tries to book, which works for many callers who hang up on a voice bot."],
    ],
  },

  {
    slug: "unsold-estimates-follow-up",
    path: "/guides/unsold-estimates-follow-up",
    title: "Unsold Estimates Follow-Up: A 90-Day Cadence That Works",
    description: "How to follow up on unsold HVAC and replacement estimates: close rate math, a day 1 to 90 cadence, who owns it, a weekly age-bucket report and when to stop.",
    h1: "How to follow up on unsold estimates when you have comfort advisors and a pile of open quotes",
    lede: "Follow up on unsold estimates with a set cadence on day 1, 3, 7, 14, 30, 60 and 90, mixing salesperson calls, texts and emails, and give one person ownership of the list. Most open replacement estimates die from silence, not from a no. A 15-tech HVAC shop with 60 open estimates at a $9,000 average is sitting on $540,000 of proposals. Here's the cadence, who should run it and the weekly report that keeps it honest.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want every open estimate followed up without chasing your team?",
    content: `
<div class="callout"><p><strong>Short version:</strong> measure close rate by count and by dollars, and review open estimates by age every week. Run a 90-day cadence: a call the next day, then texts, emails and calls that each add something new (financing, a good/better/best option, photos, reviews, incentive info). Decide who owns each touch: the comfort advisor for calls, the office or automation for the rest. Stop after 90 days or a clear no, then reopen the list before next season.</p></div>

<h2>Close rate and the money sitting in open estimates</h2>
<p><strong>Close rate by count</strong> = estimates sold ÷ estimates presented. <strong>Close rate by dollars</strong> = dollars sold ÷ dollars presented. Track both. A comfort advisor who closes 50% of repair-replace calls by count but only 30% by dollars is selling the cheap option and losing the big systems.</p>
<p>The bigger number most shops never look at is the value of open estimates: everything presented, not sold, not lost. A worked example with stated assumptions: a $9,000 average replacement estimate, and open estimates from the last 90 days of 20 at a 5-tech shop, 60 at 15 techs and 130 at 30 techs.</p>
<table>
<thead><tr><th>Shop</th><th>Open estimates (90 days)</th><th>Value at $9,000 average</th><th>If follow-up closes 1 more in 10</th></tr></thead>
<tbody>
<tr><td>5 techs</td><td>20</td><td>$180,000</td><td>2 more jobs, about $18,000</td></tr>
<tr><td>15 techs</td><td>60</td><td>$540,000</td><td>6 more jobs, about $54,000</td></tr>
<tr><td>30 techs</td><td>130</td><td>$1,170,000</td><td>13 more jobs, about $117,000</td></tr>
</tbody>
</table>
<p>That's every 90 days, with no extra lead cost. You already paid for the call, the truck roll and the advisor's time. These are assumptions, not results: pull your own open-estimate total this week and redo the math.</p>

<h2>Raise close rate before follow-up starts</h2>
<p>Follow-up won't save a weak proposal. The touches below work best when the visit already did these things:</p>
<ul>
<li><strong>Good/better/best on site.</strong> Three options give the homeowner a choice besides yes or no, and a middle option to land on.</li>
<li><strong>The monthly payment next to every total.</strong> If you offer financing, show it in the proposal, not only when asked.</li>
<li><strong>A written proposal with photos.</strong> Pictures of the rusted heat exchanger or the old unit's nameplate help the spouse who wasn't home.</li>
<li><strong>A decision date.</strong> Ask "when are you planning to decide?" and log it. That date drives the follow-up.</li>
<li><strong>A next step before leaving.</strong> "I'll call you Thursday evening after you've talked it over" beats "let me know."</li>
</ul>

<h2>Why estimates go cold</h2>
<ul>
<li><strong>Nobody owns the follow-up.</strong> The advisor thinks the office does it, the office thinks the advisor does.</li>
<li><strong>The salesperson moves on.</strong> Comfort advisors are paid to run new appointments. A fresh lead today beats a 3-week-old proposal, so the old one waits.</li>
<li><strong>One text, then silence.</strong> "Just checking in" once, no reply, nothing else. The homeowner wasn't saying no, they were busy.</li>
<li><strong>No answer on financing.</strong> The homeowner liked the system and couldn't swallow the total. Nobody showed them the monthly payment.</li>
<li><strong>Only one option.</strong> A single $14,000 number gets compared with a competitor's $9,500, with nothing in between.</li>
<li><strong>The weather changed.</strong> The AC limped along after the heat broke, and the urgency went with it.</li>
</ul>

<h2>A follow-up cadence for open estimates</h2>
<p>Each touch should add something new. "Just following up" isn't a reason to reply. Adjust days to your sales cycle: repairs move faster, full replacements slower.</p>
<table>
<thead><tr><th>Day</th><th>Touch</th><th>Who</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Day 1</td><td>Call, then a text if no answer</td><td>Comfort advisor</td><td>Answer questions while the visit is fresh. Resend the proposal link. Ask what's holding them back.</td></tr>
<tr><td>Day 3</td><td>Text</td><td>Advisor or automation</td><td>Financing: the monthly payment for each option, and how to apply.</td></tr>
<tr><td>Day 7</td><td>Email</td><td>Office or automation</td><td>Good/better/best side by side, photos from the visit of the current equipment, and what each tier fixes.</td></tr>
<tr><td>Day 14</td><td>Call</td><td>Comfort advisor</td><td>Personal check-in. Offer to adjust the scope or walk a spouse through it.</td></tr>
<tr><td>Day 30</td><td>Text or email</td><td>Automation</td><td>Recent Google reviews from similar installs, and install availability before the next busy stretch.</td></tr>
<tr><td>Day 60</td><td>Email</td><td>Automation</td><td>Incentive info in general terms: utility rebates and tax credits change, so point to what currently applies without promising amounts. Mention any seasonal offer you actually run.</td></tr>
<tr><td>Day 90</td><td>Call or text</td><td>Office</td><td>A direct question: "Should we keep this open or close it out?" Many replies come from this one.</td></tr>
</tbody>
</table>
<p>Rules that keep it clean: stop the sequence the moment they book or say no. Never send incentive amounts you haven't confirmed. Keep texts short, and honor opt-outs right away.</p>

<h2>What to say: sample follow-up messages</h2>
<p>Short, specific and signed by a person. Swap in your own names and details.</p>
<ul>
<li><strong>Day 3 text:</strong> "Hi Karen, it's Mike from Smith Heating. I ran the monthly payments on the three options we talked about. Want me to text them over?"</li>
<li><strong>Day 14 call opener:</strong> "I wanted to check whether anything in the proposal didn't make sense, or whether you'd like me to walk your husband through it. Ten minutes on the phone is fine."</li>
<li><strong>Day 30 text:</strong> "Our install calendar is filling up for next month. If you'd like to get on it before the next busy stretch, reply here and I'll hold a date."</li>
<li><strong>Day 90 text:</strong> "Should we keep your estimate open or close it out for now? Either answer is fine, I just don't want to keep bugging you."</li>
</ul>
<p>Leave out fake deadlines and "price goes up Friday" unless it's true. Homeowners often talk to two or three companies, and the one that's helpful and easy to reach has an edge.</p>

<h2>Who owns it: salesperson, office or automation</h2>
<table>
<thead><tr><th>Owner</th><th>Strengths</th><th>Weakness</th><th>Give them</th></tr></thead>
<tbody>
<tr><td>Comfort advisor</td><td>Built the relationship, knows the house</td><td>Busy with new appointments</td><td>Day 1 and day 14 calls, plus any reply</td></tr>
<tr><td>Office or a sales coordinator</td><td>Consistent, works the list daily</td><td>Can't answer deep equipment questions</td><td>The weekly report, day 90 calls, routing replies</td></tr>
<tr><td>Automation in your CRM or job software</td><td>Never forgets, sends on time</td><td>Feels canned if overused</td><td>Texts and emails on day 3, 7, 30 and 60</td></tr>
</tbody>
</table>
<p>A split works best for most 10 to 40 tech shops: advisors make the calls, automation sends the in-between touches, and one office person owns the list and the report. Pay advisors on sold jobs whether the close came on day 1 or day 60, so they have a reason to care about old proposals.</p>

<h2>The weekly open-estimates report</h2>
<p>One table, every Monday, by age bucket. Here's what it might look like for the 15-tech example above (assumed numbers):</p>
<table>
<thead><tr><th>Age</th><th>Open estimates</th><th>Value</th><th>Touched this week</th><th>Next step</th></tr></thead>
<tbody>
<tr><td>0 to 7 days</td><td>12</td><td>$108,000</td><td>12</td><td>Advisor calls</td></tr>
<tr><td>8 to 30 days</td><td>20</td><td>$180,000</td><td>16</td><td>Day 14 calls, find the 4 missed</td></tr>
<tr><td>31 to 60 days</td><td>16</td><td>$144,000</td><td>10</td><td>Check automation is running</td></tr>
<tr><td>61 to 90 days</td><td>12</td><td>$108,000</td><td>5</td><td>Day 90 close-out calls</td></tr>
<tr><td>Over 90 days</td><td>34</td><td>$306,000</td><td>None</td><td>Seasonal re-open list</td></tr>
</tbody>
</table>
<p>What to look for each Monday:</p>
<ul>
<li><strong>Untouched estimates under 30 days.</strong> Those are the warmest and the easiest to lose. Every one should have a next step and a date.</li>
<li><strong>A growing over-90 bucket.</strong> Fine if it's your seasonal re-open list. A problem if estimates land there without a close-out call.</li>
<li><strong>One advisor with a much bigger pile.</strong> Usually they're overbooked with new appointments, not lazy. Move their follow-up calls to the office or a sales coordinator.</li>
<li><strong>Lost reasons.</strong> If "price" keeps winning, look at your options and financing. If "no response" wins, look at the cadence.</li>
</ul>
<p>Add two columns per advisor: estimates presented and close rate by dollars. In ServiceTitan, your estimate reports can be filtered by status, date and salesperson. Housecall Pro and Jobber let you filter estimates and quotes by status. Jobber lists automated quote follow-ups on its Connect plan and up, per ${JOBBER_P()} (checked December 2026). If you're choosing between systems partly on this, see our <a href="/guides/servicetitan-vs-housecall-pro-vs-jobber">ServiceTitan vs Housecall Pro vs Jobber comparison</a>.</p>

<h2>When to stop, and when to reopen</h2>
<p>Stop the active cadence after 90 days, a clear no, or a "we went with someone else." Mark lost estimates with a reason (price, timing, competitor, financing declined, no response). Those reasons tell you whether to fix pricing, presentation or follow-up.</p>
<p>Don't delete old estimates. Reopen them before the next season: a short text or email in spring for unsold AC proposals and in early fall for furnaces. "Last summer we quoted a new system for your home. If the old one is still hanging on, we can get you on the install calendar before the heat." That list is warm, it's free, and nobody else has it. If how you price affects close rates, our guide on <a href="/guides/flat-rate-vs-hourly-pricing">flat-rate vs hourly pricing</a> covers presenting options.</p>

<h2>What to do this week</h2>
<ol>
<li>Pull every open estimate from the last 12 months with value, age and salesperson.</li>
<li>Build the age-bucket table and total it. Share the number with your sales team.</li>
<li>Name one owner for the list and the Monday report.</li>
<li>Write the day 3, 7, 30 and 60 messages once, and load them into your CRM or job software.</li>
<li>Have advisors call every estimate in the 8 to 30 day bucket this week.</li>
<li>Add lost reasons to your estimate statuses.</li>
</ol>
<p>Running a smaller crew without a sales team? The <a href="/guides/how-to-follow-up-on-an-estimate">small-shop version of estimate follow-up</a> is simpler. Open estimates are one of the levers in our guide to <a href="/guides/home-service-business-stuck-at-2-million">growing past $2 million</a>.</p>

<h2>Where TableTurnerr fits</h2>
<p>Estimate reminders and AI follow-ups run on our CRM, triggered from Jobber, Housecall Pro or, through Zapier or Make, ServiceTitan. The texts and emails go out on schedule, replies come back to your team, and the sequence stops when the customer books. It costs {{PRICE:crm}}. Bigger shops that want follow-ups tied to ads, SEO, memberships and seasonal campaigns, with weekly audits and strategy calls with the founders, use {{PRICE:topFull}}. If ServiceTitan's own marketing tools already do this for you, keep using them. See <a href="/services/crm-automation">how our CRM automation works</a> or compare packages on <a href="/pricing">our pricing page</a>.</p>
`,
    faq: [
      ["How often should you follow up on an unsold estimate?", "A cadence of day 1, 3, 7, 14, 30, 60 and 90 works for most replacement estimates. Mix calls from the salesperson with texts and emails, and make each touch add something new, like financing or a different option."],
      ["What is a good estimate close rate?", "It depends on the trade and lead source, so compare advisors to each other and to their own trend. Track close rate by count and by dollars: a big gap between them means the expensive options aren't selling."],
      ["Who should follow up on estimates, the salesperson or the office?", "Usually both. The comfort advisor makes the key calls, automation sends the texts and emails in between, and one office person owns the list and the weekly report."],
      ["When should you stop following up on an estimate?", "After about 90 days, a clear no, or news that they hired someone else. Mark a lost reason, keep the estimate, and reopen it with a short message before the next season."],
      ["How do I find open estimates in ServiceTitan?", "Use ServiceTitan's estimate reports filtered by status, date and salesperson, then group them by age. Review that list every week so no estimate sits without a next step."],
    ],
  },
];
