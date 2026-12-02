// Pest control "blueprint" guides, batch B: lead sources, Local Services Ads, budget and AI search (added 2026-12-02).
// Copied from the roofing families in roofing-b.mjs (leads without Angi, Local Services Ads, marketing budget) and
// roofing-d.mjs (ChatGPT), rewritten for pest control: the first visit is small (about $250 in our example), the money is
// the recurring plan a new customer may stay on for years, the busy spell is spring swarm season running into summer
// stinging-insect calls, and shared lead sites mostly bring one-time, price-shopped jobs. So every page measures cost per
// booked job AND cost per plan customer, not cost per lead. Existing pages are linked, not repeated:
// pest-control-marketing-ideas (channel ideas ranked), angi-vs-thumbtack-vs-homeadvisor (how lead sites bill),
// local-services-ads-for-contractors (setup), google-local-services-ads-cost-per-lead (all trades),
// how-much-should-contractors-spend-on-marketing (general benchmarks), blog/how-to-get-recommended-by-chatgpt (any business),
// plus this trade's sibling blueprint guides in pest-control-a.mjs and pest-control-c.mjs.
//
// Queries targeted and intent:
// 1. pest-control-leads-without-angi: pest control leads without Angi, pest control leads without HomeAdvisor, is Angi
//    worth it for pest control, Thumbtack pest control leads, how much do pest control leads cost, best pest control lead
//    sources. Intent: an owner paying for shared leads wants cheaper sources and a fair way to compare them. Angle: cost
//    per plan customer.
// 2. local-services-ads-for-pest-control-companies: pest control local services ads, LSA cost per lead pest control,
//    google verified pest control, google guaranteed exterminator, is LSA worth it for pest control. Intent: an owner
//    deciding whether to start or keep Local Services Ads. Angle: pest control math against plan value, missed calls
//    from techs in crawlspaces, the 2026 move into Google Ads (pest control is in the first phase).
// 3. pest-control-marketing-budget: pest control marketing budget, how much should a pest control company spend on
//    marketing, pest control marketing percentage of revenue. Intent: an owner wants a number and a way to check it.
//    Angle: build it from the plan customers you need, including replacing cancellations.
// 4. chatgpt-recommend-pest-control-company: does ChatGPT recommend my pest control company, AI search for pest control,
//    AEO for exterminators. Intent: an owner heard homeowners ask ChatGPT who to call about mice or wasps and wants to
//    know if they show up and what to fix. Angle: a 5-prompt self-test with pest control prompts.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Housecall Pro, "Angi competitors / sites like Angi" (posted May 5, 2026, updated Oct 6, 2026): HomeAdvisor $15-$100+
//   per lead plus $300/year membership; Angi $0-$350/month subscription plus $15-$100+ per lead; Thumbtack no monthly
//   fee, $10-$80+ per lead; "the same customer request is sent to multiple pros"; Housecall Pro calls them third-party
//   estimates that vary by trade and market.
// - Cube Creative (pest control marketing agency), "Pest control cost per lead 2026" (Jan 14, 2026): Blue Grid Media 2026
//   dataset, pest control LSA leads $22-$65, $38 median, 600 accounts. Cube Creative's own regional all-channel CPL
//   estimates were NOT used (the page says they are its estimates, not a published benchmark).
// - Cube Creative, "budget 5 percent floor" (May 7, 2026): 2025 NPMA/PCO Bookkeepers Pest Control Industry Cost Study,
//   industry average 6.6% of revenue; Scorpion 2026 State of Pest Control Marketing Report, 5% recommended target.
// - FieldRoutes pest control marketing budget post (Oct 24, 2024): suggests 7% to 10% of revenue (its own guidance).
// - LocaliQ home-services search benchmarks: no pest control row; home-services median CPL $90.92 (3,211 campaigns,
//   April 1, 2024 to March 21, 2025). Used only as the home-services median, labeled as such.
// - Read for sibling batches and reused with the same links and wording: Housecall Pro 2026 pest control price guide
//   (read 2026-12-01: one-time $100-$300, monthly plan visits $40-$80, termite $500-$3,000+); Google LSA category list
//   ("Pest control services") and Google's migration notice (pest control in the first phase from August 2026), read
//   2026-12-01 for guidesTr16; Google Local Services help pages on charging (7195435), ranking (7527305), reviews (7496631),
//   credits (15100654), Verified badge (16498018), Google's Aug 20, 2025 post and Search Engine Roundtable (Oct 20, 2025
//   switch), read 2026-12-02 for roofing-b; PestWorld/NPMA termite swarm season page (late February/early March through
//   June), read 2026-12-02 for pest-control-a; OpenAI "ChatGPT search" help page, Google Search Central "AI features and
//   your website", BrightLocal Local Consumer Review Survey 2026 (AI recommendations 6% -> 45%, 82% read AI review
//   summaries), Lilach Bullock AI Overviews study (88% of local-service searches), read 2026-12-01/02 for roofing-d.
// Left out as unverifiable: any pest-control-specific Google Search ads CPL (LocaliQ has no pest row; Webtonic labels the
// $90.92 home-services median as pest control, so it was not used that way), Coalmarch 2026 benchmark CPLs (two secondary
// sources disagree; primary report not reachable), Webtonic's 74% recurring-revenue share and 70-90% retention figures
// (no primary source), Angi/Thumbtack prices specific to pest control, the exact list of pest control job types inside
// LSA, any seasonal LSA price spike for pest control, RESPA or state rules on realtor referral payments (owners told to
// ask their attorney), and any claim about how ChatGPT ranks businesses beyond what OpenAI says.
// Example inputs match app/lib/trade-presets.ts for pest-control ($250 first visit, 40 calls a week, 50% booked, spring
// swarm season 2x). The plan inputs (40% of new customers go on a plan, $125 a quarterly visit, 2 years, so $1,000 a plan)
// match pest-control-a.mjs and are labeled example assumptions. TableTurnerr facts from OWNER-FACTS.md only; prices only
// via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Lead and cost sources (read 2026-12-02 unless noted)
const HCP_ANGI = (t = "Housecall Pro's 2026 comparison of lead sites") => A("https://www.housecallpro.com/resources/angi-formerly-angies-list-competitors-sites-like-angi/", t);
const HCP_PEST = (t = "Housecall Pro's 2026 pest control price guide") => A("https://www.housecallpro.com/resources/pest-control-prices/", t);
const CUBE_CPL = (t = "Blue Grid Media's 2026 figures, as reported by the pest control agency Cube Creative") => A("https://cubecreative.design/blog/pest-control-marketing/cost-per-lead-2026", t);
const CUBE_BUDGET = (t = "Cube Creative, a pest control marketing agency") => A("https://cubecreative.design/blog/pest-control-marketing/budget-5-percent-floor", t);
const FIELDROUTES = (t = "FieldRoutes") => A("https://fieldroutes.com/blog/pest-control-marketing-budget", t);
const LOCALIQ = (t = "LocaliQ's home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const PESTWORLD = (t = "PestWorld, the National Pest Management Association's site") => A("https://www.pestworld.org/news-hub/pest-articles/termite-season-starts-off-with-swarms/", t);

// Google Local Services (read 2026-12-01/02)
const LSA_CATS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);

