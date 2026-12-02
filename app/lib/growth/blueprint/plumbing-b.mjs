// Plumbing "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint (roofing-b.mjs and
// roofing-d.mjs) in plumbing's own words: small tickets, lots of repeat customers, emergency calls, freeze weeks.
// Each page answers one money question a plumbing owner searches, does the math with the owner's own numbers, and
// links the existing generic or plumbing page instead of repeating it.
//
// Queries targeted and intent:
// 1. plumbing-leads-without-angi: "plumbing leads without Angi", "plumbing leads without HomeAdvisor", "is Angi worth it
//    for plumbers", "how much do plumbing leads cost", "best plumbing lead sources". Intent: a plumber paying for shared
//    leads wants cheaper sources and a way to compare them. Angle: cost per booked job against a small ticket, and the
//    repeat-customer value a shared lead rarely brings. Sits next to (and links) how-to-get-more-plumbing-customers
//    (tactics), angi-vs-thumbtack-vs-homeadvisor (how the lead sites charge) and exclusive-vs-shared-leads.
// 2. local-services-ads-for-plumbers: "plumbing local services ads cost", "google guaranteed plumber", "google verified
//    plumber", "plumber LSA cost per lead", "LSA vs google ads plumbing". Intent: a plumber deciding whether to start or
//    keep Local Services Ads. Setup steps live in local-services-ads-for-contractors and trade-by-trade prices in
//    google-local-services-ads-cost-per-lead; this page is the plumbing math (small tickets, missed calls under a sink,
//    24-hour hours settings, freeze-week budgets) and plumbing's move into Google Ads.
// 3. plumbing-marketing-budget: "plumbing marketing budget", "how much should a plumbing company spend on marketing",
//    "plumber marketing spend percentage". Intent: an owner wants a number and a way to check it. Angle: work back from
//    the revenue goal, with repeat customers as a separate line. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-plumber: "does chatgpt recommend my plumbing company", "AI search for plumbers", "AEO for
//    plumbers", "how to show up in chatgpt plumber". Intent: an owner heard customers ask ChatGPT for a plumber and wants
//    to know if they show up, how AI picks names (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - LocaliQ 2025 home-services search benchmarks: plumbing CPC $10.49, CVR 7.63%, CPL $129.02; home-services median
//   $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Fast Digital Marketing LSA cost page: SearchLight Digital LSA benchmark, February 2026 (888 contractors, 126,650
//   leads): plumbing $57, drain and sewer $59; The Media Captain client data, August 26, 2025: plumbing $69.
// - Google Ads help, Local Services migration (support.google.com/google-ads/answer/17213585): plumbing is in the first
//   US group (August 2026); manual disputes end, weekly budgets become daily averages (monthly cap = daily x 30.4),
//   manual bidding ends, one campaign-level target CPA, Google Verified badge carries over.
// - Hook Agency "plumbers marketing spend" (updated January 8, 2026): 8-15% of revenue; under $1M ~5-8%, $1M-$5M ~8-12%,
//   $5M+ 10-15%+; $40-$100 per lead for Google Ads/LSA; repeat-customer "$2,000+" lifetime example.
// - The Valley Marketing Group (June 23, 2026): Angi plumbing leads $20-$85 (citing LeadTruffle and 7ten Marketing),
//   leads sold to 3-8 contractors, ~$300/yr membership (their uncited figure), ~20% close on shared leads (citing
//   Pipeline On).
// - Webtonic plumbing demand-generation page (Sept 28, 2026, updated Oct 9, 2026): no plumbing-specific budget
//   percentage exists; ACCA Contractor of the Future (HVACR) average 6% of revenue; 12%+ spenders reported 9% net profit
//   vs 5%.
// - Inch Calculator plumbing cost guide (updated September 18, 2023): national average service call $150-$500;
//   after-hours premium $50-$100 an hour. (Fact-check 2026-12-02: the page gives no single $300 average.)
// - Re-used, not re-fetched here (read 2026-12-02 by the roofing batch, links kept): Google Local Services pages on
//   lead charging (7195435: 20-second missed-call rule, 15-day repeat rule), ranking (7527305), reviews (7496631), lead
//   credits (15100654), Google Verified (16498018), Google's Aug 20, 2025 blog post and Search Engine Roundtable on the
//   Oct 20, 2025 switch; OpenAI ChatGPT search help (9237897); Google "AI features and your website"; BrightLocal Local
//   Consumer Review Survey 2026 (45% use AI for local recommendations, 82% read AI review summaries); Lilach Bullock AI
//   Overviews study (88% of local-service searches).
// Left out as unverifiable: HomeAdvisor and Angi plumbing job prices (pages returned 403), any LSA booking-rate figure
// (only seen in vendor summaries, not fetched), the SBA "7-8%" budget claim, any claim about exactly how ChatGPT ranks
// businesses. All book rates, call counts and job mixes in the math are labeled example numbers. The $400 average job,
// 50 calls a week and 55% booking rate are the plumbing example inputs from app/lib/trade-presets.ts.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google Local Services pages (read 2026-12-02)
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);

