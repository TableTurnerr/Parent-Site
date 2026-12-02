// Pressure washing "blueprint" guides, batch A: phones, the spring rush and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for pressure washing and soft washing: the ticket is small (a few hundred
// dollars), so the math has to count the yearly rebook and the add-ons; the busy spell is the spring rush (pollen,
// pre-sale cleanups, the first warm weekends), and it arrives at different times in different regions; the after-hours
// call is almost never an emergency, it's an evening or weekend quote request, sometimes with a deadline (a listing
// photo shoot, a party, an HOA letter) or a commercial account with a same-day problem. Sibling pages are linked, not
// repeated: pressure-washing-answering-service-cost (answering prices), best-ai-answering-service-for-pressure-washing
// (vendor picks), google-business-profile-for-pressure-washing (setup), google-business-profile-suspended-service-area and
// /blog/google-business-profile-suspended (general walk-throughs), pressure-washing-marketing-ideas, plus this trade's
// sibling blueprint guides in pressure-washing-b.mjs and pressure-washing-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-pressure-washing-businesses: missed calls pressure washing, pressure washing business missing
//    calls, power washing calls going to voicemail, cost of a missed call pressure washing. Intent: an owner-operator who
//    can't answer with a wand in hand wants a dollar figure (one that counts rebooks) before paying for answering.
// 2. after-hours-calls-for-pressure-washing-businesses: pressure washing quote requests evenings weekends, after hours
//    calls pressure washing, pressure washing answering service after hours, realtor pressure washing deadline. Intent:
//    an owner finding Sunday-night voicemails on Monday wants rules for what gets quoted, booked, flagged or forwarded.
// 3. pressure-washing-spring-rush-playbook: pressure washing busy season, spring pressure washing rush, pollen season
//    pressure washing, how to handle more pressure washing calls than you can take. Intent: an owner wants a plan so the
//    phones, the schedule and the backlog hold up through spring, and the one-time customers come back next year.
// 4. google-business-profile-suspended-pressure-washing-business: google business profile suspended pressure washing,
//    soft washing google listing suspended, pressure washing google profile not verified, pressure washing video
//    verification. Intent: a mostly home-based, trailer-and-truck business's profile vanished or is stuck unverified.
//
// Sources read 2026-12-02 (WebFetch): Housecall Pro "How to price pressure washing jobs" by Jorge Jimenez, posted
// Mar 9, 2026, updated Oct 28, 2026 (Housecall Pro price-book middle 50%, 12 months to Sep 2026: driveway/concrete
// $150-$400, exterior house soft wash $250-$597, gutter cleaning $150-$299; roof wash $450-$700 is the page's
// third-party estimate, not price-book data; recommends adjusting pricing in peak demand
// seasons and recurring quarterly or biannual plans; worked example of a same-day commercial oil spill job); Housecall
// Pro "The Hidden Costs of Missed Calls", updated Oct 3, 2025 (home services businesses miss around 27% of inbound
// calls, citing Invoca); QuoteIQ (pressure washing software vendor) "best online booking software for pressure washing
// 2026", updated Nov 23, 2026 (citing Invoca 2024: fewer than 3% of callers sent to voicemail leave a message); Lo,
// Bitz, Battisti and Hess, "Pollen calendars and maps of allergenic pollen in North America", Aerobiologia 2019 (PMC6934246:
// tree pollen start dates depend strongly on latitude; oak mean start Feb 11 in Houston to May 2 in Rochester, NY;
// trend toward earlier starts); Google Business Profile guidelines (answer/3038177, re-read 2026-12-02 for service-area
// address, name, one-profile, departments, P.O. box/remote mailbox, rented address, phone, 2-hour service area). Google
// suspension, appeals, verification and video pages reused from roofing-d.mjs (read 2026-12-01/02), statements kept as
// worded there. General figures from research/roofer-search-problems-2026-12-02.md with their links: HBR speed-to-lead
// (2011), BrightLocal 2026 (97% read reviews).
// Example inputs come from app/lib/trade-presets.ts (pressure-washing: $350 ticket, 25 calls a week, 50% close, spring
// rush 2x) and are labeled as examples; miss rates, return rates, new-customer shares, the rebook assumption, the $450
// spring bundle, crew capacity and rain days are labeled example assumptions.
// Left out as unverifiable: any pressure-washing-specific missed-call or after-hours share from a named study (vendor
// pages gave none with a source), a "60-70% of revenue March to July" figure seen in a search summary but not on the
// fetched page, Thumbtack house-wash and driveway averages (pages came back empty), any rebook or retention rate for
// pressure washing customers (none found with a source), any spring home-listing statistic, and the exact name of
// Google's pressure washing category. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}}
// tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Pressure washing sources (read 2026-12-02)
const HCP_PRICE = (t = "Housecall Pro's pressure washing pricing guide (updated October 2026)") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const HCP_MISSED = (t = "Housecall Pro, citing Invoca") => A("https://www.housecallpro.com/resources/missed-calls/", t);
const QUOTEIQ = (t = "QuoteIQ, a pressure washing software vendor citing Invoca") => A("https://myquoteiq.com/best-online-booking-software-pressure-washing-2026/", t);
const POLLEN = (t = "a 2019 study of North American pollen calendars") => A("https://pmc.ncbi.nlm.nih.gov/articles/PMC6934246", t);
// General (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (guidelines re-read 2026-12-02; the rest read 2026-12-01/02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to Workiz, QuickBooks and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-pressure-washing-businesses",
    path: "/guides/missed-call-cost-for-pressure-washing-businesses",
    title: "Missed Calls in Pressure Washing: What Each One Costs",
    description: "What a missed call costs a pressure washing business once you count rebooks and add-ons, with a formula to run on your own numbers and spring rush math.",
    h1: "What a missed call costs a pressure washing business (more than one $350 job)",
    lede: "A missed call costs a pressure washing business the value of that caller's job times the odds they would have booked with you, plus the rebooks and add-ons that customer brings later. One house wash is a few hundred dollars, so a missed call looks cheap. With example numbers, a normal week of missed calls is worth about $460 in first jobs, and a spring rush week about $2,500.",
    eyebrow: "Pressure washing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every pressure washing call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $460 in first jobs and a spring rush week about $2,500, roughly 5.5 times as much. Then remember that a house wash customer who rebooks every year is worth several of those jobs, not one. Because each job is small, the fix has to be cheap and it has to work while you're holding a surface cleaner.</p></div>