// AI search (read 2026-12-01/02)
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to other software such as ServiceTitan through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Pest control leads without Angi
  {
    slug: "pest-control-leads-without-angi",
    path: "/guides/pest-control-leads-without-angi",
    title: "Pest Control Leads Without Angi: Cost per Plan Customer",
    description: "How to get pest control leads without Angi, HomeAdvisor or Thumbtack: compare LSA, Google Maps, referrals and door hangers by cost per plan customer.",
    h1: "Pest control leads without Angi or HomeAdvisor: judge every source by cost per plan customer",
    lede: "You can get pest control leads without Angi, HomeAdvisor or Thumbtack from Google Local Services Ads, your Google Maps listing, referrals, door hangers around your routes and texts to past customers. Don't compare them on the price of a lead. Compare what you pay for each customer who books, and for each one who stays on a plan, because the plan is where a pest control company makes its money.",
    eyebrow: "Pest control leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your pest control leads really cost?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per plan customer = cost per lead ÷ share of leads that book ÷ share of booked customers who go on a plan. A $40 shared lead that books 20% of the time, with 1 in 5 of those taking a plan, costs $1,000 per plan customer. A $38 Local Services lead (the median in one 2026 dataset) that books 50% of the time, with 40% taking a plan, costs $190. Your own customers, their neighbors and your Google Maps listing are usually cheaper still, but they take months to build, so keep one measured paid source running while they grow.</p></div>

<p>If you're searching for pest control leads without Angi, you've probably had this week: a lead for a wasp nest comes in, you call back in ten minutes, and the homeowner has already booked someone $30 cheaper. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or rank every marketing idea (see ${A("/guides/pest-control-marketing-ideas", "pest control marketing ideas ranked by cost per plan customer")}). It gives you one way to compare every lead source you're paying for.</p>

<h2>What is a new pest control customer worth?</h2>
<p>You can't judge a lead price until you know what the customer is worth. ${HCP_PEST()} puts a one-time service at $100 to $300 and monthly plan visits at $40 to $80 each, with termite treatment from $500 to $3,000 or more. It lists quarterly plans lower, at $120 to $300 a year, so the $125-a-visit quarterly plan in the example below is on the high side. Prices vary by region and pest, so use your own.</p>
<div class="callout"><p><strong>Example numbers (swap in yours):</strong> say the first visit is $250. Say 40% of new customers go on a quarterly plan at $125 a visit and stay 2 years: $125 × 4 × 2 = <strong>$1,000 per plan customer</strong>. So an average new customer is worth $250 + (0.40 × $1,000) = <strong>$650</strong> in revenue, before your costs.</p></div>
<p>Your own retention is the number that matters most here. Pull it from your software: of the plan customers who started two years ago, how many are still active?</p>

<h2>How do you work out cost per plan customer?</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book. Cost per plan customer = cost per booked job ÷ share of booked customers who go on a plan.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,200 a month on a lead site at $40 a lead, so 30 leads. You book 20% of them: 6 jobs, so <strong>$200 per booked job</strong>. Those 6 jobs bring 6 × $250 = $1,500 in first visits. If 1 in 5 go on a plan, that's 1.2 plan customers a month, or <strong>$1,000 per plan customer</strong>, the full two-year value of the plan in this example.</p></div>
<p>Most owners who track this find that shared leads pay for the first visit and little else. If you don't track where customers come from yet, start today: ask every caller how they found you and note it next to their name.</p>

<h2>Is Angi, HomeAdvisor or Thumbtack worth it for pest control?</h2>
<p>Sometimes, for a brand-new company with an empty route. ${HCP_ANGI()} lists HomeAdvisor at $15 to $100+ a lead plus a $300 yearly membership, Angi at $15 to $100+ a lead plus up to $350 a month in subscription fees, and Thumbtack at $10 to $80+ a lead with no monthly fee. It calls these third-party estimates that vary by trade and market, and notes that the same customer request is sent to multiple pros.</p>
<p>That last part is the problem for pest control. A homeowner who sends one request to several exterminators is shopping on price for one treatment. Those jobs rarely turn into plans, and the race to the lowest first-visit price pulls you into cut-price first-service offers that attract people who cancel after one visit.</p>
<p>Where lead sites still make sense: you're new with few reviews, you can call back within five minutes every time, and you treat it as a bridge while you build the sources below.</p>

<h2>Pest control lead sources compared by cost per plan customer</h2>
<p>Lead costs are from the sources named. Booking and plan rates are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example: books / goes on a plan</th><th>Cost per booked job</th><th>Cost per plan customer</th></tr></thead>
<tbody>
<tr><td>Angi, HomeAdvisor, Thumbtack (shared)</td><td>$10 to $100+ (Housecall Pro, 2026). Example: $40</td><td>20% / 20%</td><td>$40 ÷ 0.20 = $200</td><td>$200 ÷ 0.20 = $1,000</td></tr>
<tr><td>Google Local Services Ads</td><td>$22 to $65, $38 median (${CUBE_CPL("Blue Grid Media, 2026, via Cube Creative")})</td><td>50% / 40%</td><td>$38 ÷ 0.50 = $76</td><td>$76 ÷ 0.40 = $190</td></tr>
<tr><td>Google Search ads</td><td>Pest control not broken out. Home-services median $90.92 (${LOCALIQ("LocaliQ")})</td><td>45% / 40%</td><td>$90.92 ÷ 0.45 = $202</td><td>$202 ÷ 0.40 = $505</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $1,000 ÷ 25 calls = $40</td><td>55% / 40%</td><td>$40 ÷ 0.55 = $72.73</td><td>$72.73 ÷ 0.40 = $182</td></tr>
<tr><td>Door hangers around current routes</td><td>Example: $250 of hangers brings 5 calls = $50</td><td>60% / 40%</td><td>$50 ÷ 0.60 = $83.33</td><td>$83.33 ÷ 0.40 = $208</td></tr>
<tr><td>Referrals from customers and neighbors</td><td>Example: a $25 thank-you per booked job</td><td>Paid only when booked / 50%</td><td>$25</td><td>$25 ÷ 0.50 = $50</td></tr>
</tbody>
</table>
<p>Two honest notes. Local Services Ads prices in your town can sit well outside that dataset, and Google publishes no prices. And door hangers only work near houses you already treat, where the neighbors have the same ants, the same roof rats and the same wasps under the eaves.</p>
<p>Want this side by side with your own numbers? Our ${A("/tools/cost-per-lead-calculator?trade=pest-control", "cost per lead calculator, preloaded for pest control")} does the division for you.</p>

<h2>Why your own customers and Google Maps usually win</h2>
<p>Pest control has an advantage most trades don't: you're at the same houses every quarter, on the same streets, often with the same pest problem next door. The cheapest leads come from that:</p>
<ul>
<li><strong>Offer a plan on every one-time job.</strong> The customer already paid you once. Put the plan offer on the invoice and have the tech explain what happens next season.</li>
<li><strong>Neighbors.</strong> A door hanger or a short note on the houses beside each treatment ("we treat your neighbor's home for ants on Tuesdays") costs very little.</li>
<li><strong>Realtors and property managers.</strong> Home sales bring termite inspections, and property managers bring recurring work across many units. Earn the referral with fast, clear reports. Before you pay anyone a referral fee tied to a home sale, ask your attorney.</li>
<li><strong>Google Maps.</strong> Someone with a mouse in the kitchen searches "exterminator near me" and calls from the map. Your categories, service area, photos and especially how many recent Google reviews you have decide who shows. See ${A("/guides/how-to-rank-higher-on-google-maps-for-pest-control", "how to rank higher on Google Maps for pest control")}.</li>
</ul>
<p>Reviews are the part you can move fastest, because a pest control company already has a list of happy plan customers who've never been asked. Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers with the review requests we set up.</p>

<h2>What about exclusive pest control leads or pay-per-call?</h2>
<p>Some sellers offer exclusive leads or pay-per-call at a higher price. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per plan customer × share of leads that book × share of booked customers who go on a plan.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $300 per plan customer, book 50% of leads and put 40% on a plan, you can pay up to $300 × 0.50 × 0.40 = <strong>$60 a lead</strong>. At $80 a call, you'd need booking × plan rate to reach 0.27, for example 60% booked and 45% on a plan.</p></div>
<p>Before you sign with any seller, ask in writing whether the same homeowner is sold to anyone else, what counts as a bad lead, how refunds work, and whether there's a minimum spend. Run one month and do the division. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper on the trade-off.</p>

<h2>Where should a pest control company start if it quits shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while your tech is in a crawlspace. What that costs you is in ${A("/guides/missed-call-cost-for-pest-control-companies", "the missed-call cost guide for pest control companies")}.</li>
<li><strong>Offer a plan on every one-time job.</strong> Moving your plan rate from 30% to 40% cuts the cost per plan customer of every source by a quarter.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds Google Maps and Local Services Ads at the same time.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most pest control companies that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-pest-control-companies", "Local Services Ads guide for pest control")} covers costs and settings.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per plan customer from other sources is clearly lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after service, missed-call text-back or AI answering for spring overflow, and win-back texts to past customers. Review requests are {{PRICE:reviews}}. If you want paid ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. If your office already does all of this well, keep doing it.</p>
`,
    faq: [
      ["How can a pest control company get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, referrals from customers, neighbors, realtors and property managers, door hangers around current routes, and win-back texts to past customers. Compare them by cost per plan customer, not cost per lead."],
      ["How do I calculate cost per plan customer?", "Divide cost per lead by the share of leads that book to get cost per booked job, then divide that by the share of booked customers who go on a plan. Example: a $40 lead, 20% booked and 20% on a plan is $40 divided by 0.2 divided by 0.2, which is $1,000."],
      ["How much do Angi, HomeAdvisor and Thumbtack leads cost?", "Housecall Pro's 2026 estimates put HomeAdvisor at $15 to $100 or more per lead plus a $300 yearly membership, Angi at $15 to $100 or more plus up to $350 a month, and Thumbtack at $10 to $80 or more with no monthly fee. Prices vary by trade and market."],
      ["Are shared leads worth it for pest control?", "Usually only as a bridge. Shared requests go to several companies, so the homeowner tends to pick the cheapest one-time treatment, and few of those customers go on a plan. They can help a new company with no reviews fill its first routes."],
      ["What is the cheapest source of pest control customers?", "Usually the customers you already have: offering a plan on every one-time job, referrals, neighbors of current customers and your own Google Maps listing. Nobody else is sold those leads. They take time to build, so keep one measured paid source meanwhile."],
      ["What should I pay for an exclusive pest control lead?", "Multiply the most you'll pay per plan customer by your booking rate and your plan rate. At $300 per plan customer, 50% booked and 40% on a plan, the break-even is $60 a lead."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for pest control
  {
    slug: "local-services-ads-for-pest-control-companies",
    path: "/guides/local-services-ads-for-pest-control-companies",
    title: "Local Services Ads for Pest Control: Costs and Settings",
    description: "Google Local Services Ads for pest control: what a lead costs, the missed-call charge, the Google Verified badge, the 2026 move to Google Ads, and the math.",
    h1: "Google Local Services Ads for pest control companies: what leads cost and when they pay",
    lede: "Pest control is an eligible Local Services Ads category, and Google charges per lead (a call, message or booking), not per click. One 2026 dataset put pest control leads at $22 to $65 with a $38 median; Google publishes no prices. They pay when calls get answered, your Google reviews hold up against the companies around you, and enough of the people who book stay on a plan.",
    eyebrow: "Pest control ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your pest control company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during your business hours. Pest control leads ran $22 to $65, median $38, in one 2026 dataset of 600 accounts. At that median, a 50% booking rate and 40% of booked customers going on a plan, a plan customer costs about $190 before spam and wrong numbers. Google replaced Google Guaranteed with a single Google Verified badge in October 2025. Your rating and number of Google reviews affect where you show. Pest control is in the first group moving into Google Ads from August 2026, and manual lead disputes end with the move, so set job types, area and hours carefully.</p></div>

<p>This is the pest control version. For sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can pest control companies use Google Local Services Ads?</h2>
<p>Yes. "Pest control services" is on ${LSA_CATS()}. The ads show above regular search results when someone searches things like "exterminator near me", with your rating, review count and a call button. Per ${LSA_MIGRATION()}, pest control is one of the trades Google names for the first phase of Local Services Ads moving into Google Ads as pay-per-lead campaigns, starting with select US advertisers in August 2026. More on what that changes below.</p>

<h2>How do Local Services Ads charge pest control companies?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email contacting you again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls, but not always.</li>
</ul>
<p>The missed-call rule hits pest control hard in spring. Your techs are under houses, in attics and on routes, the office is on another line, and a homeowner with ants in the kitchen waits 25 seconds and hangs up. You've paid for that lead, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show. What those calls cost you is worked out in ${A("/guides/missed-call-cost-for-pest-control-companies", "the missed-call cost guide for pest control")}.</p>

<h2>What does a pest control Local Services lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>Blue Grid Media 2026 dataset (${CUBE_CPL("via Cube Creative, January 2026")})</td><td>$22 to $65 for pest control Local Services Ads, $38 median</td><td>600 accounts, reported by an agency</td></tr>
<tr><td>For comparison: Google Search ads (${LOCALIQ("LocaliQ")})</td><td>$90.92 median across home services</td><td>Pest control isn't broken out; April 2024 to March 2025</td></tr>
<tr><td>For comparison: shared lead sites (${HCP_ANGI("Housecall Pro, 2026")})</td><td>$10 to $100+ a lead, plus fees on some</td><td>The same request goes to several pros</td></tr>
</tbody>
</table>
<p>Your real price depends on your town, the job types you switch on and how many companies bid. Watch your own cost per lead for the first 30 days before judging.</p>

<h2>Are Local Services Ads worth it for pest control? Do the math per plan customer</h2>
<div class="callout"><p><strong>The formula:</strong> cost per plan customer = ad spend ÷ new plan customers. Cost per booked job = ad spend ÷ booked jobs.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,520 in a month at $38 a lead: 40 leads. Four are spam, wrong numbers or outside your area (Google may credit some). You book 50% of the other 36: 18 jobs, so $1,520 ÷ 18 = <strong>about $84 per booked job</strong>. At $250 a first visit, that's $4,500 in first visits. If 40% go on a plan, that's 7.2 plan customers on average, or $1,520 ÷ 7.2 = <strong>about $211 per plan customer</strong>, against a plan worth $1,000 over two years in our example ($125 a quarter × 8 visits).</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × your booking rate. If you'll pay up to $100 per booked job and book 45% of leads, your ceiling is $45 a lead.</p></div>
<p>To compare Local Services Ads with lead sites, referrals and door hangers on the same math, see ${A("/guides/pest-control-leads-without-angi", "pest control leads without Angi")}.</p>

<h2>Settings that keep pest control lead costs down</h2>
<ul>
<li><strong>Service area:</strong> list the zip codes your routes actually cover. Google no longer credits "area not serviced" leads, so a call from 60 minutes away is still a lead you paid for.</li>
<li><strong>Job types:</strong> go through the job types Google lists for your category and switch off anything you don't do or don't want at the going price, for example wildlife or bed bug work if you refer it out.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, message leads let homeowners still reach you, usually at a lower price. Decide in advance what happens to a wasp-nest call at 9pm.</li>
<li><strong>Budget by season:</strong> ${PESTWORLD()} puts swarm season for most subterranean termite species from late February or early March through June. Raise the budget before your spring calls start and lower it when routes are full.</li>
<li><strong>Mark every lead:</strong> note whether it booked and whether it went on a plan. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed, Google Screened and License Verified by Google, with one Google Verified badge. ${SERT()} reported the switch effective October 20, 2025. ${LSA_VERIFIED()} adds:</p>
<ul>
<li>Advertisers who already met the checks got the new badge automatically. New advertisers get it by completing screening.</li>
<li>The money-back guarantee is gone. Homeowners could only claim for services booked through the ads before December 7, 2025, within 30 days of the job being done.</li>
<li>Google says ranking isn't affected by the change.</li>
</ul>
<p>If your website, trucks or door hangers still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for pest control Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews are managed in your Google Business Profile, and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} also lists average response time, photos and completed checks next to your bid and how responsive you are.</p>
<p>So every Google review helps twice: in the map pack and in your ads. In pest control, timing matters. Ask after the follow-up visit, when the ants are gone, not at the first spray when the customer may still see them. The scripts are in ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "how to get more Google reviews for pest control")}.</p>

<h2>Can you dispute bad pest control leads?</h2>
<p>Less than you used to. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads over 30 days and may credit poor-quality, duplicate or invalid ones automatically, and you can flag a lead through the survey on your Leads page. Two things limit that:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer gives credits for "job type not serviced" or "geo not serviced" leads.</li>
<li>After the move into Google Ads (${LSA_MIGRATION("Google's migration notice")}), manual lead disputes are no longer supported, weekly budgets become daily averages, manual cost-per-lead bidding ends, and one target cost per lead is set for the whole campaign. Your Google Verified badge carries over if your business verification is already complete.</li>
</ul>

<h2>When are Local Services Ads worth it for pest control, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even in spring</td><td>Most daytime calls go to voicemail</td></tr>
<tr><td>Your Google rating and review count are close to the companies around you</td><td>You have a handful of reviews and the national brands nearby have hundreds</td></tr>
<tr><td>A fair share of booked customers go on a plan</td><td>Almost everyone is a one-time treatment</td></tr>
<tr><td>Your cost per plan customer comes in under your ceiling after 60 to 90 days</td><td>You can't tell which customers came from the ads</td></tr>
</tbody>
</table>
<p>Once Local Services Ads work, many owners add Google Search ads for termite and bed bug searches. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what these ads rank on: Google reviews after service, a managed Google Business Profile, and calls that get answered, with ${A("/services/ai-answering-service", "AI answering")} that picks up when your techs are on a job. Want to see how your reviews and profile compare with the companies you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["Can pest control companies use Google Local Services Ads?", "Yes. Pest control services is an eligible category. Google is moving Local Services Ads into Google Ads as pay-per-lead campaigns, and pest control is one of the trades named for the first phase, starting with select US advertisers in August 2026."],
      ["How much do Local Services Ads cost for pest control?", "Google doesn't publish prices. Blue Grid Media's 2026 dataset of 600 accounts, as reported by Cube Creative, put pest control leads at $22 to $65 with a $38 median. Your price depends on your area, job types and bidding."],
      ["Do I pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and missed calls can also hurt your ranking."],
      ["Is Google Guaranteed still available for exterminators?", "No. Google replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge starting October 2025, and the money-back guarantee ended for services booked from December 7, 2025."],
      ["Do Google reviews affect Local Services Ads for pest control?", "Yes. Google says star rating and number of reviews affect how you rank, and the reviews come from your Google Business Profile. Response time, photos and completed checks count too, alongside your bid."],
      ["How do I know if Local Services Ads are working for my pest control company?", "Mark every lead as booked or not and plan or not. Divide ad spend by booked jobs and by new plan customers, and compare with what a plan customer is worth to you. Give it 60 to 90 days before deciding."],
    ],
  },

  // ---------------------------------------------------------------- 3. Pest control marketing budget
  {
    slug: "pest-control-marketing-budget",
    path: "/guides/pest-control-marketing-budget",
    title: "Pest Control Marketing Budget: How Much to Spend, With Math",
    description: "How much a pest control company should spend on marketing: the 6.6% benchmark, then a budget built from the plan customers you need, with a worked example.",
    h1: "How much should a pest control company spend on marketing?",
    lede: "The 2025 NPMA and PCO Bookkeepers cost study put the pest control industry average at 6.6% of revenue, as reported by one agency. A better answer comes from your own routes: plan customers you need (new growth plus cancellations to replace) ÷ the share who go on a plan = new customers, ÷ booking rate = leads, × cost per lead = budget. Here's that worked through for a $750,000 company.",
    eyebrow: "Pest control budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a pest control budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 10% of revenue as a sanity check, not a target. Build the real number from the plan customers you need. In the example below, a company with 1,000 plan customers that wants 150 more and loses 200 a year needs 350 new plan customers, about 1,750 leads, and a channel mix costing about $58,000, or 7.8% of $750,000. Cutting cancellations from 20% to 15% removes 175 paid leads, worth about $7,500 a year. Keep customers before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money turns into plan customers. For benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This is the pest control version, built from your routes up.</p>

<h2>What percentage of revenue do pest control companies spend on marketing?</h2>
<p>The figures we could find, and who they come from:</p>
<ul>
<li><strong>6.6% of revenue:</strong> the industry average from the 2025 NPMA/PCO Bookkeepers Pest Control Industry Cost Study, as reported by ${CUBE_BUDGET()} (May 2026). We couldn't open the study itself.</li>
<li><strong>5% of revenue:</strong> the recommended target in Scorpion's 2026 State of Pest Control Marketing Report, per the same Cube Creative page.</li>
<li><strong>7 to 10% of revenue:</strong> ${FIELDROUTES()}' suggestion for small and medium businesses (October 2024).</li>
</ul>
<p>Treat all of them as guardrails. What it means in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>6.6%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$400,000</td><td>$20,000 ($1,667/mo)</td><td>$26,400 ($2,200/mo)</td><td>$40,000 ($3,333/mo)</td></tr>
<tr><td>$750,000</td><td>$37,500 ($3,125/mo)</td><td>$49,500 ($4,125/mo)</td><td>$75,000 ($6,250/mo)</td></tr>
<tr><td>$1,500,000</td><td>$75,000 ($6,250/mo)</td><td>$99,000 ($8,250/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
</tbody>
</table>

<h2>Why pest control budgets work differently</h2>
<p>Most trades have to find new jobs every year. A pest control company with a healthy plan base gets most of next year's revenue from customers it already has. That changes the budget question in two ways:</p>
<ul>
<li><strong>You're buying plan customers, not jobs.</strong> A $250 one-time treatment and a customer on a $125 quarterly plan for two years ($1,000 in our example) are very different purchases. Measure channels by cost per plan customer.</li>
<li><strong>Part of the budget just replaces cancellations.</strong> Customers move, sell, or decide the bugs are gone. Every one who leaves has to be replaced before you grow at all.</li>
</ul>

<h2>What counts as marketing spend?</h2>
<p>Count everything you pay to get a homeowner to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency fees.</li>
<li>Lead-site fees and memberships.</li>
<li>Website, hosting, and the tools that answer, text and follow up.</li>
<li>Door hangers, postcards, truck wraps and yard signs.</li>
<li>Referral thank-yous, and door-to-door reps' pay if they find the customers.</li>
</ul>
<p>Decide once whether sales commissions count, and keep it the same every year so you can compare.</p>

<h2>Worked example: building the budget from plan customers</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours from your software.</p>
<div class="callout"><p><strong>Plan customers needed:</strong> you have 1,000 plan customers and lose 20% a year (200). You want to grow by 150. That's 200 + 150 = <strong>350 new plan customers</strong>.</p>
<p><strong>New customers needed:</strong> 40% of new customers go on a plan, so 350 ÷ 0.40 = <strong>875 booked customers</strong>.</p>
<p><strong>Leads needed:</strong> you book 50% of calls from new people, so 875 ÷ 0.50 = <strong>1,750 leads</strong>.</p>
<p><strong>Free-ish leads:</strong> say 30% come from referrals, neighbors and past customers = 525. That leaves <strong>1,225 leads</strong> to buy or earn.</p></div>
<p>Spread those 1,225 leads across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed, $1,500/mo)</td><td>450</td><td>$40</td><td>$18,000</td></tr>
<tr><td>Google Local Services Ads</td><td>450</td><td>$38 (2026 median, ${CUBE_CPL("Blue Grid Media via Cube Creative")})</td><td>$17,100</td></tr>
<tr><td>Google Search ads</td><td>150</td><td>$90.92 (home-services median, ${LOCALIQ("LocaliQ")})</td><td>$13,638</td></tr>
<tr><td>Door hangers and postcards around current routes</td><td>175</td><td>$20</td><td>$3,500</td></tr>
<tr><td>Answering, texting and follow-up tools</td><td>(makes the rest book)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1,225</strong></td><td></td><td><strong>$58,238 (7.8% of $750,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per plan customer:</strong> 30% of the 350 plan customers came free, so the paid channels brought 245. $58,238 ÷ 245 = <strong>about $238 per plan customer</strong>, against $1,000 of plan revenue each in this example. If that ratio looks wrong for your margins, change the mix or the plan rate, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>

<h2>Why keeping customers matters more than budget</h2>
<p>Same example, one change: lose 15% of plan customers a year instead of 20%.</p>
<ul>
<li>Plan customers to replace: 150 instead of 200, so you need 300 new ones (down from 350).</li>
<li>Booked customers: 300 ÷ 0.40 = 750. Leads: 750 ÷ 0.50 = 1,500.</li>
<li>After 30% free (450), leads to buy or earn: 1,050, so <strong>175 fewer</strong> than 1,225.</li>
<li>At the blended cost of the paid channels above ($52,238 ÷ 1,225 = about $42.64 a lead), that's <strong>about $7,500 a year</strong> you don't have to spend.</li>
</ul>
<p>The same goes for the plan rate. Going from 40% to 50% of new customers on a plan cuts the booked customers you need from 875 to 700. Both are cheaper than buying more leads. The usual fixes: offer the plan on every one-time call, call back when a customer says the bugs came back, and follow up on the quotes that go quiet (${A("/guides/pest-control-quote-follow-up", "pest control quote follow-up")}).</p>

<h2>How should a pest control budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. ${PESTWORLD()} puts swarm season for most subterranean termites from late February or early March through June, and ants, wasps and mosquitoes follow. Spend more ahead of that, less when routes are full.</li>
<li><strong>Before each season:</strong> win-back texts to cancelled customers cost almost nothing and are best sent before the pest shows up, not after. The playbook is in ${A("/guides/pest-control-spring-rush-playbook", "the pest control spring rush playbook")}, and quieter months in ${A("/guides/pest-control-slow-season-marketing", "pest control slow season marketing")}.</li>
</ul>

<h2>Signs your budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> routes have gaps in spring, the plan base shrinks year over year, or one source brings almost all your customers.</li>
<li><strong>Too high:</strong> calls go unanswered in peak weeks, new customers rarely go on a plan, or your cost per plan customer keeps climbing while the plan count stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to shared leads while your Google reviews and past-customer list sit untouched.</li>
</ul>

<h2>Pest control marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (few reviews, small plan base)</td><td>More on paid leads like Local Services Ads, plus asking every customer for a Google review</td><td>Paid sources fill routes while reviews and referrals build</td></tr>
<tr><td>Established, steady plan base</td><td>Win-back and seasonal texts, Google Maps, pages for each pest and town; ads to fill gaps</td><td>Your own customers and listing get cheaper per plan customer over time</td></tr>
<tr><td>Expanding into new towns</td><td>Town pages on your website, ads aimed at the new area, door hangers around the first customers there</td><td>Nobody knows you there yet</td></tr>
</tbody>
</table>
<p>This comes from planning with home-service owners, not survey data. Whatever stage you're at, write down where every new plan customer came from, so next year's budget starts from your own numbers instead of a percentage.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, Google reviews, website, follow-up texts and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. ${CONNECT} Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a pest control company spend on marketing?", "The 2025 NPMA and PCO Bookkeepers cost study put the industry average at 6.6% of revenue, as reported by Cube Creative. Build your own number from the plan customers you need, the share who go on a plan, your booking rate and cost per lead."],
      ["How do I calculate how many pest control leads I need?", "Add the plan customers you want to grow by to the ones you'll lose to cancellations. Divide by the share of new customers who go on a plan, then by your booking rate. Example: 350 plan customers at 40% and 50% booked is 1,750 leads."],
      ["What is a good cost per plan customer?", "It depends on your plan price, how long customers stay and your margin. Work out what a plan customer pays you over their typical stay, then decide what share of that you'll spend to win one. In our example, $238 against $1,000 of plan revenue."],
      ["Should pest control companies cut marketing in winter?", "Cut flexible ad spend when routes can't take more work, but keep reviews, your Google profile and follow-up running, and send win-back texts before spring. Those are what fill spring routes."],
      ["Is it better to raise my budget or cut cancellations?", "Usually cut cancellations first. In our example, going from 20% to 15% of plan customers lost a year removed 175 paid leads, about $7,500 a year at that channel mix."],
      ["What should a new pest control company spend on marketing?", "Often toward the high end of the range, with more on paid leads like Local Services Ads while you collect Google reviews and build a plan base. Shift toward referrals and your own listing as reviews grow."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend pest control company
  {
    slug: "chatgpt-recommend-pest-control-company",
    path: "/guides/chatgpt-recommend-pest-control-company",
    title: "Does ChatGPT Recommend Your Pest Control Company? Test It",
    description: "Find out if ChatGPT names your pest control company: how AI assistants pick local exterminators, a 5-prompt self-test and what to fix first, in order.",
    h1: "Does ChatGPT recommend your pest control company? How AI picks exterminators, and a 5-prompt test",
    lede: "Ask ChatGPT who to call about mice in your kitchen and it will usually name a handful of companies, not ten blue links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the companies it names tend to have strong reviews, the same details everywhere, clear pages for each pest and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for pest control",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your pest control company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each pest you treat, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a pest control company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location to give local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode: your pages need to be indexed and eligible to show in Search, and it lists keeping your Business Profile up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and in Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best pest control companies in [town]?"</strong> The core test. Are you named, or only the national brands?</li>
<li><strong>"There's a wasp nest by my front door in [town]. Who can come out today?"</strong> The urgent version. AI tends to favor companies that clearly say they offer same-day service.</li>
<li><strong>"Which exterminators in [town] treat termites and bed bugs?"</strong> The higher-ticket work. If you do it and aren't named, your site probably doesn't say so clearly.</li>
<li><strong>"Is [your company] good? What do reviews say?"</strong> Checks whether the AI knows you and whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the company you lose to most] for a quarterly pest plan in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and pests treated match today</td><td>Old phone, wrong towns, no mention of termites when you treat them</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best exterminators" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a pest control company?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 4 calls a month start with an AI answer and you book half of them. Say a new customer is worth $650 on average: a $250 first visit plus a 40% chance they go on a plan worth $1,000 over two years ($250 + 0.40 × $1,000). That's 4 × 0.50 × $650 = <strong>$1,300 a month</strong>, or $15,600 a year. If a competitor is named in your place, that's what goes to them. Use your own count and values.</p></div>

<h2>Why isn't ChatGPT recommending my pest control company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add a page per pest</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers pest services")</td><td>Website doesn't say which pests, which towns</td><td>One page each for ants, rodents, termites, bed bugs, wasps and mosquitoes (whatever you treat), with your towns</td></tr>
<tr><td>Only national brands named</td><td>They're mentioned on many more sites than you</td><td>Get listed where homeowners look: chamber of commerce, BBB, your state pest control association, local news and sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review after the problem is solved, and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, real photos of techs and vehicles, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-pest-control", "Google Business Profile for pest control")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those are built from your reviews, so recent reviews that mention the pest and the town (for example, "got rid of the roof rats in our attic in Mesa, sealed every gap") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "how to get more Google reviews for pest control")}.</li>
<li><strong>A page for each pest you treat.</strong> Plain words, your name and towns on the page. Pages that answer real questions are the kind of thing AI quotes. If your site can't do this, see ${A("/guides/pest-control-website-cost", "what a pest control website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Association memberships, a local sponsorship that gets written up, realtors and property managers who link to you.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about pests?</h2>
<p>People ask the questions that come before the call, and the AI answers with whatever pages explain it best. Each is worth a plain-words page on your site, written for your area:</p>
<ul>
<li>How much does pest control cost in [town]? (Give real ranges. ${HCP_PEST("Housecall Pro's 2026 price guide")} puts a one-time service at $100 to $300 and monthly plan visits at $40 to $80; say what moves your price.)</li>
<li>Is pest control safe for pets and kids? (Say what you apply, how long to keep pets off treated areas, and what you do differently around them.)</li>
<li>Do I need monthly or quarterly service, or just one treatment?</li>
<li>Are these flying ants or termite swarmers, and what should I do?</li>
<li>How do I get rid of mice for good? (Exclusion and sealing, not just bait.)</li>
<li>Can I treat bed bugs myself?</li>
</ul>
<p>Honest answers help you. A local company with its license number on the site, years of reviews and clear prices gives a careful homeowner, and the AI, something solid to go on.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a phone number or map listing for each company named. If that call goes to voicemail while your tech is in an attic, the homeowner taps the next name. Being recommended only pays if the call gets answered or texted back within minutes. What unanswered calls cost a pest control company is worked out in ${A("/guides/missed-call-cost-for-pest-control-companies", "the missed-call cost guide for pest control")}.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New pages have to be crawled and indexed first, and reviews build up over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local pest control companies?", "Yes, when it searches the web it often names a few local companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my pest control company?", "Open ChatGPT in a private window with web search on and ask for the best pest control companies in your town, who can remove a wasp nest today, who treats termites and bed bugs, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why does AI only name the national pest control brands?", "Usually because they are mentioned on far more sites and have more reviews. A local company competes with a complete Google profile, steady recent reviews, a clear page for each pest and town, and mentions in local directories, associations and news."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent, detailed reviews that name the pest and town give AI tools better material."],
      ["How often should I check whether AI recommends my company?", "Once a month is enough. Answers change between runs, so run the same prompts each time, write down who is named, and judge by the trend over a few months."],
    ],
  },
];
