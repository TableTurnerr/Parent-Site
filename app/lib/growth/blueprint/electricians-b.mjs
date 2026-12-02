// Electrician "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint (roofing-b.mjs and
// roofing-d.mjs) in an electrician's own words: small service tickets ($350 example), the occasional panel or generator
// job that makes the month, storm outage weeks, calls missed from an attic or crawlspace.
// Each page answers one money question an electrical contractor searches, does the math with the owner's own numbers,
// and links the existing generic or electrician page instead of repeating it.
//
// Queries targeted and intent:
// 1. electrician-leads-without-angi: "electrician leads without Angi", "electrical leads without HomeAdvisor", "is Angi
//    worth it for electricians", "how much do electrical leads cost", "best lead sources for electricians". Intent: an
//    electrician paying for shared leads wants cheaper sources and a way to compare them. Angle: cost per booked job
//    against a small service ticket, plus which sources bring the panel and generator work. Sits next to (and links)
//    electrician-marketing-ideas (ranks ideas), angi-vs-thumbtack-vs-homeadvisor (how lead sites charge) and
//    exclusive-vs-shared-leads.
// 2. local-services-ads-for-electricians: "electrician local services ads cost", "google guaranteed electrician",
//    "google verified electrician", "electrical LSA cost per lead", "LSA vs google ads electrician". Intent: an
//    electrician deciding whether to start or keep Local Services Ads. Setup steps live in
//    local-services-ads-for-contractors and trade-by-trade prices in google-local-services-ads-cost-per-lead; this page
//    is the electrical math (cheap leads, small tickets, missed calls from the attic, storm-week budgets, job types)
//    and electrical's move into Google Ads.
// 3. electrician-marketing-budget: "electrician marketing budget", "how much should an electrical contractor spend on
//    marketing", "electrical contractor marketing percentage". Intent: an owner wants a number and a way to check it.
//    Angle: work back from the revenue goal with two kinds of work (service calls and bigger projects). General
//    benchmarks live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-electrician: "does chatgpt recommend my electrical company", "AI search for electricians", "AEO
//    for electricians", "how to show up in chatgpt electrician". Intent: an owner heard customers ask ChatGPT for an
//    electrician and wants to know if they show up, how AI picks names (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - LocaliQ 2025 home-services search benchmarks: electricians & electrical contractors CPC $12.18, CTR 5.15%, CVR 9.08%,
//   CPL $93.69; home-services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Fast Digital Marketing LSA cost page: SearchLight Digital LSA benchmark, February 2026 (888 contractors, $6.72M spend,
//   126,650 leads): electricians $39, all-trades average $53. The Media Captain (Aug 2025) has no electrician figure.
// - 99 Calls LSA cost per lead by industry (published May 7, 2026, updated Nov 29, 2026): electrical $35.70, Q1 2026.
// - Google Ads help, Local Services migration (support.google.com/google-ads/answer/17213585): "Electrical" is in the
//   first US group (August 2026); manual disputes end, weekly budgets become daily averages (monthly cap = daily x 30.4),
//   manual bidding ends, one campaign-level target CPA, Google Verified badge carries over.
// - PipelineOn "Local Service Ads for electricians" (June 6, 2026, updated Nov 22, 2026): example job types (urgent
//   electrical repair, panel replacement or upgrade, EV charger installation); generator work depends on location.
// - The Valley Marketing Group (June 23, 2026): Angi electrical leads $18-$70 (citing LeadTruffle and 7ten Marketing),
//   standard leads sold to 3-8 contractors, ~$300/yr membership (their uncited figure).
// - Webtonic electrical digital marketing statistics (July 22, 2026, updated Oct 9, 2026): 5-10% of gross revenue
//   (credited to Elev8 Operations, 2026). Its 43.4% LSA close rate and $1,434 ticket were not used: secondary sources
//   disagree on the sample (888 vs 112 accounts) and figures (43.4% vs 43.9%, $1,434 vs $1,826).
// - Fixr electrician cost guide (updated January 31, 2025): $176-$327 per visit, $70-$131 an hour, panel replacement
//   $1,325-$2,466, generator installation $5,505-$10,245.
// - Re-used, not re-fetched here (read 2026-12-02 by the roofing batch, links kept): Google Local Services pages on
//   lead charging (7195435: 20-second missed-call rule, 15-day repeat rule), ranking (7527305), reviews (7496631), lead
//   credits (15100654), Google Verified (16498018), Google's Aug 20, 2025 blog post and Search Engine Roundtable on the
//   Oct 20, 2025 switch; OpenAI ChatGPT search help (9237897); Google "AI features and your website"; BrightLocal Local
//   Consumer Review Survey 2026 (45% use AI for local recommendations, 82% read AI review summaries); Lilach Bullock AI
//   Overviews study (88% of local-service searches).
// Left out as unverifiable: HomeAdvisor and Angi electrician job prices (pages returned 403), HomeGuide rates (403),
// any LSA booking-rate figure for electricians, any figure on how much generator or outage demand rises after a storm,
// the SBA "7-8%" budget claim, any claim about exactly how ChatGPT ranks businesses. All booking rates, call counts and
// job mixes in the math are labeled example numbers. The $350 average job, 40 calls a week and 50% booking rate are the
// electrician example inputs from app/lib/trade-presets.ts.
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
const FASTDM = (t = "the SearchLight Digital benchmark compiled by Fast Digital Marketing") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const NINETY9 = (t = "99 Calls' Q1 2026 report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const PIPELINEON = (t = "PipelineOn's electrician LSA guide") => A("https://pipelineon.com/blog/local-service-ads-electrician/", t);
const VALLEY = (t = "a June 2026 breakdown by The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/homeadvisor-angi-cost-per-lead-contractors-2026/", t);
const WEBTONIC = (t = "Webtonic") => A("https://www.webtonic.io/blog/electrical-services-digital-marketing-statistics", t);
const FIXR = (t = "Fixr's electrician cost guide") => A("https://www.fixr.com/costs/electrician", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Electrician leads without Angi
  {
    slug: "electrician-leads-without-angi",
    path: "/guides/electrician-leads-without-angi",
    title: "Electrician Leads Without Angi: Cost per Booked Job",
    description: "How to get electrician leads without Angi or HomeAdvisor: compare Local Services Ads, Google Maps, referrals and realtors by cost per booked job, with math.",
    h1: "Electrician leads without Angi or HomeAdvisor: judge every source by cost per booked job",
    lede: "You can get electrical leads without Angi or HomeAdvisor from Google Local Services Ads, your Google Maps listing, Google Search ads, past customers, and the realtors, property managers and builders who need an electrician every month. On a $350 service call, a cheap shared lead can eat most of the job. Divide what a lead costs by how often that kind of lead books, and you get the number to compare: your cost per booked job.",
    eyebrow: "Electrician leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your leads really cost per booked job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked job = cost per lead ÷ the share of those leads that book. A $45 shared lead that books 15% of the time costs $300 per job, which is most of a $350 service call. A $39 Local Services lead that books 45% of the time costs about $87. Your own Google Maps listing and repeat customers are usually cheaper still, and they're also where the panel upgrades and generator installs tend to come from. Most electricians who drop lead sites keep one measured paid source running while they build the free ones.</p></div>

<p>If you're searching for electrician leads without HomeAdvisor or Angi, you probably know the routine: a lead comes in for a ceiling fan, you call back from the truck eight minutes later, and the homeowner has already booked someone else. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or rank every marketing idea (see ${A("/guides/electrician-marketing-ideas", "electrician marketing ideas ranked by cost per booked job")}). It gives you one number to judge each lead source by, and shows why electrical work makes that number unforgiving.</p>

<h2>How do you work out cost per booked job for an electrician?</h2>
<p>The invoice shows cost per lead. That's the wrong number to judge by, because a homeowner who called you directly books far more often than one sent to several electricians at once. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book.</p>
<p><strong>Worked example (example numbers):</strong> say you pay $45 a lead. Of 100 leads, 15 book a job. $45 ÷ 0.15 = <strong>$300 per booked job</strong>. If your average service ticket is $350 (our example average, close to the top of the $176 to $327 per visit in ${FIXR()}, updated January 2025), that lead source has taken $300 of a $350 job before you've paid for wire, breakers, the truck or yourself.</p></div>
<p>That's the electrical problem in one line. A roofer can absorb a pricey lead on a big job. An electrician whose average ticket is a few hundred dollars can't, unless some of those leads turn into bigger work. So track two things for every lead source: how often it books, and how often it turns into a panel, a generator, an EV charger or a rewire.</p>

<h2>Is Angi or HomeAdvisor worth it for electricians?</h2>
<p>Sometimes, for a new shop with no reviews and gaps in the schedule. ${VALLEY()} put Angi electrical leads at $18 to $70 each (citing LeadTruffle and 7ten Marketing), said standard Angi leads are sold to 3 to 8 contractors at once, and gave a membership fee of roughly $300 a year (their figure, with no source given). Angi doesn't publish a price list, so ask for current terms in writing.</p>
<p>The cheap end of that range is what makes it tempting. But a lead sold to five electricians is a race to the phone, and on small jobs the winner is often whoever quotes lowest. Our guide on ${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why lead-site customers only want the cheapest price")} goes into that.</p>
<p>Where shared leads still make sense: you're brand new, you can call back within minutes every time, and you treat them as a bridge while you build the sources below.</p>

<h2>Electrical lead sources compared by cost per booked job</h2>
<p>The cost-per-lead figures are from the sources named. The booking rates are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example booking rate</th><th>Cost per booked job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>$18 to $70 (Valley Marketing Group, June 2026)</td><td>15%</td><td>$45 ÷ 0.15 = $300</td><td>Up to seven other electricians</td></tr>
<tr><td>Google Local Services Ads</td><td>$39 (${FASTDM("SearchLight Digital, Feb 2026")}); $35.70 (${NINETY9("99 Calls, Q1 2026")})</td><td>45%</td><td>$39 ÷ 0.45 = about $87</td><td>Nobody: the homeowner tapped you</td></tr>
<tr><td>Google Search ads</td><td>$93.69 for electricians (${LOCALIQ("LocaliQ, 2025")})</td><td>30%</td><td>$93.69 ÷ 0.30 = about $312</td><td>Nobody, but they may call two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $800 a month ÷ 20 calls = $40</td><td>55%</td><td>$40 ÷ 0.55 = about $73</td><td>Nobody</td></tr>
<tr><td>Past customers</td><td>A text to your list. Example: close to $0</td><td>High: they already trust you</td><td>Close to $0</td><td>Nobody</td></tr>
<tr><td>Realtors, property managers, builders</td><td>Your time and a fast turnaround</td><td>Steady repeat work</td><td>Mostly your time</td><td>Whoever else they have on speed dial</td></tr>
</tbody>
</table>
<p>Two honest notes. Local Services Ads for electrical are cheap by home-services standards: SearchLight's all-trades average in the same February 2026 data was $53 a lead. And Search ads look expensive per lead, but they reach people searching for "panel upgrade" or "generator installer", which are bigger tickets than the average call. Judge them on the jobs they bring, not just the count.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=electricians", "cost per lead calculator, preloaded for electricians")} does the division for you.</p>

<h2>Which sources bring panel upgrades and generator jobs?</h2>
<p>Here's what makes electrical different from most trades. ${FIXR("Fixr")} lists a panel replacement at $1,325 to $2,466 and a generator installation at $5,505 to $10,245. One of those can be worth more than a week of service calls. They rarely come from a stranger on a lead site. They come from people who already trust you: the customer whose outlets you fixed last spring, the realtor whose buyer's inspection flagged an old panel, the neighbor who saw your truck.</p>
<div class="callout"><p><strong>Example numbers:</strong> say 1 in 12 booked service calls from your own customers turns into a $2,000 panel job later, but only 1 in 40 from shared leads does. Per 100 booked jobs, that's about 8 panels ($16,000) versus 2 or 3 ($5,000). Same number of service calls; very different year.</p></div>
<ul>
<li><strong>Past customers:</strong> a short text once or twice a year ("Lost power in the last storm? Ask us about a generator") costs almost nothing and reaches people who already have your number.</li>
<li><strong>Realtors and home inspectors:</strong> inspection reports flag old panels, ungrounded outlets and missing GFCI protection. The electrician who turns those around before closing gets called again.</li>
<li><strong>Property managers and builders:</strong> steady, repeat work. They care most about whether you answer and show up when you said you would.</li>
<li><strong>Google Maps:</strong> someone searching "electrician near me" sees three businesses in the map pack first. Your category, service area, photos and especially your Google reviews decide who's there. Checklist: ${A("/guides/how-to-rank-higher-on-google-maps-for-electricians", "how to rank higher on Google Maps for electricians")}.</li>
</ul>
<p>Reviews are the part you can move fastest. ${A("/results/presidential-roofing", "Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them; an electrician who finishes several jobs a day has more chances to ask than a roofer does.</p>

<h2>What about exclusive electrical leads?</h2>
<p>Some sellers offer exclusive leads or booked appointments. They cost more per lead, and the same formula tells you whether they're worth it. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per booked job × the share of leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $100 per booked service call and a seller's leads book 40% of the time, you can pay up to $100 × 0.40 = <strong>$40 a lead</strong>. At $75 a lead you'd need a 75% booking rate to break even on service work, so only buy at that price if a good share are panel or generator jobs.</p></div>
<p>Before you sign, ask in writing: how leads are generated, whether anyone else gets the same homeowner, what counts as a bad lead and how refunds work, and whether there's a minimum spend. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper on the trade-off.</p>

<h2>Where should an electrician start if they quit shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> You're in an attic or a crawlspace half the day. Every source above is wasted if the call goes to voicemail. See what that costs in ${A("/guides/missed-call-cost-for-electricians", "the missed-call cost guide for electricians")}.</li>
<li><strong>Start tracking where every job comes from.</strong> Ask every caller how they found you and note it next to their name.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most electricians that's Local Services Ads, because you pay per lead and electrical leads are among the cheaper ones. Our ${A("/guides/local-services-ads-for-electricians", "Local Services Ads guide for electricians")} covers the settings and the math.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per booked job from other sources is clearly lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, quote follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you'd rather keep running jobs in Jobber, Housecall Pro or ServiceTitan, that's fine: those organize the work you have, and we focus on bringing in more of it.</p>
`,
    faq: [
      ["How can an electrician get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, your Google Maps listing and website, Google Search ads, past customers, and relationships with realtors, home inspectors, property managers and builders. Compare them by cost per booked job, not cost per lead."],
      ["How do I calculate cost per booked job?", "Divide your cost per lead by the share of leads that book. Example: $45 per lead with 15 booked jobs per 100 leads is $45 divided by 0.15, which is $300 per booked job."],
      ["How much do electrical leads cost on Angi?", "Angi doesn't publish prices. A June 2026 breakdown by The Valley Marketing Group put electrical leads at about $18 to $70 each, sold to 3 to 8 contractors, plus a membership fee of roughly $300 a year. Ask for current terms in writing."],
      ["Are Local Services Ads cheaper than Angi for electricians?", "Often per booked job. SearchLight Digital's February 2026 benchmark put electrician Local Services leads at $39 and 99 Calls put them at $35.70 in Q1 2026, and the homeowner chose you rather than being sent to several electricians."],
      ["Why are shared leads hard for electricians?", "Because the average job is small. At a $350 service call, a $45 lead that books 15% of the time costs $300 per job. Bigger jobs like panels and generators mostly come from people who already trust you, not from shared leads."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews, past-customer list and referral relationships, then cut it when your cost per booked job elsewhere is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for electricians
  {
    slug: "local-services-ads-for-electricians",
    path: "/guides/local-services-ads-for-electricians",
    title: "Local Services Ads for Electricians: Cost and Worth It?",
    description: "Local Services Ads for electricians: what electrical leads cost, the missed-call rule, job types, the Google Verified badge and when LSA pays on small jobs.",
    h1: "Google Local Services Ads for electricians: what leads cost and when they pay",
    lede: "Google Local Services Ads charge electricians per lead (a call, message or booking), not per click. Recent agency data puts electrical leads at about $36 to $39, among the cheapest of any trade; Google publishes no prices. They pay when you answer fast, switch off the job types you don't want, and your Google reviews hold up against the electricians around you.",
    eyebrow: "Electrician ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your electrical business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during your business hours. Electrical leads ran $39 in SearchLight Digital's February 2026 benchmark and $35.70 in 99 Calls' Q1 2026 data, against $93.69 a lead for electrician Search ads. Google replaced Google Guaranteed with one Google Verified badge in October 2025. Your rating and number of Google reviews affect where you show. Electrical is in the first group moving into Google Ads (from August 2026), after which manual lead disputes end, so set job types, area and hours carefully.</p></div>

<p>This is the electrician version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge electricians?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email contacting you again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls, but not always.</li>
</ul>
<p>That missed-call rule hits electricians hard. You're in an attic pulling wire or have both hands in a live panel, the phone buzzes, the homeowner waits 25 seconds and hangs up. You've paid for a lead you never spoke to, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show. Our ${A("/guides/missed-call-cost-for-electricians", "missed-call cost guide for electricians")} does that math.</p>

<h2>What does an electrician Local Services Ads lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Electrical cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>SearchLight Digital (via ${FASTDM("Fast Digital Marketing")})</td><td>$39 (February 2026)</td><td>888 contractors, 126,650 leads across trades; all-trades average $53</td></tr>
<tr><td>${NINETY9()}</td><td>$35.70 (January to March 2026)</td><td>One agency's accounts, 3,367 leads across trades</td></tr>
<tr><td>For comparison: Google Search ads, electricians (${LOCALIQ("LocaliQ")})</td><td>$93.69</td><td>Not Local Services Ads; April 2024 to March 2025; home-services median $90.92</td></tr>
</tbody>
</table>
<p>Your real number depends on your town, the job types you leave on and the season. Expect it to move when outages or storms send more homeowners searching at once.</p>

<h2>Is it worth it on a $350 service call? Do the math per booked job</h2>
<p>Cheap leads still have to beat a small ticket. Here's the check, with the electrician example numbers our free tools use.</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = monthly spend ÷ booked jobs.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,600 in a month at $40 a lead: 40 leads. Six are spam, wrong numbers or out of area (Google may credit some of those). Of the 34 real ones you book half, matching a 50% booking rate: 17 jobs. At a $350 average, that's 17 × $350 = $5,950 in work. $1,600 ÷ 17 = <strong>about $94 per booked job</strong>, or 27% of a $350 call.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × your booking rate. If you'll pay $100 per job and book 50% of leads, your ceiling is $50 a lead.</p></div>
<p>27% of a service call is a lot. What makes the ads pay is the job that follows: if 2 of those 17 customers come back for a panel replacement (Fixr lists $1,325 to $2,466, ${FIXR("updated January 2025")}), the month looks very different. So mark every lead in your CRM or a spreadsheet: booked or not, and what it turned into. To compare Local Services Ads with shared leads and referrals on the same math, see ${A("/guides/electrician-leads-without-angi", "electrician leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep electrical lead costs down</h2>
<p>Most wasted Local Services spend comes from settings, not the price per lead:</p>
<ul>
<li><strong>Job types:</strong> ${PIPELINEON()} lists urgent electrical repair, panel replacement or upgrade, and EV charger installation as examples, and says generator work depends on what's offered where you are. Check the list in your own account and switch off anything you don't do.</li>
<li><strong>Service area:</strong> list the towns you'll actually drive to for a $350 call. Google no longer credits leads outside your area if you left that area on.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. If you advertise 24/7 emergency service, make sure a person or an answering system really takes those calls; outside your hours, message leads let people reach you, usually for less.</li>
<li><strong>Budget by season:</strong> raise it ahead of storm season and during outage weeks if you have the crew; lower it when you're booked out.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed, Google Screened and License Verified by Google, with one Google Verified badge. ${SERT()} reported the switch as effective October 20, 2025. ${LSA_VERIFIED()} adds:</p>
<ul>
<li>Advertisers who already met the checks got the new badge automatically. New advertisers get it by completing screening.</li>
<li>The money-back guarantee is gone. Customers could only claim for services booked through the ads before December 7, 2025.</li>
<li>Google says ranking isn't affected by the change.</li>
</ul>
<p>If your website, van or invoices still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for electrician Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews live in your Google Business Profile, and star rating and number of reviews affect how you rank. ${LSA_RANKING()} also counts response time, photos and completed checks, next to your bid and how responsive you are.</p>
<p>Electricians have an advantage here: you finish several jobs a day, so you have more chances to ask than trades that do one big job a week. A text with your direct Google review link the evening of the job is easy to act on. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. See ${A("/guides/how-to-get-more-google-reviews-for-electricians", "how to get more Google reviews for electricians")}.</p>
<p>Not sure how your reviews and profile compare with the electricians you'd be bidding against? Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows you before you spend a dollar on ads.</p>

<h2>Can electricians still dispute bad leads?</h2>
<p>Less than before. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads and may credit poor-quality, duplicate or invalid ones automatically. Two changes limit that:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads.</li>
<li>${LSA_MIGRATION()} lists electrical in the first group of US home-service advertisers moving Local Services Ads into Google Ads, starting August 2026. After the move, manual lead disputes are no longer supported, weekly budgets become daily averages, manual bidding ends and there's one target cost per lead for the campaign. Your Google Verified badge carries over.</li>
</ul>

<h2>When are Local Services Ads worth it for an electrician, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even when you're on a job</td><td>Most calls go to voicemail during the day</td></tr>
<tr><td>Your Google rating and review count are close to the electricians around you</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>Your cost per booked job beats your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You want residential service, panels and EV chargers in a set area</td><td>Most of your work is new construction or commercial bids</td></tr>
</tbody>
</table>
<p>If the ads work, many electricians add Search ads for searches Local Services Ads don't cover. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our other packages cover what these ads rank on: Google review requests after every job, a managed Google Business Profile, and calls that get answered. AI answering, which picks up when you're in an attic or on another call, costs {{PRICE:ai}}.</p>
`,
    faq: [
      ["How much do Local Services Ads cost for electricians?", "Google doesn't publish prices. SearchLight Digital's February 2026 benchmark put electrician leads at $39, and 99 Calls reported $35.70 for Q1 2026. Prices vary by town, job type and season."],
      ["Do electricians pay for missed calls on Local Services Ads?", "In some cases, yes. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. Missed calls can also hurt your ranking."],
      ["Is Google Guaranteed still available for electricians?", "No. Google replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge starting October 2025, and ended the money-back guarantee for services booked from December 7, 2025."],
      ["Are Local Services Ads worth it on small electrical jobs?", "They can be. At $40 a lead and a 50% booking rate, a booked job costs about $80 in leads, or around $94 once spam and wrong numbers are counted. They pay best when some of those customers come back for panels, EV chargers or generators."],
      ["Can electricians still dispute Local Services Ads leads?", "Google may credit invalid leads automatically, but it no longer credits job type or area not serviced. Electrical is in the first group moving into Google Ads from August 2026, and manual disputes are not supported after the move."],
      ["Do Google reviews affect Local Services Ads ranking?", "Yes. Google says star rating and number of reviews affect how you rank, and the reviews come from your Google Business Profile. Response time, photos and completed checks count too, alongside your bid."],
    ],
  },

  // ---------------------------------------------------------------- 3. Electrician marketing budget
  {
    slug: "electrician-marketing-budget",
    path: "/guides/electrician-marketing-budget",
    title: "Electrician Marketing Budget: How Much to Spend, With Math",
    description: "How much an electrical contractor should spend on marketing: work back from your revenue goal to service calls, projects, leads and a budget per channel.",
    h1: "How much should an electrician spend on marketing?",
    lede: "Marketing vendors usually say 5 to 10% of revenue for electrical contractors. A better answer comes from working backward from the jobs you need: service calls and bigger projects, the leads each one takes, and what those leads cost by channel. Here's that worked through for a $600,000 goal from new work.",
    eyebrow: "Electrician budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want an electrical marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 10% of revenue as a sanity check, not a target. Build the real number from the jobs you need: in the example below, $600,000 of new work (1,000 service calls plus 100 bigger projects) needs about 2,180 leads, and a channel mix that costs about $50,800, or 8.5% of revenue. Booking 55% of service calls instead of 50% cuts the leads you need to buy or earn by 118. Fix answering and follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into booked jobs. For general benchmarks across trades and growth stages, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This is the electrician version, built from the job up.</p>

<h2>What percentage of revenue do electricians spend on marketing?</h2>
<p>${WEBTONIC()} cites 5 to 10% of gross revenue for electrical contractors (credited to Elev8 Operations, 2026). Most other figures you'll find come from agencies too. No large, independent survey of what electricians actually spend exists, so treat every range as a guardrail.</p>
<p>What those percentages mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>7%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$400,000</td><td>$20,000 ($1,667/mo)</td><td>$28,000 ($2,333/mo)</td><td>$40,000 ($3,333/mo)</td></tr>
<tr><td>$800,000</td><td>$40,000 ($3,333/mo)</td><td>$56,000 ($4,667/mo)</td><td>$80,000 ($6,667/mo)</td></tr>
<tr><td>$1,500,000</td><td>$75,000 ($6,250/mo)</td><td>$105,000 ($8,750/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for an electrical contractor?</h2>
<p>Count everything you pay to get a customer to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any management fees.</li>
<li>Shared or exclusive leads and lead-site memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Van wraps, yard signs, door hangers and mailers.</li>
<li>Thank-you gifts for referrals and anything you spend keeping realtors, inspectors and property managers sending work.</li>
</ul>
<p>Decide once what goes in and keep it the same every year so you can compare.</p>

<h2>How to build an electrician marketing budget from your revenue goal</h2>
<p>Electrical work comes in two shapes, so plan them separately:</p>
<ol>
<li><strong>Service calls:</strong> outlets, breakers, fans, fixtures, troubleshooting. High volume, small ticket. Our example average is $350, close to the top of the $176 to $327 per visit in ${FIXR()} (updated January 2025).</li>
<li><strong>Projects:</strong> panel upgrades, generators, EV chargers, rewires. Fewer jobs, bigger tickets. Fixr lists panel replacement at $1,325 to $2,466 and generator installation at $5,505 to $10,245.</li>
</ol>
<p>For each, you need the revenue goal, the average job, your booking or close rate, and cost per lead by channel.</p>

<h2>Worked example: a $600,000 electrical goal</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Service calls:</strong> $350,000 ÷ $350 = <strong>1,000 jobs</strong>. At a 50% booking rate, that's 1,000 ÷ 0.50 = <strong>2,000 leads</strong>, or about 40 calls a week.</p>
<p><strong>Projects:</strong> $250,000 ÷ $2,500 average = <strong>100 projects</strong>. At a 40% close rate, that's 250 estimates. Say half (125) come from service-call customers you already counted. The other 125 need new leads, and if 70% of project leads reach an estimate: 125 ÷ 0.70 = <strong>about 179 leads</strong>.</p>
<p><strong>Total:</strong> 2,000 + 179 = <strong>2,179 leads</strong>. Say 35% come from past customers and referrals (763). That leaves <strong>1,416 leads</strong> to buy or earn.</p></div>
<p>Now spread those 1,416 across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed monthly cost)</td><td>650</td><td>about $22 ($1,200/mo)</td><td>$14,400</td></tr>
<tr><td>Google Local Services Ads</td><td>450</td><td>$40 (near the $35.70 to $39 agency figures)</td><td>$18,000</td></tr>
<tr><td>Google Search ads (panels, generators, EV chargers)</td><td>100</td><td>$94 (${LOCALIQ("LocaliQ")} electrician average, $93.69)</td><td>$9,400</td></tr>
<tr><td>Van, yard signs, realtor and property manager relationships</td><td>216</td><td>about $14</td><td>$3,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest book)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1,416</strong></td><td></td><td><strong>$50,800 (8.5% of $600K)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> you'd book 1,100 jobs in total. If about 65% of them come from the channels above (the same share as the leads), that's about 715 jobs, so $50,800 ÷ 715 = <strong>about $71 per booked job</strong>. Your blended average job is $600,000 ÷ 1,100 = about $545, so marketing takes about 13% of each job from those channels. If that's more than your margin allows, change the mix or the booking rate, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice what drives the total: the number of jobs, not the revenue. A shop that does mostly service calls needs far more leads per dollar of revenue than one doing generators, so its percentage runs higher. That's why a flat percentage can mislead you in either direction.</p>

<h2>Why booking rate matters more than budget</h2>
<p>Same example, one change: book 55% of service calls instead of 50%.</p>
<ul>
<li>Service leads needed: 1,000 ÷ 0.55 = 1,818 (down from 2,000).</li>
<li>Total leads: 1,818 + 179 = 1,997. After 35% from past customers and referrals (699), 1,298 to buy or earn, down from 1,416: <strong>118 fewer</strong>.</li>
<li>At the blended channel cost above ($44,800 ÷ 1,416 leads = about $31.64 a lead), that's <strong>about $3,700 a year</strong> you don't spend.</li>
</ul>
<p>Most of that gap is answering and follow-up. The call you miss while you're in a crawlspace is a lead you paid for and threw away (see ${A("/guides/missed-call-cost-for-electricians", "what missed calls cost an electrician")}). On projects, the shop that follows up on a panel or generator quote on day 2, day 5 and day 10 is often the one that gets it; ${A("/guides/electrical-estimate-follow-up", "electrical estimate follow-up")} has the texts.</p>

<h2>How should an electrical budget change through the year?</h2>
<p>Split it in two:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it ahead of storm season and during outage weeks when people think about generators and surge protection; lower it when you're booked out. ${A("/guides/electrician-storm-outage-playbook", "The storm outage playbook")} covers those weeks.</li>
</ul>
<p>Don't spread the yearly number evenly by month. Put the flexible money where the calls are.</p>

<h2>Where do electricians waste marketing money?</h2>
<p>Before raising the budget, check for these four leaks. They're common, and each one makes every channel cost more per job:</p>
<ul>
<li><strong>Paying for leads nobody answers.</strong> Local Services Ads charge for missed calls over 20 seconds in your business hours. If you're the only one on the phone and you're in a panel all morning, part of that budget is buying voicemails.</li>
<li><strong>Leaving job types and towns switched on that you don't want.</strong> A $40 lead for work you'll turn down is $40 gone.</li>
<li><strong>Quoting projects and never following up.</strong> A generator or panel quote that goes quiet is the most expensive lead you'll ever buy, because you paid for it and then did the site visit too.</li>
<li><strong>Ignoring the customers you already have.</strong> Every service call is a household that may need a panel, a surge protector or a generator later. A list you never text is a channel you paid for once and stopped using; ${A("/guides/revive-old-electrical-estimates", "reviving old electrical estimates")} shows what that list can still be worth.</li>
</ul>

<h2>Signs your budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> vans sit idle on weekdays, you can't say where last month's jobs came from, or one source brings almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, project quotes go out with no follow-up, or your cost per booked job climbs while the number of jobs stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to sources other electricians also get, while your Google reviews and past-customer list sit untouched.</li>
</ul>

<h2>Electrician marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews)</td><td>More on Local Services Ads, plus heavy review collection</td><td>Cheap paid leads fill the schedule while the free sources build</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>More on Google Maps, project pages and past-customer texts; ads to fill gaps</td><td>Repeat customers and referrals get cheaper per job over time</td></tr>
<tr><td>Pushing into panels, generators or EV chargers</td><td>Pages for each service, Search ads on those terms, quote follow-up</td><td>Bigger tickets justify pricier leads</td></tr>
</tbody>
</table>
<p>This is our rule of thumb, not survey data.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. Between them, they cover the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should an electrician spend on marketing?", "Agency figures for electrical contractors are usually 5 to 10% of revenue. Build the real number by working back from your goal: service calls and projects needed, leads needed at your booking rate, then cost per lead by channel."],
      ["How do I calculate how many leads my electrical business needs?", "Divide your service revenue goal by your average ticket to get jobs, then divide by your booking rate. Example: $350,000 at $350 a job is 1,000 jobs, and at a 50% booking rate that's 2,000 leads, about 40 a week. Do projects separately."],
      ["What is a good cost per booked job for an electrician?", "It depends on your average ticket and margin. On a $350 service call, many shops want lead costs well under $100 per booked job. Projects like panels and generators can carry a higher cost per job."],
      ["Should electricians spend more before storm season?", "Raise flexible ad spend ahead of storm season and during outage weeks if you have the crew to take the work, and keep your Google profile, reviews and follow-up running all year."],
      ["Is it better to raise my budget or my booking rate?", "Usually booking rate first. In a $600,000 example, going from 50% to 55% on service calls cut the leads to buy or earn by 118, about $3,700 a year. Answering every call is the usual fix."],
      ["Does a percentage of revenue work for electricians?", "As a check, yes. As a target, it can mislead, because a service-heavy shop needs far more leads per dollar than one doing generators and panels. Work from the number of jobs you need."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend electrician
  {
    slug: "chatgpt-recommend-electrician",
    path: "/guides/chatgpt-recommend-electrician",
    title: "Does ChatGPT Recommend Your Electrical Company? Check Now",
    description: "Find out if ChatGPT names your electrical company: how AI assistants pick local electricians, a 5-prompt self-test you can run today, and what to fix first.",
    h1: "Does ChatGPT recommend your electrical company? How AI picks electricians, and a 5-prompt test",
    lede: "Ask ChatGPT for a good electrician in your town and it will usually name a few companies, not a page of links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the electricians it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below today to see where you stand.",
    eyebrow: "AI search for electricians", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your electrical company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> more people now ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick an electrician?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search can work with other search providers, and usually rewrites the question into one or more searches.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results using multiple factors and says placement is not guaranteed.</li>
<li>To be cited, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible to show in Search, and lists keeping your Business Profile up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for electricians (15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best electricians in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"Half my house lost power and the breaker won't reset. Who should I call in [town] tonight?"</strong> The urgent version. If your site and profile never say whether or when you take urgent calls, the AI has nothing to point to.</li>
<li><strong>"Which electricians in [town] install whole-house generators and do panel upgrades?"</strong> The big-ticket question. Swap in EV chargers if that's your work.</li>
<li><strong>"Is [your company] a good electrician? What do reviews say?"</strong> Checks whether the AI knows you and whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the electrician you lose to most] for a panel upgrade in [town]."</strong> Shows what the AI thinks the other shop does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns, hours and services match today</td><td>Old phone, wrong town, "residential only" when you do commercial</td></tr>
<tr><td>Emergency info right?</td><td>Says when you take urgent calls</td><td>Says nothing, or claims 24/7 when you don't offer it</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to an electrician?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 4 calls a month start with an AI answer. At a 50% booking rate and a $350 average job: 4 × 0.50 × $350 = <strong>$700 a month</strong>, or $8,400 a year, before any of those customers comes back for a panel or generator. Flip it: if a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my electrical company?</h2>
<p>Match what you saw in the test to the likely cause:</p>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers electrical services")</td><td>Website doesn't say what you do, where</td><td>One page each for panel upgrades, generators, EV chargers, rewiring, lighting and emergency repair, with your towns</td></tr>
<tr><td>Competitor named from a "best electricians in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where people look: chamber of commerce, BBB, manufacturer installer finders, local news, sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Primary category "Electrician", every service listed, real photos of your work, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-electricians", "Google Business Profile for electricians")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those summaries come from your reviews, so recent ones that mention the job ("swapped our old panel in a day, pulled the permit, cleaned up") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-electricians", "how to get more Google reviews for electricians")}.</li>
<li><strong>Clear service pages.</strong> A customer's question answered in plain words, on a page with your name, town and license number. If your site can't do this, see ${A("/guides/electrician-website-cost", "what an electrician website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Generator or EV charger manufacturer installer listings, local association memberships, a community sponsorship that gets written up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do people ask AI about electrical problems?</h2>
<p>People don't only ask "who's the best electrician". They ask the questions that come before the call, and the AI answers with whichever pages explain it best, sometimes with a company's name attached. Each of these is worth a plain-words page on your site, written for your town:</p>
<ul>
<li>How much does a panel upgrade cost in [town], and how do I know if I need one?</li>
<li>Why does my breaker keep tripping?</li>
<li>Is a burning smell or a warm outlet an emergency? (Tell them plainly when to call right away.)</li>
<li>What size generator do I need, and what does installation involve?</li>
<li>Do I need a permit to install an EV charger in [town]?</li>
<li>How do I check that an electrician is licensed in my state?</li>
</ul>
<p>That last one works in your favor. A local electrician with a license number on the website, years of reviews and a real service area is what consumer advice tells people to look for.</p>

<h2>What happens after the AI names you?</h2>
<p>The customer still has to reach you. AI answers often include a phone number or map listing for each company named, and someone with half a house dark won't wait. If that call goes to voicemail while you're on another job, they tap the next name. See ${A("/guides/missed-call-cost-for-electricians", "what missed calls cost an electrician")} before you put work into being recommended.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local electricians?", "Yes, when it searches the web it often names a few local electricians. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my electrical company?", "Open ChatGPT in a private window with web search on and ask: who are the best electricians in your town, who to call tonight when power is out to part of the house, who installs generators and panels, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my electrical company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for electricians?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that mention the actual job give AI tools better material."],
      ["Is AI search optimization different from SEO for electricians?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer customers' questions directly."],
    ],
  },
];
