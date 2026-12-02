// Holiday lighting "blueprint" guides, batch A: phones, the October rush and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for Christmas and holiday light installers: the season has a fixed number of
// install days, so a missed booking call in September or October is a slot you may never refill; customers often renew
// every year, so a lost customer is lost for several seasons; "after hours" is when the lights are actually on, so the
// lights-out call from a current customer before a party comes in after dark; takedown calls arrive in January; the
// business is dark half the year, which is exactly what trips Google profile verification and hours. Sibling pages are
// linked, not repeated: best-ai-answering-service-for-holiday-lighting (vendor picks), answering-service-cost (prices),
// how-to-rank-higher-on-google-maps-for-holiday-lighting, how-to-get-more-google-reviews-for-holiday-lighting,
// google-business-profile-suspended-service-area and /blog/google-business-profile-suspended (general walk-throughs), plus
// this trade's sibling blueprint guides in holiday-lighting-b.mjs and holiday-lighting-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-holiday-lighting-companies: missed calls christmas light business, holiday lighting company
//    missing calls, christmas light installer answering service, cost of a missed call holiday lighting. Intent: an
//    owner on a ladder all fall suspects the phone is leaking installs and wants a dollar figure that counts renewals.
// 2. after-hours-calls-for-holiday-lighting-companies: christmas lights stopped working call installer, holiday lights
//    out service call, after hours calls christmas light company, christmas light takedown scheduling. Intent: an owner
//    getting evening calls about dark rooflines and January takedowns wants rules for what gets forwarded, booked or
//    texted, and which answering option can follow them.
// 3. holiday-lighting-october-rush-playbook: christmas light business busy season, how to handle christmas light
//    installation calls, when to book christmas light installs, holiday lighting capacity planning. Intent: an owner
//    wants a plan for the phones, quotes, install calendar and takedowns so the rush fills the right slots.
// 4. google-business-profile-suspended-holiday-lighting-company: christmas light company google listing suspended,
//    holiday lighting google business profile suspended, seasonal business google profile hours, christmas light
//    installer video verification. Intent: a seasonal, mostly home-based business's profile vanished or is stuck
//    unverified, often right before the fall booking window.
//
// Sources read 2026-12-02 (WebFetch): Jobber Academy "How to bid Christmas light installation" (last updated Oct 23,
// 2025; $442 2025 U.S. average, then citing Angi 2025: full package roof/windows/garage/shrubs $750-$5,000, removal $100-$400,
// permanent lights $3,500-$5,000+; send bids within 24-48 hours of a site visit and follow up after a day or two);
// Jobber Academy "Christmas light installation business tips" (article text says last updated Nov 13, 2024: season
// typically Nov 1 to end of January, busiest two weeks before and after Thanksgiving, contact returning customers late
// August/early September for deposits, market to new customers October/early November, Kirk Brown: little response
// until after Halloween, teardown from Jan 2, in a leasing model the business repairs mid-season failures); Fixr
// "Christmas light installation cost" (updated Jan 31, 2025: $450 average, $250-$650 range, up to $1,500 for a
// 1,500 sq ft home with trees and landscape, takedown $125-$350, permanent lights $3,000-$3,500); NALP blog "Providing
// holiday decor and lighting: mastering the logistics" by Jill Odom, Oct 27, 2023 (Blingle: commercial installs last
// week of September, residential early October with 5% early-install discount, finish by Dec 12, takedown from the day
// after New Year's to Feb 1, most issues from clients adjusting their own lights or timers, deer, extension cords;
// Blanchford: most clients renew, wind checks); Housecall Pro "The hidden costs of missed calls" (updated Oct 3, 2025:
// home services businesses miss around 27% of inbound calls, citing Invoca); QuoteIQ, a field-service software vendor,
// citing Invoca 2024 (fewer than 3% of callers pushed to voicemail leave a message); Google Business Profile guidelines
// (answer/3038177, read 2026-12-02: seasonal hours and temporarily closed off-season, names, one profile per business,
// brands, departments, service-area address, 2-hour service area, P.O. boxes, virtual offices, phone control). Google
// suspension, appeals, verification and video pages reused from roofing-d.mjs (read 2026-12-01/02), statements kept as
// worded there. General figures from research/roofer-search-problems-2026-12-02.md with their links: HBR speed-to-lead
// (2011), BrightLocal 2026 (97% read reviews), Quo answering-service price range.
// Example inputs come from app/lib/trade-presets.ts (holiday-lighting: $1,500 install, 25 calls a week, 40% close,
// October rush 3x) and are labeled as examples; miss rates, return rates, new-customer shares, renewal share, crew
// capacity, install days and weather days are labeled example assumptions.
// Left out as unverifiable: whether Google Local Services Ads has a holiday lighting category (not confirmed), any
// renewal or retention percentage for lighting customers (sources say only "most clients renew"), any holiday-lighting
// specific missed-call or after-hours share from a named study, the exact name of a Google category for light
// installers, HomeAdvisor's own page (returned 403; its 2025 figure is cited through Jobber, which credits Angi).
// The web search budget ran out after three searches, so research stayed with the pages above.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI
// receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Holiday lighting sources (read 2026-12-02)
const JOBBER_BID = (t = "Jobber's bidding guide, citing Angi's 2025 figures") => A("https://getjobber.com/academy/holiday-lighting/how-to-bid-christmas-light-installation/", t);
const JOBBER_TIPS = (t = "Jobber's Christmas light business guide") => A("https://getjobber.com/academy/holiday-lighting/christmas-light-installation-business-tips/", t);
const FIXR = (t = "Fixr's 2025 installation cost guide") => A("https://www.fixr.com/costs/holiday-lights-installation", t);
const NALP = (t = "a 2023 NALP article on holiday lighting logistics") => A("https://blog.landscapeprofessionals.org/providing-holiday-decor-and-lighting-mastering-the-logistics/", t);
const HCP_MISSED = (t = "Housecall Pro, citing Invoca") => A("https://www.housecallpro.com/resources/missed-calls/", t);
const QUOTEIQ = (t = "QuoteIQ, a software vendor citing Invoca's 2024 research") => A("https://myquoteiq.com/best-online-booking-software-pressure-washing-2026/", t);
// General (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const QUO = (t = "Quo's 2026 roundup of answering services") => A("https://www.quo.com/blog/roofing-answering-services/", t);
// Google (guidelines read 2026-12-02; the rest read 2026-12-01/02 for roofing-d.mjs)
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
    slug: "missed-call-cost-for-holiday-lighting-companies",
    path: "/guides/missed-call-cost-for-holiday-lighting-companies",
    title: "Missed Calls in Holiday Lighting: What Each One Costs",
    description: "What a missed call costs a Christmas light installer once you count renewals, with a formula for your own call log and why an October week costs 6.7x as much.",
    h1: "What a missed call costs a holiday lighting company (and why October costs the most)",
    lede: "A missed call costs a holiday lighting company the install that caller would have booked, times the odds they would have picked you, plus every year they would have renewed. With example numbers, a September week of missed calls is worth about $1,300 and an October rush week about $8,800 before renewals. The season has a fixed number of install days, so the booking calls you miss early are slots you may never fill.",
    eyebrow: "Holiday lighting phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every install call answered this fall?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new customers × your close rate × your average install. With example numbers (25 calls a week, 40% close, $1,500 install), a quiet September week loses about $1,300 and an October rush week about $8,800. Count one renewal and the rush week is closer to $14,900. Two things make lighting different from other trades: you only have so many install days before mid-December, and a good customer comes back every year. Run it with your own call log.</p></div>

