// Cleaning "blueprint" guides, batch C: quotes that go quiet, old quotes and one-time clients, and the slow season
// (added 2026-12-02). Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow
// season), rewritten for residential and commercial cleaning. Cleaning quotes are small and decided fast, so the money is
// in the recurring client a quote turns into, not the first visit. Example inputs match the free tools' cleaning-services
// preset in app/lib/trade-presets.ts ($200 a cleaning, 30 calls a week, 50% booked, holiday rush 1.8x), with "every other
// week for 12 months = 26 visits = $5,200" as the labeled recurring example. Sibling and existing pages are linked, not
// repeated: how-to-follow-up-on-an-estimate (generic schedule), cleaning-business-marketing-ideas (channels and the
// recurring-client value table), win-back-past-customers (finished jobs), plus cleaning-services-a/b guides.
//
// Queries targeted and intent:
// 1. cleaning-quote-follow-up: "cleaning quote follow up", "how to follow up on a cleaning quote", "follow up text for
//    cleaning quote", "customer not responding after cleaning quote", "how to close more cleaning clients", "move out
//    cleaning quote follow up". Intent: an owner whose quote requests go quiet wants a sequence to copy (recurring,
//    move-out and office bids) and the math on what a better close rate is worth. Magnet: /tools/estimate-follow-up-texts?trade=cleaning-services.
// 2. revive-old-cleaning-quotes: "old cleaning quotes", "cleaning lead reactivation", "one-time cleaning clients to
//    recurring", "win back cleaning clients", "paused cleaning clients". Intent: an owner with a pile of quotes, one-time
//    deep cleans and paused clients from the last two years wants to work the list at the right moment without spamming
//    anyone. Magnet: /tools/unsold-estimate-calculator?trade=cleaning-services.
// 3. cleaning-slow-season-marketing: "cleaning business slow season", "slow season for house cleaning", "how to get
//    cleaning clients in January", "cleaning business summer slow", "maid service off season ideas". Intent: an owner
//    wants a plan for the post-holiday lull and the summer vacation dip. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Housecall Pro house cleaning price guide (updated October 27, 2026: standard one-time clean
// $140-$220, move-in/move-out $220-$400, Angi's whole-home deep clean average $260). ZenMaid staffing forecast guide
// (updated October 22, 2026: post-holiday and mid-summer slowdowns for residential; spring cleaning and holidays busy;
// callouts and cancellations 10-15% of business; vendor). MaidCentral "Close Rate Per Week" (February 23, 2026: recurring
// industry average close rate "hovers around 25-35%", top performers above 40%; not labeled recurring-only; vendor, no study cited). Microfiber Wholesale "summer
// cleaning company challenges" (undated: vacations bring last-minute cancellations and slower lead flow; advice to email
// clients before vacation season). CleanLink "What To Do If You Lose the Bid" (August 28, 2012: ask the client why you
// lost, quoting Tornado Industries' marketing manager). Cleaning & Maintenance Management (March 12, 2024: ACI survey by
// Wakefield Research, 1,000 U.S. adults, February 2024: 80% plan to spring clean). moveBuddha peak moving season page
// (updated November 4, 2026: 41% of U.S. moves happen May-August; a moving company's own statistics). 47 CFR 64.1200 via
// Cornell LII (no telephone solicitations before 8 a.m. or after 9 p.m. local time). General figures from
// research/roofer-search-problems-2026-12-02.md with their links: HBR 2011 speed-to-lead audit (Oldroyd et al.), Hatch's
// 163,212 campaigns (as reported by Growigami).
// Left out as unverifiable: MaidCentral's "industry average 27.15%" (traced to a sales-call statistic, not cleaning
// quotes), the "about half of BSCs don't follow up on lost bids" quote (not on the CleanLink page it was attributed to),
// a measured best/worst month for cleaning revenue (MaidCentral's survey page published no results), average client
// lifetime for maid services, and any recurring-visit discount percentage (Housecall Pro gives none).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Cleaning sources (read 2026-12-02)
const HCP_PRICES = (t = "Housecall Pro's house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const ZENMAID = (t = "ZenMaid, a maid service software company") => A("https://www.zenmaid.com/magazine/how-to-forecast-demand-for-staffing-in-maid-services/", t);
const MAIDCENTRAL = (t = "MaidCentral, a cleaning software company") => A("https://maidcentral.com/2026/02/23/close-rate-per-week/", t);
const MICROFIBER = (t = "Microfiber Wholesale") => A("https://microfiberwholesale.com/blogs/blog/summer-cleaning-company-challenges", t);
const CLEANLINK = (t = "CleanLink") => A("https://cleanlink.com/news/article/What-To-Do-If-You-Lose-the-Bid--14644", t);
const ACI = (t = "an American Cleaning Institute survey") => A("https://cmmonline.com/news/more-americans-prioritizing-spring-cleaning", t);
const MOVEBUDDHA = (t = "moveBuddha") => A("https://movebuddha.com/blog/peak-moving-season/", t);
const CFR_HOURS = (t = "federal telemarketing rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);
const GOOGLE_REVIEWS_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
// General (from research/roofer-search-problems-2026-12-02.md)
const HBR = (t = "a 2011 Harvard Business Review study") => A("https://scholarsarchive.byu.edu/facpub/9711", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. Running your cleanings from a calendar and a notebook? We import your client list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Quote follow-up
  {
    slug: "cleaning-quote-follow-up",
    path: "/guides/cleaning-quote-follow-up",
    title: "Cleaning Quote Follow-Up: Texts That Book Recurring Clients",
    description: "How to follow up on a cleaning quote: a 6-touch plan for recurring and deep cleans, a 48-hour move-out version, office bids, texts to copy and the math.",
    h1: "How to follow up on a cleaning quote (recurring, move-out and office bids)",
    lede: "Follow up on a cleaning quote fast and briefly: reply within minutes with a price and an open day, then four short texts and one call over about 10 days, and stop the moment they answer. Move-out quotes get a 48-hour version because the lease date won't move. On 20 recurring quotes a month, booking 55% instead of 50% is one more client a month, worth about $5,200 a year at $200 every other week (example numbers).",
    eyebrow: "Cleaning sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your cleaning quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cleaning quotes are won fast or not at all. Answer every quote request within minutes with a clear price and two open days. Then text on day 2, call on day 3, text on days 5 and 7 with something useful (what's included, who will clean, a real opening) and send a polite "keep it open or close it out?" on day 10. Move-out quotes get three touches in 48 hours. Office bids get a slower call-and-email version. Example: 20 recurring quotes a month, booking 55% instead of 50%, is one more client a month. At $200 a visit every other week, that client is worth about $5,200 over a year.</p></div>

<p>A cleaning quote that goes quiet is rarely a firm no. The company that follows up politely, with answers instead of pressure, gets a lot of those clients.</p>

<p>For the five-message schedule that works for any trade, see our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")}. This page is the cleaning version: smaller tickets, faster decisions, and a quote that's really a bid for a recurring client.</p>

<h2>Why do people stop responding after a cleaning quote?</h2>
<ul>
<li><strong>Someone else answered first.</strong> Many people send the same request to more than one company. The first clear reply with a price and an open day tends to win.</li>
<li><strong>Trust.</strong> Who's coming into the house? Will it be the same person each time? Are they insured? Most people won't ask, they just don't book.</li>
<li><strong>The price surprised them.</strong> Especially a first deep clean priced well above the regular visit, with no explanation why.</li>
<li><strong>Timing.</strong> They wanted Friday and you offered Tuesday, or they're waiting until after a trip, a move or the holidays.</li>
<li><strong>They booked someone else</strong> and feel awkward telling you.</li>
</ul>
<p>Speed matters more here than almost anywhere. ${HBR()} audited 2,241 companies' replies to web leads: firms that responded within an hour were about seven times as likely to qualify the lead as those that waited longer, yet 23% of the companies never responded at all. That was across industries, not cleaning. If quote requests come in while you're on a job, our guide to ${A("/guides/after-hours-calls-for-cleaning-businesses", "after-hours calls and booking requests for cleaning businesses")} covers how to answer them.</p>

<h2>How much is a better cleaning close rate worth?</h2>
<p>The trap in cleaning is to value a quote at one visit. A recurring client is worth one visit times every visit they book. Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a year = recurring quotes a month × close-rate lift × visits a year × price per visit</strong></p>
<p><strong>Worked example (example numbers):</strong> you send 20 quotes a month for recurring service and book 50% of them, so 10 new clients a month. A visit is $200, inside the $140 to $220 range for a standard clean in ${HCP_PRICES()} (updated October 2026).</p>
<p>Lift your close rate to 55%: 20 × 0.05 = <strong>1 more client a month</strong>.</p>
<p>If that client books every other week for a year: 26 visits × $200 = <strong>$5,200</strong>.</p>
<p>Do that every month for a year and you've added 12 clients, each worth about $5,200 over their first 12 months: 12 × $5,200 = <strong>$62,400</strong>.</p>
<p>That's revenue, not profit, and not every client stays a year. Multiply by your own margin and your own average client length.</p></div>

<table>
<thead><tr><th>Close rate</th><th>New clients (of 20 quotes)</th><th>First visits at $200</th><th>First-year value if biweekly ($5,200 each)</th><th>Change vs 50%</th></tr></thead>
<tbody>
<tr><td>40%</td><td>8</td><td>$1,600</td><td>$41,600</td><td>-$10,400</td></tr>
<tr><td>45%</td><td>9</td><td>$1,800</td><td>$46,800</td><td>-$5,200</td></tr>
<tr><td>50%</td><td>10</td><td>$2,000</td><td>$52,000</td><td>-</td></tr>
<tr><td>55%</td><td>11</td><td>$2,200</td><td>$57,200</td><td>+$5,200</td></tr>
<tr><td>60%</td><td>12</td><td>$2,400</td><td>$62,400</td><td>+$10,400</td></tr>
</tbody>
</table>
<p>What's normal? ${MAIDCENTRAL()}, says the cleaning industry average close rate "hovers around 25-35%" with top performers above 40%, but it doesn't say where those numbers come from. The 50% above is only an example input. Count your own: quotes sent and clients booked over the last 90 days, split by source, because a web form from a stranger and a call from a referral close very differently.</p>

<h2>The cleaning quote follow-up sequence for recurring and deep cleans</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Within minutes of the request</td><td>Text (or call back)</td><td>A price, what's included, two open days</td></tr>
<tr><td>2</td><td>Day 2</td><td>Text</td><td>The answer to the trust question</td></tr>
<tr><td>3</td><td>Day 3</td><td>Call (short voicemail if no answer)</td><td>A real person</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>Why the first clean costs more, and the regular price</td></tr>
<tr><td>5</td><td>Day 7</td><td>Text</td><td>A real opening on their preferred day</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Fill in the brackets, and cut anything that isn't true for your business.</p>

<h3>Touch 1, within minutes: price and two days</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. For your [3-bed, 2-bath] home, a first deep clean is [$X] and regular visits every other week are [$Y]. That covers kitchen, bathrooms, dusting, floors and [anything else]. I have [Thursday morning] or [Monday afternoon] open. Want one of those? Reply STOP to opt out.</p></blockquote>

<h3>Touch 2, day 2: answer the question they won't ask</h3>
<blockquote class="callout"><p>Hi [first name], one thing people ask before booking: who's coming into the house? You'd have the same [cleaner / two-person team] each visit, and [we're insured and our team is background-checked]. Happy to answer anything else.</p></blockquote>
<p>Only say what's true. If you can't promise the same cleaner every time, say how you handle it instead.</p>

<h3>Touch 3, day 3: a short call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about your cleaning quote. No pressure. Just wanted to see if the price or the days work for you. Call or text me at [number].</p></blockquote>

<h3>Touch 4, day 5: explain the first-clean price</h3>
<blockquote class="callout"><p>Hi [first name], in case the first-visit price stood out: the first clean takes longer because we get everything to a baseline, like baseboards, buildup in showers and inside the microwave. After that, every-other-week visits are [$Y]. Want me to hold a spot?</p></blockquote>

<h3>Touch 5, day 7: a real opening</h3>
<blockquote class="callout"><p>Hi [first name], a [Friday] slot opened up starting [date], which you mentioned works best. Want it before someone else books it?</p></blockquote>
<p>Only send this if the opening is real. Cleaning clients talk to neighbors, and a fake "last slot" gets found out.</p>

<h3>Touch 6, day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your quote open or close it out for now? Either answer is fine.</p></blockquote>
<p>Why several touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's replies, not bookings, and a vendor's data, but several useful touches beat one "just checking in".</p>

<h3>Move-out quotes: the 48-hour version</h3>
<p>A move-out clean has a deadline the customer can't change: the walkthrough, the closing or the deposit. Compress everything:</p>
<ul>
<li><strong>Within minutes:</strong> price, what's included (inside the oven and fridge, cabinets, baseboards) and the dates you can do before their deadline.</li>
<li><strong>Same evening:</strong> "Would it help if I sent the checklist we use, so you can compare it with your landlord's move-out list?"</li>
<li><strong>Next morning:</strong> "I can still do [date] before your [walkthrough]. Want me to book it?"</li>
</ul>
<p>Then stop. If the move came through a realtor or property manager, thank them too: reliable move-out turnarounds bring repeat work.</p>

<h3>Office and commercial bids: slower, by phone and email</h3>
<p>Office managers decide slower, often after a meeting or a budget sign-off. Send the proposal the same day as the walkthrough, call two or three days later, then email weekly for about three weeks. If you lose, ask why: advice in ${CLEANLINK()} is to call the client, who will often talk about the decision. Ask when their contract comes up again and write the date down.</p>

<h3>The quote most cleaners never send: recurring after the first clean</h3>
<blockquote class="callout"><p>Hi [first name], hope you're enjoying the house today. If you'd like it to stay this way, we can come back every other [Friday] for [$Y] a visit, with [same cleaner]. Want me to set that up?</p></blockquote>
<p>Send it the same afternoon as a one-time or deep clean, while the house looks its best. Then treat it like any other quote: one more text on day 3, one on day 7, then stop.</p>

<h2>What not to do when following up on a cleaning quote</h2>
<ul>
<li><strong>Don't discount on the second text.</strong> It teaches people that waiting gets a lower price. Offer a smaller scope instead, like kitchen and bathrooms only, or monthly instead of every other week.</li>
<li><strong>Stop on any reply.</strong> A question gets a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works")}.</li>
<li><strong>Don't ask for a review yet.</strong> Ask after a great first clean or the third regular visit, send it to your Google profile only, and never offer a discount or free clean for it: ${GOOGLE_REVIEWS_POLICY()} prohibits incentives. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "getting more Google reviews for a cleaning business")} covers timing.</li>
</ul>

<h2>How do I make cleaning quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager who works the quote list every morning beats any software nobody opens.</li>
<li><strong>Your scheduling software.</strong> ZenMaid, Jobber and Housecall Pro help you quote and schedule cleanings, and some have follow-up features depending on the plan. If your team lives in one, start there. Our ${A("/guides/best-crm-for-cleaning-business", "best CRM for a cleaning business guide")} compares the options.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is sent, texts go out on schedule, and everything stops when the customer replies.</li>
</ol>
<p>The third is what we set up at TableTurnerr: quotes go out from your scheduling software, the follow-up runs in the CRM, and replies land in one inbox.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=cleaning-services", "follow-up text generator for cleaning quotes")} writes seven texts and two voicemail scripts with your business name in them, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/cleaning-services/crm-automation", "CRM follow-up automation for cleaning businesses")}: quote sequences that stop on a reply, the recurring offer after every first clean, missed-call text-back and a Google review request at the right visit. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How fast should I reply to a cleaning quote request?", "Within minutes if you can. Many people send the same request to more than one company, and the first clear reply with a price and an open day tends to win. A 2011 Harvard Business Review study found firms that replied within an hour were about seven times as likely to qualify a lead."],
      ["How many times should I follow up on a cleaning quote?", "About six touches over 10 days works for recurring and deep-clean quotes: five texts and one call. Move-out quotes get three touches in 48 hours because of the deadline. Stop as soon as the customer replies."],
      ["What should I text a customer who didn't respond to my cleaning quote?", "Give them something: who will be cleaning, why the first visit costs more than regular visits, or a real opening on the day they wanted. On the last text, ask whether to keep the quote open or close it out."],
      ["What is a good close rate for cleaning quotes?", "MaidCentral, a cleaning software company, says the cleaning industry average close rate hovers around 25 to 35%, with top performers above 40%, but it cites no study. Track your own: clients booked divided by quotes sent over 90 days, split by lead source."],
      ["Should I offer a discount to win a cleaning quote?", "Usually not in the follow-up. Discounting on the second text teaches people to wait. Offer a smaller scope, like kitchens and bathrooms only, or a monthly visit instead of every other week."],
      ["How do I turn a one-time cleaning into a recurring client?", "Ask the same afternoon, while the house looks its best: offer a regular day, the regular price and the same cleaner. Follow up once on day 3 and once on day 7, then stop."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old quotes and one-time clients
  {
    slug: "revive-old-cleaning-quotes",
    path: "/guides/revive-old-cleaning-quotes",
    title: "Revive Old Cleaning Quotes: Turn Them Into Recurring Clients",
    description: "How to revive old cleaning quotes, one-time deep cleans and paused clients: who to contact, when (holidays, spring, move season), texts to copy and the math.",
    h1: "How to revive old cleaning quotes and one-time clients (without spamming anyone)",
    lede: "Your old cleaning quotes, one-time deep cleans and paused clients from the last two years are the cheapest leads you have: they already know your name and some already know your work. Remove anyone who said no or opted out, then contact the rest in small batches at a moment that makes sense, like before the holidays, spring cleaning or move season. If 5% of 200 book and 4 of those go recurring, that's about $22,800 over a year (example numbers).",
    eyebrow: "Old quotes and clients", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old quote and client list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull three lists: quotes that never booked, one-time cleans that never became recurring, and recurring clients who paused or stopped. Remove anyone who said no, hired someone else, moved away or opted out. Contact the rest at a moment with a reason: early November before the holidays, late February before spring cleaning, April before move season. One message, one follow-up, then stop. Text only people who agreed to texts. Example: 200 contactable people × 5% who book = 10 cleans, and if 4 go every-other-week at $200, that's about $22,800 over a year.</p></div>

<p>Every cleaning business has a graveyard: quote requests that got a price and never answered, the holiday deep clean that was "great, we'll call you", the client who paused for the summer and never came back. Most of those people never hired anyone else. Nobody asked again.</p>

<p>This page is about people from months ago. For quotes you sent this week, use our ${A("/guides/cleaning-quote-follow-up", "cleaning quote follow-up sequence")}. For finished jobs in any trade, see ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>Which old cleaning quotes and clients are worth contacting?</h2>
<p>Not all of them. Sort first:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>Quoted, said "maybe later"</td><td>Timing: a trip, a move, the holidays</td><td>Yes, first</td><td>The moment: "you mentioned after the holidays"</td></tr>
<tr><td>Quoted, price was the problem</td><td>Budget</td><td>Yes</td><td>A smaller scope or a monthly visit</td></tr>
<tr><td>One-time deep or holiday clean, never went recurring</td><td>Nobody offered, or the timing was off</td><td>Yes</td><td>A regular day with the same cleaner</td></tr>
<tr><td>Move-in clean customer</td><td>Settling in</td><td>Yes</td><td>"Now that you're unpacked..."</td></tr>
<tr><td>Paused recurring client</td><td>Summer, budget, a new baby, a job change</td><td>Yes</td><td>"Want your [Friday] slot back?"</td></tr>
<tr><td>Lost an office bid</td><td>Price or incumbent cleaner</td><td>Yes, before their renewal</td><td>"Is your contract coming up for review?"</td></tr>
<tr><td>Cancelled after a complaint</td><td>Something went wrong</td><td>Owner only, by phone, once</td><td>An apology and what changed</td></tr>
<tr><td>Hired someone else, said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved away</td><td>New address</td><td>Not by text</td><td>-</td></tr>
</tbody>
</table>
<p>Start with the most recent (6 to 12 months) and the warmest groups: "maybe later" quotes and one-time clients who loved the clean. Someone you quoted two years ago may need the street and the date before it clicks.</p>

<h2>When is the best time to contact old cleaning leads?</h2>
<p>Cleaning has natural moments when people think about help at home. Use them as your reason to get in touch:</p>
<ul>
<li><strong>Early November, before the holidays.</strong> Guests are coming. This is your busy spell, so revive early enough to fill it, not after you're already full. Our ${A("/guides/cleaning-business-holiday-rush-playbook", "holiday rush playbook for cleaning businesses")} covers handling the volume.</li>
<li><strong>Late February and March, spring cleaning.</strong> In ${ACI()} run by Wakefield Research (1,000 U.S. adults, February 2024), 80% of Americans said they planned to spring clean that year. Some of them would rather pay you.</li>
<li><strong>April and May, before move season.</strong> ${MOVEBUDDHA()}, a moving company, says 41% of U.S. moves happen between May and August. Move-out and move-in cleans follow.</li>
<li><strong>The anniversary of their last clean,</strong> or 90 days after a quote went quiet.</li>
</ul>

<h2>What should I say to revive an old cleaning quote?</h2>
<p>Three rules: one honest reason, one question, an easy way out. Don't promise the old price unless you'll honor it. Homes change, so offer to re-quote, from photos or a quick walkthrough.</p>

<h3>The "maybe later" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we quoted a cleaning for your home on [street] and you mentioned waiting until [after the move]. We're booking [holiday cleans] now. Want me to update the quote and hold a day? Reply STOP to opt out.</p></blockquote>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your cleaning last year, the price didn't fit. Some clients start with just kitchen and bathrooms, or once a month instead of every other week. Want me to price one of those? Reply STOP to opt out.</p></blockquote>

<h3>The one-time client text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. We did a deep clean at your place in [month]. If you'd like help keeping it that way, [same cleaner's name] has a [Thursday] opening every other week at [$Y] a visit. Interested? Reply STOP to opt out.</p></blockquote>
<p>Naming the cleaner works. People remember the person who was in their home, not the company name on the invoice.</p>

<h3>The paused client text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] at [Company]. We still think of your [Friday] spot as yours. Want to start back up, maybe with one catch-up clean first? No worries if not. Reply STOP to opt out.</p></blockquote>

<h3>The office bid email</h3>
<blockquote class="callout"><p>Hi [name], [your name] with [Company]. We walked your office on [street] in [month] and you went with another provider. Is that agreement coming up for review this year? If so, I'd be glad to re-bid, and if things are going well, I'll check back next year.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you're all set. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until the next moment. Prefer calling? The same lines work as a 30-second call.</p>

<h2>How do I contact old cleaning leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your booking form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC registration for service businesses")}.</li>
<li><strong>Daytime only.</strong> Under ${CFR_HOURS()}, telephone solicitations aren't allowed before 8am or after 9pm in the recipient's local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so every reply gets an answer the same day.</li>
<li><strong>Clean the list.</strong> Remove job applicants, vendors and anyone who only asked about work. They often end up in the same phone list.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers from your business number")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old cleaning quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable people × share who book × (first clean + share who go recurring × first-year recurring value)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 280 old quotes, one-time clients and paused clients from the last two years. Remove the 80 who said no, hired someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a clean: 200 × 0.05 = <strong>10 cleans</strong>. At $200 each: <strong>$2,000</strong>.</p>
<p>4 of those 10 go every other week (40%, an example): 26 visits × $200 = $5,200 each, so 4 × $5,200 = <strong>$20,800</strong> over their first year.</p>
<p>Total: $2,000 + $20,800 = <strong>about $22,800</strong>, from people you already paid to reach once.</p></div>

<table>
<thead><tr><th>Share who book</th><th>Cleans (of 200)</th><th>First cleans at $200</th><th>Recurring at 40%</th><th>First-year recurring value</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>$800</td><td>1.6</td><td>$8,320</td></tr>
<tr><td>5%</td><td>10</td><td>$2,000</td><td>4</td><td>$20,800</td></tr>
<tr><td>8%</td><td>16</td><td>$3,200</td><td>6.4</td><td>$33,280</td></tr>
</tbody>
</table>
<p>Your list will behave differently: paused clients who liked you come back far more often than strangers who never booked. Run your own count in our free ${A("/tools/unsold-estimate-calculator?trade=cleaning-services", "old quote calculator for cleaning businesses")}. Its cleaning example values each job at one $200 cleaning, so treat its answer as the floor and multiply by visits for anyone who goes recurring.</p>

<h2>How do I stop old quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet or a client pauses: timing, price, trust, moved, unknown.</li>
<li><strong>Offer recurring at every first clean.</strong> The biggest pile is usually one-time clients nobody asked.</li>
<li><strong>Schedule touches</strong> at 90 days and before each of your seasonal moments.</li>
<li><strong>Review it monthly:</strong> how many came back, how many went recurring, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this, and so can scheduling software if someone sets the reminders. What breaks it is the holiday rush, when nobody has time. That's why at TableTurnerr we set these up to run on their own in the CRM, with your client list imported from your software or a spreadsheet.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote and client lists, write messages for each season, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/cleaning-services", "marketing for cleaning businesses")}.</p>`,
    faq: [
      ["Is it worth contacting cleaning quotes from a year ago?", "Often, yes. Many people who got a quote never hired anyone. Start with quotes tagged \"maybe later\", one-time clients who loved the clean and paused recurring clients, and skip anyone who said no or hired someone else."],
      ["When is the best time to contact old cleaning leads?", "At a moment with a reason: early November before the holidays, late February before spring cleaning, April before move season, or around the anniversary of their last clean."],
      ["How do I turn one-time cleaning customers into recurring clients?", "Offer a regular day, a regular price and the same cleaner, ideally naming the cleaner they had. Send it the afternoon of the clean, and to older one-time clients at a seasonal moment."],
      ["Is it legal to text old cleaning leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old cleaning quote?", "Only if you want to. Homes and costs change, so offer to re-quote from photos or a quick walkthrough rather than promising the old number."],
      ["How do I get a paused cleaning client back?", "Tell them their regular slot is still theirs, offer one catch-up clean to restart, and make it easy to say no. One message and one follow-up, then leave them alone until the next season."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "cleaning-slow-season-marketing",
    path: "/guides/cleaning-slow-season-marketing",
    title: "Cleaning Slow Season Marketing: Fill January and Summer",
    description: "Cleaning slow season marketing: turn holiday cleans into recurring clients, fill January, book spring cleans and cover summer with move-outs, month by month.",
    h1: "Cleaning slow season marketing: how to fill January and the summer dip",
    lede: "Residential cleaning usually slows after the holidays and again in midsummer, when clients travel and skip visits. Fill January by turning holiday cleans into recurring clients before the rush ends, book spring cleans in February, and cover summer with move-out cleans, realtors and property managers. Do the review and Google work in the quiet weeks so it's paying off when the phones pick up.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a slow-season plan that keeps your cleaners busy?",
    content: `
<div class="callout"><p><strong>Short version:</strong> find your own slow weeks in last year's schedule first. For most residential cleaners that's January into February and a stretch of summer. Fill January in December: offer every holiday one-time client a regular day before the rush ends. Text past clients a "January reset" clean. Book spring cleans in February. Ask clients for their summer travel dates in May, and fill the gaps with move-outs and property managers. Use the quiet weeks for Google reviews, profile posts and training. Example: 60 holiday cleans, 15% going every other week, is 9 clients worth about $46,800 over a year.</p></div>

<p>The cleaning slow season hurts in a specific way. The phones get quieter, but so does your schedule: recurring clients skip visits while they travel, and your best cleaners start asking about hours. Lose them, and you can't take on the next rush.</p>

<p>The good news: the work that fills slow weeks costs little, because it's aimed at people who already know you. For a full list of channels (referrals, ads, Nextdoor and more), see our ${A("/guides/cleaning-business-marketing-ideas", "cleaning business marketing ideas")}. This page is about timing.</p>

<h2>When is the slow season for a cleaning business?</h2>
<p>${ZENMAID()}, describes the slowdowns for residential cleaning as the post-holiday season and mid-summer, when clients travel, with spring cleaning and pre-holiday cleans among the busy periods. A blog post from ${MICROFIBER()}, a cleaning supply company, says summer vacations bring last-minute cancellations and slower lead flow. Your market may differ: vacation-rental areas can be busiest in summer. Check your own:</p>
<ol>
<li>Export the last two years of visits from your scheduling software.</li>
<li>Count visits and revenue by week.</li>
<li>Mark the weeks that ran below normal, and why: skips, cancellations, fewer new clients.</li>
</ol>
<p>Then plan your marketing several weeks ahead of each dip, so your messages reach people while they're still deciding, not after the empty week arrives.</p>

<h2>What should a cleaning business do in the slow season?</h2>

<h3>1. Turn holiday cleans into recurring clients (in December)</h3>
<p>Your busy spell hands you dozens of one-time clients. The best January marketing is asking each of them, the same afternoon, if they'd like a regular day. Our ${A("/guides/cleaning-quote-follow-up", "cleaning quote follow-up guide")} has the recurring-offer text. Every one who says yes is a January visit you don't have to find later.</p>

<h3>2. The "January reset" for past clients</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. After the holidays a lot of clients like one reset clean to start the year. We have openings the weeks of [date] and [date]. Want one? Reply STOP to opt out.</p></blockquote>
<p>Send it to one-time clients from the past year and to recurring clients who skipped December. Small batches, people who agreed to texts.</p>

<h3>3. Book spring cleaning in February</h3>
<p>In ${ACI()} run by Wakefield Research (1,000 U.S. adults, February 2024), 80% of Americans said they planned to spring clean that year. Text past one-time clients in late February with real dates in March and April, and offer recurring service at the end of each spring clean. Our guide to ${A("/guides/revive-old-cleaning-quotes", "reviving old cleaning quotes and one-time clients")} has the texts and consent rules.</p>

<h3>4. Cover summer with move-outs and partners</h3>
<p>${MOVEBUDDHA()}, a moving company, says 41% of U.S. moves happen between May and August, the same months recurring clients travel. So:</p>
<ul>
<li><strong>Ask for travel dates in May.</strong> Microfiber Wholesale's advice is to email clients before vacation season so you can schedule around trips. A skip you know about in May is a slot you can fill.</li>
<li><strong>Call realtors and property managers in April.</strong> Move-out and move-in cleans on short notice are where reliability wins repeat work.</li>
<li><strong>Short-term rental hosts.</strong> Turnovers are scheduled and frequent, and some markets peak in summer.</li>
<li><strong>Price move-outs clearly.</strong> ${HCP_PRICES("Housecall Pro's price guide")} (updated October 2026) puts move-in and move-out cleans at $220 to $400. Put your range on your site so people can book without phone tag.</li>
</ul>

<h3>5. Google reviews</h3>
<p>Quiet weeks are review weeks. Ask every recurring client once, not after every visit, and thank them by their cleaner's name in the request. Don't ask them to name the cleaner in the review: Google's rules don't allow asking for reviews that identify a staff member. Send requests to your Google profile only, with no discount or free clean in exchange. For proof it can move fast: one of our HVAC clients got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "getting more Google reviews for a cleaning business")} has the timing and messages.</p>

<h3>6. Google profile posts and service pages</h3>
<p>Post weekly: a before-and-after kitchen, your team, a spring cleaning checklist, a move-out offer. Build website pages for the services and towns you want more of (move-out cleaning, deep cleaning, office cleaning) now, because new pages take weeks to show up in search. Here's ${A("/guides/google-business-profile-for-cleaning-businesses", "how to set up a Google Business Profile for a cleaning business")}.</p>

<h3>7. Keep your team</h3>
<p>Use slow weeks for training and for the deep cleans you price higher. ZenMaid's staffing example also plans for callouts and cancellations at 10 to 15% of business, its own working figure, so a schedule that's merely full on paper still leaves gaps. Keeping a short list of clients who want "any open day" fills those gaps and keeps your cleaners' hours steady.</p>

<h2>Month-by-month cleaning slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Holiday rush</td><td>Answer every request fast. Offer recurring at every one-time clean.</td></tr>
<tr><td>December</td><td>Fill January</td><td>Recurring offers to holiday clients. Send the January reset text. Ask happy clients for Google reviews.</td></tr>
<tr><td>January</td><td>Reviews and training</td><td>Review requests to all recurring clients. Train new cleaners. Weekly Google posts. Build service pages.</td></tr>
<tr><td>February</td><td>Book spring</td><td>Text past one-time clients with spring cleaning dates. Revive old quotes.</td></tr>
<tr><td>April</td><td>Move season prep</td><td>Call realtors and property managers. Post your move-out price range.</td></tr>
<tr><td>May</td><td>Plan around summer</td><td>Ask recurring clients for travel dates. Build an "any open day" list.</td></tr>
<tr><td>June to August</td><td>Fill the gaps</td><td>Move-outs, rental turnovers, catch-up cleans after trips. Recurring offers at every move-in clean.</td></tr>
<tr><td>September to October</td><td>Prepare the rush</td><td>Make sure every call and form gets answered. Text past holiday clients in late October.</td></tr>
</tbody>
</table>

<h2>Is slow season marketing worth it for a cleaning business? The math</h2>
<div class="callout"><p><strong>Slow-season revenue = (holiday one-time clients × share who go recurring × visits × price) + (past clients × share who book a spring clean × price)</strong></p>
<p><strong>Worked example (example numbers):</strong> you do 60 one-time holiday cleans in November and December.</p>
<p>15% go every other week: 60 × 0.15 = <strong>9 clients</strong>. At $200 a visit, 26 visits a year: 9 × $5,200 = <strong>$46,800</strong> over their first 12 months, starting in January.</p>
<p>You also have 300 past one-time clients. 4% book a spring deep clean: 300 × 0.04 = <strong>12 cleans</strong>. At $260, the national average for a whole-home deep clean that ${HCP_PRICES("Housecall Pro's price guide")} (updated October 2026) quotes from Angi: 12 × $260 = <strong>$3,120</strong>, plus whatever share of those go recurring.</p>
<p>Swap in your own numbers. Even at half these rates, it's steady work for a few hours of messages, because the people on these lists already know you.</p></div>

<h2>What doesn't work in the cleaning off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale and the spring and move-season searches go to someone else.</li>
<li><strong>Deep discounts on recurring service.</strong> They train clients to wait for your sale and are hard to raise later. A guaranteed regular day or the same cleaner is easier to stand behind.</li>
<li><strong>Buying shared leads in bulk to fill the gap.</strong> Price shoppers rarely become recurring clients. See ${A("/guides/cleaning-leads-without-angi", "how to get cleaning leads without Angi")}.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before the next rush?</h2>
<p>Slow weeks are the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your cleaning business appears on Google across your service area and how your reviews stack up against the companies ranking above you, so you know what to fix before spring cleaning and move season. It's the first thing we look at when a business asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We can run the slow-season campaigns for your cleaning company: recurring offers after one-time cleans, January and spring messages to past clients, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["When is the slow season for a cleaning business?", "For most residential cleaners, after the holidays (January into February) and a stretch of midsummer when clients travel and skip visits. ZenMaid, a maid service software company, describes the same pattern. Check your own last two years of visits by week to find yours."],
      ["How do cleaning businesses get clients in January?", "Mostly from people who already know them: holiday one-time clients offered a regular day before the rush ends, a \"January reset\" text to past clients, referrals and old quotes."],
      ["How do I keep my cleaning business busy in summer?", "Ask recurring clients for travel dates in May so you can fill skips, and add move-out and move-in cleans, realtors, property managers and short-term rental turnovers. moveBuddha, a moving company, says 41% of U.S. moves happen between May and August."],
      ["Should a cleaning company discount in the slow season?", "Be careful. Deep discounts on recurring service train clients to wait and are hard to undo. A guaranteed regular day or the same cleaner each visit is easier to stand behind."],
      ["Is the slow season a good time to ask for Google reviews?", "Yes. Ask each recurring client once, ideally mentioning their cleaner by name, and send requests to your Google profile only with no discount or free clean in exchange."],
      ["What should cleaning companies do with staff in the slow season?", "Use the quiet weeks for training and higher-priced deep cleans, and keep a list of clients who want any open day so cancellations and skips don't cut your cleaners' hours."],
    ],
  },
];
