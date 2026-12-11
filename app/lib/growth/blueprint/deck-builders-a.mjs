// Deck builder "blueprint" guides, batch A: phones, evenings, the spring booking rush and the Google profile (added
// 2026-12-02, copied from the roofing families in roofing-a.mjs and roofing-d.mjs, rewritten for deck builders).
// Deck building isn't an emergency trade: the money is in big, planned, seasonal projects. Homeowners plan in the
// evening and on weekends, the inquiries bunch up in late winter and spring, and the owner is usually also the
// builder and the salesperson. Sibling pages are linked, not repeated: deck-builder-answering-service-cost (answering
// prices), best-ai-answering-service-for-deck-builders (vendor picks), google-business-profile-for-deck-builders,
// google-business-profile-suspended-service-area, and the deck-builders-b/c guides written alongside this file.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-deck-builders: missed calls deck builder, deck contractor missed calls cost, deck builder
//    answering service worth it, deck company not answering phone. Intent: an owner who builds $10,000+ decks suspects
//    the phone is leaking projects, especially in spring, and wants a dollar figure before paying for answering.
// 2. after-hours-calls-for-deck-builders: deck builder after hours calls, evening calls from homeowners, after hours
//    answering for contractors, booking deck consultations at night. Intent: an owner whose leads call at 8 p.m. from
//    the back porch wants rules for who answers, what gets booked and what (almost nothing) is worth a callback tonight.
// 3. deck-builder-busy-season-playbook: deck building busy season, deck builder spring rush, too many deck leads,
//    deck consultation backlog, deck builder booked out. Intent: an owner wants a plan for the late-winter and spring
//    booking wave so the season fills with the right projects instead of whoever called back first.
// 4. google-business-profile-suspended-deck-builder: google business profile suspended deck builder, deck company
//    google listing suspended, deck builder verification video, service area business suspended. Intent: a deck
//    builder's profile vanished or is stuck unverified, often right before the spring rush; why, and how to get it back.
//
// Sources read 2026-12-02 (WebFetch): Fixr deck cost page ($14,000 average for a 320 sq ft composite deck with
// railings, most $9,000-$20,000, $15-$55 per sq ft installed; last updated Jan 11, 2023); Decks.com "Best time to build
// a deck" (published Oct 20, 2021: high-quality contractors can be booked 6-9 or 12+ months out; winter is slower and
// contractors may offer pre-season incentives); Trex "hiring contractors" page (ask for license and liability insurance
// proof; proposals should include start and completion dates); Fine Homebuilding, Mar 30, 2017, on a Russell Research /
// Home Improvement Research Institute survey of 240 homeowners (45% of general contractors contacted didn't return the
// call; no callbacks = top complaint); Google Business Profile guidelines (3038177), suspended profiles (4569145),
// verification (7107242), video verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR 2011 speed-to-lead (via HubSpot), BrightLocal
// 2026 (97% read local reviews).
// Left out as unverifiable: any deck-specific missed-call rate (only vendor figures exist, mostly simple arithmetic on
// an assumed job value), the share of deck calls that come after hours (one vendor figure with no source), off-season
// discount percentages (quoted by deck companies without a source), deck permit turnaround times (vary by city; the
// city page we fetched didn't state one), HomeAdvisor and Angi deck costs (403 on fetch).
// The 12 calls a week, $12,000 average job, 30% close rate and 2x "spring rush" multiplier match the deck-builders
// preset in app/lib/trade-presets.ts and are labeled as examples. Crew capacity, consult slots and other inputs in the
// math are labeled examples too. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens;
// {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Deck sources (read 2026-12-02)
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);
const DECKS_COM = (t = "Decks.com") => A("https://www.decks.com/how-to/articles/best-time-to-build-a-deck", t);
const TREX_HIRE = (t = "Trex's guide to hiring a deck contractor") => A("https://www.trex.com/build-your-deck/hiring-contractors", t);
const FHB = (t = "a 2017 homeowner survey reported by Fine Homebuilding") => A("https://finehomebuilding.com/2017/03/30/self-taught-mba-measure", t);
// General sources (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google (read 2026-12-02)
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
    slug: "missed-call-cost-for-deck-builders",
    path: "/guides/missed-call-cost-for-deck-builders",
    title: "Missed Calls for Deck Builders: What Each One Really Costs",
    description: "What a missed call costs a deck builder, with a formula to run on your own numbers, and why one spring-rush week of missed calls costs about 4x a normal one.",
    h1: "What a missed call costs a deck builder (and what it costs in the spring rush)",
    lede: "A missed call costs a deck builder the price of that deck times the odds you would have signed it. With example numbers (12 calls a week, a $12,000 average deck, a 30% close rate), a normal week of missed calls is worth about $3,200 in projects. A spring-rush week is worth about $12,700, because more calls, more misses and more impatient homeowners all multiply together.",
    eyebrow: "Deck builder phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every deck inquiry answered, even with a saw running?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are real new projects × your close rate × your average deck. Run it with your own numbers. With the example numbers below, a normal week loses about $3,200 and a spring-rush week about $12,700. Deck builders don't get many calls compared with a plumber, but each real deck lead you answer is worth about $3,600 on average at a 30% close rate on a $12,000 deck. That's the number to hold any phone fix up against.</p></div>

