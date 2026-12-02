// Cleaning "blueprint" guides, batch A: phones, the holiday rush and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for house cleaning and maid services: the money is the recurring client a
// caller can turn into, not one big job; the busy spell is Thanksgiving to New Year's plus end-of-month move-outs; the
// after-hours call is almost never an emergency, it's a booking request from someone who can only call after work, a
// move-out with a key-handover deadline, or a regular client rescheduling. Sibling pages are linked, not repeated:
// cleaning-business-answering-service-cost (answering prices), best-ai-answering-service-for-cleaning-businesses (vendor
// picks), google-business-profile-for-cleaning-businesses (setup), google-business-profile-suspended-service-area and
// /blog/google-business-profile-suspended (general walk-throughs), cleaning-business-marketing-ideas, plus this trade's
// sibling blueprint guides in cleaning-services-b.mjs and cleaning-services-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-cleaning-businesses: missed calls cleaning business, maid service missed calls, cleaning
//    company calls going to voicemail, cost of a missed call cleaning. Intent: an owner who cleans or runs teams suspects
//    the phone leaks new clients and wants a dollar figure that counts recurring clients, before paying for answering.
// 2. after-hours-calls-for-cleaning-businesses: after hours calls cleaning business, cleaning booking requests evenings
//    weekends, cleaning company answering service after hours, move out cleaning last minute call. Intent: an owner
//    finding Sunday-night voicemails on Monday wants rules for what gets quoted, booked, flagged or left for morning.
// 3. cleaning-business-holiday-rush-playbook: cleaning business holiday season, Thanksgiving cleaning rush, how to
//    handle holiday cleaning bookings, cleaning business busy season. Intent: an owner wants a plan so phones, the team
//    schedule and recurring clients hold up from Thanksgiving to New Year's, and the one-time clients stick afterwards.
// 4. google-business-profile-suspended-cleaning-business: google business profile suspended cleaning business, maid
//    service google listing suspended, house cleaning google profile not verified, cleaning business video verification.
//    Intent: a cleaning company's profile vanished or is stuck unverified (often a home-based business); why and how
//    to get it back.
//
// Sources read 2026-12-02 (WebFetch): Housecall Pro "House cleaning prices in 2026" by Ann Schreiber, updated Oct 27, 2026
// (standard one-time $140-$220; move-in/out deep clean $220-$400; whole-home deep clean $180-$375, national average
// $260, an Angi figure; by size: 2-bed standard $100-$150, 3-bed $130-$200, Angi figures; recurring clients may get a
// lower per-visit rate, no figure); Housecall Pro "The Hidden Costs of Missed Calls for Home Service Business Owners",
// updated Oct 3, 2025 (home service businesses miss about 27% of inbound calls, citing Invoca); Karen's Green Maids
// (Chicago cleaning company) blog by Madison Green, May 14, 2025 (move-out phones busiest May to September, around the
// 30th and 1st; long-time clients book move-outs 2 to 3 weeks ahead); Speed Cleaning (cleaning-supply seller) blog by
// Amy Sardone, Nov 24, 2025 (Thanksgiving one of the busiest times; more deep cleans and last-minute bookings, no
// numbers); Google Business Profile guidelines (answer/3038177, re-read 2026-12-02 for service-area address, name,
// one-profile, departments, P.O. box, virtual office, co-working, phone, service area and franchise rules). Google
// suspension, appeals, verification and video pages reused from roofing-d.mjs (read 2026-12-01/02), statements kept as
// worded there. General figures from research/roofer-search-problems-2026-12-02.md with their links: HBR speed-to-lead
// (2011), BrightLocal 2026 (97% read reviews).
// Example inputs come from app/lib/trade-presets.ts (cleaning-services: $200 ticket, 30 calls a week, 50% close, holiday
// rush 1.8x) and are labeled as examples; miss rates, return rates, new-customer shares, the recurring split, the $150
// biweekly visit, team capacity and conversion rates are labeled example assumptions.
// Left out as unverifiable: any cleaning-specific missed-call rate from a named study (vendor pages claiming 30%, 67%
// or 74% gave no source), Thumbtack/Angi/HomeAdvisor/Care.com move-out averages (pages blocked or empty), any recurring
// client retention or lifetime figure (none found with a source), any holiday demand percentage (sources give none),
// a cleaning franchise's video-appeal help page (login wall). TableTurnerr facts from OWNER-FACTS.md only; prices only
// via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Cleaning sources (read 2026-12-02)
const HCP_PRICES = (t = "Housecall Pro's 2026 house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const HCP_MISSED = (t = "Housecall Pro, citing Invoca") => A("https://www.housecallpro.com/resources/missed-calls/", t);
const KGM = (t = "one Chicago cleaning company") => A("https://karensgreenmaids.com/blog/moveout-cleaning-scheduling-hacksavoid-peakseason-delays-additional-fees", t);
const SPEED = (t = "Speed Cleaning, a cleaning-supply seller") => A("https://speedcleaning.com/blogs/cleaning-tips/thanksgiving-rush-prepare-your-cleaning-business-for-the-holiday-season", t);
// General (from research/roofer-search-problems-2026-12-02.md)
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
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software? We import your client list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-cleaning-businesses",
    path: "/guides/missed-call-cost-for-cleaning-businesses",
    title: "Missed Calls for Cleaning Businesses: What Each One Costs",
    description: "What a missed call costs a cleaning business once you count the recurring clients it could have become, with a formula to run on your own numbers.",
    h1: "What a missed call costs a cleaning business (it's not the price of one clean)",
    lede: "A missed call costs a cleaning business the value of the client that caller could have become, times the odds they would have booked with you. One clean is a few hundred dollars at most, so a missed call looks cheap. A caller who would have turned into a biweekly client is worth thousands in the first year, and that is what the math has to count.",
    eyebrow: "Cleaning phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every cleaning call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> lost bookings = calls × share you miss × share who never come back × share who are new clients × your booking rate. Then split those lost bookings into one-time cleans and would-be regulars, and price the regulars at a year of visits, not one. With the example numbers below, a normal week of missed calls is worth about $1,600 in first-year revenue, and a holiday-rush week about $4,850. Most of that money is the recurring clients, not the one-off cleans.</p></div>

<p>You know the phone rings while you're cleaning. Your hands are in gloves, the vacuum is running, and the call goes to voicemail. Or your office person is on the line with a cleaner who's out sick at 7 a.m. while two new callers ring through. The question is whether those calls are worth paying to catch. Most "missed call statistics" online come from companies selling answering services, so this page gives you the formula and lets you use your own call log.</p>

<h2>How much does a missed call cost a cleaning business?</h2>
<p>Every input below is something you can look up in your phone records and your scheduling software:</p>
<ol>
<li><strong>Calls in the period.</strong> A week or a month, from your phone provider's call log.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. ${HCP_MISSED()}, puts home service businesses at about 27% of inbound calls missed. Check yours.</li>
<li><strong>Share who never come back.</strong> Some try again or leave a voicemail. Many just call the next cleaning company on Google, or book online with whoever has a form.</li>
<li><strong>Share who are new clients.</strong> Take out regulars rescheduling, cleaners calling in, vendors and spam. In cleaning, a lot of calls are existing clients.</li>
<li><strong>Your booking rate</strong> on new callers who reach you. Cleaning often books on the first call, because the price can be quoted as a range right then.</li>
<li><strong>What a booking is worth.</strong> This is the step most owners get wrong, so it gets its own section.</li>
</ol>

<h2>The number that matters: one clean or one client?</h2>
<p>${HCP_PRICES()} lists a standard one-time clean at $140 to $220, a move-in or move-out deep clean at $220 to $400, and a whole-home deep clean at $180 to $375, with a national average of $260 (an Angi figure). The same guide notes that recurring clients often get a lower rate per visit. A caller who becomes a regular is worth far more than any single clean:</p>
<table>
<thead><tr><th>What the caller wanted (example prices)</th><th>Visits in the first year</th><th>First-year revenue</th></tr></thead>
<tbody>
<tr><td>One-time standard clean at $200</td><td>1</td><td>$200</td></tr>
<tr><td>Move-out deep clean at $300</td><td>1</td><td>$300</td></tr>
<tr><td>Monthly client at $175 a visit</td><td>12</td><td>$2,100</td></tr>
<tr><td>Biweekly client at $150 a visit</td><td>26</td><td>$3,900</td></tr>
<tr><td>Weekly client at $130 a visit</td><td>52</td><td>$6,760</td></tr>
</tbody>
</table>
<p>Those assume the client stays the full year. Pull your own numbers from Jobber, Housecall Pro or whatever you schedule in: what share of new clients went recurring last year, and how long they stayed.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 30 calls a week.<br>
30 calls × 25% missed = 7.5 missed calls<br>
7.5 × 50% who never come back = 3.75 lost callers<br>
3.75 × 60% who are new clients = 2.25 lost leads<br>
2.25 × 50% booking rate = 1.125 lost bookings<br>
Two-thirds one-time: 0.75 × $200 = $150<br>
One-third would-be biweekly regulars: 0.375 × $3,900 = $1,462.50<br>
Total: <strong>about $1,600 a week</strong> in first-year revenue, or about $6,450 over a four-week month.</p></div>
<p>If you only count the $200 clean, the same week looks like $225 and you'd never fix it. Count the regulars and it's one of the most expensive leaks in the business. If your inputs look high, cut the ones you doubt and run it again.</p>

<h2>What about the holiday rush?</h2>
<p>From Thanksgiving to New Year's the call pattern changes: more people hosting, more deep cleans, more "can you come before Thursday?". ${SPEED()}, calls Thanksgiving one of the busiest times of the year for cleaning businesses, with more deep cleans and last-minute bookings. Here's the same formula with what really changes (all example numbers):</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Holiday week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>30</td><td>54</td><td>1.8x, the holiday example in our tools</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>Every team is booked solid; nobody is free to answer</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>65%</td><td>They have a date; they book whoever answers first</td></tr>
<tr><td>Share who are new clients</td><td>60%</td><td>70%</td><td>Hosts who don't usually hire a cleaner</td></tr>
<tr><td>Booking rate</td><td>50%</td><td>50%</td><td>Left the same to stay conservative</td></tr>
<tr><td>One-time price</td><td>$200</td><td>$260</td><td>More deep cleans (Angi's average, via Housecall Pro)</td></tr>
<tr><td>Share who'd go recurring</td><td>1 in 3</td><td>1 in 5</td><td>Holiday callers are more often one-time</td></tr>
<tr><td><strong>Lost first-year revenue</strong></td><td><strong>about $1,600</strong></td><td><strong>about $4,850</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Holiday week math:</strong> 54 × 40% = 21.6 missed. × 65% gone = 14.04. × 70% new = 9.83 lost leads. × 50% = 4.91 lost bookings. 80% one-time: 3.93 × $260 = $1,022. 20% regulars: 0.98 × $3,900 = $3,833. Total: <strong>about $4,850</strong>, three times a normal week.</p></div>
<p>The rush itself has its own plan in our ${A("/guides/cleaning-business-holiday-rush-playbook", "cleaning business holiday rush playbook")}. To run this with your numbers and a cleaning preset already filled in, use the ${A("/tools/missed-call-calculator?trade=cleaning-services", "missed call calculator for cleaning businesses")}.</p>

<h2>Why cleaning businesses miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is still cleaning.</strong> In a small company the owner is on a team three or four days a week. You can't answer with a mop in your hand in a client's home.</li>
<li><strong>Mornings are for your own team.</strong> The 7 a.m. window is when cleaners call in sick, keys go missing and routes get shuffled. New callers ring through while you're fixing tomorrow.</li>
<li><strong>Evenings and weekends.</strong> Many clients work days and call after dinner or on Sunday. Our ${A("/guides/after-hours-calls-for-cleaning-businesses", "guide to after-hours cleaning calls")} covers what to do with them.</li>
<li><strong>Price shoppers call three companies.</strong> Cleaning is easy to compare. The first one that answers with a price and an open slot usually gets it.</li>
</ul>
<p>Speed matters even when they leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Cleaning answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Regulars who know you'll call back</td><td>New callers hang up and call the next company</td></tr>
<tr><td>An office person or scheduler</td><td>Knows your clients, teams and routes. Hard to beat in a normal week.</td><td>One person, one line; mornings full of team problems; nights and weekends</td></tr>
<tr><td>Online booking form</td><td>People who already know what they want and like booking online</td><td>Callers with questions, odd jobs, move-outs on a deadline</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script</td><td>Often takes messages instead of quoting and booking; per-minute bills in busy weeks</td></tr>
<tr><td>Missed-call text-back</td><td>Catches hang-ups; many clients would rather text</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, quotes from your price sheet, books, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your prices and rules set up</td></tr>
</tbody>
</table>
<p>Prices are compared in our ${A("/guides/cleaning-business-answering-service-cost", "cleaning business answering service cost guide")}, and vendors in ${A("/guides/best-ai-answering-service-for-cleaning-businesses", "the best AI answering services for cleaning businesses")}. A setup that works for many small cleaning companies: you or your office answer first, AI picks up what you can't (second call, mid-clean, after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for cleaning businesses; call our demo line at {{DEMO}} and ask about a three-bedroom biweekly clean to hear how it handles a new caller. (The demo isn't loaded with your prices; yours would quote from your own sheet.)</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, hit voicemail or lasted under 10 seconds.</li>
<li>Look at last year's week before Thanksgiving separately. That's your rush number.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they found a cleaner. That's your "never came back" rate.</li>
<li>From your scheduling software, work out what share of new clients went recurring and the average visit price.</li>
<li>Put it all in the formula. Then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For cleaning businesses we set up AI answering that takes several calls at once, quotes from your price sheet, books, and texts you a summary, plus ${A("/marketing/cleaning-services/missed-call-text-back", "missed-call text-back for cleaning businesses")} for clients who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a cleaning business?", "Multiply calls by the share you miss, the share who never call back, the share who are new clients and your booking rate. Then price one-time bookings at one clean and would-be regulars at a year of visits. With example numbers (30 calls a week, 25% missed, half never return, 60% new, 50% booked, a third going biweekly at $150 a visit) that's about $1,600 a week in first-year revenue."],
      ["Why count recurring clients and not just one clean?", "Because that's where the money is. A one-time clean might be $200. A biweekly client at $150 a visit is $3,900 over 26 visits if they stay a year. If you only count the first clean, missed calls look cheap and never get fixed."],
      ["How many calls do cleaning businesses miss?", "Housecall Pro, citing Invoca, puts home service businesses at about 27% of inbound calls missed. Cleaning-specific figures online come from vendors without sources. Check your own phone provider's call log, including the week before Thanksgiving."],
      ["Does an online booking form replace answering the phone?", "For some clients, yes: people who know what they want and like booking online. Callers with questions, odd jobs or a move-out deadline still want a person or a quick answer. Most cleaning companies need both."],
      ["Is an answering service worth it for a cleaning business?", "Usually, if one extra recurring client a month covers it. Live services often take messages rather than quoting and booking. AI answering can quote from your price sheet and book. Missed-call text-back is the cheapest safety net. Run the math with your numbers first."],
      ["What prices should I use in the math?", "Your own average visit price and your own recurring share. For reference, Housecall Pro's 2026 guide lists standard one-time cleans at $140 to $220 and move-in or move-out deep cleans at $220 to $400."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-cleaning-businesses",
    path: "/guides/after-hours-calls-for-cleaning-businesses",
    title: "After-Hours Calls for Cleaning Businesses: Booking Rules",
    description: "Evening and weekend calls to a cleaning business are booking requests, not emergencies. Rules for what to quote, book, flag and leave until morning.",
    h1: "After-hours calls for cleaning businesses: who answers at 9 p.m. on a Sunday",
    lede: "Almost no after-hours call to a cleaning company is an emergency, and almost all of them are money: people who can only call after work, move-outs with a key-handover date, regulars rescheduling. The fix is a few written rules: quote from your price sheet, book or hold a slot, flag tight deadlines, and send you one summary text in the morning. Nobody needs to wake up.",
    eyebrow: "Cleaning phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI books a Sunday-night cleaning call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down four rules. (1) New booking requests: answer, quote a range from your price sheet, book or hold a slot, text a confirmation. (2) Move-outs and "this week" requests: book the earliest open slot and flag it at the top of your morning text. (3) Regulars rescheduling or with a question: take it, confirm in the morning. (4) Only a problem with a job happening right now, or tomorrow's first job, ever reaches your phone at night. Voicemail can't follow those rules. An online form covers part of rule 1. AI answering can follow all four.</p></div>

<p>If your Monday starts with eight voicemails, and two of them are from people who already booked someone else on Sunday night, this page is for you. Unlike a plumber, you don't need anyone on call for floods. What you need is for evening callers to get a price and a time while they're still sitting on the couch deciding.</p>

<h2>How many cleaning calls come after hours?</h2>
<p>Look at your own call log: count calls after 6 p.m. and on weekends over the last three months. For cleaning, those are often your best callers, people with jobs and homes big enough to need help, calling when the kids are in bed. Move-out calls bunch up too: ${KGM()} says its phones are busiest from May to September, especially around the 30th and the 1st of the month, when leases end.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 6 of your 30 weekly calls come after hours and go to voicemail.<br>
6 calls × 50% who book someone else before you call back = 3 lost callers<br>
3 × 60% who are new clients = 1.8 lost leads<br>
1.8 × 50% booking rate = 0.9 lost bookings<br>
Two-thirds one-time: 0.6 × $200 = $120<br>
One-third would-be biweekly regulars: 0.3 × $3,900 (26 visits at $150) = $1,170<br>
Total: <strong>about $1,290 a week</strong> in first-year revenue going to whoever answered.</p></div>
<p>The full formula, including the holiday rush, is in our guide to ${A("/guides/missed-call-cost-for-cleaning-businesses", "what a missed call costs a cleaning business")}.</p>

<h2>Which after-hours cleaning calls need a person tonight?</h2>
<p>Very few. Here's a starting rule set. Change it to fit, then write it down so whoever or whatever answers follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>"How much for a regular clean?" or "Do you have anything next week?"</td><td>Asked the home size and type of clean, quoted a range, booked or slot held</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Move-out: "I hand the keys back Friday"</td><td>Earliest open slot booked; if none, put on a waitlist with an honest answer</td><td>Nobody</td><td>Morning text, flagged at the top</td></tr>
<tr><td>Holiday deep clean before guests arrive</td><td>Booked into an open slot or waitlisted with a date</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Regular client rescheduling or skipping a visit</td><td>Request taken, confirmation promised by a set time</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Complaint about today's clean</td><td>Apology, details taken, callback time promised</td><td>Nobody</td><td>Morning text, flagged</td></tr>
<tr><td>Tomorrow's first client: lockbox code doesn't work, alarm, dog will be loose</td><td>Details taken and passed on</td><td>Owner or team lead, by text, before the team leaves</td><td>Text right away</td></tr>
<tr><td>A team is at a job right now and something went wrong</td><td>Forwarded</td><td>Owner</td><td>Live call plus text</td></tr>
</tbody>
</table>

<h2>Can you quote a cleaning price on the phone?</h2>
<p>Unlike most trades, yes, usually as a range. Cleaning prices follow the home: ${HCP_PRICES()} lists Angi's figures of $100 to $150 for a standard clean of a two-bedroom home and $130 to $200 for three bedrooms, with deep cleans higher. Your price sheet probably works the same way: bedrooms, bathrooms, type of clean, pets, how long since it was last cleaned.</p>
<p>So the after-hours answer can give a real range ("a three-bedroom, two-bath biweekly clean usually runs $X to $Y with us") and set the exact price after a walkthrough, photos or the first visit. What it shouldn't do is invent a price that isn't on your sheet, promise a slot that isn't open, or agree to things you don't do, like carpet shampooing or biohazard cleanup.</p>

<h2>What should the caller hear?</h2>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Are you looking for a regular cleaning, a one-time deep clean, or a move-out clean?"</li>
<li><strong>Size and details:</strong> "How many bedrooms and bathrooms? Any pets? When was it last professionally cleaned?"</li>
<li><strong>Price and time:</strong> "For that, our biweekly clean is usually between $X and $Y. I have Tuesday morning or Thursday afternoon next week. Which works better?"</li>
<li><strong>Move-out:</strong> "When do you hand back the keys? Will the home be empty?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time, and [owner] will confirm the exact price."</li>
</ul>

<h2>What should get texted to the owner?</h2>
<div class="callout"><p><strong>Example summary text:</strong> New call Sun 9:12 p.m. Jen, 88 Birch Ln. 3 bed, 2 bath, one dog. Wants biweekly, first visit a deep clean. Quoted our 3-bed range. Booked Tue 9 a.m. for the first clean. Found us on Google Maps. Callback (555) 010-0177.</p></div>
<p>One text per caller, readable in 20 seconds, with move-outs and complaints at the top.</p>

<h2>Voicemail vs booking form vs answering service vs AI: which fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Quotes a price?</th><th>Books a slot?</th><th>Handles a busy Sunday?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers don't leave a message</td></tr>
<tr><td>Online booking form</td><td>Yes, if it has pricing</td><td>Yes</td><td>Yes</td><td>Only for people who choose the form; callers with questions still call</td></tr>
<tr><td>Live answering service</td><td>If you give them a script</td><td>Often takes a message</td><td>Can queue callers</td><td>Per-minute cost, message-taking</td></tr>
<tr><td>Missed-call text-back</td><td>A texting AI can</td><td>A texting AI can try</td><td>Yes</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, from your price sheet</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many cleaning companies the answer is a mix: the booking form for people who like forms, AI answering for callers, and text-back for anyone who hangs up. Some clients, often older ones, won't talk to an AI but will text happily; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")}. A good live answering service is a fair choice too if your clients expect a human voice; prices are in our ${A("/guides/cleaning-business-answering-service-cost", "cleaning business answering service cost guide")}.</p>
<p>And when an evening caller got a price but didn't book, that's a quote to follow up, not a lost cause: our ${A("/guides/cleaning-quote-follow-up", "cleaning quote follow-up guide")} has the texts.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules and your price ranges down.</li>
<li>Call your own line three times after hours: as a move-out with a Friday key handover, as a biweekly price shopper, and as a regular rescheduling.</li>
<li>Check what happened: right range quoted? Slot booked? Move-out flagged? Readable summary?</li>
<li>Have a friend call too. They'll ask things you didn't think of, like "do you bring your own supplies?"</li>
</ol>
<p>You can try ours right now: call our AI receptionist demo line at {{DEMO}}, ask for a move-out clean this Friday, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/cleaning-services/ai-answering-service", "AI answering for cleaning businesses")} with your price ranges and rules: it answers 24/7, takes several calls at once, quotes from your sheet, books, and texts you a summary, flagging move-outs and complaints. Missed-call text-back with a texting AI covers clients who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Do cleaning businesses need someone on call at night?", "Rarely. Almost no after-hours cleaning call is an emergency. The exceptions are problems with a job happening right now or with tomorrow's first job, like a lockbox code that doesn't work. Everything else can be answered, quoted, booked and summarized in a morning text."],
      ["Should an after-hours line quote cleaning prices?", "A range from your own price sheet, yes: by bedrooms, bathrooms and type of clean. Confirm the exact price after a walkthrough, photos or the first visit. Never quote prices that aren't on your sheet or promise services you don't offer."],
      ["How should I handle last-minute move-out calls at night?", "Ask when the keys go back and whether the home will be empty, book the earliest open slot, and flag it at the top of your morning text. If you have nothing open in time, say so honestly and offer the waitlist."],
      ["When do cleaning businesses get the most after-hours calls?", "Check your own call log for calls after 6 p.m. and on weekends. Many clients work days and call in the evening. One Chicago cleaning company says move-out calls peak May to September, especially around the end and start of each month."],
      ["Is an online booking form enough after hours?", "It catches people who like forms and already know what they want. Callers with questions, move-out deadlines or special requests still call, so pair the form with answering or a missed-call text-back."],
      ["Is an AI receptionist good for after-hours cleaning calls?", "It can be, because it answers several calls at once, quotes from your price sheet, books into your calendar and texts you a summary. Some callers don't want to talk to an AI, so add missed-call text-back. Test it with your own fake calls first."],
    ],
  },

  // ---------------------------------------------------------------- 3. Holiday rush playbook
  {
    slug: "cleaning-business-holiday-rush-playbook",
    path: "/guides/cleaning-business-holiday-rush-playbook",
    title: "Cleaning Business Holiday Rush Playbook: Thanksgiving to NYE",
    description: "A holiday rush plan for cleaning businesses: protect recurring clients, fill open slots, answer every call, and turn December one-timers into regulars.",
    h1: "Cleaning business holiday rush playbook: Thanksgiving to New Year's without losing your regulars",
    lede: "In the holiday rush, a cleaning business wins by protecting its recurring clients first, filling the open slots that are left with the best one-time jobs, answering every call with a price and a date, and turning December's one-time clients into regulars in January. Here's the plan, with the slot math, a week-by-week checklist and the follow-up that makes the rush pay all year.",
    eyebrow: "Cleaning busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones holiday-ready before the rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> in October, count your open slots and offer regulars an add-on holiday clean first. From early November, answer every call with a price, a date or a waitlist spot, never a "we'll call you back". The week before Thanksgiving and the two weeks before Christmas, book by area to fit more homes in a day and keep a waitlist. In January, follow up with every one-time holiday client about regular service and ask every one of them for a Google review. The rush lasts six weeks; the regulars you win from it pay all year.</p></div>

<p>You know how it goes: by mid-November every slot is gone, your regulars want an extra deep clean, new callers want "anything before Thursday", and one cleaner calls in sick the Tuesday before Thanksgiving. ${SPEED()}, calls Thanksgiving one of the busiest times of the year for cleaning businesses, with more deep cleans and last-minute bookings. This page is a plan you can print, built around the parts most owners lose: the schedule math, the phones and the January follow-up.</p>

<h2>How busy does the holiday rush get for a cleaning business?</h2>
<p>Look at your own numbers from last year: calls and booking requests in the two weeks before Thanksgiving and the two weeks before Christmas, compared with a normal October week. Our tools use 1.8 times normal call volume as a holiday example. The real limit usually isn't calls; it's slots.</p>
<div class="callout"><p><strong>Slots (example numbers):</strong> 3 teams × 2 homes a day × 5 days = 30 cleans a week. Your regulars fill 22 of them, so 8 slots a week are open. Over the two weeks before Thanksgiving that's 16 open slots.<br><br>
<strong>Demand (example numbers):</strong> 30 one-time requests in those two weeks: regulars wanting an extra deep clean, plus new hosts.<br><br>
<strong>The gap:</strong> 30 requests − 16 slots = 14 jobs you can't fit. Add two Saturdays with all 3 teams (3 × 2 × 2 = 12 more slots) and you're 2 short. Those go on a waitlist or into the first week of December.</p></div>
<p>That math is why the plan below starts in October. Every slot you fill early with a known client is one you don't have to fight for in the last week.</p>

<h2>The holiday rush checklist</h2>
<table>
<thead><tr><th>When</th><th>Schedule</th><th>Phones and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Early October</td><td>Count open slots for each holiday week. Decide on Saturdays and extra hours with your team now, not in November.</td><td>Text regulars: "Want an extra deep clean before Thanksgiving or Christmas? Slots go first to regular clients until [date]."</td><td>Check your Google profile: hours, services, service area, recent photos.</td></tr>
<tr><td>Early November</td><td>Lock in regulars' add-ons. Open the rest to new clients.</td><td>Make sure every call gets answered: office first, then AI or a service, and text-back for hang-ups.</td><td>Post on your profile: "Booking holiday deep cleans through [date]. Call or text [number]."</td></tr>
<tr><td>Week before Thanksgiving</td><td>Group jobs by area so each team fits more homes. Have a plan for a sick cleaner.</td><td>Answer with a price, a date or a waitlist spot. Text confirmations and day-before reminders.</td><td>Reply to every new review.</td></tr>
<tr><td>December 1 to 24</td><td>Same as above. Watch end-of-month move-outs on top of holiday cleans.</td><td>Keep the waitlist moving: text people when a slot opens.</td><td>A second post with your last open dates.</td></tr>
<tr><td>January</td><td>Fill the post-holiday quiet with the clients you just won.</td><td>Text every one-time holiday client an offer for regular service.</td><td>Ask every holiday client for a Google review.</td></tr>
</tbody>
</table>

<h2>Regulars first: protect the base</h2>
<p>Your recurring clients are the business. If a regular can't get their usual visit in December because you gave it to a one-time host, you might lose $3,900 a year (a biweekly client at an example $150 a visit) to win a $260 deep clean (Angi's national average, per ${HCP_PRICES()}). So:</p>
<ul>
<li><strong>Never bump a regular</strong> for a one-time job. Move their day only with their OK.</li>
<li><strong>Offer regulars the add-on first.</strong> It fills slots early with people you already know, in homes where you already know how long a clean takes.</li>
<li><strong>Give a date by which regulars must book</strong>, then open the rest of the calendar. It's fair, and it stops the last-week scramble.</li>
</ul>

