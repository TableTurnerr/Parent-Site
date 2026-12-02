// Tree service "blueprint" guides, batch A: phones, storm weeks and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for tree service: the busy spell is the storm week (wind, ice or a hurricane
// drops trees on houses, cars, fences and lines all at once), the after-hours call is a tree on a house, car or power
// line, and the money is a mix of small yard cleanups and much bigger emergency removals. Sibling pages are linked, not
// repeated: tree-service-answering-service-cost (answering prices), best-ai-answering-service-for-tree-service (vendor
// picks), google-business-profile-for-tree-service (setup), google-business-profile-suspended-service-area and
// /blog/google-business-profile-suspended (general walk-throughs), plus this trade's sibling blueprint guides in
// tree-service-b.mjs and tree-service-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-tree-service-companies: tree service missed calls, tree company missing calls, tree service
//    answering service, storm calls tree removal overflow. Intent: an owner running crews suspects the phone leaks jobs,
//    especially in storm weeks, and wants a dollar figure before paying for answering.
// 2. after-hours-calls-for-tree-service-companies: after hours tree removal calls, emergency tree service answering,
//    tree fell on house at night who to call, tree on power line call script. Intent: an owner woken by midnight calls
//    (or finding them as voicemails) wants rules for what gets forwarded, what goes to 911 or the utility, and what waits.
// 3. tree-service-storm-season-playbook: tree service storm calls, how to handle storm damage tree calls, storm tree
//    removal backlog, tree service marketing after a storm. Intent: an owner wants a plan for the first 72 hours after a
//    wind or ice storm so phones, triage, crew scheduling and follow-up hold up.
// 4. google-business-profile-suspended-tree-service: google business profile suspended tree service, tree company
//    google listing suspended, tree removal profile not verified. Intent: a tree company's profile vanished or is stuck
//    unverified; why tree service gets extra scrutiny and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): Bob Vila "How Much Does It Cost to Remove a Tree?" (last modified July 27, 2023:
// $750 average, $200-$2,000 typical, emergency up to $5,000); GoTreeQuotes "Emergency Tree Removal Cost" (updated July 18,
// 2025, a lead-gen site: $2,450 average emergency removal, $1,250-$6,150 typical, often 2x-3x a regular removal, after-hours
// and weekend work up to $10,500; tree on a house $3,950 average; tree on power lines $4,250 average); The Daily Record via
// Yahoo News, June 28, 2022 (Rogue Tree Solutions handled about 200-300 storm calls in about two weeks after June 13 storms,
// about two more weeks expected; a 12:30 a.m. call followed by nine more within minutes; calls sorted by severity, trees on
// structures first); North Carolina Department of Labor "Tree Trimming and Removal" (work within 10 feet of a power line
// must be done by trained line-clearance tree trimmers; assume all lines are energized; contact the utility);
// Search Engine Journal, June 19, 2023 (Google lawsuit over 350+ fake Business Profiles; a fake Houston "Pro Tree Service"
// verified with the same workbench photo as a Los Angeles garage door listing; VoIP numbers with local area codes);
// NBC4 Washington, Sept 19, 2024 (Angel Tree Services profile disabled, appeal denied three times, reinstated after NBC4
// contacted Google). Google Business Profile help pages (guidelines 3038177, suspended 4569145, verification 7107242,
// video 14271705) as read for roofing-d.mjs on 2026-12-01/02. General figures from the research file
// (research/roofer-search-problems-2026-12-02.md): HBR 2011 speed-to-lead study via HubSpot; BrightLocal 2026 (97% read
// reviews).
// Left out as unverifiable: vendor claims about tree-service missed-call rates (e.g. "73% missed", "500% storm spike"),
// live answering service price ranges for tree service (linked to tree-service-answering-service-cost instead), any state
// price-gouging rule (owners told to check their state), what homeowners insurance pays for (never stated).
// All call counts, miss rates and close rates in the math are labeled examples; the preset numbers (25 calls a week,
// 40% close, $1,200 average job, storm week 3x calls) match the free tools. TableTurnerr facts from OWNER-FACTS.md only;
// prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Trade sources (read 2026-12-02)
const BOBVILA = (t = "Bob Vila's tree removal cost guide (2023)") => A("https://www.bobvila.com/articles/how-much-does-it-cost-to-remove-a-tree/", t);
const GTQ = (t = "GoTreeQuotes, a tree quote site (2025)") => A("https://www.gotreequotes.com/emergency-tree-removal-cost/", t);
const DAILYREC = (t = "a 2022 Daily Record story about Ohio tree crews after a storm") => A("https://www.yahoo.com/news/storm-effects-linger-area-tree-091908604.html", t);
const NCDOL = (t = "the North Carolina Department of Labor") => A("https://www.labor.nc.gov/tree-trimming-and-removal", t);
const SEJ = (t = "Search Engine Journal's 2023 report on Google's lawsuit") => A("https://www.searchenginejournal.com/google-lawsuit-rank-and-rent/489666/", t);
const NBC4 = (t = "NBC4 Washington reported in 2024") => A("https://www.nbcwashington.com/news/consumer/nbc4-responds/tree-services-business-slows-down-after-google-profile-deleted/3721350/", t);
// General sources (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (read 2026-12-01/02 for roofing-d.mjs)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to other software, such as ServiceTitan, Workiz or QuickBooks, through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-tree-service-companies",
    path: "/guides/missed-call-cost-for-tree-service-companies",
    title: "Tree Service Missed Calls: What Each One Costs (Storm Math)",
    description: "What a missed call costs a tree service company, with a formula to run on your own call log, and why one storm week can cost nearly 30x a normal week.",
    h1: "What a missed call costs a tree service company (and what it costs in a storm week)",
    lede: "A missed call costs a tree company the value of that caller's job times the odds they would have hired you, and someone with a tree on their house won't wait for a callback. With example numbers, a normal week of missed calls is worth about $720. A storm week can be worth about $20,600, because more calls, more misses, more impatient callers and bigger emergency jobs all multiply together.",
    eyebrow: "Tree service phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every tree call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. Run it with your own call log. With the example numbers below, a normal week loses about $720 and a storm week loses about $20,600. The storm number isn't bigger because of one thing. It's bigger because every input gets worse in the same week, and the people calling have a tree on the roof, not a pruning question.</p></div>

