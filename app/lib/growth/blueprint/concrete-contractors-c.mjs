// Concrete contractor "blueprint" guides, batch C: estimates that go quiet, old estimates, and the winter slow season
// (added 2026-12-02). Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow
// season), rewritten for concrete. Concrete work is decided on bids the homeowner lines up side by side, and it is tied to
// pouring weather: a quote written in October in a cold state often can't be poured until spring, and a driveway that
// cracked over a freeze-thaw winter is a reason to call again. Example inputs match the free tools' concrete preset in
// app/lib/trade-presets.ts ($4,500 average job, 15 calls a week, 30% close rate, spring rush 2x), all labeled as examples.
// Sibling pages are linked, not repeated: how-to-follow-up-on-an-estimate (generic five-touch schedule),
// concrete-contractor-marketing-ideas (channels ranked by cost per booked job, yard signs, referral partners),
// win-back-past-customers, contractor-referral-program, plus concrete-contractors-a.mjs and concrete-contractors-b.mjs.
//
// Queries targeted and intent:
// 1. concrete-estimate-follow-up: "how to follow up on a concrete estimate", "concrete quote follow up text", "homeowner
//    not responding after concrete quote", "concrete contractor close rate", "how to win more concrete bids". Intent: an
//    owner whose driveway and patio quotes go quiet wants a sequence to copy and the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=concrete-contractors.
// 2. revive-old-concrete-estimates: "old concrete quotes", "unsold concrete estimates", "concrete lead reactivation",
//    "follow up on last year's concrete bids". Intent: an owner with a pile of 6-24 month old quotes (many "wait until
//    spring") wants to work them before the pour season without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=concrete-contractors.
// 3. concrete-slow-season-marketing: "concrete contractor slow season", "concrete business in winter", "what do concrete
//    contractors do in winter", "concrete off season marketing". Intent: an owner wants a November-April plan that keeps
//    some cash coming and fills the spring pour schedule early. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr concrete driveway cost guide (updated January 31, 2025: national average $5,184, range
// $3,460-$6,910 for a 24x24 broom finish; concrete "does better in warm weather than cold"; can crack in freeze/thaw areas).
// Fixr stamped concrete patio cost guide (updated January 31, 2025: $3,073 average for 200 sq ft, range $2,400-$5,600;
// reseal periodically). ConcreteNetwork.com "Concrete Quotes: A Homeowner's Guide to Hiring Confidently" by Anne Balogh
// (undated: get two or three quotes; what a bid should list, incl. reinforcement, base prep, curing and sealing, warranty;
// quotes typically valid 15 to 30 days). American Concrete Institute, "ACI Resources: Cold Weather Concrete" (January 5,
// 2026: cold weather = average daily temperature below 40F for more than 3 successive days, or air at or below 40F during
// the protection period). Concrete Decor, "Challenges of Working with Concrete in the Winter" by Sue Poremba (Sept/Oct
// 2007: cold-climate decorative contractors move to acid-stained and polished floors, microtoppings and countertops; some
// crews do snow removal; one stops exterior work late October to March/April). 47 CFR 64.1200(c)(1) via Cornell LII
// (no telephone solicitations before 8 a.m. or after 9 p.m. local time).
// Fact-check 2026-12-02: the ServiceTitan "16% same-day follow-up" (Valley Marketing Group) and Hatch "163,212 campaigns"
// (Growigami) figures were cut: re-fetched, neither page contains them any more. Fixr's $/sq ft figures are driveway
// prices, so the copy now says "driveway" where it uses them.
// Left out as unverifiable: any neutral concrete close-rate benchmark (only vendor and forum claims, e.g. a pool-builder
// "28% to 61%" anecdote), Angi's cold-weather pouring page (403), the American Cement Association FAQ page (did not contain
// the cold-weather passage a search attributed to it), and any resealing interval or price for decorative concrete.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_DRIVE = (t = "Fixr's concrete driveway cost guide") => A("https://www.fixr.com/costs/concrete-driveway-paving", t);
const FIXR_PATIO = (t = "Fixr's stamped concrete patio cost guide") => A("https://www.fixr.com/costs/lay-stamped-concrete-patio", t);
const CN_QUOTES = (t = "ConcreteNetwork.com's homeowner guide to concrete quotes") => A("https://www.concretenetwork.com/concrete/quotes.html", t);
const ACI_COLD = (t = "the American Concrete Institute") => A("https://www.concrete.org/newsandevents/news/newsdetail.aspx?f=51749189", t);
const CD_WINTER = (t = "a Concrete Decor article on winter work") => A("https://concretedecor.net/?p=27599", t);
const CFR = (t = "Federal rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "concrete-estimate-follow-up",
    path: "/guides/concrete-estimate-follow-up",
    title: "Concrete Estimate Follow-Up: 6 Texts and Calls That Win Bids",
    description: "How to follow up on a concrete estimate: a 6-touch text and call plan over two weeks, bid-comparison texts to copy, and what 5 close-rate points are worth.",
    h1: "How to follow up on a concrete estimate (and win the side-by-side bid)",
    lede: "Follow up on a concrete estimate with six short touches over two weeks: a text the same day, a call the next day, then texts that help the homeowner compare bids, show nearby work and offer a real pour date, ending with a polite \"keep it open or close it out?\" Stop the moment they reply. On 40 estimates a month at a $4,500 example job, every 5 points of close rate is about $9,000 more a month.",
    eyebrow: "Concrete sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your concrete quotes followed up without lifting a finger?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the homeowner within an hour of sending the estimate, call on day 1, send a bid-comparison checklist on day 3, photos of a similar pour near them on day 5, a real pour week on day 9 and a "keep it open or close it out?" text on day 14. Every touch should answer a question or offer something, never just "checking in". Stop as soon as they reply. With example numbers of 40 estimates a month and a $4,500 average job, moving from 30% to 35% close is 2 more jobs, about $9,000 a month.</p></div>

<p>A concrete estimate that goes quiet is rarely a firm no. The homeowner has two other bids on the kitchen table and can't tell why one is $1,200 cheaper. They're waiting on the HOA, waiting for a tax refund, or they called three contractors on a Tuesday evening after work and are still waiting to hear from the other two. The contractor who stays in touch, usefully, tends to pour the slab.</p>

<p>If you want the plain version that works for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the concrete version: bids compared line by line, pour dates that depend on weather, and finish choices that change the price.</p>

<h2>Why do homeowners stop responding after a concrete quote?</h2>
<ul>
<li><strong>They're collecting bids.</strong> ${CN_QUOTES()} tells homeowners to gather two or three quotes, and more for a large or complex project. Most won't tell you when the others arrive.</li>
<li><strong>They can't compare them.</strong> One bid lists tear-out and haul-off, base prep, rebar and sealing. Another is one line: "driveway, $4,200". The short one looks cheaper until someone explains what's missing.</li>
<li><strong>The finish changed the number.</strong> They loved the stamped sample, then saw the price. ${FIXR_DRIVE()} (updated January 2025) puts a plain concrete driveway at $6 to $8 a square foot and a stamped one at $12 to $18.</li>
<li><strong>Timing.</strong> It's late in the season, or they want to wait until after a vacation or a home sale.</li>
<li><strong>They chose someone else</strong> and feel awkward saying so.</li>
</ul>
<p>Most contractors send the number and wait. Ask around and plenty of concrete owners will admit it: follow-up happens on a rain day, if at all.</p>

<h2>How much is a better concrete close rate worth?</h2>
<p>Here's the formula. Swap in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you get 15 calls a week, about 65 a month, and 40 of them turn into estimate visits. Your average job is $4,500 and you close 30% today: 12 jobs a month, $54,000.</p>
<p>Lift that to 35%: 40 × 0.05 = <strong>2 more jobs a month</strong>. 2 × $4,500 = <strong>$9,000 more a month</strong>.</p>
<p>If you pour about eight months a year (example), that's 16 more jobs and <strong>$72,000 a year</strong>. In a warm state where you pour all year, it's 24 more jobs and <strong>$108,000</strong>.</p>
<p>Put another way: at a 30% close rate, every estimate you write is worth about $1,350 on average (30% × $4,500). Letting one go quiet without a single follow-up costs real money. And this is revenue, not profit, so multiply by your own margin.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs won (of 40 estimates)</th><th>Monthly revenue at $4,500</th><th>Change vs 30%</th></tr></thead>
<tbody>
<tr><td>20%</td><td>8</td><td>$36,000</td><td>-$18,000</td></tr>
<tr><td>25%</td><td>10</td><td>$45,000</td><td>-$9,000</td></tr>
<tr><td>30%</td><td>12</td><td>$54,000</td><td>-</td></tr>
<tr><td>35%</td><td>14</td><td>$63,000</td><td>+$9,000</td></tr>
<tr><td>40%</td><td>16</td><td>$72,000</td><td>+$18,000</td></tr>
</tbody>
</table>
<p>There's no neutral industry close-rate figure for concrete that we'd trust, so use your own: estimates signed divided by estimates sent over the last 90 days of pour season. Then check how many of the lost ones got more than one follow-up.</p>

<h2>The 6-touch concrete estimate follow-up plan</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms it arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (short voicemail if no answer)</td><td>A real person to ask about the scope</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text</td><td>A checklist for comparing concrete bids</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text with photos</td><td>A similar job near them, finish options</td></tr>
<tr><td>5</td><td>Day 9</td><td>Call, then text</td><td>A real pour week, or a cheaper version</td></tr>
<tr><td>6</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent the estimate for your driveway on [street]. It includes tearing out and hauling off the old concrete, base prep, rebar, the pour, control joints and cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<p>Call during the day; plenty of homeowners call contractors back in the evening, so say you're fine with a text after work. If it goes to voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the driveway estimate on [street]. No rush. I just want to make sure every line makes sense, especially the base prep, since that's what keeps a slab from cracking. Call or text me at [number], evenings are fine.</p></blockquote>

<h3>Touch 3, day 3: help them compare bids</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing concrete bids, check that each one lists the thickness, the base prep, the reinforcement (rebar, mesh or fiber), removal of the old slab, curing and sealing, and the warranty in writing. Happy to go through ours line by line.</p></blockquote>
<p>Most of that list (base prep, reinforcement, removal, curing and sealing, the warranty) comes straight from what ${CN_QUOTES("homeowner guides")} tell people to check in a bid. If your estimate is the one that lists them, this text makes your price easier to defend without saying a word about anyone else.</p>

<h3>Touch 4, day 5: show them a pour nearby</h3>
<blockquote class="callout"><p>Hi [first name], here are a few photos of a driveway we poured on [nearby street] last [month], plus the two stamp patterns you liked. Happy to send the address so you can drive by and see it in person.</p></blockquote>
<p>Concrete sits in plain view for years. A slab the homeowner can go and stand on does more than any sales line.</p>

<h3>Touch 5, day 9: a real date, or a cheaper version</h3>
<p>Call first. If no answer, text:</p>
<blockquote class="callout"><p>Hi [first name], we're setting pours for the week of [date] and I have [Tuesday] or [Thursday] open, weather permitting. If the number was the problem, I can price a broom finish instead of stamped, or do the front section now and the rest later. Want either?</p></blockquote>
<p>Only offer dates that are real, and be honest that rain or cold can move them. A homeowner who was told "Thursday for sure" and then hears nothing for a week tells the neighbors.</p>

<h3>Touch 6, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your concrete estimate open or close it out for now? Either answer is fine, and thanks for having us out.</p></blockquote>
<p>This one often gets the reply the others didn't. Some people write back "we went with someone else", which is useful to know. Some write "actually, can you do it next month?"</p>
<p>Why several touches? Each one answers a different question the homeowner has: did it arrive, what's included, how do the bids compare, what will it look like, when can you pour. Homeowners rarely ask all of those at once, and most won't call you to ask any of them. One text is not a follow-up plan.</p>
<p>No answer after day 14? Don't delete them, and don't promise the old price forever: ${CN_QUOTES("ConcreteNetwork.com")} notes concrete quotes are typically valid for 15 to 30 days. Tag the reason if you know it (price, timing, too late in the season) and move them to a long-term list. Our guide to ${A("/guides/revive-old-concrete-estimates", "reviving old concrete estimates")} covers what to send before next pour season.</p>

<h2>What not to do when following up on a concrete bid</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it is. If your ready-mix supplier really sent a price increase, you can say so and show it.</li>
<li><strong>Don't trash the other bidder.</strong> Compare scope, not people.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works for contractors")}.</li>
<li><strong>Be clear about the deposit.</strong> Say up front what it is and when it's due. Our guide to ${A("/guides/contractor-deposits", "contractor deposits")} covers what's normal.</li>
</ul>

<h2>How do I make concrete estimate follow-up automatic?</h2>
<p>Three honest options:</p>
<ol>
<li><strong>A person and a list.</strong> An office manager or a spouse working the estimate list every morning beats any software nobody opens.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and others track quotes, and some send quote reminders depending on the plan. If your team lives in one, start there. Our ${A("/guides/best-crm-for-concrete-contractors", "best CRM for concrete contractors guide")} compares the options.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the homeowner replies.</li>
</ol>
<p>The third one is what we set up at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and evening replies land in one inbox so nobody waits until the next rain day for an answer.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=concrete-contractors", "concrete estimate follow-up text generator")} writes a full sequence with your business name and the job in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/concrete-contractors/crm-automation", "CRM follow-up automation for concrete contractors")}: quote sequences that stop on a reply, missed-call text-back, and a Google review request after every finished pour. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a concrete estimate?", "Within an hour of sending it, with a short text confirming it arrived and naming what's included. Call the next day, then space the rest of the touches over about two weeks."],
      ["How many times should a concrete contractor follow up on a quote?", "Around six touches over two weeks works for most homeowners: four texts and two calls, each one useful. Stop the moment they reply, and move quiet ones to a long-term list instead of deleting them."],
      ["What should I text a homeowner who went quiet after a concrete quote?", "Give them something: a checklist for comparing bids (thickness, base prep, reinforcement, removal, curing and sealing, warranty), photos of a similar pour nearby, a cheaper finish option or a real pour date. On day 14, ask whether to keep the estimate open or close it out."],
      ["What is a good close rate for concrete estimates?", "There's no neutral benchmark we'd trust. Track your own: estimates signed divided by estimates sent over the last 90 days of pour season. In the example on this page, going from 30% to 35% on 40 estimates a month is 2 more jobs."],
      ["How do I compete with a cheaper concrete bid?", "Compare scope, not people. Send the homeowner a checklist of what a bid should list, and offer to walk through yours line by line. If price is the real problem, offer a plain broom finish or a phased job."],
      ["How long is a concrete quote good for?", "That's your call, but ConcreteNetwork.com notes concrete quotes are typically valid for 15 to 30 days. Put the date on the estimate and re-check the price on anything older."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-concrete-estimates",
    path: "/guides/revive-old-concrete-estimates",
    title: "Revive Old Concrete Estimates Before the Spring Pour Season",
    description: "How to revive unsold concrete quotes from 6-24 months ago: who to contact, texts for 'wait until spring', price and freeze-thaw cracks, plus consent rules.",
    h1: "How to revive old concrete estimates (without spamming anyone)",
    lede: "Your unsold concrete quotes from the last two seasons are the cheapest leads you have: you already measured the job and the homeowner already knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason, usually the new pour season. If 5% of 300 book a fresh look and you close 40% of those, that's 6 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old concrete quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold concrete estimate from the last two years. Remove anyone who said no, hired someone else, sold the house or asked not to be contacted. Sort the rest by why they went quiet: too late in the season, price, or no answer. Send each group one short message with a real reason to talk (spring pour dates, a cheaper finish, a winter of freeze and thaw), follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 300 contactable estimates × 5% who book a fresh look × 40% close × $4,500 = $27,000.</p></div>

<p>Every concrete contractor has a stack of quotes that never turned into a pour. You paid for each one already: the ad or the referral, the drive out, the measuring, the write-up. A homeowner who got a driveway price last October still has the same cracked driveway, and plenty of them never hired anyone. Nobody called back.</p>

<p>Concrete has a reason built in. In cold states, a lot of fall quotes stall because the season ran out. ${ACI_COLD()} defines cold weather for concrete as average daily temperatures below 40°F for more than three days in a row, and pouring then needs extra protection. A homeowner who said "let's wait until spring" in November was being reasonable. Spring is when you call them back.</p>

<p>This page is about quotes that are months old. For estimates you sent this week, use our ${A("/guides/concrete-estimate-follow-up", "6-touch concrete estimate follow-up plan")} instead.</p>

<h2>Which old concrete quotes are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wait until spring"</td><td>Too late in the season, weather</td><td>Yes, first</td><td>Spring pour dates</td></tr>
<tr><td>Price was the problem</td><td>Budget, or stamped was too much</td><td>Yes</td><td>A broom finish, a smaller area, or doing it in phases</td></tr>
<tr><td>Repair now, replace later</td><td>Patched or sealed cracks instead</td><td>Yes</td><td>A look after winter</td></tr>
<tr><td>Waiting on something</td><td>HOA approval, a home sale, a landscaping plan</td><td>Yes</td><td>"Did that come through?"</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Hired another contractor</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the "wait until spring" group and the newest quotes, then work back. A homeowner who heard from you six months ago remembers you. One from two years ago may need you to name the street and the job before it clicks.</p>

<h2>What should I say to revive an old concrete quote?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise the old price unless you'll honor it. Ready-mix, rebar and labor costs move, so offer to re-measure and re-price instead.</p>

<h3>The "you wanted to wait until spring" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] we quoted your driveway on [street] and you wanted to wait until spring. We're filling the spring pour schedule now. Want me to re-check the measurements and hold a week for you? Reply STOP to opt out.</p></blockquote>
<p>Send this one in late winter, before the first warm week, when every other concrete contractor's phone starts ringing at once.</p>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your patio last year, the stamped finish pushed the price past what you wanted to spend. I can price it in a plain broom finish, or a smaller size you could add on to later. Want me to send both? Reply STOP to opt out.</p></blockquote>
<p>The gap is real. ${FIXR_DRIVE()} (January 2025) puts a plain concrete driveway at $6 to $8 a square foot and a stamped or imprinted one at $12 to $18. On a 400 square foot slab at those rates, that's roughly $2,400 to $3,200 plain versus $4,800 to $7,200 stamped. Offer only finishes you'll stand behind, and only mention financing if you really offer it.</p>

