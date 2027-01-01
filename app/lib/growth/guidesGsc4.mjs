// Search Console keyword guides, batch 4 (added 2026-11-30). Each guide answers queries that already get impressions
// for tableturnerr.com but had no page written for them. Impressions are from Search Console as of 2026-11-30.
//
// 1. tree-service-seo: "tree service seo company" 19, "tree service seo agency" 15, "tree service seo" 9,
//    "seo services for tree companies" 2. Intent: an owner choosing an SEO company. Wants what it should do, prices,
//    red flags, DIY steps. Goes deeper than /marketing/tree-service (storm plan, removal vs trimming pages, towns, photos).
// 2. deck-builder-seo: "seo for deck builders" 6, "deck builders seo" 3, "local seo for deck builders" 1,
//    "deck builder leads" 2, "how to find a deck builder" 5. Intent: a builder wanting more leads; the homeowner query is
//    answered from the builder's side (what homeowners check, and how to show it on your site).
// 3. painting-contractor-seo: "painting contractor seo pricing" 7, "seo house painter" 1, "painting contractor
//    marketing agency pricing" 8, "painting contractors marketing services" 9, "painter marketing services" 6,
//    "professional services for painters" 3. Intent: pricing and what a painter should buy.
//    2026-12-05 upgrade (avg position 32.3 from Search Console): map-pack section with WebFX's 488/500 local pack
//    stat (read 2026-12-05), storm-season keyword calendar, certified/insured trust signals, how-long table, 3 FAQs.
// 4. construction-company-seo-cost: "seo construction rates" 9, "seo rates construction" 6, "seo price construction
//    company" 3, "how much does seo cost for a construction company" 2, "how much does seo cost for contractors" 3,
//    "how much does seo cost for tradesmen" 2, "concrete contractor seo pricing" 3, "remodeling ppc pricing" 3.
//    Intent: price and pricing models for GCs, builders, remodelers and concrete. /guides/contractor-seo-cost is the
//    general trade version; this one adds market rates, models and tiers.
// 5. house-painting-leads: "house painter leads" 10, "house painting leads" 5, "painting leads near me" 2,
//    "best painting lead services" 2, "house painting marketing" 9, "residential painting marketing" 2,
//    "best places to advertise a painting business" 2, "local services ads for painters" 3. Intent: compare lead
//    sources by real cost.
// 6. local-services-ads-for-contractors: "google local services ads for contractors" 9, "local services ads for
//    contractors" 7, "local service ads cost" 3, "local services ads vs google ads for contractors" 3,
//    "jobber google local services" 2, "local services reviews" 2. Intent: how to get set up and win. Pricing lives in
//    /guides/google-local-services-ads-cost-per-lead and the comparison in /guides/local-services-ads-vs-google-ads.
//
// All outside sources were read on 2026-11-30 (dates of each source noted in the text). Google rules were checked on
// support.google.com/localservices, support.google.com/google-ads, support.google.com/business and
// developers.google.com. ads.google.com/local-services-ads now redirects to business.google.com, so Google's help
// pages are cited instead. TableTurnerr prices only via {{PRICE:<key>}} tokens (app/lib/pricing.ts).
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;

