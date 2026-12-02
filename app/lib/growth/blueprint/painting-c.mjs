// Painting "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in painters' own words).
// Each page answers a search a painting contractor makes when money is slipping away, does the math with example
// numbers the owner can swap for their own (the same examples as the free tools' painting preset in
// app/lib/trade-presets.ts: $3,500 average job, 20 calls a week, 35% close, spring rush as the busy spell), credits
// other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. painting-estimate-follow-up: "how to follow up on a painting estimate", "painting estimate follow up text",
//    "homeowner not responding after painting quote", "how to close more painting jobs", "painting bid follow up".
//    Intent: a painter has written estimates going quiet and wants a sequence to copy. The generic five-message page
//    (/guides/how-to-follow-up-on-an-estimate) and the short four-step list inside
//    /guides/painting-contractor-marketing-ideas are linked, not repeated: this one is painting-specific (color
//    decisions, comparing prep and coats between bids, weather windows for exteriors, lead-safe work on older homes,
//    real paint price increases) and does the close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=painting.
// 2. revive-old-painting-estimates: "old painting estimates", "painting lead reactivation", "unsold painting quotes",
//    "follow up with old painting leads". Intent: the owner has one or two seasons of quotes that never closed
//    (exteriors pushed to "next spring", rooms never booked, colors never chosen) and wants to work them without
//    spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=painting.
// 3. painting-slow-season-marketing: "painting business slow season", "painting contractor winter marketing",
//    "how to get painting jobs in winter", "painting off season ideas". Intent: the owner wants a month-by-month plan
//    for November to April. The short winter section inside /guides/painting-contractor-marketing-ideas is linked,
//    not repeated: this one is the full plan (interiors and cabinets, property managers' year-end budgets, booking
//    spring exteriors early, reviews, profile and site work). Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Housecall Pro 2026 painting price guide (last posted November 2026: room $400-$1,200, whole
// interior $3,000-$8,000 for 1,500-2,000 sq ft, exterior about $2,500-$10,000+, cabinets $3,000-$10,000);
// Sherwin-Williams exterior application FAQ (50 F standard recommendation for latex; Duration, Resilience, SuperPaint
// and A-100 Exterior down to 35 F; stay in range and above the dew point for 48 hours); Sherwin-Williams Q2 2026
// results release (2026-07-28: "an announced 8% price increase in Paint Stores Group effective September 1");
// EPA Renovation, Repair and Painting program page (pre-1978 homes; firms paid to disturb paint must be certified,
// including sole proprietors); PaintScout "painting leads slow season" guide (updated 2023-10-03: leads slow by
// mid-October, maintenance managers often have a December 31 year-end, ask paint suppliers and realtors for referrals,
// and a question, not a recommendation, about spending 90% of the marketing budget in fall and winter).
// Fact-check 2026-12-02: HCP, Sherwin-Williams (temps, Q2 release), EPA RRP and PaintScout re-fetched and confirmed
// (wording on the 48-hour window, the PaintScout 90% question and the maintenance-manager year-end corrected). The
// Valley Marketing Group and Growigami pages render their article text with JavaScript, so the fetch saw only the
// page shell; both numbers are kept because they are in the research file with these exact links.
// From research/roofer-search-problems-2026-12-02.md (general, with its links): The Valley Marketing Group (16%
// same-day follow-up, citing a ServiceTitan report); Growigami (Hatch data: 163,212 campaigns, best response with 7
// messages over 7 days).
// Left out as unverifiable: an industry "normal" close rate for painting estimates (search results from software
// vendors and blogs ranged from about 20% to 40%+ and disagreed; a figure attributed to the PCA could not be confirmed
// because the PCA page returned 404), so owners are told to count their own; a "peak months are 5-10x winter" figure
// from a franchise blog (no method); a Housecall Pro/RISMedia "December through February is slowest" article (403);
// Sherwin-Williams' January 2026 increase (seen only in a search summary, not on a fetched page).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const HCP = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const SW_TEMP = (t = "Sherwin-Williams") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const SW_PRICE = (t = "Sherwin-Williams' second-quarter 2026 results") => A("https://investors.sherwin-williams.com/press-releases/press-release-details/2026/The-Sherwin-Williams-Company-Reports-2026-Second-Quarter-Financial-Results/default.aspx", t);
const EPA_RRP = (t = "EPA's lead-safe (RRP) rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);
const PAINTSCOUT = (t = "PaintScout") => A("https://www.paintscout.com/guides/post/painting-leads-slow-season", t);
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and other tools can connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "painting-estimate-follow-up",
    path: "/guides/painting-estimate-follow-up",
    title: "Painting Estimate Follow-Up: What to Text After the Bid",
    description: "How to follow up on a painting estimate: a 7-touch text and call plan over two weeks, texts to copy about colors, prep and start dates, and close-rate math.",
    h1: "How to follow up on a painting estimate: 7 touches that win the job (with texts to copy)",
    lede: "Follow up on a painting estimate with seven short touches over about two weeks: a text the same day, a call the next day, then texts that help with colors, comparing bids and a real start date, ending with a polite \"keep it open or close it out?\" Stop the moment they reply. On 20 estimates a month at a $3,500 average job, every 5 points of close rate is one more job a month.",
    eyebrow: "Painting sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your painting estimates followed up without you remembering?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you send the estimate, call on day 1, send photos of a similar job on day 3, help them compare bids on day 5, call again on day 7, offer a real start date on day 10 and ask "keep it open or close it out?" on day 14. Every touch should answer a question, show a photo or offer a date, never just "checking in". Stop the moment they reply. If you write 20 estimates a month at a $3,500 average, moving your close rate from 35% to 40% is one more job a month: $3,500, or $42,000 a year.</p></div>

<p>A painting estimate that goes quiet is rarely a firm no. The homeowner is waiting on other bids, still holding paint chips up to the wall, or looking at a cheaper quote that doesn't say how many coats it includes. The painter who stays in touch, politely and usefully, often gets the job.</p>

<p>Our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule for any trade. This page is the painting version: colors, prep and coats that are hard to compare between bids, exterior weather windows and lead-safe work on older homes.</p>

<h2>Why do homeowners stop responding after a painting estimate?</h2>
<ul>
<li><strong>They're collecting quotes.</strong> Two or three bids on a repaint is normal, and most people don't tell you when the others arrive.</li>
<li><strong>They can't compare the bids.</strong> Yours lists power washing, scraping, priming bare wood, caulking and two coats of a named product. The other one says "paint exterior, $X". The cheaper one looks better until someone explains the difference.</li>
<li><strong>They're stuck on colors.</strong> This one is painting's own. People who can't decide on a color don't book a painter, they just go quiet.</li>
<li><strong>Timing.</strong> Waiting until after the holidays, before guests arrive, before listing the house, or for warmer weather on an exterior.</li>
<li><strong>Budget.</strong> The whole-house number was more than they hoped.</li>
<li><strong>They picked someone else</strong> and feel awkward telling you.</li>
</ul>
<p>Most painters send the estimate and wait. ${SAME_DAY()} cites a ServiceTitan report finding that only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, so treat it as a rough picture: follow-up happens when someone remembers, and in spring nobody remembers.</p>

<h2>How much is a better painting close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers, the same ones our free tools use for painters):</strong> say you write 20 estimates a month, your average job is $3,500 and you close 35% today. That's 7 jobs a month.</p>
<p>Lift that to 40%: 20 × 0.05 = 1 more job a month. 1 × $3,500 = <strong>$3,500 more a month</strong>, or <strong>$42,000 a year</strong>.</p>
<p>Mostly exteriors? ${HCP()} puts a full exterior at roughly $2,500 to $10,000 or more. At an example $6,000 exterior, the same one extra job is $6,000 a month, or $72,000 a year.</p>
<p>That's revenue, not profit. Multiply by your own gross margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs signed (out of 20 estimates)</th><th>Monthly revenue at $3,500</th><th>Change vs 35%</th></tr></thead>
<tbody>
<tr><td>30%</td><td>6</td><td>$21,000</td><td>-$3,500</td></tr>
<tr><td>35%</td><td>7</td><td>$24,500</td><td>-</td></tr>
<tr><td>40%</td><td>8</td><td>$28,000</td><td>+$3,500</td></tr>
<tr><td>45%</td><td>9</td><td>$31,500</td><td>+$7,000</td></tr>
<tr><td>50%</td><td>10</td><td>$35,000</td><td>+$10,500</td></tr>
</tbody>
</table>
<p>What's a "normal" close rate for painters? Published figures from vendors and coaches disagree, so count your own: estimates sent and signed over the last 90 days, and how many got more than one follow-up.</p>

