// Garage door "blueprint" guides, batch A: phones, cold snaps and Google profiles (added 2026-12-02). Garage door
// version of roofing-a.mjs (missed calls, after hours, busy season) and roofing-d.mjs (suspended profile). The busy
// spell is a cold snap (springs snap, openers struggle) plus holiday weeks; the emergencies are a car stuck inside, a
// door stuck open at night and a broken spring. The ticket is small and urgent, so the math leans on volume, on callers
// who won't wait, and on the door replacement that a spring call sometimes turns into. Sibling pages are linked, not
// repeated: garage-door-answering-service-cost (answering prices), best-ai-answering-service-for-garage-door-companies
// (vendor picks), google-business-profile-for-garage-door-companies (setup), google-business-profile-suspended-service-area
// and /blog/google-business-profile-suspended (general appeal screens).
//
// Queries targeted and intent:
// 1. missed-call-cost-for-garage-door-companies: garage door company missed calls, garage door answering service worth
//    it, cost of missed calls garage door, garage door calls overflow cold weather. Intent: an owner suspects the phone
//    is leaking spring jobs and wants a dollar figure, especially for a cold snap, before paying for answering.
// 2. after-hours-calls-for-garage-door-companies: after hours garage door calls, emergency garage door repair call
//    script, car stuck in garage call, garage door stuck open at night, garage door on-call rules. Intent: an owner tired
//    of 11 p.m. calls about noisy openers wants rules for which night calls get a truck and which get a booked slot.
// 3. garage-door-cold-snap-playbook: broken garage door springs cold weather calls, garage door busy season, how to
//    handle a cold snap garage door company, holiday week garage door calls. Intent: an owner wants a plan for the
//    phones, the spring stock and the trucks for the first days of a hard cold spell.
// 4. google-business-profile-suspended-garage-door-company: garage door company google listing suspended, garage door
//    GBP suspended, garage door verification video, why is my garage door business not on google maps. Intent: a real
//    garage door company caught in Google's spam sweeps (or stuck unverified) wants to know why and how to get back.
//
// Sources read 2026-12-02 (WebFetch/WebSearch): Fixr garage door repair cost guide (published 2026-11-12: repairs
// $150-$600, spring avg $250, single torsion $150-$350, pair $200-$450, emergency $250-$700+, weekend +$75-$150,
// overnight can double labor, new standard door $1,200-$2,500); Spectrum News 1 Milwaukee (2026-01-23, one-person garage
// door company: busier in winter, especially cold snaps; broken springs and openers); CBS 58 Milwaukee (2014-01-27,
// service calls up significantly in a very cold winter, springs the main problem); Plumber magazine online exclusive
// (2026-09-09, written by an AI voice vendor, citing CallRail's 2025 benchmark: home services missed 14% of calls; up to
// 85% of unanswered callers don't call back); Sterling Sky Google Maps spam study (Joy Hawkins, 2022-04-11: 592 of 676
// garage door repair listings examined were removed, 87.6%); Search Engine Roundtable (2020-06-09, Google confirmed it was
// looking into reports of new spammy garage door listings; "thousands" is a consultant's claim); Google blog (2023-06-16, lawsuit over 350+ fraudulent profiles and 14,000+
// fake reviews); CBS News (2025-03-19, Google lawsuit, 10,000+ listings removed, scams clustered in urgent "duress"
// services like locksmiths and towing). Google Business Profile rules (guidelines 3038177, suspensions 4569145, appeals,
// verification 7107242, video 14271705) as read for roofing-d.mjs on 2026-12-01/02. HBR/HubSpot speed-to-lead study and
// BrightLocal 2026 via research/roofer-search-problems-2026-12-02.md.
// Left out as unverifiable: a national figure for how much call volume rises in a cold snap (presets' 1.8x is used and
// labeled as an example), Google Local Services Ads cost per lead for garage doors (covered in the LSA sibling guide),
// any claim that Google treats garage door profiles differently by policy (we only say the category has a long spam
// record), Angi and HomeAdvisor spring pages (403 on fetch). Example inputs match app/lib/trade-presets.ts
// (garage-door-repair: $350 job, 40 calls a week, 55% close, cold snap 1.8x) and are labeled as examples.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens; {{DEMO}} = AI demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources
const FIXR = (t = "Fixr's 2026 garage door repair cost guide") => A("https://www.fixr.com/articles/garage-door-repair-costs-when-to-repair-and-when-to-replace", t);
const SPECTRUM = (t = "Spectrum News 1 in Milwaukee (January 2026)") => A("https://spectrumnews1.com/wi/milwaukee/news/2026/01/23/how-cold-weather-can-impact-garage-doors", t);
const CBS58 = (t = "CBS 58 in Milwaukee") => A("https://www.cbs58.com/news/garage-door-issues-in-the-bitter-cold", t);
const PLUMBERMAG = (t = "a September 2026 trade-magazine column by an AI voice vendor") => A("https://www.plumbermag.com/online_exclusives/2026/09/is-your-approach-to-after-hours-calls-hurting-business", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const STERLING = (t = "a 2022 Sterling Sky study of Google Maps listings") => A("https://www.sterlingsky.ca/google-maps-spam-study/", t);
const SER = (t = "Search Engine Roundtable reported in June 2020") => A("https://www.seroundtable.com/google-investigating-garage-door-spam-29579.html", t);
const G_LAWSUIT = (t = "Google said in a June 2023 lawsuit announcement") => A("https://blog.google/company-news/outreach-and-initiatives/public-policy/legal-action-stop-fake-review-scams/", t);
const CBS_GOOGLE = (t = "CBS News reported in March 2025") => A("https://www.cbsnews.com/news/google-maps-fake-listings-lawsuit-scams/", t);
// Google Business Profile help (read 2026-12-01/02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-garage-door-companies",
    path: "/guides/missed-call-cost-for-garage-door-companies",
    title: "Garage Door Missed Calls: What Each One Costs (Cold Snap)",
    description: "What a missed call costs a garage door company, with a formula you can run on your own call log, and why one cold-snap week can cost about 5x a normal week.",
    h1: "What a missed call costs a garage door company (and what it costs in a cold snap)",
    lede: "A missed call costs a garage door company the value of that caller's job times the odds they would have booked you, and someone with a car stuck behind a dead door almost never waits for a callback. With example numbers, a normal week of missed calls is worth about $650. A cold-snap week is worth about $3,300, because more calls, more misses, more impatient callers and bigger tickets all stack up at once.",
    eyebrow: "Garage door phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every garage door call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. Run it with your own call log. With the example numbers below, a normal week loses about $650 and a cold-snap week loses about $3,300. One spring job is small, so the real cost shows up in volume, in the mornings after the first hard freeze, and in the customer with a 20-year-old door who would have asked you to quote a new one. The fix has to work when three lines ring while you're on a ladder winding a spring.</p></div>

<p>You already know you miss calls. You're in someone's garage with both hands on a winding bar, your office person is on the other line, it's 6:45 a.m. and everyone in town just found out their door won't open. The question is whether those calls cost enough to pay for a fix. Most "missed call statistics" online come from companies selling answering services, so this page gives you the formula and lets you use your own numbers.</p>

<h2>How much does a missed call cost a garage door company?</h2>
<p>Here's the formula. Every input comes from your phone records and your job software:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a cold-snap week). Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, hit voicemail or hung up in under 10 seconds. ${PLUMBERMAG()} cites CallRail's 2025 benchmark: home-service businesses missed 14% of calls. A shop where the owner is also the tech often misses more.</li>
<li><strong>Share who never come back.</strong> The same column says up to 85% of callers who don't get through won't call back. Garage door callers are about as impatient as it gets: the car is stuck, or the house is wide open.</li>
<li><strong>Share who are new customers with real work.</strong> Take out existing customers, parts suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers: of the real leads, how many book and pay?</li>
<li><strong>Your average job</strong> across everything: springs, cables, openers, off-track doors, tune-ups.</li>
</ol>
<p>For reference, ${FIXR()} puts most garage door repairs at $150 to $600, a spring replacement at a $250 national average, and a new standard residential door at $1,200 to $2,500. Use your own blend.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 40 calls a week.<br>
40 calls × 20% missed = 8 missed calls<br>
8 × 60% who never come back = 4.8 lost callers<br>
4.8 × 70% who are real new customers = 3.36 lost leads<br>
3.36 × 55% close rate = 1.85 lost jobs<br>
1.85 × $350 average job = <strong>about $650 a week</strong>, or roughly $2,600 over a four-week month.</p></div>
<p>If that looks high, lower the inputs you doubt and run it again. Even with cautious guesses, most garage door shops lose at least a few jobs a month to the phone, and a couple of spring jobs pays for most phone fixes.</p>

<h2>Why a cold snap costs so much more</h2>
<p>Springs wear a little with every open and close, and parts break more easily in deep cold, so doors that worked fine yesterday stop a foot off the ground. A one-person garage door company told ${SPECTRUM()} that work gets a lot busier in winter, especially during cold snaps, with broken springs and openers that malfunction. A Milwaukee shop owner told ${CBS58()} years earlier that service calls were up significantly in a very cold winter and that springs were the main problem. Neither gives a national figure, so check your own call log from last January.</p>
<p>Now run the same formula, changing only what really changes in a cold-snap week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Cold-snap week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>40</td><td>72</td><td>About 1.8x: springs snap across town in the same few mornings</td></tr>
<tr><td>Share missed</td><td>20%</td><td>35%</td><td>Calls bunch up between 6 and 9 a.m. when people try to leave for work</td></tr>
<tr><td>Share who never come back</td><td>60%</td><td>75%</td><td>The car is stuck; they call the next company on Google within minutes</td></tr>
<tr><td>Share who are real new customers</td><td>70%</td><td>80%</td><td>Most cold-snap callers have never needed you before</td></tr>
<tr><td>Close rate</td><td>55%</td><td>55%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$350</td><td>$400</td><td>More weekend and evening visits (Fixr: weekend service can add $75 to $150) and more "replace both springs" jobs</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $650</strong></td><td><strong>about $3,300</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Cold-snap week math:</strong> 72 calls × 35% missed = 25.2 missed. 25.2 × 75% gone = 18.9. 18.9 × 80% real new customers = 15.1 lost leads. 15.1 × 55% close rate = about 8.3 jobs. 8.3 × $400 = <strong>about $3,300</strong> from one week.</p></div>
<p>That's the cold-snap multiplier: 1.8x the calls, 1.75x the miss rate, 1.25x the share who don't come back, about 1.14x the share who are real leads and about 1.14x the ticket. Multiplied together, that's roughly 5x a normal week, on exactly the mornings you're busiest in the field.</p>
<h3>The job you never got to quote</h3>
<p>The spring is often not the whole story. Some of those callers have a door that's 20 years old and dented. If 1 in 10 of the 8.3 lost cold-snap customers would have bought a new door within a year at $1,800 (an example inside Fixr's range), that's another 0.83 × $1,800 = about $1,500 you never saw. Use your own replacement rate.</p>
<p>Want this done with your numbers and a garage door preset already filled in? The ${A("/tools/missed-call-calculator?trade=garage-door-repair", "missed call calculator for garage door companies")} does it in a minute.</p>

