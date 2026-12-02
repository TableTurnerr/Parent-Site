// Garage door "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in garage door owners' own words).
// Each page answers a search a garage door owner makes when money is slipping away, does the math with example numbers
// the owner can swap for their own (the same examples as the free tools' garage-door-repair preset in
// app/lib/trade-presets.ts: $350 average repair, 40 calls a week, 55% booked, cold snap as the busy spell), credits other
// options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. garage-door-estimate-follow-up: "how to follow up on a garage door quote", "garage door estimate follow up text",
//    "customer didn't buy the new garage door", "garage door sales close rate", "how to sell more garage door installs".
//    Intent: most garage door calls are repairs fixed on the first visit, but new doors and openers are quoted and stall
//    at "we'll think about it" or "getting other quotes". The generic page (/guides/how-to-follow-up-on-an-estimate) is
//    linked, not repeated: this one covers door and opener quotes, comparing door quotes, HOA approval, repair-vs-replace,
//    and the close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=garage-door-repair.
// 2. revive-old-garage-door-estimates: "old garage door quotes", "unsold garage door estimates", "garage door lead
//    reactivation", "follow up on old garage door leads". Intent: owner has 6-24 month old door and opener quotes plus
//    tech notes on repair invoices (worn rollers, frayed cables, one of two springs replaced, old opener) and wants to work
//    them without spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=garage-door-repair.
// 3. garage-door-slow-season-marketing: "garage door slow season", "garage door business slow", "garage door marketing
//    winter", "how to keep garage door techs busy". Intent: owner wants a plan for the quiet weeks between cold snaps and
//    the install season. The existing /guides/garage-door-marketing-ideas (ranked channels, 30/60/90 plan) is linked, not
//    repeated: this one is about finding and filling slow weeks. Magnet: free Google Maps audit.
//
// Sources read 2026-12-01/02: Fixr overhead garage door installation cost (updated 2025-01-31: $993 national average for a
// new sectional steel door installed, $700-$2,000 range); Inch Calculator garage door cost guide (page shows "updated
// Aug 21, 2023": about $1,200 average to replace an existing door, $500-$3,000 typical range); Inch Calculator garage door
// opener cost (page shows "updated Aug 16, 2023": $350 national average, $225-$850 typical); Clopay spring system buying
// guide (average door opens and closes about 1,500 times a year; signs of a worn spring); Workiz garage door winter
// marketing blog (updated 2026-11-26: winter "used to be" the slow season, keeping techs busy in January and February
// after the holiday rush, cut spend on broad "new garage door" terms during deep cold snaps); 47 CFR 64.1200(c)(1) via Cornell LII (no
// telephone solicitations before 8 a.m. or after 9 p.m. local time).
// Fact-check 2026-12-02: the 16% same-day follow-up figure (The Valley Marketing Group) and the Hatch 163,212-campaign
// figure (Growigami) were cut: re-fetched, neither page states them any more.
// Left out as unverifiable: spring cycle ratings (only retailer listings found; Amarr and HomeGuide pages returned 403),
// a "30% more door failures in winter" figure (press release with no original source), garage door spring replacement
// averages (This Old House, HomeAdvisor and HomeGuide returned 403; only search summaries were seen), any garage-door
// "normal" close rate (no source found; owners are told to count their own), and a national slow-season month (no
// consistent data found; owners are told to check their own job history).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_DOOR = (t = "Fixr") => A("https://www.fixr.com/costs/overhead-garage-door-installation", t);
const INCH_DOOR = (t = "Inch Calculator") => A("https://www.inchcalculator.com/garage-door-cost-guide/", t);
const INCH_OPENER = (t = "Inch Calculator") => A("https://www.inchcalculator.com/cost-to-install-garage-door-opener/", t);
const CLOPAY = (t = "Clopay") => A("https://www.clopaydoor.com/residential/buyingguide/garage-door-spring-system", t);
const WORKIZ = (t = "Workiz") => A("https://www.workiz.com/blog/garage-doors/marketing-ideas-for-winter-season", t);
const CFR = (t = "Federal rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "garage-door-estimate-follow-up",
    path: "/guides/garage-door-estimate-follow-up",
    title: "Garage Door Estimate Follow-Up: Texts That Sell New Doors",
    description: "How to follow up on a garage door quote for new doors and openers: a 6-touch text and call plan, texts to copy, and what 10 points of close rate is worth.",
    h1: "How to follow up on a garage door quote (new doors and openers)",
    lede: "Most garage door calls are repairs you fix on the first visit, so the money leaks on the jobs you quote: new doors and new openers. Follow up on those with six short touches over about ten days, each one useful, and stop the moment the customer replies. On 20 door quotes a month at a $1,200 example ticket, every 10 points of close rate is two more doors a month.",
    eyebrow: "Garage door sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your garage door quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text within an hour of sending the quote, call the next day, send photos on day 2, help them compare door quotes on day 4, offer a smaller option on day 7 and send a polite "keep it open or close it out?" text on day 10. Every touch should answer a question, show a photo or offer an install date, never just "checking in". Stop the moment they reply. If you send 20 door quotes a month, moving your close rate from 30% to 40% is two more doors a month: about $2,400 at a $1,200 example ticket, or $28,800 a year.</p></div>

<p>A broken spring or a door off its track is a same-day sale. The homeowner needs the car out and you're standing in the driveway. A new door is different. Your tech says "this door is 25 years old, the bottom section is rusted through and the opener is on its last legs", leaves a quote for a new insulated door and opener, and the homeowner says they'll talk it over. Then nothing.</p>

<p>That quiet is rarely a no. They're waiting on a second quote, picking a color with a spouse, checking with the HOA, or waiting for a paycheck. Whoever stays in touch, politely and usefully, tends to get the door. For the plain version that fits any trade, see our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")}. This page is the garage door version.</p>

<h2>Why don't customers buy after a garage door quote?</h2>
<ul>
<li><strong>The repair got it working.</strong> You fixed the spring, the door goes up and down, and the urgency is gone. The rusted panel can wait another year in their mind.</li>
<li><strong>They're comparing quotes they can't compare.</strong> One quote says "16x7 insulated steel door". Yours lists the gauge, the insulation, new tracks, new springs, haul-away and the warranty. The cheaper one looks better until someone explains the difference.</li>
<li><strong>Style and color.</strong> It's the biggest moving part on the front of the house, so people want to see it before they commit.</li>
<li><strong>HOA approval.</strong> If they have an HOA, they may need sign-off on the style or color first.</li>
<li><strong>Budget.</strong> A door and opener together is a real bill. ${FIXR_DOOR()} puts a new sectional steel door at a $993 national average installed, in a $700 to $2,000 range (updated January 2025). Add an opener and the number climbs: ${INCH_OPENER()} lists a $350 national average for an installed opener (that page was last updated in 2023).</li>
</ul>
<p>Most shops send the quote and wait. Ask around and most owners will admit it: follow-up happens when someone remembers, usually after the rush is over and the homeowner has already picked someone else.</p>

<h2>How much is a better garage door close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = quotes a month × close-rate lift × average quoted job</strong></p>
<p><strong>Worked example (example numbers, the same ones our free tools use):</strong> you take 40 calls a week and book 55%, so about 22 jobs a week. If one job in five ends with a new door or opener quote, that's about 4.4 quotes a week, or roughly 19 a month. Call it 20.</p>
<p>Say your average quoted job is $1,200, close to ${INCH_DOOR("Inch Calculator's")} $1,200 average for replacing an existing door. You close 30% today: 6 doors a month.</p>
<p>Lift that to 40%: 20 × 0.10 = 2 more doors a month. 2 × $1,200 = <strong>$2,400 more a month</strong>, or <strong>$28,800 a year</strong>.</p>
<p>Mostly opener quotes? Use $350 instead: 2 × $350 = $700 a month. That's revenue, not profit, so multiply by your own margin.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs sold (out of 20 quotes)</th><th>Monthly revenue at $1,200</th><th>Change vs 30%</th></tr></thead>
<tbody>
<tr><td>20%</td><td>4</td><td>$4,800</td><td>-$2,400</td></tr>
<tr><td>30%</td><td>6</td><td>$7,200</td><td>-</td></tr>
<tr><td>40%</td><td>8</td><td>$9,600</td><td>+$2,400</td></tr>
<tr><td>50%</td><td>10</td><td>$12,000</td><td>+$4,800</td></tr>
</tbody>
</table>
<p>There's no trustworthy national "normal" close rate for garage door quotes, so don't chase one. Count your own: quotes sent and quotes sold over the last 90 days. If you can't say how many got more than one follow-up, that's the first thing to fix.</p>

<h2>The 6-touch garage door quote follow-up plan</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms the quote, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A person to ask questions</td></tr>
<tr><td>3</td><td>Day 2</td><td>Text with photos</td><td>What you found, and a door like theirs</td></tr>
<tr><td>4</td><td>Day 4</td><td>Text</td><td>How to compare door quotes</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call</td><td>Options if budget is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Fill in anything in brackets, and cut anything that isn't true for your business.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent the quote for the new door on [street]: [insulated steel, color], new tracks and springs, removal of the old door, and [opener model] with battery backup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the garage door quote. No rush. I just want to make sure it all makes sense, especially the difference between the insulated and non-insulated options. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 2: show them</h3>
<blockquote class="callout"><p>Hi [first name], here are the photos from the visit: the rust on the bottom section and the worn rollers. I also attached a photo of a [color] door we put on a house like yours, so you can see how it looks. Questions about any of it?</p></blockquote>
<p>Only use photos of other customers' homes with their OK. A picture of a finished door does more than any sales line, and it helps them show a spouse or the HOA.</p>

<h3>Touch 4, day 4: help them compare</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing garage door quotes, check that each one lists the steel thickness, the insulation, whether the springs and tracks are new or reused, whether the opener is included, haul-away of the old door and the warranty in writing. Happy to go through ours line by line. If you have an HOA, I can send the spec sheet for their approval.</p></blockquote>

<h3>Touch 5, day 7: second call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again from [Company]. If the number didn't fit the budget, I can price a non-insulated door, keep your current opener if it's in good shape, or do a repair that buys you some time. Call or text me at [number].</p></blockquote>
<p>An honest "you can get another year out of this door" is fine to offer. It earns the replacement later, and usually a referral.</p>

<h3>Touch 6, day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your garage door quote open or close it out for now? Either answer is fine, and thanks again for having us out.</p></blockquote>
<p>This one often gets the reply the others didn't. People find "no thanks" easier than silence, and some write back "actually, can you do next week?" If the door has to be ordered, tell them the real lead time when they say yes.</p>
<p>Why six touches? One text is easy to miss and one call is easy to let ring. Six gives a busy homeowner several chances to answer, at different times and in different ways, without crossing into nagging. If your customers reply sooner, stop sooner. Track which touch gets the most replies and adjust.</p>
<p>No answer after day 10? Don't delete them. Tag the reason if you know it (price, timing, HOA) and move them to a long-term list. Our guide to ${A("/guides/revive-old-garage-door-estimates", "reviving old garage door estimates")} covers what to send months later.</p>

<h2>What not to do when following up on a garage door quote</h2>
<ul>
<li><strong>No scare tactics.</strong> If the door is unsafe, say so once, plainly, on site. Don't text "your door could fall any day" to push a sale.</li>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it's true, for example a real supplier price increase you can show.</li>
<li><strong>Don't trash the other company.</strong> Compare what's included, not people.</li>
<li><strong>Stop on any reply,</strong> honor STOP right away, and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works for contractors")}.</li>
<li><strong>Save the review ask for after the install.</strong> Send it to your Google profile only, with nothing offered in exchange. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "getting more Google reviews for a garage door company")} covers timing.</li>
</ul>

