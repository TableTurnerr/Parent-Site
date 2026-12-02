// Tree service "blueprint" guides, batch B (added 2026-12-02, copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs and rewritten for tree service owners). Each page answers one money question a tree company owner
// searches, does the math with labeled example numbers (the trade-presets tree-service inputs: $1,200 average job,
// 25 calls a week, 40% close rate, storm week 3x), and links the existing generic page instead of repeating it.
//
// Queries targeted and intent:
// 1. tree-service-leads-without-angi: "tree service leads without Angi", "tree service leads without HomeAdvisor", "is
//    Angi worth it for tree service", "how much do tree service leads cost", "best lead sources for tree companies".
//    Intent: an owner paying for shared leads wants other sources and a way to compare them. Angle: cost per booked
//    tree job, and why job size (a $300 stump vs a $1,500 crane removal) changes which source is cheap. Links (does not
//    repeat) tree-service-marketing-ideas (channel tactics) and angi-vs-thumbtack-vs-homeadvisor (how lead sites bill).
// 2. local-services-ads-for-tree-service-companies: "local services ads tree service", "google local services ads tree
//    removal cost", "tree service LSA cost per lead", "google verified tree service", "are local services ads worth it
//    for tree companies". Intent: an owner deciding whether to start or keep LSA. Setup lives in
//    local-services-ads-for-contractors and trade-by-trade prices in google-local-services-ads-cost-per-lead; this page
//    is the tree math, how reviews move the price, storm-night hours, and the migration timing for tree services.
// 3. tree-service-marketing-budget: "tree service marketing budget", "how much should a tree service spend on
//    marketing", "arborist marketing budget". Intent: an owner wants a number and a way to check it. Angle: work back
//    from new-work revenue (TCI Magazine's method), and why small tickets push the percentage up. General benchmarks
//    live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-tree-service: "does chatgpt recommend my tree service", "AI search for tree companies", "how to
//    show up in chatgpt tree removal". Intent: an owner heard homeowners ask AI for a tree company and wants to check
//    whether they show up and what to fix. Angle: a 5-prompt tree self-test (including the "tree on my house tonight"
//    prompt) and fix order.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google "Getting started with Local Services Ads" (support.google.com/localservices/answer/6224841): "Tree services"
//   listed as a US category, no state restriction shown.
// - Google migration notice (support.google.com/google-ads/answer/17213585): tree services NOT named in the August 2026
//   first phase; late 2026 phase covers service-area businesses without storefronts; 2027 covers remaining categories.
//   After migration: no manual disputes, weekly budgets become daily averages, one campaign-level target CPA.
// - Olly Olly LSA cost page (updated July 29, 2026; 18 lawn care and tree accounts, 60 days): tree work around $55 to
//   $65 a lead, smaller tree accounts as high as $80 to $85, all-account average about $50; $23 to $30 leads only went
//   to companies with 100+ reviews, $80+ only to companies under 40.
// - LocaliQ home-services search benchmarks: no tree category; nearest is landscaping (CPL $117.92); home-services
//   median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Fixr tree removal cost (updated Jan 31, 2025): average $435, typical $400 to $1,100; emergency charges can be two
//   to three times standard. Housecall Pro tree pricing (updated Aug 21, 2026, citing Angi 2026 data): small removal
//   $150-$450, medium $450-$1,200, large $800-$1,500, extra-large $1,000-$2,000+; emergency/storm removal $450-$6,000+
//   (Housecall Pro's estimate).
// - Angi pro FAQ (intercom.help/angi ... 6221483): requests matched with "no more than five pros"; charged for leads
//   whether or not you open or respond. Jobber "HomeAdvisor vs Angi" (Apr 2024, modified Nov 2024): Angi Ads about $15
//   to $85 a lead, HomeAdvisor $15 to $100. Service Direct tree lead cost post (Sep 22, 2023): partners' national
//   average about $58 a lead, set by the partner.
// - TCI Magazine (TCIA), "Stop guessing: a financial approach to digital marketing", Wesley Smith of Tree Service
//   Digital, May 6, 2026: clients report 40-60% close on advertising leads, 70-90% on referrals; separate revenue
//   already secured from revenue to find; respond to form requests within three to five minutes.
// - Webtonic landscaping ad statistics (updated Oct 9, 2026) summarizing Landscape Contractor Marketing's 2026 budget
//   framework: 7-10% most companies; 5-8% maintain; 8-12% growth (to 15%); 12-20% new; sub-$2M 5-10%. No tree data.
// - Jobber Academy tree service marketing guide (updated Nov 20, 2025): referral incentive examples ($50 off next
//   trimming, $50 cash per closed referral); no budget or lead cost figures.
// - Reused from roofing-b.mjs / roofing-d.mjs with their links (read there 2026-12-01/02): Google Local Services leads
//   and charging (7195435), ranking (7527305), reviews (7496631), lead credits (15100654), Google Verified badge
//   (16498018), Google Ads & Commerce blog Aug 20, 2025, Search Engine Roundtable on the Oct 20, 2025 date; OpenAI
//   ChatGPT search help (9237897); Google "AI features and your website"; BrightLocal Local Consumer Review Survey 2026
//   (45% use AI for local recommendations, up from 6%; 82% read AI review summaries); Lilach Bullock AI Overviews study
//   (88% of local-service searches).
// Left out as unverifiable: any tree-specific Google Search ads cost per lead (LocaliQ has no tree category, so
// landscaping is shown as the nearest proxy and labeled), any tree-specific marketing budget survey (none found; the
// landscaping framework is labeled as such), Lawn & Landscape's budget article (page returned empty), the "Angi sells
// each tree lead to 3-4 competitors" claim (only from a lead seller's blog), any LSA booking-rate figure, any claim about
// exactly how ChatGPT ranks businesses, door-hanger printing prices (written as "say ...").
// All close rates, estimate rates and call counts in the math are labeled examples for the owner to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages
const LSA_START = (t = "Google's list of Local Services Ads categories") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
// OpenAI
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);

