// Electrician "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in electricians' own words).
// Each page answers a search an electrical contractor makes when money is slipping away, does the math with example
// numbers the owner can swap for their own (the same examples as the free tools' electricians preset in
// app/lib/trade-presets.ts: $350 average job, 40 calls a week, 50% close, storm outage week as the busy spell),
// credits other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. electrical-estimate-follow-up: "how to follow up on an electrical estimate", "panel upgrade quote follow up",
//    "customer didn't book EV charger install", "electrician quote follow up text", "how to close more electrical jobs".
//    Intent: most electrical calls are fixed on the visit, but the quoted jobs (panel and service upgrades, EV chargers,
//    standby generators, rewires) stall at "let me think about it". The generic page
//    (/guides/how-to-follow-up-on-an-estimate) is linked, not repeated: this one is about electrical quotes (options,
//    photos of the panel, permits and the utility, comparing bids) and does the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=electricians.
// 2. revive-old-electrical-estimates: "old electrical quotes", "unsold panel upgrade estimates", "electrician lead
//    reactivation", "follow up on old EV charger quotes". Intent: owner has a pile of 6-24 month old quotes and
//    technician recommendations and wants to work them without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=electricians.
// 3. electrician-slow-season-marketing: "electrician slow season", "slow months electrical business", "how to get
//    electrical jobs when it's slow", "electrical contractor off season marketing". Intent: owner wants a plan for
//    the quiet weeks. The existing /guides/electrician-marketing-ideas (ranked by cost per booked job) is linked, not
//    repeated: this one is about timing and what to sell when calls drop. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr electrical panel upgrade cost page (updated 2025-01-31: $3,000 national average,
// $1,500-$4,500 range, 200-amp upgrade $1,800-$4,500); Qmerit EV charger installation cost article (updated 2026-10,
// Qmerit's 2026 installation data: $1,700 average Level 2 install, $749-$2,500 range, panel upgrade adds $1,500-$3,000);
// IRS alternative fuel vehicle refueling property credit page (home charger credit for property placed in service
// 2023-01-01 to 2026-06-30, 30% up to $1,000); WebFX seasonal search trends for home services (published 2026-10-21,
// Ahrefs national search volumes Jan 2023-Dec 2024: "electrician near me" peaks July 117,931, low March 93,281;
// "emergency electrician" peaks December 8,775, low April 3,369; "electrical panel upgrade" peaks July 4,473, low
// September 3,628).
// From research/roofer-search-problems-2026-12-02.md (general, with its links): The Valley Marketing Group (16% same-day
// follow-up, citing a ServiceTitan report); Growigami (Hatch data: 163,212 campaigns, best response with 7 messages over
// 7 days).
// Left out as unverifiable: a standby generator national average (search results ranged from about $7,000 to $25,000
// across lead-generation and vendor sites that disagree; no single page was fetched and checked), any
// electrician-specific "normal" close rate on quotes (no source found; owners are told to count their own), and whether
// any federal home charger credit applies after 2026-06-30 (the IRS page links FAQs we did not read; the guide only
// says the dated window shown on the IRS page has passed and tells owners not to use credits as a hook).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_PANEL = (t = "Fixr") => A("https://www.fixr.com/costs/install-electrical-circuit-panel-upgrade", t);
const QMERIT = (t = "Qmerit") => A("https://qmerit.com/blog/understanding-your-ev-home-charging-station-costs-for-installation/", t);
const IRS_30C = (t = "the IRS") => A("https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit", t);
const WEBFX = (t = "WebFX's seasonal search data") => A("https://webfx.com/blog/home-services/seasonal-search-trends/", t);
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "electrical-estimate-follow-up",
    path: "/guides/electrical-estimate-follow-up",
    title: "Electrical Estimate Follow-Up: Texts That Close Panel Jobs",
    description: "How to follow up on an electrical estimate for panel upgrades, EV chargers and generators: a 6-touch text and call plan, texts to copy, and what it's worth.",
    h1: "How to follow up on an electrical estimate (panels, EV chargers, generators)",
    lede: "Most electrical calls get fixed on the visit, so the money leaks on the jobs you have to quote: panel and service upgrades, EV chargers, standby generators and rewires. Follow up on those with six short touches over about ten days, each one useful, and stop the moment the customer replies. On 20 quotes a month at a $3,000 example ticket, every 10 points of close rate is two more jobs a month.",
    eyebrow: "Electrical sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your electrical quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you send the quote, call the next day, send panel photos on day 3, help them compare bids on day 5, call once more on day 7 with a cheaper option, and on day 10 ask whether to keep the quote open or close it out. Every touch should answer a question, show a photo or offer a real install date, never just "checking in". Stop the moment they reply. With example numbers (20 quotes a month, $3,000 average quoted job), moving your close rate from 40% to 50% is two more jobs a month: $6,000 a month, or $72,000 a year in revenue.</p></div>

