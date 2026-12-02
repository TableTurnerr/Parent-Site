// Pressure washing "blueprint" guides, batch C: quotes that go quiet, old quotes, and the winter slow season (added 2026-12-02).
// Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow season), rewritten for
// pressure washing. Pressure washing quotes are small and decided in days, not weeks: the customer often posted in a
// Facebook or Nextdoor group and got three prices back, or is cleaning up before a party or a listing. A won quote is also
// a yearly customer, so the math counts the rebook. Example inputs match the free tools' pressure-washing preset in
// app/lib/trade-presets.ts ($350 average job, 25 calls a week, 50% close rate, spring rush 2x), all labeled as examples.
// Sibling pages are linked, not repeated: how-to-follow-up-on-an-estimate (generic five-touch schedule),
// pressure-washing-marketing-ideas (channels ranked by cost per booked job, yearly reminders, neighbor offers),
// win-back-past-customers, plus pressure-washing-a.mjs and pressure-washing-b.mjs.
//
// Queries targeted and intent:
// 1. pressure-washing-estimate-follow-up: "how to follow up on a pressure washing quote", "pressure washing estimate follow
//    up text", "customer not responding after pressure washing quote", "pressure washing close rate", "how to book more
//    pressure washing jobs". Intent: an owner whose quotes go quiet wants a short sequence to copy and the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=pressure-washing.
// 2. revive-old-pressure-washing-estimates: "old pressure washing quotes", "unsold pressure washing estimates", "pressure
//    washing lead reactivation", "follow up on last year's pressure washing quotes". Intent: an owner with last season's
//    unanswered quotes wants to work the list before the spring rush without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=pressure-washing.
// 3. pressure-washing-slow-season-marketing: "pressure washing slow season", "pressure washing business in winter",
//    "pressure washing off season ideas", "how to get pressure washing customers in winter". Intent: an owner wants a
//    November-April plan that keeps cash coming and fills the spring schedule early. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Housecall Pro "How to price pressure washing jobs" (updated October 28, 2026: middle 50% of its
// users' price book entries: exterior house soft wash $250-$597, driveway and concrete $150-$400, gutter cleaning
// $150-$299; third-party estimates it cites: deck $100-$250, fence $150-$300, roof washing $450-$700; commercial monthly
// service contracts $100-$600 a month;
// recommends recurring maintenance plans). House Digest, "How Often You Should Pressure Wash Your Home's Exterior" (updated
// March 16, 2023: Kyle Ballweg of Clear Vision ProWash says at least once a year for a home that always looks its best,
// more often in wet, coastal, northern or smoggy areas; spring suggested). Pressure Washing Niche Association, "Follow Up
// Like a Pro" (October 6, 2025: a short note about 2 days after the quote, a final check-in around the 6-day mark; points
// members to Jobber automation). Southeast Softwash, "How To Stay Alive In Winter Pressure Washing" by Aaron Parker
// (vendor that sells courses: holiday lights, dryer vent cleaning at $100-$500, winterize equipment, avoid $99 jobs).
// 47 CFR 64.1200(c)(1) via Cornell LII (no telephone solicitations before 8 a.m. or after 9 p.m. local time).
// General figures from research/roofer-search-problems-2026-12-02.md with their links: ServiceTitan's 16% same-day
// follow-up (as cited by The Valley Marketing Group), Hatch's 163,212 campaigns (as reported by Growigami), and the 2011
// HBR lead-response study (Oldroyd et al., BYU ScholarsArchive).
// Left out as unverifiable: any neutral pressure washing close-rate benchmark (only vendor claims such as QuoteIQ's, which
// did not appear on the page fetched, and a small blog sample), PowerWash.com's winter and holiday lighting pages (403),
// Angi's best-time and how-often pages (403), including its temperature threshold for washing in cold weather, and any
// holiday lighting price or margin figures.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const HCP_PW = (t = "Housecall Pro's pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const HOW_OFTEN = (t = "House Digest") => A("https://www.housedigest.com/1183709/how-often-you-should-pressure-wash-your-homes-exterior-according-to-an-expert/", t);
const PWNA = (t = "the Pressure Washing Niche Association") => A("https://www.pwna.org/post/follow-up-like-a-pro-how-to-win-more-work-from-every-quote", t);
const SESW = (t = "Southeast Softwash") => A("https://southeastsoftwash.com/blogs/video/how-to-stay-alive-in-winter-pressure-washing", t);
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 companies") => A("https://scholarsarchive.byu.edu/facpub/9711", t);
const CFR = (t = "Federal rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "pressure-washing-estimate-follow-up",
    path: "/guides/pressure-washing-estimate-follow-up",
    title: "Pressure Washing Estimate Follow-Up: Texts That Book Jobs",
    description: "How to follow up on a pressure washing quote: a 6-touch text and call sequence over 10 days, texts to copy, and what a 5-point close-rate lift is worth.",
    h1: "How to follow up on a pressure washing quote (6 texts and calls to copy)",
    lede: "Follow up on a pressure washing quote quickly and briefly: a text within the hour, a before-and-after photo the next day, a short call around day 2, a real date around day 6 and a polite \"keep it open or close it out?\" text on day 10. Stop the moment they reply. On 100 quotes a month at a $350 average job, every 5 points of close rate is 5 more jobs, about $1,750 a month, and many of those customers can book again next year.",
    eyebrow: "Pressure washing sales", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want your pressure washing quotes followed up while you wash?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pressure washing quotes are decided in days, not weeks, so follow up fast. Text within an hour of sending the quote, send a photo of a similar job on day 1, call on day 2, offer a split or bundled option on day 4, offer a real date on day 6 and send a "keep it open or close it out?" text on day 10. Every touch should answer a worry, show a result or offer a date, never just "checking in". Example: on 100 quotes a month, moving from 50% to 55% booked is 5 more jobs, or $1,750 a month at a $350 average job.</p></div>

<p>A pressure washing quote that goes quiet is rarely a firm no. The homeowner posted "need someone to wash my house" in a neighborhood group and got four prices back. They're waiting for payday, or for the weekend to show their spouse. Or they're quietly worried you'll strip paint, blow out a window seal or kill the hydrangeas, and don't want to ask. The company that answers those worries, politely and quickly, usually gets the job.</p>

<p>For the plain version that works in any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the pressure washing version: smaller tickets, faster decisions, photo-driven selling and a customer who can come back every year.</p>

<h2>Why do customers stop responding after a pressure washing quote?</h2>
<ul>
<li><strong>They're comparing prices.</strong> A group post can bring in several quotes in an hour, often with different scopes: one includes the driveway, one doesn't say whether the house gets soft washed or blasted.</li>
<li><strong>They're worried about damage.</strong> Siding, paint, screens, plants, a wood deck.</li>
<li><strong>Timing.</strong> They want it done before a party, a graduation or a listing photo shoot, and that date is still a few weeks away.</li>
<li><strong>Budget.</strong> House, driveway, deck and roof together came to more than they pictured.</li>
<li><strong>They rented a machine</strong> and decided to try the driveway themselves.</li>
<li><strong>They booked someone else</strong> and feel awkward saying so.</li>
</ul>
<p>Most owners send the quote and go back to washing. ${SAME_DAY()} cites a ServiceTitan report finding that only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, so treat it as a rough picture, but it fits a trade where the owner is usually holding a wand when the quote request comes in.</p>

<h2>How much is a better pressure washing close rate worth?</h2>
<p>Here's the formula. Swap in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = quotes a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you get 25 quote requests a week in season, about 100 a month, your average job is $350 and you book 50% of them today. That's 50 jobs a month.</p>
<p>Lift that to 55%: 100 × 0.05 = 5 more jobs a month. 5 × $350 = <strong>$1,750 more a month</strong>. Over a six-month busy stretch, that's 30 more jobs and <strong>$10,500</strong>.</p>
<p>Now the part that makes this trade different: those 30 are customers, not one-off jobs. If each books again for three more years, that's 30 × 3 × $350 = <strong>$31,500</strong> of later revenue from the same follow-up work.</p>
<p>That's revenue, not profit. Multiply by your own margin after chemicals, fuel and labor to see what you keep.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs booked (of 100 quotes)</th><th>Monthly revenue at $350</th><th>Change vs 50%</th></tr></thead>
<tbody>
<tr><td>40%</td><td>40</td><td>$14,000</td><td>-$3,500</td></tr>
<tr><td>45%</td><td>45</td><td>$15,750</td><td>-$1,750</td></tr>
<tr><td>50%</td><td>50</td><td>$17,500</td><td>-</td></tr>
<tr><td>55%</td><td>55</td><td>$19,250</td><td>+$1,750</td></tr>
<tr><td>60%</td><td>60</td><td>$21,000</td><td>+$3,500</td></tr>
</tbody>
</table>
<p>Why count the rebook? In ${HOW_OFTEN()}, Kyle Ballweg of Clear Vision ProWash recommends washing a home at least once a year if you want it always looking its best, and more often in wet, coastal or northern areas. A follow-up that wins the first wash is often winning the next three.</p>
<p>Follow-up can lift the ticket too. ${HCP_PW()} (updated October 28, 2026) shows the middle half of its users' prices at $250 to $597 for an exterior house soft wash and $150 to $400 for driveway and concrete. A customer who says yes to the house and adds the driveway while you're set up is a much better day than the house alone.</p>
<p>There's no neutral close-rate benchmark for pressure washing that we could verify, only vendor claims. Count your own: quotes sent and quotes booked over your last 90 busy days.</p>

<h2>The 6-touch pressure washing quote follow-up sequence</h2>
<p>${PWNA()} suggests a short note about two days after the quote and a final check-in around day six. Here's that idea built out into a full sequence:</p>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms the quote and what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Text with photos</td><td>Before-and-after of a similar house or driveway</td></tr>
<tr><td>3</td><td>Day 2</td><td>Call (voicemail if no answer)</td><td>Answers the "will it damage anything?" question</td></tr>
<tr><td>4</td><td>Day 4</td><td>Text</td><td>A split or bundled option</td></tr>
<tr><td>5</td><td>Day 6</td><td>Text</td><td>A real date on their street</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent your quote for [house soft wash and driveway] at [street]. It includes wetting your plants before and after, low pressure on the siding and surface cleaning the driveway. Any questions? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: show a result</h3>
<blockquote class="callout"><p>Hi [first name], here's a house we washed in [neighborhood] last week, before and after. Same [vinyl siding / two-story] as yours. Happy to answer anything about the quote.</p></blockquote>
<p>Photos sell this work better than any line you can write, and a local job beats a stock photo.</p>

<h3>Touch 3, day 2: a phone call</h3>
<p>Call. If it goes to voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the wash at [street]. People often ask whether we'll damage siding or plants, so quickly: we soft wash the house at low pressure and rinse your plants before and after. Call or text me at [number] with anything else.</p></blockquote>

<h3>Touch 4, day 4: a split or a bundle</h3>
<blockquote class="callout"><p>Hi [first name], if the full quote is more than you planned, we can do the house now and the driveway later, or the other way round. Or if you want both, I can add the back patio for [price] while we're set up. Whatever fits.</p></blockquote>

<h3>Touch 5, day 6: a real date</h3>
<blockquote class="callout"><p>Hi [first name], we're washing on [street or neighborhood] on [Thursday]. I have a morning slot open that day. Want me to put you in?</p></blockquote>
<p>Only send this if it's true. Neighbors compare notes, and a fake "last opening" gets found out.</p>

<h3>Touch 6, day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep texting you. Should I keep your quote open or close it out for now? Either is fine, and thanks for reaching out.</p></blockquote>
<p>This one often gets the reply the others didn't, including the occasional "actually, can you do Saturday?"</p>
<p>Why several touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate came from seven messages over seven days. That's replies, not booked jobs, and it's a vendor's data, but it points the same way: several useful touches beat one.</p>
<p>No answer after day 10? Tag the reason if you know it (price, timing, DIY) and keep them on a list. Our guide to ${A("/guides/revive-old-pressure-washing-estimates", "reviving old pressure washing quotes")} covers what to send before next spring.</p>

<h2>Should I quote fast or follow up later?</h2>
<p>Both. Speed wins the first round: in ${HBR()}, companies that reached a lead within an hour were about seven times as likely to qualify it as those that waited longer. If you can quote from photos or a satellite view while the customer is still on the phone, do it. But fast quotes still go quiet, so the sequence above still applies.</p>
<p>The quote can't go out if the call went to voicemail while the surface cleaner was running. Our guide to the ${A("/guides/missed-call-cost-for-pressure-washing-businesses", "cost of missed calls for pressure washing businesses")} does that math.</p>

<h2>What not to do when following up on a pressure washing quote</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it is.</li>
<li><strong>Don't text every day.</strong> Six touches over ten days is plenty.</li>
<li><strong>Don't trash the cheaper quote.</strong> Compare scope: soft wash or high pressure, plants protected or not, insured or not.</li>
<li><strong>Stop on any reply.</strong> A question gets a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Save the review ask for after the wash.</strong> Ask at the reveal, send it to your Google profile only, and never trade a discount for it. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "getting Google reviews for pressure washing")} covers timing.</li>
</ul>

