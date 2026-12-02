// Fence company "blueprint" guides, batch A: phones, spring rush, storm weeks and Google profiles (added 2026-12-02).
// Fence version of roofing-a.mjs (missed calls, after hours, storm playbook) and roofing-d.mjs (suspended profile).
// The fence problem is not roofing's: most fence buyers are planning a project (new yard, new dog, new pool, a
// neighbor dispute) and call two or three companies in the evening, the owner is often both the estimator and the crew
// lead, spring stacks estimates faster than one person can measure yards, and a wind storm brings a burst of smaller
// repair calls, some of them urgent because a dog or a pool is now unfenced. So the math is a three-way comparison
// (normal week, spring rush, storm week with a repair-heavy mix), and the triage is about loose dogs, pool gates and
// fences lying on cars, not water in the ceiling. Sibling pages are linked, not repeated: fence-company-answering-
// service-cost (answering prices), best-ai-answering-service-for-fence-companies (vendor picks), google-business-
// profile-for-fence-companies (setup), how-to-get-more-google-reviews-for-fence-companies, google-business-profile-
// suspended-service-area and /blog/google-business-profile-suspended (general appeal screens), and the
// fence-companies-b / -c siblings (estimate follow-up, old estimates, slow season, LSA, budget, leads without Angi,
// ChatGPT).
//
// Queries targeted and intent:
// 1. missed-call-cost-for-fence-companies: fence company missed calls, fence contractor can't answer phone, fence
//    company answering service worth it, missed calls cost fence business. Intent: an owner who is out measuring a yard
//    or setting posts when the phone rings wants a dollar figure, especially for spring and storm weeks.
// 2. after-hours-calls-for-fence-companies: fence emergency after hours, fence blown down storm who to call, fence
//    company after hours answering, dog got out fence down. Intent: an owner whose evenings fill with quote calls and
//    the odd storm emergency wants rules for what gets forwarded, what gets booked and what waits.
// 3. fence-company-busy-season-playbook: fence company busy season, fence contractor spring rush, too many fence
//    estimates, fence company booked out, storm damage fence calls. Intent: an owner heading into spring (or cleaning up
//    after a wind storm) wants a plan for phones, estimates, the install backlog and follow-up.
// 4. google-business-profile-suspended-fence-company: fence company google business profile suspended, fence
//    contractor google listing suspended, fence company verification video, fence company keyword name google. Intent:
//    a fence company's profile vanished or is stuck unverified; why, and how to get it back.
//
// Sources read 2026-12-02 (WebFetch/WebSearch): Ergeon wood fence cost page (a fence installer; updated 2026-07-01,
// "from Ergeon's 2026 installs": most homeowners pay about $4,500, range $1,600-$8,500, typical $38 per foot, $31-$50);
// HomeWyse fence installation cost (May 2026: $33.48-$53.87 per linear foot); Inch Calculator fence repair cost page
// (last updated 2023-08-15: average repair $550, most $200-$700, posts $150-$400, wood panels $150-$400, gates
// $225-$525); Invoca Home Services Lead Conversion Benchmarks Report 2026 (July 2026: a person answered 52% of inbound
// calls; 9 sub-industries, fencing not one of them; answer rates 32%-74%; 55% of businesses don't ask leads to book);
// ServiceTitan "Call trends in the trades" (its own customers, May 1 2025 - July 31 2026: 10.7%-12.1% of calls outside
// normal hours; shops with 10 or fewer techs booked 30% of calls vs 58% for 50+); Google Business Profile guidelines
// (3038177), suspended profiles (4569145), video verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR/HubSpot speed-to-lead study, BrightLocal 2026
// (97% read reviews).
// Left out as unverifiable: HomeAdvisor and Angi fence cost pages (403 on fetch), any measured spring call spike for
// fence companies (the trade-presets 2x multiplier is used and labeled as an example), specific spring backlog weeks
// (only contractor marketing pages had them), supplier lead times, local pool-barrier or permit rules (owners told to
// check theirs), whether insurance covers storm-damaged fences (search summary only), any fence-specific missed-call or
// after-hours rate.
// Example inputs match app/lib/trade-presets.ts (fence-companies: $4,500 job, 20 calls a week, 30% close, spring rush
// 2x) and are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}}
// tokens; {{DEMO}} = AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-12-02)
const ERGEON = (t = "Ergeon, a fence installer, from its own 2026 installs") => A("https://www.ergeon.com/blog/post/wood-fence-costs", t);
const HOMEWYSE = (t = "HomeWyse's fence installation estimate (May 2026)") => A("https://www.homewyse.com/services/cost_to_install_fence.html", t);
const INCH_REPAIR = (t = "Inch Calculator's fence repair cost page (last updated 2023)") => A("https://www.inchcalculator.com/cost-to-repair-fence/", t);
const INVOCA = (t = "Invoca's 2026 home services benchmark report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const ST_CALLS = (t = "ServiceTitan's call data from its own customers (May 2025 to July 2026)") => A("https://www.servicetitan.com/guides/call-trends-in-the-trades", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google Business Profile help (read 2026-12-02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, QuickBooks and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-fence-companies",
    path: "/guides/missed-call-cost-for-fence-companies",
    title: "Missed Calls at a Fence Company: What Each One Costs",
    description: "What a missed call costs a fence company, with a formula you can run on your own numbers, and how the math changes in the spring rush and after a wind storm.",
    h1: "What a missed call costs a fence company (in a normal week, the spring rush and a storm week)",
    lede: "A missed call costs a fence company the value of that caller's fence times the odds they would have hired you, and most homeowners pricing a fence are calling two or three companies the same evening. With example numbers, a normal week of missed calls is worth about $2,000. In the spring rush it's closer to $7,800 a week, because more calls, a higher miss rate and less patient callers all multiply together.",
    eyebrow: "Fence company phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every fence call answered, even mid-install?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new customers × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $2,000, a spring-rush week about $7,800, and a wind-storm week about $8,400 even though storm jobs are mostly smaller repairs. The fix doesn't have to be expensive. It has to work when you're on an auger, your hands are covered in concrete and the phone rings twice at once.</p></div>

<p>You already know you miss calls. You're measuring a backyard, setting posts, or driving a trailer of pickets across town. The real question is whether it costs enough to be worth fixing. Most "missed call statistics" come from companies selling answering services, so this page gives you the formula and lets you check it against your own call log.</p>

<h2>How much does a missed call cost a fence company?</h2>
<p>Here's the formula. Every input is something you can pull from your phone records and job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a spring week, a storm week). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. For context, ${INVOCA()} found a person answered only 52% of inbound calls across nine home-service categories. Fencing isn't one of the nine, so check your own log.</li>
<li><strong>Share who never come back.</strong> Some missed callers leave a voicemail you return. Plenty don't: they scroll to the next fence company on Google.</li>
<li><strong>Share who are new customers with real work.</strong> Take out suppliers, existing customers checking on an install date, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers. Of the real leads, how many sign? It's lower than your close rate on estimates, because not every caller gets an estimate.</li>
<li><strong>Your average job</strong> across everything you sign, gate repairs included.</li>
</ol>
<p>On the average job: ${ERGEON()}, says most homeowners pay about $4,500 for a wood fence, with a range of $1,600 to $8,500 and a typical $38 per foot. ${HOMEWYSE()} puts installed fence at $33.48 to $53.87 per linear foot. Repairs are much smaller: ${INCH_REPAIR()} puts the average fence repair at $550. If you do a lot of repairs, blend them in.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 20 calls a week.<br>
20 calls × 25% missed = 5 missed calls<br>
5 × 50% who never come back = 2.5 lost callers<br>
2.5 × 60% who are real new customers = 1.5 lost leads<br>
1.5 × 30% close rate = 0.45 lost jobs<br>
0.45 × $4,500 average job = <strong>about $2,000 a week</strong>, or roughly $8,100 over a four-week month.</p></div>
<p>If that looks high, cut the inputs you doubt and run it again. Halve the two guesses most owners question (25% missed becomes 12.5%, 50% never back becomes 25%) and it's 20 × 12.5% × 25% × 60% × 30% = 0.11 lost jobs a week: still about one $4,500 fence every two months, which covers a lot of phone help.</p>

<h2>The spring rush and storm weeks: why the number jumps</h2>
<p>Fence demand isn't flat. When the weather turns in spring, homeowners who've been thinking about a fence all winter call at once: a new puppy, a new pool, a new house, a neighbor they'd rather not see. And after a wind storm, a whole neighborhood finds panels flat on the lawn the same morning. Run the same formula and change only what really changes:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring rush week</th><th>Wind-storm week</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>20</td><td>40 (2x normal)</td><td>50 (burst over 2 or 3 days)</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>50%</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>60%</td><td>70%</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>60%</td><td>75%</td></tr>
<tr><td>Close rate</td><td>30%</td><td>30%</td><td>30%</td></tr>
<tr><td>Average job</td><td>$4,500</td><td>$4,500</td><td>$2,130 (repair-heavy mix)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $2,000</strong></td><td><strong>about $7,800</strong></td><td><strong>about $8,400</strong></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring rush math:</strong> 40 calls × 40% missed = 16. 16 × 60% gone = 9.6. 9.6 × 60% real new customers = 5.76 lost leads. 5.76 × 30% close = 1.73 jobs. 1.73 × $4,500 = <strong>about $7,800 a week</strong>. If your rush lasts ten weeks, that's roughly $78,000 of fences going to whoever picked up.<br><br>
<strong>Storm week math:</strong> say 60% of storm jobs are repairs at $550 and 40% are full replacements at $4,500: (0.6 × $550) + (0.4 × $4,500) = $330 + $1,800 = $2,130 average. 50 calls × 50% missed = 25. 25 × 70% gone = 17.5. 17.5 × 75% real new = 13.1 lost leads. 13.1 × 30% close = 3.94 jobs. 3.94 × $2,130 = <strong>about $8,400</strong>.</p></div>
<p>The storm number hides something: a repair customer you showed up for this week is the one who calls you for the full replacement in two years, and their neighbors saw your truck. Want this done with a fence preset already filled in? The ${A("/tools/missed-call-calculator?trade=fence-companies", "missed call calculator for fence companies")} does it in a minute. For a plan to handle those weeks, see the ${A("/guides/fence-company-busy-season-playbook", "fence company busy season playbook")}.</p>

<h2>Why fence companies miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is the estimator and the crew lead.</strong> You can't take a call halfway through pulling a string line or pouring a post.</li>
<li><strong>Loud, dirty work.</strong> Augers, post drivers and saws. Many calls ring through unheard.</li>
<li><strong>Evening callers.</strong> People shop for fences after work, when you're finally home. ${ST_CALLS()} shows 10.7% to 12.1% of trade calls arrive outside normal hours. Our ${A("/guides/after-hours-calls-for-fence-companies", "guide to after-hours fence calls")} covers what to do with them.</li>
<li><strong>Shoppers don't leave voicemails.</strong> A homeowner pricing a privacy fence has three numbers open. The one who answers books the estimate.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Fence company answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next fence company</td></tr>
<tr><td>A great office manager</td><td>Knows your schedule, your materials and your customers. Hard to beat in normal weeks.</td><td>One person, one line. Spring Mondays, lunch, evenings.</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script</td><td>Per-minute bills climb in spring; many take messages instead of booking estimates</td></tr>
<tr><td>Missed-call text-back</td><td>Catches callers who hang up; plenty of homeowners would rather text a photo of their yard anyway</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, books estimates, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up properly</td></tr>
</tbody>
</table>
<p>Prices for each are compared in our ${A("/guides/fence-company-answering-service-cost", "fence company answering service cost guide")}, and if you're choosing between AI vendors, see ${A("/guides/best-ai-answering-service-for-fence-companies", "the best AI answering services for fence companies")}.</p>
<p>A setup that works for most small fence companies: the office (or you) answers first, AI picks up anything you can't, and anyone who hangs up gets a text within a minute asking for their address and what kind of fence they want. TableTurnerr sets this up for fence companies. You can hear the AI side by calling our demo line at {{DEMO}} and asking for a quote on a cedar privacy fence like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull last April or May separately, and the week after your last big wind storm. Those are the numbers that matter most.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got their fence done. You'll learn your "never came back" rate fast.</li>
<li>Pull your signed jobs from Jobber, Housecall Pro or your spreadsheet and work out your real average job, repairs included.</li>
<li>Put the numbers in the formula above, then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For fence companies we set up AI answering that takes several calls at once, picks up when you're on another call, books estimates, texts you a summary and forwards urgent storm calls by your rules, plus ${A("/marketing/fence-companies/missed-call-text-back", "missed-call text-back for fence companies")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a fence company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (20 calls a week, 25% missed, half never return, 60% new, 30% close, $4,500 average job) that's about $2,000 a week."],
      ["How many calls do fence companies miss?", "There's no good fence-only figure. Invoca's 2026 report found a person answered 52% of inbound calls across nine home-service categories, not including fencing. Your phone provider's call log will tell you your own rate, and that's the number to use."],
      ["Why does the spring rush cost so much more?", "Several things get worse at once: about twice the calls, a higher miss rate because you're out on estimates and installs, and callers who won't wait because other fence companies are answering. With example numbers, a normal week loses about $2,000 and a spring week about $7,800."],
      ["Are storm repair calls worth answering if the jobs are small?", "Usually yes. Even with a repair-heavy mix averaging about $2,130 a job in the example, a storm week of missed calls is worth around $8,400. And the repair customer is often the one who calls you for a full replacement later, with neighbors who saw your truck."],
      ["Is an answering service worth it for a fence company?", "Usually, if one saved fence a month or two covers the cost. Live services can get expensive in spring when billed by the minute. AI answering handles several calls at once. A missed-call text-back is the cheapest safety net. Run the math with your own numbers first."],
      ["What average job value should I use in the math?", "Your own blended average, repairs included. For reference, Ergeon, a fence installer, says most homeowners pay about $4,500 for a wood fence based on its 2026 installs, and Inch Calculator puts the average fence repair at $550."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-fence-companies",
    path: "/guides/after-hours-calls-for-fence-companies",
    title: "After-Hours Calls for Fence Companies: Storm Triage Rules",
    description: "After-hours fence calls: who gets woken up when a storm drops a fence with a dog in the yard, what callers hear, what you get texted, which answering fits.",
    h1: "After-hours calls for fence companies: storm-downed fences, loose dogs and evening quote calls",
    lede: "Most after-hours fence calls aren't emergencies; they're homeowners pricing a fence after work, and they're still new jobs. A few are urgent: a storm knocked the fence flat and the dog is loose, a pool gate won't close, or a section is lying on a car. The fix is a short set of rules: forward the urgent few to whoever is on call, and answer, book and summarize everything else in a text you read in the morning.",
    eyebrow: "Fence company phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a fence-down storm call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) A fence down with a pet or child at risk of getting out, a pool fence or gate that no longer closes, or a section lying on a car, house, sidewalk or road: forward to the on-call phone. (2) Everything else (leaning sections, broken gates, storm damage with nothing loose, new fence quotes, HOA questions): answer, get the address and details, book an estimate, and text the owner a summary. (3) Nobody gets woken up for a quote. Voicemail can't follow those rules. AI answering can, for several callers at once, and text-back catches the ones who hang up.</p></div>

<p>Fence companies don't usually think of themselves as an emergency trade, and most nights you're right. But the night after a wind storm, someone is standing in the yard holding a dog by the collar, looking at three panels on the ground. Right now, nothing decides which of your evening calls are worth a phone call back tonight, and the rest sit in voicemail while the homeowner keeps dialing.</p>

<h2>How many fence calls come after hours?</h2>
<p>Check your own call log first: count calls after 6 p.m. and on weekends over the last three months. Across the trades, ${ST_CALLS()} shows 10.7% to 12.1% of calls arrive outside normal hours, about 1 in 8, and steady from quarter to quarter. Fence buyers lean toward evenings and weekends, because that's when people walk the yard and talk about the project, so your share may be higher.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 3 of your 20 weekly calls come in after hours and go to voicemail.<br>
3 calls × 40% who book someone else before you call back = 1.2 lost callers<br>
1.2 × 60% who are real new customers = 0.72 lost leads<br>
0.72 × 30% close rate = 0.22 lost jobs<br>
0.22 × $4,500 average job = <strong>about $970 a week</strong>, or roughly $3,900 a month, going to whoever answered.</p></div>
<p>After a storm the share of urgent calls jumps, and so does the share who call someone else. The full formula, including spring and storm weeks, is in our guide to ${A("/guides/missed-call-cost-for-fence-companies", "what a missed call costs a fence company")}.</p>

<h2>What counts as a fence emergency after hours?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your answering service, AI or family member follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Fence blown down, dog (or kids) can get out right now</td><td>Caller told to keep the pet inside or on a leash; forwarded to on-call for a temporary panel or first-thing visit</td><td>On-call person</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Pool fence or pool gate down or won't latch</td><td>Caller told to keep children and pets away from the pool; forwarded</td><td>On-call person</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>Section lying on a car, house, sidewalk or road</td><td>Caller told not to lift it alone if it's heavy or tangled; forwarded, or booked as first call if nobody picks up</td><td>On-call person</td><td>Live call plus text</td></tr>
<tr><td>Commercial or job-site security fence or gate down</td><td>Forwarded</td><td>On-call person</td><td>Live call plus text</td></tr>
<tr><td>Leaning section, broken post, gate dragging, nothing loose</td><td>Answered, details and photos requested by text, repair visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>"How much for a 6-foot privacy fence?"</td><td>Estimate booked; caller asked for address, rough footage and material</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Existing customer asking about an install date</td><td>Message taken, callback promised</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>Honest note: the late-night temporary fix rarely pays much on its own. Many fence owners do it anyway, because the family you helped keep the dog in tonight is the family who hires you for the new fence and tells the neighbors. And nobody digs new post holes at night: permanent repairs wait for daylight and, where needed, an 811 utility locate.</p>

<h2>What should the caller hear?</h2>
<p>The caller is worried and maybe chasing a dog. They need a real answer, a sense that someone is on it, and a time. Something like:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is your fence down right now with a pet or child who could get out, or near a pool?"</li>
<li><strong>If yes:</strong> "Okay. Please keep the dog inside or on a leash, and keep everyone away from the pool. Don't try to lift heavy sections alone. I'm connecting you to our on-call person now."</li>
<li><strong>If no:</strong> "Got it. I can book someone to come look. What's the address, and can you text us a photo of the damage?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If anything changes tonight, call back and say it's urgent."</li>
</ul>
<p>What not to do: promise a crew in an hour you can't send, quote a price for a fence nobody has measured, or say anything about what insurance or the neighbor will pay for.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds over coffee, not a voicemail you have to play back:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 9:48 p.m. Dana, 27 Birch Ln. Wind took down two panels of 6 ft wood privacy fence on the back line, posts snapped at ground level. Dog kept inside for now, no pool. Wants repair or replacement quote. Booked 8:00 a.m. visit tomorrow. Photo sent. Callback (555) 010-0147.</p></div>
<p>Urgent calls get the same text plus the live forward, so even if you miss the forwarded call, you know exactly who to call back first.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which one fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Books estimates?</th><th>Handles a storm night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers hang up and dial the next fence company</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through urgent calls</td><td>Often takes a message instead</td><td>Can queue callers; per-minute bills climb</td><td>Cost in busy weeks</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes, texts go out to everyone</td><td>Only works if the homeowner answers the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many fence companies the answer is a mix: AI answering for callers who'll talk to it, text-back for those who hang up. Some homeowners won't talk to an AI but will happily text a photo; our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human voice. Ask how they bill in spring and storm weeks and whether they can book into your calendar or only take messages. Prices are compared in our ${A("/guides/fence-company-answering-service-cost", "fence company answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once as a fence down with a dog loose, once as a broken gate, once as a price shopper.</li>
<li>Check what happened. Did the dog call get forwarded? Did the gate call get a booked time? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try ours right now: call our AI receptionist demo line at {{DEMO}}, say a storm knocked your fence down and your dog keeps getting out, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls to try.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/fence-companies/ai-answering-service", "AI answering for fence companies")} with your triage rules: it answers 24/7, takes several calls at once, books estimates, texts you a summary and forwards urgent calls by the rules you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a fence emergency after hours?", "A good rule: a fence down with a pet or child who could get out, a pool fence or gate that no longer closes, a section lying on a car, house, sidewalk or road, or a commercial security fence that's down. Leaning sections, broken gates and quote requests can wait for a booked visit."],
      ["Should a fence company answer the phone at night?", "You don't have to personally. Set rules so urgent calls get forwarded to whoever is on call and everything else gets answered, booked and summarized in a text you read in the morning. The goal is that no caller hits voicemail and you only get woken for real problems."],
      ["What should an after-hours line tell someone whose fence blew down?", "Ask first whether a pet or child could get out or whether a pool is now open. If yes, tell them to keep the pet inside or leashed, keep everyone away from the pool and not to lift heavy sections alone, then connect them to the on-call person. If no, book a visit and ask for a photo by text."],
      ["How many fence company calls come after hours?", "Check your own log for calls after 6 p.m. and on weekends. ServiceTitan's data from its own customers across the trades shows 10.7% to 12.1% of calls come outside normal hours. Fence shoppers often call in the evening, so your share may be higher."],
      ["Is an AI receptionist good for after-hours fence calls?", "It can be, because it answers several calls at once, follows your triage rules, books estimates and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back. Test it with a fake storm call before you rely on it."],
      ["Should after-hours staff quote fence prices?", "No. Whoever answers, person or AI, should book the estimate and collect the address, rough footage, material and photos. Prices depend on measuring the line, the ground and the gates, so that's for you or your estimator."],
    ],
  },

  // ---------------------------------------------------------------- 3. Busy season playbook
  {
    slug: "fence-company-busy-season-playbook",
    path: "/guides/fence-company-busy-season-playbook",
    title: "Fence Company Busy Season Playbook: Spring and Storm Weeks",
    description: "A busy season plan for fence companies: answering every spring call, keeping the estimate and install backlog honest, handling wind-storm weeks and follow-up.",
    h1: "Fence company busy season playbook: the spring rush and storm-damage weeks",
    lede: "In spring, the fence company that answers, books an estimate time on the call and gives an honest install date usually wins the job. The bottleneck is rarely demand; it's one owner who answers the phone, measures every yard and runs the crew. Here's a plan for the phones, the estimate backlog, the install calendar, storm weeks and follow-up, with math you can check against your own numbers.",
    eyebrow: "Fence company seasons", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the spring rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> before spring, make sure every call gets answered (overflow to AI or a service, text-back for hang-ups) and your Google profile is current. When the calls start, book estimate times on the call and collect address, footage, material and photos up front. Do the backlog math every Monday: if estimate requests outrun what you can measure, add quick-quote options and tell people honest dates. After a wind storm, triage repairs by urgency and treat every repair customer as a future replacement. Follow up every estimate in writing, and ask every finished customer for a Google review.</p></div>

<p>You know the feeling: March is quiet, then one warm weekend and the phone doesn't stop. Everyone wants a fence before the pool opens, before the puppy gets bigger, before the summer party. Meanwhile you're the one measuring yards, ordering materials and setting posts. This is a plan you can print and pin up, built around the parts most fence companies lose: the phones, the estimate backlog and the follow-up.</p>

<h2>When is fence busy season, and how big is the jump?</h2>
<p>For most of the country it's spring into early summer, plus the days after any big wind storm. How big the jump is depends on your market, so look at your own call log from last April and May. In our free tools we use 2x normal call volume as the example for a fence company's spring rush. Use your own if you have it.</p>
<p>Two quick calculations tell you where you'll break first:</p>
<div class="callout"><p><strong>Estimates (example numbers):</strong> 40 calls a week in spring, 70% want an estimate = 28 estimate requests a week. One owner doing 4 estimates a day, 5 days a week = 20 a week. You fall 8 behind every week. After 4 weeks, that's 32 people waiting, about a week and a half of estimates, and those homeowners are getting quotes from other companies while they wait.<br><br>
<strong>Installs (example numbers):</strong> the 20 estimates you get to × 30% close = 6 signed fences a week. One crew installing 4 fences a week falls 2 behind each week. After 8 weeks of spring, that's 16 signed jobs in the queue, about 4 weeks of work. Homeowners will wait that long for a company that gave them an honest date. They won't wait for one that went quiet.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-fence-companies", "what a missed call costs a fence company")} walks through the full math. With example numbers, a spring week of missed calls is worth around $7,800.</p>

<h2>The fence company busy season checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Estimates and installs</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Late winter</td><td>Set overflow: you or the office first, then AI or an answering service for a second call, lunch and evenings. Turn on missed-call text-back.</td><td>Write an intake script (address, footage, material, height, gates, HOA, pets, pool). Confirm supplier pricing and stock.</td><td>Check your Google profile: hours, service area, phone, recent photos of finished fences.</td></tr>
<tr><td>First warm weeks</td><td>Answer every call. Book estimate times on the call; don't take "we'll call you back" messages.</td><td>Group estimates by area. Ask for yard photos by text so you can pre-sort.</td><td>Post on your profile: which towns you're booking in and how far out installs are.</td></tr>
<tr><td>Peak spring</td><td>Keep overflow on all day, not just evenings.</td><td>Monday backlog math. Text every waiting homeowner an honest estimate or install date.</td><td>Add photos of finished jobs every week.</td></tr>
<tr><td>Storm week</td><td>Expect a burst of calls in 2 or 3 days. Urgent rules on (loose pets, pools, fences on cars).</td><td>Temporary fixes first, repairs next, replacements quoted after.</td><td>Short post: "We're handling storm repairs in [towns]. Text photos to [number]."</td></tr>
<tr><td>Every week</td><td>Call back every voicemail and hang-up the same day.</td><td>Follow up every sent estimate by text and call.</td><td>Ask every finished customer for a Google review the day the gate is hung.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in spring is "we'll call you back." The homeowner keeps dialing and books whoever answers. Whoever picks up, person or AI, should end every call with a booked estimate time or an honest waitlist spot, plus a text confirming it. ${INVOCA()} found 55% of home-service businesses don't ask leads to book the job on the call. That's free ground to take.</p>
<p>A good office manager is still your best asset; the goal is backup, not replacement. The setup that works for most small fence companies: office answers first, AI or a service answers what they can't, and anyone who hangs up gets a text within a minute. For evenings and storm nights specifically, see our ${A("/guides/after-hours-calls-for-fence-companies", "after-hours rules for fence companies")}.</p>

<h2>The estimate backlog: how to measure more yards</h2>
<ul>
<li><strong>Collect the basics on the call.</strong> Address, rough footage, height, material, number of gates, HOA or not, and photos by text. Half of what you'd learn on site arrives before you leave the house.</li>
<li><strong>Offer a ballpark first.</strong> Many fence companies give a range from photos and satellite views, then confirm on site before signing. It filters out people who wanted a $1,000 fence for 200 feet of cedar.</li>
<li><strong>Cluster by neighborhood.</strong> Four estimates in one subdivision beat four across the county.</li>
<li><strong>Send the quote fast.</strong> Same day by text and email, not "I'll get you numbers next week."</li>
</ul>
<p>Material costs vary a lot. For reference, ${ERGEON()}, says most homeowners pay about $4,500 for a wood fence, and ${HOMEWYSE()} puts installed fence at $33.48 to $53.87 per foot. Your quotes should reflect your own costs, not a national number.</p>

<h2>The install calendar: honest dates beat fast promises</h2>
<p>The fastest way to lose a signed customer in spring is a promised date that slides with no word. Permits, HOA approvals, utility locates and special-order materials all add time. Tell people the real date up front, text them when it changes, and send a reminder the day before the crew shows up so gates are unlocked and dogs are inside. A customer who was kept in the loop forgives a rain delay. One who had to chase you writes the review about it.</p>

<h2>Storm-damage weeks: a different kind of rush</h2>
<p>A wind storm is short and sharp: lots of calls in two or three days, mostly repairs. ${INCH_REPAIR()} puts the average fence repair at $550, posts at $150 to $400 each and gate repairs at $225 to $525. Smaller tickets, but plenty of reasons to take them:</p>
<ol>
<li><strong>Triage by urgency.</strong> Loose pets, open pools and fences on cars or sidewalks first; leaning sections next; quotes after.</li>
<li><strong>Batch by street.</strong> Storm damage clusters. Three repairs on one block is one trip.</li>
<li><strong>Write down the replacement conversation.</strong> If the posts are rotted at the ground, say so in writing with photos. That customer may be next spring's full replacement.</li>
<li><strong>Don't promise anything about insurance or the neighbor's share.</strong> Give clear photos and a written estimate; let them sort out who pays.</li>
</ol>

<h2>Follow-up: where spring jobs are won or lost</h2>
<ul>
<li><strong>Same day:</strong> every caller gets a text with their estimate time and your name.</li>
<li><strong>Day before:</strong> a reminder text, so you don't measure a locked yard.</li>
<li><strong>After the estimate:</strong> follow up over the next two weeks. Homeowners are comparing quotes, checking with an HOA or talking to a neighbor about splitting the cost.</li>
</ul>
<p>Our ${A("/guides/fence-estimate-follow-up", "fence estimate follow-up guide")} has the timing and wording. A CRM that sends those texts for you is what ${A("/marketing/fence-companies/crm-automation", "CRM automation for fence companies")} covers.</p>

<h2>Reviews: the spring advantage that lasts</h2>
<p>A new fence is easy to be proud of, so ask the day the job is done, by text, with a direct link to your Google review page. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way; no discounts for reviews and no filtering out unhappy customers. It can move fast: Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. More in our guide to ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "getting more Google reviews for a fence company")}.</p>
<p>Before spring, run your own numbers through the ${A("/tools/missed-call-calculator?trade=fence-companies", "missed call calculator for fence companies")} to see what one busy month could cost. TableTurnerr can set up the phone side; call our demo line at {{DEMO}} and ask for a fence quote to hear the AI.</p>

