// Roofing "blueprint" guides, batch 3 (added 2026-12-02 from research/roofer-search-problems-2026-12-02.md).
// Each page answers a search a roofing owner makes when money is slipping away, does the math with example numbers the
// owner can swap for their own, credits other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. roofing-estimate-follow-up: "how to follow up on a roofing estimate", "roofing estimate follow up text",
//    "homeowner not responding after roof estimate", "roofing close rate", "how to close more roofing deals".
//    Intent: owner has estimates going quiet and wants a sequence to copy. The generic five-touch page
//    (/guides/how-to-follow-up-on-an-estimate) is linked, not repeated: this one is roofing-specific (calls, photos,
//    insurance, financing, bid comparison) and does the close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=roofing.
// 2. revive-old-roofing-estimates: "dead estimates roofing", "roofing lead reactivation", "old roofing quotes follow up",
//    "unsold roofing estimates". Intent: owner has a pile of 6-24 month old quotes and wants to work them without
//    spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=roofing.
// 3. roofing-slow-season-marketing: "roofing slow season", "winter roofing marketing", "roofing off season ideas",
//    "what do roofers do in winter". Intent: owner wants a plan for December-March. Magnet: free Google Maps audit.
//
// Sources read (as listed in the research file, read 2026-12-01/02): HomeAdvisor roof cost page ($9,522 average);
// Roofing Contractor (claims-based replacement $17,631, 2025); RoofPredict (27% average residential close rate, credited
// to BeST Roofer Marketing; top quartile 38%+ in its benchmark table; re-checked 2026-12-02); Roofing Contractor 2025
// homeowner survey (word of mouth 79%, repeat contractor 54%); AccuLynx 2026 customer journey (25% of homeowners use
// social media to find roofers, 70% of contractors advertise there; re-checked 2026-12-02); Policygenius and Progressive
// (hail coverage, cosmetic exclusions, ACV on older roofs, percentage hail deductibles; Policygenius re-checked 2026-12-02).
// Fact-check 2026-12-02 removed: the "16% same-day follow-up" figure (The Valley Marketing Group page no longer has it),
// the Hatch "163,212 campaigns / 7 messages" figure (Growigami page no longer has it), and the specific Texas
// Department of Insurance deductible citation (tdi.texas.gov would not resolve, so it could not be re-checked).
// Left out as unverifiable: the "37% more early-spring leads for firms that kept marketing in winter" figure the research
// attributed to JobNimbus (JobNimbus pages returned 403; a search found the number only on a third-party page with no study).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const HA = (t = "HomeAdvisor's national average") => A("https://www.homeadvisor.com/cost/roofing/install-a-roof/", t);
const RC_CLAIMS = (t = "Roofing Contractor") => A("https://www.roofingcontractor.com/articles/102271-roof-replacement-costs-jump-as-claims-decline", t);
const ROOFPREDICT = (t = "RoofPredict") => A("https://roofpredict.com/blog/how-to-dramatically-improve-roofing-estimate-to-close-ratio", t);
const RC_SURVEY = (t = "Roofing Contractor's 2025 homeowner survey") => A("https://www.roofingcontractor.com/articles/100470-homeowners-survey-2025-a-customers-journey", t);
const ACCULYNX_JOURNEY = (t = "AccuLynx") => A("https://acculynx.com/the-2026-roofing-customer-journey-5-strategies-to-meet-homeowner-expectations/", t);
const POLICYGENIUS = (t = "Policygenius") => A("https://www.policygenius.com/homeowners-insurance/does-homeowners-insurance-cover-roof-hail-damage/", t);
const PROGRESSIVE = (t = "Progressive") => A("https://www.progressive.com/answers/hail-damage-home-insurance/", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and AccuLynx, JobNimbus and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "roofing-estimate-follow-up",
    path: "/guides/roofing-estimate-follow-up",
    title: "Roofing Estimate Follow-Up: 7 Texts and Calls That Close",
    description: "How to follow up on a roofing estimate: a 7-touch text and call sequence over two weeks, sample texts to copy, and what each 5-point close-rate lift is worth.",
    h1: "How to follow up on a roofing estimate: the 7-touch sequence (with texts to copy)",
    lede: "Follow up on a roofing estimate with seven short touches over about two weeks: a text the same day, a call the next day, then texts and one more call that each give the homeowner something useful, ending with a polite \"should I close this out?\" Stop the moment they reply. On 20 estimates a month at a $9,522 average roof, every 5 points of close rate is about one more roof a month.",
    eyebrow: "Roofing sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your roofing follow-ups to run by themselves?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you send the estimate, call on day 1, text on days 3 and 5, call again on day 7, offer a real install date on day 10 and send a "keep it open or close it out?" text on day 14. Every touch should answer a question, show a photo or offer a date, never just "checking in". Stop the moment they reply, whatever they say. If you write 20 estimates a month, moving your close rate from 25% to 30% is one more roof a month: about $9,500 in revenue at a national-average ticket, or about $114,000 a year.</p></div>

<p>A roof estimate that goes quiet is usually not a no. The homeowner is waiting on two other bids, waiting on the adjuster, talking it over with a spouse, or staring at a line that says "decking allowance" and not wanting to ask what it means. Whoever stays in touch, politely and usefully, tends to get the job.</p>

<p>If you want the plain version that works for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the roofing version: bigger tickets, longer decisions, calls as well as texts, and the insurance and financing questions that come with roofs.</p>

<h2>Why do homeowners stop responding after a roof estimate?</h2>
<ul>
<li><strong>They're collecting bids.</strong> Two or three quotes on a roof is normal. Most people don't tell you when the others arrive.</li>
<li><strong>They can't compare the bids.</strong> One quote includes tear-off, ice and water shield and new flashing; another doesn't say. The cheaper one looks better until someone explains the difference.</li>
<li><strong>They're waiting on insurance.</strong> The adjuster hasn't come, or the check was smaller than they expected.</li>
<li><strong>Budget or timing.</strong> They want to wait until after the holidays, a tax refund or a bonus.</li>
<li><strong>They picked someone else</strong> and feel awkward telling you.</li>
</ul>
<p>Most roofers send the estimate and wait. Ask around and most owners admit the same thing: follow-up happens when someone remembers, and in busy season nobody remembers.</p>

<h2>How much is a better roofing close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you write 20 replacement estimates a month and your average roof is $9,522, which is ${HA()} for a roof replacement. You close 25% today, so 5 roofs a month.</p>
<p>Lift that to 30%: 20 × 0.05 = 1 more roof a month. 1 × $9,522 = <strong>$9,522 more a month</strong>, or <strong>$114,264 a year</strong>.</p>
<p>Do mostly insurance work? ${RC_CLAIMS()} reports the average residential replacement on insurance claims was $17,631 in 2025. Then the same one extra roof is $17,631 a month, or $211,572 a year.</p>
<p>That's revenue, not profit. Multiply by your own gross margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Roofs signed (out of 20 estimates)</th><th>Monthly revenue at $9,522</th><th>Change vs 25%</th></tr></thead>
<tbody>
<tr><td>20%</td><td>4</td><td>$38,088</td><td>-$9,522</td></tr>
<tr><td>25%</td><td>5</td><td>$47,610</td><td>-</td></tr>
<tr><td>30%</td><td>6</td><td>$57,132</td><td>+$9,522</td></tr>
<tr><td>35%</td><td>7</td><td>$66,654</td><td>+$19,044</td></tr>
<tr><td>40%</td><td>8</td><td>$76,176</td><td>+$28,566</td></tr>
</tbody>
</table>
<p>What's a "normal" close rate? ${ROOFPREDICT()}, a roofing software vendor, cites a 27% average residential close rate, crediting BēST Roofer Marketing, and puts the top quarter of roofers at 38% or higher. Your own number matters more: count estimates sent and estimates signed over the last 90 days. If you don't know how many of those got more than one follow-up, that's the first thing to fix.</p>

<h2>The 7-touch roofing estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour of sending</td><td>Text</td><td>Confirms it arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>Proof of what you found on the roof</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare bids, plus insurance or financing</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>Options if budget is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>A real install date</td></tr>
<tr><td>7</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Swap in your own details. Anything in brackets is yours to fill in, and anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed the estimate for your roof on [street]. It covers tear-off, new underlayment, new flashing, permit and cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<p>Call. Roofs are expensive and plenty of homeowners want to hear a voice before they decide. If it goes to voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the roof estimate on [street]. No rush. I just want to make sure every line makes sense, especially the decking allowance, since that's the one people ask about. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 3: show them what you saw</h3>
<blockquote class="callout"><p>Hi [first name], here are three photos from the inspection: the cracked boot on the vent pipe, the lifted shingles on the back slope and the stained decking by the chimney. That's what the estimate fixes. Questions about any of it?</p></blockquote>
<p>Photos do more than any sales line. They also help the homeowner explain the job to a spouse.</p>

<h3>Touch 4, day 5: help them compare (plus insurance or financing)</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing roof bids, check that each one lists tear-off, ice and water shield, new flashing, drip edge and the warranty in writing. Happy to walk through ours line by line. If monthly payments would help, we offer financing through [lender].</p></blockquote>
<p>Only mention financing if you really offer it. For an insurance job, swap the last line for: "Has the adjuster been out yet? If it helps, I can be at the house when they come to point out what we found."</p>

<h3>Touch 5, day 7: second call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again from [Company]. Calling once more about the roof. If the number didn't fit your budget, I can show you a couple of options, like a different shingle line. Call or text me at [number] whenever suits you.</p></blockquote>

<h3>Touch 6, day 10: a real date</h3>
<blockquote class="callout"><p>Hi [first name], we're scheduling installs for the week of [date]. I have [Tuesday] or [Thursday] open. Want me to pencil you in?</p></blockquote>
<p>Only send this if the dates are real. Homeowners talk to neighbors, and a fake "last opening" gets found out.</p>

<h3>Touch 7, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your roof estimate open or close it out for now? Either answer is fine, and thanks again for having us out.</p></blockquote>
<p>This one often gets the reply the other six didn't. People find "no thanks" easier to send than silence, and some write back "actually, can you come Thursday?"</p>
<p>Why seven? There's no magic number. Seven spaced over two weeks is enough to reach someone who was busy, waiting on other bids or waiting on an adjuster, without feeling like pressure. If your homeowners usually decide faster or slower, stretch or shrink the gaps and keep the order: confirm, call, show, help compare, offer options, offer a date, let them off the hook.</p>
<p>No answer after day 14? Don't delete them. Tag the reason if you know it (timing, price, insurance) and move them to a long-term list. Our guide to ${A("/guides/revive-old-roofing-estimates", "reviving old roofing estimates")} covers what to send at 3, 6 and 12 months.</p>

<h2>What not to do when following up on a roof estimate</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it is. If a supplier really sent you a price increase notice, you can say so and show it.</li>
<li><strong>Don't call every day.</strong> Two calls in two weeks is plenty.</li>
<li><strong>Don't trash the other bidder.</strong> Compare scope, not people.</li>
<li><strong>Stop on any reply.</strong> A "no" ends the sequence. A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for roofers and contractors")}.</li>
<li><strong>Don't ask for a review yet.</strong> The review ask comes after the roof is on and the yard is clean. Send it to your Google profile only, and never offer a discount for it. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-roofers", "getting more Google reviews as a roofer")} covers timing.</li>
</ul>

<h2>How do I make roofing estimate follow-up automatic?</h2>
<p>You have three honest options:</p>
<ol>
<li><strong>A person and a list.</strong> A good office manager working an estimate list every morning beats any software nobody uses.</li>
<li><strong>Your roofing software.</strong> AccuLynx, JobNimbus, Roofr and Jobber all help you track estimates and jobs, and some have reminders or follow-up features depending on the plan. If your team uses them every day, start there. Our ${A("/guides/best-crm-for-roofers", "best CRM for roofers guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when an estimate is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the homeowner replies.</li>
</ol>
<p>The third one is what we set up for roofers at TableTurnerr: the estimate goes out in your job software, the follow-up runs in the CRM, and replies land in one inbox so nothing gets missed.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=roofing", "roofing estimate follow-up text generator")} writes a full sequence of seven texts and two voicemail scripts with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/roofing/crm-automation", "CRM follow-up automation for roofing companies")}: estimate sequences that stop on a reply, missed-call text-back and a Google review request after every finished roof. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How long should I wait to follow up on a roofing estimate?", "Not long. Send a short text within an hour of sending the estimate to confirm it arrived, then call the next day. After that, space touches out over about two weeks."],
      ["How many times should a roofer follow up on an estimate?", "About seven touches over two weeks is reasonable: five texts and two calls, each one useful. Stop as soon as the homeowner replies, and move quiet ones to a long-term list instead of deleting them."],
      ["What should I text a homeowner who stopped responding after a roof estimate?", "Give them something: photos from the inspection, a checklist for comparing bids, an answer to the usual decking or warranty question, or a real install date. On day 14, ask whether to keep the estimate open or close it out."],
      ["What is a good close rate for roofing estimates?", "A roofing software vendor, RoofPredict, cites a 27% average residential close rate (crediting BēST Roofer Marketing) and puts the top quarter of roofers at 38% or higher. Track your own: estimates signed divided by estimates sent over the last 90 days."],
      ["Should I call or text to follow up on a roofing estimate?", "Both. Texts get read, and calls get questions answered. Two calls in two weeks, with a short voicemail, plus a few texts works for most homeowners."],
      ["Is it OK to tell a homeowner the price is going up?", "Only if it's true, for example a real price increase notice from your supplier, which you can show them. Invented deadlines damage trust and get talked about."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-roofing-estimates",
    path: "/guides/revive-old-roofing-estimates",
    title: "Revive Old Roofing Estimates: Who to Text and What to Say",
    description: "How to revive unsold roofing estimates from 6-24 months ago: who to contact, texts about insurance, financing and timing, consent rules, and what 5% is worth.",
    h1: "How to revive old roofing estimates (without spamming anyone)",
    lede: "Your unsold roofing estimates from the last 6 to 24 months are the cheapest leads you have: you already inspected the roof and the homeowner already knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk again. If 5% of 200 book a fresh look and you close 40% of those, that's 4 roofs.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old estimate list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold estimate from the last two years. Remove anyone who said no, picked another roofer, sold the house or asked not to be contacted. Sort the rest by why they went quiet: timing, price or insurance. Send each group one short message with a real reason to talk (the season, financing, a claim question), follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable estimates × 5% who book a fresh look × 40% close × $9,522 = about $38,000.</p></div>

<p>Every roofer has a folder, a spreadsheet or a software tab full of estimates that never closed. You paid for those leads once already: the ad, the drive, the climb, the write-up. A homeowner who got a quote 14 months ago still has the same roof, only older, and plenty of them never chose anyone. Nobody called back.</p>

<p>This page is about estimates that are months old. For estimates you sent this week, use our ${A("/guides/roofing-estimate-follow-up", "7-touch roofing estimate follow-up sequence")} instead.</p>

<h2>Which old roofing estimates are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wanted to wait"</td><td>Next season, after the holidays, tax time</td><td>Yes, first</td><td>The season: "you mentioned waiting until spring"</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>Financing (if you offer it), a repair option, a different shingle line</td></tr>
<tr><td>Waiting on insurance</td><td>Claim pending, denied or paid less than expected</td><td>Yes, carefully</td><td>"Did that get sorted out?"</td></tr>
<tr><td>Repair done, replacement suggested</td><td>Patched it for now</td><td>Yes</td><td>The roof is older now; a check after a storm</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Chose another roofer</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest estimates (6 to 12 months) and work back. A homeowner who heard from you last spring remembers you. One from two years ago may need you to name the street and what you found before it clicks.</p>

<h2>What should I say to revive an old roofing estimate?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. And don't promise the old price unless you'll honor it. Material and labor costs move, so offer to re-check the estimate instead.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we looked at your roof on [street] and you mentioned waiting until [after the holidays]. We're setting the spring install schedule now. Want me to re-check the estimate and hold a date? Reply STOP to opt out.</p></blockquote>

<h3>The price or financing text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your roof last year, budget was the sticking point. We now offer monthly payment options through [lender], and I can also price a repair that buys you a few more years. Want me to send both? Reply STOP to opt out.</p></blockquote>
<p>Only mention financing you really offer. The repair option matters too: an honest "you don't need a new roof yet" earns the replacement later, and often a referral.</p>

<h3>The insurance text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you were waiting to hear from your insurance company about the roof on [street]. Did that get sorted out? If the claim was denied or the payment didn't cover it, I'm happy to take another look and give you an honest repair-or-replace answer. Reply STOP to opt out.</p></blockquote>
<p>Insurance is where old estimates often stall, usually because the homeowner didn't understand their policy. In general terms (from ${POLICYGENIUS()} and ${PROGRESSIVE()}): hail damage is usually covered, some policies exclude purely cosmetic damage, older roofs may be paid at actual cash value (the depreciated value) instead of replacement cost, and many policies in hail-prone areas carry a separate percentage deductible for wind and hail.</p>
<p>That last one surprises people. A 2% wind and hail deductible on $300,000 of dwelling coverage is $6,000 out of pocket, not the $1,000 they had in mind. You can explain what those terms mean and tell them to confirm the details with their agent. Don't interpret their policy, and don't promise what insurance will pay.</p>
<p>And never offer to "take care of" the deductible. Several states make it illegal for a contractor to waive, rebate or absorb a homeowner's deductible, and it can be treated as insurance fraud. Check your state insurance department's rules before you put anything about deductibles in writing.</p>

<h3>The "after a storm" text (only if there was one)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. After last week's hail in [area], I thought of your roof on [street]. When we looked at it in [month] it already had some lifted shingles. Want us to come check whether anything changed? No charge for the look. Reply STOP to opt out.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of the roof. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your estimate form or contract had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors and roofers")} for what you need and why applications get rejected.</li>
<li><strong>Daytime only.</strong> Federal rules limit telemarketing calls and texts to 8am to 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> Send 20 to 40 a day, not 400 at once, so you or your office can answer every reply the same day. A revived lead who waits two days for an answer goes cold again.</li>
<li><strong>Say who you are.</strong> Name, company and street in the first line. "Hi, it's Roofing Co" from an unknown number reads like spam.</li>
<li><strong>Honor STOP instantly,</strong> across every list and every tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old roofing estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable estimates × share who book a fresh look × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold estimates from the last two years. Remove the 100 who said no, chose someone else, sold or opted out: <strong>200 left</strong>.</p>
<p>5% book a fresh look: 200 × 0.05 = <strong>10 inspections</strong>.</p>
<p>You close 40% of those (they already know you, and many have only gotten more ready): 10 × 0.40 = <strong>4 roofs</strong>.</p>
<p>At ${HA("HomeAdvisor's national average")} of $9,522: 4 × $9,522 = <strong>$38,088</strong>. At the $17,631 average on insurance claims reported by ${RC_CLAIMS()}: <strong>$70,524</strong>.</p>
<p>The cost: a few hours of calls and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a fresh look</th><th>Inspections (of 200)</th><th>Roofs at 40% close</th><th>Revenue at $9,522</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$15,235</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$38,088</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$60,941</td></tr>
</tbody>
</table>
<p>Your numbers will differ. A list full of insurance denials behaves differently from a list of "we'll do it in spring". Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=roofing", "unsold roofing estimate calculator")}, which also shows what a better close rate on new estimates is worth.</p>

<h2>How do I keep old estimates from piling up again?</h2>
<p>Turn the cleanup into a routine:</p>
<ol>
<li><strong>Tag the reason</strong> every time an estimate goes quiet: timing, price, insurance, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, before your busy season, and on the anniversary of the inspection.</li>
<li><strong>Add a storm list.</strong> After real hail or wind in an area, send the storm text to old estimates there who agreed to texts.</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. So can most roofing software, if someone sets up the reminders. What breaks it is busy season, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for roofers at TableTurnerr, with the list imported from your job software or a spreadsheet. For the same idea aimed at finished jobs, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old estimate list, write the messages, send them in small batches from a registered number and route every reply to one inbox so it can be answered the same day. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/roofing/email-sms-campaigns", "text and email campaigns for roofers")}.</p>`,
    faq: [
      ["Is it worth following up on roofing estimates from a year ago?", "Often, yes. The homeowner still has the same roof, only older, and many never hired anyone. Start with estimates tagged \"wanted to wait\" or \"price\", and skip anyone who said no or chose another roofer."],
      ["Is it legal to text old roofing leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. If you don't have consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["What should I say to a homeowner who got a roof estimate a year ago?", "Name yourself, your company and their street, give one honest reason (the season, financing, an insurance question or a recent storm), ask one question and make it easy to say no."],
      ["Should I honor the price on an old roofing estimate?", "Only if you're willing to. Material and labor costs change, so offer to re-check the estimate rather than promising the old number."],
      ["Can a roofer offer to cover the homeowner's insurance deductible?", "Don't. Several states make it illegal for a contractor to waive, rebate or absorb a deductible, and it can be treated as insurance fraud. Check your state insurance department's rules. This is not legal advice."],
      ["How many old roofing estimates come back?", "It varies by list. Run the math at 2% and 5% of contactable estimates booking a fresh look, use your own close rate and average job, then track what actually happens and adjust."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "roofing-slow-season-marketing",
    path: "/guides/roofing-slow-season-marketing",
    title: "Roofing Slow Season Marketing: What Works in Winter",
    description: "Roofing slow season marketing that works: past-customer campaigns, winter inspections and repairs, Google posts, reviews, booking spring jobs, month by month.",
    h1: "Roofing slow season marketing: what actually works in winter",
    lede: "In the roofing slow season, market to the people who already know you: past customers, unsold estimates and this year's installs who never left a review. Keep crews busy with inspections and repairs, keep your Google profile active, and book spring roofs in January instead of waiting for the phone to ring in April.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> winter is when you have time to do the marketing you skip in summer. Ask this year's customers for Google reviews. Send past customers a winter roof check offer. Take on leak, flashing and gutter repairs. Revive old estimates and book spring installs early. Post on your Google profile every week. Don't go dark: reviews, Google posts and new website pages take weeks to show results, so what you do in December is what pays off in March.</p></div>

<p>Most roofers know the pattern. In cold regions, full replacements slow down or stop for weeks. In the South and Southwest, winter is just slower. Either way, the owner who goes quiet in December usually spends March chasing leads while the ones who kept going are already booked.</p>

<p>The good news is that the work that pays best in winter costs little: it's aimed at people who already know you.</p>

<h2>What should a roofing company do in the slow season?</h2>
<p>Look at how homeowners find roofers. In ${RC_SURVEY()}, 79% said word of mouth and 54% said a contractor they'd used before. Meanwhile ${ACCULYNX_JOURNEY()} reports that only 25% of homeowners use social media to find a roofer, even though 70% of contractors advertise there. So in winter, put your time where the jobs come from:</p>

<h3>1. Past-customer campaigns</h3>
<p>Your customer list is your best winter lead source. Send one useful message, not a sales blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Winter's a good time to catch small roof problems before spring storms. We're doing free roof and gutter checks for past customers in [month]. Want us to swing by? Reply STOP to opt out.</p></blockquote>
<p>Focus on customers whose roofs you repaired but didn't replace, customers with older roofs on other parts of the house, and anyone you did a small job for. Add a referral line to your thank-you messages: a neighbor who hears "we used them and they were great" calls in spring. Our ${A("/guides/contractor-referral-program", "contractor referral program guide")} covers how to ask without making it awkward.</p>

<h3>2. Winter inspections and repairs</h3>
<p>Small jobs keep crews working and keep you in front of homeowners. Depending on your region:</p>
<ul>
<li>Leak repairs, flashing, pipe boots and skylights</li>
<li>Ice dam and attic ventilation problems in snow country</li>
<li>Wind damage after winter storms</li>
<li>Gutter repairs and cleaning, if you do gutters</li>
<li>Commercial maintenance checks, if you do commercial work</li>
</ul>
<p>Every repair is a future replacement lead. Take photos, write down the roof's age and condition, and tell the homeowner honestly how many years it has left. Save that note in your customer list with the date, so next winter's message can say "when we fixed your flashing last January, the roof had about five years left" instead of a generic offer.</p>
<p>Repairs are also the easiest jobs to get a review from. The homeowner had water coming in, you stopped it, and they're relieved. Ask the same day, while it's fresh.</p>

<h3>3. Book spring jobs early</h3>
<p>Your unsold estimates from spring and summer include people who said "let's wait until next year". Next year is now. Our guide to ${A("/guides/revive-old-roofing-estimates", "reviving old roofing estimates")} has the texts and the consent rules. For the estimates you write this winter, use the ${A("/guides/roofing-estimate-follow-up", "7-touch roofing estimate follow-up sequence")} so they don't sit until March.</p>

<h3>4. Google reviews</h3>
<p>Winter is review season. Go through every roof you finished this year and ask the customers who never got a review request. Send them to your Google profile only, with no discount or gift in exchange. Recent reviews help you stand out when spring searches start. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} by asking customers the right way. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-roofers", "getting more Google reviews as a roofer")} has the timing and the messages.</p>

<h3>5. Google Business Profile posts and photos</h3>
<p>Post every week: a winter repair, a crew photo, a before-and-after from the fall, a short note about ice dams or storm checks. An active profile with fresh photos looks like a company that's open and working. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}.</p>

<h3>6. Fix the website while it's quiet</h3>
<p>If your website has one "service areas" page listing 20 towns, winter is when to build real pages for the towns and services you want more of, so they're ready when spring searches start. New pages take time to show up on Google, which is exactly why winter is the time to build them. Write each one around what homeowners in that town actually ask: roof types common in the area, the storms they get, permit questions, and photos of jobs you did there.</p>

<h2>Month-by-month roofing slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's install customers for Google reviews. Offer fall gutter and roof checks. Start weekly Google profile posts.</td></tr>
<tr><td>December</td><td>Past customers</td><td>Send the winter roof check message. Thank-you texts with no ask. Sort unsold estimates by reason. Plan website pages.</td></tr>
<tr><td>January</td><td>Book spring</td><td>Contact "wanted to wait" estimates with real spring dates. Push leak and ice dam repairs where it's cold. Follow up on every new estimate.</td></tr>
<tr><td>February</td><td>Inspections and referrals</td><td>Check past customers' roofs after winter storms. Ask happy customers for referrals. Keep reviews coming from winter repairs.</td></tr>
<tr><td>March</td><td>Storm prep</td><td>Make sure every call gets answered before hail season. Refresh Google profile photos and hours. Second round to quiet estimates.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Install the roofs you booked in winter. Ask for a review after each one. Every new estimate gets the full follow-up sequence.</td></tr>
</tbody>
</table>
<p>In warm regions, shift the plan by a month or two and lean harder on reviews and estimate follow-up, since you can install year-round.</p>

<h2>Is winter roofing marketing worth it? The math</h2>
<div class="callout"><p><strong>Winter revenue = (past customers × share who book a check × share who need a repair × average repair) + (open estimates × share who sign for spring × average roof)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 400 past customers and 160 unsold estimates from this year.</p>
<p>Past customers: 3% book a winter check = 12 visits. Half need a repair, at an average of $600 (example): 6 × $600 = <strong>$3,600</strong>, plus a few replacement leads.</p>
<p>Unsold estimates: 5% sign for spring = 8 roofs. At ${HA("HomeAdvisor's national average")} of $9,522: 8 × $9,522 = <strong>$76,176</strong> of spring work booked before the rush.</p>
<p>Reviews: if 10% of the 400 leave a Google review, that's <strong>40 new reviews</strong> heading into spring.</p>
<p>Swap in your own list size, repair ticket and roof price. Even at half these rates, it's a lot of work booked for a few hours of messages and calls, because the people on these lists already know you.</p></div>

<h2>What doesn't work in the roofing off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and the spring rush starts without you.</li>
<li><strong>Pouring winter budget into social ads.</strong> Per the AccuLynx figure above, most homeowners don't look for roofers there.</li>
<li><strong>Deep discounts on full replacements.</strong> They can train customers to wait for your sale. A real winter scheduling benefit, like a guaranteed spring install date, is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>
<p>If you also run HVAC, or know an HVAC owner, our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season guide")} applies the same idea to spring and fall.</p>

<h2>Where do you stand before spring?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your roofing company shows up on Google across your service area and how your reviews stack up against the roofers ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a roofer asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter campaigns for roofers: past-customer and seasonal messages, old estimate follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do roofers do in the slow season?", "Repairs, inspections and gutter work keep crews busy, while the office works past customers, unsold estimates and Google reviews, and books spring installs early."],
      ["How do roofing companies get leads in winter?", "Mostly from people who already know them: past customers, referrals and unsold estimates. Add winter roof check offers, storm checks after bad weather and weekly Google profile posts."],
      ["Should a roofing company stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so stopping in December shows up as a slow March. Marketing to your own customer and estimate list costs little."],
      ["When should roofers start booking spring jobs?", "January. Contact estimates where the homeowner said they wanted to wait, offer real spring dates and follow up on every new estimate so nothing sits until March."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every roof finished this year and ask customers who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
      ["Do social media ads work for roofers in winter?", "They can help with awareness, but AccuLynx reports only 25% of homeowners use social media to find a roofer. Past customers, reviews and your Google profile usually pay back faster."],
    ],
  },
];
