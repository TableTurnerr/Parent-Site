// Remodeling "blueprint" guides, batch A: phones, evenings, planning season and the Google profile (added 2026-12-02,
// copied from the roofing families in roofing-a.mjs and roofing-d.mjs, rewritten for remodelers). Remodeling isn't
// an emergency trade: the money is in big, slow, considered projects that couples plan together, mostly in the
// evening, with a January-to-spring wave of inquiries. Sibling pages are linked, not repeated:
// remodeling-contractor-answering-service-cost (answering prices), best-ai-answering-service-for-remodelers (vendor
// picks), remodeling-leads-cost, google-business-profile-for-remodelers, google-business-profile-suspended-service-area.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-remodelers: missed calls remodeling contractor, remodelers not returning calls, cost of a
//    missed call remodeling, remodeling answering service worth it. Intent: an owner who sells $25,000 jobs suspects
//    the phone is leaking projects and wants a dollar figure before paying for answering.
// 2. after-hours-calls-for-remodelers: remodeling calls after hours, evening calls from homeowners, after hours answering
//    for contractors, booking consultations with both spouses. Intent: an owner whose leads call at 8 p.m. after the
//    kids are in bed wants rules for who answers, what gets booked and what wakes anyone up (almost nothing).
// 3. remodeling-busy-season-playbook: remodeling busy season, January remodeling leads, spring remodeling rush, how to
//    handle too many remodeling leads, remodeling consultation backlog. Intent: an owner wants a plan for the
//    new-year and spring planning wave so the best-fit projects don't go to whoever calls back first.
// 4. google-business-profile-suspended-remodeler: google business profile suspended remodeler, remodeling company
//    google listing suspended, kitchen and bath showroom google profile, remodeler verification video. Intent: a
//    remodeler's profile vanished or is stuck unverified; why, and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): Fixr kitchen remodeling cost ($27,000 avg, $15,000-$45,000, updated Jan 27,
// 2026) and bathroom remodeling cost ($12,000 avg, $6,000-$18,000, updated Jan 27, 2026); Houzz "11 Things to Know
// Before Your Next Renovation" (May 1, 2026, 2026 Houzz & Home Study: kitchen 9.5 months planning / 5.8 construction,
// primary bath 8.4 / 4.8; medians kitchen $24,000, primary bath $15,000, guest bath $7,000); Houzz "8 Home Remodeling
// Trends to Watch in 2026" (Apr 22, 2026: 20,000+ homeowners, median spend $20,000, 37% over budget, 91% hired a pro);
// Houzz press release Dec 11, 2025 (n=1,034, Oct 2025: 91% moving forward with 2026 plans, 93% plan to hire pros);
// Fine Homebuilding, Mar 30, 2017, on a Feb 2017 Russell Research / Home Improvement Research Institute survey of 240
// homeowners (45% of general contractors contacted didn't return the call; no callbacks = top complaint); Google
// Business Profile guidelines (3038177), suspended profiles (4569145), video verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR 2011 speed-to-lead (via HubSpot), BrightLocal
// 2026 (97% read local reviews), Google verification help (7107242: methods chosen automatically, up to 5 business
// days; postcards within 14 days, codes expire after 30, as read for roofing-d.mjs).
// Left out as unverifiable: any remodeling-specific missed-call rate (only vendor figures for "home services" exist,
// and they disagree), any remodeling LSA price, any "best month" demand data (the seasonal sources found were
// sponsored or 403'd), whether specific GBP category names exist (pointed to our categories guide instead).
// The 15 calls a week, $25,000 average job, 25% close rate and 1.5x planning-season multiplier match the remodeling
// preset in app/lib/trade-presets.ts and are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only; prices
// only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Remodeling sources (read 2026-12-02)
const FIXR_KITCHEN = (t = "Fixr's 2026 kitchen remodeling cost page") => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_BATH = (t = "Fixr's 2026 bathroom remodeling cost page") => A("https://www.fixr.com/costs/bathroom-remodeling", t);
const HOUZZ_PLAN = (t = "the 2026 Houzz & Home Study") => A("https://www.houzz.com/magazine/11-things-to-know-before-your-next-renovation-stsetivw-vs~185079169", t);
const HOUZZ_TRENDS = (t = "Houzz's 2026 renovation trends report") => A("https://www.houzz.com/magazine/8-home-remodeling-trends-to-watch-in-2026-stsetivw-vs~184900562", t);
const HOUZZ_PLANS = (t = "a Houzz survey from October 2025") => A("https://www.houzz.com/press/1004/Houzz-Survey-Shows-Majority-of-Homeowners-Continuing-With-2026-Renovation-Plans-Despite-Economic-Uncertainty", t);
const FHB = (t = "a 2017 homeowner survey reported by Fine Homebuilding") => A("https://finehomebuilding.com/2017/03/30/self-taught-mba-measure", t);
// General sources (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (read 2026-12-02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, QuickBooks and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-remodelers",
    path: "/guides/missed-call-cost-for-remodelers",
    title: "Missed Calls in Remodeling: What Each One Really Costs",
    description: "What a missed call costs a remodeling contractor, with a formula you can run on your own numbers, and why a January planning week costs over twice as much.",
    h1: "What a missed call costs a remodeling contractor",
    lede: "A missed call costs a remodeler the value of the project times the odds you would have signed it, and with remodeling tickets that's a big number even when the odds are small. With example numbers (15 calls a week, $25,000 average job), a normal week of missed calls is worth about $7,000 in projects. A week in the January planning wave is worth about $16,000.",
    eyebrow: "Remodeling phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every remodeling inquiry answered, even mid-demo?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new projects × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $7,000 and a planning-season week about $16,000. Remodelers may get fewer calls than storm trades, but each one is worth far more: one real project lead you answer is worth about $6,250 on average at a 25% close rate and a $25,000 job. The fix is cheap compared with that.</p></div>