<p>An electrical quote that goes quiet is rarely a hard no. The homeowner is waiting on a second bid, waiting for the EV to be delivered, asking the utility what a service upgrade involves, or looking at a $3,000 number for a panel they can't see anything wrong with. The electrician who stays in touch, politely and with something useful to say, tends to get the job.</p>

<p>For the plain version that works for any trade, see our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")}. This page is the electrical version: quoted jobs that the customer often doesn't understand, permits and utility coordination, and options at different prices.</p>

<h2>Why do customers stop responding after an electrical quote?</h2>
<ul>
<li><strong>They can't see the problem.</strong> A leaking pipe is obvious. An undersized panel or a double-tapped breaker isn't, so the quote feels optional.</li>
<li><strong>They're getting other bids.</strong> And the bids don't match: one includes the permit, the meter base and drywall patching, another doesn't say.</li>
<li><strong>Timing.</strong> The EV arrives in March, the heat pump goes in next fall, the kitchen remodel isn't scheduled yet.</li>
<li><strong>The utility or permit part scares them.</strong> "Will my power be off for a day? Who calls the utility?" Unanswered, that question kills the job.</li>
<li><strong>Price.</strong> They wanted a $300 fix and got a $3,000 quote.</li>
<li><strong>They hired someone else</strong> and don't want an awkward conversation.</li>
</ul>
<p>Most shops send the quote and wait. ${SAME_DAY()} cites a ServiceTitan report finding that only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, so treat it as a rough picture, but it matches what most owners admit: follow-up happens when someone remembers, and in storm season nobody remembers.</p>

<h2>How much is a better close rate on electrical quotes worth?</h2>
<p>The formula, so you can plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = quotes a month × close-rate lift × average quoted job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you get 40 calls a week, the same example our free electrician tools start with. About 1 in 8 turns into a quote for a bigger job instead of a fix on the visit: 40 × 0.125 = 5 quotes a week, or about <strong>20 quotes a month</strong>.</p>
<p>For the ticket, use $3,000, which is ${FIXR_PANEL("Fixr's national average for a panel upgrade")}. For comparison, ${QMERIT()} puts the average Level 2 EV charger install at $1,700 in its 2026 data, so a shop that quotes mostly chargers should use a lower number.</p>
<p>You close 40% today (an example; count your own): 20 × 0.40 = 8 jobs. Lift that to 50%: 20 × 0.10 = <strong>2 more jobs a month</strong>. 2 × $3,000 = <strong>$6,000 more a month</strong>, or <strong>$72,000 a year</strong>.</p>
<p>That's revenue, not profit. Multiply by your gross margin to see what you keep.</p></div>

<table>
<thead><tr><th>Close rate on quotes</th><th>Jobs sold (of 20)</th><th>Monthly revenue at $3,000</th><th>Change vs 40%</th></tr></thead>
<tbody>
<tr><td>30%</td><td>6</td><td>$18,000</td><td>-$6,000</td></tr>
<tr><td>40%</td><td>8</td><td>$24,000</td><td>-</td></tr>
<tr><td>50%</td><td>10</td><td>$30,000</td><td>+$6,000</td></tr>
<tr><td>60%</td><td>12</td><td>$36,000</td><td>+$12,000</td></tr>
</tbody>
</table>
<p>There's no trustworthy published "normal" close rate for electrical quotes, so don't chase someone else's number. Count quotes sent and quotes sold over the last 90 days, and how many of those got more than one follow-up. If the answer is "most got none", that's the first fix.</p>