<p>You can't answer a phone at the top of a ladder with a clip in one hand and a strand in the other. Every lighting company misses calls in the fall. The question is what those calls are worth, and whether a fix pays for itself in a season that lasts about ten weeks. Most missed-call statistics online come from companies selling answering tools, so this page gives you the formula and lets you plug in your own numbers.</p>

<h2>How much does a missed call cost a Christmas light installer?</h2>
<p>Every input below comes from your phone log and last season's job list:</p>
<ol>
<li><strong>Calls in the period.</strong> A week in September, a week at the October peak, the week before Thanksgiving. Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. ${HCP_MISSED()}, says home services businesses miss around 27% of inbound calls.</li>
<li><strong>Share who never come back.</strong> ${QUOTEIQ()} says fewer than 3% of callers pushed to voicemail leave a message. Some try again. Many call the next installer on Google.</li>
<li><strong>Share who are real new customers.</strong> Take out renewals calling about their date, suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers who get a quote.</li>
<li><strong>Your average install</strong> across everything you sell, small rooflines included.</li>
</ol>
<p>On the average install: ${JOBBER_BID("Jobber's bidding guide")} puts the 2025 U.S. average at $442 and, citing Angi's 2025 figures, full packages (roof, windows, garage, shrubs) at $750 to $5,000 and takedown at $100 to $400. ${FIXR()} lists a $450 average and up to $1,500 for a 1,500 sq ft home with trees and landscape lighting. If you lease the lights and include takedown and storage, your own average will likely sit above those national figures. The $1,500 used below is an example; use your own.</p>

<h2>A September week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 25 calls a week.<br>
25 calls × 25% missed = 6.25 missed calls<br>
6.25 × 50% who never come back = 3.1 lost callers<br>
3.1 × 70% who are real new customers = 2.2 lost leads<br>
2.2 × 40% close rate = 0.875 lost installs<br>
0.875 × $1,500 average install = <strong>about $1,300 a week</strong>.</p></div>
<p>Halve any guess you doubt and run it again. Then compare even one lost install with what a phone fix would cost you for the season.</p>