<p>You know you miss calls. You're on a jobsite with a saw running, you're at a kitchen table doing a design consultation, you're at the supply house. The question is whether it's worth paying to fix. Most missed-call statistics online come from companies selling answering services, and none we could find were specific to remodelers, so this page gives you the formula and lets your own call log do the talking.</p>

<h2>How much does a missed call cost a remodeling company?</h2>
<p>Every input below is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week or a month). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li><strong>Share who never come back.</strong> Some missed callers leave a message or try again. Many call the next remodeler on their list.</li>
<li><strong>Share who are real new projects.</strong> Take out current clients, subs, suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new inquiries, not just on proposals. Not every caller gets a site visit.</li>
<li><strong>Your average job</strong> across everything you sign, small baths included.</li>
</ol>
<p>On the average job: ${FIXR_KITCHEN()} puts the national average kitchen remodel at $27,000, with most homeowners paying $15,000 to $45,000. ${FIXR_BATH()} puts the average bathroom remodel at $12,000, with a typical range of $6,000 to $18,000. ${HOUZZ_PLAN()} found median spending in 2025 of $24,000 on kitchens, $15,000 on primary baths and $7,000 on guest baths. If you mostly do baths, your number is lower; if you do additions and whole-floor remodels, it's higher. Use your own blend.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 15 calls a week.<br>
15 calls × 25% missed = 3.75 missed calls<br>
3.75 × 50% who never come back = 1.875 lost callers<br>
1.875 × 60% who are real new projects = 1.125 lost leads<br>
1.125 × 25% close rate = 0.28 lost jobs<br>
0.28 × $25,000 average job = <strong>about $7,000 a week</strong>, or roughly $28,000 over a four-week month.</p></div>
<p>If that feels too high, it's because a remodeling job is big, not because the inputs are aggressive. Halve the miss rate and you still lose about $3,500 a week, which is a lost kitchen every couple of months. Remodeling is the trade where "it's only a couple of calls" hurts most, because a couple of calls is one project.</p>

<h2>Why a January planning week costs more</h2>
<p>Remodeling doesn't have storm weeks, but it has a season. Homeowners plan over the holidays and start calling in the new year and into spring. ${HOUZZ_PLANS()} found 91% of homeowners planning a renovation said they'd move forward in 2026, and 93% planned to hire professionals. When that wave hits, you're also busy with the projects you sold last year, so the phone gets more calls at the same time you have less time to answer it.</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Planning-season week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>15</td><td>22.5</td><td>About 1.5x, the remodeling example on our calculator</td></tr>
<tr><td>Share missed</td><td>25%</td><td>35%</td><td>More consultations on the calendar, more calls during them</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>50%</td><td>Left the same: planners are patient, but they're calling three remodelers</td></tr>
<tr><td>Share who are real new projects</td><td>60%</td><td>65%</td><td>New-year callers are mostly homeowners with a project in mind</td></tr>
<tr><td>Close rate</td><td>25%</td><td>25%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$25,000</td><td>$25,000</td><td>Left the same</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $7,000</strong></td><td><strong>about $16,000</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Planning-season math:</strong> 22.5 calls × 35% missed = 7.9 missed. 7.9 × 50% gone = 3.9. 3.9 × 65% real projects = 2.6 lost leads. 2.6 × 25% close = 0.64 jobs. 0.64 × $25,000 = <strong>about $16,000</strong> from one week.</p></div>
<p>Want it done with your numbers? The ${A("/tools/missed-call-calculator?trade=remodeling", "missed call calculator with a remodeling preset")} fills in these example inputs so you can change the ones that don't match your business. For how a planning season should run end to end, see our ${A("/guides/remodeling-busy-season-playbook", "remodeling busy season playbook")}.</p>