<h3>The "after the freeze-thaw" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we looked at your driveway on [street] in [month], the cracks by the garage were starting to lift. After a winter of freezing and thawing, want us to take another look? No charge for the look. Reply STOP to opt out.</p></blockquote>
<p>Only send this where winters actually freeze, and only to people whose slab you saw with your own eyes. ${FIXR_DRIVE("Fixr")} notes concrete can crack and break apart in freeze/thaw areas, so a homeowner who patched last year may be ready now.</p>

<h3>The "were you waiting on something?" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you were waiting on [the HOA / the house sale / the landscaper] before going ahead with the concrete on [street]. Did that work out? Happy to update the quote if you're ready. Reply STOP to opt out.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if the concrete's already taken care of. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until the next season. Prefer to call? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old concrete leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your estimate form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or drop a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need and why applications get rejected.</li>
<li><strong>Daytime only.</strong> ${CFR()} bar telephone solicitations before 8 a.m. or after 9 p.m. in the recipient's local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> Send 20 to 40 a day, not 300 at once, so every reply gets answered the same day. A revived lead who waits two days for an answer calls the next contractor.</li>
<li><strong>Say who you are.</strong> Name, company and street in the first line. "Hi, it's Concrete Co" from an unknown number reads like spam.</li>
<li><strong>Honor STOP instantly,</strong> across every list and every tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old concrete estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable estimates × share who book a fresh look × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 400 unsold quotes from the last two seasons. Remove the 100 who said no, hired someone else, sold or opted out: <strong>300 left</strong>.</p>
<p>5% book a fresh look: 300 × 0.05 = <strong>15 site visits</strong>.</p>
<p>You close 40% of those, higher than your usual 30%, because they already know you and many were only waiting on the weather: 15 × 0.40 = <strong>6 jobs</strong>.</p>
<p>At a $4,500 example job: 6 × $4,500 = <strong>$27,000</strong>. If they're mostly driveways at ${FIXR_DRIVE("Fixr's national average")} of $5,184: 6 × $5,184 = <strong>$31,104</strong>.</p>
<p>The cost: a few evenings of calls and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a fresh look</th><th>Site visits (of 300)</th><th>Jobs at 40% close</th><th>Revenue at $4,500</th></tr></thead>
<tbody>
<tr><td>2%</td><td>6</td><td>2.4</td><td>$10,800</td></tr>
<tr><td>5%</td><td>15</td><td>6</td><td>$27,000</td></tr>
<tr><td>8%</td><td>24</td><td>9.6</td><td>$43,200</td></tr>
</tbody>
</table>
<p>Your list will behave differently from the example. A pile of "wait until spring" quotes revives better than a pile of "too expensive". Run your own count and job size in our free ${A("/tools/unsold-estimate-calculator?trade=concrete-contractors", "unsold concrete estimate calculator")}. In its "share you could revive" box, enter the share that ends up as a signed job: in the example above, 5% who book × 40% who sign = 2%.</p>

