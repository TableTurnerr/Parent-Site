// "[Trade] marketing company" buying-intent guides (added 2026-11-30 from Google Search Console queries). The reader is
// an owner deciding whether to hire a marketing company and which one. These pages are NOT our per-trade marketing plan
// (that lives at /marketing/<trade>, data in trades.mjs / trades2.mjs); they cover how to choose, what a good agency
// does in that trade, sourced price ranges, contract and ownership red flags, sales-call questions, how to judge
// results, when DIY makes sense, and how we work. Sibling page: /guides/handyman-marketing-company (guidesGsc5.mjs).
//
// Queries targeted (Search Console impressions as of 2026-11-30):
// 1. hvac-marketing-company: "hvac marketing company / agency" intent. Related queries we already show for: google my
//    business for hvac 9, hvac review management 19. Intent: an HVAC owner comparing agencies and wanting to know cost,
//    what a good one does with repair vs replacement leads and peak seasons, and what to watch in the contract.
// 2. roofing-marketing-company: "roofing marketing company / agency" intent, plus google management for roofers 9,
//    google management for roofing companies 6, answering service for roofers 9. Intent: a roofer picking an agency
//    for a high-ticket, storm-driven, often insurance-paid business, and wondering about door-knocking vs inbound.
// 3. plumbing-marketing-company: "plumbing marketing company / agency" intent, plus google business profile for
//    plumbers 25, increase calls for plumbing and drain services 7, plumber online visibility 5. Intent: a plumber who
//    wants more emergency and drain/water-heater calls and is weighing an agency, LSA and the Google profile.
// 4. electrician-marketing-company: "electrician marketing company / agency" intent, plus google business profile for
//    electricians 46, electrician google business profile management 12, electrician email marketing 3. Intent: an
//    electrician choosing an agency to bring panel upgrade, EV charger, generator and service-call work.
//
// Sources read 2026-11-30: WebFX HVAC marketing pricing blog (undated on page) and WebFX roofing agency page (modified
// Nov 27, 2026); The Search Sherpa HVAC SEO cost (Jul 26, 2026), plumber SEO cost (Jul 26, 2026) and roofing SEO cost
// (Jul 25, 2026, which cites Softtrix 2026 tiers); BizIQ electrician marketing cost guide (updated Jul 24, 2026);
// Google's "Do you need an SEO?" page; IRS pages on the Energy Efficient Home Improvement Credit (25C) and the
// Alternative Fuel Vehicle Refueling Property Credit (30C); FTC consumer page on the Cooling-Off Rule; Google Local
// Services Ads "Getting started" (US categories) and the LSA-to-Performance-Max migration notice (via search listing).
// Reused, already verified in guides9.mjs (read November 2026): Hook Agency 2026 home-service cost guide, LocaliQ home
// services search ad benchmarks (Apr 2024 to Mar 2025 medians), 99 Calls Q1 2026 LSA cost-per-lead report, Google's
// agency transparency rules, Google Business Profile owner/manager roles. FCC porting guide as in guides19.mjs.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Real case studies only (Cooling Comfort, Presidential Roofing).
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Price sources (read 2026-11-30 unless noted)
const WEBFX_HVAC = (t = "WebFX's HVAC pricing guide") => A("https://www.webfx.com/blog/home-services/hvac-marketing-pricing/", t);
const WEBFX_ROOF = (t = "WebFX's roofing agency page") => A("https://www.webfx.com/industries/home-repair/roofing/agency/", t);
const SHERPA_HVAC = (t = "The Search Sherpa") => A("https://thesearchsherpa.com/hvac-seo-cost/", t);
const SHERPA_PLUMB = (t = "The Search Sherpa") => A("https://thesearchsherpa.com/plumber-seo-cost/", t);
const SHERPA_ROOF = (t = "The Search Sherpa") => A("https://thesearchsherpa.com/roofing-seo-cost/", t);
const BIZIQ = (t = "BizIQ") => A("https://biziq.com/blog/budgeting-for-success-what-does-real-electrician-website-marketing-cost/", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const LOCALIQ = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);