<h2>Don't homeowners just call back? (Why remodelers lose these)</h2>
<p>Remodeling clients plan for a long time. ${HOUZZ_PLAN("Houzz's 2026 study")} found kitchen projects averaged 9.5 months of planning before 5.8 months of construction, and primary baths 8.4 months of planning. So it's tempting to think a missed caller will try you again. Some will. But most homeowners call two or three companies, and they remember who answered. In ${FHB()} (a small, older survey of 240 homeowners), 45% of the general contractors homeowners contacted never returned the call, and "no callbacks" was the top complaint. Homeowners expect to be ignored, so the one who answers starts ahead.</p>
<p>Speed still matters when they leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. Our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")} has the details.</p>
<ul>
<li><strong>You're the salesperson and the project manager.</strong> You can't answer from inside a consultation or on a ladder.</li>
<li><strong>Calls come when homeowners are free.</strong> Lunch breaks, after work, Saturday mornings. Our ${A("/guides/after-hours-calls-for-remodelers", "guide to evening and weekend remodeling calls")} covers those.</li>
<li><strong>Your office person is also doing selections, scheduling and invoices.</strong> When two calls come in, one goes to voicemail.</li>
</ul>

<h2>Remodeling answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Current clients who know you'll call back</td><td>New callers hang up and call the next remodeler</td></tr>
<tr><td>A great office manager</td><td>Knows your projects, clients and calendar. Hard to beat.</td><td>One person, one line, busy with paperwork; nights and weekends</td></tr>
<tr><td>Live answering service</td><td>A human voice that takes a message</td><td>Usually takes messages instead of booking consultations; per-minute bills</td></tr>
<tr><td>Missed-call text-back</td><td>Catches callers who hang up; many homeowners would rather text anyway</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, asks your intake questions and books consultations</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Prices for each are in our ${A("/guides/remodeling-contractor-answering-service-cost", "remodeling answering service cost guide")}, and if you're comparing AI vendors, see ${A("/guides/best-ai-answering-service-for-remodelers", "the best AI answering services for remodelers")}.</p>
<p>A setup that works for many small remodelers: the office answers first, AI picks up what they can't (a second call, a consultation, after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for remodelers. You can hear the AI side by calling our demo line at {{DEMO}} and asking about a kitchen remodel the way a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull the last three months of calls from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Look at January to March separately. That's your planning season.</li>
<li>Call back 10 missed numbers from a few months ago and ask, politely, whether they went ahead with their project and who they hired.</li>
<li>Pull signed jobs from Jobber, Buildertrend or your spreadsheet and work out your real average job and close rate on inquiries.</li>
<li>Put the numbers into the formula above. Then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For remodelers we set up AI answering that takes several calls at once, picks up when you're in a consultation, asks your intake questions, books consultations and texts you a summary, plus ${A("/marketing/remodeling/missed-call-text-back", "missed-call text-back for remodelers")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a remodeling contractor?", "Multiply calls by the share you miss, the share who never come back, the share who are real new projects, your close rate and your average job. With example numbers (15 calls a week, 25% missed, half never return, 60% real projects, 25% close, $25,000 average job) that's about $7,000 a week."],
      ["What is one remodeling lead worth?", "Your close rate times your average job. At a 25% close rate and a $25,000 average job, each real project lead is worth about $6,250 on average. Use your own close rate on inquiries, not just on proposals."],
      ["Do homeowners call back if a remodeler misses the call?", "Some do, because remodeling clients plan for months. But most call two or three companies, and a 2017 homeowner survey found 45% of general contractors contacted never returned the call. Homeowners tend to go with the one who answered and followed up."],
      ["When do remodelers miss the most calls?", "During consultations, on jobsites, and in the new-year and spring planning season, when inquiries rise at the same time you're busy building last year's projects. Evenings and Saturdays matter too, because that's when homeowners are free to call."],
      ["What average job value should I use in the math?", "Your own blended average across everything you sign. For reference, Fixr's 2026 pages list $27,000 as the national average kitchen remodel and $12,000 for a bathroom, and the 2026 Houzz study found median kitchen spending of $24,000 in 2025."],
      ["Is an answering service worth it for a remodeler?", "Usually, if it saves one project a year, and with remodeling tickets that's a low bar. Live services often take messages instead of booking consultations. AI answering can book and handle several calls at once. Missed-call text-back is the cheapest safety net."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-remodelers",
    path: "/guides/after-hours-calls-for-remodelers",
    title: "After-Hours Calls for Remodelers: Evening Rules That Book",
    description: "Homeowners call remodelers at night, after the kids are in bed. Simple rules for who answers, what gets booked, the rare emergency and what you get texted.",
    h1: "After-hours calls for remodelers: the 8 p.m. call from a couple planning a kitchen",
    lede: "Most after-hours remodeling calls aren't emergencies. They're couples who finally sat down together after work to talk about the kitchen, and they want to book a consultation while they're both in the mood. The fix is a short set of rules: answer, ask your intake questions, book a consultation both of them can attend, and text you a summary. Only a problem on an active job wakes anyone up.",
    eyebrow: "Remodeling phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles an 8 p.m. kitchen inquiry",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) A problem on a job you're working right now (water leaking from work in progress, a site left open, a client locked out of the house): forward to the on-call phone. (2) Every new project inquiry: answer, ask your intake questions (project, rough budget, timeline, address), and book a consultation at a time when every decision maker can be there. Then text the owner a summary. (3) Nobody gets woken up for a quote. Voicemail can't follow those rules. AI answering can, and missed-call text-back catches the people who hang up.</p></div>

