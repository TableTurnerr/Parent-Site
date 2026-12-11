// Painting "blueprint" guides, batch A: phones, the spring exterior rush and Google profiles (added 2026-12-02).
// Painting version of roofing-a.mjs (missed calls, after hours, storm playbook) and roofing-d.mjs (suspended profile).
// The painting problem is not roofing's: almost no true emergencies, a mid-size ticket, homeowners who call two or
// three painters and book whoever gets an estimate on the calendar first, evening calls from people who just got home
// and looked at their walls, and an exterior season squeezed by temperature, dew and rain. So the math leans on
// estimate speed and estimate capacity, not on one storm weekend. Sibling pages are linked, not repeated:
// painting-contractor-answering-service-cost (answering prices), best-ai-answering-service-for-painters (vendor picks),
// house-painting-leads (lead sources), google-business-profile-for-painters (setup), painting-contractor-marketing-ideas,
// google-business-profile-suspended-service-area and /blog/google-business-profile-suspended (general appeal screens),
// and the painting-b / painting-c siblings (estimate follow-up, old estimates, slow season, LSA, budget, ChatGPT).
//
// Queries targeted and intent:
// 1. missed-call-cost-for-painters: painters missing calls, painting contractor missed calls cost, painting answering
//    service worth it, can't answer phone while painting. Intent: an owner who is on a ladder or in an estimate when the
//    phone rings wants a dollar figure, especially for spring, before paying for answering.
// 2. after-hours-calls-for-painters: painting company after hours calls, evening calls for painting quotes, should a
//    painter answer the phone at night, painting estimate requests after hours. Intent: an owner whose evenings are
//    eaten by quote calls wants rules for what gets booked, what waits and what (rarely) gets forwarded.
// 3. painting-busy-season-playbook: painting busy season, spring painting rush, exterior painting season too many
//    calls, painter booked out, painting estimate backlog. Intent: an owner heading into spring wants a plan for
//    phones, estimates, weather delays and the waitlist so the rush turns into signed jobs, not chaos.
// 4. google-business-profile-suspended-painter: painter google business profile suspended, painting company google
//    listing suspended, painter verification video, home-based painter google profile. Intent: a painter's profile
//    vanished or is stuck unverified (often right before spring); why, and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): Housecall Pro painting price guide (published 2026-03-06, author bio "last posted
// November 2026", ranges aggregated from Angi, HomeAdvisor and Thumbtack 2026 data: exterior $1.50-$4/sq ft, full
// exterior $2,500-$10,000+, single room $400-$1,200, whole interior $3,000-$8,000, cabinets $3,000-$10,000); Invoca
// Home Services Lead Conversion Benchmarks Report 2026 (July 2026: a person answered 52% of calls, 65% of calls over 15
// seconds; painting is not one of its sub-industries); Plumber magazine column (2026-09-09, by the founder of an AI
// voice vendor, citing CallRail's 2025 benchmark of 1.1 million leads: home services missed 14% of calls; up to 85% of
// unanswered callers don't call back); ServiceTitan "Call trends in the trades" (its own customers, May 2025 - July
// 2026: 10.7% to 12.1% of calls outside normal hours, steady year round); Sherwin-Williams exterior application FAQ
// (latex 50F typical / 60F in another answer, low-temp products to 35F, above dew point 48 hours, stop early enough for
// about 4 hours of drying, wait a day after heavy rain); EPA Renovation, Repair and Painting program page (pre-1978
// housing, paid work disturbing painted surfaces, firms including sole proprietors must be certified); Google Business
// Profile guidelines (3038177), suspended profiles (4569145), video verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR/HubSpot speed-to-lead study, BrightLocal 2026
// (97% read reviews).
// Left out as unverifiable: HomeAdvisor's exterior painting cost page (403 on fetch), any figure for how many quotes
// homeowners get before hiring a painter (no survey found), any measured spring call spike for painters (search found
// only contractor blogs and a press release, so the trade-presets 2x spring multiplier is used and labeled as an
// example), how long the exterior season lasts in a given region (owners told to check their own calendar), any claim
// that Google treats painters as a high-risk category.
// Example inputs match app/lib/trade-presets.ts (painting: $3,500 job, 20 calls a week, 35% close, spring rush 2x) and
// are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens;
// {{DEMO}} = AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-12-02)
const HCP = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const INVOCA = (t = "Invoca's 2026 home services benchmark report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const PLUMBERMAG = (t = "a September 2026 trade-magazine column by an AI voice vendor, citing CallRail's 2025 benchmark") => A("https://www.plumbermag.com/online_exclusives/2026/09/is-your-approach-to-after-hours-calls-hurting-business", t);
const ST_CALLS = (t = "ServiceTitan's call data from its own customers (May 2025 to July 2026)") => A("https://www.servicetitan.com/guides/call-trends-in-the-trades", t);
const SW = (t = "Sherwin-Williams' exterior application FAQ") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const EPA_RRP = (t = "the EPA's lead-safe painting rule") => A("https://www.epa.gov/lead/renovation-repair-and-painting-program", t);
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
    slug: "missed-call-cost-for-painters",
    path: "/guides/missed-call-cost-for-painters",
    title: "Missed Calls for Painters: What Each One Costs in Spring",
    description: "What a missed call costs a painting contractor, with a formula to run on your own numbers, and why a spring exterior week can cost about 6x a normal week.",
    h1: "What a missed call costs a painting contractor (and what it costs in spring)",
    lede: "A missed call costs a painter the value of that caller's job times the odds you would have won it, and most homeowners shopping for a painter call the next name instead of leaving a voicemail. With example numbers, a normal week of missed calls is worth about $2,060. A spring exterior week can be worth about $12,900, because more calls, a higher miss rate and bigger jobs all stack up at once.",
    eyebrow: "Painting phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every painting call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new customers × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $2,060 and a spring exterior week loses about $12,900. Painting has almost no emergencies, so the cost isn't one big job slipping away at midnight. It's quote shoppers who call two or three painters and book whoever answers and gets an estimate on the calendar first.</p></div>

<p>You know the moment. You're on an extension ladder with a sprayer in your hand, or you're standing in a customer's kitchen walking through an estimate, and your phone buzzes in your pocket. You let it go. The question is whether those calls add up to enough to pay for a fix. Most missed-call numbers online come from companies selling answering services, so this page gives you the formula and lets you use your own call log.</p>

<h2>How much does a missed call cost a painting contractor?</h2>
<p>Here's the formula. Every input is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period.</strong> A week, a month, or your busiest spring week. Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted a few seconds. Across home services, ${PLUMBERMAG()} puts the miss rate at 14%. ${INVOCA()} found a person answered only 52% of all inbound home-service calls (65% of calls longer than 15 seconds). Painting isn't broken out in either, so count your own.</li>
<li><strong>Share who never come back.</strong> The same CallRail figure says up to 85% of unanswered callers don't call back. A homeowner getting quotes has a list of painters from Google; you were one name on it.</li>
<li><strong>Share who are real new customers.</strong> Take out existing customers, paint reps, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers who want a quote. If you win 1 in 3 estimates, use about 35%.</li>
<li><strong>Your average job</strong> across everything you sell: single rooms, whole interiors, cabinets and exteriors.</li>
</ol>
<p>On the average job: ${HCP()} lists a single room at $400 to $1,200, a whole interior of a 1,500 to 2,000 square foot home at $3,000 to $8,000, cabinets at $3,000 to $10,000 and a full exterior repaint at $2,500 to $10,000 or more (ranges it says come from Angi, HomeAdvisor and Thumbtack data). If half your jobs are $1,000 rooms and half are $6,000 exteriors, your blended average is about $3,500. Use your own mix.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 20 calls a week.<br>
20 calls × 20% missed = 4 missed calls<br>
4 × 60% who never come back = 2.4 lost callers<br>
2.4 × 70% who are real new customers = 1.68 lost leads<br>
1.68 × 35% close rate = 0.59 lost jobs<br>
0.59 × $3,500 average job = <strong>about $2,060 a week</strong>, or roughly $8,200 over a four-week month.</p></div>
<p>If that looks high, lower the inputs you doubt and run it again. A 60% "never come back" rate is already below the CallRail figure. Even if you cut the miss rate in half (10% instead of 20%), that's still about 0.29 lost jobs a week, or more than one lost job a month.</p>

<h2>Why a spring week costs so much more</h2>
<p>When the weather turns warm and dry enough for exterior work, everyone who looked at peeling trim all winter calls at once. The same weeks, you're on more job sites and running more estimates, so you're less able to pick up. The ${A("/tools/missed-call-calculator?trade=painting", "missed call calculator for painters")} uses a spring rush of about twice normal call volume as its painting example; check your own call log from last April and May.</p>
<p>Run the same formula, changing only what really changes in spring:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring exterior week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>20</td><td>40</td><td>Exterior season opens and homeowners call together</td></tr>
<tr><td>Share missed</td><td>20%</td><td>35%</td><td>You're on site all day and running estimates in the evenings</td></tr>
<tr><td>Share who never come back</td><td>60%</td><td>70%</td><td>Every painter in town is busy; the first to book an estimate gets the edge</td></tr>
<tr><td>Share who are real new customers</td><td>70%</td><td>75%</td><td>More first-time callers, fewer existing customers</td></tr>
<tr><td>Close rate</td><td>35%</td><td>35%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$3,500</td><td>$5,000</td><td>Spring work skews toward exteriors ($2,500 to $10,000+ per Housecall Pro)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $2,060</strong></td><td><strong>about $12,900</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring week math:</strong> 40 calls × 35% missed = 14 missed. 14 × 70% gone = 9.8. 9.8 × 75% real new customers = 7.35 lost leads. 7.35 × 35% close rate = about 2.57 jobs. 2.57 × $5,000 = <strong>about $12,900</strong> from one week.</p></div>
<p>That's 2x the calls, 1.75x the miss rate, about 1.17x the share who don't come back, 1.07x the share who are real leads and about 1.43x the job size. Multiplied together, roughly 6x a normal week. With these example numbers, eight weeks like that (about $103,000) would cost more than the other 44 weeks of the year combined (about $90,600).</p>

<h2>Why painters miss calls (it's not laziness)</h2>
<ul>
<li><strong>Your hands are full.</strong> A sprayer, a roller, a brush loaded with trim paint. You can't answer without stopping and cleaning up.</li>
<li><strong>The owner is the estimator.</strong> You're in someone's living room talking about colors and prep. Answering another call mid-estimate looks bad, so you don't.</li>
<li><strong>Homeowners call after work.</strong> Many quote calls come in the evening, right when you're finally done for the day. Our ${A("/guides/after-hours-calls-for-painters", "guide to after-hours calls for painters")} sets rules for those.</li>
<li><strong>Quote shoppers don't wait.</strong> They have three painters from Google and call down the list. Voicemail moves them to the next name.</li>
</ul>
<p>Even a returned call loses ground. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Painting answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>What it costs</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Free</td><td>Existing customers who know you'll call back</td><td>Quote shoppers call the next painter</td></tr>
<tr><td>An office manager or spouse on the phone</td><td>A salary or a lot of goodwill</td><td>Knows your schedule, your prices and your customers</td><td>One person, one line, and not after 5 p.m.</td></tr>
<tr><td>Live answering service</td><td>Per minute or per call; see our cost guide</td><td>A human voice that follows a script</td><td>Often takes a message instead of booking an estimate; bills climb in spring</td></tr>
<tr><td>Missed-call text-back</td><td>Low</td><td>Catches people who hang up; many homeowners prefer texting, and can send photos</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Monthly fee plus minutes, varies by vendor</td><td>Answers several calls at once, 24/7, books estimates, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Real prices for quiet winter months and busy springs are in our ${A("/guides/painting-contractor-answering-service-cost", "painting contractor answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-painters", "the best AI answering services for painters")}.</p>
<p>A setup that works for many small painting companies: whoever handles the office answers first, AI picks up anything they can't (a second call, a job site, evenings), and anyone who hangs up gets a text within a minute asking for photos of the job. TableTurnerr sets this up for painters. Call our demo line at {{DEMO}} and ask for an exterior quote the way a homeowner would to hear what the AI side sounds like.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull last April and May separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a month ago and politely ask whether they got the painting done. You'll learn your "never came back" rate quickly.</li>
<li>Pull your sold jobs from Jobber, Housecall Pro, PaintScout or your spreadsheet and work out your real average job.</li>
<li>Put the numbers into the formula above, then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For painters we set up ${A("/marketing/painting/ai-answering-service", "AI answering for painting contractors")} that takes several calls at once, picks up while you're on a ladder or in an estimate, books estimates into your calendar and texts you a summary, plus missed-call text-back for homeowners who'd rather text a photo. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a painting contractor?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (20 calls a week, 20% missed, 60% never return, 70% new, 35% close, $3,500 average job) that's about $2,060 a week."],
      ["How many calls do home-service businesses miss?", "CallRail's 2025 benchmark, cited in a 2026 trade-magazine column, puts home services at 14% of calls missed. Invoca's 2026 report found a person answered only 52% of all inbound home-service calls. Painting isn't broken out in either, so check your own call log."],
      ["Why does spring cost painters so much more?", "Exterior season brings more calls while you're busiest on job sites, so you miss more of them. Callers move on faster because other painters are booking estimates too, and spring jobs skew toward exteriors, which cost more. Multiplied together, a spring week can be about 6 times a normal week."],
      ["Do homeowners leave voicemails for painters?", "Some do, especially past customers. Many quote shoppers have a list of painters and call the next one. CallRail's figure is that up to 85% of unanswered callers don't call back. A text sent within a minute of the missed call catches some of them."],
      ["Is an answering service worth it for a painting company?", "Usually, if one saved job every month or two covers the cost. Ask whether the service books estimates or only takes messages, and how it bills in busy months. A missed-call text-back is the cheapest safety net. Run the math with your own numbers first."],
      ["What average job value should a painter use in the math?", "Your own blended average across rooms, whole interiors, cabinets and exteriors. For reference, Housecall Pro's 2026 guide lists a single room at $400 to $1,200 and a full exterior repaint at $2,500 to $10,000 or more."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-painters",
    path: "/guides/after-hours-calls-for-painters",
    title: "After-Hours Calls for Painters: Rules for Evening Quotes",
    description: "Most after-hours calls to painters are homeowners asking for quotes after work. Simple rules for what gets booked, what waits, and who answers when you can't.",
    h1: "After-hours calls for painters: what to do with evening quote requests",
    lede: "Almost no after-hours painting call is an emergency. Most are homeowners who just got home, looked at their walls and want a quote. That makes the rule simple: answer them, book an estimate and get photos tonight, and text yourself a summary for the morning. Only a problem on a job you're working right now should ever reach your phone at night.",
    eyebrow: "Painting phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI books an evening paint estimate",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) A problem on an active job (a gate left open, a door that won't lock, paint on a car or driveway, a property manager whose unit has to be ready tomorrow): forward to the owner or crew lead. (2) Everything else (quote requests, color questions, "when can you start?", past customers): answer, get the details and photos, book an estimate, and text the owner a summary. (3) Nobody gets woken up for a quote. Voicemail can't follow those rules. A live answering service can follow some of them. Missed-call text-back catches hang-ups and gets photos. AI answering can follow all three.</p></div>

<p>Your day ends at 5 or 6. Your customers' day ends then too, and that's when they walk around the house, notice the peeling trim or the scuffed hallway, and call. If those calls go to voicemail, you spend your evening or your next morning calling back people who may have already booked someone else. The fix isn't answering every call yourself at 8 p.m. It's deciding what happens to each kind of call, and having something answer that follows the rules.</p>

<h2>How many painting calls come after hours?</h2>
<p>Count your own first: calls after 6 p.m. and on weekends over the last three months. For a starting point, ${ST_CALLS()} shows 10.7% to 12.1% of calls in the trades come outside normal hours, about 1 in 8, and that share held steady through the year. That's across all trades; check whether yours runs higher, since painting customers are mostly homeowners calling around their own work hours.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 80 calls a month and 12% come after hours.<br>
80 calls × 12% = about 10 after-hours calls a month<br>
10 × 50% who book an estimate with another painter before you call back = 5 lost callers<br>
5 × 70% who are real new customers = 3.5 lost leads<br>
3.5 × 35% close rate = 1.2 lost jobs<br>
1.2 × $3,500 average job = <strong>about $4,300 a month</strong> in work going to whoever answered.</p></div>
<p>The full formula, including spring weeks, is in our guide to ${A("/guides/missed-call-cost-for-painters", "what a missed call costs a painting contractor")}.</p>

<h2>Which after-hours painting calls need an answer tonight?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your answering service, your AI or your spouse follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Customer on an active job: gate left open and the dog got out, a door or window won't close, paint on their car or driveway</td><td>Caller is told someone is being reached now; call forwarded</td><td>Owner or crew lead on that job</td><td>Live call plus a text with name, address and what happened</td></tr>
<tr><td>Property manager: unit has to be painted before a move-in this week</td><td>Your call: forward, or book as first call in the morning</td><td>Owner, if that's your rule</td><td>Text flagged urgent</td></tr>
<tr><td>"I'd like a quote to paint my house / a few rooms / my cabinets"</td><td>Answered; type of job, rough size and timeline taken; estimate booked; caller asked to text photos</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Older home with peeling paint (built before 1978)</td><td>Estimate booked; year built noted</td><td>Nobody</td><td>Morning summary, flagged for lead-safe work</td></tr>
<tr><td>"Can you give me a price over the phone?"</td><td>Told the owner prices after seeing the job or photos; estimate booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Existing customer: touch-up, color question, schedule check, rain delay</td><td>Answered with your weather rule or a message taken; callback promised</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Paint reps, vendors, sales calls</td><td>Message taken</td><td>Nobody</td><td>Weekly list, or nothing</td></tr>
</tbody>
</table>
<p>About that pre-1978 flag: ${EPA_RRP()} covers paid work that disturbs painted surfaces in housing built before 1978, and says firms doing it, sole proprietors included, must be certified. Whoever answers shouldn't give advice about it; they should just note the year so you can plan the estimate.</p>

<h2>What should the caller hear?</h2>
<p>A homeowner calling at 8 p.m. isn't in a hurry the way someone with a burst pipe is, but they are making a list. The painter who books a time tonight is the one who shows up first. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Is this about a new project, or a job we're working on now?"</li>
<li><strong>If it's an active job problem:</strong> "Sorry about that. Let me reach [owner or crew lead] for you right now."</li>
<li><strong>If it's new work:</strong> "Great. Is it inside, outside or cabinets? About how many rooms or how many stories? When are you hoping to have it done?"</li>
<li><strong>Book it:</strong> "I can get [owner] out to look at it. Does Tuesday at 5:30 or Thursday morning work better? If you text a few photos to this number, they'll come prepared."</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time."</li>
</ul>
<p>Offering an evening or Saturday estimate slot helps, since the people calling after work are the same people who can't meet you at 2 p.m. What not to do: quote a price, promise a start date, or recommend colors or products. That's for you after seeing the job.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds over coffee, not a recording:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 8:14 p.m. Dana, 22 Elm Ct. Exterior repaint, two stories, house built 1965 (pre-1978, plan lead-safe). Peeling on the south side and trim. Wants it done before July. Booked estimate Thursday 5:30 p.m. Sent 4 photos. Callback (555) 010-0147.</p></div>
<p>Forwarded calls get the same text, so if you miss the forward you still know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which fits a painter?</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books estimates?</th><th>Gets photos?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Quote shoppers call the next painter</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can forward</td><td>Often takes a message instead</td><td>No</td><td>Per-minute or per-call bills; some can't see your calendar</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts the conversation</td><td>A texting AI can try to book</td><td>Yes, homeowners can reply with pictures</td><td>Only works if they reply</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>It can ask them to text photos</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many painters the best answer is a mix: AI answering for callers who'll talk to it and text-back for those who hang up. Some customers, often older homeowners, won't talk to an AI but will happily text. See ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}. A good live answering service is a fair choice too if your callers expect a person; prices are compared in our ${A("/guides/painting-contractor-answering-service-cost", "painting contractor answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once as a homeowner wanting an exterior quote, once as a customer whose gate your crew left open, once as someone who wants a price on the phone.</li>
<li>Check what happened. Did the quote get a booked time? Did the gate call reach you? Did the price shopper get booked instead of quoted?</li>
<li>Have a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try ours right now: call the AI receptionist demo line at {{DEMO}}, ask for a quote to paint three bedrooms, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up AI answering for painters with your rules: it answers 24/7, takes several calls at once, books estimates, texts you a summary and forwards active-job problems the way you choose. ${A("/marketing/painting/missed-call-text-back", "Missed-call text-back for painters")}, with a texting AI that asks for photos and tries to book, covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Do painters get emergency calls after hours?", "Rarely. Most after-hours painting calls are homeowners asking for quotes after work. The ones worth forwarding are problems on a job you're working right now, like a gate left open, a door that won't lock or paint on a car, and possibly property managers with a move-in deadline."],
      ["Should a painter answer the phone at night?", "You don't have to personally. Set rules so quote requests get answered, booked for an estimate and summarized in a text you read in the morning, and only active-job problems reach your phone. The goal is that no caller hits voicemail and you still get your evening."],
      ["How many calls do painters get after hours?", "Check your own call log for calls after 6 p.m. and on weekends. ServiceTitan's data from its customers shows 10.7% to 12.1% of trade calls come outside normal hours, about 1 in 8. Painting may run higher because customers call around their own work hours."],
      ["Should an after-hours line give painting prices?", "No. Whoever answers, human or AI, should book the estimate and ask for photos, not quote prices, promise start dates or recommend products. Pricing is for you after seeing the job or the photos."],
      ["What should an after-hours line ask a painting customer?", "Whether it's a new project or a current job, inside, outside or cabinets, roughly how many rooms or stories, when they want it done, and the year the house was built. Then book an estimate time and ask them to text photos."],
      ["Is an AI receptionist good for painting companies?", "It can be, because it answers several calls at once, books estimates into your calendar and texts you a summary. Some callers won't talk to an AI, so pair it with missed-call text-back. Test it yourself with a fake quote call before you rely on it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Busy season playbook
  {
    slug: "painting-busy-season-playbook",
    path: "/guides/painting-busy-season-playbook",
    title: "Painting Busy Season Playbook: Spring Exterior Rush Plan",
    description: "Plan for the spring and early summer exterior rush: answering every estimate call, clearing the estimate backlog, rain days, waitlists, follow-up and reviews.",
    h1: "Painting busy season playbook: how to handle the spring exterior rush",
    lede: "In the spring and early summer exterior season, painters don't lose jobs because they're bad painters. They lose them because calls go to voicemail, estimates sit a week out and quotes go out late while the crew is on a ladder. The plan is to answer every call and book an estimate on it, keep your estimate backlog under a week, text customers before weather changes the schedule, and ask every finished customer for a review.",
    eyebrow: "Painting season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before exterior season",
    content: `
<div class="callout"><p><strong>Short version:</strong> before spring, set up call overflow (office first, then AI or a service, text-back for hang-ups) and fix your Google profile. When the rush starts, book an estimate time on every call, offer photo estimates for interiors, and work out your estimate and production backlog every week. Text customers about weather delays before they ask. Keep a waitlist instead of saying "call us in June", follow up every estimate, and ask for a Google review at every final walkthrough. The painter who answers and gets the estimate on the calendar first starts ahead.</p></div>

<p>Every spring goes the same way. The phone is quiet all winter, then one warm week arrives and it seems like every homeowner in town wants their trim and siding done before the Fourth of July. You're on job sites all day, running estimates at night and pricing quotes at 10 p.m. This is a plan you can pin up, built around the parts that slip first: the phones, the estimate calendar and the follow-up.</p>

<h2>When is the busy season for painters?</h2>
<p>For most painting companies it's the spring and early summer exterior season, and its length depends on your climate. Paint itself sets the limits. ${SW()} says traditional latex is usually recommended above 50°F (another answer on the same page says above 60°F), that some low-temperature products can be applied down to 35°F, and that ideally temperatures should stay above the dew point for 48 hours after application. It also says to stop early enough for about 4 hours of drying before evening moisture, and to wait at least a day after heavy rain. So the season opens when your nights stay warm and dry enough, and your calendar fills with people who've been waiting since fall.</p>
<p>Look at your own phone log from last March through June. The ${A("/tools/missed-call-calculator?trade=painting", "missed call calculator for painters")} uses a spring rush of about twice normal call volume as its painting example; put your real numbers in instead.</p>

<h2>How many estimates can you handle in spring?</h2>
<p>Two quick calculations show where you'll break first:</p>
<div class="callout"><p><strong>Estimates (example numbers):</strong> spring brings 40 calls a week, and 30 of them want an estimate. You can run 3 estimates a day, 5 days a week = 15. That leaves 15 a week unseen. After 3 weeks, 45 people are waiting, which is <strong>3 weeks of estimate backlog</strong>, and a homeowner with three painters on their list won't wait 3 weeks for the third one.<br><br>
<strong>Production (example numbers):</strong> weeks booked out = jobs sold ÷ jobs your crews finish per week. Close 35% of 15 estimates = about 5 jobs sold a week. Two crews finishing 1.5 exteriors each = 3 a week. You're adding about 2 jobs a week to the backlog; after 8 weeks that's 16 jobs, or <strong>more than 5 weeks booked out</strong>. That's fine if customers know it. It isn't fine if they find out by calling you.</p></div>
<p>Ways to keep the estimate backlog under a week:</p>
<ul>
<li><strong>Photo or video estimates for interiors.</strong> Many room and cabinet jobs can be priced, or at least ranged, from photos and measurements, saving site visits for exteriors and bigger jobs.</li>
<li><strong>Cluster estimates by neighborhood.</strong> Four estimates on one side of town in one evening beats four across town.</li>
<li><strong>Book estimates on the call.</strong> "We'll call you back to schedule" is where spring jobs leak. End every call with a time.</li>
<li><strong>Send quotes the same day or next.</strong> A quote that arrives a week later reaches a homeowner who already signed with someone else.</li>
</ul>

<h2>The busy season checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Estimates and schedule</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before the season (late winter)</td><td>Set overflow: office first, then AI or a service for second calls, job-site hours and evenings. Turn on missed-call text-back.</td><td>Text past customers and old estimates that exterior dates are opening. Decide your estimate slots, including evenings.</td><td>Check your Google profile: "Painter" category, hours, service area, recent before-and-after photos.</td></tr>
<tr><td>First warm weeks</td><td>Answer every call. Book estimate times on the call; ask for photos by text.</td><td>Offer photo estimates for interiors. Cluster site visits by neighborhood.</td><td>Post on your profile: "Booking exterior estimates in [towns] now."</td></tr>
<tr><td>Peak (fully booked)</td><td>Keep overflow on all day; your office person can't cover every line.</td><td>Work out your backlog weekly. Tell new customers the honest start window. Keep a waitlist.</td><td>Ask for a review at every final walkthrough. Reply to every review.</td></tr>
<tr><td>Rain and cold snaps</td><td>Expect "are you still coming?" calls.</td><td>Text every affected customer the night before with a new date, before they ask.</td><td>Nothing special; keep asking for reviews.</td></tr>
<tr><td>Late summer into fall</td><td>Watch for calls from people another painter never got to.</td><td>Follow up every open estimate. Offer interior dates for fall and winter.</td><td>Post finished exteriors from the season.</td></tr>
</tbody>
</table>

<h2>How do I answer every estimate call when I'm on a ladder?</h2>
<p>The biggest spring leak is the voicemail box. A homeowner getting quotes calls down a list, and whoever answers and offers a time is the one who gets to see the house first. Even returning calls fast matters: ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer.</p>
<p>A good office person is still your best asset; the goal is to back them up, not replace them. The setup that works for most small painting companies: office answers first, AI or a service answers what they can't, and anyone who hangs up gets a text within a minute asking for photos. TableTurnerr sets that up for painters; call our demo line at {{DEMO}} and ask about painting your house exterior to hear how the AI books an estimate. For evening calls specifically, see our ${A("/guides/after-hours-calls-for-painters", "after-hours call rules for painters")}, and for the dollar side, ${A("/guides/missed-call-cost-for-painters", "what a missed call costs a painter in spring")}.</p>

<h2>Rain days and weather delays: how to keep customers happy</h2>
<p>Exterior schedules move with the weather, and customers know it. What upsets them is finding out from an empty driveway. Three texts cover most of it:</p>
<ul>
<li><strong>The night before a likely rain day:</strong> "Hi Maria, rain is forecast tomorrow, and paint needs dry surfaces and time to cure, so we're moving your start to Thursday. We'll confirm Wednesday evening."</li>
<li><strong>The day after heavy rain:</strong> "We're giving the siding a day to dry before we paint, so the finish lasts. See you Friday at 8."</li>
<li><strong>When you're running behind:</strong> "The job before yours ran two days long with weather. Your new start is Monday the 12th. Sorry for the change."</li>
</ul>
<p>These are worth automating so they go out even when you're still on a ladder at 6 p.m.</p>

<h2>Should I keep booking estimates when I'm booked out?</h2>
<p>Yes, honestly. Some homeowners will wait 6 weeks for a painter who answered, showed up and gave a clear quote. Tell them the start window up front. For the rest:</p>
<ul>
<li><strong>Keep a waitlist</strong> for cancellations and weather gaps, and text it when a slot opens.</li>
<li><strong>Offer interior dates</strong> for fall and winter to people whose job can be indoors. That fills your slow months before they arrive; our guide to ${A("/guides/painting-slow-season-marketing", "painting slow season marketing")} covers the rest.</li>
<li><strong>Follow up every estimate.</strong> Spring quotes go unanswered because homeowners are comparing. A text, a call and another text over two weeks wins jobs you'd otherwise lose. See ${A("/guides/painting-estimate-follow-up", "painting estimate follow-up")}.</li>
</ul>

<h2>Reviews: the busy season advantage that lasts</h2>
<p>Every job you finish in spring is a review you can ask for, and the homeowner is happiest at the final walkthrough, looking at fresh paint. ${BRIGHTLOCAL()} found 97% of consumers read reviews for local businesses. Ask every customer the same way, by text, the day you finish, with a direct link to your Google review page. Don't offer discounts for reviews and don't filter out unhappy customers; both break Google's rules. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-painters", "how to get more Google reviews for painters")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For painters we set up the busy-season side: AI answering that takes several calls at once and books estimates, missed-call text-back, weather and reminder texts, estimate follow-ups, Google review requests after every job and Google Business Profile management. The CRM is {{PRICE:crm}}. ${CONNECT} More at ${A("/marketing/painting", "marketing for painting contractors")}.</p>
`,
    faq: [
      ["When is the busy season for painting contractors?", "For most painters it's the spring and early summer exterior season, and its length depends on climate. Paint sets the limits: Sherwin-Williams says latex is usually recommended above 50°F, with some low-temperature products down to 35°F, and temperatures should ideally stay above the dew point for 48 hours after painting."],
      ["How do painters handle too many calls in spring?", "Answer every call and book an estimate time on it: office first, then AI or an answering service for overflow, plus text-back for hang-ups. Offer photo estimates for interiors, cluster site visits by neighborhood and send quotes the same or next day."],
      ["How far out should a painter book in spring?", "As far as your crews can honestly cover. Work it out: jobs sold per week divided by jobs your crews finish per week. Tell new customers the real start window, keep a waitlist for cancellations and weather gaps, and offer interior dates for fall."],
      ["How should painters handle rain delays?", "Text affected customers the night before with a new date, before they ask, and explain that paint needs dry surfaces and time to cure. Sherwin-Williams suggests waiting at least a day after heavy rain. Customers mind silence far more than the delay."],
      ["Should a painter keep giving estimates when booked out?", "Yes, with an honest start window. Some homeowners will wait for a painter who answered and quoted clearly. Keep a waitlist, offer interior work for fall and winter, and follow up every estimate."],
      ["When should painters ask for Google reviews?", "At the final walkthrough or the same day you finish, by text, with a direct link to your Google review page. Ask every customer the same way. Don't offer discounts for reviews or filter out unhappy customers; both go against Google's rules."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: painters
  {
    slug: "google-business-profile-suspended-painter",
    path: "/guides/google-business-profile-suspended-painter",
    title: "Google Business Profile Suspended? A Painter's Fix Guide",
    description: "Why painting contractors' Google profiles get suspended or stuck unverified: keyword names, extra listings, home addresses, failed videos. Fix and appeal.",
    h1: "Painter's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Painting profiles usually get suspended for a home address showing on a service-area business, a name stuffed with keywords like \"Interior Exterior Cabinet Painting Austin\", separate listings for cabinets or pressure washing, a listing in a town where you have no base, or a mailbox address. Fix the cause first, gather documents that match the profile, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your painting equipment and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my painting company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For painters, these are the rules in ${G_GUIDE()} that get broken most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing, though customers never come to you</td><td>"If you're a service-area business, you should hide your business address from customers."</td><td>Hide the address and set your service areas instead.</td></tr>
<tr><td>"Ace Painting - Interior Exterior &amp; Cabinet Painting Austin"</td><td>"Including unnecessary information in your business name isn't permitted." The name should match your real-world name.</td><td>Use the name on your license, van, yard signs and invoices: "Ace Painting".</td></tr>
<tr><td>Separate listings for cabinet refinishing, pressure washing or drywall under the same company</td><td>"There should only be one profile per business." Only departments that operate as distinct entities, with their own names, get their own page.</td><td>Keep one profile. Add cabinets, pressure washing and drywall repair as services.</td></tr>
<tr><td>"Ace Painting / Ace Pressure Washing" as one name</td><td>Google says that when brands share a location, the profile should use one brand's name, not several combined.</td><td>Pick the name you actually do business under.</td></tr>
<tr><td>A second listing in the next town over, or a summer-season town, with no office there</td><td>One profile per business, at the location it's really based.</td><td>Keep one profile for your base and list the other towns as service areas.</td></tr>
<tr><td>A UPS Store box, P.O. box or virtual office</td><td>"P.O. boxes or mailboxes located at remote locations aren't acceptable," and a mailing-only address isn't eligible.</td><td>Use the address you really run the business from, usually home or a shop, and hide it.</td></tr>
<tr><td>A lead-company or call-tracking number that rings somewhere else</td><td>"The phone number must be under the direct control of the business."</td><td>Use a local number that rings you.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns you really paint in.</td></tr>
</tbody>
</table>

<h2>Why painting profiles trip these rules so easily</h2>
<p>Most painting companies are run from a home and a van. Many do several kinds of work (interiors, exteriors, cabinets, decks, pressure washing) and want to show up for each. Some run a second company name for one of those services. And painters compete in map results with keyword-heavy names, so it's tempting to copy them. Every one of those habits matches a pattern Google's rules are written against, even when your business is completely legitimate.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, the towns you serve as service areas, and every kind of painting you do listed as a service. Our ${A("/guides/google-business-profile-for-painters", "Google Business Profile checklist for painters")} covers categories and services in detail.</p>

<h2>How to fix a suspended painting profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra listings for cabinets, pressure washing or other towns. Swap any forwarding number for a line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates and utility bills (electricity, phone, water or internet), and says to check that the business name and address on each one match the profile you're appealing for. If your state licenses painting contractors, include that license.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a painting contractor based in Round Rock serving the Austin area. We removed 'Interior Exterior &amp; Cabinet Painting Austin' from the name to match our LLC, hid our home address and deleted a second listing we made for cabinet refinishing. Attached: LLC registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says a restricted account has every profile it manages suspended and can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a painter's verification video needs</h2>
<p>Not suspended, just stuck? Many painters get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> Live, unedited, complete, with no breaks, at least 30 seconds, recorded and uploaded from your phone through your Business Profile.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at your business address. Google says to avoid empty land or spots with no clear markers, and that a home-based business can film signs and landmarks in its immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools you use: ladders on the van rack, an airless sprayer, drop cloths, rollers and extension poles, five-gallon buckets.</li>
<li><strong>Proof you run it.</strong> Perform a service or get into a business-only asset; Google's example is unlocking a van with your business branding. Or show a permit, invoice or utility bill matching the name on your profile.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private information, or other people's faces. That includes customers at a job site.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, read the reasons, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film.</p>

<h2>What does every week offline cost a painter?</h2>
<div class="callout"><p><strong>Example (example numbers, swap in yours):</strong> say your profile brought 10 calls a month before it went dark (check the calls figure in your profile's performance report). If 70% are real painting leads and you win 35% at a $3,500 average job: 10 × 70% × 35% × $3,500 = about <strong>$8,600 a month</strong>, or roughly $2,000 a week. If it goes dark in March or April, right before exterior season, the real number is higher.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and text past customers for repeat work and referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Ace Painting LLC", the profile should say "Ace Painting".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, was stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a painter faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/painting/google-business-profile", "Google Business Profile management for painters")} keeps the profile inside the rules and posts your finished jobs for you. It costs {{PRICE:gbp}}, and you stay the owner.</p>
`,
    faq: [
      ["Why was my painting company's Google Business Profile suspended?", "Common painter causes are a home address shown on a service-area business, extra words in the name like services or towns, separate listings for cabinets or pressure washing, a listing in a town with no real base, a P.O. box or virtual office address, or a phone number that rings somewhere else. The appeals tool shows the reason Google gave."],
      ["Can a painter have separate Google listings for cabinets or pressure washing?", "Usually not. Google says there should be one profile per business; only departments that operate as distinct entities, with their own names, get their own page. Keep one profile and list cabinet painting, pressure washing and drywall repair as services."],
      ["Can I put Interior and Exterior Painting in my Google business name?", "No. Google's guidelines say including unnecessary information in your business name isn't permitted. Use the name on your license, van and invoices, and list the kinds of painting you do as services."],
      ["What should a painter show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, your painting equipment such as ladders and sprayers, and proof you run the business, such as unlocking a branded van or showing an invoice or permit. Don't show ID or bank numbers or anyone's face."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. Fix the cause before you appeal, and attach documents whose name and address match the profile."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my painting profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
