// Landscaping "blueprint" guides, batch A: phones, the spring rush and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for landscaping: the busy spell is the spring rush (cleanups, mulch, beds,
// patios and maintenance sign-ups all at once), the after-hours call is usually a homeowner planning a project at 8 p.m.
// or on Saturday, with the occasional broken irrigation line or storm limb, and the money is the job plus the mowing or
// maintenance customer some callers turn into. Sibling pages are linked, not repeated: landscaping-answering-service-cost
// (answering prices), best-ai-answering-service-for-landscapers (vendor picks), google-business-profile-for-landscapers
// (setup), google-business-profile-suspended-service-area and /blog/google-business-profile-suspended (general
// walk-throughs), plus this trade's sibling blueprint guides in landscaping-b.mjs and landscaping-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-landscapers: missed calls landscaping, landscaping company missing calls, landscaper missed
//    call cost, landscaping calls going to voicemail. Intent: an owner running crews suspects the phone leaks new
//    customers in spring and wants a dollar figure, counting maintenance customers, before paying for answering.
// 2. after-hours-calls-for-landscapers: after hours landscaping calls, landscaping answering service evenings weekends,
//    broken sprinkler line emergency call, storm cleanup calls at night. Intent: an owner who finds Saturday and evening
//    voicemails on Monday wants rules for what gets forwarded, what gets booked and what waits.
// 3. landscaping-spring-rush-playbook: landscaping busy season, how to handle spring landscaping calls, landscaping
//    estimate backlog spring, spring landscaping marketing. Intent: an owner wants a plan so the phones, estimates,
//    crew schedule and follow-up hold up when every homeowner calls in the same few weeks.
// 4. google-business-profile-suspended-landscaper: google business profile suspended landscaping, landscaping company
//    google listing suspended, lawn care google profile not verified. Intent: a landscaper's profile vanished or is stuck
//    unverified, often right before spring; why and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): LawnStarter "How Much Does Landscaping Cost in 2026?" by Jordan Ardoin, updated
// Oct 5, 2026 ($1,400-$1,660 average; flower bed planting $865-$3,000; patio $8-$24/sq ft; landscape design
// $1,390-$6,850; yard cleanup $216-$462); LawnStarter "How Much Does Lawn Mowing Cost in 2026?" by Maria Isabela Reis,
// updated Dec 1, 2026 ($44-$71 a visit, about $58 average; weekly season about 26 weeks Midwest, 45 Southeast; annual
// Midwest $1,222-$1,742, Southeast $1,980-$3,060); NALP's The Edge blog "Business Smarts: Handling Customer Calls" by
// Jill Odom, July 21, 2022 (qualitative: even in a normal season companies may struggle to return every call; many
// callers hang up rather than leave voicemail; a broken irrigation line can be an emergency); AgentZap (an AI answering
// vendor) "landscaping spring rush", Feb 3, 2026, updated May 20, 2026 (unsourced vendor claims, labeled as such: 30-50%
// of calls missed in peak season by unprepared companies; 300-400% winter-to-spring call spike); Google Business Profile
// guidelines (answer/3038177, re-read 2026-12-02 for seasonal hours, name, service area, brands, P.O. box and phone
// rules). Google suspension, appeals, verification and video pages reused from roofing-d.mjs (read 2026-12-01/02), with
// statements kept as worded there. General figures from research/roofer-search-problems-2026-12-02.md with their links:
// HBR speed-to-lead (2011), BrightLocal 2026 (97% read reviews).
// Example inputs come from app/lib/trade-presets.ts (landscaping: $1,500 ticket, 30 calls a week, 35% close, spring
// rush 2.5x) and are labeled as examples; miss rates, return rates, the 8-week rush, the 3-season mowing customer,
// estimate capacity and crew-days are labeled example assumptions.
// Left out as unverifiable: any landscaping-specific missed-call or after-hours rate from a named study (only unsourced
// vendor figures exist, used once and labeled), any live answering service price for landscapers (linked to the
// answering-cost guide instead), any claim that Google treats landscapers differently from other service-area
// businesses, SEO-blog anecdotes about landscaping suspensions (Search Engine Land page returned 403, so not used), any
// spring start month by region. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens;
// {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Landscaping sources (2026-12-02)
const LS_LAND = (t = "LawnStarter's 2026 landscaping cost guide") => A("https://www.lawnstarter.com/blog/cost/landscaping-price/", t);
const LS_MOW = (t = "LawnStarter's 2026 lawn mowing cost guide") => A("https://lawnstarter.com/blog/cost/lawn-mowing-price", t);
const NALP = (t = "the National Association of Landscape Professionals' blog") => A("https://blog.landscapeprofessionals.org/business-smarts-handling-customer-calls/", t);
const AGENTZAP = (t = "AgentZap, an AI answering vendor") => A("https://agentzap.ai/blog/landscaping-spring-rush", t);
// General (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (read 2026-12-01/02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, QuickBooks and other software through Zapier or Make. No software? We import your customer list.`;
const CALC = "/tools/missed-call-calculator?trade=landscaping";

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-landscapers",
    path: "/guides/missed-call-cost-for-landscapers",
    title: "Missed Calls in Landscaping: What Each One Really Costs",
    description: "What a missed call costs a landscaping company, with a formula for your own call log, the mowing customer you also lose, and why a spring week costs over 5x.",
    h1: "What a missed call costs a landscaping company (and what it costs in the spring rush)",
    lede: "A missed call costs a landscaper the value of that caller's job times the odds they'd have hired you, plus the mowing or maintenance customer some of them would have become. With the example numbers below, a normal week of missed calls is worth about $1,180 in jobs, and a spring rush week about $6,600. Run the formula with your own call log to get your real number.",
    eyebrow: "Landscaping phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every landscaping call answered, even mid-job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. With the example numbers below, that's about $1,180 a week in a normal week and about $6,600 in a spring rush week, before you count the mowing customers you'd have kept for years. Spring isn't worse because of one thing: more calls, a higher miss rate and less patient callers all multiply. The fix has to work when you're on a mower and three people call at once.</p></div>