<h2>Why garage door companies miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is the tech.</strong> Plenty of garage door companies are one or two trucks. You can't answer while you're tensioning a torsion spring.</li>
<li><strong>Calls arrive in clumps.</strong> The first frozen morning, everyone finds out at the same time. One office line can only take one call.</li>
<li><strong>Nights, weekends and holidays.</strong> Doors fail when people get home and when they try to leave. Our ${A("/guides/after-hours-calls-for-garage-door-companies", "after-hours rules for garage door calls")} cover what to do with them.</li>
<li><strong>Callers don't leave voicemails.</strong> Someone who has to be at work in 40 minutes wants a person, not a beep.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Garage door answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers with a stuck car hang up and call the next company</td></tr>
<tr><td>A great office person or dispatcher</td><td>Knows your parts, prices, techs and service area. Hard to beat on a normal day.</td><td>One person, one line. The 7 a.m. rush, lunch, nights, holidays.</td></tr>
<tr><td>Live answering service</td><td>A human voice; takes messages and follows a script</td><td>Per-minute bills climb in cold snaps; many take messages instead of booking a time</td></tr>
<tr><td>Missed-call text-back</td><td>Catches callers who hang up; a text with a time often keeps them from dialing the next shop</td><td>Only works if they read and answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, asks your intake questions, books a slot, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up properly</td></tr>
</tbody>
</table>
<p>Our ${A("/guides/garage-door-answering-service-cost", "garage door answering service cost guide")} compares prices, and ${A("/guides/best-ai-answering-service-for-garage-door-companies", "the best AI answering services for garage door companies")} compares vendors.</p>
<p>A practical setup for most small garage door companies: your office person answers first, AI picks up anything they can't (a second call, lunch, after hours), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for garage door companies, and you can hear the AI side by calling our demo line at {{DEMO}} and saying your door won't open and your car is inside.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull last January's coldest week separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got the door fixed and by whom. You'll learn your "never came back" rate fast.</li>
<li>Pull your paid jobs from Jobber, Housecall Pro, ServiceTitan or your spreadsheet and work out your real average ticket.</li>
<li>Put the numbers into the formula above. Then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For garage door companies we set up AI answering that takes several calls at once, picks up when you're on another call, books jobs, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/garage-door-repair/missed-call-text-back", "missed-call text-back for garage door companies")} for customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a garage door company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (40 calls a week, 20% missed, 60% never return, 70% new, 55% close, $350 average job) that's about $650 a week."],
      ["How many calls do home-service businesses miss?", "CallRail's 2025 benchmark, as cited in a trade-magazine column by an AI voice vendor, found home-service businesses missed 14% of calls, and said up to 85% of callers who don't get through won't call back. Check your own call log; one-truck shops often miss more."],
      ["Why does a cold snap cost a garage door company so much more?", "Springs fail across town in the same few mornings, so calls jump, more of them get missed, callers with a stuck car won't wait, more are new customers, and tickets run a bit higher with weekend visits and two-spring jobs. With example numbers that's about 5 times a normal week."],
      ["Do garage door customers leave voicemails?", "Some existing customers do. Many new callers, especially with a car stuck inside or a door stuck open, hang up and call the next company on Google. A text sent within a minute of the missed call catches some of them."],
      ["What average job value should I use in the math?", "Your own average across every paid job. For reference, Fixr's 2026 guide puts most garage door repairs at $150 to $600, a spring replacement at a $250 national average, and a new standard door at $1,200 to $2,500."],
      ["Is an answering service worth it for a garage door company?", "Usually, if it saves a couple of spring jobs a month. Live services billed by the minute get expensive in cold snaps, AI answering handles several calls at once, and missed-call text-back is the cheapest safety net. Run the missed call math with your own numbers first."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-garage-door-companies",
    path: "/guides/after-hours-calls-for-garage-door-companies",
    title: "After-Hours Garage Door Calls: Triage Rules for Night Calls",
    description: "After-hours garage door calls: rules for car-stuck-inside, door-stuck-open and broken-spring calls, what the caller hears, and what gets texted to you.",
    h1: "After-hours garage door calls: who answers at 11 p.m., and what to do with them",
    lede: "Most after-hours garage door calls can wait for a booked morning slot, but a car stuck inside that's needed tonight, a door stuck open on a dark street, or a door hanging off its track can't. The fix is a short set of written rules: those get forwarded to whoever is on call, and everything else gets answered, booked and summarized in a text you read in the morning. Here's how to set that up, and which answering option can follow the rules.",
    eyebrow: "Garage door phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a car-stuck-inside call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) A car stuck inside that's needed before morning, a door stuck open at night, a door off its track or hanging crooked, or a business that can't close its roll-up door: forward to the on-call phone. (2) A broken spring with the door closed and no car needed tonight, a dead opener, noise, or a quote request: answer, ask your intake questions, book a slot, and text the owner a summary. (3) Nobody gets woken up for a quote on a new door. Voicemail can't follow those rules. A live answering service can follow some of them. Missed-call text-back catches hang-ups. AI answering can follow all three, for several callers at once.</p></div>

<p>If you've woken up to five voicemails, two of them from people who already had someone else out, this page is for you. You don't need to answer the phone yourself at midnight. You need something that decides which calls are worth a truck tonight, and that books the rest before the caller dials the next company.</p>

<h2>How many garage door calls come after hours?</h2>
<p>Check your own call log: count calls after 6 p.m., on weekends and on holidays over the last three months, and look hard at the coldest week. Doors fail when people get home and find they can't get in, and early in the morning when they can't get out. A one-person company that offers 24-hour service told ${SPECTRUM()} that winter, and cold snaps especially, get a lot busier.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 8 of your 40 weekly calls come after hours and go to voicemail.<br>
8 calls × 65% who get someone else out before you call back = 5.2 lost callers<br>
5.2 × 75% who are real new customers = 3.9 lost leads<br>
3.9 × 55% close rate = 2.1 lost jobs<br>
2.1 × $350 average job = <strong>about $750 a week</strong>, roughly $3,000 a month, going to whoever answered.</p></div>
<p>And after-hours jobs are often worth more than daytime ones. ${FIXR()} says emergency garage door repairs run $250 to $700 or more, 50% to 100% above standard daytime rates, and that overnight work can double normal labor. The full formula, including cold snaps, is in our guide to ${A("/guides/missed-call-cost-for-garage-door-companies", "what a missed call costs a garage door company")}.</p>

<h2>Which after-hours garage door calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your office, answering service or AI follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>"My car is stuck inside and I need it tonight or before work" (shift worker, medical appointment, airport run)</td><td>Your after-hours fee is stated if you want it to be; call is forwarded to the on-call phone</td><td>On-call tech</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Door stuck open and won't close, at night</td><td>Forwarded; if nobody picks up, booked as the first call in the morning and flagged urgent</td><td>On-call tech</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>Door off its track, hanging crooked, or a cable snapped with the door partly open</td><td>Caller told to keep people, kids and pets out from under the door and not to try to move it; forwarded</td><td>On-call tech</td><td>Live call plus text</td></tr>
<tr><td>A store, warehouse or shop that can't close or lock its overhead door</td><td>Forwarded</td><td>On-call tech</td><td>Live call plus text</td></tr>
<tr><td>Broken spring, door closed, car not needed until later</td><td>Answered, intake questions asked, first available slot booked; offered an emergency visit at your after-hours fee if they want one</td><td>Nobody, unless they choose the emergency visit</td><td>Morning text summary</td></tr>
<tr><td>Opener dead or remote not working, door can still be opened by hand</td><td>Booked for the next available slot</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Noisy door, tune-up, quote for a new door or opener</td><td>Answered and booked, or a callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>One honest note: whether a car stuck inside is worth a midnight truck is your call. Some owners only roll for "needed before 7 a.m.", others take every one because the fee is good and the customer remembers who showed up.</p>

<h2>What should the caller hear?</h2>
<p>The caller is stressed, often standing in a dark garage. They need a real answer, a sense that someone is handling it, and a time. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is your door stuck open, or is there a car inside you need tonight?"</li>
<li><strong>If yes:</strong> "Okay. Please don't try to lift or force the door, and keep everyone out from under it and away from the springs and cables. I'm connecting you to our on-call tech now."</li>
<li><strong>If no:</strong> "Got it. Is the door closed right now? Did you hear a loud bang earlier? I can get someone out first thing. Does 8 a.m. or 10 a.m. work better?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If you can, text back a photo of the springs above the door so our tech brings the right part."</li>
</ul>
<p>What not to say: a repair price before anyone has seen the door, an arrival time you can't keep, or instructions for working on the springs. A flat after-hours service fee is different: if you charge one, say it up front so nobody is surprised.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 10:52 p.m. Dana, 88 Birch Ln. Two-car door, heard a bang around 9 p.m., door closed and won't lift, opener hums. Car inside, not needed until noon. Booked 8:00 a.m. Sent spring photo, looks like one torsion spring. Callback (555) 010-0177.</p></div>
<p>Emergency calls get the same text plus the live forward, so even if you sleep through the forwarded call, you know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Books a slot?</th><th>Handles a cold-snap night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers hang up and dial the next company</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch emergencies through</td><td>Often takes a message instead</td><td>Can queue callers; per-minute bills climb</td><td>Cost in busy weeks; ask how they bill when volume spikes</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes, texts go out to everyone</td><td>Only works if the caller answers the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many garage door companies the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Older homeowners in particular sometimes won't talk to an AI but will happily text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")}. A good live service is a fair choice too if your callers expect a human voice; prices are in our ${A("/guides/garage-door-answering-service-cost", "garage door answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once with a car stuck inside, once with a door stuck open, once as someone wanting a quote on a new door.</li>
<li>Check what happened: did the urgent calls get forwarded? Did the quote get a booked callback? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try this on ours right now: call our AI receptionist demo line at {{DEMO}}, say your spring just snapped and your car is stuck inside, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls to try.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/garage-door-repair/ai-answering-service", "AI answering for garage door companies")} with your triage rules: it answers 24/7, takes several calls at once, asks your intake questions, books jobs, texts you a summary and forwards emergencies by the rules you choose. Missed-call text-back with a texting AI covers customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a garage door emergency after hours?", "A good rule: a car stuck inside that's needed before morning, a door stuck open at night, a door off its track or hanging crooked, a snapped cable with the door partly open, or a business that can't close or lock its overhead door. A broken spring with the door closed and no car needed tonight can usually wait for a booked morning slot."],
      ["Should a garage door company answer the phone at night?", "You don't have to personally. Set rules so real emergencies get forwarded to whoever is on call and everything else gets answered, booked and summarized in a text you read in the morning. The goal is that no caller hits voicemail and you only roll a truck when it's worth it."],
      ["What should an after-hours line tell a caller with a broken spring?", "Not to lift or force the door, and to keep everyone out from under it and away from the springs and cables. Then either forward the call if a car is needed tonight, or book the first morning slot and ask them to text a photo of the springs so the tech brings the right part."],
      ["Should after-hours staff quote prices for garage door repairs?", "Not repair prices, since nobody has seen the door yet. If you charge a flat after-hours or emergency service fee, it's fine and fair to state it up front so the caller can decide."],
      ["How much more do emergency garage door repairs cost?", "Fixr's 2026 guide says emergency garage door repairs run $250 to $700 or more, 50% to 100% above standard daytime rates, with weekend service adding $75 to $150 and overnight work able to double normal labor. Set your own fee and write it into your rules."],
      ["Is an AI receptionist good for after-hours garage door calls?", "It can be, because it answers several calls at once, follows your triage rules, books jobs and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back. Test it yourself with a fake stuck-car call before you rely on it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Cold snap playbook
  {
    slug: "garage-door-cold-snap-playbook",
    path: "/guides/garage-door-cold-snap-playbook",
    title: "Garage Door Cold Snap Playbook: The Broken Spring Rush",
    description: "A plan for the first days of a cold snap for garage door companies: answering every call, intake questions, spring stock math, routing, reviews and holidays.",
    h1: "Garage door cold snap playbook: the phones, the springs and the trucks when the temperature drops",
    lede: "When a hard cold spell hits, worn springs give out across town in the same few mornings, and the garage door company that answers first, books a time on the call and shows up with the right spring gets the job. Here's a plan for before the cold, the first 24 hours and the days after, plus holiday weeks, with math for your phones, your spring stock and your schedule.",
    eyebrow: "Garage door busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the next cold snap",
    content: `
<div class="callout"><p><strong>Short version:</strong> before the cold, set up overflow answering and missed-call text-back, stock up on the springs you install most, and check your Google profile hours. In the first 24 hours, answer every call, ask the same five intake questions, book a time on the call, and ask for a photo of the springs. Days 2 to 4, route jobs by area, text every waiting customer an honest time, and offer two-spring replacements only where they make sense. After each job, ask for a Google review by text. Lead-gen listings win on being first to answer; you win on answering just as fast and being the real local company.</p></div>

<p>You know the morning: it's the first single-digit day of the year, the phone starts at 6 a.m., and by 7:30 you've got more calls than you can run in two days. A one-person company told ${SPECTRUM()} that winter gets a lot busier, especially during cold snaps, with broken springs and openers that act up. This is a plan you can print and pin up, built around the parts most shops lose: the phones, the wrong part on the truck, and the follow-up.</p>

<h2>How many calls does a garage door company get in a cold snap?</h2>
<p>There's no good national number, so look at your own call log from your coldest week last winter. As an example, the free tools on this site assume a cold snap brings about 1.8x a normal week's calls, which turns 40 calls into about 72. The bigger problem is when they come: early mornings, when people try to leave for work and find the door won't move.</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> say 30 of those calls land between 6 and 9 a.m. on the first cold morning. That's 10 calls an hour. If an intake call takes 5 minutes, one person can take about 12 an hour doing nothing else, and calls don't arrive evenly, so the second and third calls ringing at the same moment still go to voicemail.<br><br>
<strong>Springs (example numbers):</strong> springs needed = calls × share that are broken springs × share you book × springs per job. 72 calls × 60% springs × 55% booked = about 24 spring jobs. If you replace in pairs on two-spring doors, plan on up to 48 springs that week, plus spares in the sizes you see most.<br><br>
<strong>Schedule (example numbers):</strong> backlog in days = jobs ÷ (techs × jobs per tech per day). 24 jobs ÷ (2 techs × 5 a day) = <strong>about 2.4 days</strong>. People will wait two days for a company that gave them a confirmed time. They won't wait two hours for one that never called back.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-garage-door-companies", "what a missed call costs a garage door company")} walks through the full math. With example numbers, a cold-snap week of missed calls is worth about $3,300, roughly 5x a normal week.</p>

<h2>The cold snap checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Parts, routing and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before cold season</td><td>Set overflow: office first, then AI or an answering service for a second call, early mornings and after hours. Turn on missed-call text-back.</td><td>Stock the springs, cables and rollers you use most. Write your intake questions and after-hours rules. Decide who's on call.</td><td>Check your Google profile: category, hours, holiday hours, service area, phone, recent photos.</td></tr>
<tr><td>First 24 hours</td><td>Answer every call. Book a time on the call; don't take "we'll call you back" messages.</td><td>Forward real emergencies (car needed now, door stuck open, door off track). Ask each caller to text a spring photo.</td><td>Post a short update: "Broken spring? We're booking same-day and next-day in [towns]. Call or text [number]."</td></tr>
<tr><td>Days 2 to 4</td><td>Call back every voicemail and hang-up. Text anyone you can't reach.</td><td>Route jobs by area. Text each waiting customer an honest arrival window the evening before.</td><td>Add real photos of your trucks and techs on local jobs. Reply to every new review.</td></tr>
<tr><td>Holiday weeks</td><td>Keep overflow on; your own staff may be off while people are home and hosting.</td><td>Publish an on-call schedule. Keep a few spring sets on every truck.</td><td>Set special hours on your Google profile so nobody sees "Closed" when you're answering.</td></tr>
<tr><td>Week after</td><td>Watch for repeat callers who got no answer elsewhere.</td><td>Follow up every door or opener quote you gave during the rush.</td><td>Ask every finished customer for a Google review by text the day of the job.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in a cold snap is the message pad. "Someone will call you back" sounds fine, but the customer keeps dialing, and the next company that answers books them. Whoever picks up, person or AI, should end every call with a booked time and a text confirming it.</p>
<p>A good office person is still your best asset; the goal is to back them up, not replace them. The setup that works for most small garage door companies: office answers first, AI or a service answers anything they can't, and anyone who hangs up gets a text within a minute. Night calls need their own rules; see our ${A("/guides/after-hours-calls-for-garage-door-companies", "after-hours garage door call rules")}. TableTurnerr sets this up for garage door companies; call our demo line at {{DEMO}} and say your spring just snapped to hear how the AI handles it.</p>

<h2>Intake questions that put the right spring on the truck</h2>
<p>A second trip for the right part costs you a job slot on the busiest day of the year. Ask every caller the same questions, whoever answers:</p>
<ol>
<li>Is the door closed or open right now? Is there a car inside you need today?</li>
<li>Single-car or two-car door? How many doors?</li>
<li>Did you hear a loud bang? Does the opener run but the door doesn't lift?</li>
<li>Can you text a photo of the springs above the door and the sticker on the opener?</li>
<li>Roughly how old is the door? (It helps you decide whether to bring a door brochure.)</li>
</ol>
<p>Tell every caller the same safety line: don't lift or force the door, and keep everyone away from the springs and cables until a tech arrives.</p>

<h2>Bigger tickets, honestly</h2>
<p>Cold snaps are when customers are most open to hearing about the rest of the door, which also makes it easy to oversell. ${FIXR()} puts a single torsion spring at $150 to $350 and a pair at $200 to $450. If both springs on a door went in on the same day, they've done the same number of cycles, and replacing the pair can save the customer a second visit, so say that plainly and let them choose. If the door itself is worn out, give a written quote for a new one (Fixr puts a standard residential door at $1,200 to $2,500) and follow up after the rush. Our ${A("/guides/garage-door-estimate-follow-up", "garage door estimate follow-up guide")} has the timing and wording.</p>

<h2>Lead-gen listings and out-of-town call centers</h2>
<p>Garage door repair has a long record of fake and lead-gen listings on Google Maps: ${STERLING()} found 592 of the 676 garage door repair listings it tracked were later removed by Google. In a cold snap, some of your neighbors will call a number that routes to a call center and sells the job to whoever's free. You can't stop that, but you can beat it:</p>
<ol>
<li><strong>Answer as fast as they do.</strong> They're built to pick up every call. If yours goes to voicemail, you've handed them the job.</li>
<li><strong>Be visibly local.</strong> Reviews from neighbors that name their town, photos of your trucks on local streets, a real name customers see on the truck that shows up.</li>
<li><strong>Be clear on price.</strong> State your service fee and after-hours fee up front and put the repair price in writing before you start.</li>
<li><strong>Keep your own profile clean.</strong> In a spammy category, a real company can get swept up too; see our guide to a ${A("/guides/google-business-profile-suspended-garage-door-company", "suspended garage door Google profile")}.</li>
</ol>

<h2>Reviews: the cold-snap advantage that lasts</h2>
<p>Every door you fix in a cold snap is a review you can ask for. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day of the job, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers: both break Google's rules. It can move fast: Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. More in our guide to ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "getting more Google reviews as a garage door company")}.</p>
<p>Before the next cold spell, run your numbers through the ${A("/tools/missed-call-calculator?trade=garage-door-repair", "missed call calculator for garage door companies")} to see what one bad week could cost.</p>

<h2>Where we fit</h2>
<p>${WHO} For garage door companies we set up the cold-snap side: AI answering that takes several calls at once and asks your intake questions, missed-call text-back, quote follow-up texts, Google review requests after every job and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["Why do garage door springs break more in cold weather?", "Springs wear with every open and close, and parts break more easily in extreme cold. Garage door companies interviewed by local news in Milwaukee in 2014 and 2026 said winter, and cold snaps especially, bring a lot more broken-spring and opener calls. There's no reliable national figure, so check your own call log."],
      ["How should a garage door company prepare for a cold snap?", "Before the cold, set up overflow answering and missed-call text-back, stock the springs and cables you use most, write intake questions and after-hours rules, and check your Google profile hours. In the rush, book a time on every call, ask for a spring photo, route by area and text honest arrival windows."],
      ["How many springs should I stock for a cold snap?", "Work it out: calls times the share that are broken springs times the share you book times springs per job. With example numbers, 72 calls, 60% springs and 55% booked is about 24 jobs, or up to 48 springs if you replace in pairs. Add spares in the sizes you see most."],
      ["Should I replace both garage door springs when one breaks?", "Often it makes sense on a two-spring door, since both have done the same number of cycles, and Fixr's 2026 guide puts a pair at $200 to $450 versus $150 to $350 for one torsion spring. Explain the reason plainly and let the customer choose."],
      ["How do I compete with lead-gen garage door listings in a busy week?", "Answer every call as fast as they do, book a time on the call, state your fees up front, and look like the local company you are, with neighbor reviews, local photos and your name on the truck. Keep your own Google profile inside the rules so you don't get swept up in spam cleanups."],
      ["What should I do differently in holiday weeks?", "Keep overflow answering on, publish an on-call schedule, keep spring sets on every truck, and set special holiday hours on your Google profile so customers don't see Closed when you're actually answering."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-garage-door-company",
    path: "/guides/google-business-profile-suspended-garage-door-company",
    title: "Garage Door Company Google Profile Suspended? How to Fix It",
    description: "Why real garage door companies get suspended on Google: a spam-heavy category, keyword names, city listings, lead-gen numbers. Fix it, appeal and verify.",
    h1: "Garage door company's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Garage door repair is one of the most spammed categories on Google Maps, so real companies get looked at hard and sometimes swept up. Profiles usually get suspended for a name stuffed with keywords like \"24/7 Garage Door Repair Phoenix\", a listing for every city, a mailbox address, a public home address on a service-area business, or a tracking number from a lead company. Fix the cause, gather documents that match the profile, then file one appeal. If you're stuck unverified, the fix is usually a better video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone number), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and parts, and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why are garage door companies' Google profiles suspended so often?</h2>
<p>Because the category has been flooded with fake listings for years. ${STERLING()} tracked ranking listings across 16 industries: of 676 garage door repair listings, Google later removed 592, or 87.6%, against 42.1% of locksmith listings and 28.2% of handyman listings in the same study. ${SER()} that Google confirmed it was looking into reports of a wave of new spammy garage door listings across the country (a local search consultant put the count in the thousands). ${G_LAWSUIT()} that one operation had posted more than 350 fraudulent Business Profiles and propped them up with more than 14,000 fake reviews, and ${CBS_GOOGLE()} that another Google lawsuit followed the removal of more than 10,000 listings, with scams clustered in urgent services such as locksmiths and towing.</p>
<p>A garage door call is just as urgent: a car stuck inside, a door that won't close. So Google's systems look hard at profiles in this space, and a real company that happens to share a pattern with the spammers can get caught in the same net. ${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines; the appeals tool shows the reason for yours.</p>

<h2>What on my garage door profile breaks Google's rules?</h2>
<p>These are the rules in ${G_GUIDE()} that garage door profiles break most, often without the owner knowing:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Precision Doors - 24/7 Garage Door Repair &amp; Spring Replacement Phoenix"</td><td>Google lists service information, location information and marketing taglines among things you can't add to a business name.</td><td>Use only the name on your license, trucks and invoices: "Precision Doors".</td></tr>
<tr><td>A separate listing for each city you serve, or one for openers and one for doors</td><td>"There should only be one profile per business," and only one per real location with its own staff.</td><td>Keep one profile for your base. Add the cities as service areas and openers, springs and new doors as services.</td></tr>
<tr><td>Your home address showing on a company customers never visit</td><td>A service-area business "should hide your business address from customers."</td><td>Clear the address from public view and set service areas instead.</td></tr>
<tr><td>A UPS Store box, a P.O. box or a virtual office</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a virtual office you don't work from isn't eligible.</td><td>Use the address you really run the business from, usually home or a shop, and hide it if customers don't visit.</td></tr>
<tr><td>A lead company's tracking number, or a number that rings a call center</td><td>The number "must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns your trucks really cover.</td></tr>
</tbody>
</table>
<p>Two garage-door-specific traps: if a "marketing partner" created your profile and owns it, you may not even control the account that got suspended, so make sure you're the owner. And never buy an already-verified profile. The 2025 Google lawsuit CBS News reported on accuses a network of creating and selling fake business profiles on Google Maps, along with fake reviews.</p>

<h2>How to fix a suspended garage door profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra city or service listings. Swap any lead-company number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills (electricity, phone, water, internet). The name and address should match the profile. A contractor's license, if your state issues one for garage door work, is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a two-truck garage door repair company based in Mesa serving the East Valley. We removed '24/7 Garage Door Repair Phoenix' from the name to match our LLC, hid our home address, and deleted a second listing a former marketing company made for Chandler. Attached: LLC registration, city business license and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a garage door verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many garage door companies get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The tools and parts you work with: winding bars, a rack of torsion springs, cables, rollers, opener boxes, a ladder on the truck.</li>
<li><strong>Proof you run it.</strong> Yourself doing the work or getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status. Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't edit your name, address or category while you wait.</p>

<h2>What does every week offline cost a garage door company?</h2>
<div class="callout"><p><strong>Example (swap in yours):</strong> say your profile brought 20 calls a month before it went dark (check the calls figure in your profile's performance report). If 70% are real repair calls and 55% of those book at a $350 average job: 20 × 70% × 55% × $350 = about <strong>$2,700 a month</strong>, or roughly $620 a week. In a cold snap it's more, because that's when people search "garage door repair near me" in a hurry.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and ask past customers for referrals. Our ${A("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")} covers the phones side.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says not to create a new Business Profile for the same business.</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't fight spam with spam.</strong> If a fake competitor has a keyword name, copying it puts your own profile at risk.</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a garage door company faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}: our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/garage-door-repair/google-business-profile", "Google Business Profile management for garage door companies")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-garage-door-companies", "Google Business Profile for garage door companies")}.</p>
`,
    faq: [
      ["Why was my garage door company's Google Business Profile suspended?", "Common causes are extra words in the name like 24/7, services or city names, a listing for each city, a P.O. box or virtual office, a home address shown on a service-area business, or a lead company's tracking number. Garage door repair is also a heavily spammed category, so real profiles get extra scrutiny. The appeals tool shows Google's reason."],
      ["Is garage door repair really a spam category on Google Maps?", "Yes. A 2022 Sterling Sky study found Google later removed 592 of 676 garage door repair listings it tracked, 87.6%, against 42.1% for locksmiths and 28.2% for handymen in the same study. In 2020 Google confirmed it was looking into reports of a wave of new spammy garage door listings."],
      ["Can a garage door company have a Google listing in every city it serves?", "No, unless you have a real, staffed location in each one. Google allows one profile per business per real location. List the other cities as service areas, which Google says shouldn't go beyond about 2 hours of driving from your base."],
      ["What should a garage door company show in a verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, your tools and parts such as springs, cables and winding bars, and proof you run the business, like unlocking a branded van or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I buy a verified Google profile or make a new one?", "No to both. A 2025 Google lawsuit accuses a network of creating and selling fake business profiles on Google Maps, and Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my garage door profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