<h2>How do I make garage door quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> A dispatcher or office manager who works the open-quote list every morning beats software nobody opens.</li>
<li><strong>Your field software.</strong> Jobber, Housecall Pro, ServiceTitan and Workiz all track quotes, and some send follow-ups depending on the plan. If your team lives in one, start there. Our ${A("/guides/best-crm-for-garage-door-companies", "best CRM for garage door companies guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the customer replies.</li>
</ol>
<p>The third one is what we set up at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox. Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=garage-door-repair", "garage door estimate follow-up text generator")} writes the whole sequence with your business name in it, ready to paste into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/garage-door-repair/crm-automation", "CRM follow-up automation for garage door companies")}: quote sequences that stop on a reply, missed-call text-back, and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a garage door quote?", "Within an hour of sending it, with a short text confirming what's included. Call the next day, then space the rest of the touches over about ten days."],
      ["How many times should I follow up on a garage door estimate?", "About six touches over ten days works for most homeowners: four texts and two calls, each one useful. Stop as soon as they reply, and move quiet ones to a long-term list instead of deleting them."],
      ["What should I text a customer who didn't buy the new garage door?", "Give them something useful: photos of what you found, a photo of a similar door you installed, a checklist for comparing door quotes, or a smaller option. On day 10, ask whether to keep the quote open or close it out."],
      ["What is a good close rate for garage door quotes?", "There's no reliable national figure, so track your own: quotes sold divided by quotes sent over the last 90 days. Then measure whether a follow-up sequence moves it."],
      ["How much does a new garage door cost the customer?", "Fixr puts a new sectional steel door at a $993 national average installed, in a $700 to $2,000 range (updated January 2025). Insulation, size, style and an opener push it higher."],
      ["Should I offer a repair instead of a new door?", "If the door honestly has more life in it, yes. Customers remember the company that didn't oversell them, and they call back when it's time to replace."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-garage-door-estimates",
    path: "/guides/revive-old-garage-door-estimates",
    title: "Revive Old Garage Door Estimates: Who to Text, What to Say",
    description: "Revive unsold garage door and opener quotes, plus tech notes from old repairs: who to contact, texts to copy, consent rules, and what a 5% response is worth.",
    h1: "How to revive old garage door estimates (without spamming anyone)",
    lede: "Your unsold door and opener quotes, and the notes your techs left on old repair tickets, are the cheapest leads you have: you've stood in that garage and the customer knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk. If 5% of 200 book a visit and you close half, that's 5 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old garage door quotes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold door and opener quote from the last two years, plus every repair ticket where a tech wrote something like "rollers worn", "cables frayed", "replaced one spring, other is original" or "opener near end of life". Remove anyone who said no, hired someone else, moved or asked not to be contacted. Sort the rest by why they waited. Send each group one short message with a real reason to talk, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable quotes × 5% who book a visit × 50% close × $1,200 = $6,000, before counting the repair tickets.</p></div>

<p>Every garage door company has a pile of quotes that never closed. You paid for each of those leads already: the ad or the referral, the drive, the inspection, the write-up. The homeowner who got a new-door quote 14 months ago still has the same door, only older, and plenty of them never bought from anyone. Nobody called back.</p>

<p>Garage door companies also have a second pile most trades don't: repair tickets with a warning on them. Your tech fixed the spring and noted the rollers. Or replaced one of two springs because the customer didn't want to pay for both. Those notes are honest reasons to get back in touch.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/garage-door-estimate-follow-up", "6-touch garage door quote follow-up plan")} instead.</p>

<h2>Which old garage door quotes are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wanted to wait"</td><td>After the holidays, tax refund, spring</td><td>Yes, first</td><td>"You mentioned waiting until [spring]"</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>A non-insulated option, opener only, or financing if you offer it</td></tr>
<tr><td>Repair got it working</td><td>Fixed for now</td><td>Yes</td><td>The door is a year older; a check before cold weather</td></tr>
<tr><td>Tech left a note</td><td>Worn rollers, frayed cables, one old spring, aging opener</td><td>Yes</td><td>What the tech saw, and a fair price to fix it</td></tr>
<tr><td>Waiting on HOA</td><td>Approval pending</td><td>Yes</td><td>"Did the HOA sign off?"</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Bought elsewhere, said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest (6 to 12 months) and work back. Someone you quoted last spring remembers you. Someone from two years ago may need the street and what you found before it clicks.</p>

<h2>What should I say to revive an old garage door quote?</h2>
<p>Three rules: one honest reason, one question and an easy way out. Don't promise the old price unless you'll honor it. Offer to re-check the quote instead.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] we quoted a new door for your garage on [street] and you mentioned waiting until [after the holidays]. We're booking spring installs now. Want me to re-check the quote and hold a date? Reply STOP to opt out.</p></blockquote>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your garage door last year, budget was the sticking point. I can price a non-insulated door, or just the opener if the door itself has life left. Want me to send both? Reply STOP to opt out.</p></blockquote>
<p>Only mention financing if you really offer it.</p>

