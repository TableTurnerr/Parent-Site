// HVAC "blueprint" guides, batch A: phones, heat waves and the Google profile (added 2026-12-02). Copied from the roofing
// families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and roofing-d.mjs (GBP suspended), but
// rewritten for HVAC: the busy spell is a heat wave (and the first cold snap), the emergency is no cooling or no heat
// with an older person, a baby or someone medically fragile at home, and the ticket is a $450 repair that sometimes turns
// into a $6,000 replacement. Sibling pages are linked, not repeated: hvac-answering-service-cost (answering prices and
// minute math), hvac-csr-phone-script (full CSR script), best-ai-answering-service-for-hvac (vendor picks),
// google-business-profile-suspended-plumber / -service-area (general suspension walk-throughs).
//
// Queries targeted and intent:
// 1. missed-call-cost-for-hvac-companies: missed calls hvac, hvac missed call cost, hvac companies missing calls,
//    hvac calls going to voicemail, heat wave missed calls. Intent: an owner suspects summer calls are leaking and wants
//    a dollar figure before paying for answering. Angle: lost revenue (not answering prices, which the sibling covers).
// 2. after-hours-calls-for-hvac-companies: after hours hvac calls, hvac emergency calls at night, no ac emergency call,
//    hvac after hours answering service, hvac on-call rules. Intent: an owner wants rules for which night and weekend
//    calls wake the on-call tech and what happens to the rest.
// 3. hvac-heat-wave-playbook: hvac heat wave calls, how to handle hvac busy season, ac calls heat wave too many calls,
//    hvac summer rush, hvac dispatch during heat wave. Intent: an owner wants a plan for the first 72 hours of a heat
//    wave (and the first cold snap) so the phone, the board and the follow-up hold up.
// 4. google-business-profile-suspended-hvac-company: google business profile suspended hvac, hvac google listing
//    suspended, hvac company not verified google, "24/7 AC repair" name suspended. Intent: an HVAC owner's profile
//    vanished or is stuck unverified, often right before summer; why and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): Fixr AC repair cost (updated Jan 29, 2026: avg $375, most $250-$700, emergency
// 2-3x normal hourly rate, $150-$300/hr, $75 minimum service call); Fixr AC installation (updated Jan 28, 2026: avg
// $6,000, most $5,000-$12,000); Fixr furnace repair (updated Aug 29, 2025: avg $485, most $349-$650); ServiceTitan State
// of the Trades "HVAC summer after-hours call spike" (published June 3, 2026; 2025 platform data, not nationally
// representative: 14.1% of inbound residential HVAC calls off-hours in June vs 9.8% in October; weekends peaked at 4.9%
// in August); Talkroute "HVAC busy season calls" (vendor, undated: nearly 35% of peak-season calls can go unanswered,
// calls can double or triple in 24 hours); CDC heat and older adults (June 25, 2024) and CDC heat risk factors
// (June 25, 2024); Google Business Profile guidelines (support.google.com/business/answer/3038177). Google suspension,
// appeals, verification and video pages, HBR speed-to-lead and BrightLocal reused from the roofing research and
// roofing-d.mjs (read 2026-12-01/02). Gas and CO safety links reused from guides15.mjs (Wisconsin PSC, Oregon SFM).
// Example inputs come from app/lib/trade-presets.ts (hvac: $450 ticket, 60 calls a week, 50% close, heat wave 2.5x) and
// are labeled as examples. Left out as unverifiable: any HVAC Local Services Ads or advanced-verification requirement
// for HVAC (no current Google source found), the "2025 ACCA survey" missed-call figure some vendors cite (could not find
// the survey), vendor claims of 340%-600% peak volume. TableTurnerr facts from OWNER-FACTS.md only; prices only via
// {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// HVAC sources (read 2026-12-02)
const FIXR_AC = (t = "Fixr's AC repair cost guide") => A("https://www.fixr.com/costs/air-conditioner-repair", t);
const FIXR_INSTALL = (t = "Fixr's AC installation guide") => A("https://www.fixr.com/costs/air-conditioner-installation", t);
const FIXR_FURNACE = (t = "Fixr's furnace repair guide") => A("https://www.fixr.com/costs/repair-furnace", t);
const ST_AFTER = (t = "ServiceTitan's 2026 State of the Trades data") => A("https://www.servicetitan.com/toolbox/state-of-the-trades/trends/hvac-summer-after-hours-call-spike", t);
const TALKROUTE = (t = "Talkroute, a phone vendor") => A("https://talkroute.com/hvac-busy-season-calls-how-to-handle-2x-call-volume-without-hiring/", t);
const CDC_OLDER = (t = "the CDC") => A("https://www.cdc.gov/heat-health/risk-factors/heat-and-older-adults-aged-65.html", t);
const CDC_RISK = (t = "CDC's list of people at higher risk from heat") => A("https://www.cdc.gov/heat-health/risk-factors/index.html", t);
const GAS_SAFETY = (t = "Wisconsin's Public Service Commission") => A("https://psc.wi.gov/Pages/ServiceType/Energy/PipelineSafety/NaturalGasConsumerSafety.aspx", t);
const CO_SAFETY = (t = "the Oregon State Fire Marshal") => A("https://www.oregon.gov/osfm/education/Pages/carbon-monoxide.aspx", t);
// General sources (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (read 2026-12-01/02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-hvac-companies",
    path: "/guides/missed-call-cost-for-hvac-companies",
    title: "Missed Calls for HVAC Companies: What Each One Costs",
    description: "What a missed call costs an HVAC company, with a formula you can run on your own call log, and why a heat-wave week can cost close to 20 times a normal week.",
    h1: "What a missed call costs an HVAC company (and what it costs in a heat wave)",
    lede: "A missed call costs an HVAC company the value of that caller's job times the odds they would have booked with you, and a homeowner with no cooling almost never waits for a callback. With example numbers, a normal week of missed calls is worth around $800. A heat-wave week can be worth $15,000 or more, because more calls, more misses, less patience and bigger jobs all stack up at once.",
    eyebrow: "HVAC phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every HVAC call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your booking rate × your average ticket. Run it with your own numbers. With the example numbers below, a normal week loses about $810 and a heat-wave week loses about $15,800. One repair call looks small. The trouble is the heat wave, when every input gets worse together and a few of the calls you missed were $6,000 replacements in disguise.</p></div>

