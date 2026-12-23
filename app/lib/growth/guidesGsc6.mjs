// Listings, review hub, GBP checklist, siding/gutter GBP and Thumbtack vs Yelp guides (added 2026-11-30 from Google
// Search Console queries the owner shared; impressions are last 3 months as of 2026-11-30).
//
// 1. business-listings-management-for-contractors: business listings management service for plumbing 6, for
//    electrician 5, for electrical 2, for home services 2, local listing management for contractors 2, local listings
//    management services for home services businesses 2 / plumbing businesses 2, electrician citation listing service 2,
//    pest control citation listing service 2, plumbing / pest control business listing management service 3+3.
//    Intent: a trade owner wondering whether to pay someone to manage listings/citations, which ones matter, what it
//    costs. Honest angle: we manage the Google Business Profile; we don't sell a citation network.
// 2. home-services-review-management: local home services business review platform 7, google reviews for home services
//    6, review generation for home services 4, google review service for home services 4, local home services online
//    reputation management company 5, local home services reputation management software 3, local home services business
//    reputation management 3, home services review management 2 / tool 2 / platform 2, review tool for home service
//    business 2, home services customer review management tools 2. Intent: owner of any home-service business choosing
//    how to run reviews (tool vs service). Hub page linking every trade review guide.
// 3. google-business-profile-checklist: google business profile management for contractors 12, google business profile
//    for home services 9, google business profile for tradesmen 6, google business profile guide service businesses 3,
//    google business profile services for contractors 3, google business profile checklist 2. Intent: a step list to set
//    up and keep a profile right, with what Google has removed.
// 4. google-business-profile-for-siding-and-gutter-companies: siding company google business profile management 6,
//    google business profile for siding companies 2, google business profile for gutter companies 2. Intent: trade-
//    specific categories, services, service area, seasonal posts, photos, reviews.
// 5. thumbtack-vs-yelp-for-contractors: thumbtack vs. yelp for finding local contractors 6, alternatives to yelp for
//    contractor ratings 3, home improvement leads reviews 3, contractor review websites 2. Intent: mostly contractors
//    comparing where to spend and where reviews count; some homeowners. Written from the contractor's side.
//
// Sources read 2026-11-30: Google Business Profile help (local ranking 7091, guidelines 3038177, service areas 9157481,
// posts 7342169, chat/call history discontinued 14919062, replying to reviews 3474050, owner/manager roles 3403100,
// review policy 7400114), Google's Q&A API changelog and Search Engine Roundtable (Dec 2025) on Maps Q&A; Apple newsroom
// (March 2026) on Apple Business replacing Apple Business Connect; Bing blog (Oct 2025) on the new Bing Places;
// Nextdoor's free Business Page page; BBB "get noticed" page; BrightLocal pricing and Citation Builder; Whitespark
// citation building packages; Yelp's Yelp Ads product page; Yelp's Q4 2020 shareholder letter (SEC exhibit) on CPC and
// Request-a-Quote; BrightLocal's review platform guidelines (updated November 2026) summarizing Yelp's "Don't Ask for
// Reviews" support article (Yelp's own support site refused our fetch, so the claim is attributed); Dalton Luka's GBP
// category list (updated 2026-11-25) for exact category names. Thumbtack's help pages render only in-app; Thumbtack facts
// come from guides9.mjs (read on Thumbtack's help center in November 2026) and are dated as such.
// Left out (could not verify): Moz Local and Yext prices, Yelp minimum monthly ad spend, how many outside reviews
// Thumbtack lets a pro import, whether Siri uses Apple Business data, whether Copilot uses Bing Places today.
// TableTurnerr prices only via {{PRICE:<key>}} tokens.
// 2026-12-05 upgrade of home-services-review-management (avg position 30.0 from Search Console): 2026 homeowner
// benchmarks (BrightLocal Local Consumer Review Survey 2026, published Feb 11, 2026), when to ask by job type, the
// 2025-2026 rule changes (Google policy 7400114 staff quota and staff-name lines, re-read 2026-12-05; Google's April 16,
// 2026 Maps protection post; review restrictions help page 14114287; FTC figure reused from guides8.mjs), Apple Maps and
// AI assistants as review sources, 3 FAQs.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google sources (read 2026-11-30)
const RANK = (t = "Google's help page on local ranking") => A("https://support.google.com/business/answer/7091", t);
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const AREA = (t = "Google's service area help page") => A("https://support.google.com/business/answer/9157481", t);
const POSTS = (t = "Google's help page on posts") => A("https://support.google.com/business/answer/7342169", t);
const CHAT_GONE = (t = "Google turned off Business Profile chat and call history on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const REPLY = (t = "Google's help page on replying to reviews") => A("https://support.google.com/business/answer/3474050", t);
const ROLES = (t = "owners and managers") => A("https://support.google.com/business/answer/3403100", t);
const POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const QA_API = (t = "Google shut down the Q&amp;A API on November 3, 2025") => A("https://developers.google.com/my-business/content/qanda/change-log", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const MAPS_REPORT = (t = "report the listing on Google Maps") => A("https://support.google.com/maps/answer/3094088", t);
// Read 2026-12-05 for home-services-review-management.
const BL_SURVEY = (t = "BrightLocal's 2026 Local Consumer Review Survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const G_PROTECT = (t = "Google said in April 2026") => A("https://blog.google/products-and-platforms/products/maps/new-ways-were-protecting-businesses-on-maps/", t);
const RESTRICT = (t = "Google's help page on review restrictions") => A("https://support.google.com/business/answer/14114287", t);

// Other listing sites (read 2026-11-30)
const APPLE = (t = "Apple's announcement") => A("https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/", t);
const BING = (t = "Bing's October 2025 announcement") => A("https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research", t);
const NEXTDOOR = (t = "Nextdoor's free Business Page") => A("https://business.nextdoor.com/en-us/getting-started/business-page", t);
const BBB = (t = "BBB's business page") => A("https://www.bbb.org/all/business/get-noticed", t);
const BL_PRICING = (t = "BrightLocal's pricing page") => A("https://www.brightlocal.com/pricing/", t);
const WHITESPARK = (t = "Whitespark's citation building page") => A("https://whitespark.ca/citation-building-service/", t);
const CATS = (t = "a current list of Google's categories") => A("https://daltonluka.com/blog/google-my-business-categories", t);

// Lead / review sites
const YELP_ADS = (t = "Yelp's ads page") => A("https://business.yelp.com/products/yelp-ads/", t);
const YELP_LETTER = (t = "Yelp's own shareholder letter") => A("https://www.sec.gov/Archives/edgar/data/1345016/000134501621000008/yelpq4-20ex992shareholde.htm", t);
const YELP_ASK = (t = "Yelp's \"Don't Ask for Reviews\" article") => A("https://www.yelp-support.com/article/Don-t-Ask-for-Reviews?l=en_US", t);
const BL_GUIDE = (t = "BrightLocal's summary of review site rules") => A("https://www.brightlocal.com/learn/review-management/dos-and-donts/review-platform-guidelines/", t);
const TT_PRICES = (t = "set their own lead prices") => A("https://help.thumbtack.com/article/set-lead-prices", t);
const TT_BUDGET = (t = "weekly budget") => A("https://help.thumbtack.com/article/set-budget", t);
const TT_REFUND = (t = "Thumbtack's refund policy") => A("https://help.thumbtack.com/article/refund-policy", t);

// Review software vendors (prices read on vendor sites 2026-11-27, see guides11.mjs)
const NICEJOB = (t = "NiceJob") => A("https://get.nicejob.com/pricing", t);
const GATHERUP = (t = "GatherUp") => A("https://gatherup.com/pricing/", t);
const BIRDEYE = (t = "Birdeye") => A("https://www.birdeye.com/pricing/", t);
const PODIUM = (t = "Podium") => A("https://www.podium.com/pricing", t);
const PULSEM = (t = "pulseM") => A("https://pulsem.me/", t);
const JOBBER_REVIEWS = (t = "Jobber") => A("https://www.getjobber.com/features/reviews/", t);
const HCP = (t = "Housecall Pro") => A("https://www.housecallpro.com/pricing/", t);
const ST_REP = (t = "ServiceTitan") => A("https://www.servicetitan.com/features/pro/marketing/reputation", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const OWNER = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const VERIFY_OFFER = `Stuck on verification? <strong>Get verified for free in under 3 days</strong>: call us and we'll walk you through it on a free call. Google makes the final decision, but Cooling Comfort, an HVAC company in Inglewood, CA, had been stuck unverified for months and was ${A("/results/cooling-comfort", "verified 3 days after one free call")}.`;
const REVIEWS_OURS = `Our done-for-you review management sends a Google review request after every job by text and email, writes a reply to every new Google review, texts back missed calls, sends a plain-English monthly report and comes with free custom NFC review cards. It costs {{PRICE:reviews}}. Every request goes to your Google review page, to every customer the same way. No gating, no fake reviews, no incentives.`;
const CONNECT = `We connect to ${A("/integrations/jobber", "Jobber")} as an official integration, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to ${A("/integrations/servicetitan", "ServiceTitan")}, ${A("/integrations/workiz", "Workiz")}, ${A("/integrations/quickbooks", "QuickBooks")} and others through Zapier or Make. No job software? We import your customer list.`;

export const guidesGsc6 = [
  // ---------------------------------------------------------------- 1. Listings / citations
  {
    slug: "business-listings-management-for-contractors",
    path: "/guides/business-listings-management-for-contractors",
    title: "Business Listings Management for Contractors: What It Costs",
    description: "Which business listings matter for plumbers, electricians and pest control, why matching name and phone matters, what listing services cost, and the DIY way.",
    h1: "Business listings management for contractors: what matters and what it costs",
    lede: "Business listings management means keeping your name, phone, service area, hours and website the same on every site where customers look you up: Google, Apple Maps, Bing, Yelp, Facebook, the BBB, Nextdoor and your trade directories. For a plumber, electrician or pest control company, about ten listings do almost all the work, and you can set most of them up yourself for free in an afternoon. Listing services start at a few dollars per site; here's what matters, what it costs and when paying makes sense.",
    eyebrow: "Listings & citations", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your Google Business Profile managed for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> your Google Business Profile is the listing that brings the calls, so get it right first. Then claim Apple Business, Bing Places, Yelp, Facebook, the BBB and Nextdoor, plus any trade or manufacturer directory you belong to, and make the name, phone number, website and hours match exactly. All of those are free to claim. Paid citation services (from about $2 a site, or $399 to $999 one time per location at one well-known provider) make sense mainly if you've moved, changed your phone number or renamed the business and old details are everywhere.</p></div>

<p>A <strong>business listing</strong> (SEO people call it a <strong>citation</strong>) is any page online that shows your business name, phone number and address or service area. Some you create and control, like your Google Business Profile. Others get built automatically from data that's bought and sold, which is how an old phone number from five years ago ends up on a directory you've never heard of.</p>

<h2>Does a plumber or electrician need a business listings management service?</h2>
<p>Usually not a big one. Most search traffic for home services goes through Google, and ${RANK()} says Google ranks local results on relevance, distance and prominence. It says prominence is based on things like how many websites link to your business and how many reviews you have, and that businesses with complete and accurate info are more likely to show up. Notice what it doesn't say: that being on 300 directories ranks you higher.</p>
<p>Listings still matter, for three plain reasons:</p>
<ul>
<li><strong>Customers find you there.</strong> iPhone users search in Apple Maps. Some people still check Yelp or the BBB before they call a plumber. A wrong number on any of them is a lost job.</li>
<li><strong>Other maps and assistants read them.</strong> Apple Maps, Bing and AI assistants pull business facts from listings. Conflicting facts make you look less certain. See ${A("/guides/how-to-get-recommended-by-chatgpt", "how to get recommended by ChatGPT")}.</li>
<li><strong>Old details cause damage.</strong> If you changed numbers, moved or rebranded, old listings keep sending calls to a dead line.</li>
</ul>
<p>So a business listing management service for plumbing, electrical or pest control is worth paying for in a specific situation (lots of wrong old data to clean up), not as a monthly habit.</p>

<h2>Which listings matter most for home services?</h2>
<table>
<thead><tr><th>Listing</th><th>Why it matters</th><th>Cost to claim</th></tr></thead>
<tbody>
<tr><td>Google Business Profile</td><td>The map pack, Google Maps and most "near me" calls</td><td>Free</td></tr>
<tr><td>Apple Business (formerly Apple Business Connect)</td><td>Apple Maps place cards, which also show in Safari and Spotlight on iPhones and Macs</td><td>Free (${APPLE()}, March 2026)</td></tr>
<tr><td>Bing Places for Business</td><td>Bing search and Bing Maps; can import your Google profile</td><td>Free (${BING()})</td></tr>
<tr><td>Yelp</td><td>Still checked by many homeowners, and its data shows up in other places</td><td>Free business page; ads cost extra</td></tr>
<tr><td>Facebook page</td><td>Neighbors share and recommend pages in local groups</td><td>Free</td></tr>
<tr><td>Better Business Bureau</td><td>Older homeowners and bigger jobs; a complaint record people check</td><td>Basic profile free; accreditation dues set by each local BBB (${BBB()})</td></tr>
<tr><td>Nextdoor</td><td>Neighbor recommendations ("who's a good electrician?")</td><td>Free (${NEXTDOOR()})</td></tr>
<tr><td>Angi, Thumbtack, Houzz</td><td>Only if you buy leads or get work there</td><td>Free to list; leads cost money</td></tr>
<tr><td>Trade and manufacturer directories</td><td>Dealer locators for the brands you install, trade association member lists, your chamber of commerce</td><td>Usually part of a program or membership</td></tr>
</tbody>
</table>
<p>Two of these changed recently. Apple folded Business Connect into a new free platform called <strong>Apple Business</strong> on April 14, 2026, and moved existing place-card data across. Bing moved Bing Places to bing.com/forbusiness in October 2025 and improved the tool that imports your listing from Google. If you claimed either one years ago, log in and check it still looks right.</p>

<h2>What is NAP consistency and why does it matter?</h2>
<p>NAP stands for <strong>name, address, phone</strong>. For most contractors it's really name, service area and phone, because ${GUIDE()} tell service-area businesses to hide their address. Consistent means identical, not close:</p>
<ul>
<li><strong>Name:</strong> your real business name, the same everywhere. Google's guidelines don't allow extra keywords in the name ("Smith Plumbing - Best Plumber Dallas" breaks them).</li>
<li><strong>Phone:</strong> one main local number. If you use call tracking, keep your main number on your listings and website so they match.</li>
<li><strong>Website:</strong> the same address, with or without "www", every time.</li>
<li><strong>Hours and service area:</strong> the same towns and hours you put on Google.</li>
</ul>
<p>"Smith Plumbing LLC" on Yelp, "Smith Plumbing & Drain" on Facebook and "Smith's Plumbing" on Google isn't a disaster, but it's the kind of mess that makes it harder for maps and assistants to be sure it's all one business. Pick one version and use it everywhere.</p>

<h2>How much does a business listing management service cost?</h2>
<p>Prices below were read on each provider's own site on November 30, 2026. They're examples, not recommendations.</p>
<table>
<thead><tr><th>Option</th><th>Price</th><th>How it works</th></tr></thead>
<tbody>
<tr><td>Do it yourself</td><td>Free</td><td>Claim the core listings above, one by one</td></tr>
<tr><td>BrightLocal Citation Builder</td><td>From $3.20 per site, as low as $2 with bulk credits (${BL_PRICING()})</td><td>Pay as you go, no subscription needed; they submit and clean up listings</td></tr>
<tr><td>Whitespark citation building</td><td>One-time $399 (52 sites), $599 (95 sites) or $999 (110 sites) per location; custom from $20; data aggregator submission $99 (${WHITESPARK()})</td><td>A one-time project, with cleanup of wrong listings included in the packages</td></tr>
<tr><td>Ongoing sync software</td><td>BrightLocal's Manage plan, which includes its Active Sync, lists $54 a month (monthly) or $485 a year for one location (${BL_PRICING()})</td><td>Pushes your details to sites on a schedule while you pay</td></tr>
<tr><td>Marketing agency bundles</td><td>Usually quote-based or folded into an SEO retainer</td><td>Ask exactly which sites, and what happens to the listings if you cancel</td></tr>
</tbody>
</table>
<p>The pattern: a one-time cleanup is cheap. Paying monthly forever for "listings management" rarely moves calls for a single-location contractor. Before you sign up for any subscription, ask what happens to your listings when you stop paying.</p>

<h2>Local listing management for contractors: the do-it-yourself way</h2>
<ol>
<li><strong>Write your master record.</strong> In a note, write your exact business name, main phone, website, hours, service towns, a short description and your licence number. Copy from it every time.</li>
<li><strong>Fix Google first.</strong> Make your ${A("/services/google-business-profile", "Google Business Profile")} complete and correct. Our ${A("/guides/google-business-profile-checklist", "Google Business Profile checklist")} goes step by step.</li>
<li><strong>Import Google into Bing.</strong> Bing Places can pull your details straight from your Google profile.</li>
<li><strong>Claim Apple Business.</strong> Claim your location on Apple Maps and add your logo, hours and photos.</li>
<li><strong>Claim Yelp, Facebook, the BBB and Nextdoor.</strong> Fix anything that doesn't match your master record.</li>
<li><strong>Add your trade directories.</strong> Manufacturer dealer locators, trade association lists and your chamber of commerce.</li>
<li><strong>Search your old phone number.</strong> Google your old number and old address in quotes. Fix or report what you find. If there's a lot, that's when a one-time paid cleanup earns its fee.</li>
<li><strong>Check twice a year.</strong> Put a reminder in your calendar for spring and fall.</li>
</ol>

<h2>Electrician and pest control citation listing services: what to watch for</h2>
<p>Electricians, plumbers and pest control companies get a lot of cold calls and emails selling "citation packages" with hundreds of sites. Be careful with:</p>
<ul>
<li><strong>Big numbers.</strong> 300 directories nobody visits are worth less than ten correct listings people use.</li>
<li><strong>Promises of map rankings.</strong> Google's own ranking page talks about relevance, distance, links and reviews. Nobody can promise a map spot from citations.</li>
<li><strong>Keyword names.</strong> Some services submit your name as "Business Name + Electrician + City". That breaks Google's guidelines and creates mismatched listings.</li>
<li><strong>Listings that vanish when you cancel.</strong> Ask before you pay.</li>
</ul>
<p>What moves calls more for most trades is a strong Google profile and steady reviews. See ${A("/guides/how-to-rank-higher-on-google-maps", "how to rank higher on Google Maps")} and ${A("/guides/how-many-google-reviews-to-rank", "how many Google reviews you need to rank")}.</p>

<h2>What we do (and don't do)</h2>
<p>${OWNER} We're honest about this one: <strong>we don't sell a citation-network service.</strong> If you need a big cleanup, the providers above are reasonable places to start. What we do is manage the listing that brings the most calls, your ${A("/services/google-business-profile", "Google Business Profile")}: services, service area, photos, weekly posts and replies to every review. You stay the owner. It costs {{PRICE:gbp}}.</p>
<p>${VERIFY_OFFER}</p>
<p>See how your profile compares with nearby competitors in a ${A("/free-google-maps-audit", "free Google Maps audit")}, read what ${A("/guides/google-business-profile-management-cost", "Google Business Profile management costs")}, or see all ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is a business listing or citation?", "Any page online that shows your business name, phone number and address or service area, such as your Google Business Profile, Apple Maps, Bing Places, Yelp, Facebook, the BBB or a trade directory."],
      ["Which business listings matter most for contractors?", "Google Business Profile first, then Apple Business (Apple Maps), Bing Places, Yelp, Facebook, the BBB and Nextdoor, plus manufacturer and trade association directories. All of the main ones are free to claim."],
      ["How much does a business listings management service cost?", "As read on provider sites on November 30, 2026: BrightLocal's Citation Builder starts at $3.20 per site, or $2 with bulk credits, and Whitespark's one-time packages run $399 to $999 per location. Ongoing sync software costs a monthly fee."],
      ["Do citations help my Google Maps ranking?", "Google says it ranks local results on relevance, distance and prominence, and names links and reviews as part of prominence, along with complete and accurate info. Correct listings help customers and other maps find you, but hundreds of directories won't buy you a map spot."],
      ["What is NAP consistency?", "Using the exact same business name, phone number and address or service area everywhere you're listed. For service-area contractors, Google asks you to hide your address, so keep name, phone, website and towns identical."],
      ["Does TableTurnerr do citation building?", "No. We manage your Google Business Profile, which is the listing that brings most calls, and send Google review requests. For a large citation cleanup, a one-time project from a citation provider is the better fit."],
    ],
  },

  // ---------------------------------------------------------------- 2. Review management hub
  {
    slug: "home-services-review-management",
    path: "/guides/home-services-review-management",
    title: "Home Services Review Management: 2026 Playbook and Rules",
    description: "Review management for home service businesses: when to ask by job type, 2026 homeowner benchmarks, Google's stricter rules, platforms compared with prices.",
    h1: "Home services review management: the 2026 playbook, rules and platforms",
    lede: "Home services review management is a simple loop: ask every customer for a Google review right after the job, reply to every review, and keep an eye on new ones. You can run it by hand, with the review feature in your job software, with a standalone review platform, or hand it to a done-for-you service. This guide compares those options with real prices and links to the review guide for your trade.",
    eyebrow: "Home services reviews", readMinutes: 13, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your Google reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> send a short text with your direct Google review link the same day each job is finished, send one reminder, ask your past customers once, and reply to every review within a few days. Ask every customer the same way, with no rewards and no filtering out unhappy ones. Start with the review feature in your job software if you have one; pay for a platform only if someone will actually run it; use a done-for-you service if time is the problem.</p></div>

<h2>What is review management for home services?</h2>
<p>For a plumber, roofer, electrician or cleaning company, review management has three jobs:</p>
<ol>
<li><strong>Ask.</strong> Every customer, right after the work, while they're still relieved the problem is fixed.</li>
<li><strong>Reply.</strong> To every review, good or bad. The next customer reads your replies.</li>
<li><strong>Watch.</strong> Know the day a new review lands, and spot fake or wrong ones.</li>
</ol>
<p>Most businesses don't fail at replying. They fail at asking, especially in their busy season, which is exactly when they have the most happy customers.</p>

<h2>Why Google reviews matter most for home services</h2>
<p>Homeowners looking for a home-service business mostly start on Google, and the map results are where they compare you. ${RANK()} says more reviews and positive ratings can help your local ranking, alongside relevance and distance. So Google reviews do two jobs at once: they win the customer who's reading, and they help you show up for the next one.</p>
<p>That's why we send every review request to Google. Other sites have their own rules. Yelp, for example, discourages businesses from asking for reviews at all (more in ${A("/guides/thumbtack-vs-yelp-for-contractors", "Thumbtack vs Yelp for contractors")}).</p>

<h2>What homeowners expect from your reviews in 2026</h2>
<p>${BL_SURVEY()} asked 1,002 US adults how they use reviews for local businesses. The numbers give you real targets instead of guesses:</p>
<table>
<thead><tr><th>What the survey found</th><th>What it means for you</th></tr></thead>
<tbody>
<tr><td>74% only consider reviews from the last 3 months</td><td>A steady flow beats a big push once a year. Aim for new reviews every month, all year.</td></tr>
<tr><td>47% won't use a business with fewer than 20 reviews</td><td>Twenty is the first number to hit. A one-time ask to past customers usually gets you there fastest.</td></tr>
<tr><td>68% need at least 4 stars, and 31% need 4.5 or more</td><td>Both numbers rose since the last survey. Every honest 5-star review protects you from the odd bad one.</td></tr>
<tr><td>89% expect the owner to respond, and 81% expect it within a week</td><td>Reply to every review within a few days, not when you get around to it.</td></tr>
<tr><td>50% are put off by templated replies</td><td>Start from a template if you like, but mention the job or the customer so it reads like a person wrote it.</td></tr>
<tr><td>78% were asked for a review, and 83% of those left one</td><td>Asking works. Most businesses that lack reviews simply aren't asking every customer.</td></tr>
</tbody>
</table>
<p>The same survey found Google's share of review reading fell from 83% to 71%, while Apple Maps rose to 27% and AI tools such as ChatGPT to 45%. Google is still the one to build first, but more on that below.</p>

<h2>When to ask, by type of home-service job</h2>
<p>The best moment is when the customer feels the result, not when your software closes the ticket. That moment differs by job:</p>
<table>
<thead><tr><th>Type of job</th><th>When to send the request</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Emergency repair (no heat, a burst pipe, a stuck garage door)</td><td>Within a few hours, or the next morning if the job ended late at night</td><td>Relief is highest right after. A text at 2 a.m. isn't welcome.</td></tr>
<tr><td>Scheduled repair or service call</td><td>The same day, when the tech closes the job</td><td>They still remember the visit and the tech.</td></tr>
<tr><td>Install or replacement (water heater, HVAC system, roof, door)</td><td>The day after, once they've used it</td><td>They've seen it working and the crew has cleaned up.</td></tr>
<tr><td>Multi-day project (remodel, fence, concrete)</td><td>After the final walkthrough, not after day one</td><td>Reviewing mid-project gets you half a story.</td></tr>
<tr><td>Recurring service (pest control, lawn care, cleaning)</td><td>Once, after results show (often the second or third visit), then roughly once a year</td><td>Asking after every visit wears people out.</td></tr>
<tr><td>Repair that needs a return trip for a part</td><td>After the return visit, when it works again</td><td>A request after visit one lands while they're still waiting.</td></tr>
</tbody>
</table>
<p>Most job software can send the request automatically on a job status. Set the status that triggers it to match the moment above.</p>

<h2>How to get Google reviews for a home services business</h2>
<ul>
<li><strong>Use your direct review link.</strong> In your Google Business Profile choose <em>Ask for reviews</em>, or make one with our ${A("/tools/google-review-link-generator", "Google review link generator")}.</li>
<li><strong>Text, don't just email.</strong> A short, personal text the same day gets more reviews than a weekly email batch.</li>
<li><strong>Send one reminder</strong> after two or three days. Not five.</li>
<li><strong>Ask past customers once.</strong> Everyone from the last year or two. It's the fastest jump most businesses ever get. See ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</li>
<li><strong>Put a card in their hand.</strong> A QR or NFC card at the end of the job works well for in-home trades. See ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</li>
</ul>
<div class="callout"><p>"Hi Maria, thanks for choosing us today. Glad the water heater is back up and running. If you have a minute, a Google review helps other homeowners find someone they can trust: [link]. – Dave, Northside Plumbing"</p></div>
<p>More wording in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Home services review platforms compared</h2>
<p>Here are the main kinds of review tool for home-service businesses, with prices as listed on each vendor's own site on November 27, 2026. Features change, so confirm before you buy.</p>
<table>
<thead><tr><th>Type</th><th>Examples and listed price</th><th>Who runs it</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>Doing it by hand</td><td>Free: your review link and your phone</td><td>You, every day</td><td>New businesses with a few jobs a week</td></tr>
<tr><td>Built into your job software</td><td>${JOBBER_REVIEWS()} (Reviews is an add-on), ${HCP()} (review tools on all plans), ${ST_REP()} (part of Marketing Pro, quote-based)</td><td>Automatic requests; you write replies</td><td>Anyone already paying for that software</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} from about $95 a month, ${GATHERUP()} from about $99 a month; ${BIRDEYE()}, ${PODIUM()} and ${PULSEM()} quote-based</td><td>Someone in your office logs in weekly</td><td>Businesses with an office manager who'll run it</td></tr>
<tr><td>Done-for-you review management</td><td>A monthly fee</td><td>The service: requests, replies, reports</td><td>Owners who know they should ask but never get to it</td></tr>
</tbody>
</table>
<p>For a deeper look at 14 tools on the same criteria, see our ${A("/guides/best-review-management-software-for-contractors", "best review management software for contractors")}. If you're weighing a specific vendor, we've written fair comparisons for ${A("/alternatives/birdeye-alternative", "Birdeye")}, ${A("/alternatives/podium-alternative", "Podium")}, ${A("/alternatives/nicejob-alternative", "NiceJob")}, ${A("/alternatives/gatherup-alternative", "GatherUp")} and ${A("/alternatives/pulsem-alternative", "pulseM")}.</p>

<h2>Review tool or reputation management company?</h2>
<p>"Online reputation management company" can mean anything from a review tool with a login to an agency that promises to "remove bad reviews". Be careful with the second kind. Google won't take down a review just because it's negative, and you can only ask it to remove reviews that break its rules. For a local home services business, reputation management that actually works is the boring loop above: lots of real recent reviews, a calm reply to each one, and fixing the problems customers mention. If you have a fake review, here's ${A("/guides/how-to-remove-fake-google-reviews", "how to get fake Google reviews removed")}, and for bad ones, ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}.</p>

<h2>How to reply to reviews</h2>
<p>Per ${REPLY()}, the reviewer gets notified when you reply, and replies are checked against Google's policies. Keep replies short:</p>
<ul>
<li><strong>Good review:</strong> thank them by name and mention the job.</li>
<li><strong>Bad review:</strong> stay calm, don't argue or share private details, say what you'll do, and offer to talk by phone.</li>
<li><strong>Review that isn't your customer:</strong> say politely you can't find a record of the job, and report it if it breaks Google's rules.</li>
</ul>
<p>Ready-made wording: ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Review management by trade</h2>
<p>When to ask and what customers care about differs by trade. A roofer has a few big jobs; a pest control company sees the same customers every quarter. Pick yours:</p>
<table>
<thead><tr><th>Trade</th><th>Guide</th><th>What's different</th></tr></thead>
<tbody>
<tr><td>HVAC</td><td>${A("/guides/hvac-review-management", "HVAC review management")}</td><td>Peak-season rushes; maintenance-plan visits</td></tr>
<tr><td>Plumbing</td><td>${A("/guides/plumbing-review-management", "Plumbing review management")}</td><td>Emergency calls; ask within hours</td></tr>
<tr><td>Electrical</td><td>${A("/guides/electrician-review-management", "Electrician review management")}</td><td>Permit jobs; ask after final inspection</td></tr>
<tr><td>Roofing</td><td>${A("/guides/roofing-review-management", "Roofing review management")}</td><td>Few, big jobs; insurance claims</td></tr>
<tr><td>Tree service</td><td>${A("/guides/tree-service-review-management", "Tree service review management")}</td><td>Storm work; before-and-after photos</td></tr>
<tr><td>Pest control</td><td>${A("/guides/pest-control-review-management", "Pest control review management")}</td><td>Recurring visits; ask after results show</td></tr>
<tr><td>Garage door</td><td>${A("/guides/garage-door-reputation-management", "Garage door reputation management")}</td><td>A category full of fake listings</td></tr>
<tr><td>Landscaping</td><td>${A("/guides/landscaping-reputation-management", "Landscaping reputation management")}</td><td>Weekly crews; seasonal projects</td></tr>
<tr><td>Concrete</td><td>${A("/guides/concrete-contractor-reputation-management", "Concrete contractor reputation management")}</td><td>Results show after curing</td></tr>
<tr><td>Painting</td><td>${A("/guides/painting-company-reputation-management", "Painting company reputation management")}</td><td>Ask at the final walkthrough</td></tr>
</tbody>
</table>
<p>Our ${A("/guides/review-software-by-trade", "review software by trade")} guide covers the rest.</p>

<h2>Stay inside the rules: what changed in 2025 and 2026</h2>
<p>${POLICY()} bans offering money, discounts or gifts for reviews, asking only happy customers (review gating), and posting reviews for yourself. The FTC has its own rule on fake and bought reviews: see ${A("/guides/ftc-fake-review-rule-contractors", "the FTC fake review rule for contractors")} and ${A("/guides/is-review-gating-allowed", "is review gating allowed?")}. "10% off your next service for a 5-star review" breaks both. A few newer points catch home-service businesses out:</p>
<ul>
<li><strong>No review quotas for staff.</strong> Google's policy lists asking staff to get "a certain number of reviews" as rating manipulation. "Each tech needs five reviews this month" is exactly that.</li>
<li><strong>Don't ask customers to name the tech.</strong> The same policy lists asking staff to get reviews with specific content, including content that identifies a staff member. Thanking the customer by the tech's name in your own text is fine. Asking them to mention the tech in the review is not. Bonuses per review that names a tech push techs toward that, so reward job quality instead (more in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews?")}).</li>
<li><strong>Spam spikes now pause reviews.</strong> ${G_PROTECT()} that when a profile gets a spike of spam reviews, Maps removes them, pauses new reviews for a while, alerts the owner and shows customers a banner. If it happens to you, hold your requests until the pause lifts.</li>
<li><strong>Profiles can be restricted.</strong> Per ${RESTRICT()}, Google can block new reviews for a set time, unpublish existing ones and show a warning when it finds suspicious activity. It emails the owner first, and you can appeal.</li>
<li><strong>The FTC is enforcing.</strong> In December 2025 the FTC sent warning letters reminding businesses of penalties of up to $53,088 per violation under its rule on fake reviews.</li>
</ul>

<h2>Beyond Google: Apple Maps and AI assistants</h2>
<p>Google is still where most homeowners compare you, so build your reviews there first. But don't ignore the rest. Apple's free ${A("/guides/business-listings-management-for-contractors", "Apple Business listing")} controls how you look in Apple Maps on iPhones, and AI assistants increasingly answer "who's a good plumber near me?" from what's written about you online. A steady stream of detailed Google reviews, a complete Google profile and a clear website feed both. More in ${A("/guides/google-ask-maps-ai-mode-local-business", "how AI search picks local businesses")}.</p>

<h2>What we do for home-service businesses</h2>
<p>${OWNER} ${REVIEWS_OURS} ${CONNECT}</p>
<p>Results so far: Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers. See our ${A("/services/review-generation", "review generation service")}, check how many reviews you need with the ${A("/tools/google-review-calculator", "Google review calculator")}, or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is home services review management?", "It's the routine of asking every customer for a Google review after the job, replying to every review, and watching for new or fake ones. It can be done by hand, by your job software, by review software or by a done-for-you service."],
      ["What is the best review platform for a local home services business?", "For most, the review feature in the job software they already use, set up properly. Standalone tools like NiceJob or GatherUp (listed from about $95 to $99 a month in November 2026) suit businesses with someone to run them. If time is the problem, a done-for-you service fits better."],
      ["How do I get more Google reviews for my home services business?", "Text your direct Google review link the same day each job is done, send one reminder, ask past customers once, and hand out a QR or NFC review card. Ask everyone the same way."],
      ["Can a reputation management company remove bad reviews?", "Not just because they're bad. Google only removes reviews that break its policies, such as fake or off-topic ones. Anyone promising to remove honest negative reviews can't deliver that."],
      ["Should I ask for reviews on Yelp too?", "Yelp discourages businesses from asking for reviews at all, and Google is where most homeowners find and compare home-service businesses. We send every request to Google for that reason."],
      ["Can I offer a discount for reviews?", "No. Google's review policy bans incentives for reviews, and the FTC's rule on fake reviews adds federal penalties for buying them."],
      ["How many Google reviews does a home service business need?", "Start with 20. In BrightLocal's 2026 survey, 47% of people said they won't use a business with fewer than 20 reviews. After that, recency matters more than the total: 74% only consider reviews from the last 3 months, so aim for new reviews every month."],
      ["Can I pay my techs a bonus for getting reviews?", "It's risky. Google's policy bans asking staff to get a certain number of reviews and asking for reviews that name a staff member. Reward job quality instead, such as callbacks, on-time arrival or your own customer survey, and thank techs who get praised."],
      ["Should I respond to every Google review?", "Yes. In BrightLocal's 2026 survey, 89% of people expect the owner to respond and 81% expect a reply within a week. Keep it short, mention the job, and stay calm on bad ones."],
    ],
  },

  // ---------------------------------------------------------------- 3. GBP checklist
  {
    slug: "google-business-profile-checklist",
    path: "/guides/google-business-profile-checklist",
    title: "Google Business Profile Checklist for Contractors (2026)",
    description: "A step-by-step Google Business Profile checklist for home service contractors: setup, verification, categories, service area, photos, reviews, posts and spam.",
    h1: "Google Business Profile checklist for contractors and home services",
    lede: "A good Google Business Profile for a contractor has five parts done right: a verified profile under your real business name, the right primary category, every service listed, a service area that matches where you work, and a steady flow of photos, reviews and replies. This checklist goes item by item, with why each one matters and how to do it, and flags the features Google has removed so you don't waste time on them.",
    eyebrow: "Google Business Profile", readMinutes: 11, article: { date: DATE },
    ctaTitle: "Want us to work through this checklist for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile, use your real business name, pick the most specific primary category, list every service, set up to 20 service areas and remove your address if customers don't come to you, keep hours current, add real job photos every month, ask every customer for a Google review, reply to every review, post once a week, and check the profile weekly for edits you didn't make. Skip chat (gone since July 2024) and don't spend time seeding Q&amp;A.</p></div>

<p>This Google Business Profile guide for service businesses is written for plumbers, electricians, HVAC, roofers, handymen, landscapers and other tradesmen who work at the customer's home. Print it or keep it open, and tick items off.</p>

<h2>Part 1: Setup and verification</h2>
<ol>
<li><strong>Claim or create one profile.</strong><br><em>Why:</em> duplicate profiles split your reviews and can get you suspended. <em>How:</em> search your business name and phone on Google Maps first. If a profile exists, claim it (see ${A("/guides/how-to-claim-google-business-profile", "how to claim a Google Business Profile")}); if someone else holds it, see ${A("/guides/request-ownership-google-business-profile", "how to request ownership")}.</li>
<li><strong>Use your real business name, nothing added.</strong><br><em>Why:</em> ${GUIDE()} don't allow extra keywords, towns or taglines in the name, and keyword names are a common reason for suspensions. <em>How:</em> match the name on your truck, invoices and licence.</li>
<li><strong>Get verified.</strong><br><em>Why:</em> unverified profiles barely show. <em>How:</em> Google picks the method (often a video of your business, sometimes phone, text, email or mail). Have your truck, tools, signage and business documents ready. Step by step: ${A("/guides/how-to-verify-google-business-profile", "how to verify a Google Business Profile")} and ${A("/guides/google-business-profile-video-verification", "video verification")}. ${VERIFY_OFFER}</li>
<li><strong>Add managers, keep ownership.</strong><br><em>Why:</em> if an agency or employee is the only owner, you can lose the profile when they leave. <em>How:</em> Google lets you add ${ROLES()} separately. You stay the primary owner; everyone else gets manager access.</li>
</ol>

<h2>Part 2: Business information</h2>
<ol start="5">
<li><strong>Primary category: the most specific one.</strong><br><em>Why:</em> it's the biggest relevance signal you control. <em>How:</em> Google asks for the fewest categories that describe what your business <em>is</em> ("Plumber", "Electrician", "Roofing contractor"). Add secondary categories only for work you do often. See ${A("/guides/google-business-profile-categories", "Google Business Profile categories")}.</li>
<li><strong>Services: every job you want, with a short description.</strong><br><em>Why:</em> customers search for the job ("water heater replacement", "panel upgrade"), and many jobs have no category. <em>How:</em> add each service in the profile editor, in the words customers use.</li>
<li><strong>Service area: real towns, up to 20.</strong><br><em>Why:</em> it tells Google and customers where you work. <em>How:</em> per ${AREA()}, add up to 20 service areas by city, postal code or other area, keep them within about 2 hours' drive of your base, and remove your address if customers don't come to you. More in ${A("/guides/google-business-profile-service-area", "Google Business Profile service areas")}.</li>
<li><strong>Hours, plus holiday hours.</strong><br><em>Why:</em> a customer who calls during listed hours and gets no answer leaves. <em>How:</em> list the hours you really answer the phone. Set special hours before every holiday. If you offer 24/7 emergency service, only say so if someone (or something) answers at 2am.</li>
<li><strong>Phone and website.</strong><br><em>Why:</em> it's how they reach you. <em>How:</em> Google wants a number under your direct control, ideally a local one. Link to your homepage or your main service page, and keep both the same on every other listing (see ${A("/guides/business-listings-management-for-contractors", "business listings management")}).</li>
<li><strong>Description.</strong><br><em>Why:</em> customers and Google's AI read it. <em>How:</em> plain sentences about what you do, where, and what makes you different (licensed, family-owned, years in business). Google's guidelines don't allow links, prices or promotions in it. Our ${A("/tools/google-business-description-generator", "Google Business description generator")} gives you a draft.</li>
<li><strong>Booking link, if you take online bookings.</strong><br><em>How:</em> see ${A("/guides/book-online-button-on-google", "the Book online button on Google")}.</li>
</ol>

<h2>Part 3: Photos, reviews and replies</h2>
<ol start="12">
<li><strong>Real job photos every month.</strong><br><em>Why:</em> they prove you're real and show your work before anyone lets you in their house. <em>How:</em> your logo, a cover photo, your truck, your team, and before-and-after shots of real jobs. No stock photos. See ${A("/guides/google-business-profile-photos-and-posts", "photos and posts")}.</li>
<li><strong>Ask every customer for a Google review.</strong><br><em>Why:</em> ${RANK()} says more reviews and positive ratings can help your local ranking. <em>How:</em> use <em>Ask for reviews</em> in your profile to get your link and text it the same day each job is done. Ask everyone the same way; ${POLICY()} bans rewards and gating.</li>
<li><strong>Reply to every review within a few days.</strong><br><em>Why:</em> the reviewer is notified, and future customers read how you handle complaints (${REPLY()}). <em>How:</em> thank good ones by name; answer bad ones calmly and offer to talk.</li>
</ol>

<h2>Part 4: Keeping it active</h2>
<ol start="15">
<li><strong>Post once a week.</strong><br><em>Why:</em> posts show the profile is alive and give customers a reason to call. <em>How:</em> ${POSTS()} lists three types: updates, offers and events. Posts older than 6 months are archived unless you set a date range. Post a recent job, a seasonal tip or an offer with dates.</li>
<li><strong>Answer questions in your services and description.</strong><br><em>Why:</em> ${QA_API()}, and ${QA_MAPS()} that Google is replacing the Q&amp;A section in Maps with an AI "Ask" feature. <em>How:</em> put the answers customers need (towns, small jobs, licensed and insured, emergency calls) in your services, description and review replies, because that's what Google's AI reads. If your profile still shows questions, answer them.</li>
<li><strong>Check your performance monthly.</strong><br><em>How:</em> look at calls, website clicks and direction requests in the profile's Performance section. Track where calls come from with ${A("/guides/how-to-track-lead-sources", "lead source tracking")}.</li>
</ol>

<h2>Part 5: Spam and safety watch</h2>
<ol start="18">
<li><strong>Look at your profile weekly.</strong><br><em>Why:</em> anyone can suggest edits, and Google sometimes changes details on its own. A wrong phone number can sit there for weeks. <em>How:</em> check name, phone, hours, category and website, and turn on email notifications.</li>
<li><strong>Watch for fake competitors.</strong><br><em>Why:</em> locksmith, garage door and some other trades are full of fake listings that steal calls. <em>How:</em> ${MAPS_REPORT()} if a listing near you is fake or uses a keyword name. Which form to use, and what proof to collect: <a href="/guides/report-fake-listings-on-google-maps">how to report fake listings on Google Maps</a>.</li>
<li><strong>Don't make risky changes all at once.</strong><br><em>Why:</em> changing name, address and category together can trigger re-verification or a suspension. <em>How:</em> one change at a time. If you're suspended, see ${A("/guides/google-business-profile-suspended", "what to do about a suspended profile")}.</li>
</ol>

<h2>Features Google has removed (don't waste time on these)</h2>
<table>
<thead><tr><th>Feature</th><th>What happened</th><th>What to do instead</th></tr></thead>
<tbody>
<tr><td>Chat / messaging</td><td>${CHAT_GONE()}</td><td>Answer calls fast and text back missed calls</td></tr>
<tr><td>Call history</td><td>Removed on the same date</td><td>Use call tracking or your phone system's logs</td></tr>
<tr><td>Q&amp;A</td><td>API shut down November 2025; Maps moving to an AI "Ask" feature</td><td>Put answers in services, description and replies</td></tr>
</tbody>
</table>

<h2>Google Business Profile management for contractors: do it yourself or hire it out?</h2>
<p>Parts 1 and 2 are a one-time afternoon. Parts 3 to 5 are the weekly work, and that's what slips when you're busy. If you'll spend 30 minutes a week on it, do it yourself with this list. If you won't, it's worth paying someone. Our guide on ${A("/guides/google-business-profile-management-cost", "what Google Business Profile management costs")} shows typical prices, and ${A("/guides/google-business-profile-mistakes", "common Google Business Profile mistakes")} shows what to avoid.</p>

<h2>What we do</h2>
<p>${OWNER} Our ${A("/services/google-business-profile", "Google Business Profile management")} for contractors covers this whole checklist: services, service area, weekly posts, photos and replies to every review. You own the profile; we manage it. It costs {{PRICE:gbp}}. Trade-specific setups: ${A("/marketing/plumbing/google-business-profile", "plumbers")}, ${A("/marketing/electricians/google-business-profile", "electricians")}, ${A("/marketing/hvac/google-business-profile", "HVAC")}, ${A("/marketing/roofing/google-business-profile", "roofers")} and ${A("/marketing/handyman/google-business-profile", "handymen")}.</p>
<p>Or start with a ${A("/free-google-maps-audit", "free Google Maps audit")} to see which items on this list you're missing.</p>
`,
    faq: [
      ["What should be on a Google Business Profile checklist?", "Verification, your real business name, the most specific primary category, every service, a service area of up to 20 areas, accurate hours, phone and website, a plain description, monthly photos, a review request after every job, replies to every review, weekly posts and a weekly check for unwanted edits."],
      ["Should contractors show their address on Google Business Profile?", "Not if customers don't come to you. Google tells service-area businesses to remove the address and set a service area instead, within about 2 hours' drive of the base."],
      ["How many service areas can I add?", "Up to 20, by city, postal code or other area, according to Google's service area help page."],
      ["Does Google Business Profile still have chat or Q&A?", "Chat and call history were turned off on July 31, 2024. Google shut down the Q&A API in November 2025, and Maps is replacing Q&A with an AI Ask feature, so put the answers customers need in your services and description."],
      ["How often should I post on my Google Business Profile?", "About once a week works well. Posts older than 6 months are archived unless you set a date range."],
      ["How long does Google Business Profile verification take?", "It depends on the method Google gives you. If you're stuck, call us: we offer to get you verified for free in under 3 days on a free call. Cooling Comfort was verified 3 days after one call, after months of being stuck."],
    ],
  },

  // ---------------------------------------------------------------- 4. Siding & gutters
  {
    slug: "google-business-profile-for-siding-and-gutter-companies",
    path: "/guides/google-business-profile-for-siding-and-gutter-companies",
    title: "Google Business Profile for Siding and Gutter Companies",
    description: "Set up a Google Business Profile for a siding or gutter company: the right Google categories, services, service area, seasonal posts, photos and reviews.",
    h1: "Google Business Profile for siding and gutter companies",
    lede: "For a siding company, the Google category to use is \"Siding contractor\". For a gutter company it's \"Gutter service\", with \"Gutter cleaning service\" added if you clean gutters. Then list every job as a service (vinyl and fiber cement siding, soffit and fascia, seamless gutters, gutter guards), set a service area that matches where your crews go, and keep before-and-after photos and reviews coming through the season. Here's the full setup.",
    eyebrow: "Siding & gutters", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your siding or gutter profile managed for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> primary category "Siding contractor" or "Gutter service" (whichever brings most of your revenue), secondary categories only for work you do often, every job listed as a service, your address hidden if customers don't visit, up to 20 service areas, weekly posts that follow the weather, before-and-after photos from real jobs, and a Google review request after every final walkthrough.</p></div>

<p>Siding and gutter companies sit in an awkward spot on Google. Homeowners often search "siding contractor near me" or "gutter installation", but roofers, general contractors and handymen show up for the same searches. A complete, specific profile is how you stand out. This guide covers siding company Google Business Profile management step by step, and gutter companies get their own notes throughout.</p>

<h2>Which Google category should a siding or gutter company use?</h2>
<p>Google asks you to pick the ${GUIDE("fewest categories")} that describe what your business <em>is</em>, as specifically as possible. These are the exact names in ${CATS()} (updated November 25, 2026):</p>
<table>
<thead><tr><th>Your business</th><th>Primary category</th><th>Secondary categories to consider (only if you do the work often)</th></tr></thead>
<tbody>
<tr><td>Siding company</td><td>Siding contractor</td><td>Gutter service, Window installation service, Roofing contractor, Remodeler</td></tr>
<tr><td>Gutter installer (seamless gutters, guards)</td><td>Gutter service</td><td>Gutter cleaning service, Siding contractor</td></tr>
<tr><td>Gutter cleaning company</td><td>Gutter cleaning service</td><td>Gutter service (if you also repair or install), Window cleaning service</td></tr>
<tr><td>Exterior company (siding, gutters, windows, roofing)</td><td>The service that brings the most revenue</td><td>The others you do regularly</td></tr>
</tbody>
</table>
<p>We didn't find separate Google categories for "gutter installation", "gutter guards", "soffit" or "fiber cement" in the list we checked. Those go in your services list instead. Don't add "Roofing contractor" or "General contractor" unless you actually do and are licensed for that work: it pulls you into searches you can't serve and can mislead customers. More in ${A("/guides/google-business-profile-categories", "Google Business Profile categories")}.</p>

<h2>Services to list for siding and gutter companies</h2>
<p>Customers search for the job, so each one should be its own service with a sentence or two of description:</p>
<ul>
<li><strong>Siding:</strong> siding installation, siding replacement, siding repair, vinyl siding, fiber cement siding, wood and engineered wood siding, storm and hail damage repair, soffit and fascia, trim and wrap, house wrap.</li>
<li><strong>Gutters:</strong> seamless gutter installation, gutter replacement, gutter repair, gutter guards, downspout installation and extensions, gutter cleaning, fascia repair.</li>
<li><strong>Extras if you do them:</strong> windows, exterior painting, insurance claim help, free estimates.</li>
</ul>
<p>If you install a specific brand and hold a manufacturer certification, say so in your description, and get listed on that manufacturer's contractor locator. That's a trusted listing homeowners actually use. See ${A("/guides/business-listings-management-for-contractors", "business listings management for contractors")}.</p>

<h2>How to set up your service area</h2>
<p>Most siding and gutter companies work at the customer's house, so hide your address and set a service area instead. Per ${AREA()}, you can add up to 20 areas by city, ZIP code or other area, and the whole thing shouldn't stretch more than about 2 hours' drive from your base. List the towns you actually want jobs in. A 2-hour radius on paper doesn't help if your crews won't drive that far for a gutter cleaning. Details in ${A("/guides/google-business-profile-service-area", "Google Business Profile service areas")} and ${A("/guides/rank-google-maps-without-storefront", "ranking on Google Maps without a storefront")}.</p>

<h2>Seasonal posts for siding and gutter companies</h2>
<p>Exterior work follows the weather, so your weekly posts should too. ${POSTS("Google's posts")} can be updates, offers with dates, or events. Ideas:</p>
<table>
<thead><tr><th>Season</th><th>Siding post ideas</th><th>Gutter post ideas</th></tr></thead>
<tbody>
<tr><td>Spring</td><td>Checking siding after winter, storm and hail damage inspections, booking summer projects</td><td>Clearing spring debris, downspouts that dump water by the foundation</td></tr>
<tr><td>Summer</td><td>Finished projects and color choices, before-and-after of a full re-side</td><td>Gutter guard installs before fall, storm damage repairs</td></tr>
<tr><td>Fall</td><td>Getting siding done before cold weather</td><td>Leaf season gutter cleaning, guard offers with an end date</td></tr>
<tr><td>Winter</td><td>Planning and estimates for spring, financing if you offer it</td><td>Ice dams and overflowing gutters in cold areas; emergency repairs</td></tr>
</tbody>
</table>
<p>After a big storm, post that same week. Homeowners search right away, and a post with photos from nearby streets shows you're local, not an out-of-town crew. Our ${A("/guides/home-service-marketing-calendar", "home service marketing calendar")} has more month-by-month ideas.</p>

<h2>Photos that win siding and gutter jobs</h2>
<ul>
<li><strong>Before and after, same angle.</strong> Siding is a visual sale. A faded, cracked wall next to the finished job sells better than any words.</li>
<li><strong>Close-ups of the details.</strong> Clean corners, trim, J-channel, soffit vents, and seamless gutter corners and hangers. These show quality to people who compare.</li>
<li><strong>Colors and materials.</strong> Homeowners search by look ("gray vinyl siding", "black gutters"). Show the real colors you've installed.</li>
<li><strong>Your crew and trucks.</strong> Proof you're a real local company.</li>
</ul>
<p>Add new photos every month. If your crews already shoot every job in an app like CompanyCam, pick the best few each week. More in ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")}.</p>

<h2>Reviews for siding and gutter companies</h2>
<p>Siding jobs are big, few and expensive, so every single one needs a review request. Gutter cleaning is the opposite: lots of small, often repeat jobs.</p>
<ul>
<li><strong>Siding:</strong> ask at the final walkthrough, once the yard is cleaned up and the house looks new. Send a reminder a few days later.</li>
<li><strong>Gutter installs and guards:</strong> ask the same day. Ask again after the first big rain if they haven't reviewed, because that's when they see it working.</li>
<li><strong>Recurring gutter cleaning:</strong> ask once a year per customer, not every visit.</li>
<li><strong>Insurance jobs:</strong> homeowners who went through a storm claim with you have a lot to say about how you handled it. Ask them too.</li>
</ul>
<p>${RANK()} says more reviews and positive ratings can help local ranking. Ask everyone the same way, and never offer anything in return: ${POLICY()} bans it. Siding is close to roofing in how reviews work, so our ${A("/guides/roofing-review-management", "roofing review management guide")} is worth a read too.</p>

<h2>Common Google Business Profile mistakes siding and gutter companies make</h2>
<ul>
<li><strong>Keywords in the business name.</strong> "Smith Exteriors - Siding &amp; Gutters Denver" breaks ${GUIDE("Google's guidelines")} and is a common reason profiles get suspended. Use the name on your truck and your invoices.</li>
<li><strong>Too many categories.</strong> Adding Roofing contractor, General contractor, Window installation service and Painter "just in case" blurs what you are. Stick to the work you do every week.</li>
<li><strong>A service list with three items.</strong> "Siding, gutters, windows" misses most of what homeowners search. Spell out each job.</li>
<li><strong>Going quiet in the off-season.</strong> If you stop posting and adding photos from November to March, the profile looks abandoned right when homeowners start planning spring projects.</li>
<li><strong>Only asking for reviews on the big jobs.</strong> Gutter repairs and small siding patches are easy wins. Those customers are often the ones who call you for the full job later.</li>
<li><strong>Answering the phone late.</strong> After a hailstorm, the first company to call back usually gets the inspection. If you can't pick up, have ${A("/services/missed-call-text-back", "missed-call text-back")} reply for you.</li>
</ul>

<h2>What we do for siding and gutter companies</h2>
<p>${OWNER} We manage your ${A("/services/google-business-profile", "Google Business Profile")}: categories, services, service area, weekly seasonal posts, photos and replies to every review. You stay the owner. It costs {{PRICE:gbp}}. We also send ${A("/services/review-generation", "Google review requests")} after every job.</p>
<p>${VERIFY_OFFER}</p>
<p>Want to see how your profile compares with the other exterior companies near you? Get a ${A("/free-google-maps-audit", "free Google Maps audit")}, run through our ${A("/guides/google-business-profile-checklist", "Google Business Profile checklist")}, or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What Google Business Profile category should a siding company use?", "\"Siding contractor\" as the primary category. Add secondary categories like Gutter service or Window installation service only if you do that work often."],
      ["What category should a gutter company use on Google?", "\"Gutter service\" for installation and repair, and \"Gutter cleaning service\" if cleaning is your main business or something you do regularly. Gutter guards and seamless gutters go in your services list."],
      ["Should a siding company show its address on Google?", "Not if customers don't visit. Google tells service-area businesses to remove the address and set up to 20 service areas within about 2 hours' drive of the base."],
      ["What should siding and gutter companies post on Google?", "Weekly posts that follow the weather: storm damage inspections in spring, finished projects in summer, leaf-season gutter cleaning and guard offers in fall, and ice dams or spring planning in winter."],
      ["When should a siding company ask for a Google review?", "At the final walkthrough, once the yard is cleaned up, with one reminder a few days later. For gutter installs, ask the same day, and again after the first big rain if they haven't reviewed."],
      ["Can I add Roofing contractor as a category if I only do siding?", "Only if you really do roofing work and are licensed for it. Categories should describe what your business is, not searches you'd like to show up for."],
    ],
  },

  // ---------------------------------------------------------------- 5. Thumbtack vs Yelp
  {
    slug: "thumbtack-vs-yelp-for-contractors",
    path: "/guides/thumbtack-vs-yelp-for-contractors",
    title: "Thumbtack vs Yelp for Contractors: Leads, Costs and Reviews",
    description: "Thumbtack vs Yelp for contractors: how each one charges, lead quality, how reviews work on each, other review sites, and why Google reviews count most.",
    h1: "Thumbtack vs Yelp for contractors: leads, costs and reviews",
    lede: "Thumbtack charges contractors per lead, at prices you set within its range and a weekly budget. Yelp gives you a free business page and charges for ads by the click, with spend that can start around $5 a day. Thumbtack is better for small, quick-turn jobs if you reply in minutes; Yelp works best where your trade already gets Yelp traffic. For most contractors, neither matters as much as Google, where homeowners compare you on the map and where you're allowed to ask every customer for a review.",
    eyebrow: "Lead sites", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more Google reviews instead of paying per lead?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Thumbtack is pay-per-lead: free to join, you set lead prices within its range and a weekly budget, and the customer may contact other pros too. Yelp is a free listing plus optional pay-per-click ads, and Yelp discourages businesses from asking for reviews. Try either one on cost per booked job, not cost per lead. Put your steady effort into Google reviews, because that's where most homeowners compare contractors.</p></div>

<h2>Thumbtack vs Yelp for finding local contractors: the quick comparison</h2>
<table>
<thead><tr><th></th><th>Thumbtack</th><th>Yelp</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>A marketplace: homeowners describe a job and get matched with pros</td><td>A review and listing site, with ads and a Request a Quote feature</td></tr>
<tr><td>Cost to be listed</td><td>Free to join</td><td>Free business page</td></tr>
<tr><td>How you pay</td><td>Per lead. Pros ${TT_PRICES()} within Thumbtack's range, with a ${TT_BUDGET()}</td><td>Ads, measured by cost per click. ${YELP_ADS()} says you can spend as little as $5 a day on average, with no term contract for self-serve advertisers and cancel any time</td></tr>
<tr><td>Is the lead shared?</td><td>Customers can contact several pros</td><td>A customer can call you from your page; Request a Quote sends one request to several businesses</td></tr>
<tr><td>Refunds</td><td>${TT_REFUND()}: requests within 45 days for listed reasons</td><td>You pay for clicks, whether or not they turn into calls</td></tr>
<tr><td>Can you ask customers for reviews?</td><td>Yes, Thumbtack encourages pros to share their review link</td><td>Yelp discourages it (see below)</td></tr>
<tr><td>Best for</td><td>Handyman, cleaning, painting, assembly, smaller projects</td><td>Trades and towns where homeowners already use Yelp</td></tr>
</tbody>
</table>
<p>Thumbtack details are from its help center, read in November 2026. Yelp's ad terms are from its ads page, read November 30, 2026. Yelp reports average cost per click for its performance ads in ${YELP_LETTER()}, and it doesn't publish a set price per click. Both companies change terms, so check before you spend.</p>

<h2>How Thumbtack charges contractors</h2>
<p>Thumbtack is free to join. You pay when you get a lead. You set the price you're willing to pay per lead for each service, within a range Thumbtack sets for that job, and a weekly budget that caps your spend. When the budget runs out, the leads slow down until next week.</p>
<p>What contractors complain about: paying for leads where the customer never replies, and competing with other pros on the same request, which pushes price to the front. If that's your experience, read ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads")}. Speed matters more than anything on Thumbtack. If you can't reply within minutes, set up ${A("/services/missed-call-text-back", "missed-call text-back")} or an ${A("/services/ai-answering-service", "AI answering service")} so new leads hear back right away.</p>

<h2>How Yelp charges contractors</h2>
<p>Your Yelp business page is free to claim, and you can add photos, hours and services. Yelp's paid products are ads and page upgrades. Its ads show in the "Sponsored Results" above and below normal search results, on other businesses' pages (including competitors') and, according to Yelp, to people searching outside Yelp. You pay for clicks, and the price per click depends on your category and area, so a plumber in a big city pays more than a restaurant in a small town. Yelp shows an estimate when you set up a campaign.</p>
<p>Yelp's Request a Quote feature lets a homeowner send one project request to several businesses at once. Like Thumbtack, that's a shared lead: the fastest good reply usually wins.</p>

<h2>Reviews on Thumbtack vs reviews on Yelp</h2>
<p>This is where the two are most different.</p>
<ul>
<li><strong>Thumbtack</strong> reviews come from customers you served through Thumbtack, and Thumbtack encourages pros to ask for them. They help you win more Thumbtack leads, but they live on Thumbtack and don't follow you anywhere else.</li>
<li><strong>Yelp</strong> discourages asking. According to ${BL_GUIDE()} (updated November 2026), ${YELP_ASK()} tells businesses not to ask customers for reviews, and Yelp's recommendation software can move reviews that look prompted into the "not recommended" section, where they don't count toward your stars. Yelp also bans paying for reviews.</li>
</ul>
<p>So on Yelp you can't build reviews the way you can elsewhere. You can claim the page, keep it accurate, add good photos and reply to reviews professionally, and then let them come.</p>

<h2>Why Google reviews matter more for contractors</h2>
<p>When a homeowner needs a plumber, roofer or electrician, they usually search Google and look at the map. ${RANK()} says more reviews and positive ratings can help your local ranking. Google also lets you ask every customer for a review, as long as you ask everyone the same way and don't offer anything in return (${POLICY()}). That makes Google the one place where a simple habit (a text with your review link after every job) keeps building your reputation and your ranking at the same time, with no per-lead or per-click fee.</p>
<p>That's why we send every review request to Google. Learn more in ${A("/guides/how-to-get-more-google-reviews", "how to get more Google reviews")} and ${A("/guides/how-many-google-reviews-to-rank", "how many Google reviews you need to rank")}.</p>

<h2>Alternatives to Yelp for contractor ratings</h2>
<p>Homeowners looking for contractor review websites have more choices than Yelp. From the contractor's side, here's what each one is worth:</p>
<table>
<thead><tr><th>Site</th><th>Where homeowners see it</th><th>Worth your time?</th></tr></thead>
<tbody>
<tr><td>Google</td><td>Google Search and Maps</td><td>Yes. Your main review site; ask every customer</td></tr>
<tr><td>Nextdoor</td><td>Neighbor recommendations in local feeds</td><td>Yes. ${NEXTDOOR()}; neighbors recommend you</td></tr>
<tr><td>Better Business Bureau</td><td>BBB.org; older homeowners and big jobs</td><td>Claim the free profile; accreditation is optional and dues vary (${BBB()})</td></tr>
<tr><td>Facebook</td><td>Local groups and page recommendations</td><td>Yes. Keep the page current</td></tr>
<tr><td>Angi and Thumbtack</td><td>Inside their marketplaces</td><td>Only if you buy leads there</td></tr>
<tr><td>Houzz</td><td>Remodeling and design projects</td><td>For remodelers, designers and builders</td></tr>
<tr><td>Yelp</td><td>Yelp and places that show Yelp data</td><td>Claim it and keep it accurate</td></tr>
</tbody>
</table>
<p>Keep your name, phone and website identical on all of them: see ${A("/guides/business-listings-management-for-contractors", "business listings management for contractors")}.</p>

<h2>Home improvement lead services: what contractors say in reviews</h2>
<p>If you've been reading reviews of home improvement lead services (Thumbtack, Angi, HomeAdvisor and others), the same complaints come up again and again: leads sold to several pros, customers who never answer, and price shoppers. Some of that is the model itself. A shared lead means you're one of several quotes, so the cheapest or fastest often wins. We cover the full cost picture, refunds and what each one charges in ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor")}, and how they compare with Google's own ads in ${A("/guides/angi-vs-thumbtack-vs-local-services-ads", "Angi vs Thumbtack vs Local Services Ads")}.</p>
<p>The test is the same for every lead source: track every lead to a booked job and work out your cost per booked job. Our ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")} does the math.</p>

<h2>What we do</h2>
<p>${OWNER} We don't manage Yelp or Thumbtack profiles, and we don't send Yelp review requests. We help contractors build the asset that isn't rented by the lead: a strong Google presence. ${REVIEWS_OURS}</p>
<p>Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. See our ${A("/services/review-generation", "review generation service")}, get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how your reviews compare with competitors near you, or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["Is Thumbtack or Yelp better for contractors?", "Thumbtack suits smaller, quick-turn jobs if you can reply within minutes, because you pay per lead and set your own lead prices within its range. Yelp suits trades and towns where homeowners already use it. Test both on cost per booked job."],
      ["How much does Thumbtack charge contractors?", "Thumbtack is free to join and charges per lead. You set the price you'll pay per lead for each service within Thumbtack's range, plus a weekly budget. Refund requests are accepted within 45 days for listed reasons."],
      ["How much does Yelp advertising cost for contractors?", "Yelp ads are paid by the click, and the price per click depends on your category and area. Yelp's ads page says you can spend as little as $5 a day on average, with no term contract for self-serve advertisers."],
      ["Can contractors ask customers for Yelp reviews?", "Yelp discourages it. Its guidance tells businesses not to ask for reviews, and reviews that look prompted can be moved to the not recommended section. Google allows asking, as long as you ask everyone the same way and offer nothing in return."],
      ["What are the best alternatives to Yelp for contractor ratings?", "Google reviews first, then Nextdoor recommendations, the BBB, Facebook, and Houzz for remodelers. Angi and Thumbtack reviews matter only if you get work through those platforms."],
      ["Does TableTurnerr manage Yelp or Thumbtack?", "No. We send review requests to Google only and manage your Google Business Profile, because that's where most homeowners find and compare contractors."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesGsc6);
