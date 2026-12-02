// Cleaning "blueprint" guides, batch B: lead sources, Local Services Ads, budget and AI search (added 2026-12-02).
// Copied from the roofing families in roofing-b.mjs (leads without Angi, Local Services Ads, marketing budget) and
// roofing-d.mjs (ChatGPT), rewritten for house cleaning and maid services: the first clean is small ($200 in our example),
// the money is the client who stays on a weekly or every-two-weeks schedule, the busy spells are the holiday rush and the
// move-out rush, and shared lead sites mostly bring one-time, price-shopped cleans. So every page measures cost per booked
// clean AND cost per recurring client, not cost per lead. Existing pages are linked, not repeated:
// cleaning-business-marketing-ideas (channel ideas), angi-vs-thumbtack-vs-homeadvisor (how lead sites bill),
// local-services-ads-for-contractors (setup), google-local-services-ads-cost-per-lead (all trades),
// how-much-should-contractors-spend-on-marketing (general benchmarks), blog/how-to-get-recommended-by-chatgpt (any business),
// plus this trade's sibling blueprint guides in cleaning-services-a.mjs and cleaning-services-c.mjs.
//
// Queries targeted and intent:
// 1. cleaning-leads-without-angi: cleaning leads without Angi, house cleaning leads without Thumbtack, is Thumbtack worth
//    it for cleaners, how much do cleaning leads cost, best lead sources for a maid service. Intent: an owner paying for
//    shared leads wants cheaper sources and a fair way to compare them. Angle: cost per recurring client.
// 2. local-services-ads-for-cleaning-businesses: house cleaning local services ads, LSA cost per lead cleaning, google
//    verified cleaning company, google guaranteed maid service, is LSA worth it for cleaners. Intent: an owner deciding
//    whether to start or keep Local Services Ads. Angle: cleaning math against recurring value, the missed-call charge when
//    you're mid-clean, what Google screens for house cleaning, the August 2026 move into Google Ads (house cleaning is in
//    the first phase).
// 3. cleaning-marketing-budget: cleaning business marketing budget, how much should a cleaning company spend on marketing,
//    maid service marketing percentage. Intent: an owner wants a number and a way to check it. Angle: build it from the
//    recurring clients you need, including replacing the ones who cancel.
// 4. chatgpt-recommend-cleaning-company: does ChatGPT recommend my cleaning company, AI search for maid services, AEO for
//    house cleaners. Intent: an owner heard clients ask ChatGPT for a cleaner and wants to know if they show up and what
//    to fix. Angle: a 5-prompt self-test with cleaning prompts (move-out deadline, insured and background-checked).
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google Local Services: category list (answer/6224841: "House cleaning services", with carpet and window cleaning as
//   separate categories); how leads are charged (7195435: valid leads, missed calls over 20 seconds in business hours,
//   15-day repeat window, prices vary by location, job type, lead type, bidding); screening and verification requirements
//   (12174778: for US house cleaning, owner background check, business checks, general liability insurance and business
//   license where applicable, each "for select users"; service professional background checks not listed for this
//   category); migration notice (google-ads/answer/17213585: house cleaning in the August 2026 first phase).
// - 99 Calls LSA cost estimator, house cleaner (data as of December 2026, last 3 months, 4 client campaigns): average
//   $51.49, median $36.68, 10th-90th percentile $30.58 to $75.84.
// - ZenMaid, "Google Local Services Ads for cleaning businesses 2026 guide" (last updated Oct 27, 2025): about $66 per lead
//   across two accounts; "around $60-70 per lead" for most cleaning companies.
// - ZenMaid, "Marketing numbers you need" (last updated May 22, 2025; talk first aired 2020): spend 15-30% of a customer's
//   lifetime value on marketing.
// - LocaliQ home-services search benchmarks (last updated July 15, 2026): Cleaning / Maid / Butler Services CPL $46.99,
//   CPC $8.50, CVR 17.65%; home-services median $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Housecall Pro house cleaning prices (posted Aug 4, 2025, updated Oct 27, 2026): standard clean $140-$220, move-in/out
//   $220-$400, $30-$80 an hour per cleaner. Housecall Pro sites-like-Angi comparison (posted May 5, 2026, updated Oct 6,
//   2026): HomeAdvisor $15-$100+ a lead plus $300/year; Angi $0-$350/month plus $15-$100+ a lead; Thumbtack $10-$80+ a
//   lead, no monthly fee; third-party estimates; shared leads.
// - OpenAI "ChatGPT search" help page (search partners, approximate location, multiple ranking factors, placement not
//   guaranteed, OAI-SearchBot).
// - Read 2026-12-01/02 for roofing-b / roofing-d and reused with the same links: Google LSA ranking (7527305), reviews
//   (7496631), credits (15100654), Verified badge (16498018), Google's Aug 20, 2025 post and Search Engine Roundtable
//   (Oct 20, 2025 switch); Google Search Central "AI features and your website"; BrightLocal Local Consumer Review Survey
//   2026 (AI for local recommendations 6% -> 45%, 82% read AI review summaries; also in the research file).
// Left out as unverifiable: any Thumbtack or Angi lead price specific to house cleaning (one vendor's $8-$20 figure could
//   not be confirmed on the page), Webtonic's cleaning stats beyond LocaliQ's row, ZenMaid's "5-10% of revenue" budget
//   advice (page returned 404), any retention or churn benchmark for maid services, cleaning profit margins, the exact
//   LSA job types for house cleaning, any seasonal LSA price swing for cleaning, and how ChatGPT ranks businesses beyond
//   what OpenAI says.
// Example inputs match app/lib/trade-presets.ts for cleaning-services ($200 a clean, 30 calls a week, 50% booked, holiday
// rush 1.8x). The recurring inputs (30% of new customers stay on an every-two-weeks schedule for 12 months at $200 a visit,
// so 26 visits = $5,200 a year) are labeled example assumptions. TableTurnerr facts from OWNER-FACTS.md only; prices only
// via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Lead, price and budget sources (read 2026-12-02)
const HCP_ANGI = (t = "Housecall Pro's 2026 comparison of lead sites") => A("https://www.housecallpro.com/resources/angi-formerly-angies-list-competitors-sites-like-angi/", t);
const HCP_CLEAN = (t = "Housecall Pro's house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const CALLS99 = (t = "99 Calls' house cleaner figures") => A("https://99calls.com/LSA-Cost-Estimator/house-cleaner", t);
const ZM_LSA = (t = "ZenMaid's Local Services Ads guide") => A("https://www.zenmaid.com/magazine/google-local-services-ads-for-cleaning-businesses-2026-guide-with-real-screenshots/", t);
const ZM_NUMBERS = (t = "ZenMaid") => A("https://www.zenmaid.com/magazine/marketing-numbers-you-need/", t);
const LOCALIQ = (t = "LocaliQ's home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);

// Google Local Services (read 2026-12-01/02)
const LSA_CATS = (t = "Google's Local Services category list") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_SCREEN = (t = "Google's screening and verification requirements") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);

// AI search (read 2026-12-01/02)
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Cleaning leads without Angi
  {
    slug: "cleaning-leads-without-angi",
    path: "/guides/cleaning-leads-without-angi",
    title: "Cleaning Leads Without Angi or Thumbtack: Cost per Client",
    description: "How to get house cleaning leads without Angi, HomeAdvisor or Thumbtack: compare LSA, Google Maps, referrals and door hangers by cost per recurring client.",
    h1: "Cleaning leads without Angi or Thumbtack: judge every source by cost per recurring client",
    lede: "You can get house cleaning leads without Angi, HomeAdvisor or Thumbtack from Google Local Services Ads, Google Search ads, your Google Maps listing, referrals from current clients and door hangers on the streets you already clean. Don't compare them on the price of a lead. Compare what you pay for each client who books, and for each one who stays on a schedule, because the recurring client is where a cleaning business makes its money.",
    eyebrow: "Cleaning leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your cleaning leads really cost?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per recurring client = cost per lead ÷ share of leads that book ÷ share of first-time clients who stay on a schedule. A $25 shared lead that books 20% of the time, with 1 in 10 of those staying, costs $1,250 per recurring client. A $50 Local Services lead that books half the time, with 30% staying, costs about $333. Referrals and your own Google Maps listing are usually cheaper still, but they take months to build, so keep one measured paid source running while they grow.</p></div>

<p>If you're looking for cleaning leads without Angi or Thumbtack, you've probably had this week: a request for a "deep clean, 3 bed 2 bath" comes in, you reply in ten minutes, and the customer has already picked whoever quoted $40 less. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every marketing idea (see ${A("/guides/cleaning-business-marketing-ideas", "cleaning business marketing ideas")}). It gives you one fair way to compare every source you pay for.</p>

<h2>What is a new cleaning client worth?</h2>
<p>You can't judge a lead price until you know what the client is worth. ${HCP_CLEAN()} (updated October 2026) puts a standard one-time clean at $140 to $220 and a move-in or move-out clean at $220 to $400, with cleaners at $30 to $80 an hour. Your prices depend on your area and the size of the homes you clean.</p>
<div class="callout"><p><strong>Example numbers (swap in yours):</strong> say a clean is $200. Say 30% of first-time clients go on an every-two-weeks schedule and stay a year: 26 visits × $200 = <strong>$5,200 per recurring client</strong> in revenue. One-time clients bring the $200 and that's it. So every new client brings $200 for the first clean, with a 30% chance it turns into about $5,200 over the year.</p></div>
<p>The number that matters most here is your own: of the recurring clients who started a year ago, how many are still on the schedule? Your booking software can tell you in a few minutes.</p>

<h2>How do you work out cost per recurring client?</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked clean = cost per lead ÷ share of leads that book. Cost per recurring client = cost per booked clean ÷ share of booked clients who stay on a schedule.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $750 a month on a lead site at $25 a lead, so 30 leads. You book 20% of them: 6 first cleans, so <strong>$125 per booked clean</strong>. Those 6 cleans bring 6 × $200 = $1,200. If 1 in 10 go recurring, that's 0.6 recurring clients a month: $750 ÷ 0.6 = <strong>$1,250 per recurring client</strong>.</p></div>
<p>On these example numbers, $125 to book a $200 clean means shared leads roughly pay for the first clean and not much else. If you don't track where clients come from yet, start today: ask every new caller how they found you and note it next to their name.</p>

<h2>Is Thumbtack or Angi worth it for a cleaning business?</h2>
<p>Sometimes, for a new company with an empty calendar. ${HCP_ANGI()} lists HomeAdvisor at $15 to $100+ a lead plus a $300 yearly membership, Angi at $15 to $100+ a lead plus up to $350 a month in subscription fees, and Thumbtack at $10 to $80+ a lead with no monthly fee. It calls these third-party estimates that vary by trade and market, and describes HomeAdvisor and Thumbtack leads as shared with other pros.</p>
<p>That is the problem for cleaning. Someone who sends one request to several cleaners is usually shopping for one clean at the lowest price: a move-out by Friday, a deep clean before guests arrive. Those are real jobs, but they rarely become every-two-weeks clients, and racing to the lowest quote trains you to underprice the work your cleaners actually do.</p>
<p>Where lead sites still make sense: you're new with few reviews, you can reply within five minutes every time, and you use them to fill gaps in the schedule, especially one-time move-out cleans, while you build the sources below.</p>

<h2>Cleaning lead sources compared by cost per recurring client</h2>
<p>Lead costs are from the sources named. Booking and recurring rates are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example: books / stays recurring</th><th>Cost per booked clean</th><th>Cost per recurring client</th></tr></thead>
<tbody>
<tr><td>Angi, HomeAdvisor, Thumbtack (shared)</td><td>$10 to $100+ (Housecall Pro, 2026). Example: $25</td><td>20% / 10%</td><td>$25 ÷ 0.20 = $125</td><td>$125 ÷ 0.10 = $1,250</td></tr>
<tr><td>Google Local Services Ads</td><td>$51.49 average, $36.68 median (${CALLS99("99 Calls, 4 campaigns, Dec 2026")}); about $66 (${ZM_LSA("ZenMaid, 2 accounts")}). Example: $50</td><td>50% / 30%</td><td>$50 ÷ 0.50 = $100</td><td>$100 ÷ 0.30 = $333</td></tr>
<tr><td>Google Search ads</td><td>$46.99 for cleaning and maid services (${LOCALIQ("LocaliQ")})</td><td>40% / 30%</td><td>$46.99 ÷ 0.40 = $117</td><td>$117 ÷ 0.30 = $390</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 ÷ 20 calls = $40</td><td>55% / 35%</td><td>$40 ÷ 0.55 = $73</td><td>$73 ÷ 0.35 = $209</td></tr>
<tr><td>Door hangers on streets you already clean</td><td>Example: $200 of hangers brings 4 calls = $50</td><td>50% / 35%</td><td>$50 ÷ 0.50 = $100</td><td>$100 ÷ 0.35 = $286</td></tr>
<tr><td>Referrals from current clients</td><td>Example: a $25 credit per booked referral</td><td>Paid only when booked / 50%</td><td>$25</td><td>$25 ÷ 0.50 = $50</td></tr>
</tbody>
</table>
<p>Two honest notes. Google Search ads are cheap per lead for cleaning compared with other trades: LocaliQ's $46.99 is about half its home-services median of $90.92, from 3,211 campaigns between April 2024 and March 2025. And the Local Services figures come from small samples (4 campaigns, 2 accounts), so treat them as a starting point, not a price list. Want the division done with your own numbers? Use our ${A("/tools/cost-per-lead-calculator?trade=cleaning-services", "cost per lead calculator, preloaded for cleaning businesses")}.</p>

<h2>Why referrals and Google Maps usually win for cleaners</h2>
<p>A cleaning client lets you into their home every week or two. That's a trust decision, and people make it on a neighbor's word or a page of recent reviews far more than on an ad. Both are sources nobody else is sold.</p>
<ul>
<li><strong>Referrals:</strong> ask happy recurring clients directly, a few weeks into the schedule when they've seen the difference. A credit off their next clean when a friend books is common and easy to run. (A reward for a <em>review</em> is different: Google doesn't allow it.) Our ${A("/guides/contractor-referral-program", "referral program guide")} has the setup.</li>
<li><strong>Your own streets:</strong> if you clean three houses on one street, a short card on the neighbors' doors ("we clean on your street every Tuesday") is cheap, and it fills gaps in a route you're already driving.</li>
<li><strong>Realtors and property managers:</strong> move-out and move-in cleans come in a steady stream if one or two agents or managers trust you. They're one-time jobs, but repeat referrers.</li>
<li><strong>Google Maps:</strong> someone searching "house cleaning near me" sees three businesses in the map pack first. Your category, service area, photos, and especially how many recent Google reviews you have decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-cleaning-businesses", "how to rank higher on Google Maps for cleaning businesses")}.</li>
</ul>

<h2>What about a first-clean discount?</h2>
<p>Many cleaners run "$50 off your first clean" to win new clients. Count that discount as marketing spend, because it is. On the formula above, a $50 discount that books 6 clients a month costs $300, and if 2 of them stay recurring, that's $150 per recurring client before any ad spend. It works when the discount brings people who want a schedule. It fails when it attracts one-time bargain hunters, which is the same problem as shared leads.</p>

<h2>Where should a cleaning business start if it quits lead sites?</h2>
<ol>
<li><strong>Answer every call and message.</strong> If you or your lead cleaner is mid-job with the vacuum running, calls go unanswered. Every source above is wasted if that caller books someone else.</li>
<li><strong>Offer a schedule on every first clean.</strong> Moving the share who stay recurring from 30% to 40% cuts the cost per recurring client of every source by a quarter.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For many cleaners that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-cleaning-businesses", "Local Services Ads guide for cleaning businesses")} covers costs and when they're worth it.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per recurring client from the other sources is clearly lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every clean, missed-call text-back and campaigns to past clients, and review requests alone are {{PRICE:reviews}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a cleaning business get leads without Angi or Thumbtack?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, referrals from current clients, door hangers on streets you already clean, and realtors or property managers for move-out cleans. Compare them by cost per recurring client."],
      ["How do I calculate cost per recurring cleaning client?", "Divide cost per lead by the share of leads that book to get cost per booked clean, then divide that by the share of booked clients who stay on a schedule. Example: $25 a lead, 20% booked and 10% staying is $1,250 per recurring client."],
      ["How much do house cleaning leads cost on Thumbtack or Angi?", "Neither publishes a fixed price. Housecall Pro's 2026 comparison lists Thumbtack at about $10 to $80+ a lead with no monthly fee, and Angi and HomeAdvisor at $15 to $100+ a lead plus fees. Check your own pro dashboard for your area."],
      ["Are Local Services Ads cheaper than Thumbtack for cleaners?", "Often per recurring client, because the customer picked you rather than sending one request to several cleaners. Small agency samples put house cleaning Local Services leads at roughly $37 to $66. Google doesn't publish prices."],
      ["What is the cheapest source of cleaning clients?", "Usually referrals from current clients and your own Google Maps listing, because nobody else gets the lead and trust is already there. They take months to build, so most owners keep one measured paid source running meanwhile."],
      ["Should a cleaning company offer a first-clean discount?", "It can work if it brings people who want a schedule. Count the discount as marketing spend and divide it by the recurring clients it produces. If most takers never book again, it's costing you the same way shared leads do."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for cleaning businesses
  {
    slug: "local-services-ads-for-cleaning-businesses",
    path: "/guides/local-services-ads-for-cleaning-businesses",
    title: "Local Services Ads for Cleaning Businesses: Cost, Worth It?",
    description: "Local Services Ads for house cleaning: what a lead costs, missed-call charges, what Google screens, the Verified badge and when LSA pays for a maid service.",
    h1: "Google Local Services Ads for cleaning businesses: what leads cost and when they're worth it",
    lede: "Google Local Services Ads charge house cleaning businesses per lead (a call, message or booking), not per click. Small agency samples put cleaning leads at about $37 to $66 each; Google publishes no prices. They pay off when someone answers while you're mid-clean, your Google reviews hold up against nearby cleaners, and your cost per recurring client comes in under what that client is worth.",
    eyebrow: "Cleaning ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your cleaning business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> "House cleaning services" is a Local Services category, with carpet and window cleaning as separate ones. You pay for valid leads, including missed calls over 20 seconds during your business hours, which hurts when you're the one holding the vacuum. Cleaning leads ran a $36.68 median and $51.49 average in one agency's December 2026 data, and about $66 in another's. Google replaced Google Guaranteed with one Google Verified badge in October 2025. House cleaning is in the first phase of the move into Google Ads (from August 2026, for select advertisers), which ends manual lead disputes, so set job types, area and hours carefully.</p></div>

<p>This is the cleaning version. For the full sign-up steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge cleaning businesses?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds. Business hours are the ones set on your Google Business Profile.</li>
<li><strong>Repeat contacts are free for 15 days</strong> from the same phone number or email.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls, but not always.</li>
</ul>
<p>That missed-call rule is the one that bites cleaners. Many owners still clean themselves, and the phone rings while you're scrubbing a shower with gloves on. The caller waits 25 seconds, hangs up, and you've paid for a lead you never spoke to. ${LSA_RANKING("Google's ranking page")} says responsiveness also affects where you show. If 5 of your 30 leads a month are missed calls you never win back, at $50 each that's $250 a month spent on nothing.</p>

<h2>What does a house cleaning Local Services lead cost?</h2>
<p>Google doesn't publish prices. These are the cleaning figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>House cleaning cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${CALLS99("99 Calls")}</td><td>$51.49 average, $36.68 median, $30.58 to $75.84 typical range</td><td>4 client campaigns, last 3 months, data as of December 2026</td></tr>
<tr><td>${ZM_LSA("ZenMaid")}</td><td>About $66 across two accounts; "around $60 to 70" for most cleaning companies</td><td>Cleaning software company's guide, updated October 2025</td></tr>
<tr><td>For comparison: Google Search ads, cleaning and maid services (${LOCALIQ("LocaliQ")})</td><td>$46.99</td><td>3,211 campaigns, April 2024 to March 2025; not Local Services Ads</td></tr>
</tbody>
</table>
<p>Notice that for cleaning, Search ads can come in at a similar price per lead to Local Services Ads. Local Services still has the edge for many cleaners because the badge and reviews sit right on the ad, and trust is what a client is buying when they let you into their home.</p>

<h2>Is it worth it? Do the math per recurring client</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked clean = spend ÷ cleans booked. Cost per recurring client = spend ÷ clients who stay on a schedule.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,500 in a month at $50 a lead: 30 leads. Four are spam, out of your area or people asking about a job (Google may credit some of those). Of the other 26 you book half: 13 first cleans, so $1,500 ÷ 13 = <strong>$115 per booked clean</strong>, bringing in 13 × $200 = $2,600. If 30% stay on an every-two-weeks schedule, that's about 4 recurring clients: $1,500 ÷ 4 = <strong>$375 per recurring client</strong>, against $5,200 a year each (26 visits × $200).</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked clean × your booking rate. If you'll pay up to $100 to book a first clean and you book half your leads, your ceiling is $50 a lead.</p></div>
<p>To compare Local Services Ads with lead sites, referrals and door hangers on the same math, see ${A("/guides/cleaning-leads-without-angi", "cleaning leads without Angi or Thumbtack")}.</p>

<h2>What does Google check before a cleaning company can run Local Services Ads?</h2>
<p>${LSA_SCREEN()}, as we read it in December 2026, lists these for US house cleaning, each marked "for select users": an owner background check, business and business representative checks, general liability insurance, and business and owner license checks at state level. Unlike plumbers or electricians, it doesn't list background checks for each cleaner in this category.</p>
<p>Clients care about this even where Google doesn't require it. If you do background-check your cleaners and carry insurance and bonding, say so plainly on your Google profile and website. It answers the question most new clients are too polite to ask.</p>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>Plenty of cleaning guides still talk about "Google Guaranteed". ${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed and Google Screened, with one Google Verified badge. ${SERT()} reported the switch took effect October 20, 2025. ${LSA_VERIFIED()} adds that advertisers who already met the checks got the new badge automatically, that the money-back guarantee ended for services booked from December 7, 2025, and that ranking isn't affected by the change.</p>
<p>If your website, booking page or business cards still say "Google Guaranteed", update them. A client who looks it up will find the guarantee no longer exists.</p>

<h2>Do reviews matter for cleaning Local Services Ads?</h2>
<p>Yes, a lot. ${LSA_REVIEWS()} says your reviews come from your Google Business Profile and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} lists rating, review count, response time and photos next to your bid.</p>
<p>Cleaning has an advantage here: recurring clients see you every week or two, so you get many chances to ask. The best moment is right after a clean they're happy with, by text, with your direct Google review link. For a comparable case, Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers with the review requests we set up. The playbook for cleaners is in ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "how to get more Google reviews for cleaning businesses")}.</p>

<h2>Can you dispute bad cleaning leads?</h2>
<p>Less than you used to. Google reviews charged leads and may credit invalid ones automatically. But ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads, and ${LSA_MIGRATION()} names house cleaning in the first phase of select US advertisers moving Local Services Ads into Google Ads from August 2026. After the move, manual lead disputes are no longer supported.</p>
<p>What that means for cleaners:</p>
<ul>
<li><strong>Job types:</strong> switch off anything you don't do or don't want at the going lead price. If you don't take one-time move-outs in the summer rush, turn them off then.</li>
<li><strong>Service area:</strong> list the towns your cleaners actually drive to. A lead 45 minutes away that breaks your route is still a lead you paid for.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, let message leads come in so people can still book an evening or weekend request.</li>
<li><strong>Mark every lead</strong> in your booking software: did it book, and did it go recurring?</li>
</ul>
<p>Plenty of cleaning requests come in on evenings and weekends, when people are home, look around and decide to hire help. See ${A("/guides/after-hours-calls-for-cleaning-businesses", "after-hours calls for cleaning businesses")} for how to handle them.</p>

<h2>When are Local Services Ads worth it for a cleaning business, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even mid-clean</td><td>Most calls go to voicemail while you're on jobs</td></tr>
<tr><td>Your Google rating and review count are close to the cleaners near you</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>You offer a schedule on every first clean and track who stays</td><td>You can't tell which clients came from the ads</td></tr>
<tr><td>You have room on the calendar for new recurring clients</td><td>You're fully booked through the holiday rush</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our other packages work on what these ads rank on: Google review requests and missed-call text-back in every package, a managed Google Business Profile from the Starter package, and ${A("/marketing/cleaning-services/ai-answering-service", "AI answering for cleaning businesses")} that picks up when you're mid-clean, which is {{PRICE:ai}}. Want to see how your reviews and profile compare with the cleaners you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["How much do Local Services Ads cost for house cleaning?", "Google doesn't publish prices. One agency's December 2026 data showed a $36.68 median and $51.49 average per house cleaning lead across 4 campaigns, and ZenMaid reported about $66 across two accounts. Your area and season will move it."],
      ["Is house cleaning a Local Services Ads category?", "Yes. Google lists House cleaning services as a category, with Carpet cleaning services and Window cleaning services as separate categories."],
      ["Do cleaners pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. Missed calls can also hurt how responsive Google thinks you are."],
      ["Does Google require background checks for cleaning companies?", "Google's requirements page lists an owner background check, business checks, general liability insurance and state-level business and owner license checks for US house cleaning, each for select users. It doesn't list background checks for each cleaner in this category."],
      ["Is Google Guaranteed still available for cleaning businesses?", "No. Google replaced Google Guaranteed and its other Local Services badges with one Google Verified badge in October 2025, and the money-back guarantee ended for services booked from December 7, 2025."],
      ["Can I still dispute bad Local Services leads?", "Google may credit invalid leads automatically, but it no longer credits job type or area not serviced. House cleaning moved into Google Ads in the first phase from August 2026, after which manual disputes aren't supported."],
    ],
  },

  // ---------------------------------------------------------------- 3. Cleaning marketing budget
  {
    slug: "cleaning-marketing-budget",
    path: "/guides/cleaning-marketing-budget",
    title: "Cleaning Business Marketing Budget: How Much to Spend",
    description: "How much a cleaning business should spend on marketing: work back from the recurring clients you need, including cancellations, to leads and a channel budget.",
    h1: "How much should a cleaning business spend on marketing?",
    lede: "Build your cleaning marketing budget from the recurring clients you need, not a percentage. New recurring clients you want plus the ones you'll lose to cancellations = clients needed; ÷ the share of first cleans that go recurring = first cleans; ÷ your booking rate = leads; × cost per lead for each channel = budget. Here's that worked through for a $600,000 cleaning company.",
    eyebrow: "Cleaning budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a cleaning marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> in the example below, a cleaning company with 100 recurring clients that wants 40 more, and loses 3 a month, needs 76 new recurring clients a year. That's about 253 first cleans and 507 leads, and a channel mix that costs about $24,000, or 4% of revenue. Cutting cancellations from 3 a month to 2 saves about 60 leads, roughly $3,200 a year. Check the result against ZenMaid's rule of thumb: spend 15 to 30% of a client's lifetime value to win them.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money will turn into clients who stay. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the cleaning version, built from the client up.</p>

<h2>What should a cleaning business spend on marketing per client?</h2>
<p>${ZM_NUMBERS()}, which makes scheduling software for maid services, suggests spending 15 to 30% of a customer's lifetime value on marketing to win and keep them (page updated May 2025, from a talk first given in 2020). It's one software company's rule of thumb, not a survey, but it's the right way to think about cleaning because the value is in the schedule, not the first clean.</p>
<div class="callout"><p><strong>Example:</strong> a recurring client at $200 every two weeks for a year is 26 × $200 = $5,200. At 15%, you could spend $780 to win one. At 30%, $1,560. A one-time $200 clean, on the same rule, is worth $30 to $60 of marketing.</p></div>
<p>That gap is why the budget has to be built around recurring clients. Spend like every lead is a $5,200 client and one-time cleans will eat the budget.</p>
<p>What a percentage of revenue means in dollars, if you want a sanity check:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>3%</th><th>5%</th><th>8%</th></tr></thead>
<tbody>
<tr><td>$300,000</td><td>$9,000 ($750/mo)</td><td>$15,000 ($1,250/mo)</td><td>$24,000 ($2,000/mo)</td></tr>
<tr><td>$600,000</td><td>$18,000 ($1,500/mo)</td><td>$30,000 ($2,500/mo)</td><td>$48,000 ($4,000/mo)</td></tr>
<tr><td>$1,200,000</td><td>$36,000 ($3,000/mo)</td><td>$60,000 ($5,000/mo)</td><td>$96,000 ($8,000/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a cleaning company?</h2>
<p>Count everything you pay to get someone to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, Facebook or Nextdoor) and any management fees.</li>
<li>Lead-site fees and memberships.</li>
<li>Website, online booking, and the tools that answer, text and follow up.</li>
<li>Door hangers, car magnets and printed cards.</li>
<li><strong>First-clean discounts and referral credits.</strong> Cleaners often forget these. "$50 off your first clean" given to 10 new clients a month is $500 a month of marketing.</li>
</ul>
<p>Whatever you decide counts, decide it once and keep it the same every year so you can compare.</p>

<h2>How to build a cleaning marketing budget from your goal</h2>
<p>Six numbers, all from your own booking software:</p>
<ol>
<li><strong>New recurring clients you want</strong> this year.</li>
<li><strong>Cancellations:</strong> how many recurring clients you lose in a typical month (moves, budgets, switching cleaners).</li>
<li><strong>Share of first cleans that go recurring.</strong></li>
<li><strong>Booking rate:</strong> share of leads that book a first clean.</li>
<li><strong>Share of leads from referrals and past clients</strong> (nearly free).</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or the published figures below.</li>
</ol>
<p>Prices for context: ${HCP_CLEAN()} puts a standard one-time clean at $140 to $220. Use your own average.</p>

<h2>Worked example: a $600,000 cleaning company</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours. The business has 100 recurring clients at $5,200 a year ($520,000) plus $80,000 of one-time, deep and move-out cleans: $600,000.</p>
<div class="callout"><p><strong>Recurring clients needed:</strong> 40 new + 3 cancellations a month × 12 = 36 to replace. Total <strong>76</strong>.</p>
<p><strong>First cleans needed:</strong> 76 ÷ 30% that go recurring = <strong>about 253</strong>.</p>
<p><strong>Leads needed:</strong> 253 ÷ 50% booking rate = <strong>about 507</strong>.</p>
<p><strong>Nearly free leads:</strong> say 25% come from referrals and past clients = 127. That leaves <strong>380 leads</strong> to buy or earn.</p></div>
<p>Spread those 380 across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed monthly cost)</td><td>160</td><td>$60 ($800/mo)</td><td>$9,600</td></tr>
<tr><td>Google Local Services Ads</td><td>120</td><td>$50 (agency figures: $36.68 median, $51.49 average, about $66)</td><td>$6,000</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$47 (${LOCALIQ("LocaliQ")} cleaning and maid average, $46.99)</td><td>$2,820</td></tr>
<tr><td>Door hangers on streets you already clean</td><td>40</td><td>$50</td><td>$2,000</td></tr>
<tr><td>Follow-up, texting and booking tools</td><td>(makes the rest book)</td><td>n/a</td><td>$3,600</td></tr>
<tr><td><strong>Total</strong></td><td><strong>380</strong></td><td></td><td><strong>$24,020 (4% of $600,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per client:</strong> about a quarter of the 76 new recurring clients (19) came from referrals, so the other 57 cost $24,020 ÷ 57 = <strong>about $421 per recurring client</strong>. That's well under ZenMaid's 15% line of $780, so this mix has room to grow. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>The mix matters as much as the total. Shared lead sites are left out of this example on purpose: at the rates in our ${A("/guides/cleaning-leads-without-angi", "comparison of cleaning lead sources")}, they cost about $1,250 per recurring client, nearly three times this mix. If you're weighing whether the Local Services line should be bigger, the numbers to check are in our ${A("/guides/local-services-ads-for-cleaning-businesses", "Local Services Ads guide for cleaning businesses")}. Start a new channel with one test month, mark every lead it brings, and only then move money into it.</p>

<h2>Why cancellations matter more than budget</h2>
<p>In the example, almost half the recurring clients the budget has to win (36 of 76) only replace ones who left. Same example, one change: lose 2 clients a month instead of 3.</p>
<ul>
<li>Recurring clients needed: 40 + 24 = 64 (down from 76).</li>
<li>First cleans needed: 64 ÷ 0.30 = about 213 (down from 253).</li>
<li>Leads needed: 213 ÷ 0.50 = about 427; minus 25% from referrals (107) = 320 to buy or earn, <strong>60 fewer</strong>.</li>
<li>At the blended channel cost above ($20,420 ÷ 380 leads = about $54 a lead), that's <strong>about $3,200 a year</strong> you don't have to spend.</li>
</ul>
<p>Most cancellations aren't about price. They're a missed clean nobody called about, a new cleaner who didn't know the house, or a client who stopped hearing from you. A text after each visit, a quick call when the regular cleaner changes, and a review request that shows you care about the result keep people on the schedule.</p>

<h2>How should a cleaning budget change through the year?</h2>
<p>Split the budget into two parts:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it before the holiday rush, when people book cleans before guests arrive, and ahead of the move-out rush, when leases end. Lower it when your cleaners are fully booked.</li>
</ul>
<p>The holiday rush is also your best chance to turn one-time cleans into a schedule: offer every holiday client a recurring slot in January. More in the ${A("/guides/cleaning-business-holiday-rush-playbook", "cleaning business holiday rush playbook")}.</p>

<h2>Signs your cleaning budget is wrong</h2>
<ul>
<li><strong>Too low:</strong> cleaners have gaps in their week, you can't name where last month's new clients came from, or one source brings almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, quotes sit with no follow-up, or new clients keep coming while your recurring count stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to shared leads that book one-time cleans, while your Google reviews and past-client list sit untouched.</li>
</ul>
<p>Track every lead's source from the first call (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}); without it none of this math works.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}. Between them they cover the always-on side: Google profile, reviews, website, follow-up and answering. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a cleaning business spend on marketing?", "Build it from the recurring clients you need: new ones you want plus the ones you'll lose to cancellations, then work back to first cleans, leads and cost per lead by channel. ZenMaid suggests spending 15 to 30% of a client's lifetime value to win them."],
      ["What is a recurring cleaning client worth?", "Multiply visit price by visits a year. Example: $200 every two weeks for a year is 26 × $200 = $5,200 in revenue. Use your own prices and how long your clients actually stay."],
      ["How many leads does a cleaning company need?", "Divide recurring clients needed by the share of first cleans that go recurring, then by your booking rate. Example: 76 recurring clients at 30% recurring and 50% booked is about 507 leads."],
      ["Do first-clean discounts count as marketing spend?", "Yes. A discount is money you give up to win a client, just like an ad. Count it in your budget and divide it by the recurring clients it brings, not by the cleans booked."],
      ["Should a cleaning business spend more before the holidays?", "Usually on flexible ad spend, yes, if you have room on the calendar. Keep reviews, your Google profile and follow-up running all year, and use the holiday rush to offer one-time clients a recurring slot."],
      ["Is it better to raise my budget or cut cancellations?", "Usually cut cancellations first. In a $600,000 example, losing 2 recurring clients a month instead of 3 meant 60 fewer leads to buy, about $3,200 a year at that channel mix."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend cleaning company
  {
    slug: "chatgpt-recommend-cleaning-company",
    path: "/guides/chatgpt-recommend-cleaning-company",
    title: "Does ChatGPT Recommend Your Cleaning Company? How to Check",
    description: "Find out if ChatGPT names your cleaning company: how AI assistants pick local cleaners, a 5-prompt self-test you can run today, and what to fix first.",
    h1: "Does ChatGPT recommend your cleaning company? How AI picks cleaners, and a 5-prompt test",
    lede: "Ask ChatGPT for a house cleaner in your town and it will usually name a handful of companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the cleaners it names tend to have strong recent reviews, the same details everywhere, clear pages for each type of clean and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for cleaners",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your cleaning company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> people are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the basics that also win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each type of clean you sell, and other sites that mention you.</p></div>

<p>This page is about one channel: AI assistants. For the full list of ways to win cleaning clients, see ${A("/guides/cleaning-business-marketing-ideas", "cleaning business marketing ideas")}.</p>

<h2>How does ChatGPT pick a cleaning company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search sometimes partners with other search providers, sending them a rewritten version of the question.</li>
<li>It may use an approximate location from the user's IP address to give local results, and trusted third-party providers to supply local information.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible to show in Search, and lists keeping your Business Profile up to date as a best practice.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off, so it doesn't know who you are) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best house cleaning services in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"I need a move-out cleaning in [town] before Friday. Who can do it?"</strong> The deadline version. A company whose pages clearly offer move-out cleans and say how soon it can book gives the AI something to quote.</li>
<li><strong>"Which cleaning companies in [town] are insured and background-check their cleaners?"</strong> The trust question a lot of clients actually ask.</li>
<li><strong>"Is [your company] a good cleaning company? What do reviews say?"</strong> Checks whether the AI knows you, and whether its review summary is fair.</li>
<li><strong>"Compare [your company] and [the cleaner you lose to most] for cleaning every two weeks."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong towns, "residential only" when you also do offices</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about a missed clean</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best cleaners" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a cleaning business?</h2>
<div class="callout"><p><strong>Example numbers (swap in yours):</strong> start asking every new caller "how did you find us?" Say 4 calls a month start with an AI answer. Half book a $200 first clean: 2 × $200 = $400. If 30% of first-time clients stay on an every-two-weeks schedule for a year (26 × $200 = $5,200), on average 0.6 of those 2 clients stay, adding 0.6 × $5,200 = <strong>$3,120 of yearly revenue</strong> from one month of AI-referred calls. If a competitor is named in your place, that's what goes to them.</p></div>

<h2>Why isn't ChatGPT recommending my cleaning company?</h2>
<p>Match what you saw in the test to the likely cause:</p>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add a page for each type of clean</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or towns across listings</td><td>Make Google, Bing, Apple Maps, Yelp, Facebook and Nextdoor match exactly</td></tr>
<tr><td>Described vaguely ("offers cleaning services")</td><td>Website doesn't say what you clean, where</td><td>Pages for recurring cleaning, deep cleaning, move-in/move-out, and offices or rentals if you do them, with your towns</td></tr>
<tr><td>Competitor named from a "best cleaners in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where people look: chamber of commerce, local directories, realtor and property manager vendor lists, community sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every happy client for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers, or prices and services are only in images</td><td>Allow Googlebot and OAI-SearchBot; put services, towns and starting prices in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, real photos of your team and finished rooms, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-cleaning-businesses", "Google Business Profile for cleaning businesses")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those summaries are built from your reviews, so recent ones that mention the job ("move-out clean in Westside, landlord gave our full deposit back") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "how to get more Google reviews for cleaning businesses")}.</li>
<li><strong>Clear pages.</strong> A client's question answered in plain words, on a page with your name and town. If your site can't do this, see ${A("/guides/cleaning-business-website-cost", "what a cleaning business website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Local business associations, a realtor's recommended-vendor page, a community sponsorship that gets written up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business.</p>

<h2>What do people ask AI about house cleaning?</h2>
<p>People don't only ask "who's the best cleaner". They ask the questions that come before the booking, and the AI answers with whatever pages explain it best, sometimes with a company's name attached. Each of these is worth a plain-words answer on your site, written for your town:</p>
<ul>
<li>How much does house cleaning cost in [town]? (Give a real starting price and what changes it: size, condition, how often.)</li>
<li>What's the difference between a standard clean and a deep clean?</li>
<li>What's included in a move-out cleaning, and will it help me get my deposit back?</li>
<li>Do I need to be home, and how do you handle keys or door codes?</li>
<li>Are your cleaners employees, insured and background-checked?</li>
<li>Do you bring your own supplies, and can you use products that are safe for pets and kids?</li>
</ul>
<p>The trust questions work in your favor. A local company with years of reviews, a clear answer on insurance and the same team every visit is exactly what a cautious client is looking for.</p>

<h2>What happens after the AI names you?</h2>
<p>The client still has to reach you. AI answers often include a link, phone number or map listing for each company named. If that call goes to voicemail while you're mid-clean, or an evening request sits until morning, they tap the next name. Being recommended only pays if someone answers or texts back within minutes; our ${A("/guides/best-ai-answering-service-for-cleaning-businesses", "comparison of AI answering services for cleaning businesses")} covers the options.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on; it costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local cleaning companies?", "Yes, when it searches the web it often names a few local cleaners. OpenAI says ChatGPT search works with other search providers, can use an approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my cleaning company?", "Open ChatGPT in a private window with web search on and ask who the best house cleaners in your town are, who can do a move-out clean by Friday, which cleaners are insured and background-checked, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my cleaning business?", "Usually because there's little about you online for it to find: few recent reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for cleaners?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent, detailed reviews that mention the type of clean and the town give AI tools better material."],
      ["Is AI search optimization different from SEO for a cleaning company?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is answering clients' questions directly on your pages."],
    ],
  },
];
