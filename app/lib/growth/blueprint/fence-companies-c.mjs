// Fence company "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in fence installers' own words).
// Each page answers a search a fence company owner makes when money is slipping away, does the math with example numbers
// the owner can swap for their own (the same examples as the free tools' fence-companies preset in app/lib/trade-presets.ts:
// $4,500 average fence, 20 calls a week, 30% close, spring rush as the busy spell; plus the unsold estimate calculator's
// starting values of 20 estimates a month, a 35% target close rate, 120 old estimates and 5% revived), credits other
// options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. fence-estimate-follow-up: "how to follow up on a fence estimate", "fence quote follow up text", "homeowner not
//    responding after fence quote", "how to close more fence jobs", "fence company close rate". Intent: a fence owner has
//    quotes going quiet and wants a sequence to copy. The generic five-message page (/guides/how-to-follow-up-on-an-estimate)
//    is linked, not repeated: this one is the fence version (per-foot bids that don't compare like for like, post depth and
//    concrete, tear-out and haul-away, HOA approval, the neighbor on the shared line, surveys, 811) and does the close-rate
//    math. Magnet: /tools/estimate-follow-up-texts?trade=fence-companies.
// 2. revive-old-fence-estimates: "old fence estimates", "unsold fence quotes", "fence lead reactivation", "follow up with
//    old fence leads". Intent: the owner has a season or two of quotes that said "next spring", "the HOA has to approve
//    it" or "too much", and wants to work them without spamming anyone. Magnet:
//    /tools/unsold-estimate-calculator?trade=fence-companies.
// 3. fence-company-slow-season-marketing: "fence company slow season", "fence company winter marketing", "how to get
//    fence jobs in winter", "fence contractor off season". Intent: a plan for late fall through the spring rush. The
//    12-idea list in /blog/fence-company-marketing-guide is linked, not repeated: this one is the seasonal calendar (sign
//    spring installs in winter and get the paperwork done, storm and gate repairs, stain and seal bookings, reviews,
//    profile posts). Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr "Fence installation cost" (updated 2025-01-31: $4,500 national average, $3,000-$7,000
// typical; installed per linear foot: wood $15-$35, vinyl $15-$40, chain link $12.25-$40, aluminum $15-$40; land survey
// $400-$1,000 for boundary fences; permits often not required but vary by location); Fixr "Fence repair cost" (updated
// 2025-08-29: $500 average, $200-$850 typical, up to $2,500 for extensive storm damage; post replacement $200-$500; panel
// replacement $200-$750; gate repair $150-$500; staining $1,000-$3,000); 811beforeyoudig.com (the free national
// before-you-dig service; contact a few business days before digging; lists installing fences); FTC "Buyer's Remorse: The
// FTC's Cooling-Off Rule May Help" (September 2025: until midnight of the third business day to cancel most at-home sales
// of $25 or more; seller must give two copies of a cancellation form).
// From research/roofer-search-problems-2026-12-02.md (general, with its links): The Valley Marketing Group (16% same-day
// follow-up, citing a ServiceTitan report); Growigami (Hatch data: 163,212 campaigns, best response with 7 messages over
// 7 days).
// Left out as unverifiable: a national close rate for fence estimates (no neutral source; owners are told to count their
// own); a "best time of year to install a fence" source (Angi and HomeGuide returned 403, others 404, and the web search
// budget was used up), so seasonal claims stay general and owners are told to check frost and digging conditions locally;
// winter or off-season discount percentages; specific quiet-hour times for texting (the pages say daytime and point to the
// A2P guide); lumber or vinyl price trend figures.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_FENCE = (t = "Fixr's fence installation cost guide") => A("https://www.fixr.com/costs/fence-installation", t);
const FIXR_REPAIR = (t = "Fixr's fence repair cost guide") => A("https://www.fixr.com/costs/fence-repair", t);
const DIG811 = (t = "811") => A("http://811beforeyoudig.com/", t);
const FTC = (t = "the FTC's Cooling-Off Rule") => A("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "fence-estimate-follow-up",
    path: "/guides/fence-estimate-follow-up",
    title: "Fence Estimate Follow-Up: What to Text When Quotes Go Quiet",
    description: "How to follow up on a fence estimate: a 7-touch text and call plan over two weeks, texts to copy for HOA, neighbor and bid questions, and the close-rate math.",
    h1: "How to follow up on a fence estimate: the 7-touch plan (with texts to copy)",
    lede: "Follow up on a fence estimate with seven short touches over about two weeks: a text the same day, a call the next day, then texts that answer the questions fence buyers actually have (why bids differ per foot, HOA approval, the neighbor, the install date), ending with a polite \"keep it open or close it out?\" Stop the moment they reply. On 20 estimates a month at a $4,500 average fence, moving from 30% to 35% is one more fence a month.",
    eyebrow: "Fence sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your fence quotes followed up without you remembering?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you send the quote, call on day 1, send a layout or photo on day 3, a "how to compare fence bids" text on day 5, call again on day 7, offer a real install date on day 10 and send a "keep it open or close it out?" text on day 14. Every touch should answer a question or offer a date, never just "checking in". Stop the moment they reply. Example: 20 fence estimates a month, closing 30% today. Getting to 35% is 1 more fence a month, about $4,500 at a national-average job, or $54,000 a year.</p></div>

<p>A fence quote that goes quiet usually isn't a no. The homeowner has three bids that look nothing alike, the HOA hasn't approved the style yet, they're waiting to talk to the neighbor about the shared side, or they just got the new puppy home and the budget conversation got pushed to next week. The fence company that stays in touch, politely and with something useful, tends to get the job.</p>

<p>If you want the plain version for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the fence version: per-foot quotes that are hard to compare, HOA and survey delays, two households on one property line, and install dates that depend on digging.</p>

<h2>Why do homeowners stop responding after a fence quote?</h2>
<ul>
<li><strong>They can't compare the bids.</strong> One quote is $28 a foot, another is $22. The cheaper one doesn't mention tear-out of the old fence, haul-away, post depth, concrete, or how many gates. It looks better until someone explains the difference.</li>
<li><strong>The HOA has to approve it.</strong> Many neighborhoods want a drawing, the material, the height and the color before anyone digs. That paperwork sits on the kitchen counter.</li>
<li><strong>The neighbor is involved.</strong> On a shared line, they want to split the cost or at least agree on which side faces out.</li>
<li><strong>They're not sure where the line is.</strong> A boundary fence may need a survey first. ${FIXR_FENCE("Fixr")} puts a land survey at $400 to $1,000, which can stall a $4,500 job.</li>
<li><strong>Budget or timing.</strong> They want to wait for a tax refund, or until spring.</li>
<li><strong>They hired someone else</strong> and feel awkward telling you.</li>
</ul>
<p>Most fence companies send the quote and wait. ${SAME_DAY()} cites a ServiceTitan report finding that only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, so treat it as a rough picture, but most fence owners will admit the same: follow-up happens when someone remembers, and in April nobody remembers.</p>

<h2>How much is a better fence close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you write 20 fence estimates a month and your average job is $4,500, which is ${FIXR_FENCE("Fixr's national average")} for a fence install (their typical range is $3,000 to $7,000). You close 30% today, so 6 fences a month.</p>
<p>Lift that to 35%: 20 × 0.05 = 1 more fence a month. 1 × $4,500 = <strong>$4,500 more a month</strong>, or <strong>$54,000 a year</strong>.</p>
<p>In spring, when you might write twice as many quotes, the same 5 points is 2 more fences a month.</p>
<p>That's revenue, not profit. Multiply by your own gross margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Fences signed (of 20 estimates)</th><th>Monthly revenue at $4,500</th><th>Change vs 30%</th></tr></thead>
<tbody>
<tr><td>25%</td><td>5</td><td>$22,500</td><td>-$4,500</td></tr>
<tr><td>30%</td><td>6</td><td>$27,000</td><td>-</td></tr>
<tr><td>35%</td><td>7</td><td>$31,500</td><td>+$4,500</td></tr>
<tr><td>40%</td><td>8</td><td>$36,000</td><td>+$9,000</td></tr>
<tr><td>45%</td><td>9</td><td>$40,500</td><td>+$13,500</td></tr>
</tbody>
</table>
<p>There's no neutral industry number for fence close rates worth quoting, so use your own: count quotes sent and quotes signed over the last 90 days. If you can't say how many of the unsigned ones got more than one follow-up, start there.</p>

<h2>The 7-touch fence estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms it arrived, lists what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with a layout or photo</td><td>What the finished fence will look like</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare bids, plus HOA help</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>Options if budget is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>A real install window</td></tr>
<tr><td>7</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your company comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed your fence quote for [street]: [165] feet of [6 ft cedar privacy], [2] gates, tear-out and haul-away of the old fence, and cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the fence quote on [street]. No rush. I just want to make sure it all makes sense, especially the gate sizes and where the line runs along the back. Call or text me at [number].</p></blockquote>
<p>Gate width is the question people forget until the mower or the trailer doesn't fit. Asking it shows you're thinking about their yard, not just footage.</p>

<h3>Touch 3, day 3: show them the fence</h3>
<blockquote class="callout"><p>Hi [first name], here's the layout I drew on the satellite photo, plus a fence we put in on [nearby street] last month in the same style. Want me to change anything, like moving the gate closer to the driveway?</p></blockquote>

<h3>Touch 4, day 5: help them compare (and offer HOA help)</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing fence quotes, check that each one lists post spacing, how deep the posts go and whether they're set in concrete, picket or panel thickness, gate hardware, tear-out and haul-away, and the warranty in writing. If your HOA needs a drawing and spec sheet, I can send one for the application.</p></blockquote>
<p>Per-foot prices vary a lot even within one material. ${FIXR_FENCE("Fixr")} lists installed wood at $15 to $35 a foot and vinyl at $15 to $40. On a 150-foot run that's the gap between $2,250 and $5,250 for wood. Helping a homeowner see why your number sits where it does is worth more than any discount.</p>

<h3>Touch 5, day 7: second call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again from [Company]. If the number didn't fit, I can price a couple of options: [a different material], doing the back yard now and the sides later, or [4 ft instead of 6 ft] along the front. Call or text whenever suits you.</p></blockquote>

<h3>Touch 6, day 10: a real install window</h3>
<blockquote class="callout"><p>Hi [first name], we're booking installs for the week of [date]. Once you sign, we request utility marking through 811, which takes a few business days, and [pull the permit if your town needs one]. Want me to hold that week?</p></blockquote>
<p>${DIG811()} is the free national before-you-dig service and lists fence installs among the jobs to call about. Mentioning it shows you do it properly. Only offer dates that are real.</p>

<h3>Touch 7, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your fence quote open or close it out for now? Either answer is fine, and thanks for having us out.</p></blockquote>
<p>This one gets replies the others didn't. "We went with someone else" is useful too: you can ask what tipped it.</p>
<p>Why seven? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's replies, not signed jobs, and it's a vendor's data, but it agrees with what owners see: several useful touches beat one.</p>
<p>No answer after day 14? Tag the reason if you know it (HOA, neighbor, price, timing) and move them to a long-term list. Our guide to ${A("/guides/revive-old-fence-estimates", "reviving old fence estimates")} covers what to send months later.</p>

<h2>What not to do when following up on a fence quote</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it's true, like a real supplier price notice you can show.</li>
<li><strong>Don't run down the other bid.</strong> Compare post depth, materials and what's included, not people.</li>
<li><strong>Know the cancellation rule.</strong> If they sign at their home, ${FTC()} generally gives them until midnight of the third business day to cancel a sale of $25 or more, and you must give them two copies of a cancellation form. Building that into your paperwork beats arguing about it later.</li>
<li><strong>Stop on any reply,</strong> honor STOP right away, and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Save the review ask for later.</strong> Ask once the fence is up and the yard is clean, sent to your Google profile only, never for a discount. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "getting more Google reviews for a fence company")} covers timing.</li>
</ul>

