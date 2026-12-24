// Search Console guides, batch 13 (added 2026-12-04 by the daily growth run, morning).
//
// 1. painting-marketing-company: queries from Search Console, 7 days to Dec 2, 2026 (impressions @ avg position):
//    "painting contractor marketing agency pricing" 7 @ 52, "painter marketing services" 7 @ 61, "painting contractor
//    seo pricing" 7 @ 49 (that one is owned by /guides/painting-contractor-seo, retitled "Painting Contractor SEO
//    Pricing"). No page answered the agency question for painters: hvac-, roofing-, plumbing-, electrician- and
//    handyman-marketing-company exist, painting didn't. Intent: a painting company owner comparing agencies and wanting
//    to know cost, what a good one does with estimates and seasons, and what to watch in the contract.
//    Page 1 on 2026-12-04: agency sales pages (Webtonic, Footbridge Media, Blue Corona, ClicksGeek, 1Digital), an
//    affiliate-style "top agencies" list (topmarketingagencies.pages.dev, which says some agencies are network members)
//    and Hook Agency's painting category. Each sells one service; none compares pricing models side by side, covers the
//    estimate follow-up gap, the interior/exterior season split, or the EPA lead-safe advertising rule.
//    Sources read 2026-12-04: footbridgemedia.com/painter-marketing ($249/mo, no setup fee, month to month, 90-day
//    money-back; no page date); topmarketingagencies.pages.dev Base Coat Marketing listing ($3,000-$5,000/mo, December
//    2026, third-party); bluecorona.com painting SEO page ($2,500-$20,000/mo; no date); Hook Agency 2026 home-service
//    costs (edited Nov 5, 2026); LocaliQ home services search ad benchmarks (updated Jul 15, 2026; Apr 2024-Mar 2025
//    medians: Paint & Painting CPC $13.74, CVR 10.80%, CPL $138.38); 99 Calls LSA cost per lead Q1 2026 (updated Nov
//    29, 2026: Painting $30.46); Google LSA "Getting started" US categories (Painter is listed); EPA RRP program pages.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md. Real case studies only.
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const FOOTBRIDGE = (t = "Footbridge Media's painter page") => A("https://www.footbridgemedia.com/painter-marketing/", t);
const BASECOAT = (t = "a third-party directory listing") => A("https://topmarketingagencies.pages.dev/agencies/base-coat-marketing/", t);
const BLUECORONA = (t = "Blue Corona's painting SEO page") => A("https://www.bluecorona.com/digital-marketing/seo/painting/", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const LOCALIQ = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 LSA report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const LSA_START = (t = "Google's Local Services Ads list") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const EPA_RRP = (t = "EPA's lead Renovation, Repair and Painting rule") => A("https://www.epa.gov/lead/renovation-repair-and-painting-program", t);
const EPA_FIRMS = (t = "EPA's lead-safe firm search") => A("https://cdxocsppapps.epa.gov/ocspp-oppt-lead/firm-location-search", t);
const G_SEO = (t = "Google's own advice on hiring an SEO") => A("https://developers.google.com/search/docs/fundamentals/do-i-need-seo", t);
const G_TRANSPARENCY = (t = "Google's transparency rules for agencies") => A("https://support.google.com/adspolicy/answer/16489093?hl=en", t);
const GBP_ROLES = (t = "Google's owner and manager roles") => A("https://support.google.com/business/answer/3403100?hl=en", t);
const FCC_PORT = (t = "the FCC's porting guide") => A("https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers", t);

const LEAVE = `No long contract. If you cancel, you can buy your website for a one-time fee (ask us); the CRM and automations stay with us, and we say that up front.`;
const CONNECT = `We connect to <a href="/integrations/jobber">Jobber</a> as an official integration, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to other job software through Zapier or Make. No job software? We import your customer list.`;

// Visual: one painting agency quote split into its four parts, with what each part buys. Unique to this page (.pmc-*).
const QUOTE_SPLIT = `
<figure class="pmc-split" aria-label="Example: a $3,500 a month painting marketing quote split into ad spend, management fee, SEO and content, and tools">
<p class="pmc-split-title">Example: what a "$3,500 a month" painting quote is really made of</p>
<div class="pmc-split-bar" role="img" aria-label="Ad spend $2,000, management fee $750, SEO and content $600, tools $150">
<span class="pmc-seg is-spend" style="--w:57%"><b>$2,000</b> ad spend</span>
<span class="pmc-seg is-fee" style="--w:21%"><b>$750</b> fee</span>
<span class="pmc-seg is-seo" style="--w:17%"><b>$600</b> SEO</span>
<span class="pmc-seg is-tools" style="--w:5%"><b>$150</b></span>
</div>
<ul class="pmc-split-key">
<li><span class="pmc-dot is-spend"></span><strong>Ad spend:</strong> goes to Google. Should be in an ad account in your name, shown as its own line.</li>
<li><span class="pmc-dot is-fee"></span><strong>Management fee:</strong> what the agency keeps for running ads. Published home-service range: $500 to $2,500 a month.</li>
<li><span class="pmc-dot is-seo"></span><strong>SEO and content:</strong> Google profile, pages, photos, reviews. The part that keeps working when ads stop.</li>
<li><span class="pmc-dot is-tools"></span><strong>Tools:</strong> call tracking, review software, CRM. Ask who owns the numbers.</li>
</ul>
<figcaption class="pmc-split-note">Illustration with round numbers, not a real quote. Ask every agency to split its price this way so you can compare.</figcaption>
</figure>`;

export const guidesGsc13 = [
  {
    slug: "painting-marketing-company",
    path: "/guides/painting-marketing-company",
    title: "Painting Contractor Marketing Agency: Pricing and How to Choose",
    description: "What a painting contractor marketing agency costs in 2026 ($249 to $20,000 a month published), what a good one does with estimates and seasons, and the contract red flags.",
    h1: "How to choose a marketing company for your painting business",
    lede: "Published 2026 prices for painting contractor marketing run from $249 a month for a flat website-and-SEO plan to $2,500 to $20,000 a month for agency SEO, with ad spend on top. The right agency for a painting company gets more estimates booked, follows up on the ones you didn't win, plans around the exterior season, and leaves your Google profile, ad accounts and phone numbers in your name.",
    eyebrow: "Painting marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want an honest look at your painting marketing before you hire anyone?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a good painting marketing company (1) answers or texts back every estimate request within minutes, (2) follows up on estimates that didn't close, (3) shifts budget between exterior work in the warm months and interior and cabinet work in winter, and (4) keeps your Google Business Profile, ad accounts, domain and tracking numbers in your name. Get every quote split into setup, monthly fee, ad spend and tools. Ignore anyone who guarantees #1 on Google.</p></div>

<p>Painting is an estimate business. Almost every job starts with a walk-through and a written price, and most homeowners get two or three of them. So the question for a painting contractor isn't "how do I get more clicks?" It's "how do I get more estimate requests from the right homeowners, and close more of the ones I give?" A painting marketing agency is worth hiring when it moves those two numbers and costs less than the jobs it adds. This guide covers what that work looks like, what it costs, and how to spot the agencies that won't do it.</p>

<h2>What does a painting contractor marketing agency actually do?</h2>
<p>Most painter marketing services are sold as a bundle: website, SEO, Google Ads, social media. The bundle matters less than whether the work fits how a painting company wins jobs. Look for these six things:</p>
<ul>
<li><strong>Fast replies to estimate requests.</strong> A homeowner who fills in three forms books the first painter who calls back. Ask the agency what happens to a form or call at 6pm on a Saturday in May. Missed calls should get a text within a minute; see <a href="/guides/missed-call-cost-for-painters">what a missed call costs a painter</a>.</li>
<li><strong>Estimate follow-up.</strong> Many painting estimates aren't lost to a cheaper bid. They're lost to silence. A good agency sets up follow-up texts at day 2, day 7 and day 30 for every open quote. Our <a href="/guides/painting-estimate-follow-up">painting estimate follow-up guide</a> has the timing and wording, and <a href="/guides/revive-old-painting-estimates">reviving old painting estimates</a> covers quotes you gave months ago.</li>
<li><strong>A Google Business Profile built for painters.</strong> The right primary category, each service listed (interior, exterior, cabinets, commercial, deck staining, drywall repair if you do it), real hours, and fresh before-and-after photos tagged by town. See <a href="/guides/google-business-profile-for-painters">Google Business Profile for painters</a>.</li>
<li><strong>Reviews that sell the next job.</strong> Homeowners read painting reviews for clean job sites, careful prep, on-time crews and fair pricing. Ask after every job, and reply to every review. Our <a href="/guides/how-to-get-more-google-reviews-for-painters">guide to getting more Google reviews for painters</a> covers timing.</li>
<li><strong>A season plan.</strong> Exterior work fills the warm months; interior repaints and cabinet refinishing carry the winter. Budgets and pages should follow that, not run flat all year. See <a href="/guides/painting-slow-season-marketing">painting slow season marketing</a>.</li>
<li><strong>Less dependence on shared leads.</strong> Leads sold to four painters at once turn into a price war. A good agency builds your own channel so you can cut back; see <a href="/guides/painting-leads-without-angi">painting leads without Angi</a> and <a href="/guides/why-angi-thumbtack-leads-only-want-cheap-prices">why shared leads only care about price</a>.</li>
</ul>
<p>Our own plan for painting companies (searches, pages, offers) is on <a href="/marketing/painting">painting contractor marketing</a>. This guide is about judging any agency, including us.</p>

<h2>How much does a painting marketing agency cost?</h2>
<p>These are published figures, read December 4, 2026. They come from companies that sell these services, so treat them as market quotes, not neutral averages. Painting-specific figures are marked; the rest cover home services in general.</p>
<table>
<thead><tr><th>What you're buying</th><th>Published price</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Flat website + SEO plan for painters</td><td>$249 a month, no setup fee, month to month</td><td>${FOOTBRIDGE()} (painting)</td></tr>
<tr><td>Painting-only agency program</td><td>$3,000 to $5,000 a month</td><td>Base Coat Marketing, per ${BASECOAT()} (painting)</td></tr>
<tr><td>SEO from a larger home-service agency</td><td>$2,500 to $20,000 a month ("typical package")</td><td>${BLUECORONA()} (painting)</td></tr>
<tr><td>SEO retainer, home services</td><td>$1,000 to $3,500 a month</td><td>${HOOK()}, edited Nov 5, 2026</td></tr>
<tr><td>Google Ads management fee, home services</td><td>$500 to $2,500 a month, plus ad spend of $1,000 to $5,000+</td><td>${HOOK()}</td></tr>
<tr><td>Full agency retainer, home services</td><td>$2,500 to $10,000 a month</td><td>${HOOK()}</td></tr>
</tbody>
</table>
<p>That's a spread of 80 to 1 for something that sounds like the same service. The gap is mostly scope: the $249 plan centers on a website and local SEO, while higher-priced programs usually add ad management, more content and more hours on your account. Neither is wrong. The mistake is comparing them without splitting each quote into its parts. For SEO alone, our <a href="/guides/painting-contractor-seo">painting contractor SEO pricing guide</a> goes deeper, and <a href="/guides/painting-marketing-budget">painting marketing budget</a> helps you set a number before you call anyone.</p>
${QUOTE_SPLIT}

<h2>What do painting leads cost on Google?</h2>
<p>If an agency runs ads for you, most of your money goes to Google, not the agency. Two published benchmarks show how different the channels are for painters:</p>
<table>
<thead><tr><th>Channel</th><th>Painting figure</th><th>Source and period</th></tr></thead>
<tbody>
<tr><td>Google search ads: cost per lead</td><td>$138.38 (median, Paint &amp; Painting)</td><td>${LOCALIQ()}, US campaigns Apr 2024 to Mar 2025</td></tr>
<tr><td>Google search ads: cost per click</td><td>$13.74, the highest of the home services subcategories LocaliQ listed</td><td>${LOCALIQ()}</td></tr>
<tr><td>Google search ads: conversion rate</td><td>10.80% (home services overall: 7.33%)</td><td>${LOCALIQ()}</td></tr>
<tr><td>Local Services Ads: cost per lead</td><td>$30.46 (Painting)</td><td>${NINETY9()}, Jan 1 to Mar 31, 2026</td></tr>
</tbody>
</table>
<p>Painters can run Local Services Ads: "Painter" is on ${LSA_START()} of eligible US categories. LSA leads cost less per lead in those reports, but you only pay when someone contacts you, and volume is limited by how many people in your area search. You can't buy unlimited LSA leads. Search ads can scale further but cost more per lead. Our <a href="/guides/local-services-ads-for-painters">Local Services Ads for painters guide</a> covers setup and disputes.</p>
<p>A worked example, with round numbers: $2,000 of search ads at about $138 a lead buys roughly 14 leads. If you win 1 in 4 estimates, that's 3 or 4 jobs, or about $550 of ad spend per job before the agency's fee. That can work on a $6,000 exterior repaint and fail on a $900 bedroom. Ask any agency which jobs it's targeting and what it thinks each booked job will cost. Our <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> runs your own numbers.</p>

<h2>The lead-paint rule your marketing has to respect</h2>
<p>Painting has one advertising rule most agencies never mention. Under ${EPA_RRP()}, a company paid to disturb painted surfaces in homes built before 1978 (and in child-care facilities and preschools) must be a certified firm with a certified renovator on the job, and firms can't advertise that work without certification. If you're certified, your agency should say so on your website and profile, because older-home owners look for it, and homeowners can check it in ${EPA_FIRMS()}. If you're not certified, your ads and pages shouldn't promise work on older homes that the rule covers. Some states run their own program instead of EPA, so check which applies to you.</p>

<h2>Red flags in a painting marketing contract</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it hurts a painting company</th><th>Ask for instead</th></tr></thead>
<tbody>
<tr><td>Agency owns your Google Business Profile</td><td>Your reviews and project photos leave with them</td><td>You as owner, the agency as manager (${GBP_ROLES()})</td></tr>
<tr><td>Tracking numbers in the agency's name on yard signs and trucks</td><td>Yard signs keep working for years. If the number dies when you leave, so do those calls.</td><td>Numbers in your name, or a written promise to port them (${FCC_PORT()})</td></tr>
<tr><td>Ad spend and fee blended into one price</td><td>You can't tell what Google charged in April versus January</td><td>Separate lines; ${G_TRANSPARENCY()} require fee disclosure on request</td></tr>
<tr><td>Same ad budget all year</td><td>Overspend in the slow months, not enough when exterior season starts</td><td>A season plan agreed up front</td></tr>
<tr><td>"Leads" counted, not estimates and jobs</td><td>A form from someone who wanted a $200 touch-up counts the same as a full exterior</td><td>Estimates booked, jobs won and revenue, matched to your job software</td></tr>
<tr><td>Website you can't take with you</td><td>Years of project photos and pages lost on cancel</td><td>Written terms for what you keep and what it costs</td></tr>
<tr><td>12-month term with auto-renewal</td><td>You keep paying through a bad season</td><td>Month to month, or a short first term with clear exit steps</td></tr>
<tr><td>Guaranteed #1 on Google</td><td>${G_SEO()} says no one can guarantee it</td><td>Named monthly work and how results are counted</td></tr>
</tbody>
</table>

<h2>Questions to ask before you sign</h2>
<ol>
<li>How fast does a new estimate request get a reply, including evenings and weekends? Who replies?</li>
<li>What do you do with estimates that don't close in the first week?</li>
<li>How will the budget and the work change between exterior season and winter?</li>
<li>Will you report estimates booked, jobs won and revenue, or only clicks and leads?</li>
<li>Who owns the Google Business Profile, ad accounts, website, domain and tracking numbers?</li>
<li>What's the setup fee, the minimum term and the notice period? Can I read the contract now?</li>
<li>How many painting companies in my area do you work with?</li>
<li>Which painting clients can I call for a reference?</li>
</ol>

<h2>How to judge results after 90 days</h2>
<table>
<thead><tr><th>Measure</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Estimate requests from your own channels</td><td>Rising month over month, with fewer from shared lead sites</td></tr>
<tr><td>Reply time to new requests</td><td>Minutes, not hours, including weekends</td></tr>
<tr><td>Estimate close rate</td><td>Steady or rising, helped by follow-up on open quotes</td></tr>
<tr><td>Cost per job won</td><td>Total marketing cost divided by jobs won, by channel</td></tr>
<tr><td>New Google reviews</td><td>A few every month, not one burst</td></tr>
</tbody>
</table>
<p>SEO and Google profile work usually takes months to show in the map results. Ads show faster. If after 90 days the agency can't show more estimate requests or a better close rate, ask why in writing.</p>

<h2>When can a painter do it alone?</h2>
<p>A one- or two-crew painter can do most of what matters for free: verify and fill out the Google profile, post before-and-after photos every week, ask every customer for a Google review, reply to every review, text back every missed call and follow up on every open estimate. Hire help when you'd rather spend those hours on jobs, or when you want ads run well. If you're comparing named agencies, see <a href="/guides/home-service-marketing-companies-compared">home service marketing agencies compared on price and contract</a> and <a href="/guides/home-service-marketing-agency-cost">what a home-service marketing agency costs</a>. Already stuck with one? Read <a href="/guides/how-to-leave-your-marketing-agency">how to leave your marketing agency</a>.</p>

<h2>How we work with painting companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses; when you call, you talk to an owner. For painting companies we manage your Google Business Profile (you own it, we manage it), ask every customer for a Google review and reply to reviews, text back every missed call, follow up on open estimates, and on higher packages answer calls with AI, build the website and pages, and run campaigns to past customers. We sell {{PRICE:plans}}. ${LEAVE} ${CONNECT}</p>
<p>Real results, not projections: Presidential Roofing in Utah went <a href="/results/presidential-roofing">from 27 to 43 Google reviews in 20 days</a>, and Cooling Comfort got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of fewer than 100 past customers. We don't have a painting case study yet, and we won't pretend we do.</p>
<p>See <a href="/marketing/painting">painting contractor marketing</a>, start with a <a href="/free-google-maps-audit">free Google Maps audit</a>, or compare packages on <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How much does a painting contractor marketing agency cost?", "Published 2026 prices run from $249 a month for a flat website-and-SEO plan for painters to $3,000 to $5,000 a month for a painting-only agency program, and $2,500 to $20,000 a month for SEO at a larger agency. Ad spend is usually extra. Ask every agency to split its quote into setup fee, monthly fee, ad spend and tools."],
      ["What does a painting lead cost on Google?", "LocaliQ's benchmarks put the median search ad cost per lead for Paint & Painting at $138.38 (Apr 2024 to Mar 2025), with a $13.74 cost per click. 99 Calls reported a $30.46 Local Services Ads cost per lead for painting in Q1 2026. LSA volume is limited by local search demand."],
      ["Can painters use Google Local Services Ads?", "Yes. Painter is on Google's list of eligible US Local Services Ads categories. You pay per lead, not per click, and need to pass Google's screening."],
      ["What should a painting marketing company do?", "Reply to estimate requests within minutes, follow up on open estimates, manage your Google Business Profile and reviews, plan budgets around exterior and interior seasons, and report estimates booked and jobs won, not just clicks."],
      ["Do I need EPA lead-safe certification to advertise painting older homes?", "If you're paid to disturb paint in homes built before 1978, EPA's Renovation, Repair and Painting rule requires firm certification and a certified renovator, and firms can't advertise that work without certification. Some states run their own program."],
      ["Should I sign a 12-month contract with a painting marketing agency?", "Only if you keep ownership of your Google profile, ad accounts, website and phone numbers and can leave for cause. Month-to-month terms make the agency earn your business every month."],
    ],
  },
];
