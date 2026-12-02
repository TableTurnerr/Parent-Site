// Fence company "blueprint" guides, batch B (added 2026-12-02, copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs and rewritten for fence owners). Each page answers one money question a fence owner searches, does the
// math with labeled example numbers (the trade-presets fence-companies inputs: $4,500 average job, 20 calls a week, 30%
// close rate, spring rush 2x), and links the existing generic page instead of repeating it.
// Fence-specific thread through all four: every install needs a site visit to walk and measure the line, so estimate
// trips are a real cost; spring and storm-damage weeks bring a rush crews can't double to meet; and repair calls are
// small tickets next to new installs.
//
// Queries targeted and intent:
// 1. fence-company-leads-without-angi: "fence leads without Angi", "fence company leads without HomeAdvisor", "is Angi
//    worth it for fence companies", "how to get fence leads", "best lead sources for fence contractors". Intent: an owner
//    paying for shared leads that turn into price-shopping estimate trips wants cheaper sources and a way to compare them.
//    Angle: cost per SOLD fence including the estimate trip; fence referral partners (pool builders, realtors, dog
//    trainers). Links (does not repeat) angi-vs-thumbtack-vs-homeadvisor, why-angi-thumbtack-leads-only-want-cheap-prices,
//    exclusive-vs-shared-leads, fence-company-marketing-guide.
// 2. local-services-ads-for-fence-companies: "local services ads fence company", "google guaranteed fence contractor",
//    "fencing LSA cost per lead", "google verified fence company". Intent: an owner deciding whether to start or keep LSA.
//    Angle: "Fencing services" is a real US category; fence lead prices, repair vs install job types, the spring and
//    storm budget. Setup lives in local-services-ads-for-contractors; trade prices in google-local-services-ads-cost-per-lead.
// 3. fence-company-marketing-budget: "fence company marketing budget", "how much should a fence company spend on
//    marketing", "fence contractor advertising budget". Intent: an owner wants a number and a way to check it. Angle: tax
//    data vs agency rules of thumb, then work back from the revenue goal, capped by how many fences crews can build.
//    General benchmarks live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-fence-company: "does chatgpt recommend fence companies", "AI search for fence contractors", "how
//    to show up in chatgpt fence company". Intent: an owner heard homeowners ask AI for a fence company and wants to
//    check. Angle: a 5-prompt fence self-test (storm repair with a dog in the yard, pool fence, privacy fence) and fix order.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google Local Services Ads category list (support.google.com/localservices/answer/12174778): "Fencing services" is a
//   US Home services category (fence design, installation, repair and maintenance), with no state restriction noted.
// - The Media Captain "Google Local Service Ad statistics" (Aug 26, 2025, 100+ clients): Fencing Pro $71 a lead; roofer
//   $162, landscaper $39, painter $40.
// - Fast Digital Marketing LSA cost page: SearchLight Digital Feb 2026 all-trades LSA average $53 (888 contractors). No
//   fencing figure there.
// - The Valley Marketing Group "Fence Contractor Google Ads: Real Cost Per Lead Numbers for 2026" (July 3, 2026): Search
//   ads $25-$75 a lead in season (citing Andrew Ryan Marketing), $45-$85 for less-optimized campaigns (citing Built Right
//   Digital); monthly ad budgets $750-$1,500 in smaller markets (citing Barrier Boss USA), $3,000+ (citing WebTheory PPC);
//   its own seasonal guidance (March-May peak, September-November strong, December-February maintenance).
// - Graphed "Google Ads for Fence Companies" (Sept 27, 2026): installs $3,000-$8,000, repairs $500-$1,500; $40-$120 a
//   lead defensible at 20-30% lead-to-contract; $1,500-$3,000 a month per service area; demand drops in winter.
// - Bob Vila fence installation cost guide (last modified April 17, 2024, citing HomeAdvisor): average $3,059, typical
//   $1,743-$4,431; per-foot ranges by material.
// - LocaliQ home-services search benchmarks (3,211 campaigns, April 2024 to March 2025): no fence category; home-services
//   median CPL $90.92. Used only for the median.
// - 99 Calls LSA cost by industry (Sept 2026): no fencing category. Not used.
// - Angi lead FAQ (intercom.help/angi ... 6221483): charged when both sides show interest, whether or not you respond;
//   matched with no more than five pros; fees vary by task, location and demand.
// - CO Consulting construction marketing budget study (Christoph Olivier, Nov 12, 2026): IRS SOI tax year 2023, "other
//   specialty trade contractors" advertising 0.48% of receipts (corporations), 0.60% (sole proprietors); the article
//   describes the group as roofing, framing, concrete, finishing and more (fence not named); SBA blog 7-8% (2013).
// - Reused with their links, read 2026-12-01/02 for the roofing guides: Google Local Services leads and charging
//   (7195435), ranking (7527305), reviews (7496631), lead credits (15100654), Google Verified badge (16498018), migration
//   notice (google-ads 17213585; August 2026 group names plumbing, HVAC, electrical, appliance repair, house cleaning,
//   lawn care, roofing, pest control, moving; fencing not named), Google Ads & Commerce blog Aug 20, 2025; OpenAI ChatGPT
//   search help (9237897); Google "AI features and your website"; BrightLocal Local Consumer Review Survey 2026 (45% used
//   AI for local recommendations, up from 6%; 82% read AI review summaries); Lilach Bullock AI Overviews study (88%).
// Left out as unverifiable: any Angi, HomeAdvisor or Thumbtack price for fence leads (none published; examples use "say"
// numbers), Fence Marketing Xperts' original data, the "38-45% book rate" LSA claim, the unattributed $23 Facebook lead
// figure, any fence-specific marketing-percentage survey (none found), whether fence companies file under the IRS group
// above, permit fees, and how exactly ChatGPT ranks businesses. All close rates, estimate rates, trip costs, call counts
// and channel splits in the math are labeled examples.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google Local Services (read 2026-12-01/02)
const LSA_CATS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
// Google Search / AI, OpenAI
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
// Cost, price and survey sources
const MEDIACAPTAIN = (t = "The Media Captain's client data (August 2025, 100+ clients)") => A("https://www.themediacaptain.com/google-local-service-ad-statistics/", t);
const FASTDM = (t = "SearchLight Digital's February 2026 figure, compiled by Fast Digital Marketing") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const VALLEY = (t = "agency figures compiled by The Valley Marketing Group (July 2026)") => A("https://thevalleymarketinggroup.com/blog/fence-contractor-google-ads-cost-per-lead-2026/", t);
const GRAPHED = (t = "Graphed's 2026 guide to Google Ads for fence companies") => A("https://www.graphed.com/blog/google-ads-for-fence-companies", t);
const BOBVILA = (t = "Bob Vila's fence cost guide") => A("https://www.bobvila.com/articles/fence-installation-cost/", t);
const LOCALIQ = (t = "LocaliQ's home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const ANGI_FAQ = (t = "Angi's lead FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const COC = (t = "CO Consulting's 2026 construction marketing budget study") => A("https://christopholivierconsulting.com/?p=22560", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const T = "fence-companies";

export const guides = [
  // ---------------------------------------------------------------- 1. Fence company leads without Angi
  {
    slug: "fence-company-leads-without-angi",
    path: "/guides/fence-company-leads-without-angi",
    title: "Fence Company Leads Without Angi: Cost per Sold Fence",
    description: "Fence leads without Angi or HomeAdvisor: compare Google, LSA, referral partners and yard signs by cost per sold fence, counting the estimate trip. With math.",
    h1: "Fence company leads without Angi or HomeAdvisor: judge every source by cost per sold fence",
    lede: "You can get fence leads without Angi or HomeAdvisor from Google Local Services Ads, your Google Maps listing, referral partners like pool builders and realtors, yard signs on your installs, and Google ads. To compare them, add what the leads cost to what your estimate trips cost, then divide by the fences you actually sell. Here's that math for every source, with example numbers you can swap for your own.",
    eyebrow: "Fence leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your fence leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> every fence needs someone to walk the line, find the corners and talk gates before you can price it. So a cheap lead that sends you to five price-shoppers isn't cheap. Cost per sold fence = (what you paid for the leads + the cost of the estimate trips) ÷ fences sold. With the example numbers below, a $50 shared lead works out to $1,000 per sold fence, a Local Services lead about $644, a call from your own Google Maps listing about $452, and a referral partner about $317. If you drop the lead sites, keep one paid source running while you build the free ones.</p></div>

<p>If you're searching for fence leads without HomeAdvisor or Angi, you've probably driven out to measure a backyard, written a clean quote, and heard nothing back because three other fence companies came the same week. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list general marketing tactics (see the ${A("/blog/fence-company-marketing-guide", "fence company marketing guide")}). It gives you one number to compare every source on.</p>

<h2>How do you work out cost per sold fence?</h2>
<p>Cost per lead is what shows on the invoice. It's the wrong number to judge by, for two reasons: a lead nobody else was sold signs far more often, and every lead that books an estimate costs you a trip.</p>
<div class="callout"><p><strong>The formula:</strong> cost per sold fence = (cost per lead × leads + estimate trips × cost per trip) ÷ fences sold.</p>
<p><strong>Worked example (example numbers):</strong> say a shared lead costs $50 and you buy 100 of them. 40 book an estimate, and you sell 20% of those: 8 fences. Each estimate trip takes about an hour and a half of driving, walking the line and writing the quote; at $50 an hour that's $75 a trip. ($50 × 100 + 40 × $75) ÷ 8 = ($5,000 + $3,000) ÷ 8 = <strong>$1,000 per sold fence</strong>. On a $4,500 example job, that's 22% of the price gone before posts, pickets or labor.</p></div>
<p>Many owners never count the trips. Do it once and the "expensive" sources often turn out to be the cheap ones. If you don't track where calls come from yet, start today: ask every caller how they found you and write it next to their name.</p>

<h2>Is Angi or HomeAdvisor worth it for fence companies?</h2>
<p>Sometimes, for a new company with no reviews and an empty spring. ${ANGI_FAQ()} says each homeowner request is matched with no more than five pros, that you're charged once both sides show interest whether or not you respond, and that fees change with the task, location and demand. Angi doesn't publish fence lead prices, so the $50 above is a "say" number. Use your own invoices.</p>
<p>The bigger cost for fence work is the trip. When five companies are invited to the same yard, the homeowner often picks on price, and you've spent an evening measuring a fence someone else builds. Our guide on ${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why lead-site customers often only want the cheapest price")} goes into that. Shared leads make sense when you're brand new, can call back within minutes every time, and treat them as a bridge.</p>

<h2>Fence lead sources compared by cost per sold fence</h2>
<p>Cost-per-lead figures are from the sources named, or labeled examples. Estimate and close rates are <strong>example numbers</strong>, all per 100 leads with a $75 estimate trip. Swap in yours.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example estimates per 100 leads</th><th>Example close rate on estimates</th><th>Cost per sold fence</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>Say $50 (not published)</td><td>40</td><td>20% (8 fences)</td><td>($5,000 + $3,000) ÷ 8 = $1,000</td></tr>
<tr><td>Google Local Services Ads</td><td>$71 for fencing (${MEDIACAPTAIN()})</td><td>60</td><td>30% (18 fences)</td><td>($7,100 + $4,500) ÷ 18 = $644</td></tr>
<tr><td>Google Search ads</td><td>$45 to $85 (${VALLEY()}); say $65</td><td>50</td><td>24% (12 fences)</td><td>($6,500 + $3,750) ÷ 12 = $854</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 ÷ 16 calls = $50</td><td>60</td><td>35% (21 fences)</td><td>($5,000 + $4,500) ÷ 21 = $452</td></tr>
<tr><td>Referral partners (pool builders, realtors, dog trainers)</td><td>Example: $150 thank-you per sold fence</td><td>80</td><td>45% (36 fences)</td><td>($5,400 + $6,000) ÷ 36 = $317</td></tr>
</tbody>
</table>
<p>Two honest notes. The Local Services figure is one agency's client average, and your town can be higher or lower. And repair calls after a storm are a different job: ${GRAPHED()} puts fence repairs at $500 to $1,500 against $3,000 to $8,000 for installs, so a source that brings mostly repairs needs a much lower cost per job to pay.</p>
<p>Want this with your own numbers? Our ${A(`/tools/cost-per-lead-calculator?trade=${T}`, "cost per lead calculator, preloaded for fence companies")} does the division for you.</p>

<h2>Why referral partners and Google Maps usually win for fence work</h2>
<p>A fence is often the second purchase after something else: a new house, a new pool, a new dog. The people who see that first purchase can send you the job before anyone else hears about it.</p>
<ul>
<li><strong>Pool builders.</strong> Many towns require a barrier around a pool, so the pool builder's customer needs a fence on a deadline. Be the company they hand out, and make sure your crew shows up when the pool builder says.</li>
<li><strong>Realtors and new-home buyers.</strong> New owners with a dog fence the yard in the first months. A realtor who trusts you is a steady source with no ad spend.</li>
<li><strong>Dog trainers, groomers and vets.</strong> "My dog keeps getting out" is a fence lead. A card on their counter costs almost nothing.</li>
<li><strong>Yard signs on every install.</strong> A sign stays up for the days you're building, and the neighbor sharing that fence line sees it every day. Example: $500 a year in signs brings 10 calls, 7 estimates and 3 sold fences: ($500 + 7 × $75) ÷ 3 = <strong>about $342 per sold fence</strong>.</li>
<li><strong>Google Maps.</strong> A homeowner searching "fence company near me" sees three businesses before anything else. Your category, service area, install photos and especially your Google review count decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-fence-companies", "how to rank higher on Google Maps for fence companies")}.</li>
</ul>
<p>A thank-you gift for a referral that becomes a job is common; check your state's rules. A reward for a <em>review</em> is not allowed by Google.</p>

<h2>What about exclusive fence leads or booked estimates?</h2>
<p>Some sellers promise exclusive leads or set estimate appointments. Work the price backward before you sign:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = (the most you'll pay per sold fence × share of leads that become sold fences) − (share of leads that book an estimate × cost per trip).</p>
<p><strong>Example numbers:</strong> you'll pay up to $500 per sold fence. A seller's leads book an estimate 60% of the time and 15% of all leads become sold fences. $500 × 0.15 = $75, minus 0.60 × $75 = $45 in trips, leaves <strong>$30 a lead</strong>. At $90 a lead, you'd need about 27% of all leads to buy a fence.</p></div>
<p>Ask any seller in writing how leads are generated, whether the same homeowner is sold to anyone else, what counts as a bad lead, and whether there's a minimum spend. Then run a test month and do the division. More on the trade-off in ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads")}.</p>

<h2>Where should a fence company start if it quits shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> In spring and storm weeks, the calls come while you're running an auger. A missed call is a lead you paid for and threw away.</li>
<li><strong>Follow up on every quote.</strong> Moving your close rate from 30% to 35% cuts the cost per sold fence of every source by about a seventh. Our sibling guide on ${A("/guides/fence-estimate-follow-up", "fence estimate follow-up")} has the texts.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> That feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For many fence companies that's Local Services Ads, because you pay per lead. See ${A("/guides/local-services-ads-for-fence-companies", "Local Services Ads for fence companies")}.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before.</li>
</ol>
<p>Job software like Jobber or Housecall Pro is good at scheduling the fences you've sold. It won't bring the next call in; that's the job of your Google profile, reviews and follow-up.</p>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every install, missed-call text-back, quote follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you'd rather have Google Ads and Local Services Ads run for you, that's {{PRICE:ads}}.</p>
`,
    faq: [
      ["How can a fence company get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, your Google Maps listing and website, Google Search ads, referral partners like pool builders, realtors and dog trainers, and yard signs on your installs. Compare them by cost per sold fence, not cost per lead."],
      ["How do I calculate cost per sold fence?", "Add what you paid for the leads to the cost of the estimate trips, then divide by fences sold. Example: 100 leads at $50 plus 40 trips at $75 is $8,000; if 8 fences sell, that's $1,000 per sold fence."],
      ["How much do fence leads cost on Angi?", "Angi doesn't publish fence lead prices. Its lead FAQ says fees change with the task, location and demand, you're charged whether or not you respond, and each request goes to no more than five pros. Get current terms in writing."],
      ["How much do Local Services Ads cost for fence companies?", "Google publishes no prices. The Media Captain's August 2025 client data put fencing at about $71 a lead. Your market and season can move that up or down."],
      ["What is the cheapest source of fence leads?", "Usually referral partners, past customers, yard signs and your own Google Maps listing, because nobody else gets the lead and more of them buy. They take months to build, so keep one measured paid source running meanwhile."],
      ["Should I count estimate trips as a marketing cost?", "Yes, when comparing sources. Every fence needs a site visit to measure, so a source that books lots of estimates that don't sell costs you evenings as well as lead fees."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for fence companies
  {
    slug: "local-services-ads-for-fence-companies",
    path: "/guides/local-services-ads-for-fence-companies",
    title: "Local Services Ads for Fence Companies: Cost and Payback",
    description: "Google Local Services Ads for fence companies: the Fencing services category, what leads cost, repair vs install job types, reviews and the payback math.",
    h1: "Google Local Services Ads for fence companies: what leads cost and when they pay",
    lede: "Fence companies can run Google Local Services Ads: \"Fencing services\" is one of Google's US categories. You pay per lead (a call, message or booking), not per click, and one agency's 2025 client data put fencing at about $71 a lead. They pay when you answer fast, your Google reviews hold up against nearby fence companies, and your cost per sold fence comes in under what you're willing to pay.",
    eyebrow: "Fence ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your fence company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> "Fencing services" is a Local Services Ads category in the US. You pay for valid leads, including missed calls over 20 seconds during your hours. Fencing leads averaged about $71 in one agency's August 2025 client data, against a $53 all-trades average in another. In spring and storm weeks, the danger isn't the price per lead, it's paying for repair calls and out-of-area calls you didn't want. Set job types, service area and hours carefully, and track which leads became fences.</p></div>

<p>This is the fence version. Sign-up and screening steps are in ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}, and prices across trades are in ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can fence companies use Google Local Services Ads?</h2>
<p>Yes. ${LSA_CATS()} lists "Fencing services" under Home services, describing a fencing professional as someone who works on fence design, installation, repair and maintenance. Unlike a few categories that are limited to certain states, the fencing entry has no regional restriction noted. You still have to pass Google's screening, so check eligibility for your area when you sign up.</p>

<h2>How do Local Services Ads charge fence companies?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts aren't charged again</strong> when the same number or email gets back in touch within 15 days.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule bites in spring. You're setting posts, the phone rings, the homeowner waits 25 seconds and hangs up: you paid for that lead and never spoke to them. ${LSA_RANKING("Google's ranking page")} says responsiveness affects where you show, too. Our sibling guide on the ${A("/guides/missed-call-cost-for-fence-companies", "cost of missed calls for fence companies")} does that math.</p>

<h2>What does a fencing Local Services lead cost?</h2>
<p>Google doesn't publish prices. Here's what we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${MEDIACAPTAIN("The Media Captain")}</td><td>$71 for fencing (August 2025)</td><td>One agency, 100+ clients, all trades</td></tr>
<tr><td>${FASTDM("SearchLight Digital via Fast Digital Marketing")}</td><td>$53 average across all trades (February 2026)</td><td>888 contractors; no fencing breakdown</td></tr>
<tr><td>For comparison: Google Search ads for fence contractors (${VALLEY("compiled by The Valley Marketing Group")})</td><td>$25 to $75 in season; $45 to $85 for less-tuned campaigns</td><td>Agency figures, not Local Services Ads</td></tr>
</tbody>
</table>
<p>For a sense of scale, ${LOCALIQ()} put the median cost per lead across home-services Search ads at $90.92, measured April 2024 to March 2025. Fencing isn't one of its categories.</p>

<h2>Settings that keep fence lead costs down</h2>
<ul>
<li><strong>Job types:</strong> look at every fencing job type in your dashboard. If you don't want small gate repairs or someone else's leaning section at the going lead price, switch them off. ${LSA_CREDITS()} says Google no longer credits "job type not serviced" leads, so a repair call you didn't want is still paid for.</li>
<li><strong>Service area:</strong> list the towns your crews actually drive to with an auger and a trailer of panels. Google says "geo not serviced" leads aren't credited either.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, let homeowners send messages.</li>
<li><strong>Budget by season:</strong> raise it before spring and in the days after a storm knocks fences down; lower it when crews are booked weeks out. Paying for leads you can't build for six weeks mostly helps the next company.</li>
<li><strong>Mark every lead:</strong> booked estimate or not, sold or not. Without that, the math below is guesswork.</li>
</ul>

<h2>Is it worth it? Do the math per sold fence</h2>
<div class="callout"><p><strong>The formula:</strong> cost per sold fence = monthly spend ÷ fences sold from those leads.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,988 in a month at $71 a lead: 28 leads. Four are spam or wrong numbers, six are small repairs, and 18 book an install estimate. You close 30% of those, so about 5 fences. $1,988 ÷ 5 = <strong>about $398 per sold fence</strong>, plus whatever the repairs bring in. On a $4,500 example job, that's under 9%.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per sold fence × your lead-to-sold rate. At $500 per fence and 5 sold from 28 leads (about 18%), your ceiling is about $90 a lead.</p></div>
<p>To compare Local Services Ads with shared leads, referral partners and yard signs on the same math, including estimate trips, see ${A("/guides/fence-company-leads-without-angi", "fence company leads without Angi")}.</p>

<h2>What happened to Google Guaranteed for fence companies?</h2>
<p>${G_BLOG()} said that starting in October 2025, Google would replace its Local Services badges, including Google Guaranteed and Google Screened, with one Google Verified badge. ${LSA_VERIFIED()} says advertisers who met the checks got the new badge automatically, the money-back guarantee only covered services booked before December 7, 2025, and ranking isn't affected by the switch. If your truck, yard signs or quotes still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for fence Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says reviews come from your Google Business Profile and that rating and number of reviews affect how you rank. ${LSA_RANKING()} also counts response time and photos. Fence work photographs well: a before-and-after of a leaning, rotted fence next to the new run tells a homeowner more than any ad line. Ask for the review when the last gate swings shut. Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers once requests went out. How to do it for fence work: ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "how to get more Google reviews for fence companies")}.</p>

<h2>Can you dispute bad fence leads, and what changes in 2026?</h2>
<p>Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads and may credit invalid ones automatically. ${LSA_MIGRATION()} describes Local Services Ads moving into Google Ads; the first group from August 2026 named plumbing, HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control and moving, not fencing, and doesn't say when other categories move. After the move, manual disputes are no longer supported and budgets work as daily averages. Watch your account notices, and tighten job types now so it matters less.</p>

<h2>When are Local Services Ads worth it for a fence company?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even mid-install</td><td>Most daytime calls go to voicemail</td></tr>
<tr><td>Your Google rating and review count are close to nearby fence companies</td><td>You have a handful of reviews and they have hundreds</td></tr>
<tr><td>Cost per sold fence is under your ceiling after 60 to 90 days</td><td>You can't tell which fences came from the ads</td></tr>
<tr><td>You want residential installs and repairs in a defined area</td><td>Most work is commercial bids or builder contracts</td></tr>
</tbody>
</table>
<p>Many fence companies add Search ads later for searches Local Services Ads don't cover. Trade-offs: ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what those ads rank on: Google reviews after every install, a managed Google Business Profile, and calls that get answered while you're on a job. Want to see how your reviews and profile compare with the fence companies you'd be bidding against? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Can fence companies run Google Local Services Ads?", "Yes. Google's US category list includes Fencing services, covering fence design, installation, repair and maintenance. You still need to pass Google's checks, and eligibility depends on your area."],
      ["How much do Local Services Ads cost for fence companies?", "Google doesn't publish prices. The Media Captain's August 2025 client data put fencing at about $71 a lead, and SearchLight Digital's February 2026 all-trades average was $53. Prices rise when more companies bid, often in spring."],
      ["Do I pay for repair calls I don't want?", "If the job type is switched on, yes. Google no longer credits leads for job types or areas you don't service, so turn off any fencing job types you don't want to pay for."],
      ["Is Google Guaranteed still available for fence contractors?", "No. Google replaced Google Guaranteed and Google Screened with one Google Verified badge starting October 2025, and the money-back guarantee only covered services booked before December 7, 2025."],
      ["Do Google reviews affect fence Local Services Ads?", "Yes. Google says star rating and number of reviews affect ranking, and they come from your Google Business Profile. Response time and photos count too, next to your bid."],
      ["How do I know if Local Services Ads are worth it?", "Track 60 to 90 days of leads, mark which became sold fences, and divide your spend by fences sold. If that's under the most you'll pay per fence, keep going."],
    ],
  },

  // ---------------------------------------------------------------- 3. Fence company marketing budget
  {
    slug: "fence-company-marketing-budget",
    path: "/guides/fence-company-marketing-budget",
    title: "Fence Company Marketing Budget: Work Back From Fences Sold",
    description: "How much a fence company should spend on marketing: tax data vs agency rules, then work back from your revenue goal to fences, estimates, leads and crews.",
    h1: "How much should a fence company spend on marketing?",
    lede: "There's no fence-specific survey of marketing spend. Tax data for specialty trades shows well under 1% of revenue on advertising, while agency rules of thumb run 5 to 10%. A better answer comes from working backward: revenue goal ÷ average fence = fences, fences ÷ close rate = estimates, estimates ÷ booking rate = leads, and leads × cost per lead = budget. Then check it against how many fences your crews can actually build.",
    eyebrow: "Fence budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a fence marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use percentages as guardrails, not a target. In the example below, $900,000 of new fence work at $4,500 a job needs 200 fences, 667 estimates and about 1,026 leads, roughly 20 a week. A channel mix for that costs about $46,800, or 5.2% of revenue, around $334 per fence from paid sources. Raising your close rate from 30% to 35% cuts 103 leads and 96 estimate trips a year. And spring demand doubles while your crews don't, so put flexible money where you have open install days.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money will turn into fences. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This is the fence version, built from the job up.</p>

<h2>What percentage of revenue should a fence company spend on marketing?</h2>
<p>We couldn't find a survey of what fence companies actually spend. The nearest public numbers:</p>
<ul>
<li><strong>Tax data:</strong> ${COC()} pulled IRS figures for tax year 2023: "other specialty trade contractors", a broad group the study describes as roofing, framing, concrete, finishing and more, reported advertising at 0.48% of receipts on corporate returns; the study gives 0.60% for specialty trades on sole-proprietor returns. Fence isn't named, and advertising on a tax return leaves out a lot (software, signs, staff time), so read it as a floor.</li>
<li><strong>Rules of thumb:</strong> the same study notes an old SBA blog rule of 7 to 8% for small businesses (2013), and agencies commonly quote 5 to 10%.</li>
<li><strong>Monthly ad budgets agencies quote for fence companies:</strong> $750 to $1,500 a month in smaller markets and $3,000+ a month for fence contractors who see results (${VALLEY()}); ${GRAPHED()} says $1,500 to $3,000 a month per service area. Those are ad spend only.</li>
</ul>
<p>What percentages mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>1%</th><th>5%</th><th>8%</th></tr></thead>
<tbody>
<tr><td>$500,000</td><td>$5,000 ($417/mo)</td><td>$25,000 ($2,083/mo)</td><td>$40,000 ($3,333/mo)</td></tr>
<tr><td>$1,000,000</td><td>$10,000 ($833/mo)</td><td>$50,000 ($4,167/mo)</td><td>$80,000 ($6,667/mo)</td></tr>
<tr><td>$2,000,000</td><td>$20,000 ($1,667/mo)</td><td>$100,000 ($8,333/mo)</td><td>$160,000 ($13,333/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a fence company?</h2>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any management fees.</li>
<li>Shared or exclusive leads and lead-site memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Yard signs, truck wraps, door hangers for the neighbors along a new fence line.</li>
<li>Referral thank-yous to pool builders, realtors and past customers.</li>
</ul>
<p>Estimator time is usually a sales cost, not marketing, but it belongs in your cost per sold fence (see below). Decide once and keep it the same every year.</p>

<h2>How to build a fence marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal</strong> from new work (leave out builder contracts you already have).</li>
<li><strong>Average job.</strong> ${BOBVILA()} (updated 2024, citing HomeAdvisor) puts the national average install at $3,059, typically $1,743 to $4,431. Graphed puts installs at $3,000 to $8,000 and repairs at $500 to $1,500. Use your own.</li>
<li><strong>Close rate on estimates</strong> from your quotes.</li>
<li><strong>Lead-to-estimate rate:</strong> the share of calls that book a site visit.</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or the published ranges.</li>
</ol>

<h2>Worked example: $900,000 of new fence work</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Fences needed:</strong> $900,000 ÷ $4,500 average job = <strong>200 fences</strong>.</p>
<p><strong>Estimates needed:</strong> 200 ÷ 30% close rate = <strong>667 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 667 ÷ 65% of leads that book an estimate = <strong>about 1,026 leads</strong>, close to 20 calls a week.</p>
<p><strong>Free-ish leads:</strong> say 30% come from referrals, past customers and neighbors = 308. That leaves <strong>718 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed $1,200/mo)</td><td>300</td><td>$48</td><td>$14,400</td></tr>
<tr><td>Google Local Services Ads</td><td>220</td><td>$71 (${MEDIACAPTAIN("Media Captain fencing figure")})</td><td>$15,620</td></tr>
<tr><td>Google Search ads</td><td>120</td><td>$65 (within agency ranges of $45 to $85)</td><td>$7,800</td></tr>
<tr><td>Yard signs, truck, door hangers along new fence lines</td><td>78</td><td>About $38</td><td>$3,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest close)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>718</strong></td><td></td><td><strong>$46,820 (5.2% of $900K)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per fence:</strong> about 60 of the 200 fences come from the free 30%, so the other 140 cost $46,820 ÷ 140 = <strong>about $334 per sold fence</strong>, roughly 7% of a $4,500 job. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice what drives the total: the number of fences, not the revenue. If your average job is closer to the $3,059 national figure, the same $900,000 takes about 294 fences, so every line in the table grows by roughly half. A repair-heavy company with $500 to $1,500 tickets needs far more jobs for the same revenue, and the percentage climbs. A commercial or ranch fence company with fewer, bigger jobs sees it drop. That's why a flat percentage can mislead you either way.</p>

<h2>Can your crews build what the budget brings in?</h2>
<p>This is where fence budgets differ from most trades. Say two crews each finish about two and a half average residential fences a week across roughly 40 good working weeks: 2 × 2.5 × 40 = 200 fences. That's exactly the goal, with no slack. In our example inputs, spring calls run about double a normal week, and those crews can't double.</p>
<p>${VALLEY("One agency")} suggests spending most heavily March to May, pushing again September to November, and dropping to maintenance December to February. A sharper rule: put flexible ad money where you have open install days. If spring is booked eight weeks out, extra spring spend mostly creates quotes that go cold. Spend it in late summer and fall, and use winter to quote spring jobs early. Our sibling guides on the ${A("/guides/fence-company-slow-season-marketing", "fence slow season")} and the busy season cover both ends.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: close 35% of estimates instead of 30%.</p>
<ul>
<li>Estimates needed: 200 ÷ 0.35 = 571 (down from 667), so <strong>96 fewer estimate trips</strong>. At $75 a trip, that's $7,200 of evenings back.</li>
<li>Leads needed: 571 ÷ 0.65 = 879 (down from 1,026).</li>
<li>Leads to buy or earn after 30% free (264): 615, down from 718, so <strong>103 fewer</strong>.</li>
<li>At the blended paid cost above ($40,820 ÷ 718 = about $57 a lead), that's <strong>about $5,900 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is follow-up. Homeowners get two or three fence quotes, and the one who texts on day 2 and day 7 with a photo of a similar fence is often the one who builds it. See ${A("/guides/fence-estimate-follow-up", "fence estimate follow-up")}.</p>

<h2>Signs your fence budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have gaps in fall, you can't name where last month's fences came from, or one source brings almost all the work.</li>
<li><strong>Too high:</strong> calls go unanswered, quotes go out with no follow-up, or cost per sold fence climbs while fences stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads five other companies also get, while your reviews and past-customer list sit untouched.</li>
</ul>
<p>Track every lead's source from day one (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}) and you'll know which line to cut.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a fence company spend on marketing?", "There's no fence-specific survey. Tax data for specialty trades shows under 1% on advertising, and agency rules of thumb run 5 to 10%. Build your own number by working back from your revenue goal to fences, estimates and leads."],
      ["How many leads does a fence company need?", "Divide your revenue goal by your average job to get fences, divide by your close rate to get estimates, then by the share of calls that book an estimate. Example: 200 fences at 30% close and 65% booking is about 1,026 leads."],
      ["What should a fence company spend on Google Ads each month?", "Agencies quote about $750 to $1,500 a month in smaller markets, $1,500 to $3,000 per service area, and $3,000+ for fence contractors who see results. Those are agency opinions; test, then judge by cost per sold fence."],
      ["Should fence companies spend more in spring?", "Only if crews have room. Spring calls can double while crews can't, so extra spring spend often creates quotes you can't build for weeks. Many owners do better spending in late summer and fall."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate. In the example, going from 30% to 35% cut 103 leads and 96 estimate trips a year. Consistent quote follow-up is the usual fix."],
      ["Should I count estimate trips in my marketing budget?", "Keep them in sales costs in your books, but include them when you compare channels. A source that books lots of site visits that don't sell is more expensive than its lead price shows."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend fence company
  {
    slug: "chatgpt-recommend-fence-company",
    path: "/guides/chatgpt-recommend-fence-company",
    title: "Does ChatGPT Recommend Your Fence Company? A 5-Prompt Test",
    description: "Find out if ChatGPT names your fence company: how AI assistants pick local fence contractors, a 5-prompt test you can run today, and what to fix first.",
    h1: "Does ChatGPT recommend your fence company? How AI picks fence contractors, and a 5-prompt test",
    lede: "Ask ChatGPT for the best fence company in your town and it usually names a handful of businesses, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the fence companies it names tend to have strong Google reviews, the same details everywhere, clear pages for each fence type and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for fence companies",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your fence company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each fence type you build, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a fence company?</h2>
<p>What OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search can work with other search providers and usually rewrites a question into one or more searches.</li>
<li>It may use your approximate location for local results and share it with third-party providers that supply local information.</li>
<li>It ranks results using multiple factors, and placement is not guaranteed.</li>
<li>To show up in ChatGPT search results, a website has to let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for fence companies (15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or memory off) with web search on. Run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best fence companies in [town]?"</strong> The core test.</li>
<li><strong>"A storm knocked down part of my fence and my dog can get out. Who can fix it this week in [town]?"</strong> The urgent version. AI tends to favor companies that clearly say they do repairs and how fast.</li>
<li><strong>"Who installs vinyl privacy fences or aluminum pool fences in [town]?"</strong> Tests whether the AI knows what you build. Use your best-selling fence types.</li>
<li><strong>"Is [your company] a good fence company? What do reviews say?"</strong> Checks whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the company you lose to most] for a cedar privacy fence in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice and score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and fence types match today</td><td>Old phone, wrong town, "wood only" when you do vinyl and aluminum</td></tr>
<tr><td>Review summary fair?</td><td>Matches recent reviews</td><td>Repeats one old complaint about a late crew</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a fence company?</h2>
<div class="callout"><p><strong>Formula:</strong> monthly value = calls that started with an AI answer × close rate × average job.</p>
<p><strong>Example numbers:</strong> start asking every caller "how did you find us?" Say 3 calls a month start with an AI answer, you close 30%, and your average fence is $4,500: 3 × 0.30 × $4,500 = <strong>$4,050 a month</strong>. If a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my fence company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a bare Google profile, a one-page site</td><td>Complete your profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers fencing services")</td><td>Site doesn't say what you build, where</td><td>One page each for wood, vinyl, aluminum, chain-link, pool fences, gates and repairs, with towns</td></tr>
<tr><td>Competitor named from a "best fence companies" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where homeowners look: chamber, BBB, supplier dealer locators, local sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to each one</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or puts text in images</td><td>Allow Googlebot and OAI-SearchBot; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Right primary category (usually Fence contractor), every fence type listed as a service, real install photos, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-fence-companies", "Google Business Profile for fence companies")}.</li>
<li><strong>Reviews, steadily.</strong> BrightLocal also found 82% of consumers read AI-generated review summaries. Reviews that mention the job ("replaced our leaning cedar fence in two days, dog can't get out now") give AI better material than "great service". How: ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "how to get more Google reviews for fence companies")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question answered in plain words, with your name and town.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Supplier and manufacturer dealer locators, pool builder partner pages, a Little League sponsorship that gets written up.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers these steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about fences?</h2>
<p>People ask the questions that come before the call. Each is worth a plain-words page on your site, written for your town:</p>
<ul>
<li>How much does a fence cost per foot in [town]? Give a real range and what moves it: material, height, gates, slope, old fence removal. ${BOBVILA()} lists national per-foot ranges you can compare with your own.</li>
<li>Do I need a permit or HOA approval for a fence in [town]?</li>
<li>How do I know where my property line is before I build?</li>
<li>Wood, vinyl or aluminum: which lasts longest here, and what upkeep does each need?</li>
<li>What fence does my town require around a pool?</li>
<li>How long does an install take, and do I need to be home? Who calls 811 before digging?</li>
</ul>
<p>These favor a local company. You know the town's permit desk, the HOAs and the soil; a lead site doesn't.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often show a phone number or map listing for each company. If that call goes to voicemail while you're setting posts, they tap the next name. Being recommended only pays if the call is answered or texted back within minutes. Our sibling guide on ${A("/guides/missed-call-cost-for-fence-companies", "what missed calls cost fence companies")} does that math.</p>

<h2>How long until AI notices the changes?</h2>
<p>No one publishes a timeline. Profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts monthly, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local fence companies?", "Yes, when it searches the web it often names a few local fence companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. Placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my fence company?", "In a private window with web search on, ask for the best fence companies in your town, who can fix a storm-damaged fence this week, who installs your main fence types, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my fence company?", "Usually because there's little about you online: few reviews, an incomplete Google profile, no pages for each fence type, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler won't show up in ChatGPT search results."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that describe the fence and the town give AI tools better material."],
      ["Is AI search optimization different from SEO for fence companies?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
