// Deck builder "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in deck builders' own words).
// Each page answers a search a deck builder makes when money is slipping away, does the math with example numbers the
// owner can swap for their own (the same examples as the free tools' deck-builders preset in app/lib/trade-presets.ts:
// $12,000 average deck, 12 calls a week, 30% close, spring rush as the busy spell; the unsold estimate calculator's
// starting values of 20 estimates a month and 120 old estimates), credits other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. deck-estimate-follow-up: "how to follow up on a deck estimate", "deck quote follow up text", "homeowner not
//    responding after deck estimate", "how to close more deck jobs", "deck builder close rate". Intent: a deck builder
//    has design proposals going quiet and wants a sequence to copy. The generic five-message page
//    (/guides/how-to-follow-up-on-an-estimate) is linked, not repeated: this one is the deck version (two decision-makers,
//    bids that don't compare like for like, HOA and permit timing, phasing a build, the three-day cancellation right) over
//    about three weeks, and does the close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=deck-builders.
// 2. revive-old-deck-estimates: "old deck estimates", "unsold deck quotes", "deck lead reactivation", "follow up with old
//    deck leads". Intent: the owner has one or two seasons of proposals that said "next year" and wants to work them in
//    winter without spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=deck-builders.
// 3. deck-builder-slow-season-marketing: "deck builder slow season", "deck builder winter marketing", "how to get deck
//    jobs in winter", "deck company off season". Intent: a plan for Thanksgiving through the late-winter booking rush.
//    The ranked channel list and 30/60/90 plan in /guides/deck-builder-marketing-ideas are linked, not repeated: this one
//    is the seasonal calendar (sign spring builds, book maintenance and repair, reviews, project pages, a May "check your
//    deck" campaign). Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr "Cost to build a deck" (last updated 2023-01-11: about $14,000 average, $9,000-$20,000
// typical; pressure-treated $15-$25/sq ft installed; composite $28-$40/sq ft installed; permit $100-$500); Fixr "Deck
// repair cost" (updated 2025-01-31: repair $1,500 average, $500-$3,000; staining or sealing $550-$850; railing repair
// $25-$100 per linear foot); Decks.com "Best time to build a deck" (Trex-sponsored site, dated 2021-10-20: high-quality contractors can be booked
// 6-9 or 12+ months out, permits alone can take weeks, winter typically the cheapest time to build, pre-season incentives);
// NADRA deck safety page (May is Deck Safety Month; 60+ million decks in the U.S.; an estimated 30 million past their
// useful life; recommends ASHI-certified inspectors or a knowledgeable deck builder for older decks); FTC "Buyer's
// Remorse: The FTC's Cooling-Off Rule May Help" (September 2025: three business days to cancel most sales made at home
// of $25 or more, seller must give two copies of a cancellation form).
// Fact-check 2026-12-02: cut the 16% same-day follow-up stat (Valley Marketing Group page no longer says it), the Hatch
// 163,212-campaign stat (Growigami page no longer has it) and Zonda's 2025 Cost vs. Value deck figures (JLC page 403,
// not in the research file).
// Left out as unverifiable: a national close rate for deck estimates (no neutral source; owners are told to count their
// own); the "book early and save 10-15%" figure from a deck contractor's blog (single vendor claim); Archadeck and
// HomeAdvisor deck pages (403); specific quiet-hour times for texting (not fetched, so the pages say daytime and point to
// the A2P guide); winter footing and frozen-ground rules (vary by code and inspector, so owners are told to check locally).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);
const FIXR_REPAIR = (t = "Fixr's deck repair cost guide") => A("https://www.fixr.com/costs/deck-repair", t);
const DECKS_COM = (t = "Decks.com") => A("https://www.decks.com/how-to/articles/best-time-to-build-a-deck", t);
const NADRA = (t = "NADRA, the North American Deck and Railing Association") => A("https://www.nadra.org/deck-safety", t);
const FTC = (t = "the FTC's Cooling-Off Rule") => A("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, QuickBooks and others connect through Zapier or Make. Run jobs in Buildertrend or JobTread? Ask us how it would connect. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "deck-estimate-follow-up",
    path: "/guides/deck-estimate-follow-up",
    title: "Deck Estimate Follow-Up: A 3-Week Text and Call Sequence",
    description: "How to follow up on a deck estimate: 7 texts and calls over three weeks, messages to copy, how to help couples compare bids, and what a 5-point lift is worth.",
    h1: "How to follow up on a deck estimate: a 3-week sequence (with texts to copy)",
    lede: "Follow up on a deck estimate with seven short touches over about three weeks: a text the same day, a call the next day, then messages that each help the homeowners decide, like photos of a similar deck, a checklist for comparing bids and a real build date tied to your permit timeline. Stop the moment they reply. At 20 estimates a month and a $12,000 example deck, every 5 points of close rate is one more deck a month.",
    eyebrow: "Deck sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your deck estimate follow-ups to run by themselves?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you send the proposal, call on day 1, send photos of a similar deck on day 3, a bid-comparison checklist on day 6, call again on day 9 with options if the price was the problem, offer a real build window on day 14 and send a "keep it open or close it out?" text on day 21. Every touch should help them decide, never just "checking in". Stop the moment they reply. If you write 20 deck estimates a month, moving your close rate from 30% to 35% is one more deck a month: $12,000 in sales at an example average deck.</p></div>

<p>A deck proposal that goes quiet is rarely a firm no. A deck is a planned purchase, usually made by two people, often after weeks of scrolling photos. After you leave, they're comparing your bid with two others that don't price the same thing, waiting on the HOA, arguing about composite versus wood, or telling each other "let's decide after the holidays". The builder who stays in touch, usefully, tends to get the contract.</p>

<p>For the plain version that works in any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the deck version: a longer decision, two decision-makers, design changes, permits and a build calendar that fills up every spring.</p>

<h2>Why do homeowners go quiet after a deck estimate?</h2>
<ul>
<li><strong>The bids don't compare.</strong> One quote is pressure-treated framing with composite boards and aluminum rail; another is all pressure-treated with wood rail. ${FIXR_DECK()} (last updated January 2023) puts pressure-treated at about $15 to $25 a square foot installed and composite at about $28 to $40, so two honest bids on the same footprint can be thousands apart.</li>
<li><strong>Two people have to agree.</strong> One loves the design, the other saw the number.</li>
<li><strong>They're waiting on someone else:</strong> HOA approval, a permit question, a survey or a home equity loan.</li>
<li><strong>Timing.</strong> "We'll do it in spring" in October means "ask us again in January".</li>
<li><strong>They picked another builder</strong> and feel awkward telling you.</li>
</ul>
<p>Most builders send the proposal and wait. Ask around and most owners admit the same thing: follow-up happens when someone remembers, and in May nobody remembers.</p>

<h2>How much is a better deck close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra sales a month = estimates a month × close-rate lift × average deck</strong></p>
<p><strong>Worked example (example numbers):</strong> say you get 12 calls a week, write 20 deck estimates a month in the spring and your average contract is $12,000. You close 30% today, so 6 decks a month.</p>
<p>Lift that to 35%: 20 × 0.05 = 1 more deck a month. 1 × $12,000 = <strong>$12,000 more a month</strong>. If you estimate at that pace for six months of the year, that's <strong>$72,000 more a season</strong>.</p>
<p>Public references run higher than our example. ${FIXR_DECK("Fixr")} put the average deck at about $14,000, with most between $9,000 and $20,000, in its January 2023 update. If your contracts look more like that, each extra point is worth more.</p>
<p>That's sales, not profit. Multiply by your own gross margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Decks signed (out of 20 estimates)</th><th>Monthly sales at $12,000</th><th>Change vs 30%</th></tr></thead>
<tbody>
<tr><td>25%</td><td>5</td><td>$60,000</td><td>-$12,000</td></tr>
<tr><td>30%</td><td>6</td><td>$72,000</td><td>-</td></tr>
<tr><td>35%</td><td>7</td><td>$84,000</td><td>+$12,000</td></tr>
<tr><td>40%</td><td>8</td><td>$96,000</td><td>+$24,000</td></tr>
<tr><td>45%</td><td>9</td><td>$108,000</td><td>+$36,000</td></tr>
</tbody>
</table>
<p>We couldn't find a neutral national close rate for deck estimates, so don't chase someone else's number. Count your own: proposals sent and contracts signed over your last full season, and how many of the unsigned ones got more than one follow-up.</p>

<h2>The 7-touch deck estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour of sending</td><td>Text</td><td>Confirms it arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to answer questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>A finished deck like theirs</td></tr>
<tr><td>4</td><td>Day 6</td><td>Text</td><td>How to compare deck bids line by line</td></tr>
<tr><td>5</td><td>Day 9</td><td>Call (voicemail if no answer)</td><td>Options if price is the problem</td></tr>
<tr><td>6</td><td>Day 14</td><td>Text</td><td>A real build window, tied to the permit</td></tr>
<tr><td>7</td><td>Day 21</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in, and anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed the proposal for your deck on [street]: [size] in [material], with [railing], stairs, permit and haul-away of the old deck. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the deck proposal. No rush. I just want to make sure the drawing and every line make sense to both of you. Happy to walk through it on a call or at the house. Call or text me at [number].</p></blockquote>
<p>Offer to talk to both decision-makers. A proposal explained once, to the person who wasn't at the measure, closes more often than one forwarded with "what do you think?"</p>

<h3>Touch 3, day 3: show them a deck like theirs</h3>
<blockquote class="callout"><p>Hi [first name], here are a few photos of a [material] deck we built in [nearby town] last [season], about the same size as yours. The second photo shows the [railing] you were asking about. Want the address so you can drive by?</p></blockquote>

<h3>Touch 4, day 6: help them compare bids</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing deck bids, check that each one names the board brand and color, the framing lumber and joist spacing, how many footings and how deep, how the deck attaches to the house and is flashed, the railing type, permit and inspections, removal of the old deck, and the labor warranty in writing. Happy to go through ours line by line.</p></blockquote>
<p>This text does the selling for you if your bid is the complete one. It also gives the couple a way to talk about price without guessing.</p>

<h3>Touch 5, day 9: second call, with options</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again. If the number was more than you planned, there are a few ways to bring it down: a slightly smaller footprint, a different board line, or building the deck now and adding the [pergola / lighting / privacy wall] later. Call or text me at [number] and I'll price whichever you like.</p></blockquote>
<p>Phasing is the deck builder's best budget tool. A homeowner who signs a smaller first phase often comes back for the second.</p>

<h3>Touch 6, day 14: a real build window</h3>
<blockquote class="callout"><p>Hi [first name], permits in [town] are taking about [X] weeks right now, so if we sign by [date] we can build the week of [date]. Want me to hold that spot?</p></blockquote>
<p>Only send this if the dates are real. Spring calendars do fill up, and an honest "here's when we could build" is the only urgency you need.</p>

<h3>Touch 7, day 21: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your deck proposal open or close it out for now? Either answer is fine, and thanks again for having us out.</p></blockquote>
<p>Why seven touches over three weeks? It gives both decision-makers several useful reasons to reply without turning into a pest, and deck decisions take longer than most: design changes, HOA answers and permit questions all take days, not hours. Test it against your own replies and adjust. No answer after day 21? Tag the reason and move them to a long-term list. Our guide to ${A("/guides/revive-old-deck-estimates", "reviving old deck estimates")} covers what to send next season.</p>

<h2>What not to do when following up on a deck estimate</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Lumber is going up Friday" only if your supplier really sent a price notice you can show.</li>
<li><strong>Don't call every few days.</strong> Two calls in three weeks is plenty.</li>
<li><strong>Don't trash the other builder.</strong> Compare scope, not people.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> text in normal daytime hours, and register your number: texts sent from software on a local number need ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC registration")}.</li>
<li><strong>Give the cancellation notice when you sign at the kitchen table.</strong> Under ${FTC()}, most sales made at the customer's home give them three business days to cancel, and the seller has to tell them and hand over two copies of a cancellation form. Some states add their own rules. Our guide to ${A("/guides/contractor-deposits", "contractor deposits")} covers what to collect up front.</li>
<li><strong>Don't ask for a review yet.</strong> That comes after the final inspection and cleanup. Here's ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how deck builders get more Google reviews")}.</li>
</ul>

<h2>How do I make deck estimate follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager working the open-proposal list every morning beats software nobody opens.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and construction tools like Buildertrend and JobTread all track estimates, and some send reminders depending on the plan. If your team lives in one already, start there. Our ${A("/guides/best-crm-for-deck-builders", "best CRM for deck builders guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a proposal is marked sent, texts go out on schedule, call reminders land on the right person and everything stops when the homeowner replies.</li>
</ol>
<p>The third is what we set up for deck builders at TableTurnerr: proposals go out from your job software, follow-up runs in the CRM, and replies land in one inbox. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=deck-builders", "deck estimate follow-up text generator")} writes the full sequence with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/deck-builders/crm-automation", "CRM follow-up automation for deck builders")}: proposal sequences that stop on a reply, missed-call text-back and a Google review request after every finished deck. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How long should I wait to follow up on a deck estimate?", "Not long. Send a short text within an hour of sending the proposal to confirm it arrived, then call the next day. After that, space touches out over about three weeks, because deck decisions usually involve two people, design changes and sometimes an HOA."],
      ["How many times should a deck builder follow up on an estimate?", "About seven touches over three weeks is reasonable: five texts and two calls, each one useful. Stop as soon as the homeowner replies, and move quiet ones to a long-term list instead of deleting them."],
      ["What should I text a homeowner who went quiet after a deck estimate?", "Give them something: photos of a similar deck you built nearby, a checklist for comparing bids, options to bring the price down such as phasing the build, or a real build date tied to your permit timeline. At the end, ask whether to keep the proposal open or close it out."],
      ["What is a good close rate for deck estimates?", "We couldn't find a neutral national figure, so track your own: contracts signed divided by proposals sent over your last full season. The free tools start deck builders at an example 30% so you can type your own number over it."],
      ["How do I compete with a cheaper deck bid?", "Help the homeowner compare scope: board brand and line, framing and joist spacing, footings, how the deck attaches to the house and is flashed, railing, permit and inspections, removal of the old deck and the written warranty. If price is still the issue, offer a smaller first phase or a different board line."],
      ["Do homeowners have a right to cancel a deck contract?", "Often, yes. The FTC's Cooling-Off Rule gives buyers three business days to cancel most sales made at their home, and the seller must give them two copies of a cancellation form. Some states add their own rules. This is general information, not legal advice."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-deck-estimates",
    path: "/guides/revive-old-deck-estimates",
    title: "Revive Old Deck Estimates: Who to Contact and What to Say",
    description: "How to revive unsold deck estimates from past seasons: who to contact, texts for budget, HOA and timing, consent rules, and what 6 extra decks are worth.",
    h1: "How to revive old deck estimates before the spring rush",
    lede: "Your unsold deck proposals from the last one or two seasons are your cheapest spring leads: you already measured the yard and drew the deck, and the homeowners already know your name. Sort the list, drop anyone who said no or opted out, and contact the rest between December and February with one honest reason to talk. If 10% of 120 book a new design meeting and you close half, that's 6 decks.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old deck proposal list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsigned deck proposal from the last two seasons. Remove anyone who said no, hired another builder, sold the house or asked not to be contacted. Sort the rest by why they stalled: waiting for next season, budget, HOA or permit, or a design that never got finished. Send each group one short message with a real reason to talk, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Do it in winter, before spring calendars fill. Example: 120 contactable proposals × 10% who book a new meeting × 50% close × $12,000 = $72,000.</p></div>

<p>Every deck builder has a pile of proposals that never turned into contracts. You paid for each one already: the ad or referral, the drive, the measure, the drawing, the materials list. Plenty of those homeowners never built with anyone. They said "next spring", spring came, and nobody called them back.</p>

<p>This page is about proposals that are months old. For ones you sent this week, use our ${A("/guides/deck-estimate-follow-up", "3-week deck estimate follow-up sequence")} instead.</p>

<h2>Which old deck estimates are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next season"</td><td>Timing, holidays, saving up</td><td>Yes, first</td><td>"You mentioned building this spring"</td></tr>
<tr><td>Budget</td><td>The number was too high</td><td>Yes</td><td>A smaller first phase, a different board line, financing if you offer it</td></tr>
<tr><td>HOA or permit stalled</td><td>Waiting on approval or a survey</td><td>Yes</td><td>"Did the HOA come back?"</td></tr>
<tr><td>Design never finished</td><td>Kept changing the plan</td><td>Yes</td><td>A fresh design meeting</td></tr>
<tr><td>Repair or staining customers told the deck was near the end</td><td>Patched it for now</td><td>Yes</td><td>A spring check of the old deck</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still thinking about a deck?"</td></tr>
<tr><td>Hired another builder</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with last season's proposals and work back. A couple you met in September remembers you. One from two summers ago may need you to name the street and the design before it clicks.</p>

<h2>When is the best time to revive old deck estimates?</h2>
<p>Winter, before the late-winter booking rush. Many people who build in May decide in January, February or March, and the builders who call first get the first look. ${DECKS_COM()}, a site sponsored by Trex, wrote in 2021 that high-quality contractors can be booked out 6 to 9 months or more, and that permits alone can take weeks. That's a deck-industry site with an interest in the answer, so treat it as a rough picture, but every builder knows the shape: sign in winter, permit in early spring, build when the weather turns.</p>
<p>So your message has a real, honest reason to go out now: "if you still want it built by summer, now's when to start."</p>

<h2>What should I say to revive an old deck estimate?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise last year's price. Lumber and board prices move, so offer to re-price the proposal instead.</p>

<h3>The "next season" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] we drew up a [material] deck for your place on [street] and you mentioned building this spring. We're setting the spring build schedule now. Want me to re-price the design and hold a slot? Reply STOP to opt out.</p></blockquote>

<h3>The budget text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your deck last year, the number was the sticking point. A few ways to bring it down: a smaller first phase, a different board line, or the deck now and the [pergola / stairs to the patio] later. Want me to price one of those? Reply STOP to opt out.</p></blockquote>
<p>Only mention financing if you really offer it. An honest smaller deck that gets built beats a dream deck that stays on paper, and it often brings a second phase and a referral.</p>

<h3>The HOA or permit text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you were waiting on the HOA about the deck on [street]. Did they come back? If they asked for changes, I'm happy to adjust the drawing and help with the resubmittal. Reply STOP to opt out.</p></blockquote>

<h3>The "your old deck" text (repair and staining customers)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we [replaced boards / stained your deck] in [month], the framing was showing its age. May is Deck Safety Month, so we're booking spring checks now. Want us to take a look before you put the furniture back out? Reply STOP to opt out.</p></blockquote>
<p>This one rests on something real. ${NADRA()} runs Deck Safety Month every May, estimates that about 30 million of the more than 60 million decks in the U.S. are past their useful life, and recommends a home inspector or a knowledgeable deck builder for checking older decks. Give an honest repair-or-replace answer. A builder who says "you've got a few more years" gets called when it's time.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if the deck's off the table or already done. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old deck leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your proposal form or contract had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard with a photo of a finished deck.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need and why applications get rejected.</li>
<li><strong>Daytime only,</strong> on weekdays and at reasonable weekend hours.</li>
<li><strong>Small batches.</strong> Send 20 to 30 a day, not 120 at once, so you can answer every reply the same day. A revived couple who waits two days for an answer goes cold again.</li>
<li><strong>Say who you are</strong> in the first line: your name, company and their street.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving old deck estimates worth?</h2>
<div class="callout"><p><strong>Sales = contactable proposals × share who book a new meeting × your close rate on those × average deck</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 160 unsigned proposals from the last two seasons. Remove the 40 who said no, hired someone else, sold or opted out: <strong>120 left</strong>.</p>
<p>10% book a new design meeting or site visit: 120 × 0.10 = <strong>12 meetings</strong>.</p>
<p>You close half of those (they already know you and have had a year to get ready): 12 × 0.50 = <strong>6 decks</strong>.</p>
<p>At an example $12,000 average: 6 × $12,000 = <strong>$72,000</strong>. That's 5% of the list signing, the same starting point the calculator below uses.</p>
<p>The cost: a few evenings of messages and calls, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a new meeting</th><th>Meetings (of 120)</th><th>Decks at 50% close</th><th>Sales at $12,000</th></tr></thead>
<tbody>
<tr><td>5%</td><td>6</td><td>3</td><td>$36,000</td></tr>
<tr><td>10%</td><td>12</td><td>6</td><td>$72,000</td></tr>
<tr><td>15%</td><td>18</td><td>9</td><td>$108,000</td></tr>
</tbody>
</table>
<p>Your numbers will differ. A list of "next spring" couples behaves differently from a list of budget no's. Run yours in our free ${A("/tools/unsold-estimate-calculator?trade=deck-builders", "unsold deck estimate calculator")}, which also shows what a better close rate on new proposals is worth.</p>

<h2>How do I keep old deck estimates from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a proposal stalls: timing, budget, HOA or permit, design, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, in December or January before the booking rush, and on the anniversary of the measure.</li>
<li><strong>Keep the drawing and photos</strong> with the record, so the next message can say "the 14 by 18 with the wide stairs" instead of "your deck".</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. What breaks it is the spring rush, when you're framing three decks and nobody has time. That's why, at TableTurnerr, we set these campaigns up to run on their own in the CRM, with the list imported from your job software or a spreadsheet. For the same idea aimed at finished jobs, see ${A("/guides/win-back-past-customers", "how to win back past customers")}, and for the rest of the quiet months, our ${A("/guides/deck-builder-slow-season-marketing", "deck builder slow season plan")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old proposal list, write the messages, send them in small batches from a registered number and make sure every reply gets answered, as part of ${A("/marketing/deck-builders/crm-automation", "CRM automation for deck builders")}. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["Is it worth following up on deck estimates from last year?", "Often, yes. Many homeowners who said \"next spring\" never hired anyone. Start with proposals tagged timing or budget, and skip anyone who said no, hired another builder or opted out."],
      ["When should I contact old deck leads?", "In winter, before the late-winter and spring booking rush. Homeowners who want a deck by summer need time for design, HOA approval and permits, so December through February is when an honest \"now's the time to start\" message makes sense."],
      ["Is it legal to text old deck leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old deck proposal?", "Only if you're willing to. Lumber, board and labor costs change, so offer to re-price the design rather than promising last year's number."],
      ["What do I say to a homeowner whose deck budget was too tight?", "Offer real options: a smaller first phase, a different board line, or building the deck now and adding the pergola, lighting or extra stairs later. Mention financing only if you actually offer it."],
      ["How many old deck estimates come back?", "It varies by list. Run the math at 5% and 10% of contactable proposals booking a new meeting, use your own close rate and average deck, then track what actually happens and adjust."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "deck-builder-slow-season-marketing",
    path: "/guides/deck-builder-slow-season-marketing",
    title: "Deck Builder Slow Season Marketing: What to Do in Winter",
    description: "Deck builder slow season marketing by month: sign spring builds in winter, book staining and repairs, get reviews and build project pages before spring.",
    h1: "Deck builder slow season marketing: a winter plan for a full spring",
    lede: "In a deck builder's slow season, from about Thanksgiving until people start planning in late winter, market to the people who already know you and sign spring builds before the phones get busy. Ask this season's clients for Google reviews, offer past clients spring cleaning, staining and repair slots, revive proposals that said \"next year\", and turn winter design meetings into contracts with permits in hand by spring.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring build calendar?",
    content: `
<div class="callout"><p><strong>Short version:</strong> many of the decks you build in May get signed in January, February or March, so winter isn't the off season for sales, only for building. Use the quiet weeks to ask this year's clients for reviews, book maintenance and repair work for early spring, revive old proposals, add a page and photos for every deck you built this year, and keep your Google profile active. Don't go dark: what you do in December is what fills April.</p></div>

<p>Most deck builders know the pattern. Building slows when the weather turns, the phone goes quiet around the holidays, and then in late winter everyone wants a deck by Memorial Day at once. The builder who spent December getting ready signs the first wave. The one who rested spends March returning calls a week late.</p>

<p>Our ${A("/guides/deck-builder-marketing-ideas", "deck builder marketing ideas")} page ranks every channel by what each booked deck costs. This page is the calendar: what to do with the quiet months so spring starts full.</p>

<h2>What should a deck builder do in the slow season?</h2>

<h3>1. Sign spring builds now</h3>
<p>Homeowners who want a deck by summer need time for design, HOA approval and permits. ${DECKS_COM()}, a Trex-sponsored site, wrote in 2021 that winter is typically the cheapest time to build, that contractors may offer pre-season incentives, and that permits alone can take weeks. You don't need a discount to use that: a guaranteed build window is worth more to most couples than a few hundred dollars off, and it's easier to stand behind.</p>
<p>Start with the proposals that said "next year". Our guide to ${A("/guides/revive-old-deck-estimates", "reviving old deck estimates")} has the texts, the order to work the list in and the consent rules. Every new winter inquiry gets a design meeting within the week, not "let's talk in March".</p>
<p>Can you build in winter too? Depending on your climate, your footing rules and your inspector, some builders keep framing all year. Check locally before you promise it.</p>

<h3>2. Book maintenance, repairs and staining for early spring</h3>
<p>Past clients and anyone with an older deck are your best winter list. ${FIXR_REPAIR()} (updated January 2025) puts the average deck repair at about $1,500, most between $500 and $3,000, and staining or sealing a whole deck at about $550 to $850. Those are small jobs, but they fill the first weeks of the season while permits for new builds come through, and every older deck you touch is a future replacement.</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We're booking spring deck cleanings, staining and board or railing repairs now, before the build season starts. Want me to put you on the [April] list? Reply STOP to opt out.</p></blockquote>
<p>Plan a May message now too. ${NADRA("NADRA")} runs Deck Safety Month every May and estimates that about 30 million U.S. decks are past their useful life. A short "check your deck" note to past repair customers in late April gives you an honest reason to show up, and an honest repair-or-replace answer earns the replacement later.</p>

<h3>3. Get the reviews you didn't ask for this season</h3>
<p>Go through every deck you finished this year and ask the clients who were never asked. Send them to your Google profile only, with no discount or gift in exchange. Winter is when next year's buyers do their reading, and fresh reviews that name the material and the town help them pick you. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} by asking customers the right way. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "getting more Google reviews as a deck builder")} has the timing and the messages.</p>

<h3>4. Turn this year's decks into project pages and photos</h3>
<p>Your finished decks are your portfolio. For each one, add the photos to your Google profile and build a short page on your website: the town, size, board line, railing, anything special about the site, and that the permit passed inspection. Homeowners planning a deck search for things like "composite deck with stairs to patio" and want to see one built near them. New pages take time to show up in search, which is exactly why winter is when to build them. Here's ${A("/guides/google-business-profile-for-deck-builders", "the Google Business Profile checklist for deck builders")}.</p>

<h2>Month-by-month deck builder slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and photos</td><td>Ask this year's clients for Google reviews. Upload finished-deck photos. Keep your profile open if you still take design calls.</td></tr>
<tr><td>December</td><td>Past clients and old proposals</td><td>Send the spring maintenance message. Sort unsigned proposals by reason. Start project pages for this year's best decks.</td></tr>
<tr><td>January</td><td>Sign spring builds</td><td>Contact "next year" proposals with real build windows. Book design meetings within the week. Follow up on every new proposal.</td></tr>
<tr><td>February</td><td>Permits and referrals</td><td>Submit permits for signed decks. Ask happy clients for referrals. Second round to quiet proposals.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call gets answered or texted back. Refresh profile photos and hours. Confirm material orders.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Start the maintenance list and the first builds. Send the May "check your deck" message. Ask for a review after each finished deck.</td></tr>
</tbody>
</table>
<p>In warm regions where you build all year, shift the plan and lean harder on reviews, project pages and proposal follow-up.</p>

<h2>Is winter marketing worth it for a deck builder? The math</h2>
<div class="callout"><p><strong>Winter sales = (past clients × share who book spring work × average repair or stain job) + (unsigned proposals × share who sign for spring × average deck)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 150 past clients and 60 unsigned proposals from this year.</p>
<p>Past clients: 8% book spring maintenance or repairs = 12 jobs. At Fixr's $1,500 average repair: 12 × $1,500 = <strong>$18,000</strong>, plus a few replacement leads from old decks.</p>
<p>Unsigned proposals: 5% sign for spring = 3 decks. At an example $12,000 average: 3 × $12,000 = <strong>$36,000</strong> of spring work signed before the rush.</p>
<p>Reviews: if 10% of the 150 leave a Google review, that's <strong>15 new reviews</strong> going into the season.</p>
<p>Total: <strong>$54,000</strong> of work booked from people who already know you. Swap in your own list size, repair ticket and deck price. Even at half these rates, it's a lot for a few evenings of messages and calls.</p></div>

<h2>What doesn't work in the deck off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your profile goes stale, and the couples planning in January find someone who answered.</li>
<li><strong>Marking your Google profile closed</strong> when you still take design calls. Set real winter hours instead.</li>
<li><strong>Deep discounts on new decks.</strong> They teach customers to wait for your sale. A guaranteed spring build window is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your deck company appears on Google across your service area and how your reviews stack up against the builders ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a deck builder asks TableTurnerr for help. When the rush does start, our ${A("/guides/deck-builder-busy-season-playbook", "deck builder busy season playbook")} picks up where this page ends.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter campaigns for deck builders: past-client and seasonal messages, old proposal follow-up, ${A("/marketing/deck-builders/review-generation", "Google review requests for deck builders")} (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do deck builders do in the slow season?", "Sell and prepare. The office signs spring builds, works old proposals, books maintenance and repair work for early spring, collects Google reviews and builds project pages. Some builders also keep building through winter where the climate and local inspectors allow it."],
      ["When do homeowners start planning decks?", "Many start in late winter for a spring or early summer build, because design, HOA approval and permits take time. That's why December through February is the time to follow up on old proposals and book design meetings."],
      ["Should a deck builder stop marketing in winter?", "Usually no. Reviews, Google profile posts and new project pages take weeks to pay off, so stopping in December shows up as a slow March. Marketing to your own client and proposal list costs little."],
      ["Should I offer a winter discount on decks?", "Be careful. Deep discounts can teach customers to wait for your sale. A guaranteed spring build window is often worth more to a couple, and it's easier to stand behind."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every deck you finished this year and ask clients who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
      ["What small jobs can keep a deck crew busy early in the season?", "Cleaning, staining and sealing, board replacement and railing repairs. Fixr puts the average deck repair at about $1,500 and staining or sealing a whole deck at about $550 to $850, and every older deck you work on is a future replacement lead."],
    ],
  },
];