<h2>The 7-touch painting estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour of sending</td><td>Text</td><td>Confirms it arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>A finished job like theirs, plus help with colors</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare painting bids</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>Options if budget is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>A real start date</td></tr>
<tr><td>7</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in, and anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed the estimate for painting [the exterior / the living room, hall and stairs] at [street]. It includes [prep], two coats of [product] and full cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<p>Homeowners letting a crew into their house want to hear a voice first. If it goes to voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the painting estimate on [street]. No rush. I just want to make sure every line makes sense, especially the prep, since that's what people ask about. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 3: show a similar job and help with colors</h3>
<blockquote class="callout"><p>Hi [first name], here are a few photos of a [two-story colonial / open kitchen and family room] we finished in [area] last month, before and after. If colors are the hold-up, I'm happy to bring sample boards by or paint a couple of test patches. Just say when.</p></blockquote>
<p>Photos sell painting better than any line in an estimate, and the color offer unsticks people who would otherwise sit on your estimate for a month.</p>

<h3>Touch 4, day 5: help them compare</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing painting bids, check that each one names the paint line and sheen, the number of coats, the prep (washing, scraping, sanding, priming bare spots, caulking), who moves furniture and covers floors, cleanup, and the warranty in writing. Happy to walk through ours line by line.</p></blockquote>
<p>Home built before 1978? Under ${EPA_RRP()}, any firm paid to disturb paint in those homes must be certified, sole proprietors included. If you are and the other bid doesn't mention it, that's a fair, factual point.</p>