<h3>The tech-note text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we replaced the spring on your door in [month], our tech noted the other spring was original and the rollers were worn. Springs on the same door wear together, so it's worth a look before it gets cold. Want us to check it? Reply STOP to opt out.</p></blockquote>
<p>Keep it factual. You're passing on what your tech saw, not predicting a break. Doors work hard: ${CLOPAY()} says the average garage door opens and closes about 1,500 times a year, so a two-year-old note describes a door with roughly 3,000 more trips on it.</p>

<h3>The "cold snap coming" text (only when one really is)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Hard cold is forecast for [area] next week, which is when we get the most stuck-door calls. When we were at your place on [street], we noted [worn rollers]. Want us to come by before it hits? Reply STOP to opt out.</p></blockquote>
<p>Send it a few days ahead, not during the cold snap, when your trucks are already full. Our ${A("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")} covers the rush itself.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of the door. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and the fines are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your booking form or work order had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what's needed.</li>
<li><strong>Daytime only.</strong> ${CFR()} bar telephone solicitations before 8 a.m. or after 9 p.m. in the recipient's local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so someone answers every reply the same day. A revived lead who waits two days goes cold again.</li>
<li><strong>Say who you are</strong> in the first line: name, company, street. And honor STOP instantly, across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old garage door quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a visit × close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold door and opener quotes from the last two years. Remove the 100 who said no, bought elsewhere, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a visit: 200 × 0.05 = <strong>10 visits</strong>. You close half (they already know you): 10 × 0.50 = <strong>5 jobs</strong>. At a $1,200 example ticket (${INCH_DOOR("Inch Calculator's")} average to replace an existing door): 5 × $1,200 = <strong>$6,000</strong>.</p>
<p>Now the tech notes: 150 repair tickets with a warning on them, 8% book = 12 visits. If each one turns into a repair at the $350 average our free tools use as an example: 12 × $350 = <strong>$4,200</strong>.</p>
<p>Together: <strong>$10,200</strong> for a few hours of calls and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a visit</th><th>Visits (of 200)</th><th>Jobs at 50% close</th><th>Revenue at $1,200</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>2</td><td>$2,400</td></tr>
<tr><td>5%</td><td>10</td><td>5</td><td>$6,000</td></tr>
<tr><td>8%</td><td>16</td><td>8</td><td>$9,600</td></tr>
</tbody>
</table>
<p>Your list will behave differently. "We'll do it in spring" quotes revive better than quotes that never got a reply. Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=garage-door-repair", "unsold garage door estimate calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I stop old quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: price, timing, HOA, unknown.</li>
<li><strong>Make tech notes searchable.</strong> A note buried in a PDF invoice never gets used. Ask techs to pick from a short list: rollers, cables, single spring replaced, opener age, panel damage.</li>
<li><strong>Schedule touches</strong> at about 90 days, before the first cold weather and on the one-year mark.</li>
<li><strong>Review it monthly:</strong> how many revived, how many sold, which message got replies.</li>
</ol>
<p>A careful dispatcher with a spreadsheet can run this, and so can most field software if someone sets up the reminders. What breaks it is the cold snap, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage at TableTurnerr. For the same idea aimed at finished jobs, see ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and route every reply to one inbox. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/garage-door-repair/email-sms-campaigns", "text and email campaigns for garage door companies")}.</p>`,
    faq: [
      ["Is it worth following up on garage door quotes from a year ago?", "Often, yes. The customer still has the same door, only older, and many never bought from anyone. Start with quotes tagged \"wanted to wait\" or \"price\", and skip anyone who said no or bought elsewhere."],
      ["Can I contact customers based on notes from an old repair?", "Yes, if you have a way to contact them that they agreed to. Pass on what your tech actually saw, such as worn rollers or an original spring, offer a check and make it easy to say no."],
      ["Is it legal to text old garage door leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old garage door quote?", "Only if you're willing to. Door and opener prices change, so offer to re-check the quote rather than promising the old number."],
      ["When is the best time to reach out to old garage door leads?", "A few days before the first real cold weather, and before your install season. Don't send campaigns during a cold snap, when your trucks are already full."],
      ["How many old garage door quotes come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes booking a visit, use your own close rate and ticket, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "garage-door-slow-season-marketing",
    path: "/guides/garage-door-slow-season-marketing",
    title: "Garage Door Slow Season Marketing: Keep the Trucks Busy",
    description: "Garage door slow season marketing: find your own quiet weeks, then fill them with tune-ups, opener upgrades, old quotes, past customers and Google reviews.",
    h1: "Garage door slow season marketing: how to keep trucks busy between rushes",
    lede: "Garage door companies run on two calendars: repairs spike when cold snaps break springs and around the holidays, while new-door installs often slow in winter. The quiet weeks fall in between. Find yours in last year's jobs, then market to people who already know you: tune-ups, opener upgrades, old quotes, past customers and Google reviews.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a plan for your slow weeks?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull two years of jobs and find the weeks your calls drop. In those weeks, offer tune-ups to past customers, sell opener upgrades, work old door quotes and tech notes, ask every customer from the last rush for a Google review, post on your Google profile weekly and build pages for the jobs you want more of. Keep the phones answered the whole time, because the next cold snap starts overnight.</p></div>

<p>Ask ten garage door owners when their slow season is and you'll get several answers. Repair calls follow the weather: the first hard freeze brings broken springs, doors frozen to the slab and openers straining in the cold. Installs follow the homeowner's mood: people buy new doors when they're thinking about curb appeal, not when it's 10 degrees out.</p>

<p>${WORKIZ()}, a field software company, puts it this way in its winter marketing guide (updated November 2026): winter "used to be" the slow season for garage door companies. Its guide also asks how to keep techs busy in January and February after the holiday rush, and advises cutting ad spend on broad "new garage door" search terms during deep cold snaps, when people want a fix and not a sales visit. That matches what many owners describe: busy repair weeks, a post-holiday lull, and installs picking up when the weather turns.</p>

<p>For a full list of channels ranked by cost, see our ${A("/guides/garage-door-marketing-ideas", "garage door marketing ideas guide")}. This page is narrower: how to find your slow weeks and fill them.</p>

<h2>When is the slow season for garage door companies?</h2>
<p>There's no reliable national answer, so use your own data. It takes about 20 minutes:</p>
<ol>
<li>Export two years of jobs from Jobber, Housecall Pro, ServiceTitan, Workiz or your spreadsheet.</li>
<li>Count jobs by week, and split them into repairs and installs.</li>
<li>Mark the weeks below your average. Those are your slow weeks.</li>
<li>Note what came before them: a cold snap, a holiday, a mild stretch.</li>
</ol>
<p>Most shops find their slow weeks are predictable. A cold-climate shop might see a dip in late January and another in mild late spring weeks. A shop in the Sun Belt might see summer heat bring opener and spring calls and a dip somewhere else. Your job history knows; national guesses don't.</p>

<h2>How big is the hole to fill?</h2>
<div class="callout"><p><strong>Revenue lost in a slow week = (normal calls − slow-week calls) × booking rate × average job</strong></p>
<p><strong>Worked example (example numbers, the same ones our free tools use):</strong> a normal week brings 40 calls, you book 55% and the average repair is $350. In a slow week you get 28 calls.</p>
<p>12 fewer calls × 0.55 = 6.6 fewer jobs. 6.6 × $350 = <strong>$2,310 a week</strong>. Four slow weeks in a row is <strong>$9,240</strong> while the trucks, insurance and payroll cost the same.</p></div>
<p>That's the number your slow-season marketing has to beat. Most of what follows costs little, because it's aimed at people who already know you.</p>

<h2>What should a garage door company do when it's slow?</h2>

<h3>1. Tune-ups for past customers</h3>
<p>Your customer list is your best slow-week lead source. Offer a tune-up: lubrication, a balance test, and a check of rollers, cables, springs and the opener's safety reverse.</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We're doing garage door tune-ups for past customers this month: balance check, lube, rollers, cables and the opener's safety reverse, for [price]. Want a time? Reply STOP to opt out.</p></blockquote>
<p>Tune-ups fill gaps, and they turn up real repairs honestly: worn rollers, a fraying cable, a spring that's past its best. Write down what you find, with the date, so next season's message can be specific.</p>

<h3>2. Opener upgrades</h3>
<p>Openers are easy to sell when nothing's broken: battery backup for power outages, quieter belt drives for doors under a bedroom, keypads, and phone-controlled openers for people who want to check whether they closed the door. ${INCH_OPENER()} lists a $350 national average installed (page last updated 2023). A slow week is when you have time to explain options instead of rushing to the next emergency.</p>

<h3>3. Work old quotes and tech notes</h3>
<p>The new-door quotes from last year that said "maybe in spring" are your install pipeline. So are the repair tickets where a tech noted an original spring or worn rollers. Our guide to ${A("/guides/revive-old-garage-door-estimates", "reviving old garage door estimates")} has the texts and the consent rules. For quotes you send this month, use the ${A("/guides/garage-door-estimate-follow-up", "6-touch garage door quote follow-up plan")} so they don't sit.</p>

<h3>4. Google reviews from the last rush</h3>
<p>A cold snap leaves you with dozens of relieved customers who never got asked for a review because everyone was running. Ask them now. Send requests to your Google profile only, with nothing offered in exchange. For a sense of what a focused push can do, Presidential Roofing, a roofing client of ours, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "getting more Google reviews for a garage door company")} has the messages.</p>

