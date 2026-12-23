// HVAC "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs, rewritten for heating and cooling: service tickets plus system replacements, heat waves and cold
// snaps, maintenance-plan members, and techs who spot old systems on every call.
//
// Queries targeted and intent:
// 1. hvac-leads-without-angi: "hvac leads without angi", "hvac leads without homeadvisor", "is homeadvisor worth it for
//    hvac", "how much do hvac leads cost", "best hvac lead sources". Intent: an HVAC owner paying for shared leads wants
//    cheaper sources and a fair way to compare them. Angle: cost per booked job, with a check on what a customer is
//    worth beyond the first ticket. Links how-to-get-more-hvac-customers (30-day plan) and angi-vs-thumbtack-vs-homeadvisor
//    (how lead sites bill) instead of repeating them.
// 2. local-services-ads-for-hvac-companies: "hvac local services ads cost", "google local services ads hvac", "hvac LSA
//    cost per lead", "google guaranteed hvac", "google verified hvac". Intent: an HVAC owner deciding whether to start or
//    keep Local Services Ads. Angle: HVAC math (cheap repair tickets vs replacements) and the heat-wave missed-call charge.
//    Setup lives in local-services-ads-for-contractors, all-trade prices in google-local-services-ads-cost-per-lead.
// 3. hvac-marketing-budget: "hvac marketing budget", "how much should an hvac company spend on marketing", "hvac
//    marketing budget percentage". Intent: an owner wants a number and a way to check it. Angle: build it from calls,
//    booking rate, tickets and replacements. General benchmarks live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-hvac-company: "does chatgpt recommend my hvac company", "AI search for hvac companies", "AEO for
//    hvac". Intent: an owner heard homeowners ask ChatGPT who can fix their AC and wants to know if they show up and what
//    to fix. Angle: a 5-prompt self-test with HVAC prompts (no AC, no heat, heat pumps).
//
// Sources read 2026-12-01 (WebFetch unless noted):
// - LocaliQ home-services search benchmarks: Air Conditioning Installation & Repair CPL $127.74, CVR 6.56%, CPC $9.68;
//   Heating & Furnaces CPL $129.02; home-services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Fast Digital Marketing LSA cost page: HVAC $51 a lead (SearchLight Digital, February 2026 benchmark) and $80 a lead
//   (The Media Captain, August 2025).
// - Google Ads migration notice (support.google.com/google-ads/answer/17213585): HVAC in the August 2026 first phase;
//   manual lead disputes no longer supported; weekly budgets become daily averages; one campaign-level target.
// - Fixr AC repair cost (updated Jan 29, 2026): national average $375, typical $250 to $700; emergency visits 2 to 3
//   times the normal hourly rate. Fixr AC installation cost (updated Jan 28, 2026): about $6,000, typical $5,000 to $12,000.
// - The Valley Marketing Group (June 23, 2026): Angi/HomeAdvisor HVAC leads $35 to $90 (citing LeadTruffle and 7ten
//   Marketing), about $300 a year for access, standard leads sent to 3 to 8 contractors.
// - WebFX HVAC marketing benchmarks (modified Oct 15, 2026): 7% of revenue reinvested in marketing (their figure).
// - CI Web Group HVAC budget guide (June 2, 2026): 4-8% holding, 7-10% steady growth, 10-15% aggressive (their framework).
// - BrightLocal Local Consumer Review Survey 2026 (Feb 11, 2026): AI tools for local recommendations 6% -> 45%; 82% read
//   AI review summaries; 97% read reviews.
// - Read 2026-12-01/02 for the roofing batch and reused here with the same links: Google Local Services help pages
//   (leads and charging 7195435, ranking 7527305, reviews 7496631, credits 15100654, Verified badge 16498018), Google's
//   Aug 20, 2025 Google Verified post, Search Engine Roundtable (Oct 20, 2025 switch), OpenAI "ChatGPT search" help page,
//   Google Search Central "AI features and your website", Lilach Bullock AI Overviews study (88% of local-service searches).
// - From the research file with its link: HBR / Oldroyd et al. 2011 speed-to-lead study (scholarsarchive.byu.edu).
// Left out as unverifiable: the "Angi $542 per booked job vs LSA $190" figure (only seen second-hand in a search summary),
// an ACCA "average contractor spends 6%" figure (could not find the primary source), HomeAdvisor/Angi/ConsumerAffairs
// HVAC replacement prices (all returned 403), any exact list of HVAC job types inside Local Services Ads, any heat-wave
// lead-price spike for LSA, and any claim about exactly how ChatGPT ranks businesses.
// Example inputs match app/lib/trade-presets.ts for hvac: $450 average ticket, 60 calls a week, 50% booked, heat wave 2.5x.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google Local Services pages (read 2026-12-01/02)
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