<h2>Why an October rush week costs so much more</h2>
<p>Booking calls bunch up. ${JOBBER_TIPS()} says the season usually runs from November 1 to the end of January, with the busiest stretch in the two weeks before and after Thanksgiving, and quotes one owner who doesn't expect much response from new customers until after Halloween. Installers who start early see it sooner: ${NALP()} describes one company starting commercial installs in the last week of September and homes in early October. Whenever your peak lands, the same things change at once:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>September week</th><th>October rush week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>25</td><td>75</td><td>Three times the calls (the example rush size in our calculator)</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>Every crew is on a roof; nobody is free to pick up</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>65%</td><td>Homeowners want a date before calendars fill, so they call the next company</td></tr>
<tr><td>Share who are real new customers</td><td>70%</td><td>75%</td><td>More first-time callers once neighbors' displays go up</td></tr>
<tr><td>Close rate</td><td>40%</td><td>40%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average install</td><td>$1,500</td><td>$1,500</td><td>Left the same</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $1,300</strong></td><td><strong>about $8,800</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Rush week math:</strong> 75 calls × 40% missed = 30. 30 × 65% gone = 19.5. 19.5 × 75% real new customers = 14.6 lost leads. 14.6 × 40% close = about 5.85 installs. 5.85 × $1,500 = <strong>about $8,800</strong> from one week, roughly 6.7 times the September week.</p></div>

<h2>The renewal you also lose</h2>
<p>Lighting customers who like you tend to come back. The NALP article says that once a lighting customer base is established, the work is more often renewals, and quotes one owner saying the only time a customer doesn't renew is when they won't be at the property for the holidays. Nobody publishes a renewal rate, so pick your own from last year's list.</p>
<div class="callout"><p><strong>With one renewal (example assumption):</strong> if 70% of new customers renew next season at the same price, each new customer is worth $1,500 + (70% × $1,500) = $2,550 over two seasons. The rush week becomes 5.85 × $2,550 = <strong>about $14,900</strong>. Count three or four seasons and it climbs again.</p></div>

<h2>When a missed call costs less (an honest note)</h2>
<p>Once your install calendar is full, usually by late November, a missed install call is worth less this year: you couldn't have fit the job anyway. It still has value as a waitlist name, a cancellation fill or a customer for next September. That's why the calls that matter most are the booking calls in September and October, while you still have open days. Our ${A("/guides/holiday-lighting-october-rush-playbook", "October rush playbook for lighting companies")} covers how to plan those days.</p>
<p>To run this with your own numbers and a lighting preset already filled in, use the ${A("/tools/missed-call-calculator?trade=holiday-lighting", "missed call calculator for holiday lighting companies")}.</p>

<h2>Why lighting companies miss calls</h2>
<ul>
<li><strong>You're on a ladder.</strong> Picking up on a roof edge isn't safe, and the owner is usually also the installer.</li>
<li><strong>Every crew is out.</strong> In peak weeks nobody is at a desk.</li>
<li><strong>People call after dark.</strong> Homeowners see their neighbors' lights at night and call then. Current customers notice a dark section when the timer comes on. Our ${A("/guides/after-hours-calls-for-holiday-lighting-companies", "guide to after-hours lighting calls")} covers those.</li>
<li><strong>Nobody leaves a voicemail.</strong> Per the Invoca figure above, almost nobody does.</li>
</ul>
<p>Speed still matters when you call back. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Answering options for a ten-week season</h2>
<table>
<thead><tr><th>Option</th><th>What it costs</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Free</td><td>Renewals who know you'll call back</td><td>New callers hang up</td></tr>
<tr><td>Seasonal office help</td><td>A wage for the fall</td><td>Knows your calendar and your customers; great in the peak</td><td>One person, one line; gone by January</td></tr>
<tr><td>Live answering service</td><td>From free or about $25 a month (AI plans) to around $2,100 a month (live human plans), per ${QUO()} (checked December 2026)</td><td>A human voice and a script</td><td>Per-minute bills climb in the rush; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>Low</td><td>Catches hang-ups; quote requests work well by text</td><td>Only if they read the text</td></tr>
<tr><td>AI answering</td><td>Monthly fee plus minutes, varies by vendor</td><td>Several calls at once, asks what they want lit, books a quote or install date</td><td>Some callers won't talk to an AI</td></tr>
</tbody>
</table>
<p>Prices across options are compared in our ${A("/guides/answering-service-cost", "answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-holiday-lighting", "the best AI answering services for holiday lighting")}. A setup that works for many small lighting companies: whoever is in the office answers first, AI picks up anything they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for lighting companies, and you can call our demo line at {{DEMO}} and ask for a roofline quote like a homeowner would.</p>

