// Pest control "blueprint" guides, batch A: phones, the spring swarm rush and the Google profile (added 2026-12-02).
// Copied from the roofing families in roofing-a.mjs (missed-call cost, after-hours calls, storm playbook) and
// roofing-d.mjs (GBP suspended), rewritten for pest control: the busy spell is spring swarm season (termite swarmers,
// ants) running into summer stinging-insect calls, the after-hours call is a wasp nest by the door, a rodent in the
// kitchen or bed bugs found at midnight, and the money is less the $250 first visit than the recurring plan a new caller
// might stay on for years. Sibling pages are linked, not repeated: pest-control-answering-service-cost (answering
// prices), best-ai-answering-service-for-pest-control (vendor picks), google-business-profile-for-pest-control (setup),
// google-business-profile-suspended-service-area and /blog/google-business-profile-suspended (general walk-throughs),
// plus this trade's sibling blueprint guides in pest-control-b.mjs and pest-control-c.mjs.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-pest-control-companies: missed calls pest control, pest control missed call cost,
//    exterminator missing calls, pest control calls going to voicemail. Intent: an owner suspects the phone leaks new
//    customers and wants a dollar figure, counting recurring plans, before paying for answering.
// 2. after-hours-calls-for-pest-control-companies: after hours pest control calls, emergency exterminator calls at night,
//    wasp nest emergency call, pest control after hours answering service. Intent: an owner tired of morning voicemails
//    wants rules for which night and weekend calls get forwarded and what happens to the rest.
// 3. pest-control-spring-rush-playbook: pest control busy season, termite swarm season calls, how to handle spring pest
//    calls, pest control spring marketing. Intent: an owner wants a plan for swarm season so the phones, the routes and
//    the follow-up hold up, and one-time spring callers turn into recurring customers.
// 4. google-business-profile-suspended-pest-control-company: google business profile suspended pest control, exterminator
//    google listing suspended, pest control company not verified on google. Intent: a pest control owner's profile
//    vanished or is stuck unverified, often right before spring; why and how to get it back.
//
// Sources read 2026-12-02: PestWorld / NPMA "Termite Season Starts Off With Swarms" (WebFetch; subterranean swarm season
// late February/early March through June; NPMA: $5 billion in US property damage a year; homeowners insurance doesn't
// cover wood-boring insect damage); Pest Management Professional, "What 100 PMPs told me about their phones" by Tamara
// Ashworth, founder of FlowSystem AI, June 18, 2026 (WebFetch; qualitative only: calls bunch up at dispatch windows,
// lunch, weather spikes and after weekends; after-hours inquiries are often high intent; recommends a one-week phone
// audit). Fact-check 2026-12-02: PestWorld, PMP and Google pages re-fetched and confirmed; HomeAdvisor, This Old House
// and HomeGuide cost pages returned HTTP 403 and aren't in the research file, so their price figures were cut. General figures from
// research/roofer-search-problems-2026-12-02.md with their links: HBR speed-to-lead (2011), BrightLocal 2026 (97% read
// reviews). Google Business Profile guidelines, suspension, appeals, verification and video pages reused from
// roofing-d.mjs (read 2026-12-01/02), with statements kept as worded there.
// Example inputs come from app/lib/trade-presets.ts (pest-control: $250 ticket, 40 calls a week, 50% close, spring
// swarm season 2x) and are labeled as examples; the recurring-plan inputs (40% go on a plan, $125 a quarterly visit,
// 2 years) are labeled example assumptions. Left out as unverifiable: Local Services Ads cost per lead for pest control
// (search limit reached before a source was read; covered by the sibling LSA guide), any pest-control share of
// after-hours calls (only an unsourced vendor figure was found), any termite treatment price, any claim that Google
// treats pest control differently from other service-area businesses. TableTurnerr facts from OWNER-FACTS.md only;
// prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Pest control sources (2026-12-02)
const PESTWORLD = (t = "PestWorld, the National Pest Management Association's site") => A("https://www.pestworld.org/news-hub/pest-articles/termite-season-starts-off-with-swarms/", t);
const PMP = (t = "a June 2026 Pest Management Professional column") => A("https://www.mypmp.net/what-100-pmps-told-me-about-their-phones/", t);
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
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan and other software through Zapier or Make. No software? We import your customer list.`;
const CALC = "/tools/missed-call-calculator?trade=pest-control";

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-pest-control-companies",
    path: "/guides/missed-call-cost-for-pest-control-companies",
    title: "Missed Calls in Pest Control: The Real Cost of Each One",
    description: "What a missed call costs a pest control company once you count the recurring plan that caller might have signed, with a formula for your own call log.",
    h1: "What a missed call costs a pest control company (once you count the recurring plan)",
    lede: "A missed call costs a pest control company more than the first visit it looks like, because some of those callers would have stayed on a quarterly plan for years. With the example numbers below, a normal week of missed calls is worth about $975 and a spring swarm week about $4,700. Run the formula with your own call log to get your real number.",
    eyebrow: "Pest control phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every pest call answered, even mid-route?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × what a new customer is worth. In pest control, "what a new customer is worth" is the first visit plus the recurring plan some of them sign. With the example numbers below, that's about $975 a week in a normal week and about $4,700 in a spring swarm week. Swap in your own numbers; the point is that a missed pest call is rarely just one $250 visit.</p></div>

<p>You know your phone rings while your techs are in a crawlspace, your office person is rerouting the afternoon, and you're on another call. The question is whether those missed calls cost enough to fix. Most missed-call statistics online come from companies that sell answering services, so this page gives you the formula and lets your own call log answer it.</p>

<h2>How much does a missed call cost a pest control company?</h2>
<p>Here's the formula. Every input comes from your phone records and your customer list:</p>
<ol>
<li><strong>Calls in the period.</strong> A week, a month, or your busiest spring week. Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted a few seconds.</li>
<li><strong>Share who never come back.</strong> Someone with wasps over the back door or ants across the counter usually calls the next company on Google instead of waiting.</li>
<li><strong>Share who are new customers.</strong> Take out existing customers asking about their next service, vendors, sales pitches and spam.</li>
<li><strong>Your close rate</strong> on new callers who reach you: how many book a first service?</li>
<li><strong>Your first-visit value.</strong> What a typical first treatment brings in.</li>
<li><strong>Your recurring add-on.</strong> The share of new customers who go on a plan, times what that plan brings in over the time they usually stay.</li>
</ol>
<p>Use your own prices, not a national average. A general pest visit, a wasp nest removal and a whole-house bed bug treatment bring in very different amounts, so pull your real first-visit average from your software, and look separately at the bigger jobs (bed bugs, termites) if they make up a real share of your calls.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 40 calls a week.<br>
40 calls × 25% missed = 10 missed calls<br>
10 × 50% who never come back = 5 lost callers<br>
5 × 60% who are real new customers = 3 lost leads<br>
3 × 50% close rate = 1.5 lost new customers<br>
1.5 × $250 first visit = $375 a week if you only count the first visit.<br>
Counting the plan (below), each new customer is worth about $650, so 1.5 × $650 = <strong>about $975 a week</strong>, or roughly $3,900 over a four-week month.</p></div>
<p>If those inputs look high, lower the ones you doubt and run it again. Even cut in half, most companies find they lose at least one new customer a week to the phone.</p>

<h2>Why the recurring plan changes the math</h2>
<p>In a one-and-done trade, a missed call loses one job. A pest control company that misses a call can lose a customer who would have paid every quarter for years. Here is how to put a number on that:</p>
<div class="callout"><p><strong>Value of a new customer (example assumptions):</strong> first visit $250 + (40% who go on a quarterly plan × $125 a visit × 8 visits over 2 years) = $250 + (40% × $1,000) = $250 + $400 = <strong>$650</strong>.</p></div>
<table>
<thead><tr><th>Kind of caller (example numbers)</th><th>First visit</th><th>Later revenue</th><th>What the missed call really cost</th></tr></thead>
<tbody>
<tr><td>One-time ant or wasp call, never comes back</td><td>$250</td><td>$0</td><td>$250</td></tr>
<tr><td>Signs a quarterly plan and stays 2 years</td><td>$250</td><td>$1,000</td><td>$1,250</td></tr>
<tr><td>Blended, if 40% sign a plan</td><td>$250</td><td>$400</td><td>$650</td></tr>
<tr><td>Whole-house bed bug job</td><td>Your bed bug price</td><td>Any follow-up visits</td><td>Your bed bug price plus follow-ups</td></tr>
</tbody>
</table>
<p>Use your own plan price and how long your customers really stay. Your software can tell you: pull the customers who started two or three years ago and see how many are still on a plan.</p>

<h2>Why a spring swarm week costs about 5x more</h2>
<p>According to ${PESTWORLD()}, termite season for most subterranean species traditionally starts in late February to early March and lasts through June, when warmer weather arrives. Ants show up in kitchens at the same time, and stinging-insect calls build into summer. Here's the same formula for a week when calls double, changing only what really changes:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring swarm week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>40</td><td>80</td><td>Swarmers and ants send whole neighborhoods to the phone</td></tr>
<tr><td>Share missed</td><td>25%</td><td>40%</td><td>The same office and techs, twice the calls</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>65%</td><td>Someone with winged bugs in the bathroom wants an answer today</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>70%</td><td>Spring callers are mostly people who have never called you</td></tr>
<tr><td>Close rate</td><td>50%</td><td>50%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Value of a new customer</td><td>$650</td><td>$650</td><td>Left the same; termite work would push it higher</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $975</strong></td><td><strong>about $4,700</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Swarm week math:</strong> 80 calls × 40% missed = 32. 32 × 65% gone = 20.8. 20.8 × 70% new = 14.56 lost leads. 14.56 × 50% close = 7.28 lost customers. 7.28 × $650 = <strong>about $4,700</strong> from one week (about $1,800 if you count first visits only).</p></div>
<p>That's 2x the calls, 1.6x the miss rate, 1.3x the share who leave and about 1.17x the share who are new, which multiply to almost 5x a normal week. You lose the most on exactly the weeks you have the least time to answer. Want it done with a pest control preset already filled in? The ${A(CALC, "missed call calculator for pest control companies")} runs your numbers in a minute.</p>

<h2>Why pest control companies miss calls</h2>
<ul>
<li><strong>Techs are working, not holding phones.</strong> Gloves on, in an attic or under a house, with a sprayer in hand. Owner-operators can't pick up mid-treatment.</li>
<li><strong>The office is juggling routes.</strong> ${PMP()} notes calls bunch up at dispatch windows, at lunch, during weather spikes and after weekends or holidays, which is exactly when one person can't answer two lines.</li>
<li><strong>Nights and weekends.</strong> Wasps and mice don't keep office hours. Our ${A("/guides/after-hours-calls-for-pest-control-companies", "guide to after-hours pest control calls")} covers what to do with them.</li>
<li><strong>Callers don't leave voicemails.</strong> Someone looking at bed bugs on a mattress wants a person, not a beep.</li>
</ul>
<p>Speed matters when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Pest control answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next company</td></tr>
<tr><td>A great office manager</td><td>Knows your routes, your plans and your customers. Hard to beat on a normal day.</td><td>One person, one line, lunch breaks, nights, spring weeks</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script</td><td>Per-minute bills rise in spring; many take messages instead of booking</td></tr>
<tr><td>Missed-call text-back</td><td>Catches hang-ups; many people would rather text a photo of the bug anyway</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Answers several calls at once, 24/7, books first services, texts you a summary</td><td>Some callers don't want to talk to an AI; needs your rules set up</td></tr>
</tbody>
</table>
<p>Prices for each are compared in our ${A("/guides/pest-control-answering-service-cost", "pest control answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-pest-control", "the best AI answering services for pest control")}.</p>
<p>A setup that works for most small pest control companies: the office answers first, AI picks up anything they can't (a second call, lunch, after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for pest control companies, and you can hear the AI side by calling our demo line at {{DEMO}} and asking about wasps by your front door like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds. The PMP column above suggests a one-week audit of missed calls, after-hours calls and callback speed; that's a good start.</li>
<li>Pull your busiest spring week from last year separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a month ago and ask politely whether they got the problem handled, and by whom.</li>
<li>From your software or spreadsheet, work out your real first-visit average and how many new customers went on a plan.</li>
<li>Run the formula. Then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For pest control companies we set up ${A("/marketing/pest-control/ai-answering-service", "AI answering for pest control")} that takes several calls at once, picks up when you're on another call, books first services and texts you a summary, plus ${A("/marketing/pest-control/missed-call-text-back", "missed-call text-back")} for people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a pest control company?", "Multiply calls by the share you miss, the share who never call back, the share who are new customers, your close rate and what a new customer is worth, including any recurring plan. With example numbers (40 calls a week, 25% missed, half never return, 60% new, 50% close, $650 per new customer) that's about $975 a week."],
      ["Why count the recurring plan in missed call math?", "Because a new pest control customer can stay on a quarterly plan for years. In the example, a $250 first visit plus a 40% chance of a $1,000 two-year plan makes each new customer worth about $650. Use your own plan price and how long your customers really stay."],
      ["Why does spring cost so much more in missed calls?", "Termite swarm season for most subterranean species runs from late February or early March through June, per PestWorld, and ant calls rise at the same time. Calls double, the miss rate climbs and callers won't wait, so with example numbers a swarm week costs almost 5 times a normal week."],
      ["Do people leave voicemails for pest control companies?", "Existing customers often do. New callers with wasps, mice or bed bugs usually hang up and call the next company on Google. A text sent within a minute of the missed call catches some of them."],
      ["Is a pest control answering service worth it?", "Usually, if it saves one or two new customers a month, since each one can be worth several hundred dollars once plans are counted. Run the missed call math with your own numbers, then compare live services, missed-call text-back and AI answering."],
      ["What value per customer should I use?", "Your own first-visit average plus the share of new customers who go on a plan times what that plan brings in over the time they usually stay. Pull the first-visit average from your own software, and look at bigger jobs like bed bugs and termites separately if they're a real share of your calls."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-pest-control-companies",
    path: "/guides/after-hours-calls-for-pest-control-companies",
    title: "After-Hours Pest Control Calls: Wasps, Mice and Bed Bugs",
    description: "Night and weekend pest control calls: simple rules for which ones get forwarded, what the caller hears and what you get texted, from wasps to bed bugs.",
    h1: "After-hours pest control calls: what to do with the wasp nest, the mouse and the 1 a.m. bed bug call",
    lede: "Very few after-hours pest calls need someone on the road tonight, but almost all of them are new customers who will call the next company if nobody answers. The fix is a short set of rules: a medical emergency goes to 911, a real safety problem gets forwarded to whoever is on call, and everything else gets answered, booked and summarized in a text you read in the morning.",
    eyebrow: "Pest control phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a late-night wasp call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down four rules. (1) Someone stung and having trouble breathing: tell them to call 911 now. (2) A stinging-insect nest by a door or inside the house where someone allergic, a child or a customer can't avoid it, or a commercial food account with an active problem: forward to the on-call phone. (3) Everything else (mice heard in the walls, a rodent seen in the kitchen, bed bugs found on a mattress, termite swarmers on a windowsill, quotes): answer, take details, book the first open time and text the owner a summary. (4) Nobody gets woken up for a price. Voicemail can't follow those rules; AI answering can, for several callers at once.</p></div>

<p>If you've started a Monday with eight voicemails from the weekend and found half of them already booked someone else, this page is for you. You don't need to answer the phone at midnight. You need something that decides which calls are worth waking up for, and books the rest before the caller dials the next company.</p>

<h2>How many pest control calls come after hours?</h2>
<p>Check your own call log first: count calls after 6 p.m. and on weekends over the last three months, and look at spring and summer separately. ${PMP("A June 2026 Pest Management Professional column")}, written by the founder of a call-handling company, says after-hours inquiries are often high-intent and that missed ones usually go to a competitor. That matches what most owners see: people notice mice when the house goes quiet at night, and wasps when the family is out on the deck on a Saturday.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 8 of your 40 weekly calls come in after hours and go to voicemail.<br>
8 calls × 50% who book someone else before you call back = 4 lost callers<br>
4 × 60% who are real new customers = 2.4 lost leads<br>
2.4 × 50% close rate = 1.2 lost new customers<br>
1.2 × $250 first visit = $300 a week, or 1.2 × $650 = <strong>about $780 a week</strong> if 40% would have gone on a two-year quarterly plan.</p></div>
<p>The full formula, including spring weeks and how the plan value is worked out, is in our guide to ${A("/guides/missed-call-cost-for-pest-control-companies", "what a missed call costs a pest control company")}.</p>

<h2>Which after-hours pest calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your company and your on-call setup, then write it down so your answering service, AI or family member follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Someone was stung and is having trouble breathing, or their face or throat is swelling</td><td>Caller is told to hang up and call 911 now</td><td>Nobody at your company; this is medical</td><td>A text so you can check in the next day</td></tr>
<tr><td>Wasp, hornet or yellow jacket nest by the only door, or insects coming inside, with an allergic person or small children home</td><td>Caller told to keep people and pets away and not to spray or knock it down; forwarded to on-call</td><td>On-call tech or owner</td><td>Live call plus a text with name, address and details</td></tr>
<tr><td>Restaurant or food business seeing rodents or roaches tonight</td><td>Forwarded if they're a contract customer; otherwise first slot in the morning</td><td>On-call (contract accounts)</td><td>Live call plus text; flagged urgent</td></tr>
<tr><td>Mouse or rat seen in the kitchen, scratching in the walls</td><td>Answered, details taken, first open inspection booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Bed bugs found on a mattress or bites in the morning</td><td>Answered, booked for an inspection; told not to start moving furniture between rooms before then</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Winged insects swarming inside on a spring day</td><td>Booked for a termite inspection; told to save a few in a bag or take a photo</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Quote request, "how much is quarterly service?"</td><td>Answered, booked or a callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Existing customer asking for a re-service</td><td>Message taken, callback promised</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>Termite swarmers look like an emergency to a homeowner, and it's worth booking them fast. ${PESTWORLD("PestWorld")} notes swarming may be the only obvious sign of an infestation. But it's a next-morning inspection, not a 2 a.m. drive.</p>

<h2>What should the caller hear?</h2>
<p>The caller is anxious and maybe standing in the kitchen with the lights on. They need a real answer, a sense someone is handling it, and a time.</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is anyone hurt or having trouble breathing?"</li>
<li><strong>If yes:</strong> "Please hang up and call 911 right now. We'll follow up with you tomorrow."</li>
<li><strong>If it's stinging insects at a door:</strong> "Keep everyone and any pets away from it, and please don't spray it or knock it down. Is anyone in the house allergic? I'm connecting you to our on-call tech now."</li>
<li><strong>Everything else:</strong> "Got it. I can get someone out to you. What's the address, and is morning or afternoon better tomorrow?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. Feel free to reply with a photo of what you're seeing."</li>
</ul>
<p>What not to do after hours: quote a price, promise a tech in 30 minutes you can't send, or give product or chemical safety advice. That's for the tech, with the label in hand.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds, not a recording to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 10:52 p.m. Dana, 88 Birch Ln. Heard scratching in kitchen ceiling for 3 nights, saw droppings under sink. No current pest service. Booked inspection 10 a.m. tomorrow. Has a dog. Asked about a plan. Callback (555) 010-0147.</p></div>
<p>Forwarded calls get the same text, so if you miss the live forward you still know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books first services?</th><th>Handles a busy spring night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers hang up and dial the next company</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through</td><td>Often takes a message</td><td>Can queue callers</td><td>Per-minute cost climbs in spring and summer</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts the conversation</td><td>A texting AI can try to book</td><td>Yes, texts go to everyone</td><td>Only works if they reply</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>Many companies use a mix: AI answering for callers happy to talk to it, and text-back for those who hang up. Older customers in particular sometimes won't talk to an AI but will text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}. A good live service is a fair choice too if your callers expect a human; ask how they bill in busy months and whether they book into your calendar. Costs are in our ${A("/guides/pest-control-answering-service-cost", "pest control answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once as a wasp nest by the door with an allergic kid, once as mice in the kitchen, once as a price shopper.</li>
<li>Check: did the wasp call get forwarded? Did the mouse call get a booked time? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask things you didn't think of.</li>
</ol>
<p>You can try it on ours right now: call our AI receptionist demo line at {{DEMO}}, say there's a hornet nest over your front door, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/pest-control/ai-answering-service", "AI answering for pest control companies")} with your after-hours rules: it answers 24/7, takes several calls at once, books first services, texts you a summary and forwards urgent calls the way you choose. Missed-call text-back with a texting AI covers people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a pest control emergency after hours?", "A good rule: anyone stung and having trouble breathing goes to 911 first. A stinging-insect nest by a door or inside the house with an allergic person or small children home, or a commercial food account with an active problem, gets forwarded to on-call. Mice, bed bugs, termite swarmers and quotes can usually wait for a booked morning visit."],
      ["Should a pest control company answer the phone at night?", "Someone or something should, but it doesn't have to be you. Set rules so urgent calls get forwarded and everything else gets answered, booked and summarized in a text you read in the morning. The goal is that no new caller hits voicemail."],
      ["What should an after-hours line tell a caller with a wasp nest?", "Keep people and pets away from it, don't spray it or knock it down, and say whether anyone in the house is allergic. If someone has been stung and is having trouble breathing, they should call 911. Then either forward the call to on-call or book the first open time."],
      ["Are termite swarmers an emergency?", "They feel like one to the homeowner, and they're worth booking quickly because PestWorld notes swarming may be the only obvious sign of an infestation. But it's a next-day inspection, not a middle-of-the-night visit. Ask the caller to save a few in a bag or take a photo."],
      ["Should after-hours staff give prices or product safety advice?", "No. Whoever answers, human or AI, should take details and book the visit. Prices and questions about products, pets and children belong with the technician, who has the label and sees the situation."],
      ["Is an AI receptionist good for after-hours pest control calls?", "It can be, because it answers several calls at once, follows your rules, books first services and texts you a summary. Some callers won't talk to an AI, so pair it with missed-call text-back, and test it with a fake wasp call before you rely on it."],
    ],
  },

  // ---------------------------------------------------------------- 3. Spring rush playbook
  {
    slug: "pest-control-spring-rush-playbook",
    path: "/guides/pest-control-spring-rush-playbook",
    title: "Pest Control Spring Rush Playbook: Swarm Season Plan",
    description: "A swarm season plan for pest control companies: answer every spring call, fit new customers around routes, turn one-time callers into plans, add reviews.",
    h1: "Pest control spring rush playbook: how to handle swarm season without losing calls or routes",
    lede: "In spring, the pest control company that answers, books a time on the call and offers a plan at the first visit keeps the customer for years. The rush starts with termite swarmers and kitchen ants and runs into summer wasps. Here is a plan for the phones, fitting new work around recurring routes, turning one-time callers into plan customers, and your Google profile and reviews.",
    eyebrow: "Pest control busy season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the first swarm",
    content: `