<h3>Touch 5, day 7: second call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again from [Company]. Calling once more about the painting. If the number didn't fit the budget, I can split it up: the front and trim this year and the rest next spring, or the main rooms first. Call or text me at [number] whenever suits you.</p></blockquote>

<h3>Touch 6, day 10: a real start date</h3>
<blockquote class="callout"><p>Hi [first name], we're scheduling the week of [date]. I have [Monday] or [Wednesday] open to start. Want me to pencil you in?</p></blockquote>
<p>Only send real dates. For exteriors, be honest about weather: ${SW_TEMP()} gives 50 F as the standard recommendation for latex, with some low-temperature lines rated down to 35 F, and says conditions should ideally stay in range and above the dew point for 48 hours after application. A date that will get rained out isn't a date.</p>

<h3>Touch 7, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your painting estimate open or close it out for now? Either answer is fine, and thanks again for having us out.</p></blockquote>
<p>This often gets the reply the other six didn't. "No thanks" is easier to send than silence, and some write back "actually, can you start after the 15th?"</p>
<p>Why seven? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's response, not signed jobs, and it's vendor data, but several useful touches beat one.</p>
<p>No answer after day 14? Don't delete them. Tag the reason if you know it (colors, timing, price, weather) and move them to a long-term list. Our guide to ${A("/guides/revive-old-painting-estimates", "reviving old painting estimates")} covers what to send months later.</p>