<h2>How do I automate pressure washing quote follow-up?</h2>
<ol>
<li><strong>A person and a list.</strong> A spouse or office helper working the quote list every evening beats software nobody opens.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and QuoteIQ all handle quotes, and some have follow-up reminders depending on the plan. The PWNA article itself points members to Jobber's automated follow-ups. If you use one daily, start there. Our ${A("/guides/best-crm-for-pressure-washing", "best CRM for pressure washing guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is sent, texts go out on schedule and everything stops when the customer replies.</li>
</ol>
<p>The third is what we set up at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM and replies land in one inbox you can check between jobs.</p>
<p>Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=pressure-washing", "pressure washing quote follow-up text generator")} writes a full sequence with your business name in it, ready to copy into your phone.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/pressure-washing/crm-automation", "CRM follow-up automation for pressure washing companies")}: quote sequences that stop on a reply, missed-call text-back and a Google review request after every job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a pressure washing quote?", "Within an hour of sending it, with a short text confirming what's included. Pressure washing customers often have several quotes and decide within days, so the next touches come on days 1, 2, 4, 6 and 10."],
      ["How many times should I follow up on a pressure washing estimate?", "About six touches over ten days is reasonable: mostly texts plus one call. Stop as soon as the customer replies, and move quiet ones to a list for next season instead of deleting them."],
      ["What should I text a customer who went quiet after a pressure washing quote?", "Something useful: a before-and-after photo of a similar house, an answer to the damage question (soft wash, plants rinsed), a split or bundled option, or a real date when you're on their street. On day 10, ask whether to keep the quote open or close it out."],
      ["What is a good close rate for pressure washing quotes?", "We couldn't find a neutral benchmark, only vendor claims. Track your own: quotes booked divided by quotes sent over your last 90 busy days, then work on the follow-up and see if it moves."],
      ["Should I offer a discount to close a pressure washing quote?", "Splitting the job (house now, driveway later) or adding a small area while you're set up usually works better than cutting your price. If you offer a neighbor or route price, make sure it's real."],
      ["Can I ask for a Google review in my follow-up texts?", "Not before the job. Ask after the wash, send customers to your Google profile only, and never offer a discount or gift in exchange for a review."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-pressure-washing-estimates",
    path: "/guides/revive-old-pressure-washing-estimates",
    title: "Revive Old Pressure Washing Estimates Before Spring Hits",
    description: "How to revive last season's unsold pressure washing quotes: who to contact, when, texts to copy, consent rules, and what 5% of an old list is worth.",
    h1: "How to revive old pressure washing quotes (without spamming anyone)",
    lede: "Last season's unsold pressure washing quotes are some of your cheapest leads: the customer already asked for a price, and their house and driveway are dirtier now. Sort the list, drop anyone who said no or opted out, and text the rest in late winter, before the spring rush, with one honest reason to book. If 5% of 200 old quotes book, that's 10 jobs, and most can turn into yearly customers.",
    eyebrow: "Unsold quotes", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list before spring?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote from the last one or two seasons. Remove anyone who said no, hired someone else, moved or asked not to be contacted. Sort the rest by why they went quiet: timing, price, DIY or never replied. In late winter, send each group one short message with a real reason to book, follow up once, then stop. Text only people who agreed to texts; call or email the rest. Example: 200 contactable quotes × 5% who book × $350 = $3,500 now, and those 10 customers could be worth $10,500 more over the next three years.</p></div>

<p>Every pressure washing owner has them: quote requests from last May that never turned into a job. Some came from a Facebook post, some from your Google profile, some from a door hanger. You paid for each one once already, in ad money or time. The houses didn't get any cleaner in the meantime. Plenty of those customers never hired anyone. Nobody followed up.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/pressure-washing-estimate-follow-up", "6-touch pressure washing quote follow-up")} instead.</p>

<h2>Which old pressure washing quotes are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wanted to wait"</td><td>After a trip, before a party, next spring</td><td>Yes, first</td><td>"You mentioned waiting until spring"</td></tr>
<tr><td>Price was the problem</td><td>House, drive and deck added up</td><td>Yes</td><td>Split the job: house now, driveway later</td></tr>
<tr><td>Booked one service, quoted another</td><td>You did the driveway; the house was "maybe later"</td><td>Yes</td><td>The part you didn't do yet</td></tr>
<tr><td>Did it themselves</td><td>Rented a machine</td><td>Once</td><td>The parts that need a soft wash, like siding or a roof</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Hired another company</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved or sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with last season's quotes and work back. Someone who asked about a house wash eight months ago remembers you. Someone from two seasons ago may need the street name and the job before it clicks.</p>

<h2>When is the best time to revive old pressure washing quotes?</h2>
<p>Before the phone gets busy, not during. In most areas that means late February or March, before pollen season and before the spring rush fills your calendar. A few reasons:</p>
<ul>
<li><strong>The need is back.</strong> After a wet winter the green on the shady side of the house, the black on the driveway and the dirt on the fence are visible again.</li>
<li><strong>You have time to answer.</strong> A revived lead who waits two days for a reply goes cold again. In March you can answer within the hour; in May you can't.</li>
<li><strong>You can build routes.</strong> Book revived customers by neighborhood so three jobs on nearby streets share one drive.</li>
<li><strong>Spring events are coming.</strong> Graduations, Easter, listing photos, cookouts. "Want it done before [event]?" is an honest, specific reason.</li>
</ul>
<p>In ${HOW_OFTEN()}, Kyle Ballweg of Clear Vision ProWash recommends washing a home at least once a year for the best look, and the article suggests making it a springtime task. That's what you're reminding people of.</p>

<h2>What should I text an old pressure washing lead?</h2>
<p>Three rules: one honest reason to get in touch, one question and an easy way out. Don't promise last year's price unless you'll honor it. Offer to re-quote instead.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] you asked about washing your house on [street] and wanted to wait. We're setting the spring schedule now. Want me to re-check the quote and hold you a date before it fills? Reply STOP to opt out.</p></blockquote>

<h3>The split-the-job text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted the house, driveway and deck last year, the total was more than you wanted to spend. We can do just one this spring and the rest later. Want prices for each on their own? Reply STOP to opt out.</p></blockquote>

<h3>The "finish the job" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. We cleaned your driveway on [street] last [month] and you mentioned the house might be next. We'll be in [neighborhood] in [March]. Want a fresh quote for the house wash? Reply STOP to opt out.</p></blockquote>

<h3>The DIY text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you decided to do the cleaning yourself, which is fair. If the siding or roof is still on the list, those need a low-pressure soft wash, and we're glad to quote just that part. Reply STOP to opt out.</p></blockquote>
<p>Be respectful here. Plenty of homeowners do a fine job on their own driveway. Offer the part that's harder to do well, not a lecture.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of it. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call.</p>

<h2>How do I text old leads without breaking the rules?</h2>
<p>This is general information, not legal advice. Texting rules change and fines are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your quote form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")}.</li>
<li><strong>Daytime only.</strong> ${CFR()} bar telephone solicitations to homes before 8 a.m. or after 9 p.m. local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, grouped by neighborhood, so every reply gets answered the same day and booked jobs line up into routes.</li>
<li><strong>Say who you are.</strong> Name, company and street in the first line.</li>
<li><strong>Honor STOP instantly,</strong> in every list and tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old pressure washing quotes worth?</h2>
<div class="callout"><p><strong>Revenue now = contactable quotes × share who book × average job</strong></p>
<p><strong>Value later = jobs booked × years they rebook × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 260 unsold quotes from the last two seasons. Remove the 60 who said no, hired someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book: 200 × 0.05 = <strong>10 jobs</strong>. At a $350 average job: 10 × $350 = <strong>$3,500</strong>.</p>
<p>If those 10 book once a year for three more years: 10 × 3 × $350 = <strong>$10,500</strong> more.</p>
<p>The cost: an evening or two of texts and replies, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book</th><th>Jobs (of 200)</th><th>Revenue now at $350</th><th>Plus 3 years of rebooks</th></tr></thead>
<tbody>
<tr><td>3%</td><td>6</td><td>$2,100</td><td>$6,300</td></tr>
<tr><td>5%</td><td>10</td><td>$3,500</td><td>$10,500</td></tr>
<tr><td>8%</td><td>16</td><td>$5,600</td><td>$16,800</td></tr>
<tr><td>10%</td><td>20</td><td>$7,000</td><td>$21,000</td></tr>
</tbody>
</table>
<p>Your numbers will differ, and the ticket matters: ${HCP_PW()} (updated October 28, 2026) puts the middle half of its users' prices for an exterior house soft wash at $250 to $597, and cites outside estimates of $450 to $700 for roof washing. A list heavy with roof and whole-house quotes is worth more than one of single driveways. Run your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=pressure-washing", "unsold pressure washing quote calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I keep old quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote goes quiet: timing, price, DIY, unknown.</li>
<li><strong>Save the date and the surfaces</strong> quoted, so next year's message can be specific.</li>
<li><strong>Schedule two touches a year:</strong> late winter, and early fall for anyone who wants it done before the holidays.</li>
<li><strong>Review it after the season:</strong> how many revived, how many booked, which message got replies.</li>
</ol>
<p>A spreadsheet and a reminder can run this. So can most job software, if someone sets it up. What breaks it is May, when nobody has time. That's why we set these campaigns to run on their own in the CRMs we manage at TableTurnerr, with the list imported from your job software or a spreadsheet. For customers you've already washed for, see ${A("/guides/win-back-past-customers", "how to win back past customers")}, and for channels beyond your own list, our ${A("/guides/pressure-washing-marketing-ideas", "pressure washing marketing ideas")} ranks them by cost per booked job.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See our ${A("/services/email-sms-campaigns", "text and email campaigns")}.</p>`,
    faq: [
      ["Is it worth following up on pressure washing quotes from last year?", "Often, yes. The customer already asked for a price, the house or driveway is dirtier now, and many never hired anyone. Start with quotes tagged \"wanted to wait\" or \"price\", and skip anyone who said no or hired someone else."],
      ["When should I contact old pressure washing leads?", "Late winter, before the spring rush. The dirt and mildew are visible again, spring events give people a reason, and you still have time to answer every reply quickly and group jobs by neighborhood."],
      ["Is it legal to text old pressure washing leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor last year's pressure washing quote?", "Only if you're willing to. Chemical, fuel and labor costs change, so offer to re-check the quote rather than promising the old number."],
      ["What do I say to someone who did the pressure washing themselves?", "Be respectful and offer the part that's harder to do well, such as a low-pressure soft wash on siding or a roof. One message, then leave it."],
      ["How many old pressure washing quotes turn into jobs?", "It varies by list. Run the math at 3% and 5% of contactable quotes, use your own average job, then track what actually books and adjust next season."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "pressure-washing-slow-season-marketing",
    path: "/guides/pressure-washing-slow-season-marketing",
    title: "Pressure Washing Slow Season Marketing: A Winter Plan",
    description: "Pressure washing slow season marketing: pre-book spring with past customers, win commercial accounts, get Google reviews and add winter services.",
    h1: "Pressure washing slow season marketing: what to do from November to March",
    lede: "In the pressure washing slow season, market to people who already know you: pre-book last year's customers for spring, ask this year's customers for Google reviews and work your old quotes. Use the quiet weeks to land commercial accounts and fix your Google profile and website, so March fills before the spring rush instead of during it.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> winter is when you have time for the marketing you skip in May. Text last year's customers in January and book their spring wash before the rush. Ask this year's customers for Google reviews. Pitch commercial accounts that want regular service. Consider one winter service that fits your crew, like holiday lights or gutter cleaning. Post on your Google profile every week. Example: 300 past customers × 25% who pre-book × $350 = $26,250 of spring work booked in winter.</p></div>

<p>In cold regions, residential washing slows down or stops once temperatures drop, because water on a driveway or a walkway can freeze. In the South and Southwest, winter is just slower. Either way, the owner who parks the rig in November and waits usually spends April answering the phone from a ladder, while the ones who kept going already have the calendar full.</p>

<p>The good news: the winter work that pays best costs very little, because it's aimed at people who already know your name. For the full list of channels ranked by cost per booked job, see our ${A("/guides/pressure-washing-marketing-ideas", "pressure washing marketing ideas")}. This page is the winter calendar.</p>

<h2>What do pressure washing companies do in the winter?</h2>
<p>Most do some mix of the following. Pick what fits your crew, your equipment and your insurance:</p>
<table>
<thead><tr><th>Option</th><th>Why it fits</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Commercial contracts</td><td>Storefronts, restaurants, dumpster pads and HOA common areas need regular cleaning. ${HCP_PW("Housecall Pro's pricing guide")} lists monthly commercial contracts at $100 to $600.</td><td>Night or early-morning work, wastewater rules, longer sales cycles</td></tr>
<tr><td>Holiday light installs</td><td>Same customers, same ladders, work that peaks when washing slows</td><td>Most advice comes from vendors selling lights or courses; price storage, takedown and insurance before you start</td></tr>
<tr><td>Gutter cleaning</td><td>Fall leaves, same homeowners. ${HCP_PW("Housecall Pro's users")} price it at $150 to $299 (middle 50%).</td><td>Ladder safety and coverage</td></tr>
<tr><td>Dryer vent cleaning</td><td>${SESW()}, which sells training, suggests it and puts it at $100 to $500 a cleaning</td><td>Different tools and skills; treat their figure as a vendor's</td></tr>
<tr><td>Warm-day residential washes</td><td>A mild week in January still books jobs</td><td>Keep your equipment winterized between jobs</td></tr>
<tr><td>Marketing and planning</td><td>Reviews, your Google profile, your website and your customer list</td><td>Nothing, except putting it off</td></tr>
</tbody>
</table>
<p>The last row is the one most owners skip, and it's the one that decides how spring goes.</p>

<h2>How do I get pressure washing customers in the off season?</h2>

<h3>1. Pre-book spring with last year's customers</h3>
<p>Houses and driveways get dirty again. In ${HOW_OFTEN()}, Kyle Ballweg of Clear Vision ProWash recommends washing a home at least once a year, and more often in wet, coastal or northern areas. Your customer list is your best winter lead source. In January, send one useful message:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We washed your house and driveway on [street] last [April]. We're setting the spring schedule now and the first weeks fill early. Want the same wash again? I can hold [week of March 16] for you. Reply STOP to opt out.</p></blockquote>
<p>Offer a yearly plan while you're at it: same wash every spring at a set price, booked a year ahead. Customers who haven't booked in two years are worth one try too.</p>

<h3>2. Ask this year's customers for Google reviews</h3>
<p>Winter is review season. Go through every job from this year and ask the customers who were never asked. Send them to your Google profile only, with no discount or gift in exchange. When Cooling Comfort, an HVAC company in Inglewood, asked its past customers the right way, it got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "getting Google reviews for pressure washing")} has the messages.</p>

<h3>3. Work your old quotes</h3>
<p>Last season's unsold quotes include people who said "maybe next year". Next year is close. Our guide to ${A("/guides/revive-old-pressure-washing-estimates", "reviving old pressure washing quotes")} has the texts and the consent rules.</p>

<h3>4. Pitch commercial accounts while you have time</h3>
<p>Property managers, HOAs, restaurants and retail centers want someone reliable who shows up on schedule. Winter is when you have time to walk in, leave a before-and-after sheet and follow up. One contract can mean visits all year, which smooths out the dip.</p>

<h3>5. Keep your Google profile active</h3>
<p>Post every week: your best before-and-afters from the season, a commercial job, a holiday light install if you do them, a note about booking spring. Here's how to set up ${A("/guides/google-business-profile-for-pressure-washing", "your Google Business Profile for pressure washing")}.</p>

<h3>6. Build the website pages you'll need in spring</h3>
<p>If your site has one page listing every service, winter is when to build real pages for house washing, roof soft washing, driveways and the towns you want more of. New pages take weeks to show up on Google, which is exactly why you build them now.</p>

<h2>Month-by-month pressure washing slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's customers for Google reviews. Offer fall gutter cleaning. Start weekly Google profile posts.</td></tr>
<tr><td>December</td><td>Clean up the list</td><td>Tag every customer with date and surfaces washed. Sort unsold quotes by reason. Run holiday light jobs if you offer them.</td></tr>
<tr><td>January</td><td>Pre-book spring</td><td>Text past customers with real spring dates. Pitch commercial accounts. Plan website pages.</td></tr>
<tr><td>February</td><td>Old quotes and referrals</td><td>Revive last season's quotes. Ask happy customers to refer a neighbor. Service your pump, hoses and surface cleaner and check them for freeze damage.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call gets answered. Refresh Google profile photos and hours. Second message to quiet past customers.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Wash the jobs you booked in winter. Ask for a review after each one. Follow up on every new quote.</td></tr>
</tbody>
</table>
<p>In warm regions you may never fully stop, so shift the plan a month and lean harder on reviews and commercial work. Our ${A("/guides/pressure-washing-spring-rush-playbook", "pressure washing spring rush playbook")} picks up where this calendar ends.</p>

<h2>Is winter marketing worth it for a pressure washing company? The math</h2>
<div class="callout"><p><strong>Winter-booked revenue = (past customers × share who pre-book × average job) + (commercial contracts × monthly price × 12)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 past customers and land two small commercial contracts.</p>
<p>Past customers: 25% pre-book a spring wash = 75 jobs. At $350 each: 75 × $350 = <strong>$26,250</strong> on the calendar before the rush starts.</p>
<p>Commercial: 2 contracts at $300 a month (an example inside Housecall Pro's $100 to $600 range): 2 × $300 × 12 = <strong>$7,200 a year</strong>, including the months when residential is slow.</p>
<p>Reviews: if 10% of the 300 leave a Google review, that's <strong>30 new reviews</strong> heading into spring.</p>
<p>Swap in your own list size, ticket and contract price. Even at half these rates, it's a lot of work booked for a few evenings of texts, because these people already know you.</p></div>

<h2>What doesn't work in the pressure washing off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and spring starts without you.</li>
<li><strong>Deep winter discounts on residential washes.</strong> They can teach customers to wait for your sale. A guaranteed early spring date is easier to stand behind.</li>
<li><strong>Chasing $99 jobs to stay busy.</strong> ${SESW("Southeast Softwash")} warns against $99 jobs that leave you stranded when the weather turns. Cheap work fills the calendar without building the customer list or the cash that carries you to spring.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your pressure washing company shows up on Google across your service area and how your reviews compare with the companies ranking above you, so you know what to fix before the phones get busy. It's the first thing we look at when a pressure washing owner asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter work for pressure washing companies: spring pre-booking and past-customer messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/pressure-washing", "marketing for pressure washing companies")}.</p>`,
    faq: [
      ["What do pressure washing companies do in the winter?", "Many take commercial contracts, add a winter service such as holiday lights or gutter cleaning, wash on mild days, and use the quiet weeks for reviews, their Google profile, their website and pre-booking spring jobs."],
      ["How do pressure washing businesses get customers in winter?", "Mostly from people who already know them: past customers, old quotes and referrals. Add commercial outreach and weekly Google profile posts."],
      ["When should I start booking spring pressure washing jobs?", "January. Text last year's customers with real spring dates and work last season's unsold quotes in February, so the first weeks of spring fill before the rush."],
      ["Should I stop marketing my pressure washing business in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so stopping in December shows up as a slow start in spring. Marketing to your own list costs very little."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to ask every customer from this season who was never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
      ["Should I add holiday lighting to my pressure washing business?", "It can fit, since it uses the same customers and ladders, but most advice comes from companies selling lights or courses. Price in storage, takedown, insurance and your time before you commit."],
    ],
  },
];