<p>You already know you miss calls. You're setting joists, running a miter saw, or standing in a backyard with a homeowner and a tape measure. The real question is whether it costs enough to be worth fixing. Most "missed call statistics" online come from companies that sell answering, and the deck-specific ones we found are just arithmetic on an assumed job size. So this page gives you the formula and lets your own call log decide.</p>

<h2>How much does a missed call cost a deck builder?</h2>
<p>Every input is something you can pull from your phone records and your job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a spring-rush week). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li><strong>Share who never come back.</strong> Some homeowners leave a message or try again. Many are calling three builders and book whoever answers.</li>
<li><strong>Share who are real new projects.</strong> Take out current customers, suppliers, lumber yard callbacks, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new inquiries, not just on written proposals. Not every caller gets a site visit.</li>
<li><strong>Your average deck</strong> across everything you sign, repairs, railings and refinishing included.</li>
</ol>
<p>On the average job: ${FIXR_DECK()} puts the national average at about $14,000 for a 320-square-foot composite deck with railings, with most projects between $9,000 and $20,000 and $15 to $55 per square foot installed. That page was last updated in January 2023, so prices have moved. If you also do a lot of board replacements and stair rebuilds, your blended average will be lower. Use your own blend; the example below uses $12,000.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 12 calls a week.<br>
12 calls × 25% missed = 3 missed calls<br>
3 × 50% who never come back = 1.5 lost callers<br>
1.5 × 60% who are real new projects = 0.9 lost leads<br>
0.9 × 30% close rate = 0.27 lost decks<br>
0.27 × $12,000 average deck = <strong>about $3,240 a week</strong>, or roughly $13,000 over a four-week month.</p></div>
<p>If that looks high, it's because a deck is a big ticket, not because the inputs are aggressive. Halve the miss rate and you still lose about $1,600 a week, which is a lost deck every couple of months. "It's only a few calls" is exactly how a deck builder loses a project.</p>

<h2>Why the spring rush costs so much more</h2>
<p>Deck calls don't arrive evenly. They bunch up in late winter and spring, when homeowners start picturing summer on the back porch. ${DECKS_COM()} notes that high-quality contractors can be booked 6 to 9 or even 12+ months out (that article is from 2021, so check it against your own calendar). Homeowners who know that call several builders at once, and the first one who answers usually gets the site visit. Here is the same formula, changing only what really changes in a busy week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring-rush week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>12</td><td>24</td><td>Calls roughly double (our example multiplier)</td></tr>
<tr><td>Share missed</td><td>25%</td><td>35%</td><td>You're building on long days and doing consultations every evening</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>60%</td><td>Homeowners are calling three builders; the first to answer books the visit</td></tr>
<tr><td>Share who are real new projects</td><td>60%</td><td>70%</td><td>Spring callers are mostly homeowners planning a new deck</td></tr>
<tr><td>Close rate</td><td>30%</td><td>30%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average deck</td><td>$12,000</td><td>$12,000</td><td>Left the same</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $3,240</strong></td><td><strong>about $12,700</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring-rush math:</strong> 24 calls × 35% missed = 8.4 missed. 8.4 × 60% gone = 5.04. 5.04 × 70% real new projects = 3.53 lost leads. 3.53 × 30% close rate = about 1.06 decks. 1.06 × $12,000 = <strong>about $12,700</strong> from one week. If your rush lasts eight weeks, that's around $100,000 in decks you never got to bid.</p></div>
<p>That's 2x the calls, 1.4x the miss rate, 1.2x the share who don't come back and about 1.17x the share who are real leads. Multiplied together, a rush week costs about 3.9 times a normal week. The weeks you're busiest are exactly when the phone leaks most. Want this with your own numbers and a deck preset filled in? The ${A("/tools/missed-call-calculator?trade=deck-builders", "missed call calculator for deck builders")} does it in a minute.</p>