<p>Every HVAC owner knows the July afternoon when all three lines ring, the CSR is on one, a tech is calling in from an attic on another, and the third goes to voicemail. Most "missed call statistics" you'll find online come from companies selling answering services. So this page gives you the formula instead, and you can check it against your own phone log.</p>

<h2>How much does a missed call cost an HVAC company?</h2>
<p>Six inputs, all things you can pull from your phone system and your job software:</p>
<ol>
<li><strong>Calls in the period.</strong> A normal week, a month, or your last heat-wave week. Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or hung up on hold.</li>
<li><strong>Share who never come back.</strong> A homeowner sweating in an 88-degree living room calls the next company on the map, not you again.</li>
<li><strong>Share who are new customers.</strong> Take out maintenance members calling about their visit, suppliers, sales calls and spam.</li>
<li><strong>Your booking rate</strong> on new callers who reach a person. HVAC service calls book at a high rate because the caller needs help today.</li>
<li><strong>Your average ticket</strong> on those calls, repairs and the occasional replacement blended together.</li>
</ol>
<p>For reference on ticket size: ${FIXR_AC()} (updated January 2026) puts the average AC repair at $375, with most between $250 and $700, and says emergency work often runs two to three times the normal hourly rate. A replacement is a different size of job: ${FIXR_INSTALL()} (January 2026) puts most central AC systems at $5,000 to $12,000, about $6,000 on average. Your own numbers beat both.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 60 calls a week.<br>
60 calls × 20% missed = 12 missed calls<br>
12 × 50% who never come back = 6 lost callers<br>
6 × 60% who are real new customers = 3.6 lost leads<br>
3.6 × 50% booking rate = 1.8 lost jobs<br>
1.8 × $450 average ticket = <strong>about $810 a week</strong>, or roughly $3,240 over a four-week month.</p></div>
<p>That's the quiet version. It also leaves out the long tail: a new customer you fix this year is the one who calls you for the tune-up, the maintenance plan and, eventually, the new system.</p>

<h2>Why a heat-wave week costs so much more</h2>
<p>When a heat wave lands, calls jump on the same afternoon. ${TALKROUTE()} writes that calls can double or triple in 24 hours during a heat wave or hard freeze and that nearly 35% of peak-season calls can go unanswered without dedicated dispatching or AI answering. That's a vendor's figure, so check it against your own last July. Run the same formula and change only what really changes:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Heat-wave week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>60</td><td>150</td><td>2.5x, the heat-wave multiplier our calculator uses for HVAC</td></tr>
<tr><td>Share missed</td><td>20%</td><td>40%</td><td>One CSR can't answer four lines; techs can't pick up from attics</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>75%</td><td>No cooling, no patience: the next company that answers gets it</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>70%</td><td>More strangers whose old system finally quit</td></tr>
<tr><td>Booking rate</td><td>50%</td><td>50%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average ticket</td><td>$450</td><td>$1,005</td><td>Example blend: 9 in 10 are $450 repairs, 1 in 10 becomes a $6,000 replacement</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $810</strong></td><td><strong>about $15,800</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Heat-wave math:</strong> 150 calls × 40% missed = 60 missed. 60 × 75% gone = 45. 45 × 70% real new customers = 31.5 lost leads. 31.5 × 50% booking rate = 15.75 jobs. 15.75 × $1,005 = <strong>about $15,800</strong> from one week.<br>
Blended ticket: (0.9 × $450) + (0.1 × $6,000) = $405 + $600 = $1,005.</p></div>
<p>The multiplier: 2.5x the calls, 2x the miss rate, 1.5x the share who don't come back, about 1.17x the share who are real leads and about 2.2x the ticket. Multiplied together that's roughly 19.5 times a normal week. The heat wave is the week your phones are weakest and your calls are worth the most.</p>
<p>Want this with your own numbers and the HVAC preset filled in? The ${A("/tools/missed-call-calculator?trade=hvac", "missed call calculator for HVAC companies")} does it in a minute. For a day-by-day plan for the spike itself, see our ${A("/guides/hvac-heat-wave-playbook", "HVAC heat wave playbook")}.</p>