<p>You know you miss calls. You're on a ladder, the machine is running, your phone is in the truck, and the customer is watching from the porch. The question is whether those calls add up to enough to pay for a fix. Most "missed call statistics" come from companies selling answering services, so this page gives you the formula and lets you plug in your own call log.</p>

<h2>How much does a missed call cost a pressure washing business?</h2>
<p>Here's the formula. Every input is something you can look up or estimate from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a spring week). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. ${HCP_MISSED()}, says home services businesses miss around 27% of inbound calls. An owner-operator with the machine running may miss more.</li>
<li><strong>Share who never come back.</strong> Few callers leave a message: ${QUOTEIQ()} says fewer than 3% of callers sent to voicemail leave one. Some call again or text. Many call the next company on Google.</li>
<li><strong>Share who are new customers.</strong> Take out existing customers rescheduling, suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers who get a quote.</li>
<li><strong>Your average job</strong> across everything you sell: house washes, driveways, roofs, decks, gutters, storefronts.</li>
</ol>
<p>On the average job: ${HCP_PRICE()} lists the middle 50% of prices in its customers' price books (12 months to September 2026) at $250 to $597 for an exterior house soft wash, $150 to $400 for driveway and concrete and $150 to $299 for gutter cleaning, and gives a third-party estimate of $450 to $700 for a roof wash. The example number below, $350, sits inside those ranges. Use your own.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 25 calls a week.<br>
25 calls × 25% missed = 6.25 missed calls<br>
6.25 × 60% who never come back = 3.75 lost callers<br>
3.75 × 70% who are real new customers = 2.6 lost leads<br>
2.6 × 50% close rate = 1.3 lost jobs<br>
1.3 × $350 average job = <strong>about $460 a week</strong>, or roughly $1,840 over a four-week month.</p></div>
<p>That's first jobs only. Pressure washing customers come back: the house gets green again, the driveway gets dark again, and the customer who liked your work calls you, not a stranger. Say (as an example, not a statistic) that a good customer books once a year for three years. Then each lost job is worth about $1,050, and a normal week's missed calls are worth about $1,380 over three years. Use your own rebook rate from your job software.</p>

<h2>Why a spring rush week costs so much more</h2>
<p>When the weather turns, everyone notices their siding, their pollen-coated patio furniture and the driveway they've been ignoring since fall. People getting ready to list a house want it washed before the photos. You get more calls while you have less time to answer them, because you're booked solid on the jobs you already have.</p>
<p>Run the same formula, changing only what really changes in a spring rush week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring rush week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>25</td><td>50</td><td>The first warm weeks and pollen bring everyone at once</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>You're on jobs dawn to dusk; the phone is in the truck</td></tr>
<tr><td>Share who never come back</td><td>60%</td><td>70%</td><td>Every other washer in town is also taking calls; the next one answers</td></tr>
<tr><td>Share who are real new customers</td><td>70%</td><td>80%</td><td>Spring brings first-timers, home sellers and new neighbors</td></tr>
<tr><td>Close rate</td><td>50%</td><td>50%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$350</td><td>$450</td><td>Spring jobs often bundle house, driveway and walkways (example figure)</td></tr>
<tr><td><strong>Lost first-job revenue</strong></td><td><strong>about $460</strong></td><td><strong>about $2,520</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring rush math:</strong> 50 calls × 40% missed = 20 missed. 20 × 70% gone = 14. 14 × 80% real new customers = 11.2 lost leads. 11.2 × 50% close rate = 5.6 jobs. 5.6 × $450 = <strong>about $2,520</strong> from one week. If your rush runs eight weeks, that's about $20,000 in first jobs, before a single rebook.</p></div>
<p>That's the spring multiplier: 2x the calls, 1.6x the miss rate, about 1.17x the share who don't come back, about 1.14x the share who are new, and about 1.29x the job size. Multiplied together, roughly 5.5 times a normal week. The weeks you're too busy to answer are the weeks the phone is worth the most.</p>
<p>Want this with your numbers and a pressure washing preset already filled in? The ${A("/tools/missed-call-calculator?trade=pressure-washing", "missed call calculator for pressure washing")} does it in a minute.</p>