<h2>How do I keep old concrete quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: season, price, waiting on something, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, in late winter before pour season, and on the anniversary of the visit.</li>
<li><strong>Write down what you saw.</strong> "Cracks lifting by the garage, 20-year-old slab" makes next year's message specific instead of generic.</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. What breaks it is the busy season, when everyone is on a pour and nobody opens the list. That's why we set these campaigns up to run on their own in the CRMs we manage at TableTurnerr, with the list imported from your job software or a spreadsheet. For the same idea aimed at finished jobs, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and make sure every reply gets answered, including the ones that come in at 8pm. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/concrete-contractors/crm-automation", "CRM and follow-up automation for concrete contractors")}.</p>`,
    faq: [
      ["Is it worth following up on concrete quotes from last year?", "Often, yes. The homeowner still has the same driveway or patio, and many never hired anyone, especially quotes that stalled because the season ran out. Start with \"wait until spring\" and price, and skip anyone who said no or hired someone else."],
      ["When should I contact old concrete estimates?", "Late winter, before the first warm stretch, so you can offer real spring pour dates before every other contractor gets busy. A second round around the anniversary of the visit also works."],
      ["Should I honor the price on an old concrete quote?", "Only if you're willing to. Ready-mix, rebar and labor costs change, and quotes are typically valid for 15 to 30 days according to ConcreteNetwork.com. Offer to re-measure and re-price instead."],
      ["Is it legal to text old concrete leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["What do I say to a homeowner who thought the stamped concrete was too expensive?", "Offer a cheaper version honestly: a broom finish, a smaller area now with room to add on later, or the job in phases. For driveways, Fixr (January 2025) puts plain concrete at $6 to $8 a square foot and stamped at $12 to $18."],
      ["How many old concrete estimates actually come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes booking a fresh look, use your own close rate and average job, then track what actually happens and adjust next season."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "concrete-slow-season-marketing",
    path: "/guides/concrete-slow-season-marketing",
    title: "Concrete Slow Season Marketing: A Winter Plan for Pour Crews",
    description: "Concrete contractor slow season marketing: indoor work, past-customer messages, booking spring pours early, Google reviews and posts, month by month.",
    h1: "Concrete slow season marketing: what to do when you can't pour",
    lede: "In the concrete slow season, market to people who already know you: this year's customers, unsold quotes and finished jobs that never got a review request. Keep some cash coming with indoor work or snow removal if that fits your crew, keep your Google profile active, and book spring pours in January and February instead of waiting for the first warm week.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring pour schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> when it's too cold to pour outside, do the marketing you skip all summer. Ask this year's customers for Google reviews. Send unsold quotes real spring pour dates. Message past customers about checks after the thaw and resealing decorative work. Post on your Google profile every week. Line up indoor work if your crew can do it. Reviews, posts and new website pages take weeks to pay off, so what you do in December shows up in April.</p></div>

<p>In cold states, the season ends whether you're ready or not. ${ACI_COLD()} defines cold weather for concrete as average daily temperatures below 40°F for more than three days in a row, and pouring after that takes heat, blankets and a lot more risk. ${FIXR_DRIVE()} sums up the homeowner side: concrete "does better in warm weather than cold." In the South and Southwest, winter is slower rather than stopped.</p>
<p>Either way, the pattern is the same. The owner who goes quiet in December spends the first warm week of spring scrambling, while the one who kept going already has a list of pours waiting.</p>

<h2>What do concrete contractors do in the winter?</h2>
<p>Ask around and you'll hear three answers: indoor work, snow, or nothing. In ${CD_WINTER()} (from 2007, but the seasons haven't changed), cold-climate decorative contractors described moving inside to acid-stained and polished floors, microtoppings and countertops. One Massachusetts contractor stopped exterior work around late October and started again in March or April. A Winnipeg contractor said his crew splits the winter between indoor concrete and snow removal.</p>
<table>
<thead><tr><th>Winter option</th><th>What it takes</th><th>Good fit if</th></tr></thead>
<tbody>
<tr><td>Indoor work (polished or stained floors, basement and garage slabs, countertops)</td><td>Skills, tools, some heated space</td><td>You already do decorative work or want to learn it</td></tr>
<tr><td>Snow removal</td><td>Trucks, plows, contracts lined up in fall</td><td>You have equipment and steady crew you want to keep</td></tr>
<tr><td>Marketing and booking spring</td><td>A few hours a week, your customer and quote lists</td><td>Everyone. It costs the least, and the lists are already yours</td></tr>
<tr><td>Equipment and training</td><td>Shop time, seminar fees</td><td>You've been putting off repairs or new skills</td></tr>
</tbody>
</table>
<p>The rest of this page is about the third row, because it's the one every concrete shop can do and the one most skip.</p>

<h2>How do I get concrete jobs booked in the off season?</h2>

<h3>1. Book spring pours from your unsold quotes</h3>
<p>Every fall quote that ended with "let's wait until spring" is a spring job waiting for a phone call. Our guide to ${A("/guides/revive-old-concrete-estimates", "reviving old concrete estimates")} has the texts and the consent rules. For the quotes you write this winter, use the ${A("/guides/concrete-estimate-follow-up", "6-touch concrete estimate follow-up plan")} so they don't sit until April.</p>

<h3>2. Message past customers with a reason</h3>
<p>Your customer list is your best winter lead source. Send one useful message, not a sales blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We're setting the spring schedule now. If your stamped patio is due for resealing, or you've been thinking about the walkway or a pad for the shed, reply and I'll hold you a spot before the rush. Reply STOP to opt out.</p></blockquote>
<p>${FIXR_PATIO()} notes decorative concrete needs resealing from time to time, which gives you an honest reason to stay in touch with every stamped job you've poured. The other good targets: customers whose driveway you did but not the walkway or patio, and anyone you did a small repair for.</p>
<p>Add a referral line to your thank-you texts. Concrete is poured in plain view of the neighbors, and a neighbor who hears "we used them and they were great" calls in spring. Our ${A("/guides/contractor-referral-program", "contractor referral program guide")} covers how to ask without making it awkward.</p>

<h3>3. Google reviews from this year's pours</h3>
<p>Winter is review season. Go through every job you finished this year and ask the customers who were never asked. Send them to your Google profile only, with no discount or gift in exchange. Recent reviews help when homeowners start comparing contractors in spring. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "getting more Google reviews as a concrete contractor")} has the timing and the messages.</p>