<h2>What not to do when following up on a painting quote</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it is. If your supplier really raised prices, you can say so: ${SW_PRICE()} announced an 8% price increase in its Paint Stores Group effective September 1, 2026. Paint is only part of your estimate, though, so work out what it actually changes before you mention it.</li>
<li><strong>Don't call every day.</strong> Two calls in two weeks is plenty.</li>
<li><strong>Don't trash the other bidder.</strong> Compare prep, coats and products, not people.</li>
<li><strong>Stop on any reply.</strong> A "no" ends the sequence. A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works for contractors")}.</li>
<li><strong>Don't ask for a review yet.</strong> That comes at the final walkthrough, when the drop cloths come up. Send it to your Google profile only, with no discount in exchange. See ${A("/guides/how-to-get-more-google-reviews-for-painters", "how painters get more Google reviews")}.</li>
</ul>

<h2>How do I make painting estimate follow-up automatic?</h2>
<p>Three honest options:</p>
<ol>
<li><strong>A person and a list.</strong> An office manager working an estimate list every morning beats any software nobody opens.</li>
<li><strong>Your estimating software.</strong> PaintScout, DripJobs, Jobber and Housecall Pro all help you send and track estimates, and some have reminders or automatic follow-up depending on the plan. If your team already lives in one, start there. Our ${A("/guides/best-crm-for-painters", "best CRM for painters guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when an estimate is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the homeowner replies.</li>
</ol>
<p>The third is what we set up for painters at TableTurnerr: the estimate goes out from your software, the follow-up runs in the CRM, and replies land in one inbox.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=painting", "painting estimate follow-up text generator")} writes a full sequence of texts and two voicemail scripts with your business name in it, ready to paste into your phone or software. For where follow-up sits among other ideas, see ${A("/guides/painting-contractor-marketing-ideas", "painting contractor marketing ideas ranked by cost per booked job")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/painting/crm-automation", "CRM follow-up automation for painting contractors")}: estimate sequences that stop on a reply, missed-call text-back for when you're on a ladder, and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How long should I wait to follow up on a painting estimate?", "Not long. Send a short text within an hour of sending the estimate to confirm it arrived, then call the next day. After that, space touches out over about two weeks."],
      ["How many times should a painter follow up on an estimate?", "About seven touches over two weeks is reasonable: five texts and two calls, each one useful (photos, help with colors, how to compare bids, a real start date). Stop as soon as the homeowner replies."],
      ["What do I text a homeowner who went quiet after a painting quote?", "Give them something: photos of a similar finished job, an offer of sample boards or test patches if colors are the hold-up, a checklist for comparing bids, or a real start date. On day 14, ask whether to keep the estimate open or close it out."],
      ["What is a good close rate for painting estimates?", "Published figures from software vendors and coaches disagree, so track your own: estimates signed divided by estimates sent over the last 90 days. Then measure whether better follow-up moves it."],
      ["How do I compete with a cheaper painting bid?", "Help the homeowner compare like with like: paint line and sheen, number of coats, prep steps, furniture and floor protection, cleanup and warranty. Compare the work, never the other painter."],
      ["Can I tell a customer paint prices are going up?", "Only if it's true and it actually changes your price. Sherwin-Williams, for example, announced an 8% Paint Stores price increase effective September 1, 2026. Paint is only part of a job, so work out the real effect first."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-painting-estimates",
    path: "/guides/revive-old-painting-estimates",
    title: "Revive Old Painting Estimates: Texts That Book the Job",
    description: "Revive unsold painting estimates from last season: who to contact, texts for exteriors put off to spring, colors and budget, consent rules, and the math.",
    h1: "How to revive old painting estimates (without spamming anyone)",
    lede: "Your unsold painting estimates from the last one or two seasons are the cheapest leads you have: you've already walked the house and the homeowner knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk again. If 5% of 200 book a fresh walk-through and you close 40% of those, that's 4 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old estimate list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold estimate from the last two years. Remove anyone who said no, hired another painter, sold the house or asked not to be contacted. Sort the rest by why they went quiet: waiting for spring, price, colors, or no reply at all. Send each group one short message with a real reason to talk (the season, a smaller first phase, help picking colors), follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable estimates × 5% who book a fresh walk-through × 40% close × $3,500 = $14,000.</p></div>

<p>Every painter has a folder, an app tab or a stack of carbon copies full of estimates that never closed. You already paid for those leads: the ad or referral, the drive, the hour at the kitchen table measuring walls. A homeowner who got an exterior quote last September still has the same peeling trim, only a winter older, and plenty of them never hired anyone. Nobody called back.</p>

<p>This page is about estimates that are months old. For estimates you sent this week, use our ${A("/guides/painting-estimate-follow-up", "7-touch painting estimate follow-up sequence")} instead.</p>

<h2>Which old painting estimates are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next spring"</td><td>Exterior quoted late in the season, or weather ran out</td><td>Yes, first</td><td>The season: "you wanted to wait for warmer weather"</td></tr>
<tr><td>Price was the problem</td><td>Whole-house number too high</td><td>Yes</td><td>A smaller first phase: front and trim, or the main rooms</td></tr>
<tr><td>Couldn't pick colors</td><td>Decision stalled</td><td>Yes</td><td>Sample boards or test patches, no charge</td></tr>
<tr><td>Did part of the house</td><td>You painted some rooms, the rest were "later"</td><td>Yes</td><td>The rooms still on the list</td></tr>
<tr><td>Planning to sell</td><td>Pre-listing work on hold</td><td>Yes, if they still own it</td><td>"Still planning to list?"</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still want it done?"</td></tr>
<tr><td>Hired another painter</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest estimates and work back. A homeowner you met last fall remembers you. One from two years ago may need you to name the street and the color of the shutters before it clicks.</p>

<h2>What should I say to revive an old painting estimate?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise the old price unless you'll honor it. Labor costs move and so does paint: ${SW_PRICE()} announced an 8% Paint Stores price increase effective September 1, 2026. Offer a fresh walk-through instead, which also catches a year of new peeling, rot or water stains the old estimate didn't cover.</p>

<h3>The "you wanted to wait for spring" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] we quoted painting the outside of your house on [street] and you wanted to wait for warmer weather. We're setting the spring exterior schedule now. Want me to take a fresh look and hold a start date? Reply STOP to opt out.</p></blockquote>
<p>Send this in late winter, before the first warm week, when every homeowner on the street calls at once.</p>