<h2>Where we fit</h2>
<p>${WHO} For fence companies we set up the busy-season side: AI answering that takes several calls at once and books estimates, missed-call text-back, estimate follow-up texts, Google review requests after every job and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is busy season for fence companies?", "For most of the country, spring into early summer, plus the days right after a big wind storm. Check your own call log from last April and May. Our free tools use twice normal call volume as the example for a fence company's spring rush."],
      ["How do I keep up with fence estimates in spring?", "Collect address, footage, height, material, gates, HOA status and photos on the first call, cluster estimates by neighborhood, offer a ballpark from photos before the site visit, and send quotes the same day. Do the backlog math weekly: estimate requests minus what you can measure."],
      ["How far out should a fence company book installs?", "As far as your real backlog says, and tell people honestly. Work it out: signed jobs waiting divided by fences your crews install per week. Permits, HOA approvals, utility locates and special-order materials add time, so build those in and text customers when a date changes."],
      ["Are storm repair jobs worth taking for a fence company?", "Usually. Repairs are smaller (Inch Calculator puts the average fence repair at $550), but they cluster by street, they build reviews, and a customer with rotted posts is often next year's full replacement. Triage by urgency: loose pets, open pools and fences on cars first."],
      ["Should a fence company give prices over the phone?", "A ballpark range from photos and a satellite view is common and filters out mismatched budgets. Confirm the real price after measuring on site, since gates, slopes, rock and removal of the old fence change the number."],
      ["When should a fence company ask for reviews?", "The day the job is finished, by text, with a direct link to your Google review page. Ask every customer the same way. Don't offer discounts for reviews and don't filter out unhappy customers; both go against Google's rules."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-fence-company",
    path: "/guides/google-business-profile-suspended-fence-company",
    title: "Fence Company Google Profile Suspended? How to Get It Back",
    description: "Why fence companies' Google profiles get suspended or stuck unverified: keyword names, shown home addresses, extra listings, video fails. Fix it, then appeal.",
    h1: "Fence company Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Fence company profiles usually get suspended for a name stuffed with keywords like \"Vinyl Fence Installation Austin\", a home address showing on a business customers never visit, a second listing for decks, gates or another town, or a phone number that rings a lead company. Fix the cause first, gather documents that match the profile exactly, then file one appeal. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my fence company's Google profile suspended?</h2>
<p>${G_SUSP()} doesn't list every reason, but the appeals tool tells you the one for yours. For fence companies, these are the rules in ${G_GUIDE()} that get broken most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing on a fence company customers never visit</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>"Oak Ridge Fence - Vinyl, Wood &amp; Chain Link Fence Installation Austin"</td><td>Google says "including unnecessary information in your business name isn't permitted": marketing taglines, service descriptions and location details that aren't part of your real name.</td><td>Use only the name on your license, trucks, yard signs and invoices: "Oak Ridge Fence".</td></tr>
<tr><td>A second listing for "Oak Ridge Decks" or "Oak Ridge Gates," or one per town</td><td>"There should only be one profile per business," and service-area businesses should have one profile for the central office with a service area.</td><td>Keep one profile. Add decks and gates as services, and the towns as service areas. A truly separate business with its own registration is a different case.</td></tr>
<tr><td>A P.O. box, a UPS Store box or a virtual office suite</td><td>"P.O. boxes or mailboxes located at remote locations aren't acceptable," and a rented mailing address you don't run the business from isn't eligible.</td><td>Use the address you really run the business from (home, shop or material yard) and hide it if customers don't visit.</td></tr>
<tr><td>A tracking or lead-company number that rings a call center</td><td>"The phone number must be under the direct control of the business," and numbers that redirect people to landing pages aren't allowed.</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>The service area "shouldn't extend farther than about 2 hours of driving time from where your business is based."</td><td>Trim to the towns you really install in.</td></tr>
</tbody>
</table>

<h2>Why fence companies get a closer look</h2>
<p>Fencing is a common target for lead-generation listings: profiles with a generic name like "Fence Company Near Me" and a number that sells your customer's call to whoever pays. Google's guidelines say lead generation agents aren't eligible for a Business Profile of their own. A real fence company with a keyword name, a mailbox address, a forwarding number or a listing in a town where it has no base can look a lot like those from the outside.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, and your towns listed as service areas. Don't copy the keyword-named listing ranking above you. Using the same tricks puts your own profile at risk.</p>

<h2>How to fix a suspended fence company profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra deck, gate or town listings. Swap any forwarding number for a local line.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates and utility bills (electricity, phone, water, internet). The name and address should match the profile. A contractor license, if your state or city issues one for fencing, is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a fence installer based in Round Rock serving Austin-area homes. We removed 'Vinyl, Wood &amp; Chain Link Fence Installation Austin' from the name to match our registration, hid our home address, and deleted a second listing we'd made for our deck work. Attached: LLC registration, contractor license and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, the profiles you manage are suspended and you can't create or claim others. Lift the restriction first, then appeal the profile.</p>

<h2>Stuck unverified: what a fence company's verification video needs</h2>
<p>Many fence companies get offered a video recording. ${G_VIDEO()} sets the rules:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, captured live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at your business address. Avoid empty land or spots with no clear markers. Working from home? Google says you can film landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools you use: a post-hole auger, a post driver, a trailer loaded with panels or pickets, stacks of posts, concrete bags, a string line.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets, like unlocking your branded truck or trailer. You can also show a business permit, invoice or utility bill that matches the profile name.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private info, or other people's faces. Film the yard, not your crew.</li>
</ul>
<p>Google says the review can take up to 5 business days. If it fails, check "Review issues" on the profile and record a new video with everything from the first one plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through it, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>

<h2>What does every week offline cost a fence company?</h2>
<div class="callout"><p><strong>Worked example (example numbers):</strong> say your profile brought 15 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are real fence leads and 30% of those sign at $4,500: 15 × 60% × 30% × $4,500 = <strong>about $12,150 a month</strong>, or roughly $2,800 a week. In spring, double the calls and it doubles. Use your own numbers.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call is answered or texted back, and ask past customers for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your ads.</strong> If your documents say "Oak Ridge Fence LLC," the profile says "Oak Ridge Fence."</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a fence company faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. Our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/fence-companies/google-business-profile", "Google Business Profile management for fence companies")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-fence-companies", "Google Business Profile for fence companies")}.</p>
`,
    faq: [
      ["Why was my fence company's Google Business Profile suspended?", "Common causes are a keyword-stuffed name like Vinyl Fence Installation plus a city, a home address showing on a service-area business, a second listing for decks, gates or another town, a P.O. box or rented mailing address, or a phone number that rings a lead company. The appeals tool shows the reason Google gave."],
      ["Can my fence company have separate Google listings for fences and decks?", "Not if it's the same business. Google says there should only be one profile per business. List decks and gates as services on the one profile. A truly separate company with its own registration and setup is a different case."],
      ["Can I put Vinyl Fence or my city in my fence company's Google name?", "Not unless it's part of your real business name. Google's guidelines don't allow extra information in the name, such as service descriptions, location details or marketing taglines. Use the name on your license, trucks, yard signs and invoices."],
      ["What should a fence company show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, the tools you use such as an auger, post driver and a trailer of materials, and proof you run the business, such as unlocking a branded truck or showing a matching permit or invoice. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. Fix the cause before you appeal and include documents whose name and address match the profile."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my fence company's profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