<h3>4. Google Business Profile posts and photos</h3>
<p>Post every week: a finished driveway from the fall, a stamp pattern close-up, a crew photo, a note about what freeze-thaw does to old slabs. An active profile with fresh photos looks like a company that's open and booking. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}.</p>

<h3>5. Fix the website while it's quiet</h3>
<p>If your website has one page that lists every service and 20 towns, winter is when to build real pages for the work you want more of: stamped patios, driveway replacement, pool decks, and the towns you want to pour in. Write each one around what homeowners there ask, with photos of jobs you did nearby. New pages take time to show up on Google, which is exactly why winter is the time to build them. For a ranked list of other channels, see our ${A("/guides/concrete-contractor-marketing-ideas", "concrete contractor marketing ideas ranked by cost per job")}.</p>

<h2>Month-by-month concrete slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's customers for Google reviews. Tag every unsold quote by reason. Start weekly Google profile posts.</td></tr>
<tr><td>December</td><td>Past customers</td><td>Thank-you texts with no ask. Plan the website pages. Line up indoor or snow work if that's your plan.</td></tr>
<tr><td>January</td><td>Book spring</td><td>Contact "wait until spring" quotes with real dates. Message past customers about resealing and add-on work.</td></tr>
<tr><td>February</td><td>Referrals and repairs</td><td>Ask happy customers for referrals. Offer looks at slabs that cracked over winter. Second round to quiet quotes.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call gets answered, evenings too. Refresh Google profile photos and hours. Every new quote gets the full follow-up.</td></tr>
<tr><td>April</td><td>Pour the backlog</td><td>Pour what you booked in winter. Ask for a review after each job. Keep following up on every quote.</td></tr>
</tbody>
</table>
<p>In warm states where you pour most of the year, shift the plan by a month or two and lean harder on reviews and quote follow-up.</p>

