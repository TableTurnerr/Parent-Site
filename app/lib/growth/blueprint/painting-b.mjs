// Painting "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint (roofing-b.mjs and
// roofing-d.mjs) in a painter's own words: mid-size tickets, lots of free estimates, homeowners collecting three quotes,
// a spring and early summer exterior rush, interiors and cabinets in the cold months. Each page answers one money
// question a painting owner searches, does the math with the owner's own numbers, and links the existing generic or
// painting page instead of repeating it.
//
// Queries targeted and intent:
// 1. painting-leads-without-angi: "painting leads without Angi", "painting leads without HomeAdvisor", "is Angi worth
//    it for painters", "how much do painting leads cost", "alternatives to Angi for painters". Intent: a painter paying
//    for shared leads wants cheaper sources and a way out. Angle: cost per booked job WITH the free estimate visit
//    counted, plus a 90-day plan to step off the lead site. Sits next to (and links) house-painting-leads (every source
//    compared by lead price), angi-vs-thumbtack-vs-homeadvisor (how the sites bill) and exclusive-vs-shared-leads.
// 2. local-services-ads-for-painters: "local services ads for painters", "google guaranteed painter", "google verified
//    painter", "painter LSA cost per lead", "LSA vs google ads painting". Intent: a painter deciding whether to start or
//    keep Local Services Ads. Setup steps live in local-services-ads-for-contractors and trade-by-trade prices in
//    google-local-services-ads-cost-per-lead; this page is the painting math, the Painter category requirements,
//    settings for a seasonal trade, and where painting sits in Google's move of LSA into Google Ads.
// 3. painting-marketing-budget: "painting company marketing budget", "how much should a painting company spend on
//    marketing", "painting contractor marketing spend percentage". Intent: an owner wants a number and a way to check
//    it. Angle: work back from the revenue goal, and count the hidden cost of estimate visits. General benchmarks live
//    in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-painting-company: "does chatgpt recommend my painting company", "AI search for painters", "AEO
//    for painting contractors", "how to show up in chatgpt painter". Intent: an owner heard homeowners ask ChatGPT for a
//    painter and wants to know if they show up, how AI picks names (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - LocaliQ 2025 home-services search benchmarks: Paint & Painting CTR 6.29%, CPC $13.74, CVR 10.80%, CPL $138.38;
//   home-services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - 99 Calls "LSA cost per lead by industry" (published May 7, 2026, updated Nov 29, 2026): painting $30.46, Q1 2026.
// - Fast Digital Marketing LSA cost page: The Media Captain client data (Aug 26, 2025, 100+ accounts): painter $40.
//   SearchLight's Feb 2026 table has no painter figure.
// - Housecall Pro "How to get painting leads" (May 14, 2026, updated Dec 1, 2026): marketplaces $15-$60 (shared),
//   LSA $20-$80, Google Ads $30-$150, referrals $0 to a small incentive. Housecall Pro painting price guide (Mar 6, 2026,
//   last posted Nov 2026): bedroom $400-$800, whole interior $3,000-$8,000, exterior $2,500-$10,000+, cabinets
//   $3,000-$10,000.
// - Webtonic "Painting digital marketing statistics" (July 25, 2026, updated Oct 9, 2026): 3-10% of revenue average
//   and 7-12% for top performers, citing KellyWM / Elev8 Operations 2026 (vendor figures, labeled as such).
// - Google Local Services help: leads and charging (answer/7195435: 20-second missed-call rule, 15-day repeat window,
//   30-day reassessment), lead credits (answer/15100654: no credit for job type or area not serviced), requirements
//   table (answer/12174778: "Painter" category; licenses where local law requires, checks and insurance for select
//   users), Google Verified page (answer/16498018: Dec 7, 2025 money-back cutoff, ranking not affected). Google Ads
//   migration notice (support.google.com/google-ads/answer/17213585): painting is NOT in the August 2026 first group;
//   broader groups late 2026, all remaining categories in 2027.
// - Angi help center (intercom.help/angi ... 6221483): no more than five pros per request; charged when both sides show
//   interest; lead credits in some cases for invalid leads.
// - BrightLocal Local Consumer Review Survey (Feb 11, 2026): AI tools for local recommendations 6% -> 45%; 82% read
//   AI review summaries; 97% read reviews; 74% want reviews from the last three months.
// - OpenAI help "ChatGPT search" (9237897): search partners, approximate location, third-party local listings,
//   "multiple factors", "placement is not guaranteed", OAI-SearchBot.
// - From the research file with its source link (not re-read): AI Overviews on 88% of local-service searches
//   (Lilach Bullock study, Oct 2026). Google "AI features and your website" page and the LSA ad ranking page
//   (answer/7527305) as read for roofing-b/roofing-d on 2026-12-02 (no numbers taken from them).
// Left out as unverifiable: any single national average for an exterior repaint (Angi and HomeAdvisor returned 403 and
// other 2026 sources disagree by about $3,000), Webtonic's unsourced channel close-rate table and its $48.20 LSA figure
// (conflicts with 99 Calls' own $30.46 for Q1 2026), any painting-specific missed-call or seasonality percentage, the
// exact list of painting job types inside the LSA dashboard.
// All close rates, estimate rates, estimate-visit costs and lead counts in the math are labeled examples (the $3,500
// job and 35% close rate match the painting preset in app/lib/trade-presets.ts).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google (read 2026-12-02)
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_REQS = (t = "Google's Local Services requirements table") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_VERIFIED = (t = "Google's Verified badge page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
// OpenAI
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
// Cost and benchmark sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 Local Services Ads data") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const FASTDM = (t = "The Media Captain's client data, August 2025, compiled by Fast Digital Marketing") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const HCP_LEADS = (t = "Housecall Pro's painting leads guide") => A("https://www.housecallpro.com/resources/how-to-get-painting-leads/", t);
const HCP_PRICES = (t = "Housecall Pro's painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const WEBTONIC = (t = "Webtonic's 2026 painting marketing statistics") => A("https://www.webtonic.io/blog/painting-digital-marketing-statistics", t);
const ANGI_FAQ = (t = "Angi's help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "A 400-search study from October 2026") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Painting leads without Angi
  {
    slug: "painting-leads-without-angi",
    path: "/guides/painting-leads-without-angi",
    title: "Painting Leads Without Angi: Cost per Booked Paint Job",
    description: "How painters get leads without Angi or HomeAdvisor: compare sources by cost per booked job with the free estimate visit counted, plus a 90-day exit plan.",
    h1: "Painting leads without Angi or HomeAdvisor: count the estimate, then compare",
    lede: "Painters get leads without Angi or HomeAdvisor from Google Local Services Ads, their own Google profile and website, yard signs on the street they're painting, referrals and past customers. To compare them fairly, add the cost of the free estimate visit to every lead, then divide by how often that kind of lead books. Here's the math, with example numbers you can swap for yours, and a 90-day plan to step off the lead site without an empty calendar.",
    eyebrow: "Painting leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your painting leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a painting lead doesn't just cost the lead fee. It costs the drive, the walk-through and the written quote, and on a shared lead you do all that for a homeowner who is also meeting two or three other painters. With example numbers, a $40 shared lead works out to about $875 per booked job, a $40 Local Services lead about $405, and a referral about $225. Keep one paid source you can measure while you build the ones nobody else is sold, and cut the lead site when your own numbers say so.</p></div>

<p>If you're searching for painting leads without Angi, you probably know the routine: a lead lands, you call in ten minutes, and the homeowner already has two estimates booked. This page doesn't list every source and its lead price again (that's in ${A("/guides/house-painting-leads", "house painting leads, every source compared")}) or explain how each site bills (see ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor")}). It adds the cost lead prices leave out, the estimate, and gives you a way out.</p>

<h2>Why the free estimate changes the math for painters</h2>
<p>A roofer or a plumber can sometimes quote over the phone. Most painters can't. You walk the rooms, check the siding for rot and peeling, count the trim and the doors, and write it up. Call it an hour and a half with the drive. If that's your time, it's time you're not running a crew or doing another estimate. If it's an estimator's time, it's wages.</p>
<p>Put a number on it. Use your own hourly value; the examples below use <strong>$75 per estimate visit</strong> as an example. Now every lead costs the fee plus the estimate for the share of leads that get one, and only some of those book.</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = (cost per lead + estimate cost × share of leads that get an estimate) ÷ share of leads that book.</p>
<p><strong>Worked example (example numbers):</strong> you pay $40 for a shared lead. Of 100 leads, 40 agree to an estimate (40%) and you book 8 of those (20% of estimates), so 8% of leads book. Cost per lead with the estimate: $40 + $75 × 0.40 = $70. Then $70 ÷ 0.08 = <strong>$875 per booked job</strong>. On a $3,500 paint job, that's a quarter of the job gone before paint, tape or labor.</p></div>
<p>The lead fee in that example was $40. Spread across every lead, the estimates you drove to added another $30, most of it for homeowners who went with someone else. That's the part a lead site's invoice never shows.</p>

<h2>Is Angi worth it for painters?</h2>
<p>Sometimes, for a new company with no reviews and open weeks to fill. ${ANGI_FAQ()} says each homeowner request is matched with no more than five pros, and you're charged as soon as you and the homeowner both show interest. Angi doesn't publish lead prices; ${HCP_LEADS()} (May 2026) puts shared marketplace leads for painting at $15 to $60.</p>
<p>The trouble for painters is small jobs. ${HCP_PRICES()} puts a 10 by 12 bedroom at $400 to $800. Spend $875 to book a $600 bedroom and you've paid to work. If you stay on a lead site, switch off the job types under your minimum and the towns you won't drive to.</p>
<p>When shared leads still make sense: you're brand new, you can call back in under five minutes every time, and you treat them as a bridge while the sources below build up.</p>

<h2>Painting lead sources compared by cost per booked job</h2>
<p>Lead prices are from the sources named. Estimate rates, close rates and the $75 estimate visit are <strong>example numbers</strong> to show the math. Put in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example: get an estimate / book</th><th>Cost per booked job</th></tr></thead>
<tbody>
<tr><td>Angi, HomeAdvisor, Thumbtack (shared)</td><td>$15 to $60 (Housecall Pro, May 2026). Example: $40</td><td>40% / 20% = 8% of leads</td><td>($40 + $30) ÷ 0.08 = $875</td></tr>
<tr><td>Google Local Services Ads</td><td>$30.46 (${NINETY9()}); $40 (${FASTDM("Media Captain client data, Aug 2025")}). Example: $40</td><td>60% / 35% = 21%</td><td>($40 + $45) ÷ 0.21 = $405</td></tr>
<tr><td>Google Search ads</td><td>$138.38 for painting (${LOCALIQ()})</td><td>60% / 30% = 18%</td><td>($138 + $45) ÷ 0.18 = $1,017</td></tr>
<tr><td>Your Google profile and website</td><td>Your monthly cost ÷ leads. Example: $800 ÷ 10 = $80</td><td>70% / 40% = 28%</td><td>($80 + $52.50) ÷ 0.28 = $473</td></tr>
<tr><td>Yard signs and door hangers near a job</td><td>Example: $300 of printing brings 6 calls = $50</td><td>70% / 40% = 28%</td><td>($50 + $52.50) ÷ 0.28 = $366</td></tr>
<tr><td>Referrals and past customers</td><td>No fee, plus a thank-you. Example: $100 per booked job</td><td>90% / 60% = 54%</td><td>$67.50 ÷ 0.54 = $125, + $100 = $225</td></tr>
</tbody>
</table>
<p>Two notes. Search ads for painting cost more per lead than the home-services median of $90.92 in LocaliQ's data (3,211 campaigns, April 2024 to March 2025), but they convert well at 10.80%, so they can make sense for big exteriors and commercial repaints. And the profile row only looks this good once your listing shows up in the map; that takes months of reviews and photos.</p>
<p>Want this with your own numbers? The ${A("/tools/cost-per-lead-calculator?trade=painting", "cost per lead calculator, preloaded for painting")} does the division for every source side by side.</p>

<h2>Cut the estimate cost, not just the lead cost</h2>
<p>Because the estimate is nearly half the cost of a shared lead in that example ($30 of $70), small changes to how you quote move the number a lot:</p>
<ul>
<li><strong>Ask for photos first.</strong> A text asking for three photos of the rooms or each side of the house screens out jobs below your minimum before you drive.</li>
<li><strong>Give a price range on the phone.</strong> "Most two-story exteriors like yours run between X and Y" filters out the homeowner who wanted $1,500.</li>
<li><strong>Group estimates by area.</strong> Booking two estimates on the same side of town on the same afternoon cuts the driving per estimate.</li>
<li><strong>Follow up every estimate.</strong> Moving from 30% to 35% of estimates booked lowers the cost per job of every source by about a seventh. Our ${A("/guides/painting-estimate-follow-up", "painting estimate follow-up guide")} has the texts and timing.</li>
</ul>

<h2>How to quit Angi in 90 days without an empty calendar</h2>
<table>
<thead><tr><th>When</th><th>What to do</th><th>Keep the lead site?</th></tr></thead>
<tbody>
<tr><td>Days 1 to 30</td><td>Ask every caller how they found you and write it down. Fix answering so no call goes to voicemail while you're on a ladder. Text your past-customer list about spring exteriors, a second room or cabinets.</td><td>Yes, unchanged</td></tr>
<tr><td>Days 31 to 60</td><td>Ask for a Google review after every finished job. Put up yard signs and door hangers on every street you work. Turn on one measured paid source, usually Local Services Ads.</td><td>Yes, but cut small job types and far towns</td></tr>
<tr><td>Days 61 to 90</td><td>Compare cost per booked job by source with the formula above.</td><td>Only if it beats your other sources</td></tr>
</tbody>
</table>
<p>Reviews are the part that moves fastest. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up. The ask itself is the same after a finished paint job. How to ask: ${A("/guides/how-to-get-more-google-reviews-for-painters", "how to get more Google reviews for painters")}. For the paid side, see ${A("/guides/local-services-ads-for-painters", "Local Services Ads for painters")}.</p>

<h2>What about exclusive painting leads?</h2>
<p>Some sellers offer exclusive leads or booked estimates at a higher price. Work backward to see what you can pay:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = (the most you'll pay per booked job × share of leads that book) − (estimate cost × share that get an estimate).</p>
<p><strong>Example numbers:</strong> you'll pay up to $500 per booked job, the seller's leads book 20% of the time and 70% get an estimate. $500 × 0.20 = $100, minus $75 × 0.70 = $52.50, leaves <strong>$47.50 a lead</strong>. Anything above that loses money on your numbers.</p></div>
<p>Ask any seller in writing how leads are found, whether anyone else gets the same homeowner, what counts as a bad lead, and whether there's a contract. Then run a fixed 60-day test and do the division.</p>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, a Google review request after every job, a text back to every missed call, estimate follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. Prefer to run ads yourself or with a local agency? That's a fine choice; the math above works either way. To see where your Google profile stands first, get a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can painters get leads without Angi or HomeAdvisor?", "Google Local Services Ads, Google Search ads, your own Google Business Profile and website, yard signs and door hangers near current jobs, referrals and past customers. Compare them by cost per booked job with the estimate visit counted, not by lead price."],
      ["How do I calculate cost per booked painting job?", "Add your lead fee to the cost of an estimate visit times the share of leads that get one, then divide by the share of leads that book. Example: $40 plus $75 times 40% is $70; divided by an 8% booking rate is $875 per job."],
      ["How much do painting leads cost on Angi?", "Angi doesn't publish prices and says fees depend on the task, location and demand. Housecall Pro's May 2026 guide puts shared marketplace painting leads at about $15 to $60. Each request can go to up to five pros."],
      ["Are Local Services Ads cheaper than Angi for painters?", "Often per booked job, because the homeowner contacts one business. 99 Calls measured $30.46 a painting lead in Q1 2026 and The Media Captain $40 in August 2025. Google publishes no prices."],
      ["Should painters charge for estimates to cut lead costs?", "Some do for cabinets or color consultations, but most homeowners expect free estimates for standard work. Asking for photos first and giving a price range on the phone cuts wasted visits without a fee."],
      ["When should I cancel my lead site subscription?", "When your cost per booked job from other sources is clearly lower for two or three months in a row. Until then, keep it but switch off small job types and far-off towns."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for painters
  {
    slug: "local-services-ads-for-painters",
    path: "/guides/local-services-ads-for-painters",
    title: "Local Services Ads for Painters: Lead Cost and Worth It?",
    description: "Local Services Ads for painters: Painter category rules, what a painting lead costs, missed-call charges, the Google Verified badge and when LSA pays off.",
    h1: "Google Local Services Ads for painters: what a lead costs and when it pays",
    lede: "Google Local Services Ads charge painters per lead (a call, message or booking request), not per click. Recent figures put a painting lead at about $30 to $40, well under painting Search ads at $138 a lead; Google publishes no prices. They pay off when your calls get answered, your Google reviews hold up against nearby painters, and your cost per booked job, with the estimate visit counted, stays under what you're willing to pay.",
    eyebrow: "Painting ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your painting company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> "Painter" is a Local Services category. You pay for valid leads, including missed calls over 20 seconds during your listed hours. 99 Calls measured $30.46 a painting lead in Q1 2026; The Media Captain's clients paid $40 in August 2025. Google replaced Google Guaranteed with one Google Verified badge, and the money-back guarantee ended for jobs booked from December 7, 2025. Painting wasn't in the first group moving into Google Ads (August 2026), but every category is scheduled to move by 2027.</p></div>

<p>This is the painting version. Setup and screening for every trade is in ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}, and prices across trades are in ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can painters use Google Local Services Ads?</h2>
<p>Yes. ${LSA_REQS()} lists "Painter" under home services, described as a business that paints home interiors and exteriors. For US painters, the table lists these, each marked for select advertisers:</p>
<ul>
<li><strong>Licenses:</strong> a state business license and owner license, where local law requires them.</li>
<li><strong>Background checks</strong> on the business and owner.</li>
<li><strong>Business registration</strong> checks.</li>
<li><strong>General liability insurance.</strong></li>
</ul>
<p>"Select users only" means not every painter is asked for every check. Have your license (if your state requires one), insurance certificate and business registration ready before you start, because screening stalls on missing paperwork.</p>

<h2>How do Local Services Ads charge painters?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> calls you answer or return and speak on, plus messages, voicemails and booking requests.</li>
<li><strong>Missed calls can be charged.</strong> A call during your business hours where the homeowner stays on the line more than 20 seconds counts.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email again within 15 days of interaction isn't a new charge.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls, though not always.</li>
</ul>
<p>The missed-call rule hurts painters on a ladder or behind a spray rig. The phone rings in your pocket, the homeowner waits 25 seconds and hangs up, and you've paid for a lead you never spoke to. ${LSA_RANKING("Google's ranking page")} also counts how responsive you are. See what unanswered calls cost you in ${A("/guides/missed-call-cost-for-painters", "the missed-call math for painters")}.</p>

<h2>What does a painting Local Services Ads lead cost?</h2>
<table>
<thead><tr><th>Source</th><th>Painting cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${NINETY9("99 Calls")}</td><td>$30.46 (Q1 2026)</td><td>One company's campaigns; published May 2026</td></tr>
<tr><td>${FASTDM("The Media Captain, via Fast Digital Marketing")}</td><td>$40 (August 2025)</td><td>One agency's client data, 100+ accounts across trades</td></tr>
<tr><td>${HCP_LEADS()}</td><td>$20 to $80 (May 2026)</td><td>A range, not a measurement</td></tr>
<tr><td>For comparison: Google Search ads, painting (${LOCALIQ("LocaliQ")})</td><td>$138.38</td><td>April 2024 to March 2025; CPC $13.74, 10.80% conversion</td></tr>
</tbody>
</table>
<p>None of these is your price. Yours will vary between towns, and it can climb in spring if more painters in your area raise budgets for exterior season.</p>

<h2>Is it worth it? Do the math per booked job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = (ad spend + estimate visits × cost per visit) ÷ jobs booked.</p>
<p><strong>Worked example (example numbers):</strong> you spend $2,000 in a month at $40 a lead: 50 leads. Ten are spam, wrong numbers or jobs you don't do. Of the 40 left, 30 get an estimate, and you book 35% of those: about 10 jobs. Estimates at $75 each: 30 × $75 = $2,250. ($2,000 + $2,250) ÷ 10 = <strong>$425 per booked job</strong>, about 12% of a $3,500 paint job.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × the share of leads that book. If you'll pay $400 per job and book 20% of leads, your ceiling is $80 a lead, before estimate costs.</p></div>
<p>To compare Local Services Ads with shared leads, referrals and yard signs on the same math, see ${A("/guides/painting-leads-without-angi", "painting leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep painting lead costs down</h2>
<ul>
<li><strong>Job types:</strong> go through the painting job types in your dashboard and switch off what you don't do or don't want at the going lead price. ${LSA_CREDITS()} says Google no longer credits "job type not serviced" leads, so a lead for work you turn down is still paid for.</li>
<li><strong>Service area:</strong> list only towns you'll drive to for an estimate. "Area not serviced" isn't credited either.</li>
<li><strong>Hours:</strong> list hours when someone picks up. Evenings, when homeowners get home and look at their walls, are a good time for message leads.</li>
<li><strong>Budget by season:</strong> raise it in late winter so spring exteriors book early, and lower it once you're booked weeks out. In the cold months, point the budget at interiors and cabinets if you sell them.</li>
<li><strong>Mark every lead:</strong> estimate or not, booked or not. Without that, the math above is a guess.</li>
</ul>

<h2>What happened to Google Guaranteed for painters?</h2>
<p>Google moved to a single badge for all advertisers, Google Verified. ${LSA_VERIFIED()} says:</p>
<ul>
<li>Painters who had already passed verification got the new badge automatically. New advertisers get it by completing screening.</li>
<li>The money-back guarantee is gone: homeowners could only claim for services booked through the ads before December 7, 2025, within 30 days of the job being done.</li>
<li>Ranking isn't affected by the change.</li>
</ul>
<p>If your estimates, truck or website still say "Google Guaranteed", update them. A homeowner who looks it up will find the guarantee no longer exists.</p>

<h2>Do reviews matter for painting Local Services Ads?</h2>
<p>A lot. Google's ranking page lists your review score and number of reviews, how quickly you respond, and your profile among the things that decide where you show, alongside your bid. The reviews come from your Google Business Profile, so every review after a finished room or exterior helps in the map pack and in the ads.</p>
<p>Painting is good for reviews: the result is visible, the homeowner is standing in it at the final walk-through, and the before-and-after is easy to photograph. The hard part is asking every time. A text with your direct review link that evening works better than "if you get a minute." Cooling Comfort, an HVAC company we work with, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.</p>

<h2>Painting's move into Google Ads: what changes and when</h2>
<p>${LSA_MIGRATION()} lists the first US group moving Local Services Ads into Google Ads from August 2026: plumbing, HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control and moving. Painting isn't named. Broader groups follow in late 2026, and remaining categories in 2027. When your account moves:</p>
<ul>
<li>Manual lead disputes are no longer supported.</li>
<li>Weekly budgets become a daily average; monthly spend won't pass the daily average × 30.4.</li>
<li>Manual bidding ends; there's one target cost per lead for the campaign.</li>
<li>Your Google Verified badge carries over.</li>
</ul>
<p>So set job types, area and hours carefully now. After the move, a bad setting costs you with no dispute to fall back on.</p>

<h2>When are Local Services Ads worth it for a painter?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered in a few rings, even mid-job</td><td>Most calls go to voicemail during the day</td></tr>
<tr><td>Your rating and review count are close to nearby painters</td><td>You have a handful of reviews and they have hundreds</td></tr>
<tr><td>Cost per booked job stays under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You want residential interiors and exteriors in a set area</td><td>Most of your work is new construction or commercial bids</td></tr>
</tbody>
</table>
<p>If the ads work, many painters add Search ads for bigger exteriors and commercial work. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our other packages work on what these ads rank on: Google reviews after every job, a managed Google Business Profile and calls that get answered (which of those you get depends on the package). Want to see how your reviews and profile compare with the painters you'd be bidding against? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How much do Local Services Ads cost for painters?", "Google doesn't publish prices. 99 Calls measured $30.46 a painting lead in Q1 2026, The Media Captain's clients paid $40 in August 2025, and Housecall Pro gives a $20 to $80 range. Prices vary by town and season."],
      ["What do painters need to qualify for Local Services Ads?", "Google's requirements table lists, for select advertisers, a state business and owner license where local law requires one, business and owner background checks, business registration checks and general liability insurance."],
      ["Do painters pay for missed calls on Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. Responsiveness also affects ranking."],
      ["Is Google Guaranteed still available for painters?", "No. Google moved to one Google Verified badge, and the money-back guarantee only covers services booked through the ads before December 7, 2025, claimed within 30 days of the job."],
      ["When will painting Local Services Ads move into Google Ads?", "Painting isn't in Google's first group (August 2026). Google says broader groups follow in late 2026 and all remaining categories in 2027. After the move, manual lead disputes end."],
      ["Are Local Services Ads better than Google Search ads for painters?", "Usually cheaper per lead: painting Search ads averaged $138.38 a lead in LocaliQ's 2025 benchmarks. Search ads convert well and reach more searches, so many painters add them once Local Services Ads are working."],
    ],
  },

  // ---------------------------------------------------------------- 3. Painting marketing budget
  {
    slug: "painting-marketing-budget",
    path: "/guides/painting-marketing-budget",
    title: "Painting Marketing Budget: How Much to Spend (With Math)",
    description: "How much a painting company should spend on marketing: work back from your revenue goal to jobs, estimates and leads, count estimate visits, and check it.",
    h1: "How much should a painting company spend on marketing?",
    lede: "Painting marketing pages put it at roughly 3 to 10% of revenue, with top performers higher. A better answer comes from working backward: revenue goal ÷ average job = jobs, jobs ÷ close rate = estimates, estimates ÷ the share of leads that get one = leads, and leads × cost per lead for each channel = budget. Here it is for a $500,000 goal, plus the cost most painters leave out: the estimates.",
    eyebrow: "Painting budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a painting marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use a percentage as a sanity check, not a target. In the example below, $500,000 of paint jobs at $3,500 each needs 143 jobs, 409 estimates and about 629 leads, and a channel mix costing $32,700 a year, 6.5% of revenue. Those 409 estimates are another $30,675 of time at $75 each. Lifting your close rate from 35% to 40% saves about $3,400 in leads and $3,800 in estimate visits a year. Fix answering and follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into painted houses. For benchmarks across trades and growth stages, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This is the painting version, built from the job up.</p>

<h2>What percentage of revenue do painting companies spend on marketing?</h2>
<p>${WEBTONIC()} (updated October 2026) quotes 3 to 10% of revenue as the average range and 7 to 12% for top performers (another section of the same page says 7 to 10%), citing marketing firms KellyWM and Elev8 Operations. There's no large independent survey of what painters actually spend, so treat these as guardrails, not rules.</p>
<table>
<thead><tr><th>Yearly revenue</th><th>4%</th><th>7%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$400,000</td><td>$16,000 ($1,333/mo)</td><td>$28,000 ($2,333/mo)</td><td>$40,000 ($3,333/mo)</td></tr>
<tr><td>$800,000</td><td>$32,000 ($2,667/mo)</td><td>$56,000 ($4,667/mo)</td><td>$80,000 ($6,667/mo)</td></tr>
<tr><td>$1,500,000</td><td>$60,000 ($5,000/mo)</td><td>$105,000 ($8,750/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a painter?</h2>
<p>Count everything you pay to get a homeowner, property manager or builder to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, Facebook, Nextdoor) and any agency fees.</li>
<li>Lead-site fees and memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Yard signs, door hangers, truck lettering and postcards.</li>
<li>Referral thank-yous.</li>
</ul>
<p>Estimate visits usually sit under labor or overhead, not marketing. Keep them there if you like, but track the number. For a painter they're often as big as the marketing budget itself.</p>

<h2>How to build a painting marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal from new work</strong> (leave out jobs already booked).</li>
<li><strong>Average job.</strong> ${HCP_PRICES()} puts a full interior of a 1,500 to 2,000 square foot home at $3,000 to $8,000 and an exterior repaint at $2,500 to $10,000 or more. A mix of rooms, exteriors and cabinets often lands in the low thousands. Use your own.</li>
<li><strong>Close rate on estimates.</strong> From your records: jobs booked ÷ estimates given.</li>
<li><strong>Lead-to-estimate rate:</strong> the share of leads that turn into an estimate visit.</li>
<li><strong>Cost per lead by channel</strong> from your invoices or the published figures below.</li>
</ol>

<h2>Worked example: a $500,000 painting goal</h2>
<p>All numbers are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $500,000 ÷ $3,500 average job = <strong>143 jobs</strong>.</p>
<p><strong>Estimates needed:</strong> 143 ÷ 35% close rate = <strong>409 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 409 ÷ 65% of leads that get an estimate = <strong>about 629 leads</strong>.</p>
<p><strong>Referrals and past customers:</strong> say 30% of leads, 189. That leaves <strong>440 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google profile, reviews and website (fixed $1,000/mo)</td><td>180</td><td>about $67</td><td>$12,000</td></tr>
<tr><td>Google Local Services Ads</td><td>150</td><td>$40 (${NINETY9("99 Calls")} measured $30.46 in Q1 2026)</td><td>$6,000</td></tr>
<tr><td>Google Search ads</td><td>50</td><td>$138 (${LOCALIQ("LocaliQ")} painting average)</td><td>$6,900</td></tr>
<tr><td>Yard signs and door hangers near jobs</td><td>60</td><td>$50</td><td>$3,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(make the rest book)</td><td>n/a</td><td>$4,800</td></tr>
<tr><td><strong>Total</strong></td><td><strong>440</strong></td><td></td><td><strong>$32,700 (6.5% of $500,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> if the 440 paid or earned leads (70% of all leads) bring about 70% of the jobs, that's about 100 jobs. $32,700 ÷ 100 = <strong>about $327 per booked job</strong>, or 9% of a $3,500 job. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p><strong>The cost most budgets leave out:</strong> 409 estimates × $75 of time = <strong>$30,675</strong>. Almost as much as the marketing.</p>

<h2>Why close rate matters more than budget for painters</h2>
<p>Same example, one change: book 40% of estimates instead of 35%.</p>
<ul>
<li>Estimates needed: 143 ÷ 0.40 = 358 (down from 409), so <strong>51 fewer estimate visits</strong>, about $3,800 of time.</li>
<li>Leads needed: 358 ÷ 0.65 = 551; after 30% referrals (165), 386 to buy or earn, <strong>54 fewer</strong>.</li>
<li>At the blended paid cost above ($27,900 ÷ 440 = about $63 a lead), that's <strong>about $3,400 a year</strong> less in leads.</li>
</ul>
<p>Together that's about $7,200 a year from five points of close rate. Often the gap is follow-up: homeowners collect quotes, then go quiet while they decide on colors or wait for a tax refund. The painter who checks in two days later and again a week later often gets the job. Our ${A("/guides/painting-estimate-follow-up", "painting estimate follow-up guide")} has the texts and timing.</p>

<h2>How should a painting budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. Stop them for a winter and spring starts from behind.</li>
<li><strong>Flexible:</strong> ad spend. In most of the country, raise it in late winter so spring and early summer exteriors book early, lower it when you're booked out, and point it at interiors and cabinets in the cold months.</li>
</ul>
<p>Don't spread the yearly number evenly. A painter in a cold climate might spend half the ad budget between February and June. Ideas for the quiet months are in ${A("/guides/painting-slow-season-marketing", "painting slow season marketing")}.</p>

<h2>If money is tight, what should a painter pay for first?</h2>
<ol>
<li><strong>Answering.</strong> A missed call is a lead you already paid for. Fix it before you buy more.</li>
<li><strong>Follow-up on every estimate.</strong> It costs a few texts and lifts the close rate that every other number depends on.</li>
<li><strong>Google reviews and your Google profile.</strong> They feed the map results and Local Services Ads at the same time.</li>
<li><strong>One paid source you can measure,</strong> usually Local Services Ads, with a fixed monthly cap.</li>
</ol>
<p>Only then add more channels. Each new one should earn its place on cost per booked job, with the estimate visits counted.</p>

<p>If part of the budget is going to an agency, our guide on <a href="/guides/painting-marketing-company">how to choose a painting contractor marketing agency</a> covers published prices, contract red flags and the questions to ask.</p>

<h2>Signs your painting budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have gaps in peak season, or one source (often a lead site or one builder) brings almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, estimates go out with no follow-up, or cost per booked job keeps rising while jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most money goes to leads other painters also get, while your reviews and past-customer list sit untouched.</li>
</ul>
<p>Spending less is rarely the first fix. Answering every call and following up every estimate usually lowers cost per job faster. Track every lead's source from day one (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}).</p>

<h2>Painting marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New, few reviews</td><td>More on paid leads (Local Services Ads), plus heavy review collection</td><td>Paid leads fill the calendar while the free ones build</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>Google profile, website pages, past-customer texts; ads to fill gaps</td><td>Sources nobody else is sold get cheaper per job over time</td></tr>
<tr><td>Adding cabinets or commercial</td><td>Service pages and ads aimed at that work</td><td>New services need their own pages and reviews</td></tr>
</tbody>
</table>
<p>This is a rule of thumb, not survey data. To compare channels per booked job, see ${A("/guides/painting-leads-without-angi", "painting leads without Angi")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. Depending on the package, that covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a painting company spend on marketing?", "Painting marketing pages quote about 3 to 10% of revenue, with top performers at 7 to 12%. Build the real number by working back from your revenue goal: jobs needed, estimates needed, leads needed, then cost per lead by channel."],
      ["How many leads does a painting company need?", "Divide your revenue goal by your average job to get jobs, divide by your close rate to get estimates, then divide by the share of leads that get an estimate. Example: $500,000 at $3,500 a job, a 35% close rate and 65% estimate rate is about 629 leads."],
      ["Should estimate visits count as marketing cost?", "Most painters book them as labor or overhead, but track them. In a $500,000 example, 409 estimates at $75 of time each came to $30,675, nearly as much as the marketing budget."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In the example, going from 35% to 40% saved about $3,400 a year in leads and 51 estimate visits. Steady estimate follow-up is the usual fix."],
      ["Should painters cut marketing in winter?", "Cut flexible ad spend if crews can't take the work, but keep reviews, your Google profile and follow-up running, and push interiors and cabinets. Raise ads in late winter so spring exteriors book early."],
      ["What should a new painting company spend on marketing?", "Often toward the high end of the range at first, with more on paid leads like Local Services Ads while you collect Google reviews and build referrals. Shift toward your own channels as reviews grow."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT and painting companies
  {
    slug: "chatgpt-recommend-painting-company",
    path: "/guides/chatgpt-recommend-painting-company",
    title: "Does ChatGPT Recommend Your Painting Company? Test It",
    description: "Check if ChatGPT names your painting company: how AI assistants pick local painters, a 5-prompt self-test to run today, and what to fix first to show up.",
    h1: "Does ChatGPT recommend your painting company? How AI picks painters, and a 5-prompt test",
    lede: "Ask ChatGPT for the best house painters in your town and it usually names a handful of companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the painters it names tend to have strong recent reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for painters",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your painting company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews that talk about the work, the same name, phone and towns everywhere, a page for each kind of painting you do, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a painting company?</h2>
<p>Here's what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers" and rewrites the question into searches it sends to them.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors," and "placement is not guaranteed."</li>
<li>To be included, a website has to let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements for AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your site, your listings, your reviews and other sites that mention you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for painters (15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company.</p>
<ol>
<li><strong>"Who are the best house painters in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"I want my house exterior painted this spring in [town]. Who should I get quotes from?"</strong> The busy-season version, when exterior jobs are decided.</li>
<li><strong>"Who paints kitchen cabinets in [town] and has good reviews?"</strong> Tests a specific service. Swap in whatever you most want to sell: cabinets, decks, commercial repaints.</li>
<li><strong>"Is [your company] a good painting company? What do reviews say?"</strong> Checks whether the AI knows you and whether its summary is fair.</li>
<li><strong>"Compare [your company] and [the painter you lose to most] for an interior repaint in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice and score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old number, "interior only" when you do exteriors</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about cleanup or a missed date</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best painters" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a painter?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 3 calls a month start with an AI answer, 2 of them get an estimate, and you book 35% of estimates at a $3,500 average job: 3 × (2 ÷ 3) × 0.35 × $3,500 = <strong>about $2,450 a month</strong>, or roughly $29,400 a year. If a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my painting company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a bare Google profile, a one-page website</td><td>Complete your profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers painting services")</td><td>Your site doesn't say what you paint, or where</td><td>One page each for interior, exterior, cabinets, decks and fences, commercial, with your towns</td></tr>
<tr><td>Competitor named from a "best painters in [town]" list</td><td>They're mentioned elsewhere and you aren't</td><td>Get listed where homeowners look: chamber of commerce, BBB, paint-brand contractor finders, local sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every one</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or puts text inside images</td><td>Allow Googlebot and OAI-SearchBot; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> "Painter" as the primary category, every service listed, before-and-after photos, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-painters", "Google Business Profile for painters")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} found 82% of consumers read AI-generated review summaries, and 74% look for reviews from the last three months. Reviews that mention the job ("painted our two-story exterior in Plano, covered every bush, done in four days") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-painters", "how to get more Google reviews for painters")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question answered in plain words, with your name and towns. If your site can't do this, see ${A("/guides/painting-contractor-website-cost", "what a painting contractor website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Paint-brand contractor programs with a public finder, local associations, a sponsorship that gets written up.</li>
</ol>
<p>The SEO side is in ${A("/guides/painting-contractor-seo", "painting contractor SEO")}, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about painting?</h2>
<p>People ask the questions that come before the call, and AI answers with whatever pages explain it best. Each is worth a plain-words page on your site, written for your area:</p>
<ul>
<li>How much does it cost to paint a house exterior in [town]? (Give a real range and what moves it: size, stories, siding, prep.)</li>
<li>What's the best time of year to paint a house exterior here? (Your climate, temperature and rain.)</li>
<li>How long does exterior paint last on wood, stucco or fiber cement?</li>
<li>Is it worth painting kitchen cabinets instead of replacing them?</li>
<li>Do I need to move furniture or leave the house during interior painting?</li>
<li>What should I ask a painter before hiring? (Insurance, written scope, prep, paint brand, warranty, and lead-safe practices on older homes.)</li>
</ul>
<p>That last question works in your favor. A local painter with an insurance certificate, a clear written scope and years of reviews is what homeowners are told to look for.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often show a link, phone number or map listing for each painter. If that call goes to voicemail while you're cutting in a ceiling, they tap the next name. A recommendation only pays if the call is answered or texted back within minutes. The math on that is in ${A("/guides/missed-call-cost-for-painters", "what a missed call costs a painter")}.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write the results down and judge the trend, not one answer.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local painting companies?", "Yes, when it searches the web it often names a few local painters. OpenAI says ChatGPT search works with other search providers, can use your approximate location and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my painting company?", "In a private window with web search on, ask who the best house painters in your town are, who to get exterior quotes from this spring, who paints cabinets, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my painting company?", "Usually because there's little about you online: few reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for painters?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that describe the job give AI tools better material."],
      ["Is AI search optimization different from SEO for painters?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says AI Overviews have no special requirements beyond being indexed and eligible for Search. The difference is pages that answer homeowners' questions directly."],
    ],
  },
];