<h2>Why HVAC companies miss calls (it's not a lazy CSR)</h2>
<ul>
<li><strong>Calls bunch up.</strong> The first 95-degree afternoon, a dozen people discover their AC is dead within the same hour. No office is staffed for that hour.</li>
<li><strong>Techs can't answer.</strong> An owner-operator in a crawlspace or on a roof can't pick up, and a tech on a call shouldn't.</li>
<li><strong>Evenings and weekends grow in summer.</strong> ${ST_AFTER()} shows 14.1% of inbound residential HVAC calls arrived outside business hours in June 2025, versus 9.8% in October. Our guide to ${A("/guides/after-hours-calls-for-hvac-companies", "after-hours HVAC calls")} covers what to do with them.</li>
<li><strong>No-cool callers don't leave voicemails.</strong> They want a time today, and a voicemail box tells them to try someone else.</li>
</ul>
<p>Speed matters even for those who leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>HVAC answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New no-cool callers hang up and dial the next company</td></tr>
<tr><td>A great CSR or office manager</td><td>Knows your board, your members and your techs. Hard to beat in a normal week.</td><td>One person, one line. Heat waves, lunch, after 5 p.m.</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script and patches through emergencies</td><td>Per-minute bills climb in July; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>Catches callers who hang up; plenty of homeowners would rather text</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Several calls at once, 24/7, books into your calendar, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Prices for each, worked through a shoulder month, a summer month and a heat-wave month, are in our ${A("/guides/hvac-answering-service-cost", "HVAC answering service cost guide")}. If your CSRs answer but don't book, the fix is the script, not more phones: see the ${A("/guides/hvac-csr-phone-script", "HVAC CSR phone script")}.</p>
<p>A setup that works for most small HVAC shops: your CSR answers first, AI picks up what they can't (the second and third call, lunch, after hours), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for HVAC companies. You can hear the AI side by calling our demo line at {{DEMO}} and telling it your AC is blowing warm air.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull the last 90 days from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull your hottest week separately. That's the one that matters.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got their system fixed and by whom. You'll learn your "never came back" rate fast.</li>
<li>Pull booked jobs from ServiceTitan, Housecall Pro, Jobber or your spreadsheet and work out your real average ticket, replacements included.</li>
<li>Put the numbers in the formula above, then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For HVAC companies we set up AI answering that takes several calls at once, picks up when you're on another call, books service calls, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/hvac/missed-call-text-back", "missed-call text-back for HVAC")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost an HVAC company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your booking rate and your average ticket. With example numbers (60 calls a week, 20% missed, half never return, 60% new, 50% book, $450 ticket) that's about $810 a week."],
      ["Why does a heat wave cost so much more?", "Everything gets worse at once: more calls, a higher miss rate, callers with no cooling who won't wait, more new customers, and some of those calls turn into full replacements. With example numbers that's close to 20 times a normal week."],
      ["How many calls do HVAC companies miss?", "It varies a lot by shop. One phone vendor, Talkroute, says nearly 35% of peak-season calls can go unanswered without dedicated dispatching or AI answering. Treat that as a vendor figure and count your own from your phone provider's call log."],
      ["What average ticket should I use?", "Your own blended average across booked service calls, including the occasional replacement. For reference, Fixr's January 2026 guides put the average AC repair at $375 and the average central AC replacement at about $6,000."],
      ["Do homeowners leave voicemails for HVAC companies?", "Members and existing customers often do. A new caller with no cooling or no heat usually calls the next company that shows up on Google. A text sent within a minute of the missed call saves some of them."],
      ["Is an HVAC answering service worth it?", "Usually, if the jobs it saves each month are worth more than it costs, and one saved replacement covers a lot of answering. Live services can get expensive in heat-wave months when billed by the minute; AI answering handles several calls at once. Run your own numbers first."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-hvac-companies",
    path: "/guides/after-hours-calls-for-hvac-companies",
    title: "After-Hours HVAC Calls: Rules for Who Gets Woken Up",
    description: "After-hours HVAC calls: triage rules for no heat, no AC with a baby or older person at home, gas smells and CO alarms, plus what to text the on-call tech.",
    h1: "After-hours HVAC calls: who answers at 10 p.m., and which calls wake up the on-call tech",
    lede: "Most after-hours HVAC calls aren't emergencies, but a few are safety calls and some can't wait until morning, especially no cooling in a heat wave with an older person or a baby at home, or no heat in freezing weather. The fix is a written rule set: safety calls get safety instructions, urgent calls get forwarded to the on-call tech, and everything else gets answered, booked and summarized in a text you read in the morning.",
    eyebrow: "HVAC phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a 10 p.m. no-cool call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write four rules. (1) Gas smell or a carbon monoxide alarm: the caller is told to get out and call the gas utility or 911 from outside; your tech gets a text. (2) No cooling in dangerous heat with someone 65 or older, a baby or someone medically fragile at home, or no heat in freezing weather: forward to the on-call tech, with a backup if they don't answer. (3) Everything else (warm air, a noisy unit, a leak from the indoor unit, a thermostat question, a quote): answer, book the first slot and text a summary. (4) Nobody wakes up for a price quote. Voicemail can't follow those rules. A person or an AI with your rules can.</p></div>

<p>If you've ever come back from a weekend to find a message from a family with a newborn and no AC, timestamped Saturday 9 p.m., you already know the problem. You don't need to answer every call at midnight yourself. You need something that decides, every time, which calls are worth waking someone for, and makes sure the rest don't hit voicemail and move on to the next company.</p>

<h2>How many HVAC calls come after hours?</h2>
<p>Check your own phone log first. For a wider picture, ${ST_AFTER()} looked at inbound residential HVAC calls across contractors on its platform in 2025. Counting weekdays before 8 a.m. and after 5 p.m. plus weekends, 14.1% of calls came in off-hours in June against 9.8% in October, and weekend calls peaked at 4.9% in August. ServiceTitan notes its sample isn't nationally representative. The pattern is what matters: the hotter it gets, the more people call after you've closed.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say a summer week brings 60 calls and 14% come after hours. That's about 8.4 calls.<br>
8.4 calls × 60% who book someone else before you call back = 5 lost callers<br>
5 × 60% who are real new customers = 3 lost leads<br>
3 × 50% booking rate = 1.5 lost jobs<br>
1.5 × $450 average ticket = <strong>about $680 a week</strong>, before counting the after-hours rate those calls would have paid.</p></div>
<p>In a heat-wave week with 150 calls, the same 14% is 21 after-hours calls. The full formula is in our guide to ${A("/guides/missed-call-cost-for-hvac-companies", "what a missed call costs an HVAC company")}. And after-hours work pays: ${FIXR_AC()} says emergency service often runs two to three times the normal hourly rate, about $150 to $300 an hour.</p>

<h2>Which after-hours HVAC calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your company and your climate, then write it down so your answering service, AI or brother-in-law follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Gas smell near the furnace or water heater</td><td>Told to leave the house now and call the gas utility or 911 from outside; no troubleshooting</td><td>On-call tech gets a text; utility handles the leak first</td><td>Text with name, address, what they said</td></tr>
<tr><td>Carbon monoxide alarm going off</td><td>Told to get everyone into fresh air and call 911</td><td>On-call tech for a follow-up visit</td><td>Text, flagged urgent</td></tr>
<tr><td>No cooling in dangerous heat, and someone 65+, a baby or someone medically fragile is home</td><td>Forwarded live; caller told where to go to cool off if nobody can come tonight</td><td>On-call tech, then a backup</td><td>Live call plus text</td></tr>
<tr><td>No heat in freezing weather</td><td>Forwarded live</td><td>On-call tech, then a backup</td><td>Live call plus text</td></tr>
<tr><td>AC blowing warm, system running but not keeping up, noisy outdoor unit</td><td>Answered, details taken, first morning slot booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Water leaking from the indoor unit or a drain line</td><td>Told to switch the system off at the thermostat and put down towels; morning slot booked</td><td>Nobody, unless water is coming through a ceiling</td><td>Morning text summary</td></tr>
<tr><td>Quote for a new system, tune-up, maintenance plan question</td><td>Answered, booked or callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>The safety lines match public advice: ${GAS_SAFETY()} tells people who smell gas to leave and call from outside, and warns against using phones, lights or switches near a suspected leak. ${CO_SAFETY()} tells people with a CO alarm to get outside into fresh air and call 911.</p>

<h2>Why the vulnerable-household rule matters in HVAC</h2>
<p>No AC in a heat wave isn't just discomfort for everyone. ${CDC_OLDER()} says people 65 and older are more prone to heat-related health problems, don't adjust as well to sudden temperature changes, and shouldn't rely on a fan as their main cooling when it's really hot. ${CDC_RISK()} adds babies and children, who rely on others to keep them cool, and people with chronic medical conditions.</p>
<p>So the one question every after-hours call should include is: "Is anyone in the home elderly, a baby, or someone with a medical condition?" A yes changes the priority. If nobody can get there tonight, the caller should hear that plainly, along with the CDC's advice to get to an air-conditioned place, and get a confirmed first-thing time.</p>

<h2>What should the caller hear?</h2>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is this about heating or cooling, and is the system running at all?"</li>
<li><strong>Safety check:</strong> "Do you smell gas, or is a carbon monoxide alarm going off?" If yes, safety instructions and nothing else.</li>
<li><strong>Priority check:</strong> "Is anyone at home over 65, a baby, or someone with a medical condition?"</li>
<li><strong>If urgent:</strong> "I'm connecting you to our on-call technician now. If we get cut off, they'll call you right back at this number."</li>
<li><strong>If not:</strong> "I can get a technician out first thing. Does 8 to 10 or 10 to 12 work better? You'll get a text confirming it."</li>
</ul>
<p>What not to do: promise a tech in 30 minutes you can't send, diagnose over the phone, or quote a repair price. Stating your after-hours or diagnostic fee is fine if that's your policy. A full daytime script for your CSRs is in the ${A("/guides/hvac-csr-phone-script", "HVAC CSR phone script")}.</p>

<h2>What should get texted to the owner or on-call tech?</h2>
<div class="callout"><p><strong>Example summary text:</strong> New call 9:48 p.m. Linda, 2210 Birch Ave. Central AC running but blowing warm since 6 p.m. Upstairs 86 degrees. Mother, 81, lives with her. System about 15 years old. Forwarded to on-call; booked 8 a.m. backup slot. Callback (555) 010-0147.</p></div>
<p>Short enough to read on a lock screen, with the age of the system and who's at home, which is what your tech needs to decide.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Books calls?</th><th>Handles a heat-wave night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>New callers hang up and dial the next company</td></tr>
<tr><td>Live answering service</td><td>Partly: agents read a script and patch through</td><td>Often takes a message</td><td>Callers may queue; per-minute bills climb</td><td>Cost in busy months</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try</td><td>Yes, texts go to everyone</td><td>Only works if they answer</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers won't talk to an AI</td></tr>
</tbody>
</table>
<p>Older homeowners sometimes won't talk to an AI but will happily text, which matters in HVAC because they're also the callers you most need to reach. Our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that. A good live service is a fair choice too if your callers expect a human voice; prices are in our ${A("/guides/hvac-answering-service-cost", "HVAC answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line four times: a gas smell, an 80-year-old with no AC, a noisy outdoor unit, and a price shopper.</li>
<li>Check what happened. Did the gas call get safety instructions? Did the urgent call reach your phone? Did you get a readable text for the rest?</li>
<li>Have someone else call too. They'll say things you didn't script.</li>
</ol>
<p>You can try it on ours right now: call our AI receptionist demo line at {{DEMO}}, tell it your AC quit and your mother lives with you, and see how it handles you. More test calls are in ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/hvac/ai-answering-service", "AI answering for HVAC companies")} with your triage rules: it answers 24/7, takes several calls at once, books service calls, texts you a summary and forwards emergencies by the rules you choose. Missed-call text-back with a texting AI covers callers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as an HVAC emergency after hours?", "Safety first: a gas smell or a carbon monoxide alarm gets safety instructions (leave, call the utility or 911 from outside). Then no cooling in dangerous heat with someone 65 or older, a baby or someone medically fragile at home, and no heat in freezing weather. Most other calls can wait for a booked morning slot."],
      ["Should an HVAC company answer the phone at night?", "Someone or something should, but the on-call tech shouldn't take every call. Set rules so urgent calls get forwarded and everything else gets answered, booked and summarized in a text. The goal is that no caller hits voicemail and your tech only wakes up when it matters."],
      ["How many HVAC calls come after hours?", "ServiceTitan's 2025 platform data showed 14.1% of inbound residential HVAC calls arrived outside business hours in June versus 9.8% in October. Check your own call log, since your hours and climate change the number."],
      ["What should an after-hours line ask an HVAC caller?", "Heating or cooling, whether the system runs at all, whether they smell gas or a CO alarm is sounding, and whether anyone at home is over 65, a baby or medically fragile. Those answers decide whether the call gets forwarded or booked for the morning."],
      ["Should after-hours staff quote repair prices?", "No. Whoever answers, person or AI, should book the visit and take details, not diagnose or quote repairs. Stating your standard after-hours or diagnostic fee is fine if that's your policy."],
      ["Is an AI receptionist good for after-hours HVAC calls?", "It can be, because it answers several calls at once during a heat wave, follows your triage rules, books calls and texts a summary. Some callers, often older ones, prefer texting, so pair it with missed-call text-back. Test it with fake calls before you rely on it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Heat wave playbook
  {
    slug: "hvac-heat-wave-playbook",
    path: "/guides/hvac-heat-wave-playbook",
    title: "HVAC Heat Wave Playbook: The First 72 Hours of the Spike",
    description: "The first 72 hours of a heat wave for an HVAC company: phones, triage, dispatch backlog math, honest ETAs, replacement follow-up, Google posts and reviews.",
    h1: "HVAC heat wave playbook: what to do in the first 72 hours when every AC in town quits",
    lede: "In a heat wave, the HVAC company that answers, triages and gives every caller an honest time in writing keeps the work, and the one that sends people to voicemail hands it to whoever picks up. Most of it is decided in the first 72 hours. Here's a plan for the phones, the dispatch board, the follow-up, your Google profile and reviews, and it works the same way for the first hard freeze.",
    eyebrow: "HVAC busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones heat-wave ready before July",
    content: `
<div class="callout"><p><strong>Short version:</strong> before summer, finish tune-ups, set up overflow answering and missed-call text-back, and write a triage order. When the forecast turns, text maintenance members and warn customers about wait times. In the first 24 hours, answer every call and book a slot or a waitlist spot on the call, with vulnerable households first. Days 1 to 3, text honest ETAs, keep repair calls moving and park replacement quotes for proper follow-up. After each job, ask for a Google review. The same plan covers the first cold snap, with no-heat calls in place of no-cool.</p></div>

<p>You know what the first real heat wave feels like: the board is full by 9 a.m., the CSR has four callers on hold, techs are running 12-hour days, and somebody's mother has been without AC since yesterday. This is a plan you can print for the office, built around the parts most shops lose: the phones, the order of the board and the follow-up afterward.</p>

<h2>How many calls does an HVAC company get in a heat wave?</h2>
<p>Look at your own hottest week from last summer first. As a rough guide, ${TALKROUTE()} writes that calls can double or triple in 24 hours during a heat wave or hard freeze, and that nearly 35% of peak-season calls can go unanswered without dedicated dispatching or AI answering. ${ST_AFTER()} shows a bigger share of residential HVAC calls landing after hours in summer: 14.1% in June 2025 versus 9.8% in October. Vendor and platform figures, so use them to picture the problem, then use your own numbers.</p>
<p>Two quick calculations tell you where you'll break first:</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> a normal 60-call week becomes 150 in a heat wave (2.5x). If 80 of those land in the first two days, with 10 office hours a day, that's 4 calls an hour on average. But heat-wave calls bunch up in the afternoon and early evening. If an intake call takes 5 minutes, one CSR handles about 12 an hour doing nothing else, and the second and third calls ringing at the same moment still go to voicemail.<br><br>
<strong>Board (example numbers):</strong> backlog in days = open service requests ÷ (techs × calls per tech per day). 90 requests ÷ (4 techs × 6 calls a day) = 90 ÷ 24 = <strong>about 3.75 days of backlog</strong>. People will wait three days for a company that gave them a time and a text. They won't wait three days for one that never called back.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-hvac-companies", "what a missed call costs an HVAC company")} walks through the math: with example numbers, one heat-wave week of missed calls is worth about $15,800.</p>

<h2>The HVAC heat wave checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Board and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Spring, before it's hot</td><td>Set overflow: CSR first, then AI or a service for the second call, lunch and after hours. Turn on missed-call text-back.</td><td>Finish member tune-ups. Write the triage order and an after-hours rule set. Decide who's on call and who's backup.</td><td>Check your Google profile: right category, hours, service area, phone, recent photos.</td></tr>
<tr><td>Forecast turns hot (days before)</td><td>Tell the office the plan. Record a short greeting that sets expectations.</td><td>Text members: "Heat's coming. Here's how to reach us first." Stock common parts: capacitors, contactors, motors.</td><td>Post a Google update: what to check before calling, how to book.</td></tr>
<tr><td>Hours 0 to 24</td><td>Answer every call. Book a slot or a waitlist spot on the call; no "someone will call you back".</td><td>Triage order: safety, then vulnerable households, then members, then first come, first served.</td><td>Nothing new. Don't edit your profile details this week.</td></tr>
<tr><td>Hours 24 to 72</td><td>Keep overflow on. Call back every hang-up and text anyone you can't reach.</td><td>Text every booked customer an ETA the night before and a heads-up when the tech is on the way. Text the waitlist an honest update.</td><td>Second post with real photos of your vans and techs. Reply to every review.</td></tr>
<tr><td>After the spike</td><td>Look at the call log: how many rang out, and when.</td><td>Follow up every replacement quote over the next two weeks.</td><td>Ask every finished customer for a Google review by text the same day.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in a heat wave is the callback list. "We'll call you back with a time" sounds fine, but the caller keeps dialing and the next company that answers books them. Whoever picks up, person or AI, should end every call with a booked window or a waitlist spot and a text confirming it.</p>
<p>A good CSR is still your best asset; the goal is backup, not replacement. What works for most small shops: CSR answers first, AI or a service catches what they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for HVAC companies; call our demo line at {{DEMO}} and tell it your AC is blowing warm to hear how it handles you. Night calls need their own rules: see our ${A("/guides/after-hours-calls-for-hvac-companies", "after-hours HVAC call rules")}.</p>

<h2>Who goes first on the board?</h2>
<ol>
<li><strong>Safety calls.</strong> Gas smells and CO alarms get safety instructions on the phone first (leave, call the utility or 911), then a visit.</li>
<li><strong>Vulnerable households.</strong> The CDC says ${CDC_OLDER("people 65 and older are more prone to heat-related health problems")} and shouldn't rely on a fan as their main cooling when it's really hot. Ask every caller who's home.</li>
<li><strong>Maintenance members.</strong> Priority service is usually what they paid for. Honor it, or the renewal goes away.</li>
<li><strong>Everyone else, first come, first served,</strong> with an honest window.</li>
</ol>
<p>Put the order in writing so the CSR, the AI and the techs all follow the same rules, and nobody has to make the call on the fly at 6 p.m.</p>

<h2>Repairs now, replacements properly</h2>
<p>Heat waves finish off old systems, and some calls end in a replacement conversation. ${FIXR_INSTALL()} (January 2026) puts most central AC replacements at $5,000 to $12,000, about $6,000 on average, so this is a big decision made by a hot, tired homeowner. Two things help you and them:</p>
<ul>
<li><strong>Keep the board moving.</strong> If the system can be repaired safely today, repair it and quote the replacement as an option. A tech stuck in a two-hour sales talk leaves five other houses waiting.</li>
<li><strong>Follow up after the spike.</strong> Text the written quote the same day, then check in over the next two weeks. Our ${A("/guides/hvac-estimate-follow-up", "HVAC estimate follow-up guide")} has the timing and wording.</li>
</ul>
<p>Keep your normal pricing and published after-hours fee. A heat wave is when people remember which company treated them fairly.</p>

<h2>Your Google profile during a heat wave</h2>
<p>People search "AC repair near me" from a hot living room, and many call straight from the map results. What helps and what hurts:</p>
<ul>
<li><strong>Do</strong> post short updates (what to check first, how to book, honest wait times) and add real photos. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> keep hours accurate and answer questions and reviews.</li>
<li><strong>Don't</strong> add "24/7" or "AC Repair" to your business name or change your address or category mid-summer. Edits like that can trigger re-verification or a suspension at the worst time.</li>
</ul>

<h2>Reviews: the heat-wave advantage that lasts</h2>
<p>Every system you get running in a heat wave is a grateful customer and a review you can ask for. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day of the job, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers: both break Google's rules.</p>
<p>It moves fast with a short list. Cooling Comfort, an HVAC company in Inglewood, California, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. More in ${A("/guides/how-to-get-more-google-reviews-for-hvac", "how to get more Google reviews for HVAC")}.</p>

<h2>The same plan for the first cold snap</h2>
<p>Swap no-cool for no-heat and it's the same playbook: answer everything, safety first, vulnerable households next, honest windows by text. No heat in freezing weather goes to the top of the board, and gas smells and CO alarms belong at the very top of the script once furnaces are running. Ticket sizes are similar: ${FIXR_FURNACE()} (updated August 2025) puts the average furnace repair at $485, with most between $349 and $650. Before either season, run your numbers through the ${A("/tools/missed-call-calculator?trade=hvac", "missed call calculator for HVAC")} to see what one bad week could cost. For the quiet months in between, see ${A("/guides/hvac-slow-season-marketing", "HVAC slow season marketing")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For HVAC companies we set up the heat-wave side: AI answering that takes several calls at once and books service calls, missed-call text-back, estimate follow-up texts, Google review requests after every job and Google Business Profile management. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["What should an HVAC company do when a heat wave hits?", "Make sure every call gets answered and booked: overflow to AI or an answering service, text-back for hang-ups. Book a window or waitlist spot on the call, triage safety and vulnerable households first, text honest ETAs, and follow up replacement quotes after the spike."],
      ["How many calls does an HVAC company get in a heat wave?", "It depends on your market and size. One phone vendor, Talkroute, says calls can double or triple in 24 hours during a heat wave or hard freeze. Check your own call log from last summer's hottest week."],
      ["Who should get priority during an HVAC heat wave?", "A simple order: safety calls (gas smell, CO alarm) first, then households with someone 65 or older, a baby or someone medically fragile, then maintenance members, then everyone else in order. Write it down so everyone follows the same rules."],
      ["Should HVAC techs sell replacements during a heat wave?", "Quote them, but keep the board moving. If a system can be safely repaired today, repair it, give the replacement quote in writing and follow up over the next two weeks. Long sales talks during a spike leave other customers waiting."],
      ["Should I post on my Google Business Profile during a heat wave?", "Yes. Short posts with how to book, what to check first and honest wait times, plus real photos, keep the profile current. Don't change your business name, address or category mid-summer, since edits like that can trigger re-verification."],
      ["Does the heat wave plan work for a cold snap?", "Yes. Swap no-cool for no-heat: answer everything, safety first, vulnerable households next, honest windows by text. No heat in freezing weather goes to the top of the board."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: HVAC
  {
    slug: "google-business-profile-suspended-hvac-company",
    path: "/guides/google-business-profile-suspended-hvac-company",
    title: "Google Business Profile Suspended? An HVAC Company's Fix",
    description: "Why HVAC companies' Google profiles get suspended or stuck unverified: 24/7 names, city listings, shop addresses, video fails. How to fix it and appeal once.",
    h1: "HVAC company's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "HVAC profiles usually get suspended for a name with extra words like \"24/7 AC Repair Phoenix\", a separate listing for each city or for heating and cooling, a home or warehouse address shown when customers don't visit, a mailbox or virtual office, or a lead-company phone number. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If you're <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<p>For an HVAC company, the Google profile going dark in May is about the worst timing there is. The calls you'd normally get from "AC repair near me" go to the three companies still showing, right as the first hot week arrives. Here's what usually causes it, how to fix it, and what to do while you wait.</p>

<h2>Why was my HVAC company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend profiles that don't follow its guidelines. The appeals tool shows the reason for yours. For HVAC, these are the rules in ${G_GUIDE()} that matter most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Desert Air - 24/7 AC Repair &amp; Furnace Service Phoenix"</td><td>Google doesn't allow business hours, service descriptions, location details or marketing taglines in the name.</td><td>Use only the name on your license, vans and invoices: "Desert Air".</td></tr>
<tr><td>Separate listings for "Desert Air Heating" and "Desert Air Cooling," or one per city</td><td>"There should only be one profile per business," and only one per real location with its own staff.</td><td>One profile for your base. Heating, cooling, duct cleaning and so on go in as services; other towns go in as service areas.</td></tr>
<tr><td>Your home or warehouse address showing, though customers never come there</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas. Show it only if customers can really visit a staffed location during your posted hours.</td></tr>
<tr><td>A UPS Store box, P.O. box or virtual office suite</td><td>"P.O. boxes or mailboxes located at remote locations aren't acceptable," and a virtual office you don't work from isn't eligible.</td><td>Use the address you really run the business from, and hide it if customers don't visit.</td></tr>
<tr><td>A lead-company or call-center tracking number</td><td>"The phone number must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns you really send vans to.</td></tr>
</tbody>
</table>

<h2>Why real HVAC shops trip these rules</h2>
<p>Lead-generation listings, with city-name brands and a call-center number that sells the calls on, are exactly what many of these rules are written against. From the outside, a real local shop can look a lot like that: a name with "24 Hour AC Repair" in it, three listings for three suburbs, a number that forwards somewhere else. You can be completely legitimate and still trip those rules.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, your real name, and the towns you serve as service areas. And don't copy the competitor ranking with "AC Repair [City]" in their name. Fighting back with the same trick puts your own profile at risk.</p>

<h2>How to fix a suspended HVAC profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home or warehouse address if customers don't visit. Remove the extra city or heating/cooling listings. Swap any forwarding number for a local line.</li>
<li><strong>Gather matching documents.</strong> Google lists business registration, a business license, tax certificates and utility bills. The name and address should match the profile. If your state or city licenses HVAC contractors, that license is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed HVAC contractor based in Mesa serving the Phoenix area. We removed '24/7 AC Repair Phoenix' from the name to match our license, hid our home address, and deleted a second listing we'd made for Gilbert. Attached: LLC registration, contractor license and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}. Plumbers face almost the same issues; see the ${A("/guides/google-business-profile-suspended-plumber", "plumber's version of this guide")}.</p>
<p><strong>Account restriction?</strong> That's different. When the Google account itself is restricted, every profile it manages is suspended. Lift the restriction from your account first, then appeal the profile.</p>

<h2>Stuck unverified: what an HVAC verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and reviews can take up to 5 business days. Many HVAC owners get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, continuous recording of at least 30 seconds, recorded live.</li>
<li><strong>Where you're based.</strong> Street signs, landmarks or other identifiers near the business address. Working from home? Google says you can record signs and landmarks in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The tools you work with: gauges, a vacuum pump, a recovery machine, ladders, a van stocked with parts.</li>
<li><strong>Proof you run it.</strong> Yourself doing a service or getting into business-only assets. Google gives unlocking a branded van as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers (that includes the number on a certification card), or other people's faces.</li>
</ul>
<p>If the video comes back "Not successful", review the issues and record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status. Got a postcard instead? Don't request a new code or edit your name, address or category while you wait.</p>

<h2>What does every week offline cost an HVAC company?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 40 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are real new service calls and half of those book at a $450 average ticket: 40 × 60% × 50% × $450 = about <strong>$5,400 a month</strong>, or roughly $1,250 a week. In July, with 2.5 times the calls, it's about $13,500 a month, before counting any replacements. Use your own numbers.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and text your maintenance members so they book direct.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says not to create a new Business Profile for the same business.</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your ads.</strong> If your documents say "Desert Air LLC", the profile should say "Desert Air".</li>
</ul>

<h2>A real HVAC example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had its Google Business Profile stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Then came the reviews: 30 Google reviews in 25 days on the newly verified profile.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your HVAC profile is stuck or suspended, call ${PHONE}. Our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/hvac/google-business-profile", "Google Business Profile management for HVAC")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The setup checklist is in ${A("/guides/google-business-profile-for-hvac-companies", "Google Business Profile for HVAC companies")}.</p>
`,
    faq: [
      ["Why was my HVAC company's Google Business Profile suspended?", "Common HVAC causes are extra words in the name like 24/7, AC Repair or a city, separate listings for heating and cooling or for each city, a home or warehouse address shown when customers don't visit, a P.O. box or virtual office, or a lead-company phone number. The appeals tool shows the reason Google gave."],
      ["Can I put 24/7 or AC Repair in my HVAC company's Google name?", "No. Google's guidelines don't allow business hours, service descriptions, location details or taglines in the business name. Use the name on your license, vans and invoices, and list 24/7 service in your hours and services instead."],
      ["Can an HVAC company have separate Google listings for heating and cooling?", "Not for the same business at the same location. Google says there should be one profile per business. Add heating, cooling, duct cleaning and other work as services, and other towns as service areas."],
      ["What should an HVAC company show in a Google verification video?", "One live, unedited take of at least 30 seconds showing signs or landmarks near your business address, your tools such as gauges, vacuum pump and recovery machine, and proof you run the business, like unlocking a branded van or showing an invoice or permit. Don't show ID, tax or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says an appeal can only be submitted once per decision. Fix the cause before you appeal. If it's denied, Google may do an additional review, so bring new evidence."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my HVAC profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort, an HVAC company in Inglewood, was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