<p>You already know you miss calls. You're up a tree with a saw running, your crew lead is on the chipper, and the phone in the truck rings out. The question is whether those calls are worth paying to catch. Most "missed call statistics" you'll find for tree service come from companies selling answering services, often without saying how they measured. So this page gives you the formula instead, and you plug in your own numbers.</p>

<h2>How much does a missed call cost a tree service?</h2>
<p>Every input below is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period:</strong> a week, a month, or one storm week. Your phone provider's call log has it.</li>
<li><strong>Share you miss:</strong> calls that rang out, went to voicemail or hung up in the first few seconds.</li>
<li><strong>Share who never come back:</strong> some leave a voicemail you return. Many just call the next tree company on Google.</li>
<li><strong>Share who are new customers with real work:</strong> take out existing customers, suppliers, sales calls and spam.</li>
<li><strong>Your close rate on new callers:</strong> of the real leads, how many hire you? It's usually lower than your close rate on written estimates.</li>
<li><strong>Your average job</strong> across everything you do: trims, removals, stump grinding, storm cleanups.</li>
</ol>
<p>On the average job: ${BOBVILA()} puts the average tree removal at $750, with most removals between $200 and $2,000 depending on height. Emergency work runs much higher. ${GTQ()} puts the average emergency removal at $2,450, often two to three times a regular removal, and $3,950 on average for a tree on a house. Your blend of small trims and big removals is the number that matters, so use your own.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 25 calls a week.<br>
25 calls × 20% missed = 5 missed calls<br>
5 × 50% who never come back = 2.5 lost callers<br>
2.5 × 60% who are real new customers = 1.5 lost leads<br>
1.5 × 40% close rate = 0.6 lost jobs<br>
0.6 × $1,200 average job = <strong>about $720 a week</strong>, or roughly $2,900 over a four-week month.</p></div>
<p>If a number looks high, lower it and run the math again. Even with cautious inputs, check what one lost removal a month adds up to over a year, and compare that with what a phone fix costs.</p>

