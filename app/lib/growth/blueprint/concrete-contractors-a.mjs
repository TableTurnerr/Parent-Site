// Concrete contractor "blueprint" guides, batch A: phones, pour season and Google profiles (added 2026-12-02).
// Concrete version of roofing-a.mjs (missed calls, after hours, storm playbook) and roofing-d.mjs (suspended profile).
// The concrete problem is not roofing's: there are almost no true emergencies, the owner is often the finisher and the
// estimator (and can't put down a trowel when the truck is emptying), homeowners pricing a driveway or patio call two or
// three companies in the evening after work, and the calendar is set by temperature and rain. So the math leans on
// pour-day missed calls, estimate capacity and the waitlist, not on one storm weekend. Sibling pages are linked, not
// repeated: concrete-contractor-answering-service-cost (answering prices), best-ai-answering-service-for-concrete-
// contractors (vendor picks), google-business-profile-for-concrete-contractors (setup), how-to-get-more-google-reviews-
// for-concrete-contractors, google-business-profile-suspended-service-area and /blog/google-business-profile-suspended
// (general appeal screens), and the concrete-contractors-b / -c siblings (estimate follow-up, old estimates, slow season,
// LSA, budget, leads without Angi, ChatGPT).
//
// Queries targeted and intent:
// 1. missed-call-cost-for-concrete-contractors: concrete contractor missed calls, can't answer phone while pouring
//    concrete, concrete company answering service worth it, missed calls cost concrete business. Intent: an owner who
//    is on a pour or an estimate when the phone rings wants a dollar figure, especially for pour season, before paying
//    for answering.
// 2. after-hours-calls-for-concrete-contractors: concrete contractor after hours calls, evening calls for concrete
//    quotes, should a concrete contractor answer the phone at night, driveway quote calls after work. Intent: an owner
//    whose evenings are eaten by quote calls wants rules for what gets booked, what waits and what (rarely) gets forwarded.
// 3. concrete-contractor-busy-season-playbook: concrete busy season, concrete pour season, too many concrete estimates,
//    concrete contractor booked out, concrete rain delays customers. Intent: an owner heading into spring wants a plan
//    for phones, estimates, rain-outs and the waitlist so the season turns into signed pours, not chaos.
// 4. google-business-profile-suspended-concrete-contractor: concrete contractor google business profile suspended,
//    concrete company google listing suspended, concrete verification video, home-based concrete contractor google
//    profile. Intent: a concrete company's profile vanished or is stuck unverified (often after spring edits); why, and
//    how to get it back.
//
// Sources read 2026-12-02 (WebFetch/WebSearch): LawnStarter concrete driveway cost page (updated 2025-12-27: national
// average $3,500, most pay $1,885-$6,475, $6-$16 per sq ft) and concrete patio cost page (updated 2026-10-23: average
// $2,532, most pay $1,533-$4,740); ConcreteNetwork.com "How long before you can drive on new concrete" (Anne Balogh,
// 2022-08-19: walk after 24 hours, drive after 7 days, heavy vehicles 28 days, cures best above 50F, ideal 60-80F);
// Invoca Home Services Lead Conversion Benchmarks Report 2026 (July 2026: a person answered 52% of calls; construction
// is one of 9 sub-industries; answer rates range 32%-74%); Plumber magazine column (2026-09-09, by an AI voice vendor,
// citing CallRail's 2025 benchmark: home services missed 14% of calls; up to 85% of unanswered callers don't call back);
// ServiceTitan "Call trends in the trades" (its own customers, May 2025 - July 2026: 10.7%-12.1% of calls outside normal
// hours); Google Business Profile guidelines (3038177), suspended profiles (4569145), verification (7107242), video
// verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR/HubSpot speed-to-lead study, BrightLocal 2026
// (97% read reviews).
// Left out as unverifiable: Angi and HomeAdvisor concrete cost pages (403 on fetch), ACI's cold-weather definition (the
// PDF couldn't be read, so the ConcreteNetwork temperatures are used instead), any measured spring call spike for
// concrete (the trade-presets 2x multiplier is used and labeled as an example), any figure for how many quotes homeowners
// get before hiring a concrete contractor, Google's exact category label (owners told to check the category picker), any
// claim about how common lead-generation listings are in concrete map results.
// Example inputs match app/lib/trade-presets.ts (concrete-contractors: $4,500 job, 15 calls a week, 30% close, spring
// rush 2x) and are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}}
// tokens; {{DEMO}} = AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-12-02)
const LS_DRIVE = (t = "LawnStarter's concrete driveway cost page") => A("https://www.lawnstarter.com/blog/cost/concrete-driveway-price/", t);
const LS_PATIO = (t = "LawnStarter's concrete patio cost page") => A("https://www.lawnstarter.com/blog/cost/concrete-patio-price/", t);
const CN_CURE = (t = "ConcreteNetwork.com") => A("https://www.concretenetwork.com/concrete/concrete_driveways/how-long-before-you-can-drive-on-concrete.html", t);
const INVOCA = (t = "Invoca's 2026 home services benchmark report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const PLUMBERMAG = (t = "a September 2026 trade-magazine column by an AI voice vendor, citing CallRail's 2025 benchmark") => A("https://www.plumbermag.com/online_exclusives/2026/09/is-your-approach-to-after-hours-calls-hurting-business", t);
const ST_CALLS = (t = "ServiceTitan's call data from its own customers (May 2025 to July 2026)") => A("https://www.servicetitan.com/guides/call-trends-in-the-trades", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google Business Profile help (read 2026-12-02)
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
    slug: "missed-call-cost-for-concrete-contractors",
    path: "/guides/missed-call-cost-for-concrete-contractors",
    title: "Missed Calls for Concrete Contractors: What Each One Costs",
    description: "What a missed call costs a concrete contractor, with a formula to run on your own numbers, and why a pour-season week can cost about 3x a normal week.",
    h1: "What a missed call costs a concrete contractor (and what it costs in pour season)",
    lede: "A missed call costs a concrete contractor that caller's job times the odds you would have signed it, and many homeowners pricing a driveway or patio call the next company instead of leaving a voicemail. With example numbers, a normal week of missed calls is worth about $2,550. A pour-season week is worth about $7,900, because more calls, a higher miss rate and less patient callers all multiply together.",
    eyebrow: "Concrete phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every concrete call answered, even on pour days?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new customers × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $2,550 and a pour-season week loses about $7,900. Concrete has almost no emergencies, so the money doesn't leak at midnight. It leaks on pour days, when the person who answers the phone is the same person running the screed.</p></div>

<p>You know the moment. The truck is emptying, the slab has to be screeded and floated before it sets, and your phone is buzzing in a pocket you can't reach with gloves full of cement. You can't stop, and concrete doesn't wait. The question is whether those calls add up to enough to pay for a fix. Most missed-call numbers online come from companies that sell answering services, so this page gives you the formula and lets you use your own call log.</p>

<h2>How much does a missed call cost a concrete contractor?</h2>
<p>Here's the formula. Every input is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period.</strong> A week, a month, or your busiest week in pour season. Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or hit voicemail. For comparison, ${PLUMBERMAG()} puts the home services miss rate at 14%. ${INVOCA()} found a person answered only 52% of calls to home service businesses (construction is one of the nine groups it covers). A crew-run concrete company on a pour day is likely to miss more than average, so check your own log.</li>
<li><strong>Share who never come back.</strong> The same column says up to 85% of callers who don't get an answer won't call back. Some will. Many just call the next concrete company on Google.</li>
<li><strong>Share who are real new customers.</strong> Take out suppliers, your ready-mix plant, existing customers, sales calls and people asking you to fix a hairline crack you don't do.</li>
<li><strong>Your close rate</strong> on new callers who get an estimate. Be honest: it's lower than it feels, because some callers never get as far as an estimate visit.</li>
<li><strong>Your average job</strong> across everything you sign: sidewalks and steps as well as driveways, patios and stamped work.</li>
</ol>
<p>On the average job: ${LS_DRIVE()} (updated December 2025) puts the national average concrete driveway at $3,500, with most homeowners paying $1,885 to $6,475. ${LS_PATIO()} (updated October 2026) puts the average concrete patio at $2,532, with most paying $1,533 to $4,740. If you do larger driveways, tear-out and replace, stamped or colored work, or light commercial flatwork, your blend runs higher. Our examples use $4,500, the same number our free calculator starts with for concrete. Swap in yours.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 15 calls a week.<br>
15 calls × 30% missed = 4.5 missed calls<br>
4.5 × 60% who never come back = 2.7 lost callers<br>
2.7 × 70% who are real new customers = 1.89 lost leads<br>
1.89 × 30% close rate = 0.57 lost jobs<br>
0.57 × $4,500 average job = <strong>about $2,550 a week</strong>, or roughly $10,200 over a four-week month.</p></div>
<p>If that looks high, lower the inputs you doubt and run it again. If, with every guess cut back, the honest answer is still one lost job a month, compare that one patio or driveway with what a phone fix costs you each month.</p>

<h2>Why a pour-season week costs about 3 times as much</h2>
<p>When the weather turns and every homeowner who stared at a cracked driveway all winter picks up the phone at once, the math changes. Here's the same formula with only the inputs that really change in spring and summer:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Pour-season week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>15</td><td>30</td><td>Warm weather brings driveway, patio and sidewalk calls together (our calculator's 2x spring example)</td></tr>
<tr><td>Share missed</td><td>30%</td><td>40%</td><td>More pour days, more estimates, the same one or two people near a phone</td></tr>
<tr><td>Share who never come back</td><td>60%</td><td>70%</td><td>Every other concrete company is also calling homeowners back; the first one to answer books the estimate</td></tr>
<tr><td>Share who are real new customers</td><td>70%</td><td>70%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Close rate</td><td>30%</td><td>30%</td><td>Left the same</td></tr>
<tr><td>Average job</td><td>$4,500</td><td>$4,500</td><td>Left the same</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $2,550</strong></td><td><strong>about $7,900</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Pour-season math:</strong> 30 calls × 40% missed = 12 missed. 12 × 70% gone = 8.4. 8.4 × 70% real new customers = 5.88 lost leads. 5.88 × 30% close rate = 1.76 jobs. 1.76 × $4,500 = <strong>about $7,900</strong> in one week. Over 20 busy weeks (an example season), that's about $159,000 of work that went to whoever answered.</p></div>
<p>That's 2x the calls, 1.33x the miss rate and 1.17x the share who don't come back, which multiply to about 3.1x a normal week. Want this with your own numbers and the concrete example already filled in? The ${A("/tools/missed-call-calculator?trade=concrete-contractors", "missed call calculator for concrete contractors")} does it in a minute.</p>

<h3>What if you're already booked out?</h3>
<p>Fair question. If your crew is booked solid until August, a missed call today isn't worth $4,500 this week. It's still worth something: the chance to fill September and October before the cold, to pick the bigger stamped patio over the small sidewalk patch, and to raise your price because demand is there. A full calendar is a reason to answer and filter, not a reason to let it ring.</p>

<h2>Why concrete contractors miss calls (it's not laziness)</h2>
<ul>
<li><strong>You can't stop a pour.</strong> Once the truck shows up, the next couple of hours belong to the slab. Nobody is taking a call while floating, edging or jointing.</li>
<li><strong>The owner is also the estimator.</strong> You're measuring a driveway or walking a backyard with a homeowner, and it's rude to take another call.</li>
<li><strong>It's loud.</strong> Saws, the mixer drum and the pump make the phone hard to hear even when you could answer.</li>
<li><strong>Homeowners call after work.</strong> Many look at the driveway when they get home and call at 6 or 7 p.m. Our ${A("/guides/after-hours-calls-for-concrete-contractors", "guide to after-hours calls for concrete contractors")} covers what to do with them.</li>
<li><strong>Few new callers leave voicemail.</strong> A homeowner getting prices often calls more than one company. Your voicemail box tells them to try the next one.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Answering service, text-back or AI: what fits a concrete company?</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks for concrete</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers and suppliers who know you'll call back</td><td>New callers pricing a driveway hang up and call the next company</td></tr>
<tr><td>Spouse or office person</td><td>Knows your prices, your schedule and your minimum job. Hard to beat when they're there.</td><td>One person, one line. Lunch, school pickup, evenings.</td></tr>
<tr><td>Live answering service</td><td>A human voice; takes a message and follows a script</td><td>Per-minute bills climb in pour season; many take messages instead of booking estimate visits</td></tr>
<tr><td>Missed-call text-back</td><td>Catches hang-ups; many homeowners would rather text, and can send photos of the job</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, any hour; asks job type, size and town; books estimates; texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules (minimum job, service area) set up properly</td></tr>
</tbody>
</table>
<p>Prices for each option are compared in our ${A("/guides/concrete-contractor-answering-service-cost", "concrete contractor answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-concrete-contractors", "the best AI answering services for concrete contractors")}.</p>
<p>A setup that works for many small concrete companies: whoever is in the office or the truck answers first, AI picks up anything they can't (a second call, a pour, after 5 p.m.), and anyone who hangs up gets a text within a minute asking for the address and a couple of photos. TableTurnerr sets this up for concrete contractors, and you can hear the AI side by calling our demo line at {{DEMO}} and asking for a driveway quote like a homeowner would.</p>
<p>And once the estimate is out, the same speed applies to following up. Our ${A("/guides/concrete-estimate-follow-up", "concrete estimate follow-up guide")} has the texts and timing.</p>

<h2>How to measure your own missed calls this month</h2>
<ol>
<li>Pull last month's call log from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull a busy week from last May or June separately. That's the number that matters most.</li>
<li>Mark which missed calls came in during pour hours. If most of them did, you know where the leak is.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got the work done and who did it. You'll learn your "never came back" rate fast.</li>
<li>Pull your signed jobs from Jobber, your invoices or your spreadsheet and work out your real average job.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For concrete contractors we set up AI answering that takes several calls at once, picks up when you're on a pour or another call, asks the questions you'd ask, books estimate visits, and texts you a summary, plus ${A("/marketing/concrete-contractors/missed-call-text-back", "missed-call text-back for concrete contractors")} for homeowners who'd rather text a photo. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a concrete contractor?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (15 calls a week, 30% missed, 60% never return, 70% new, 30% close, $4,500 average job) that's about $2,550 a week."],
      ["How many calls do home service businesses miss?", "CallRail's 2025 benchmark, as cited in a 2026 trade-magazine column, put the home services miss rate at 14%, and Invoca's 2026 report found a person answered only 52% of calls. A concrete crew on a pour day is likely to miss more, so check your own call log."],
      ["Why does a pour-season week cost so much more?", "Several inputs get worse at once: about twice the calls, a higher miss rate because you are pouring and estimating more, and callers who won't wait because other concrete companies are answering. With example numbers that's about 3 times a normal week."],
      ["Do homeowners leave voicemails for concrete contractors?", "Some do, mostly existing customers. Homeowners getting prices for a driveway or patio often call more than one company and book whoever answers first. A text sent within a minute of the missed call, asking for the address and a photo, catches some of them."],
      ["Is a missed call worth anything if I'm booked out for months?", "Yes, just less this week. It's the chance to fill your fall calendar before the cold, to choose bigger jobs over small patches, and to raise your price while demand is high. Answer and filter rather than letting it ring."],
      ["What average job value should I use in the math?", "Your own blended average across everything you sign. For reference, LawnStarter lists the national average concrete driveway at $3,500 and the average concrete patio at $2,532. Larger driveways, tear-outs and stamped work push the blend higher."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-concrete-contractors",
    path: "/guides/after-hours-calls-for-concrete-contractors",
    title: "After-Hours Calls for Concrete Contractors: Simple Rules",
    description: "Evening and weekend calls for concrete contractors: which get forwarded, which get booked for an estimate, what the caller hears and what gets texted to you.",
    h1: "After-hours calls for concrete contractors: who answers the 7 p.m. driveway quote?",
    lede: "Almost no concrete call after hours is an emergency. Most are homeowners who just got home, looked at a cracked driveway or a muddy backyard, and are calling around for prices. The fix is a short rule set: book those callers for an estimate on the spot and text you a summary, forward only calls about a pour that's already on the schedule, and wake nobody up for a price question.",
    eyebrow: "Concrete phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles an evening driveway quote",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Calls about a pour that's already scheduled (a builder moving tomorrow's slab, your customer saying a car drove on the fresh driveway, rain about to hit a slab you poured today) get forwarded to you. (2) Everything else (driveway, patio, sidewalk and step quotes, "do you do stamped?", "what's your minimum?") gets answered, gets the job type, size, town and photos, gets an estimate visit booked, and you get a text summary. (3) Nobody gets woken up for a price. Voicemail can't follow those rules. AI answering and a texting AI can, for several callers at once.</p></div>

<p>If your evenings look like this, this page is for you: you finish a pour, clean the tools, eat dinner standing up, and then spend an hour calling back people who left messages at 6 p.m. By then two of them have already booked someone else for Saturday. The problem isn't that you need to work every evening. It's that nothing decides which calls need you and which just need a time on the calendar.</p>

<h2>When do homeowners call concrete contractors?</h2>
<p>Check your own call log first: count calls after 5 p.m. and on weekends over the last three months. For a cross-trade benchmark, ${ST_CALLS()} shows 10.7% to 12.1% of calls arriving outside normal business hours, steady through the year. That's an average across trades with real emergencies. Concrete callers are different: they aren't calling about a flood, they're calling when they're home and looking at the job. Check whether evenings and Saturday mornings are when your quote calls come.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 3 of your 15 weekly calls come in after 5 p.m. and go to voicemail.<br>
3 calls × 50% who book another company's estimate before you call back = 1.5 lost callers<br>
1.5 × 70% who are real new customers = 1.05 lost leads<br>
1.05 × 30% close rate = 0.32 lost jobs<br>
0.32 × $4,500 average job = <strong>about $1,400 a week</strong>, or about $5,700 over a four-week month.</p></div>
<p>The full formula, including pour-season weeks, is in our guide to ${A("/guides/missed-call-cost-for-concrete-contractors", "what a missed call costs a concrete contractor")}.</p>

<h2>Which after-hours concrete calls should get forwarded?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so whoever answers (person, service or AI) follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets bothered</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Builder or GC about tomorrow's pour (inspection, pump time, moving the slab)</td><td>Forwarded to you; if you don't pick up, message taken and flagged</td><td>Owner or foreman</td><td>Live call plus a text with who, which job and what changed</td></tr>
<tr><td>Your customer: someone drove on the fresh driveway, kids wrote in the slab, a form is leaking</td><td>Forwarded; caller told what to do right now (keep cars off, put up a barrier)</td><td>Owner or foreman</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>Heavy rain or a freeze forecast tonight on a slab you poured today</td><td>Forwarded so you can decide on covers</td><td>Owner</td><td>Live call plus text</td></tr>
<tr><td>Driveway, patio, sidewalk, steps or garage slab quote</td><td>Answered; job type, rough size, tear-out or new, town and timeline taken; photos requested by text; estimate visit booked</td><td>Nobody</td><td>Text summary</td></tr>
<tr><td>"Do you do stamped or colored concrete?" / "What's your minimum?"</td><td>Answered from your rules; estimate booked if it fits</td><td>Nobody</td><td>Text summary</td></tr>
<tr><td>Small crack repair or a job you don't do</td><td>Told politely; referred if you have someone you trust</td><td>Nobody</td><td>Short note in the summary</td></tr>
<tr><td>Existing customer about a finished job</td><td>Message taken, callback time promised</td><td>Nobody</td><td>Text summary</td></tr>
</tbody>
</table>
<p>The first three rows are the only ones that can cost you money tonight. Everything else costs you money only if it hits voicemail.</p>

<h2>What should an evening caller hear?</h2>
<p>The caller isn't stressed. They're shopping. They want to know you do this kind of job, that someone will come look, and when. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Are you calling about a new project, or a job we're already working on?"</li>
<li><strong>New project:</strong> "Great. What are you thinking about: a driveway, patio, sidewalk, steps, something else? Roughly how big? Is there old concrete to tear out?"</li>
<li><strong>Location and timing:</strong> "What's the address? Are you hoping to get it done this season, or just getting prices?"</li>
<li><strong>Photos:</strong> "If you can text a couple of photos to this number, it helps us give you a better estimate."</li>
<li><strong>Book it:</strong> "I can book an estimate visit. Does Tuesday evening or Thursday morning work better? You'll get a text confirming."</li>
</ul>
<p>What not to do: quote a firm price over the phone, promise a pour date, or guess at what a tear-out will cost. A price range you've written down yourself is fine if you want callers filtered early; a firm number waits for the estimate.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 7:12 p.m. Dana, 88 Birch Ln. Wants old asphalt driveway replaced with concrete, about two cars wide, 40 ft long. Also asked about a small patio out back. Sent 3 photos. Hoping for June. Booked estimate Thursday 5:30 p.m. Callback (555) 010-0147.</p></div>
<p>Forwarded calls get the same text, so even if you miss the forward, you know who to call and why.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books estimates?</th><th>Gets photos?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most quote shoppers hang up and call the next company</td></tr>
<tr><td>Live answering service</td><td>Partly; agents follow a script</td><td>Often takes a message instead</td><td>No</td><td>Per-minute cost; may not know your minimum or service area</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts the conversation</td><td>A texting AI can try to book</td><td>Yes, by text</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Can ask them to text photos</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many concrete companies the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Texting suits concrete well because photos of a cracked driveway tell you a lot before you drive out. Older homeowners in particular sometimes won't talk to an AI but will happily text; our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human voice. Ask whether they can book into your calendar or only take messages. Prices are in our ${A("/guides/concrete-contractor-answering-service-cost", "concrete contractor answering service cost guide")}.</p>

<h2>How to test your after-hours line</h2>
<ol>
<li>Write your rules (the table above is a start). Include your minimum job and the towns you cover.</li>
<li>Call your own line three times after 5 p.m.: once as a builder moving tomorrow's pour, once as a homeowner wanting a driveway, once as someone wanting a hairline crack fixed.</li>
<li>Check what happened: did the builder get forwarded? Did the driveway caller get a booked time and a photo request? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask questions you didn't think of, like "Can you match my neighbor's stamped pattern?"</li>
</ol>
<p>You can try this on ours right now: call our AI receptionist demo line at {{DEMO}}, ask for a quote on a new driveway, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls to try.</p>
<p>Once those evening callers have an estimate, the next leak is follow-up. Our ${A("/guides/concrete-estimate-follow-up", "concrete estimate follow-up guide")} covers what to send and when.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/concrete-contractors/ai-answering-service", "AI answering for concrete contractors")} with your rules: it answers any hour, takes several calls at once, asks for job type, size and town, books estimate visits, texts you a summary and forwards the calls you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Should a concrete contractor answer the phone at night?", "You don't have to personally. Set rules so calls about a scheduled pour get forwarded and everything else gets answered, booked for an estimate and summarized in a text. The goal is that no quote caller hits voicemail and you only get pulled in when a job already on the schedule needs you."],
      ["What counts as an urgent after-hours call for a concrete company?", "A builder changing tomorrow's pour, a customer reporting damage to a fresh slab (a car drove on it, someone wrote in it, a form is leaking) and weather that threatens a slab poured that day. New quote requests are not urgent; they need a booked estimate time."],
      ["What should an after-hours line ask a concrete caller?", "Job type (driveway, patio, sidewalk, steps, slab), rough size, whether old concrete needs to come out, the address, the timeline and whether they can text photos. Then book an estimate visit and confirm it by text."],
      ["How many concrete calls come after hours?", "Check your own log for calls after 5 p.m. and on weekends. ServiceTitan's data from its own customers across trades shows 10.7% to 12.1% of calls outside normal hours. Concrete quote calls can bunch up in the evening, when homeowners are home looking at the job, so check your own log."],
      ["Should after-hours staff give prices for concrete work?", "Not firm prices. Tear-out, base work, access and finish change the number. If you want to filter callers early, give them a range you have written down yourself and your minimum job, then book the estimate."],
      ["Is an AI receptionist good for concrete contractors?", "It can be, because it answers several calls at once, follows your rules, asks the right questions, books estimates and texts you a summary. Some callers prefer texting, so pair it with missed-call text-back. Test it with a fake driveway call before you rely on it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Busy season playbook
  {
    slug: "concrete-contractor-busy-season-playbook",
    path: "/guides/concrete-contractor-busy-season-playbook",
    title: "Concrete Contractor Busy Season Playbook: Pour Season Plan",
    description: "A pour-season plan for concrete contractors: answering every call, estimate backlog math, rain-out texts, the waitlist, follow-up and reviews after each pour.",
    h1: "Concrete contractor busy season playbook: phones, estimates and rain-outs in pour season",
    lede: "In concrete, the weather sets the busy season, and the spring and summer pour season packs most of the year's work into the months when slabs cure well. The contractors who come out of it with the most profit answer every call, get estimates out within days, keep an honest waitlist, reschedule rain-outs by text and ask for a review when the customer first parks on the new slab. Here's the plan, with the math to size it.",
    eyebrow: "Concrete busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before pour season starts",
    content: `
<div class="callout"><p><strong>Short version:</strong> before spring, make sure every call gets answered (overflow to AI or a service, text-back for hang-ups), write your minimum job and service area down, and tidy your Google profile. In the rush, book estimate visits on the call, ask for photos by text, group estimates by area, and tell people an honest start date. When it rains, text every affected customer the same day with a new date. After each pour, send care instructions and ask for a Google review about a week later, when they first drive on it. In late summer, start booking fall pours before the cold.</p></div>

<p>You already know what pour season feels like: the phone rings all day, every evening is estimates, the schedule is written in pencil because of the forecast, and somewhere in there you still have to finish slabs. This is a plan you can pin up, built around the parts that slip when you're on the tools: the phone, the estimate backlog, rain-outs and follow-up.</p>

<h2>When is concrete busy season?</h2>
<p>It depends on your climate, so look at your own last two years of signed jobs by month. The weather is what drives it. ${CN_CURE()} says concrete cures best at air temperatures above 50°F, that curing slows sharply or can stop when it's colder, and that the ideal range for placing a driveway is 60°F to 80°F. In most of the country that squeezes residential flatwork into spring, summer and early fall, and homeowners know it: they start calling when the snow melts.</p>
<p>Our free calculator uses a 2x spring example for concrete (twice the normal weekly calls). Check it against your own log. If your busiest month had three times the calls of your quietest, use that.</p>

<h2>How many estimates can you actually run in pour season?</h2>
<p>For most small concrete companies, the bottleneck in spring isn't calls. It's the owner's evenings. Two quick calculations show where you'll break first:</p>
<div class="callout"><p><strong>Estimates (example numbers):</strong> 30 calls a week in pour season × 60% who want an on-site estimate = 18 estimate requests a week. If you can fit 10 estimate visits a week around pours, you fall 8 behind every week. After four weeks, 32 people are waiting, and most of them have called someone else.<br><br>
<strong>Pours (example numbers):</strong> booked-out weeks = signed jobs waiting ÷ pours your crew can do a week. 24 signed jobs ÷ 3 pours a week = <strong>8 weeks booked out</strong>. Many homeowners will wait 8 weeks for a contractor who gave them a date and kept them posted. Few will wait for one who never called back.</p></div>
<p>Ways to get more out of the same evenings:</p>
<ul>
<li><strong>Photo estimates first.</strong> Ask every caller for photos and rough measurements by text. Simple jobs (a sidewalk section, a small pad) can get a range by text before anyone drives out.</li>
<li><strong>Say your minimum.</strong> If you don't take jobs under a certain size, say so on the call so you don't drive 40 minutes for a step repair.</li>
<li><strong>Group visits by area.</strong> Do three estimates in one town on Tuesday instead of crossing the county every night.</li>
<li><strong>Price for demand.</strong> If you're 8 weeks out, your prices may be low for the demand. Raising prices in pour season is honest when the calendar says so.</li>
</ul>

<h2>The pour-season checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Estimates and schedule</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Late winter, before the first warm weeks</td><td>Set overflow: you or the office first, then AI or a service for a second call, pours and evenings. Turn on missed-call text-back.</td><td>Write your minimum job, service area and a rough price range. Write a booking script and an estimate follow-up sequence.</td><td>Check your Google profile: category, hours, service area, phone and recent photos of finished work.</td></tr>
<tr><td>First warm weeks</td><td>Answer every call. Book estimate visits on the call; don't take "call me back" messages.</td><td>Ask for photos by text. Group estimates by area. Send estimates within a couple of days.</td><td>Post photos of last year's best jobs and the towns you work in.</td></tr>
<tr><td>Peak season</td><td>Keep overflow on; this is when pour days and calls collide.</td><td>Give an honest start date with every signed job. Keep a waitlist for cancellations.</td><td>Reply to every new review.</td></tr>
<tr><td>Rain days</td><td>Text every customer whose pour moved, the same morning.</td><td>Offer the next open date and pull from the waitlist if someone can't make it.</td><td>Use the day to post photos and answer messages.</td></tr>
<tr><td>Late summer and fall</td><td>Keep answering; the fall rush is real in cold climates.</td><td>Follow up on every unsold estimate from spring: "We have openings in September before the cold."</td><td>Ask every finished customer from the season who hasn't reviewed yet.</td></tr>
<tr><td>After every pour</td><td>Send care instructions by text the same day.</td><td>Note the job in your list for a follow-up next year (sealing, another project).</td><td>Ask for a Google review about a week later.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book estimates on the call</h2>
<p>The biggest leak in pour season is the message pad. "I'll have him call you tonight" sounds fine, but the homeowner calls two more companies while they wait, and the first one to set a time gets the visit. Whoever picks up, person or AI, should end every call with a booked estimate time or a waitlist spot, and a text confirming it.</p>
<p>If your spouse or an office person answers, they're still your best asset; the goal is to back them up on pour mornings and evenings, not replace them. TableTurnerr sets that backup up for concrete companies. Before the season, run your own numbers through the ${A("/tools/missed-call-calculator?trade=concrete-contractors", "missed call calculator for concrete contractors")} to see what a pour-season week of missed calls is worth; with example numbers it's about $7,900 a week (the math is in our ${A("/guides/missed-call-cost-for-concrete-contractors", "missed call cost guide for concrete contractors")}). For evening calls, see our ${A("/guides/after-hours-calls-for-concrete-contractors", "after-hours call rules for concrete contractors")}.</p>

<h2>Rain-outs and reschedules: keep the waitlist warm</h2>
<p>Every concrete contractor reschedules. What loses customers is silence. A short text the morning of a rain-out saves most of the phone calls you'd otherwise get:</p>
<div class="callout"><p><strong>Example rain-out text:</strong> Hi Dana, it's Mike from [Company]. Heavy rain is forecast today, so we're moving your driveway pour. The next open day is Thursday. Does that work? If it rains again we'll text you first thing that morning.</p></div>
<p>Keep a short list of signed customers who said "any day is fine". When a pour moves or someone cancels, text them first. That's how a rain-out turns into a full week instead of a lost one.</p>

<h2>Follow-up: where pour-season jobs are won or lost</h2>
<ul>
<li><strong>Same day as the call:</strong> a text with the booked estimate time and your name.</li>
<li><strong>After the estimate:</strong> the price goes out fast, by text and email, not "I'll get you numbers next week".</li>
<li><strong>Over the next two weeks:</strong> a few short follow-ups. Homeowners are often comparing more than one bid, and the contractor who checks in politely often wins.</li>
<li><strong>Late summer:</strong> one more text to every spring estimate that didn't sign, offering fall dates.</li>
</ul>
<p>Our ${A("/guides/concrete-estimate-follow-up", "concrete estimate follow-up guide")} has the timing and wording.</p>

<h2>Reviews: ask when they first park on it</h2>
<p>Concrete gives you a natural moment to ask. ${CN_CURE("ConcreteNetwork.com")} says you can usually walk on a new driveway after 24 hours, drive and park on it after about 7 days, and should keep heavy vehicles like RVs and large trucks off for at least 28 days. Text those care instructions the day you pour, then send the Google review request about a week later, when the customer pulls the car onto the new driveway for the first time and is happiest with it.</p>
<p>Reviews matter: ${BRIGHTLOCAL()} found 97% of consumers read online reviews for local businesses. Ask every customer the same way, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers; both break Google's rules. It can move quickly: Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. More in ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "how to get more Google reviews for concrete contractors")}.</p>

<h2>Your Google profile in pour season</h2>
<ul>
<li><strong>Do</strong> add photos of finished driveways, patios and stamped work, and post short updates about the towns you're working in. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> keep hours accurate and reply to reviews and questions.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of the season. Edits like that can trigger re-verification at the worst time.</li>
</ul>

<h2>When the season ends</h2>
<p>When the cold comes, the list you built all season is your winter work: unsold estimates, past customers who might want sealing or another project, and everyone who hasn't left a review yet. Our ${A("/guides/concrete-slow-season-marketing", "concrete slow season marketing guide")} covers what to do with it.</p>

<h2>Where we fit</h2>
<p>${WHO} For concrete contractors we set up the pour-season side: AI answering that takes several calls at once and books estimate visits, missed-call text-back that asks for photos, estimate follow-up texts, Google review requests after every job and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is the busy season for concrete contractors?", "Mostly spring, summer and early fall, set by the weather. ConcreteNetwork.com says concrete cures best above 50°F and the ideal range for placing a driveway is 60°F to 80°F. Check your own signed jobs by month to see your exact season."],
      ["How do I keep up with concrete estimates in the busy season?", "Ask every caller for photos and rough measurements by text, give simple jobs a range by text, state your minimum job on the call, group estimate visits by area, and send prices within a couple of days. If you are falling behind every week, raise your price."],
      ["How should a concrete contractor handle rain delays?", "Text every affected customer the morning of the rain-out with the next open date, and keep a short list of signed customers who can take any day so cancellations and moved pours get filled quickly."],
      ["How far booked out should a concrete contractor be?", "Work it out: signed jobs waiting divided by the pours your crew can do each week. With example numbers, 24 jobs at 3 pours a week is 8 weeks. Tell customers that honestly and keep them updated by text."],
      ["When should a concrete contractor ask for a review?", "About a week after the pour, when the customer can first drive and park on the new driveway, by text with a direct link to your Google review page. Send care instructions on pour day and the review request when they are using the work."],
      ["How long before you can drive on a new concrete driveway?", "ConcreteNetwork.com says you can usually walk on it after 24 hours and drive and park on it after about 7 days, avoiding the edges, and should keep RVs and large trucks off for at least 28 days. Your mix and the weather can change that."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-concrete-contractor",
    path: "/guides/google-business-profile-suspended-concrete-contractor",
    title: "Concrete Contractor Google Profile Suspended? How to Fix It",
    description: "Why concrete contractors' Google profiles get suspended or stuck unverified: keyword names, sister-brand listings, home addresses, bad videos. Fix and appeal.",
    h1: "Concrete contractor's Google Business Profile suspended or stuck unverified: why, and how to get it back",
    lede: "Common reasons concrete profiles get suspended are a home or yard address showing on a business customers never visit, a name stuffed with services and towns like \"Stamped Concrete Driveways and Patios Austin\", extra listings for a sister brand or a nearby city, or a mailbox address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If you're <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my concrete company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool shows the reason for yours. For concrete contractors, these are the rules in ${G_GUIDE()} that get broken most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home or equipment-yard address showing, though customers never come there</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>"Austin Concrete Pros - Driveways, Patios &amp; Stamped Concrete"</td><td>Google doesn't allow unnecessary information in the name, including service details, location details and marketing taglines.</td><td>Use only the name on your license, trucks and invoices: "Austin Concrete Pros" if that's really the name, or your actual company name.</td></tr>
<tr><td>A listing for each nearby city, or separate listings for "XYZ Concrete" and "XYZ Stamped Concrete" with the same phone and address</td><td>"There should only be one profile per business." And if one location combines two or more brands, Google says not to combine the brand names into a single profile.</td><td>One business, one profile. Add the other cities as service areas and stamped, decorative or foundation work as services.</td></tr>
<tr><td>A UPS Store box, a P.O. box or a virtual office suite</td><td>P.O. boxes or mailboxes at remote locations "aren't acceptable," and a rented mailing address you don't operate from isn't eligible.</td><td>Use the address you really run the business from (often home or the yard) and hide it.</td></tr>
<tr><td>A number that forwards to a lead company or a call center</td><td>The number "must be under the direct control of the business," and numbers that redirect people to landing pages aren't allowed.</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim it to the towns you really pour in.</td></tr>
</tbody>
</table>

<h2>Why concrete profiles trip these rules</h2>
<p>A lot of concrete companies are run from home with a yard of forms, a trailer and a truck, which is exactly what Google's service-area rules are about. Some also grew a second name over the years: a decorative or stamped brand, a foundation side, a "& Paving" or "& Landscaping" name on the trailer. And the map results in concrete are competitive, so it's tempting to add "Driveways" and the city to the name because the company ranking above you did.</p>
<p>Google's rules are written against listings that look like lead-generation fronts: a city-and-service name, a mailbox address, a phone number that forwards somewhere else, a listing in every town. A real, local concrete contractor can trip the same wires without meaning to. The fix is to look like exactly what you are: one business, one real base, one local phone, one real name, and your towns listed as service areas. Copying a competitor's keyword name puts your own profile at risk.</p>

<h2>How to fix a suspended concrete profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home or yard address. Remove extra city or sister-brand listings that are really the same business. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists business registration, a business license, tax certificates and utility bills as evidence. The name and address on each should match the profile. If your city or state licenses contractors, that license is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a concrete contractor based in Pflugerville serving Austin-area homes. We removed 'Driveways, Patios &amp; Stamped Concrete' from the name to match our registration, hid our home address, and deleted a second listing we made for Round Rock. Attached: LLC registration, contractor registration and an electric bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, the profiles you manage are suspended. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a concrete contractor's video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many concrete contractors get offered a video. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Avoid empty land or spots with no clear markers. A yard full of equipment with no street sign in shot can fail.</li>
<li><strong>Your equipment.</strong> The professional tools and equipment you use: forms and stakes, screeds, bull floats, a power trowel, a concrete saw, rebar, wheelbarrows, your trailer.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets. Google's example is unlocking a van with your business branding, so unlock the lettered truck or the tool trailer. Google says you can also show a business permit, invoice or utility bill that matches the profile name.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private information, or other people's faces (so don't film your crew).</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} has more, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most codes arrive within 14 days and expire after 30. Don't request a new code, and don't edit your name, address or category while you wait, or the code won't work. If you plan spring updates to your profile before pour season, make them before or after verification, not during.</p>

<h2>What does every week offline cost a concrete contractor?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 8 calls a month before it went dark (check the calls figure in your profile's performance report). If those callers don't find you another way, 70% are real new jobs and 30% of those sign at $4,500: 8 × 70% × 30% × $4,500 = about <strong>$7,560 a month</strong>, or roughly $1,750 a week. In pour season, if calls double (our 2x example), it's double. Use your own numbers.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and ask past customers for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Ridgeline Concrete LLC", the profile should say "Ridgeline Concrete".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a concrete contractor faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/concrete-contractors/google-business-profile", "Google Business Profile management for concrete contractors")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-concrete-contractors", "Google Business Profile for concrete contractors")}.</p>
`,
    faq: [
      ["Why was my concrete company's Google Business Profile suspended?", "Common causes for concrete contractors are a home or yard address shown on a service-area business, services or towns in the name, extra listings for nearby cities or a sister brand, a P.O. box or virtual office address, or a phone number that forwards to a call center. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google listings for my concrete and stamped concrete brands?", "Not if they are really one business with the same phone, address and crew. Google allows one profile per business, and says not to combine brand names into a single profile. List stamped and decorative work as services on your one profile."],
      ["Can I put Driveways or my city in my concrete company's Google name?", "No, unless it is genuinely part of your registered name. Google's guidelines don't allow service details, location details or marketing taglines in the business name. Use the name on your license, trucks and invoices."],
      ["What should a concrete contractor show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, the tools you use (forms, screeds, floats, a trowel machine, a saw) and proof you run the business, such as unlocking your lettered truck or trailer or showing a matching invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my concrete company's profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