<h2>Phones: answer everything, book on the call</h2>
<p>A message pad is the biggest leak in a rush week. A host who wants a clean before Thursday calls three companies and books the first one that gives a price and a time. Whoever picks up, person or AI, should end every call with a booked slot, a waitlist spot with a realistic date, or an honest "we're full, here's when we're not".</p>
<p>The setup that works for most small cleaning companies: the office answers first, AI answering or a service takes the second call and anything after hours, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for cleaning businesses. Before the rush, run your numbers through the ${A("/tools/missed-call-calculator?trade=cleaning-services", "missed call calculator for cleaning businesses")} to see what one holiday week of missed calls could cost. With example numbers it's about $4,850 in first-year revenue, three times a normal week; the math is in our guide to ${A("/guides/missed-call-cost-for-cleaning-businesses", "what a missed call costs a cleaning business")}. Evening calls have their own rules in our ${A("/guides/after-hours-calls-for-cleaning-businesses", "after-hours cleaning calls guide")}.</p>

<h2>Move-outs in the middle of the holidays</h2>
<p>Leases don't stop for Christmas. ${KGM()} says its move-out phones ring hardest around the 30th and 1st of each month, and its long-time clients book move-outs two to three weeks before the lease ends. In December that end-of-month rush lands right on top of the holiday cleans. Two things help:</p>
<ul>
<li><strong>Hold one or two slots</strong> near the end of the month for move-outs, which usually come with a hard deadline and a deposit on the line for the tenant.</li>
<li><strong>Ask the key-handover date on the call</strong> and book against that date, not "sometime next week".</li>
</ul>

