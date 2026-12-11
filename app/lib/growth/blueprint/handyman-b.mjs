// Handyman "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint (roofing-b.mjs and
// roofing-d.mjs) in the handyman trade's own words: small tickets ($300 example from trade-presets, matching Fixr's
// national average), lots of small jobs and repeat customers, honey-do lists bundled into one visit, evening calls from
// people booking after work, spring and pre-holiday rushes, and state limits on what a handyman can do unlicensed.
//
// Queries targeted and intent:
// 1. handyman-leads-without-angi: "handyman leads without Angi", "handyman leads without Thumbtack", "is Angi worth it
//    for handyman", "how much do handyman leads cost", "best handyman lead sources". Intent: a handyman paying for shared
//    leads wants cheaper sources and a way to compare them. Angle: cost per PAYING job against a $300 ticket, plus what a
//    repeat customer is worth. Links (does not repeat) angi-vs-thumbtack-vs-homeadvisor, why-angi-thumbtack-leads-only-
//    want-cheap-prices and google-maps-marketing-for-handyman.
// 2. local-services-ads-for-handyman-businesses: "handyman local services ads", "google local services ads handyman cost",
//    "handyman LSA cost per lead", "google guaranteed handyman", "is LSA worth it for a handyman". Intent: an owner
//    deciding whether to start or keep Local Services Ads. Setup steps live in local-services-ads-for-contractors and
//    trade-by-trade prices in google-local-services-ads-cost-per-lead; this page is the handyman math (small-ticket
//    ceiling), eligibility, licensing, evening calls and the migration timing.
// 3. handyman-marketing-budget: "handyman marketing budget", "how much should a handyman spend on marketing". Intent: an
//    owner wants a number and a way to check it. Angle: work back from jobs, not percentages; small tickets push the
//    percentage up, repeat work and bigger visits pull it down. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-handyman: "does chatgpt recommend my handyman business", "AI search for handyman", "AEO handyman".
//    Intent: an owner heard customers ask ChatGPT for a handyman and wants to know if they show up, how AI picks names
//    (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - LocaliQ 2025 home-services search benchmarks (localiq.com/blog/home-services-search-advertising-benchmarks/):
//   "Handyman Services" CPC $7.10, CVR 13.45%, CPL $54.05; home-services median CPL $90.92; 3,211 US campaigns, April 1,
//   2024 to March 21, 2025. 13.45% is the third-highest CVR of its 16 categories (cleaning 17.65%, window cleaning 13.58%).
// - 99 Calls LSA cost estimator, handyman (99calls.com/LSA-Cost-Estimator/handyman; header December 2026, footer "last
//   updated November 2026"): average $41.98 per charged lead, median $42.67, 2 client campaigns, last 12 months, credited
//   leads excluded. A vendor that sells LSA management; tiny sample, stated as such.
// - Google Local Services "Getting started" (support.google.com/localservices/answer/6224841): Handyman is in the
//   category list; check eligibility for your area; license or business registration required at pre-badge stage.
// - Google Ads Local Services migration (support.google.com/google-ads/answer/17213585): August 2026 first group names
//   plumbing, HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control, moving. Handyman NOT
//   named; late 2026 = service-area businesses without storefronts; 2027 = all remaining categories. Manual disputes end,
//   weekly budgets become daily averages, manual bidding ends, Google Verified carries over.
// - Fixr handyman cost page (fixr.com/costs/handyman, updated Jan 30, 2025): national average $300, typical $150 to $600;
//   hourly $50 to $100, most around $65; most common minimum charge $130.
// - Hook Agency Angi Leads review (hookagency.com/blog/angi-leads-reviews/, edited Nov 5, 2026): Angi doesn't publish
//   prices; up to 5 pros per request; standard leads charged when sent; credits "in some cases"; Angi tends to work
//   better for fast-decision services like handyman work for pros who respond within minutes.
// - PipelineOn Thumbtack cost page (pipelineon.com/blog/how-much-does-thumbtack-charge-per-lead/, updated Nov 22, 2026):
//   no published rate card (price shown in your Pro account); direct-lead charge starts when the customer picks and
//   contacts you; "Fair Shot" refunds on eligible charges; no membership mentioned.
// - Hook Agency marketing budget page (hookagency.com/blog/how-much-should-you-spend-on-marketing/, updated Nov 2026):
//   home service companies 5 to 7% of revenue; 5% when booked out; 6 to 7% when growing. No handyman-specific figure.
// - GetXMedia handyman benchmarks (getxmedia.com/benchmarks/handyman-marketing/, updated July 7, 2026): demand steady
//   year-round with bumps in spring and before the holidays (used only for that seasonal statement).
// - Re-used, not re-fetched (read 2026-12-02 by the roofing batch, links kept): Google Local Services pages on lead
//   charging (7195435: 20-second missed-call rule, 15-day repeat rule), ranking (7527305), reviews (7496631), lead credits
//   (15100654), Google Verified (16498018), Google's Aug 20, 2025 blog post and Search Engine Roundtable on the Oct 20,
//   2025 switch; Google Search Central "AI features and your website"; OpenAI "ChatGPT search" help (9237897);
//   BrightLocal Local Consumer Review Survey 2026 (AI recommendations 6% -> 45%, 82% read AI review summaries);
//   Lilach Bullock AI Overviews study (88% of local-service searches).
// Left out as unverifiable: any Angi or Thumbtack handyman lead price (both unpublished; vendor blogs disagree, so the
// math uses labeled example prices), any state's dollar limit for unlicensed handyman work (owners told to check their
// state), a Google Business Profile category name we could not confirm on Google's site, vendor "Housecall Pro ticket
// $400 to $900" figure (second-hand), the Media Captain handyman LSA figure (only seen converted to CAD on a third site).
// All close rates, repeat rates, lead mixes and call counts in the math are labeled examples for the owner to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages
const LSA_START = (t = "Google's Local Services getting-started page") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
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

