// Remodeling "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in remodelers' own words).
// Each page answers a search a remodeling contractor makes when money is slipping away, does the math with example
// numbers the owner can swap for their own (the same examples as the free tools' remodeling preset in
// app/lib/trade-presets.ts: $25,000 average job, 15 calls a week, 25% close, new-year planning season as the busy
// spell), credits other options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. remodeling-estimate-follow-up: "how to follow up on a remodeling estimate", "remodeling quote follow up",
//    "homeowner not responding after remodel estimate", "how to close more remodeling jobs", "kitchen remodel bid follow up".
//    Intent: a remodeler has estimates going quiet and wants a sequence to copy. The generic page
//    (/guides/how-to-follow-up-on-an-estimate) and the short five-step list inside /guides/remodeling-marketing-ideas are
//    linked, not repeated: this one is the full remodeling version (two decision-makers, a three-week cycle, allowances
//    and change orders, phasing a project, honest price-change notes, the three-day cancellation right) and does the
//    close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=remodeling.
// 2. revive-old-remodeling-estimates: "old remodeling estimates", "remodeling lead reactivation", "unsold remodeling
//    quotes", "follow up with old remodeling leads". Intent: the owner has one or two years of estimates (kitchens and
//    baths pushed to "next year", designs never built, budgets that didn't fit) and wants to work them without
//    spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=remodeling.
// 3. remodeling-slow-season-marketing: "remodeling slow season", "remodeling contractor winter marketing", "how to get
//    remodeling jobs in winter", "remodeling off season ideas". Intent: the owner wants a plan for Thanksgiving through
//    the January planning rush. The 30/60/90-day plan inside /guides/remodeling-marketing-ideas is linked, not repeated:
//    this one is the seasonal plan (past clients' next room, design meetings and spring starts, small interior jobs,
//    reviews, project pages). Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Houzz "8 Home Remodeling Trends to Watch in 2026" (published 2026-04-22, from the 2026 U.S.
// Houzz & Home Study, 20,000+ homeowners: 2025 median spend $20,000, planned 2026 median $15,000; funding: savings 84%,
// credit cards 34%, HELOCs 7%; 37% went over budget); Fixr kitchen and bathroom remodeling cost guides (both updated
// 2026-01-27: kitchen about $27,000, $15,000-$45,000; bathroom about $12,000, $6,000-$18,000); FTC "Home Improvement"
// consumer page (updated July 2022: get multiple estimates, don't automatically pick the lowest bidder, ask about big
// differences, written statement of the right to cancel within three business days for contracts signed at home);
// NAHB blog 2026-01-02 (Section 232 tariff on kitchen cabinets and vanities stays at 25% at least through 2027-01-01,
// scheduled doubling delayed from 2026-01-01 to 2027-01-01); NAHB press release 2026-10-08 (Q3 2026 Remodeling Market
// Index 62; small projects under $20,000 at 73, large $50,000+ at 66; leads and inquiries 53; chair quote on material
// costs and labor); Legacy Remodeling blog 2009-12-02 (a remodeler: December and January are typically slow).
// From research/roofer-search-problems-2026-12-02.md (general, with its links): The Valley Marketing Group (16%
// same-day follow-up, citing a ServiceTitan report); Growigami (Hatch data: 163,212 campaigns, best response with 7
// messages over 7 days).
// Left out as unverifiable: a national close rate for remodeling estimates (no neutral source found; owners are told to
// count their own); HomeAdvisor's page on holiday project requests (403); whether the 2027 cabinet tariff increase will
// actually take effect (no current news found, so owners are told to check with their supplier); specific quiet-hour
// times for texting (not fetched, so the page says daytime and points to the A2P guide).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const HOUZZ = (t = "the 2026 U.S. Houzz & Home Study") => A("https://www.houzz.com/magazine/8-home-remodeling-trends-to-watch-in-2026-stsetivw-vs~184900562", t);
const FIXR_KITCHEN = (t = "Fixr's kitchen remodeling cost guide") => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_BATH = (t = "Fixr's bathroom remodeling cost guide") => A("https://www.fixr.com/costs/bathroom-remodeling", t);
const FTC = (t = "the FTC's home improvement advice") => A("https://consumer.ftc.gov/home-improvement", t);
const NAHB_TARIFF = (t = "NAHB") => A("https://www.nahb.org/blog/2026/01/wood-product-tariff-delays", t);
const NAHB_RMI = (t = "NAHB's Remodeling Market Index") => A("https://www.nahb.org/news-and-economics/press-releases/2026/10/remodeling-market-sentiment-remains-stable-in-third-quarter-despite-headwinds", t);
const LEGACY = (t = "a remodeler's blog") => A("https://www.legacyremodeling.com/blog/p.091202000/home-improvements-and-the-holiday-season", t);
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, QuickBooks and others connect through Zapier or Make. Run jobs in Buildertrend or JobTread? Ask us how it would connect. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "remodeling-estimate-follow-up",
    path: "/guides/remodeling-estimate-follow-up",
    title: "Remodeling Estimate Follow-Up: A 3-Week Plan That Closes",
    description: "How to follow up on a remodeling estimate: a 7-touch, three-week text and call plan for couples deciding together, scripts to copy and the close-rate math.",
    h1: "How to follow up on a remodeling estimate: the three-week, 7-touch plan",
    lede: "Follow up on a remodeling estimate over about three weeks, not three days: a recap text the same day, a call when both decision-makers can talk, then a finished project like theirs, straight answers on allowances and changes, a smaller or phased option, a real start slot and a polite \"keep it open or close it out?\" Stop the moment they reply. With example numbers of 20 estimates a month at a $25,000 average job, every 5 points of close rate is about one more project a month.",
    eyebrow: "Remodeling sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your remodeling follow-ups to run by themselves?",
    content: `
<div class="callout"><p><strong>Short version:</strong> remodels are decided by two people, paid for mostly out of savings, and compared against other bids, so give the decision about three weeks. Text a recap the same day, call on day 2 at a time when both of them can be on the phone, send photos of a similar finished job on day 5, explain allowances and change orders on day 8, offer a phased or smaller option on day 12, offer a real start slot on day 17 and ask "keep it open or close it out?" on day 24. Every touch answers a question or offers something. Stop when they reply. Example numbers: 20 estimates a month at $25,000, moving from a 25% to a 30% close rate, is one more project a month, or $300,000 a year in revenue.</p></div>

<p>A kitchen or bathroom estimate that goes quiet is rarely a firm no. One spouse hasn't seen it yet, the other bids haven't arrived, or nobody knows what "cabinet allowance" really buys. The remodeler who keeps showing up with useful answers, without pushing, usually gets the job.</p>

<p>Our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a short schedule that works for any trade, and our list of ${A("/guides/remodeling-marketing-ideas", "remodeling marketing ideas")} sums it up in five steps. This page is the full remodeling version, with the scripts and the math.</p>

<h2>Why do homeowners go quiet after a remodeling estimate?</h2>
<ul>
<li><strong>Two people have to agree.</strong> Most remodels are a joint decision, and the couple may not sit down together until the weekend.</li>
<li><strong>The bids don't line up.</strong> ${FTC()} tells homeowners to get multiple estimates, not to automatically choose the lowest bidder, and to ask why when prices differ a lot. One bid has allowances, one names exact products, one is a single number. Comparing them is hard work.</li>
<li><strong>The money is coming from savings.</strong> In ${HOUZZ()}, 84% of renovating homeowners paid with savings, 34% used credit cards and 7% used a home equity line of credit. Plenty of people are waiting on a bonus, a tax refund or a loan approval.</li>
<li><strong>They're afraid of going over.</strong> The same Houzz study found 37% of homeowners went over their renovation budget. Your estimate is competing with that fear as much as with the other bids.</li>
<li><strong>Timing.</strong> Not before the holidays, not before the wedding, not while the in-laws are visiting.</li>
<li><strong>They picked someone else</strong> and don't want to tell you.</li>
</ul>
<p>Meanwhile most contractors send the estimate and wait. ${SAME_DAY()} cites a ServiceTitan report finding only 16% of contractors follow up on unsold estimates the same day. It's a vendor quoting a vendor, so treat it as a rough picture, but most remodelers will recognize it.</p>

<h2>How much is a better remodeling close rate worth?</h2>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you get about 15 calls a week, roughly 65 a month, and 20 of them turn into a site visit and a written estimate. Your average signed job is $25,000. (For scale, ${FIXR_KITCHEN()} puts the national average kitchen remodel at about $27,000, and ${FIXR_BATH()} puts a bathroom at about $12,000, both updated January 2026.) You close 25% today: 5 projects a month.</p>
<p>Lift that to 30%: 20 × 0.05 = <strong>1 more project a month</strong>. 1 × $25,000 = <strong>$25,000 more a month</strong>, or <strong>$300,000 a year</strong>.</p>
<p>That's revenue, not profit. Multiply by your own gross margin.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Projects signed (of 20 estimates)</th><th>Monthly revenue at $25,000</th><th>Change vs 25%</th></tr></thead>
<tbody>
<tr><td>20%</td><td>4</td><td>$100,000</td><td>-$25,000</td></tr>
<tr><td>25%</td><td>5</td><td>$125,000</td><td>-</td></tr>
<tr><td>30%</td><td>6</td><td>$150,000</td><td>+$25,000</td></tr>
<tr><td>35%</td><td>7</td><td>$175,000</td><td>+$50,000</td></tr>
</tbody>
</table>
<p>What's a normal close rate for remodelers? We couldn't find a neutral national figure worth quoting, and it swings with lead source. Count your own: estimates signed divided by estimates sent over the last 90 days.</p>

<h2>The 7-touch remodeling estimate follow-up plan</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour of sending</td><td>Text</td><td>A recap of what they asked for</td></tr>
<tr><td>2</td><td>Day 2, early evening</td><td>Call</td><td>Time for both of them to ask questions</td></tr>
<tr><td>3</td><td>Day 5</td><td>Text with photos</td><td>A finished job like theirs, plus your reviews</td></tr>
<tr><td>4</td><td>Day 8</td><td>Text</td><td>How allowances and changes work</td></tr>
<tr><td>5</td><td>Day 12</td><td>Call (voicemail if no answer)</td><td>A smaller or phased option</td></tr>
<tr><td>6</td><td>Day 17</td><td>Text</td><td>A real start slot</td></tr>
<tr><td>7</td><td>Day 24</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: the recap</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed the estimate for your [kitchen] on [street]: new layout with the island, [cabinet line], quartz tops, tile backsplash, permits and cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 2: a call both of them can join</h3>
<p>Remodels get decided at the kitchen table after work. Offer a time that fits that:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. Happy to walk you both through the estimate. Would a 15-minute call tomorrow at 6:30 or Saturday morning work better?</p></blockquote>
<p>If those evening calls come in while you're at your own dinner table, read our guide to ${A("/guides/after-hours-calls-for-remodelers", "after-hours calls for remodelers")}.</p>

<h3>Touch 3, day 5: show a job like theirs</h3>
<blockquote class="callout"><p>Hi [first name], here's a kitchen we finished in [town] last [month], about the same size as yours with a similar layout change. Before, during and after photos. Our Google reviews are here if you'd like to read what clients say about the process: [link].</p></blockquote>
<p>Only share photos with the client's OK.</p>

<h3>Touch 4, day 8: allowances and changes, in plain words</h3>
<blockquote class="callout"><p>Hi [first name], a quick note on the two questions people ask most. Allowances: the $[9,000] cabinet line covers [cabinet line] in the sizes on the plan; if you pick something pricier, we show you the difference in writing before ordering. Changes: anything new gets a written change order with the price before we do it. No surprises on the final bill.</p></blockquote>
<p>This answers the fear of going over budget, and shows what a single-number bid left out.</p>

<h3>Touch 5, day 12: options if the budget is the problem</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again. If the number came in higher than you hoped, there are ways to bring it down: keeping the sink where it is, a different cabinet line, or doing the kitchen now and the mudroom next year. Want me to price one of those?</p></blockquote>
<p>Houzz found the median planned spend for 2026 dropped to $15,000, down from $20,000 spent in 2025. Plenty of homeowners want a smaller first step, not no project at all.</p>

<h3>Touch 6, day 17: a real start slot</h3>
<blockquote class="callout"><p>Hi [first name], we're filling our [March] start dates now. I could hold the week of [date] for your kitchen if you're ready to move ahead. Want me to pencil it in?</p></blockquote>
<p>Only if it's true. Homeowners talk to neighbors, and a fake "last opening" gets found out.</p>

<h3>Touch 7, day 24: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep filling your phone. Should I keep your estimate open or close it out for now? Either answer is fine, and thank you both for having us out.</p></blockquote>
<p>A plain yes-or-no question is easy to answer, even for someone who felt awkward replying before. Why seven touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate came from seven messages over seven days. That's replies, not signed jobs, so this plan stretches seven touches over three weeks for a bigger decision.</p>
<p>No answer after day 24? Tag the reason if you know it (timing, budget, financing) and move them to a long-term list. Our guide to ${A("/guides/revive-old-remodeling-estimates", "reviving old remodeling estimates")} covers what to send months later.</p>

<h2>Is it OK to tell a homeowner remodeling prices are going up?</h2>
<p>Only when you can show it. Cabinets are a real example: per ${NAHB_TARIFF()}, the federal tariff on imported kitchen cabinets and vanities has been 25% since October 2025, and a scheduled increase was pushed from January 1, 2026 to January 1, 2027. Whether that affects your lines depends on where they're made, so check with your supplier. A real price notice you can share; otherwise, leave deadlines out.</p>
<p>Also don't push a signature at the kitchen table. ${FTC()} says homeowners who sign in their home should get a written statement of their right to cancel within three business days. A rushed yes can turn into a cancellation anyway.</p>

<h2>What not to do when following up on a remodeling estimate</h2>
<ul>
<li><strong>Don't talk to only one of them.</strong> Send answers in writing so the other can read them too.</li>
<li><strong>No fake deadlines or "today only" discounts.</strong></li>
<li><strong>Don't trash the other bidder.</strong> Compare scope, not people.</li>
<li><strong>Stop on any reply,</strong> honor STOP right away and text in daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works for contractors")}.</li>
</ul>

<h2>How do I make remodeling estimate follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager or project coordinator who works the open estimates every morning beats any software nobody opens.</li>
<li><strong>Your project software.</strong> Buildertrend, JobTread and similar tools are built for running the job once it's sold, and some have reminders or lead tracking depending on the plan. Our ${A("/guides/remodeling-software-reviews", "remodeling software reviews")} compare them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when an estimate is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops the moment the homeowner replies.</li>
</ol>
<p>The third is what we set up for remodelers at TableTurnerr, with replies landing in one inbox so nobody's message sits on a job-site phone. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=remodeling", "remodeling estimate follow-up text generator")} writes a full set of texts and voicemail scripts with your business name in them, ready to copy.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/remodeling/crm-automation", "CRM follow-up automation for remodeling contractors")}: estimate sequences that stop on a reply, missed-call text-back and a Google review request after every finished project. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How long should I wait to follow up on a remodeling estimate?", "Not long. Send a short recap text within an hour of sending it, then offer a call within two days at a time when both decision-makers can join. After that, space touches out over about three weeks."],
      ["How many times should a remodeler follow up on an estimate?", "About seven touches over three weeks: five texts and two calls, each one useful, such as photos of a similar job, an explanation of allowances or a phased option. Stop as soon as the homeowner replies."],
      ["What should I text a homeowner who went quiet after a kitchen or bathroom estimate?", "Give them something: photos of a finished job like theirs, a plain explanation of allowances and change orders, a smaller or phased option, or a real start date. Near the end, ask whether to keep the estimate open or close it out."],
      ["What is a good close rate for remodeling estimates?", "There is no neutral national figure worth quoting, and it depends heavily on lead source. Track your own: estimates signed divided by estimates sent over the last 90 days, then see how many unsigned ones got more than one follow-up."],
      ["Should I tell homeowners that cabinet prices are going up?", "Only with proof, such as a real price notice from your supplier. NAHB reported in January 2026 that the 25% tariff on imported cabinets and vanities stays in place and a scheduled increase moved to January 1, 2027, but whether it affects your lines depends on your supplier."],
      ["Can a homeowner cancel a remodeling contract after signing?", "The FTC's home improvement advice says homeowners who sign a contract in their home should get a written statement of their right to cancel within three business days. Check your state's rules too."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-remodeling-estimates",
    path: "/guides/revive-old-remodeling-estimates",
    title: "Revive Old Remodeling Estimates: Texts That Restart Projects",
    description: "How to revive unsold remodeling estimates from 6-24 months ago: who to contact, texts for budget, timing and designs never built, consent rules and the math.",
    h1: "How to revive old remodeling estimates (without spamming anyone)",
    lede: "Your unsold remodeling estimates from the last two years are some of the best leads you have: you've measured the room, met the couple and maybe drawn the plan. Sort the list, drop anyone who said no or opted out, then reach the rest in small batches with one honest reason to talk again. In an example with 240 contactable estimates, if 5% book a new meeting and you close a quarter of those at $25,000, that's $75,000 of work.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old estimate list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold estimate from the last 24 months. Remove anyone who said no, hired someone else, sold the house or asked not to be contacted. Sort the rest by why it stalled: timing, budget, financing or a design that never got built. Send each group one short message with a real reason to talk (the new year, a smaller first phase, a re-priced estimate), follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Re-price instead of promising the old number. Example numbers: 240 contactable estimates × 5% who book a meeting × 25% close × $25,000 = $75,000.</p></div>

<p>Remodeling leads are expensive. Our breakdown of ${A("/guides/remodeling-leads-cost", "what remodeling leads cost")} shows bought leads and ads costing from about $40 to over $180 each, depending on the channel, before you count the site visit, the measure and the evening you spent writing the estimate. An estimate that didn't close last year was paid for once already. The homeowner still has the same 1990s bathroom, and many never hired anyone. Nobody called back.</p>

<p>This page is about estimates that are months old. For estimates you sent this month, use our ${A("/guides/remodeling-estimate-follow-up", "three-week remodeling estimate follow-up plan")} instead.</p>

<h2>Which old remodeling estimates are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next year"</td><td>Holidays, a wedding, a new baby, tax time</td><td>Yes, first</td><td>"You mentioned waiting until the new year"</td></tr>
<tr><td>Budget didn't fit</td><td>Price</td><td>Yes</td><td>A smaller first phase or a different product line</td></tr>
<tr><td>Waiting on money</td><td>Savings, bonus, loan approval</td><td>Yes</td><td>"Did the timing work out?"</td></tr>
<tr><td>Design done, never built</td><td>Stalled after plans or selections</td><td>Yes, first</td><td>The plan is ready; re-price and schedule</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still thinking about the [kitchen]?"</td></tr>
<tr><td>Hired another contractor</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the most recent (6 to 12 months) and the ones where you did the most work, such as drawn plans or picked finishes. Older ones need you to name the street and the room before it clicks.</p>

<h2>What should I say to revive an old remodeling estimate?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. And don't promise last year's price. Offer to re-check it.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we put together an estimate for your [primary bathroom] on [street], and you mentioned waiting until after [the holidays]. We're setting our [spring] schedule now. Want me to update the estimate and hold a start date? Reply STOP to opt out.</p></blockquote>
<p>December and January are the right time for this one. People who said "next year" are making next year's plans right now.</p>

<h3>The budget text: offer a smaller first step</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we priced your [kitchen] last year, the total was more than you wanted to spend. We could do it in phases: [cabinets and counters now, flooring and lighting later], or keep the current layout to save on plumbing and electrical. Want me to price a first phase? Reply STOP to opt out.</p></blockquote>
<p>This is where many old estimates come back. ${HOUZZ()} found the median planned renovation budget for 2026 was $15,000, down from a $20,000 median actually spent in 2025. Homeowners are thinking smaller, and a $15,000 first phase can get a yes where a $45,000 full gut didn't.</p>

<h3>The "the plan is ready" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Your [basement] plan from [month] is still on file, with the layout and finishes you picked. If you'd like to go ahead this year, I can re-check pricing and give you a start window. Interested? Reply STOP to opt out.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already done the [bathroom] or put it on hold. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until the next one. Prefer to call? The same lines work as a 30-second call: who you are, the street, the room, one question.</p>

<h2>Should I honor the price on an old remodeling estimate?</h2>
<p>Usually not as is. Labor and materials move in a year. ${NAHB_RMI("NAHB's Remodeling Market Index")} for the third quarter of 2026 quotes remodelers in some regions still reporting high material costs and trouble finding enough labor. Cabinets are a specific example: per ${NAHB_TARIFF()}, imported kitchen cabinets and vanities have carried a 25% federal tariff since October 2025, with a scheduled increase moved to January 1, 2027. Whether your lines are affected depends on your supplier.</p>
<p>So say it plainly: "prices have changed since last year, so let me re-check the estimate before you decide." If the new number is close to the old one, that's good news to share. If it's higher, show what changed.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your estimate form or contract had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard with a photo of a finished job.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need.</li>
<li><strong>Daytime only,</strong> in the homeowner's time zone, and check your state's rules.</li>
<li><strong>Small batches.</strong> 15 to 30 a day, so someone can answer every reply the same day. A revived lead who waits two days goes cold again.</li>
<li><strong>Say who you are.</strong> Name, company, street and room in the first line.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving old remodeling estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable estimates × share who book a new meeting × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you write about 20 estimates a month and close 25%, so over two years about 360 never closed. Remove the 120 who said no, hired someone else, sold or opted out: <strong>240 left</strong>.</p>
<p>5% book a new meeting: 240 × 0.05 = <strong>12 meetings</strong>.</p>
<p>You close them at your normal 25%: 12 × 0.25 = <strong>3 projects</strong>.</p>
<p>At a $25,000 average job: 3 × $25,000 = <strong>$75,000</strong>. If those come back as smaller first phases, say a bathroom at ${FIXR_BATH("Fixr's national average")} of about $12,000: 3 × $12,000 = <strong>$36,000</strong>.</p>
<p>The cost: a few hours of messages and calls, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a meeting</th><th>Meetings (of 240)</th><th>Projects at 25% close</th><th>Revenue at $25,000</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4.8</td><td>1.2</td><td>$30,000</td></tr>
<tr><td>5%</td><td>12</td><td>3</td><td>$75,000</td></tr>
<tr><td>8%</td><td>19.2</td><td>4.8</td><td>$120,000</td></tr>
</tbody>
</table>
<p>Your list will behave differently: one full of "next year" couples revives better than one full of bought leads who never replied. Run your own numbers in our free ${A("/tools/unsold-estimate-calculator?trade=remodeling", "unsold remodeling estimate calculator")}. For its "share you could revive" box, multiply the two rates: 5% who meet × 25% close = 1.25%. It also shows what a better close rate on new estimates is worth.</p>

<h2>How do I keep old estimates from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time an estimate stalls: timing, budget, financing, design, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, again before the January planning season, and on the anniversary of the first visit.</li>
<li><strong>Keep the plans and selections</strong> with the estimate, so the revive message can say exactly what they picked.</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. What breaks it is a full schedule, when nobody has time to look back, which is why we set these touches up to run on their own in the CRMs we manage at TableTurnerr. For the same idea aimed at finished clients, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}, and for the season to run it in, our ${A("/guides/remodeling-slow-season-marketing", "remodeling slow season plan")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old estimate list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/services/email-sms-campaigns", "our text and email campaigns")}.</p>`,
    faq: [
      ["Is it worth following up on remodeling estimates from a year ago?", "Often, yes. The homeowner still has the same kitchen or bathroom, and many never hired anyone. Start with couples who said they wanted to wait and estimates where you already drew plans, and skip anyone who said no or hired someone else."],
      ["What should I say to a homeowner who got a remodeling estimate last year?", "Name yourself, your company, their street and the room, give one honest reason to talk (the new year, a smaller first phase, an updated price), ask one question and make it easy to say no."],
      ["Should I honor the price on an old remodeling estimate?", "Usually not without checking. Labor and material prices move, and cabinets and vanities have carried a 25% import tariff since October 2025. Offer to re-check the estimate and show what changed."],
      ["Is it legal to text old remodeling leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["How do I win back a remodeling client whose budget was too small?", "Offer a smaller first phase or a different product line. Houzz found the median planned renovation budget for 2026 was $15,000, so a scaled-down first step can turn last year's no into this year's yes."],
      ["How many old remodeling estimates come back?", "It varies by list. Run the math at 2% and 5% of contactable estimates booking a new meeting, use your own close rate and average job, then track what happens and adjust."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "remodeling-slow-season-marketing",
    path: "/guides/remodeling-slow-season-marketing",
    title: "Remodeling Slow Season Marketing: A Holiday-to-Spring Plan",
    description: "Remodeling slow season marketing that works: past clients' next room, design meetings for spring starts, small interior jobs, reviews and project pages.",
    h1: "Remodeling slow season marketing: what to do from Thanksgiving to spring",
    lede: "For most remodelers the slow season is the holidays, not the weather: nobody wants demo before guests arrive. Use it to book next year. Reach past clients about their next room, turn this fall's estimates into design meetings and spring starts, keep crews busy with smaller interior jobs, and collect the Google reviews and project photos you skipped while you were building.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> late November to early January is quiet because homeowners are hosting, traveling and spending on the holidays. In January they start planning the year's projects. So spend the quiet weeks on people who already know you: past clients (their next room, a referral, a Google review), this fall's open estimates (design meetings and spring start dates) and small interior jobs that keep crews working. Build project pages and post finished jobs on your Google profile. Get your phones ready for January, when couples call in the evenings after deciding over the holidays.</p></div>

<p>Every remodeler knows the pattern. Calls dry up around Thanksgiving. Nobody wants a torn-out kitchen with family coming, and the money is going to presents and flights. Back in 2009, ${LEGACY()} put it simply: "December and January are typically slow time for the remodeling industry." Then the new year starts, couples who spent the holidays cooking in a cramped kitchen decide this is the year, and the phone gets busy again.</p>

<p>The slow weeks aren't dead weeks. They're when you set up the busy season. If you want a broader 30/60/90-day plan, our ${A("/guides/remodeling-marketing-ideas", "remodeling marketing ideas")} cover it. This page is the seasonal version.</p>

<h2>When is the slow season for remodelers, and what's different in 2026?</h2>
<p>For interior work it's mostly the holiday stretch, from late November into January. Exterior work (additions, siding, decks, porches) slows longer in cold regions. Check your own calendar: count signed contracts by month for the last two years and your slow weeks will show up.</p>
<p>The bigger picture is steady, not booming. ${NAHB_RMI()} for the third quarter of 2026 stood at 62, above the 50 line that means more remodelers call conditions good than poor. Small projects under $20,000 scored 73, ahead of large projects over $50,000 at 66, and leads and inquiries scored 53. And ${HOUZZ()} found homeowners' median planned spend for 2026 dropped to $15,000 from $20,000 spent in 2025. Put together: plenty of people still want work done, but many of them want smaller jobs or a first phase. Plan your winter around that.</p>

<h2>What should a remodeling company do in the slow season?</h2>

<h3>1. Ask past clients about the next room</h3>
<p>Your past clients already trust your crew in their house. Most homes have another project waiting. Send one useful message, not a blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Hope the [kitchen] has been good to you this year. We're planning our spring schedule now. If the [bathroom] or [basement] is next on your list, I'd be glad to come take a look in January. Reply STOP to opt out.</p></blockquote>
<p>Add a referral line to your holiday thank-you: friends who see the finished kitchen at a holiday party are your warmest leads. Keep it simple: "if anyone asks who did the kitchen, we'd be glad to help them too."</p>

<h3>2. Turn fall estimates into design meetings and spring starts</h3>
<p>The estimates you wrote in September and October include couples who said "after the holidays". Schedule design or selections meetings for January now, so you're the remodeler with a plan when they're ready. Use our ${A("/guides/revive-old-remodeling-estimates", "guide to reviving old remodeling estimates")} for the older ones, and run every new estimate through the ${A("/guides/remodeling-estimate-follow-up", "three-week remodeling estimate follow-up plan")} so nothing sits until March.</p>

<h3>3. Keep crews busy with smaller interior jobs</h3>
<ul>
<li>Bathroom refreshes and tub-to-shower conversions</li>
<li>Basement finishing and storage built-ins</li>
<li>Kitchen updates that keep the layout: counters, backsplash, lighting</li>
<li>Accessibility work such as grab bars, wider doorways and curbless showers</li>
<li>Punch-list and repair work for past clients</li>
</ul>
<p>${FIXR_BATH()} puts the average bathroom remodel at about $12,000. That fits the smaller budgets Houzz is seeing, keeps your best people on payroll and puts you inside a home where the next, bigger project is visible.</p>

<h3>4. Collect this year's Google reviews</h3>
<p>Go through every project you finished this year and ask the clients who were never asked. Send them to your Google profile only, with no discount or gift in exchange. A short list works: Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "getting more Google reviews as a remodeler")} has the timing and the wording.</p>

<h3>5. Build project pages and post finished work</h3>
<p>Homeowners planning in January look at photos before they call. Turn this year's best jobs into pages for the projects and towns you want more of, each with before-and-after photos, the timeline and what the client wanted. Post one finished project a week on your Google profile, with a line about the room and the town.</p>

<h3>6. Get the phones ready for January</h3>
<p>The planning rush brings calls at 7pm from couples who just agreed on a budget. If those go to voicemail, they call the next remodeler on the list. Our ${A("/guides/remodeling-busy-season-playbook", "remodeling busy season playbook")} covers the setup.</p>

<h2>Month-by-month remodeling slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Wrap up and thank</td><td>Finish projects before Thanksgiving. Ask this year's clients for Google reviews. Start weekly Google profile posts.</td></tr>
<tr><td>December</td><td>Past clients</td><td>Holiday thank-yous with a referral line. "Next room" message. Sort open estimates by reason. Write project pages.</td></tr>
<tr><td>January</td><td>Planning season</td><td>Design and selections meetings. Revive "after the holidays" estimates. Answer every evening call. Full follow-up on every new estimate.</td></tr>
<tr><td>February</td><td>Sign spring starts</td><td>Lock start dates and order long-lead items. Smaller interior jobs fill gaps. Keep reviews coming from finished work.</td></tr>
<tr><td>March</td><td>Build the backlog</td><td>Exterior estimates in cold regions. Second round to quiet estimates. Refresh Google profile photos.</td></tr>
<tr><td>April</td><td>Run the schedule</td><td>Build what you booked in winter. Ask for a review at every final walkthrough.</td></tr>
</tbody>
</table>

<h2>Is slow season marketing worth it for a remodeler? The math</h2>
<div class="callout"><p><strong>Winter bookings = (past clients × share who ask for a quote × close rate × average job) + (open estimates × share who sign for spring × average job)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 past clients and 40 open estimates from the fall. Your average job is $25,000 and you close 25%.</p>
<p>Past clients: 4% ask for a quote on their next project = 12 estimates. At 25%: 3 projects. If they're bathroom-sized jobs at about $12,000: 3 × $12,000 = <strong>$36,000</strong>.</p>
<p>Open estimates: 10% sign for a spring start = 4 projects. 4 × $25,000 = <strong>$100,000</strong> of spring work booked before the rush.</p>
<p>Reviews: if 10% of the 300 leave a Google review, that's <strong>30 new reviews</strong> heading into the planning season.</p>
<p>Swap in your own list size, close rate and ticket. Even at half these rates, it's a lot of work booked for a few hours of messages, because the people on these lists already know you.</p></div>

<h2>What doesn't work in the remodeling off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale right when January planners start looking.</li>
<li><strong>Deep winter discounts on big projects.</strong> They can train clients to wait for your sale. A real benefit, like first pick of spring start dates, is easier to stand behind.</li>
<li><strong>Promising finish dates you can't hit.</strong> NAHB's chief economist cited labor shortages stretching completion times in the same Q3 2026 release. Booking more than your crews can build turns new clients into bad reviews.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before January?</h2>
<p>The quiet weeks are the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your remodeling company appears on Google across your service area and how your reviews stack up against the remodelers ranking above you, so you know what to fix before couples start calling. It's what we look at first when a remodeler asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter work for remodelers: past-client and seasonal messages, old estimate follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/remodeling", "marketing for remodeling contractors")}.</p>`,
    faq: [
      ["When is the slow season for remodeling contractors?", "For most interior remodelers it's the holiday stretch, from late November into January, because homeowners are hosting, traveling and spending on the holidays. Exterior work slows longer in cold regions."],
      ["How do remodelers get jobs in winter?", "Mostly from people who already know them: past clients with a next room, referrals from holiday gatherings and fall estimates that turn into design meetings. Smaller interior jobs, like bathroom refreshes, keep crews working."],
      ["Should a remodeling company stop marketing over the holidays?", "Usually no. January is when couples plan the year's projects, and reviews, Google posts and project pages take weeks to pay off. Marketing to your own client and estimate list costs little."],
      ["When should remodelers book spring projects?", "Start in December and January. Schedule design or selections meetings, contact couples who said they'd wait until after the holidays, and follow up on every new estimate so it doesn't sit until spring."],
      ["Is winter a good time to ask remodeling clients for Google reviews?", "Yes. You have time to go through every project finished this year and ask the clients who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
      ["Are homeowners spending less on remodeling in 2026?", "Houzz found the median planned renovation budget for 2026 was $15,000, down from a $20,000 median spent in 2025, while NAHB's Q3 2026 index showed small projects holding up better than large ones. Offering phased or smaller options helps."],
    ],
  },
];