<h2>Why deck builders miss calls (it's not laziness)</h2>
<ul>
<li><strong>You're the builder and the salesperson.</strong> In a small deck company, the person who answers the phone is often the person holding the nail gun.</li>
<li><strong>Deck calls are long.</strong> A homeowner wants to talk composite vs. wood, railing styles and stairs. While you're on a 15-minute call, the next one goes to voicemail.</li>
<li><strong>Planning happens after dinner.</strong> Couples talk about the deck in the evening and on weekends. Our ${A("/guides/after-hours-calls-for-deck-builders", "guide to evening and weekend deck calls")} covers what to do with them.</li>
<li><strong>Homeowners expect not to hear back.</strong> In ${FHB()}, 45% of general contractors homeowners contacted didn't return the call, and no callbacks was the top complaint. Homeowners who've been burned don't wait; they keep dialing.</li>
</ul>
<p>Speed matters even when they leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Deck builder answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>What it costs</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Free</td><td>Existing customers who know you'll call back</td><td>New callers hang up and call the next builder</td></tr>
<tr><td>Spouse or office manager</td><td>Their time or a salary</td><td>Knows your schedule, your materials and your customers. Hard to beat.</td><td>One person, one line. Evenings, weekends, two calls at once.</td></tr>
<tr><td>Live answering service</td><td>Per minute or per call</td><td>A human voice; takes messages and follows a script</td><td>Long design calls run up per-minute bills; many take messages instead of booking visits</td></tr>
<tr><td>Missed-call text-back</td><td>Low</td><td>Catches hang-ups; homeowners can text photos of the old deck</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Monthly fee plus minutes, varies by vendor</td><td>Answers several calls at once, 24/7, asks your questions, books consultations, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up properly</td></tr>
</tbody>
</table>
<p>Our ${A("/guides/deck-builder-answering-service-cost", "deck builder answering service cost guide")} compares live, per-call and AI prices, including why long deck calls change the math. If you're comparing AI vendors, see ${A("/guides/best-ai-answering-service-for-deck-builders", "the best AI answering services for deck builders")}.</p>
<p>A practical setup for most small deck companies: you or your office person answer first, AI picks up anything you can't (a second call, a call while you're on the saw, anything after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for deck builders. You can hear what the AI side sounds like by calling our demo line at {{DEMO}} and asking about a new composite deck like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Pull March through May of last year separately. That's the number that matters most.</li>
<li>Call back 10 missed numbers from a few months ago and ask, politely, whether they got their deck built. You'll learn your "never came back" rate fast.</li>
<li>Pull your signed jobs from Jobber, your estimating software or your spreadsheet and work out your real average deck.</li>
<li>Put the numbers into the formula above. Then decide what a fix is worth. If you answer but lose people after the estimate, the problem is follow-up instead; see ${A("/guides/deck-estimate-follow-up", "deck estimate follow-up")}.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For deck builders we set up AI answering that takes several calls at once, picks up when you're on another call, books consultations, texts you a summary and forwards calls by your rules, plus ${A("/marketing/deck-builders/missed-call-text-back", "missed-call text-back for deck builders")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a deck builder?", "Multiply calls by the share you miss, the share who never call back, the share who are real new projects, your close rate and your average deck. With example numbers (12 calls a week, 25% missed, half never return, 60% real projects, 30% close, $12,000 average deck) that's about $3,240 a week."],
      ["Why does the spring rush cost so much more?", "Several things get worse at once: about twice the calls, a higher miss rate because you're building and doing consultations, homeowners calling several builders and booking whoever answers, and more of the callers are real new projects. With example numbers, a rush week costs about 3.9 times a normal week."],
      ["What average job value should a deck builder use in the math?", "Your own blended average across everything you sign, repairs and railings included. For reference, Fixr's deck cost guide puts the national average at about $14,000 for a 320-square-foot composite deck, with most between $9,000 and $20,000, though that page was last updated in January 2023."],
      ["Do homeowners leave voicemails for deck builders?", "Some do, especially existing customers. Many new callers are phoning several builders and book the first one who answers. A text sent within a minute of the missed call catches some of them, and lets them send photos of the old deck."],
      ["Is an answering service worth it for a deck builder?", "Usually, if one saved deck a season covers the cost. Live services billed per minute get expensive on long design calls. AI answering handles several calls at once and can book consultations. A missed-call text-back is the cheapest safety net. Run the missed call math with your own numbers first."],
      ["How many calls does a deck builder miss?", "There's no reliable deck-specific figure; the ones online come from vendors selling answering tools. Pull your own call log and count calls that rang out, went to voicemail or lasted under 10 seconds, and check last spring separately."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-deck-builders",
    path: "/guides/after-hours-calls-for-deck-builders",
    title: "After-Hours Calls for Deck Builders: Evening Call Rules",
    description: "Homeowners plan decks after dinner. Simple rules for evening and weekend deck calls: what the caller hears, what gets booked, and what you get texted.",
    h1: "After-hours calls for deck builders: who answers at 8 p.m., and what to do with them",
    lede: "Almost no after-hours deck call is an emergency, but many of them are real projects: a couple sitting on their old deck after dinner, deciding it's time. The fix is a short set of rules: answer every evening call, ask a few planning questions, book a consultation when both decision-makers can be there, and text the owner a summary. Only a safety problem on a deck you built is worth a call tonight.",
    eyebrow: "Deck builder phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles an 8 p.m. deck call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) A safety problem on a deck you built or are building (loose railing, sagging framing, someone hurt): forward to your phone, and tell the caller to keep everyone off the deck. (2) Everything else (new deck plans, replacements, repairs, "how much would it cost"): answer, ask your planning questions, book a consultation, and text the owner a summary. (3) Nobody gets a call back tonight for a quote. Voicemail can't follow those rules. A live answering service can follow some of them. Text-back catches hang-ups. AI answering can follow all three, for several callers at once.</p></div>

<p>Deck builders have it different from plumbers and roofers. Your after-hours calls aren't burst pipes. They're planners: people who've been scrolling deck photos for weeks and finally picked up the phone at 8:30 on a Tuesday. They're not in a hurry the way a flooded homeowner is, but they are calling more than one builder, and the one who gets them on the calendar first has the inside track.</p>

<h2>Do deck builders need an after-hours answering service?</h2>
<p>Check your own call log first: count calls after 5 p.m. and on weekends over the last three months, and look at spring separately. Then run the numbers:</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 3 of your 12 weekly calls come in evenings and weekends and go to voicemail.<br>
3 calls × 40% who book another builder before you call back = 1.2 lost callers<br>
1.2 × 70% who are real new projects = 0.84 lost leads<br>
0.84 × 30% close rate = 0.25 lost decks<br>
0.25 × $12,000 average deck = <strong>about $3,000 a week</strong> in projects going to whoever answered.</p></div>
<p>Even if you call everyone back at 7 a.m., some will already have a consultation booked with someone else. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it. The full formula, including the spring rush, is in our guide to ${A("/guides/missed-call-cost-for-deck-builders", "what a missed call costs a deck builder")}.</p>

<h2>Which after-hours deck calls are actually urgent?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your answering service, AI or spouse follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets a call tonight</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>A deck you built or are building: railing gave way, framing sagging, someone hurt</td><td>Caller told to keep everyone off the deck (and to call 911 if anyone is hurt); call forwarded to your phone</td><td>Owner or crew lead</td><td>Live call plus a text with name, address and what they said</td></tr>
<tr><td>Current job: open footing holes, a tarp or materials blown around, a delivery problem</td><td>Forwarded if it's a safety issue; otherwise message taken and first call in the morning</td><td>Owner, only if safety</td><td>Text flagged urgent</td></tr>
<tr><td>Someone else's old deck feels soft or wobbly</td><td>Told to stay off it until it's checked; inspection or repair visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>"We want a new deck this summer"</td><td>Planning questions asked; consultation booked; photos requested by text</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>"How much does a deck cost?"</td><td>Only a range you've approved, if any; consultation offered</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Board replacement, stain or refinish, stairs</td><td>Details and photos taken; visit or callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Supplier, sub or sales call</td><td>Message taken</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>

<h2>What should an evening caller hear?</h2>
<p>The caller isn't panicking. They want to feel like they reached a real company, get their questions noted and walk away with a time. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company]. Are you calling about a new deck, a repair, or a deck we're working on now?"</li>
<li><strong>If it's a safety problem on your job:</strong> "Okay. Please keep everyone off the deck for now. If anyone is hurt, call 911 first. I'm connecting you to [owner] right now."</li>
<li><strong>If it's a new deck:</strong> "Great. A few quick questions so we come prepared." Then ask what's there now, roughly how big and how high off the ground, wood or composite, any date they want it done by, whether there's an HOA, and who'll be making the decision.</li>
<li><strong>Book it:</strong> "We'd like to see the yard. Does Thursday evening or Saturday morning work, when you can both be there?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If you can, reply with a couple of photos of the back of the house."</li>
</ul>
<p>What not to do: quote a firm price, promise a start date before you've checked your build calendar, or guess whether a permit is needed. Those are for you after the site visit.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds over coffee, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 8:14 p.m. Dana, 27 Birch Ln. Wants to replace a 15-year-old pressure-treated deck, about 12x16, 3 ft off the ground, boards soft by the door. Leaning composite. Wants it done before a June graduation party. HOA approval needed. Sent 2 photos. Booked consultation Sat 10 a.m., both owners home. Callback (555) 010-0147.</p></div>
<p>A note like that lets you walk in knowing the size, the material, the deadline and the HOA question. Safety calls get the same text plus the live forward, so even if you miss the forwarded call, you know who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI for evening deck calls</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books consultations?</th><th>Two calls at once?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Planners calling three builders book whoever answers</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through safety calls</td><td>Often takes a message instead</td><td>Usually</td><td>Long design calls run up per-minute bills</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes</td><td>Only works if the homeowner answers the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many deck builders the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Text suits deck buyers well, because a photo of the old deck says more than five minutes of description. Some homeowners, often older ones, won't talk to an AI but will happily text; our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two.</p>
<p>A good live answering service is a fair choice too, if your callers expect a human voice. Ask how they bill long calls and whether they can book into your calendar or only take messages. Prices are compared in our ${A("/guides/deck-builder-answering-service-cost", "deck builder answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start) and your planning questions.</li>
<li>Call your own after-hours line three times: once as a railing that just gave way on a deck you built, once as a couple planning a composite deck, once as a price shopper.</li>
<li>Check what happened: did the safety call get forwarded? Did the planner get a booked time and a text? Did you get a readable summary?</li>
<li>Have your spouse or a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try this on ours right now: call our AI receptionist demo line at {{DEMO}}, say you want a 12x16 composite deck before summer, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/deck-builders/ai-answering-service", "AI answering for deck builders")} with your rules: it answers 24/7, takes several calls at once, asks your planning questions, books consultations, texts you a summary and forwards safety calls the way you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as an after-hours emergency for a deck builder?", "Very little. A good rule: a safety problem on a deck you built or are building, like a railing that gave way, sagging framing or someone hurt, gets forwarded to your phone. New deck plans, repairs and price questions get answered, booked and summarized in a text you read in the morning."],
      ["Should a deck builder answer the phone at night?", "You don't have to personally. Set rules so every evening call gets answered and booked, and only safety calls on your own jobs get forwarded. The goal is that no planner hits voicemail and books another builder before you call back."],
      ["What questions should be asked on an evening deck call?", "What's there now, roughly how big and how high the deck will be, wood or composite, any date they want it finished by, whether there's an HOA, and who makes the decision. Then book a consultation when the decision-makers can both be there and ask for photos by text."],
      ["Should after-hours staff give deck prices?", "Not a firm price. Whoever answers, human or AI, can share a range you've approved if you want, but the real number comes after you've seen the yard, the height and the access. Price-shoppers still get offered a consultation."],
      ["Is an AI receptionist good for after-hours deck calls?", "It can be, because it answers several calls at once, asks your planning questions, books consultations and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back. Test it with a few fake calls before you rely on it."],
      ["How many deck builder calls come after hours?", "There's no reliable deck-specific figure. Count calls after 5 p.m. and on weekends in your own call log over the last three months, and check spring separately, since that's when evening planning calls pile up."],
    ],
  },

  // ---------------------------------------------------------------- 3. Spring rush playbook
  {
    slug: "deck-builder-busy-season-playbook",
    path: "/guides/deck-builder-busy-season-playbook",
    title: "Deck Builder Busy Season Playbook: Win the Spring Rush",
    description: "A plan for the late-winter and spring deck rush: how many leads you need to fill the season, answering calls, consultation backlog, follow-up and reviews.",
    h1: "Deck builder busy season playbook: how to handle the late-winter and spring booking rush",
    lede: "In the spring rush, many deck builders get more inquiries than they have build slots, so the goal isn't more leads. It's answering every call, qualifying on the first conversation, booking consultations fast and filling the season with the right projects. Here's a month-by-month plan, with the math to work out how many leads you actually need.",
    eyebrow: "Deck builder season", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the spring rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> work out how many decks your crews can build this season, then how many consultations and calls that takes. With example numbers, one crew needs about 67 answered calls to fill 14 build slots, and a spring rush can bring around 190 calls in eight weeks. You'll have more leads than slots, which is good, but only if you answer them: missed calls don't leave you with fewer leads, they leave you with whichever leads were left over. Before the rush, set up answering and text-back and tidy your Google profile. In the rush, qualify on the call, book consultations within days, send proposals fast and follow up. When you're full, run a waitlist with honest start dates.</p></div>

<p>You know the pattern: the phone is quiet in December, then sometime in late winter everyone decides this is the year for the new deck. By April you're building all day, doing consultations at night and writing proposals at midnight. This is a plan to pin up before it starts, built around the part most deck builders lose: the phone and the follow-up.</p>

<h2>When is deck building busy season?</h2>
<p>It depends on your climate, so look at your own call log and signed contracts from last year. Broadly, homeowners plan in winter and want to build in spring and summer. ${DECKS_COM()} says winter is a slower season for contractors, who may offer pre-season incentives, and that high-quality contractors can be booked 6 to 9 or even 12+ months out. That article is from 2021 and written for homeowners, so treat it as a picture of the pattern, not a forecast for your town.</p>
<p>Our examples assume a normal week of 12 calls doubling to 24 calls a week during an eight-week spring rush. Swap in your own numbers.</p>

<h2>How many deck leads do you need to fill the season?</h2>
<p>Start from what you can build, not from how many leads you want. Then work backward:</p>
<div class="callout"><p><strong>Season math (example numbers, swap in yours):</strong><br>
Build slots = crews × weeks in your build season ÷ weeks per deck<br>
1 crew × 28 weeks ÷ 2 weeks per deck = <strong>14 decks</strong><br>
Consultations needed = build slots ÷ close rate = 14 ÷ 30% = <strong>about 47 consultations</strong><br>
Answered real leads needed = consultations ÷ share who are real projects = 47 ÷ 70% = <strong>about 67 answered calls</strong><br><br>
Rush supply: 24 calls a week × 8 weeks = <strong>192 calls</strong>. At 14 decks × $12,000, the season is worth about $168,000 to that one crew.</p></div>
<p>So the rush brings far more calls than one crew needs. That changes the goal. You can be picky: favor the projects you build best, the neighborhoods close to home, the sizes that fit your crew. But you can only pick from the calls you answer. If a third of spring calls go to voicemail, the homeowners who keep dialing until somebody picks up aren't always the ones you wanted. The ${A("/tools/missed-call-calculator?trade=deck-builders", "missed call calculator for deck builders")} shows what your own spring misses cost.</p>

<h2>The deck season playbook, month by month</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Consultations and proposals</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>December to January (before the rush)</td><td>Set overflow: you first, then AI or a service for second calls, job-site hours and evenings. Turn on missed-call text-back.</td><td>Write your planning questions and a booking text. Set weekly consultation blocks (two evenings and Saturday morning, say).</td><td>Check your Google profile: name, category, hours, service area, phone. Add photos of last season's decks.</td></tr>
<tr><td>February to March (calls start climbing)</td><td>Answer everything; book on the call instead of "I'll call you back."</td><td>Ask for photos by text before every visit. Group visits by area. Proposals out within a few days.</td><td>Post a short update: "Now booking spring and summer builds in [towns]."</td></tr>
<tr><td>April to May (peak)</td><td>Keep overflow on all day; you're on site.</td><td>Follow up every open proposal by text and call. Start a waitlist with honest start weeks once you're full.</td><td>Reply to every review. Ask each finished customer for a Google review the day the deck is done.</td></tr>
<tr><td>June onward (building)</td><td>Callers now are for late summer and fall; tell them when you can start.</td><td>Offer fall start dates and repair or refinish work to people you can't fit.</td><td>Keep adding finished-deck photos; they sell next year's rush.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, qualify on the first call</h2>
<p>The biggest leak in a rush week is "I'll call you back." The homeowner keeps dialing, and the next builder who answers books the visit. Whoever picks up, you, your spouse, an answering service or AI, should end every new-project call with a booked consultation or a clear next step, plus a text confirming it.</p>
<p>The first call is also where you qualify, so you don't spend Saturday mornings on projects you won't win. Ask what's there now, the rough size and height, wood or composite, the deadline, HOA, and who decides. A caller who wants a 400-square-foot composite deck by Memorial Day in a town 90 minutes away is useful to know about before you drive there.</p>
<p>TableTurnerr sets this up for deck builders: AI answering that takes several calls at once and asks your questions, plus text-back for hang-ups. For the evening side, see our ${A("/guides/after-hours-calls-for-deck-builders", "rules for after-hours deck calls")}.</p>

<h2>Consultations: keep the backlog honest</h2>
<p>A consultation backlog grows quietly. Run this before the rush:</p>
<div class="callout"><p><strong>Backlog math (example numbers):</strong> 24 calls a week × 70% real projects = about 17 consultation requests a week. If you can do 8 visits a week, the waitlist grows by about 9 a week (16.8 − 8 = 8.8). After four weeks (4 × 8.8), around 35 homeowners are waiting for a visit.</p></div>
<p>Ways to keep it moving:</p>
<ul>
<li><strong>Photos first.</strong> Ask for photos and rough measurements by text, then give a ballpark range before the visit. People outside your range sort themselves out.</li>
<li><strong>Visits by area.</strong> Put same-neighborhood visits on the same evening.</li>
<li><strong>Both decision-makers there.</strong> A visit with one spouse often turns into a second visit.</li>
<li><strong>Say the wait out loud.</strong> "Our next opening is the 14th" keeps most people. Silence loses them.</li>
</ul>

<h2>Proposals and follow-up in the rush</h2>
<p>${TREX_HIRE()} tells homeowners to ask for proof of a contractor's license and liability insurance, and to expect start and completion dates in the proposal. Have both ready to send with every proposal; it's an easy way to look more organized than the builder who sends a number in a text.</p>
<ul>
<li><strong>Proposal out fast:</strong> within a few days of the visit, by email and text.</li>
<li><strong>Start window in writing:</strong> the week you can start, not "spring".</li>
<li><strong>Follow-up sequence:</strong> a text two days later, a call around day five, a final text around day ten. Homeowners comparing three bids often pick whoever stayed in touch.</li>
</ul>
<p>The exact timing and wording are in our ${A("/guides/deck-estimate-follow-up", "deck estimate follow-up guide")}.</p>

<h2>Google profile and reviews before the rush</h2>
<p>Homeowners search "deck builder near me" and look at photos and reviews before they call. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Do the profile work in winter, not in April:</p>
<ul>
<li><strong>Do</strong> add real photos of finished decks, and keep hours and service area current. Our ${A("/guides/google-business-profile-for-deck-builders", "Google Business Profile guide for deck builders")} covers setup.</li>
<li><strong>Do</strong> ask every finished customer for a Google review by text with a direct link. No discounts for reviews and no filtering out unhappy customers; both break Google's rules. See ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get more Google reviews as a deck builder")}.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of the rush. Edits like that can trigger re-verification at the worst time.</li>
</ul>

<h2>When you're booked out: run a waitlist, not voicemail</h2>
<p>Being booked through July is a good problem, but don't stop answering. Every caller you can't fit gets a real answer: your next start window, a fall build, or a smaller job like a refinish or railing replacement. Keep their details; the people you couldn't fit in May are your first calls in the slow months. Our ${A("/guides/deck-builder-slow-season-marketing", "slow season marketing guide for deck builders")} covers turning them into winter bookings.</p>

<h2>Where we fit</h2>
<p>${WHO} For deck builders we set up the rush-season side: AI answering that takes several calls at once and books consultations, missed-call text-back, proposal follow-up texts, Google review requests after every finished deck and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is busy season for deck builders?", "In most climates homeowners plan in winter and want to build in spring and summer, so calls climb from late winter and peak in spring. Check your own call log and signed contracts from last year, since timing depends on your climate."],
      ["How many leads does a deck builder need for the season?", "Work backward from build slots. With example numbers, 1 crew building one deck every 2 weeks over a 28-week season has 14 slots. At a 30% close rate that takes about 47 consultations, and at 70% real projects, about 67 answered calls."],
      ["How do I handle too many deck leads in spring?", "Answer every call and qualify on the first conversation: what's there now, size, height, material, deadline, HOA and who decides. Ask for photos first, give a ballpark range, group visits by area, and tell people your honest next opening instead of going quiet."],
      ["What should a deck builder do when booked out?", "Keep answering. Give every caller your real next start window, offer fall builds or smaller jobs like refinishing, and keep their details. People you couldn't fit in spring are your first calls in the slow months."],
      ["When should a deck builder ask for reviews?", "The day the deck is finished, by text, with a direct link to your Google review page. Ask every customer the same way. Don't offer discounts for reviews and don't filter out unhappy customers; both go against Google's rules."],
      ["Should I change my Google profile during the spring rush?", "Keep photos, hours and posts fresh, but avoid changing your business name, address or category during the rush, since edits like that can trigger re-verification at the worst time. Do bigger profile work in winter."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: deck builders
  {
    slug: "google-business-profile-suspended-deck-builder",
    path: "/guides/google-business-profile-suspended-deck-builder",
    title: "Google Business Profile Suspended? Deck Builder's Fix Guide",
    description: "Why deck builders' Google profiles get suspended or stuck unverified: shown home addresses, keyword names, extra listings, video fails. How to fix and appeal.",
    h1: "Deck builder's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Deck builder profiles usually get suspended for a public home address on a business customers never visit, a name stuffed with keywords like \"Composite Decks & Pergolas Boise\", a second listing for fences or another town, or a P.O. box address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: Google wants one live, unedited take of at least 30 seconds showing where you're based, your tools, and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my deck company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For deck builders, these are the rules in ${G_GUIDE()} that trip people up most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home or shop address showing, though customers never come there</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas instead.</td></tr>
<tr><td>"Ridgeline Decks - Composite Deck Builder, Pergolas &amp; Patios Boise"</td><td>"Including unnecessary information in your business name isn't permitted." Google's examples rule out service details, location notes and taglines.</td><td>Use only the name on your license, truck, yard signs and invoices: "Ridgeline Decks". Put services and certifications in your description, services list and photos.</td></tr>
<tr><td>A second listing for your fence or patio side, or one per town</td><td>"There should only be one profile per business."</td><td>Keep one profile. Add fences, pergolas and patios as services and the towns as service areas.</td></tr>
<tr><td>A UPS Store box, P.O. box or virtual office suite</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a rented mailing address where you don't operate isn't eligible.</td><td>Use the address you really run the business from, usually home or a shop, and hide it.</td></tr>
<tr><td>A tracking or lead-company number that rings somewhere else</td><td>"The phone number must be under the direct control of the business," and numbers that redirect to landing pages aren't allowed.</td><td>Use a local number that rings you.</td></tr>
<tr><td>A service area stretched across the whole region</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from where you're based.</td><td>Trim to the towns you really build in.</td></tr>
</tbody>
</table>

<h2>Why deck builder profiles get a closer look</h2>
<p>Most deck builders run from a home office or a shop with a lumber pile out back. There's no showroom, no sign over a door, and the "office" is the truck. From Google's side, that looks a lot like the businesses its rules are written against: no storefront, an address nobody visits, sometimes a name built for search instead of the one on the license. You can be completely legitimate and still trip the same wires.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, the name on your paperwork, and the towns you serve listed as service areas. Don't copy a competitor in the map results who has "Best Deck Builder" in their name. Fighting keyword names with a keyword name puts your own profile at risk.</p>

<h2>How to fix a suspended deck builder profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove the extra fence or town listing. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills (electricity, phone, water, internet). The name and address should match the profile. A contractor license or a deck permit pulled in your business name helps show you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed deck contractor based in Meridian, serving homeowners in the Boise area. We removed 'Composite Deck Builder, Pergolas &amp; Patios Boise' from the name to match our license, hid our home address and deleted a separate listing we made for our fence work. Attached: LLC registration, contractor registration and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> don't resend the same thing. Gather evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says that when your account is restricted, the profiles you manage are suspended and you can't create or claim others. Deal with the account first, then the profile.</p>

<h2>Stuck unverified: what a deck builder's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many deck builders get offered a video recording. ${G_VIDEO()} sets the rules:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at your business address. Google says to avoid filming empty land or places without clear markers.</li>
<li><strong>Your equipment.</strong> The professional tools you use: miter saw, post-hole auger, framing nailer, ladders, a trailer with lumber or composite boards.</li>
<li><strong>Proof you run it.</strong> Yourself doing the work or getting into business-only assets, such as unlocking a branded truck or trailer. Google also accepts showing a business permit, invoice or utility bill that matches the name on your profile.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private details, or other people's faces.</li>
</ul>
<p>If it comes back "Not successful", tap Review issues, then record a new video with everything from the first one plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through it, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most codes arrive within 14 days and expire after 30. Don't change your name, address or category while you wait, or the code won't work.</p>

<h2>What does a week offline cost a deck builder?</h2>
<div class="callout"><p><strong>Example (example numbers, swap in yours):</strong> say your profile brought 8 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are real deck projects and 30% of those sign at $12,000: 8 × 60% × 30% × $12,000 = about <strong>$17,300 a month</strong>, or roughly $4,000 a week.</p></div>
<p>Timing makes it worse. A profile that goes dark in February or March can cost you a big share of your spring bookings. While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and text past customers to ask for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Ridgeline Decks LLC", the profile should say "Ridgeline Decks".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free call with us going through the profile and verification steps together, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a deck builder faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/deck-builders/google-business-profile", "Google Business Profile management for deck builders")} keeps the profile inside the rules and posts your finished decks. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-deck-builders", "Google Business Profile for deck builders")}.</p>
`,
    faq: [
      ["Why was my deck company's Google Business Profile suspended?", "Common causes for deck builders are a home or shop address shown on a service-area business, extra words in the name like services, materials or towns, a second listing for fence work or another town, a P.O. box or virtual office address, or a phone number that rings somewhere else. The appeals tool shows the reason Google gave."],
      ["Can I have separate Google profiles for my deck and fence work?", "Not if it's the same business. Google says there should be one profile per business. Add fences, pergolas and patios as services on your one profile, and list the towns you work in as service areas."],
      ["Can I put Composite Decks or my town in my Google business name?", "No. Google doesn't permit unnecessary information in the business name, including service details, location notes and taglines. Use the name on your license, truck and invoices, and put services in your description and services list."],
      ["What should a deck builder show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, the tools you work with, like saws, an auger and a trailer, and proof you run the business, such as unlocking a branded truck or showing a permit or invoice in your business name. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. Fix the cause before you appeal, and if it's denied, bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my deck company's profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