<h2>Pricing in the rush</h2>
<p>You don't have to discount in December. If anything, the question is whether last-minute bookings carry a rush fee. Some companies charge one; others, like the Chicago company above, advertise that they don't. Either can work. What doesn't work is surprising people: put the rule on your price sheet and say it on the call.</p>

<h2>January: turn holiday one-timers into regulars</h2>
<div class="callout"><p><strong>Worked example (example numbers):</strong> 25 one-time holiday clients. You text each one in early January with an offer for regular service. If 20% say yes and go biweekly: 25 × 20% = 5 new regulars × $3,900 a year = <strong>$19,500 in first-year revenue</strong> from one round of texts.</p></div>
<p>Send the text within the first two weeks of January, while the holiday clean is fresh. Mention what you already know ("same three-bedroom, same team") so saying yes is easy. If they don't answer, one more text a week later is fine; more than that gets annoying. Our ${A("/guides/cleaning-quote-follow-up", "cleaning quote follow-up guide")} has wording, and the ${A("/guides/cleaning-slow-season-marketing", "cleaning slow season guide")} covers filling the quiet weeks after New Year's.</p>

<h2>Your Google profile and reviews during the rush</h2>
<ul>
<li><strong>Do</strong> post short updates (open dates, how to book) and add real photos of your team and finished work. Our ${A("/guides/google-business-profile-for-cleaning-businesses", "Google Business Profile guide for cleaning businesses")} covers the setup.</li>
<li><strong>Do</strong> keep your hours right, including any holiday closures.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of the rush. Edits like that can trigger re-verification at the worst time.</li>
</ul>
<p>Every holiday clean is a review you can ask for. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every client the same way, by text, the day after the clean, with a direct link to your Google review page. No discounts for reviews and no skipping unhappy clients: both break Google's rules. More in ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "how to get more Google reviews for a cleaning business")}.</p>