<p>You already know you miss calls. You're running a crew, the trimmer is going, your phone is in the truck, and the person who does your books is also the person who answers the phone. The question is whether it costs enough to pay for a fix. Most missed-call numbers online come from companies selling answering services, so this page gives you the formula instead and lets you plug in your own call log.</p>

<h2>How much does a missed call cost a landscaping company?</h2>
<p>Every input below is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a spring week). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted a few seconds.</li>
<li><strong>Share who never come back.</strong> Some missed callers try again or leave a message you return. Many call the next landscaper on Google instead.</li>
<li><strong>Share who are new customers with real work.</strong> Take out current customers, suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers: of the real leads, how many end up hiring you?</li>
<li><strong>Your average job</strong> across everything you sell, cleanups and small jobs included.</li>
</ol>
<p>On the average job: ${LS_LAND()} says homeowners pay $1,400 to $1,660 on average for professional landscaping, with flower bed planting at $865 to $3,000, patios at $8 to $24 a square foot, landscape design at $1,390 to $6,850 and a one-time yard cleanup at $216 to $462. Most landscapers sell a mix. If half your signed jobs are $350 cleanups and half are $2,650 bed and planting jobs, your blended average is $1,500. Use your own blend.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 30 calls a week.<br>
30 calls × 25% missed = 7.5 missed calls<br>
7.5 × 50% who never come back = 3.75 lost callers<br>
3.75 × 60% who are real new customers = 2.25 lost leads<br>
2.25 × 35% close rate = 0.79 lost jobs<br>
0.79 × $1,500 average job = <strong>about $1,180 a week</strong>, or roughly $4,700 over a four-week month.</p></div>
<p>If that looks high, lower the inputs you doubt and run it again. Even with cautious guesses, most crews lose at least a couple of jobs a month to the phone.</p>

<h2>The part most landscapers forget: the mowing customer who would have stayed</h2>
<p>A landscaping caller isn't always a one-time job. Some of the people who call for a spring cleanup stay on for mowing or maintenance for years. ${LS_MOW()} puts mowing at $44 to $71 a visit, about $58 on average, with a weekly season of about 26 weeks in the Midwest and about 45 in the Southeast.</p>
<div class="callout"><p><strong>Example:</strong> $58 a visit × 26 weekly visits = $1,508 a season. Keep that customer 3 seasons (an example; check your own renewal rate) and they're worth about $4,500. If 1 in 3 of the 0.79 jobs you lost each week would have turned into a customer like that, add 0.26 × $4,524 = <strong>about $1,180 a week</strong> in future mowing revenue.</p></div>
<p>That second number is why one missed call in March can cost more than the job the caller asked about.</p>