<div class="callout"><p><strong>Short version:</strong> before spring, make sure every call gets answered (office first, AI or a service for overflow, text-back for hang-ups), your Google profile is current and you know how many new-customer slots your routes can hold each day. When the first warm week hits, book times on the call, text confirmations, and post on your Google profile. At every first visit, offer a recurring plan, because spring callers are the customers you'll keep. After each job, ask for a Google review. The national brands win on brand recognition; you win on answering faster and being the local company with the same tech every visit.</p></div>

<p>You know how spring goes: one warm week after rain and the phone lights up with "winged bugs in the bathroom" and "ants all over the counter", while your techs are already full with recurring routes. This is a plan you can print and pin up, built around the parts most companies lose in spring: the phones, the route capacity and the follow-up that turns a one-time call into a plan.</p>

<h2>When does pest control busy season start?</h2>
<p>It depends on your region, so look at your own call log from last year. As a general guide, ${PESTWORLD()} says termite season for most subterranean species traditionally starts in late February to early March and lasts through June, triggered when warmer weather arrives. The same page quotes NPMA saying termites cause $5 billion in property damage in the US each year, and notes that homeowners insurance doesn't cover wood-boring insect damage, which is why swarm calls are anxious calls. Ant calls climb in the same weeks, and stinging-insect calls build into summer.</p>