// Cost, benchmark and survey sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const FASTDM = (t = "Fast Digital Marketing's Local Services Ads cost page") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/plumbers-marketing-spend/", t);
const VALLEY = (t = "a June 2026 breakdown by The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/homeadvisor-angi-cost-per-lead-contractors-2026/", t);
const WEBTONIC = (t = "Webtonic") => A("https://www.webtonic.io/blog/plumbing-demand-generation-statistics", t);
const INCH = (t = "Inch Calculator's plumbing cost guide") => A("https://www.inchcalculator.com/plumbing-cost/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Plumbing leads without Angi
  {
    slug: "plumbing-leads-without-angi",
    path: "/guides/plumbing-leads-without-angi",
    title: "Plumbing Leads Without Angi: What a Booked Job Really Costs",
    description: "How to get plumbing leads without Angi or HomeAdvisor: compare LSA, Google ads, Maps, referrals and trucks by cost per booked job on a $400 ticket.",
    h1: "Plumbing leads without Angi or HomeAdvisor: judge every source by cost per booked job",
    lede: "You can get plumbing leads without Angi or HomeAdvisor from Google Local Services Ads, Google Search ads, your Google Maps listing, past customers, referrals and your trucks. On a plumbing ticket of a few hundred dollars, the number that decides it is cost per booked job: what a lead costs divided by how often that kind of lead books. Here's that math for each source, with example numbers you can swap for your own.",
    eyebrow: "Plumbing leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your plumbing leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked job = cost per lead ÷ the share of those leads that book. A $50 shared lead that books 1 time in 5 costs $250 per job, nearly two-thirds of a $400 drain or faucet call. A $57 Local Services lead that books half the time costs $114. Your own Google Maps listing, past customers and referrals cost the least per job, and they bring customers who call you again. Keep one measured paid source running while you build those, then cut the lead site when the numbers say so.</p></div>

<p>If you're searching for plumbing leads without Angi, you know the routine: the lead lands while you're under a sink, you call back twenty minutes later, and the homeowner already has someone on the way. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every way to grow (see ${A("/guides/how-to-get-more-plumbing-customers", "how to get more plumbing customers")}). It gives you one number to compare every source on, sized for plumbing tickets.</p>

<h2>How do you work out cost per booked plumbing job?</h2>
<p>Cost per lead is the number on the invoice. It's the wrong one to judge by, because a call nobody else was sold books far more often than a request sent to several plumbers at once. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book a visit.</p>
<p><strong>Worked example (example numbers):</strong> say you pay $50 a shared lead and 20 of every 100 book a visit. $50 ÷ 0.20 = <strong>$250 per booked job</strong>. On a $400 average plumbing job, that's about 63% of the ticket gone to marketing before parts, fuel or wages. The same $250 on a $1,500 water heater install is 17%, which is why plumbers who keep lead sites usually do it for the bigger job types only.</p></div>
<p>The 20% book rate isn't pulled from the air: ${VALLEY()} puts the industry average close rate on shared leads around 20%, citing Pipeline On. Your own number may be better or worse. If you don't track where calls come from yet, start today: ask every caller how they found you and note it next to their name.</p>

<h2>Is Angi or HomeAdvisor worth it for plumbers?</h2>
<p>Sometimes, for a new shop with an empty schedule and no reviews yet. Angi doesn't publish lead prices. The same 2026 breakdown put plumbing leads at <strong>$20 to $85 each</strong> (citing LeadTruffle and 7ten Marketing), said the same lead goes to 3 to 8 other contractors at the same moment, and estimated an annual membership of roughly $300. Those are one agency's figures, so get current terms in writing before you sign up.</p>
<p>The problem for plumbers is the ticket size. A roofer can absorb a few hundred dollars of lead cost on a $10,000 job. On a $400 repair, a shared lead that books one time in five eats most of the job. And the homeowner who picked from five quotes tends to pick on price, which we cover in ${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why Angi and Thumbtack leads only want cheap prices")}.</p>
<p>Where shared leads still make sense: you're brand new, you can call back within five minutes every time, and you treat it as a bridge while you build the sources below.</p>

<h2>Plumbing lead sources compared by cost per booked job</h2>
<p>The cost-per-lead figures are from the sources named. The book rates and the costs for Maps, referrals and trucks are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example book rate</th><th>Cost per booked job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>$20 to $85 (agency estimate, 2026); example $50</td><td>20%</td><td>$50 ÷ 0.20 = $250</td><td>3 to 8 other contractors (agency estimate)</td></tr>
<tr><td>Google Local Services Ads</td><td>$57 plumbing, $59 drain and sewer (SearchLight, Feb 2026); $69 (Media Captain, Aug 2025)</td><td>50%</td><td>$57 ÷ 0.50 = $114</td><td>Nobody: the homeowner picked you</td></tr>
<tr><td>Google Search ads</td><td>$129.02 for plumbing (${LOCALIQ()})</td><td>45%</td><td>$129 ÷ 0.45 = $287</td><td>Nobody, though they may click two ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 a month ÷ 40 calls = $20</td><td>55%</td><td>$20 ÷ 0.55 = $36</td><td>Nobody</td></tr>
<tr><td>Past customers and referrals</td><td>Example: a $25 thank-you credit per booked referral, plus a yearly text</td><td>Paid only when booked</td><td>About $25</td><td>Nobody</td></tr>
<tr><td>Trucks, yard signs, neighbor mailers near jobs</td><td>Example: $500 mailer brings 5 calls = $100 each</td><td>60%</td><td>$100 ÷ 0.60 = $167</td><td>Nobody</td></tr>
</tbody>
</table>
<p>Two honest notes. Plumbing Search ads cost more per lead than the home-services median of $90.92 in LocaliQ's data (3,211 campaigns, April 2024 to March 2025), but plumbing also had one of the better conversion rates, 7.63% of clicks, because people with a leak call fast. And the Local Services figures come from agencies (via ${FASTDM()}); Google publishes no prices, and your town and season will move them.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=plumbing", "cost per lead calculator, preloaded for plumbing")} does the division for you.</p>

<h2>Why a plumbing customer is worth more than the first ticket</h2>
<p>Plumbing is a repeat trade. The family you fix a toilet for this spring has a water heater that will fail, a main line that will clog and a kitchen they'll remodel. ${HOOK()} uses the example of a customer who calls back three times over five years being worth $2,000 or more. So judge each source two ways:</p>
<div class="callout"><p><strong>First-job view (example numbers):</strong> $250 per booked job ÷ $400 ticket = about 63% of the first job.</p>
<p><strong>Customer view:</strong> if that customer books 3 jobs over five years at $400 each, $250 ÷ $1,200 = 21%. If they never call back (common with price shoppers from a list of five plumbers), it stays about 63%.</p></div>
<p>That's the real argument for your own sources. A customer who found you on Google Maps, or through a neighbor, saved your number. A customer who picked the cheapest of five quotes saved the app.</p>
<ul>
<li><strong>Past customers:</strong> send a yearly text before freeze season or a water heater flush reminder. It costs almost nothing and they already trust you.</li>
<li><strong>Referrals:</strong> ask at the end of every job and again in a thank-you text. A small credit for a booked referral is common. (A reward for a <em>review</em> is not: Google doesn't allow it.)</li>
<li><strong>Google Maps:</strong> someone searching "plumber near me" with water on the floor usually calls one of the first few businesses on the map. Your category, service area, hours, photos and especially your number of recent Google reviews decide who's there. Checklist: ${A("/guides/how-to-rank-higher-on-google-maps-for-plumbers", "how to rank higher on Google Maps for plumbers")}.</li>
</ul>

<h2>What about exclusive plumbing leads or booked calls?</h2>
<p>Some sellers offer exclusive leads or pay-per-booked-call deals. They cost more per lead, and the same formula tells you whether that's fine. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per booked job × the share of those leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $100 per booked $400 job (25% of the ticket) and a seller's leads book 50% of the time, you can pay up to $100 × 0.50 = <strong>$50 a lead</strong>. Shared leads booking 20% of the time would have to cost $20 or less, the very bottom of the Angi range above.</p></div>
<p>Before you sign with any seller, ask in writing: how the leads are generated, whether anyone else gets the same homeowner, what counts as a bad lead and how credits work, and whether there's a minimum spend. Then run a month and do the division. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper.</p>

<h2>Where should a plumber start after quitting shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> Plumbing calls are urgent. If it rings out while you're under a house, they call the next plumber. Fix this first (our ${A("/guides/missed-call-cost-for-plumbers", "missed call cost guide for plumbers")} has the math).</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads. You do enough small jobs to ask for a review every day.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most plumbers that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-plumbers", "Local Services Ads guide for plumbers")} covers costs and settings.</li>
<li><strong>Text your past customers</strong> before freeze season and before the holidays.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your other sources book jobs for less.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you'd rather have Local Services Ads and Google Ads run for you, that's {{PRICE:ads}}. If you run jobs in Jobber, Housecall Pro or ServiceTitan, keep it: that organizes the work you have, and we work on bringing in more.</p>
`,
    faq: [
      ["How can a plumber get leads without Angi or HomeAdvisor?", "The main options are Google Local Services Ads, Google Search ads, your Google Maps listing and website, past customers and referrals, and trucks, signs and mailers near your jobs. Compare them by cost per booked job, not cost per lead."],
      ["How do I calculate cost per booked plumbing job?", "Divide your cost per lead by the share of leads that book a visit. Example: a $50 lead that books 20% of the time is $50 divided by 0.20, which is $250 per booked job."],
      ["How much do Angi plumbing leads cost?", "Angi doesn't publish prices. A June 2026 agency breakdown put plumbing leads at about $20 to $85 each, with the same lead going to 3 to 8 other contractors, plus an estimated annual membership of around $300. Ask for current terms in writing."],
      ["Are Local Services Ads cheaper than Angi for plumbers?", "Often per booked job, because the homeowner chose you. Agency data puts plumbing Local Services leads at $57 (SearchLight, February 2026) to $69 (Media Captain, August 2025). Google publishes no prices."],
      ["What is the cheapest source of plumbing leads?", "Usually past customers, referrals and your own Google Maps listing, because nobody else gets the lead and those customers tend to call you again. They take months to build, so keep one measured paid source running meanwhile."],
      ["Should I stop buying shared plumbing leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews and past-customer list, then cut it when your cost per booked job from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for plumbers
  {
    slug: "local-services-ads-for-plumbers",
    path: "/guides/local-services-ads-for-plumbers",
    title: "Local Services Ads for Plumbers: Cost Per Lead, Worth It?",
    description: "Local Services Ads for plumbers: plumbing cost per lead, the 20-second missed-call charge, 24-hour settings, freeze-week budgets and the 2026 Google Ads move.",
    h1: "Google Local Services Ads for plumbers: what leads cost and when they pay",
    lede: "Google Local Services Ads charge plumbers per lead (a call, message or booking), not per click. Agency data puts plumbing leads at about $57 to $69 each; Google publishes no prices. On a $400 average job they pay when you answer nearly every call, your settings keep out jobs you don't want, and your Google reviews hold up against the plumbers around you.",
    eyebrow: "Plumbing ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your plumbing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during the hours you list. Plumbing leads ran $57 (drain and sewer $59) in SearchLight's February 2026 data and $69 in one agency's August 2025 client data, about half of plumbing Search ads at $129. Plumbing was in the first group moving Local Services Ads into Google Ads in August 2026: manual disputes end and budgets become daily averages. Google Guaranteed was replaced by one Google Verified badge in October 2025. Answer every call, list only the hours someone picks up, and raise the budget before a forecast freeze, not during it.</p></div>

<p>This is the plumbing version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge plumbers?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number calling back within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls.</li>
</ul>
<p>That missed-call rule hits plumbers hard. You're elbow-deep in a P-trap, the phone rings, a homeowner with a leaking water heater waits 25 seconds and hangs up. You paid for a lead you never spoke to, they called the next plumber, and ${LSA_RANKING("Google's ranking page")} says missed calls can hurt where you show.</p>
<div class="callout"><p><strong>What missed calls cost you in ads alone (example numbers):</strong> 50 Local Services leads a month at $57, and 1 in 10 is a call you missed after 20 seconds. 5 × $57 = <strong>$285 a month</strong> paid for nobody, before counting the jobs. At a 55% book rate and $400 a job, those 5 calls were about 2.75 jobs, or $1,100 of work, gone to someone else.</p></div>

<h2>What does a plumbing Local Services Ads lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we found, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Plumbing cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>SearchLight Digital (via ${FASTDM("Fast Digital Marketing")})</td><td>$57 plumbing; $59 drain and sewer (February 2026)</td><td>888 contractors, 126,650 leads; an agency's data</td></tr>
<tr><td>The Media Captain (same page)</td><td>$69 (August 2025)</td><td>One agency's client accounts</td></tr>
<tr><td>${HOOK()}</td><td>$40 to $100 (Google Ads and Local Services, January 2026)</td><td>An agency's range, depends on job type and market</td></tr>
<tr><td>For comparison: Google Search ads, plumbing (${LOCALIQ("LocaliQ")})</td><td>$129.02</td><td>Search ads, not Local Services; April 2024 to March 2025</td></tr>
</tbody>
</table>
<p>Your real price depends on your town, the job type and the week. Prices come out of an auction (${LSA_RANKING("Google's ranking page")} says your bid is one factor), so they can climb in a week when many plumbers in town want the same burst-pipe calls.</p>

<h2>Is it worth it? Do the math per booked job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = monthly spend ÷ jobs booked from the ads.</p>
<p><strong>Worked example (example numbers):</strong> you spend $3,000 in a month at $60 a lead: 50 leads. Six are spam, wrong numbers or duplicates (Google may credit some). Of the other 44 you book half: 22 jobs. $3,000 ÷ 22 = <strong>$136 per booked job</strong>. If all 22 are $400 service calls, that's $8,800 of work and 34% of it went to ads. If 4 of the 22 are water heater replacements at $1,500 (example), revenue is 18 × $400 + 4 × $1,500 = $13,200, and ads are 23%.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × your book rate. If you'll pay $100 per booked job and book 50%, your ceiling is $50 a lead, below the $57 average. That's why the job mix and your settings matter more for plumbers than for trades with bigger tickets.</p></div>
<p>To compare Local Services Ads with shared leads, referrals and your own Google listing on the same math, see ${A("/guides/plumbing-leads-without-angi", "plumbing leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep plumbing lead costs down</h2>
<ul>
<li><strong>Hours:</strong> if you list 24 hours, every missed 2 a.m. call over 20 seconds is charged. List only the hours someone actually answers. Outside them, turn on message leads, or make sure an answering service or AI picks up. Our ${A("/guides/after-hours-calls-for-plumbers", "after-hours calls guide for plumbers")} weighs the options.</li>
<li><strong>Job types:</strong> review the plumbing job types in your dashboard and switch off what you don't do (say, septic or gas lines) or don't want at the going price. Google no longer credits "job type not serviced".</li>
<li><strong>Service area:</strong> list the towns you'll drive to for a $400 call. A lead an hour away that you turn down is still charged.</li>
<li><strong>Budget by season:</strong> raise it a few days before a forecast hard freeze; once the pipes burst, the phones ring anyway and other plumbers are bidding too. Lower it when you're booked days out.</li>
<li><strong>Mark every lead:</strong> booked, not booked, spam. Without that, you can't do the math above.</li>
</ul>

<h2>Plumbing moved into Google Ads: what changed</h2>
<p>${LSA_MIGRATION()} lists plumbing in the first group of US home-service categories moving Local Services Ads into Google Ads, starting August 2026. After the move:</p>
<ul>
<li><strong>Manual lead disputes are no longer supported.</strong> Your settings are your protection now.</li>
<li><strong>Weekly budgets become daily averages</strong> (the weekly figure ÷ 7), and monthly spend won't go over the daily average × 30.4. Google says single busy days can run higher, but a freeze week still eats into that monthly limit, so set the budget for a freeze month before the cold arrives.</li>
<li><strong>Manual bidding ends,</strong> replaced by one target cost per lead for the campaign.</li>
<li><strong>Your Google Verified badge carries over</strong> if you already had it.</li>
</ul>
<p>${LSA_CREDITS()} also says Google no longer credits "job type not serviced" or "geo not serviced" leads, and ${LSA_LEADS("its leads page")} says Google reviews charged leads and may credit invalid ones on its own.</p>

<h2>What happened to Google Guaranteed for plumbers?</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge. ${SERT()} reported the switch was set for October 20, 2025. Per ${LSA_VERIFIED()}, advertisers who already met the checks got the badge automatically, the money-back guarantee covers only services booked before December 7, 2025, and ranking isn't affected by the change. If your vans, website or invoices still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for plumbing Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says reviews come from your Google Business Profile and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} also lists responsiveness and completed checks next to your bid.</p>
<p>Plumbers have an edge here: you finish several jobs a day, so you have several chances a day to ask. A text with your direct Google review link while the customer is still relieved the water stopped works far better than a card left on the counter. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers with the review requests we set up. How to do it for a plumbing shop: ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "how to get more Google reviews for plumbers")}.</p>

<h2>When are Local Services Ads worth it for a plumber, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings during every hour you list</td><td>Most calls go to voicemail while you're on jobs</td></tr>
<tr><td>Your Google rating and review count are close to nearby plumbers</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>Cost per booked job is under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You can take on water heaters, drains and repipes, not only small fixes</td><td>Most of your work is new construction or commercial bids</td></tr>
</tbody>
</table>
<p>If the ads are working, many plumbers add Search ads for searches Local Services doesn't cover. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what these ads rank on: Google reviews after every job, a managed Google Business Profile, and calls that get answered, with AI answering that picks up when you're on another call. Want to see how your reviews and profile compare with the plumbers you'd be bidding against? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How much do Google Local Services Ads cost for plumbers?", "Google doesn't publish prices. SearchLight's February 2026 data put plumbing leads at $57 and drain and sewer at $59; The Media Captain's August 2025 client data put plumbing at $69. Prices are set by bidding and can climb when many plumbers want the same calls, such as during a freeze."],
      ["Do plumbers pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your listed business hours if the caller stays on the line more than 20 seconds. Missed calls can also hurt your ranking."],
      ["Should a plumber list 24-hour hours on Local Services Ads?", "Only if someone or something answers at night. Missed calls over 20 seconds during listed hours are charged. Otherwise list your real hours and use message leads or an answering service after hours."],
      ["Did plumbing Local Services Ads move to Google Ads?", "Yes. Google listed plumbing in the first US group moving into Google Ads from August 2026. Manual lead disputes end, weekly budgets become daily averages, and your Google Verified badge carries over."],
      ["Is Google Guaranteed still available for plumbers?", "No. Google replaced Google Guaranteed and its other Local Services badges with one Google Verified badge in October 2025 and ended the money-back guarantee for services booked from December 7, 2025."],
      ["Are Local Services Ads better than Google Search ads for plumbers?", "Usually cheaper per lead: plumbing Search ads averaged $129 a lead in LocaliQ's 2025 benchmarks, against agency figures of $57 to $69 for Local Services. Search ads cover more searches and give more control."],
    ],
  },

  // ---------------------------------------------------------------- 3. Plumbing marketing budget
  {
    slug: "plumbing-marketing-budget",
    path: "/guides/plumbing-marketing-budget",
    title: "Plumbing Marketing Budget: How Much to Spend (With Math)",
    description: "How much a plumbing company should spend on marketing: work back from your revenue goal to jobs, calls and a budget per channel, with repeat work split out.",
    h1: "How much should a plumbing company spend on marketing?",
    lede: "Agency guidelines for plumbers run from about 5% of revenue for smaller shops to 15% for fast-growing ones. A better answer comes from working backward: new-customer revenue ÷ average job = jobs, jobs ÷ book rate = calls, and calls × cost per call for each channel = your budget. Because so much plumbing work is repeat, split repeat customers out first. Here's that worked through for an $800,000 year.",
    eyebrow: "Plumbing budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a plumbing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use a percentage as a sanity check, not a target. In the example below, $800,000 at a $400 average job is 2,000 jobs; with 40% coming from repeat customers, 1,200 new-customer jobs at a 55% book rate need about 2,182 calls, and a sensible channel mix costs about $83,850, or 10.5% of revenue. Booking 60% of calls instead of 55% saves about $6,200 a year. Getting 50% of jobs from repeat customers instead of 40% saves about $12,500. Fix answering and past-customer marketing before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into jobs. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the plumbing version, built from the job up.</p>

<h2>What percentage of revenue do plumbing companies spend on marketing?</h2>
<p>${HOOK()}, a trades marketing agency, recommends 8 to 15% of revenue for most plumbing companies, broken down by size: about 5 to 8% under $1 million, 8 to 12% from $1 to $5 million, and 10 to 15% or more above $5 million (page updated January 2026). ${WEBTONIC()} points out that no plumbing-specific published percentage exists and cites ACCA's study of HVACR contractors: average marketing spend of 6% of revenue, with those spending 12% or more reporting 9% net profit against 5% for the rest. That's a correlation in a neighboring trade, not proof that spending more makes you more profitable.</p>
<p>What a percentage means in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>8%</th><th>12%</th></tr></thead>
<tbody>
<tr><td>$500,000</td><td>$25,000 ($2,083/mo)</td><td>$40,000 ($3,333/mo)</td><td>$60,000 ($5,000/mo)</td></tr>
<tr><td>$1,000,000</td><td>$50,000 ($4,167/mo)</td><td>$80,000 ($6,667/mo)</td><td>$120,000 ($10,000/mo)</td></tr>
<tr><td>$2,500,000</td><td>$125,000 ($10,417/mo)</td><td>$200,000 ($16,667/mo)</td><td>$300,000 ($25,000/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a plumber?</h2>
<p>Count everything you pay to get a customer to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency fees.</li>
<li>Shared leads and lead-site memberships.</li>
<li>Website, hosting, and the tools that answer, text back and follow up.</li>
<li>Van wraps, yard signs, door hangers, fridge magnets and mailers.</li>
<li>Referral credits and past-customer campaigns.</li>
</ul>
<p>Whatever you decide counts, keep it the same every year so you can compare. Some owners prefer a percentage of gross profit instead of revenue, since a shop doing mostly service calls and one doing mostly new construction run very different margins. Either works if you stick to it.</p>

<h2>How to build a plumbing marketing budget from your revenue goal</h2>
<p>Five numbers, all from your own records:</p>
<ol>
<li><strong>Revenue goal</strong> for the year.</li>
<li><strong>Share from repeat customers:</strong> jobs from people who've used you before. Plumbing usually has a lot of these, and they cost far less to win.</li>
<li><strong>Average job.</strong> Service calls run a few hundred dollars (${INCH()} puts the national average service call at $150 to $500, page updated 2023). Use your own, including water heaters and repipes.</li>
<li><strong>Book rate:</strong> the share of new calls that become a booked job.</li>
<li><strong>Cost per call by channel</strong> from your invoices, or the published figures below.</li>
</ol>

<h2>Worked example: an $800,000 plumbing year</h2>
<p>All numbers are <strong>example numbers</strong>, using a $400 average job and a 55% book rate. Swap in yours.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $800,000 ÷ $400 = <strong>2,000 jobs</strong>.</p>
<p><strong>Repeat customers:</strong> say 40% come from people who've used you before = 800 jobs. That leaves <strong>1,200 new-customer jobs</strong>.</p>
<p><strong>Calls needed:</strong> 1,200 ÷ 55% = <strong>about 2,182 new calls</strong>, roughly 42 a week.</p></div>
<p>Now spread those calls across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Calls</th><th>Cost per call</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed $1,500/mo)</td><td>1,000</td><td>$18</td><td>$18,000</td></tr>
<tr><td>Google Local Services Ads</td><td>500</td><td>$57 (SearchLight, Feb 2026, via ${FASTDM("Fast Digital Marketing")})</td><td>$28,500</td></tr>
<tr><td>Google Search ads</td><td>150</td><td>$129 (${LOCALIQ("LocaliQ")} plumbing average)</td><td>$19,350</td></tr>
<tr><td>Van wraps, signs, magnets, neighbor mailers</td><td>300</td><td>$20</td><td>$6,000</td></tr>
<tr><td>Referrals and word of mouth (credits)</td><td>232</td><td>about $13</td><td>$3,000</td></tr>
<tr><td>Answering, text-back, follow-up and CRM tools</td><td>(makes the rest book)</td><td>n/a</td><td>$9,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>2,182</strong></td><td></td><td><strong>$83,850 (10.5% of $800K)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> $83,850 ÷ 1,200 new-customer jobs = <strong>about $70 per booked new customer</strong>, 17% of a $400 first job, and much less across the years they keep calling. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice where the money goes: Local Services and Search ads bring 650 of the calls but cost $47,850, while the Maps listing brings 1,000 for $18,000. A shop with a strong Google profile can run near Hook's lower range; a new shop leaning on ads will sit higher.</p>

<h2>The two levers that beat a bigger budget</h2>
<p><strong>1. Book more of the calls you get.</strong> Same example, book rate 60% instead of 55%:</p>
<ul>
<li>Calls needed: 1,200 ÷ 0.60 = 2,000 (down from 2,182), so <strong>182 fewer</strong>.</li>
<li>At the blended cost of the channels above ($74,850 ÷ 2,182 = about $34 a call), that's <strong>about $6,200 a year</strong>.</li>
</ul>
<p><strong>2. Get more work from people who already know you.</strong> Same example, repeat share 50% instead of 40%:</p>
<ul>
<li>New-customer jobs: 1,000 (down from 1,200). Calls needed: 1,000 ÷ 0.55 = 1,818, so <strong>364 fewer</strong>.</li>
<li>At about $34 a call, that's <strong>about $12,500 a year</strong>.</li>
</ul>
<p>Most of lever 1 is answering: a plumbing call that rings out is usually gone within minutes (see ${A("/guides/missed-call-cost-for-plumbers", "what missed calls cost plumbers")}). Most of lever 2 is a yearly text to past customers and a reason to call, which our ${A("/guides/plumbing-slow-season-marketing", "plumbing slow season guide")} covers.</p>

<h2>How should a plumbing budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website, answering and past-customer texts. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it ahead of forecast hard freezes and holiday weeks (full houses, full drains); lower it when you're booked days out.</li>
</ul>
<p>In cold-winter markets, a hard freeze can bunch a lot of burst-pipe and no-water calls into a few days. Don't spread the ad budget evenly by month; keep some back for that week, and read our ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")} for the phones.</p>

<h2>Signs your plumbing budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> vans sit idle on weekday afternoons outside freeze season, you can't say where last month's new customers came from, or one source (often one lead site) brings almost all your work.</li>
<li><strong>Too high:</strong> calls come in but ring out while everyone is on jobs, nobody texts past customers, or your cost per new customer keeps climbing while the number of jobs stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads other plumbers also get, while your Google reviews and your list of past customers sit untouched.</li>
</ul>
<p>When it looks too high, spending less is rarely the first fix. Answering every call and getting repeat work usually lowers your cost per job faster than cutting channels.</p>

<h2>Plumbing marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your shop</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (few reviews, small customer list)</td><td>More on Local Services Ads, heavy review collection, van wrap</td><td>Paid calls fill the schedule while your own sources build</td></tr>
<tr><td>Established, 100+ Google reviews</td><td>More on Google Maps, website pages and past-customer campaigns; ads to fill gaps</td><td>Calls nobody else is sold get cheaper over time</td></tr>
<tr><td>Adding water heaters, repipes or sewer work</td><td>Service pages and ads for those jobs only</td><td>Bigger tickets can carry a higher cost per lead</td></tr>
</tbody>
</table>
<p>This comes from planning with contractors, not survey data.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, answering and past-customer campaigns. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a plumbing company spend on marketing?", "Agency guidelines run from about 5 to 8% of revenue for shops under $1 million up to 10 to 15% for large, fast-growing ones. Build the real number by working back from your goal: new-customer jobs, calls needed, then cost per call by channel."],
      ["How do I work out how many plumbing calls I need?", "Divide your revenue goal by your average job, take out the jobs you expect from repeat customers, then divide the rest by your book rate. Example: 1,200 new jobs at a 55% book rate is about 2,182 calls."],
      ["What is a good cost per new plumbing customer?", "It depends on your average job and how often customers come back. In our example it was about $70, or 17% of a $400 first job. A customer who calls you again for years can carry a higher first cost."],
      ["Should plumbers spend more on marketing in winter?", "In cold markets, raise flexible ad spend ahead of forecast hard freezes and keep the always-on pieces running all year: Google profile, reviews, answering and past-customer texts."],
      ["Is it better to raise my budget or my book rate?", "Usually book rate and repeat work first. In our $800,000 example, booking 60% of calls instead of 55% saved about $6,200 a year, and moving repeat work from 40% to 50% saved about $12,500."],
      ["Should a new plumbing company spend a higher percentage?", "Often yes at first, with more on Local Services Ads while you collect Google reviews and build a customer list. Shift toward your own channels as reviews and repeat customers grow."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend plumber
  {
    slug: "chatgpt-recommend-plumber",
    path: "/guides/chatgpt-recommend-plumber",
    title: "Does ChatGPT Recommend Your Plumbing Company? How to Check",
    description: "Find out if ChatGPT names your plumbing company: how AI assistants pick local plumbers, a 5-prompt test to run today, and what to fix first if you're missing.",
    h1: "Does ChatGPT recommend your plumbing company? How AI picks plumbers, and a 5-prompt test",
    lede: "Ask ChatGPT for an emergency plumber in your town and it will usually name a few companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the plumbers it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for plumbers",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your plumbing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> more customers ask AI before they call. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a plumber?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use an approximate location from your IP address for local results, and may share it with third-party providers that help with local information.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, listings, reviews and other sites that mention you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for plumbers (15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best plumbers in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"A pipe burst and water is coming through my ceiling in [town]. Who can come tonight?"</strong> The emergency version. AI leans toward plumbers that clearly say they do emergency and after-hours work.</li>
<li><strong>"Who replaces water heaters same day in [town]?"</strong> A bigger-ticket job where the AI may name specialists.</li>
<li><strong>"Is [your company] a good plumber? What do reviews say?"</strong> Checks whether the AI knows you and summarizes your reviews fairly.</li>
<li><strong>"Compare [your company] and [the plumber you lose to most] for a sewer line repair in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so run each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, hours, towns and services match today</td><td>Old number, "closed" at night when you run 24/7, wrong town</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about price or a no-show</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best plumbers" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a plumber?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 4 calls a month start with an AI answer. At a 55% book rate and a $400 average job: 4 × 0.55 × $400 = <strong>$880 a month</strong>, about $10,560 a year, before any repeat work from those customers. If a competitor is named in your place, that's what goes to them. Use your own count, book rate and average job.</p></div>

<h2>Why isn't ChatGPT recommending my plumbing company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page site</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong hours or phone</td><td>Different details across listings, or an old tracking number</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Not named for emergencies</td><td>Nothing on your site or profile says 24/7 or emergency</td><td>An emergency page with your real hours and the towns you'll drive to at night</td></tr>
<tr><td>Described vaguely ("offers plumbing services")</td><td>Site doesn't say what you do, where</td><td>One page each for drains, water heaters, leaks and burst pipes, sewer lines, repiping, with your towns</td></tr>
<tr><td>Competitor named from a "best plumbers in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Chamber of commerce, BBB, manufacturer installer finders, local news, sponsorships</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Primary category "Plumber", every service listed, real hours (including emergency hours if you answer them), service areas, real photos of your vans and jobs. Checklist: ${A("/guides/google-business-profile-for-plumbers", "Google Business Profile for plumbers")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that mention the job and town ("came out at 11 p.m. for a burst pipe in Elmwood, had water back on by midnight") give the AI good material. How: ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "how to get more Google reviews for plumbers")}.</li>
<li><strong>Clear service pages.</strong> A customer's question, answered in plain words, on a page with your name and town. If your site can't do this, see ${A("/guides/plumber-website-cost", "what a plumber website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one main phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Manufacturer installer listings, trade associations, a sponsorship that gets written up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about plumbing?</h2>
<p>People ask AI the questions that come before the call, often in a panic. A plain-words page for each, written for your town, gives the AI something to quote with your name on it:</p>
<ul>
<li>Where is my main water shutoff and how do I turn it off? (Explain it, then say when to call.)</li>
<li>How much does it cost to fix a burst pipe in [town]? (Give a real range and what moves it: access, drywall, after-hours.)</li>
<li>How do I keep pipes from freezing, and what do I do if they already have?</li>
<li>Tank or tankless water heater: which is right for my house?</li>
<li>Why is my water heater leaking, and is it an emergency?</li>
<li>What does a sewer camera inspection show, and do I need one before buying a house?</li>
</ul>
<p>The emergency questions matter most. Someone asking AI what to do about water on the floor at 10 p.m. will call whoever the answer points to.</p>

<h2>What happens after the AI names you?</h2>
<p>The customer still has to reach you. AI answers can include a phone number or map listing for the plumbers named. If that call goes to voicemail, they tap the next name. Being recommended only pays if the call gets answered or texted back within minutes, especially at night (see our ${A("/guides/after-hours-calls-for-plumbers", "after-hours calls guide for plumbers")}).</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once approved, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local plumbers?", "Yes, when it searches the web it often names a few local plumbers. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my plumbing company?", "Open ChatGPT in a private window with web search on and ask who the best plumbers in your town are, who can come tonight for a burst pipe, who replaces water heaters same day, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my plumbing company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, no clear service or emergency pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT as a plumber?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for plumbers?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that mention the job and town give AI tools better material."],
      ["Is AI search optimization different from SEO for plumbers?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements to appear in AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer customers' questions directly."],
    ],
  },
];