// SEO pricing sources (read 2026-11-30)
const AHREFS = (t = "Ahrefs' survey of 439 SEO providers") => A("https://ahrefs.com/blog/seo-pricing/", t);
// construction-company-seo-cost, 2026-12-05 upgrade (avg position 23.7): HomeShowOff (updated 2026-11-10) and HawkSEM
// (2025-09-03) price ranges read 2026-12-05 by type of company; agency figures, so attributed and linked.
const HOMESHOWOFF = (t = "HomeShowOff's contractor SEO pricing guide") => A("https://homeshowoff.com/how-much-does-seo-cost", t);
const HAWKSEM = (t = "HawkSEM's construction SEO guide") => A("https://hawksem.com/blog/seo-for-construction/", t);
const WEBFX_COST = (t = "WebFX's SEO pricing guide") => A("https://www.webfx.com/seo/pricing/how-much-does-seo-cost/", t);
const WEBFX_PLANS = (t = "WebFX's SEO pricing page") => A("https://www.webfx.com/SEO-Pricing.html", t);
const HOOK = (t = "Hook Agency's 2026 cost guide") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const FOOTBRIDGE_PAINT = (t = "Footbridge Media's painter marketing page") => A("https://www.footbridgemedia.com/painter-marketing/", t);
const AGENCYANALYTICS = (t = "AgencyAnalytics") => A("https://agencyanalytics.com/blog/ppc-pricing", t);
const LOCALIQ_ALL = (t = "LocaliQ's 2026 search ad benchmarks") => A("https://localiq.com/blog/search-advertising-benchmarks/", t);
const LOCALIQ_HS = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
// Lead sources
const NINETY9 = (t = "99 Calls' Q1 2026 report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const HCP_PAINT = (t = "Housecall Pro's painting leads guide") => A("https://www.housecallpro.com/resources/how-to-get-painting-leads/", t);
const ANGI_LEADS_FAQ = (t = "Angi's help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const TT_PRO = (t = "Thumbtack's pro page") => A("https://www.thumbtack.com/pro", t);
const TT_PRICES = (t = "set their own lead prices") => A("https://help.thumbtack.com/article/set-lead-prices", t);
const ND_LOCAL = (t = "Nextdoor's small-business ads page") => A("https://business.nextdoor.com/en-us/local/advertise-with-nextdoor-ads-v4-naccta-nb-5pday-qc", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer review survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google
const RANK = (t = "Google's local ranking help page") => A("https://support.google.com/business/answer/7091", t);
const SERVICE_AREA = (t = "Google's service area rules") => A("https://support.google.com/business/answer/9157481?hl=en", t);
const SPAM = (t = "Google's spam policies") => A("https://developers.google.com/search/docs/essentials/spam-policies", t);
const LSA_START = (t = "Google's getting started page") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_SCREEN = (t = "Google's screening and verification page") => A("https://support.google.com/localservices/answer/6226575", t);
const LSA_REQS = (t = "Google's requirements table") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_VERIFIED = (t = "Google's Verified badge page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_LEADS = (t = "Google's page on how leads work") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_TIPS = (t = "Google's performance tips") => A("https://support.google.com/localservices/answer/12492201?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_REVIEW_POLICY = (t = "Google's review policy for Local Services") => A("https://support.google.com/localservices/answer/6242661", t);
const LSA_CREDITS = (t = "Google's lead credit rules") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const JOBBER_LSA = (t = "Jobber's Local Services Ads page") => A("https://getjobber.com/integrations/google-local-services-ads/", t);
// Homeowner advice and trade bodies
const FTC_HIRE = (t = "the FTC's advice on hiring a contractor") => A("https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam", t);
const TREX_HIRE = (t = "Trex's guide to hiring a deck builder") => A("https://www.trex.com/build-your-deck/hiring-contractors", t);
const TREX_FIND = (t = "Trex's Find a Builder tool") => A("https://trex.com/find-a-builder", t);
const ISA_FIND = (t = "ISA's Find an Arborist directory") => A("https://www.treesaregood.org/Find-an-Arborist", t);
const WEBFX_TREE = (t = "WebFX's tree care SEO guide") => A("https://www.webfx.com/blog/home-services/tree-care-services-seo-guide/", t);

// Prices tree service SEO companies publish, each read on the vendor's own pages on 2027-01-01.
const TREE_SITEHIKE = (t = "SiteHike") => A("https://www.sitehike.com/tree-service-marketing", t);
const TREE_TSD = (t = "Tree Service Digital") => A("https://treeservicedigital.com/pricing/", t);
const TREE_TSMAI = (t = "Tree Service Marketing.AI") => A("https://treeservicemarketing.ai/pricing", t);
const TREE_BUILTRIGHT = (t = "Built-Right Digital") => A("https://builtrightdigital.com/pricing/", t);
const TREE_HOOK = (t = "Hook Agency") => A("https://hookagency.com/pricing/", t);
const TREE_THRIVE = (t = "Thrive") => A("https://thriveagency.com/tree-service-seo-company", t);
const TREE_TSSEO = (t = "treeserviceseo.com") => A("https://treeserviceseo.com/", t);

// Market price table shared by the SEO-agency guides (figures as published by each source, read 2026-11-30)
// Exported for guidesRoof1.mjs (roofing-seo), so the market figures live in one place.
export const MARKET_ROWS = `
<tr><td>${AHREFS()} (updated Aug 15, 2024)</td><td>Most common retainer $501 to $1,000 a month (20.4% of providers). In the US and Canada, 79.1% charge at least $1,001 a month.</td><td>Survey of providers, all industries</td></tr>
<tr><td>${WEBFX_COST()} (Oct 2026)</td><td>$1,000 to $5,000 a month on retainer. $1,500 to $3,500 a month for small businesses.</td><td>Agency guide, all industries</td></tr>
<tr><td>${HOOK()} (edited Nov 5, 2026)</td><td>$1,000 to $3,500 a month for a home-service business</td><td>Agency guide, home services</td></tr>
<tr><td>${WEBFX_PLANS()}</td><td>Plans from $2,900 to $9,200 a month, each with a 6-month commitment</td><td>One agency's published plans</td></tr>`;

export const guidesGsc4 = [
  // ------------------------------------------------------------------ 1. TREE SERVICE SEO
  {
    slug: "tree-service-seo",
    path: "/guides/tree-service-seo",
    title: "Tree Service SEO: 2027 Company Prices and How to Rank",
    description: "What tree service SEO companies charge in 2027: published prices start at $247 to $3,750 a month. Compare setup fees, terms and who owns your site, then rank.",
    h1: "Tree service SEO: what companies charge, and how to rank in the map pack",
    lede: "Tree service SEO means getting into the Google Maps results (the map pack) for tree removal, trimming and emergency storm work in the towns you serve, then making sure those searches turn into answered calls. The work is a strong Google Business Profile, a page for each service, honest town pages, real photos, proof you're certified and insured, and a steady flow of reviews. Among tree service SEO companies that publish prices, the cheapest plan starts at $247 a month and the most expensive starts at $3,750 (checked January 1, 2027). Below: those prices side by side with setup fees and terms, how each piece of the work gets you calls, a storm-season calendar, red flags and what you can do yourself.",
    eyebrow: "Tree service marketing", readMinutes: 14, article: { date: DATE, updated: "2027-01-01" },
    ctaTitle: "See how you rank for tree removal in your area",
    content: `
<div class="callout"><p><strong>Short version:</strong> good tree service SEO is your Google Business Profile, a page for each main service (removal, crane work, trimming, stump grinding, emergency storm work), honest pages for the towns you really work in, lots of real photos, and a steady flow of Google reviews. Published prices start anywhere from $247 to $3,750 a month, and the gap is mostly how much gets done each month. Before you sign, ask who owns the website and how you leave. Avoid anyone who promises #1 rankings, stuffs your business name or wants a year-long contract with no way out.</p></div>

<h2>Tree service SEO company prices compared</h2>
<p>We read each company's own website on January 1, 2027. "Not stated" means we couldn't find it on the pages we read, so ask. TableTurnerr wrote this page and is one of the companies in the table.</p>
<table>
<thead><tr><th>Company</th><th>Published monthly price</th><th>Setup fee</th><th>Contract terms</th><th>Who owns the website</th></tr></thead>
<tbody>
<tr><td>${TREE_SITEHIKE()}</td><td>$247, $447 or $697</td><td>None</td><td>Not stated</td><td>Not stated</td></tr>
<tr><td>${TREE_BUILTRIGHT()} (all home services)</td><td>Local SEO from $299; Essentials from $499</td><td>Not stated</td><td>Month to month on full-service plans</td><td>You, once every website payment is made</td></tr>
<tr><td>${TREE_TSMAI()}</td><td>$495, $995 or $1,450</td><td>None. A custom website is $2,500 extra on the $495 plan</td><td>No long-term contract, 30 days' notice</td><td>Says it hands over assets that belong to you: ask for a list</td></tr>
<tr><td><a href="/pricing">TableTurnerr</a> (all home services)</td><td>{{PRICE:list}}</td><td>{{PRICE:setupFee}} on the smallest plan only</td><td>Month to month on the two smaller plans, a 90-day start on the two larger</td><td>You: it's on your domain and you own the content</td></tr>
<tr><td>${TREE_TSD()}</td><td>$1,597, $2,197 or $2,997</td><td>$1,000 onboarding</td><td>Not stated</td><td>Says you own it</td></tr>
<tr><td>${TREE_HOOK()} (contractors)</td><td>$3,750 for local SEO and AI search</td><td>Not stated</td><td>Leave SEO in the first 12 months and the rest of the included website is due</td><td>Says you own it 100%</td></tr>
<tr><td>${TREE_THRIVE()} (all industries)</td><td>Not published</td><td>Not stated</td><td>Month to month, no contract</td><td>Not stated</td></tr>
<tr><td>${TREE_TSSEO()}</td><td>Not published</td><td>Not stated</td><td>Not stated. Works with one company per city</td><td>Not stated</td></tr>
</tbody>
</table>
<p>Ad spend is separate almost everywhere, so ask whether a quote includes it. Prices change, so confirm on the company's page before you decide.</p>

<h2>Which price level fits your tree company?</h2>
<ul>
<li><strong>One crew, a few towns:</strong> start with the $250 to $700 level. You need a site with a page per service, a well-kept Google profile and a review request after every job. Don't pay for ten town pages before those work.</li>
<li><strong>Two to four crews:</strong> the $1,000 to $3,000 level makes sense if it buys new pages, follow-up on estimates and call reports every month. Ask to see last month's work for another tree company.</li>
<li><strong>Several crews or locations, crane work:</strong> $3,000 and up, usually with ads managed alongside SEO.</li>
<li><strong>Booked out for months already:</strong> don't buy SEO yet. Put the money into hiring, and keep asking for reviews.</li>
</ul>
<p>Work the number backwards. If a removal is worth $1,500 to you and half of that is left after crew, disposal and fuel, a $500 plan pays for itself with one extra removal a month and a $3,000 plan needs four. Use your own job value, and count jobs that came from Google, not clicks. Our <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> does the sums.</p>

<h2>Six questions to ask before you sign</h2>
<ol>
<li>If I leave, do I keep the website, the domain and the phone number? Is that in the contract?</li>
<li>Is my Google Business Profile in my name, with you added as a manager?</li>
<li>What exactly gets done in month one, and in month six?</li>
<li>Do you work with another tree company in my towns?</li>
<li>Will the report show calls and booked estimates, or only rankings?</li>
<li>How do I cancel, and what do I owe if I do?</li>
</ol>

<h2>What does a tree service SEO company actually do?</h2>
<p>Most tree work found on Google starts in the map results, not the plain links below them. ${RANK()} says local results are ranked mainly on relevance, distance and prominence. So a tree service SEO agency's job is to make you the most relevant and trusted option for each kind of tree job, in each town you want work in. That breaks down into searches like these:</p>
<table>
<thead><tr><th>What people search</th><th>Examples</th><th>What wins it</th></tr></thead>
<tbody>
<tr><td>Emergency and storm</td><td>emergency tree removal, tree fell on house, storm damage tree removal</td><td>An emergency page that's live all year, accurate hours, a phone that gets answered</td></tr>
<tr><td>Removal</td><td>tree removal near me, dead tree removal, crane tree removal</td><td>A removal page and a separate crane or hazard-tree page with real job photos</td></tr>
<tr><td>Trimming and care</td><td>tree trimming near me, tree pruning service, arborist near me</td><td>A trimming page, and an arborist page if you have certified arborists</td></tr>
<tr><td>Add-ons</td><td>stump grinding near me, land clearing</td><td>Their own pages and services on your Google profile</td></tr>
<tr><td>Cost</td><td>tree removal cost, how much to cut down a tree</td><td>A cost page that explains what changes the price</td></tr>
<tr><td>Town</td><td>tree service [town], tree removal [town]</td><td>Your service area plus a page for each main town where you have real jobs</td></tr>
</tbody>
</table>
<p>Our <a href="/marketing/tree-service">tree service marketing page</a> has the checklist of what an agency should cover. This guide goes into the parts tree companies most often get wrong, then prices.</p>

<h2>The map pack is where tree jobs are won</h2>
<p>The map pack is the box of three businesses with a map that sits above the plain links. For local service searches it's almost always there: in ${WEBFX_TREE()} (read December 5, 2026), WebFX says the local pack showed up in 488 of 500 home-services searches it checked, about 98%. If you're not in those three spots for "tree removal" in your town, most callers never scroll far enough to find you.</p>
<p>Three things move you into it, in this order:</p>
<ol>
<li><strong>Relevance:</strong> "Tree service" as your primary category, each service listed on your profile, and a website page for each one, so Google knows you do crane removals and stump grinding, not just "tree work".</li>
<li><strong>Prominence:</strong> more real reviews than the companies around you, recent ones, with replies, plus mentions on local sites (your chamber, local news after a storm, suppliers you work with).</li>
<li><strong>Distance:</strong> you can't change where the searcher is. You can set your service areas honestly and build town pages where you really work, which helps you show for searches that name a town.</li>
</ol>
<p>Check where you stand by searching "tree removal [town]" on your phone in each town you serve. Our <a href="/free-google-maps-audit">free Google Maps audit</a> does it across a grid of points and shows who beats you and why.</p>

<h2>Why emergency and storm searches need their own plan</h2>
<p>Tree work is the one home-service trade where demand can jump overnight. After a windstorm, everyone with a limb on the roof searches at once, and the companies that show up and answer get booked for weeks. You can't build a page the morning after a storm and expect it to rank that day. Get ready before:</p>
<ul>
<li><strong>An emergency tree removal page that stays live all year.</strong> Say what you handle (trees on houses, cars or fences, blocked driveways, split trunks), how fast you can usually get there, and which towns you cover for emergencies. Tell people to call the power company first if a tree is touching a line.</li>
<li><strong>Insurance help.</strong> Homeowners filing a claim want photos and a written invoice. If you provide them, say so. It's a reason to pick you over someone with a chainsaw and a truck.</li>
<li><strong>Accurate hours.</strong> Only list emergency or 24-hour service if someone really answers. A missed call on a storm night is a job lost to the next result.</li>
<li><strong>A plan for the phone.</strong> When 30 people call in a morning, most go to voicemail. <a href="/services/missed-call-text-back">Missed-call text-back</a> replies to every one in seconds so they wait for you instead of calling the next company.</li>
<li><strong>A Google profile post ready to go.</strong> "Storm cleanup crews available in [area] this week" with a photo from a real job, posted as soon as you can take work.</li>
</ul>

<h2>A storm-season keyword calendar for tree companies</h2>
<p>Tree searches move with the weather and the season. Have the page ready before the searches start, because a new page takes weeks to rank.</p>
<table>
<thead><tr><th>When</th><th>What people search</th><th>What to have live</th></tr></thead>
<tbody>
<tr><td>Late winter</td><td>tree pruning, dormant pruning, tree trimming cost</td><td>A trimming page that explains why winter pruning is good for many trees, and a Google post offering winter slots</td></tr>
<tr><td>Spring</td><td>tree removal near me, dead tree removal, stump grinding</td><td>Removal and stump grinding pages with this year's job photos</td></tr>
<tr><td>Summer storm season</td><td>emergency tree removal, tree fell on house, storm damage tree removal</td><td>Your all-year emergency page, accurate hours, and a phone that gets answered</td></tr>
<tr><td>Fall</td><td>tree trimming before winter, hazard tree removal, branches over roof</td><td>A hazard-tree page and a "before the winter storms" Google post</td></tr>
<tr><td>Winter storms and ice</td><td>ice damage tree removal, fallen tree removal, 24 hour tree service</td><td>The same emergency page, updated with winter examples, and storm crews posted on your profile</td></tr>
</tbody>
</table>
<p>Hurricane, wildfire and ice-storm areas shift this calendar, so swap in your own local season. The rule doesn't change: the page goes up before the demand, and the photos go up the week of the job.</p>

<h2>Trust signals: show you're certified and insured</h2>
<p>A homeowner hiring someone to drop a tree near their house wants to know two things before price: will they do it safely, and who pays if it goes wrong. Put the answers on your service pages and your Google profile, not buried on an About page:</p>
<ul>
<li><strong>ISA Certified Arborists by name,</strong> with their certification. Homeowners can look them up in ${ISA_FIND()}.</li>
<li><strong>Proof of liability insurance and workers' comp,</strong> with a line saying you'll send the certificate on request. Many homeowners and every property manager will ask.</li>
<li><strong>Your state license,</strong> if your state or city requires one for tree work.</li>
<li><strong>Equipment you own:</strong> crane, bucket truck, stump grinder. It explains why you can take jobs others can't.</li>
<li><strong>Real reviews that mention the scary part:</strong> "they took down the oak next to our roof and didn't touch a shingle."</li>
</ul>
<p>These also help you rank in a quieter way: they make your pages more useful than a competitor's, and they give reviewers specific things to mention.</p>

<h2>Removal, crane work and trimming: why each needs its own page</h2>
<p>A homeowner with a 70-foot oak leaning toward the house and a homeowner who wants the maples shaped are different buyers. One cares about safety, equipment and insurance. The other cares about tree health, price and a tidy yard. One page called "Services" can't speak to both, and Google can't tell which job you want.</p>
<ul>
<li><strong>Tree removal:</strong> what's included (cutting, hauling, cleanup), what changes the price (height, access, how close it is to the house or lines), and whether stump grinding is extra.</li>
<li><strong>Crane and hazard-tree removal:</strong> the equipment you run, the tight spots you work in, your insurance, and photos of crane jobs over roofs and fences. This is where higher-ticket work comes from, and few competitors give it a page.</li>
<li><strong>Trimming and pruning:</strong> seasonal timing, health and clearance from roofs, and maintenance plans for HOAs and property managers if you offer them.</li>
<li><strong>Stump grinding and land clearing:</strong> short pages, but real searches with buyers ready to book.</li>
<li><strong>Arborist services:</strong> only if you employ certified arborists. Homeowners can check ISA credentials in ${ISA_FIND()}, so keep your crew's listings up to date and name the certification on the page.</li>
</ul>

<h2>Service-area towns: how many pages should a tree company have?</h2>
<p>On your Google Business Profile, ${SERVICE_AREA()} allow up to 20 service areas, set by city, ZIP code or similar area, and say the whole area shouldn't be more than about 2 hours' drive from where you're based. A radius isn't allowed. Pick the towns you want work in, not every town you've ever driven to.</p>
<p>On your website, write a town page only when you have something real to say about that town: jobs you've done there, photos, local tree issues, reviews from customers there. ${SPAM()} name pages built to target cities that funnel to one place as doorway abuse, and blocks of city names as keyword stuffing. Twenty pages that swap the town name are worse than five good ones. More on setup in <a href="/guides/google-business-profile-service-area">how to set your Google Business Profile service area</a>.</p>

<h2>Photos and video: the proof tree buyers look for</h2>
<p>Tree work is scary to buy. People worry about a tree through the roof, a crew that's not insured, and a yard left full of sawdust. Photos answer all three better than words. Aim for a few new ones every week of the season:</p>
<ul>
<li>Your crew in gear, your trucks, chippers and crane, with your name visible</li>
<li>Before, during and after on big removals, especially near houses</li>
<li>The cleaned-up yard at the end of the job</li>
<li>Short clips of a section coming down on a rope or a crane pick</li>
</ul>
<p>Put them on your Google profile and on the matching service page, with a plain caption: the job and the town. Only use your own photos: stock images of someone else's crew prove nothing, and homeowners can tell.</p>

<h2>How do those prices compare with SEO in general?</h2>
<p>The table at the top covers companies that sell to tree services. Here's what the broader market charges, from sources we checked on November 30, 2026:</p>
<table>
<thead><tr><th>Source</th><th>What it says</th><th>Type of source</th></tr></thead>
<tbody>${MARKET_ROWS}
</tbody>
</table>
<p>For a tree company in one metro or a handful of towns, that's the realistic range: a few hundred dollars a month buys basic profile upkeep, while $1,000 to $3,500 a month should buy profile management, new pages, reviews and reporting. Prices rise with competition and the number of towns. For the general picture, see <a href="/guides/contractor-seo-cost">how much SEO costs for contractors</a>.</p>

<h2>How long does tree service SEO take?</h2>
<table>
<thead><tr><th>Work</th><th>When you usually see it</th></tr></thead>
<tbody>
<tr><td>Fixing your Google profile (category, services, hours, photos)</td><td>Weeks</td></tr>
<tr><td>Answering or texting back every call</td><td>Right away: you stop losing callers you already have</td></tr>
<tr><td>New service pages ranking</td><td>A few months</td></tr>
<tr><td>Town pages and wider map-pack reach</td><td>Several months, depending on competition</td></tr>
<tr><td>Reviews</td><td>They add up for as long as you keep asking</td></tr>
</tbody>
</table>
<p>That's why the storm calendar above matters: work you start in spring is what ranks in the summer storm season.</p>

<h2>Red flags when you hire a tree service SEO company</h2>
<ul>
<li><strong>"Guaranteed #1 on Google."</strong> Nobody controls Google's rankings, and distance from the searcher alone changes who shows first.</li>
<li><strong>Keywords added to your business name</strong> ("Smith Tree Removal Stump Grinding Emergency [City]"). It breaks Google's profile rules and can get the listing suspended.</li>
<li><strong>Fake addresses</strong> to show up in more towns. Same risk, bigger fall.</li>
<li><strong>Dozens of copy-paste town pages</strong> in the first month.</li>
<li><strong>Reports with rankings and traffic but never calls or jobs.</strong></li>
<li><strong>A 12-month contract with no exit,</strong> or an agency that owns your Google profile or website instead of you.</li>
<li><strong>Buying reviews,</strong> or asking only happy customers. Both break Google's rules.</li>
</ul>

<h2>Tree service SEO you can do yourself this month</h2>
<ol>
<li>Check your Google Business Profile: real business name only, "Tree service" as the primary category, every service listed with a short description, accurate hours. If it isn't verified yet, see <a href="/guides/how-to-verify-google-business-profile">how to verify a Google Business Profile</a>.</li>
<li>Set your service areas to the towns you want, up to 20.</li>
<li>Add 10 real photos: crew, equipment, a big removal, a clean yard.</li>
<li>Make sure your website has separate pages for removal, trimming, stump grinding and emergency work.</li>
<li>Text every customer from this season a direct link to leave a Google review, once, the same way for everyone. See <a href="/guides/tree-service-review-management">tree service review management</a>.</li>
<li>Turn on a missed-call text-back before storm season.</li>
</ol>

<h2>How we do tree service SEO</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. NW Premier Tree Services, in Vancouver, WA and Portland, OR, is one of our <a href="/results#clients">clients</a>. For tree companies we manage your Google Business Profile (you own it, we manage it), build pages for each service and town you want, ask every customer for a Google review and text back every missed call. Our local SEO is {{PRICE:seo}}, and the two smaller plans are month to month. If your profile is stuck unverified, call us at ${PHONE}: we walk you through verification free, and Cooling Comfort went from months stuck to verified 3 days after one call (<a href="/results/cooling-comfort">read the story</a>).</p>
<p>Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see our <a href="/services/local-seo">local SEO service</a> and <a href="/pricing">pricing</a>. For the website side, read <a href="/guides/tree-service-website-cost">what a tree service website costs</a>.</p>
`,
    faq: [
      ["What does a tree service SEO company do?", "It gets your business into Google Maps and search results when people near you look for tree removal, trimming, stump grinding or emergency storm work. That means managing your Google Business Profile, building a page for each service and main town, adding real job photos, earning Google reviews and reporting on calls and jobs."],
      ["How much does tree service SEO cost?", "Companies that publish prices for tree services or contractors start at $247 to $3,750 a month, as of January 1, 2027. The lower end covers a website, a Google profile and basic local SEO. The upper end is an agency adding pages and managing more of your marketing. Some add a setup fee of around $1,000."],
      ["Who owns my website if I leave my SEO company?", "It depends on the contract, and many companies don't say on their website. Ask for it in writing before you sign: you should keep the domain, the website, the Google Business Profile and the phone number."],
      ["Should a tree service have separate pages for removal and trimming?", "Yes. They're different searches with different buyers. Removal and crane work buyers care about safety, equipment and insurance. Trimming buyers care about tree health, timing and price. Separate pages let each one rank and answer the right questions."],
      ["How do I show up for emergency tree removal after a storm?", "Have an emergency page live all year, keep your hours accurate, post on your Google profile as soon as you can take storm work, and make sure every call gets answered or texted back. A page built the morning after a storm won't rank in time."],
      ["How many towns can I add to my Google Business Profile?", "Google allows up to 20 service areas, set by city or ZIP code, and says the overall area shouldn't be more than about 2 hours' drive from your base. A radius isn't allowed."],
      ["How long does tree service SEO take to work?", "Fixing your profile, photos and missed calls can help within weeks. New pages and town rankings usually take a few months, and reviews keep compounding as long as you keep asking."],
      ["How do I get my tree business in the Google map pack?", "Set \"Tree service\" as your primary category, list every service on your Google Business Profile, build a website page for each one, add real job photos every week, and get more recent Google reviews than the companies around you. You can't control distance, so set honest service areas and build town pages where you really work."],
      ["What keywords should a tree service target?", "Start with the jobs you want most: tree removal, emergency tree removal, crane tree removal, tree trimming, stump grinding and arborist, each with \"near me\" and your towns. Add cost searches like \"tree removal cost\" with a page that explains what changes the price, and storm searches before storm season."],
      ["Is Google Local Services Ads worth it for tree companies?", "Often, yes. Google lists tree services as a Local Services Ads category, so you pay per lead and show above the map pack. It works best alongside SEO, because the same reviews and profile help both. See our guide to Local Services Ads for contractors."],
    ],
  },

  // ------------------------------------------------------------------ 2. DECK BUILDER SEO
  {
    slug: "deck-builder-seo",
    path: "/guides/deck-builder-seo",
    title: "SEO for Deck Builders: Get Found and Get More Deck Leads",
    description: "SEO for deck builders: how homeowners find a deck builder, what they check, and how to win local search with project pages, reviews and material guides.",
    h1: "SEO for deck builders: how homeowners find you, and how to get picked",
    lede: "SEO for deck builders means showing up on Google Maps and search when homeowners near you plan a deck, then giving them what they check before they call: photos of decks like the one they want, recent reviews, the materials you build with, and proof you're licensed and insured. Get those in place before spring and the leads come to you instead of a lead site.",
    eyebrow: "Deck builder marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "See where your deck company ranks before the season starts",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners find a deck builder by searching Google, looking at photos of past decks, reading reviews and checking materials, license and insurance. Local SEO for deck builders means a complete Google Business Profile, a page for each finished project (material, size, town, photos), pages on materials and cost, steady Google reviews and starting in late winter, when people plan.</p></div>

<h2>How do homeowners find a deck builder?</h2>
<p>Most start with a search like "deck builders near me" or "composite deck installation [town]", look at the map results, and open the two or three builders whose photos and reviews look right. Some start from a decking brand's builder locator, a neighbor's referral or a lead site. Whatever the starting point, they nearly all check the same things before they call. Two good examples of what homeowners are told to look for: ${TREX_HIRE()} and ${FTC_HIRE()}. Between them, the checklist is:</p>
<ul>
<li>Photos of recent decks that match the style they want</li>
<li>Online reviews, references and years in business</li>
<li>An active contractor's license (where your state requires one) and liability insurance</li>
<li>Experience with the material they want, and any brand certifications</li>
<li>Who pulls permits and handles HOA approval</li>
<li>A written proposal with materials, scope, timeline and payment milestones, not a big cash deposit</li>
<li>How quickly and clearly the builder replies</li>
</ul>
<p>That list is your SEO plan. Every item is something you can show on your website and Google profile.</p>

<h2>Turn the homeowner checklist into your website</h2>
<table>
<thead><tr><th>What homeowners check</th><th>What to put on your site and profile</th></tr></thead>
<tbody>
<tr><td>Decks like the one they want</td><td>A page per standout project, not just a gallery (see below)</td></tr>
<tr><td>Reviews</td><td>Recent Google reviews, with a few quoted on each project page</td></tr>
<tr><td>License and insurance</td><td>License number and "insured" in the footer of every page, and on your profile description</td></tr>
<tr><td>Materials</td><td>Pages on wood vs composite and the brands you install, with any certifications</td></tr>
<tr><td>Permits and HOAs</td><td>A short "How a deck project works" page: design, permit, build, inspection</td></tr>
<tr><td>Price</td><td>A cost page with what changes the price (size, height, material, railings, stairs)</td></tr>
<tr><td>Fast replies</td><td>A click-to-call button, a short form, and a text back to every missed call</td></tr>
</tbody>
</table>

<h2>Local SEO for deck builders starts with Google Maps</h2>
<p>For "deck builders near me", Google shows the map first, and ${RANK()} says those results depend mainly on relevance, distance and prominence. For a deck builder that means:</p>
<ul>
<li>The primary category that best matches your main work, with secondary categories for what else you really do. See <a href="/guides/google-business-profile-categories">choosing Google Business Profile categories</a>.</li>
<li>Every service listed: new decks, composite decks, deck repair, deck replacement, railings, pergolas, covered decks, staining and sealing if you do it.</li>
<li>A service area made of the towns you want to build in.</li>
<li>Photos of every finished deck, added through the season.</li>
<li>A Google review from every customer, asked for at the final walkthrough. Ask them to add a photo of the new deck if they're happy to.</li>
</ul>

<h2>Project pages beat a photo gallery</h2>
<p>A gallery of 60 photos with no words gives Google nothing to rank. A page called "Composite deck with pergola in [town]" matches exactly what a nearby homeowner searches for, and shows them their neighbor trusted you. Each project page needs:</p>
<ol>
<li>A plain title: material, feature, town.</li>
<li>Three or four sentences: what the homeowner wanted, any challenge (slope, second story, HOA rules), how long it took.</li>
<li>Size, material and brand, railing type.</li>
<li>Before, during and after photos.</li>
<li>The customer's review, if they left one.</li>
<li>A link to your cost page and a button to request a design visit.</li>
</ol>
<p>Ten of these do more for SEO than any amount of blog posts. If your best work lives on Instagram or Facebook, bring it onto your own site, where Google can use it.</p>

<h2>Material and cost pages bring in planners early</h2>
<p>Deck buyers research for weeks. "Composite vs wood deck", "how long does a composite deck last" and "cost to build a deck" are planning searches that come months before the call. Answer them honestly for your area and you're the first builder they trust. You don't need to publish exact prices: explain what moves the cost and give ranges if you're comfortable.</p>
<p>If you're in a manufacturer's installer program, say so. TrexPro, for example, is Trex's certified contractor program, and homeowners can search for one in ${TREX_FIND()}. Make sure your listing in any locator is complete and links to your site. Those homeowners have already chosen the material and are looking for a builder.</p>

<h2>Where deck builder leads come from</h2>
<table>
<thead><tr><th>Lead source</th><th>Yours alone?</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Google Business Profile and website</td><td>Yes</td><td>No fee per lead. Takes months to build, then keeps working.</td></tr>
<tr><td>Referrals and past customers</td><td>Yes</td><td>The cheapest jobs you'll book. Ask every happy customer, and stay in touch.</td></tr>
<tr><td>Manufacturer builder locators</td><td>Usually</td><td>Buyers who already picked the material. Check each program's rules.</td></tr>
<tr><td>Google Ads</td><td>Yes</td><td>Fast, but you pay per click. Needs a good landing page.</td></tr>
<tr><td>Lead sites (Angi, Thumbtack and similar)</td><td>Often shared</td><td>Fills gaps, but you compete on speed and price. See <a href="/guides/exclusive-vs-shared-leads">exclusive vs shared leads</a>.</td></tr>
</tbody>
</table>
<p>Whatever the source, a deck lead is only worth something if you answer and follow up. Many deck jobs are won on the second or third contact after the estimate: read <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.</p>

<h2>Deck repair and replacement: the searches that run all year</h2>
<p>New decks are seasonal, but "deck repair near me", "rotted deck boards" and "deck replacement" come in all year, often from homeowners selling a house or worried about safety. These buyers want speed more than design. If you do repair work, give it its own page and Google profile service, say how soon you can usually come out, and show photos of failed boards, loose railings and rebuilt stairs. Many replacement jobs start as a repair call, so this page can feed your bigger work too. Inspection and repair also fill the slow months when new builds pause.</p>

<h2>When should deck builders start SEO?</h2>
<p>In the fall or early winter. New pages usually take a few months to rank, and homeowners start planning spring decks in late winter. If you start in April, the planners have already booked someone. Use the slow months to write project pages from last season, ask last season's customers for reviews, and send past customers a short note about booking early.</p>

<h2>What does SEO for deck builders cost?</h2>
<p>Agency SEO for a home-service business commonly runs $1,000 to $3,500 a month, per ${HOOK()}. For more on rates and pricing models for builders and remodelers, read <a href="/guides/construction-company-seo-cost">how much SEO costs for a construction company</a>.</p>

<h2>What we do for deck builders</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For deck builders we manage your Google Business Profile, build project, material and town pages, ask every customer for a Google review and text back every missed call. Our local SEO is {{PRICE:seo}}, and we sell {{PRICE:plans}}. See <a href="/marketing/deck-builders">marketing for deck builders</a>, our <a href="/services/local-seo">local SEO service</a>, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>. Also useful: <a href="/guides/best-crm-for-deck-builders">the best CRM for deck builders</a>.</p>
`,
    faq: [
      ["How do homeowners find a deck builder?", "Most search Google for deck builders near them, compare the builders in the map results, look at photos of past decks, read reviews and check license, insurance and the materials the builder uses. Some start from a decking brand's builder locator or a referral."],
      ["What is local SEO for deck builders?", "It's getting your deck company into the Google Maps results and local searches in the towns you serve. It means a complete Google Business Profile, project pages with photos and towns, material and cost pages, and steady Google reviews."],
      ["How do deck builders get more leads?", "Build what you own first: a strong Google profile, project pages and reviews from every customer, plus referrals from past customers. Add Google Ads or lead sites to fill gaps, and answer every lead fast."],
      ["Should a deck builder publish prices?", "Explain what changes the price (size, height, material, railings, stairs) and give ranges if you're comfortable. It helps planners budget and filters out people who aren't a fit."],
      ["When should deck builders start marketing?", "Fall and early winter. Pages take months to rank and homeowners start planning in late winter, so work started in spring arrives late."],
      ["Do project pages really help deck builder SEO?", "Yes. A page titled with the material, feature and town matches what nearby homeowners search, and it shows real proof. A gallery with no text gives Google little to rank."],
    ],
  },

  // ------------------------------------------------------------------ 3. PAINTING CONTRACTOR SEO
  {
    slug: "painting-contractor-seo",
    path: "/guides/painting-contractor-seo",
    title: "Painting Contractor SEO Pricing: What Painters Really Pay",
    description: "Painting contractor SEO pricing from real published prices ($249 to $9,200 a month), what each budget buys a painter, and what painter SEO should include.",
    h1: "Painting contractor SEO pricing: what painters pay, and what they should get",
    lede: "Painting contractor SEO and marketing services range from about $249 a month for a bundled website-and-SEO program to $2,900 to $9,200 a month for big-agency SEO plans, based on prices published in November 2026. Most painters land in the $1,000 to $3,500 a month range for real work. Here's what each budget buys, what to demand, and the red flags.",
    eyebrow: "Painter marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "See how your painting company compares to the top 3 near you",
    content: `
<div class="callout"><p><strong>Short version:</strong> published prices we found run from $249 a month (Footbridge Media's painter program, no contract) to $2,900 to $9,200 a month (WebFX's SEO plans, 6-month commitment). Surveys and agency guides put typical SEO retainers at $1,000 to $5,000 a month. For a local house painter, money is best spent on your Google Business Profile, a page for each service, reviews from every job and fast replies, not on 30 city pages or traffic reports.</p></div>

<p>Choosing a full-service agency (ads, follow-up and contract terms too), not just SEO? See <a href="/guides/painting-marketing-company">how to choose a painting contractor marketing agency</a>.</p>

<h2>How much does painting contractor SEO cost?</h2>
<p>Here's what we found published, checked November 30, 2026. Agencies that specialize in painters rarely publish prices, so the table mixes painter-specific, contractor and general SEO figures. Each one is labeled.</p>
<table>
<thead><tr><th>Source</th><th>What it says</th><th>Type of source</th></tr></thead>
<tbody>
<tr><td>${FOOTBRIDGE_PAINT()}</td><td>$249 a month, $0 setup, no contract. Bundles a website, local SEO, Google profile upkeep and more.</td><td>Painter-specific program</td></tr>${MARKET_ROWS}
</tbody>
</table>
<p>The gap between $249 and $9,200 a month isn't just greed or generosity. It's how much custom work is done each month, and how many people do it. A template program is cheap because the same pages and posts serve thousands of clients. A big-agency plan is expensive because a team writes and builds for you. Most single-location painters don't need the top end.</p>

<h2>Painting contractor marketing agency pricing: what each budget buys</h2>
<p>This is our read of what's realistic at each level, based on the market prices above. Use it to judge any quote.</p>
<table>
<thead><tr><th>Monthly budget</th><th>What you can realistically expect</th></tr></thead>
<tbody>
<tr><td>Under $500</td><td>A template website, basic Google profile upkeep, automated posts and reports. Fine for a brand-new painter. Little custom writing.</td></tr>
<tr><td>$500 to $1,500</td><td>Profile management, a review request system, a few new pages, and a monthly report. Good for one town and a small crew.</td></tr>
<tr><td>$1,500 to $3,500</td><td>All of the above plus regular new service and town pages, website fixes, photo and post management, and reporting on calls and booked estimates.</td></tr>
<tr><td>$3,500 and up</td><td>Several locations or a large metro, paid ads management, more content each month. Ad spend is usually extra.</td></tr>
</tbody>
</table>
<p>Paid ads are priced separately from SEO. ${HOOK()} puts Google Ads management at $500 to $2,500 a month, plus the ad spend itself.</p>

<h2>What painting contractor marketing services should include</h2>
<p>Whatever you pay, a painter marketing service should do the work that gets calls, not just the work that's easy to report. Ask for this list in writing:</p>
<ul>
<li><strong>Google Business Profile management:</strong> the right categories, every service listed (interior, exterior, cabinets, commercial, deck staining), weekly photos and posts, your real service area.</li>
<li><strong>A page for each service</strong> with your process, prep and cleanup photos, and what changes the price.</li>
<li><strong>A Google review request after every job,</strong> to every customer, with no filtering. See <a href="/guides/painting-company-reputation-management">reputation management for painting companies</a>.</li>
<li><strong>Fast replies:</strong> a text back to every missed call, because painting leads often contact more than one painter.</li>
<li><strong>Estimate follow-up,</strong> since homeowners collect quotes and take their time.</li>
<li><strong>Reporting on calls, form fills and booked estimates,</strong> not only rankings and traffic.</li>
<li><strong>You own everything:</strong> your Google profile, your domain and your ad accounts.</li>
</ul>
<p>Our <a href="/marketing/painting">painting contractor marketing page</a> walks through how that looks for a painter, including a seasonal calendar and a comparison table for choosing an agency.</p>

<h2>SEO for a house painter: the pages that rank</h2>
<p>A house painter's website doesn't need to be big. It needs the right pages, each answering what a homeowner wants to know:</p>
<table>
<thead><tr><th>Page</th><th>Searches it answers</th><th>What makes it work</th></tr></thead>
<tbody>
<tr><td>Exterior house painting</td><td>exterior house painters, cost to paint house exterior</td><td>Prep steps, paint brands, weather timing, before and after photos</td></tr>
<tr><td>Interior painting</td><td>interior painters near me, painting a room cost</td><td>Furniture and floor protection photos, how long it takes</td></tr>
<tr><td>Cabinet painting</td><td>cabinet painting near me, kitchen cabinet refinishing</td><td>The process (spray or brush, cure time), close-up finish photos</td></tr>
<tr><td>Commercial painting</td><td>commercial painting contractor</td><td>After-hours work, insurance, property manager references</td></tr>
<tr><td>Cost guide</td><td>how much do painters charge</td><td>What changes the price in your area, honest ranges if you're comfortable</td></tr>
<tr><td>Town pages</td><td>house painters [town]</td><td>Only towns with real jobs, photos and reviews</td></tr>
</tbody>
</table>
<p>If you hold EPA lead-safe certification for pre-1978 homes, put it on every page. Owners of older homes look for it. For what a site like this costs to build, read <a href="/guides/painting-contractor-website-cost">painting contractor website cost</a>.</p>

<h2>Other professional services for painters worth paying for</h2>
<p>People who search "professional services for painters" are often looking past marketing. In our experience, the services that pay back fastest for a painting company are:</p>
<ul>
<li><strong>Call answering or a missed-call text-back,</strong> because you're on a ladder when leads call.</li>
<li><strong>Job management and estimating software,</strong> so quotes go out fast and follow-ups don't slip. See <a href="/guides/best-crm-for-painters">the best CRM for painters</a>.</li>
<li><strong>A bookkeeper or accountant</strong> who knows job costing, so you know which jobs make money.</li>
<li><strong>An insurance agent</strong> who understands contractor liability, since homeowners and Google screening both ask for proof.</li>
</ul>

<h2>How to compare two painting marketing quotes</h2>
<p>Two agencies can quote $1,200 a month and deliver very different things. Put the quotes side by side and ask each agency the same questions:</p>
<ol>
<li>How many new pages will you write each month, and for which services and towns?</li>
<li>Who sends review requests, and does every customer get one?</li>
<li>What happens when a lead calls and I don't pick up?</li>
<li>Which numbers will my monthly report show? (You want calls, form fills, booked estimates and reviews.)</li>
<li>Is there a contract or setup fee, and what do I keep if I leave?</li>
</ol>
<p>The cheaper quote isn't always the better deal, and neither is the more expensive one. Pick the one whose answers you can check yourself in your Google profile and your phone log.</p>

<h2>Red flags in a painting marketing quote</h2>
<ul>
<li>A long contract with no exit and no results you can check</li>
<li>Keywords stuffed into your Google business name</li>
<li>Dozens of near-identical city pages for towns you've never painted in. ${SPAM()} call this doorway abuse.</li>
<li>Buying reviews or only asking happy customers</li>
<li>"Guaranteed #1 ranking"</li>
<li>The agency owns your Google profile, website or ad account</li>
<li>Reports full of impressions and traffic but no calls or estimates</li>
</ul>

<h2>What a painter can do without an agency</h2>
<ol>
<li>Fill in every service on your Google Business Profile with a short description.</li>
<li>Add 10 job photos, including prep and cleanup shots, and keep adding a few a week.</li>
<li>Text every customer from the last six months your Google review link, once.</li>
<li>Make sure exterior, interior and cabinet painting each have their own page.</li>
<li>Turn on a missed-call text-back.</li>
<li>Track where every lead comes from for a month, then cut what doesn't book. Our guide to <a href="/guides/house-painting-leads">house painting leads</a> compares the sources.</li>
</ol>

<h2>How we price painting contractor SEO</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our prices are on our website, not behind a sales call: {{PRICE:plans}}. Our local SEO is {{PRICE:seo}}. Review requests after every job and missed-call text-back start at {{PRICE:from}}. You own your Google profile; we manage it. See <a href="/pricing">pricing</a>, our <a href="/services/local-seo">local SEO service</a>, or get a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you stand first.</p>
`,
    faq: [
      ["How much does SEO cost for a painting contractor?", "Published prices we checked in November 2026 run from $249 a month for Footbridge Media's bundled painter program to $2,900 to $9,200 a month for WebFX's SEO plans. Agency guides put typical home-service SEO at $1,000 to $3,500 a month."],
      ["What should a painting contractor marketing agency include?", "Google Business Profile management, a page for each service, a Google review request after every job, fast replies to missed calls, estimate follow-up and reporting on calls and booked estimates. You should own your profile, domain and ad accounts."],
      ["Is a cheap painter marketing service worth it?", "It can be for a new painter who needs a website and a managed profile. Very cheap plans usually mean template pages and automated reports, so check what custom work you get each month."],
      ["Are Google Ads included in painting SEO pricing?", "Usually not. Ads management is a separate fee, which Hook Agency's 2026 guide puts at $500 to $2,500 a month, and the ad spend is paid on top."],
      ["What pages should a house painter's website have?", "Separate pages for exterior painting, interior painting and cabinet painting, plus commercial work if you do it, a cost guide and pages for the main towns where you have real jobs and reviews."],
      ["How long does SEO take for a painting company?", "Profile fixes, photos and review requests can help within weeks. New pages usually take a few months to rank. Start before your busy season."],
    ],
  },

  // ------------------------------------------------------------------ 4. CONSTRUCTION COMPANY SEO COST
  {
    slug: "construction-company-seo-cost",
    path: "/guides/construction-company-seo-cost",
    title: "Construction Company SEO Cost: 2026 Rates and Pricing Models",
    description: "SEO rates for construction companies, usually $1,000 to $5,000 a month: prices by type of builder, retainer vs project vs hourly, payback math and red flags.",
    h1: "How much does SEO cost for a construction company? 2026 rates",
    lede: "SEO for a construction company usually costs $1,000 to $5,000 a month on retainer, $75 to $200 an hour, or $500 to $5,000 for a one-off project, based on agency guides and a survey of SEO providers. Where you land depends on how many towns and project types you target and how competitive your market is. Here are the rates, the pricing models and what each budget should buy.",
    eyebrow: "Construction SEO", readMinutes: 11, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want a straight answer on what your construction company needs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> monthly retainers are the norm, commonly $1,000 to $5,000 a month (WebFX, October 2026). Hourly SEO help usually costs $75 to $200 an hour, and one-off projects $500 to $5,000. In the US and Canada, 79.1% of SEO providers charge at least $1,001 a month (Ahrefs survey). General contractors, remodelers and concrete companies need fewer, deeper pages than service trades: project pages, cost guides and reviews from every client.</p></div>
<p>This guide is for general contractors, home builders, remodelers and concrete contractors. If you run a service trade like plumbing or HVAC, our broader guide on <a href="/guides/contractor-seo-cost">how much SEO costs for contractors</a> fits better.</p>

<h2>SEO rates for construction companies: what the market charges</h2>
<p>We couldn't find a trustworthy price survey for construction companies alone, so these are the broadest, best-documented figures, checked November 30, 2026:</p>
<table>
<thead><tr><th>Source</th><th>Monthly retainer</th><th>Hourly</th><th>Per project</th></tr></thead>
<tbody>
<tr><td>${AHREFS()} (updated Aug 15, 2024)</td><td>Most common $501 to $1,000 (20.4%). US and Canada: 79.1% charge $1,001 or more.</td><td>Most common $75 to $100 (24%). US and Canada: 66.7% charge $75 to $200.</td><td>Most common $2,501 to $5,000 (21.2%)</td></tr>
<tr><td>${WEBFX_COST()} (Oct 2026)</td><td>$1,000 to $5,000. Small businesses $1,500 to $3,500.</td><td>$75 to $200</td><td>$500 to $5,000</td></tr>
<tr><td>${HOOK()} (edited Nov 5, 2026)</td><td>$1,000 to $3,500 for home-service businesses</td><td>Not given</td><td>Not given</td></tr>
<tr><td>${WEBFX_PLANS()}</td><td>Published plans from $2,900 to $9,200, each with a 6-month commitment</td><td>Not given</td><td>Not given</td></tr>
</tbody>
</table>
<p>The same answer holds for "how much does SEO cost for tradesmen": the price is driven by competition, the number of towns and services, and how much custom work is done each month, more than by the trade itself.</p>

<h2>Construction SEO cost by type of company</h2>
<p>Agencies that publish ranges by trade put construction businesses here (agency figures, read December 5, 2026):</p>
<table>
<thead><tr><th>Type of company</th><th>Monthly range quoted</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Custom home builders</td><td>$2,000 to $5,000</td><td>${HOMESHOWOFF()} (updated Nov 10, 2026)</td></tr>
<tr><td>Remodelers</td><td>$1,500 to $3,500</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
<tr><td>Roofing contractors</td><td>$1,500 to $4,000</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
<tr><td>Single-trade, local (one service, one area)</td><td>$1,500 to $2,500</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
<tr><td>Multi-service, metro-wide</td><td>$2,500 to $4,000</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
<tr><td>Multi-location or commercial general contractor</td><td>$4,000 to $5,000 and up</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
<tr><td>Local SEO only (profile, citations, reviews)</td><td>$500 to $1,000</td><td>${HAWKSEM()} (Sept 2025)</td></tr>
<tr><td>One-off SEO audit</td><td>$1,500 to $3,500 once</td><td>${HOMESHOWOFF("HomeShowOff")}</td></tr>
</tbody>
</table>
<p>Both are agencies that sell SEO, so read these as the asking prices of the market, not a neutral survey. They line up with the broader figures above: most small and mid-sized construction companies are quoted somewhere between $1,500 and $5,000 a month.</p>

<h2>Residential vs commercial general contractors</h2>
<p>The same "general contractor" label hides two very different SEO jobs, and the price follows the job:</p>
<table>
<thead><tr><th></th><th>Residential GC or remodeler</th><th>Commercial GC</th></tr></thead>
<tbody>
<tr><td>Who searches</td><td>Homeowners, on their phone, often months before the project</td><td>Owners, developers and facility managers, often on a desktop, often via a bid list</td></tr>
<tr><td>What ranks</td><td>Google Business Profile, reviews, project pages, cost guides for your area</td><td>Project portfolio pages by sector, capability pages, safety and bonding information</td></tr>
<tr><td>Reviews</td><td>Decide who gets the call</td><td>Matter less than references and past projects</td></tr>
<tr><td>Where the money goes</td><td>Local SEO, content and reviews in the $1,000 to $3,500 range</td><td>Fewer, deeper pages and outreach; often the higher tiers</td></tr>
</tbody>
</table>
<p>If a quote doesn't say which buyer it's built for, ask. A residential plan sold to a commercial GC, or the other way around, spends your money on the wrong pages.</p>

<h2>Monthly retainer, project or hourly: which pricing model fits?</h2>
<table>
<thead><tr><th>Model</th><th>Typical rate</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Monthly retainer</td><td>$1,000 to $5,000 a month</td><td>Ongoing pages, profile work and reviews. Most construction companies.</td><td>Long contracts, vague deliverables, reports with no leads</td></tr>
<tr><td>Project</td><td>$500 to $5,000</td><td>A one-time fix: site rebuild, technical cleanup, a set of project pages</td><td>Work that stops when the project ends. Rankings fade without upkeep.</td></tr>
<tr><td>Hourly</td><td>$75 to $200 an hour</td><td>An audit, a strategy session, or coaching your in-house person</td><td>Open-ended hours with no agreed outcome</td></tr>
<tr><td>Pay per lead or per ranking</td><td>Varies</td><td>Rarely a good fit for builders</td><td>Leads you can't verify, rankings for phrases nobody searches, and pages you don't own</td></tr>
</tbody>
</table>
<p>Rates in the table come from the WebFX and Ahrefs figures above.</p>

<h2>What each price tier buys a construction company</h2>
<p>Our read of what's realistic at each level, so you can judge a quote:</p>
<table>
<thead><tr><th>Monthly budget</th><th>What you can realistically expect</th></tr></thead>
<tbody>
<tr><td>Under $1,000</td><td>Google Business Profile upkeep, a review request system, small website fixes, a basic monthly report. Fine for one town and a referral-heavy business.</td></tr>
<tr><td>$1,000 to $2,500</td><td>The above plus a few new project or service pages a month, photo and post management, and reporting on calls and form fills.</td></tr>
<tr><td>$2,500 to $5,000</td><td>Several towns or a large metro, cost guides, project case pages, technical work, links from local suppliers and associations.</td></tr>
<tr><td>Over $5,000</td><td>Multiple locations, commercial and residential programs, ads management on top. Ad spend extra.</td></tr>
</tbody>
</table>

<h2>Why construction SEO is different from service-trade SEO</h2>
<ul>
<li><strong>Fewer, bigger jobs.</strong> A remodeler might finish 30 projects a year. Each one should become a project page, a set of profile photos and a review.</li>
<li><strong>Long research.</strong> Homeowners read about kitchen, addition and driveway costs months before they call. Honest cost guides for your area bring them to you early. See <a href="/marketing/remodeling">remodeling marketing</a>.</li>
<li><strong>Bigger service areas.</strong> Builders often drive farther than service techs, but town pages still need real jobs behind them. ${SPAM()} treat copy-paste city pages as doorway abuse.</li>
<li><strong>Few reviews by default.</strong> Builder and GC clients rarely leave reviews unless asked. Asking every homeowner client at handover changes that.</li>
<li><strong>Two buyers.</strong> Homeowners and commercial clients search differently. If you want both, give each its own pages.</li>
</ul>

<h2>Concrete contractor SEO pricing</h2>
<p>We found no published, sourced price list specific to concrete contractors, so the market ranges above apply. A concrete company in one metro usually needs the lower-middle tier: a strong Google profile, a page per project type (driveways, patios, stamped and decorative, retaining walls, repair, foundations), photos tagged by town, and reviews from every homeowner job. Because most concrete work comes from builders who don't leave reviews, a review request to every homeowner customer moves the needle fast. More in <a href="/marketing/concrete-contractors">concrete contractor marketing</a> and <a href="/guides/concrete-contractor-reputation-management">concrete contractor reputation management</a>.</p>

<h2>Remodeling PPC pricing</h2>
<p>Pay-per-click (Google Ads) has two costs: the management fee and the clicks themselves.</p>
<ul>
<li><strong>Management:</strong> ${HOOK()} puts Google Ads management at $500 to $2,500 a month for home-service businesses. ${AGENCYANALYTICS()} (July 2025) says agencies that charge a percentage typically take 10% to 20% of monthly ad spend.</li>
<li><strong>Clicks and leads:</strong> ${LOCALIQ_ALL()} (updated June 1, 2026) put the Home and Home Improvement category at an average $8.33 per click and $90.92 per lead. ${LOCALIQ_HS()} (April 2024 to March 2025) put general construction and contractors at a median $165.67 per lead.</li>
<li><strong>Local Services Ads:</strong> ${NINETY9()} put general contracting at $50.17 per lead (January to March 2026). See <a href="/guides/local-services-ads-for-contractors">Local Services Ads for contractors</a>.</li>
</ul>
<p>Ads stop when the budget stops. For a remodeler, PPC works best to fill gaps while SEO and reviews build. Compare the two in <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>.</p>

<h2>Is the price worth it? Do the math</h2>
<p>Take your average gross profit per job. If a bathroom remodel leaves you $8,000 and SEO costs $2,000 a month, one extra job every four months pays for it. A driveway that leaves $2,500 needs more jobs to cover the same fee. Plug your own numbers into the <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a>, and judge any agency on booked jobs, not traffic. For the bigger budget picture, see <a href="/guides/home-service-marketing-agency-cost">what a home-service marketing agency costs</a>.</p>

<h2>How long until construction SEO pays off?</h2>
<p>${HOMESHOWOFF("HomeShowOff")} tells contractors to expect returns in 6 to 12 months. Google's own ${A("https://developers.google.com/search/docs/fundamentals/do-i-need-seo", "guide to hiring an SEO")} says that in most cases it takes four months to a year to make the improvements and start seeing the benefit. So the honest way to judge a fee is how many extra jobs you need, over a year, to cover it:</p>
<table>
<thead><tr><th>Monthly SEO fee</th><th>Yearly cost</th><th>Jobs to break even at $3,000 profit each</th><th>At $10,000 profit each</th></tr></thead>
<tbody>
<tr><td>$1,000</td><td>$12,000</td><td>4</td><td>1.2</td></tr>
<tr><td>$2,500</td><td>$30,000</td><td>10</td><td>3</td></tr>
<tr><td>$5,000</td><td>$60,000</td><td>20</td><td>6</td></tr>
</tbody>
</table>
<p>For a remodeler or custom builder with big jobs, a few extra projects a year covers even the upper tier. For a concrete or handyman-style business with small tickets, the lower tiers and a strong review system usually make more sense.</p>

<h2>Why is some SEO only $300 a month?</h2>
<p>${HOMESHOWOFF("HomeShowOff")} puts cheap, automated SEO at $300 to $500 a month. At that price there's no time for anyone to write project pages, manage your Google profile or build local links. What you usually get is a report, some automated listings and a few generic blog posts. It isn't always a scam, but it rarely moves a construction company. If the budget is tight, spend it on your Google Business Profile and on asking every client for a review, which you can do yourself for free.</p>

<h2>Red flags</h2>
<ul>
<li>Guaranteed rankings, or rankings for phrases nobody searches</li>
<li>A 12-month contract with no exit for poor results</li>
<li>The agency owns your website, Google profile or ad account</li>
<li>Bought reviews or links</li>
<li>Reports that never mention calls, form fills or booked estimates</li>
</ul>

<h2>What should a construction SEO proposal include?</h2>
<p>Before you sign, ask for these in writing. A good agency will have no trouble answering, and the answers make two quotes easy to compare:</p>
<ol>
<li><strong>The towns and project types</strong> they'll target first, and why those.</li>
<li><strong>What gets made each month:</strong> how many new pages, how many profile posts and photos, what website fixes.</li>
<li><strong>How reviews will grow:</strong> who asks, when, and through which tool.</li>
<li><strong>What you'll see each month:</strong> calls, form fills, booked estimates and reviews, not only rankings.</li>
<li><strong>Who owns what:</strong> your domain, website, Google Business Profile and ad accounts should stay yours.</li>
<li><strong>How you leave:</strong> notice period, and what happens to the site and pages if you go.</li>
</ol>
<p>If a quote can't answer items 2 and 4, you can't tell whether the money is doing anything.</p>

<h2>How we price it</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and our prices are published: {{PRICE:plans}}. Our local SEO is {{PRICE:seo}}. Google Ads and Local Services Ads are {{PRICE:ads}}. Need something different? Call us at ${PHONE} for custom pricing. See our <a href="/services/local-seo">local SEO service</a> and <a href="/pricing">pricing</a>, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["How much does SEO cost for a construction company?", "Most retainers run $1,000 to $5,000 a month, and most small and mid-sized construction companies are quoted $1,500 to $5,000 in 2026. Agency guides put remodelers at about $1,500 to $3,500, custom builders at $2,000 to $5,000, and multi-location or commercial GCs at $4,000 and up."],
      ["How long does SEO take for a construction company?", "Plan on months, not weeks. Google's guide to hiring an SEO says it usually takes four months to a year to make improvements and see the benefit, and agency guides for contractors say 6 to 12 months."],
      ["Why do some SEO companies charge only $300 a month?", "At that price there's little or no human work: usually automated listings, a report and a few generic posts. It rarely moves a construction company. A strong Google profile and a review from every client often do more for free."],
      ["What are typical SEO rates for construction companies?", "Monthly retainer: $1,000 to $5,000. Hourly: $75 to $200. Per project: $500 to $5,000, with $2,501 to $5,000 the most common project fee in Ahrefs' survey. Price rises with competition and the number of towns and services."],
      ["How much does SEO cost for contractors and tradesmen?", "About the same ranges. Hook Agency's 2026 guide puts home-service SEO at $1,000 to $3,500 a month. The trade matters less than how competitive your market is and how much work is done each month."],
      ["What does concrete contractor SEO cost?", "No published price list exists for concrete alone, so expect general local SEO rates. A one-metro concrete company usually needs a strong Google profile, a page per project type, photos and reviews from every homeowner job, which fits the lower-middle of the market range."],
      ["How much does remodeling PPC cost?", "Expect a management fee of $500 to $2,500 a month (Hook Agency, 2026) or 10% to 20% of ad spend (AgencyAnalytics, 2025), plus clicks. LocaliQ's 2026 data puts Home and Home Improvement at $8.33 per click and $90.92 per lead on average."],
      ["Is a monthly retainer or a one-time project better?", "A retainer, for most construction companies, because pages, reviews and profile work need to keep going. A project makes sense for a one-time fix like a site rebuild, followed by lighter upkeep."],
    ],
  },

  // ------------------------------------------------------------------ 5. HOUSE PAINTING LEADS
  {
    slug: "house-painting-leads",
    path: "/guides/house-painting-leads",
    title: "House Painting Leads: Every Source Compared by Real Cost",
    description: "House painter leads compared: Angi, Thumbtack, Local Services Ads, Google Ads, your Google profile, referrals, yard signs and Nextdoor, with sourced costs.",
    h1: "House painting leads: where to get them, and what each source costs",
    lede: "The cheapest house painting leads come from your own Google Business Profile, past customers and referrals, because nobody charges you per lead. Paid sources cost roughly $15 to $60 a lead on shared marketplaces, $20 to $80 on Google Local Services Ads and $30 to $150 on Google Ads, per Housecall Pro's May 2026 guide. Here's how every source compares, and the best places to advertise a painting business.",
    eyebrow: "Painting leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more painting jobs that never cost a lead fee?",
    content: `
<div class="callout"><p><strong>Short version:</strong> shared lead sites (Angi, HomeAdvisor, Thumbtack) are fast but cost $15 to $60 a lead and you compete with other painters for each one. Google Local Services Ads run about $20 to $80 a lead and the customer picks one business. Your Google profile, referrals, yard signs and past customers cost the least per job but take setup. Judge every source on cost per booked job, and answer within minutes.</p></div>

<h2>Where do house painter leads come from?</h2>
<table>
<thead><tr><th>Source</th><th>Typical cost</th><th>Shared with other painters?</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Angi and HomeAdvisor</td><td>$15 to $60 a lead for marketplaces (${HCP_PAINT()}). Angi doesn't publish a price list.</td><td>Yes. ${ANGI_LEADS_FAQ()} says each request is matched with no more than five pros.</td><td>Filling a slow month</td></tr>
<tr><td>Thumbtack</td><td>No charge to join (${TT_PRO()}). Pros ${TT_PRICES()} within Thumbtack's range.</td><td>Customers can contact several pros</td><td>Starting small, controlling price per lead</td></tr>
<tr><td>Google Local Services Ads</td><td>$20 to $80 a lead (Housecall Pro). Painting averaged $30.46 a lead in ${NINETY9()}.</td><td>No. The customer contacts one business.</td><td>Calls from people ready to hire</td></tr>
<tr><td>Google Ads</td><td>$30 to $150 a lead (Housecall Pro). ${LOCALIQ_HS()} put painting at a median $13.74 a click and $138.38 a lead (Apr 2024 to Mar 2025).</td><td>No</td><td>Big exterior and commercial jobs</td></tr>
<tr><td>Google Business Profile and website</td><td>No fee per lead. Your time, or a monthly manager.</td><td>No</td><td>Steady local calls at the lowest cost per job</td></tr>
<tr><td>Referrals and past customers</td><td>A thank-you or a small referral reward</td><td>No</td><td>The cheapest jobs you'll book</td></tr>
<tr><td>Yard signs and door hangers</td><td>Printing only</td><td>No</td><td>Neighbors of a job you're painting now</td></tr>
<tr><td>Nextdoor ads</td><td>${ND_LOCAL()} advertises small-business ads for under $5 a day, billed 30 days up front</td><td>No</td><td>A tight service area of homeowners</td></tr>
</tbody>
</table>
<p>All figures were read on November 30, 2026. Lead prices change by city and season. Treat them as starting ranges.</p>

<h2>What are the best painting lead services?</h2>
<p>There isn't one best painting lead service. There's the one with the lowest cost per booked job for your town and your jobs. A $20 lead you share with four other painters can cost more per job than an $80 lead that comes only to you. The math is in <a href="/guides/exclusive-vs-shared-leads">exclusive vs shared leads</a>, and the platform-by-platform rules (how each charges, refunds, budgets) are in <a href="/guides/angi-vs-thumbtack-vs-homeadvisor">Angi vs Thumbtack vs HomeAdvisor</a>.</p>
<p>Paid lead services make the most sense when you're new, when you have a gap in the schedule, or when you need volume fast. They make the least sense for small interior jobs, where the lead fee eats the profit.</p>

<h2>Local Services Ads for painters</h2>
<p>Painting is one of the categories Google lists for Local Services Ads. ${LSA_REQS()} shows that painters may need a state business and owner license where local law requires one, an owner background check and general liability insurance. You pay per lead, not per click, and Google's own help pages explain how leads are charged and credited.</p>
<p>For many painters this is the best paid source, because the customer chooses one business from a short list instead of sending one request to five. Reviews matter a lot to how often you show. The full setup is in <a href="/guides/local-services-ads-for-contractors">Local Services Ads for contractors</a>, and prices by trade are in <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>.</p>

<h2>The best places to advertise a painting business</h2>
<p>In rough order of cost per booked job, lowest first, for most residential painters:</p>
<ol>
<li><strong>Your past customers.</strong> A text each spring to everyone you painted for, offering exterior touch-ups, a second room or cabinets.</li>
<li><strong>Referrals.</strong> Ask at the final walkthrough when the customer is happiest. A simple referral reward helps. See <a href="/guides/contractor-referral-program">how to run a contractor referral program</a>.</li>
<li><strong>Your Google Business Profile.</strong> The map results are where most "painters near me" searches end. Recent reviews that mention prep and cleanup help you win them.</li>
<li><strong>Yard signs and door hangers on the street you're working.</strong> Neighbors see your crew all week. Leave a hanger with a photo and your number on the houses either side and across the road.</li>
<li><strong>Google Local Services Ads.</strong> Paid, but the lead is yours alone.</li>
<li><strong>Nextdoor and Facebook.</strong> Small tests in your best neighborhoods. See <a href="/guides/facebook-and-nextdoor-ads-for-contractors">Facebook and Nextdoor ads for contractors</a>.</li>
<li><strong>Google Ads and lead marketplaces.</strong> Fast volume at a higher cost per job.</li>
</ol>

<h2>Painting leads near me: winning the map</h2>
<p>When a homeowner searches "house painters near me", Google shows the map first. ${RANK()} says those results depend on relevance, distance and prominence. You can't change distance, but you can change the other two: the right categories, every service listed (interior, exterior, cabinets, commercial, deck staining), real job photos added every week, and a steady flow of new Google reviews. Recency matters to customers too: in ${BRIGHTLOCAL()}, 74% said they look for reviews from the last three months. For the SEO side of this, see <a href="/guides/painting-contractor-seo">painting contractor SEO</a>.</p>

<h2>Residential painting marketing that keeps leads coming</h2>
<ul>
<li><strong>Show the prep, not just the result.</strong> Covered floors, wrapped furniture and clean tape lines answer the fear behind the search: "will this crew wreck my house?"</li>
<li><strong>Plan by season.</strong> Push exteriors in late winter for spring bookings, interiors and cabinets in the fall and winter.</li>
<li><strong>Follow up on every estimate.</strong> Homeowners collect quotes and go quiet. A check-in two days later and a week later wins back jobs.</li>
<li><strong>Answer in minutes.</strong> Shared leads go to whoever replies first. If you're on a ladder, a <a href="/services/missed-call-text-back">missed-call text-back</a> replies for you.</li>
</ul>

<h2>Track every lead to a booked job</h2>
<p>Give each paid source its own tracked number or tag, log every lead (contacted, quoted, booked, revenue) and compare after a month. Divide spend by booked jobs, not by leads. The <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> does the math.</p>

<h2>Questions to ask any painting lead service before you pay</h2>
<ul>
<li><strong>How many other painters get the same lead?</strong> Ask for a number, not "a few".</li>
<li><strong>What exactly counts as a charged lead?</strong> A form fill, a call over a set length, or only a customer who replies?</li>
<li><strong>Can I choose job types and towns?</strong> Small interior touch-ups and towns an hour away should be easy to switch off.</li>
<li><strong>How do refunds or credits work,</strong> and how long do I have to ask?</li>
<li><strong>Is there a membership or minimum spend,</strong> and how do I cancel?</li>
<li><strong>Where does the customer's review go?</strong> A review left on a lead site helps the lead site. A Google review helps you win the next job for free.</li>
</ul>
<p>Get the answers in writing, then run a fixed 60-day test with the same budget for each source you're trying.</p>

<h2>What we do for painters</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. We grow the lead sources you own: your Google Business Profile, a website with a page for every service, a Google review request after every job and a text back to every missed call, so calls come to you alone. Review requests after every job are {{PRICE:reviews}}. Google Business Profile management is {{PRICE:gbp}}. Your Local Services Ads can also be {{PRICE:ads}}. See <a href="/marketing/painting">painting contractor marketing</a>, our <a href="/pricing">pricing</a>, or get a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["How much do house painting leads cost?", "Housecall Pro's May 2026 guide puts painting leads at about $15 to $60 on marketplaces like Angi and Thumbtack, $20 to $80 on Google Local Services Ads and $30 to $150 on Google Ads. Leads from your own Google profile, referrals and past customers carry no fee per lead."],
      ["What are the best painting lead services?", "The one with the lowest cost per booked job in your town. Shared marketplaces are fast but you compete with other painters on each lead. Google Local Services Ads leads come to you alone. Track every source for a month and keep the ones that book."],
      ["Are Angi and Thumbtack leads shared?", "Often, yes. Angi says each homeowner request is matched with no more than five pros, and Thumbtack customers can contact several pros. Speed of reply decides most of them."],
      ["Can painters use Google Local Services Ads?", "Yes, painting is one of Google's Local Services categories. Google's requirements table lists a state business and owner license where local law requires one, an owner background check and general liability insurance."],
      ["What are the best places to advertise a painting business?", "For most residential painters: past customers, referrals, your Google Business Profile, yard signs and door hangers near current jobs, then Local Services Ads, Nextdoor and Facebook tests, and finally Google Ads and lead marketplaces."],
      ["How do I get painting leads near me?", "Win the map results: the right Google profile categories, every painting service listed, weekly job photos and a steady flow of recent Google reviews. Then answer every call or text within minutes."],
    ],
  },

  // ------------------------------------------------------------------ 6. LOCAL SERVICES ADS FOR CONTRACTORS
  {
    slug: "local-services-ads-for-contractors",
    path: "/guides/local-services-ads-for-contractors",
    title: "Google Local Services Ads for Contractors: Setup Guide",
    description: "How Google Local Services Ads work for contractors: screening, the Google Verified badge, reviews, ranking, lead disputes, Jobber bookings and 2026 changes.",
    h1: "Google Local Services Ads for contractors: how to get set up and win",
    lede: "Google Local Services Ads put contractors at the top of local searches, and you pay per lead instead of per click. To run them you pass Google's screening (business registration, owner background checks, licenses and insurance for many trades), earn the Google Verified badge, then win placement with reviews, fast answers and an accurate profile. Here's the setup, step by step, checked against Google's help pages on November 30, 2026.",
    eyebrow: "Paid search", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your reviews and response time working for your ads?",
    content: `
<div class="callout"><p><strong>Short version:</strong> sign up, pass Google's screening for your trade, set your job types, service area, hours and budget, and go live. Google ranks these ads on your bid, how likely you are to get the lead (responsiveness, relevance, message and booking leads turned on) and profile quality (rating, review count, response time, photos, completed checks). Reviews come from your Google Business Profile. In 2026 these ads are moving into Google Ads, which ends manual bidding and manual lead disputes.</p></div>
<p>This is the setup guide. For what leads cost by trade, see <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>. For whether these or regular search ads suit you, see <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>.</p>

<h2>How do Google Local Services Ads work for contractors?</h2>
<p>Local Services Ads show at the top of many home-service searches, above the regular ads and the map. Per ${LSA_LEADS()}, you pay for valid leads, not clicks:</p>
<ul>
<li>Answered calls, callbacks where you reach the customer, messages and booking requests (bookings are US and Canada only).</li>
<li>Missed calls and voicemails during your business hours, if the caller stays on more than 20 seconds.</li>
<li>Repeat contacts from the same number or email aren't charged again if there's been contact within 15 days.</li>
</ul>
<p>You set an average weekly budget. Prices vary by location, job type, lead type and bidding, and Google says message leads are typically cheaper than phone leads.</p>

<h2>Which contractors can run Local Services Ads?</h2>
<p>${LSA_START()} says the ads are only available for certain service categories, so check that your trade and area are offered before anything else. Google's ${LSA_REQS()} lists home-service categories including general contractors, painters, tree services, roofers, plumbers, HVAC, fencing and landscaping, among others.</p>
<p>You can sometimes start getting leads before you finish every step. Google calls these pre-badge ads: once you pass preliminary checks, set up billing and a budget, your listing can run below the businesses that have finished screening. Pre-badge ads aren't available for garage door services or locksmiths.</p>

<h2>Getting screened: background checks, licenses and insurance</h2>
<p>Requirements vary by trade and state. From ${LSA_SCREEN()} and the requirements table, for US home-service trades:</p>
<table>
<thead><tr><th>Check</th><th>What Google asks for</th></tr></thead>
<tbody>
<tr><td>Business registration</td><td>Your D-U-N-S number. If you can't get one, a state business registration, an IRS EIN or a Department of Revenue registration. Getting a D-U-N-S number can take up to 30 days.</td></tr>
<tr><td>Business representative</td><td>An identity check with a clear, unexpired government photo ID. Names must match exactly across documents.</td></tr>
<tr><td>Owner background checks</td><td>All owners complete a criminal background check, run by Google's background check partners. Businesses aren't charged.</td></tr>
<tr><td>Field worker checks</td><td>Service professionals who do the work at customers' homes, including subcontractors, in some categories. The table names this for urgent trades like plumbing and HVAC. Office staff are excluded.</td></tr>
<tr><td>Licenses</td><td>State business and owner licenses where local law requires them, checked against government databases. You must also hold any city and county licenses.</td></tr>
<tr><td>Insurance</td><td>A certificate of general liability insurance, active for at least 14 more days, with your advertised name, service area and policy number, meeting the minimum shown in your dashboard.</td></tr>
<tr><td>Google Business Profile</td><td>You must claim or verify the matching profile, and the person doing the checks must be an owner or manager on it.</td></tr>
</tbody>
</table>
<p>If a check fails, you can dispute errors with the background check partner. After a final disqualification you wait 30 days to reapply, and 180 days after a second denial. Google also re-checks advertisers from time to time, and missing a follow-up can pause your ads.</p>
<p>The step that trips up most small contractors is the Google Business Profile. If yours isn't verified yet, read <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>, or call us at ${PHONE}: we walk owners through verification for free.</p>

<h2>Google Verified, Google Guaranteed and Google Screened</h2>
<p>You'll still see older articles about the Google Guaranteed and Google Screened badges. Google has since moved to a single badge. ${LSA_VERIFIED()} says the Google Verified badge goes to all advertisers who complete screening, that it doesn't change ranking, and that the money-back guarantee tied to the old Google Guarantee badge was discontinued, with reimbursement only for services booked before December 7, 2025.</p>

<h2>Set up your profile to win leads</h2>
<p>From ${LSA_TIPS()} and ${LSA_RANKING()}:</p>
<ol>
<li><strong>Job types.</strong> Select every job type you really do. Leave off what you don't: ${LSA_CREDITS()} no longer give credits for "job type not serviced" or "geo not serviced" leads.</li>
<li><strong>Service area.</strong> Google suggests setting it broadly, such as your whole county rather than a few ZIP codes.</li>
<li><strong>Hours.</strong> Only list hours someone answers. Missed calls over 20 seconds during business hours are charged.</li>
<li><strong>Message leads.</strong> Turn them on. They're typically cheaper and catch nights and weekends.</li>
<li><strong>Booking.</strong> If your software is a booking partner, customers can book straight from your ad (see Jobber below).</li>
<li><strong>Photos.</strong> High-quality photos of your team and work help, and your ad can pull images from your Google Business Profile.</li>
<li><strong>Business bio.</strong> Google lists the services you offer and your bio as part of relevance.</li>
</ol>

<h2>Local Services reviews: where they come from</h2>
<p>${LSA_REVIEWS()} says your customer reviews are managed through Google Business Profile, not your Local Services Ads account. So every Google review you earn helps both your map ranking and your ads. Google recommends 5 or more reviews, and depending on your business type you may need 5 to show at all (${LSA_TIPS("Google's tips page")}). Your dashboard has a review link you can share with customers. Under ${LSA_REVIEW_POLICY()}, you can't offer compensation for reviews, and you can reply to them.</p>
<p>The fastest way to build them is a text after every job with your direct Google review link. See <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a>.</p>

<h2>How Local Services Ads rank contractors</h2>
<p>${LSA_RANKING()} lists:</p>
<ul>
<li><strong>Your bid</strong>, the most you'll pay per lead. Google recommends Maximize Leads.</li>
<li><strong>How likely you are to get the lead:</strong> how responsive you are (missed calls can hurt), the customer's search, how relevant your services and bio are, and whether message and booking leads are on.</li>
<li><strong>Profile quality:</strong> rating, number of reviews, average response time, high-quality images, completed verification checks and other business information.</li>
</ul>
<p>Responsiveness is the one most contractors lose on. If you're on a roof or under a sink, calls get missed. <a href="/services/ai-answering-service">AI answering</a> picks up when you can't, including when you're already on another call.</p>

<h2>Disputing bad leads</h2>
<p>Per ${LSA_LEADS("Google's leads page")}, leads judged invalid at first contact aren't charged. Google reviews charged leads over 30 days and credits poor-quality, duplicate or invalid ones automatically. Your Leads page shows each one as charged, not charged, in review or credited, and you can rate leads through the survey there. After the move into Google Ads, manual disputes are no longer supported, so accurate job types, areas and hours matter even more.</p>

<h2>Local service ads cost</h2>
<p>Google doesn't publish prices. Recent agency reports put most home-service trades between about $25 and $130 a lead, with painting and landscaping lower and restoration far higher. The trade-by-trade table and how to lower your cost are in <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>.</p>

<h2>Jobber and Google Local Services Ads</h2>
<p>${JOBBER_LSA()} says customers who find you on your Local Services Ad can book an open time in your Jobber calendar directly, and you control how many bookings you accept. It's available on Jobber's Core, Connect and Grow plans, you need a Local Services Ads account first, and Jobber adds no fee. Google still sets lead and booking prices. Separately, TableTurnerr has an official <a href="/integrations/jobber">Jobber integration</a> that sends a Google review request after every job, which feeds the reviews these ads rank on.</p>

<h2>Local Services Ads vs Google Ads for contractors</h2>
<p>In short: Local Services Ads charge per lead, need screening and lean on reviews. Google Search Ads charge per click, need keywords and landing pages and more management. Many contractors run both. Full comparison: <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>, and against lead sites in <a href="/guides/angi-vs-thumbtack-vs-local-services-ads">Angi vs Thumbtack vs Local Services Ads</a>.</p>

<h2>The 2026 move into Google Ads</h2>
<p>${LSA_MIGRATION()} says Local Services Ads are becoming a Performance Max campaign type with pay-per-lead goals inside Google Ads. Selected US home-service advertisers (plumbing, HVAC, electrical, roofing, pest control and others) started moving in August 2026, service-area businesses without storefronts follow in late 2026, and remaining categories in 2027. What changes:</p>
<ul>
<li>Weekly budgets become daily averages (weekly divided by 7), and monthly spend won't pass the daily average times 30.4.</li>
<li>Manual bidding goes away. You get one campaign-level target cost per lead.</li>
<li>Manual lead disputes end.</li>
<li>Old performance reports don't carry over, so download lead totals before you move. Lead history, messages and call recordings do transfer.</li>
<li>Your Google Verified badge carries over, and insurance and license re-verification are no longer required.</li>
<li>Name, address and hours sync from your Google Business Profile. A big change to name or address can pause the campaign for 24 to 48 hours.</li>
</ul>
<p>The admin gets emails 14 and 7 days before the move.</p>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our plans work on what Local Services Ads rank on: Google reviews after every job, a managed Google Business Profile and calls that get answered or texted back. Review requests after every job are {{PRICE:reviews}}. If you want the ads run for you too, Google Ads and Local Services Ads are {{PRICE:ads}}. See <a href="/pricing">pricing</a>, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you stand on the free side of Google first.</p>
`,
    faq: [
      ["How do Google Local Services Ads work for contractors?", "Your ad shows at the top of local searches for the jobs and areas you choose, and you pay per valid lead (a call, message or booking), not per click. You first pass Google's screening for your trade, then set job types, service area, hours and a budget."],
      ["What do I need to get the Google Verified badge?", "Pass Google's screening for your category. For many US home-service trades that means business registration, an owner background check, state licenses where required and proof of general liability insurance, plus a verified Google Business Profile."],
      ["Does Google still offer the Google Guaranteed badge?", "No. Google moved all advertisers who complete screening to a single Google Verified badge and discontinued the money-back guarantee, with reimbursement only for services booked before December 7, 2025."],
      ["Where do Local Services Ads reviews come from?", "Your Google Business Profile. Google says reviews are managed there, not in the ads account, and that rating and review count affect ad ranking. Some business types need 5 reviews to show."],
      ["How do I dispute a Local Services Ads lead?", "Google screens leads at first contact, reviews charged leads over 30 days and credits invalid ones automatically. You can rate leads on your Leads page. After the move into Google Ads, manual disputes are no longer supported."],
      ["Does Jobber work with Google Local Services Ads?", "Yes. Jobber's integration lets customers book open times in your Jobber calendar from your ad. Jobber says it's on its Core, Connect and Grow plans, needs a Local Services Ads account and adds no extra fee."],
      ["How much do Local Services Ads cost?", "Google doesn't publish prices. You set a weekly budget and pay per lead. Recent agency reports put most home-service trades between about $25 and $130 a lead."],
    ],
  },
];