<h2>Why a spring rush week costs so much more</h2>
<p>When the first warm weekend hits, everyone looks at their yard at once. ${NALP()} has pointed out that even in a normal season, companies can struggle to return every new and current customer call. ${AGENTZAP()}, says companies can miss 30% to 50% of calls during the spring rush, but doesn't name a source, so check it against your own log from last April.</p>
<p>Now run the same formula, changing only what really changes in a rush week. The 2.5x call volume matches the spring setting in our landscaping calculator; use your own.</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring rush week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>30</td><td>75</td><td>Cleanups, mulch, beds, patios and mowing sign-ups all at once</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>Crews are out longer; the phone rings while you're loading the trailer</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>60%</td><td>Homeowners call around and book whoever gives them a date</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>70%</td><td>Spring brings new homeowners and people who did it themselves last year</td></tr>
<tr><td>Close rate</td><td>35%</td><td>35%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$1,500</td><td>$1,500</td><td>Left the same, though spring installs often run bigger</td></tr>
<tr><td><strong>Lost jobs revenue</strong></td><td><strong>about $1,180</strong></td><td><strong>about $6,600</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring week math:</strong> 75 calls × 40% missed = 30 missed. 30 × 60% gone = 18. 18 × 70% real new customers = 12.6 lost leads. 12.6 × 35% close rate = about 4.4 jobs. 4.4 × $1,500 = <strong>about $6,600</strong> in one week. Over an example 8-week rush, that's about $53,000, before counting the mowing customers.</p></div>
<p>The multiplier: 2.5x the calls, 1.6x the miss rate, 1.2x the share who don't come back and about 1.17x the share who are real leads. Multiply those and you get roughly 5.6x a normal week. That's why the weeks you're busiest are the weeks the phone costs you most. The ${A(CALC, "missed call calculator for landscapers")} runs this with your numbers in a minute, with the landscaping preset already filled in.</p>

