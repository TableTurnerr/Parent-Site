// Concrete contractor "blueprint" guides, batch B (added 2026-12-02, copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs and rewritten for concrete and flatwork owners). Each page answers one money question a concrete owner
// searches, does the math with labeled example numbers (the trade-presets concrete-contractors inputs: $4,500 average job,
// 15 calls a week, 30% close rate, spring rush 2x), and links the existing generic page instead of repeating it.
// Concrete-specific thread through all four: you drive out to measure every job, so estimate time is a real cost, and the
// pour season (spring and summer) caps how many jobs a crew can take.
//
// Queries targeted and intent:
// 1. concrete-leads-without-angi: "concrete leads without Angi", "concrete leads without HomeAdvisor", "is Angi worth it
//    for concrete contractors", "how to get concrete leads", "best lead sources for concrete contractors". Intent: an owner
//    paying for shared leads that turn into price-shopping estimate trips wants cheaper sources and a way to compare them.
//    Angle: cost per POURED job including estimate drive time. Links (does not repeat) concrete-contractor-marketing-ideas,
//    angi-vs-thumbtack-vs-homeadvisor, why-angi-thumbtack-leads-only-want-cheap-prices, exclusive-vs-shared-leads.
// 2. local-services-ads-for-concrete-contractors: "local services ads concrete contractor", "google guaranteed concrete",
//    "can concrete contractors use local services ads", "concrete LSA cost per lead". Intent: an owner asking whether LSA
//    is open to them and whether it pays. Angle: Google's US category list has no concrete category; which real categories
//    might fit (General contractor, Foundations services), what those leads cost, and the Search-ads fallback. Setup steps
//    stay in local-services-ads-for-contractors and trade prices in google-local-services-ads-cost-per-lead.
// 3. concrete-marketing-budget: "concrete contractor marketing budget", "how much should a concrete company spend on
//    marketing". Intent: an owner wants a number and a way to check it. Angle: tax-return data (about 0.5% on advertising)
//    vs agency rules of thumb (5-10%), then work back from the revenue goal, capped by estimate hours and pour weeks.
//    General benchmarks live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-concrete-contractor: "does chatgpt recommend concrete contractors", "AI search for concrete
//    companies", "how to show up in chatgpt concrete". Intent: an owner heard homeowners ask AI for a concrete contractor
//    and wants to check whether they show up and what to fix. Angle: a 5-prompt concrete self-test and fix order.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google Local Services Ads category list (support.google.com/localservices/answer/12174778) and "Getting started"
//   (answer/6224841): no concrete, masonry, paving or driveway category in the US list; "General contractor" and
//   "Foundations services" listed (foundations description: installing, raising, repairing; waterproofing basements and
//   crawl spaces); LSA available only in certain categories, eligibility varies by area.
// - Google migration notice (support.google.com/google-ads/answer/17213585): August 2026 phase covers select home and
//   storefront service advertisers including plumbing, HVAC and roofing (fact-check 2026-12-02 confirmed only these
//   three names); late 2026 covers service-area businesses without storefronts and custom bidding/booking; 2027
//   remaining categories. After migration: no manual disputes, no manual max cost per lead, one campaign target CPA,
//   weekly budget becomes a daily average, verified badge transfers.
// - LocaliQ home-services search benchmarks: "Construction & Contractors (General)" CPL $165.67, CPC $5.31, CVR 2.61%,
//   CTR 6.48%; home-services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025. No concrete category.
// - 99 Calls "LSA cost per lead by industry" (published May 7, 2026, updated Nov 29, 2026): general contracting $50.17 a
//   lead, Q1 2026 data; the 3,367 leads and $176,892 spend are the whole dataset, not general contracting. Vendor figure.
// - Fast Digital Marketing LSA cost page: SearchLight Digital Feb 2026 all-trades LSA average $53 (888 contractors,
//   $6.72M spend). No concrete or general contractor figure there.
// - CO Consulting "Construction Company Marketing Budget: 2026 Data and Calculator" (Christoph Olivier, Nov 12, 2026):
//   IRS Statistics of Income tax year 2023, "other specialty trade contractors" (includes concrete) advertising 0.48% of
//   receipts (corporations), 0.60% (sole proprietors); SBA community blog rule of thumb 7-8% for small businesses (2013).
// - Fixr concrete driveway guide (updated Jan 31, 2025): $5,184 average for 24x24 ft, 5 in. broom finish; $3,460-$6,910
//   range; $6-$20 a sq ft by finish; last 20+ years; wait at least a week before driving on it.
// - Fixr stamped concrete patio guide (updated Jan 31, 2025): $3,073 average for 200 sq ft.
// - Angi lead FAQ (intercom.help/angi ... 6221483): charged when both sides show interest, whether or not you respond;
//   matched with no more than five pros; fees vary by task, location and demand (no price list).
// - Reused with their links, read 2026-12-01/02 for the roofing and concrete-marketing-ideas pages: Google Local Services
//   leads and charging (7195435), ranking (7527305), reviews (7496631), lead credits (15100654), Google Verified badge
//   (16498018), Google Ads & Commerce blog Aug 20, 2025; OpenAI ChatGPT search help (9237897); Google "AI features and your
//   website"; BrightLocal Local Consumer Review Survey 2026 (45% used AI for local recommendations, up from 6%; 82% read AI
//   review summaries); Lilach Bullock AI Overviews study (88% of local-service searches); Thumbtack lead price help page;
//   ACI 306R-16 preview. Fact-check 2026-12-02: the Thumbtack page and the ACI PDF could not be read as text, so the
//   Thumbtack pricing description and ACI's 40°F definition were cut; both are linked without specific claims.
// Left out as unverifiable: any Angi, HomeAdvisor or Thumbtack price for concrete leads (no published or concrete-specific
// figure found; examples use "say" numbers), any LSA cost per lead for a concrete category (none exists), which job types
// sit under General contractor or Foundations services in a given market (Google's pages don't list them), per-category
// screening requirements, any concrete-specific marketing-percentage survey (none found), and how exactly ChatGPT ranks
// businesses. All close rates, visit rates, call counts and channel splits in the math are labeled examples.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google Local Services (read 2026-12-02)
const LSA_CATS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_START = (t = "Google's getting-started page") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
// Google Search / Business Profile / AI
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
// OpenAI
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
// Cost, price and survey sources
const LOCALIQ = (t = "LocaliQ's home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const CALLS99 = (t = "99 Calls") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const FASTDM = (t = "SearchLight Digital's February 2026 figure, compiled by Fast Digital Marketing") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const COC = (t = "CO Consulting's 2026 construction marketing budget study") => A("https://christopholivierconsulting.com/?p=22560", t);
const FIXR_DRIVE = (t = "Fixr's concrete driveway cost guide") => A("https://www.fixr.com/costs/concrete-driveway-paving", t);
const FIXR_PATIO = (t = "Fixr's stamped concrete patio guide") => A("https://www.fixr.com/costs/lay-stamped-concrete-patio", t);
const ANGI_FAQ = (t = "Angi's lead FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const TT_PRICES = (t = "Thumbtack's help page on lead prices") => A("https://help.thumbtack.com/article/set-lead-prices", t);
const ACI_COLD = (t = "the American Concrete Institute's cold weather guide") => A("https://www.concrete.org/Portals/0/Files/PDF/Previews/306R-16_preview.pdf", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const T = "concrete-contractors";

export const guides = [
  // ---------------------------------------------------------------- 1. Concrete leads without Angi
  {
    slug: "concrete-leads-without-angi",
    path: "/guides/concrete-leads-without-angi",
    title: "Concrete Leads Without Angi: Cost per Poured Job Compared",
    description: "Concrete leads without Angi or HomeAdvisor: compare Google, referral partners, yard signs and ads by cost per poured job, counting estimate drive time.",
    h1: "Concrete leads without Angi or HomeAdvisor: judge every source by cost per poured job",
    lede: "You can get concrete leads without Angi or HomeAdvisor from your Google Maps listing, referral partners, yard signs around your pours, past customers and Google ads. To compare them, add what the lead costs to what your estimate trips cost, then divide by the jobs you actually pour. Here's that math for every source, with example numbers you can swap for your own.",
    eyebrow: "Concrete leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your concrete leads really cost per pour?",
    content: `
<div class="callout"><p><strong>Short version:</strong> concrete is a drive-out-and-measure trade, so a cheap lead that sends you to six price-shoppers isn't cheap. Cost per poured job = (what you paid for the leads + the cost of the estimate trips) ÷ jobs poured. With the example numbers below, a $50 shared lead works out to about $1,583 per poured job, a call from your own Google Maps listing about $851, and a referral partner about $425. Most owners who drop lead sites keep one paid source running while they build the free ones.</p></div>

<p>If you're looking for concrete leads without Angi or HomeAdvisor, you've probably driven 40 minutes to measure a driveway for someone who already had four bids and wanted the lowest one. This page doesn't repeat how the lead sites bill (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every marketing idea (see ${A("/guides/concrete-contractor-marketing-ideas", "concrete contractor marketing ideas ranked by cost per job")}). It gives you one number to compare every source on.</p>

<h2>How do you work out what a concrete lead really costs?</h2>
<p>Two costs hide in every concrete lead. The first is the price on the invoice. The second is your time: driving out, measuring, checking grade and access for the truck, and writing the quote. A roofer or plumber can often price from photos; most concrete jobs still need a visit.</p>
<div class="callout"><p><strong>The formula:</strong> cost per poured job = (lead spend + estimate visits × cost of one visit) ÷ jobs poured.</p>
<p><strong>Worked example (example numbers):</strong> say you buy 100 shared leads at $50 each: $5,000. Forty of them agree to an estimate visit, and you pour 6 jobs (15% of visits). Lead cost per poured job: $5,000 ÷ 6 = $833. Now the visits: say each takes 1.5 hours with driving and your time is worth $75 an hour, so $112.50 a visit. 40 visits × $112.50 = $4,500, and $4,500 ÷ 6 = $750 per poured job. Together: <strong>about $1,583 per poured job</strong>. On a $4,500 average job (the example our free tools use for concrete), that's 35% of the job gone before ready-mix, rebar, a pump truck or labor.</p></div>
<p>For a sense of job size: ${FIXR_DRIVE()} (updated January 2025) puts a new 24 by 24 foot broom-finish driveway at $5,184 on average, and ${FIXR_PATIO()} puts a 200 square foot stamped patio at $3,073. Use your own average if you know it.</p>

<h2>Is Angi or HomeAdvisor worth it for concrete contractors?</h2>
<p>Sometimes, for a brand-new company with no reviews and an empty schedule. Know how it works first. ${ANGI_FAQ()} says you're charged as soon as you and the homeowner both show interest, whether or not you respond, and that each request is matched with no more than five pros. It doesn't publish prices: fees vary by task, location and demand. Thumbtack works differently; ${TT_PRICES()} explains how its prices and your budget are set.</p>
<p>The concrete-specific problem is the estimate trip. Five contractors driving out to measure the same patio means four of them did unpaid work. If a lead site is your main source, qualify every lead by phone before you drive:</p>
<ul>
<li>What's being poured: driveway, patio, sidewalk, garage floor, slab, steps, or a repair?</li>
<li>New pour or tear-out and replace? Rough size?</li>
<li>Plain broom finish or stamped and colored? (Fixr's driveway guide lists $6 to $20 a square foot depending on finish, so give a range on the phone.)</li>
<li>When do they want it done, and are they collecting several bids?</li>
</ul>
<p>A range on the phone screens out people who only want the lowest number before you burn a morning.</p>

<h2>Concrete lead sources compared by cost per poured job</h2>
<p>The cost-per-lead figures are from the sources named. The visit rates and close rates are <strong>example numbers</strong> to show the math, with each visit at $112.50 as above. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example: leads visited, visits poured</th><th>Lead cost per poured job</th><th>Estimate time per poured job</th><th>Total</th></tr></thead>
<tbody>
<tr><td>Angi, HomeAdvisor (shared)</td><td>Say $50 (no published price)</td><td>40%, 15% (6 per 100 leads)</td><td>$833</td><td>6.7 visits = $750</td><td>$1,583</td></tr>
<tr><td>Google Search ads</td><td>$165.67 (construction contractors median, ${LOCALIQ("LocaliQ")})</td><td>60%, 25% (15 per 100)</td><td>$1,104</td><td>4 visits = $450</td><td>$1,554</td></tr>
<tr><td>Google Local Services Ads (only if you qualify; see below)</td><td>$50.17 (general contracting, ${CALLS99()}, Q1 2026)</td><td>60%, 25% (15 per 100)</td><td>$334</td><td>4 visits = $450</td><td>$784</td></tr>
<tr><td>Your Google Maps listing and website</td><td>Your monthly cost ÷ calls. Say $1,000 ÷ 10 calls = $100</td><td>70%, 30% (21 per 100)</td><td>$476</td><td>3.3 visits = $375</td><td>$851</td></tr>
<tr><td>Yard signs and door hangers around pours</td><td>Say $110 a street, 1 job per 3 streets</td><td>Say 2 visits per job</td><td>$330</td><td>2 visits = $225</td><td>$555</td></tr>
<tr><td>Referral partners and past customers</td><td>Say a $200 thank-you per poured job</td><td>50% of visits poured</td><td>$200</td><td>2 visits = $225</td><td>$425</td></tr>
</tbody>
</table>
<p>Three honest notes. LocaliQ has no concrete category, so the Search figure is its "Construction &amp; Contractors (General)" median from campaigns run April 2024 to March 2025, against a home-services median of $90.92. The Local Services figure is a vendor's general contracting number, and Google's US list has no concrete category at all, so it only applies if you genuinely qualify under another category (our ${A("/guides/local-services-ads-for-concrete-contractors", "Local Services Ads guide for concrete contractors")} explains). And notice that Search ads land close to shared leads per poured job: you're not sharing the lead, but you pay a lot more for it.</p>
<p>Want this side by side with your own numbers? Our ${A(`/tools/cost-per-lead-calculator?trade=${T}`, "cost per lead calculator, preloaded for concrete")} does the division for you.</p>

<h2>Why referral partners and yard signs win per poured job</h2>
<p>Concrete has two advantages most trades don't. Neighbors watch the whole job, from tear-out to the truck to the finish. And plenty of concrete work starts inside someone else's project.</p>
<ul>
<li><strong>Referral partners:</strong> landscapers, pool builders, fence companies, remodelers, home builders who don't do their own flatwork, real estate agents who need a cracked walk fixed before a sale, and property managers. Ask each one plainly: "When a customer asks who does concrete, can it be us?" A thank-you for a poured referral is common; check your state's rules. (A reward for a <em>review</em> is different: ${G_POLICY("Google's review policy")} doesn't allow it.)</li>
<li><strong>Yard signs and door hangers:</strong> houses on a street were often built the same year, so their driveways crack around the same time. The how-to is in the marketing ideas guide linked above.</li>
<li><strong>Past customers:</strong> the patio customer may want a walkway, a hot tub pad or a sealing visit for their stamped work. A yearly text costs almost nothing.</li>
<li><strong>Google Maps:</strong> "concrete contractor near me" shows the map pack first. ${G_RANK()} says results depend on relevance, distance and prominence, and reviews are the part you can move fastest. See ${A("/guides/how-to-rank-higher-on-google-maps-for-concrete-contractors", "how to rank higher on Google Maps for concrete contractors")}.</li>
</ul>

<h2>What about exclusive concrete leads or booked estimates?</h2>
<p>Some sellers promise exclusive leads or set estimate appointments. The same formula tells you what they're worth, with one concrete twist: the visit cost comes off the top.</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = (the most you'll pay per poured job × share of leads you pour) − (share of leads you visit × cost of a visit).</p>
<p><strong>Example numbers:</strong> you'll pay up to $600 per poured job, a seller's leads pour 15% of the time, and you visit 60% of them. $600 × 0.15 = $90, minus 0.60 × $112.50 = $67.50, leaves <strong>$22.50 a lead</strong>. Most of what a concrete lead is worth to you gets eaten by the trip to measure it, which is why phone qualifying matters so much.</p></div>
<p>Before you sign, ask in writing how leads are generated, whether the same homeowner goes to anyone else, what counts as a bad lead and how refunds work, and whether there's a contract or minimum. Then run a test month and do the division.</p>

<h2>Where should a concrete contractor start after quitting shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> You can't walk off a pour to pick up the phone, and that's when leads go to the next name on the map. Our page on ${A("/guides/missed-call-cost-for-concrete-contractors", "what missed calls cost concrete contractors")} does that math.</li>
<li><strong>Qualify on the phone</strong> with the four questions above, so you drive to fewer dead-end estimates.</li>
<li><strong>Follow up on every estimate.</strong> Moving from pouring 25% of visits to 30% cuts the cost per poured job of every source by about a sixth. See ${A("/guides/concrete-estimate-follow-up", "concrete estimate follow-up")}.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds Google Maps and, if you qualify, Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure,</strong> and ask every caller how they found you.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every pour, missed-call text-back for when your hands are in wet concrete, estimate follow-ups and past-customer texts. Review requests are {{PRICE:reviews}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a concrete contractor get leads without Angi or HomeAdvisor?", "The main alternatives are your Google Maps listing and website, referral partners like landscapers and pool builders, yard signs and door hangers around your pours, past customers, and Google ads. Compare them by cost per poured job, including estimate trips."],
      ["How do I calculate cost per poured job?", "Add what you paid for the leads to the cost of your estimate visits, then divide by the jobs you poured. Example: $5,000 in leads plus 40 visits at $112.50 is $9,500; divided by 6 poured jobs, that's about $1,583 each."],
      ["How much do concrete leads cost on Angi?", "Angi doesn't publish prices. Its lead FAQ says fees vary by task, location and demand, that you're charged once you and the homeowner both show interest, and that each request goes to no more than five pros."],
      ["Why count estimate time in lead cost?", "Most concrete jobs need a visit to measure, check grade and plan truck access. If a source sends many price-shoppers, those trips cost you hours even when the lead itself looks cheap."],
      ["What is the cheapest source of concrete leads?", "Usually referral partners, past customers, yard signs near your pours and your own Google Maps listing, because nobody else gets the lead. They take months to build, so keep one measured paid source meanwhile."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews and referral partners, then cut it when your cost per poured job from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for concrete contractors
  {
    slug: "local-services-ads-for-concrete-contractors",
    path: "/guides/local-services-ads-for-concrete-contractors",
    title: "Local Services Ads for Concrete Contractors: Cost & Rules",
    description: "Google's Local Services Ads have no concrete category. Which categories concrete contractors may qualify under, what leads cost, and when Search ads fit.",
    h1: "Google Local Services Ads for concrete contractors: can you run them, and do they pay?",
    lede: "Google's US list of Local Services Ads categories has no concrete, flatwork, masonry or paving category. Some concrete contractors qualify under General contractor or Foundations services when they really do that work; one vendor's 2026 data put general contracting leads at about $50 each. If you only pour driveways and patios, Google Search ads and your Google Maps listing are the realistic route.",
    eyebrow: "Concrete ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know which Google ads will pay for your concrete company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> there's no concrete category in Local Services Ads (checked December 2026). If you hold a general contractor license and do more than flatwork, or you do foundation and slab repair, a category may fit; switch on only the job types you do. Where you get in, you pay per lead, including missed calls over 20 seconds during your hours. A vendor put general contracting leads at $50.17 (Q1 2026), against a $165.67 median for construction contractors on Google Search ads. If no category fits honestly, spend on Search ads and your Google profile instead.</p></div>

<p>This is the concrete version. For sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Is there a Local Services Ads category for concrete contractors?</h2>
<p>No. ${LSA_CATS()} and ${LSA_START()} (both read December 2026) list home-service categories such as General contractor, Foundations services, Fencing services, Landscaping services, Pool contractor and Roofing. Nothing for concrete, masonry, paving or driveways. Google also says Local Services Ads are only available for certain categories and that eligibility varies by area, so check your own market in the sign-up flow.</p>
<p>What that means for a concrete company:</p>
<ul>
<li><strong>You hold a general contractor license where you work and take on more than flatwork:</strong> the General contractor category may fit. Google's pages don't list the job types under it, so look at what your market offers during sign-up before you commit.</li>
<li><strong>You do foundation work:</strong> Google describes Foundations services as installing, raising and repairing foundations, plus waterproofing basements and crawl spaces. Slab and foundation repair crews may fit there.</li>
<li><strong>You pour driveways, patios, sidewalks and garage floors only:</strong> there's probably no honest fit today. Don't sign up under a category whose work you don't do. You'd pay for calls you have to turn down, and ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads.</li>
</ul>
<p>Google screens businesses before their ads run, and what it checks depends on the category and your location. If the screening asks for a license you don't hold, that's your answer.</p>

<h2>How do Google Local Services Ads charge?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay per valid lead:</strong> answered calls, messages, voicemails and booking requests. Not per click.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts within 15 days are free</strong> from the same number or email.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule hits concrete crews hard. On a pour, nobody is pulling off gloves to take a call. ${LSA_RANKING()} also counts how responsive you are toward where you show. If pour days mean unanswered phones, sort that out first: ${A("/guides/missed-call-cost-for-concrete-contractors", "what missed calls cost a concrete contractor")}.</p>

<h2>What does a Local Services Ads lead cost for concrete work?</h2>
<p>Google publishes no prices and there's no concrete category to quote. These are the closest figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${CALLS99()}: general contracting, Local Services Ads</td><td>$50.17</td><td>Q1 2026; a vendor's own campaigns (3,367 leads and $176,892 spend across all its trades, not general contracting alone)</td></tr>
<tr><td>${FASTDM("SearchLight Digital via Fast Digital Marketing")}: all trades, Local Services Ads</td><td>$53</td><td>February 2026, 888 contractors; not trade-specific</td></tr>
<tr><td>For comparison: ${LOCALIQ("LocaliQ")}, Google Search ads, Construction &amp; Contractors (General)</td><td>$165.67 (CPC $5.31, conversion rate 2.61%)</td><td>Median of campaigns April 2024 to March 2025; Search ads, not Local Services</td></tr>
</tbody>
</table>
<p>Your real number depends on your town, the job types you switch on and the season.</p>

<h2>Is it worth it? Do the math per poured job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per poured job = monthly spend ÷ jobs poured from those leads.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,500 in a month at $50 a lead: 30 leads. Four are spam, wrong numbers or outside your area. Eight are small patch jobs or price-shoppers you turn down on the phone. You visit the other 18 and pour 30% of them (the example close rate in our concrete tools): 5 jobs. $1,500 ÷ 5 = <strong>$300 per poured job</strong>, about 6.7% of a $4,500 job, plus 18 estimate trips.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per poured job × your lead-to-pour rate. If you'll pay $450 per job (10% of $4,500) and pour 5 of 30 leads (16.7%), your ceiling is <strong>$75 a lead</strong>. A $165.67 Search ads lead at that same rate works out to about $994 per poured job.</p></div>
<p>Run your own numbers in our ${A(`/tools/cost-per-lead-calculator?trade=${T}`, "cost per lead calculator, preloaded for concrete")}. To compare against referrals, yard signs and shared leads, including estimate drive time, see ${A("/guides/concrete-leads-without-angi", "concrete leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep concrete lead costs down</h2>
<ul>
<li><strong>Job types:</strong> a General contractor category can cover far more than concrete. Switch off every job type you don't want at the going price.</li>
<li><strong>Service area:</strong> draw it around where your ready-mix supplier delivers and your crew drives, not the whole metro. A lead 70 minutes away is a lead you paid for and probably won't take.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, use message leads, which Google says are usually cheaper.</li>
<li><strong>Budget by season:</strong> raise it from late winter into spring, when homeowners plan driveways and patios. Lower it when you're booked weeks out or the ground is frozen.</li>
<li><strong>Mark every lead:</strong> did it get a visit, did it pour? Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? And do reviews matter?</h2>
<p>${G_BLOG()} replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge from October 2025. ${LSA_VERIFIED()} says the money-back guarantee ended for services booked from December 7, 2025. If your trucks or quotes still say "Google Guaranteed", update them.</p>
<p>Reviews matter a lot. ${LSA_REVIEWS()} says your reviews are managed through your Google Business Profile and that star rating and review count affect how you rank. Concrete makes this harder than it should be: the best moment to ask is when the customer first parks on the new driveway, days after you've left. A text with your Google review link that week works better than asking on pour day. See ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "how to get more Google reviews for concrete contractors")}.</p>

<h2>What changes as Local Services Ads move into Google Ads?</h2>
<p>${LSA_MIGRATION()} lays out the move. The August 2026 first phase covers select home-service advertisers in trades such as plumbing, HVAC and roofing; it doesn't single out general contractors or foundations. Service-area businesses without storefronts follow in late 2026, and remaining categories in 2027. After the move:</p>
<ul>
<li>Manual lead disputes are no longer supported.</li>
<li>Manual bidding, including a maximum cost per lead, goes away; there's one target cost per lead for the campaign.</li>
<li>Weekly budgets become a daily average.</li>
<li>Your Google Verified badge carries over.</li>
</ul>
<p>Practical takeaway: get job types, area and hours right now, because you'll have fewer ways to fix bad leads later.</p>

<h2>If you can't run Local Services Ads: what to do instead</h2>
<table>
<thead><tr><th>Option</th><th>Good when</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Google Search ads</td><td>You want "concrete driveway [town]" and "stamped patio" searches now</td><td>Paying per click; ${LOCALIQ("LocaliQ")}'s construction median is $165.67 a lead, so your landing page and answer rate must be good</td></tr>
<tr><td>Your Google Business Profile</td><td>Always; it's free and it's where "near me" searches land</td><td>Takes months of reviews and photos to climb</td></tr>
<tr><td>Local Services Ads under a category you truly fit</td><td>You do general contracting or foundation work as well as flatwork</td><td>Paying for job types you don't want</td></tr>
</tbody>
</table>
<p>The trade-offs between the two ad types are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} If you want ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Our lower packages work on what ads and Maps rank on: Google review requests after every job (in every package), a managed Google Business Profile (from Starter), and AI answering that picks up when you're on a pour (from Growth). Want to see how you stack up first? Get a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Can concrete contractors use Google Local Services Ads?", "There's no concrete, masonry or paving category in Google's US list. Some concrete contractors qualify under General contractor or Foundations services if they really do that work. If you only pour flatwork, there's probably no honest fit today."],
      ["How much do Local Services Ads leads cost for concrete work?", "Google publishes no prices and has no concrete category. One vendor's Q1 2026 data put general contracting leads at $50.17, and another source put the all-trades average at $53 in February 2026."],
      ["Do I pay for missed calls with Local Services Ads?", "Sometimes. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and responsiveness affects your ranking."],
      ["Is Google Guaranteed still available?", "No. Google replaced Google Guaranteed and its other badges with one Google Verified badge from October 2025, and the money-back guarantee ended for services booked from December 7, 2025."],
      ["What should a concrete contractor do if Local Services Ads aren't available?", "Build your Google Business Profile and reviews, and use Google Search ads for searches like concrete driveway or stamped patio in your towns. LocaliQ's median for construction contractors was $165.67 a lead, so measure cost per poured job."],
      ["Should I pick a Local Services category I don't really do to get in?", "No. You'd pay for calls you have to turn down, and Google no longer credits leads for job types or areas you don't serve. Screening may also ask for licenses you don't hold."],
    ],
  },

  // ---------------------------------------------------------------- 3. Concrete marketing budget
  {
    slug: "concrete-marketing-budget",
    path: "/guides/concrete-marketing-budget",
    title: "Concrete Marketing Budget: Work Back From Poured Jobs",
    description: "How much a concrete company should spend on marketing: tax data vs agency rules, then work back from your revenue goal to pours, estimates and leads.",
    h1: "How much should a concrete contractor spend on marketing?",
    lede: "Agencies say 5 to 10% of revenue; tax data shows specialty trade contractors, concrete included, report about half a percent on advertising. Your number comes from working backward: revenue goal ÷ average job = pours, pours ÷ close rate = estimates, estimates ÷ visit rate = leads, and leads × cost per lead by channel = budget. Then check it against your estimate hours and pour weeks.",
    eyebrow: "Concrete budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a concrete marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> treat percentages as guardrails. In the example below, $750,000 of new concrete work at $4,500 a job needs 167 pours, 557 estimates and about 796 leads, and a channel mix that costs about $44,700, or 6% of that revenue. Two limits bite before the money does: the hours you spend measuring (about 836 a year here) and the pours your crew can fit into the season. Raising your close rate from 30% to 35% cuts 74 leads and 80 estimate trips a year.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money turns into pours. For benchmarks across trades and growth stages, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the concrete version, built from the job up.</p>

<h2>What percentage of revenue do concrete contractors spend on marketing?</h2>
<p>Less than the advice suggests. ${COC()} (published November 2026) pulled IRS Statistics of Income figures for tax year 2023: "other specialty trade contractors", the group that includes concrete, reported advertising at 0.48% of receipts for corporations and 0.60% for sole proprietors. That's only what's booked as advertising on tax returns, so it likely leaves out websites, software, referral gifts and your own time. Still, it shows most shops run on builders, referrals and repeat customers.</p>
<p>The advice runs much higher. The common rule of thumb for construction is 5 to 10% of revenue, the rule that study tests against, and it also cites an SBA blog rule of thumb of 7 to 8% for small businesses, from 2013. The gap is the point: if you're moving from builder work to homeowner jobs, or into a new town, you'll spend well above what the average concrete shop does.</p>
<p>What those percentages mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>0.5% (typical reported advertising)</th><th>5%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$500,000</td><td>$2,500 ($208/mo)</td><td>$25,000 ($2,083/mo)</td><td>$50,000 ($4,167/mo)</td></tr>
<tr><td>$1,000,000</td><td>$5,000 ($417/mo)</td><td>$50,000 ($4,167/mo)</td><td>$100,000 ($8,333/mo)</td></tr>
<tr><td>$2,000,000</td><td>$10,000 ($833/mo)</td><td>$100,000 ($8,333/mo)</td><td>$200,000 ($16,667/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a concrete company?</h2>
<p>Budgets go wrong when half the costs sit somewhere else in the books. Count everything you pay to get a homeowner, builder or property manager to call:</p>
<ul>
<li>Ad spend (Google Search, Local Services Ads if you qualify, social) and any agency fees.</li>
<li>Lead-site fees and memberships.</li>
<li>Website, hosting, and the tools that answer, text and follow up.</li>
<li>Truck lettering, yard signs, door hangers and mailers.</li>
<li>Referral thank-yous to partners and past customers.</li>
</ul>
<p>Estimate time isn't on the books, but it's real: track it next to the budget. Whatever you count, count it the same way every year.</p>

<h2>How to build a concrete marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal from new work.</strong> Leave out builder contracts and repeat commercial work that come in anyway.</li>
<li><strong>Average job.</strong> ${FIXR_DRIVE()} puts a 24 by 24 foot broom-finish driveway at $5,184 on average and ${FIXR_PATIO()} a 200 square foot stamped patio at $3,073 (both January 2025). Use your own.</li>
<li><strong>Close rate on estimates.</strong> Your own records: estimates sent vs jobs poured.</li>
<li><strong>Visit rate:</strong> the share of leads that turn into an estimate visit.</li>
<li><strong>Cost per lead by channel,</strong> from your invoices or the figures below.</li>
</ol>

<h2>Worked example: $750,000 of new concrete work</h2>
<p>All numbers are <strong>example numbers</strong>. The job size and close rate match the concrete example in our free tools. Swap in yours.</p>
<div class="callout"><p><strong>Pours needed:</strong> $750,000 ÷ $4,500 = <strong>167 jobs</strong>.</p>
<p><strong>Estimates needed:</strong> 167 ÷ 30% close rate = <strong>557 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 557 ÷ 70% of leads that get a visit = <strong>about 796 leads</strong>, roughly 15 a week.</p>
<p><strong>Free-ish leads:</strong> say 35% come from referral partners, builders and past customers: 279 leads. That leaves <strong>517 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (say $1,250/mo)</td><td>220</td><td>about $68</td><td>$15,000</td></tr>
<tr><td>Yard signs, door hangers, truck lettering</td><td>120</td><td>$40</td><td>$4,800</td></tr>
<tr><td>Local Services Ads, only if you qualify</td><td>80</td><td>$50.17 (${CALLS99()}, general contracting, Q1 2026)</td><td>$4,014</td></tr>
<tr><td>Google Search ads</td><td>97</td><td>$165.67 (${LOCALIQ("LocaliQ")} construction median)</td><td>$16,070</td></tr>
<tr><td>Answering, texting, follow-up and CRM tools</td><td>(makes the rest pour)</td><td>n/a</td><td>$4,800</td></tr>
<tr><td><strong>Total</strong></td><td><strong>517</strong></td><td></td><td><strong>$44,684 (6.0% of $750,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per pour:</strong> if 35% of jobs (58) come from referrals, the other 109 cost $44,684 ÷ 109 = <strong>about $410 per poured job</strong>, about 9% of a $4,500 job. If that's more than you'll pay, change the mix or the close rate, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>

<h2>The two limits a concrete budget hits first</h2>
<p><strong>Estimate hours.</strong> 557 estimates × 1.5 hours with driving = about 836 hours a year. If most of them land in a 35-week season (example), that's about 16 visits and 24 hours a week of measuring, on top of running crews. If you can't do that, more leads won't help; phone qualifying and a second estimator will.</p>
<p><strong>Pour weeks.</strong> 167 jobs in a 35-week season is about 4.8 pours a week. If your crew handles 3 a week, you can pour 105 jobs, about $472,500 at $4,500. Budget past that buys leads you can't serve. Raise prices, add a crew, or book work into the edges of the season before you raise spend. Our ${A("/guides/concrete-contractor-busy-season-playbook", "concrete busy season playbook")} covers filling the season without overbooking it.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: pour 35% of estimates instead of 30%.</p>
<ul>
<li>Estimates needed: 167 ÷ 0.35 = 477 (down from 557), so 80 fewer trips, about 120 hours.</li>
<li>Leads needed: 477 ÷ 0.70 = 681 (down from 796).</li>
<li>Leads to buy or earn after 35% referrals (238): 443, so <strong>74 fewer</strong>.</li>
<li>At the blended channel cost above ($39,884 ÷ 517 = about $77 a lead), that's <strong>about $5,700 a year</strong> you don't spend.</li>
</ul>
<p>Most of that gap is follow-up. Homeowners getting driveway and patio quotes often collect several, and the contractor who checks in after the visit is often the one who gets the job. See ${A("/guides/concrete-estimate-follow-up", "concrete estimate follow-up")} for what to send and when.</p>

<h2>How should a concrete budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. Stop them for a winter and spring starts from behind.</li>
<li><strong>Flexible:</strong> ad spend. Raise it from late winter into spring, when homeowners plan patios and driveways, and lower it when you're booked out.</li>
<li><strong>Cold months:</strong> pouring in the cold takes extra protection against freezing (see ${ACI_COLD()}), so in freeze-thaw markets many shops slow down. Use that time for spring estimates, past-customer texts and indoor or commercial slabs. See ${A("/guides/concrete-slow-season-marketing", "concrete slow season marketing")}.</li>
</ul>

<h2>Concrete marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New, few reviews</td><td>More on paid leads plus heavy review collection</td><td>Paid sources fill the schedule while the free ones build</td></tr>
<tr><td>Mostly builder work, adding homeowner jobs</td><td>Google profile, website pages for driveways and patios, yard signs</td><td>Homeowners search and compare; builders don't</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>Maps, past customers, referral partners; ads only to fill gaps</td><td>Sources nobody else is sold get cheaper per pour over time</td></tr>
<tr><td>Expanding into new towns</td><td>Town pages and ads aimed at the new area</td><td>No neighbors have seen your work there yet</td></tr>
</tbody>
</table>
<p>This is our rule of thumb, not survey data. For channel-by-channel costs, see ${A("/guides/concrete-leads-without-angi", "concrete leads without Angi or HomeAdvisor")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. Those cover the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a concrete contractor spend on marketing?", "Agency rules of thumb say 5 to 10% of revenue, while IRS data for specialty trade contractors shows about 0.5% booked as advertising. Build your real number from your revenue goal: pours needed, estimates needed, leads needed, then cost per lead by channel."],
      ["How do I calculate how many concrete leads I need?", "Divide your revenue goal by your average job to get pours, divide pours by your close rate to get estimates, then divide estimates by the share of leads you visit. Example: 167 pours at a 30% close rate and 70% visit rate is about 796 leads."],
      ["Why does estimate time matter for a concrete budget?", "Most concrete jobs need a visit to measure. In a $750,000 example, 557 estimates at 1.5 hours each is about 836 hours a year, so more leads only help if you have time to see them."],
      ["Should concrete contractors cut marketing in winter?", "Cut flexible ad spend if you can't pour, but keep reviews, your Google profile and follow-up running, and use the cold months to book spring estimates and text past customers."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In the example, going from 30% to 35% cut 74 leads and 80 estimate trips a year, about $5,700 at that channel mix."],
      ["What should a new concrete company spend on marketing?", "Often more than an established shop at first, with more on paid leads while you collect Google reviews and build referral partners. Shift toward owned channels as reviews grow."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT and concrete contractors
  {
    slug: "chatgpt-recommend-concrete-contractor",
    path: "/guides/chatgpt-recommend-concrete-contractor",
    title: "ChatGPT and Concrete Contractors: Will AI Recommend You?",
    description: "Check if ChatGPT names your concrete company: how AI assistants pick local contractors, a 5-prompt test for driveways and patios, and what to fix first.",
    h1: "Does ChatGPT recommend your concrete company? How AI picks contractors, and a 5-prompt test",
    lede: "Ask ChatGPT who to call for a new driveway in your town and it usually names a few concrete companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the names it gives tend to have strong reviews, the same details everywhere, clear pages for each kind of pour and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for concrete", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your concrete company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners planning a driveway or patio are starting to ask AI first. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each kind of work, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a concrete contractor?</h2>
<p>Here's what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches. More on Google's side in ${A("/guides/google-ask-maps-ai-mode-local-business", "Ask Maps and AI Mode for local businesses")}.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode, with your town and company name.</p>
<ol>
<li><strong>"Who are the best concrete contractors in [town]?"</strong> The core test.</li>
<li><strong>"I need my cracked driveway torn out and replaced in [town]. Who should I call?"</strong> The job that pays the bills for most homeowner-focused shops.</li>
<li><strong>"Who does stamped concrete patios in [town]?"</strong> Tests whether AI knows your decorative work, if you do it.</li>
<li><strong>"Is [your company] a good concrete contractor? What do reviews say?"</strong> Checks whether the AI knows you and summarizes your reviews fairly.</li>
<li><strong>"Compare [your company] and [the contractor you lose to most] for a new driveway in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your own name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong town, "commercial only" when you do driveways</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old "it cracked" complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site, or a "best contractors" list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a concrete company?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every caller "how did you find us?" Say 2 calls a month start with an AI answer. At a 30% close rate and a $4,500 average job (the concrete example in our free tools): 2 × 0.30 × $4,500 = <strong>$2,700 a month</strong>, about $32,400 a year. Flip it: if a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>
<p>For scale, ${FIXR_DRIVE()} puts a new 24 by 24 foot driveway at $5,184 on average. One driveway a month from AI answers is a real line in the books.</p>

<h2>Why isn't ChatGPT recommending my concrete company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers concrete services")</td><td>Website doesn't say what you pour, or where</td><td>One page each for driveways, patios, sidewalks, garage floors, slabs, stamped and decorative work and tear-out, with the towns you serve</td></tr>
<tr><td>Competitor named from a "best contractors in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where homeowners look: chamber of commerce, BBB, builder and supplier partner pages, local news, sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> "Concrete contractor" as the primary category, every service listed, real photos including base prep and forms, service areas set. Checklist: ${A("/guides/google-business-profile-for-concrete-contractors", "Google Business Profile for concrete contractors")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that name the job and town ("new driveway in Elm Park, clean edges, crew hauled the old slab away") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "how to get more Google reviews for concrete contractors")}.</li>
<li><strong>Clear service pages,</strong> each answering a homeowner question in plain words with your name and town.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Builders, landscapers and pool companies you work with may list you as a partner; a sponsorship that gets written up counts too.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about concrete?</h2>
<p>People ask the questions that come before the call, and AI answers with whatever pages explain it best. Each is worth a plain-words page on your site, written for your area:</p>
<ul>
<li>How much does a concrete driveway cost in [town]? Give a real range and what moves it: size, thickness, tear-out, finish. Fixr's guide lists $6 to $20 a square foot by finish.</li>
<li>Concrete, asphalt or pavers for a driveway?</li>
<li>Why does concrete crack, and what do control joints do?</li>
<li>How long before I can drive on a new driveway? (Fixr says wait at least a week; give your own guidance.)</li>
<li>Can you pour concrete in cold weather? Explain what you do to protect fresh concrete from freezing; ${ACI_COLD()} is the industry reference.</li>
<li>Should I seal my concrete, and how often?</li>
<li>Repair, level or replace a sunken slab?</li>
</ul>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a phone number or map listing for each company named. If that call goes to voicemail while you're finishing a slab, they tap the next name. Being recommended only pays if calls get answered or texted back within minutes; see ${A("/guides/missed-call-cost-for-concrete-contractors", "what missed calls cost concrete contractors")}.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New pages have to be crawled and indexed first, and reviews build over months. Run the same 5 prompts monthly, write down the results, and judge the trend. Spring planning season is when it pays most, so start in winter.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local concrete contractors?", "Yes, when it searches the web it often names a few local companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my concrete company?", "Open ChatGPT in a private window with web search on and ask who the best concrete contractors in your town are, who to call for a driveway replacement, who does stamped patios, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my concrete company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website without pages for each kind of work, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that name the job and town give AI tools better material."],
      ["Is AI search optimization different from SEO for concrete contractors?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