<h2>Why a storm week costs so much more</h2>
<p>After a wind, ice or hurricane event, the calls change completely. ${DAILYREC()} described one small company working through roughly 200 to 300 storm calls over about two weeks, with about two more weeks of work still waiting. The owner took a call at 12:30 a.m. about a downed oak, then nine more tree calls came in within minutes. One person can't answer ten phones.</p>
<p>Here's the same formula with only the inputs that really change in a storm week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Storm week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>25</td><td>75</td><td>Three times normal; many companies see more</td></tr>
<tr><td>Share missed</td><td>20%</td><td>50%</td><td>Calls bunch up at night and while every crew is cutting</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>70%</td><td>A tree on the house can't wait; the next company answers</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>80%</td><td>Storm callers are mostly homeowners you've never met</td></tr>
<tr><td>Close rate</td><td>40%</td><td>40%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$1,200</td><td>$2,450</td><td>Emergency removals (GoTreeQuotes' 2025 average)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $720</strong></td><td><strong>about $20,600</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Storm week math:</strong> 75 calls × 50% missed = 37.5 missed. 37.5 × 70% gone = 26.25. 26.25 × 80% real new customers = 21 lost leads. 21 × 40% close rate = 8.4 jobs. 8.4 × $2,450 = <strong>about $20,600</strong> from one week.</p></div>
<p>That's the storm multiplier: 3x the calls, 2.5x the miss rate, 1.4x the share who don't come back, 1.33x the share who are real leads and about 2x the job size. Multiply them and you get roughly 29x a normal week. That's why a single storm week can be worth more than a slow quarter, and why answering capacity matters most on the exact days you have the least of it.</p>
<p>Want this done with your numbers and a tree service preset already filled in? The ${A("/tools/missed-call-calculator?trade=tree-service", "missed call calculator for tree service companies")} does it in a minute.</p>

<h2>Why tree companies miss calls (it isn't laziness)</h2>
<ul>
<li><strong>You can't answer from a tree.</strong> Climbers, saw operators and the crew on the ground all have their hands full, and it's loud.</li>
<li><strong>The owner is also the estimator.</strong> Walking a property with a homeowner, you let the phone ring.</li>
<li><strong>One line, one person.</strong> Even a great office manager can only take one call at a time. The second and third go to voicemail.</li>
<li><strong>Storms hit at night.</strong> Wind and ice don't keep office hours. Our ${A("/guides/after-hours-calls-for-tree-service-companies", "guide to after-hours tree calls")} covers what to do with them.</li>
<li><strong>Callers don't leave voicemails.</strong> Someone looking at a trunk through their roof wants a person, now.</li>
</ul>
<p>Speed matters even for callers who do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Tree service answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next tree company</td></tr>
<tr><td>A great office manager</td><td>Knows your crews, your equipment and your schedule. Hard to beat in normal weeks.</td><td>One person, one line. Storm nights, lunch, weekends.</td></tr>
<tr><td>Live answering service</td><td>A human voice; can take messages and patch through emergencies</td><td>Per-minute bills climb in storm weeks; many take messages instead of booking estimates</td></tr>
<tr><td>Missed-call text-back</td><td>Catches callers who hang up; many homeowners would rather text a photo anyway</td><td>Only works if they read and answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, books estimates, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up first</td></tr>
</tbody>
</table>
<p>Prices for each option, in quiet months and storm months, are in our ${A("/guides/tree-service-answering-service-cost", "tree service answering service cost guide")}. If you're comparing AI vendors, see ${A("/guides/best-ai-answering-service-for-tree-service", "the best AI answering services for tree service")}.</p>
<p>A setup that works for most small tree companies: the office answers first, AI picks up anything they can't (a second call, lunch, after 5 p.m.), and anyone who hangs up gets a text within a minute asking for the address and a photo. TableTurnerr sets this up for tree companies, and you can hear the AI side by calling our demo line at {{DEMO}} and saying a limb just came down on your garage.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, hit voicemail or lasted under 10 seconds.</li>
<li>Pull your last storm week separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a month ago and politely ask whether they got the tree handled. You'll learn your "never came back" rate fast.</li>
<li>Pull your jobs from Jobber, your software or your invoices, and work out your real average job, storm work included.</li>
<li>Put it all into the formula above. Then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For tree companies we set up AI answering that takes several calls at once, picks up when you're on another call, books estimates, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/tree-service/missed-call-text-back", "missed-call text-back for tree service")} for homeowners who'd rather text a photo. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a tree service company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (25 calls a week, 20% missed, half never return, 60% new, 40% close, $1,200 average job) that's about $720 a week."],
      ["Why does a storm week cost a tree company so much more?", "Everything gets worse at once: more calls, a higher miss rate, callers who can't wait because a tree is on their house, more of them are new customers, and emergency removals are bigger jobs. With example numbers, that multiplies out to roughly 29 times a normal week."],
      ["What does emergency tree removal usually cost?", "GoTreeQuotes, a tree quote site, put the average emergency removal at $2,450 in 2025, often two to three times a regular removal, and $3,950 on average for a tree on a house. Bob Vila's guide puts a regular removal at about $750 on average. Use your own job history for the math."],
      ["Do people leave voicemails for tree services?", "Existing customers often do. Many new callers, especially with a tree on the house or across the driveway, hang up and call the next company. A text sent within a minute of the missed call, asking for the address and a photo, catches some of them."],
      ["Is an answering service worth it for a tree company?", "Usually, if one saved job a month covers the cost. Live services can get expensive in storm weeks when billed by the minute. AI answering takes several calls at once. Missed-call text-back is the cheapest safety net. Run the missed call math with your own numbers first."],
      ["How many calls does a tree service get after a storm?", "It depends on the storm and your market, so check your own call log from the last big one. One Ohio company in a 2022 newspaper story worked through roughly 200 to 300 storm calls over about two weeks."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-tree-service-companies",
    path: "/guides/after-hours-calls-for-tree-service-companies",
    title: "After-Hours Tree Calls: Triage Rules for Tree Service Owners",
    description: "After-hours tree calls: when to send callers to 911 or the utility, what gets forwarded to on-call, what waits, and voicemail vs answering service vs AI.",
    h1: "After-hours tree calls: who answers at midnight, and what to do with a tree on a house, car or power line",
    lede: "Most after-hours tree calls can wait for a booked morning visit, but a few can't, and a couple aren't yours to handle first at all. A tree on a power line goes to the utility or 911, a tree through an occupied house gets forwarded to whoever is on call, and everything else gets answered, booked and summarized in a text you read in the morning. Here's how to write those rules, and which answering option can follow them.",
    eyebrow: "Tree service phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a midnight tree call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write four rules. (1) Someone hurt or trapped, or a tree on or touching a power line: the caller is told to stay away and call 911 or the utility first. (2) A tree through an occupied house, a roof opened up, or a tree blocking the only way out: forward to the on-call phone. (3) Everything else (tree down in the yard, on a fence or car with nobody in it, hanging limbs, estimates): answer, get the address and photos, book a time, and text the owner a summary. (4) Nobody gets woken up for a pruning quote. Voicemail can't follow those rules. AI answering can, for several callers at once.</p></div>

<p>If you've ever finished a storm night with a phone full of voicemails, half from people who already hired someone else, this page is for you. You don't need to answer every call personally at midnight. You need something that decides which calls are worth waking up for, tells the dangerous ones who to call first, and books the rest before they dial the next company.</p>

<h2>How many tree service calls come after hours?</h2>
<p>Look at your own call log first: count calls after 6 p.m. and on weekends over the last three months, and pull your last storm separately. Storms don't wait for business hours. In ${DAILYREC()}, an owner with an emergency line got a call at 12:30 a.m. about a downed oak, then nine more tree calls within minutes.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 6 of your 25 weekly calls come in after hours and go to voicemail.<br>
6 calls × 50% who hire someone else before you call back = 3 lost callers<br>
3 × 60% who are real new customers = 1.8 lost leads<br>
1.8 × 40% close rate = 0.72 lost jobs<br>
0.72 × $1,200 average job = <strong>about $860 a week</strong>, going to whoever answered.</p></div>
<p>Night calls are often the bigger jobs, too. ${GTQ()} says after-hours and weekend emergency work can run up to $10,500, and emergency removals often cost two to three times a regular one. The full formula, including storm weeks, is in our guide to ${A("/guides/missed-call-cost-for-tree-service-companies", "what a missed call costs a tree service company")}.</p>

<h2>Which after-hours tree calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your company and your crew, then write it down so your office, your answering service or your AI follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Someone hurt or trapped; a tree on a car with someone inside</td><td>Caller told to hang up and call 911 now</td><td>Nobody at your company first</td><td>Text with name and address so you can follow up once it's safe</td></tr>
<tr><td>Tree or limb on or touching a power line, or lines down in the yard</td><td>Caller told to stay well away, assume the line is live, and call the utility or 911. Removal booked for after the utility makes it safe.</td><td>Nobody, unless your rules say otherwise</td><td>Text flagged "power line" with address and photos</td></tr>
<tr><td>Tree through the roof of an occupied house, rain getting in</td><td>Caller told to get everyone out of the affected rooms; call forwarded to on-call</td><td>On-call person (owner or crew lead)</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Tree blocking the only driveway or exit</td><td>Forwarded, or booked as the first stop in the morning, by your rules</td><td>On-call person if your rules say so</td><td>Live call or a flagged text</td></tr>
<tr><td>Tree on a fence, shed or parked car with nobody in it</td><td>Answered, photos requested, first available time booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Cracked or leaning tree, big hanging limb</td><td>Caller told to keep people and cars out from under it; visit booked</td><td>Nobody</td><td>Morning text, flagged as hazard</td></tr>
<tr><td>Estimate, pruning, stump grinding, "how much to take down a tree?"</td><td>Answered and an estimate visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>About power lines: ${NCDOL()} says tree work within 10 feet of a power line must be done by trained, experienced line-clearance tree trimmers, that crews should assume every line is energized, and that the utility should be contacted about de-energizing or shielding it. Unless your crew is qualified for that work, your job on a power-line call is to keep the caller safe and get on the schedule for after the utility is done.</p>

<h2>What should the caller hear?</h2>
<p>The caller may be standing in a room with branches in it. They need three things fast: a real answer, clear safety words, and a time.</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is anyone hurt, or is the tree touching a power line?"</li>
<li><strong>If yes:</strong> "Please stay away from the tree and any wires, and call 911 or the power company right now. Once it's safe, call or text us back and we'll get you on the schedule."</li>
<li><strong>If the tree is in the house:</strong> "Okay. Please keep everyone out of those rooms. I'm connecting you to our on-call person now."</li>
<li><strong>Everything else:</strong> "Got it. What's the address? Can you text us a photo? I can book someone for tomorrow morning or afternoon."</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If anything shifts or falls further, call back and say it's an emergency."</li>
</ul>
<p>What not to do: promise a crane at 2 a.m. you can't send, quote a price before anyone has seen the tree, or tell the homeowner what their insurance will cover.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds at 6 a.m., not a recording:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 11:48 p.m. Dave, 27 Birch Ln. Large oak limb on detached garage roof, no one hurt, no power lines involved. Sent 2 photos. Booked 8:00 a.m. first stop. Callback (555) 010-0177.</p></div>
<p>Forwarded emergencies get the same text, so even if you miss the live call, you know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Books visits?</th><th>Handles a storm night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>No safety words for a power-line caller; new callers move on</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through</td><td>Often takes a message instead</td><td>Can queue callers; per-minute bills climb</td><td>Cost on storm nights; check how they bill</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes, texts go to everyone</td><td>Only works if the caller answers the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>Many tree companies end up with a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Older homeowners sometimes won't talk to an AI but will happily text a photo; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")}, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two directly.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human and your volume is steady. Ask how they bill on a storm night and whether they can book into your calendar or only take messages. Prices are compared in our ${A("/guides/tree-service-answering-service-cost", "tree service answering service cost guide")}.</p>

<h2>How to test your after-hours line before the next storm</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own line four times: a tree on a power line, a tree through a bedroom, a limb on a car, and a price shopper.</li>
<li>Check what happened: did the power-line caller get told to stay away and call the utility? Did the bedroom call get forwarded? Did the limb call get a booked time? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask things you didn't think of.</li>
</ol>
<p>You can try ours right now: call our AI receptionist demo line at {{DEMO}}, say a tree just came through your roof, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/tree-service/ai-answering-service", "AI answering for tree service companies")} with your triage rules: it answers 24/7, takes several calls at once, gives power-line callers your safety words, books visits, texts you a summary and forwards emergencies by the rules you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. For the storm week as a whole, see our ${A("/guides/tree-service-storm-season-playbook", "tree service storm season playbook")}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a tree service emergency after hours?", "A good rule: a tree through an occupied house, a roof opened to the rain, or a tree blocking the only way out gets forwarded to whoever is on call. Anyone hurt or trapped, or a tree on a power line, goes to 911 or the utility first. Trees in the yard, on fences or on empty cars, plus estimate requests, can wait for a booked morning visit."],
      ["What should I tell a caller with a tree on a power line?", "Tell them to stay well away from the tree and any wires, to assume the line is live, and to call the utility or 911. Book your removal for after the utility makes it safe. North Carolina's Department of Labor says work within 10 feet of a power line must be done by trained line-clearance tree trimmers."],
      ["Should a tree service owner answer the phone at night?", "Not personally for every call. Set rules so real emergencies get forwarded to whoever is on call and everything else gets answered, booked and summarized in a text you read in the morning. The goal is that no caller hits voicemail and you only wake up for real emergencies."],
      ["What should an after-hours tree line ask first?", "Whether anyone is hurt and whether the tree is touching a power line. Those calls go to 911 or the utility. Next, whether the tree is inside an occupied house. Then the address and a photo, so the visit can be booked and your crew knows what equipment to bring."],
      ["Is an AI receptionist good for after-hours tree calls?", "It can be, because it answers several calls at once on a storm night, follows your triage rules, books visits and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back, and test it with a fake power-line call before you rely on it."],
      ["Should after-hours staff quote prices for tree removal?", "No. Whoever answers, human or AI, should book the visit and collect the address and photos, not quote a price or say what insurance will pay. Prices depend on the tree, access and equipment, which you or your estimator decide after seeing it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Storm season playbook
  {
    slug: "tree-service-storm-season-playbook",
    path: "/guides/tree-service-storm-season-playbook",
    title: "Tree Service Storm Season Playbook: First 72 Hours After",
    description: "The first 72 hours after a wind or ice storm for a tree company: answering every call, triage by severity, crew backlog math, follow-up, Google and reviews.",
    h1: "Tree service storm season playbook: what to do in the first 72 hours after wind or ice",
    lede: "After a big storm, the tree company that answers first, sorts calls by danger and gives every homeowner a real time usually ends up with the work, and with the customer for years. The first 72 hours decide most of it. Here's a plan for the phones, triage, crew scheduling, follow-up, your Google profile and reviews, plus how a local company keeps from losing work to out-of-town crews.",
    eyebrow: "Tree service storms", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones storm-ready before the next one",
    content: `
<div class="callout"><p><strong>Short version:</strong> before storm season, make sure every call gets answered (overflow to AI or a service, text-back for hang-ups) and write down your triage order. In the first 12 hours, answer everything, send power-line and injury calls to the utility or 911, and book times instead of taking messages. Days 1 to 3, sort the list by danger, then group jobs by area so each crew finishes more of them, and text everyone an honest timeline. Afterwards, follow up every estimate and ask every finished customer for a Google review. Out-of-town crews win on showing up; you win on showing up, answering the phone and still being here next spring.</p></div>

<p>You know what a storm week feels like: the phone never stops, every crew is cutting from first light, and the homeowners you couldn't get back to are hiring whoever knocked on the door. This is a plan you can print and pin up, built around the part most tree companies lose: the phones, the list and the follow-up.</p>

<h2>How many calls does a tree service get after a storm?</h2>
<p>It depends on the storm, so look at your own last big one. As one real example, ${DAILYREC()} described a small company working through roughly 200 to 300 storm calls over about two weeks, expecting about two more weeks to finish. That's many times a normal week for a small crew.</p>
<p>Two quick calculations tell you where you'll break first:</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> 75 calls in the first 48 hours, someone on the phone 10 hours a day = 20 phone hours. That's under 4 calls an hour on average, but storm calls come in waves: the night it happens and first thing the next morning. If an intake call takes 5 minutes, one person can take about 12 an hour doing nothing else, and the second and third calls ringing at the same moment still go to voicemail.<br><br>
<strong>Crews (example numbers):</strong> backlog in working days = storm jobs ÷ (crews × jobs per crew per day). 60 jobs ÷ (2 crews × 3 jobs a day) = <strong>10 working days of backlog</strong>, before any new calls. A homeowner with a tree down in the yard is far more likely to wait for a company that gave them a real date than for one that never called back.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-tree-service-companies", "what a missed call costs a tree service in a storm week")} walks through the math. With example numbers, one storm week of missed calls is worth about $20,000.</p>

<h2>How should a tree company prioritize storm calls?</h2>
<p>Sort by danger first, then by money and distance. The Ohio crews in that 2022 story did the same: trees on structures came first, and a tree in a kitchen ranked above a tree on a garage. A simple order to start from:</p>
<table>
<thead><tr><th>Priority</th><th>The call</th><th>What you do</th></tr></thead>
<tbody>
<tr><td>Not yours first</td><td>Someone hurt or trapped; tree on or touching a power line</td><td>Caller to 911 or the utility. ${NCDOL("North Carolina's Department of Labor")} says work within 10 feet of a power line needs trained line-clearance trimmers and the utility should be contacted. Book removal for after it's made safe.</td></tr>
<tr><td>1</td><td>Tree through an occupied house, roof open to the weather</td><td>Same day or night if you can do it safely; tarp crew or crane decision</td></tr>
<tr><td>2</td><td>Tree blocking the only driveway or exit, or on a business's entrance</td><td>Clear access first; full cleanup can come later</td></tr>
<tr><td>3</td><td>Cracked trees and big hanging limbs over a house, driveway or play area</td><td>Book within days; tell the homeowner to keep people out from under it</td></tr>
<tr><td>4</td><td>Tree on a fence, shed or parked car with nobody in it</td><td>Book by area to save drive time</td></tr>
<tr><td>5</td><td>Tree down in the open yard, debris cleanup, stumps</td><td>Waitlist with an honest date; group by street</td></tr>
</tbody>
</table>
<p>Ask every caller for a photo by text. It lets you sort the list without driving to every address, and it tells your crew whether to bring the crane, the bucket truck or just saws.</p>

<h2>The 72-hour storm checklist for tree companies</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>List and crews</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before storm season</td><td>Set overflow: office first, then AI or an answering service for a second call, lunch and nights. Turn on missed-call text-back.</td><td>Write your triage order and safety words. Decide who's on call and who has the crane or bucket truck.</td><td>Check your Google profile: right category, hours, service area, phone, recent photos.</td></tr>
<tr><td>Hours 0 to 12</td><td>Answer every call. Send injury and power-line calls to 911 or the utility. Book times on the call.</td><td>Start one list: name, address, photo, priority, booked time.</td><td>Post a Google update: "We're clearing storm trees in [towns]. Call or text [number] with a photo."</td></tr>
<tr><td>Hours 12 to 24</td><td>Call back every voicemail and hang-up. Text anyone you can't reach.</td><td>Re-sort the list by priority, then group by street so each crew finishes more jobs.</td><td>Add real photos of your crews working in the area.</td></tr>
<tr><td>Hours 24 to 72</td><td>Keep overflow on; volume often stays high for days, even weeks.</td><td>Text every booked customer the day before. Text everyone on the waitlist an honest date.</td><td>Second post with an update. Reply to every new review.</td></tr>
<tr><td>Week 2 and after</td><td>Watch for repeat calls from people nobody else got to.</td><td>Follow up every written estimate: text, call, text over two weeks.</td><td>Ask every finished customer for a Google review by text the day the job is done.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in a storm week is the message pad. "Someone will call you back" sounds fine, but the homeowner keeps dialing, and whoever answers next gets the job. Every call should end with a booked time or a waitlist spot, plus a text confirming it.</p>
<p>A good office manager is still your best asset; the goal is backup, not replacement. What works for most small tree companies: office answers first, AI or a service takes anything they can't, and anyone who hangs up gets a text within a minute asking for the address and a photo. TableTurnerr sets that up for tree companies; call our demo line at {{DEMO}} and pretend a tree just landed on your garage to hear how the AI handles it. For night calls specifically, see our ${A("/guides/after-hours-calls-for-tree-service-companies", "after-hours tree call rules")}.</p>

<h2>Follow-up: where storm work is won after the first week</h2>
<ul>
<li><strong>Same day:</strong> every caller gets a text with their booked time or waitlist date, your name and what to expect.</li>
<li><strong>Day before:</strong> a reminder, so the gate is open and the car is moved out of the driveway.</li>
<li><strong>After the estimate:</strong> send the written price fast, by text and email.</li>
<li><strong>After that:</strong> a follow-up sequence over two weeks. Some homeowners are waiting on their insurer or a second quote, so check in instead of disappearing. Never tell them what insurance will cover.</li>
<li><strong>Later:</strong> the trees that survived the storm still need pruning and inspection. Storm customers are your trim and removal list for next year.</li>
</ul>
<p>Our sibling guide on ${A("/guides/tree-service-estimate-follow-up", "tree service estimate follow-up")} has the timing and the wording. Before you set storm rates, check your state's rules on pricing during a declared emergency.</p>

<h2>Your Google profile during a storm</h2>
<p>Right after a storm, people search "tree removal near me" and "emergency tree service", and many call straight from the map. Things that help, and things that hurt:</p>
<ul>
<li><strong>Do</strong> post short updates (which towns you're working in, how to send a photo) and add fresh, real photos. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> keep your hours accurate, and reply to reviews and questions.</li>
<li><strong>Don't</strong> change your business name, address or category during a storm week. Edits like that can trigger re-verification at the worst time.</li>
</ul>
<p>If you don't show up in your own towns at all, start with ${A("/guides/how-to-rank-higher-on-google-maps-for-tree-service", "how to rank higher on Google Maps for tree service")}.</p>

<h2>Reviews: the storm advantage that lasts</h2>
<p>Every storm job you finish is a review you can ask for, and ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day the job is done, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers: both break Google's rules.</p>
<p>It can move fast. Presidential Roofing, a storm trade too, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "how to get more Google reviews for tree service")}.</p>

<h2>How to not lose work to out-of-town crews</h2>
<ol>
<li><strong>Be faster on the phone.</strong> They knock on doors; you answer every call and text back every hang-up.</li>
<li><strong>Be visibly local.</strong> Reviews from neighbors, photos of your trucks on local streets, years in the area on your site and profile.</li>
<li><strong>Put it in writing.</strong> A clear written price, proof of your insurance, and what cleanup is included, sent by text the same day.</li>
<li><strong>Be here next year.</strong> Say it plainly: "We'll be back to check the trees that are left." It's the one thing a crew passing through can't say.</li>
</ol>
<p>Before the next storm, put your numbers through the ${A("/tools/missed-call-calculator?trade=tree-service", "missed call calculator for tree service")} to see what one bad storm week could cost.</p>

<h2>Where we fit</h2>
<p>${WHO} For tree companies we set up the storm-week side: AI answering that takes several calls at once and books visits, missed-call text-back that asks for a photo, estimate follow-up texts, Google review requests after every job and Google Business Profile management. The CRM is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["What should a tree service do right after a storm?", "Make sure every call gets answered and booked: overflow to AI or an answering service, text-back for hang-ups. Send injury and power-line calls to 911 or the utility, sort the rest by danger, group jobs by street, text everyone a real time or waitlist date, and post an update on your Google profile."],
      ["How should tree companies prioritize storm calls?", "Danger first: trees through occupied houses and roofs open to the weather, then trees blocking the only exit, then cracked trees and hanging limbs over homes or driveways, then trees on fences, sheds and empty cars, then yard cleanups. Calls involving injuries or power lines go to 911 or the utility first."],
      ["How long is a tree service backlog after a storm?", "Work it out: storm jobs divided by crews times jobs per crew per day. With example numbers, 60 jobs and 2 crews doing 3 a day is 10 working days. In one 2022 Ohio newspaper story, a small company was two weeks into storm calls and expected about two more."],
      ["Should a tree company take jobs with trees on power lines?", "Not until the utility has made the line safe, unless your crew is trained and qualified for line-clearance work. North Carolina's Department of Labor says work within 10 feet of a power line must be done by trained line-clearance tree trimmers and that all lines should be assumed energized."],
      ["Should I post on my Google Business Profile after a storm?", "Yes. Short posts saying which towns you're working in and how to send a photo, plus real photos of your crews, keep the profile active. Avoid changing your business name, address or category during a storm week, since edits like that can trigger re-verification."],
      ["How do I compete with out-of-town tree crews after a storm?", "Answer every call, book real times, and send a written price with proof of insurance the same day. Show you're local with neighbor reviews and local photos, and tell customers you'll be back to check the trees that are left. That's something a passing crew can't promise."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: tree service
  {
    slug: "google-business-profile-suspended-tree-service",
    path: "/guides/google-business-profile-suspended-tree-service",
    title: "Tree Service Google Profile Suspended? How to Get It Back",
    description: "Why tree service Google profiles get suspended or stuck unverified: keyword names, town listings, home addresses, VoIP numbers, weak videos. Fix and appeal.",
    h1: "Tree service Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Tree service profiles usually get suspended for a name stuffed with keywords like \"Tree Removal & Stump Grinding Houston\", a second listing for another town or for stump grinding, a public home address, a mailbox address, or a phone number that doesn't ring the business. Fake tree listings are a documented problem, so real companies can get a closer look too. Fix the cause first, gather documents that match the profile exactly, then file one appeal. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your equipment and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my tree service's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool shows the reason for yours. For tree companies, these are the rules in ${G_GUIDE()} that get broken most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Oak Ridge Tree Service - Tree Removal, Stump Grinding &amp; 24/7 Emergency Houston"</td><td>Google lists service information, location information and marketing taglines among things you can't add to a business name.</td><td>Use only the name on your license, trucks and invoices: "Oak Ridge Tree Service".</td></tr>
<tr><td>A separate listing for each town you work in, or one for stump grinding or firewood</td><td>"There should only be one profile per business," and only one per real location with its own staff.</td><td>Keep one profile for your base. Add towns as service areas and stump grinding as a service.</td></tr>
<tr><td>Your home address showing, though customers never come to you</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Clear the address from public view and set service areas.</td></tr>
<tr><td>A UPS Store box, P.O. box or virtual office suite</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a virtual office you don't work from isn't eligible.</td><td>Use where you really run the business (home, a yard, a shop) and hide it if customers don't visit.</td></tr>
<tr><td>A tracking or lead-company number that rings somewhere else</td><td>The number "must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns your crews really work.</td></tr>
</tbody>
</table>

<h2>Why tree service profiles get a closer look</h2>
<p>Fake tree service listings are a documented problem. In ${SEJ()}, Google alleged a marketer was tied to more than 350 fake Business Profiles. One was a "Pro Tree Service" in Houston, verified with a photo of the same workbench used for a Los Angeles garage door listing, and the fake listings used VoIP numbers with local area codes. Those are lead sellers who rank a listing and sell the calls to whichever crew pays.</p>
<p>From Google's side, a real local tree company can look a lot like that: a keyword name, a listing in a town where you have no yard, a number that forwards somewhere else. You can be completely legitimate and still trip the same wires. Real companies get caught too. ${NBC4()} that Angel Tree Services, a Woodbridge, Virginia company, saw business slow after its profile was disabled; its appeal was rejected three times, and Google reinstated the profile after the station looked into it. Don't count on a news story to rescue yours. The usual path is a clean profile and a well-documented appeal.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name. And don't copy the lead-gen listing above you with a keyword name. Fighting back with the same tricks puts your own profile at risk.</p>

<h2>How to fix a suspended tree service profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra town or stump-grinding listings. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates and utility bills. The name and address should match the profile. If your state or city licenses tree work, or you carry an arborist certification, include that too.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a tree removal and trimming company based in Katy serving west Houston. We removed 'Tree Removal, Stump Grinding &amp; 24/7 Emergency' from the name to match our LLC, hid our home address, and deleted a second listing we made for Sugar Land. Attached: LLC registration, a utility bill and our insurance certificate."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when an account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from the account first, then appeal the profile.</p>

<h2>Stuck unverified: what a tree service verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many tree companies get offered a video. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, landmarks or other identifiers near the business address. Working from home? Google says you can record signs and landmarks in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The tools you work with: a chipper, chainsaws, climbing gear, a stump grinder, a bucket truck or a trailer with your name on it.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets. Google gives unlocking a van with your branding as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If it comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} covers what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait.</p>

<h2>What does every week offline cost a tree company?</h2>
<div class="callout"><p><strong>Example (example numbers, use yours):</strong> say your profile brought 20 calls a month before it went dark (your profile's performance report shows the calls figure). If 60% are real jobs, 40% of those hire you, and your average job is $1,200:<br>
20 × 60% = 12 real leads<br>
12 × 40% = 4.8 jobs<br>
4.8 × $1,200 = <strong>about $5,760 a month</strong>, or roughly $1,300 a week.<br>
If it goes dark right before a storm, the real number is far higher.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and ask past customers for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't buy calls from a lead-gen listing in the meantime</strong> without knowing whose number it is. It may be the same kind of listing that put the category under a microscope.</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a tree company faces.</p>

<h2>Where we fit</h2>
<p>${WHO} If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/tree-service/google-business-profile", "Google Business Profile management for tree service")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The setup checklist is in ${A("/guides/google-business-profile-for-tree-service", "Google Business Profile for tree service")}.</p>
`,
    faq: [
      ["Why was my tree service's Google Business Profile suspended?", "Common causes for tree companies are extra words in the name like services, towns or 24/7 emergency, a second listing for another town or for stump grinding, a home address shown on a service-area business, a P.O. box or virtual office address, or a phone number that rings somewhere else. The appeals tool shows the reason Google gave."],
      ["Why do tree service profiles get extra scrutiny from Google?", "Fake tree listings run by lead sellers are a documented problem. Google's 2023 lawsuit described more than 350 fake profiles, including a fake Houston tree service. Real companies whose profiles share the same patterns, such as keyword names or forwarding numbers, can get caught in the same checks."],
      ["Can a tree company have a Google listing in every town it serves?", "No, unless you have a real, staffed location in each one. Google allows one profile per business per real location. List the other towns as service areas, which Google says shouldn't go beyond about 2 hours of driving from your base."],
      ["What should a tree service show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, your equipment such as a chipper, saws or a stump grinder, and proof you run the business, like unlocking a branded truck or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my tree service profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
