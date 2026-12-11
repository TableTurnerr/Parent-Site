// Landscaping "blueprint" guides, batch B (added 2026-12-02, copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs and rewritten for landscaping and lawn care owners). Each page answers one money question a landscaper
// searches, does the math with labeled example numbers (the trade-presets landscaping inputs: $1,500 average job,
// 30 calls a week, 35% close rate, spring rush 2.5x), and links the existing generic page instead of repeating it.
//
// Queries targeted and intent:
// 1. landscaping-leads-without-angi: "landscaping leads without Angi", "landscaping leads without HomeAdvisor", "is Angi
//    worth it for landscapers", "how much do landscaping leads cost", "best lead sources for landscapers". Intent: an
//    owner paying for shared leads that only want the cheapest price wants other sources and a way to compare them.
//    Angle: cost per signed job, plus what a maintenance customer is worth over several seasons. Links (does not repeat)
//    landscaping-marketing-ideas, angi-vs-thumbtack-vs-homeadvisor, why-angi-thumbtack-leads-only-want-cheap-prices.
// 2. local-services-ads-for-landscapers: "local services ads landscaping", "google local services ads lawn care cost",
//    "landscaping LSA cost per lead", "google verified landscaper", "are local services ads worth it for lawn care".
//    Intent: a landscaper deciding whether to start or keep Local Services Ads. Setup steps live in
//    local-services-ads-for-contractors and trade-by-trade prices in google-local-services-ads-cost-per-lead; this page
//    is the landscaping math, the spring price jump, and how reviews move the price.
// 3. landscaping-marketing-budget: "landscaping marketing budget", "how much should a landscaping company spend on
//    marketing", "lawn care marketing budget". Intent: an owner wants a number and a way to check it. Angle: work back
//    from the new-customer revenue goal, separate from maintenance revenue that renews. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-landscaping-company: "does chatgpt recommend my landscaping company", "AI search for
//    landscapers", "how to show up in chatgpt lawn care". Intent: an owner heard homeowners ask AI for a landscaper and
//    wants to check whether they show up and what to fix. Angle: a 5-prompt landscaping self-test and fix order.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google "Getting started with Local Services Ads" (support.google.com/localservices/answer/6224841): "Landscaping
//   services" and "Lawn care services" both listed as US categories, no state restriction shown.
// - Google migration notice (support.google.com/google-ads/answer/17213585): lawn care named in the August 2026 first
//   phase; landscaping not named; late 2026 phase covers service-area businesses without storefronts; 2027 remaining
//   categories. After migration: no manual lead disputes, weekly budgets become daily averages, one campaign target CPA,
//   badge carries over.
// - LocaliQ home-services search benchmarks: landscaping CPC $8.76, CVR 6.42%, CPL $117.92; home-services median CPL
//   $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Olly Olly LSA cost page (updated July 29, 2026): 18 lawn care and tree accounts, 60 days; lawn care and
//   landscaping around $40 a lead; companies with 100+ reviews paid $23 to $30, under 40 reviews $80 and up.
// - Webtonic landscaping Google Ads statistics (updated Oct 9, 2026): EverGrow 2025 green-industry CPL $85.48; LocaliQ
//   landscaping CTR 4.69%; Landscape Contractor Marketing budget framework (7-10% most, 5-8% maintain, 8-12% growth,
//   12-20% new, sub-$2M 5-10%, $10M+ 1-2%).
// - LeadGen Economy landscaping lead-gen guide (updated April 21, 2026): Angi/HomeAdvisor landscaping leads $15-$50,
//   shared with 3-4 contractors; Thumbtack $10-$35 per quote; LSA $15-$45; Angi shared-lead booking 8-15%; spring
//   lead volume up 200-400% and CPL 30-50% above baseline in peak weeks; May budget 150-180% of average month.
// - Jobber Academy "marketing for landscapers" (Jan 2026): 3-10% of revenue (Phil Risher, Phlash Consulting).
// - Reused from the roofing pages and research/roofer-search-problems-2026-12-02.md with their links (read there
//   2026-12-01/02): Google Local Services leads and charging (7195435), ranking (7527305), reviews (7496631), lead
//   credits (15100654), Google Verified badge (16498018), Google Ads & Commerce blog Aug 20, 2025, Search Engine
//   Roundtable on the Oct 20, 2025 date; OpenAI ChatGPT search help (9237897); Google "AI features and your website";
//   BrightLocal Local Consumer Review Survey 2026 (45% use AI for local recommendations, up from 6%; 82% read AI review
//   summaries); Lilach Bullock AI Overviews study (88% of local-service searches).
// Left out as unverifiable: a national average landscaping job price (HomeAdvisor and Angi cost pages returned 403, so
// the $1,500 preset is used as a labeled example), Lawn & Landscape's budget table (image only), any LSA booking-rate
// figure, any claim about exactly how ChatGPT ranks businesses, door-hanger printing prices (written as "say ...").
// All close rates, show rates and call counts in the math are labeled examples for the owner to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages
const LSA_START = (t = "Google's Local Services Ads getting-started page") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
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