// Cost and benchmark sources (read 2026-12-01)
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const FASTDM = (t = "Fast Digital Marketing's Local Services Ads cost page") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const VALLEY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/homeadvisor-angi-cost-per-lead-contractors-2026/", t);
const FIXR_REPAIR = (t = "Fixr's AC repair cost guide") => A("https://www.fixr.com/costs/air-conditioner-repair", t);
const FIXR_AC = (t = "Fixr's AC installation cost guide") => A("https://www.fixr.com/costs/air-conditioner-installation", t);
const WEBFX = (t = "WebFX") => A("https://www.webfx.com/blog/home-services/hvac-marketing-benchmarks/", t);
const CIWEB = (t = "CI Web Group") => A("https://www.ciwebgroup.com/blog/hvac-marketing-budget-guide-2026", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);
const HBR = (t = "a 2011 study of 2,241 companies") => A("https://scholarsarchive.byu.edu/facpub/9711", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. HVAC leads without Angi
  {
    slug: "hvac-leads-without-angi",
    path: "/guides/hvac-leads-without-angi",
    title: "HVAC Leads Without Angi or HomeAdvisor: Cost per Job",
    description: "How to get HVAC leads without Angi or HomeAdvisor: compare LSA, Google ads, Maps, past customers and referrals by cost per booked job, with the math.",
    h1: "HVAC leads without Angi or HomeAdvisor: judge every source by cost per booked job",
    lede: "You can get HVAC leads without Angi or HomeAdvisor from Google Local Services Ads, Google Search ads, your Google Maps listing, past customers, maintenance-plan members and referrals. To compare them, divide what a lead costs by how often that kind of lead books a visit. That gives you cost per booked job, and on a repair ticket of a few hundred dollars it decides whether a source makes you money or just keeps the trucks moving.",
    eyebrow: "HVAC leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your HVAC leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked job = cost per lead ÷ the share of those leads that book. A $60 shared lead that books 15% of the time costs $400 per job, nearly the whole ticket on a $450 repair. A $65 Local Services lead (an example between the $51 and $80 agency figures) that books 40% of the time costs about $163. Your own Google Maps listing, past customers and maintenance-plan members are usually the cheapest per job, but they take months to build. The safe way off lead sites is to keep one paid source you can measure running while you build the rest.</p></div>

<p>If you're looking for HVAC leads without HomeAdvisor or Angi, you know how it goes: a "no AC" lead comes in on a hot afternoon, you call back in five minutes, and the homeowner already has another company's tech on the way. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or give a growth plan (see ${A("/guides/how-to-get-more-hvac-customers", "how to get more HVAC customers in 30 days")}). It gives you one number to compare every source on.</p>

<h2>How do you work out cost per booked HVAC job?</h2>
<p>Cost per lead is the number on the invoice. It's the wrong one to judge by, because a lead nobody else was sold books far more often than one sent to several companies at once. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book a visit.</p>
<p><strong>Worked example (example numbers):</strong> say you pay $60 a lead. Of 100 shared leads, you reach 50 and 15 book a visit. $60 ÷ 0.15 = <strong>$400 per booked job</strong>. On a $450 average ticket, that's 89% of the ticket gone before parts, labor or fuel. For a sense of scale, ${FIXR_REPAIR()} puts the national average AC repair at $375 (updated January 2026).</p>
<p><strong>The second check:</strong> an HVAC customer can be worth more than the first ticket. Say 1 in 20 booked repair customers replaces their system with you within a few years, at the roughly $6,000 that ${FIXR_AC()} gives for a new central AC. That adds $6,000 ÷ 20 = $300 of expected value per booked job. Use your own replacement rate, not a hopeful one.</p></div>
<p>Shops that track this are often surprised. The "cheap" lead is frequently the expensive one, and the source with the biggest invoice can be the cheapest per job. If you don't track where calls come from yet, start today: ask every caller how they found you and note it on the job.</p>

<h2>Is Angi or HomeAdvisor worth it for HVAC companies?</h2>
<p>Sometimes, for a new shop with few reviews and open days on the board. Angi doesn't publish prices. ${VALLEY()} (June 2026) put HVAC leads at $35 to $90 each, citing LeadTruffle and 7ten Marketing, plus about $300 a year for access, and said standard leads go to 3 to 8 contractors at once. Treat those as estimates, not a price list.</p>
<p>Speed is the whole game with a shared lead. In ${HBR()}, published in Harvard Business Review, firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. On a shared "AC not cooling" lead, an hour is far too late: the homeowner books whoever calls first.</p>
<p>Where shared leads still make sense: you're new, it's a slow shoulder month, you can call back within five minutes every time, and you track cost per booked job so you know when to stop.</p>

<h2>HVAC lead sources compared by cost per booked job</h2>
<p>Cost-per-lead figures are from the sources named. The booking rates are <strong>example numbers</strong> to show the math. Use your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example booking rate</th><th>Cost per booked job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>$35 to $90 (agency estimate, 2026)</td><td>15%</td><td>$60 ÷ 0.15 = $400</td><td>Several other HVAC companies</td></tr>
<tr><td>Google Local Services Ads</td><td>$51 (SearchLight Digital, Feb 2026) to $80 (The Media Captain, Aug 2025), via ${FASTDM("Fast Digital Marketing")}</td><td>40%</td><td>$65 ÷ 0.40 = $163</td><td>Nobody: the homeowner chose you</td></tr>
<tr><td>Google Search ads</td><td>$127.74 for AC repair and install, $129.02 for heating and furnaces (${LOCALIQ()})</td><td>35%</td><td>$128 ÷ 0.35 = $366</td><td>Nobody, but they may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $1,000 ÷ 40 calls = $25</td><td>50%</td><td>$25 ÷ 0.50 = $50</td><td>Nobody</td></tr>
<tr><td>Past customers and maintenance members</td><td>Example: a $200 text and postcard campaign books 10 tune-ups</td><td>Counted per booking</td><td>$200 ÷ 10 = $20</td><td>Nobody</td></tr>
<tr><td>Referrals</td><td>Example: a $50 thank-you per booked job</td><td>Paid only when booked</td><td>$50</td><td>Nobody</td></tr>
</tbody>
</table>
<p>Two honest notes. HVAC Search ads cost well above the home-services median of $90.92 in LocaliQ's data (3,211 campaigns, April 2024 to March 2025), and AC repair ads converted a little below the median (6.56% of clicks vs 7.33%). And every source gets more expensive per job when calls go unanswered: in a heat wave, a 40% booking rate can fall fast if half the calls hit voicemail.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=hvac", "cost per lead calculator, preloaded for HVAC")} does the division for you.</p>

<h2>Why your own listing and past customers win per job</h2>
<p>These sources cost the least per job because nobody else is sold the same homeowner. The catch is time: they take months to build, not days.</p>
<ul>
<li><strong>Google Maps:</strong> a homeowner searching "AC repair near me" sees three companies in the map pack before anything else. Your primary category (HVAC contractor or similar), service area, photos and especially your Google review count and how recent they are decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-hvac", "how to rank higher on Google Maps for HVAC")}.</li>
<li><strong>Maintenance-plan members:</strong> a member with a breakdown calls you, not a search engine. Every plan you sell is a future no-heat call nobody else gets. See ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")}.</li>
<li><strong>Past customers:</strong> a pre-season tune-up text in spring and fall costs almost nothing and fills shoulder months.</li>
<li><strong>Tech-flagged replacements:</strong> your techs see 15-year-old systems every week. A written replacement option on every one of those calls, plus a follow-up, is a lead source you already pay for.</li>
<li><strong>Referrals:</strong> ask right after you restore heat or AC, when the homeowner is most grateful. A thank-you for a booked referral is common. (A reward for a <em>review</em> is not allowed by Google.)</li>
</ul>
<p>Reviews are the piece you can move fastest. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers with the review requests we set up.</p>

<h2>What about exclusive HVAC leads or booked calls?</h2>
<p>Some sellers offer exclusive leads or pre-booked appointments instead of shared ones. They cost more per lead, and the same formula tells you whether they pay. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per booked job × the share of those leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $90 per booked repair and a seller's leads book 35% of the time, you can pay up to $90 × 0.35 = <strong>$31.50 a lead</strong>. For replacement leads, if you'll pay $500 per sold system and 20% of leads buy, your ceiling is $500 × 0.20 = <strong>$100 a lead</strong>.</p></div>
<p>Before you sign, ask in writing: how the leads are generated, whether the same homeowner is sold to anyone else, what counts as a bad lead and how refunds work, and whether there's a minimum spend. Then run one test month and do the division.</p>

<h2>Where should an HVAC company start if it quits shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while your techs are in attics. Fix this first.</li>
<li><strong>Follow up on every replacement quote.</strong> One extra system sold covers a lot of $50 leads.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most HVAC shops that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-hvac-companies", "Local Services Ads guide for HVAC companies")} covers costs and settings.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per booked job from other sources is lower.</li>
</ol>
<p>Job software like Jobber, Housecall Pro or ServiceTitan is good at running the jobs you book. It doesn't create the calls. That part is your Google listing, reviews, answering and follow-up.</p>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, quote follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you want paid ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can an HVAC company get leads without HomeAdvisor or Angi?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, past customers, maintenance-plan members and referrals. Compare them by cost per booked job, not cost per lead."],
      ["How do I calculate cost per booked HVAC job?", "Divide your cost per lead by the share of leads that book a visit. Example: $60 per lead with 15 bookings per 100 leads is $60 divided by 0.15, which is $400 per booked job."],
      ["How much do HVAC leads cost on Angi or HomeAdvisor?", "Angi doesn't publish prices. One June 2026 agency article put HVAC leads at about $35 to $90 each plus roughly $300 a year for access, with standard leads sent to several contractors. Get current terms in writing."],
      ["Are Local Services Ads cheaper than Angi for HVAC?", "Often per booked job, because the homeowner picked you rather than being sent to several companies. Agency figures put HVAC Local Services leads at about $51 to $80 each. Google doesn't publish prices."],
      ["What is the cheapest source of HVAC leads?", "Usually maintenance-plan members, past customers, referrals and your own Google Maps listing, because nobody else gets the lead. They take months to build, so most shops keep one measured paid source running meanwhile."],
      ["Should I count replacements when judging a lead source?", "Yes, but carefully. Add the expected replacement value per booked job, using your own replacement rate. Example: 1 in 20 repair customers replacing a $6,000 system adds $300 per booked job."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for HVAC
  {
    slug: "local-services-ads-for-hvac-companies",
    path: "/guides/local-services-ads-for-hvac-companies",
    title: "Local Services Ads for HVAC Companies: Cost and Management",
    description: "Local Services Ads for HVAC companies: what a lead costs, managing LSA yourself vs hiring it out after the 2026 move into Google Ads, reviews, and when it pays.",
    h1: "Google Local Services Ads for HVAC companies: what leads cost and when they pay",
    lede: "Google Local Services Ads charge HVAC companies per lead (a call, message or booking), not per click. Agency figures put HVAC leads at about $51 to $80 each; Google publishes no prices. They pay when calls get answered even in a heat wave, your Google reviews hold up against nearby shops, and your cost per booked job leaves room on a repair ticket.",
    eyebrow: "HVAC ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your HVAC company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during your listed hours, which is exactly what happens in a heat wave. HVAC leads ran $51 (SearchLight Digital, February 2026) to $80 (The Media Captain, August 2025), well below HVAC Search ads at about $128 a lead. Google replaced Google Guaranteed with one Google Verified badge in October 2025. Your rating and number of Google reviews affect where you show. HVAC moved into Google Ads in the first group from August 2026, and manual lead disputes go away there, so set job types, area and hours carefully.</p></div>

<p>This is the HVAC version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge HVAC companies?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email contacting you again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls.</li>
</ul>
<p>That missed-call rule hits HVAC harder than most trades. Say your normal week is 60 calls and a heat wave brings 2.5 times that (example numbers): 150 calls, with every tech in an attic and the office line ringing over. Each caller who waits 25 seconds and hangs up is a lead you paid for and never spoke to, and ${LSA_RANKING("Google's ranking page")} says unanswered calls can also hurt where you show. If you can't staff the phones at those moments, our guide to ${A("/guides/after-hours-calls-for-hvac-companies", "after-hours calls for HVAC companies")} covers the options.</p>

<h2>What does an HVAC Local Services Ads lead cost?</h2>
<p>Google doesn't publish prices. These are the HVAC figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>HVAC cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>SearchLight Digital (via ${FASTDM()})</td><td>$51 (February 2026)</td><td>A benchmark across their contractor accounts</td></tr>
<tr><td>The Media Captain (same page)</td><td>$80 (August 2025)</td><td>One agency's client data</td></tr>
<tr><td>For comparison: Google Search ads (${LOCALIQ("LocaliQ")})</td><td>$127.74 AC repair and install; $129.02 heating and furnaces</td><td>3,211 campaigns, April 2024 to March 2025; not Local Services Ads</td></tr>
</tbody>
</table>
<p>The two Local Services figures differ because they cover different clients in different markets. Your real number depends on your town, the job types you leave on and how many shops bid in your area.</p>

<h2>Is it worth it? Do the math per booked job</h2>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ share of leads that book.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $3,000 in a month at $65 a lead: 46 leads. Six are spam, wrong numbers or duplicates (Google may credit some), so 40 are real, and you book half of them: <strong>20 jobs</strong>. $3,000 ÷ 20 = <strong>$150 per booked job</strong>. If 18 are repairs at a $450 average ticket ($8,100) and 2 turn into system replacements at about $6,000 each ($12,000, using ${FIXR_AC("Fixr's national average for a new central AC")}), the month brought in $20,100 on $3,000 of ads, about 15%.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × your booking rate. If you'll pay $100 per booked repair and book 50% of leads, your ceiling is $50 a lead.</p></div>
<p>Notice what that ceiling says: on repair tickets alone, Local Services Ads are tight. They pay best when you count replacements and the maintenance plans you sell on those first visits, so track all three. To compare Local Services Ads with shared leads and referrals on the same math, see ${A("/guides/hvac-leads-without-angi", "HVAC leads without Angi or HomeAdvisor")}.</p>

<h2>Settings that keep HVAC lead costs down</h2>
<p>Most wasted Local Services spend comes from settings, not the price per lead:</p>
<ul>
<li><strong>Service area:</strong> list the towns your techs actually drive to. A lead 70 minutes out that you turn down is still a lead you paid for, and Google no longer credits "area not serviced".</li>
<li><strong>Job types:</strong> go through the heating and cooling job types in your dashboard and switch off anything you don't do or don't want at the going price, for example ductwork or commercial units if that's not your work.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. If you advertise 24/7 no-heat service, someone has to answer at 2 a.m. Outside staffed hours, turn on message leads so homeowners can still reach you.</li>
<li><strong>Budget by season:</strong> raise it ahead of the first heat wave and the first cold snap. When you're booked three days out, lower it: a homeowner with no AC won't wait three days.</li>
<li><strong>Mark every lead:</strong> in your CRM or a spreadsheet, note whether each lead booked, what the ticket was, and whether it turned into a replacement or a plan.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed, Google Screened and License Verified by Google, with one Google Verified badge. ${SERT()} reported the notice Google sent advertisers, with the switch effective October 20, 2025. ${LSA_VERIFIED()} adds:</p>
<ul>
<li>Advertisers who already met the checks got the new badge automatically. New advertisers get it by completing screening.</li>
<li>The money-back guarantee is gone. Homeowners could only claim for services booked through the ads before December 7, 2025.</li>
<li>Google says ranking isn't affected by the change.</li>
</ul>
<p>If your website, trucks or invoices still say "Google Guaranteed", update them. A homeowner who looks it up will find the guarantee no longer exists.</p>

<h2>Do reviews matter for HVAC Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews are managed in your Google Business Profile, and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} lists rating, review count, response time, photos and completed checks next to your bid and how responsive you are.</p>
<p>So every Google review helps twice: in the map pack and in your ads. HVAC has a built-in advantage here: a homeowner whose heat you just restored on a freezing night is about as willing to leave a review as anyone gets. Send a text with your direct Google review link before the tech leaves the driveway. Cooling Comfort, an Inglewood HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} with the review requests we set up. More ideas in ${A("/guides/how-to-get-more-google-reviews-for-hvac", "how to get more Google reviews for HVAC")}.</p>

<h2>Can you dispute bad HVAC leads?</h2>
<p>Less than you used to. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads and may credit invalid ones automatically. Two changes limit that:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer gives credits for "job type not serviced" or "geo not serviced" leads.</li>
<li>${LSA_MIGRATION()} names HVAC in the first group of US home-service advertisers moving Local Services Ads into Google Ads, starting August 2026. After the move, manual lead disputes are no longer supported, weekly budgets become daily averages, and one target cost applies to the whole campaign unless you split campaigns. Download your old reports before migrating: Google says past performance reports don't carry over.</li>
</ul>

<h2>HVAC Local Services Ads management: do it yourself or hire it out?</h2>
<p>Managing Local Services Ads means four jobs, every week: answering and marking every lead, adjusting budget and hours to the weather, keeping job types and service area tight, and keeping reviews coming in. Since HVAC moved into Google Ads (from August 2026), there's a fifth: setting up campaigns, because one target cost now covers a whole campaign unless you split it.</p>
<table>
<thead><tr><th></th><th>Manage it yourself</th><th>Hire someone to manage it</th></tr></thead>
<tbody>
<tr><td>Weekly time</td><td>An hour or two of office time, more in the first month</td><td>A short check of their report</td></tr>
<tr><td>Marking leads booked or not</td><td>You or the office, every lead</td><td>Usually still you: only your team knows what booked. A good manager makes it a one-tap habit</td></tr>
<tr><td>Season changes</td><td>You raise and lower the budget yourself</td><td>They change it ahead of heat waves and cold snaps</td></tr>
<tr><td>Campaign setup in Google Ads</td><td>You learn it</td><td>They split campaigns so repairs and replacements don't share one target cost</td></tr>
<tr><td>Good fit</td><td>One location, steady weeks, an office manager who likes numbers</td><td>Busy seasons, several towns, or nobody with time to watch it</td></tr>
</tbody>
</table>
<p>If you hire it out, ask three things before you sign: do they report <strong>cost per booked job</strong>, not just leads; is their fee flat or a percentage of ad spend (a percentage rewards spending more); and does the account stay in your name if you leave. Whoever manages it, the ads only pay if calls get answered: in a heat wave, that's where most HVAC lead money is lost.</p>

<h2>When are Local Services Ads worth it for an HVAC company?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even on the hottest day</td><td>Most calls go to voicemail when it's busy</td></tr>
<tr><td>Your Google rating and review count are close to nearby shops</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>You track replacements and plans sold from ad leads</td><td>You judge it on repair tickets alone</td></tr>
<tr><td>Your cost per booked job is under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what these ads rank on: Google reviews after every job, a managed Google Business Profile, and calls that get answered, with ${A("/services/ai-answering-service", "AI answering")} that picks up several calls at once when a heat wave hits. Want to see how your reviews and profile compare with the shops you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["Should I hire someone to manage Local Services Ads for my HVAC company?", "Hire it out if nobody has an hour or two a week to mark leads, change the budget by season and set up campaigns in Google Ads. Before signing, ask whether they report cost per booked job, whether the fee is flat or a percentage of spend, and whether the account stays in your name."],
      ["How much do Google Local Services Ads cost for HVAC?", "Google doesn't publish prices. Agency figures put HVAC leads at about $51 (SearchLight Digital, February 2026) to $80 (The Media Captain, August 2025). Your price depends on your town, job types and competition."],
      ["Do I pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. Missed calls can also hurt your ranking, which matters most in a heat wave."],
      ["Is Google Guaranteed still available for HVAC companies?", "No. Google replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge in October 2025, and ended the money-back guarantee for services booked from December 7, 2025."],
      ["Are Local Services Ads worth it on small repair tickets?", "They can be tight. If you'll pay $100 per booked repair and book half your leads, your ceiling is $50 a lead. They usually pay when you count the replacements and maintenance plans those first visits lead to."],
      ["Can HVAC companies still dispute Local Services Ads leads?", "Google may credit invalid leads automatically, but it no longer credits job type or area not serviced. HVAC moved into Google Ads from August 2026, where manual disputes are no longer supported."],
      ["Do Google reviews affect Local Services Ads ranking?", "Yes. Google says star rating and number of reviews affect how you rank, and the reviews come from your Google Business Profile. Response time, photos and completed checks count too, alongside your bid."],
    ],
  },

  // ---------------------------------------------------------------- 3. HVAC marketing budget
  {
    slug: "hvac-marketing-budget",
    path: "/guides/hvac-marketing-budget",
    title: "HVAC Marketing Budget: How Much to Spend, Built From Calls",
    description: "How much an HVAC company should spend on marketing: work back from calls, booking rate, tickets and replacements to a budget per channel. Worked example.",
    h1: "How much should an HVAC company spend on marketing?",
    lede: "HVAC agencies usually quote 5 to 10% of revenue, more when you're growing. A better answer comes from your own numbers: calls needed = jobs ÷ booking rate, then subtract the calls past customers and members bring in, and price the rest by channel. Worked through below for a shop doing about $1 million, it lands at 8.8%, and one better phone habit saves about $7,300 a year.",
    eyebrow: "HVAC budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want an HVAC budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 10% of revenue as a sanity check, not a target. Build the real number from the calls you need: in the example below, 60 calls a week at a 50% booking rate and a $450 ticket, plus a few replacements, comes to about $984,000, needs about 2,028 calls a year from marketing, and costs about $86,200 across channels (8.8%). Booking 55% of calls instead of 50% cuts the paid calls you need by 185, about $7,300 a year. Fix answering and booking before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money turns into booked jobs. For benchmarks across trades and growth stages, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the HVAC version, built from the phone up.</p>

<h2>What percentage of revenue do HVAC companies spend on marketing?</h2>
<p>${WEBFX()}, a marketing agency, lists 7% of revenue as the HVAC benchmark for marketing spend (page updated October 2026). ${CIWEB()}, an HVAC marketing agency, suggests 4 to 8% to hold your position, 7 to 10% for steady growth and 10 to 15% for aggressive expansion (June 2026). Both are agency figures, not an independent survey of what HVAC shops actually spend, so treat them as guardrails.</p>
<p>What a percentage means in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>7%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$600,000</td><td>$30,000 ($2,500/mo)</td><td>$42,000 ($3,500/mo)</td><td>$60,000 ($5,000/mo)</td></tr>
<tr><td>$1,200,000</td><td>$60,000 ($5,000/mo)</td><td>$84,000 ($7,000/mo)</td><td>$120,000 ($10,000/mo)</td></tr>
<tr><td>$2,500,000</td><td>$125,000 ($10,417/mo)</td><td>$175,000 ($14,583/mo)</td><td>$250,000 ($20,833/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for an HVAC company?</h2>
<p>Budgets go wrong when half the costs sit somewhere else in the books. Count everything you pay to get a homeowner to call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency or management fees.</li>
<li>Shared or exclusive leads and lead-site memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Truck wraps, door hangers, postcards and tune-up mailers.</li>
<li>Referral thank-yous.</li>
</ul>
<p>Tech spiffs on replacements and discounts given to maintenance members usually sit under cost of sales, not marketing. Decide once and keep it the same every year so you can compare.</p>

<h2>How to build an HVAC marketing budget from calls</h2>
<p>HVAC is a phone business: most new work starts as a call. So build the budget from five numbers in your own records:</p>
<ol>
<li><strong>Calls a week</strong> you can handle and want to fill.</li>
<li><strong>Booking rate:</strong> the share of calls that turn into a booked visit.</li>
<li><strong>Average ticket</strong> on service calls. For a sense of scale, ${FIXR_REPAIR()} puts the national average AC repair at $375 (January 2026).</li>
<li><strong>Replacement rate:</strong> how many booked jobs turn into a new system, and what one is worth. ${FIXR_AC()} puts a new central AC at about $6,000 installed, typically $5,000 to $12,000.</li>
<li><strong>Cost per call by channel</strong> from your invoices, or the published ranges below.</li>
</ol>

<h2>Worked example: an HVAC shop doing about $1 million</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Calls:</strong> 60 a week × 52 = <strong>3,120 calls a year</strong>.</p>
<p><strong>Booked jobs:</strong> 3,120 × 50% = <strong>1,560 jobs</strong> × $450 = $702,000.</p>
<p><strong>Replacements:</strong> 3% of booked jobs = 47 systems × $6,000 = $282,000. Total: <strong>about $984,000</strong>.</p>
<p><strong>Free-ish calls:</strong> say 35% come from past customers, maintenance members and referrals = 1,092. That leaves <strong>2,028 calls</strong> to buy or earn.</p></div>
<p>Now spread those 2,028 calls across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Calls</th><th>Cost per call</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed monthly cost)</td><td>1,050</td><td>about $17 ($1,500/mo)</td><td>$18,000</td></tr>
<tr><td>Google Local Services Ads</td><td>600</td><td>$51 (SearchLight Digital, Feb 2026, via ${FASTDM("Fast Digital Marketing")})</td><td>$30,600</td></tr>
<tr><td>Google Search ads</td><td>200</td><td>$128 (${LOCALIQ("LocaliQ")} AC repair and install)</td><td>$25,600</td></tr>
<tr><td>Trucks, door hangers and postcards near finished jobs</td><td>178</td><td>about $34</td><td>$6,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(make the rest book)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>2,028</strong></td><td></td><td><strong>$86,200 (8.8% of $984,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> 2,028 marketing calls × 50% = 1,014 booked jobs, so $86,200 ÷ 1,014 = <strong>about $85 per booked job</strong>. On a $450 ticket that's 19%, which looks high until you remember the replacements and plans that come from those visits. If it's more than you're willing to pay, change the mix or the booking rate, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice what moves the total: one replacement is worth about 13 service calls ($6,000 ÷ $450). A shop whose techs offer a written replacement option on every old system can hit the same revenue with far fewer calls, so its percentage drops. That's why a flat percentage can mislead you in either direction.</p>

<h2>Why booking rate matters more than budget</h2>
<p>Same example, one change: book 55% of calls instead of 50%.</p>
<ul>
<li>Calls needed for the same 1,560 jobs: 1,560 ÷ 0.55 = 2,836 (down from 3,120).</li>
<li>Calls to buy or earn after 35% free: 2,836 × 0.65 = 1,843 (down from 2,028), so <strong>185 fewer</strong>.</li>
<li>At the blended cost of the channels above ($80,200 ÷ 2,028 calls = about $39.55 a call), that's <strong>about $7,300 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is on the phone: who answers, how fast, and whether they offer a time instead of "we'll call you back". Our ${A("/guides/hvac-csr-phone-script", "HVAC CSR phone script")} covers what to say. The same logic applies to missed calls: an unanswered call is a lead you paid for and threw away.</p>

<h2>How should an HVAC budget change through the year?</h2>
<p>HVAC has two peaks, summer cooling and winter heating, with quieter spring and fall in between. Split the budget into two parts:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it ahead of the first heat wave and first cold snap. During a heat wave, if you're booked days out, pull it back: those callers won't wait. In spring and fall, shift money to tune-up campaigns and maintenance-plan sales. Our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season marketing guide")} has the shoulder-month plan, and the ${A("/guides/hvac-heat-wave-playbook", "HVAC heat wave playbook")} covers the peak.</li>
</ul>

<h2>Signs your HVAC budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> techs have open slots in peak season, you can't name where last month's replacements came from, or one source brings almost all your calls.</li>
<li><strong>Too high:</strong> calls come in but go unanswered, replacement quotes go out with no follow-up, or cost per booked job keeps climbing while booked jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads other shops also get, while your Google reviews and past-customer list sit untouched.</li>
</ul>
<p>When it's "too high", spending less is rarely the first fix. Answering every call and following up on every quote usually lowers your cost per job faster. To compare channels on cost per booked job, see ${A("/guides/hvac-leads-without-angi", "HVAC leads without Angi or HomeAdvisor")}.</p>

<h2>HVAC marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews, few members)</td><td>More on paid leads (Local Services Ads, Search), plus heavy review collection</td><td>Paid sources fill the board while the free ones build</td></tr>
<tr><td>Established, 50+ Google reviews and a growing plan list</td><td>More on Google Maps, website pages, tune-up campaigns and plan sales; ads to fill gaps</td><td>Members and past customers get cheaper per job every year</td></tr>
<tr><td>Expanding into new towns</td><td>Town pages on your website, ads aimed at the new area</td><td>Nobody there knows your trucks yet</td></tr>
</tbody>
</table>
<p>This comes from planning with contractors, not survey data. Whatever stage you're at, track every call's source from day one, or none of the math above works.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare packages on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should an HVAC company spend on marketing?", "Agencies usually quote 5 to 10% of revenue, more during a growth push. Build the real number from calls: jobs needed divided by booking rate, minus calls from past customers and members, priced by channel."],
      ["How many calls does an HVAC company need?", "Divide the jobs you want by your booking rate. Example: 1,560 booked jobs at a 50% booking rate needs 3,120 calls a year, or 60 a week. Subtract the calls past customers and referrals bring in to get what marketing must deliver."],
      ["What is a good cost per booked HVAC job?", "It depends on your ticket and how often visits lead to replacements and plans. Work out the most you'll pay per booked job, then check each channel: cost per lead divided by the share of leads that book."],
      ["Should HVAC companies cut marketing in spring and fall?", "Cut flexible ad spend if needed, but keep reviews, your Google profile and follow-up running, and shift money to tune-up campaigns and maintenance-plan sales. Those fill the shoulder months and the next peak."],
      ["Is it better to raise my budget or my booking rate?", "Usually booking rate first. In a $984,000 example, going from 50% to 55% of calls booked cut the paid calls needed by 185, about $7,300 a year. Answering fast and offering a time on the call are the usual fixes."],
      ["Do replacements change the marketing budget?", "A lot. One replacement at about $6,000 is worth roughly 13 service calls at $450. Shops that offer written replacement options on old systems hit the same revenue with fewer calls, so their percentage drops."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend HVAC company
  {
    slug: "chatgpt-recommend-hvac-company",
    path: "/guides/chatgpt-recommend-hvac-company",
    title: "Does ChatGPT Recommend Your HVAC Company? A 5-Prompt Test",
    description: "Find out if ChatGPT names your HVAC company: how AI assistants pick local heating and cooling pros, a 5-prompt test for no-AC searches, and what to fix.",
    h1: "Does ChatGPT recommend your HVAC company? How AI picks heating and cooling pros",
    lede: "Ask ChatGPT who can fix an AC in your town and it will usually name a handful of companies, not ten links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local listings, so the HVAC companies it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for HVAC",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your HVAC company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a verified, complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service you sell, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick an HVAC company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location for local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best HVAC companies in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"My AC stopped working and it's 100 degrees in [town]. Who can come today?"</strong> The urgent version. AI tends to favor companies that clearly offer same-day or emergency service.</li>
<li><strong>"Who installs heat pumps in [town]?"</strong> Swap in whatever you most want to sell: heat pumps, mini-splits, furnace replacement.</li>
<li><strong>"Is [your company] a good HVAC company? What do reviews say?"</strong> Checks whether the AI knows you and whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the shop you lose to most] for a new AC in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns, hours and services match today</td><td>Old phone, wrong town, "cooling only" when you do heating</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about a late tech</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to an HVAC company?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every caller "how did you find us?" Say 6 calls a month start with an AI answer. At a 50% booking rate and a $450 ticket: 6 × 0.5 × $450 = <strong>$1,350</strong>. Add 2 replacement inquiries a month closing at 40%, at the roughly $6,000 that ${FIXR_AC("Fixr")} gives for a new central AC: 2 × 0.4 × $6,000 = <strong>$4,800</strong>. Together, about <strong>$6,150 a month</strong>. If a competitor is named in your place, that's what goes to them. Use your own counts.</p></div>

<h2>Why isn't ChatGPT recommending my HVAC company?</h2>
<p>Match what you saw in the test to the likely cause:</p>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, an unverified or incomplete Google profile, a one-page website</td><td>Verify and complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers heating and cooling services")</td><td>Website doesn't say what you do, where</td><td>One page each for AC repair, furnace repair, heat pumps, replacement, maintenance plans, with your towns</td></tr>
<tr><td>Missing from the emergency prompt</td><td>Nothing says you offer same-day or after-hours service</td><td>Say it plainly on your site and profile, with your real hours</td></tr>
<tr><td>Competitor named from a "best HVAC in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Manufacturer dealer locators, chamber of commerce, BBB, local news, sponsorships</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Verified, with the right primary category (HVAC contractor or the closest fit), every service listed, real photos, service areas set and current hours. A profile stuck unverified can't help you anywhere: Cooling Comfort's had been stuck for months, and ${A("/results/cooling-comfort", "it was verified 3 days after one free call")} with us. Checklist: ${A("/guides/google-business-profile-for-hvac-companies", "Google Business Profile for HVAC companies")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those are built from your reviews, so recent ones that mention the job ("fixed our AC the same afternoon in Torrance, explained the capacitor") give AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-hvac", "how to get more Google reviews for HVAC")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question, answered in plain words, on a page with your name and town. If your site can't do this, see ${A("/guides/hvac-website-cost", "what an HVAC website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Equipment brands' dealer finders, local association memberships, a community sponsorship that gets written up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business.</p>

<h2>What do homeowners ask AI about heating and cooling?</h2>
<p>People ask the questions that come before the call, and the AI answers with whatever pages explain it best, sometimes with a company name attached. Each of these is worth a plain-words page on your site, written for your town:</p>
<ul>
<li>How much does a new AC cost in [town]? (Give a real range and what moves it: size, efficiency, ductwork, permits.)</li>
<li>Should I repair or replace my AC or furnace?</li>
<li>Heat pump or furnace for our climate?</li>
<li>Why is my AC running but blowing warm air?</li>
<li>How often should I get my HVAC system serviced, and is a maintenance plan worth it?</li>
<li>What size system does my house need?</li>
</ul>
<p>Answer honestly, including "it depends, and here's on what". A page that helps the homeowner decide is the one that gets quoted.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often show a link, phone number or map listing for each company. If that call goes to voicemail at 9 p.m. with the house at 88 degrees, they tap the next name. Being recommended only pays if the call gets answered or texted back within minutes. Our guide to ${A("/guides/after-hours-calls-for-hvac-companies", "after-hours calls for HVAC companies")} covers how.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New pages have to be crawled and indexed first, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local HVAC companies?", "Yes, when it searches the web it often names a few local HVAC companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my HVAC company?", "Open ChatGPT in a private window with web search on and ask: the best HVAC companies in your town, who can fix an AC today, who installs heat pumps, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my HVAC company?", "Usually because there's little about you online for it to find: few reviews, an unverified or incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent, detailed reviews that mention the job and town give AI tools better material."],
      ["Is AI search optimization different from SEO for HVAC companies?", "Mostly it's the same foundation: a verified Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