<h2>Where we fit</h2>
<p>${WHO} For cleaning businesses we set up the rush-week side: AI answering that takes several calls at once and books, missed-call text-back, follow-up texts for one-time clients, Google review requests after every clean and Google Business Profile management. The CRM is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is the holiday rush for cleaning businesses?", "Roughly from early November to Christmas, peaking the week before Thanksgiving and the two weeks before Christmas, with end-of-month move-outs on top. Check last year's calls and bookings for your own dates."],
      ["How do I fit more holiday cleans into my schedule?", "Count your open slots in October: teams × homes a day × days, minus your regulars. Offer regulars add-ons first, decide on Saturdays early, group jobs by area, and keep a waitlist with realistic dates for the rest."],
      ["Should I bump regular clients for one-time holiday jobs?", "No. A biweekly regular can be worth thousands a year; a one-time deep clean is a few hundred dollars. Move a regular's day only with their OK, and offer them holiday add-ons before opening slots to new clients."],
      ["Should a cleaning business charge more during the holidays?", "That's your call. Some charge a rush fee for last-minute bookings; others advertise that they don't. Either works if it's on your price sheet and said on the call, so nobody is surprised."],
      ["How do I turn holiday one-time clients into regulars?", "Text each one in the first two weeks of January with an offer for regular service, mentioning their home and team. One follow-up a week later is fine. Ask every one of them for a Google review too."],
      ["What should I post on Google during the holiday rush?", "Short updates with your open dates and how to book, plus real photos of your team and work. Keep holiday hours accurate. Avoid changing your business name, address or category during the rush."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-cleaning-business",
    path: "/guides/google-business-profile-suspended-cleaning-business",
    title: "Cleaning Business Google Profile Suspended? How to Fix It",
    description: "Why cleaning businesses' Google profiles get suspended or stuck unverified: home addresses, keyword names, extra listings, video fails. Fix it and appeal.",
    h1: "Cleaning business Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Cleaning business profiles usually get suspended for a home address shown publicly, a name stuffed with keywords like \"Move Out Cleaning Austin\", extra listings for commercial cleaning or each city, or a mailbox or virtual office address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (address, name, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your supplies and equipment, and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my cleaning business's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. Most cleaning businesses are run from home and go to the client, which makes them service-area businesses. These are the rules in ${G_GUIDE()} that cleaning profiles break most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing on a business clients never visit</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Clear the address from public view and set service areas instead.</td></tr>
<tr><td>"Sparkle Maids - House Cleaning, Deep Cleaning &amp; Move Out Cleaning Austin"</td><td>Unnecessary information isn't permitted in the name, including marketing taglines and service or location details.</td><td>Use only the name on your registration, car, uniforms and invoices: "Sparkle Maids".</td></tr>
<tr><td>Separate listings for house cleaning, commercial cleaning and Airbnb turnovers, or one per city</td><td>"There should only be one profile per business." Departments get their own page only when they operate as distinct public-facing entities.</td><td>Keep one profile. Add the other work as services and the other cities as service areas.</td></tr>
<tr><td>A UPS Store box, P.O. box or virtual office to look like a "real office"</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a virtual office isn't eligible. A co-working office needs clear signage.</td><td>Use the address you really run the business from, usually home, and hide it.</td></tr>
<tr><td>A booking-platform or call-center number</td><td>The number "must be under the direct control of the business," and Google prefers a local number over a central call center line.</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A franchise brand name you don't own the rights to</td><td>Only authorized, fully dedicated franchisees "may use the underlying brand name."</td><td>Use the brand only if you're an authorized franchisee; otherwise your own name.</td></tr>
<tr><td>A service area covering the whole state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns your teams really drive to.</td></tr>
</tbody>
</table>

<h2>Why cleaning profiles trip these rules so often</h2>
<p>Cleaning is easy to start from a kitchen table, so many profiles are made fast: a home address left visible, a name written for Google instead of the one on the paperwork, a second listing "for commercial" added later, a mailbox address to look bigger. None of that means you're doing anything shady, but each one matches a pattern Google's rules are written against. Lead sellers and fake listings exist in home services, and a real cleaning company with a messy profile can look like them from the outside.</p>
<p>The fix is to look exactly like what you are: one business, one real base (hidden if clients don't visit), one local phone, the real name, and the towns and services listed as service areas and services. Don't copy a competitor with a keyword name. If their name breaks the rules, that's their risk, not your strategy.</p>

<h2>How to fix a suspended cleaning profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra listings for commercial cleaning or other cities. Swap any platform or forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills (electricity, phone, water, internet). The name and address should match the profile. Google doesn't list them, but a business insurance certificate or a client invoice in your business name may help as extra evidence.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a residential cleaning company run from the owner's home in Round Rock, serving Austin-area homes. We removed 'Move Out Cleaning Austin' from the name to match our registration, hid our home address, and deleted a second listing we made for commercial cleaning. Attached: LLC registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}. Running it from home is allowed; see ${A("/guides/google-business-profile-home-based-business", "Google Business Profile for a home-based business")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a cleaning company's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many home-based businesses get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools and equipment you use. For a cleaning company: commercial vacuums, caddies of supplies, mop buckets, a stocked supply shelf or closet.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill. A car with your logo or magnets helps a lot here.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces. That includes clients and your cleaners. We'd also skip filming inside a client's home.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait, or the code won't work.</p>

<h2>What does every month offline cost a cleaning business?</h2>
<div class="callout"><p><strong>Example (example numbers, swap in yours):</strong> say your profile brought 15 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are new clients and half of those book, that's 4.5 new clients a month. If two-thirds are one-time cleans at $200 and one-third go biweekly at $150 a visit ($3,900 over 26 visits): 3 × $200 + 1.5 × $3,900 = $600 + $5,850 = <strong>$6,450 in first-year revenue</strong> for each month offline.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and ask regulars for referrals. The ${A("/guides/cleaning-marketing-budget", "cleaning marketing budget guide")} covers what to spend elsewhere in the meantime.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your ads.</strong> If your documents say "Sparkle Maids LLC", the profile should say "Sparkle Maids".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a cleaning company faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/cleaning-services/google-business-profile", "Google Business Profile management for cleaning businesses")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner.</p>
`,
    faq: [
      ["Why was my cleaning business's Google Business Profile suspended?", "Common causes for cleaning companies are a home address shown publicly, extra words in the name like services or cities, separate listings for commercial cleaning or other cities, a P.O. box or virtual office address, or a phone number that rings a booking platform or call center. The appeals tool shows the reason Google gave."],
      ["Can I run a cleaning business from home and still have a Google profile?", "Yes. Set it up as a service-area business, use your home address for verification, hide it from the public, and list the towns you serve. Google says a service-area business should hide its address from customers."],
      ["Can I have separate Google listings for house cleaning and commercial cleaning?", "Usually not. Google says there should be one profile per business; departments get their own page only when they operate as distinct public-facing entities. List commercial cleaning as a service on your one profile."],
      ["What should a cleaning business show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your base (your neighborhood is fine if you work from home), your vacuums and supplies, and proof you run the business, such as unlocking a branded car or showing an invoice. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my cleaning business's profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
