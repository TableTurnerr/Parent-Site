// Plumbing "blueprint" guides, batch A: phones and hard freezes (added 2026-12-02). Plumbing version of roofing-a.mjs:
// the busy spell is a hard freeze (frozen lines while it's cold, burst pipes when it thaws), the emergencies are burst
// pipes, sewage backups, no water and leaking water heaters, and the average ticket is small, so the math leans on
// volume and on keeping the customer for the next, bigger job. Sibling pages are linked, not repeated:
// plumbing-answering-service-cost (answering prices), best-ai-answering-service-for-plumbers (vendor picks),
// missed-call-text-back-vs-ai-receptionist, speed-to-lead-home-services, google-business-profile-for-plumbers.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-plumbers: plumbers missing calls, missed calls plumbing business, plumbing answering
//    service worth it, cost of missed calls plumber, freeze week calls. Intent: an owner suspects the phone is leaking
//    jobs and wants a dollar figure, especially for a freeze week, before paying for answering.
// 2. after-hours-calls-for-plumbers: after hours plumbing calls, emergency plumbing call script, plumbing on-call
//    rules, what counts as a plumbing emergency, after hours plumbing answering service. Intent: an owner tired of
//    2 a.m. calls about dripping faucets wants rules for which night calls get a truck and which get a booked slot.
// 3. plumbing-freeze-playbook: plumbing calls after a hard freeze, burst pipe calls overwhelmed, frozen pipe
//    marketing, how to handle a freeze as a plumber. Intent: an owner wants a plan for the freeze and the thaw so the
//    phones, the waitlist and the trucks hold up.
//
// Sources read 2026-12-02: State Farm newsroom "Winter water woes" (2026-01-20) and "Water & ice: not so nice"
// (2022-12-21); Fixr emergency plumbing costs (2026-10-31) and water heater install cost (2026-01-27); Plumber magazine
// online exclusive on after-hours calls (2026-09-09, written by an AI voice vendor, citing CallRail's 2025 benchmark and
// HomeServe's 2025 survey); CBS Texas (2021-02-17, Winter Storm Uri) and CBS Colorado (2013-01-16) freeze stories;
// HBR/HubSpot speed-to-lead study via research/roofer-search-problems-2026-12-02.md. Example inputs match
// app/lib/trade-presets.ts (plumbing: $400 job, 50 calls a week, 55% close, hard freeze 2.5x) and are labeled as
// examples. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}}; {{DEMO}} = AI demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources
const SF_2026 = (t = "State Farm (January 2026)") => A("https://www.statefarm.com/newsroom/news-releases/winter-water-woes", t);
const SF_2022 = (t = "State Farm's 2022 frozen-pipe numbers") => A("https://www.statefarm.com/newsroom/news-releases/water-ice-not-so-nice", t);
const FIXR_EMERG = (t = "Fixr's 2026 emergency plumbing cost guide") => A("https://www.fixr.com/articles/emergency-plumbing-costs-an-in-depth-guide-to-repairs-and-insurance", t);
const FIXR_WH = (t = "Fixr (2026)") => A("https://www.fixr.com/costs/install-water-heater", t);
const PLUMBERMAG = (t = "a September 2026 Plumber magazine column") => A("https://www.plumbermag.com/online_exclusives/2026/09/is-your-approach-to-after-hours-calls-hurting-business", t);
const CBS_TX = (t = "CBS Texas reported") => A("https://www.cbsnews.com/texas/news/texas-plumber-calls-24-hours", t);
const CBS_CO = (t = "CBS Colorado reported") => A("https://www.cbsnews.com/colorado/news/plumbers-see-calls-double-after-the-deep-freeze/", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-plumbers",
    path: "/guides/missed-call-cost-for-plumbers",
    title: "Missed Calls for Plumbers: What Each One Costs (Freeze Math)",
    description: "What a missed call costs a plumbing company, with a formula you can run on your own call log, and why a hard-freeze week can cost over 10x a normal week.",
    h1: "What a missed call costs a plumber (and what it costs in a freeze week)",
    lede: "A missed call costs a plumber the value of that caller's job times the odds they would have booked with you, and someone with water on the floor doesn't wait for a callback. With example numbers, a normal week of missed calls is worth about $790. A hard-freeze week can be worth about $10,000, because more calls, more misses, more impatient callers and bigger repairs all stack up at once.",
    eyebrow: "Plumbing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every plumbing call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. Run it with your own call log. With the example numbers below, a normal week loses about $790 and a hard-freeze week loses about $10,000. A single plumbing ticket is small, so the real cost shows up in volume, in freeze weeks, and in the customer who would have called you again for the water heater. The fix has to work when three lines ring while your only tech is under a sink.</p></div>

<p>You already know you miss calls. You're under a house in a crawl space, your dispatcher is on the other line, it's Sunday night. The question is whether it costs enough to pay for a fix. Most "missed call statistics" online come from companies selling answering services, so this page gives you the formula and lets you plug in your own numbers.</p>

<h2>How much does a missed call cost a plumber?</h2>
<p>Here's the formula. Every input comes from your phone records and your job software:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a freeze week). Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail, or hung up in the first few seconds. Writing in ${PLUMBERMAG("Plumber magazine")}, a vendor that sells AI voice agents cited CallRail's 2025 benchmark: home-service businesses missed 14% of calls. Your number is probably different, so count it.</li>
<li><strong>Share who never come back.</strong> The same column says up to 85% of callers who don't get an answer don't call back. That's a vendor figure. Plumbing callers with an active leak are some of the least patient callers there are, so expect it to be high.</li>
<li><strong>Share who are new customers with real work.</strong> Take out existing customers, supply houses, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers who reach you. For service calls this is usually high, because people calling a plumber mostly need one today.</li>
<li><strong>Your average ticket</strong> across everything you book, drain calls and water heater swaps together.</li>
</ol>
<p>On job size: ${FIXR_EMERG()} puts a typical standard burst-pipe repair at $600 to $800, with after-hours rates 50% to 100% higher than daytime. ${FIXR_WH("Fixr (2026)")} puts the national average water heater installation around $1,400. Most of your tickets are smaller drain, toilet and faucet calls, which is why the example below uses a blended $400. Use your own blend.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 50 calls a week.<br>
50 calls × 20% missed = 10 missed calls<br>
10 × 60% who never come back = 6 lost callers<br>
6 × 60% who are real new customers = 3.6 lost leads<br>
3.6 × 55% close rate = 1.98, about 2 lost jobs<br>
1.98 × $400 average ticket = <strong>about $790 a week</strong>, or roughly $3,200 over a four-week month.</p></div>
<p>That can look small next to a roofer's or a remodeler's numbers. It isn't, for two reasons. First, $3,200 a month is about $38,000 a year of work you already paid to make the phone ring. Second, plumbing customers come back. The family whose toilet you fixed in March is the one who calls you, not a stranger, when the water heater dies in November. A missed first call loses the whole relationship.</p>

<h2>Why a hard-freeze week costs so much more</h2>
<p>A hard freeze changes everything at once. When Winter Storm Uri hit Texas in February 2021, ${CBS_TX()} one Benjamin Franklin Plumbing location took more than 2,200 calls in 24 hours. In a smaller 2013 cold snap, ${CBS_CO()} Denver plumbing companies saw calls more than double. Those are big events; check your own call log from the last freeze for your number.</p>
<p>Now run the same formula, changing only what really changes in a freeze week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Freeze week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>50</td><td>125</td><td>The example preset: 2.5x a normal week</td></tr>
<tr><td>Share missed</td><td>20%</td><td>40%</td><td>One dispatcher can't answer four lines</td></tr>
<tr><td>Share who never come back</td><td>60%</td><td>70%</td><td>Water is on the floor; they keep dialing down the list</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>80%</td><td>Freeze calls are mostly homeowners you've never served</td></tr>
<tr><td>Close rate</td><td>55%</td><td>55%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average ticket</td><td>$400</td><td>$650</td><td>Burst-pipe repairs run bigger (inside Fixr's $600 to $800 typical range)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $790</strong></td><td><strong>about $10,000</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Freeze week math:</strong> 125 calls × 40% missed = 50 missed. 50 × 70% gone = 35. 35 × 80% real new customers = 28 lost leads. 28 × 55% close rate = 15.4 jobs. 15.4 × $650 = <strong>about $10,000</strong> from one week.</p></div>
<p>That's the freeze multiplier: 2.5x the calls, 2x the miss rate, about 1.17x the share who don't come back, 1.33x the share who are new and 1.6x the ticket. Multiply them and you get roughly 12 to 13 times a normal week.</p>
<p>One honest caveat: in a real freeze you can't fix every pipe this week, answered or not. But an answered caller can be told how to shut off the main, put on a dated waitlist and kept. A caller who hits voicemail is gone, and so is the repipe estimate and the water heater a few years later.</p>
<p>Want this done with your numbers and a plumbing preset already filled in? The ${A("/tools/missed-call-calculator?trade=plumbing", "missed call calculator for plumbers")} does it in a minute.</p>

<h2>Why plumbers miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is also the tech.</strong> You can't answer with your hands in a drain line or a torch lit.</li>
<li><strong>One dispatcher, one line.</strong> When three calls land at once, two go to voicemail no matter how good your office person is.</li>
<li><strong>Nights and weekends.</strong> Pipes burst and sewers back up on their own schedule. Our ${A("/guides/after-hours-calls-for-plumbers", "guide to after-hours plumbing calls")} covers which ones deserve a truck.</li>
<li><strong>Callers don't leave voicemails.</strong> Someone standing in an inch of water wants a person now. A voicemail greeting tells them to call the next plumber.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Plumbing answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers with a leak hang up and dial the next plumber</td></tr>
<tr><td>A great dispatcher or office manager</td><td>Knows your techs, your customers and your schedule. Hard to beat on a normal day.</td><td>One person, one line. Freeze weeks, lunch, nights.</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script and patches emergencies through</td><td>Per-minute bills climb in a freeze; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>Catches people who hang up; a text with "shut your main off, we're on it" calms them down</td><td>Only works if they read and answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, books slots, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Our ${A("/guides/plumbing-answering-service-cost", "plumbing answering service cost guide")} compares live and AI prices for quiet months and full coverage. If you're choosing between AI vendors, see ${A("/guides/best-ai-answering-service-for-plumbers", "the best AI answering services for plumbers")}.</p>
<p>A practical setup for most small plumbing shops: your dispatcher answers first, AI picks up anything they can't (a second call, lunch, after hours), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for plumbers, and you can hear the AI side by calling our demo line at {{DEMO}} and saying a pipe just burst under your kitchen sink.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull your last freeze week separately. That's the number that matters most. Our ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")} shows what to do with it.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull your booked jobs from Jobber, Housecall Pro, ServiceTitan or your spreadsheet and work out your real average ticket.</li>
<li>Put the numbers into the formula above, then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For plumbers we set up AI answering that takes several calls at once, picks up when you're on another call, books jobs, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/plumbing/missed-call-text-back", "missed-call text-back for plumbers")} for customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a plumbing company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average ticket. With example numbers (50 calls a week, 20% missed, 60% never return, 60% new, 55% close, $400 average ticket) that's about $790 a week, or roughly $3,200 a month."],
      ["How many calls do plumbers miss?", "It varies a lot by shop. A vendor writing in Plumber magazine cited CallRail's 2025 benchmark, which found home-service businesses missed 14% of calls. Freeze weeks and one-person shops miss far more. Count your own in your phone provider's call log."],
      ["Why does a freeze week cost so much more?", "Several things get worse at once: more calls, a higher miss rate, callers who keep dialing until someone answers, more of them are new customers, and burst-pipe repairs run bigger than an average drain call. Multiplied together, the example comes out around 12 to 13 times a normal week."],
      ["Do people leave voicemails for plumbers?", "Existing customers often do. New callers with water on the floor or sewage backing up usually hang up and call the next plumber. A text sent within a minute of the missed call catches some of them, especially if it tells them to shut off the main water valve."],
      ["Is a plumbing answering service worth it?", "Usually, if the jobs it saves cover its cost. Live services billed by the minute get expensive in freeze weeks. AI answering handles several calls at once. A missed-call text-back is the cheapest safety net. Run the missed call math with your own numbers first."],
      ["Isn't a $400 average ticket too small to bother?", "One ticket is small, but missed calls add up over a year, and plumbing customers come back for bigger work like water heaters and repipes. Losing the first call usually means losing the customer, not just the ticket."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-plumbers",
    path: "/guides/after-hours-calls-for-plumbers",
    title: "After-Hours Plumbing Calls: Emergency Triage Rules",
    description: "After-hours plumbing calls: simple triage rules for burst pipes, sewage backups, no water and leaking water heaters, plus what callers hear and what you get.",
    h1: "After-hours plumbing calls: which ones get a truck at 2 a.m., and what to do with the rest",
    lede: "Most after-hours plumbing calls can wait until morning, but a burst pipe or sewage coming up a floor drain can't, and the ones that can wait are still paying jobs. The fix is a short set of rules: water you can't stop or sewage in the house gets the on-call tech, and everything else gets answered, booked and summarized in a text you read with your coffee. Here's how to write the rules and which answering option can follow them.",
    eyebrow: "Plumbing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a 2 a.m. burst pipe call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Water that won't stop after the main is off, sewage backing into the house, no water at all in a freeze, or a gas smell (send that to the gas utility first): forward to the on-call phone. (2) Everything else (a drip, a slow drain, a running toilet, a water heater quote): answer, take details, book a slot and text the owner a summary. (3) Tell every after-hours caller your after-hours fee before you send a truck, so the dripping faucet chooses to wait until morning. Voicemail can't follow those rules. AI answering can, for several callers at once.</p></div>

<p>If you've ever driven out at midnight for a faucet drip, or woken up to a voicemail from a sewage backup who already called someone else, this page is for you. The problem isn't that you have to answer at night. It's that nothing decides which night calls are worth a truck, and the rest wait until morning while the homeowner keeps dialing.</p>

<h2>How many plumbing calls come after hours?</h2>
<p>Check your own call log first: count calls after 6 p.m. and on weekends over the last three months, and mark which ones turned into jobs. Emergencies are common in general. A column in ${PLUMBERMAG("Plumber magazine")} cited HomeServe's 2025 survey of more than 2,300 homeowners: 81% had a home repair emergency in the past year, and blocked or overflowing toilets were among the most common, at 26%. Plumbing problems don't wait for business hours.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 10 of your 50 weekly calls come in after hours and go to voicemail.<br>
10 calls × 50% who hire someone else before you call back = 5 lost callers<br>
5 × 60% who are real new customers = 3 lost leads<br>
3 × 55% close rate = 1.65 lost jobs<br>
1.65 × $600 average after-hours ticket = <strong>about $990 a week</strong>, or roughly $4,000 a month going to whoever picked up.</p></div>
<p>The $600 is the $400 example ticket plus a 50% after-hours premium, the low end of what ${FIXR_EMERG()} reports (50% to 100% above daytime rates). The full formula, including freeze weeks, is in our guide to ${A("/guides/missed-call-cost-for-plumbers", "what a missed call costs a plumber")}.</p>

<h2>What counts as a plumbing emergency after hours?</h2>
<p>Here's a starting rule set. Change it to fit your shop, then write it down so your dispatcher, answering service or AI follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Burst pipe, water spraying, ceiling or floor flooding</td><td>Caller is walked to the main shutoff and told to keep away from outlets and wet electrical; then forwarded</td><td>On-call tech</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Sewage backing up into tubs, floor drains or the basement</td><td>Told to stop running water and flushing; forwarded</td><td>On-call tech</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>No water at all during a freeze</td><td>Asked whether neighbors have water (could be the utility); if it's just them, forwarded or booked first thing by your rule</td><td>On-call tech, if your rule says so</td><td>Live call or a morning booking plus text</td></tr>
<tr><td>Water heater leaking from the tank</td><td>Told how to close the cold supply valve above the heater; forwarded if it won't stop, otherwise booked first thing</td><td>Only if water won't stop</td><td>Text with heater age and location if known</td></tr>
<tr><td>Gas smell</td><td>Told to leave the house and call the gas utility or 911 from outside</td><td>On-call, after the caller is safe</td><td>Text, flagged</td></tr>
<tr><td>Only toilet in the house clogged or overflowing</td><td>Told to close the valve behind the toilet; forwarded or booked by your rule</td><td>Your call</td><td>Text summary</td></tr>
<tr><td>Dripping faucet, slow drain, running toilet</td><td>Answered, booked for the next open slot</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Water heater replacement quote, remodel question</td><td>Booked or a callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>

<h2>Should you tell callers your after-hours fee?</h2>
<p>Yes, and it does a lot of your triage for you. ${FIXR_EMERG("Fixr (October 2026)")} lists after-hours trip fees anywhere from $100 to $350 on top of the repair. Whatever yours is, have whoever answers say it plainly before a truck rolls: "Our after-hours visit fee is [amount], plus the repair. Or I can book you first thing tomorrow at our normal rate." People with water on the floor say yes. People with a slow drain pick the morning slot, and you sleep.</p>
<p>What not to do: quote a repair price over the phone, promise a tech in 30 minutes you can't send, or tell anyone what their insurance will cover.</p>

<h2>What should the caller hear?</h2>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is water leaking right now, or is sewage coming into the house?"</li>
<li><strong>If water is leaking:</strong> "Okay. Do you know where your main water shutoff is? It's usually where the water line comes into the house, near the water heater, or by the street in a box. Let's get it off first. Stay away from outlets and anything electrical near the water."</li>
<li><strong>Then:</strong> "Our after-hours fee is [amount] plus the repair. I'm connecting you to our on-call tech now."</li>
<li><strong>If it can wait:</strong> "I can get someone out first thing. Does 8 a.m. or noon work better? You'll get a text confirming it."</li>
</ul>
<p>Walking someone to their shutoff is the most valuable 60 seconds of the call. It limits the damage, and a caller whose water is off is calmer and far more willing to wait for you than to keep dialing.</p>

<h2>What should get texted to the owner?</h2>
<div class="callout"><p><strong>Example summary text:</strong> New call 1:12 a.m. Dana, 88 Birch Ln. Pipe burst under kitchen sink, main now off, about an inch of water on the floor. Agreed to after-hours fee. Forwarded to on-call; no answer, she's expecting a callback. Callback number (555) 010-0147.</p></div>
<p>Emergency calls get the same text plus the live forward, so even if the on-call phone was in the truck, you know who to call back and what's waiting.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Walks caller to the shutoff?</th><th>Handles a freeze night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>New callers hang up and dial the next plumber</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and patch emergencies</td><td>If you put it in their script</td><td>Can queue callers; per-minute bills climb</td><td>Cost in busy weeks; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>The text can include shutoff instructions</td><td>Yes, texts go to everyone</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, every time</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many plumbers the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Older customers sometimes won't talk to an AI but will text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human and your volume is steady. Ask how they bill in a freeze and whether they book into your calendar. Prices are in our ${A("/guides/plumbing-answering-service-cost", "plumbing answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start) and your after-hours fee.</li>
<li>Call your own after-hours line three times: once as a burst pipe, once as a slow drain, once as a water heater quote.</li>
<li>Check: was the burst pipe walked to the shutoff and forwarded? Did the drain get a booked slot? Did the fee get mentioned? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try this on ours right now: call our AI receptionist demo line at {{DEMO}}, say a pipe just burst in your basement, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls. Freeze nights are the hardest test; the ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")} covers them.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/plumbing/ai-answering-service", "AI answering for plumbers")} with your triage rules and your after-hours fee: it answers 24/7, takes several calls at once, books jobs, texts you a summary and forwards emergencies by the rules you choose. A texting AI covers customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a plumbing emergency after hours?", "A good rule: water that won't stop even after the main is off, sewage backing into the house, no water at all during a freeze, or a leaking water heater that won't shut off. A gas smell goes to the gas utility or 911 first. Drips, slow drains, running toilets and quote requests can wait for a booked morning slot."],
      ["Should a plumber answer the phone at night?", "You don't have to personally. Set rules so real emergencies reach the on-call tech and everything else gets answered, booked and summarized in a text. The goal is that no caller hits voicemail and you only roll a truck for real emergencies."],
      ["What should an after-hours plumbing line tell a caller with a burst pipe?", "First, help them find and close the main water shutoff and tell them to stay away from outlets and wet electrical. Then state your after-hours fee and connect them to the on-call tech, or book the first morning slot if they'd rather wait."],
      ["Should I tell callers my after-hours fee up front?", "Yes. Saying it before a truck rolls lets callers with small problems choose a normal-rate morning slot, and it avoids arguments at the door. Fixr's October 2026 cost guide lists after-hours trip fees from $100 to $350 on top of the repair; use your own number."],
      ["Is an AI receptionist good for after-hours plumbing calls?", "It can be, because it answers several calls at once, follows your triage rules, walks callers to the shutoff every time, books jobs and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back, and test it with a fake burst-pipe call first."],
      ["Should after-hours staff quote repair prices?", "No. Whoever answers, human or AI, should state your set after-hours fee and book the visit, not quote a repair price. That's for the tech after seeing the problem."],
    ],
  },

  // ---------------------------------------------------------------- 3. Freeze playbook
  {
    slug: "plumbing-freeze-playbook",
    path: "/guides/plumbing-freeze-playbook",
    title: "Plumbing Freeze Playbook: Handling the Burst Pipe Rush",
    description: "A plumber's plan for a hard freeze and the thaw: phones, triage, waitlist texts, truck stock, Google posts and reviews, so the rush doesn't break you.",
    h1: "Plumbing freeze playbook: what to do before, during and after a hard freeze",
    lede: "A hard freeze hits a plumbing shop in two waves: no-water calls while it's cold, then burst pipes when the lines thaw. The shops that come out ahead answer every call, walk callers to their shutoff, give everyone an honest time and follow up in writing. Here's a plan for the days before, the freeze itself and the thaw, built around the phones and the waitlist.",
    eyebrow: "Plumbing freezes", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones freeze-ready before the next cold snap",
    content: `
<div class="callout"><p><strong>Short version:</strong> before the freeze, text past customers prevention tips and set up overflow answering. During the freeze, answer everything, walk callers to their main shutoff and sort calls by real urgency. When it thaws, expect the burst-pipe wave: keep a dated waitlist, text everyone an honest time, cluster jobs by area and stock up on repair fittings. Afterward, follow up on every repipe and water heater estimate and ask every customer for a Google review. You can't fix every pipe in town this week; you can keep every caller.</p></div>

<p>You know what a freeze week feels like: every line ringing, techs running from crawl space to crawl space, and the supply house out of the fittings you need. This is a plan you can print and pin up, built around the part most shops lose: the phones and the people waiting.</p>

<h2>How bad does a hard freeze get for plumbers?</h2>
<p>Bad enough that insurers track it. ${SF_2026()} said it handled more than 20,000 winter water claims from 2024 through June 2025, paying over $628 million, with the average claim above $30,000. In 2022 alone, per ${SF_2022()}, it paid over $181 million on nearly 9,000 frozen-pipe claims, and Texas topped the list.</p>
<p>On the phones: during Winter Storm Uri in 2021, ${CBS_TX()} one Benjamin Franklin Plumbing location took more than 2,200 calls in 24 hours, and a plumber in the same story warned that a frozen pipe has a good chance of being broken once it thaws. In a milder 2013 Denver freeze, ${CBS_CO()} calls more than doubled. State Farm says pipes in attics, crawl spaces and outside walls are most at risk below 20°F, and that a small crack can release more than 250 gallons of water a day. That last number is why the shutoff matters so much.</p>

<h2>Two waves: frozen lines, then burst pipes</h2>
<table>
<thead><tr><th>Wave</th><th>When</th><th>What callers say</th><th>What they need from you</th></tr></thead>
<tbody>
<tr><td>Frozen lines</td><td>While it's below freezing</td><td>"No water in the kitchen," "nothing from the faucets"</td><td>Advice by phone (open the faucet, warm the area safely, no open flames), a thaw visit if it doesn't come back</td></tr>
<tr><td>Burst pipes</td><td>When temperatures rise and lines thaw</td><td>"Water pouring from the ceiling," "the crawl space is flooding"</td><td>Help closing the main right now, then a dated slot</td></tr>
<tr><td>Hidden leaks</td><td>Days to weeks after</td><td>"Water bill doubled," "wet spot on the wall," "came home from a trip to a flooded house"</td><td>A leak find and repair, often a repipe conversation</td></tr>
</tbody>
</table>
<p>The thaw wave is usually the bigger one, and it arrives when everyone else's trucks are already booked.</p>

<h2>Freeze math: phones and trucks</h2>
<div class="callout"><p><strong>Phones (example numbers):</strong> a normal week is 50 calls. A freeze week at 2.5x is 125 calls, and they bunch up on the morning the thaw starts. If 40 come in on that one day and each call takes 5 minutes, that's over 3 hours of nonstop talking for one dispatcher, with the second and third calls ringing at the same moment going to voicemail.<br><br>
<strong>Trucks (example numbers):</strong> backlog in days = jobs waiting ÷ (trucks × jobs per truck per day). 60 burst-pipe jobs ÷ (3 trucks × 5 jobs a day) = <strong>4 days of backlog</strong>. People with their water off will wait 4 days for a plumber who gave them a dated slot and texts updates. They won't wait 4 hours for one who never called back.</p></div>
<p>For the dollar side, see our guide to ${A("/guides/missed-call-cost-for-plumbers", "what a missed call costs a plumber in a freeze week")}. With example numbers, one freeze week of missed calls is worth about $10,000.</p>

<h2>The freeze checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Jobs and waitlist</th><th>Customers, Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before (forecast under 20°F)</td><td>Set overflow: office first, then AI or a service for second calls, lunch and nights. Turn on missed-call text-back.</td><td>Stock pipe, repair couplings, push-fit fittings, hose bibb parts and water heater parts. Set on-call nights.</td><td>Text past customers: drip faucets, keep the heat at 55°F or higher, open sink cabinets, disconnect hoses, know where your main shutoff is.</td></tr>
<tr><td>During the freeze</td><td>Answer every call. Give frozen-line callers phone advice before booking a visit.</td><td>Start the list: name, address, problem, water off or on, slot.</td><td>Post a Google update: "We're taking frozen and burst pipe calls in [towns]. Call or text [number]."</td></tr>
<tr><td>Thaw day</td><td>Walk every burst-pipe caller to the main shutoff before anything else.</td><td>Sort: water won't stop or sewage first, then no water, then leaks stopped by the shutoff.</td><td>Update your hours on Google if you're running late shifts.</td></tr>
<tr><td>Days 2 to 5</td><td>Call back every voicemail; text anyone you can't reach.</td><td>Text every waiting customer their slot and a reminder the night before. Cluster jobs by neighborhood.</td><td>Second Google post. Reply to every review.</td></tr>
<tr><td>Weeks after</td><td>Watch for "my water bill doubled" calls.</td><td>Follow up on every repipe, re-route and water heater estimate.</td><td>Ask every finished customer for a Google review by text the same day.</td></tr>
</tbody>
</table>

<h2>Phones: shutoff first, then a slot</h2>
<p>The biggest leak in a freeze week is the message pad. "Someone will call you back" means the homeowner keeps dialing while water runs. Whoever answers, person or AI, should do two things on every burst-pipe call: help close the main, and end with a dated slot or a waitlist spot confirmed by text.</p>
<p>A good dispatcher is still your best asset; the goal is backup, not replacement. The setup that works for most small shops: dispatcher first, AI or a service for anything they can't get to, and a text within a minute to anyone who hangs up. Before the next cold snap, run your own numbers through the ${A("/tools/missed-call-calculator?trade=plumbing", "missed call calculator for plumbers")}, and call our demo line at {{DEMO}} as a homeowner with a burst pipe to hear how the AI side handles it. For night calls, use our ${A("/guides/after-hours-calls-for-plumbers", "after-hours plumbing triage rules")}.</p>

<h2>Waitlist texts: where freeze customers are kept or lost</h2>
<ul>
<li><strong>On the call:</strong> "You're on our list for Thursday morning. Keep the main off. If water starts again, call back and say it's an emergency."</li>
<li><strong>Every day they wait:</strong> a short update, even if it's "still Thursday, we haven't forgotten you."</li>
<li><strong>Night before:</strong> a reminder with a time window, so your tech isn't knocking on an empty house.</li>
<li><strong>After the repair:</strong> a written invoice that says what failed and why (for example, "frozen supply line in exterior wall burst on thaw"), with photos. It helps the homeowner with their insurer. Don't tell them what insurance will cover; that's between them and their carrier.</li>
</ul>
<p>Keep your normal posted rates and after-hours fee during a freeze. Charging what you always charge, and saying so on the call, is how a freeze turns into years of loyal customers instead of angry reviews.</p>

<h2>After the thaw: the bigger jobs</h2>
<p>A burst pipe in an older house is often the first sign of a bigger problem: undersized lines, pipes in outside walls, a water heater on its last legs. Those become estimates, and estimates need follow-up. Our guide to ${A("/guides/plumbing-estimate-follow-up", "following up on plumbing estimates")} has the timing and wording. For context, ${FIXR_EMERG("Fixr (October 2026)")} puts burst-pipe repairs behind walls or at the main line at over $4,000, and ${FIXR_WH()} puts the average water heater installation around $1,400.</p>

<h2>Your Google profile during a freeze</h2>
<ul>
<li><strong>Do</strong> post short updates about which towns you're covering and how to reach you, and keep your hours accurate.</li>
<li><strong>Do</strong> reply to reviews and questions, even briefly.</li>
<li><strong>Don't</strong> change your business name, address or primary category mid-freeze. Edits like that can trigger re-verification at the worst possible time.</li>
</ul>
<p>Our ${A("/guides/google-business-profile-for-plumbers", "Google Business Profile guide for plumbers")} covers the setup that holds up in a rush.</p>

<h2>Reviews: the part of the freeze that lasts</h2>
<p>Every pipe you fix in a freeze is a review you can ask for, from someone who was very glad to see you. Ask every customer the same way, by text, the day of the job, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers; both break Google's rules. It can move fast: Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. More in our guide to ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "getting more Google reviews as a plumber")}.</p>
<p>When the freeze is over and the phone goes quiet, the list of everyone you helped is your best marketing asset; our guide to ${A("/guides/plumbing-slow-season-marketing", "plumbing slow-season marketing")} shows what to do with it.</p>

<h2>Where we fit</h2>
<p>${WHO} For plumbers we set up the freeze-week side: AI answering that takes several calls at once and books jobs, missed-call text-back, waitlist and estimate follow-up texts, Google review requests after every job, and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["What should a plumber do before a hard freeze?", "Text past customers prevention tips (drip faucets, keep the heat at 55°F or higher, open sink cabinets, disconnect hoses, find the main shutoff), set up overflow answering and missed-call text-back, stock repair fittings and water heater parts, and set on-call nights."],
      ["When do burst pipe calls peak after a freeze?", "Often when it warms up. Frozen pipes split while frozen but many leaks only show when the ice thaws and water flows again. Expect no-water calls during the cold and a bigger wave of burst-pipe calls on the thaw, then hidden leaks for days or weeks after."],
      ["How do I handle more burst pipe calls than my trucks can get to?", "Answer every call, help each caller close the main shutoff, and put them on a dated waitlist confirmed by text. Sort by urgency: water that won't stop and sewage first, then no water, then leaks stopped by the shutoff. Send daily updates so people stay with you."],
      ["Should plumbers raise prices during a freeze?", "Keep your normal posted rates and after-hours fee and say them on the call. Charging what you always charge is what turns freeze customers into long-term customers."],
      ["Should I post on my Google Business Profile during a freeze?", "Yes. Short posts saying which towns you're covering and how to reach you keep the profile active. Keep hours accurate and avoid changing your business name, address or primary category mid-freeze, since edits like that can trigger re-verification."],
      ["How much do frozen pipes cost homeowners?", "A lot. State Farm reported more than 20,000 winter water-damage claims from 2024 through June 2025, with the average claim payment above $30,000. That's water damage on top of the plumbing repair, which is why getting the main shut off fast matters."],
    ],
  },
];