<h3>5. Google profile posts and website pages</h3>
<p>Post every week: a finished install, a before-and-after, a quick note on what a balance test checks. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}. If your website has one page listing every town, build real pages for the services and towns you want more of, like spring repair or opener installation in a specific suburb. New pages take weeks to show up on Google, which is why slow weeks are when to build them.</p>

<h2>A slow-week plan for a garage door company</h2>
<table>
<thead><tr><th>When</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Week 1 of the lull</td><td>Reviews</td><td>Ask every customer from the last rush for a Google review. Start weekly Google profile posts.</td></tr>
<tr><td>Week 2</td><td>Past customers</td><td>Send the tune-up offer in batches of 20 to 40 a day. Book visits into open slots.</td></tr>
<tr><td>Week 3</td><td>Old quotes</td><td>Contact "wanted to wait" door quotes and tech-note tickets. Offer real install dates.</td></tr>
<tr><td>Week 4</td><td>Upgrades and pages</td><td>Opener upgrade offer to customers with older openers. Write one new service or town page.</td></tr>
<tr><td>Before the next cold snap</td><td>Phones</td><td>Make sure every call gets answered, after hours too. Check your Google profile hours.</td></tr>
</tbody>
</table>

<h2>Is slow-season garage door marketing worth it? The math</h2>
<div class="callout"><p><strong>Slow-season revenue = (past customers × share who book × tune-up price) + repairs found + (open quotes × share who buy × average door)</strong></p>
<p><strong>Worked example (example numbers):</strong> 500 past customers and 120 open door quotes.</p>
<p>Tune-ups: 3% book = 15 visits × $150 (example price) = <strong>$2,250</strong>. If one in three needs a repair at the $350 example average: 5 × $350 = <strong>$1,750</strong>.</p>
<p>Old quotes: 5% buy = 6 doors × $1,200 (example, close to ${INCH_DOOR("Inch Calculator's")} average to replace a door) = <strong>$7,200</strong>.</p>
<p>Total: <strong>$11,200</strong>, more than the $9,240 a four-week lull cost in the example above. Plus reviews: if 10% of the 500 leave one, that's <strong>50 new Google reviews</strong> before the next rush.</p></div>
<p>Swap in your own list size and prices. Even at half these rates, it's real work for a few hours of messages and calls.</p>