<h2>Where will you break first? Two quick calculations</h2>
<div class="callout"><p><strong>Phones (example numbers):</strong> your normal 40 calls a week doubles to 80 in swarm season. With the office open 45 hours a week, that's about 1.8 calls an hour on average, but they arrive in bunches: ${PMP()} notes calls pile up at dispatch windows, lunch, weather spikes and after weekends. One person on one line still sends the second and third simultaneous calls to voicemail.<br><br>
<strong>Routes (example numbers):</strong> backlog in days = new service requests ÷ (techs × open new-customer slots per tech per day). 45 requests ÷ (3 techs × 3 open slots a day) = <strong>5 days of backlog</strong>. People will wait 5 days for a company that gave them a confirmed time. They won't wait for a company that never called back.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-pest-control-companies", "what a missed call costs a pest control company")} shows how, with example numbers, a swarm week of missed calls costs almost 5 times a normal week. Run your own numbers with the ${A(CALC, "missed call calculator for pest control")} before the season starts.</p>

<h2>The spring rush checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Routes and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before the season (winter)</td><td>Set overflow: office first, then AI or a service for second calls, lunch and after hours. Turn on missed-call text-back.</td><td>Decide how many new-customer slots each tech holds open per day. Write a short intake script and a plan offer.</td><td>Check your profile: category, hours, service area, phone, recent photos. Make any edits now, not in April.</td></tr>
<tr><td>First warm week</td><td>Answer every call; book a time on the call instead of taking messages.</td><td>Start a list: name, address, pest, booked time. Group new stops by area.</td><td>Post: "We're booking termite and ant inspections in [towns] this week. Call or text [number]."</td></tr>
<tr><td>Peak swarm weeks</td><td>Call back every voicemail and hang-up the same day. Text anyone you can't reach.</td><td>Text a reminder the day before each first visit. Give waitlisted callers an honest timeline.</td><td>Add real photos of your trucks and techs in the area. Reply to every review.</td></tr>
<tr><td>Into summer</td><td>Keep overflow on; wasp and hornet calls keep coming.</td><td>Follow up every quote and every one-time customer who didn't take a plan.</td><td>Ask every finished customer for a Google review by text the day of service.</td></tr>
<tr><td>After the rush</td><td>Look at the call log: when did you miss the most?</td><td>Fix the bottleneck before next spring.</td><td>Keep posting monthly so the profile doesn't go quiet.</td></tr>
</tbody>
</table>