<h2>How to measure your own missed calls</h2>
<ol>
<li>Pull last fall's call log from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds, week by week.</li>
<li>Find your peak week. That's the number that matters.</li>
<li>Call back 10 missed numbers from last season and ask whether they ended up hiring someone. You'll learn your "never came back" rate fast.</li>
<li>Pull last season's installs from Jobber, Housecall Pro or your spreadsheet for your real average, and count how many customers renewed.</li>
<li>Run the formula. Then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For lighting companies we set up AI answering that takes several calls at once and books quotes or install dates, plus ${A("/marketing/holiday-lighting/missed-call-text-back", "missed-call text-back for holiday lighting")} for people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a holiday lighting company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average install. With example numbers (25 calls a week, 25% missed, half never return, 70% new, 40% close, $1,500 install) that's about $1,300 a week, and about $8,800 in an October rush week with three times the calls."],
      ["Why do renewals matter in the missed call math?", "Many lighting customers book again every year. If you lose a new customer, you can lose every season they would have renewed. With an example 70% renewal, a $1,500 customer is worth about $2,550 over two seasons."],
      ["What average job should a Christmas light installer use?", "Your own average across all installs. For reference, Jobber puts the 2025 U.S. average at $442 and, citing Angi, $750 to $5,000 for full packages, and Fixr lists a $450 average with up to $1,500 for a 1,500 sq ft home with trees."],
      ["Do people leave voicemails for Christmas light companies?", "Very few. QuoteIQ, citing Invoca's 2024 research, says fewer than 3% of callers pushed to voicemail leave a message. A text sent within a minute of the missed call catches some of the rest."],
      ["Is a missed call in December still costly?", "Less so if your calendar is already full, since you couldn't have fit the install. It's still worth a waitlist spot, a cancellation fill or a next-season lead, so answer it or text back."],
      ["Is an answering service worth it for a seasonal lighting business?", "Usually, if one saved install covers the season's cost. Live services billed per minute can get expensive in the rush. AI answering handles several calls at once, and missed-call text-back is the cheapest safety net. Run the math with your own call log first."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-holiday-lighting-companies",
    path: "/guides/after-hours-calls-for-holiday-lighting-companies",
    title: "After-Hours Holiday Lighting Calls: Lights-Out Triage Rules",
    description: "Evening calls for Christmas light installers: rules for dark rooflines before a party, sparking cords, quotes and January takedowns, and what answers them.",
    h1: "After-hours holiday lighting calls: lights out before a party, takedowns in January, and who answers",
    lede: "In holiday lighting the product only shows after dark, so many of the calls come then too. A few evening calls are urgent: a current customer's display is out the night before a party, or something is sparking or hanging loose. Most are new quote requests or takedown dates that should be answered, booked and texted to you, not left on voicemail. Here are the rules, the script and the answering options that can follow them.",
    eyebrow: "Holiday lighting phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a lights-out call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Anything unsafe (sparking, smoking, a strand hanging across a walkway or driveway) or a current customer whose display is out with an event in the next day: tell them what to do safely and forward to the on-call phone. (2) Everything else (a dark section with no deadline, new install quotes, takedown dates, storage questions): answer, get the details, book it and text you a summary. (3) Nobody climbs a ladder at night for a quote. Voicemail can't follow those rules. AI answering can, for several callers at once, and text-back catches the hang-ups.</p></div>

<p>Your workday ends when the light goes. Your customers' day with your product starts then. That mismatch is why so many lighting owners find a pile of voicemails every morning in November, some from customers asking why their roofline is dark and some from homeowners who already booked someone else.</p>

<h2>Why holiday lighting calls come after dark</h2>
<ul>
<li><strong>Dark sections show up when the timer comes on.</strong> A customer notices at 5:30 p.m., not at noon.</li>
<li><strong>New customers shop at night.</strong> They drive past lit-up houses after work and call then.</li>
<li><strong>Parties have deadlines.</strong> A display out on the night before a family gathering feels urgent to that customer, whatever the cause.</li>
</ul>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 8 of your 25 weekly calls come after 6 p.m. or on weekends and go to voicemail.<br>
8 calls × 50% who book someone else before you call back = 4 lost callers<br>
4 × 70% who are real new customers = 2.8 lost leads<br>
2.8 × 40% close rate = 1.1 lost installs<br>
1.1 × $1,500 average install = <strong>about $1,700 a week</strong>, before counting renewals.</p></div>
<p>The other 30% are mostly current customers, and those calls cost you differently: a slow reply to a dark roofline is how a renewal quietly doesn't happen next year. The full formula, including October rush weeks, is in our guide to ${A("/guides/missed-call-cost-for-holiday-lighting-companies", "what a missed call costs a lighting company")}.</p>

<h2>Which after-hours lighting calls are urgent?</h2>
<p>A starting rule set. Change it to fit how you work, then write it down so whoever answers follows it every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Sparking, smoking or melting at a plug, cord or connection</td><td>Caller told to unplug at the outlet or timer only if they can do it safely from the ground, and stay clear otherwise; call forwarded</td><td>On-call person</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>A strand or clip line hanging loose across a walkway, driveway or door</td><td>Caller told to keep people clear and not climb anything; forwarded, or booked first thing if nobody picks up</td><td>On-call person</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>Current customer, display or section out, party or event in the next day</td><td>Quick ground-level checks (below); if still out, forwarded or booked as the first service stop</td><td>On-call person, by your rule</td><td>Live call or urgent text</td></tr>
<tr><td>Commercial client, storefront or entrance display out</td><td>Booked as an early service stop, forwarded if your contract promises it</td><td>Depends on the contract</td><td>Text summary</td></tr>
<tr><td>Current customer, section out, no deadline</td><td>Ground-level checks, then a service visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>New install or quote request</td><td>What they want lit, stories, address; quote or install date booked, or waitlist if you're full</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Takedown date, storage question, "can you come earlier?"</td><td>Booked into the takedown schedule by your rules</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>

<h2>What usually causes a lights-out call</h2>
<p>Often it isn't your install. In ${NALP()}, one lighting company owner says a common problem is that the client plugged in their own lights or changed the timer, and that deer running through the yard and tripping on extension cords cause others. Another does follow-up checks because strong winds can disrupt installations. So the after-hours line can solve some calls without a truck, as long as every step stays on the ground:</p>
<ol>
<li>Is the timer set and switched on? Has anyone changed it?</li>
<li>Is the outlet a GFCI that tripped? Press reset once. If it trips again, stop and book a visit.</li>
<li>Did anyone unplug something to use the outlet?</li>
<li>Never climb a ladder, never touch a wet connection, never use anything that's sparking.</li>
</ol>
<p>Whether you charge for the visit depends on your model. ${JOBBER_TIPS()} notes that in a leasing model, the business provides the repair when a light fails mid-season, while in a selling model the customer maintains the strands. Write your rule down so the line doesn't promise a free visit you don't offer.</p>

<h2>What should the caller hear?</h2>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is anything sparking or hanging loose where people walk?"</li>
<li><strong>If yes:</strong> "Okay. Please keep everyone away from it and don't climb anything. If you can reach the outlet or timer safely from the ground, unplug it. I'm connecting you to our on-call person now."</li>
<li><strong>If it's a dark section:</strong> "Let's check two quick things from the ground: the timer, and the reset button on the outlet." Then: "Still out? I can book a service visit. Is there an event coming up we should know about?"</li>
<li><strong>If it's a new customer:</strong> "Happy to help. What would you like lit, and is it one story or two? I can book a quote, or here's our next open install date."</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time."</li>
</ul>
<p>What not to do: promise a crew tonight you can't send, quote a full price without seeing the house, or tell someone to go up and check a connection.</p>

<h2>What gets texted to the owner?</h2>
<div class="callout"><p><strong>Example summary text:</strong> 7:48 p.m. Karen, 210 Birch Ln, current customer. Left half of roofline dark since tonight. Timer on, GFCI reset, still out. Hosting family dinner Saturday. Booked first service stop 8:30 a.m. Friday. Callback (555) 010-0123.</p></div>

<h2>January: the takedown calls</h2>
<p>After the holidays, calls turn to "when are you taking these down?". Jobber says teardown normally starts as early as January 2. The NALP article describes one company starting the day after New Year's, aiming to finish by February 1, and in some years starting the day after Christmas. These calls are rarely urgent, but they are steady, and a customer with an HOA deadline or a home sale wants a date. Text works well here: confirm the window, then send a reminder the day before. Takedown is also the natural moment to ask about next season.</p>

<h2>Voicemail vs answering service vs text-back vs AI</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books visits and quotes?</th><th>Busy November night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Few callers leave a message</td></tr>
<tr><td>Live answering service</td><td>Partly, from a script</td><td>Often takes a message</td><td>Can queue callers; per-minute bills climb</td><td>Cost in the peak</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes</td><td>Only if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set them</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers won't talk to an AI</td></tr>
</tbody>
</table>
<p>Many lighting companies use both: AI answering for callers who'll talk to it, text-back for those who hang up. Older homeowners in particular sometimes won't talk to an AI but will text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}. For vendor picks, read ${A("/guides/best-ai-answering-service-for-holiday-lighting", "the best AI answering services for holiday lighting")}.</p>