<h2>Why landscapers miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is on the crew.</strong> You can't hear a phone over a zero-turn, and you can't answer with gloves full of mulch.</li>
<li><strong>One office person, one line.</strong> Often a spouse or a part-timer who also does payroll and invoices. Two calls at once means one goes to voicemail.</li>
<li><strong>Evenings and weekends.</strong> Homeowners plan yard projects after work and on Saturday morning. Our ${A("/guides/after-hours-calls-for-landscapers", "guide to after-hours landscaping calls")} covers what to do with them.</li>
<li><strong>Callers don't leave voicemails.</strong> The NALP piece notes many callers hang up rather than leave a message, and that the messages that do get left can be missing parts like a name or number.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Landscaping answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next landscaper</td></tr>
<tr><td>An office manager</td><td>Knows your crews, your schedule and your customers. Hard to beat most of the year.</td><td>One person, one line. Spring Mondays, lunch, evenings.</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script and takes messages</td><td>Per-minute bills climb in spring; many take messages instead of booking estimates</td></tr>
<tr><td>Missed-call text-back</td><td>Catches hang-ups; lots of homeowners would rather text a photo of the yard anyway</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Several calls at once, 24/7, books estimate visits, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Prices for each are compared in our ${A("/guides/landscaping-answering-service-cost", "landscaping answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-landscapers", "the best AI answering services for landscapers")}.</p>
<p>A setup that works for most small landscaping companies: the office answers first, AI picks up anything they can't (a second call, lunch, after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for landscapers, and you can hear the AI side by calling our demo line at {{DEMO}} and asking for a spring cleanup quote like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull last April or May separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a month ago and ask whether they got the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull signed jobs from Jobber or your spreadsheet and work out your real average job and how many became maintenance customers.</li>
<li>Put the numbers into the formula. Then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For landscapers we set up AI answering that takes several calls at once, picks up when you're on another call, books estimate visits and texts you a summary, plus ${A("/marketing/landscaping/missed-call-text-back", "missed-call text-back for landscapers")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a landscaping company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (30 calls a week, 25% missed, half never return, 60% new, 35% close, $1,500 average job) that's about $1,180 a week."],
      ["Should I count maintenance customers in the missed call math?", "Yes, if you sell mowing or maintenance. LawnStarter's 2026 guide puts mowing at about $58 a visit on average, so a weekly customer over a 26-week season is worth about $1,500 a year, and more if they stay several seasons."],
      ["Why does the spring rush cost so much more?", "Several things get worse at once: more calls, a higher miss rate while crews are out, homeowners who book whoever gives them a date first, and more of them are new customers. Multiplied together, a spring week can cost five or six times a normal week."],
      ["How many calls do landscaping companies miss?", "No independent study gives a reliable number for landscaping. One AI answering vendor says companies can miss 30% to 50% of calls during the spring rush, without naming a source. Your phone provider's call log will tell you your real rate."],
      ["Do homeowners leave voicemails for landscapers?", "Some do, especially existing customers. Many new callers hang up and call the next company. A text sent within a minute of the missed call catches some of them, and many homeowners are happy to text photos of the yard."],
      ["Is a landscaping answering service worth it?", "Usually, if one saved job a month covers the cost. Live services can get expensive in spring when billed by the minute. AI answering handles several calls at once, and missed-call text-back is the cheapest safety net. Run the missed call math first."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-landscapers",
    path: "/guides/after-hours-calls-for-landscapers",
    title: "After-Hours Calls for Landscapers: Who Answers, What Waits",
    description: "Evening and weekend calls for landscapers: simple rules for broken irrigation lines and storm limbs, booking estimates at 8 p.m., and voicemail vs AI.",
    h1: "After-hours landscaping calls: who answers on Saturday morning, and what to do with them",
    lede: "Most after-hours landscaping calls aren't emergencies. They're homeowners planning a project after work or on the weekend, which makes them some of your best leads. The fix is a short set of rules: a broken irrigation line that won't shut off or a storm limb on the house gets forwarded, and everything else gets answered, booked for an estimate and summarized in a text you read in the morning.",
    eyebrow: "Landscaping phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a Saturday estimate call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Water running that the caller can't shut off, a tree or big limb on a house, car or driveway, or a problem on one of your own job sites: safety first, then forward to the on-call phone. (2) Everything else (estimates, spring cleanups, design consults, mowing sign-ups, yard debris after a storm): answer, take the details and photos, book an estimate visit, and text the owner a summary. (3) Nobody gets woken up for a quote. Voicemail can't follow those rules. AI answering and a good answering service can, and text-back catches the people who hang up.</p></div>

<p>If you've ever opened your phone Monday morning to five voicemails from the weekend, and two of them already booked someone else by the time you called back, this page is for you. Landscaping is different from plumbing or roofing: very few of your after-hours calls are emergencies. But the people calling at 8 p.m. on a Tuesday or 9 a.m. on a Saturday are often the ones standing in their yard, deciding to spend money.</p>

<h2>How many landscaping calls come after hours?</h2>
<p>Check your own call log: count calls after 5 or 6 p.m. and on weekends over the last three months, and look at last spring separately. ${AGENTZAP()} says 35% of homeowners research and call after hours, but doesn't say what that measures or where it comes from, so treat your own log as the real answer.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 6 of your 30 weekly calls come in after hours and go to voicemail.<br>
6 calls × 50% who book someone else before you call back = 3 lost callers<br>
3 × 70% who are real new customers = 2.1 lost leads<br>
2.1 × 35% close rate = 0.74 lost jobs<br>
0.74 × $1,500 average job = <strong>about $1,100 a week</strong>, or roughly $4,400 over a four-week month.</p></div>
<p>After-hours callers skew toward new customers because your current ones usually text you or wait for Monday. The full formula, including spring weeks and the mowing customers you lose with them, is in our guide to ${A("/guides/missed-call-cost-for-landscapers", "what a missed call costs a landscaping company")}.</p>

<h2>Which after-hours landscaping calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit what you do (if you don't do storm cleanup, say so and refer it out), then write it down so whoever answers follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Sprinkler or irrigation line broken, water running, can't shut it off</td><td>Caller is told to turn off the water at the irrigation shut-off or the main; if they can't, forwarded to on-call</td><td>On-call person</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Tree or large limb on the house, a car or across the driveway after a storm</td><td>If anything is touching a power line: stay away and call the utility or 911. Otherwise forwarded if you do storm cleanup, or booked first thing</td><td>On-call person (if you do storm work)</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>A problem on one of your jobs: washout on new sod or grading after heavy rain, an open trench, a loose paver edge</td><td>Forwarded; it's your site and your safety issue</td><td>On-call person</td><td>Live call plus text</td></tr>
<tr><td>Commercial or HOA client: debris blocking an entrance or lot</td><td>Forwarded or booked first thing, per their contract</td><td>Depends on the contract</td><td>Text, flagged urgent</td></tr>
<tr><td>Spring cleanup, mulch, beds, patio or design estimate</td><td>Answered, details and photos taken, estimate visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Mowing or maintenance sign-up</td><td>Address, rough lot size and frequency taken; first visit or estimate booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Yard debris after a storm, nothing on a structure</td><td>Booked for a cleanup estimate</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Current customer with a schedule question or complaint</td><td>Message taken, callback time promised</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>${NALP("The National Association of Landscape Professionals' blog")} makes the same point about why the phone matters: it's hard to know whether a missed call is a new customer or a loyal client, and it could be a real emergency, like a busted irrigation pipe.</p>

<h2>What should the caller hear?</h2>
<p>An after-hours caller planning a project isn't stressed, but they are shopping. They want a real answer, a time and a sense that you'll actually show up. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Is water running that you can't shut off, or is a tree or limb down on the house or driveway?"</li>
<li><strong>If yes:</strong> "Okay. If anything is touching a power line, stay well away and call the utility. If it's water, the shut-off for the sprinklers is usually near the backflow valve or where the system leaves the house. I'm connecting you to our on-call person now."</li>
<li><strong>If no:</strong> "Great, I can get you on the estimate schedule. What's the address, and what are you thinking about doing? If you can text us a few photos of the yard, we can often give you a ballpark sooner."</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. Reply to it anytime with more photos or questions."</li>
</ul>
<p>What not to do: quote a patio or planting price without seeing the yard, or promise a start date in May when your crews are booked out six weeks.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds over coffee, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call Sat 8:47 a.m. Dana, 27 Maple Ct. Wants front beds redone and a paver patio, about 12x14, before a graduation party in June. Sent 4 photos by text. Booked estimate Tuesday 4 p.m. No budget set yet. Found us on Google. Callback (555) 010-0147.</p></div>
<p>Urgent calls get the same text plus the live forward, so even if you miss the forwarded call you know who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books estimates?</th><th>Handles a busy Saturday?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Many new callers hang up and call the next company</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through urgent calls</td><td>Often takes a message instead</td><td>Can queue callers; per-minute bills climb in spring</td><td>Cost in busy weeks</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes, texts go out to everyone</td><td>Only works if the homeowner answers</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many landscapers the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Older homeowners sometimes won't talk to an AI but will happily text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human voice. Ask how they bill in April and May and whether they can book into your calendar or only take messages. Prices are compared in our ${A("/guides/landscaping-answering-service-cost", "landscaping answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once as a broken sprinkler line, once as a patio estimate, once as a mowing sign-up.</li>
<li>Check what happened: was the water call forwarded? Did the patio get a booked time? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask things you didn't think of, like "do you do snow?"</li>
</ol>
<p>You can try ours now: call our AI receptionist demo line at {{DEMO}}, say you want your backyard redone before summer, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls to try.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/landscaping/ai-answering-service", "AI answering for landscapers")} with your after-hours rules: it answers 24/7, takes several calls at once, books estimate visits, texts you a summary and forwards urgent calls the way you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a landscaping emergency after hours?", "A good rule: water running from a broken irrigation line that the caller can't shut off, a tree or large limb on a house, car or driveway, or a safety problem on one of your own job sites. Estimates, cleanups, mowing sign-ups and yard debris can wait for a booked visit."],
      ["Should a landscaper answer the phone on evenings and weekends?", "You don't have to personally. Set rules so urgent calls get forwarded and everything else gets answered, booked for an estimate and summarized in a text. Evening and weekend callers are often homeowners planning a project, so they're worth answering even if they're not emergencies."],
      ["What should an after-hours line tell a caller with a broken sprinkler line?", "Ask them to turn off the water at the irrigation shut-off, often near the backflow valve, or at the main if they can't find it. If they can't stop the water, connect them to the on-call person and text the owner the details."],
      ["What if a tree limb is touching a power line?", "Whoever answers should tell the caller to stay well away and call the utility or 911. That isn't a landscaping job until the utility has made it safe."],
      ["Is an AI receptionist good for after-hours landscaping calls?", "It can be, because it answers several calls at once, books estimate visits into your calendar and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back, and test it yourself before you rely on it."],
      ["Should after-hours staff give landscaping prices?", "Not for installs or design work. Whoever answers should take details and photos and book the estimate. A simple, fixed-price service like a standard mowing visit is the exception, if you've set that price yourself."],
    ],
  },

  // ---------------------------------------------------------------- 3. Spring rush playbook
  {
    slug: "landscaping-spring-rush-playbook",
    path: "/guides/landscaping-spring-rush-playbook",
    title: "Landscaping Spring Rush Playbook: Phones, Estimates, Crews",
    description: "A spring rush plan for landscaping companies: answering every call, clearing the estimate backlog, honest crew timelines, maintenance sign-ups and reviews.",
    h1: "Landscaping spring rush playbook: how to keep the phones, estimates and crews from falling behind",
    lede: "In the spring rush, the landscaper who answers, gets an estimate in front of the homeowner fast and gives an honest start date usually gets the job. The bottleneck is rarely the crews at first; it's the phone and the estimate calendar. Here's a plan for before and during the rush, with the math to see where you'll break first.",
    eyebrow: "Landscaping busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the first warm weekend",
    content: `
<div class="callout"><p><strong>Short version:</strong> before the rush, set up overflow answering and text-back, renew last year's maintenance customers, decide which small jobs you'll quote from photos, and update your Google profile. During the rush, book an estimate time on every call instead of taking messages, cluster estimates by neighborhood, send estimates within a day, follow up, and give honest start dates with a deposit to hold them. Turn spring cleanups into maintenance customers, and ask every finished customer for a Google review.</p></div>

<p>Every landscaper knows the pattern: a quiet winter, then the first warm weekend and every homeowner in town looks at their yard at the same time. Cleanups, mulch, beds, sod, patios, irrigation start-ups and mowing sign-ups all hit the same few weeks, while you're also hiring and getting crews out. This is a plan you can print and pin up, built around the parts most companies lose: the phone, the estimate backlog and the follow-up.</p>

<h2>How busy does the spring rush get for landscapers?</h2>
<p>Look at your own call log from last March through May. The spring setting in our landscaping calculator uses 2.5x a normal week as an example. ${AGENTZAP("One AI answering vendor")} claims call volume jumps 300% to 400% over winter, without naming a source, so your log beats any number online. ${NALP()} notes that even in a normal season, companies can struggle to return every call.</p>
<p>Three quick calculations tell you where you'll break first:</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> 30 calls a week × 2.5 = 75 calls. At an example 6 minutes a call, that's 7.5 hours of phone time a week, landing on whoever is also loading trailers and running a crew.<br><br>
<strong>Estimates (example numbers):</strong> 75 calls × 60% who want an estimate = 45 requests a week. One estimator doing 5 visits a day, 5 days a week = 25 visits. That's 20 more requests than visits every week; after 4 weeks, <strong>80 people waiting</strong>. If 40% of requests (cleanups, mulch, mowing) can be quoted from photos, visits drop to 27 a week, close to what one person can do.<br><br>
<strong>Crews (example numbers):</strong> weeks booked out = signed crew-days ÷ crew-days per week. 60 crew-days signed ÷ (2 crews × 5 days) = <strong>6 weeks out</strong>. Tell homeowners that number on the first call.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-landscapers", "what a missed call costs a landscaper in spring")} walks through the full math. With example numbers, a single spring week of missed calls is worth about $6,600.</p>

<h2>The spring rush checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Estimates and follow-up</th><th>Google, reviews and past customers</th></tr></thead>
<tbody>
<tr><td>Late winter, before the rush</td><td>Set overflow: office first, then AI or a service for second calls, lunch and after hours. Turn on missed-call text-back.</td><td>Write an intake script. Decide which jobs you'll quote from photos. Set up estimate follow-up texts.</td><td>Text last year's maintenance customers to renew. Update hours, services and photos on your Google profile.</td></tr>
<tr><td>First warm weeks</td><td>Answer every call. Book an estimate time on the call; don't take "call me back" messages.</td><td>Cluster estimates by neighborhood. Send estimates within a day.</td><td>Post a Google update: "Booking spring cleanups and installs in [towns]. Call or text [number]."</td></tr>
<tr><td>Peak weeks</td><td>Keep overflow on. Call back every voicemail and hang-up the same day.</td><td>Follow up every open estimate. Give honest start dates and take a deposit to hold one.</td><td>Ask every finished customer for a Google review by text the day the job is done.</td></tr>
<tr><td>Late spring into summer</td><td>Watch for repeat callers who got no answer elsewhere.</td><td>Text everyone who said "not yet" with summer openings.</td><td>Offer every cleanup customer a maintenance plan. Reply to every review.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in the spring rush is the message pad. "We'll call you back with a time" sounds fine, but the homeowner keeps dialing, and the next company that answers with a date gets the job. Whoever picks up, person or AI, should end every call with a booked estimate time, a photo-quote request by text, or a waitlist spot, and a text confirming it.</p>
<p>A good office manager is still your best asset here; the goal is to give them backup. The setup that works for most small landscaping companies: office answers first, AI or a service answers what they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for landscapers. Run your own spring numbers through the ${A(CALC, "missed call calculator for landscapers")} to see what one rush week of unanswered calls costs. For evenings and weekends, see our ${A("/guides/after-hours-calls-for-landscapers", "after-hours call rules for landscapers")}.</p>

<h2>Estimates: where spring jobs are won or lost</h2>
<ul>
<li><strong>Quote small jobs from photos.</strong> Cleanups, mulch refreshes and mowing can often be priced from a few photos and a satellite view. Save the visits for beds, patios, grading and design work.</li>
<li><strong>Cluster visits.</strong> Group estimates by neighborhood so one afternoon covers six yards, not three.</li>
<li><strong>Send it fast.</strong> The estimate goes out by text and email within a day, not "I'll get you numbers next week". ${HBR()} found firms reaching a lead within an hour were about 7 times as likely to qualify it.</li>
<li><strong>Follow up.</strong> Homeowners collect two or three quotes. A short text sequence over two weeks keeps you in front of them. Our guide to ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up")} has the timing and wording.</li>
<li><strong>Hold the date with a deposit.</strong> When crews are six weeks out, a deposit turns "maybe" into a spot on the schedule, and an honest date beats a promise you'll miss.</li>
</ul>

<h2>Turn spring cleanups into maintenance customers</h2>
<p>A spring cleanup is a one-time job. A mowing or maintenance customer pays all season. ${LS_MOW()} puts mowing at about $58 a visit on average, with a weekly season of about 26 weeks in the Midwest and about 45 in the Southeast.</p>
<div class="callout"><p><strong>Example:</strong> 40 spring cleanups × 25% who sign up for weekly mowing = 10 customers. 10 × $58 × 26 visits = <strong>about $15,080 a season</strong>, from people you were already standing in front of.</p></div>
<p>Offer it on the cleanup itself: a text the day the job is done with the price and the first visit date. More on packaging it in ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")}.</p>

<h2>Your Google profile in the spring</h2>
<p>Homeowners search "landscaping near me" and "spring cleanup near me" the same weekends you're busiest, and the map pack is where many call from. Things that help, and things that can hurt:</p>
<ul>
<li><strong>Do</strong> post short updates (which towns, what you're booking, how to reach you) and add real photos of finished jobs. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> make sure your hours and services match what you're actually offering this season.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of the rush. Edits like that can trigger re-verification at the worst time.</li>
</ul>

<h2>Reviews: the spring advantage that lasts</h2>
<p>Every yard you finish in spring is a review you can ask for, with before-and-after photos the homeowner is proud of. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day the job is done, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers; both break ${G_POLICY()}.</p>
<p>It can move fast: Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "how to get more Google reviews for landscapers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For landscapers we set up the spring side: AI answering that takes several calls at once and books estimates, missed-call text-back, estimate follow-up texts, past-customer campaigns, Google review requests after every job and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["How do landscapers handle the spring rush?", "Get the phones ready first: overflow answering and missed-call text-back. Then book an estimate time on every call, quote small jobs from photos, cluster estimate visits by neighborhood, send estimates within a day, follow up, and give honest start dates with a deposit to hold them."],
      ["How far out should a landscaper book in spring?", "Work it out: signed crew-days divided by crew-days you have per week. 60 crew-days with 2 crews working 5 days is about 6 weeks out. Tell homeowners that number on the first call; an honest date keeps more jobs than a missed promise."],
      ["How do I keep up with landscaping estimates in spring?", "Quote cleanups, mulch and mowing from photos, save visits for bigger installs and design work, and cluster visits by neighborhood. If 40% of requests can be quoted from photos, one estimator can often keep up."],
      ["When should a landscaper start preparing for spring?", "Late winter, before the first warm weekend: set up call overflow and text-back, renew last year's maintenance customers, write your intake script and estimate follow-up texts, and update your Google profile."],
      ["How do I turn spring cleanups into recurring customers?", "Offer a mowing or maintenance plan the day the cleanup is done, by text, with a price and a first visit date. At about $58 a visit (LawnStarter's 2026 average), a weekly customer over a 26-week season is worth about $1,500."],
      ["When should a landscaper ask for a Google review?", "The day the job is finished, by text, with a direct link to your Google review page. Ask every customer the same way, and don't offer discounts or filter out unhappy customers, since both go against Google's rules."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: landscapers
  {
    slug: "google-business-profile-suspended-landscaper",
    path: "/guides/google-business-profile-suspended-landscaper",
    title: "Landscaper's Google Business Profile Suspended? Fix It",
    description: "Why landscaping Google profiles get suspended or stuck unverified: home addresses, keyword names, extra listings for snow or sod, video fails. How to fix it.",
    h1: "Landscaper's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Landscaping profiles usually get suspended for a public home address on a business customers never visit, a name stuffed with services and towns, a second listing for lawn care, hardscaping or snow removal, or a mailbox address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: Google wants one live, unedited take of at least 30 seconds showing where you're based, your equipment and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my landscaping company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For landscapers, these are the rules in ${G_GUIDE()} that are easiest to break without meaning to:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing, when customers never come to you</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>"Green Leaf Landscaping - Lawn Care, Sod &amp; Pavers Springfield"</td><td>Google doesn't allow marketing taglines, service descriptions or location details in the business name.</td><td>Use only the name on your trucks, trailers, invoices and registration: "Green Leaf Landscaping".</td></tr>
<tr><td>Separate listings for lawn care, hardscaping, irrigation or snow removal, all the same crew and phone</td><td>"There should only be one profile per business."</td><td>Keep one profile. Add the other work as services and, where it fits, secondary categories.</td></tr>
<tr><td>A P.O. box, a UPS Store box or a virtual office suite</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a rented address you don't operate from isn't eligible.</td><td>Use where you really run the business (home, shop or equipment yard) and hide it if customers don't visit.</td></tr>
<tr><td>A lead-company or tracking number that rings a call center</td><td>"The phone number must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns your crews really work in.</td></tr>
</tbody>
</table>
<p>One honest gray area: if your snow removal or tree work is a genuinely separate company, with its own name on its own trucks and invoices, Google's guidelines treat distinct brands differently from a single business. If it's the same business with the same crew and phone, it belongs on one profile.</p>

<h2>Why landscaping profiles trip the rules so often</h2>
<p>Most landscaping companies look like the businesses Google's rules were written to catch, even when they're completely legit. You run from home or a yard with equipment parked behind it. You sell a long list of services (mowing, cleanups, mulch, sod, plantings, pavers, irrigation, lighting, snow) and it's tempting to cram them into the name or give each its own listing. You work across a lot of towns. And many landscapers started with a lead-company number or a name with "Lawn Care" bolted on to rank.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, your services listed as services and your towns listed as service areas. Don't copy the competitor with a keyword name in the map results; fighting back with the same tricks puts your own profile at risk.</p>

<h2>How to fix a suspended landscaping profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove the extra lawn care, hardscape or snow listings. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates and utility bills. The name and address should match the profile. If your state licenses landscape contractors or pesticide applicators, that license helps show you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a landscaping company based in Westfield serving homes in Hamilton County. We removed 'Lawn Care &amp; Pavers Indianapolis' from the name to match our registration, hid our home address, and deleted a second listing we made for our snow removal work. Attached: LLC registration and a utility bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Seasonal hours: what to do in the off-season</h2>
<p>Landscapers in cold climates have a real question here. ${G_GUIDE("Google's guidelines")} say that during the season your business is open you set your regular hours, and outside the season you can mark the profile temporarily closed and restore your hours when you reopen. If you still answer the phone, book spring work and do estimates in winter, you're open: keep real hours and say what you're booking. Either way, change hours only. Leave the name, address and category alone.</p>

<h2>Stuck unverified: what a landscaper's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many landscapers get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools you use: mowers, trimmers, blowers, a loaded trailer, a skid steer, pallets of pavers or plant stock. In winter, film it where it's parked in your shop or yard.</li>
<li><strong>Proof you run it.</strong> Yourself doing the work or getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait, or the code won't work.</p>

<h2>What does every week offline cost a landscaper?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 20 calls a month in spring before it went dark (check the calls figure in your profile's performance report). If 60% are real leads and 35% of those hire you at a $1,500 average job: 20 × 60% × 35% × $1,500 = <strong>$6,300 a month</strong>, or roughly $1,450 a week. Use your own numbers. A suspension in March costs more than one in December.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and text past customers about spring. Our ${A("/guides/landscaping-spring-rush-playbook", "spring rush playbook for landscapers")} covers the rest.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Green Leaf Landscaping LLC", the profile should say "Green Leaf Landscaping".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free consultation call with us, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a landscaper faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/landscaping/google-business-profile", "Google Business Profile management for landscapers")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-landscapers", "Google Business Profile for landscapers")}.</p>
`,
    faq: [
      ["Why was my landscaping company's Google Business Profile suspended?", "Common landscaping causes are a home address shown on a service-area business, services or towns added to the name, separate listings for lawn care, hardscaping or snow removal, a P.O. box or virtual office address, or a phone number that rings a call center. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google listings for lawn care and snow removal?", "Not if it's the same business with the same crew and phone. Google says there should be one profile per business, so add the other work as services. A genuinely separate company with its own name, trucks and invoices is a different case."],
      ["Should I close my landscaping Google profile in winter?", "Google's guidelines let seasonal businesses mark the profile temporarily closed off-season and restore hours when they reopen. If you still answer calls and book spring work in winter, keep it open with real hours. Change hours only, not the name, address or category."],
      ["What should a landscaper show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, your mowers, trailer and other equipment, and proof you run the business, such as unlocking a branded truck or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my landscaping profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
