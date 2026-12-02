// Remodeling "blueprint" guides, batch B (added 2026-12-02). Copies the roofing families in roofing-b.mjs
// (leads without Angi, Local Services Ads, marketing budget) and roofing-d.mjs (ChatGPT) to remodeling, in a
// remodeler's own terms: big tickets, long decisions, couples deciding together, design consults, and the
// new-year and spring planning season.
//
// Queries targeted and intent:
// 1. remodeling-leads-without-angi: "remodeling leads without Angi", "remodeling leads without HomeAdvisor",
//    "is Angi worth it for remodelers", "best lead source for remodelers". Intent: a remodeler paying for shared leads
//    wants out without an empty calendar. Angle: cost per SIGNED remodel plus a 90-day plan to replace the lead site.
//    Prices by channel already live in remodeling-leads-cost and the ranked idea list in remodeling-marketing-ideas;
//    both are linked, not repeated.
// 2. local-services-ads-for-remodelers: "local services ads remodeling", "google local services ads bathroom
//    remodeling", "kitchen remodeling LSA cost per lead", "google verified remodeler". Intent: a remodeler deciding
//    whether to start or keep Local Services Ads. Angle: the remodeling categories, small-job leads at remodel prices,
//    the move into Google Ads (remodeling is not in the first wave), and the math per signed project.
// 3. remodeling-marketing-budget: "remodeling marketing budget", "how much should a remodeling company spend on
//    marketing". Intent: an owner wants a number and a way to check it. Angle: work back from the revenue goal with
//    remodeling tickets and close rates; percentages as a sanity check.
// 4. chatgpt-recommend-remodeling-company: "does chatgpt recommend remodeling contractors", "AI search for remodelers",
//    "how to show up in ChatGPT kitchen remodel". Intent: an owner heard homeowners ask AI for a remodeler and wants to
//    check whether they're named and what to fix.
//
// Sources read 2026-12-02 (WebFetch/WebSearch):
// - Google Local Services Ads categories (support.google.com/localservices/answer/6224841): "Bathroom remodeling",
//   "Kitchen remodeling", "General contractor" listed for the US.
// - Google Ads migration notice (support.google.com/google-ads/answer/17213585): first wave August 2026 names plumbing,
//   HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control, moving (no remodeling);
//   late 2026 service-area businesses without storefronts and custom setups; 2027 all remaining categories. Manual
//   disputes and manual max cost per lead end; one campaign-level target; separate campaigns per category suggested;
//   Google Verified badge transfers.
// - 99 Calls LSA cost per lead by industry (published May 7, 2026, updated Nov 29, 2026): general contracting $50.17,
//   Q1 2026, 3,367 leads, $176,892 spend. No kitchen or bath figure on the page.
// - LocaliQ home services search benchmarks (updated July 15, 2026; data April 2024 to March 2025, 3,211 campaigns):
//   Construction & Contractors (General) CPC $5.31, CVR 2.61%, CPL $165.67; home services median CPL $90.92.
// - Fixr remodeling leads page (2026 national averages): shared bath leads (2 to 3 contractors) $80 to $120, exclusive
//   $150 to $180. Fixr sells these leads.
// - Angi help center FAQ: up to five pros per request; lead fees vary by task, location and demand; charged whether or
//   not you open or respond.
// - Houzz "11 things to know" (2026 U.S. Houzz & Home Study, May 1, 2026, 2025 spend): kitchen median $24,000,
//   primary bath $15,000, guest bath $7,000, major kitchen $35,000 small / $55,000 large.
// - BuilderFunnel (Nov 18, 2026): remodelers budget 3 to 5% of revenue goal, cites a 2018 JLC report that the biggest
//   full-service remodelers average about 3%. (JLC pages returned 403, so the 3% is cited as BuilderFunnel's citation.)
// - BrightLocal Local Consumer Review Survey 2026 (Feb 11, 2026, 1,002 US adults): AI tools for local recommendations
//   6% -> 45%; 97% read reviews; 82% read AI review summaries.
// - OpenAI ChatGPT search help page; Google Search Central "AI features and your website".
// From the roofing research file (research/roofer-search-problems-2026-12-02.md) with its links: Google LSA charging,
// ranking, reviews, credits and Google Verified pages and announcement (read 2026-12-02 for roofing-b.mjs);
// HBR/Oldroyd speed-to-lead study; FTC $7.2M HomeAdvisor order (as cited by Hook Agency).
// Left out as unverifiable: any kitchen- or bath-specific LSA cost per lead (none published that we could fetch),
// JLC's Remodeling 550 figures read first-hand (403), an SBA marketing percentage, any claim about how many remodeling
// leads come in during January, any claim about how exactly ChatGPT ranks businesses.
// All close rates, call counts and channel splits in the math are labeled examples; the $25,000 job, 15 calls a week,
// 25% close rate and 1.5x planning-season lift match the remodeling preset in app/lib/trade-presets.ts.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google (read 2026-12-02)
const LSA_CATS = (t = "Google's list of Local Services categories") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
// OpenAI
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);