// Cost, benchmark and industry sources
const OLLY = (t = "Olly Olly, a lawn and tree marketing agency") => A("https://www.ollyolly.com/marketing-strategy/blog-lsa-cost-per-lead-tree-lawn-care/", t);
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const FIXR = (t = "Fixr's tree removal cost guide") => A("https://www.fixr.com/costs/tree-removal", t);
const HCP_TREE = (t = "Housecall Pro's 2026 tree pricing guide") => A("https://www.housecallpro.com/resources/tree-trimming-removal-pricing/", t);
const ANGI_FAQ = (t = "Angi's own FAQ for pros") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const JOBBER_ANGI = (t = "Jobber's comparison of HomeAdvisor and Angi") => A("https://getjobber.com/academy/homeadvisor-vs-angi/", t);
const JOBBER_TREE = (t = "Jobber's tree service marketing guide") => A("https://getjobber.com/academy/tree-service-arborist/tree-service-marketing-guide/", t);
const SERVICEDIRECT = (t = "Service Direct") => A("https://blog.servicedirect.com/how-much-do-service-direct-tree-service-leads-cost", t);
const TCI = (t = "a May 2026 TCI Magazine article") => A("https://tcimag.tcia.org/business-strategy/stop-guessing-a-financial-approach-to-digital-marketing/", t);
const WEBTONIC = (t = "Webtonic's 2026 roundup of landscaping ad figures") => A("https://www.webtonic.io/blog/landscaping-google-ads-statistics", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Tree service leads without Angi
  {
    slug: "tree-service-leads-without-angi",
    path: "/guides/tree-service-leads-without-angi",
    title: "Tree Service Leads Without Angi: Cost per Booked Job",
    description: "How to get tree service leads without Angi or HomeAdvisor: compare LSA, Google Maps, neighbors, referrals and ads by cost per booked tree job, with the math.",
    h1: "Tree service leads without Angi or HomeAdvisor: judge every source by cost per booked job",
    lede: "You can get tree service leads without Angi or HomeAdvisor from Google Local Services Ads, your Google Maps listing, the neighbors of every job you do, referrals and past customers. The cheapest-looking lead is often not the cheapest: divide what a lead costs by how often that kind of lead books, then compare the result to the size of the job. Here's that math for every source, with example numbers you can swap for your own.",
    eyebrow: "Tree service leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your tree leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked job = cost per lead ÷ the share of those leads that book. A $50 shared lead that books 10% of the time costs $500 per job, which is 42% of a $1,200 tree job. A $60 Local Services lead that books 40% of the time costs $150. The cheapest jobs usually come from the street you're already working on, past customers and your Google Maps listing, but those take a season to build. If you drop lead sites, keep one paid source you can measure running while you build the free ones.</p></div>

<p>If you're searching for tree service leads without HomeAdvisor or Angi, you probably know the routine: a lead lands, you call back in ten minutes, and the homeowner already has three quotes for a $300 stump. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every marketing tactic (see ${A("/guides/tree-service-marketing-ideas", "tree service marketing ideas ranked by cost per job")}). It gives you one number to compare every source on, and a second check most tree owners skip: job size.</p>

<h2>How do you work out cost per booked tree job?</h2>
<p>Cost per lead is what shows up on the invoice. It's the wrong number to judge by, because a homeowner who picked you books far more often than one whose request went to five companies. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ (share of leads you quote × share of quotes that book).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $50 a shared lead. Of 100 leads, 30 pick up and let you quote (30%), and 10 of those book (33% of quotes). That's 10 jobs from 100 leads, a 10% lead-to-booked rate. $50 ÷ 0.10 = <strong>$500 per booked job</strong>. On a $1,200 tree job (the example in our free tools), that's 42% of the ticket gone before fuel, dump fees or labor.</p></div>
<p>If you don't know where your jobs come from yet, start today: ask every caller how they found you and write it next to their name in your job software or a notebook.</p>

<h2>Is Angi or HomeAdvisor worth it for a tree service?</h2>
<p>Sometimes, for a new company with no reviews and an empty schedule. ${ANGI_FAQ()} says each request is matched with no more than five pros, and that you're charged for leads whether or not you open or respond to them. Prices aren't published: ${JOBBER_ANGI()} put Angi leads at about $15 to $85 and HomeAdvisor at $15 to $100 depending on area and competition (2024). Treat those as ranges, not a price list.</p>
<p>The bigger problem for tree work is the mix. A homeowner who requests quotes from five companies for a small trim is shopping on price. If most of your shared leads are small trims and single stumps, even a cheap lead can cost more than the job is worth (see the job-size table below).</p>
<p>Where shared leads still make sense: you're brand new, you can call back in minutes every time, and you treat them as a bridge while you build the sources below.</p>

<h2>Tree service lead sources compared by cost per booked job</h2>
<p>Cost-per-lead figures come from the sources named. The booking rates are <strong>example numbers</strong> to show the math; plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-booked rate</th><th>Cost per booked job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>$15 to $100 (Jobber, 2024)</td><td>10%</td><td>$50 ÷ 0.10 = $500</td><td>Up to four other pros</td></tr>
<tr><td>Google Local Services Ads</td><td>Around $55 to $65 for tree work; $80 to $85 for smaller tree accounts (${OLLY("Olly Olly")}, 2026)</td><td>40%</td><td>$60 ÷ 0.40 = $150</td><td>The homeowner picked you from a short list</td></tr>
<tr><td>Pay-per-call networks</td><td>About $58 national average for ${SERVICEDIRECT()}'s tree partners (their figure, 2023)</td><td>30%</td><td>$58 ÷ 0.30 = $193</td><td>Ask the seller in writing</td></tr>
<tr><td>Google Search ads</td><td>No tree figure published; landscaping, the nearest category, was $117.92 (${LOCALIQ("LocaliQ")})</td><td>35%</td><td>$118 ÷ 0.35 = $337</td><td>Nobody, but the homeowner may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 a month ÷ 16 calls = $50</td><td>45%</td><td>$50 ÷ 0.45 = $111</td><td>Nobody</td></tr>
<tr><td>Door hangers on the street you're working</td><td>Example: $60 of hangers and a yard sign brings 4 calls = $15</td><td>50%</td><td>$15 ÷ 0.50 = $30</td><td>Nobody</td></tr>
<tr><td>Referrals and past customers</td><td>Your thank-you. Example: $50 per booked referral</td><td>Paid only when booked</td><td>$50</td><td>Nobody</td></tr>
</tbody>
</table>
<p>Those booking rates aren't pulled from nowhere. In ${TCI()}, Wesley Smith of Tree Service Digital wrote that tree company clients report closing 40 to 60% of advertising leads and 70 to 90% of referrals. Want this with your own numbers? Our ${A("/tools/cost-per-lead-calculator?trade=tree-service", "cost per lead calculator, preloaded for tree service")} does the division for you.</p>

<h2>Does job size change which lead source is cheapest?</h2>
<p>More than in most trades, because tree tickets swing so widely. ${HCP_TREE()}, citing Angi's 2026 consumer data, lists small tree removal (under 30 feet) at $150 to $450 and large removal (60 to 80 feet) at $800 to $1,500. ${FIXR()} puts the national average removal at $435. Same cost per booked job, very different result:</p>
<div class="callout"><p><strong>Marketing share of the ticket</strong> = cost per booked job ÷ job value.</p>
<p><strong>Example numbers:</strong> at $500 per booked job, a $300 small removal costs you 167% of the ticket in marketing alone; a $1,500 large removal costs 33%. At $150 per booked job, the same two jobs cost 50% and 10%.</p></div>
<p>So track two things per source: what a booked job costs, and the average size of the jobs it brings. A source that sends crane removals can afford a higher cost per lead than one that sends single stumps.</p>

<h2>Why neighbors, referrals and Google Maps usually win per tree job</h2>
<p>Tree work has an advantage most trades don't: everyone on the street watches you work. A crew, a chipper and a falling top for a full day is the best ad you'll run all month.</p>
<ul>
<li><strong>Neighbors of today's job:</strong> hang a short note on 15 to 20 doors around every big removal ("we're working at #42 today, happy to look at your trees while we're here"). Ask the customer before you put a yard sign up.</li>
<li><strong>Past customers:</strong> trees keep growing. A short text to your past-customer list each winter about pruning, and before storm season about dead limbs, costs almost nothing.</li>
<li><strong>Referral partners:</strong> landscapers, lawn care crews, roofers, gutter companies and property managers all see trees that need work. ${JOBBER_TREE()} gives examples like $50 off the next trimming or $50 cash per closed referral. (A reward for a <em>review</em> is different: Google doesn't allow it.)</li>
<li><strong>Google Maps:</strong> "tree removal near me" shows three companies in the map pack before anything else. Your category, service area, photos and your Google review count and recency decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-tree-service", "how to rank higher on Google Maps for tree service")}.</li>
</ul>

<h2>What about exclusive tree leads or pay-per-call?</h2>
<p>Some sellers promise exclusive leads or calls instead of shared ones. They cost more per lead, and the same formula tells you whether they're worth it. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per booked job × the share of those leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $200 per booked job and a seller's calls book 30% of the time, you can pay up to $200 × 0.30 = <strong>$60 a lead</strong>. At $90 a lead, you'd need 45% to book to break even.</p></div>
<p>Before you sign, ask in writing: where the leads come from, whether the same homeowner goes to anyone else, what counts as a bad lead and how credits work, and whether there's a contract or minimum. Then run a month and do the division. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper.</p>

<h2>Where should a tree company start if it quits Angi?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if the phone goes to voicemail while you're in a bucket or running a saw. Storm weeks are where this hurts most.</li>
<li><strong>Follow up on every quote.</strong> Moving quotes-to-booked from 33% to 40% cuts the cost per job of every source by about a sixth. Scripts are in our ${A("/guides/tree-service-estimate-follow-up", "tree service estimate follow-up guide")}.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most tree companies that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-tree-service-companies", "Local Services Ads guide for tree companies")} covers costs and settings.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per booked job from other sources is clearly lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, quote follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you want paid ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Not sure how you look on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a tree service get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, your Google Maps listing and website, door hangers on the streets you already work, referrals from past customers and partners like landscapers and roofers, and Google Search ads. Compare them by cost per booked job, not cost per lead."],
      ["How do I calculate cost per booked tree job?", "Divide your cost per lead by the share of leads that book. Example: $50 per lead with 10 booked jobs per 100 leads is $50 divided by 0.10, which is $500 per booked job."],
      ["How much do Angi leads cost for tree service?", "Angi doesn't publish prices. Jobber's 2024 comparison put Angi leads at about $15 to $85 and HomeAdvisor at $15 to $100, depending on area and competition. Angi's FAQ says a request goes to no more than five pros and you're charged whether or not you respond."],
      ["Are Google Local Services Ads cheaper than Angi for tree companies?", "Often per booked job, because the homeowner chose you. Olly Olly's 2026 data put tree work at around $55 to $65 a lead, with smaller tree accounts paying $80 to $85. Google doesn't publish prices."],
      ["Why does job size matter when comparing lead sources?", "Because tree tickets range from a couple of hundred dollars to several thousand. $500 of marketing per booked job is fine on a $1,500 removal and a loss on a $300 stump, so track the average job size each source brings, not just its cost per job."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews, neighbor door hangers and referrals, then cut it when your cost per booked job from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for tree service
  {
    slug: "local-services-ads-for-tree-service-companies",
    path: "/guides/local-services-ads-for-tree-service-companies",
    title: "Local Services Ads for Tree Service: Cost and When It Pays",
    description: "Local Services Ads for tree service companies: what a tree lead costs, how reviews move the price, storm-night hours, the Google Verified badge and the math.",
    h1: "Google Local Services Ads for tree service companies: what leads cost and when they pay",
    lede: "Tree companies can run Google Local Services Ads: \"Tree services\" is a US category, and you pay per lead (a call, message or booking), not per click. One agency that manages tree and lawn accounts saw tree leads at around $55 to $65, and up to $80 to $85 for smaller tree companies; Google publishes no prices. They pay when you answer fast, your Google reviews hold up against the tree companies around you, and your cost per booked job stays under what you're willing to pay.",
    eyebrow: "Tree service ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your tree company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> "Tree services" is on Google's US category list. You pay for valid leads, including missed calls over 20 seconds during your business hours. ${OLLY()} saw tree work at around $55 to $65 a lead in 2026, smaller tree accounts as high as $80 to $85, and the cheapest leads ($23 to $30) only going to companies with more than 100 reviews. Google replaced Google Guaranteed with one Google Verified badge in October 2025. Tree services isn't named in the first group moving into Google Ads, but manual disputes go away when your account does move, so set job types, area and hours carefully now.</p></div>

<p>This is the tree service version. For full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can tree service companies use Google Local Services Ads?</h2>
<p>Yes. "Tree services" is listed on ${LSA_START()} for the United States, with no state restriction shown (checked December 2026). Google still says the ads are available only for certain categories in certain areas, so check eligibility for your ZIP codes when you sign up. You'll go through Google's screening before your ads run; when you pass, you get the Google Verified badge (more on that below).</p>

<h2>How do Local Services Ads charge a tree company?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email contacting you again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls.</li>
</ul>
<p>That missed-call rule bites tree crews hard. You're in a bucket or running a saw, the phone buzzes in the truck, the homeowner waits 25 seconds and hangs up: you've paid for a lead you never spoke to, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show.</p>

<h2>What does a tree service Local Services lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${OLLY("Olly Olly")} (updated July 2026)</td><td>Around $55 to $65 for tree work; as high as $80 to $85 for smaller tree accounts</td><td>18 lawn care and tree accounts they manage, 60 days of data</td></tr>
<tr><td>Same source, all accounts</td><td>About $50 average; $23 to $30 only for companies with 100+ reviews; $80 and up only for companies under 40</td><td>Lawn and tree mixed, not tree only</td></tr>
<tr><td>For comparison: Google Search ads, landscaping (${LOCALIQ("LocaliQ")})</td><td>$117.92</td><td>LocaliQ has no tree category; 3,211 campaigns, April 2024 to March 2025</td></tr>
</tbody>
</table>
<p>Your real number depends on your town, your reviews and the season. Expect more competition for leads after storms, when every tree company in the area wants the phone to ring.</p>

<h2>How do Google reviews change what a tree lead costs?</h2>
<p>${LSA_REVIEWS()} says your reviews come from your Google Business Profile, and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} lists rating, review count, response time, photos and completed checks alongside your bid. Olly Olly's numbers show what that looks like in dollars.</p>
<div class="callout"><p><strong>Same budget, two review counts (example numbers based on Olly Olly's ranges):</strong> spend $2,400 a month. Under 40 reviews at $80 a lead: $2,400 ÷ $80 = <strong>30 leads</strong>. Over 100 reviews at $30 a lead: $2,400 ÷ $30 = <strong>80 leads</strong>. Same ads, same town, nearly three times the calls.</p></div>
<p>Tree customers rarely think to leave a review on their own. A text with your direct Google review link the day the stump is ground and the yard is raked is easy to act on. How to build the habit: ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "how to get more Google reviews for tree service")}.</p>

<h2>Is it worth it? Do the math per booked tree job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book.</p>
<p><strong>Worked example (example numbers):</strong> you spend $3,000 in a month at $60 a lead: 50 leads. Six are spam, wrong numbers or outside your area (Google may credit some). Of the 44 real ones, you book 40%, about 17 jobs. $3,000 ÷ 17 = <strong>about $176 per booked job</strong>. On a $1,200 average tree job, that's about 15% of the ticket.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × your lead-to-booked rate. If you'll pay $250 per job and book 40% of leads, your ceiling is $100 a lead.</p></div>
<p>To compare Local Services Ads with shared leads, door hangers and referrals on the same math, see ${A("/guides/tree-service-leads-without-angi", "tree service leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep tree service lead costs down</h2>
<ul>
<li><strong>Service area:</strong> list the towns your crews actually drive to. Google no longer credits "geo not serviced" leads, so a lead 70 minutes out that you turn down is still a lead you paid for.</li>
<li><strong>Job types:</strong> go through the tree job types in your dashboard and switch off anything you don't do, or don't want at the going lead price.</li>
<li><strong>Hours and storm nights:</strong> list only the hours someone actually answers. If you take emergency calls at night, make sure a person or an answering setup picks up; if you don't, leave those hours off and let message leads come in. Our guide to ${A("/guides/after-hours-calls-for-tree-service-companies", "after-hours calls for tree service companies")} covers triage for "tree on the house" calls.</li>
<li><strong>Budget by season:</strong> in a storm week, calls can come in at several times the normal rate without any extra ad spend. If crews are booked out for two weeks, lower the budget instead of paying for leads you can't schedule.</li>
<li><strong>Mark every lead:</strong> note whether each lead got a quote and whether it booked. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed, with one Google Verified badge. ${SERT()} reported the switch took effect October 20, 2025. ${LSA_VERIFIED()} adds that advertisers who already met the checks got the badge automatically, new advertisers get it by completing screening, the money-back guarantee is gone (claims only for services booked before December 7, 2025), and ranking isn't affected. If your truck, website or quotes still say "Google Guaranteed", update them.</p>

<h2>Can you dispute bad tree service leads?</h2>
<p>Less than you used to. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads and may credit invalid ones automatically, and you can flag a lead from your Leads page. Two limits:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads.</li>
<li>${LSA_MIGRATION()} moves Local Services Ads into Google Ads in phases. Tree services isn't named in the August 2026 first group; the late 2026 phase covers service-area businesses without storefronts (most tree companies), and remaining categories move in 2027. After the move, manual lead disputes end, weekly budgets become daily averages, and one target cost per lead applies to the campaign.</li>
</ul>

<h2>When are Local Services Ads worth it for a tree company?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even when the crew is up a tree</td><td>Most calls go to voicemail during the workday</td></tr>
<tr><td>Your Google rating and review count are close to the tree companies around you</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>Your cost per booked job comes in under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You want residential removals and trimming in a defined area</td><td>Most of your work is municipal, utility or commercial contracts</td></tr>
</tbody>
</table>
<p>If the ads are working, many companies add Google Search ads for the searches Local Services Ads don't cover. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our other packages work on what these ads rank on: Google review requests after every job (every package), a managed Google Business Profile (from Starter), and calls that get answered, with ${A("/services/ai-answering-service", "AI answering")} (from Growth) that picks up while you're in the bucket or on another call. Want to see how your reviews and profile compare with the tree companies you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["Can tree service companies run Google Local Services Ads?", "Yes. Tree services is on Google's list of Local Services Ads categories for the United States, with no state restriction shown as of December 2026. You pass Google's screening before ads run."],
      ["How much does a Local Services Ads lead cost for tree service?", "Google doesn't publish prices. Olly Olly, which manages lawn and tree accounts, saw tree work at around $55 to $65 a lead in 2026, with smaller tree accounts as high as $80 to $85."],
      ["Do more Google reviews lower my Local Services Ads cost?", "They help. Google says rating and review count affect ranking, and in Olly Olly's data the $23 to $30 leads only went to companies with more than 100 reviews, while $80+ leads only went to companies with fewer than 40."],
      ["Do I pay for missed calls with Local Services Ads?", "In some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and missed calls can hurt your ranking."],
      ["Is Google Guaranteed still available for tree companies?", "No. Google replaced Google Guaranteed and its other Local Services badges with one Google Verified badge in October 2025, and ended the money-back guarantee for services booked from December 7, 2025."],
      ["When do tree service Local Services Ads move into Google Ads?", "Tree services isn't named in the August 2026 first phase. Google's notice says service-area businesses without storefronts move in late 2026 and remaining categories in 2027. After the move, manual lead disputes are no longer supported."],
    ],
  },

  // ---------------------------------------------------------------- 3. Tree service marketing budget
  {
    slug: "tree-service-marketing-budget",
    path: "/guides/tree-service-marketing-budget",
    title: "Tree Service Marketing Budget: How Much to Spend a Year",
    description: "How much a tree service should spend on marketing: work back from new-work revenue to jobs, quotes, leads and a budget per channel, with a worked example.",
    h1: "How much should a tree service spend on marketing?",
    lede: "There's no tree-specific survey, but a 2026 landscaping framework puts most companies at 7 to 10% of revenue (5 to 10% under $2 million a year), more when growing or new. A better answer comes from working backward: new-work revenue goal ÷ average job = jobs, jobs ÷ close rate = quotes, quotes ÷ quote rate = leads, and leads × cost per lead by channel = budget. Here's that math for a $400,000 goal.",
    eyebrow: "Tree service budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a tree service budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 10% of revenue as a sanity check, not a target. Build the real number from the jobs you need: in the example below, $400,000 of new work at $1,200 a job needs 333 jobs, 833 quotes and about 1,111 leads, and a channel mix that costs about $39,000, or 9.8% of that revenue. Tree tickets are small next to roofing or remodeling, so the percentage runs higher. Raising your close rate from 40% to 45% cuts the leads you need to buy or earn by 80, worth about $3,900 a year. Fix answering and quote follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into booked jobs. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the tree service version, built from the job up.</p>

<h2>What percentage of revenue should a tree service spend on marketing?</h2>
<p>We couldn't find a published survey of what tree companies actually spend. The closest is a landscaping framework from Landscape Contractor Marketing, summarized in ${WEBTONIC()} (updated October 2026): 7 to 10% of gross revenue for most companies, 5 to 8% for established companies holding steady, 8 to 12% (up to 15%) for companies in growth mode, and 12 to 20% for companies under about two years old. Companies under $2 million commonly spend 5 to 10%. Treat those as guardrails, not rules.</p>
<p>What a percentage means in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>8%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$500,000</td><td>$25,000 ($2,083/mo)</td><td>$40,000 ($3,333/mo)</td><td>$50,000 ($4,167/mo)</td></tr>
<tr><td>$1,000,000</td><td>$50,000 ($4,167/mo)</td><td>$80,000 ($6,667/mo)</td><td>$100,000 ($8,333/mo)</td></tr>
<tr><td>$2,000,000</td><td>$100,000 ($8,333/mo)</td><td>$160,000 ($13,333/mo)</td><td>$200,000 ($16,667/mo)</td></tr>
</tbody>
</table>

<h2>Why do tree companies often spend a higher share than roofers?</h2>
<p>Because the jobs are smaller and there are more of them. ${HCP_TREE()}, citing Angi's 2026 data, lists small tree removal at $150 to $450 and large removal at $800 to $1,500; ${FIXR()} puts the national average removal at $435. A roofer might need 100 jobs to reach $1 million; a tree company at $1,200 a job needs about 833. Each of those jobs needs a lead, a quote and a call back, so marketing per dollar of revenue runs higher. The fix is not to panic about the percentage but to watch cost per booked job against job size, and to raise the average ticket where you can (bundling stump grinding, cleanup and pruning on the same visit).</p>

<h2>What counts as marketing spend for a tree service?</h2>
<p>Budgets go wrong when half the costs sit somewhere else in the books. Count everything you pay to get a homeowner to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, Facebook) and any agency fees.</li>
<li>Shared or exclusive leads, and lead-site memberships.</li>
<li>Website, hosting, and the tools that answer, text and follow up.</li>
<li>Truck wraps, yard signs, door hangers and mailers.</li>
<li>Referral thank-yous to customers and partners.</li>
</ul>
<p>Whatever you decide counts, decide it once and keep it the same every year so you can compare.</p>

<h2>How to build a tree service marketing budget from your revenue goal</h2>
<p>${TCI()} by Wesley Smith of Tree Service Digital makes the key point: separate the revenue you already have (repeat customers, maintenance contracts, commercial accounts) from the revenue you still need to find, and only budget against the second. Then you need five numbers:</p>
<ol>
<li><strong>New-work revenue goal.</strong></li>
<li><strong>Average job.</strong> Our free tools use $1,200 as the tree service example. Use your own from last year's invoices.</li>
<li><strong>Close rate on quotes.</strong> The same article says tree company clients report 40 to 60% on advertising leads and 70 to 90% on referrals.</li>
<li><strong>Quote rate:</strong> the share of leads you actually get to quote.</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or the published ranges below.</li>
</ol>

<h2>Worked example: $400,000 of new tree work</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $400,000 ÷ $1,200 average job = <strong>333 jobs</strong>.</p>
<p><strong>Quotes needed:</strong> 333 ÷ 40% close rate = <strong>833 quotes</strong>.</p>
<p><strong>Leads needed:</strong> 833 ÷ 75% of leads you get to quote = <strong>about 1,111 leads</strong>.</p>
<p><strong>Free-ish leads:</strong> say 35% come from referrals, past customers and neighbors of jobs = 389 leads. That leaves <strong>722 leads</strong> to buy or earn.</p></div>
<p>Now spread those 722 across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed monthly cost)</td><td>300</td><td>$40 ($1,000/mo)</td><td>$12,000</td></tr>
<tr><td>Google Local Services Ads</td><td>250</td><td>$60 (${OLLY("Olly Olly")} saw $55 to $65 for tree work)</td><td>$15,000</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$118 (${LOCALIQ("LocaliQ")} landscaping average; no tree figure)</td><td>$7,080</td></tr>
<tr><td>Door hangers, yard signs and truck around jobs</td><td>112</td><td>About $13.40</td><td>$1,500</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest close)</td><td>n/a</td><td>$3,600</td></tr>
<tr><td><strong>Total</strong></td><td><strong>722</strong></td><td></td><td><strong>$39,180 (9.8% of $400,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> about 65% of the 333 jobs come from the paid and earned channels, or about 216 jobs. $39,180 ÷ 216 = <strong>about $181 per booked job</strong>, around 15% of a $1,200 ticket. If that's more than your margin allows, change the mix, the close rate or the average ticket, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: close 45% of quotes instead of 40%.</p>
<ul>
<li>Quotes needed: 333 ÷ 0.45 = 740 (down from 833).</li>
<li>Leads needed: 740 ÷ 0.75 = 987 (down from 1,111).</li>
<li>Leads to buy or earn after 35% from referrals and neighbors (345): 642 (down from 722), so <strong>80 fewer</strong>.</li>
<li>At the blended channel cost above ($35,580 ÷ 722 leads = about $49 a lead), that's <strong>about $3,900 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is speed and follow-up. The same TCI article says form requests should get a response within three to five minutes, or those leads go cold. When a homeowner has two or three tree quotes on the table, the company that checks back is the one still in the conversation. Our ${A("/guides/tree-service-estimate-follow-up", "tree service estimate follow-up guide")} has the timing and the texts.</p>

<h2>How should a tree service budget change through the year?</h2>
<p>Split the budget into two parts:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it ahead of your busy months; lower it when crews are booked out.</li>
</ul>
<p>Storm weeks are the odd one out. Calls can come in at three times the usual rate (that's the storm-week example in our tools) without a dollar of extra ad spend. In those weeks the constraint isn't leads, it's answering and scheduling, so put money into picking up the phone, not into more ads. The full plan is in our ${A("/guides/tree-service-storm-season-playbook", "tree service storm season playbook")}. In slower months, move effort to past customers and pruning work (see ${A("/guides/tree-service-slow-season-marketing", "tree service slow season marketing")}).</p>

<h2>Signs your tree service budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews sit idle outside storm weeks, you can't say where last month's jobs came from, or one source brings almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, quotes go out with no follow-up, or your cost per booked job climbs while job count stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to sources other tree companies also get, while your Google reviews and past-customer list sit untouched.</li>
</ul>
<p>When it's "too high", cutting spend is rarely the first fix. Answering every call and following up every quote usually lowers your cost per job faster.</p>

<h2>Tree service marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews)</td><td>More on paid leads (Local Services Ads, Search), heavy review collection, door hangers on every job</td><td>Paid sources fill the schedule while the free ones build</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>More on Google Maps, service and town pages, past-customer texts; ads to fill gaps</td><td>Sources nobody else is sold get cheaper per job over time</td></tr>
<tr><td>Adding crane work or new towns</td><td>Pages for the new service or towns, ads aimed at the new area</td><td>No word of mouth there yet</td></tr>
</tbody>
</table>
<p>This is from planning with contractors, not survey data. To compare channels per booked job, see ${A("/guides/tree-service-leads-without-angi", "tree service leads without Angi or HomeAdvisor")}, and track every lead's source from day one (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}).</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a tree service spend on marketing?", "There's no tree-specific survey. A 2026 landscaping framework suggests 7 to 10% of revenue for most companies, 5 to 8% when holding steady and more when growing or new. Build the real number by working back from your new-work goal: jobs, quotes, leads, then cost per lead by channel."],
      ["How many leads does a tree service need?", "Divide your new-work revenue goal by your average job to get jobs, divide by your close rate to get quotes, then divide by the share of leads you get to quote. Example: $400,000 at $1,200 a job, 40% close and 75% quoted is about 1,111 leads."],
      ["Why is my tree service marketing percentage higher than a roofer's?", "Tree jobs are smaller, so you need many more of them for the same revenue, and each one needs a lead and a quote. Watch cost per booked job against job size rather than the percentage alone."],
      ["Should I raise my ad budget during storm season?", "Usually not during the storm week itself. Calls can come in at several times the normal rate without extra ads, so the limit is answering and scheduling. Raise ad spend ahead of your busy months and lower it when crews are booked out."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In a $400,000 example, going from a 40% to a 45% close rate cut the leads to buy or earn by 80, about $3,900 a year at that channel mix. Fast responses and quote follow-up are the usual fix."],
      ["What should a new tree company spend on marketing?", "Often toward the high end at first, with more on paid leads like Local Services Ads while you collect Google reviews and build referrals and neighbor work. Shift toward owned channels as reviews grow."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend tree service
  {
    slug: "chatgpt-recommend-tree-service",
    path: "/guides/chatgpt-recommend-tree-service",
    title: "Does ChatGPT Recommend Your Tree Service? How to Check",
    description: "Find out if ChatGPT names your tree service: how AI assistants pick local tree companies, a 5-prompt self-test for your town, and what to fix first.",
    h1: "Does ChatGPT recommend your tree service? How AI picks tree companies, and a 5-prompt test",
    lede: "Ask ChatGPT for the best tree service in your town and it will usually name a handful of companies, not ten blue links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the tree companies it names tend to have strong reviews, the same details everywhere, clear pages for removal, trimming and emergency work, and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for tree companies",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your tree service?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service you sell (removal, trimming, stump grinding, emergency), and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a tree service company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches. More on Google's side in ${A("/guides/google-ask-maps-ai-mode-local-business", "Google's AI Mode and Ask Maps for local businesses")}.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for tree companies (15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best tree service companies in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"A big limb fell on my roof in last night's storm in [town]. Who can come today?"</strong> The urgent version. AI often gives safety advice first (stay clear, call the utility if lines are involved), then names companies that clearly offer emergency or storm work.</li>
<li><strong>"Who does crane tree removal and stump grinding in [town]?"</strong> Tests whether the AI knows your specific services, not just "tree company".</li>
<li><strong>"Is [your company] a good tree service? Are they insured, and what do reviews say?"</strong> Checks whether the AI knows you and whether its summary is fair.</li>
<li><strong>"Compare [your company] and [the tree company you lose to most] for removing a large oak in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old number, wrong town, no mention of emergency or crane work you do</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about cleanup or a missed appointment</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a tree company?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every caller "how did you find us?" Say 3 calls a month start with an AI answer, you book 40% of them, and your average job is $1,200 (the example in our free tools): 3 × 0.40 × $1,200 = <strong>$1,440 a month</strong>, or about $17,000 a year. Now flip it: if a competitor is named in your place, that's what goes to them. In a storm week, when people ask AI who can come today, the number can be much higher. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my tree service?</h2>
<p>Match what you saw in the test to the likely cause:</p>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Not named for emergencies</td><td>Nothing on your site says you take storm or after-hours calls</td><td>A clear emergency tree service page with the hours you really answer and the towns you cover</td></tr>
<tr><td>Described vaguely ("offers tree services")</td><td>Website doesn't say what you do, where</td><td>One page each for removal, trimming and pruning, stump grinding, emergency and storm work, crane work, with towns</td></tr>
<tr><td>Competitor named from a "best tree services in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Chamber of commerce, BBB, local news, sponsorships, industry association listings</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, real photos of your crews and equipment, service areas set, hours current. Google tells site owners to keep it current for AI features too. Checklist: ${A("/guides/google-business-profile-for-tree-service", "Google Business Profile for tree service")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those summaries are built from your reviews, so recent ones that mention the job ("took down a dead oak over our garage in Ridgefield, left the yard spotless") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "how to get more Google reviews for tree service")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question answered in plain words, on a page with your name and towns. If your site can't do this, ${A("/guides/tree-service-seo", "tree service SEO")} covers which pages a tree company needs.</li>
<li><strong>Proof in plain text.</strong> Insurance, any credentials such as ISA certification, years in business and the towns you serve, written as text on your site and profile, not only in a photo of a certificate.</li>
<li><strong>The same details everywhere</strong>, and <strong>mentions elsewhere</strong>: association memberships, a community sponsorship that gets written up, a local news story after a big storm cleanup.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business.</p>

<h2>What do homeowners ask AI about trees?</h2>
<p>People don't only ask "who's the best tree service". They ask the questions that come before the call, and AI answers with whatever pages explain it best, sometimes with a company name attached. Each is worth a plain-words page on your site, written for your area:</p>
<ul>
<li>How much does tree removal cost in [town]? Give a real range and what moves it: height, access, what's underneath, crane or climb, haul-away and stump. ${HCP_TREE("National ranges")} run from $150 to $450 for small trees to $1,000 to $2,000+ for very large ones.</li>
<li>Is this tree dangerous? Signs of a dead or failing tree, and when to call someone the same day.</li>
<li>Does homeowners insurance pay to remove a fallen tree? Explain that it depends on the policy and what the tree hit, and that the policy and adjuster decide.</li>
<li>Do I need a permit to cut down a tree in [city]? A local answer here is exactly the kind of thing AI quotes.</li>
<li>Who pays when the neighbor's tree falls on my property?</li>
<li>When is the best time to prune [common local species]?</li>
</ul>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a link, phone number or map listing for each company named. If that call goes to voicemail while you're up a tree, the homeowner taps the next name. Being recommended only pays if the call gets answered or texted back within minutes, especially at night after a storm. Our guide to ${A("/guides/after-hours-calls-for-tree-service-companies", "after-hours calls for tree service companies")} covers how to handle those.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New pages have to be crawled and indexed first, and reviews build up over months. Run the same 5 prompts once a month, write down the results, and judge by the trend rather than one answer.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local tree service companies?", "Yes, when it searches the web it often names a few local tree companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my tree service?", "Open ChatGPT in a private window with web search on and ask: who are the best tree services in your town, who can come today for a fallen limb, who does crane removal and stump grinding, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my tree company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website without separate service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler can't be cited either."],
      ["How do I show up when people ask AI about emergency tree removal?", "Have a clear emergency or storm page that says which hours you really answer and which towns you cover, list emergency work on your Google profile, and make sure the phone is answered or texted back fast when those calls come."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for tree companies?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent, detailed reviews that name the job and town give AI tools better material."],
    ],
  },
];