<h2>Test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: a sparking cord, a dark roofline before a party, and a new roofline quote.</li>
<li>Check: did the sparking call get forwarded? Did the party call get an early slot? Did you get a readable text?</li>
</ol>
<p>Try ours now: call our AI receptionist demo line at {{DEMO}}, say half your lights went out and you're hosting Saturday, and see how it handles you. More test calls are in ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/holiday-lighting/ai-answering-service", "AI answering for holiday lighting companies")} with your rules: it answers after dark, takes several calls at once, books quotes, service visits and takedowns, texts you a summary and forwards urgent calls the way you choose. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as an urgent after-hours call for a Christmas light company?", "A good rule: anything sparking, smoking or melting, a strand hanging where people walk, or a current customer whose display is out with an event in the next day. A dark section with no deadline, new quotes and takedown dates can be booked and handled in the morning."],
      ["What should a customer check when their Christmas lights go out?", "Only ground-level checks: whether the timer is on and set, whether a GFCI outlet tripped (press reset once), and whether someone unplugged something. If it trips again or anything is sparking, stop and book a visit. Nobody should climb a ladder or touch wet connections."],
      ["Why do holiday lighting companies get so many evening calls?", "Lights only show after dark. Customers notice dark sections when the timer comes on, and new customers call after driving past lit-up houses in the evening."],
      ["When do Christmas light takedowns usually start?", "Jobber says teardown normally starts as early as January 2. One company described by NALP starts the day after New Year's and aims to finish by February 1. Book takedown windows by text and send a reminder the day before."],
      ["Is an AI receptionist good for after-hours lighting calls?", "It can be, because it answers several calls at once, follows your rules, books quotes and service visits and texts you a summary. Some callers won't talk to an AI, so pair it with missed-call text-back, and test it with a fake lights-out call first."],
      ["Should the after-hours line promise free repairs?", "Only if your model includes them. In a leasing model the business usually repairs failures during the season; in a selling model the customer maintains the strands. Write the rule down so the line doesn't promise something you don't offer."],
    ],
  },

  // ---------------------------------------------------------------- 3. October rush playbook
  {
    slug: "holiday-lighting-october-rush-playbook",
    path: "/guides/holiday-lighting-october-rush-playbook",
    title: "Holiday Lighting October Rush Playbook: Calls and Calendar",
    description: "Fall plan for Christmas light companies: renewing last year's customers, install-day capacity math, answering calls, quotes, reviews and January takedowns.",
    h1: "Holiday lighting October rush playbook: phones, quotes and an install calendar that fills the right way",
    lede: "A holiday lighting season is won before most installs start: renewals booked with deposits in September, every October call answered and quoted fast, and the install calendar filled in an order your crews can actually drive. You have a fixed number of install days before mid-December, so the plan starts with capacity math. Here's the plan, month by month, through January takedowns.",
    eyebrow: "Holiday lighting season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> work out how many installs your crews can do before mid-December. Fill as many as you can with renewals and deposits in late August and September. Then answer every October call (office first, AI or a service for overflow, text-back for hang-ups), quote within a day or two, and follow up. Group installs by neighborhood, post updates on your Google profile, and ask for a review once the lights are on. In January, book takedowns and ask about next season in the same message. When the calendar is full, keep answering: take waitlist names and next-year leads.</p></div>

<p>Every lighting owner knows the feeling: September is quiet, then the phone won't stop, the crews are on roofs from dawn, and by Thanksgiving you're turning people away while still chasing quotes from three weeks ago. This is a plan to pin up before that happens.</p>

<h2>When does the holiday lighting rush start?</h2>
<p>Timing varies by market and by how hard you push early installs. ${JOBBER_TIPS()} recommends reaching returning customers in late August or early September to renew, book and take a deposit, and marketing to new customers in October or early November. It says the season usually runs from November 1 to the end of January, with the busiest stretch in the two weeks before and after Thanksgiving. ${NALP()} describes one company starting commercial installs in the last week of September, starting homes in early October for clients who take a 5% early-install discount, and aiming to finish all lighting by December 12.</p>
<p>The best guide is your own call log: count last year's calls by week from September to December. That's your rush curve.</p>

<h2>How many installs can you take this season?</h2>
<p>Before you spend a dollar on marketing, work out your ceiling. Two quick calculations:</p>
<div class="callout"><p><strong>Capacity (example numbers):</strong> installs you can take = install days × crews × installs per crew per day.<br>
Say October 1 to December 12 gives about 10 weeks × 6 days = 60 days, minus 6 lost to rain, wind or ice = 54 install days.<br>
54 days × 2 crews × 2 installs a day = <strong>216 installs</strong>.<br><br>
<strong>Open slots and leads needed (example numbers):</strong> say 120 of last year's customers renew. 216 − 120 = 96 open slots.<br>
At a 40% close rate you need 96 ÷ 40% = <strong>240 quotes</strong> to fill them.<br>
At $1,500 an install, those 96 open slots are worth about $144,000.</p></div>
<p>Two things follow. First, every renewal booked in September is one fewer quote you need in the October rush, which is why the renewal calls come first. Second, the quotes you need will arrive in a burst, so with example numbers of 25 calls a week in September and three times that at the peak, the phones are where the plan breaks. The dollar side of that is in our guide to ${A("/guides/missed-call-cost-for-holiday-lighting-companies", "what a missed call costs a lighting company")}.</p>

<h2>The season checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Quotes and calendar</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Late August to September</td><td>Set overflow: office first, then AI or a service. Turn on missed-call text-back.</td><td>Text and call every past customer to renew, with a deposit and an early-install offer if you use one.</td><td>Set your in-season hours on your Google profile and update photos from last year's installs.</td></tr>
<tr><td>October</td><td>Answer every call; book a quote or an install date on the call.</td><td>Quote within a day or two; follow up. Group installs by neighborhood.</td><td>Post that you're booking installs in your towns and through what date.</td></tr>
<tr><td>November (Thanksgiving peak)</td><td>Overflow stays on all day and evening.</td><td>Decide when to close the books. Start a waitlist and a next-year list.</td><td>Ask each customer for a Google review once their lights are on.</td></tr>
<tr><td>December</td><td>Service calls for dark sections by your rules.</td><td>Fill cancellations from the waitlist.</td><td>Reply to every review. Post night photos.</td></tr>
<tr><td>January</td><td>Takedown calls, mostly by text.</td><td>Book takedown windows; ask about next season in the same message.</td><td>Set off-season hours or mark the profile temporarily closed.</td></tr>
</tbody>
</table>

<h2>Phones: book on the call, not "we'll call you back"</h2>
<p>A homeowner who wants lights up before a party doesn't wait for a callback; they call the next company. Whoever answers, person or AI, should end every call with a booked quote, an install date or a waitlist spot, plus a text confirming it. Useful questions on the call: what they want lit (roofline, trees, bushes, walkway), one story or two, whether they used a company last year, and any date they need it by.</p>
<p>Seasonal office help is a fair answer if you can find a good person for ten weeks. Give them backup for the second line, lunch and evenings. TableTurnerr sets that backup up for lighting companies; call our demo line at {{DEMO}} and ask for a roofline quote to hear the AI side. Evening calls get their own rules in our ${A("/guides/after-hours-calls-for-holiday-lighting-companies", "after-hours lighting call guide")}.</p>

<h2>Quotes and follow-up</h2>
<ul>
<li><strong>Fast:</strong> ${JOBBER_BID("Jobber's bidding guide")} recommends sending bids within 24 to 48 hours of a site visit and following up after a day or two.</li>
<li><strong>Clear:</strong> what's lit, whether lights are leased or bought, whether takedown and storage are included, and the install window.</li>
<li><strong>Followed up:</strong> a text, a call, a text over the next week. Quotes go cold quickly when every week the calendar shrinks.</li>
</ul>
<p>Our ${A("/guides/holiday-lighting-estimate-follow-up", "follow-up guide for lighting quotes")} has the timing and wording. Last year's quotes that never booked are a September list too: see ${A("/guides/revive-old-holiday-lighting-estimates", "reviving old holiday lighting estimates")}.</p>

<h2>Closing the books without losing next year</h2>
<p>Close the calendar when booked installs reach the installs you can still do in the days left. After that, keep answering: tell callers honestly you're full, offer the waitlist for cancellations, and take their details for an early-booking call next August. Those names are next season's cheapest leads.</p>

<h2>Your Google profile and reviews in season</h2>
<p>${A("https://support.google.com/business/answer/3038177", "Google's guidelines")} say seasonal businesses should set regular hours while open and can mark the business temporarily closed in the off-season. Set in-season hours before September, post short updates (towns, booking dates) and add night photos of real installs; our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works. If you don't show up in your own towns at all, start with ${A("/guides/how-to-rank-higher-on-google-maps-for-holiday-lighting", "ranking higher on Google Maps for holiday lighting")}.</p>
<p>Reviews matter in a short season because new customers are choosing fast. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the evening their lights first come on, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers. Reviews can move quickly: Presidential Roofing went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}.</p>