<h2>How do I make fence quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager working the open-quote list every morning beats software nobody opens.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and similar tools track quotes, and some send reminders depending on the plan. If your team lives in it, start there. Our ${A("/guides/best-crm-for-fence-companies", "best CRM for fence companies guide")} compares the options.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the homeowner replies.</li>
</ol>
<p>The third is what we set up for fence companies at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=fence-companies", "fence estimate follow-up text generator")} writes the full sequence with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/fence-companies/crm-automation", "CRM follow-up automation for fence companies")}: quote sequences that stop on a reply, missed-call text-back, and a Google review request after every finished fence. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a fence estimate?", "Send a short text within an hour of sending the quote to confirm it arrived and list what's included, then call the next day. Space the rest of the touches over about two weeks."],
      ["How many times should a fence company follow up on a quote?", "About seven touches over two weeks is reasonable: five texts and two calls, each with something useful like a layout, a bid comparison checklist or a real install date. Stop as soon as the homeowner replies."],
      ["Why are fence quotes so different from each other?", "Per-foot prices hide real differences: post spacing and depth, concrete, picket thickness, gate hardware, tear-out and haul-away of the old fence, permits and warranty. Fixr lists installed wood fencing at $15 to $35 a foot, so two honest bids can be far apart."],
      ["What should I text a homeowner waiting on HOA approval?", "Offer to send a drawing and material spec sheet for the application, and ask when the board meets. It keeps the job moving and shows you've done it before."],
      ["What is a good close rate for fence estimates?", "There's no reliable national figure, so track your own: quotes signed divided by quotes sent over the last 90 days. On 20 quotes a month at $4,500, each 5 points is about $4,500 a month."],
      ["Can a homeowner cancel a fence contract after signing?", "If they signed at their home, the FTC's Cooling-Off Rule generally gives them until midnight of the third business day to cancel a sale of $25 or more, and the seller must provide two copies of a cancellation form. Check your state's rules too."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-fence-estimates",
    path: "/guides/revive-old-fence-estimates",
    title: "Revive Old Fence Estimates: Win Back Quotes That Went Cold",
    description: "How to revive unsold fence quotes from 6-24 months ago: who to contact, texts for HOA, price and neighbor stalls, consent rules, and what 5% is worth.",
    h1: "How to revive old fence estimates (without spamming anyone)",
    lede: "Your unsold fence quotes from the last 6 to 24 months are the cheapest leads you have: you already measured the yard and the homeowner already knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk again. If 5% of 120 come back and sign at $4,500, that's 6 fences and $27,000.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old fence quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold fence quote from the last two years. Remove anyone who said no, hired someone else, moved or asked not to be contacted. Sort the rest by why they stalled: timing, price, HOA, neighbor or property line. Send each group one short message with a real reason to talk, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 120 contactable quotes × 5% who sign × $4,500 = $27,000.</p></div>

<p>Every fence company has a folder of quotes that never closed. You already paid for those leads: the ad or the referral, the drive, the walk with the measuring wheel, the write-up. The homeowner who got a quote last March still has the same sagging fence, or still has a dog and no fence at all. Plenty of them never hired anyone. Nobody called back.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use the ${A("/guides/fence-estimate-follow-up", "7-touch fence estimate follow-up sequence")} instead.</p>

<h2>Which old fence quotes are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next spring"</td><td>Timing, weather, waiting for a refund</td><td>Yes, first</td><td>The season: "you mentioned waiting until spring"</td></tr>
<tr><td>Price</td><td>Budget</td><td>Yes</td><td>A different material, a shorter run, doing it in phases</td></tr>
<tr><td>HOA approval</td><td>Application never filed or denied the style</td><td>Yes</td><td>"I can send the drawing and spec sheet for the HOA"</td></tr>
<tr><td>Neighbor or property line</td><td>Shared cost, unsure where the line is</td><td>Yes, carefully</td><td>"Did you and your neighbor sort out the shared side?"</td></tr>
<tr><td>Repair instead of replace</td><td>You fixed posts or a gate</td><td>Yes</td><td>The fence is a year older; a check after a windstorm</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still need the fence?"</td></tr>
<tr><td>Hired another company</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with quotes from 6 to 12 months ago and work back. Someone you quoted last spring remembers the visit. Someone from two years ago may need the street, the material and the footage before it clicks.</p>

<h2>What should I say to revive an old fence quote?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise the old price unless you'll honor it. Lumber, vinyl and labor costs move, so offer to re-check the quote instead.</p>

<h3>The "you wanted to wait until spring" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we quoted [160] feet of [6 ft vinyl privacy] at your place on [street], and you mentioned waiting until this year. We're filling the spring install schedule now. Want me to re-check the quote and hold a week? Reply STOP to opt out.</p></blockquote>
<p>Spring is when fence calls stack up, so the homeowners who sign in winter get the early dates. That's a real reason, not a sales line.</p>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your fence last year, the price was the sticking point. I can price [wood instead of vinyl], [4 ft along the front], or the back yard now and the sides next year. Want me to send a couple of options? Reply STOP to opt out.</p></blockquote>
<p>Options are honest because the materials really do price differently. ${FIXR_FENCE("Fixr")} lists installed chain link from $12.25 a foot and wood from $15, against up to $40 for vinyl or aluminum. A smaller job you win beats a bigger one you don't.</p>

<h3>The HOA text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you were waiting on your HOA to approve the fence on [street]. Did that go anywhere? If it would help, I can send a drawing and a spec sheet with the height, material and color for the application. Reply STOP to opt out.</p></blockquote>

<h3>The neighbor or property line text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we quoted your fence, you were going to talk to your neighbor about the shared side and check where the line is. Did that get sorted out? Happy to re-quote with or without that side. Reply STOP to opt out.</p></blockquote>
<p>Don't decide the property line for them. If they aren't sure, a survey settles it. ${FIXR_FENCE("Fixr")} puts one at $400 to $1,000 for a boundary fence, which is cheap next to tearing out a fence built a foot onto the neighbor's land.</p>

<h3>The "after a windstorm" text (only if there was one)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. After last week's wind in [area], I thought of your fence on [street]. When we looked at it, a few posts were already leaning. Want us to come check it? Reply STOP to opt out.</p></blockquote>
<p>Storm damage is often a repair, not a new fence. ${FIXR_REPAIR("Fixr")} puts post replacement at $200 to $500 and gate repair at $150 to $500. Do the repair honestly and the replacement is yours when they're ready.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if the fence is already taken care of. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer to call? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old fence leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your quote form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need.</li>
<li><strong>Daytime only,</strong> in the homeowner's time zone.</li>
<li><strong>Small batches.</strong> 20 to 30 a day, so every reply gets answered the same day. A revived lead who waits two days goes cold again.</li>
<li><strong>Say who you are.</strong> Name, company and street in the first line.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old fence quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who come back and sign × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 170 unsold quotes from the last two years. Remove the 50 who said no, hired someone else, moved or opted out: <strong>120 left</strong>.</p>
<p>Say 1 in 8 book a new visit: 120 × 0.125 = <strong>15 visits</strong>. You close 40% of those (they already know you, and many have only gotten more ready): 15 × 0.40 = <strong>6 fences</strong>. That's 5% of the 120.</p>
<p>At ${FIXR_FENCE("Fixr's national average")} of $4,500: 6 × $4,500 = <strong>$27,000</strong>.</p>
<p>The cost: a few hours of calls and replies, plus texting fees. Add any repair jobs that come out of the storm text.</p></div>

<table>
<thead><tr><th>Share who come back and sign</th><th>Fences (of 120 quotes)</th><th>Revenue at $4,500</th></tr></thead>
<tbody>
<tr><td>2%</td><td>2.4 (about 2)</td><td>$10,800</td></tr>
<tr><td>5%</td><td>6</td><td>$27,000</td></tr>
<tr><td>8%</td><td>9.6 (about 10)</td><td>$43,200</td></tr>
</tbody>
</table>
<p>Your list will behave differently from anyone else's. A pile of "HOA said no" quotes acts nothing like a pile of "next spring" quotes. Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=fence-companies", "unsold fence estimate calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I stop fence quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: timing, price, HOA, neighbor, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, again in late winter before the spring rush, and on the anniversary of the visit.</li>
<li><strong>Keep a storm list.</strong> After real wind damage in an area, send the storm text to old quotes there who agreed to texts.</li>
<li><strong>Review it monthly:</strong> how many came back, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. So can most job software, if someone sets up the reminders. What breaks it is spring, when nobody has time, and spring is when you need it most. Our ${A("/guides/fence-company-busy-season-playbook", "fence company busy season playbook")} covers keeping up when the phones get loud. That's why we set these campaigns up to run on their own in the CRMs we manage at TableTurnerr, with the list imported from your job software or a spreadsheet. For the same idea aimed at finished jobs, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and route every reply to one inbox so none sit unanswered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/fence-companies", "marketing for fence companies")}.</p>`,
    faq: [
      ["Is it worth following up on fence quotes from a year ago?", "Often, yes. The homeowner still has the same old fence, or still has no fence, and many never hired anyone. Start with quotes tagged \"next spring\", price or HOA, and skip anyone who said no or hired another company."],
      ["Is it legal to text old fence leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["What should I say to a homeowner I quoted a fence for last year?", "Name yourself, your company and their street, give one honest reason (spring scheduling, cheaper material options, help with the HOA application, a recent windstorm), ask one question and make it easy to say no."],
      ["Should I honor the price on an old fence quote?", "Only if you want to. Lumber, vinyl and labor costs change, so offer to re-check the quote rather than promise the old number."],
      ["What if the neighbor or the property line held the job up?", "Ask whether it got sorted out and offer to re-quote with or without the shared side. Don't decide where the line is; a survey does that, and Fixr puts one at $400 to $1,000 for a boundary fence."],
      ["How many old fence quotes come back?", "It depends on the list. Run the math at 2% and 5% of contactable quotes signing, use your own average job, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "fence-company-slow-season-marketing",
    path: "/guides/fence-company-slow-season-marketing",
    title: "Fence Company Slow Season Marketing: Fill Spring in Winter",
    description: "Fence company slow season marketing: sign spring installs in winter, get HOA and permit paperwork done early, sell repairs and staining, and ask for reviews.",
    h1: "Fence company slow season marketing: how to fill spring while it's cold",
    lede: "In the fence slow season, market to the people who already know you: past customers, unsold quotes and this year's installs who never left a review. Sign spring jobs in winter so the HOA approvals, surveys and permits are done before the ground is ready, and keep crews busy with storm, gate and post repairs.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring install schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> winter is when you have time for the marketing you skip in April. Ask this year's customers for Google reviews. Revive "next spring" quotes and sign them now, then use the quiet weeks to get HOA approvals, surveys, permits and 811 marking lined up. Sell repairs after windstorms and book wood fence staining for spring. Post on your Google profile every week. Don't go dark: reviews, profile posts and new website pages take weeks to pay off, so December's work shows up in March.</p></div>

<p>Most fence owners know the pattern. In cold regions, frozen ground and snow slow digging down or stop it for weeks, depending on your crew and equipment. In warmer areas, winter is just quieter: fewer people think about the back yard in January. Then spring hits, everyone with a new puppy or a rotten fence calls at once, and the owner who went quiet all winter spends April chasing quotes while others are already booked out.</p>

<p>The work that pays best in winter costs little, because it's aimed at people who already know you.</p>

<h2>What should a fence company do in the slow season?</h2>

<h3>1. Sign spring installs now, do the paperwork while it's quiet</h3>
<p>A fence job has a lot of waiting in it that has nothing to do with weather: the HOA board, the survey, the permit if your town requires one, the neighbor conversation on the shared side, and utility marking. ${DIG811()} asks you to contact them a few business days before any digging and lists fence installs among the jobs that need it. None of that needs warm ground.</p>
<p>So pitch winter signing as a real benefit: "sign in January, we handle the HOA drawing and the paperwork, and you're on the first spring install weeks." That's an honest reason to decide now, and much easier to stand behind than a discount. Start with the quotes where the homeowner said "next year". Our guide to ${A("/guides/revive-old-fence-estimates", "reviving old fence estimates")} has the texts and the consent rules. Every new quote you write this winter gets the ${A("/guides/fence-estimate-follow-up", "7-touch fence estimate follow-up sequence")}, so nothing sits until March.</p>

<h3>2. Repairs after winter storms</h3>
<p>Wind and snow knock posts loose, break gates and drop sections. Repairs keep a crew working and put you in front of a homeowner who may want a full replacement later. ${FIXR_REPAIR("Fixr")} puts the average fence repair at $500 (typically $200 to $850, up to $2,500 for heavy storm damage), post replacement at $200 to $500 and gate repair at $150 to $500. Those are small tickets, but they're fast to quote and quick to schedule.</p>
<p>On every repair, take photos and write down the fence's age and condition, then save that note in your customer list with the date. Next winter's message can then say "when we reset your gate post last January, the back section had a couple of years left" instead of a generic offer. Repairs are also easy reviews: the dog couldn't get out of the yard because of you. Ask the same day.</p>

<h3>3. Past-customer campaigns</h3>
<p>Your customer list is your best winter lead source. Send one useful message, not a sales blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. After this winter's wind, we're checking gates and posts for past customers in [month], no charge for the look. We're also booking spring stain and seal dates for wood fences. Want us to swing by? Reply STOP to opt out.</p></blockquote>
<p>Staining is worth a mention on its own. ${FIXR_REPAIR("Fixr")} lists fence staining at $1,000 to $3,000, so booking a handful in winter for spring can fill gaps between installs. Only offer it if you do it.</p>
<p>Add a referral line to your thank-you messages. Fences sit on property lines, so the people most likely to need one next are the neighbors who watched yours go in. Our ${A("/guides/contractor-referral-program", "contractor referral program guide")} covers asking without making it awkward.</p>

<h3>4. Google reviews</h3>
<p>Go through every fence you put in this year and ask the customers who were never asked. Send them to your Google profile only, with no discount or gift in exchange. A review that names the material and the neighborhood ("6 ft cedar privacy fence in Maple Ridge") helps the next homeowner picture their own job. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them. That's a roofer, not a fence company, but a happy customer gets asked the same way. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "getting more Google reviews for a fence company")} has the timing and the messages.</p>

<h3>5. Google profile posts and website pages</h3>
<p>Post every week: a storm repair, a gate rebuild, a before-and-after from the fall, a short note on HOA approvals or what a survey is for. An active profile with fresh photos looks like a company that's open and answering. Winter is also when to build website pages for the materials and towns you want more of, so they're ready when spring searches start. Our ${A("/blog/fence-company-marketing-guide", "12 fence company marketing ideas")} covers what those pages and photos should include; this page is the calendar for doing it in the quiet months.</p>

<h2>Month-by-month fence company slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's install customers for Google reviews. Start weekly profile posts. Sort unsold quotes by reason.</td></tr>
<tr><td>December</td><td>Past customers</td><td>Send the gate and post check message. Thank-you texts with no ask. Plan material and town pages.</td></tr>
<tr><td>January</td><td>Sign spring</td><td>Contact "next spring" quotes with real install weeks. Start HOA drawings and survey requests for signed jobs. Follow up on every new quote.</td></tr>
<tr><td>February</td><td>Paperwork and repairs</td><td>Push HOA applications and permits through. Storm repairs. Book stain and seal dates. Ask happy customers and their neighbors for referrals.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call gets answered. Refresh profile photos and hours. Second round to quiet quotes. Line up 811 requests for the first install weeks.</td></tr>
<tr><td>April</td><td>Install the backlog</td><td>Build the fences you signed in winter. Ask for a review after each one. Every new quote gets the full follow-up sequence.</td></tr>
</tbody>
</table>
<p>Where you can dig year-round, shift the plan earlier and lean harder on reviews and quote follow-up. Where the ground freezes, check your own frost and digging conditions before you promise dates.</p>

<h2>Is winter marketing worth it for a fence company? The math</h2>
<div class="callout"><p><strong>Winter revenue = (past customers × share who book a check × share who need a repair × average repair) + (unsold quotes × share who sign for spring × average fence)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 past customers and 120 unsold quotes from this year.</p>
<p>Past customers: 4% book a check = 12 visits. Half need a repair, at ${FIXR_REPAIR("Fixr's $500 national average")}: 6 × $500 = <strong>$3,000</strong>, plus a few stain jobs and replacement leads.</p>
<p>Unsold quotes: 5% sign for spring = 6 fences. At ${FIXR_FENCE("Fixr's national average")} of $4,500: 6 × $4,500 = <strong>$27,000</strong> of spring work booked before the rush.</p>
<p>Reviews: if 10% of the 300 leave a Google review, that's <strong>30 new reviews</strong> heading into spring.</p>
<p>Total: about <strong>$30,000</strong> booked from lists you already have. Swap in your own list sizes and prices. Even at half these rates it's real work for a few hours of messages and calls.</p></div>

<h2>What doesn't work in the fence off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and the spring rush starts without you.</li>
<li><strong>Deep discounts on installs.</strong> They train customers to wait for your sale. A reserved early spring install week, with the paperwork handled, is easier to stand behind.</li>
<li><strong>Promising dates the ground won't allow.</strong> A missed install date in February costs you a review in April.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your fence company shows up on Google across your service area and how your reviews stack up against the fence companies ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a fence owner asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run winter campaigns for fence companies: past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do fence companies do in the slow season?", "Repairs after storms, gate and post work and staining bookings keep crews busy, while the office works past customers, unsold quotes and Google reviews, and signs spring installs early."],
      ["Can you install a fence in winter?", "It depends on your area and equipment. Frozen ground and snow slow or stop post digging in cold regions, while warmer areas can install year-round. Check local frost and digging conditions before promising dates."],
      ["How do fence companies get leads in winter?", "Mostly from people who already know them: past customers, neighbors of past customers, and unsold quotes. Add storm repair checks, staining offers and weekly Google profile posts."],
      ["Why should homeowners sign a fence contract in winter?", "Because HOA approval, surveys, permits and 811 utility marking all take time and none of it needs warm ground. Signing in winter means the paperwork is done and the job is on the first spring install weeks."],
      ["Should a fence company stop marketing in winter?", "Usually no. Reviews, profile posts and website pages take weeks to pay off, so stopping in December shows up as a slow March. Marketing to your own customer and quote list costs little."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every fence installed this year and ask customers who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