<h2>What doesn't work in the garage door off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale and the next rush starts without you.</li>
<li><strong>Deep discounts on new doors.</strong> They train customers to wait for your sale. A real install date or a free opener check is easier to stand behind.</li>
<li><strong>Blasting the whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
<li><strong>Letting calls go to voicemail.</strong> The first cold night of the season, the stuck-car calls go to whoever picks up. Our ${A("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")} covers that rush.</li>
</ul>

<h2>Where do you stand on Google before the next rush?</h2>
<p>A slow week is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your garage door company appears on Google across your service area and how your reviews stack up against the companies ranking above you. It's a quick way to see where you stand before you decide what to fix first.</p>

<h2>Where we fit</h2>
<p>${WHO} We run slow-season campaigns for garage door companies: tune-up and past-customer messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["When is the slow season for garage door companies?", "It depends on your area and your mix of repairs and installs. Repairs tend to spike in cold snaps and around the holidays, while installs often slow in winter. Count two years of your own jobs by week to find your quiet weeks."],
      ["How do garage door companies get jobs when it's slow?", "Mostly from people who already know them: tune-up offers to past customers, opener upgrades, old door quotes, notes from past repairs and referrals, plus weekly Google profile posts."],
      ["Should a garage door company stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, and marketing to your own customer list costs little. Just avoid broad new-door ads during cold snaps, when people want a fix."],
      ["What can garage door techs do in slow weeks?", "Tune-ups, roller and cable replacements found on those tune-ups, opener upgrades and installs booked from old quotes. Office time goes to review requests, Google posts and new website pages."],
      ["Is a slow week a good time to ask for Google reviews?", "Yes. After a cold snap you have a list of customers who never got asked. Send requests to your Google profile only, with nothing offered in exchange."],
      ["How much does a slow week cost a garage door company?", "Use this: (normal calls minus slow-week calls) × booking rate × average job. With example numbers of 12 fewer calls, 55% booked and a $350 average, that's $2,310 a week."],
    ],
  },
];