<h3>The price text: offer a smaller first phase</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted [the whole interior] last year, budget was the sticking point. A lot of customers start with [the main living areas] or [the front of the house and the trim] and do the rest later. Want me to price that? Reply STOP to opt out.</p></blockquote>
<p>Painting splits up more easily than most trades. A smaller job now often turns into the rest of the house next year, and into a referral.</p>

<h3>The colors text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last time we talked, picking colors for [the kitchen and family room] was the hold-up. I'm happy to bring sample boards by or paint a few test patches so you can see them in your light. No charge. Want to set a time? Reply STOP to opt out.</p></blockquote>

<h3>The "rest of the house" text (for past customers)</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Hope the [living room] is still looking good. When we painted it you mentioned [the bedrooms and hallway] were next. We have openings in [month]. Want me to come look? Reply STOP to opt out.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already had it painted. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>
<p>One more check before you re-quote an older home: if it was built before 1978 and the old estimate didn't price lead-safe work, fix that now. Under ${EPA_RRP()}, firms paid to do work that disturbs paint in those homes must be certified, sole proprietors included.</p>

<h2>How do I contact old painting leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your estimate form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need and why applications get rejected.</li>
<li><strong>Daytime only.</strong> Federal rules set calling hours for marketing calls and texts, and some states are stricter. Keep it to normal working hours in the customer's time zone.</li>
<li><strong>Small batches.</strong> Send 20 to 40 a day, not 400 at once, so you can answer every reply the same day. A revived lead who waits two days for an answer goes cold again.</li>
<li><strong>Say who you are.</strong> Name, company and street in the first line. "Hi, it's Painting Co" from an unknown number reads like spam.</li>
<li><strong>Honor STOP instantly,</strong> across every list and every tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old painting estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable estimates × share who book a fresh walk-through × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold estimates from the last two years. Remove the 100 who said no, hired someone else, sold or opted out: <strong>200 left</strong>.</p>
<p>5% book a fresh walk-through: 200 × 0.05 = <strong>10 walk-throughs</strong>.</p>
<p>You close 40% of those (they already know you, and many are more ready than they were): 10 × 0.40 = <strong>4 jobs</strong>.</p>
<p>At an example $3,500 average job (the number our free tools use for painters): 4 × $3,500 = <strong>$14,000</strong>. If most of the list is exteriors, run it again with your own exterior average. ${HCP()} puts a full exterior at roughly $2,500 to $10,000 or more.</p>
<p>The cost: a few hours of calls and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a walk-through</th><th>Walk-throughs (of 200)</th><th>Jobs at 40% close</th><th>Revenue at $3,500</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$5,600</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$14,000</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$22,400</td></tr>
</tbody>
</table>
<p>Your numbers will differ. A list of "next spring" exteriors behaves differently from a list of price shoppers. Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=painting", "unsold painting estimate calculator")}, which also shows what a better close rate on new estimates is worth.</p>