<h2>The 6-touch electrical estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms it arrived, recaps the options</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask about permits and power-off time</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>Proof of what the tech found</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare electrical bids</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call</td><td>A cheaper option if price is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your shop comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent your quote for the [200-amp panel upgrade]. It includes the permit, the inspection and coordinating the shutoff with [utility]. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<p>Call. Electrical work makes people nervous, and the biggest worry is usually practical: how long the power is off and whether the fridge will be OK. If you get voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the quote for [street]. No rush. Most people ask how long the power's off on install day, so I wanted to answer that: usually [most of one day], and we schedule it with you. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 3: show them what the tech saw</h3>
<blockquote class="callout"><p>Hi [first name], here are the photos from your panel: the scorched breaker on the [dryer] circuit, the two wires sharing one breaker, and the label showing the panel's [100-amp] rating. That's what the quote fixes. Any questions?</p></blockquote>
<p>Photos turn an invisible problem into a visible one, and they help the homeowner explain the job to whoever else gets a say.</p>

<h3>Touch 4, day 5: help them compare bids</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing quotes, check that each one includes the permit and inspection, who handles the utility disconnect, the panel size, surge protection if you want it, patching any drywall, and the warranty in writing. Happy to go through ours line by line.</p></blockquote>
<p>Be fair about other bids. A licensed competitor who includes the same scope for less may simply be cheaper, and that's fine. A bid with no permit is a different job, and the homeowner deserves to know the difference.</p>

<h3>Touch 5, day 7: offer a different option</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again. If the number was more than you wanted, there may be other ways to do it, like [a load management device instead of a full service upgrade, or a 40-amp charger instead of 48]. Want me to price that too?</p></blockquote>
<p>Only offer options you'd stand behind and that your inspector and utility accept. An honest smaller job now often turns into the bigger one later, plus a referral.</p>

<h3>Touch 6, day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your quote open or close it out for now? Either answer is fine, and thanks for having us out.</p></blockquote>
<p>This is often the message that gets a reply. "No thanks" is easier to send than silence, and some people answer "actually, can you do next Tuesday?"</p>
<p>Why several touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's replies, not sold jobs, and it's a vendor's figure. Six touches over ten days keeps the same rhythm without crowding a homeowner who is waiting on a second bid or the utility. Track which touch gets the replies and adjust.</p>
<p>No answer after day 10? Tag the reason if you know it (timing, price, waiting on the EV) and move them to a long-term list. Our guide to ${A("/guides/revive-old-electrical-estimates", "reviving old electrical estimates")} covers what to send months later.</p>

<h2>What not to do when following up on an electrical quote</h2>
<ul>
<li><strong>Don't scare people.</strong> If something is a real hazard, say so plainly on the visit and in writing. Don't turn every follow-up into a fire warning to close a sale.</li>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it's true, for example a real supplier increase you can show.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works for contractors")}.</li>
<li><strong>Save the review ask for after the job.</strong> Once it passes inspection and the power's back on, ask for a Google review, with no discount in exchange. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-electricians", "getting more Google reviews as an electrician")} covers timing.</li>
</ul>