<h2>Why pressure washers miss calls (it's not laziness)</h2>
<ul>
<li><strong>Your hands are full.</strong> A wand, a surface cleaner, a ladder. You can't answer with wet gloves, and you shouldn't on a roof.</li>
<li><strong>It's loud.</strong> Even if you feel the phone buzz over the engine, you can't hold a quote conversation next to it.</li>
<li><strong>The owner is the salesperson and the crew.</strong> Most companies in this trade are one or two trucks. Nobody is sitting in an office.</li>
<li><strong>People call after work.</strong> Homeowners look at their house on the weekend and call Saturday afternoon or Sunday night. Our ${A("/guides/after-hours-calls-for-pressure-washing-businesses", "guide to evening and weekend pressure washing calls")} covers what to do with them.</li>
</ul>
<p>Speed matters even when you call back. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Pressure washing answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next company</td></tr>
<tr><td>A spouse or part-time office help</td><td>Knows your prices, your schedule and your customers. Hard to beat.</td><td>One person, one line; evenings and weekends</td></tr>
<tr><td>Online booking or instant quotes (in Jobber, Housecall Pro, QuoteIQ and others)</td><td>Customers who'd rather book themselves</td><td>Only catches people who go to your website, not the ones who call</td></tr>
<tr><td>Live answering service</td><td>A human voice; takes messages and follows a script</td><td>Per-minute bills climb in spring; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>Cheap. Catches hang-ups, and lets customers text photos of the job</td><td>Only works if they reply</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, collects address and surfaces, books, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules and prices set up</td></tr>
</tbody>
</table>
<p>Prices for each are compared in our ${A("/guides/pressure-washing-answering-service-cost", "pressure washing answering service cost guide")}, and if you're choosing an AI vendor see ${A("/guides/best-ai-answering-service-for-pressure-washing", "the best AI answering services for pressure washing")}.</p>
<p>With a $350 ticket, start cheap. For many one-truck companies, missed-call text-back alone catches a lot: the customer texts photos of the house, you quote from the driveway between jobs. Add AI answering when spring volume makes texting back impossible too. TableTurnerr sets up both, and you can hear the AI side by calling our demo line at {{DEMO}} and asking for a house wash quote like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last spring's call log from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Look at your busiest spring week separately. That's the number that matters.</li>
<li>Text 10 of last month's missed numbers and ask, politely, whether they got the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull your jobs from Jobber, Housecall Pro or your spreadsheet: average job, and how many customers booked more than once.</li>
<li>Put the numbers into the formula above, then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For pressure washing companies we set up ${A("/marketing/pressure-washing/missed-call-text-back", "missed-call text-back for pressure washers")} with a texting AI that asks for photos and tries to book, and AI answering that takes several calls at once while you're on a job. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a pressure washing business?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (25 calls a week, 25% missed, 60% never return, 70% new, 50% close, $350 average job) that's about $460 a week in first jobs, more if customers rebook every year."],
      ["How many calls do pressure washing businesses miss?", "Housecall Pro, citing Invoca, says home services businesses miss around 27% of inbound calls. An owner-operator running the machine may miss more. Check your own phone provider's call log, especially for your busiest spring week."],
      ["Do customers leave voicemails for pressure washers?", "Mostly not. QuoteIQ, citing Invoca, says fewer than 3% of callers sent to voicemail leave a message. A text sent within a minute of the missed call, asking for photos of the job, catches some of them."],
      ["Why does a spring week cost more than a normal week?", "Several things get worse at once: about twice the calls, a higher miss rate because you're on jobs all day, callers who won't wait because other companies are answering, more first-time customers and bigger bundled jobs. With example numbers that's about 5.5 times a normal week."],
      ["Is an answering service worth it for a small pressure washing company?", "Start with the cheapest thing that works. Missed-call text-back covers many one-truck companies. Add AI answering or a live service when spring volume means you can't text back fast enough. Run the missed call math first and compare it to the cost."],
      ["What average job value should I use?", "Your own average across everything you sell. For reference, Housecall Pro's pressure washing pricing guide (updated October 2026) lists the middle 50% of its customers' price-book prices at $250 to $597 for an exterior house soft wash and $150 to $400 for driveway and concrete."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-pressure-washing-businesses",
    path: "/guides/after-hours-calls-for-pressure-washing-businesses",
    title: "After-Hours Pressure Washing Calls: Weekend Quote Rules",
    description: "Evening and weekend pressure washing calls: simple rules for what gets quoted, booked, flagged or forwarded, what the caller hears, and which answering fits.",
    h1: "Evening and weekend pressure washing calls: what to do with Sunday-night quote requests",
    lede: "Almost no pressure washing call is an emergency, but evening and weekend calls are when homeowners actually look at their house and decide. The fix is a short set of rules: collect the address, the surfaces and photos, flag anyone with a deadline, forward only same-day commercial problems if you take them, and book or quote the rest by morning. Here's how to set that up, and which answering option can follow the rules.",
    eyebrow: "Pressure washing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a Sunday-night quote request",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down four rules. (1) A same-day commercial problem from an account you serve (a spill in a parking lot, graffiti on a storefront) gets forwarded to your phone, if you take that work. (2) Anyone with a deadline (listing photos, a party, an HOA letter) gets flagged at the top of your morning text. (3) Everyone else gets asked for the address, what needs washing and a few photos, and gets a booked time or a quote by morning. (4) Nobody wakes you up for a driveway. Voicemail can't follow those rules. Missed-call text-back can follow most of them. AI answering can follow all of them, for several callers at once.</p></div>

<p>If you've ever spent Monday morning returning six voicemails from the weekend and found that three of them already booked someone else, this page is for you. You don't need to answer the phone at 9 p.m. on a Sunday. You need something that answers it, gets what you need to quote and tells the customer when they'll hear from you.</p>

<h2>Why do pressure washing calls come in the evening and on weekends?</h2>
<p>Because that's when homeowners are home. On a weekday they leave in the dark and come home in the dark. On Saturday they're in the yard, they see the green on the north side of the house, the black streaks on the roof, the oil spot on the driveway, and they pick up the phone. That's also when you're either on a weekend job or finally off.</p>
<p>Check your own call log: count calls after 6 p.m. and on weekends over last spring. Then remember how few people leave a message: ${QUOTEIQ()} says fewer than 3% of callers sent to voicemail leave one.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 6 of your 25 weekly calls come in evenings and weekends and go to voicemail.<br>
6 calls × 60% who book someone else before you call back = 3.6 lost callers<br>
3.6 × 70% who are real new customers = 2.52 lost leads<br>
2.52 × 50% close rate = 1.26 lost jobs<br>
1.26 × $350 average job = <strong>about $440 a week</strong>, or around $1,760 over a four-week month.</p></div>
<p>The full formula, including spring weeks and rebooks, is in our guide to ${A("/guides/missed-call-cost-for-pressure-washing-businesses", "what a missed call costs a pressure washing business")}.</p>

<h2>Which after-hours pressure washing calls need you right now?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your answering service, AI or teenager follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>A commercial account you serve with a same-day problem: oil or fuel spill in the lot, graffiti, a mess before an inspection</td><td>Forwarded to your phone if you take that work; if you don't answer, booked first thing and the customer is told when to expect a call</td><td>Owner, only if you've chosen to offer it</td><td>Live call plus a text, flagged urgent</td></tr>
<tr><td>"We're listing the house, photos are Thursday"</td><td>Address, surfaces and photos collected; earliest slot offered or a callback promised for first thing</td><td>Nobody</td><td>Top of the morning text, with the deadline</td></tr>
<tr><td>A party, wedding or graduation at the house this weekend</td><td>Same: deadline noted, earliest slot or a callback first thing</td><td>Nobody</td><td>Top of the morning text</td></tr>
<tr><td>HOA letter with a date to clean the house or driveway</td><td>Deadline noted; booked before it</td><td>Nobody</td><td>Morning text with the HOA date</td></tr>
<tr><td>"How much to wash my house / driveway / roof?"</td><td>Address and surfaces taken, photos requested by text, booked or quote promised by a set time</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Existing customer rescheduling for rain or a conflict</td><td>Message taken, new time offered if your calendar allows</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Complaint about a finished job (streaks, a plant, a screen)</td><td>Taken seriously, details and photos collected, callback promised the next morning</td><td>Nobody</td><td>Morning text, flagged so you call first</td></tr>
</tbody>
</table>
<p>One honest note on commercial: same-day spill or graffiti work can pay well, and ${HCP_PRICE()} even uses a same-day commercial oil spill as a pricing example. But only promise it if you'll actually go. If you won't, have the line say so and book the morning.</p>

<h2>What should the caller hear?</h2>
<p>The caller isn't stressed, but they're deciding, and they'll call the next company if nothing happens. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Is this for a home or a business?"</li>
<li><strong>What and where:</strong> "What would you like washed: the house, driveway, roof, deck, fence? What's the address?"</li>
<li><strong>Deadline:</strong> "Do you have a date you need it done by, like a listing, a party or an HOA letter?"</li>
<li><strong>Photos:</strong> "If you can text us a few photos of the house and driveway, we can usually quote faster. I'll send you a text now so you have the number."</li>
<li><strong>Before hanging up:</strong> "You'll hear from [owner] by 10 a.m. tomorrow with a price and the first open dates."</li>
</ul>
<p>What not to do: give a firm price for a roof or a house you haven't seen, promise a stain will come out completely, or promise a date you don't have. If you want the line to give price ranges, give it your own ranges in writing.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you read in 20 seconds over coffee, not a recording:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call Sun 8:14 p.m. Dana, 22 Birch Ln. Two-story vinyl house wash plus driveway. Listing photos Thursday. Sent 4 photos (green on north side, oil spot in driveway). Asked for a price by Monday noon. Callback (555) 010-0147.</p></div>
<p>The deadline calls go first. Our ${A("/guides/pressure-washing-estimate-follow-up", "pressure washing estimate follow-up guide")} covers what to send after you've quoted, because a quote sent Monday and never followed up is the next leak.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which fits evenings and weekends?</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Gets photos and books?</th><th>Handles a busy Saturday?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers hang up</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script</td><td>Usually takes a message; photos go nowhere</td><td>Can queue callers; per-minute bills climb in spring</td><td>Cost in busy weeks</td></tr>
<tr><td>Online booking or instant quotes</td><td>Only if the customer goes to your site</td><td>Yes, for simple jobs</td><td>Yes</td><td>Doesn't help the people who call</td></tr>
<tr><td>Missed-call text-back</td><td>Mostly, with a texting AI</td><td>Yes, photos come in by text</td><td>Yes, texts go to everyone</td><td>Only works if they reply</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, books into your calendar and texts for photos</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For pressure washing, text is a natural fit: photos make the quote, and customers can send them from the driveway. Many companies pair text-back for hang-ups with AI answering for people who'll talk to it. Our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers the first, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two.</p>
<p>A good live answering service is a fair choice too, especially if you do a lot of commercial work and your callers expect a human. Ask how they bill in spring and whether they can book or only take messages. Prices are in our ${A("/guides/pressure-washing-answering-service-cost", "pressure washing answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own line after hours three times: once as a home seller with a Thursday deadline, once as a "how much for my driveway" shopper, once as a store with an oil spill.</li>
<li>Check what happened: did the seller get flagged? Did the shopper get asked for photos? Did the spill get forwarded, or told honestly that you don't do same-day?</li>
<li>Have a friend call too. They'll ask things you didn't think of.</li>
</ol>
<p>You can try ours now: call our AI receptionist demo line at {{DEMO}}, say you're listing your house and need it washed by Thursday, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/pressure-washing/ai-answering-service", "AI answering for pressure washing companies")} with your rules: it answers evenings and weekends, takes several calls at once, asks for the address and surfaces, texts the caller for photos, books into your calendar and texts you a summary. Missed-call text-back with a texting AI covers people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Are there pressure washing emergencies after hours?", "Rarely. The closest are same-day commercial problems like a fuel or oil spill in a parking lot or graffiti on a storefront, and only if you offer that work. Most after-hours calls are quote requests, some with deadlines like listing photos, a party or an HOA letter, which can be flagged and handled first thing."],
      ["Should a pressure washer answer the phone at night?", "You don't have to personally. Set rules so something answers, collects the address, the surfaces and photos, flags deadlines and tells the caller when they'll hear back. Only forward calls you've decided are worth stopping your evening for."],
      ["What should my after-hours line ask a pressure washing caller?", "Whether it's a home or a business, what needs washing, the address, whether there's a deadline, and whether they can text a few photos. Then tell them exactly when they'll get a price or a booked time."],
      ["Should after-hours staff or AI give pressure washing prices?", "Not firm prices for houses or roofs nobody has seen. If you want ranges given, write your own ranges down and have the line use only those. Never promise a stain will come out completely."],
      ["Is missed-call text-back good for pressure washing?", "Yes, it fits the trade well. Customers can text photos of the house, driveway or roof from where they're standing, and you can quote between jobs. A texting AI can hold the conversation and try to book."],
      ["How many pressure washing calls come after hours?", "There's no reliable industry figure, so check your own call log for calls after 6 p.m. and on weekends, especially last spring. Few callers leave a voicemail: QuoteIQ, citing Invoca, says fewer than 3% do."],
    ],
  },

  // ---------------------------------------------------------------- 3. Spring rush playbook
  {
    slug: "pressure-washing-spring-rush-playbook",
    path: "/guides/pressure-washing-spring-rush-playbook",
    title: "Pressure Washing Spring Rush Playbook: Calls and Backlog",
    description: "A spring plan for pressure washing companies: pre-booking last year's customers, answering every call, pollen timing, backlog math, rain days and reviews.",
    h1: "Pressure washing spring rush playbook: phones, pollen, backlog and rain days",
    lede: "In spring, the pressure washing company that answers, quotes from photos the same day and gives an honest date usually gets the job. Most of the rush can be planned in winter: pre-book last year's customers, set up overflow for the phones, and know your backlog before it gets away from you. Here's a plan for before, during and after the rush, including what to tell people who want to wait until the pollen is done.",
    eyebrow: "Pressure washing season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the spring rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> in late winter, text last year's customers and pre-book them, check your Google profile, and set up overflow so no call hits voicemail. When the first warm weeks hit, answer everything, ask for photos, quote the same day, and book by neighborhood. Track your backlog in weeks, not jobs, and tell people an honest date. Book the "wait until the pollen's done" people now for a slot after it. After every job, ask for a Google review. In June, text everyone you washed about next year.</p></div>

<p>You know how spring goes: three quiet months, then one warm weekend and the phone doesn't stop, while you're already booked on the jobs you have. This is a plan you can print and pin in the truck, built around the parts most owners lose: the phone, the backlog and the customers who never hear from you again.</p>

<h2>When does the pressure washing spring rush start?</h2>
<p>Earlier in the South, later in the North, and it moves a little every year. Pollen is a good marker: ${POLLEN()} found tree pollen start dates depend strongly on latitude, with oak pollen starting on average around February 11 in Houston and around May 2 in Rochester, New York, and it notes a trend toward earlier starts in past decades. Your rush is usually the first warm, dry stretch plus pollen, plus people getting houses ready to sell.</p>
<p>Look at your own last two springs: the week your calls doubled, and how long they stayed high. That's the window to plan for.</p>

<h2>How many calls should you plan for, and how far behind will you get?</h2>
<p>Two quick calculations tell you where you'll break first.</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> say a normal week is 25 calls and the rush is double: 50 calls. If you're washing 8 hours a day, you'll miss a lot of them live. Even if you miss only 25%, that's 12 or 13 calls a week (50 × 25% = 12.5) to call back between jobs, and every hour you wait, some of them book someone else.<br><br>
<strong>Backlog (example numbers):</strong> backlog added per week = jobs booked − jobs you can do. 50 calls × 50% close = 25 jobs booked a week. One crew doing 3 jobs a day, 5 days a week = 15 jobs. That's 10 more booked than done every week. After 4 weeks you're 40 jobs behind, which is <strong>about 2.7 weeks of work</strong> (40 ÷ 15). Lose one day a week to rain and you can do 12 a week instead, so you fall 13 behind each week and end up about 52 jobs, or <strong>4.3 weeks</strong>, out.</p></div>
<p>A wait of a few weeks is often acceptable if people hear about it up front. What loses them is silence, or a date you then break. When the backlog goes past what customers will accept, you have three real options: a second crew, higher spring prices (${HCP_PRICE()} suggests adjusting pricing in peak demand seasons, partly to prevent overbooking), or saying no to small jobs. For the dollar side of unanswered calls, see our guide to ${A("/guides/missed-call-cost-for-pressure-washing-businesses", "what a missed call costs a pressure washer in a spring week")}.</p>

<h2>The spring rush checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Schedule and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Late winter (4 to 6 weeks before your rush)</td><td>Set overflow: you first, then text-back or AI for anything you can't answer. Write the questions every caller gets asked.</td><td>Text last year's customers to pre-book. Decide your spring prices and your minimum job.</td><td>Check your profile: hours, service area, phone, services (house, roof, driveway, deck), fresh photos.</td></tr>
<tr><td>First warm weeks</td><td>Answer everything. Ask for photos by text. Quote the same day.</td><td>Book by neighborhood so you drive less. Start a waitlist with honest dates.</td><td>Post a short update: which towns you're booking and how to get a quote.</td></tr>
<tr><td>Peak weeks</td><td>Keep overflow on all day; nobody calls back with a wand in their hand.</td><td>Reminder text the day before. Rain-day reschedule texts sent the night before.</td><td>Ask every finished customer for a Google review the same day.</td></tr>
<tr><td>End of the rush</td><td>Call back everyone on the waitlist who never booked.</td><td>Follow up every quote that didn't close. Offer early summer dates.</td><td>Reply to every review.</td></tr>
<tr><td>June and after</td><td>Watch for summer calls from people who never got an answer elsewhere.</td><td>Text this spring's customers about next year, or a fall wash.</td><td>Keep posting real before-and-after photos.</td></tr>
</tbody>
</table>

<h2>Pre-book last year's customers before the phone rings</h2>
<p>The cheapest spring jobs are the ones you washed last spring. Those customers already trust you, and their house is dirty again. A short text in late winter fills part of your calendar before the rush:</p>
<div class="callout"><p><strong>Example text:</strong> Hi Dana, it's Mike from [Company]. We washed your house and driveway last April. Spring dates are filling up; want me to hold the same week this year? Reply YES and I'll send a time.</p></div>
<p>${HCP_PRICE("Housecall Pro's pricing guide")} also suggests offering recurring plans, such as quarterly or twice a year, for steady work. If you have a list of old quotes that never booked, our guide to ${A("/guides/revive-old-pressure-washing-estimates", "reviving old pressure washing estimates")} covers how to text them too.</p>

<h2>Phones: answer everything, quote from photos</h2>
<p>The biggest leak in spring is "I'll call you back tonight." Tonight, you're tired, and the homeowner already booked the company that texted them a price at lunch. Whoever answers, person or AI, should end every call with photos requested and a time the customer will get a price or a date.</p>
<p>If your spouse or a part-timer answers, that's your best setup; the goal is to back them up, not replace them. For most one- and two-truck companies: you or your office answers first, AI or text-back picks up anything you can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for pressure washing companies; call our demo line at {{DEMO}} and ask for a house and driveway quote to hear the AI side. For the evening and weekend calls, see our ${A("/guides/after-hours-calls-for-pressure-washing-businesses", "rules for after-hours pressure washing calls")}. Before the rush, run your own numbers through the ${A("/tools/missed-call-calculator?trade=pressure-washing", "missed call calculator for pressure washing")}, which has a spring rush preset.</p>

<h2>"Should I wait until the pollen is done?"</h2>
<p>You'll hear it every spring, and it's a fair question: a house washed during heavy pollen can look yellow again in days. Don't argue. Book them now for a slot after the usual pollen peak in your area, and say why: "Most people wait for the pollen to drop, so those weeks fill first. Want me to hold one?" You keep the customer, and you fill the weeks right after the pollen instead of competing for them later.</p>

<h2>Reviews: the spring advantage that lasts all year</h2>
<p>Every house you finish in spring is a review you can ask for. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day the job is done, with a direct link to your Google review page. Before-and-after photos make customers happy to do it. No discounts for reviews and no filtering out unhappy customers: both break Google's rules. More in our guide to ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "getting more Google reviews for pressure washing")}.</p>
<p>It can move fast: a roofing client of ours, Presidential Roofing in Utah, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}.</p>

<h2>After the rush: set up next spring now</h2>
<ul>
<li><strong>Follow up open quotes.</strong> Spring quotes go stale fast. A text a week later wins some back.</li>
<li><strong>Text this spring's customers in the fall</strong> about gutters, a fall wash or holiday lights if you do them. Our ${A("/guides/pressure-washing-slow-season-marketing", "slow season marketing guide for pressure washers")} has more ideas.</li>
<li><strong>Write down this year's numbers:</strong> the week the rush started, peak calls, backlog in weeks, rain days lost. Next year's plan starts there.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For pressure washing companies we set up the spring side: missed-call text-back that asks for photos, AI answering that takes several calls at once, quote follow-up texts, pre-booking texts to past customers, Google review requests after every job and Google Business Profile management. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is the busy season for pressure washing?", "Spring, starting earlier in the South and later in the North. A 2019 study of North American pollen calendars found oak pollen starting on average around February 11 in Houston and May 2 in Rochester, New York. Check your own call log for the week your calls doubled last year."],
      ["How do I handle too many pressure washing calls in spring?", "Make sure every call gets answered or texted back, ask for photos and quote the same day, book by neighborhood, and keep a waitlist with honest dates. Track your backlog in weeks so you know when to add a crew, raise prices or turn down small jobs."],
      ["How do I work out my spring backlog?", "Jobs booked per week minus jobs you can do per week, added up over the weeks of the rush, then divided by your weekly capacity. With example numbers (25 booked, 15 done, 4 weeks) you end up 40 jobs or about 2.7 weeks behind, more with rain days."],
      ["What do I tell customers who want to wait until after the pollen?", "Agree with them and book them now for a slot after the usual pollen peak in your area. Those weeks fill first, so holding a date keeps the customer and fills your schedule."],
      ["Should pressure washers raise prices in spring?", "Many do. Housecall Pro's pricing guide suggests adjusting prices in peak demand seasons, partly to prevent overbooking. Whether it fits depends on your market and your backlog."],
      ["When should I ask for a Google review after a pressure washing job?", "The day the job is done, by text, with a direct link to your Google review page and ideally a before-and-after photo. Ask every customer the same way. Don't offer discounts for reviews and don't filter out unhappy customers."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-pressure-washing-business",
    path: "/guides/google-business-profile-suspended-pressure-washing-business",
    title: "Pressure Washing Google Profile Suspended? How to Fix It",
    description: "Why pressure washing Google profiles get suspended or stuck unverified: home addresses, keyword names, extra listings, video fails. How to fix it and appeal.",
    h1: "Pressure washing company's Google Business Profile suspended or stuck unverified: why and how to get it back",
    lede: "Pressure washing profiles often get suspended for a home address shown publicly, a name stuffed with keywords like \"Soft Wash & Roof Cleaning Tampa\", extra listings for window cleaning or each town, or a mailbox address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead and Google offers video, the fix is often a better verification video, and your trailer helps.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (address, name, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em> and you were offered video, it's often the video: one live, unedited take of at least 30 seconds showing where you're based, your rig and equipment, and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my pressure washing company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. Many pressure washing companies run from home and drive to the customer, which makes them service-area businesses. These are the rules in ${G_GUIDE()} that pressure washing profiles break most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing on a business customers never visit</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Clear the address from public view and set service areas instead.</td></tr>
<tr><td>"Pro Wash - Soft Wash, Roof Cleaning &amp; Pressure Washing Tampa"</td><td>"Including unnecessary information in your business name isn't permitted," and Google says it can lead to suspension.</td><td>Use only the name on your registration, truck and invoices: "Pro Wash".</td></tr>
<tr><td>Separate listings for pressure washing, window cleaning and holiday lights from the same home, or one per town</td><td>"There should only be one profile per business." Departments get their own page only when they operate as distinct public-facing entities.</td><td>Keep one profile. Add the other work as services and the other towns as service areas.</td></tr>
<tr><td>A UPS Store box or rented mailing address to look local in a bigger city</td><td>"P.O. boxes or mailboxes located at remote locations aren't acceptable," and an address you rent but don't operate from isn't eligible.</td><td>Use the address you really run the business from, usually home or a shop, and hide it.</td></tr>
<tr><td>A lead-service or call-center number</td><td>"The phone number must be under the direct control of the business," and Google says to use a local number instead of a central call center line whenever possible.</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time from where your business is based."</td><td>Trim to the towns you really drive the rig to.</td></tr>
</tbody>
</table>

<h2>Why pressure washing profiles trip these rules so often</h2>
<p>Pressure washing is easy to start: a truck, a trailer, a machine and a phone. Profiles get made fast, often in the first week, with a home address left visible and a name written for Google instead of the one on the paperwork. Then the business grows: window cleaning gets its own listing, a second town gets its own listing, holiday lights in the winter get another. None of that means you're doing anything wrong, but each one matches a pattern Google's rules are written against, and lead sellers and fake listings exist in this trade too.</p>
<p>The fix is to look exactly like what you are: one business, one real base (hidden if customers don't visit), one local phone, the real name, and everything else listed as services and service areas. If a competitor ranks with "Roof Cleaning Tampa" in their name, that's their risk. Copying it puts your profile at risk.</p>

<h2>How to fix a suspended pressure washing profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra listings for other services or towns. Swap any forwarding or lead-service number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills (electricity, phone, water, internet). The name and address should match the profile. Your liability insurance certificate or a customer invoice with your business name can back it up.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a residential pressure washing company run from the owner's home in Brandon, serving Tampa-area homes. We removed 'Soft Wash, Roof Cleaning & Pressure Washing Tampa' from the name to match our registration, hid our home address and deleted a second listing we made for window cleaning. Attached: LLC registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}. Running it from home is allowed; see ${A("/guides/google-business-profile-home-based-business", "Google Business Profile for a home-based business")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a pressure washer's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. If you're offered a video recording, ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools and equipment you use. This is where pressure washers have it easy: the trailer or skid unit, the machine, hose reels, the surface cleaner, ladders.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill. Unlock your branded truck or trailer and start the machine.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces, including customers and crew.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait, or the code won't work.</p>

<h2>What does every month offline cost a pressure washing company?</h2>
<div class="callout"><p><strong>Example (example numbers, swap in yours):</strong> say your profile brought 20 calls a month before it went dark (check the calls figure in your profile's performance report). If 70% are real new customers and half of those book at $350: 20 × 70% × 50% × $350 = <strong>about $2,450 a month</strong>. In a spring month with twice the calls, about $4,900. And every one of those customers could have rebooked next year.</p></div>
<p>That's why the worst time to be suspended is March. If your rush is coming, fix the profile in winter. While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and text last year's customers to pre-book.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Pro Wash LLC", the profile should say "Pro Wash".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a pressure washing company faces.</p>

<h2>Where we fit</h2>
<p>${WHO} If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/pressure-washing/google-business-profile", "Google Business Profile management for pressure washing")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The setup checklist is in ${A("/guides/google-business-profile-for-pressure-washing", "Google Business Profile for pressure washing")}.</p>
`,
    faq: [
      ["Why was my pressure washing company's Google Business Profile suspended?", "Common causes are a home address shown on a service-area business, extra words in the name like soft wash, roof cleaning or a city, separate listings for window cleaning or each town, a P.O. box or rented mailing address, or a lead-service phone number. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google listings for pressure washing and window cleaning?", "Not if they're the same business run from the same base. Google says there should be one profile per business. Add window cleaning, gutters or holiday lights as services on the one profile."],
      ["Can I put Soft Wash or Roof Cleaning in my business name on Google?", "No, unless it's really part of your registered name. Google says unnecessary information in the business name isn't permitted and can lead to suspension. Use the name on your registration, truck and invoices."],
      ["What should a pressure washer show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, your trailer or skid unit, machine and hoses, and proof you run the business, such as unlocking your branded truck or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once, so fix the profile before you appeal. If it's denied, Google may review it again if you provide evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my pressure washing profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