<h2>January: takedowns and next season</h2>
<p>Jobber says teardown normally starts as early as January 2. Book takedown windows by text, remind the day before, and in the same message ask whether they want the same display next year, ideally with a deposit. The NALP article describes one company making next season's sales calls in December and January, including to neighbors of existing customers. Before the next rush, run your numbers through the ${A("/tools/missed-call-calculator?trade=holiday-lighting", "missed call calculator for holiday lighting")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For lighting companies we set up the rush side: AI answering that books quotes and install dates, missed-call text-back, quote follow-up texts, renewal and takedown texts, Google review requests and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When should a Christmas light company start booking customers?", "Jobber recommends contacting returning customers in late August or early September to renew and take a deposit, and marketing to new customers in October or early November. Check your own call log by week to see when your rush starts."],
      ["How do I work out how many installs I can take in a season?", "Multiply install days by crews by installs per crew per day. With example numbers, 54 install days, 2 crews and 2 installs a day gives 216 installs. Subtract renewals to find open slots, then divide by your close rate to see how many quotes you need."],
      ["When is the busiest time for holiday lighting installers?", "Jobber says the busiest stretch is usually the two weeks before and after Thanksgiving, with the season running from November 1 to the end of January. Some start earlier: one company described by NALP begins commercial installs in late September and early October homes for clients who take a 5% discount."],
      ["How fast should I send a Christmas light quote?", "Jobber recommends sending bids within 24 to 48 hours of a site visit and following up after a day or two. In a short season, a slow quote often loses to whoever books first."],
      ["What should I do when my install calendar is full?", "Keep answering. Tell callers honestly you're full, offer a waitlist for cancellations and take their details for an early-booking call next season."],
      ["Should a seasonal lighting business close its Google profile in the off-season?", "Google's guidelines say to set regular hours while you're open and that you can mark the business temporarily closed during the off-season. You can also say in your description that you're open for a specific season."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-holiday-lighting-company",
    path: "/guides/google-business-profile-suspended-holiday-lighting-company",
    title: "Holiday Lighting Google Profile Suspended? How to Fix It",
    description: "Why Christmas light companies' Google profiles get suspended or stuck unverified: off-season hours, keyword names, side listings, video fails, and the fix.",
    h1: "Holiday lighting company's Google Business Profile suspended or stuck unverified: why, and how to get it back",
    lede: "Holiday lighting profiles usually get into trouble for a few reasons: a name stuffed with keywords like \"Christmas Light Installation Dallas\", a second listing a landscaper or roofer made just for lights, a home address shown publicly, or a seasonal business whose hours and photos make it look closed. Fix the cause, gather documents that match the profile, and file one appeal. If you're stuck unverified, it's often the video step, and that's harder to film in July.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once. If it's <em>stuck unverified</em>, the video usually needs to show your base, your equipment and proof you run the business, in one live take. Don't make a new profile either way, and sort it out in summer, not in October. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my Christmas light company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool shows the reason for yours. For lighting companies, these are the rules in ${G_GUIDE()} that come up most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Bright Nights Christmas Light Installation &amp; Permanent Lighting Dallas"</td><td>"Including unnecessary information in your business name isn't permitted, and could result in the suspension of your Business Profile."</td><td>Use only the name on your registration, trucks and invoices: "Bright Nights".</td></tr>
<tr><td>A landscaping or roofing company with a second profile just for holiday lights at the same address</td><td>"There should only be one profile per business."</td><td>If lights are a service of your main company, delete the extra listing and add holiday lighting as a service on the main profile.</td></tr>
<tr><td>Your home address showing, though customers never visit</td><td>A service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>A P.O. box, a remote mailbox or a virtual office</td><td>P.O. boxes or remote mailboxes "aren't acceptable," and a virtual office "isn't eligible."</td><td>Use the address you actually run the business from, and hide it if customers don't come there.</td></tr>
<tr><td>A tracking or lead-company number that rings a call center</td><td>"The phone number must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering the whole state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base.</td><td>Trim to the towns you really install in.</td></tr>
</tbody>
</table>
<p>A separate brand can be a different case. Google's guidelines say if a location combines two or more brands, don't combine the brand names into one profile, and that departments operating as distinct entities can have their own page. If your lighting brand truly runs separately, with its own name, registration, phone and branding, it needs its own matching documents. A second profile that's really a keyword listing for the same company is what gets suspended.</p>

<h2>The seasonal problem: a business that looks closed half the year</h2>
<p>Lighting companies are busy for a few months and quiet the rest. Google has a rule for exactly that. Its guidelines say: "During the season your business is open, set your regular hours of operation." Off-season, "you can mark your business as temporarily closed," and you can say in your description that you're open for a specific season.</p>
<ul>
<li><strong>Do</strong> set real in-season hours and mark the profile temporarily closed off-season if you truly stop taking calls. If you take bookings year-round, keep hours that match when you answer.</li>
<li><strong>Do</strong> say in your description when you install and take down.</li>
<li><strong>Don't</strong> rename the business, move the address or swap categories every fall to chase searches. Settle those once and leave them alone; our ${A("/guides/google-business-profile-categories", "Google Business Profile categories guide")} helps you pick.</li>
</ul>

<h2>How to fix a suspended lighting profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove the extra lights-only listing. Swap any forwarding number for a local line.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates and utility bills. The name and address should match the profile.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a holiday lighting company based in Plano serving Dallas-area homes from October to January. We removed 'Christmas Light Installation Dallas' from our name to match our LLC registration, hid our home address and deleted a second listing we made for permanent lighting. Attached: LLC registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>

<h2>Stuck unverified: filming a verification video in the off-season</h2>
<p>${G_VERIFY()} says Google picks the verification methods and they can't be changed, and reviews take up to 5 business days, rarely longer. Many home-based businesses get a video request. ${G_VIDEO()} asks service-area businesses for:</p>
<ul>
<li><strong>One take.</strong> Unedited, no breaks, at least 30 seconds, recorded live.</li>
<li><strong>Where you're based.</strong> Street signs or landmarks near the business address. Working from home? Google says you can show signs and landmarks in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> Ladders, reels of lights, clip bins, extension poles, a trailer. In July, film the labeled storage bins and gear in your garage or shop.</li>
<li><strong>Proof you run it.</strong> Google gives unlocking a branded van as an example, and says documents can include a business permit, invoice or utility bill. Google says the document should match the name on your profile, so a past season's invoice in your business name can work.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If it comes back "Not successful", tap Review issues and record a new one with everything from the first plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} has more, and ${A("/guides/google-business-profile-home-based-business", "Google Business Profile for home-based businesses")} covers the address side.</p>

<h2>What does a week offline cost in the rush?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 20 calls in October last year (check the calls figure in your profile's performance report). If 70% are real new install requests and 40% of those book at $1,500: 20 × 70% × 40% × $1,500 = <strong>about $8,400 for the month</strong>, roughly $2,000 a week. A profile that goes dark in October loses most of the season, which is why summer is the time to fix it.</p></div>
<p>While you wait: keep your website and other listings current, call last year's customers to renew, and make sure every call gets answered or texted back.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says not to create a new Business Profile for the same business.</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a lighting company faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}: our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/holiday-lighting/google-business-profile", "Google Business Profile management for holiday lighting")} keeps it inside the rules and current through the season. It costs {{PRICE:gbp}}, and you stay the owner.</p>
`,
    faq: [
      ["Why was my holiday lighting company's Google profile suspended?", "Common causes are extra words in the name like services or cities, a second lights-only listing for a company that already has a profile, a home address shown on a service-area business, a P.O. box or virtual office address, or a phone number that rings a call center. The appeals tool shows the reason Google gave."],
      ["How should a seasonal Christmas light business set its Google hours?", "Google's guidelines say to set regular hours during the season you're open and that you can mark the business temporarily closed in the off-season. You can also say in your description that you're open for a specific season."],
      ["Can my landscaping company have a separate Google profile for Christmas lights?", "Not if lights are just a service of the same business. Google says there should be one profile per business, so add holiday lighting as a service. A truly separate brand with its own registration, phone and branding is a different case and needs its own matching documents."],
      ["What should I show in a Google verification video in the off-season?", "One live, unedited take of at least 30 seconds showing signs or landmarks near your base, your equipment such as ladders, light reels and storage bins, and proof you run the business, such as unlocking a branded vehicle or showing a past invoice. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my lighting company's profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