<h2>How do I make electrical quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> A good dispatcher or office manager working the open-quote list every morning beats any software nobody uses.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and ServiceTitan all track quotes, and some have follow-up features depending on the plan. If your team lives in them, start there. Our ${A("/guides/best-crm-for-electricians", "best CRM for electricians guide")} compares the options.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the customer replies.</li>
</ol>
<p>The third is what we set up for electrical shops at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=electricians", "electrical estimate follow-up text generator")} writes a full sequence with your business name in it, ready to paste into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/electricians/crm-automation", "CRM follow-up automation for electricians")}: quote sequences that stop on a reply, missed-call text-back, and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on an electrical estimate?", "The same day. Send a short text within an hour of sending the quote to confirm it arrived, then call the next day. Space the rest out over about ten days."],
      ["How many times should an electrician follow up on a quote?", "About six touches over ten days works for most electrical quotes: four texts and two calls, each one useful. Stop as soon as the customer replies, and move quiet ones to a long-term list instead of deleting them."],
      ["What should I text a customer who went quiet after a panel upgrade quote?", "Give them something useful: photos of what the tech found, an answer about how long the power will be off, a checklist for comparing bids, or a lower-cost option. On the last touch, ask whether to keep the quote open or close it out."],
      ["What is a good close rate for electrical estimates?", "We couldn't find a trustworthy published benchmark for electrical quotes. Track your own: quotes sold divided by quotes sent over the last 90 days, and compare the quotes that got follow-up with the ones that didn't."],
      ["Should I offer a cheaper option if the customer says the quote is too high?", "If there's a real one you'd stand behind and your inspector and utility accept, yes. A smaller job done well often leads to the bigger one later, and to referrals."],
      ["Should electricians call or text to follow up?", "Both. Texts get read and calls get the practical questions answered, like who handles the permit and how long the power is off. Two calls and a few texts is enough."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-electrical-estimates",
    path: "/guides/revive-old-electrical-estimates",
    title: "Revive Old Electrical Estimates: Panel, EV, Generator Quotes",
    description: "How to revive unsold electrical estimates from 6-24 months ago: who to contact, texts for panel, EV charger and generator quotes, texting rules, and the math.",
    h1: "How to revive old electrical estimates (without spamming anyone)",
    lede: "Your unsold electrical quotes and tech recommendations from the last two years are the cheapest leads you have: you've already been inside the panel and the customer already knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk again. If 5% of 200 book a visit and you sell half of them at $3,000, that's $15,000.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old electrical quotes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote and written tech recommendation from the last two years. Remove anyone who said no, hired another electrician, moved or asked not to be contacted. Sort the rest by why they stalled: waiting on an EV, a remodel or a heat pump, price, or no reply at all. Send each group one short message with a real reason to talk, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable quotes × 5% who book a visit × 50% sold × $3,000 = $15,000.</p></div>

<p>Every electrical shop has a tab in its software full of quotes that never closed: panel upgrades, EV chargers, generators, rewires, whole-home surge protection. On top of that sit the recommendations techs write on service calls, like "panel at capacity" or "no GFCI in kitchen", that nobody ever followed up. You already paid for those leads: the ad or the referral, the truck roll, the time in the attic. Most of those customers never hired anyone. Nobody called back.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/electrical-estimate-follow-up", "6-touch electrical estimate follow-up sequence")} instead.</p>

<h2>Which old electrical estimates are worth contacting?</h2>
<p>Not all of them. Sort first:</p>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>Waiting on something</td><td>EV not delivered, remodel or heat pump not scheduled</td><td>Yes, first</td><td>"Did the EV arrive?" or "Is the kitchen still happening?"</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>A smaller option you'd stand behind</td></tr>
<tr><td>Tech recommendations</td><td>Written on a service call, never quoted or followed up</td><td>Yes</td><td>"When we fixed your [outlet], we noticed..."</td></tr>
<tr><td>Generator quotes</td><td>Lost urgency once the power came back</td><td>Yes, before storm season</td><td>Planning ahead of the next outage</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Hired another electrician</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest (6 to 12 months) and work back. Someone you quoted last spring remembers you. Someone from two years ago may need you to name the street and the job before it clicks.</p>

<h2>What should I say to revive an old electrical quote?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise the old price unless you'll honor it. Equipment prices move, so offer to re-check the quote.</p>

<h3>The "waiting on something" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we quoted a charger for your garage on [street] and you were waiting on the car. Did it arrive? Happy to re-check the quote and find an install date. Reply STOP to opt out.</p></blockquote>
<p>Swap the car for whatever they were waiting on: the remodel, the heat pump, the hot tub, the shop in the backyard.</p>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your [panel upgrade] last year, the price was the sticking point. There may be a smaller way to get what you need, like [a load management device, or handling the one overloaded circuit first]. Want me to price it? Reply STOP to opt out.</p></blockquote>
<p>Only offer options your inspector and utility accept. A customer who hears "you don't need the big job yet" usually calls you when they do.</p>

<h3>The tech recommendation text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we fixed your [outlet] in [month], our tech noted [there's no GFCI protection in the kitchen and bathroom]. We're scheduling small jobs this month if you'd like that taken care of. Want a price? Reply STOP to opt out.</p></blockquote>
<p>Keep it factual. If the tech flagged a real hazard, it should have been explained in writing at the visit. The follow-up is a reminder, not a scare.</p>

<h3>The generator text (only around real outages or before your storm season)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. After the outages last [summer], you asked us to quote a generator for [street]. Storm season is a few months out and installs take time to schedule with permits and gas. Want me to update the quote? Reply STOP to opt out.</p></blockquote>
<p>Send it in the quiet months before your storm season, not the morning after an outage when your phones are already full. Our ${A("/guides/electrician-storm-outage-playbook", "electrician storm outage playbook")} covers outage week itself.</p>

<h3>A note on tax credits</h3>
<p>Some old EV charger quotes mentioned the federal home charger credit. Per ${IRS_30C()}, that credit covered home charging property placed in service from January 1, 2023 to June 30, 2026, at 30% of the cost up to $1,000. That window has passed, so don't use a tax credit as your reason to reach out, and correct any old quote that mentioned one. Local utility rebates may still exist; check before you mention them. Don't give tax advice.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of it. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old electrical leads without spamming them?</h2>
<p>General information, not legal advice. Texting rules change, and the fines are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your booking form or work order had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need.</li>
<li><strong>Daytime only.</strong> Federal rules limit telemarketing calls and texts to 8am to 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so someone answers every reply the same day. A revived customer who waits two days for an answer goes cold again.</li>
<li><strong>Say who you are</strong> in the first line: name, company and street.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old electrical quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a visit × share you sell × average quoted job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold quotes and written tech recommendations from the last two years. Remove the 100 who said no, hired someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a visit or a re-quote: 200 × 0.05 = <strong>10 visits</strong>.</p>
<p>You sell half of those (they already know you, and many are now ready): 10 × 0.50 = <strong>5 jobs</strong>.</p>
<p>At $3,000, ${FIXR_PANEL("Fixr's national average for a panel upgrade")}: 5 × $3,000 = <strong>$15,000</strong>. If your list is mostly EV chargers, use ${QMERIT("Qmerit's")} $1,700 average install instead: 5 × $1,700 = <strong>$8,500</strong>.</p>
<p>The cost: a few hours of messages and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a visit</th><th>Visits (of 200)</th><th>Jobs at 50% sold</th><th>Revenue at $3,000</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>2</td><td>$6,000</td></tr>
<tr><td>5%</td><td>10</td><td>5</td><td>$15,000</td></tr>
<tr><td>8%</td><td>16</td><td>8</td><td>$24,000</td></tr>
</tbody>
</table>
<p>Your list will behave differently. "Waiting on the EV" quotes revive better than "never replied" ones. Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=electricians", "unsold electrical estimate calculator")}; the tool starts from a $350 service-call example, so type your quoted-job average over it.</p>

<h2>How do I keep old electrical quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: waiting on something, price, no reply.</li>
<li><strong>Turn tech recommendations into quotes.</strong> If it's worth writing on the invoice, it's worth a price and a follow-up date.</li>
<li><strong>Schedule touches</strong> at about 90 days, before your storm season, and when the thing they were waiting on should have happened.</li>
<li><strong>Review it monthly:</strong> how many revived, how many sold, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this, and so can most job software if someone sets up the reminders. What breaks it is a storm week, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for electricians at TableTurnerr. For the same idea aimed at finished jobs, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/electricians/email-sms-campaigns", "text and email campaigns for electricians")}.</p>`,
    faq: [
      ["Is it worth following up on electrical quotes from a year ago?", "Often, yes. The panel is the same, the EV may have arrived, and many customers never hired anyone. Start with quotes where the customer was waiting on something, and skip anyone who said no or hired another electrician."],
      ["Is it legal to text old electrical leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["What should I say to a customer who got a panel upgrade quote last year?", "Name yourself, your company and their street, give one honest reason to get in touch (what they were waiting on, a smaller option, your schedule before storm season), ask one question and make it easy to say no."],
      ["Should I honor the price on an old electrical quote?", "Only if you're willing to. Equipment and labor costs change, so offer to re-check the quote rather than promising the old number."],
      ["Can I still mention the federal EV charger tax credit?", "Not as a reason to buy now. The IRS page shows the home charger credit covered property placed in service from January 1, 2023 to June 30, 2026. Check local utility rebates instead, and don't give tax advice."],
      ["How many old electrical quotes come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes booking a visit, use your own close rate and average ticket, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "electrician-slow-season-marketing",
    path: "/guides/electrician-slow-season-marketing",
    title: "Electrician Slow Season Marketing: Fill the Quiet Weeks",
    description: "Electrician slow season marketing that works: when calls drop, what to sell (panels, EV chargers, generators), past-customer texts, reviews and a month plan.",
    h1: "Electrician slow season marketing: how to fill the quiet weeks",
    lede: "When electrical calls slow down, market to people who already know you and sell planned work that doesn't depend on something breaking: panel upgrades, EV chargers, generators before storm season, surge protection and old quotes. Use the quiet weeks to collect Google reviews and fix your profile and website, so you're ready when searches climb again.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a plan for your slow weeks?",
    content: `
<div class="callout"><p><strong>Short version:</strong> find your own slow weeks in last year's job data. Nationally, searches for "electrician near me" bottom out in March and "emergency electrician" in April. In those weeks, sell planned work (panels, EV chargers, generators, surge protection), text past customers with one useful offer, work old quotes, ask every customer from the busy months for a Google review, and post on your Google profile weekly. With example numbers, a slow stretch costs about $1,750 a week in missed revenue, and one round of past-customer and old-quote messages can book more than that.</p></div>

<p>Electrical work has two kinds of demand. Breakdown calls (a dead circuit, a sparking outlet, a storm outage) come when they come, and they cluster around summer heat and winter storms. Planned work (a panel upgrade, an EV charger, a generator) happens when the customer decides, which means you can ask them to decide in your slow weeks.</p>

<p>If you want a broader list of channels ranked by what a booked job costs, see our ${A("/guides/electrician-marketing-ideas", "electrician marketing ideas ranked by cost per booked job")}. This page is about timing: what to do in the weeks your phone goes quiet.</p>

<h2>When is the slow season for electricians?</h2>
<p>It depends on your region and your mix of work, so start with your own data: pull the last two years of jobs from your software and mark the weeks that fell well below average. For a national picture, ${WEBFX()} (Ahrefs search volumes, January 2023 to December 2024) shows:</p>
<table>
<thead><tr><th>Search</th><th>Peak month</th><th>Lowest month</th><th>How much lower</th></tr></thead>
<tbody>
<tr><td>electrician near me</td><td>July (117,931)</td><td>March (93,281)</td><td>About 21%</td></tr>
<tr><td>emergency electrician</td><td>December (8,775)</td><td>April (3,369)</td><td>About 62%</td></tr>
<tr><td>electrical panel upgrade</td><td>July (4,473)</td><td>September (3,628)</td><td>About 19%</td></tr>
</tbody>
</table>
<p>Two things stand out. Emergency searches swing hard, more than doubling from April to December. Panel upgrade searches barely move all year. People think about planned electrical work in every season, so the quiet weeks are a good time to sell it.</p>

<h2>What does a slow stretch cost an electrical shop?</h2>
<div class="callout"><p><strong>Weekly revenue gap = (normal calls − slow-week calls) × booking rate × average job</strong></p>
<p><strong>Worked example (example numbers, the same ones our free electrician tools start with):</strong> you normally get 40 calls a week, book 50% of them, and your average job is $350. In slow weeks you get 30 calls.</p>
<p>10 fewer calls × 0.50 × $350 = <strong>$1,750 a week</strong>. Over an 8-week lull that's <strong>$14,000</strong>.</p>
<p>Now the fill: say you have 500 past customers and 200 open quotes (examples). If 4% of past customers book a visit, that's 20 visits; if half need work at $350, that's 10 × $350 = <strong>$3,500</strong>. If 5% of open quotes book a re-quote, that's 10 visits; sell half at a $3,000 ticket (${FIXR_PANEL("Fixr's national average for a panel upgrade")}) and that's 5 × $3,000 = <strong>$15,000</strong>. Together, <strong>$18,500</strong>, more than the $14,000 gap.</p>
<p>Your numbers will differ. Even at half these rates, a few hours of messages to people who know you covers a good part of the gap.</p></div>

<h2>What should an electrician sell when it's slow?</h2>
<p>Planned work that customers can schedule, priced honestly:</p>
<ul>
<li><strong>Panel and service upgrades,</strong> especially for customers adding an EV, a heat pump or an induction range.</li>
<li><strong>EV chargers.</strong> ${QMERIT()} puts the average Level 2 install at $1,700 in its 2026 data, with a panel upgrade adding $1,500 to $3,000 when one is needed.</li>
<li><strong>Generators and transfer switches,</strong> quoted and installed before your storm season, not during it.</li>
<li><strong>Whole-home surge protection, GFCI and AFCI updates, and smoke alarm replacements</strong> for older homes.</li>
<li><strong>Lighting:</strong> recessed and LED retrofits, outdoor and landscape lighting.</li>
<li><strong>Maintenance plans</strong> that put a yearly visit on the calendar. Our guide to ${A("/guides/how-to-sell-maintenance-plans", "selling maintenance plans")} covers pricing and what to include.</li>
</ul>

<h2>Electrician slow season marketing: what to do</h2>

<h3>1. Text past customers one useful offer</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We have openings in [month] for planned work like panel checks, EV chargers and surge protection. If anything's been on your list, reply and I'll send a price. Reply STOP to opt out.</p></blockquote>
<p>Pick customers whose invoices flagged something (an older panel, no surge protection) and anyone who mentioned a future EV or remodel. One message, then one follow-up, to people who agreed to texts.</p>

<h3>2. Work your old quotes</h3>
<p>The quotes you sent in the busy months, when nobody had time to follow up, are sitting there. Our guide to ${A("/guides/revive-old-electrical-estimates", "reviving old electrical estimates")} has the texts and the consent rules. For quotes you write in the slow weeks, use the ${A("/guides/electrical-estimate-follow-up", "6-touch electrical estimate follow-up sequence")} so they don't sit.</p>

<h3>3. Collect Google reviews</h3>
<p>Go through every job from your busy months and ask the customers who were never asked. Send them to your Google profile only, with no discount or gift in exchange. Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-electricians", "getting more Google reviews as an electrician")} has the timing and the messages.</p>

<h3>4. Keep your Google profile active</h3>
<p>Post weekly: a panel swap before and after, a charger install, a crew photo, a short note about surge protection. Check your hours, services and service area. A profile that looks active and current is easier to choose when searches climb again.</p>

<h3>5. Build the pages you want more of</h3>
<p>If your website lumps everything onto one services page, give panel upgrades, EV chargers and generators their own pages, plus pages for the towns you want more work in. New pages take weeks to show up on Google, which is why the slow weeks are the time to build them.</p>

<h3>6. Get ready for the next rush</h3>
<p>Your busy weeks come with storm outages and heat. Make sure every call gets answered before then. Our ${A("/guides/electrician-storm-outage-playbook", "electrician storm outage playbook")} covers what to set up.</p>

<h2>Month-by-month plan for a late-winter, early-spring lull</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>January</td><td>Reviews and sorting</td><td>Ask December's emergency customers for Google reviews. Sort open quotes by reason. Pick the planned jobs you want more of.</td></tr>
<tr><td>February</td><td>Past customers</td><td>Send the planned-work message. Turn tech recommendations into quotes. Start weekly Google posts.</td></tr>
<tr><td>March</td><td>Old quotes and website</td><td>Work "waiting on the EV or remodel" quotes. Build panel, EV charger and generator pages.</td></tr>
<tr><td>April</td><td>Storm prep</td><td>Update generator quotes before storm season. Test your call answering and after-hours setup.</td></tr>
<tr><td>May</td><td>Run the backlog</td><td>Install what you sold. Ask for a review after each job. Every new quote gets the full follow-up.</td></tr>
</tbody>
</table>
<p>If your slow weeks fall at a different time of year, keep the order and shift the months.</p>

<h2>What doesn't work in the slow season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale and the next rush starts without you.</li>
<li><strong>Fear-based ads.</strong> Real hazards deserve plain talk on the visit. Scare marketing gets ignored or resented.</li>
<li><strong>Deep discounts on service calls.</strong> They train customers to wait for your sale. A guaranteed install date on planned work is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before the next busy season?</h2>
<p>The slow weeks are also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your shop shows up on Google across your service area and how your reviews stack up against the electricians ranking above you, so you know what to fix before the phones get busy. It's what we look at first when an electrician asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run slow-season campaigns for electrical shops: past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["When is the slow season for electricians?", "It depends on your region and work mix, so check your own job data. Nationally, WebFX's search data (2023-2024) shows \"electrician near me\" searches lowest in March and \"emergency electrician\" lowest in April."],
      ["What should electricians sell when business is slow?", "Planned work customers can schedule: panel and service upgrades, EV chargers, generators before storm season, surge protection, GFCI and AFCI updates, lighting and maintenance plans."],
      ["How do electricians get more work in slow months?", "Mostly from people who already know them: past customers, old quotes, tech recommendations that were never quoted, and referrals. Add weekly Google profile posts and a review push."],
      ["Should an electrical contractor stop marketing when it's slow?", "Usually no. Reviews, Google posts and new website pages take weeks to pay off, so stopping in the quiet weeks shows up as a weaker busy season. Marketing to your own customer list costs little."],
      ["Is the slow season a good time to ask for Google reviews?", "Yes. You have time to go through every job from the busy months and ask customers who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
      ["Do panel upgrade searches drop in the slow season?", "Not much. WebFX's data shows \"electrical panel upgrade\" searches peaking in July and lowest in September, only about 19% lower, so planned work can fill slow weeks."],
    ],
  },
];