<h2>Phones: answer every swarm call and book on the call</h2>
<p>The biggest spring leak is "we'll call you back". The caller keeps dialing, and the next company that answers books them. Whoever picks up, person or AI, should end every call with a booked time or a waitlist spot and a text confirming it. Ask the caller to text a photo of the bug: it helps the tech and keeps the conversation going.</p>
<p>A good office manager is still your best asset here. The goal is backup, not replacement: office answers first, AI or a service takes what they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for pest control companies; call our demo line at {{DEMO}} and say you just found winged bugs on your windowsill to hear how it goes. For night calls, see our ${A("/guides/after-hours-calls-for-pest-control-companies", "after-hours pest control call rules")}.</p>

<h2>How to turn spring callers into recurring customers</h2>
<p>Spring is when people who have never thought about pest control call you. That's the moment to offer a plan, not after the bugs are gone and they've forgotten your name.</p>
<div class="callout"><p><strong>Example (example assumptions, use yours):</strong> 60 new customers in spring × 40% who sign a quarterly plan × $125 a visit × 8 visits over 2 years = <strong>$24,000</strong> in future revenue from one season. Raise plan sign-ups from 40% to 50% and it's $30,000, from the same calls.</p></div>
<ul>
<li><strong>At the first visit:</strong> the tech explains what they found and what a plan would cover, in plain words, and leaves a written offer.</li>
<li><strong>Same day:</strong> a text with the plan offer and a simple way to say yes.</li>
<li><strong>A week later:</strong> a check-in text: "Are the ants gone? Our quarterly plan keeps them from coming back."</li>
<li><strong>Before the next season:</strong> a message to every one-time spring customer from last year.</li>
</ul>
<p>Our sibling guides cover the follow-up in detail: ${A("/guides/pest-control-quote-follow-up", "following up on pest control quotes")} and ${A("/guides/revive-old-pest-control-quotes", "reviving old pest control quotes")}.</p>