// Google, government and other official sources
const G_SEO = (t = "Google's own advice on hiring an SEO") => A("https://developers.google.com/search/docs/fundamentals/do-i-need-seo", t);
const G_TRANSPARENCY = (t = "Google's transparency rules for agencies") => A("https://support.google.com/adspolicy/answer/16489093?hl=en", t);
const GBP_ROLES = (t = "Google's owner and manager roles") => A("https://support.google.com/business/answer/3403100?hl=en", t);
const GBP_RULES = (t = "Google Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const LSA_START = (t = "Google's Local Services Ads help") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585?hl=en", t);
const IRS_25C = (t = "the IRS page on the credit") => A("https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit", t);
const IRS_30C = (t = "the IRS page on the EV charger credit") => A("https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit", t);
const FTC_COOLING = (t = "FTC's Cooling-Off Rule") => A("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);
const FTC_CANSPAM = (t = "the FTC's CAN-SPAM guide") => A("https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", t);
const FCC_PORT = (t = "the FCC's porting guide") => A("https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers", t);

// Shared closing facts (OWNER-FACTS.md only)
const LEAVE = `No long contract. If you cancel, you can buy your website for a one-time fee (ask us); the CRM and automations stay with us, and we say that up front.`;
const CONNECT = `We connect to <a href="/integrations/jobber">Jobber</a> as an official integration, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to <a href="/integrations/servicetitan">ServiceTitan</a>, Workiz, QuickBooks and others through Zapier or Make. No job software? We import your customer list.`;
const COMPARE = `For named agencies side by side, see <a href="/guides/home-service-marketing-companies-compared">home-service marketing companies compared</a>; for pricing models in general, <a href="/guides/home-service-marketing-agency-cost">what a home-service marketing agency costs</a>; and if you're already stuck, <a href="/guides/how-to-leave-your-marketing-agency">how to leave your marketing agency</a> without losing your accounts.`;

export const guidesGsc9 = [
  // ---------------------------------------------------------------- 1. HVAC
  {
    slug: "hvac-marketing-company",
    path: "/guides/hvac-marketing-company",
    title: "HVAC Marketing Company: How to Choose One and What It Costs",
    description: "How to choose an HVAC marketing company or agency: what a good one does for repair and replacement calls, 2026 price ranges, contract red flags and questions.",
    h1: "How to choose an HVAC marketing company",
    lede: "A good HVAC marketing company gets you two kinds of calls: the no-cool emergency that books today and the replacement shopper who compares for weeks. Published 2026 agency prices for HVAC run from about $1,000 a month for SEO in one market to $12,000 a month for full service, with ad spend on top. Pick the one that reports booked jobs by job type, works around your peak seasons, and leaves your Google profile, ad accounts and phone numbers in your name.",
    eyebrow: "HVAC marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want an honest look at your HVAC marketing before you hire anyone?",
    content: `
<div class="callout"><p><strong>Short version:</strong> hire an HVAC marketing company that (1) makes sure every peak-season call gets answered, (2) treats repair calls and replacement leads as separate goals, (3) connects its reporting to the jobs in your ServiceTitan, Housecall Pro or Jobber, and (4) puts your Google Business Profile, ad accounts, domain and tracking numbers in your name. Ask for setup fees, ad spend and the cancellation terms in writing. If an agency can't tell you its cost per booked replacement, it can't tell you whether it's working.</p></div>

<p>An HVAC marketing company or agency is worth hiring when it brings booked jobs that cost less than they earn. That sounds obvious, but HVAC makes it hard to judge: a $150 service call and a $12,000 system replacement both show up as "a lead," demand swings with the weather, and a lot of your best work comes from maintenance members who were never a new lead at all. The rest of this guide is about choosing a company that measures the right things.</p>

<h2>What should an HVAC marketing company actually do?</h2>
<p>Every agency pitch sounds the same: SEO, ads, social, website. What separates a good HVAC marketing agency is whether its work fits how an HVAC business actually makes money. Look for these five things:</p>
<ul>
<li><strong>Call capture before more traffic.</strong> On the first 100-degree day your phones overflow. An agency that buys more clicks while calls ring out is wasting your money. Ask what happens to a call at 7pm in July. Our <a href="/guides/hvac-csr-phone-script">HVAC CSR phone script</a> shows what a good booking call sounds like.</li>
<li><strong>Repair and replacement treated separately.</strong> Repair searches ("AC not cooling", "furnace repair near me") are won on the Google map, by distance, reviews and answering fast. Replacement and heat pump shoppers read pages, compare quotes and read reviews for honesty. One campaign can't do both well.</li>
<li><strong>A plan for each season.</strong> Ad budgets should rise into the first heat wave and the first cold snap and fall in spring and autumn, when the agency should be doing the slower work: pages, profile updates, past-customer review requests and tune-up campaigns. See our <a href="/guides/hvac-slow-season-marketing">HVAC slow season guide</a>.</li>
<li><strong>Your Google Business Profile done properly.</strong> The searches you see for "google my business for HVAC" are owners trying to get this right: correct primary category, every service listed (AC repair, furnace installation, heat pumps, ductless, maintenance plans), real hours, real photos and steady reviews. A profile that isn't verified can't show at all, which is where many new HVAC shops get stuck.</li>
<li><strong>Reviews from every job, maintenance visits included.</strong> Replacement buyers read reviews looking for signs you won't oversell them. Our <a href="/guides/hvac-review-management">HVAC review management guide</a> covers timing by job type.</li>
</ul>
<p>Our own plan for HVAC companies, with the searches and pages we'd build, is on <a href="/marketing/hvac">HVAC marketing</a>. This guide is about judging any agency, including us.</p>

<h2>How much does an HVAC marketing agency cost?</h2>
<p>These are published 2026 figures for HVAC specifically where we could find them. They come from agencies that sell these services, so treat them as market quotes, not neutral averages. All read November 30, 2026, except where noted.</p>
<table>
<thead><tr><th>Item</th><th>Published range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Full-service HVAC marketing, small to mid-size company</td><td>$2,500 to $12,000 a month</td><td>${WEBFX_HVAC()} (no date shown on page)</td></tr>
<tr><td>HVAC SEO, single market</td><td>$1,000 to $2,500 a month</td><td>${SHERPA_HVAC()}, Jul 26, 2026</td></tr>
<tr><td>HVAC SEO, several towns</td><td>$2,500 to $4,500 a month</td><td>${SHERPA_HVAC()}</td></tr>
<tr><td>HVAC SEO, multi-location or big metro</td><td>$4,500 to $7,500+ a month</td><td>${SHERPA_HVAC()}</td></tr>
<tr><td>One-time setup or audit before SEO starts</td><td>$2,000 at one firm, credited to the first month</td><td>${SHERPA_HVAC()}</td></tr>
<tr><td>Google Ads management fee (home services)</td><td>$500 to $2,500 a month, plus ad spend</td><td>${HOOK()}, read November 2026</td></tr>
<tr><td>Search ad cost per lead, air conditioning</td><td>$127.74 median</td><td>${LOCALIQ()}, Apr 2024 to Mar 2025</td></tr>
<tr><td>Local Services Ads cost per lead, HVAC</td><td>$76.45 (99 Calls) and $60 to $120 (Hook Agency)</td><td>${NINETY9()}; ${HOOK()}</td></tr>
</tbody>
</table>
<p>What this means for you: a single-location shop can get serious SEO and profile work for low four figures a month, and should be wary of a $10,000 retainer unless ad spend is a big part of it. Ask every agency to split its quote into setup fee, monthly management fee, ad spend and tools, so you can compare like with like. Our <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a> shows how many booked jobs a given fee needs to pay for itself.</p>

<h2>Red flags in an HVAC marketing contract</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it hurts an HVAC company</th><th>Ask for instead</th></tr></thead>
<tbody>
<tr><td>Tracking numbers owned by the agency, printed on your trucks, magnets and invoices</td><td>When you leave, those numbers stop ringing. Years of stickers on furnaces point to a dead line.</td><td>Numbers in your name, or a written promise to port them to you. Per ${FCC_PORT()}, you can keep a number when you switch providers if it's yours.</td></tr>
<tr><td>Agency is the owner of your Google Business Profile</td><td>You can lose the listing and its reviews when you part ways</td><td>You as owner, the agency as manager (${GBP_ROLES()})</td></tr>
<tr><td>Ad spend and fee blended into one number</td><td>You can't see what Google charged in July versus October</td><td>Separate lines; ${G_TRANSPARENCY()} require fee disclosure and your account ID on request</td></tr>
<tr><td>Same ad budget every month of the year</td><td>Money burned in April, not enough in the first heat wave</td><td>A seasonal budget plan agreed up front</td></tr>
<tr><td>"Leads" that include existing customers and maintenance members</td><td>Makes the agency look better without new revenue</td><td>New-customer booked jobs, matched to your job software</td></tr>
<tr><td>Ads or pages still promising the federal 25C tax credit</td><td>Per ${IRS_25C()}, it covered improvements made through December 31, 2025. Old promises mean old, unchecked content.</td><td>Current rebates checked for your state and utility</td></tr>
<tr><td>12-month term with auto-renewal and a long notice period</td><td>You keep paying through a bad summer</td><td>Month to month, or a short first term with written exit steps</td></tr>
<tr><td>Guaranteed #1 on Google</td><td>${G_SEO()} says no one can guarantee a #1 ranking</td><td>Named monthly work and how calls are counted</td></tr>
</tbody>
</table>

<h2>Questions to ask on the sales call</h2>
<ol>
<li>How will you report results: calls, booked jobs and revenue by job type (repair, replacement, maintenance), or clicks and impressions?</li>
<li>Can you connect to ServiceTitan, Housecall Pro or Jobber so a lead can be matched to the job and invoice?</li>
<li>What happens to calls when my CSRs are full on a peak day, and after hours?</li>
<li>How does the ad budget change between July, October, January and April?</li>
<li>Who owns the Google Business Profile, Google Ads account, Local Services Ads account, website, domain and call tracking numbers?</li>
<li>What's the setup fee, the minimum term and the notice period? Can I see the contract before the call ends?</li>
<li>How many HVAC companies in my service area do you work with?</li>
<li>Who will actually do the work, and can I talk to them?</li>
<li>Which HVAC clients can I call for a reference?</li>
</ol>
<p>Google suggests asking any SEO to show past work and to say what results to expect, in what timeframe, and how they measure them. An honest agency will answer in writing.</p>

<h2>How to judge results: booked jobs, not impressions</h2>
<p>Impressions, clicks and "map views" tell you people saw your name. They don't pay for anything. Ask for a monthly report with these numbers, and check them against your job software:</p>
<table>
<thead><tr><th>Measure</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Calls answered vs missed</td><td>Missed calls trending toward zero, with text-back on the rest</td></tr>
<tr><td>New-customer booked jobs, by type</td><td>Repairs, replacements and new maintenance members listed separately</td></tr>
<tr><td>Cost per booked job</td><td>Total marketing cost divided by new booked jobs, tracked per channel</td></tr>
<tr><td>Replacement estimates and close rate</td><td>Replacement leads that turn into signed installs</td></tr>
<tr><td>New Google reviews per month</td><td>Steady, every month, not bunched in one week</td></tr>
</tbody>
</table>
<p>A quick sense check: if search ad leads cost around $128 each (the median ${LOCALIQ()} reported for air conditioning) and you book one in three, each booked call costs about $384 in ad spend before the agency's fee. That works for replacements and struggles for small repairs, which is why the split by job type matters. Our <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> runs the numbers for you, and <a href="/guides/how-to-track-lead-sources">how to track lead sources</a> shows how to tag each job.</p>

<h2>When does doing it yourself make sense?</h2>
<p>If you're a one- or two-truck shop, much of the work that matters is free: verify and fill out your Google profile, turn on review requests in your job software, reply to every review, post real job photos, and send one text to past customers before each season. Many HVAC owners do that and add an agency later for ads or pages. Hire help when you'd rather spend those hours in the field, or when you've tried and it falls apart every July. Our guide to <a href="/guides/how-to-get-more-hvac-customers">getting more HVAC customers</a> lists the steps in order.</p>
<p>${COMPARE}</p>

<h2>How we work with HVAC companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses; when you call, you talk to an owner. For HVAC companies we manage your Google Business Profile (you own it, we manage it), ask every customer for a Google review and reply to reviews, text back every missed call, and on higher packages answer calls with AI, build the website and pages, and run campaigns to past customers. We sell {{PRICE:plans}}. ${LEAVE} ${CONNECT}</p>
<p>Real results, not projections: Cooling Comfort, an HVAC company in Inglewood, CA, had a profile stuck unverified for months and was <a href="/results/cooling-comfort">verified 3 days after one free call</a>. It then got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from fewer than 100 past customers. If your profile isn't verified yet: get verified for free in under 3 days. Call (332) 333-1008 and we'll walk you through it on a free call. Google makes the final decision.</p>
<p>See <a href="/marketing/hvac">HVAC marketing</a>, start with a <a href="/free-google-maps-audit">free Google Maps audit</a>, or compare packages on <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How much does an HVAC marketing company cost?", "Published 2026 figures run from about $1,000 to $2,500 a month for HVAC SEO in a single market up to $2,500 to $12,000 a month for full-service HVAC marketing, with ad spend paid separately. Some firms also charge a one-time setup or audit fee. Get every quote split into setup, monthly fee, ad spend and tools."],
      ["What should an HVAC marketing agency do?", "Make sure peak-season calls get answered, manage your Google Business Profile and reviews, treat repair calls and replacement leads as separate goals, shift ad budgets with the seasons, and report booked jobs from your job software, not just clicks."],
      ["Who should own my Google Business Profile and ad accounts?", "You should. Keep the owner role on your Google Business Profile and give the agency manager access. Keep the Google Ads account, domain and call tracking numbers in your name, or get a written promise to transfer them if you leave."],
      ["How do I know if my HVAC marketing is working?", "Track new-customer booked jobs by type (repair, replacement, maintenance), cost per booked job per channel, missed calls and new Google reviews each month. Impressions and clicks alone don't tell you if marketing pays."],
      ["Should I sign a 12-month contract with an HVAC marketing agency?", "Only if you keep your accounts and can leave for cause. A long term with auto-renewal means you keep paying through a bad season. Month-to-month terms make the agency earn your business every month."],
      ["Can I do HVAC marketing myself?", "Yes, the basics: verify and complete your Google profile, send a review request after every job, reply to reviews, post job photos and text past customers before each season. Many owners hire help later for ads, pages or answering calls."],
    ],
  },

  // ---------------------------------------------------------------- 2. ROOFING
  {
    slug: "roofing-marketing-company",
    path: "/guides/roofing-marketing-company",
    title: "Roofing Marketing Company: Picking the Best Agency (2026)",
    description: "How to pick the best roofing marketing agency: five agency types compared, 2026 prices, storm plans, contract terms, red flags and questions to ask.",
    h1: "How to choose the best roofing marketing company or agency",
    lede: "A good roofing marketing company brings you inspections that turn into signed roofs, not just form fills, and judges itself by cost per signed job over months, not weeks. Published 2026 roofing SEO prices mostly run $1,500 to $4,000 a month, more in big metros, with ad spend on top. Before you sign, make sure your Google profile, ad accounts and phone numbers stay yours, and that nothing in its storm marketing breaks insurance or door-to-door sales rules.",
    eyebrow: "Roofing marketing", readMinutes: 13, article: { date: DATE, updated: "2026-12-01" },
    ctaTitle: "Want a straight answer on what your roofing marketing needs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> choose a roofing marketing company that understands which kind of roofer you are (retail replacement, storm and insurance work, repairs, commercial), measures inspections, signed contracts and cost per signed roof, has a plan for the weeks after a hailstorm, including how calls get answered, and keeps your Google Business Profile, ad accounts and tracking numbers in your name. Walk away from any agency that promises "free roofs", offers to work a deductible into the bid, or guarantees rankings.</p><p>There is no single best marketing agency for roofers. The best one for you is the type that matches your stage: a roofing-only agency if you want a big ad program run for you, a done-for-you system if your problem is answering, follow-up and reviews, and lead sellers only as a measured top-up.</p></div>

<p>Roofing is the trade where a bad agency costs the most and a good one pays back fastest. One signed replacement can cover months of fees, so roofing agencies charge more than most. But roofing also has long sales cycles, insurance delays and storm spikes that make it easy for an agency to look busy while bringing you tire-kickers. Here's how to tell them apart.</p>

<h2>What should a roofing marketing company actually do?</h2>
<p>First, it should ask how you sell. Roofing companies grow in very different ways, and a roofing marketing agency that pitches the same package to all of them isn't listening:</p>
<table>
<thead><tr><th>Type of roofer</th><th>Where jobs come from</th><th>What marketing should focus on</th></tr></thead>
<tbody>
<tr><td>Retail replacement</td><td>Google, referrals, yard signs, repeat neighborhoods</td><td>Google profile, reviews that name the roof type, project photos by town, replacement and material pages</td></tr>
<tr><td>Storm and insurance work</td><td>Door-knocking after hail or wind, inbound calls after a storm</td><td>Fast local visibility after an event, answering the spike in calls, proof you're local and will still be there next year</td></tr>
<tr><td>Repairs and leaks</td><td>Urgent "roof leak repair near me" searches</td><td>The Google map, answering every call, Local Services Ads</td></tr>
<tr><td>Commercial</td><td>Property managers, facility owners, general contractors</td><td>Reputation, case studies and relationships; less from the map</td></tr>
</tbody>
</table>
<p>Then it should cover the work that wins roofing jobs on Google. The searches for "Google management for roofers" and "Google management for roofing companies" are owners asking exactly this: who sets up the profile, adds project photos by town, lists every service (replacement, repair, metal, flat roofs, gutters, inspections), keeps the service area honest and asks for a review after every final walkthrough. A roofer with 40 recent, specific reviews looks safer than an out-of-town crew with five. See <a href="/marketing/roofing/google-business-profile">Google Business Profile management for roofers</a> and our <a href="/guides/roofing-review-management">roofing review management guide</a>.</p>
<p>Our own roofing plan (searches, pages, storm content) is on <a href="/marketing/roofing">roofing marketing</a>. This page is about choosing any agency.</p>

<h2>Roofing marketing agency types compared: which is best for you?</h2>
<p>When owners search for the "best roofing marketing agency", they usually get a list of names. A list doesn't help much, because five very different kinds of company all call themselves a roofing marketing agency. Pick the type first, then compare names inside it.</p>
<table>
<thead><tr><th>Type</th><th>What you usually get</th><th>Who it fits</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Roofing-only agency</td><td>Google Ads, Local Services Ads, SEO and websites built only for roofers, often with storm playbooks and roofing CRM know-how</td><td>Roofers with a real monthly ad budget who want a big paid program run by people who know insurance and retail roofing</td><td>The same templates sold to several roofers in your metro, long minimum terms, high retainers before ad spend</td></tr>
<tr><td>General local SEO shop</td><td>Google profile, citations, service pages, sometimes ads, for many kinds of local business</td><td>Retail and repair roofers on a smaller budget who mainly need the map and a decent site</td><td>Pages that don't understand roof types or storm seasons, reports full of rankings instead of signed jobs</td></tr>
<tr><td>Lead generation company</td><td>Leads sold per lead or per appointment, often shared with other roofers</td><td>Roofers with spare sales capacity who answer in minutes and want volume now</td><td>Shared leads sold as exclusive, no history you keep when you stop paying. See <a href="/guides/roofing-lead-generation-companies">roofing lead generation companies</a></td></tr>
<tr><td>Done-for-you system (what we are)</td><td>Google profile, reviews, missed-call text-back, AI answering, CRM follow-up and campaigns set up and run for you; ads only on a top package</td><td>Roofers who get calls but lose them to voicemail, slow follow-up and thin reviews</td><td>It won't replace your production software, and it's not a large ad-buying team. Check what's included at each package</td></tr>
<tr><td>In-house marketer</td><td>One person on your payroll who runs posts, reviews, the site and maybe ads, with tools you pay for</td><td>Larger roofers with steady volume who want someone in the office every day</td><td>One person rarely covers ads, SEO, design and tracking well; you pay salary, tools and ad spend</td></tr>
</tbody>
</table>
<p>Many roofers end up with a mix: a done-for-you system for the Google profile, reviews and answering, plus a specialist or in-house person for ads once the basics convert. Whatever you pick, the order matters: fix answering and follow-up before you pay for more traffic, or you buy leads you can't catch. Budget math by stage is in <a href="/guides/roofing-marketing-budget">how much a roofing company should spend on marketing</a>, and channel-by-channel ad guides are in <a href="/guides/google-ads-for-roofers">Google Ads for roofers</a>, <a href="/guides/google-local-services-ads-for-roofers">Local Services Ads for roofers</a> and <a href="/guides/facebook-ads-for-roofers">Facebook ads for roofers</a>.</p>
<h3>Roofing-only or generalist?</h3>
<p>A roofing-only agency knows the vocabulary (retail vs insurance, tear-off vs overlay, adjuster meetings) and has seen storm seasons before. That's worth paying for when you run serious ad budgets. The risk is exclusivity: ask whether it works with other roofers in your towns, and get the answer in writing. A generalist can do fine work on your Google profile and site if you hand it the roofing knowledge, and it's usually cheaper. Judge both on the same thing: cost per signed roof over a rolling 90 days.</p>

<h2>Door-knocking vs inbound: where an agency fits</h2>
<p>Many storm roofers built their business on canvassing, and it still works after a hail event. An agency doesn't replace a canvassing team; it makes what the team does stick. When a homeowner gets a knock, they look you up before they sign. If they find a thin Google profile with no reviews, the door-knock was wasted. A good roofing marketing company makes sure that search finds a verified profile, local project photos and reviews from their street.</p>
<p>If your team sells at the door, the paperwork matters too. Under the ${FTC_COOLING()}, sales of $25 or more made at the buyer's home generally come with a three-business-day right to cancel, and the seller must give notice of it and cancellation forms (there's an exception for sales needed to meet an emergency). An agency writing your canvassing scripts or landing pages should know this, and your state may add its own rules.</p>
<p>Inbound (Google, Local Services Ads, referrals) is slower to build but steadier. Calls come to you alone, rather than to several roofers at once, which is the problem with shared leads. See <a href="/guides/exclusive-vs-shared-leads">exclusive vs shared leads</a>.</p>

<h2>How much does a roofing marketing company cost?</h2>
<p>Published 2026 figures for roofing, all read November 30, 2026. They come from firms that sell these services, so treat them as market quotes.</p>
<table>
<thead><tr><th>Item</th><th>Published range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Roofing SEO, most roofing companies</td><td>About $1,500 to $4,000 a month</td><td>${SHERPA_ROOF()}, Jul 25, 2026</td></tr>
<tr><td>Roofing SEO, single city</td><td>$750 to $1,500 a month</td><td>Softtrix 2026 tiers, cited by ${SHERPA_ROOF()}</td></tr>
<tr><td>Roofing SEO, big competitive metros</td><td>$3,500 to $7,500 a month</td><td>Softtrix, cited by ${SHERPA_ROOF()}</td></tr>
<tr><td>One large agency's roofing prices</td><td>SEO from $2,900 a month; paid search from $750 a month</td><td>${WEBFX_ROOF()}, as listed Nov 2026</td></tr>
<tr><td>Google Ads management fee (home services)</td><td>$500 to $2,500 a month, plus ad spend</td><td>${HOOK()}, read November 2026</td></tr>
<tr><td>Search ad cost per lead, roofing and gutters</td><td>$228.15 median</td><td>${LOCALIQ()}, Apr 2024 to Mar 2025</td></tr>
<tr><td>Local Services Ads cost per lead, roofing</td><td>$65.80 (99 Calls) and $80 to $160 (Hook Agency)</td><td>${NINETY9()}; ${HOOK()}</td></tr>
</tbody>
</table>
<p>Roofing search clicks are among the most expensive in home services, which is why many roofers lean on the Google map, reviews and Local Services Ads before paying for broad search ads. More on LSA in <a href="/guides/local-services-ads-for-contractors">Local Services Ads for contractors</a>.</p>

<h2>Red flags when hiring a roofing marketing agency</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it matters for a roofer</th></tr></thead>
<tbody>
<tr><td>Ads promising a "free roof" or to cover your deductible</td><td>Many states restrict roofers from offering to waive or cover an insurance deductible, so check your state's rules before any ad promises it. Your name is on the ad, not the agency's.</td></tr>
<tr><td>Promises about insurance claim outcomes</td><td>You can explain how claims usually work; promising approval invites trouble and angry reviews</td></tr>
<tr><td>"Exclusive" leads that are really shared</td><td>You pay to race several roofers to the same homeowner</td></tr>
<tr><td>Agency owns your Google profile, website or ad accounts</td><td>Years of project photos and reviews can walk out the door. Keep the owner role (${GBP_ROLES()})</td></tr>
<tr><td>Tracking numbers on yard signs and trucks owned by the agency</td><td>Signs stay up for years; the number must stay yours</td></tr>
<tr><td>Copy-paste town pages for 40 cities</td><td>Thin pages that only swap the town name can hurt more than help</td></tr>
<tr><td>Judging results after 30 days</td><td>Roofing has inspections, insurance adjusters and scheduling in between; a 30-day view hides real results and real failures</td></tr>
<tr><td>Guaranteed first place on Google</td><td>${G_SEO()} says to find someone else if they guarantee it</td></tr>
</tbody>
</table>

<h2>What about an answering service for roofers?</h2>
<p>After a storm, roofing calls can jump from a few a day to dozens, while your crew is on roofs and your estimator is driving. Many of those callers try the next roofer if nobody answers. Before you pay an agency for more traffic, ask how calls will be answered, especially in the week after hail. Options range from text-back on missed calls to an AI receptionist that takes the address, roof problem and insurance status. Compare them in <a href="/guides/answering-service-for-contractors">answering services for contractors</a> and <a href="/guides/roofing-answering-service-cost">roofing answering service cost</a>. For the marketing side of storm weeks done ethically, see <a href="/guides/storm-damage-roofing-marketing">storm damage roofing marketing</a>.</p>

<h2>Questions to ask on the sales call</h2>
<ol>
<li>What kind of roofers do you work with: retail, storm, commercial? How would my plan differ?</li>
<li>What do you report: inspections booked, estimates, signed contracts and cost per signed roof?</li>
<li>Can you connect to my roofing CRM (for example AccuLynx or JobNimbus) or Jobber, so leads match signed jobs?</li>
<li>What do you do in the first 72 hours after a hailstorm in my area?</li>
<li>Who owns my Google Business Profile, ad accounts, website, domain and tracking numbers?</li>
<li>What's the setup fee, minimum term and notice period?</li>
<li>Do you work with other roofers in my towns?</li>
<li>How do you get reviews on jobs that close weeks after the first visit?</li>
<li>Will I see the exact amount Google charged, separate from your fee? (${G_TRANSPARENCY()} require agencies to disclose fees on top of ad costs and to give you your account IDs when you ask.)</li>
<li>Can you show me a roofing client's report, with names hidden, that shows signed jobs and not just leads?</li>
</ol>

<h2>Contract terms to get in writing</h2>
<p>Plenty of bad agency experiences turn out to be contract problems, not marketing problems. Before you sign, get these in writing:</p>
<table>
<thead><tr><th>Term</th><th>What good looks like</th><th>What to push back on</th></tr></thead>
<tbody>
<tr><td>Length and notice</td><td>Month to month, or a short first term with 30 days' notice after</td><td>12 months or more with auto-renewal and a 60 to 90 day notice window</td></tr>
<tr><td>Setup fee</td><td>A clear list of what the fee builds and when it's done</td><td>A big fee with no list, or a fee that buys pages you can't keep</td></tr>
<tr><td>Ad spend</td><td>Paid to Google or Meta from your own card, or shown at the exact amount charged</td><td>Spend bundled into one number with the fee, so you can't see the markup</td></tr>
<tr><td>Accounts</td><td>Google Business Profile, Google Ads, Meta ad account, domain and call tracking numbers owned by you, with the agency as a manager</td><td>Accounts created under the agency's login "for convenience"</td></tr>
<tr><td>Exclusivity</td><td>A written promise not to run the same services for a competing roofer in your core towns, if that matters to you</td><td>A verbal promise only</td></tr>
<tr><td>Leaving</td><td>Exports of your contacts, reports and creative, and a clear handover of anything you paid to build</td><td>Website, phone numbers or reviews held back until you pay a release fee you didn't know about</td></tr>
</tbody>
</table>
<p>If you're already in a contract like the bad column, our guide on <a href="/guides/how-to-leave-your-marketing-agency">how to leave your marketing agency</a> walks through getting your accounts back.</p>

<h2>How to judge a roofing agency's results</h2>
<p>Roofing has a long gap between the first call and the money. Look at a rolling 90 days, not one month, and track:</p>
<ul>
<li><strong>Inspections booked</strong> from new customers, by source.</li>
<li><strong>Estimates sent and signed contracts</strong>, with retail and insurance jobs separated.</li>
<li><strong>Cost per signed roof:</strong> total marketing cost (fees plus ad spend) divided by signed jobs.</li>
<li><strong>Missed calls</strong>, especially in storm weeks.</li>
<li><strong>New Google reviews</strong> each month, asked after the final walkthrough.</li>
</ul>
<p>Impressions and website visits are not on this list. If search ad leads cost about $228 each (LocaliQ's roofing median) and one in four becomes a signed roof, ad spend alone is about $900 per signed roof before fees. On a replacement that can work; on small repairs it often doesn't. Run your own numbers with the <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a>.</p>

<h2>When does DIY roofing marketing make sense?</h2>
<p>If most of your work comes from referrals and canvassing, the highest-value marketing is free and takes an hour or two a week: a verified, complete Google profile, a review request after every final walkthrough, project photos by town and replies to every review. Our guide to <a href="/guides/how-to-get-more-roofing-customers">getting more roofing customers</a> lists them. Bring in a company when you want inbound work to grow beyond referrals, or when storm weeks keep swamping you.</p>
<p>${COMPARE}</p>

<h2>How we work with roofers</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. For roofers we manage your Google Business Profile (you own it, we manage it), ask every customer for a Google review after the job and reply to reviews, text back missed calls, and on higher packages answer calls with AI, build the website and project pages, and run campaigns to past customers. We sell {{PRICE:plans}}; Google Ads and Local Services Ads are {{PRICE:ads}}. ${LEAVE}</p>
<p>Real result: Presidential Roofing in Utah went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. See <a href="/marketing/roofing">roofing marketing</a>, get a <a href="/free-google-maps-audit">free Google Maps audit</a> for the towns you serve, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How much does a roofing marketing company cost?", "Published 2026 figures put roofing SEO at about $1,500 to $4,000 a month for most roofers, $750 to $1,500 in a single small market and $3,500 to $7,500 in big competitive metros. Ad management fees and ad spend come on top. Ask for setup fees and terms in writing."],
      ["What should a roofing marketing agency do?", "Manage your Google Business Profile with project photos by town, get reviews after every final walkthrough, build replacement and material pages, prepare for storm weeks, make sure calls get answered, and report inspections, signed contracts and cost per signed roof."],
      ["What does Google management for roofers include?", "Verifying the profile, the right primary category, every roofing service listed, an honest service area, regular project photos and posts, review requests after each job and replies to every review. You should stay the owner and give the agency manager access."],
      ["Is door-knocking or inbound marketing better for roofers?", "They work together. Canvassing finds homeowners after a storm; your Google profile and reviews are what they check before signing. Inbound calls from Google and referrals are slower to build but come to you alone."],
      ["Do roofers need an answering service?", "Many do, especially after storms, when calls spike while crews are on roofs. Missed-call text-back or an AI receptionist that takes the address, problem and insurance status keeps those callers from trying the next roofer."],
      ["How long before roofing marketing shows results?", "Answering calls and reviews show results within weeks. Rankings and pages take longer, and roofing's long sales cycle means you should judge an agency on a rolling 90 days of inspections and signed jobs, not one month."],
      ["What is the best marketing agency for roofers?", "It depends on your stage. A roofing-only agency suits roofers running big ad budgets; a general local SEO shop suits smaller retail and repair roofers; a done-for-you system suits roofers losing calls, follow-up and reviews. Compare every option on cost per signed roof over 90 days, contract terms and who owns the accounts."],
      ["Should I hire a roofing-only marketing agency?", "If you run a large paid program and want people who already know insurance and retail roofing, it can be worth the higher price. Ask in writing whether it works with competing roofers in your towns, and make sure your ad accounts and Google profile stay in your name."],
    ],
  },

  // ---------------------------------------------------------------- 3. PLUMBING
  {
    slug: "plumbing-marketing-company",
    path: "/guides/plumbing-marketing-company",
    title: "Plumbing Marketing Company: How to Pick One That Gets Calls",
    description: "How to choose a plumbing marketing company: emergency vs drain, sewer and water heater calls, Google profile and LSA, 2026 prices, red flags and what to ask.",
    h1: "How to choose a plumbing marketing company",
    lede: "A good plumbing marketing company increases booked calls, not traffic: it gets your Google Business Profile and Local Services Ads in front of emergency searches, makes sure every call is answered, and wins the bigger drain, sewer and water heater jobs with pages and reviews. Published 2026 prices for plumber SEO mostly run $1,000 to $3,000 a month, with ads on top. Keep your profile, ad accounts and phone numbers in your name.",
    eyebrow: "Plumbing marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want to know where your plumbing calls are leaking?",
    content: `
<div class="callout"><p><strong>Short version:</strong> hire a plumbing marketing company that fixes call answering first, manages your Google Business Profile for every type of plumbing job, knows Local Services Ads (and Google's 2026 move of LSA into Google Ads), separates emergency calls from planned jobs like water heaters and repipes in its reporting, and puts the profile, ad accounts, domain and tracking numbers in your name. If it reports "impressions" instead of booked jobs and average ticket, keep looking.</p></div>

<p>Plumbing marketing lives and dies on the phone. A homeowner with water on the floor calls the first plumber on the Google map with decent reviews. If you don't pick up, they call the next one within minutes. That makes plumbing different from roofing or remodeling: the best plumbing marketing agency is often the one that makes sure you answer and show up in the right place, not the one with the slickest ads.</p>

<h2>What should a plumbing marketing company actually do?</h2>
<p>Plumbing work splits into two kinds of jobs, and a good agency handles them differently:</p>
<table>
<thead><tr><th></th><th>Emergency and urgent work</th><th>Planned and higher-ticket work</th></tr></thead>
<tbody>
<tr><td>Examples</td><td>Burst pipe, clogged main line, no hot water, toilet overflowing, leak under the sink</td><td>Water heater replacement, tankless install, repipe, sewer line replacement, remodel plumbing</td></tr>
<tr><td>How customers choose</td><td>Closest, open now, good reviews, answers the phone</td><td>Explains the options and price factors, looks trustworthy, gets back fast with a quote</td></tr>
<tr><td>Where it's won</td><td>Google map, Local Services Ads, answering every call</td><td>Service pages, reviews that name the job, follow-up on estimates</td></tr>
<tr><td>What to measure</td><td>Calls answered, booked calls, cost per booked call</td><td>Estimates sent, close rate, average ticket</td></tr>
</tbody>
</table>
<p>Drain and sewer work sits between the two: it often starts as an emergency clog and turns into a camera inspection and a bigger repair. An agency that knows plumbing will track that path, because a $200 drain call that becomes a sewer line job is worth far more than it looks on the first invoice.</p>
<p>Our plan for plumbing companies, with the searches and pages we'd build, is on <a href="/marketing/plumbing">plumbing marketing</a>. Here's how to judge anyone you're thinking of hiring.</p>

<h2>Google Business Profile for plumbers: what management should include</h2>
<p>"Google business profile for plumbers" is one of the most common searches we see from plumbing owners. The profile is where most emergency calls start, so it's the first thing to check in any agency's plan:</p>
<ul>
<li><strong>The right primary category</strong> (Plumber), with extra categories only for work you really do.</li>
<li><strong>Every service listed</strong> with a short description: drain cleaning, water heater repair and replacement, sewer line repair, leak detection, repiping, garbage disposals, sump pumps.</li>
<li><strong>Honest hours.</strong> Mark 24-hour service only if someone really answers at 2am. Showing it and not answering turns into one-star reviews quickly.</li>
<li><strong>Your real business name only.</strong> "Joe's Plumbing 24/7 Emergency Drain Cleaning [City]" breaks ${GBP_RULES()} and is a common reason plumbing profiles get suspended. See <a href="/guides/google-business-profile-suspended-plumber">what to do if a plumber's profile is suspended</a>.</li>
<li><strong>Steady reviews</strong> asked after every job, with replies. See <a href="/guides/plumbing-review-management">plumbing review management</a>.</li>
</ul>
<p>We set this up for plumbers as <a href="/marketing/plumbing/google-business-profile">Google Business Profile management for plumbing companies</a>.</p>

<h2>How do you increase calls for plumbing and drain services?</h2>
<p>When owners ask how to increase calls for plumbing and drain services, or how to improve a plumber's online visibility, the honest answer comes in this order:</p>
<ol>
<li><strong>Answer the calls you already get.</strong> Most shops miss more calls than they think, on busy mornings and after hours. Our <a href="/tools/missed-call-calculator">missed call calculator</a> puts a dollar figure on it. Text-back or an AI receptionist catches the rest.</li>
<li><strong>Fix the Google profile</strong> as above, so you show for drain, sewer and water heater searches, not only "plumber".</li>
<li><strong>Get reviews every week</strong>, not in bursts.</li>
<li><strong>Give each big job its own page</strong> on your website. Our checklist of <a href="/guides/best-plumbing-websites">what the best plumbing websites have</a> shows how to separate emergency calls from planned estimates.</li>
<li><strong>Then add paid ads.</strong> Local Services Ads are listed among Google's US categories for plumbers (${LSA_START()}), and Google is moving LSA into Google Ads as Performance Max campaigns with pay-per-lead goals, with plumbing in the first group (${LSA_MIGRATION()}). Ask any agency how it's handling that move.</li>
</ol>

<h2>How much does a plumbing marketing company cost?</h2>
<p>Published 2026 figures, read November 30, 2026. They come from firms selling these services, so treat them as market quotes.</p>
<table>
<thead><tr><th>Item</th><th>Published range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Plumber SEO, most plumbing companies</td><td>About $1,000 to $3,000 a month</td><td>${SHERPA_PLUMB()}, Jul 26, 2026</td></tr>
<tr><td>Plumber SEO, boutique agencies</td><td>About $1,500 to $5,000 a month</td><td>GeekPowered Studios, cited by ${SHERPA_PLUMB()}</td></tr>
<tr><td>Full-service home-service retainer</td><td>$2,500 to $10,000 a month</td><td>${HOOK()}, read November 2026</td></tr>
<tr><td>Google Ads management fee</td><td>$500 to $2,500 a month, plus ad spend</td><td>${HOOK()}</td></tr>
<tr><td>Search ad cost per lead, plumbing</td><td>$129.02 median</td><td>${LOCALIQ()}, Apr 2024 to Mar 2025</td></tr>
<tr><td>Local Services Ads cost per lead, plumbing</td><td>$56.90 (99 Calls) and $70 to $130 (Hook Agency)</td><td>${NINETY9()}; ${HOOK()}</td></tr>
</tbody>
</table>
<p>The same Search Sherpa page warns against "$199 a month" packages that promise top rankings. Cheap isn't the problem; promises are. More on LSA pricing in <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>.</p>

<h2>Red flags in a plumbing marketing contract</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it matters for a plumber</th></tr></thead>
<tbody>
<tr><td>Agency owns your Local Services Ads or Google Ads account</td><td>Your reviews, history and settings stay with them when you leave</td></tr>
<tr><td>Tracking numbers on vans, stickers and water heaters owned by the agency</td><td>The sticker on every water heater you installed points at their line. Keep numbers yours; ${FCC_PORT()} explains porting.</td></tr>
<tr><td>Counting every ring as a "lead"</td><td>Spam, sales calls and existing customers inflate the numbers</td></tr>
<tr><td>Ads running 24/7 when nobody answers at night</td><td>You pay for 2am calls that go to voicemail</td></tr>
<tr><td>Keyword-stuffed business name on your profile</td><td>Breaks Google's rules and risks suspension in your busiest week</td></tr>
<tr><td>Ad spend and fee lumped together</td><td>${G_TRANSPARENCY()} require fees disclosed separately and your account ID on request</td></tr>
<tr><td>Agency is owner of your Google profile</td><td>Keep owner; give them manager (${GBP_ROLES()})</td></tr>
<tr><td>Long term with auto-renewal</td><td>You pay for a year even if calls don't come</td></tr>
</tbody>
</table>

<h2>Questions to ask on the sales call</h2>
<ol>
<li>How do you separate emergency calls from planned jobs in your reports?</li>
<li>Can you connect to ServiceTitan, Housecall Pro or Jobber so I see booked jobs and average ticket by source?</li>
<li>What happens to calls after hours and when my dispatcher is on another line?</li>
<li>How are you handling the Local Services Ads move into Google Ads?</li>
<li>Do you filter spam and existing-customer calls out of the lead count?</li>
<li>Who owns the profile, ad accounts, website, domain and tracking numbers?</li>
<li>What's the setup fee, minimum term and notice period?</li>
<li>How many plumbers in my area do you work with?</li>
</ol>

<h2>How to judge results: booked jobs and average ticket</h2>
<p>Ask for a monthly report you can check against your job software: calls received, calls answered, booked jobs from new customers, average ticket by job type (drain, water heater, sewer, repipe), cost per booked job per channel, and new Google reviews. If search ad leads cost about $129 (LocaliQ's plumbing median) and you book half of them, each booked call costs about $258 in ad spend. On a water heater replacement that's fine; on a $150 clog it isn't, which is why the job-type split matters. The <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> does this math with your numbers.</p>

<h2>When does DIY plumbing marketing make sense?</h2>
<p>A one- or two-van plumber can do the high-value basics: complete the Google profile, ask every customer for a review, reply to reviews, post job photos and turn on missed-call text-back. Our guide to <a href="/guides/how-to-get-more-plumbing-customers">getting more plumbing customers</a> lists the steps. Bring in a plumbing marketing company when calls are slipping through, when you want the bigger jobs and need pages and ads to win them, or when the work keeps getting pushed to "next week".</p>
<p>${COMPARE}</p>

<h2>How we work with plumbers</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses; you talk to an owner, not a sales team. For plumbers we manage your Google Business Profile (you own it, we manage it), ask every customer for a Google review and reply to reviews, text back every missed call, and on higher packages answer calls with an AI receptionist (150 minutes included on Growth and Complete), build the website and service pages, and run campaigns to past customers. We sell {{PRICE:plans}}. ${LEAVE} ${CONNECT}</p>
<p>We don't have a plumbing case study to show yet, so we won't invent one. Our real results so far: Cooling Comfort (HVAC) got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> and Presidential Roofing went from <a href="/results/presidential-roofing">27 to 43 reviews in 20 days</a>. See <a href="/marketing/plumbing">plumbing marketing</a>, try the <a href="/free-google-maps-audit">free Google Maps audit</a>, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How much does a plumbing marketing company cost?", "Published 2026 figures put plumber SEO at about $1,000 to $3,000 a month for most plumbing companies and $1,500 to $5,000 at boutique agencies. Full-service retainers run higher, and ad management fees and ad spend come on top."],
      ["What should a Google Business Profile for plumbers include?", "The Plumber category, every service you offer with a description (drain cleaning, water heaters, sewer lines, leak detection, repiping), honest hours, your real business name with no added keywords, real photos and steady reviews with replies."],
      ["How can I increase calls for my plumbing and drain business?", "Answer every call first (text-back or an AI receptionist for the ones you miss), complete your Google profile for each type of job, get reviews every week, give big jobs their own website pages, then add Local Services Ads or Google Ads."],
      ["Are Local Services Ads worth it for plumbers?", "Often, for urgent work. You pay per lead, and reviews and responsiveness affect where you show. Google is moving Local Services Ads into Google Ads as Performance Max campaigns in 2026, so ask any agency how it handles the change."],
      ["What are red flags when hiring a plumbing marketing agency?", "The agency owning your ad accounts, Google profile or tracking numbers, counting spam calls as leads, ads running at night when nobody answers, keyword-stuffed business names, blended ad spend and fees, and long auto-renewing contracts."],
      ["How do I judge a plumbing marketing company's results?", "Look at booked jobs from new customers, average ticket by job type, cost per booked job per channel, missed calls and new reviews, checked against your job software. Impressions and clicks don't tell you if it pays."],
    ],
  },

  // ---------------------------------------------------------------- 4. ELECTRICIAN
  {
    slug: "electrician-marketing-company",
    path: "/guides/electrician-marketing-company",
    title: "Electrician Marketing Company: How to Pick the Right Agency",
    description: "How to choose an electrician marketing company: panel, EV charger and generator leads, Google profile management, email, 2026 prices and contract red flags.",
    h1: "How to choose an electrician marketing company",
    lede: "A good electrician marketing company brings the jobs you want most, usually panel upgrades, EV chargers, generators and steady service calls, through a well-run Google Business Profile, reviews that mention the work and answering every call. One 2026 guide puts most established electrical contractors at $1,500 to $4,500 a month for a marketing retainer, with ads and the website extra. Keep your profile, ad accounts and numbers in your name.",
    eyebrow: "Electrician marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want to see what's holding your electrical calls back?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pick an electrician marketing company that asks which jobs you want more of (service calls, panel upgrades, EV chargers, generators, commercial), manages your Google Business Profile so it shows for each of them, gets reviews that mention the job, answers evening and weekend calls, and reports booked jobs by type. Keep owner access to your profile and ad accounts, avoid long auto-renewing contracts, and be wary of campaigns still built around tax credits that have ended.</p></div>

<p>Electrical work has a wider spread of job values than most trades. A tripped breaker might be a short visit; a 200-amp panel upgrade or a standby generator is many times that. Most residential customers can't judge the work itself, so they judge you: license, reviews, how fast you answer. The right electrician marketing agency builds on that, and points its effort at the jobs that grow your business rather than more of the jobs that keep you busy.</p>

<h2>What should an electrician marketing company actually do?</h2>
<p>Start with your job mix. A good agency asks before it pitches:</p>
<table>
<thead><tr><th>Job type</th><th>How customers find you</th><th>What marketing should do</th></tr></thead>
<tbody>
<tr><td>Service calls (outlets, breakers, troubleshooting)</td><td>"Electrician near me" on the Google map, often evenings and weekends</td><td>Strong Google profile, reviews, answering every call</td></tr>
<tr><td>Panel and service upgrades</td><td>Searches, plus referrals from realtors, inspectors and HVAC or solar installers</td><td>A page that explains permits, timing and price factors; reviews that mention the upgrade</td></tr>
<tr><td>EV charger installation</td><td>Searches after buying an EV</td><td>A dedicated page, clear answers on panel capacity and permits</td></tr>
<tr><td>Generators and surge protection</td><td>Searches after outages and before storm season</td><td>Seasonal campaigns to past customers and a page for each</td></tr>
<tr><td>Commercial and new construction</td><td>Bids, general contractors, property managers</td><td>Reputation, a solid website and relationships; less from the map</td></tr>
</tbody>
</table>
<p>If most of your revenue is commercial bid work, a typical home-service marketing package won't move much. If you want more residential service and upgrade work, the Google profile, reviews and job pages matter most. Our own plan for electricians is on <a href="/marketing/electricians">electrician marketing</a>; this guide is about judging any agency.</p>

<h2>Google Business Profile for electricians: what good management looks like</h2>
<p>Searches like "Google Business Profile for electricians" and "electrician Google Business Profile management" are owners trying to work out what the profile needs and who should run it. Whoever manages yours should:</p>
<ul>
<li>Set the primary category to Electrician and add others only for work you really do.</li>
<li>List each service separately (panel upgrades, EV charger installation, generator installation, lighting, rewiring, troubleshooting) with a short description.</li>
<li>Keep the business name your real name only. Adding services or towns breaks ${GBP_RULES()}; see <a href="/guides/google-business-profile-suspended-electrician">what to do if an electrician's profile is suspended</a>.</li>
<li>Set a service area that matches where you really work, with real hours.</li>
<li>Add photos of your own work every month: clean panels, chargers, generator pads.</li>
<li>Ask every customer for a review and reply to each one. Our <a href="/guides/electrician-review-management">electrician review management guide</a> covers wording and timing.</li>
<li>Keep you as the owner and themselves as manager (${GBP_ROLES()}).</li>
</ul>
<p>We do this as <a href="/marketing/electricians/google-business-profile">Google Business Profile management for electricians</a>.</p>

<h2>How much does an electrician marketing company cost?</h2>
<p>Published 2026 figures, read November 30, 2026. They come from firms selling these services, so treat them as market quotes.</p>
<table>
<thead><tr><th>Item</th><th>Published range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Monthly retainer, most established electrical contractors</td><td>$1,500 to $4,500 a month</td><td>${BIZIQ()}, updated Jul 24, 2026</td></tr>
<tr><td>By size: solo or startup / single truck / multi-truck</td><td>$500 to $1,000 / $1,000 to $2,500 / $2,500 to $5,000+ a month</td><td>${BIZIQ()}</td></tr>
<tr><td>Active local SEO retainer</td><td>$1,200 to $3,000 a month</td><td>${BIZIQ()}</td></tr>
<tr><td>Ads management fee</td><td>$500 to $1,500 a month flat, or 15% to 20% of ad spend</td><td>${BIZIQ()}</td></tr>
<tr><td>Website build (upfront)</td><td>$3,000 to $8,000</td><td>${BIZIQ()}</td></tr>
<tr><td>Search ad cost per lead, electricians</td><td>$93.69 median</td><td>${LOCALIQ()}, Apr 2024 to Mar 2025</td></tr>
<tr><td>Local Services Ads cost per lead, electrical</td><td>$35.70 (99 Calls) and $50 to $100 (Hook Agency)</td><td>${NINETY9()}; ${HOOK()}</td></tr>
</tbody>
</table>
<p>Electricians are listed among Google's US Local Services Ads categories (${LSA_START()}), and many use LSA for urgent residential work. For website costs on their own, see <a href="/guides/electrician-website-cost">what an electrician website costs</a>.</p>

<h2>What about electrician email marketing?</h2>
<p>Email and text to past customers is the cheapest work an electrician can get, because you already won those customers once. It also suits electrical work well, because so many jobs are triggered by an event the customer doesn't connect to you:</p>
<ul>
<li>A note before storm season about generators and whole-house surge protection.</li>
<li>A message to customers in older homes about panel inspections.</li>
<li>A "bought an EV?" email with your charger page.</li>
<li>A yearly reminder for generator maintenance if you installed one.</li>
</ul>
<p>Keep it to a few messages a year, from your name, with a phone number. Commercial email has rules: ${FTC_CANSPAM()} covers honest subject lines, a working opt-out, honoring opt-outs promptly and including a postal address. Business texting needs carrier registration first; see <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>. We run these as <a href="/marketing/electricians/email-sms-campaigns">email and text campaigns for electricians</a>.</p>

<h2>Red flags when hiring an electrician marketing agency</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it matters for an electrician</th></tr></thead>
<tbody>
<tr><td>EV charger ads still selling the federal tax credit</td><td>Per ${IRS_30C()}, individuals can claim it for chargers placed in service at their main home through June 30, 2026, and only in eligible census tracts. Stale promises bring angry customers.</td></tr>
<tr><td>One "residential, commercial, industrial" page for everything</td><td>Panel upgrades, chargers and generators are separate searches; one generic page ranks for none</td></tr>
<tr><td>License claims the agency wrote without checking</td><td>Your license number and wording on ads must follow your state's rules, and you carry the risk</td></tr>
<tr><td>Agency owns your Google profile, ad accounts or tracking numbers</td><td>Leaving can cost you the listing, reviews and the number on your panel stickers</td></tr>
<tr><td>Ad spend blended into the fee</td><td>${G_TRANSPARENCY()} require fee disclosure and your account ID on request</td></tr>
<tr><td>Reports with impressions but no booked jobs</td><td>You can't tell a $3,000 panel job from a missed call</td></tr>
<tr><td>12-month auto-renewing term</td><td>You pay on whether or not it works</td></tr>
<tr><td>Guaranteed #1 ranking</td><td>${G_SEO()} says no one can guarantee it</td></tr>
</tbody>
</table>

<h2>Questions to ask on the sales call</h2>
<ol>
<li>Which jobs will you target first, and why those?</li>
<li>Will you report booked jobs and revenue by job type (service, panel, EV charger, generator)?</li>
<li>Can you connect to ServiceTitan, Housecall Pro or Jobber to match leads to invoices?</li>
<li>How are evening and weekend calls answered?</li>
<li>How do you get reviews that mention the job, without telling customers what to write?</li>
<li>Who owns the profile, ad accounts, website, domain and tracking numbers?</li>
<li>What's the setup fee, minimum term and notice period?</li>
<li>How many electricians in my area do you work with?</li>
</ol>

<h2>How to judge an electrician marketing company's results</h2>
<p>Track new-customer booked jobs by type, cost per booked job per channel, the share of calls answered, average ticket and new Google reviews each month, and check them against your job software. If search ad leads cost about $94 (LocaliQ's median for electricians) and you book half, each booked job costs about $188 in ad spend. That's easy to cover on a panel upgrade and hard on a quick service call, so the mix matters more than the lead count. Use the <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a> to see what a fee needs to bring in.</p>

<h2>When does DIY make sense for an electrician?</h2>
<p>A solo electrician can do the basics in an hour or two a week: a complete Google profile with every service, a review request after each job, replies to every review, photos of your work and two or three emails a year to past customers. Hire a company when you want to grow a specific line of work, like EV chargers or generators, and need pages, ads and campaigns to do it, or when evening calls keep going unanswered. Our guide to <a href="/guides/best-crm-for-electricians">the best CRM for electricians</a> helps if job tracking is the gap.</p>
<p>${COMPARE}</p>

<h2>How we work with electricians</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and when you call you talk to an owner. For electricians we manage your Google Business Profile (you own it, we manage it), ask every customer for a Google review and reply to reviews, text back every missed call, and on higher packages answer calls with AI, build the website with a page for each main job, and run email and text campaigns to past customers. We sell {{PRICE:plans}}. ${LEAVE} ${CONNECT}</p>
<p>We don't have an electrician case study yet and won't make one up. Our real results: Cooling Comfort (HVAC) got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a>, and Presidential Roofing went from <a href="/results/presidential-roofing">27 to 43 reviews in 20 days</a>. See <a href="/marketing/electricians">electrician marketing</a>, get a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How much does an electrician marketing company cost?", "One 2026 guide puts most established electrical contractors at $1,500 to $4,500 a month for a marketing retainer, about $500 to $1,000 for solo electricians and $2,500 to $5,000+ for multi-truck shops. Ad spend and website builds are usually extra."],
      ["What should a Google Business Profile for electricians include?", "Electrician as the primary category, each service listed separately (panel upgrades, EV chargers, generators, lighting, troubleshooting), your real business name only, an accurate service area and hours, photos of your work, and steady reviews with replies."],
      ["Should I pay someone for electrician Google Business Profile management?", "If you don't have time to add photos, ask for reviews and reply every week, yes. Keep the owner role yourself and give the manager access, so you never lose the profile if you change companies."],
      ["Does email marketing work for electricians?", "Yes, for past customers. A few emails a year about generators before storm season, panel inspections for older homes and EV chargers bring repeat work. Follow CAN-SPAM rules: honest subject lines, an opt-out and a postal address."],
      ["What are red flags in an electrician marketing contract?", "The agency owning your profile, ad accounts or tracking numbers, blended ad spend and fees, one generic services page, reports without booked jobs, guaranteed rankings, long auto-renewing terms and campaigns built on expired tax credits."],
      ["Is marketing different for residential and commercial electricians?", "Yes. Residential work comes heavily from the Google map, reviews and searches for specific jobs. Commercial work comes more from bids, general contractors and relationships, so a home-service marketing package does less for it."],
    ],
  },
];