<p>Remodeling calls come on the homeowner's schedule, not yours. Couples talk about a project over dinner, look at photos on their phones after the kids are in bed, and call at 8:30 p.m. because that's the first time they're both free. If that call goes to voicemail, they don't stay excited overnight. They call the next remodeler on the list, or they leave a message and decide whose callback felt better.</p>

<h2>How many remodeling calls come after hours?</h2>
<p>Check your own call log first: count calls after 6 p.m. and on weekends over the last three months, and note how many were new project inquiries. We couldn't find a trustworthy remodeling-specific figure, so your log is the source. Then run the math.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 3 of your 15 weekly calls come after hours and go to voicemail.<br>
3 calls × 50% who book with someone else before you call back = 1.5 lost callers<br>
1.5 × 60% who are real new projects = 0.9 lost leads<br>
0.9 × 25% close rate = 0.225 lost jobs<br>
0.225 × $25,000 average job = <strong>about $5,600 a week</strong> in projects going to whoever answered.</p></div>
<p>That's most of the roughly $7,000 weekly loss in our guide to ${A("/guides/missed-call-cost-for-remodelers", "what a missed call costs a remodeler")}, which is the point: for many remodelers, the missed calls are concentrated in the evening.</p>

<h2>Which after-hours remodeling calls are real emergencies?</h2>
<p>Very few, and almost all of them are about jobs you're already working on. Here's a starting rule set. Change it to fit your company, then write it down so whoever answers follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Current client: water leaking from a fitting, drain or roof opening on your job</td><td>Told where the shutoff is if known, to stay away from wet outlets; forwarded</td><td>On-call person (owner or lead carpenter)</td><td>Live call plus a text with name, address and what happened</td></tr>
<tr><td>Current client: site left open, door won't lock, no working toilet or kitchen water</td><td>Forwarded</td><td>On-call person</td><td>Live call plus text</td></tr>
<tr><td>New inquiry: kitchen, bath, basement, addition</td><td>Intake questions answered, consultation booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>New inquiry: "roughly what does a bathroom cost?"</td><td>Typical range from your own price sheet, if you want it given; consultation offered</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Current client: selection questions, schedule questions</td><td>Message taken, callback time promised</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Sales calls, subs looking for work</td><td>Message taken</td><td>Nobody</td><td>Weekly list, if that</td></tr>
</tbody>
</table>
<p>A true water emergency in a house that isn't your job is usually a plumber's call, not yours. Saying so politely and pointing them to a plumber is fine; booking them a remodeling consultation for later is better.</p>