<h2>Your Google profile in spring</h2>
<p>People search "pest control near me" and "termite inspection" the day they see swarmers, and the map results are where many of them call from.</p>
<ul>
<li><strong>Do</strong> post short updates (which towns, how to book) and add real photos of your trucks and techs at work, not stock pictures of bugs.</li>
<li><strong>Do</strong> keep hours accurate and reply to reviews and questions.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of spring. Edits like that can trigger re-verification at the worst time. If yours is already stuck, see ${A("/guides/google-business-profile-suspended-pest-control-company", "what to do if your pest control Google profile is suspended")}.</li>
</ul>

<h2>Reviews: the spring advantage that lasts all year</h2>
<p>Every spring job is a review you can ask for. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day of service, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers; both break Google's rules. Presidential Roofing in Utah, a different trade, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} by asking every customer. More in ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "getting more Google reviews for pest control")}.</p>

<h2>How a local company competes with the national brands in spring</h2>
<ol>
<li><strong>Answer faster.</strong> A big brand has a call center; you have a person or an AI that books on the first call. Don't let it go to voicemail.</li>
<li><strong>Be visibly local.</strong> Reviews from neighbors that mention their town, photos of your trucks on local streets, years in the area.</li>
<li><strong>Same tech, every visit.</strong> If that's how you run routes, say it. Many customers care more about that than any brand.</li>
<li><strong>Clear plan terms.</strong> Put what's covered, the price and how to cancel in writing, by text and email, the same day.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For pest control companies we set up the spring side: AI answering that takes several calls at once and books first services, missed-call text-back, quote and plan follow-up texts, Google review requests after every service and Google Business Profile management. The CRM that runs it is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is pest control busy season?", "It varies by region. PestWorld says termite season for most subterranean species traditionally starts in late February to early March and lasts through June, triggered by warmer weather. Ant calls rise in the same weeks and stinging-insect calls build into summer. Your own call log from last year is the best guide."],
      ["How should a pest control company handle the spring rush?", "Make sure every call gets answered and booked: overflow to AI or a service, text-back for hang-ups. Know how many new-customer slots your routes hold each day, text confirmations and reminders, post on your Google profile, and offer a recurring plan at every first visit."],
      ["How do I fit new spring customers around recurring routes?", "Decide before the season how many new-customer slots each tech holds open per day and group new stops by area. Work out your backlog as new requests divided by techs times open slots, and give waitlisted callers an honest timeline by text."],
      ["How do I turn one-time spring callers into recurring customers?", "Offer a plan at the first visit, in plain words, with a written offer. Follow up by text the same day and a week later, and message last year's one-time customers before the next season. In the example, raising plan sign-ups from 40% to 50% adds $6,000 from the same calls."],
      ["Should I change my Google profile before spring?", "Make any needed edits in winter. Avoid changing your business name, address or category during spring, since edits like that can trigger re-verification. During the season, post short updates and add real photos instead."],
      ["How can a local pest control company compete with national brands?", "Answer and book on the first call, show you're local with neighbor reviews and local photos, offer the same tech every visit if that's how you work, and put plan terms in writing the same day."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended
  {
    slug: "google-business-profile-suspended-pest-control-company",
    path: "/guides/google-business-profile-suspended-pest-control-company",
    title: "Pest Control Google Profile Suspended? How to Get It Back",
    description: "Why pest control Google profiles get suspended or stuck unverified: home addresses, \"exterminator near me\" names, extra listings. Fix it and appeal once.",
    h1: "Pest control company's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Pest control profiles usually get suspended for a home address showing on a service-area business, a name stuffed with words like \"Termite & Bed Bug Exterminator Near Me\", extra listings for a termite or mosquito brand or for towns on your route, or a P.O. box or virtual office address. Fix the cause first, gather documents that match the profile, then file one appeal. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your equipment and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<p>For a pest control company, losing the Google profile in February or March is about the worst timing there is: it's when swarm calls start and people search "pest control near me" for the first time all year. Here is what usually causes it, and how to get back without making it worse.</p>

<h2>Why was my pest control company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For pest control companies, these are the rules in ${G_GUIDE()} that tend to get broken:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing, though customers never come to you</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>"Bug Busters Pest Control - Termite &amp; Bed Bug Exterminator Near Me"</td><td>Google lists service information, location information and marketing taglines among things you can't add to a business name.</td><td>Use only the name on your license, trucks and invoices: "Bug Busters Pest Control".</td></tr>
<tr><td>A second listing for your termite division or mosquito brand, or one for each town on your route</td><td>"There should only be one profile per business," and only one per real location with its own staff.</td><td>Keep one profile. Add termite, mosquito and wildlife work as services and the towns as service areas.</td></tr>
<tr><td>A P.O. box, UPS Store box or virtual office suite</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a virtual office you don't work from isn't eligible.</td><td>Use the address you really run the business from (home, shop or the yard where trucks park) and hide it if customers don't visit.</td></tr>
<tr><td>A tracking or lead-company number that rings a call center</td><td>The number "must be under the direct control of the business."</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim it to the towns your routes really cover.</td></tr>
</tbody>
</table>

<h2>Why real pest control companies get caught by these rules</h2>
<p>"Exterminator near me" is the kind of search lead sellers chase with generic-sounding listings that pass calls to whoever pays. From the outside, a real local company can look similar if its profile has a keyword name, a listing in a town with no office, a mailbox address or a number that rings somewhere else. Each of those is a pattern Google's rules are written against. You can be fully licensed and still trip the same wires.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, and the towns you treat listed as service areas. And don't copy the keyword-name listing that ranks above you. Fighting back with the same tricks puts your own profile at risk.</p>

<h2>How to fix a suspended pest control profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra termite, mosquito or town listings. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills. The name and address should match the profile. If your state licenses pest control businesses or applicators, that license is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed pest control company based in Mesa serving the East Valley. We removed 'Termite &amp; Bed Bug Exterminator' from the name to match our license, hid our home address and deleted a second listing for our mosquito service. Attached: LLC registration, state business license and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a pest control verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many service businesses get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools you use: backpack sprayer, dusters, bait stations, traps, the locked storage box on your truck.</li>
<li><strong>Proof you run it.</strong> Yourself getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} covers what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait.</p>

<h2>What does every week offline cost a pest control company?</h2>
<div class="callout"><p><strong>Example (example numbers, use yours):</strong> say your profile brought 20 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are real new customers and half of those book: 20 × 60% × 50% = 6 new customers a month. At $250 a first visit that's $1,500. Counting plans, at about $650 per new customer (a $250 visit plus a 40% chance of a $1,000 two-year quarterly plan), it's <strong>about $3,900 a month</strong>, roughly $900 a week.</p></div>
<p>In spring, when calls double, double that. While you wait: keep your website, Bing and Apple Maps listings current, make sure every call gets answered or texted back, and ask current customers for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Bug Busters Pest Control LLC", the profile should say "Bug Busters Pest Control".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us, going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a pest control company faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/pest-control/google-business-profile", "Google Business Profile management for pest control")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-pest-control", "Google Business Profile for pest control")}.</p>
`,
    faq: [
      ["Why was my pest control company's Google Business Profile suspended?", "Common causes are a home address shown on a service-area business, extra words in the name like termite, bed bug or exterminator near me, a second listing for a termite or mosquito brand or for towns on your route, a P.O. box or virtual office address, or a phone number that rings a call center. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google listings for my termite and mosquito services?", "No, not for the same business at the same location. Google says there should only be one profile per business. List termite, mosquito and other work as services on your one profile."],
      ["Can I put Exterminator or Bed Bugs in my pest control company's Google name?", "Only if it's part of your real business name on your license, trucks and invoices. Google's guidelines don't allow added service information, location information or marketing taglines in the business name."],
      ["What should a pest control company show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, the equipment you use such as sprayers, dusters and bait stations, and proof you run the business, like unlocking a branded truck or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my pest control profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