// Cost and benchmark sources (read 2026-12-02)
const CALLS99 = (t = "99 Calls' Q1 2026 Local Services Ads report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const LOCALIQ = (t = "LocaliQ's home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const FIXR = (t = "Fixr's page for remodelers") => A("https://www.fixr.com/pros/bathroom-remodeling-leads", t);
const ANGI_FAQ = (t = "Angi's own help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const HOOK_HA = (t = "Hook Agency's HomeAdvisor review") => A("https://hookagency.com/blog/home-advisor-reviews/", t);
const HOUZZ = (t = "the 2026 U.S. Houzz & Home Study") => A("https://www.houzz.com/magazine/11-things-to-know-about-home-renovations-today-stsetivw-vs~185079173", t);
const BUILDERFUNNEL = (t = "BuilderFunnel") => A("https://info.builderfunnel.com/how-much-should-i-spend-on-a-marketing-campaign-for-my-remodeling-business", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const HBR = (t = "a study of 2,241 US companies published in Harvard Business Review") => A("https://scholarsarchive.byu.edu/facpub/9711", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Remodeling leads without Angi
  {
    slug: "remodeling-leads-without-angi",
    path: "/guides/remodeling-leads-without-angi",
    title: "Remodeling Leads Without Angi: Cost Per Signed Project",
    description: "How remodelers get leads without Angi or HomeAdvisor: compare every source by cost per signed project, then a 90-day plan to replace the lead site safely.",
    h1: "Remodeling leads without Angi or HomeAdvisor: judge every source by cost per signed project",
    lede: "You can replace Angi and HomeAdvisor with Google Local Services Ads, your Google profile and project photos, designer and realtor referrals, and past clients. The way to choose is not the price of a lead but the cost per signed remodel: what a lead costs divided by how often that kind of lead signs. Here's the math, a side-by-side table, and a 90-day plan to switch without an empty calendar.",
    eyebrow: "Remodeling leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what each lead source really costs per remodel?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per signed remodel = cost per lead ÷ the share of those leads that sign. A $100 shared bathroom lead that signs 4% of the time costs $2,500 per project. A $50 Local Services lead that signs 8% of the time costs $625. Referrals, past clients and your own Google profile usually cost the least per project, but they take months to build. Keep one paid source you can measure while you build them, then cut the lead site when the numbers say so.</p></div>

<p>If you're searching for remodeling leads without Angi or HomeAdvisor, you already know the pattern: a bathroom lead comes in at 9pm, you call at 7am, and the homeowner has a consult booked with someone else. Or the lead turns out to be "replace one vanity" when you sell full remodels. This page doesn't list every channel's price (that's in ${A("/guides/remodeling-leads-cost", "remodeling leads cost by channel")}) or rank every marketing idea (see ${A("/guides/remodeling-marketing-ideas", "remodeling marketing ideas")}). It gives you one number to compare sources on, and a way off the lead sites.</p>

<h2>How do you work out cost per signed remodel?</h2>
<p>The invoice shows cost per lead. That's the wrong number for a remodeler, because a remodel goes through more steps than most trades: first call, phone screen, in-home consult, design or scope, written estimate, then a couple deciding together. Each step loses people. Measure the whole chain:</p>
<div class="callout"><p><strong>The formula:</strong> cost per signed remodel = cost per lead ÷ (share of leads you reach × share that book a consult × share that get an estimate × share of estimates that sign).</p>
<p><strong>Worked example (example numbers):</strong> you buy 100 shared leads at $100 each, $10,000 in total. You reach 40 of them. 20 book an in-home consult, 16 get a written estimate, and you sign 4 (25% of estimates, the example close rate in our free tools). That's 4 projects from 100 leads, a 4% lead-to-signed rate. $10,000 ÷ 4 = <strong>$2,500 per signed remodel</strong>. On an example $25,000 project, that's 10% of the job spent before a single cabinet is ordered.</p></div>
<p>Run the same chain on each source and the cheap lead is often the expensive one. If you don't know where your signed jobs came from, start there: ask every caller how they found you and write it next to their name (a notebook or your CRM is enough).</p>

<h2>Is Angi or HomeAdvisor worth it for remodelers?</h2>
<p>Sometimes, for a new company with an empty calendar and few reviews. Know what you're buying first. ${ANGI_FAQ()} says each homeowner request is matched with no more than five pros, that lead fees change based on the task, location and demand, and that you're charged for leads whether or not you open or respond to them. Angi doesn't publish a price list.</p>
<p>Remodeling makes shared leads harder than most trades. The homeowner isn't in a hurry, so they happily book three or four consults, and the job goes to whoever earns trust over several weeks, not whoever called first. You also pay remodel prices for leads that turn out to be a leaky faucet or a single tile repair. And the lead sites have a history: the FTC reached a $7.2 million order with HomeAdvisor in 2023 over how its leads were marketed to contractors (as cited in ${HOOK_HA()}).</p>
<p>Where shared leads still make sense: you're new, you can call back within minutes every time, and you treat them as a bridge while you build what's below.</p>

<h2>Remodeling lead sources compared by cost per signed project</h2>
<p>The cost-per-lead figures come from the sources named. The lead-to-signed rates are <strong>example numbers</strong> to show the math. Use your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-signed rate</th><th>Cost per signed remodel</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Shared lead sites (Angi, HomeAdvisor and others)</td><td>Shared bathroom leads $80 to $120 (${FIXR()}, 2026); Angi publishes no prices</td><td>4%</td><td>$100 ÷ 0.04 = $2,500</td><td>Up to four other pros</td></tr>
<tr><td>Exclusive lead sellers</td><td>Exclusive bathroom leads $150 to $180 (Fixr, 2026)</td><td>8%</td><td>$165 ÷ 0.08 = $2,063</td><td>Nobody, if the seller keeps its word</td></tr>
<tr><td>Google Local Services Ads</td><td>$50.17 for general contracting (${CALLS99()})</td><td>8%</td><td>$50 ÷ 0.08 = $625</td><td>Nobody: the homeowner picked you from a short list</td></tr>
<tr><td>Google Search ads</td><td>$165.67, "Construction & Contractors (General)" (${LOCALIQ()})</td><td>10%</td><td>$166 ÷ 0.10 = $1,660</td><td>Nobody, though they may click two or three ads</td></tr>
<tr><td>Google profile, project photos and website</td><td>Your monthly cost ÷ calls. Example: $1,200 ÷ 12 calls = $100</td><td>15%</td><td>$100 ÷ 0.15 = $667, falling as reviews grow</td><td>Nobody</td></tr>
<tr><td>Designer, showroom and realtor referrals</td><td>Your thank-you. Example: $500 per signed job</td><td>Paid only on a signed job</td><td>$500</td><td>Usually nobody</td></tr>
<tr><td>Past clients</td><td>A call, a card or a text</td><td>High: they've seen your work</td><td>Close to $0</td><td>Nobody</td></tr>
</tbody>
</table>
<p>A note on who publishes these: Fixr sells the leads it prices, 99 Calls is an agency reporting its own clients' data (3,367 leads in January to March 2026), and LocaliQ's figures are medians from 3,211 search campaigns between April 2024 and March 2025. In LocaliQ's data, general contractor clicks were cheap ($5.31) but only 2.61% of clicks became leads, because a lot of remodeling searches are people researching, not hiring.</p>
<p>Want this with your own numbers? The ${A("/tools/cost-per-lead-calculator?trade=remodeling", "cost per lead calculator, preloaded for remodeling")} does the division for every source side by side.</p>

<h2>Why referrals and past clients win per project</h2>
<p>A remodel means strangers in the house for weeks, a kitchen out of action and a lot of money. Couples want someone a friend has already let in. That's why the sources nobody else is sold usually sign at the highest rate:</p>
<ul>
<li><strong>Past clients:</strong> the family whose bathroom you did three years ago is often thinking about the kitchen now. A yearly call or text to everyone from the last five years costs almost nothing.</li>
<li><strong>Trade referrals:</strong> kitchen designers, cabinet shops, tile showrooms and realtors meet homeowners before they pick a contractor. Leave a photo book of finished jobs and make it easy to send people your way. Track who sent each signed job and thank them the same week.</li>
<li><strong>Neighbors:</strong> a courtesy letter before demo day (dumpster dates, work hours, your number) puts your name in front of houses with the same 25-year-old bathroom.</li>
<li><strong>Your Google profile:</strong> even a referred couple looks you up before they call. Project photos, the towns you serve and recent Google reviews are what they find. Checklist: ${A("/guides/google-business-profile-for-remodelers", "Google Business Profile for remodelers")}.</li>
</ul>

<h2>A 90-day plan to replace Angi without an empty calendar</h2>
<ol>
<li><strong>Weeks 1 to 2: stop losing the leads you already pay for.</strong> Answer or text back every call within minutes. In ${HBR()}, firms that responded to a web lead within an hour were about 7 times as likely to qualify it. If you can't pick up on site, a missed-call text-back (TableTurnerr sets one up that texts the caller, keeps the conversation going and tries to book a time) covers the gap. Couples often call in the evening, after the kids are in bed; see ${A("/guides/after-hours-calls-for-remodelers", "after-hours calls for remodelers")}.</li>
<li><strong>Weeks 1 to 4: track the source of every lead and every signed job.</strong> You can't cut a source you can't measure.</li>
<li><strong>Weeks 2 to 8: build the free sources.</strong> Ask every finished client for a Google review, add project photos weekly, call your past-client list, and visit two or three showrooms or designers.</li>
<li><strong>Weeks 4 to 12: turn on one paid source you can measure.</strong> For most remodelers that's Local Services Ads in the bathroom or kitchen remodeling category. Costs and settings: ${A("/guides/local-services-ads-for-remodelers", "Local Services Ads for remodelers")}.</li>
<li><strong>Day 90: compare and cut.</strong> If your cost per signed remodel from the other sources is lower and your schedule is full enough, pause the lead site. If not, keep it one more quarter.</li>
</ol>

<h2>What to ask any lead seller before you sign</h2>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per signed remodel × your lead-to-signed rate on that seller's leads.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $1,500 per signed project and a seller's leads sign 6% of the time, your ceiling is $1,500 × 0.06 = <strong>$90 a lead</strong>. At $165 a lead you'd need an 11% lead-to-signed rate to break even.</p></div>
<p>Ask in writing: how the leads are generated, how many other contractors get the same homeowner, whether you can choose project types and a minimum budget, what counts as a bad lead and how credits work, and whether there's a contract or minimum spend. Then run one month and do the division. The trade-offs are covered in ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, estimate follow-ups and past-client campaigns. Review requests are {{PRICE:reviews}}, and we connect to Jobber directly, to Housecall Pro on its plans that allow integrations, and to other job software through Zapier or Make. Not sure how your Google presence compares with the remodelers you lose to? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a remodeler get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads in the bathroom or kitchen remodeling category, Google Search ads, your Google profile and website, referrals from designers, showrooms and realtors, and past clients. Compare them by cost per signed project, not cost per lead."],
      ["How do I calculate cost per signed remodel?", "Divide your cost per lead by the share of leads that sign. Example: 100 leads at $100 that produce 4 signed projects is $10,000 divided by 4, which is $2,500 per signed remodel."],
      ["How many contractors get the same Angi lead?", "Angi's help center says each homeowner request is matched with no more than five pros, and that you're charged for leads whether or not you open or respond to them. Fees vary by task, location and demand."],
      ["What do bathroom remodeling leads cost?", "Fixr, which sells leads, lists 2026 national averages of $80 to $120 for shared bathroom leads sent to two or three contractors and $150 to $180 for exclusive ones. Angi doesn't publish prices."],
      ["What is the cheapest lead source for remodelers?", "Usually past clients and referrals from designers, showrooms and realtors, followed by your own Google profile. Nobody else gets those leads, so they sign more often. They take months to build, so keep one measured paid source meanwhile."],
      ["Should I quit Angi right away?", "Not until something replaces it. Spend about 90 days answering every lead fast, tracking sources, building reviews and referrals and testing one paid source, then cut the lead site if your cost per signed remodel elsewhere is lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for remodelers
  {
    slug: "local-services-ads-for-remodelers",
    path: "/guides/local-services-ads-for-remodelers",
    title: "Local Services Ads for Remodelers: Cost and Categories",
    description: "Google Local Services Ads for remodelers: the bathroom, kitchen and general contractor categories, cost per lead, small-job leads, and when LSA pays off.",
    h1: "Google Local Services Ads for remodelers: categories, cost per lead and when they pay",
    lede: "Google Local Services Ads have separate categories for bathroom remodeling, kitchen remodeling and general contractors, and charge per lead (a call, message or booking), not per click. One agency's Q1 2026 data put general contracting leads at $50.17; Google publishes no prices. They pay off for a remodeler who answers fast, filters out small jobs and has Google reviews that hold up against the competition.",
    eyebrow: "Remodeling ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your remodeling company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pick the category that matches what you sell (bathroom remodeling, kitchen remodeling or general contractor) and switch off job types you don't want. You pay for valid leads, including missed calls over 20 seconds during your business hours. General contracting leads averaged $50.17 in one agency's Q1 2026 data, against $165.67 for contractor leads from Google Search ads. Your Google rating and review count affect where you show. Remodeling isn't named in the first group moving into Google Ads, but when it moves, manual lead disputes end, so set things up carefully now.</p></div>

<p>This is the remodeling version. The full sign-up and screening steps are in ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}, and prices across trades are in ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Which Local Services Ads category should a remodeler choose?</h2>
<p>${LSA_CATS()} includes "Bathroom remodeling", "Kitchen remodeling" and "General contractor" in the US, plus related ones like "Countertop services", "Flooring services" and "Carpenters". (Some categories, such as interior designer, are limited to certain states.)</p>
<ul>
<li><strong>You mostly do baths:</strong> bathroom remodeling. Homeowners searching for a bathroom remodel see bathroom remodelers, not every general contractor in town.</li>
<li><strong>You do kitchens and baths:</strong> both, if you're eligible, so each job type gets its own budget and you can see which one signs.</li>
<li><strong>You do additions, basements and whole-house work:</strong> general contractor, with the job types narrowed to what you actually take on.</li>
</ul>
<p>Choosing too broad is the expensive mistake. A remodeler listed for everything ends up paying remodel-level prices for calls about a door that sticks.</p>

<h2>How do Google Local Services Ads charge remodelers?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days</strong> from the same number or email.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule hurts remodelers who spend the day on job sites with a saw running. ${LSA_RANKING("Google's ranking page")} also counts how responsive you are toward where you show. Many remodeling inquiries come in the evening, when a couple finally sits down to talk about the project. If nobody answers then, list shorter hours and turn on message leads so they can still reach you.</p>

<h2>What does a remodeling Local Services lead cost?</h2>
<p>Google doesn't publish prices, and we couldn't find a published figure just for kitchen or bath categories. Here's what exists:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${CALLS99()}</td><td>$50.17, general contracting</td><td>An agency's own client data, January to March 2026, 3,367 leads across all its trades</td></tr>
<tr><td>For comparison: Google Search ads, "Construction & Contractors (General)" (${LOCALIQ("LocaliQ")})</td><td>$165.67</td><td>Median from search campaigns, April 2024 to March 2025; not Local Services Ads</td></tr>
<tr><td>For comparison: shared bathroom leads (${FIXR("Fixr")})</td><td>$80 to $120</td><td>2026 national averages from a company that sells them; sent to 2 to 3 contractors</td></tr>
</tbody>
</table>
<p>Your real price depends on your town and how many remodelers bid there. Treat the $50.17 as one agency's average across many markets, not a quote for kitchen or bath leads in your town, and test before you trust any number.</p>

<h2>Is it worth it? Do the math per signed project</h2>
<div class="callout"><p><strong>The formula:</strong> cost per signed remodel = monthly spend ÷ projects signed from those leads.</p>
<p><strong>Worked example (example numbers):</strong> you spend $3,000 in a month at $60 a lead: 50 leads. 15 are small repairs you don't do, 5 are spam or out of your area (Google may credit some of those), and 30 are real projects. Of those 30, 15 book an in-home consult, 12 get a written estimate and you sign 3 (25% of estimates). $3,000 ÷ 3 = <strong>$1,000 per signed remodel</strong>. On an example $25,000 project, that's 4% of the job.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per signed project × your lead-to-signed rate. Above, 3 of 50 leads signed (6%). If you'll pay $1,500 per project, your ceiling is $1,500 × 0.06 = $90 a lead.</p></div>
<p>Remodels take weeks to sign, so judge the ads over 60 to 90 days, not one month. To compare with shared leads, referrals and Search ads on the same math, see ${A("/guides/remodeling-leads-without-angi", "remodeling leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep remodeling lead costs down</h2>
<ul>
<li><strong>Job types:</strong> go through every job type in your dashboard and switch off the small stuff. ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads, so a $60 call about a cabinet hinge is yours to pay for.</li>
<li><strong>Service area:</strong> list the towns you'll actually drive a crew to every day for six weeks, not the towns you'd go to for a big job once.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, message leads let the couple who calls at 9pm still reach you.</li>
<li><strong>Budget by season:</strong> raise it ahead of the new-year and spring planning season, when homeowners start pricing projects, and lower it when you're booked months out.</li>
<li><strong>Mark every lead:</strong> note whether it booked a consult, got an estimate and signed. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed?</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge; ${SERT()} reported the switch as effective October 20, 2025. ${LSA_VERIFIED()} says advertisers who already met the checks got the badge automatically, the money-back guarantee is gone (claims only for services booked before December 7, 2025), and ranking isn't affected. If your website, yard signs or proposals still say "Google Guaranteed", update them: a couple checking you out will find the guarantee no longer exists.</p>

<h2>When do remodelers move into Google Ads?</h2>
<p>${LSA_MIGRATION()} lists the first group, starting August 2026, as plumbing, HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control and moving. Remodeling isn't named. Later in 2026 the move expands to service-area businesses without storefronts and accounts with custom setups, and all remaining categories follow in 2027. When your account moves:</p>
<ul>
<li>Manual lead disputes are no longer supported.</li>
<li>Manual bidding, including a maximum cost per lead, ends; one target cost per lead applies to the whole campaign. Google suggests a separate campaign per category if you want separate targets, which matters if you run both kitchen and bath.</li>
<li>Weekly budgets become daily averages, and your Google Verified badge carries over.</li>
</ul>

<h2>Do reviews matter for remodeling Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says reviews come from your Google Business Profile and that star rating and number of reviews affect how you rank. Remodelers often have fewer reviews than service trades because they finish fewer jobs a year, so every finished project counts. A text with your Google review link on the day of the final walk-through works better than asking at the door. A short client list is enough to start: Cooling Comfort, an HVAC company we work with, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Want to see how your profile and reviews compare with the remodelers you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")}. The how-to is in ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get more Google reviews for remodelers")}.</p>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls and evening messages get answered quickly</td><td>Most calls go to voicemail while you're on site</td></tr>
<tr><td>Your rating and review count are close to nearby remodelers</td><td>You have a handful of reviews and they have hundreds</td></tr>
<tr><td>Cost per signed project is under your ceiling after 60 to 90 days</td><td>You can't tell which signed jobs came from the ads</td></tr>
<tr><td>You sell bathroom or kitchen remodels in a defined area</td><td>Most of your work is commercial bids or designer-led custom homes</td></tr>
</tbody>
</table>
<p>Once the ads work, many remodelers add Search ads for project searches Local Services Ads don't cover; see ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our packages build what the ads rank on: Google review requests after every job, a managed Google Business Profile, and calls that get answered, with ${A("/marketing/remodeling/ai-answering-service", "AI answering for remodelers")} that picks up when you're on a job site or it's 9pm.</p>
`,
    faq: [
      ["Can remodelers use Google Local Services Ads?", "Yes. Google's US category list includes bathroom remodeling, kitchen remodeling and general contractor, plus related categories such as countertop and flooring services. Choose the one that matches the work you actually sell."],
      ["How much do Local Services Ads cost for remodelers?", "Google doesn't publish prices. One agency's Q1 2026 client data put general contracting leads at $50.17. We found no published figure for kitchen or bath categories, so test in your own market."],
      ["Do I pay for small-job leads on Local Services Ads?", "Usually, yes. Google no longer credits leads for job types or areas you don't serve, so switch off job types you don't want and keep your service area to where you really work."],
      ["When will remodeling Local Services Ads move into Google Ads?", "Remodeling isn't named in the first August 2026 group. Google says service-area businesses without storefronts follow later in 2026 and all remaining categories in 2027. After the move, manual lead disputes end."],
      ["Is Google Guaranteed still available for remodelers?", "No. Google replaced Google Guaranteed with one Google Verified badge starting October 2025 and ended the money-back guarantee for services booked from December 7, 2025. Ranking isn't affected by the change."],
      ["Do Google reviews affect Local Services Ads for remodelers?", "Yes. Google says star rating and number of reviews affect ranking, and they come from your Google Business Profile. Responsiveness, photos and completed checks count too, alongside your bid."],
    ],
  },

  // ---------------------------------------------------------------- 3. Remodeling marketing budget
  {
    slug: "remodeling-marketing-budget",
    path: "/guides/remodeling-marketing-budget",
    title: "Remodeling Marketing Budget: How Much to Spend (Math)",
    description: "How much a remodeling company should spend on marketing: work back from your revenue goal to projects, estimates, leads and a budget for each channel.",
    h1: "How much should a remodeling company spend on marketing?",
    lede: "BuilderFunnel, a marketing agency for remodelers, suggests 3 to 5% of your revenue goal, more when you're pushing to grow. The better answer comes from working backward: revenue goal ÷ average project = projects, projects ÷ close rate = estimates, estimates ÷ the share of leads that reach an estimate = leads, then leads × cost per lead by channel. Here it is worked through for a $1.5 million goal.",
    eyebrow: "Remodeling budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a remodeling budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 3 to 5% of revenue as a sanity check, not a target. In the example below, $1.5 million in remodels at $25,000 each needs 60 projects, 240 estimates and 480 leads, and a channel mix costing about $47,400, or 3.2% of revenue. Raising your close rate from 25% to 30% cuts the leads you need to buy or earn by 48, worth roughly $4,800 a year in ads and bought leads at that mix. Fix answering and estimate follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money will turn into signed remodels. General benchmarks across trades are in ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}; this page builds the remodeling number from the project up.</p>

<h2>What percentage of revenue do remodelers spend on marketing?</h2>
<p>${BUILDERFUNNEL()}, a marketing agency for remodelers and builders, recommends 3 to 5% of your revenue goal each year (November 2026), and cites a 2018 JLC report that the biggest full-service remodeling firms average about 3%. There's no large, recent, independent survey of what remodelers spend, so treat these as guardrails. Expect to sit higher if you're new, entering a new town, or selling smaller projects where you need more jobs for the same revenue.</p>
<table>
<thead><tr><th>Yearly revenue</th><th>3%</th><th>5%</th><th>7%</th></tr></thead>
<tbody>
<tr><td>$750,000</td><td>$22,500 ($1,875/mo)</td><td>$37,500 ($3,125/mo)</td><td>$52,500 ($4,375/mo)</td></tr>
<tr><td>$1,500,000</td><td>$45,000 ($3,750/mo)</td><td>$75,000 ($6,250/mo)</td><td>$105,000 ($8,750/mo)</td></tr>
<tr><td>$3,000,000</td><td>$90,000 ($7,500/mo)</td><td>$150,000 ($12,500/mo)</td><td>$210,000 ($17,500/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a remodeling company?</h2>
<p>Count everything you pay to get a homeowner to call, text, fill in a form or walk into your showroom:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency fees.</li>
<li>Shared or exclusive leads and lead-site memberships.</li>
<li>Website, project photography, and the tools that answer, text and follow up.</li>
<li>Job-site signs, truck wraps, neighbor letters, home shows.</li>
<li>Referral thank-yous to designers, realtors and past clients.</li>
</ul>
<p>Design fees you charge and salespeople's commissions usually sit elsewhere in the books. Whatever you decide, decide it once so you can compare year to year.</p>

<h2>How to build a remodeling marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal from new work,</strong> leaving out projects already signed.</li>
<li><strong>Average project.</strong> ${HOUZZ()} put 2025 median spend at $24,000 for a kitchen, $15,000 for a primary bathroom and $7,000 for a guest bathroom. Use your own average, which may be far higher for major remodels.</li>
<li><strong>Close rate on written estimates.</strong> Track it for a quarter if you don't know it.</li>
<li><strong>Lead-to-estimate rate:</strong> the share of leads that get as far as a written estimate. In remodeling many don't: budgets don't match, or the couple is only dreaming.</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or published figures like the ones below.</li>
</ol>

<h2>Worked example: a $1.5 million remodeling goal</h2>
<p>All numbers are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Projects needed:</strong> $1,500,000 ÷ $25,000 average remodel = <strong>60 projects</strong>.</p>
<p><strong>Estimates needed:</strong> 60 ÷ 25% close rate = <strong>240 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 240 ÷ 50% of leads that reach an estimate = <strong>480 leads</strong>.</p>
<p><strong>Referral leads:</strong> say 40% come from past clients, designers and realtors = 192 leads. That leaves <strong>288 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google profile, reviews, project photos and website (fixed monthly cost)</td><td>120</td><td>$200 ($2,000/mo)</td><td>$24,000</td></tr>
<tr><td>Google Local Services Ads</td><td>100</td><td>$60 (${CALLS99("one agency")} saw $50.17 for general contracting)</td><td>$6,000</td></tr>
<tr><td>Google Search ads</td><td>40</td><td>$166 (${LOCALIQ("LocaliQ")} contractor median)</td><td>$6,640</td></tr>
<tr><td>Exclusive leads to fill gaps</td><td>20</td><td>$165 (${FIXR("Fixr")} lists $150 to $180)</td><td>$3,300</td></tr>
<tr><td>Job-site signs and neighbor letters</td><td>8</td><td>$187.50</td><td>$1,500</td></tr>
<tr><td>Answering, texting, follow-up and CRM tools</td><td>(make the rest close)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>288</strong></td><td></td><td><strong>$47,440 (3.2% of $1.5M)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per project:</strong> if 40% of the 60 projects (24) come from referrals, the other 36 cost $47,440 ÷ 36 = <strong>about $1,318 per signed remodel</strong>, around 5% of a $25,000 job. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check on any channel.</p>
<p>The number of projects drives the total, not the revenue. A bath-focused remodeler averaging $15,000 needs 100 projects for the same $1.5 million, so the same lead math costs about 5% of revenue. A design-build firm averaging $75,000 needs 20. That's why a flat percentage can mislead you either way.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: close 30% of estimates instead of 25%.</p>
<ul>
<li>Estimates needed: 60 ÷ 0.30 = 200 (down from 240).</li>
<li>Leads needed: 200 ÷ 0.50 = 400 (down from 480).</li>
<li>Leads to buy or earn after 40% referrals (160): 240, down from 288, so <strong>48 fewer</strong>.</li>
<li>At the pay-per-lead cost above (Local Services, Search and exclusive leads: $15,940 ÷ 160 leads = about $100 a lead), that's 48 × $100 = <strong>about $4,800 a year</strong> you don't have to spend. The Google profile and tools cost the same either way.</li>
</ul>
<p>Most of that gap is follow-up. A couple with three remodeling estimates on the kitchen table can take weeks to decide, and the contractor who checks in with photos of a similar job and an answer to the question they forgot to ask is often the one who signs. See ${A("/guides/remodeling-estimate-follow-up", "remodeling estimate follow-up")} for a schedule that works.</p>

<h2>How should a remodeling budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> Google profile, reviews, project photos, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Many remodelers see homeowners start planning in the new year and spring, so raise ads before and during that season. As an example, if inquiries run 1.5 times normal for three months, a $1,000-a-month ad budget might go to $1,500 then and back down when you're booked out.</li>
</ul>
<p>The quiet months matter too. Ideas for them are in ${A("/guides/remodeling-slow-season-marketing", "remodeling slow-season marketing")}, and the planning-season plan is in ${A("/guides/remodeling-busy-season-playbook", "the remodeling busy-season playbook")}.</p>

<h2>Signs your remodeling budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have gaps between projects, you can't name where last quarter's signed jobs came from, or one designer sends almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, estimates go out with no follow-up, or cost per signed project keeps climbing while the number of projects stays flat. When we look at a remodeler's numbers at TableTurnerr, this is usually where we start: answered calls and steady Google reviews before any new ad spend.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads other remodelers also get, while your Google reviews and past-client list sit untouched.</li>
</ul>

<h2>Remodeling marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews, few past clients)</td><td>More on paid leads (Local Services Ads, Search), plus a Google review request after every finished job</td><td>Paid sources fill the schedule while referrals and reviews build</td></tr>
<tr><td>Established, with a past-client list and 50+ Google reviews</td><td>More on project pages, past-client campaigns and trade referrals; ads to fill gaps</td><td>Sources nobody else is sold get cheaper per project every year</td></tr>
<tr><td>Moving into bigger projects or a new town</td><td>Project pages for the new work or area, ads aimed at it, a showroom or designer relationship there</td><td>You have no word of mouth there yet</td></tr>
</tbody>
</table>
<p>This comes from planning with contractors, not survey data. Whatever stage you're in, write down the source of every lead and every signed job from day one, so next year's budget comes from your own numbers instead of a percentage. Before adding money to any channel, check that the leads you already get are answered the same day and that every estimate gets more than one follow-up. Old estimates count too: projects that stalled last year are often the cheapest ones to restart, as ${A("/guides/revive-old-remodeling-estimates", "reviving old remodeling estimates")} explains.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or see what we do for ${A("/marketing/remodeling", "remodeling companies")}.</p>
`,
    faq: [
      ["How much should a remodeling company spend on marketing?", "BuilderFunnel, a marketing agency for remodelers, suggests 3 to 5% of your revenue goal, more during a growth push or in a new market. Build the real number from your goal: projects needed, estimates needed, leads needed, then cost per lead by channel."],
      ["How do I calculate how many remodeling leads I need?", "Divide your revenue goal by your average project, divide that by your close rate on estimates, then divide by the share of leads that reach an estimate. Example: $1.5 million at $25,000, a 25% close rate and 50% of leads reaching an estimate is 480 leads."],
      ["What is a good cost per signed remodel?", "It depends on your average project and margin. Decide the most you'll pay per signed job first, then check each channel: cost per lead divided by the share of leads that sign. In our example it came to about $1,318 on a $25,000 job."],
      ["Do bathroom remodelers need a bigger marketing budget?", "Often, as a share of revenue, because smaller projects mean more jobs for the same revenue. At $15,000 a project, $1.5 million takes 100 projects instead of 60, so the lead math costs more per dollar earned."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In the example, going from 25% to 30% of estimates signed cut the leads to buy or earn by 48, about $4,800 a year in ads and bought leads. Consistent estimate follow-up is the usual fix."],
      ["Should remodelers spend more in January?", "Many remodelers see homeowners plan projects in the new year and spring, so raise flexible ad spend then. Keep reviews, your Google profile and follow-up running all year."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend remodeling company
  {
    slug: "chatgpt-recommend-remodeling-company",
    path: "/guides/chatgpt-recommend-remodeling-company",
    title: "Does ChatGPT Recommend Your Remodeling Company? A Test",
    description: "Find out if ChatGPT names your remodeling company: how AI assistants pick local remodelers, a 5-prompt self-test for kitchen and bath, and what to fix first.",
    h1: "Does ChatGPT recommend your remodeling company? How AI picks remodelers, and a 5-prompt test",
    lede: "Ask ChatGPT for the best kitchen remodeler in your town and it will usually name a few companies. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the remodelers it names tend to have strong reviews, project pages, the same details everywhere and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for remodelers", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your remodeling company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI before they ask friends. ${BRIGHTLOCAL()} found 45% of consumers used ChatGPT and other AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the basics that also win on Google Maps: a complete Google profile, steady reviews that mention the project, a page for each kind of remodel you do, the same details everywhere, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a remodeling company?</h2>
<p>Here's what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search sometimes works with other search providers and usually rewrites the question into one or more searches.</li>
<li>It may use your approximate location for local results and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results using multiple factors, and "placement is not guaranteed."</li>
<li>To be eligible to appear, a website has to let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for remodelers (15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or memory off) with web search on. Run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best kitchen and bathroom remodelers in [town]?"</strong> The core test.</li>
<li><strong>"We want to redo our primary bathroom in [town], about $20,000. Who should we talk to?"</strong> The way a couple actually asks, with a budget.</li>
<li><strong>"Which remodelers in [town] do walk-in shower conversions or aging-in-place bathrooms?"</strong> Tests whether the AI knows your specialties, not just your name.</li>
<li><strong>"Is [your company] a good remodeling contractor? What do reviews say?"</strong> Checks whether it knows you and summarizes your reviews fairly.</li>
<li><strong>"Compare [your company] and [the remodeler you lose to most] for a kitchen remodel in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice and score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong town, "kitchens only" when you do baths and basements</td></tr>
<tr><td>Review summary fair?</td><td>Matches recent reviews</td><td>Repeats one old complaint about a delay</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a remodeler?</h2>
<div class="callout"><p><strong>Example (example numbers):</strong> start asking every new caller how they found you. Say 2 inquiries a month start with an AI answer. Half get as far as a written estimate, and you sign 25% of estimates. That's 2 × 0.5 × 0.25 = 0.25 projects a month, or 3 a year. At an example $25,000 per remodel: 3 × $25,000 = <strong>$75,000 a year</strong>. If a competitor is named in your place, that's what goes to them.</p></div>
<p>Remodeling makes this bigger than in most trades, because one project is worth so much and couples often research for weeks before they call anyone.</p>

<h2>Why isn't ChatGPT recommending my remodeling company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add project pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or towns across listings</td><td>Make Google, Bing, Apple Maps, BBB, Houzz and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("general contractor")</td><td>Website doesn't say what you build, where</td><td>One page each for kitchens, bathrooms, basements, additions, with town names and real photos</td></tr>
<tr><td>A competitor named from a "best remodelers in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where homeowners look: local remodeling association, chamber, BBB, showroom partner pages, local news</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews</td><td>Ask every client for a Google review at the final walk-through, reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or puts everything in images</td><td>Allow Googlebot and OAI-SearchBot; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, project photos, service areas and current hours. Google's ${G_RANK("local ranking page")} names relevance, distance and prominence, and says reviews count toward prominence. Checklist: ${A("/guides/google-business-profile-for-remodelers", "Google Business Profile for remodelers")}.</li>
<li><strong>Reviews that describe the project.</strong> BrightLocal also found 82% of consumers read AI-generated review summaries, which are built from your reviews. "Gutted our 1980s kitchen in six weeks, finished on budget" gives the AI far more to work with than "great job". How: ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get more Google reviews for remodelers")}.</li>
<li><strong>Project pages.</strong> One page per type of remodel and per finished project, with the town, the timeline, before and after photos and a price range. If your site can't do that, see ${A("/guides/remodeling-contractor-website-cost", "what a remodeling website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns.</li>
<li><strong>Mentions elsewhere.</strong> Association memberships, manufacturer or showroom partner pages, a project written up in local news. These are the "other sites say so" signals.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about remodeling?</h2>
<p>Before they ask who to hire, couples ask the questions that shape the project. AI answers them from whatever pages explain it best. Each is worth a plain-words page for your town:</p>
<ul>
<li>How much does a kitchen remodel cost in [town]? (National medians from ${HOUZZ()}: $24,000 for a kitchen and $15,000 for a primary bathroom in 2025. Give your own local range and what moves it.)</li>
<li>How long does a bathroom remodel take, and can we live at home during it?</li>
<li>Do I need a permit to move a wall or a plumbing fixture?</li>
<li>Design-build or a separate designer and contractor: what's the difference?</li>
<li>What should I ask a remodeler before signing, and how do I check their license?</li>
</ul>

<h2>What happens after the AI names you?</h2>
<p>The couple still has to reach you, and often they call in the evening after talking it over. If that call goes to voicemail, they tap the next name on the list. Being recommended only pays if the call gets answered or texted back within minutes. That's why TableTurnerr's AI answering takes several calls at once and picks up when you're already on the phone. More in ${A("/guides/after-hours-calls-for-remodelers", "after-hours calls for remodelers")}.</p>
<p>Nobody publishes a timeline for how fast AI notices changes. Profile edits show once Google approves them, new pages have to be crawled, and reviews build over months. Run the 5 prompts monthly and judge the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local remodeling companies?", "Yes, when it searches the web it often names a few local remodelers. OpenAI says ChatGPT search works with other search providers, can use your approximate location and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my remodeling company?", "In a private window with web search on, ask who the best kitchen and bathroom remodelers in your town are, who to talk to for a bathroom remodel with a budget, who does your specialty, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my remodeling company?", "Usually there's little about you online for it to find: few reviews, an incomplete Google profile, no project pages, details that don't match across listings or no mentions on other sites. A site that blocks OpenAI's search crawler isn't eligible to appear either."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews help remodelers show up in AI answers?", "They likely help. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, and Google counts reviews toward local prominence. Recent reviews that describe the project give AI tools better material."],
      ["Is AI search optimization different from SEO for remodelers?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear project pages. The difference is writing pages that answer the questions couples ask before they hire, in plain words."],
    ],
  },
];