<h2>What should an after-hours remodeling call sound like?</h2>
<p>The caller isn't in crisis. They're excited and a little nervous about money. They need to feel heard, get a sense of whether you're the right fit, and leave with a time on the calendar.</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Are you calling about a new project or one we're working on?"</li>
<li><strong>New project:</strong> "Great. Which room, and what are you hoping to change? Do you have a timeline in mind?"</li>
<li><strong>Budget, gently:</strong> "Projects like this usually run in a wide range depending on finishes. Do you have a range you're comfortable with?"</li>
<li><strong>Booking:</strong> "Our consultations take about an hour at your home. Who else should be there to make decisions? Does a weekday evening or Saturday morning work for both of you?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. Feel free to text us photos of the space before then."</li>
</ul>
<p>That "who else should be there" question matters. A consultation where one partner is missing usually ends with "we need to talk it over", and a second trip. Booking the time both decision makers can attend is the single most useful thing an evening answer can do, and it's why evening and Saturday consultation slots are worth offering in the first place.</p>
<p>What not to do: give a firm price on the phone, promise a start date you haven't checked, or criticize the other bid they mention.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds the next morning, not a recording:</p>
<div class="callout"><p><strong>Example summary text:</strong> New inquiry 8:47 p.m. Dana and Chris, 1180 Elm St. Kitchen remodel, 1990s cabinets, want an island and to open the wall to the dining room. Budget "around $40-60k." Hoping to start after the summer. Booked consultation Sat 10 a.m., both attending. Sent photos. Callback (555) 010-0145.</p></div>
<p>With that text, you show up knowing the project, the budget conversation has started, and nobody has to remember to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Asks your intake questions?</th><th>Books consultations?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>Many new callers hang up and call the next remodeler</td></tr>
<tr><td>Live answering service</td><td>Partly, if scripted</td><td>Often takes a message instead</td><td>Generic scripts; per-minute pricing</td></tr>
<tr><td>Missed-call text-back</td><td>A texting AI can ask them</td><td>A texting AI can try to book</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, your questions</td><td>Yes, into your calendar</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many remodelers it's a mix: AI answering for callers who'll talk to it, and text-back for those who won't. Some homeowners, often older ones, hang up on an AI but happily text. Our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares them directly. A good live service is a fair choice too if your clients expect a human voice; prices are in our ${A("/guides/remodeling-contractor-answering-service-cost", "remodeling answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start) and your intake questions.</li>
<li>Call your own after-hours line three times: once as a couple planning a kitchen, once as a current client with a leak, once as a price shopper.</li>
<li>Check: did the leak get forwarded? Did the kitchen get a booked consultation with both people? Did you get a readable text?</li>
<li>Have your spouse call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try ours right now: call our AI receptionist demo line at {{DEMO}}, say you and your partner want to redo your bathroom, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/remodeling/ai-answering-service", "AI answering for remodelers")} with your intake questions and rules: it answers 24/7, takes several calls at once, books consultations, texts you a summary and forwards active-job problems the way you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Should a remodeling contractor answer calls at night?", "You don't have to personally. Set rules so problems on active jobs get forwarded to whoever is on call and every new inquiry gets answered, asked your intake questions, booked for a consultation and summarized in a text you read in the morning."],
      ["What counts as a remodeling emergency after hours?", "Almost always a problem on a job you're working: water leaking from work in progress, a site left open, or a client without a working toilet or kitchen water because of your project. New project inquiries are never emergencies, but they should still be answered and booked."],
      ["Why do homeowners call remodelers in the evening?", "Because that's when couples are both home and can talk about the project together. Remodels are big decisions made by two people, so evening and weekend calls are often the most serious inquiries you get."],
      ["How do I avoid consultations with only one decision maker?", "Ask on the first call who else will help decide, and book a time both can attend, often a weekday evening or Saturday morning. Confirm the time by text and mention that both should be there."],
      ["Should an after-hours line give remodeling prices?", "Not firm prices. If you're comfortable, it can share a typical range from your own price sheet and explain that finishes change the number. The goal of the call is a booked consultation, not a quote."],
      ["Is an AI receptionist good for after-hours remodeling calls?", "It can be, because it answers several calls at once, asks your intake questions, books consultations and texts you a summary. Some callers won't talk to an AI, so pair it with missed-call text-back, and test it with a fake inquiry first."],
    ],
  },

  // ---------------------------------------------------------------- 3. Busy season playbook
  {
    slug: "remodeling-busy-season-playbook",
    path: "/guides/remodeling-busy-season-playbook",
    title: "Remodeling Busy Season Playbook: January to Spring Leads",
    description: "How a remodeling company handles the new-year and spring planning wave: answering, screening, booking consultations, honest wait times and follow-up.",
    h1: "Remodeling busy season playbook: how to handle the new-year and spring planning wave",
    lede: "In remodeling, the busy season is a sales season before it's a building season: homeowners plan over the holidays and call from January into spring, while you're still building last year's projects. The remodelers who do best answer every inquiry, screen on the phone, book consultations in batches, give honest wait times and follow up in writing. Here's the plan, with the capacity math.",
    eyebrow: "Remodeling season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the January wave",
    content: `
<div class="callout"><p><strong>Short version:</strong> in December, set up call answering for the hours you can't, a short phone screen and a booking calendar with evening and Saturday consultation blocks. From January, answer every inquiry, screen for fit (project, budget range, timeline, location), book a consultation or give an honest date, and text a confirmation. Every week, check your consultation backlog. After each consultation, send the proposal fast and follow up for two weeks. You can only build so many kitchens a year, so the goal isn't more leads. It's the right projects, signed before a competitor who answered faster.</p></div>

<p>You know the pattern. December is quiet on the phone. Then in January, couples who spent the holidays in a cramped kitchen start calling, and the calls keep coming into spring. Meanwhile you're on the jobs you sold in the fall. The leads you don't answer or don't get back to go to someone else, and the ones you do answer pile up into a consultation backlog you can't clear.</p>

<h2>When is the busy season for remodeling?</h2>
<p>Your own call log is the best answer: count inquiries by month over the last two years. What the research shows is how long homeowners plan. ${HOUZZ_PLAN()} found kitchen projects averaged 9.5 months of planning and 5.8 months of construction in 2025, and primary bathrooms 8.4 months of planning. So a couple calling in January may be aiming to build in the summer or fall. Demand going into 2026 held up: ${HOUZZ_PLANS()} found 91% of homeowners with renovation plans said they'd go ahead, and 93% planned to hire professionals. ${HOUZZ_TRENDS()} reported a median 2025 renovation spend of $20,000, with 91% of renovating homeowners hiring at least one pro.</p>
<p>Two things follow. First, the January caller isn't always ready to sign, so screening for timeline matters. Second, a lead that isn't ready yet is still worth months of patient follow-up.</p>

<h2>How many consultations can you actually handle?</h2>
<p>Here's the capacity math. Run it with your own numbers before January, not during it.</p>
<div class="callout"><p><strong>Consultation backlog (example numbers):</strong> normal season, 15 calls a week. Planning season, about 1.5x = 22.5 calls a week.<br>
22.5 calls × 60% real new projects = 13.5 consultation requests a week<br>
You can do 6 consultations a week alongside running jobs<br>
13.5 − 6 = 7.5 more requests than slots each week<br>
After 4 weeks: 7.5 × 4 = 30 people waiting ÷ 6 a week = <strong>5 weeks of backlog</strong>.<br><br>
<strong>With a 15-minute phone screen</strong> that filters out a third (wrong project type, out of area, far below your minimum, two years out): 13.5 × 2/3 = 9 site visits a week. Still 3 more than you can do, but the backlog builds at 3 a week, not 7.5: 12 waiting after 4 weeks, or 2 weeks.</p></div>
<p>The math tells you where to act: answer everything, screen on the phone, add consultation blocks (one weekday evening and one Saturday morning), and tell people the honest date. A homeowner will wait two weeks for a remodeler who gave them a confirmed date. They won't wait two weeks for one who never called back.</p>

<h2>The planning-season checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Consultations and proposals</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>December</td><td>Set overflow: office first, then AI or a service for second calls, consultations and evenings. Turn on missed-call text-back.</td><td>Write your phone screen. Open consultation blocks for January to March, including evenings and Saturdays.</td><td>Check your Google profile: categories, service area, hours, recent project photos.</td></tr>
<tr><td>January</td><td>Answer every inquiry. Book on the call; don't take "we'll call you" messages.</td><td>Screen for project, budget range, timeline and area. Ask homeowners to text photos of the space.</td><td>Post finished-project photos with the town and room type.</td></tr>
<tr><td>February to March</td><td>Keep overflow on. Call back every hang-up the same day.</td><td>Batch consultations by area. Send proposals within a set number of days, and follow up.</td><td>Reply to every review. Ask finished clients for Google reviews.</td></tr>
<tr><td>April to May</td><td>Watch for second calls from people who got no answer elsewhere.</td><td>Follow up on every open proposal. Put not-yet-ready leads on a monthly check-in.</td><td>Post before-and-after photos of spring projects.</td></tr>
<tr><td>Summer and fall</td><td>Answering stays on; calls slow, they don't stop.</td><td>Revive old proposals from the spring.</td><td>Review requests after every finished project.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, screen on the call</h2>
<p>The biggest leak in a remodeling planning season isn't the missed call alone. It's the message pad: "we'll call you back to set something up" turns into four days, and by then they've booked with someone who answered. ${FHB("A 2017 homeowner survey")} found 45% of the general contractors homeowners contacted never returned the call. Whoever picks up, person or AI, should end the call with a consultation booked or an honest date and a text confirming it.</p>
<p>A good office manager is still your best asset. The point is to give them backup. TableTurnerr sets up AI answering for remodelers that takes several calls at once and asks your screening questions; you can hear it by calling our demo line at {{DEMO}}. For the evening calls specifically, see our ${A("/guides/after-hours-calls-for-remodelers", "rules for after-hours remodeling calls")}. And before the season starts, run your numbers in the ${A("/tools/missed-call-calculator?trade=remodeling", "missed call calculator for remodelers")} to see what one bad January week could cost.</p>

<h2>Who goes first when you can't see everyone?</h2>
<ul>
<li><strong>Fit first.</strong> The project type you do best, in your area, within your budget range.</li>
<li><strong>Timeline second.</strong> Someone who wants to start in May goes before someone dreaming about next year. The dreamer gets a friendly monthly check-in, not a no.</li>
<li><strong>Referrals and past clients always.</strong> They already trust you, and they're the people who'll send you the next one.</li>
<li><strong>Raise your minimum if you need to.</strong> If the calendar is full, say so on the phone: "Our projects usually start around $X." It's kinder than a site visit that ends in sticker shock.</li>
</ul>

<h2>Proposals and follow-up: where the season is won</h2>
<ul>
<li><strong>Same day as the call:</strong> a text with the consultation time, your name and what to have ready (photos, inspiration pictures, both decision makers).</li>
<li><strong>Day before:</strong> a reminder text.</li>
<li><strong>After the consultation:</strong> a clear date for the proposal, and keep it.</li>
<li><strong>After the proposal:</strong> a follow-up sequence over two weeks. Remodeling clients compare bids, talk to family and check financing, so check in instead of going quiet.</li>
</ul>
<p>Our ${A("/guides/remodeling-estimate-follow-up", "remodeling estimate follow-up guide")} has the timing and wording, and proposals that went quiet in the spring are covered in ${A("/guides/revive-old-remodeling-estimates", "how to revive old remodeling estimates")}.</p>

<h2>Your Google profile and reviews going into spring</h2>
<p>Planning homeowners spend months looking, and ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Before January, make sure your profile shows recent project photos with the room and town, accurate hours and the right service area. Don't change your business name, address or category in the middle of the season; edits like that can trigger re-verification. Ask every finished client for a Google review by text, with your direct link, the week you hand over the keys. Never offer discounts for reviews or filter out unhappy clients.</p>
<p>More in ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get more Google reviews as a remodeler")} and ${A("/guides/how-to-rank-higher-on-google-maps-for-remodelers", "how to rank higher on Google Maps as a remodeler")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For remodelers we set up the planning-season side: AI answering that takes several calls at once and books consultations, missed-call text-back, proposal follow-up texts, Google review requests after every project and Google Business Profile management. If you run jobs in Buildertrend or another project tool, keep it; it organizes the work you've sold, and we help you sell more. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is the busy season for remodeling contractors?", "For many remodelers, inquiries rise from January into spring, as homeowners who planned over the holidays start calling. Check your own call log by month. Building often runs later, since the 2026 Houzz study found kitchens average 9.5 months of planning before construction."],
      ["How do I handle too many remodeling leads?", "Answer every one, screen on the phone for project type, budget range, timeline and area, book consultations in set blocks, and give honest wait dates. Put not-ready leads on a monthly check-in rather than turning them away."],
      ["How do I work out my consultation backlog?", "Take consultation requests per week, subtract the consultations you can do per week, and multiply by the number of weeks. Divide the total by your weekly consultations to get weeks of wait. A phone screen that filters out poor fits shrinks it fast."],
      ["Should a remodeler give prices on the first call?", "Not a quote, but a starting point helps. Saying your projects usually start around a certain amount saves both sides a consultation that ends in sticker shock, especially in a busy season."],
      ["What should I do with homeowners who aren't ready yet?", "Keep them. Remodeling clients plan for many months. Put them on a friendly monthly check-in by text, share relevant project photos, and ask when they'd like to talk again."],
      ["Should I change my Google profile before the busy season?", "Update photos, hours and service area before January. Avoid changing your business name, address or category during the season, because edits like that can trigger re-verification at a bad time."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: remodelers
  {
    slug: "google-business-profile-suspended-remodeler",
    path: "/guides/google-business-profile-suspended-remodeler",
    title: "Google Business Profile Suspended? A Remodeler's Fix Guide",
    description: "Why remodelers' Google profiles get suspended or stuck unverified: keyword names, extra kitchen and bath listings, showroom addresses, video fails. Fix it.",
    h1: "Remodeler's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Remodeling profiles usually get suspended for a name stuffed with services and towns (\"Kitchen & Bath Remodeling Austin\"), a second listing for a kitchen brand or a design studio at the same business, a home address shown on a business customers don't visit, or a virtual office. Fix the cause, gather documents that match the profile exactly, then file one appeal. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. ${G_SUSP("Google says")} appeals can only be submitted once, so don't appeal an unfixed profile. If you're <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my remodeling company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For remodelers, these are the rules in ${G_GUIDE()} that cause the most trouble:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Oakline Builders - Kitchen &amp; Bath Remodeling Austin"</td><td>Google says including unnecessary information in your business name isn't permitted, and gives service information, location information and taglines as examples.</td><td>Use the name on your license, trucks and contracts: "Oakline Builders".</td></tr>
<tr><td>Separate profiles for "Oakline Kitchens", "Oakline Baths" and "Oakline Builders", all the same company and address</td><td>"There should only be one profile per business," and a practitioner "shouldn't have multiple Business Profiles to cover all of their specializations."</td><td>Keep one profile. List kitchens, baths and basements as services, not businesses.</td></tr>
<tr><td>Your home address showing on a remodeling company clients never visit</td><td>"If you're a service-area business, you should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>A virtual office suite or a mailbox store as the address</td><td>Google says P.O. boxes or mailboxes at remote locations aren't acceptable, and a rented mailing address you don't operate from isn't eligible.</td><td>Use the address you really run the business from, and hide it if clients don't visit.</td></tr>
<tr><td>A lead-company or tracking number that rings a call center</td><td>"The phone number must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering every county you've ever worked in</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time from where your business is based."</td><td>Trim to the towns you really work in.</td></tr>
</tbody>
</table>

<h2>Showrooms, design studios and second brands: what remodelers get wrong</h2>
<p>Remodeling has a few setups other trades don't, and each one can trip a rule:</p>
<ul>
<li><strong>A real showroom.</strong> If clients visit a showroom or design center that's staffed during your posted hours, that location can show its address. If you only meet clients at their homes, hide your address.</li>
<li><strong>A design studio and a build company under one roof.</strong> If they're the same business, it's one profile. Google does say publicly-facing departments that operate as distinct entities can have their own page, and that two brands at one location shouldn't be combined into one profile, but a second listing created mainly to show up for "kitchen remodeler" and "bathroom remodeler" separately is the kind of duplicate the rules are written against.</li>
<li><strong>A job address.</strong> Never use a client's home or a jobsite as your business address. You don't run the business from there.</li>
<li><strong>Your categories.</strong> Pick the primary category that matches most of your work and add the others as secondary categories. Our ${A("/guides/google-business-profile-categories", "Google Business Profile categories guide")} explains how.</li>
</ul>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, and the towns you serve listed as service areas. If the remodeler above you in the map has a keyword-stuffed name, don't copy it. It puts your own profile at risk.</p>

<h2>How to fix a suspended remodeling profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra kitchen, bath or town listings. Swap any forwarding number for a local line.</li>
<li><strong>Gather matching documents.</strong> Google lists registration papers, licensing documents, tax certificates and utility statements (electricity, phone, water or internet). The name and address should match the profile. A state contractor or home-improvement license, if your state issues one, is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed remodeling contractor based in Round Rock serving Austin-area homes. We removed 'Kitchen & Bath Remodeling Austin' from the name to match our license, hid our home address, and deleted a second profile we made for our kitchen line. Attached: LLC registration, contractor registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says it emails you the decision and doesn't publish a timeframe.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, the profiles you manage are suspended and you can't create or claim others. Deal with the account first, then the profile.</p>

<h2>Stuck unverified: what a remodeler's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and that reviews take up to 5 business days, rarely longer. Many remodelers get asked for a video. ${G_VIDEO()} sets the rules:</p>
<ul>
<li><strong>One take.</strong> At least 30 seconds, unedited, with no breaks, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, landmarks or other identifiers at your business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The tools you work with: a tile saw, a table saw, a trailer, cabinet samples or a showroom display if you have one.</li>
<li><strong>Proof you run it.</strong> Yourself doing the work or opening business-only assets, like unlocking a branded truck, or a business permit, invoice or utility bill that matches the profile name.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private information, or other people's faces. That rules out filming in a client's kitchen with them in it.</li>
</ul>
<p>If it comes back "Not successful", tap Review issues and record a new video with everything from the first plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} has a shot-by-shot plan, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>

<h2>What does every month offline cost a remodeler?</h2>
<div class="callout"><p><strong>Example (example numbers, swap in yours):</strong> say your profile brought 8 calls a month before it went dark (check the calls figure in your profile's performance report). Half are real project leads, and you close 25% at a $25,000 average job.<br>
8 × 50% × 25% × $25,000 = <strong>about $25,000 a month</strong>, or one project.</p></div>
<p>Because remodeling clients plan for months, you may not feel it right away. The loss shows up as an empty calendar a season later. While you wait: keep your website and other listings current, answer every call or text back, and ask past clients for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Oakline Builders LLC", the profile should say "Oakline Builders".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and the verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a remodeler faces.</p>

<h2>Where we fit</h2>
<p>${WHO} If your profile is stuck or suspended, call ${PHONE}. Our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/remodeling/google-business-profile", "Google Business Profile management for remodelers")} keeps the profile inside the rules and posts your projects. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-remodelers", "Google Business Profile for remodelers")}.</p>
`,
    faq: [
      ["Why was my remodeling company's Google Business Profile suspended?", "Common causes are extra words in the name like services or towns, separate profiles for kitchens and baths at the same business, a home address shown on a business clients don't visit, a virtual office or mailbox address, or a phone number that rings a call center. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google profiles for kitchen remodeling and bathroom remodeling?", "Not for the same business. Google says there should be one profile per business and a practitioner shouldn't have multiple profiles for specializations. List kitchens and baths as services on one profile."],
      ["Can a remodeler with a showroom show the address?", "If clients visit a showroom or design center that's staffed during your posted hours, yes. If you only meet clients at their homes, hide your address and set service areas."],
      ["What should a remodeler show in a Google verification video?", "One live, unedited take of at least 30 seconds showing signs or landmarks near your business address, your tools and equipment, and proof you run the business, such as unlocking a branded truck or showing a permit or invoice. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. Fix the cause and gather matching documents before you submit."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my remodeling profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