<h2>Is winter concrete marketing worth it? The math</h2>
<div class="callout"><p><strong>Spring work booked = (past customers × share who book × average small job) + (open quotes × share who sign for spring × average job)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 past customers and 160 unsold quotes from this season.</p>
<p>Past customers: 3% book resealing, a walkway or a small pad = 9 jobs. At $1,200 each (example): 9 × $1,200 = <strong>$10,800</strong>.</p>
<p>Unsold quotes: 5% sign for spring = 8 jobs. At a $4,500 example job: 8 × $4,500 = <strong>$36,000</strong> of spring work booked before the rush.</p>
<p>Reviews: if 10% of the 300 leave a Google review, that's <strong>30 new reviews</strong> heading into spring.</p>
<p>Total: about <strong>$46,800</strong> on the schedule for a few hours a week of messages and calls. Even at half these rates, it beats starting April with an empty calendar.</p></div>
<p>There's a second number to plan for. In the free tools' concrete example, calls double in the spring rush: 15 a week becomes 30. If you're on a pour when they ring, our ${A("/guides/concrete-contractor-busy-season-playbook", "concrete busy season playbook")} covers answering them without hiring.</p>

<h2>What doesn't work in the concrete off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and spring starts without you.</li>
<li><strong>Deep discounts on spring pours.</strong> They train customers to wait for your sale. A guaranteed early-season pour week is easier to stand behind.</li>
<li><strong>Pouring in conditions you wouldn't put your name on</strong> just to keep cash coming. A cracked slab with your sign in front of it costs more than a slow month.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your concrete business shows up on Google across your service area and how your reviews stack up against the contractors ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a concrete contractor asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter work for concrete contractors: past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do concrete contractors do in the winter?", "In cold states, many stop exterior pours and either move to indoor work (polished or stained floors, countertops), do snow removal, or use the time for equipment, training and marketing. In warm states, winter is slower rather than stopped."],
      ["Can you pour concrete in winter?", "It's possible with heat, blankets and the right mix, but it takes more cost and care. The American Concrete Institute defines cold weather for concrete as average daily temperatures below 40°F for more than three days in a row, when extra protection is needed."],
      ["How do concrete contractors get jobs in the off season?", "Mostly from people who already know them: unsold quotes that wanted to wait until spring, past customers who need resealing or add-on work, and referrals. Weekly Google profile posts and new reviews keep you visible for spring searches."],
      ["When should concrete contractors start booking spring jobs?", "January and February. Contact quotes where the homeowner wanted to wait, offer real spring pour weeks, and follow up on every new quote so nothing sits until April."],
      ["Should a concrete company stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so stopping in December shows up as a slow spring. Marketing to your own customer and quote lists costs very little."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every job finished this year and ask customers who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