<h2>How do I keep old painting estimates from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time an estimate goes quiet: weather, price, colors, selling, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, in late winter before exterior season, and in early fall for interiors before the holidays.</li>
<li><strong>Keep a "rest of the house" list</strong> for every customer who said "the bedrooms are next".</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. So can most estimating software, if someone sets up the reminders. What breaks it is the spring rush, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for painters at TableTurnerr, with the list imported from your software or a spreadsheet. For the same idea aimed at finished jobs, see ${A("/guides/win-back-past-customers", "winning back past customers")}, and for the full winter plan, our ${A("/guides/painting-slow-season-marketing", "painting slow season marketing guide")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old estimate list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/painting/crm-automation", "CRM automation for painting contractors")}.</p>`,
    faq: [
      ["Is it worth following up on painting estimates from last year?", "Often, yes. The house still needs paint, usually more than before, and many homeowners never hired anyone. Start with exteriors that were put off to spring and quotes that stalled on price or colors, and skip anyone who said no or hired another painter."],
      ["Is it legal to text old painting leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["What should I say to a homeowner who got a painting quote a year ago?", "Name yourself, your company and their street, give one honest reason (spring scheduling, a smaller first phase, help picking colors), ask one question and make it easy to say no."],
      ["Should I honor the price on an old painting estimate?", "Only if you're willing to. Labor and paint prices change, so offer a fresh walk-through, which also catches new peeling or damage the old estimate didn't include."],
      ["When is the best time to contact old exterior painting estimates?", "Late winter, before the first warm week of spring, so you can offer real start dates before every homeowner on the street calls at once."],
      ["How many old painting estimates turn into jobs?", "It varies by list. Run the math at 2% and 5% of contactable estimates booking a fresh walk-through, use your own close rate and average job, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "painting-slow-season-marketing",
    path: "/guides/painting-slow-season-marketing",
    title: "Painting Slow Season Marketing: Fill Winter, Book Spring",
    description: "Painting slow season marketing month by month: sell interiors and cabinets, reach property managers before year-end, book spring exteriors early, get reviews.",
    h1: "Painting slow season marketing: how to fill winter and book spring",
    lede: "In the painting slow season, sell what you can paint (interiors, cabinets, rental turnovers) and market to people who already know you: past customers, unsold exterior estimates and this year's jobs that never left a review. Then book spring exteriors in February instead of waiting for the first warm week, when everyone calls at once.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> when exterior work stops, switch your marketing to interiors and cabinets, text past exterior customers about inside work, call property managers before their year-end budgets close, and get on paint-store counters and realtors' lists. Ask this year's customers for Google reviews. Then work your unsold exterior estimates in late winter and book spring dates early. Don't go dark: reviews, profile posts and new site pages take weeks to pay off, so what you do in December shows up in March.</p></div>

<p>Most painters know the pattern. ${PAINTSCOUT()}, a painting estimating software company, says leads typically slow down by mid-October. In cold regions the exterior season ends with the temperature: ${SW_TEMP()} gives 50 F as the standard recommendation for latex, with some low-temperature lines rated down to 35 F, and conditions should ideally stay in range and above the dew point for 48 hours after you paint. In the South and Southwest, winter is just slower. Either way, the painter who goes quiet in December usually spends April chasing leads while the ones who kept going already have a full board.</p>

<p>Our list of ${A("/guides/painting-contractor-marketing-ideas", "painting contractor marketing ideas")} ranks channels by cost per booked job and has a short winter section. This page is the full winter plan.</p>

<h2>What should a painting company do in the slow season?</h2>

<h3>1. Sell interiors and cabinets</h3>
<p>Winter is interior season. ${HCP()} puts a single room at $400 to $1,200, a whole interior at $3,000 to $8,000 for a 1,500 to 2,000 square foot home, and cabinet painting at $3,000 to $10,000. Cabinets are worth pushing: a kitchen refresh at a fraction of the cost of new cabinets is an easy story in January.</p>
<p>Make the offer specific: "rooms ready before the holidays" in November, "fresh start" rooms and cabinets in January, basements and home offices in February. Show winter-friendly selling points that are true for you: low-odor paints, rooms done one at a time, furniture moved and floors covered.</p>

<h3>2. Text past exterior customers about inside work</h3>
<p>Your customer list is your best winter lead source. Send one useful message, not a sales blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Hope the house is holding up well since we painted it. We're booking interior rooms and cabinets for [January]. If anything inside is on your list, I'd be glad to come look. Reply STOP to opt out.</p></blockquote>
<p>Add a referral line to your thank-you messages: a neighbor who hears "they painted our house and were great" calls in spring. Our ${A("/guides/contractor-referral-program", "contractor referral program guide")} covers how to ask without making it awkward.</p>

<h3>3. Property managers, realtors and paint stores</h3>
<p>Some of the best winter work isn't from homeowners at all:</p>
<ul>
<li><strong>Property managers and maintenance managers:</strong> unit turnovers happen year-round. PaintScout also points out that maintenance managers usually have a December 31 year-end and often want jobs finished before it, so call in November and early December.</li>
<li><strong>Realtors:</strong> pre-listing touch-ups and listings that need fresh paint before spring. A fast, tidy turnaround is what they buy.</li>
<li><strong>Paint store staff:</strong> the counter gets asked "do you know a good painter?" every day. Be the name they give.</li>
</ul>

<h3>4. Book spring exteriors early</h3>
<p>Your unsold estimates from the fall include people who said "let's wait for spring". Contact them in February with real start dates. Our guide to ${A("/guides/revive-old-painting-estimates", "reviving old painting estimates")} has the texts and the consent rules. For the estimates you write this winter, use the ${A("/guides/painting-estimate-follow-up", "7-touch painting estimate follow-up sequence")} so they don't sit until April.</p>

<h3>5. Google reviews</h3>
<p>Winter is review season. Go through every job you finished this year and ask the customers who never got a request. Send them to your Google profile only, with no discount or gift in exchange. Fresh reviews help you stand out when spring searches start. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} working with us. It's a roofer, but asking every past customer works the same way for painters. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-painters", "getting more Google reviews as a painter")} has the timing and the messages.</p>

<h3>6. Google profile posts and website pages</h3>
<p>Post on your Google profile every week: a finished kitchen, cabinet before-and-afters, a crew photo, a note about booking spring exteriors. An active profile with fresh photos looks like a company that's open and working.</p>
<p>If your site has one "services" page, winter is when to build real pages for cabinet painting, interior painting and the towns you want more of. New pages take time to show up on Google, which is exactly why you build them before spring.</p>

<h2>Month-by-month painting slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and year-end budgets</td><td>Ask this year's customers for Google reviews. Call property and maintenance managers. Push "ready before the holidays" rooms. Start weekly profile posts.</td></tr>
<tr><td>December</td><td>Past customers</td><td>Send the interior and cabinet message. Thank-you texts with no ask. Sort unsold exterior estimates by reason. Plan website pages.</td></tr>
<tr><td>January</td><td>Interiors and cabinets</td><td>"Fresh start" rooms and kitchens. Visit paint stores and realtors. Follow up on every new estimate.</td></tr>
<tr><td>February</td><td>Book spring</td><td>Contact "next spring" exterior estimates with real start dates. Offer exterior walk-throughs. Keep reviews coming from interior jobs.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call and form gets answered. Refresh profile photos and hours. Second round to quiet estimates.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Paint the exteriors you booked in winter. Ask for a review after each one. Every new estimate gets the full follow-up sequence.</td></tr>
</tbody>
</table>
<p>In warm regions, shift the plan by a month or two and lean harder on reviews and estimate follow-up, since you can paint outside most of the year.</p>
<p>${PAINTSCOUT("PaintScout's slow-season guide")} goes as far as asking what it would look like to spend 90% of your marketing budget in fall and winter and only 10% in summer, because marketing has to start months before you need the leads. That's a question, not a rule, but the logic holds: spring's phone calls start with winter's work. Our ${A("/guides/painting-busy-season-playbook", "painting busy season playbook")} covers what to set up before the rush hits.</p>

<h2>Is winter painting marketing worth it? The math</h2>
<div class="callout"><p><strong>Winter revenue = (past customers × share who book an interior job × average interior job) + (unsold exterior estimates × share who sign for spring × average job)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 past customers and 80 unsold exterior estimates from this year.</p>
<p>Past customers: 3% book an interior room or cabinet job = 9 jobs. At an example $2,000 average: 9 × $2,000 = <strong>$18,000</strong> of winter work.</p>
<p>Unsold exteriors: 10% sign for spring = 8 jobs. At an example $3,500 average (the number our free tools use for painters): 8 × $3,500 = <strong>$28,000</strong> of spring work booked before the rush.</p>
<p>Reviews: if 10% of the 300 leave a Google review, that's <strong>30 new reviews</strong> heading into spring.</p>
<p>Swap in your own list size and averages. Even at half these rates, it's real work booked for a few hours of messages and calls, because the people on these lists already know you.</p></div>

<h2>What doesn't work in the painting off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and the spring rush starts without you.</li>
<li><strong>Deep discounts on exteriors.</strong> They teach customers to wait for your sale. A real benefit, like a guaranteed spring start date for anyone who signs in winter, is easier to stand behind.</li>
<li><strong>Pushing exterior work into bad weather.</strong> A callback for peeling paint in May costs more than an empty week in December.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your painting company shows up on Google across your service area and how your reviews stack up against the painters ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a painter asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter campaigns for painters: past-customer and seasonal messages, old estimate follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do painters do in the slow season?", "Interior rooms, cabinets, rental turnovers and pre-listing work keep crews busy, while the office works past customers, unsold exterior estimates and Google reviews, and books spring exteriors early."],
      ["How do painting companies get jobs in winter?", "Mostly from people who already know them: past customers, referrals, property managers, realtors and paint store staff. Add a specific interior or cabinet offer and weekly Google profile posts."],
      ["How cold is too cold to paint outside?", "Sherwin-Williams gives 50 F as the standard recommendation for latex, with some low-temperature lines rated down to 35 F, and conditions should ideally stay in range and above the dew point for 48 hours after painting. Check the label of the product you use."],
      ["When should painters start booking spring exteriors?", "February. Contact estimates where the homeowner wanted to wait for warmer weather, offer real start dates and follow up on every new estimate so nothing sits until April."],
      ["Should painters offer winter discounts?", "Be careful with deep discounts, which can teach customers to wait for a sale. A real scheduling benefit, like a guaranteed spring start date or quick winter interior openings, is easier to stand behind."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every job finished this year and ask customers who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