// Cost, budget and survey sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const OLLY = (t = "Olly Olly, a lawn and tree marketing agency") => A("https://www.ollyolly.com/marketing-strategy/blog-lsa-cost-per-lead-tree-lawn-care/", t);
const WEBTONIC = (t = "Webtonic's 2026 roundup of landscaping ad figures") => A("https://www.webtonic.io/blog/landscaping-google-ads-statistics", t);
const LGE = (t = "a 2026 landscaping lead-generation guide from LeadGen Economy") => A("https://www.leadgen-economy.com/blog/landscaping-lawn-care-lead-generation-strategy-guide/", t);
const JOBBER = (t = "Jobber's guide to marketing for landscapers") => A("https://getjobber.com/academy/landscaping/marketing-for-landscapers/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Landscaping leads without Angi
  {
    slug: "landscaping-leads-without-angi",
    path: "/guides/landscaping-leads-without-angi",
    title: "Landscaping Leads Without Angi: Cost per Signed Job",
    description: "Where to get landscaping leads without Angi or HomeAdvisor: LSA, Google Maps, ads, referrals and neighbor marketing compared by cost per signed job.",
    h1: "Landscaping leads without Angi or HomeAdvisor: compare every source by cost per signed job",
    lede: "You can get landscaping leads without Angi or HomeAdvisor from Google Local Services Ads, your Google Maps listing, Google Search ads, referrals and marketing on the streets where you already work. The cheapest lead isn't always the cheapest customer: divide what a lead costs by how often that kind of lead signs, and you get your cost per signed job. Here's that math for each source, with example numbers you can swap for your own.",
    eyebrow: "Landscaping leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your landscaping leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per signed job = cost per lead ÷ the share of those leads that sign. A $35 shared lead that signs 8% of the time costs about $438 per job. A $40 Local Services lead that signs 30% of the time costs about $133. Referrals, neighbors of jobs you've finished and your own Google Maps listing are usually cheapest per job, but they take a season or two to build. A sensible way to drop lead sites is to keep one paid source you can measure while you build the rest.</p></div>

<p>If you've bought landscaping leads on Angi, HomeAdvisor or Thumbtack, you know how it goes: the request says "need yard cleaned up," you call in ten minutes, and the homeowner already has three quotes and wants the lowest one. This page doesn't repeat how the lead sites bill you (see our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every marketing idea (that's ${A("/guides/landscaping-marketing-ideas", "landscaping marketing ideas")}). It gives you one number to compare every source on.</p>

<h2>How do you work out cost per signed landscaping job?</h2>
<p>Cost per lead is what's on the invoice. It's the wrong number to judge by, because a homeowner who called only you signs far more often than one whose request went to four companies.</p>
<div class="callout"><p><strong>The formula:</strong> cost per signed job = cost per lead ÷ (share of leads that get an estimate × share of estimates that sign).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $35 a lead. Of 100 leads, you reach and quote 40 (40%), and sign 8 of those (20% of estimates). That's 8 jobs from 100 leads, an 8% lead-to-signed rate. $35 ÷ 0.08 = <strong>$437.50 per signed job</strong>. On a $1,500 job, about 29% of the ticket is gone before mulch, plants or labor.</p></div>
<p>If you don't track where leads come from yet, start there. Ask every caller how they found you and write it next to their name, or set your CRM to require a source on every new customer. After one season you'll know which sources bring jobs and which bring tire-kickers.</p>

<h2>Is Angi or HomeAdvisor worth it for landscapers?</h2>
<p>Sometimes, for a new company with an empty schedule and few reviews. Angi doesn't publish lead prices. ${LGE()} puts landscaping leads at $15 to $50 each, depending on the service and how crowded your market is, "generally shared with 3-4 contractors," and says Angi shared-lead booking rates "typically run 8-15%." It puts Thumbtack at $10 to $35 per quote. Those are one vendor's figures, so treat them as estimates and get current terms in writing.</p>
<p>The bigger problem for landscapers isn't the price per lead, it's the kind of customer. A homeowner who sends one request to four companies is usually shopping on price, which is why so many lead-site jobs end up as low-margin one-time cleanups. We wrote about that in ${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why Angi and Thumbtack leads only want cheap prices")}.</p>
<p>Where shared leads still make sense: you're brand new, you can call back within minutes even from a mower, and you treat it as a bridge while you build the sources below.</p>

<h2>Landscaping lead sources compared by cost per signed job</h2>
<p>Cost-per-lead figures come from the sources named. The sign rates are <strong>example numbers</strong> to show the math; plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-signed rate</th><th>Cost per signed job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>$15 to $50 (LeadGen Economy, 2026)</td><td>8%</td><td>$35 ÷ 0.08 = $438</td><td>Shared with 3 or 4 contractors, per LeadGen Economy</td></tr>
<tr><td>Google Local Services Ads</td><td>Around $40 for lawn care and landscaping (${OLLY("Olly Olly")}, 2026)</td><td>30%</td><td>$40 ÷ 0.30 = $133</td><td>Usually nobody (the homeowner picked you from a short list), though Olly Olly notes some are shared</td></tr>
<tr><td>Google Search ads</td><td>$117.92 for landscaping (${LOCALIQ("LocaliQ")}, 2025)</td><td>25%</td><td>$118 ÷ 0.25 = $472</td><td>Nobody, but they may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 ÷ 20 calls = $40</td><td>35%</td><td>$40 ÷ 0.35 = $114</td><td>Nobody</td></tr>
<tr><td>Referrals and past customers</td><td>Your thank-you. Example: $100 per signed job</td><td>Paid only when signed</td><td>$100</td><td>Nobody</td></tr>
<tr><td>Door hangers next to finished jobs</td><td>Say $150 for a run of hangers that brings 3 calls = $50</td><td>1 in 3</td><td>$50 × 3 = $150</td><td>Nobody</td></tr>
</tbody>
</table>
<p>Two notes on that table. Search ads for landscaping cost more per lead than the home-services median LocaliQ measured ($90.92, from 3,211 campaigns between April 2024 and March 2025), and ${WEBTONIC()} notes landscaping had the lowest click-through rate of the categories LocaliQ listed. Smaller samples come in lower (EverGrow's 2025 green-industry figure is $85.48). And Local Services prices move with your reviews, which we cover in ${A("/guides/local-services-ads-for-landscapers", "Local Services Ads for landscapers")}.</p>
<p>Want the same comparison with your own numbers? Our ${A("/tools/cost-per-lead-calculator?trade=landscaping", "cost per lead calculator, set up for landscaping")} does the division for you.</p>

<h2>Why a maintenance customer changes the math</h2>
<p>Landscaping has something roofing and remodeling don't: customers who come back every week. A one-time cleanup and a weekly maintenance account can cost the same to win and be worth very different amounts.</p>
<div class="callout"><p><strong>Example numbers:</strong> a weekly mowing and bed-care account at $45 a visit for 30 visits is $1,350 a season. If they stay three seasons, that's $4,050. Paying $438 to win that customer is about 11% of what they'll spend with you. Paying $438 for a one-time $400 cleanup loses money.</p>
<p><strong>Break-even price per lead</strong> = the most you'll pay per signed customer × your lead-to-signed rate. If you'll pay $300 per maintenance customer and leads sign 20% of the time, you can pay up to $300 × 0.20 = <strong>$60 a lead</strong>.</p></div>
<p>So the question isn't only "which source is cheapest", it's "which source brings the customers I want to keep". Track both numbers by source.</p>

<h2>Which free landscaping lead sources work best?</h2>
<ul>
<li><strong>The neighbors.</strong> Your crew is on the street every week and the finished yard is the advert. A yard sign during an install and a door hanger on the five houses either side cost little and reach people who just saw your work.</li>
<li><strong>Referrals.</strong> Ask at the final walk-through of every install, then again by text a few weeks later. A thank-you for a signed referral is common. (A reward for a <em>review</em> is a different thing, and Google doesn't allow it.)</li>
<li><strong>Past customers.</strong> Last year's cleanup customers are this year's mulch, aeration and fall cleanup customers. A text before each season costs almost nothing.</li>
<li><strong>Google Maps.</strong> A homeowner searching "landscaper near me" sees three businesses in the map pack first. Your category, service area, photos and especially your Google reviews decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-landscapers", "how to rank higher on Google Maps for landscapers")}.</li>
</ul>
<p>Reviews are the part you can move fastest. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them; a landscaper's past-customer list works the same way.</p>

<h2>Where should a landscaper start after quitting shared leads?</h2>
<ol>
<li><strong>Answer every call, or text back fast.</strong> Spring calls come in while you're on a mower or a skid steer. Every source above is wasted if those calls go to voicemail.</li>
<li><strong>Follow up on every estimate.</strong> Going from 20% to 25% of estimates signed cuts your cost per job on every source by a fifth. See ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up")}.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> They feed both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure,</strong> usually Local Services Ads, because you pay per lead, not per click.</li>
<li><strong>Cut the lead site when the numbers say so.</strong> Keep it until your cost per signed job from other sources is lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the lead sources you own instead of rent: a managed Google Business Profile, Google review requests after every job, missed-call text-back, estimate follow-ups and past-customer campaigns, working alongside Jobber or whatever you schedule crews in. Review requests are {{PRICE:reviews}}, and you can call us to talk through which of your lead sources to keep.</p>
`,
    faq: [
      ["How can a landscaper get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, your Google Maps listing and website, Google Search ads, referrals and past customers, and yard signs and door hangers near jobs you've finished. Compare them by cost per signed job, not cost per lead."],
      ["How much do landscaping leads cost on Angi?", "Angi doesn't publish prices. One 2026 lead-generation guide put landscaping leads at about $15 to $50 each, usually shared with 3 or 4 contractors, and Thumbtack at about $10 to $35 per quote. Ask for current terms in writing."],
      ["How do I calculate cost per signed landscaping job?", "Divide your cost per lead by the share of leads that sign. Example: $35 per lead with 8 signed jobs per 100 leads is $35 divided by 0.08, about $438 per signed job."],
      ["Why do lead-site landscaping customers only want the cheapest price?", "Because the same request goes to several companies at once, so the homeowner is comparing quotes from the start. Leads from your own Google listing, referrals and neighbors usually called only you."],
      ["Are Google Local Services Ads cheaper than Angi for landscapers?", "Often per signed job. One agency's 2026 data put lawn care and landscaping Local Services leads around $40, and the homeowner chose you from a short list rather than being sent to several companies. Google doesn't publish prices."],
      ["Should I count maintenance customers differently?", "Yes. A weekly maintenance account that stays several seasons is worth far more than a one-time cleanup, so you can afford to pay more to win one. Track cost per signed customer and what each source's customers spend over a season."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for landscapers
  {
    slug: "local-services-ads-for-landscapers",
    path: "/guides/local-services-ads-for-landscapers",
    title: "Local Services Ads for Landscapers: Cost and When It Pays",
    description: "Google Local Services Ads for landscaping and lawn care: what leads cost, why spring prices rise, how reviews change your price, and the math to check it.",
    h1: "Google Local Services Ads for landscapers: what leads cost and when they pay",
    lede: "Google Local Services Ads let landscaping and lawn care companies pay per lead (a call, message or booking) instead of per click. One agency's 2026 data puts lawn care and landscaping leads around $40, with companies that have 100+ reviews paying far less than those under 40. They're worth it when you answer fast, your reviews hold up locally, and your cost per signed job comes in under your limit.",
    eyebrow: "Landscaping ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your landscaping company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google lists both "Landscaping services" and "Lawn care services" as Local Services Ads categories in the US. You pay for valid leads, including missed calls over 20 seconds during your hours. ${OLLY()}, saw about $40 a lead for lawn care and landscaping, $23 to $30 for companies with 100+ reviews and $80 or more for those under 40. That's well under landscaping Search ads at $117.92 a lead. Expect higher prices in the spring rush, and set your job types, area and hours carefully, because disputes are going away.</p></div>

<p>This is the landscaping version. For the sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can landscapers and lawn care companies use Local Services Ads?</h2>
<p>Yes. ${LSA_START()} lists "Landscaping services" and "Lawn care services" as separate US categories, with no state limit shown (some other categories are California and Florida only). Pick the one that matches most of your revenue. If you do weekly maintenance and installs, check which category covers the job types you want before you start, because you'll pay for the leads either way.</p>

<h2>How do Local Services Ads charge landscapers?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days</strong> from the same number or email.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule hits landscapers hard. Your crews are on mowers and trimmers all day, nobody hears the phone, and the homeowner waits 25 seconds before hanging up. You paid for that lead, and ${LSA_RANKING("Google's ranking page")} says unanswered calls can also hurt where you show. Our sibling guide on ${A("/guides/missed-call-cost-for-landscapers", "what missed calls cost landscapers")} covers the fix.</p>

<h2>What does a landscaping Local Services lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we found, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${OLLY("Olly Olly")} (updated July 2026)</td><td>Around $40, lawn care and landscaping</td><td>18 lawn care and tree accounts they manage, 60 days of data</td></tr>
<tr><td>${LGE("LeadGen Economy")} (2026)</td><td>$15 to $45</td><td>A vendor's range</td></tr>
<tr><td>For comparison: Google Search ads, landscaping (${LOCALIQ("LocaliQ")})</td><td>$117.92</td><td>Not Local Services Ads; 3,211 campaigns, April 2024 to March 2025</td></tr>
</tbody>
</table>
<p>Olly Olly also notes some Local Services leads aren't exclusive, so speed still matters.</p>

<h2>Why do Local Services leads cost more in spring?</h2>
<p>Because every landscaper in town raises budgets at the same time. ${LGE("LeadGen Economy")} says lead volume runs 200 to 400% above winter during peak spring weeks, with cost per lead 30 to 50% above baseline. That's one vendor's estimate, so check it against your own dashboard from last spring.</p>
<div class="callout"><p><strong>Example numbers:</strong> a $40 lead that's 50% higher at peak costs $60. If you sign 20% of leads, that's $40 ÷ 0.20 = $200 per job in a normal month and $60 ÷ 0.20 = $300 at the peak. Know your ceiling before spring so the dashboard doesn't decide for you.</p></div>
<p>When the schedule is full, lower the budget or pause rather than buying leads you can't book until June. The rest of spring is in our ${A("/guides/landscaping-spring-rush-playbook", "landscaping spring rush playbook")}.</p>

<h2>Is it worth it? Do the math per signed job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per signed job = what you spent ÷ jobs signed from the ads.</p>
<p><strong>Worked example (example numbers):</strong> you spend $2,000 in a month at $40 a lead: 50 leads. Eight are spam, wrong numbers or outside your area (Google may credit some), 12 want a one-time mow you don't do, and you sign 10 jobs from the other 30. $2,000 ÷ 10 = <strong>$200 per signed job</strong>. On a $1,500 job, that's about 13%.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per signed job × your lead-to-signed rate. If you'll pay $300 per job and sign 20% of leads (10 of 50), your ceiling is $60 a lead.</p></div>
<p>If a lead becomes a weekly maintenance account, count what they spend over the season, not just the first visit. To compare these ads with shared leads and referrals on the same math, see ${A("/guides/landscaping-leads-without-angi", "landscaping leads without Angi")}.</p>

<h2>Do Google reviews lower your Local Services price?</h2>
<p>They change where you show, and in Olly Olly's data they lined up with price. ${LSA_REVIEWS()} says reviews come from your Google Business Profile, and that star rating and number of reviews affect ranking. ${LSA_RANKING()} lists rating, review count, response time, photos and completed checks as profile quality, alongside your bid.</p>
<div class="callout"><p><strong>What the review gap costs (using Olly Olly's ranges):</strong> 50 leads at $30 (a company with 100+ reviews) = $1,500. The same 50 leads at $80 (under 40 reviews) = $4,000. That's $2,500 a month for the same number of calls.</p></div>
<p>Landscapers have an advantage here: the customer sees the finished yard the day you finish. A text with your Google review link that evening is easy to act on. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. How to do it: ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "how to get more Google reviews for landscapers")}.</p>

<h2>What happened to Google Guaranteed for landscapers?</h2>
<p>${G_BLOG()} said Google would replace Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge "starting in October"; ${SERT()} reported the switch as effective October 20, 2025. Per ${LSA_VERIFIED()}, the money-back guarantee ended for services booked from December 7, 2025, and Google says ranking isn't affected. If your trucks or website still say "Google Guaranteed", update them.</p>

<h2>Can you still dispute bad landscaping leads?</h2>
<p>Less than before. ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads. And ${LSA_MIGRATION()} moves Local Services Ads into Google Ads in phases: lawn care is named in the first US group from August 2026; landscaping isn't named, and later phases cover service-area businesses without storefronts (late 2026) and remaining categories (2027). After the move, manual lead disputes aren't supported, weekly budgets become daily averages, and one target cost per lead applies to the campaign. Your badge carries over.</p>
<ul>
<li><strong>Service area:</strong> only towns your crews actually reach on a route.</li>
<li><strong>Job types:</strong> switch off anything you don't do or won't do at the lead price.</li>
<li><strong>Hours:</strong> list only hours someone answers; use message leads for evenings and weekends, when homeowners plan projects.</li>
</ul>

<h2>When are Local Services Ads worth it for a landscaper?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered or texted back within minutes, even mid-route</td><td>Most daytime calls go to voicemail</td></tr>
<tr><td>Your Google reviews are close to the companies around you</td><td>You have a handful and competitors have hundreds</td></tr>
<tr><td>Cost per signed job stays under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You have room on the schedule</td><td>You're booked out for weeks</td></tr>
</tbody>
</table>
<p>If the ads are working, some landscapers add regular Google Search ads for install searches Local Services Ads don't cover, at a higher cost per lead.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our packages work on what these ads rank on: Google reviews after every job, a managed Google profile, and calls that get answered. Want to see how your reviews and profile compare with the landscapers you'd bid against? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Can landscaping companies use Google Local Services Ads?", "Yes. Google lists both Landscaping services and Lawn care services as Local Services Ads categories in the United States. Pick the category that covers the jobs you want, since you pay for the leads it sends."],
      ["How much do Local Services Ads cost for landscapers?", "Google doesn't publish prices. One agency's 2026 data from 18 lawn care and tree accounts put lawn care and landscaping leads around $40, with companies that had 100+ reviews paying $23 to $30 and those under 40 reviews paying $80 or more."],
      ["Why are Local Services leads more expensive in spring?", "More landscapers raise budgets at once. One vendor puts peak spring cost per lead 30 to 50% above baseline. Set the most you'll pay per signed job before spring, and lower the budget when your schedule is full."],
      ["Do I pay for missed calls from Local Services Ads?", "In some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and missed calls can hurt your ranking."],
      ["Can landscapers still dispute bad Local Services leads?", "Google no longer credits job types or areas you don't serve. Once your account moves into Google Ads (lawn care was in the first group from August 2026), manual disputes are no longer supported, so set job types, area and hours carefully."],
      ["Do reviews affect Local Services Ads for lawn care?", "Yes. Google says star rating and number of reviews affect ranking, and reviews come from your Google Business Profile. In one agency's data, companies with more reviews also paid much less per lead."],
    ],
  },

  // ---------------------------------------------------------------- 3. Landscaping marketing budget
  {
    slug: "landscaping-marketing-budget",
    path: "/guides/landscaping-marketing-budget",
    title: "Landscaping Marketing Budget: How Much to Spend, With Math",
    description: "How much a landscaping company should spend on marketing: work back from new-customer revenue to jobs, estimates, leads and cost per channel. Worked example.",
    h1: "How much should a landscaping company spend on marketing?",
    lede: "Published guidance for landscapers runs from about 3 to 10% of revenue, higher for new companies. A better answer comes from working backward: new-customer revenue ÷ average job = jobs, jobs ÷ close rate = estimates, estimates ÷ show rate = leads, and leads × cost per lead for each channel = your budget. Here's that worked through for a company that needs $300,000 of new work.",
    eyebrow: "Landscaping budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a landscaping budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 3 to 10% of revenue as a sanity check, not a target. Build the real number from the jobs you need. In the example below, $300,000 of new work at $1,500 a job needs 200 jobs, 572 estimates and about 817 leads, and a channel mix that costs about $32,800 a year, 5.5% of a $600,000 company. Raising your close rate from 35% to 40% cuts the leads you need to buy or earn by 67, about $3,700 a year. Fix answering and follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money turns into jobs. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the landscaping version, built from the job up.</p>

<h2>What percentage of revenue do landscapers spend on marketing?</h2>
<p>The published numbers vary a lot, and none come from a large independent survey:</p>
<ul>
<li>${JOBBER()} quotes a consultant: "Ideally we see companies spending 3–10% of their revenue on their marketing spend."</li>
<li>A framework from Landscape Contractor Marketing, summarized in ${WEBTONIC("Webtonic's 2026 roundup")}, suggests 7 to 10% for most companies, 5 to 8% for established companies holding steady, 12 to 20% for companies under two years old, and 1 to 2% at $10 million and up.</li>
</ul>
<p>Treat these as guardrails. What they mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>3%</th><th>5%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$300,000</td><td>$9,000 ($750/mo)</td><td>$15,000 ($1,250/mo)</td><td>$30,000 ($2,500/mo)</td></tr>
<tr><td>$750,000</td><td>$22,500 ($1,875/mo)</td><td>$37,500 ($3,125/mo)</td><td>$75,000 ($6,250/mo)</td></tr>
<tr><td>$1,500,000</td><td>$45,000 ($3,750/mo)</td><td>$75,000 ($6,250/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
</tbody>
</table>

<h2>Why maintenance revenue changes the percentage</h2>
<p>A landscaping company with 150 weekly maintenance accounts that renew every spring doesn't need to win that revenue again. Marketing has to replace the accounts you lose and bring in new installs, cleanups and enhancements. So build the budget from <strong>new-customer revenue</strong>, then check it against total revenue. That's why two landscapers with the same revenue can need very different budgets: one is mostly renewals, the other mostly one-off projects.</p>
<div class="callout"><p><strong>Example numbers:</strong> say you have 150 maintenance accounts and lose 15% a year to moves, sales and price shoppers. That's 150 × 0.15 = 22.5, so about <strong>23 accounts</strong> to win back before you grow at all. If each is worth $1,350 a season, that's about $31,000 of revenue your marketing has to replace every year just to stand still. Add it to your new-customer goal.</p></div>
<p>Keeping more accounts is often cheaper than winning new ones: a check-in text before renewal, a fast reply to complaints, and a crew that shows up on the same day each week all cut that 15%.</p>

<h2>What counts as landscaping marketing spend?</h2>
<p>Count everything you pay to get a homeowner or property manager to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any management fees.</li>
<li>Lead-site fees and memberships.</li>
<li>Website, hosting, and tools that answer, text and follow up.</li>
<li>Yard signs, truck wraps, door hangers and mailers.</li>
<li>Referral thank-yous.</li>
</ul>
<p>Decide once what goes in, and keep it the same every year so you can compare.</p>

<h2>Worked example: $300,000 of new landscaping work</h2>
<p>All numbers are <strong>example numbers</strong>. Say your company does $600,000 a year, half from maintenance accounts that renew, and you need $300,000 from new customers.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $300,000 ÷ $1,500 average job = <strong>200 jobs</strong>.</p>
<p><strong>Estimates needed:</strong> 200 ÷ 35% close rate = <strong>572 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 572 ÷ 70% of leads that reach an estimate = <strong>about 817 leads</strong>.</p>
<p><strong>Referral and repeat leads:</strong> say 35% = 286. That leaves <strong>531 leads</strong> to buy or earn.</p></div>
<p>Spread those 531 across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed $1,000/mo)</td><td>220</td><td>$54.55</td><td>$12,000</td></tr>
<tr><td>Google Local Services Ads</td><td>180</td><td>$45 (around $40 per ${OLLY("Olly Olly")}, plus spring)</td><td>$8,100</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$118 (${LOCALIQ("LocaliQ")} landscaping)</td><td>$7,080</td></tr>
<tr><td>Yard signs and door hangers near jobs</td><td>71</td><td>$28.17</td><td>$2,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(helps the rest close)</td><td>n/a</td><td>$3,600</td></tr>
<tr><td><strong>Total</strong></td><td><strong>531</strong></td><td></td><td><strong>$32,780 (5.5% of $600,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> 70 of the 200 jobs came from referrals and repeat customers, so the other 130 cost $32,780 ÷ 130 = <strong>about $252 per signed job</strong>, about 17% of a $1,500 job. If that's more than your margin allows, change the mix or the close rate. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Against new-customer revenue alone, the same $32,780 is about 11%. Neither number is wrong; just know which one you're quoting.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: close 40% of estimates instead of 35%.</p>
<ul>
<li>Estimates needed: 200 ÷ 0.40 = 500 (down from 572).</li>
<li>Leads needed: 500 ÷ 0.70 = 714 (down from 817).</li>
<li>Leads to buy or earn after 35% referrals (250): 464 (down from 531), so <strong>67 fewer</strong>.</li>
<li>The listing, website and tools cost the same either way, so the saving comes from the per-lead channels. Those averaged $17,180 ÷ 311 leads = about $55 a lead above, so 67 × $55 = <strong>about $3,700 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is follow-up. Homeowners often get more than one quote, especially for installs, and a polite check-back after the estimate keeps you in the running when they decide. See ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up")}, and for quotes from last season, ${A("/guides/revive-old-landscaping-estimates", "how to revive old landscaping estimates")}.</p>

<h2>How should a landscaping budget change through the year?</h2>
<p>Split it in two:</p>
<ul>
<li><strong>Always on:</strong> Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Spend more in late winter and the spring rush, less when the schedule is full.</li>
</ul>
<p>${LGE("One 2026 vendor guide")} suggests putting 150 to 180% of an average month's budget into May. Wherever your peak falls, don't spread the yearly number evenly. If you're in a cold climate, our ${A("/guides/landscaping-slow-season-marketing", "landscaping slow season marketing guide")} covers what to do with winter budget, and our ${A("/guides/home-service-marketing-calendar", "home-service marketing calendar")} lays out the year.</p>

<h2>Signs your landscaping budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have gaps in May and June, you can't name where last month's jobs came from, or one source brings almost everything.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, estimates go out with no follow-up, or cost per job keeps climbing while jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads other landscapers also get, while your reviews and past-customer list sit untouched.</li>
</ul>

<h2>Landscaping budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New, few reviews</td><td>More on paid leads (Local Services Ads), plus heavy review collection</td><td>Paid sources fill the schedule while the free ones build</td></tr>
<tr><td>Established, steady maintenance base</td><td>Google Maps, website pages, past-customer campaigns; ads to fill gaps</td><td>Owned sources get cheaper per job over time</td></tr>
<tr><td>Adding installs or new towns</td><td>Service and town pages, ads aimed at the new work</td><td>Your reputation there isn't built yet</td></tr>
</tbody>
</table>
<p>This is our rule of thumb, not survey data. To compare channels by cost per job, see ${A("/guides/landscaping-leads-without-angi", "landscaping leads without Angi")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a landscaping company spend on marketing?", "Published guidance runs from about 3 to 10% of revenue, with new companies often higher. Build the real number by working back from the new-customer revenue you need: jobs, estimates, leads, then cost per lead by channel."],
      ["How many landscaping leads do I need?", "Divide your new-customer revenue goal by your average job to get jobs, divide by your close rate to get estimates, then divide by the share of leads that reach an estimate. Example: 200 jobs at a 35% close rate and 70% show rate is about 817 leads."],
      ["Should maintenance revenue count in my marketing budget?", "Build the budget from the revenue you need from new customers, since renewing maintenance accounts don't need to be won again. Then check the total against your whole revenue so you know which percentage you're quoting."],
      ["What's a good cost per signed landscaping job?", "It depends on your average job and margin. Decide the most you'll pay per job first, then check each channel: cost per lead divided by the share of leads that sign. For maintenance accounts, compare it with what the customer spends over a season."],
      ["Should landscapers spend more in spring?", "Usually yes on ad spend, since that's when homeowners are planning and buying. Keep reviews, your Google profile and follow-up running all year, and lower ad spend once the schedule is full."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In the example, going from 35% to 40% of estimates signed cut the leads to buy or earn by 67, about $3,700 a year. Consistent estimate follow-up is the usual fix."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend landscaping company
  {
    slug: "chatgpt-recommend-landscaping-company",
    path: "/guides/chatgpt-recommend-landscaping-company",
    title: "Does ChatGPT Recommend Your Landscaping Company? Test It",
    description: "Check whether ChatGPT names your landscaping company: how AI assistants pick local landscapers, a 5-prompt self-test to run today, and what to fix first.",
    h1: "Does ChatGPT recommend your landscaping company? A 5-prompt test and what to fix",
    lede: "Ask ChatGPT for the best landscaper in your town and it usually names a few companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the landscapers it names tend to have strong Google reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for landscapers", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your landscaping company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews that mention the work, the same name, phone and towns everywhere, a page for each service you sell, and other local sites that mention you.</p></div>

<h2>How does ChatGPT pick a landscaping company?</h2>
<p>What OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers" and usually rewrites a question into one or more searches.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors," and "placement is not guaranteed."</li>
<li>To be cited, your website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone promising a guaranteed spot in ChatGPT is guessing. For how Google's own AI shows local businesses, see ${A("/guides/google-ask-maps-ai-mode-local-business", "Google's AI Mode and local businesses")}.</p>

<h2>The 5-prompt self-test for landscapers (15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode, using your town and company name.</p>
<ol>
<li><strong>"Who are the best landscaping companies in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"Who can install a paver patio and new plantings in [town]?"</strong> Swap in the install work you most want. AI favors companies whose site clearly says they do it.</li>
<li><strong>"Which lawn care companies in [town] are taking new weekly maintenance customers?"</strong> The recurring-revenue question.</li>
<li><strong>"Is [your company] a good landscaper? What do reviews say?"</strong> Does it know you, and is the summary fair?</li>
<li><strong>"Compare [your company] and [the company you lose bids to] for a backyard project in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each twice and score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Only when you typed your own name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old number, "mowing only" when you do hardscape</td></tr>
<tr><td>Review summary fair?</td><td>Matches recent reviews</td><td>Repeats one old complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a landscaper?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 3 calls a month start with an AI answer, you close 35% of them, and the average job is $1,500: 3 × 0.35 × $1,500 = <strong>$1,575 a month</strong>. If one of those becomes a weekly maintenance account that stays for years, it's worth more. Flip it: if a competitor is named instead, that's what goes to them. Use your own counts.</p></div>

<h2>Why isn't ChatGPT recommending my landscaping company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Few reviews, thin Google profile, one-page website</td><td>Complete your profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name or phone across listings, old truck number</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match</td></tr>
<tr><td>Described as "lawn service" when you do design-build</td><td>Website doesn't say what you do, where</td><td>One page each for maintenance, cleanups, hardscape, plantings, irrigation, with your towns</td></tr>
<tr><td>Competitor named from a "best landscapers" list</td><td>They're mentioned on other sites and you aren't</td><td>Chamber, BBB, supplier or manufacturer installer finders, local sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews</td><td>Ask every customer for a Google review; reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or puts text in images</td><td>Allow Googlebot and OAI-SearchBot; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Right primary category, every service listed, real before-and-after photos, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-landscapers", "Google Business Profile for landscapers")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that name the job and town ("new paver patio and beds in Maple Grove, crew cleaned up every day") give AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "how to get more Google reviews for landscapers")}.</li>
<li><strong>Clear service pages.</strong> Plain answers to homeowners' questions on pages with your name and town. If your site can't do this, see ${A("/guides/landscaping-website-cost", "what a landscaping website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Local association memberships, supplier installer listings, a sponsorship that gets written up.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers these steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about landscaping?</h2>
<p>They ask the questions before the call, and AI answers with whatever pages explain it best. These are worth a plain-words page each, written for your area:</p>
<ul>
<li>How much does a paver patio cost in [town]? (A real range, and what moves it: size, base prep, access, material.)</li>
<li>When is the best time to plant, seed or lay sod here?</li>
<li>How much does weekly lawn maintenance cost, and what's included?</li>
<li>Do I need a permit for a retaining wall? (Point to your town's rules; don't guess.)</li>
<li>How long does a backyard project take, and do I need to be home?</li>
<li>Which plants and grasses do well in [town] with little watering?</li>
</ul>
<p>Answer with real ranges and local detail. A page that says "patios in our area usually run between X and Y, and here's what pushes a job to the top of that range" is far more useful to a homeowner, and to an AI summarizing it, than "contact us for a free quote."</p>

<h2>What happens after AI names you?</h2>
<p>The homeowner still has to reach you. AI answers can include a phone number or map listing for each company named. If that call goes to voicemail while your crew is mid-route, they tap the next name. And a homeowner planning a backyard on a Sunday evening is asking when nobody is in the office. Being recommended only pays if calls get answered or texted back within minutes.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New website pages have to be crawled and indexed before Google or ChatGPT's search partners can use them, and reviews build up over months. Run the same 5 prompts once a month, write down who gets named, and judge by the trend rather than one answer. Late winter is a good time to start, so the work is in place before the spring rush.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on, for {{PRICE:aeo}}. Nobody can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local landscaping companies?", "Yes, when it searches the web it often names a few local landscapers. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my landscaping company?", "Open ChatGPT in a private window with web search on and ask who the best landscapers in your town are, who installs the work you want, which lawn care companies take new maintenance customers, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my landscaping company?", "Usually because there's little about you online to find: few reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other local sites. A site that blocks OpenAI's search crawler can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews help a landscaper show up in AI answers?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that name the job and town give AI tools better material."],
      ["Is AI search optimization different from SEO for landscapers?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear service pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