// Cost and benchmark sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const CALLS99 = (t = "99 Calls") => A("https://99calls.com/LSA-Cost-Estimator/handyman", t);
const FIXR = (t = "Fixr's handyman cost page") => A("https://www.fixr.com/costs/handyman", t);
const HOOK_ANGI = (t = "Hook Agency's November 2026 review of Angi Leads") => A("https://hookagency.com/blog/angi-leads-reviews/", t);
const PIPE_TT = (t = "PipelineOn's breakdown of Thumbtack pricing") => A("https://pipelineon.com/blog/how-much-does-thumbtack-charge-per-lead/", t);
const HOOK_BUDGET = (t = "Hook Agency") => A("https://hookagency.com/blog/how-much-should-you-spend-on-marketing/", t);
const GETX = (t = "GetXMedia's 2026 handyman benchmarks") => A("https://getxmedia.com/benchmarks/handyman-marketing/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Handyman leads without Angi
  {
    slug: "handyman-leads-without-angi",
    path: "/guides/handyman-leads-without-angi",
    title: "Handyman Leads Without Angi or Thumbtack: Cost Per Job",
    description: "How to get handyman leads without Angi or Thumbtack: compare Google ads, Local Services Ads, Maps, referrals and repeat customers by cost per paying job.",
    h1: "Handyman leads without Angi or Thumbtack: judge every source by cost per paying job",
    lede: "You can get handyman leads without Angi or Thumbtack from Google Local Services Ads, Google Search ads, your Google Maps listing, referrals and your own past customers. On a $300 job the lead price matters more than in most trades, so divide what a lead costs by how often that kind of lead turns into a paid job. That number, cost per paying job, is the one to compare.",
    eyebrow: "Handyman leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your handyman leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per paying job = cost per lead ÷ the share of those leads that become paid jobs. A $30 shared lead that pays off 15% of the time costs $200 per job, two thirds of a $300 ticket. A Local Services lead at around $42 that books 40% of the time costs $105. Your Google Maps listing, past customers and referrals are usually the cheapest per job, and a handyman customer who comes back three times a year turns an expensive first job into a cheap one. Keep one measured paid source running while you build the rest.</p></div>

<p>If you're searching for handyman leads without Angi or Thumbtack, you've probably sent a quote for a TV mount and a leaky faucet, then watched the customer pick whoever was $20 cheaper. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or why their customers shop on price (see ${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why Angi and Thumbtack leads only want cheap prices")}). It gives you one number to compare every source on.</p>

<h2>How much does a handyman lead really cost per job?</h2>
<p>Cost per lead is what shows up on the bill. It's the wrong number to judge by, because a customer nobody else was sent books far more often than one who got five quotes. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per paying job = cost per lead ÷ share of leads that become paid jobs.</p>
<p><strong>Worked example (example numbers):</strong> say a lead site charges you $30 a lead (Angi doesn't publish prices, so this is an example). Of 100 leads, you reach 50, quote 30 and 15 book and pay. That's a 15% lead-to-paid rate. $30 ÷ 0.15 = <strong>$200 per paying job</strong>. The national average handyman job is $300 on ${FIXR()} (updated January 2025), so two thirds of that ticket went to getting the customer.</p>
<p><strong>Now add the comeback:</strong> if that customer books you twice more in the next year at $300 each, the same $200 is spread over $900 of work, or 22%. Which sources bring customers who come back is the question that decides most handyman budgets.</p></div>
<p>If you don't know which source each job came from, start there: ask every caller "how did you find us?" and write it next to their name in your phone, your job software or a notebook.</p>

<h2>Is Angi or Thumbtack worth it for a handyman?</h2>
<p>Sometimes, and more often for handymen than for most trades. ${HOOK_ANGI()} says Angi tends to work better for fast-decision services like handyman work, for pros who respond within minutes. It also says Angi doesn't publish lead prices, each request can go to up to five pros, and standard leads are charged as soon as they're sent, whether you respond or not. Credits are available only in some cases.</p>
<p>Thumbtack works differently. According to ${PIPE_TT()} (updated November 2026), there's no public rate card: the price shows in your Pro account for each service, and on direct leads the charge starts when the customer picks you and makes contact. Thumbtack has a refund policy for eligible charges, so check the current rules before you count a refund.</p>
<p>Where these sites still make sense: you're new, you have few Google reviews, you can call back within five minutes every time, and you treat them as a bridge while you build sources nobody else is sold.</p>

<h2>Handyman lead sources compared by cost per paying job</h2>
<p>Cost-per-lead figures are from the sources named. Lead-site prices and every close rate are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-paid rate</th><th>Cost per paying job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi (shared)</td><td>Not published. Example: $30</td><td>15%</td><td>$30 ÷ 0.15 = $200</td><td>Up to four other pros</td></tr>
<tr><td>Thumbtack</td><td>Shown in your Pro account. Example: $20</td><td>20%</td><td>$20 ÷ 0.20 = $100</td><td>Other pros the customer contacts</td></tr>
<tr><td>Google Local Services Ads</td><td>$41.98 average (${CALLS99()}, 2 campaigns, 2026)</td><td>40%</td><td>$42 ÷ 0.40 = $105</td><td>Nobody: the customer chose you</td></tr>
<tr><td>Google Search ads</td><td>$54.05 for handyman services (${LOCALIQ()})</td><td>35%</td><td>$54 ÷ 0.35 = $154</td><td>Nobody, but they may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $500 ÷ 25 calls = $20</td><td>50%</td><td>$20 ÷ 0.50 = $40</td><td>Nobody</td></tr>
<tr><td>Past customers and referrals</td><td>Example: a $25 thank-you per paid referral</td><td>Paid only when the job is paid</td><td>$25</td><td>Nobody</td></tr>
</tbody>
</table>
<p>Two honest notes. Handyman Search ads are cheaper than most home services: LocaliQ's $54.05 compares with a home-services median of $90.92, and handyman search ads turned 13.45% of clicks into leads, one of the highest rates of the 16 categories it measured (3,211 campaigns, April 2024 to March 2025). And the 99 Calls figure comes from only two campaigns run by a company that sells ad management, so treat it as a rough guide, not a price list.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=handyman", "cost per lead calculator, preloaded for handyman businesses")} does the division for you.</p>

<h2>Why repeat customers and Google Maps usually win for a handyman</h2>
<p>A roofer sees a customer once every couple of decades. A handyman can see the same household several times a year: a door that sticks in spring, shelves before the holidays, caulking and touch-ups before they sell. Every one of those return visits costs you nothing to win. The sources that build them:</p>
<ul>
<li><strong>Past customers:</strong> a short text a few times a year ("booking spring repair lists now, send me yours") costs almost nothing and fills quiet weeks.</li>
<li><strong>Referrals that repeat:</strong> realtors with pre-listing punch lists, property managers with turnover repairs, and neighbors of jobs you just finished. One good relationship can send work every month. Check your state's rules on paying for referrals before you offer a thank-you.</li>
<li><strong>Google Maps:</strong> someone searching "handyman near me" sees three businesses in the map pack first. Your category, service area, photos and especially your Google review count and how recent they are decide who's there. The full checklist is in ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handymen")}.</li>
</ul>
<p>Handymen have one advantage here: lots of small jobs means lots of chances to ask for a Google review. A text with your review link the same afternoon is easy to act on.</p>

<h2>What's the most a handyman should pay for a lead?</h2>
<p>Work it backward from the job:</p>
<div class="callout"><p><strong>Ceiling per lead</strong> = the most you'll pay per paying job × the share of those leads that become paid jobs.</p>
<p><strong>Example numbers:</strong> on a $300 job you're willing to spend 15% to get the customer: $45. If 40% of a source's leads book, your ceiling is $45 × 0.40 = <strong>$18 a lead</strong>. Bundle the customer's list into a $500 visit and the same 15% is $75, so your ceiling rises to $75 × 0.40 = <strong>$30 a lead</strong>.</p></div>
<p>That's why bigger visits matter so much in this trade. A minimum charge or a "half-day list" price raises the ticket on every lead source at once. If you're unsure how to price that, ${A("/guides/flat-rate-vs-hourly-pricing", "flat rate vs hourly pricing")} walks through the trade-offs.</p>

<h2>Where should a handyman start if they quit lead sites?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while you're on a ladder. Our guide on ${A("/guides/missed-call-cost-for-handyman-businesses", "what missed calls cost a handyman")} does that math.</li>
<li><strong>Follow up on every quote.</strong> Moving your lead-to-paid rate from 40% to 50% cuts the cost per job of every source by a fifth.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For many handymen that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-handyman-businesses", "Local Services Ads guide for handyman businesses")} covers the costs and the small-ticket math.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per paying job from the other sources is lower.</li>
</ol>
<p>Job software like Jobber or Housecall Pro is good at running the jobs you already have. It won't, on its own, bring the customer back next spring; that takes texts, review requests and a Google profile that keeps working.</p>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, quote follow-ups and past-customer texts. Review requests are {{PRICE:reviews}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a handyman get leads without Angi or Thumbtack?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, past customers, and referrals from neighbors, realtors and property managers. Compare them by cost per paying job, not cost per lead."],
      ["How do I calculate cost per paying job?", "Divide your cost per lead by the share of leads that become paid jobs. Example: $30 per lead with 15 paid jobs per 100 leads is $30 divided by 0.15, which is $200 per paying job."],
      ["How much do handyman leads cost on Angi or Thumbtack?", "Neither publishes a price list. Angi prices vary by task and location and a request can go to up to five pros. Thumbtack shows the price in your Pro account. Get current terms in writing and track what each lead turns into."],
      ["Is Angi worth it for a handyman?", "It can be. Hook Agency's 2026 review says Angi tends to work better for fast-decision services like handyman work, for pros who respond within minutes. If you can't call back that fast, shared leads usually cost too much per job."],
      ["What does a Google ad lead cost for a handyman?", "LocaliQ's 2025 benchmarks put handyman Search ads at $54.05 per lead, below the home-services median of $90.92. One agency's 2026 data puts handyman Local Services leads at about $42, from only two campaigns."],
      ["What is the cheapest source of handyman work?", "Usually past customers, referrals and your own Google Maps listing, because nobody else gets the lead and handyman customers often book again. They take time to build, so keep one measured paid source running meanwhile."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for handyman businesses
  {
    slug: "local-services-ads-for-handyman-businesses",
    path: "/guides/local-services-ads-for-handyman-businesses",
    title: "Local Services Ads for Handyman Businesses: Cost and Math",
    description: "Google Local Services Ads for handymen: eligibility, what a handyman lead costs, missed-call charges, the Verified badge, and the math on a $300 job.",
    h1: "Google Local Services Ads for handyman businesses: what leads cost and when they pay",
    lede: "Handyman is one of the categories Google lists for Local Services Ads, and you pay per lead (a call, message or booking), not per click. One agency's 2026 data puts handyman leads at about $42; Google publishes no prices. On a $300 job they pay when you answer fast, book a high share of leads and bundle small jobs into bigger visits.",
    eyebrow: "Handyman ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your handyman business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> handyman businesses can run Local Services Ads where Google offers the category, so check eligibility for your area. You pay for valid leads, including missed calls over 20 seconds during your business hours. Handyman leads ran about $42 in one agency's data, compared with $54 a lead on handyman Search ads. On a $300 ticket, the ads only pay if you book a high share of leads, raise the size of each visit, or win customers who come back. Handyman isn't among the categories Google names for the first group moving these ads into Google Ads; service-area businesses follow in late 2026 and remaining categories in 2027, and manual lead disputes end with the move.</p></div>

<p>This is the handyman version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can a handyman business run Google Local Services Ads?</h2>
<p>Yes. ${LSA_START()} lists Handyman among its service categories and tells you to check eligibility for your area, because not every category runs everywhere. Before the badge, Google asks for things like a license, or a business registration if your work doesn't need a license, plus reviews where the category requires them and a billing setup.</p>
<p>One handyman-specific catch: many states limit what you can do without a contractor's license, often by job size or type of work. Google checks licenses where they're required, and you're paying for every lead you get. Only switch on job types you're allowed to do in your state, and check your state's rules if you're not sure.</p>

<h2>How do Local Services Ads charge a handyman?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email getting in touch again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are often cheaper than calls.</li>
</ul>
<p>Handymen get few true emergencies, but a lot of calls come in the evening from people booking after work. If your listed hours run to 7pm and you're still on a job or at dinner, those missed calls are charged, and ${LSA_RANKING("Google's ranking page")} says missed calls can hurt where you show. List only the hours someone actually answers, and use message leads after that.</p>

<h2>What does a handyman Local Services Ads lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Handyman cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${CALLS99()} LSA cost estimator</td><td>$41.98 average, $42.67 median</td><td>Two client campaigns over the last 12 months, page updated late 2026; a company that sells ad management</td></tr>
<tr><td>For comparison: Google Search ads, handyman services (${LOCALIQ("LocaliQ")})</td><td>$54.05</td><td>Search ads, not Local Services Ads; 3,211 campaigns, April 2024 to March 2025</td></tr>
<tr><td>For comparison: home-services median, Search ads (LocaliQ)</td><td>$90.92</td><td>Across 16 home-service categories</td></tr>
</tbody>
</table>
<p>Your real number depends on your town, how many handymen bid there, and the season. Expect more competition in the spring rush and before the holidays.</p>

<h2>Is it worth it on a $300 job? Do the math per paying job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per paying job = what you spent ÷ paid jobs from the ads.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,000 in a month at $42 a lead: about 24 leads. Four are spam, wrong numbers or outside your area (Google may credit some of those). Of the other 20, you book half, using the 50% close rate in our handyman calculators: 10 jobs at $300 = $3,000. $1,000 ÷ 10 = <strong>$100 per paying job</strong>, a third of each ticket.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per job × your lead-to-paid rate. If you'll give up $60 of a $300 job and book 50% of leads, your ceiling is $30 a lead, below the $42 above. To make $42 work you'd need to book 70% of leads ($42 ÷ $60), raise the average visit, or count the jobs those customers book later.</p></div>
<p>That last point is where handymen differ from roofers. Say each new customer from the ads books one more $300 job within a year. The same 10 customers are now worth $6,000, and the $1,000 is about 17% of it. Whether your customers come back is the number to watch. To compare Local Services Ads with lead sites, referrals and Google Maps on the same math, see ${A("/guides/handyman-leads-without-angi", "handyman leads without Angi or Thumbtack")}, or plug your own numbers into the ${A("/tools/cost-per-lead-calculator?trade=handyman", "cost per lead calculator for handyman businesses")}.</p>

<h2>Settings that keep handyman lead costs down</h2>
<ul>
<li><strong>Job types:</strong> switch off anything you don't do, don't want at the going lead price, or aren't licensed for. A $42 lead for a 20-minute job you'd rather skip is money gone.</li>
<li><strong>Service area:</strong> list the towns you actually drive to. On a small ticket, a 45-minute drive eats the job, and Google no longer credits "area not serviced".</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, let message leads come in, usually at a lower price.</li>
<li><strong>Budget by season:</strong> raise it before the spring rush and the weeks before the holidays, and lower it when you're booked two weeks out.</li>
<li><strong>Mark every lead:</strong> note whether each one booked and what it paid. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed and Google Screened, with one Google Verified badge. ${SERT()} reported the notice Google sent advertisers, with the switch effective October 20, 2025. ${LSA_VERIFIED()} adds that advertisers who already met the checks got the new badge automatically, the money-back guarantee ended for services booked from December 7, 2025, and ranking isn't affected by the change.</p>
<p>If your van, website or quotes still say "Google Guaranteed", update them. Customers who look it up will find the guarantee no longer exists.</p>

<h2>Do reviews matter for handyman Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews come from your Google Business Profile and that star rating and number of reviews affect how you rank. The ranking page also lists response time, photos and completed checks next to your bid.</p>
<p>Handymen are well placed here: lots of small jobs means lots of chances to ask. A text with your Google review link the afternoon you finish is easy to act on. One of our clients, Presidential Roofing in Utah, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the review requests we set up. For handyman-specific steps, see ${A("/guides/how-to-get-more-google-reviews-for-handyman", "how to get more Google reviews as a handyman")}.</p>

<h2>Can you dispute bad handyman leads?</h2>
<p>Less than you used to. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads over 30 days and may credit poor-quality, duplicate or invalid ones automatically. Two limits:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads. Leave a job type on and you pay for those calls.</li>
<li>${LSA_MIGRATION()} lists the first group moving Local Services Ads into Google Ads from August 2026 (its examples include plumbing, HVAC, electrical, roofing and others). Handyman isn't named among them. Service-area businesses without storefronts follow in late 2026 and remaining categories in 2027. After the move, manual disputes end, weekly budgets become daily averages, manual bidding ends, and one campaign-level target cost per lead (Google calls it Target CPA) covers every job type in that campaign. Your Google Verified badge carries over.</li>
</ul>

<h2>When are Local Services Ads worth it for a handyman, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, including evenings you list</td><td>Most calls go to voicemail while you're on a job</td></tr>
<tr><td>Your average visit is well above a single small fix</td><td>Most jobs are one quick item at a low price</td></tr>
<tr><td>Customers come back and refer neighbors</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>Your Google rating and review count are close to the handymen around you</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what these ads rank on: Google reviews after every job, a managed Google Business Profile, and calls that get answered or texted back when you're on a job. Want to see how your reviews and profile compare with the handymen you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["Can handyman businesses use Google Local Services Ads?", "Yes. Google's Local Services getting-started page lists Handyman as a category. Availability varies by area, so check eligibility in the Local Services sign-up, and only switch on job types you're licensed to do in your state."],
      ["How much do Local Services Ads cost for a handyman?", "Google doesn't publish prices. One agency's 2026 data put handyman leads at about $42 on average, from only two campaigns. Handyman Search ads averaged $54.05 a lead in LocaliQ's 2025 benchmarks."],
      ["Are Local Services Ads worth it on small handyman jobs?", "Only if the math works. On a $300 job where you'll spend $60 to win the customer and book half your leads, your ceiling is $30 a lead. Bigger visits, a higher booking rate and repeat customers are what make a $40-plus lead pay."],
      ["Do I pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. List only the hours someone really answers."],
      ["Is Google Guaranteed still available for handymen?", "No. Google replaced Google Guaranteed and its other Local Services badges with one Google Verified badge from October 2025 and ended the money-back guarantee for services booked from December 7, 2025."],
      ["When do handyman Local Services Ads move into Google Ads?", "Handyman isn't among the categories Google names for its first group from August 2026. Google says service-area businesses without storefronts follow in late 2026 and remaining categories in 2027. After the move, manual lead disputes are no longer supported."],
    ],
  },

  // ---------------------------------------------------------------- 3. Handyman marketing budget
  {
    slug: "handyman-marketing-budget",
    path: "/guides/handyman-marketing-budget",
    title: "Handyman Marketing Budget: How Much to Spend (With Math)",
    description: "How much a handyman business should spend on marketing: work back from your revenue goal to jobs, repeat work, leads and a budget per channel. Worked example.",
    h1: "How much should a handyman business spend on marketing?",
    lede: "Home-service guidelines say 5 to 7% of revenue, but handyman budgets often run higher because each job is small. A better answer comes from working backward: revenue goal ÷ average job = jobs, minus the jobs your past customers will bring, ÷ your booking rate = leads, and leads × cost per lead for each channel = your budget. Here's that worked through for a $240,000 year.",
    eyebrow: "Handyman budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a handyman budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 7% of revenue as a sanity check, not a target. At $300 a job you need hundreds of customers a year, so new-customer marketing often runs closer to 10%. In the example below, $240,000 at $300 a job needs 800 jobs; if half come from past customers and referrals, you need 800 leads and a channel mix costing about $24,700 (10.3%). Raise the average visit to $360 and you need about 133 fewer leads, about $3,700 a year you don't spend. Bigger visits and repeat work move a handyman budget more than any ad setting.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money turns into paid jobs. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the handyman version, built from the job up.</p>

<h2>What percentage of revenue should a handyman spend on marketing?</h2>
<p>${HOOK_BUDGET()}, a home-services marketing agency, recommends 5 to 7% of revenue for home service companies: about 5% when you're booked out and 6 to 7% when you're growing (page updated November 2026). We couldn't find a handyman-specific survey, so treat it as a guardrail.</p>
<p>What those percentages mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>7%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$150,000</td><td>$7,500 ($625/mo)</td><td>$10,500 ($875/mo)</td><td>$15,000 ($1,250/mo)</td></tr>
<tr><td>$300,000</td><td>$15,000 ($1,250/mo)</td><td>$21,000 ($1,750/mo)</td><td>$30,000 ($2,500/mo)</td></tr>
<tr><td>$600,000</td><td>$30,000 ($2,500/mo)</td><td>$42,000 ($3,500/mo)</td><td>$60,000 ($5,000/mo)</td></tr>
</tbody>
</table>

<h2>Why handyman marketing costs more as a share of revenue</h2>
<p>It's the ticket size. The national average handyman job is $300 on ${FIXR()} (updated January 2025). At that price, $100,000 of work is 333 jobs. A roofer at $10,000 a roof needs 10. Every one of your jobs needs a customer, and every customer has to be found once, so the same cost per lead is a much bigger slice of each job.</p>
<p>Two things pull the percentage back down, and both are in your hands: customers who book you again, and visits that cover the whole list instead of one item.</p>

<h2>What counts as marketing spend for a handyman?</h2>
<p>Count everything you pay to get someone to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, Nextdoor or Facebook) and any management fees.</li>
<li>Thumbtack, Angi or other lead-site charges and memberships.</li>
<li>Website, hosting, and the tools that answer, text and follow up.</li>
<li>Van lettering, yard signs, door hangers and fridge magnets.</li>
<li>Referral thank-yous to neighbors, realtors or property managers.</li>
</ul>
<p>Whatever you decide counts, keep it the same every year so you can compare.</p>

<h2>How to build a handyman marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal</strong> for the year.</li>
<li><strong>Average job.</strong> Fixr's national average is $300; use your own from your invoices.</li>
<li><strong>Repeat share:</strong> the share of jobs from past customers and referrals.</li>
<li><strong>Booking rate:</strong> the share of new leads that become paid jobs.</li>
<li><strong>Cost per lead by channel</strong> from your bills, or the published figures below.</li>
</ol>

<h2>Worked example: a $240,000 handyman year</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $240,000 ÷ $300 average job = <strong>800 jobs</strong>, about 15 a week.</p>
<p><strong>From people who know you:</strong> say 50% come from past customers and referrals = 400 jobs.</p>
<p><strong>From new leads:</strong> 400 jobs ÷ 50% booking rate = <strong>800 leads</strong>, about 15 a week.</p></div>
<p>Now spread those 800 leads across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed $600/mo)</td><td>400</td><td>$18</td><td>$7,200</td></tr>
<tr><td>Google Local Services Ads</td><td>200</td><td>$42 (${CALLS99("99 Calls")} handyman average, 2026)</td><td>$8,400</td></tr>
<tr><td>Google Search ads</td><td>80</td><td>$54 (${LOCALIQ("LocaliQ")} handyman figure)</td><td>$4,320</td></tr>
<tr><td>Van, yard signs, door hangers near finished jobs</td><td>80</td><td>$15</td><td>$1,200</td></tr>
<tr><td>Thumbtack or Angi to fill gaps</td><td>40</td><td>$30 (example; not published)</td><td>$1,200</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest book)</td><td>n/a</td><td>$2,400</td></tr>
<tr><td><strong>Total</strong></td><td><strong>800</strong></td><td></td><td><strong>$24,720 (10.3% of $240,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per new customer:</strong> $24,720 ÷ 400 new-customer jobs = <strong>about $62 each</strong>, roughly a fifth of a $300 job. That's high for one job and fine if those customers book again. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>

<h2>Bigger visits and repeat work: the two levers that matter most</h2>
<p>Same example, one change at a time. The blended cost of the 800 leads, without the tools line, is $22,320 ÷ 800 = about $27.90 a lead.</p>
<ul>
<li><strong>Average visit $360 instead of $300</strong> (one more item per visit): $240,000 ÷ $360 = about 667 jobs. Half come from past customers, and at a 50% booking rate the other half (about 333 jobs) needs about 667 leads. That's <strong>about 133 fewer leads</strong>, about <strong>$3,700 a year</strong>.</li>
<li><strong>60% repeat instead of 50%:</strong> 800 jobs × 40% = 320 from new leads, so 640 leads. That's <strong>160 fewer leads</strong>, about <strong>$4,500 a year</strong>.</li>
</ul>
<p>The first lever is pricing and how you quote: a minimum charge, or asking "anything else on the list while I'm here?" (see ${A("/guides/flat-rate-vs-hourly-pricing", "flat rate vs hourly pricing")}). The second is staying in touch: a text after every job, a review request, and a note before the spring rush. Quotes that go quiet are the leak in between, which our ${A("/guides/handyman-estimate-follow-up", "handyman estimate follow-up guide")} covers.</p>

<h2>How should a handyman budget change through the year?</h2>
<p>${GETX()} describe handyman demand as steady year-round with bumps in spring and before the holidays. Split the budget into two parts:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website, follow-up and past-customer texts. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it before the spring rush and the pre-holiday weeks, and lower it when you're booked two weeks out. In quiet weeks, text past customers before you buy more ads; see the ${A("/guides/handyman-busy-season-playbook", "handyman busy season playbook")} for the rush itself.</li>
</ul>

<h2>Signs your handyman budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> gaps in the calendar in spring, you can't say where last month's jobs came from, or one lead site brings almost everything.</li>
<li><strong>Too high:</strong> leads come in but calls go to voicemail, quotes go out with no follow-up, or your cost per new customer keeps climbing while jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to shared leads while your Google reviews and past-customer list sit untouched.</li>
</ul>
<p>When it's too high, cutting is rarely the first fix. Answering every call and following up on every quote usually lowers your cost per job faster. Job software like Jobber or Housecall Pro keeps the jobs organized; it's the follow-up, review and Google work that brings the next ones.</p>

<h2>Handyman marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your business</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (first year or two, few reviews)</td><td>More on paid leads (Local Services Ads, Search, a lead site to fill gaps), plus asking every customer for a Google review</td><td>Paid sources fill the calendar while your repeat list is still short</td></tr>
<tr><td>Established, a few hundred past customers</td><td>More on Google Maps, your website and past-customer texts; ads only to fill quiet weeks</td><td>Repeat jobs and referrals cost almost nothing per job</td></tr>
<tr><td>Adding a second van or a helper</td><td>Raise ad spend for a few months, and push bigger visits so each new lead covers more of the extra payroll</td><td>Two people need roughly twice the booked hours</td></tr>
</tbody>
</table>
<p>This is our rule of thumb, not survey data. Track every job's source from day one, so next year's budget starts from your own numbers instead of a guideline.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a handyman spend on marketing?", "Home-service guidelines say 5 to 7% of revenue, more when growing. Because handyman jobs are small, new-customer marketing often runs closer to 10%. Build the real number from jobs needed, repeat share, booking rate and cost per lead."],
      ["How do I work out how many leads my handyman business needs?", "Divide your revenue goal by your average job to get jobs, subtract the jobs past customers and referrals will bring, then divide by your booking rate. Example: 800 jobs, half repeat, 50% booking rate is 800 leads."],
      ["Why does handyman marketing cost more as a percentage than other trades?", "Each job is small. At $300 a job, $100,000 of work is 333 customers to find, while a roofer needs about 10 roofs. Repeat customers and bigger visits bring the percentage back down."],
      ["Should a handyman cut marketing in slow months?", "Cut flexible ad spend if you're booked, but keep reviews, your Google profile, follow-up and past-customer texts running. In quiet weeks, text past customers before buying more ads."],
      ["Is it better to raise my budget or my average job?", "Usually the average job first. In a $240,000 example, raising the average visit from $300 to $360 cut the leads needed by about 133, about $3,700 a year. More repeat work had a similar effect."],
      ["Do I still need marketing if I use Jobber or Housecall Pro?", "Yes. Job software organizes the work you already have. Getting new customers and bringing old ones back takes a Google profile, reviews, follow-up texts and, if you choose, ads."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend handyman
  {
    slug: "chatgpt-recommend-handyman",
    path: "/guides/chatgpt-recommend-handyman",
    title: "Does ChatGPT Recommend Your Handyman Business? How to Check",
    description: "Find out if ChatGPT names your handyman business: how AI assistants pick local handymen, a 5-prompt self-test to run today, and what to fix first.",
    h1: "Does ChatGPT recommend your handyman business? How AI picks handymen, and a 5-prompt test",
    lede: "Ask ChatGPT for a reliable handyman in your town and it will usually name a few businesses, not ten links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the handymen it names tend to have strong reviews, the same details everywhere, clear pages listing the jobs they do, and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for handymen",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your handyman business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> customers are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page listing the jobs you do, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a handyman?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location to give local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible to show in Search, and it lists keeping your Business Profile up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and business name.</p>
<ol>
<li><strong>"Who's a reliable handyman in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"I need someone to mount a TV and hang shelves this weekend in [town]. Who should I call?"</strong> The small-job version most of your calls look like.</li>
<li><strong>"Which handymen in [town] do drywall repair, door fixes and small plumbing like faucets?"</strong> Tests whether AI knows what you actually do.</li>
<li><strong>"Is [your business] a good handyman? What do reviews say?"</strong> Checks whether the AI knows you, and whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your business] and [the handyman you lose to most] in [town]."</strong> Shows what the AI thinks the other business does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong town, jobs you stopped doing</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about a no-show</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site profile or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a handyman?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 4 calls a month start with an AI answer, and you book half of them (the 50% close rate in our handyman calculators) at the ${FIXR("Fixr")} national average of $300: 4 × 0.5 × $300 = <strong>$600 a month, $7,200 a year</strong>. If each of those customers books you once more in the year, double it. If a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my handyman business?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a bare Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add a page for your main jobs</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or towns across listings, often after a rebrand or a new number</td><td>Make Google, Bing, Apple Maps, Yelp, Nextdoor and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers home services")</td><td>Website doesn't list the jobs you do, or where</td><td>Name your jobs in plain text: TV mounting, drywall patching, door and lock fixes, furniture assembly, caulking, fixture swaps, with your towns</td></tr>
<tr><td>Competitor named from a "best handymen in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where locals look: chamber of commerce, BBB, neighborhood groups, local news, sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or puts services in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The handyman category as primary, every service listed, real job photos, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-handyman", "Google Business Profile for handymen")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that name the job ("fixed our sticking back door and patched two walls in an afternoon") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-handyman", "how to get more Google reviews as a handyman")}.</li>
<li><strong>A page for your main jobs.</strong> Plain words, your name and towns on the page. If your site can't do this, see ${A("/guides/handyman-website-cost", "what a handyman website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> A local association, a realtor's list of recommended trades, a community sponsorship that gets written up.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business.</p>

<h2>What do homeowners ask AI about handyman work?</h2>
<p>People ask the questions that come before the call, and the AI answers with whatever pages explain it best. These are worth a plain-words answer on your site, written for your town:</p>
<ul>
<li>How much does a handyman charge per hour in [town]? (${FIXR("Fixr")} puts the national range at $50 to $100, most around $65, with $130 the most common minimum. Give your own and explain your minimum.)</li>
<li>Handyman or contractor: who do I call for this job? (Explain what your state lets a handyman do, and what you refer out.)</li>
<li>Can I give a handyman a list of small jobs for one visit?</li>
<li>Is it worth hiring a handyman for a TV mount or furniture assembly?</li>
<li>Do handymen need to be licensed and insured?</li>
</ul>
<p>That last one works in your favor. A local handyman with years of reviews, insurance and clear limits on the website is what most consumer advice tells people to look for.</p>

<h2>What happens after the AI names you?</h2>
<p>The customer still has to reach you, and many search in the evening after work. If that call goes to voicemail, they tap the next name. Being recommended only pays if the call gets answered or texted back within minutes; our guide on ${A("/guides/missed-call-cost-for-handyman-businesses", "what missed calls cost a handyman")} does that math.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local handymen?", "Yes, when it searches the web it often names a few local handymen. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my handyman business?", "Open ChatGPT in a private window with web search on and ask who's a reliable handyman in your town, who to call for a TV mount this weekend, which handymen do drywall and door repairs, whether your business is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my handyman business?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website that doesn't list your jobs and towns, details that don't match across listings, or no mentions on other sites."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for handymen?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that name the job give AI tools better material."],
      ["Is AI search optimization different from SEO for a handyman?", "Mostly it's the same foundation: a complete Google profile, reviews, matching listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is answering customers' questions directly."],
    ],
  },
];
