// HVAC "blueprint" guides, batch C (added 2026-12-02, mirroring roofing-c.mjs). Each page answers a search an HVAC owner
// makes when replacement money is slipping away, does the math with example numbers the owner can swap for their own,
// credits other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. hvac-estimate-follow-up: "hvac estimate follow up", "how to follow up on an hvac quote", "hvac replacement close
//    rate", "homeowner not responding after hvac estimate", "hvac follow up text". Intent: owner or comfort advisor has
//    replacement quotes going quiet and wants a sequence to copy. HVAC angle: two speeds (system down vs still running),
//    bid comparison (load calc, line set, refrigerant), financing, the ended 25C credit. The generic page
//    (/guides/how-to-follow-up-on-an-estimate) is linked, not repeated. Magnet: /tools/estimate-follow-up-texts?trade=hvac.
// 2. revive-old-hvac-estimates: "unsold hvac estimates", "old hvac quotes follow up", "hvac lead reactivation",
//    "declined hvac replacement follow up". Intent: owner has 6-24 months of unsold replacement quotes and
//    "repaired it for now" customers and wants to work them before the next heat wave or cold snap without spamming
//    anyone. Magnet: /tools/unsold-estimate-calculator?trade=hvac.
//
// Sources read 2026-12-01/02:
// - ServiceTitan, HVAC replacement cost by state: $17,040 national average total invoiced cost for residential
//   installations in 2025, from its own customers' invoices, "not nationally representative".
//   https://www.servicetitan.com/toolbox/state-of-the-trades/trends/hvac-replacement-cost-by-state
// - ServiceTitan, financing in the trades (published 2026-07-08): financed jobs median ticket 64% higher overall, 66% in
//   HVAC, vs comparable jobs where the customer declined financing (H2 2025); 51% of contractors used financing in 2025;
//   "correlational, not causal". https://www.servicetitan.com/toolbox/state-of-the-trades/trends/financing-in-the-trades
// - Money (2026-06-05): national average about $7,500 for a new system (as reported there); price pressure from the
//   refrigerant transition, tariffs and materials, labor shortage.
//   https://money.com/whats-causing-hvac-prices-to-rise-in-2026-and-how-much-more-you-should-expect-to-pay/
// - IRS, Energy Efficient Home Improvement Credit (25C): property placed in service on or after Jan 1 2023 and before Dec 31 2025 (page wording);
//   30% of qualified costs, $2,000 a year for qualified heat pumps.
//   https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit
// Fact-check 2026-12-02: cut The Valley Marketing Group "16% same-day follow-up" and Growigami/Hatch "163,212 campaigns,
// 7 messages over 7 days" figures: both pages were re-fetched and no longer contain those numbers.
// Left out as unverifiable: ACHR News close-rate survey figures (financing 38% vs 49%, options 42% vs 52%; page returned
// 403), vendor "industry average" HVAC close rates (25%, 43%) with no traceable study, Simpro's tech-lead close rates,
// HomeAdvisor/Angi/ConsumerAffairs cost pages (403), exact EPA R-410A rule dates (trade press returned 403).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const ST_COST = (t = "ServiceTitan") => A("https://www.servicetitan.com/toolbox/state-of-the-trades/trends/hvac-replacement-cost-by-state", t);
const ST_FIN = (t = "ServiceTitan's financing analysis") => A("https://www.servicetitan.com/toolbox/state-of-the-trades/trends/financing-in-the-trades", t);
const MONEY = (t = "Money") => A("https://money.com/whats-causing-hvac-prices-to-rise-in-2026-and-how-much-more-you-should-expect-to-pay/", t);
const IRS_25C = (t = "the IRS page for the credit") => A("https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "hvac-estimate-follow-up",
    path: "/guides/hvac-estimate-follow-up",
    title: "HVAC Estimate Follow-Up: Texts and Calls That Close Jobs",
    description: "How to follow up on an HVAC replacement estimate: a fast plan for no-AC or no-heat calls, a 7-touch plan for the rest, texts to copy and the close-rate math.",
    h1: "How to follow up on an HVAC estimate: two speeds, seven touches, texts to copy",
    lede: "Follow up on an HVAC replacement estimate at the speed the homeowner is deciding. If the system is down, they decide in a day or two, so text within the hour and call that evening. If it still runs, use seven short, useful touches over about two weeks and stop the moment they reply. On 20 estimates a month, every 5 points of close rate is about one more system a month.",
    eyebrow: "HVAC sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your HVAC replacement quotes followed up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> sort every replacement estimate into "system down" or "still running" before you leave the driveway. System down: text within the hour, call that evening, text the next morning with a real install date and a repair-for-now option, and close it out by day 3. Still running: text the same day, call on day 1, text on days 3 and 5, call on day 7, offer a real install date on day 10, and send a "keep it open or close it out?" text on day 14. Every touch answers a question or offers something, never just "checking in". In the example below, moving from 30% to 35% on 20 estimates a month is one more system a month, about $17,000 at ServiceTitan's 2025 average.</p></div>

<p>An HVAC quote that goes quiet is rarely a firm no. The homeowner is waiting on two other companies, trying to work out why one quote is $4,000 cheaper, asking a brother-in-law who "knows HVAC", or hoping the old unit limps through one more summer. Whoever stays in touch, politely and usefully, tends to get the install.</p>

<p>Our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on any estimate")} has a simple five-message schedule. This is the HVAC version: replacement tickets, two very different decision speeds, and the questions only HVAC quotes raise.</p>

<h2>Why do homeowners stop responding after an HVAC quote?</h2>
<ul>
<li><strong>They're getting more quotes.</strong> On a system replacement, two or three bids is normal, and nobody tells you when the others come in.</li>
<li><strong>They can't compare them.</strong> One quote is a 3-ton heat pump with a new line set and a load calculation; another is "3-ton system, installed". The cheaper one wins until someone explains the difference.</li>
<li><strong>The price shocked them.</strong> Many homeowners last bought a system 15 or more years ago. ${MONEY()} reported in June 2026 that systems that cost well under $10,000 before 2020 now often cost more than that.</li>
<li><strong>A repair bought them time.</strong> You recharged it or swapped a capacitor, it's cooling again, and the urgency is gone until it fails again.</li>
<li><strong>They picked someone else,</strong> often whoever could install first.</li>
</ul>
<p>Most shops send the quote and wait, and in July, with every tech and CSR buried in no-cool calls, nobody remembers to follow up at all.</p>

<h2>Is the system down or still running? Pick the right speed</h2>
<table>
<thead><tr><th>Type of estimate</th><th>Example</th><th>How fast they decide</th><th>Follow-up pace</th></tr></thead>
<tbody>
<tr><td>System down</td><td>Compressor failed in a heat wave, no heat in a cold snap</td><td>Hours to two days</td><td>4 touches in 3 days</td></tr>
<tr><td>Failing but running</td><td>18-year-old unit, a leak you keep topping up, repeat repairs</td><td>One to four weeks</td><td>7 touches over 14 days</td></tr>
<tr><td>Planned upgrade</td><td>Switching to a heat pump, fixing a hot upstairs, adding a zone</td><td>Weeks to months</td><td>7 touches, then a long-term list</td></tr>
</tbody>
</table>

<h3>System down: the 3-day plan</h3>
<p>A family with no AC in August, or no heat with a baby or an elderly parent in the house, is not comparing SEER2 ratings for three weeks. They're calling whoever answers.</p>
<ol>
<li><strong>Within the hour:</strong> a text recapping the options.</li>
<li><strong>That evening:</strong> a call to answer questions while everyone is home.</li>
<li><strong>Next morning:</strong> a text with a real install date and, if one exists, a repair-for-now price to get them cooling or heating while they decide.</li>
<li><strong>Day 3:</strong> a polite close-out.</li>
</ol>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Recap from today: option 1 is [system], option 2 is [system]. We can install [day]. If you need time to decide, I can also price a repair to get the house cool in the meantime. Text me with any questions. Reply STOP to opt out.</p></blockquote>
<p>Offering the repair isn't leaving money on the table. A customer you treated fairly in a crisis calls you for the replacement. If you found a real safety problem, like a cracked heat exchanger, handle it by your safety procedure and say so plainly. Don't use it as a sales line.</p>

<h2>How much is a better HVAC close rate worth?</h2>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average replacement</strong></p>
<p><strong>Worked example (example numbers):</strong> say you or your comfort advisor write 20 replacement estimates a month. For the ticket we'll use ${ST_COST()}'s 2025 national average of $17,040, which is total invoiced cost (equipment, labor, permits) on residential installs by its own customers, so not nationally representative. You close 30% today, so 6 systems.</p>
<p>Lift that to 35%: 20 × 0.05 = 1 more system a month. 1 × $17,040 = <strong>$17,040 more a month</strong>, or <strong>$204,480 a year</strong>.</p>
<p>Your tickets run smaller? ${MONEY()} reported a national average of about $7,500 for a new system. Then the same one extra system is $7,500 a month, or $90,000 a year.</p>
<p>That's revenue, not profit. Multiply by your own gross margin.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Systems sold (of 20 estimates)</th><th>Monthly revenue at $17,040</th><th>Change vs 30%</th></tr></thead>
<tbody>
<tr><td>25%</td><td>5</td><td>$85,200</td><td>-$17,040</td></tr>
<tr><td>30%</td><td>6</td><td>$102,240</td><td>-</td></tr>
<tr><td>35%</td><td>7</td><td>$119,280</td><td>+$17,040</td></tr>
<tr><td>40%</td><td>8</td><td>$136,320</td><td>+$34,080</td></tr>
<tr><td>45%</td><td>9</td><td>$153,360</td><td>+$51,120</td></tr>
</tbody>
</table>
<p>These close rates are examples, not benchmarks. Count your own: replacement estimates sent and signed over the last 90 days, split by system down and still running. The gap between those two numbers usually shows where follow-up is missing.</p>

<h2>The 7-touch HVAC estimate follow-up for systems that still run</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms the quote arrived, names the options</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person for questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>What you found: data plate, rust, the leak</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare HVAC bids</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>Options if price is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>A real install date</td></tr>
<tr><td>7</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>

<h3>Touch 1, day 0</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed your quote with three options for the system at [street]: [good], [better], [best]. Each includes [line set / pad / thermostat / permit / haul-away]. Did it come through OK? Reply STOP to opt out.</p></blockquote>

<h3>Touch 3, day 3: show them what you saw</h3>
<blockquote class="callout"><p>Hi [first name], here are the photos from the visit: the data plate showing the unit is from [year], the rust on the coil and the oily spot where it's leaking. That's why we suggested replacing rather than another recharge. Questions on any of it?</p></blockquote>

<h3>Touch 4, day 5: help them compare</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing quotes, check that each one lists the size and how it was worked out, the efficiency rating, new line set or reusing the old one, the refrigerant, permit, thermostat, ductwork changes and the warranty in writing, including who registers it. Happy to go line by line on ours.</p></blockquote>
<p>Only list what you actually include. A calm checklist beats criticizing the other bidder.</p>

<h3>Touch 5, day 7: the price call</h3>
<p>If the number was the problem, show a lower tier, a repair that buys a season, or financing if you really offer it. ${ST_FIN()} found financed HVAC jobs on its platform had a median ticket 66% higher than comparable jobs where the customer turned financing down. ServiceTitan says plainly that's correlational, not proof financing caused it, but it suggests a lot of homeowners decide on the monthly payment, not the total.</p>
<p>And don't count a federal tax credit you can't promise. Per ${IRS_25C()}, the 25C energy efficient home improvement credit, including up to $2,000 a year for qualified heat pumps, only covers property placed in service before December 31, 2025. Point customers to their utility and state programs and their tax preparer instead.</p>

<h3>Touches 6 and 7: a real date, then an easy no</h3>
<blockquote class="callout"><p>Hi [first name], we're booking installs for the week of [date] and have [Tuesday] or [Thursday] open. Want me to hold one?</p></blockquote>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your quote open or close it out for now? Either answer is fine, and thanks for having us out.</p></blockquote>
<p>Why seven? There's no magic number. Seven spaced touches over two weeks gives a homeowner who is collecting two or three bids time to get the others in, and each touch brings something new: photos, a comparison checklist, a payment option, a date. Stop at one text and you're often out of the picture before they decide.</p>
<p>Still nothing after day 14? Tag the reason (price, timing, repaired it) and move them to a long-term list. Our guide to ${A("/guides/revive-old-hvac-estimates", "reviving old HVAC estimates before the season")} covers what to send months later.</p>

<h2>What not to do when following up on an HVAC estimate</h2>
<ul>
<li><strong>No fake deadlines or scare tactics.</strong> "Price good until Friday" only if it is.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Software texts on a local number need ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC registration")}.</li>
<li><strong>Ask for the review after the install,</strong> not during the sale, on Google only and with no discount for it. See ${A("/guides/how-to-get-more-google-reviews-for-hvac", "getting more Google reviews as an HVAC company")}.</li>
</ul>

<h2>How do I make HVAC estimate follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> A sharp CSR or office manager working the open-quote list every morning beats software nobody opens. Our ${A("/guides/hvac-csr-phone-script", "HVAC CSR phone script")} helps on those calls.</li>
<li><strong>Your field software.</strong> ServiceTitan, Housecall Pro and Jobber all track estimates, and some plans include follow-up features. If your team lives in one, start there. Our ${A("/guides/best-crm-for-hvac", "best CRM for HVAC guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, call reminders land on the right person, and everything stops when the homeowner replies.</li>
</ol>
<p>The third is what we set up for HVAC companies at TableTurnerr: quotes go out from your field software, follow-up runs in the CRM, and replies land in one inbox even in the middle of a heat wave. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=hvac", "HVAC estimate follow-up text generator")} writes seven texts and two voicemail scripts with your business name in them, ready to copy.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/hvac/crm-automation", "CRM follow-up automation for HVAC companies")}: replacement quote sequences that stop on a reply, missed-call text-back and a Google review request after every install. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on an HVAC estimate?", "Within the hour by text, either way. If the system is down, call that same evening, because the homeowner will decide in a day or two. If it still runs, call the next day and space the rest over about two weeks."],
      ["How many times should an HVAC company follow up on a replacement quote?", "About seven touches over two weeks for a system that still runs: five texts and two calls, each with something useful. For a no-AC or no-heat call, four touches in three days. Stop as soon as they reply."],
      ["What should I text a homeowner who went quiet after an HVAC quote?", "Give them something: photos of the data plate or the leak, a checklist for comparing HVAC bids, an answer about financing or a real install date. On the last touch, ask whether to keep the quote open or close it out."],
      ["What is a good close rate on HVAC replacement estimates?", "Published benchmarks vary widely and mostly come from vendors. Track your own: replacement estimates signed divided by estimates sent over the last 90 days, split into system-down calls and systems that still run."],
      ["Does offering financing help close HVAC jobs?", "ServiceTitan found financed HVAC jobs on its platform had a median ticket 66% higher than comparable jobs where customers declined financing in late 2025. It calls the finding correlational, not causal. Mention financing only if you really offer it."],
      ["Can I still mention the federal tax credit for heat pumps?", "Not as a sure thing. The IRS page for the 25C credit only covers property placed in service before December 31, 2025. Point customers to utility and state programs and their tax preparer instead."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-hvac-estimates",
    path: "/guides/revive-old-hvac-estimates",
    title: "Revive Old HVAC Estimates: Who to Text Before the Season",
    description: "How to revive unsold HVAC estimates and repair-for-now customers before the next heat wave: who to contact, texts to copy, consent rules and what 5% is worth.",
    h1: "How to revive old HVAC estimates before the next heat wave (without spamming anyone)",
    lede: "Your unsold HVAC replacement quotes and repair-for-now customers from the last 6 to 24 months are the cheapest leads you have: you've seen the equipment and the homeowner knows your name. Clean the list, contact the rest before the season instead of during it, and give each person one honest reason to talk again. If 5% of 200 book a fresh visit and you close 40% of those, that's 4 systems.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old HVAC quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold replacement quote from the last two years, plus every customer who chose a repair over the replacement you recommended. Remove anyone who said no, hired someone else, moved or asked not to be contacted. Contact the rest in March and April for cooling and in September and October for heating, before the rush, in small batches with one honest reason (an aging system before summer, financing, a re-quote now that prices and incentives have changed). Follow up once, then stop. Text only people who agreed to texts. Example: 200 contactable quotes × 5% who book a visit × 40% close × $17,040 = about $68,000.</p></div>

<p>Every HVAC shop has a pile of replacement quotes that never closed and a longer list of "just fix it for now" customers. You paid for those leads already: the ad, the truck roll, the diagnosis, the comfort advisor's evening. That 17-year-old unit you recharged last July didn't get younger. When it quits in the next heat wave, the homeowner calls whoever answers first, and if nobody from your shop has been in touch since, that might not be you.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/hvac-estimate-follow-up", "HVAC estimate follow-up plan")} instead.</p>

<h2>Which old HVAC estimates are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Repaired it for now"</td><td>Paid for a recharge, capacitor or motor instead</td><td>Yes, first</td><td>The system is a year older; check it before the season</td></tr>
<tr><td>"Wanted to wait"</td><td>After summer, after the holidays, tax refund</td><td>Yes</td><td>"You mentioned waiting until..."</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>Financing (if you offer it), a different tier, an updated quote</td></tr>
<tr><td>Quoted with the federal credit</td><td>Counted on 25C, didn't install in time</td><td>Yes, carefully</td><td>An honest updated number</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still on your list?"</td></tr>
<tr><td>Maintenance plan member</td><td>Declined at a visit</td><td>At the next tune-up</td><td>A conversation in person, not a text</td></tr>
<tr><td>Hired another company</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the repair-for-now group. They already trust you with the equipment, and their system is the likeliest to fail when you're too busy to fit them in. Then work newest to oldest. A homeowner from last spring remembers you; one from two years ago may need the street and the unit's age before it clicks.</p>

<h2>When is the best time to follow up on old HVAC quotes?</h2>
<p>Before the season, not in the middle of it. In a heat wave your phones are already full and your techs are booked out. A revived lead who calls back then waits, gets annoyed and calls someone else.</p>
<ul>
<li><strong>Cooling quotes:</strong> March and April, before the first hot week.</li>
<li><strong>Heating quotes:</strong> September and October, before the first cold snap.</li>
<li><strong>Anniversary:</strong> about a year after the original visit, when "last year" still means something.</li>
</ul>
<p>Shoulder months are when you have install slots to fill anyway. Our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season marketing guide")} covers the rest of what to do with those weeks.</p>

<h2>What should I say to revive an old HVAC estimate?</h2>
<p>One honest reason, one question, an easy way out. And don't promise the old price unless you'll honor it. ${MONEY()} reported in June 2026 that the refrigerant transition, tariffs on imported metals, and a shortage of technicians have all pushed system prices up. Offer to re-check the quote instead.</p>

<h3>The "repaired it for now" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [July] we recharged the AC at [street] to get you through the summer, and the unit was about [17] years old then. Before it gets hot again, want us to check it and give you an updated replacement price, just in case? Reply STOP to opt out.</p></blockquote>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your system last [fall], you wanted to wait until [after the holidays]. We're booking spring installs now, before the summer rush. Want me to re-check the quote and hold a date? Reply STOP to opt out.</p></blockquote>

<h3>The price or financing text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Budget was the sticking point on your quote last year. We now offer monthly payment options through [lender], and I can also price a simpler system. Want me to send both? Reply STOP to opt out.</p></blockquote>
<p>Only mention financing you really offer. ${ST_FIN()} found financed HVAC jobs on its platform carried a median ticket 66% higher than comparable jobs where the customer declined financing, and calls that correlational. For a "price" lead, a payment option is often the reason they say yes now.</p>

<h3>The tax credit text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. The heat pump quote we gave you last year counted a federal tax credit. That credit only covered systems installed before December 31, 2025, so I'd like to give you an honest updated number and check for any utility rebates in [area]. Want me to? Reply STOP to opt out.</p></blockquote>
<p>Per ${IRS_25C()}, the 25C credit, including up to $2,000 a year for qualified heat pumps, only covers property placed in service before December 31, 2025. Telling people before they find out from their tax preparer builds trust. Check local utility and state programs yourself, and don't promise any rebate until you've confirmed it.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of the system. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until the next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the unit's age, one question.</p>

<h2>How do I contact old HVAC leads without spamming them?</h2>
<p>General information, not legal advice. Texting rules change and the fines are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need prior written consent. If your service agreement or estimate form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from software on a local number need ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC registration")}.</li>
<li><strong>Daytime only.</strong> Federal rules limit telemarketing calls and texts to 8am to 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so every reply gets answered the same day.</li>
<li><strong>Say who you are</strong> in the first line: name, company, street.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>

<h2>What is reviving 5% of old HVAC estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a fresh visit × your close rate on those × average replacement</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold replacement quotes and repair-for-now customers from the last two years. Remove the 100 who said no, hired someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a fresh visit: 200 × 0.05 = <strong>10 visits</strong>.</p>
<p>You close 40% of those (they know you, and their equipment only got older): 10 × 0.40 = <strong>4 systems</strong>.</p>
<p>At ${ST_COST()}'s 2025 average invoice of $17,040 (its own customers' residential installs, not nationally representative): 4 × $17,040 = <strong>$68,160</strong>. At the $7,500 national average reported by ${MONEY()}: <strong>$30,000</strong>.</p>
<p>The cost: a few hours of calls and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a visit</th><th>Visits (of 200)</th><th>Systems at 40% close</th><th>Revenue at $17,040</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$27,264</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$68,160</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$109,056</td></tr>
</tbody>
</table>
<p>Your list will behave differently: a pile of repair-for-now customers in Phoenix in April is not a pile of "never replied" from two years ago. Run your own numbers in our free ${A("/tools/unsold-estimate-calculator?trade=hvac", "unsold HVAC estimate calculator")}. It opens with HVAC service-call examples ($450 and 50%), so type your replacement ticket over them, and enter the share that ends up signing (5% booking × 40% closing = 2%).</p>
<p>Old lists work for more than sales. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.</p>

<h2>How do I keep old HVAC quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: repaired, timing, price, credit, unknown.</li>
<li><strong>Schedule touches</strong> before each season and on the anniversary of the visit.</li>
<li><strong>Flag repair-for-now systems</strong> so the tech at the next tune-up knows to bring it up. Our guide to ${A("/guides/how-to-sell-maintenance-plans", "selling maintenance plans")} covers turning those visits into members.</li>
<li><strong>Review monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this, and so can field software if someone sets up the reminders. What breaks it is the busy season. That's why we set these campaigns up to run on their own in the CRMs we manage for HVAC companies at TableTurnerr. For finished jobs rather than quotes, see ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number before the season, and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/hvac/email-sms-campaigns", "text and email campaigns for HVAC companies")}.</p>`,
    faq: [
      ["Is it worth following up on HVAC quotes from a year ago?", "Often, yes. The equipment is a year older and many homeowners never hired anyone. Start with customers who chose a repair over the replacement, then \"wanted to wait\" and price leads. Skip anyone who said no or hired another company."],
      ["When should I contact old HVAC leads?", "Before the season: March and April for cooling quotes, September and October for heating. In a heat wave or cold snap you're already booked, and a revived lead who has to wait calls someone else."],
      ["Is it legal to text old HVAC customers?", "It depends on consent. Marketing texts generally need prior written consent, and software texts from a local number need A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old HVAC quote?", "Only if you want to. Equipment, refrigerant and labor costs have moved, so offer to re-check the quote instead of promising the old number."],
      ["What do I tell customers whose old quote included the federal tax credit?", "Tell them before they find out at tax time. The IRS page for the 25C credit only covers property placed in service before December 31, 2025. Give an honest updated price and check utility or state programs before promising any rebate."],
      ["How many old HVAC estimates come back?", "It depends on the list. Run the math at 2% and 5% of contactable quotes booking a fresh visit with your own close rate and average ticket, then track what actually happens."],
    ],
  },
];
