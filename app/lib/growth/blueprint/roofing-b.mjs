// Roofing "blueprint" guides, batch 2 (added 2026-12-02 from the roofer search-problem research,
// research/roofer-search-problems-2026-12-02.md). Each page answers one money question a roofing owner searches,
// does the math with the owner's own numbers, and links the existing generic page instead of repeating it.
//
// Queries targeted and intent:
// 1. roofing-leads-without-angi: "roofing leads without HomeAdvisor", "roofing leads without Angi", "is HomeAdvisor
//    worth it for roofers", "how much do roofing leads cost", "best roofing lead sources". Intent: an owner paying for
//    shared leads wants cheaper sources and a way to compare them. Angle: cost per signed roof, not cost per lead.
//    Sits next to (and links) how-to-get-more-roofing-customers (tactics) and angi-vs-thumbtack-vs-homeadvisor (how
//    the lead sites charge).
// 2. local-services-ads-for-roofers: "roofing local services ads cost", "google guaranteed roofers", "google verified
//    badge roofer", "roofing LSA cost per lead", "LSA vs google ads roofing". Intent: a roofer deciding whether to
//    start (or keep) Local Services Ads. Setup steps live in local-services-ads-for-contractors and trade-by-trade
//    prices in google-local-services-ads-cost-per-lead; this page is the roofing math and roofing-specific choices.
// 3. roofing-marketing-budget: "roofing marketing budget", "how much should a roofing company spend on marketing".
//    Intent: an owner wants a number and a way to check it. Angle: work back from the revenue goal. General
//    percentage benchmarks live in how-much-should-contractors-spend-on-marketing.
//
// Sources read 2026-12-01/02:
// - Google (read directly 2026-12-02): Local Services leads and charging (support.google.com/localservices/answer/7195435),
//   ad ranking (answer/7527305), reviews (answer/7496631), lead credits (answer/15100654), Google Verified badge
//   (answer/16498018), migration into Google Ads (support.google.com/google-ads/answer/17213585), and Google's
//   Ads & Commerce blog post of August 20, 2025 announcing Google Verified "starting in October". The exact
//   October 20, 2025 date is from Search Engine Roundtable (Aug 21, 2025, quoting Google's advertiser notice), read 2026-12-02.
// - LocaliQ home-services search benchmarks (read 2026-12-02: roofing & gutters CPL $228.15, CVR 3.70%, CPC $10.70,
//   3,211 campaigns, April 2024 to March 2025). ResultCalls roofing LSA page (read 2026-12-02: $45 to $120 a lead,
//   2025 figures, page dated March 4, 2026). Fast Digital Marketing LSA cost page (read 2026-12-02: Media Captain $162 roofing, Aug 2025).
//   Hook Agency roofing budget page (read 2026-12-02: 5 to 7% of revenue, edited Nov 11, 2026).
// - From the research file with its source links (not re-read here; WBOC returned 429): Angi/HomeAdvisor shared
//   roofing leads ~$40 to $110 and the $75 at 6% example (WBOC press release), HomeAdvisor roof cost $9,522,
//   Roofing Contractor claims average $17,631, Roofing Contractor homeowner surveys 2025/2026, roofpredict close
//   rates, Walklists canvassing rates, Pavadotech shared-lead example, JobNimbus winter case, webtonic SearchLight CPLs.
// Left out as unverifiable: the 43.9% LSA booking rate (pushleads returned 403), ResultCalls' "31% vs 12%" and
// "210% more likely to click" claims, review minimums for LSA approval.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages (read 2026-12-02)
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);

// Cost and benchmark sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const RESULTCALLS = (t = "ResultCalls") => A("https://resultcalls.com/blog/roofing-local-service-ads-how-to-get-google-guaranteed", t);
const FASTDM = (t = "client data from The Media Captain, August 2025, compiled by Fast Digital Marketing") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const WEBTONIC = (t = "SearchLight figures compiled by Webtonic") => A("https://www.webtonic.io/blog/roofing-google-ads-statistics", t);
const WBOC = (t = "a 2026 press release on shared roofing leads") => A("https://www.wboc.com/online_features/press_releases/angi-and-homeadvisor-leads-for-roofers-their-real-cost-per-booked-job-2026/article_8a1352fb-2e25-598e-934c-6f7b3f710a79.html", t);
const PAVADO = (t = "one marketing vendor tracked") => A("https://www.pavadotech.com/blog/how-to-get-more-roofing-leads", t);
const HA_COST = (t = "HomeAdvisor's roof cost page") => A("https://www.homeadvisor.com/cost/roofing/install-a-roof/", t);
const RC_CLAIMS = (t = "Roofing Contractor") => A("https://www.roofingcontractor.com/articles/102271-roof-replacement-costs-jump-as-claims-decline", t);
const RC_2025 = (t = "Roofing Contractor's 2025 homeowner survey") => A("https://www.roofingcontractor.com/articles/100470-homeowners-survey-2025-a-customers-journey", t);
const RC_2026 = (t = "the 2026 edition") => A("https://www.roofingcontractor.com/articles/101774-homeowners-survey-the-roofing-customers-journey-in-2026", t);
const ROOFPREDICT = (t = "figures a vendor attributes to NRCA") => A("https://roofpredict.com/blog/how-to-dramatically-improve-roofing-estimate-to-close-ratio", t);
const WALKLISTS = (t = "a canvassing-software vendor") => A("https://walklists.com/blog/roofing-canvassing-after-storm", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/roofing-marketing-budget/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Roofing leads without Angi
  {
    slug: "roofing-leads-without-angi",
    path: "/guides/roofing-leads-without-angi",
    title: "Roofing Leads Without Angi or HomeAdvisor: Real Costs",
    description: "How to get roofing leads without Angi or HomeAdvisor: compare LSA, Google ads, Maps, referrals and door knocking by cost per signed roof, with the math.",
    h1: "Roofing leads without Angi or HomeAdvisor: judge every source by cost per signed roof",
    lede: "You can get roofing leads without Angi or HomeAdvisor from Google Local Services Ads, Google Search ads, your Google Maps listing, referrals and door knocking. The cheap-looking lead is not always the cheap one: divide what a lead costs by how often that kind of lead signs, and you get the number that matters, your cost per signed roof. Here's that math for every source, with example numbers you can swap for your own.",
    eyebrow: "Roofing leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your leads really cost per roof?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per signed roof = cost per lead ÷ the share of those leads that sign. A $75 shared lead that signs 6% of the time costs $1,250 per roof. A $100 Local Services lead that signs 20% of the time costs $500. Referrals and your own Google Maps listing are usually the cheapest per roof, but they take months to build. Most roofers who drop lead sites keep one paid source running (often Local Services Ads) while they build the free ones.</p></div>

<p>If you're asking how to get roofing leads without HomeAdvisor or Angi, you've probably already had the experience: a lead lands, you call within ten minutes, and the homeowner says three other roofers already called. This page doesn't repeat how the lead sites bill you (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list growth tactics (see ${A("/guides/how-to-get-more-roofing-customers", "how to get more roofing customers without shared leads")}). It gives you one number to compare every source on.</p>

<h2>How do you work out cost per signed roof?</h2>
<p>Cost per lead is what you see on the invoice. It's the wrong number to judge by, because a lead nobody else was sold signs far more often than one sent to five roofers. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per signed roof = cost per lead ÷ (share of leads that become inspections × share of inspections that sign).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $75 a lead. Of 100 leads, you get 30 inspections (30%), and you sign 6 of those (20% of inspections). That's 6 roofs from 100 leads, a 6% lead-to-signed rate. $75 ÷ 0.06 = <strong>$1,250 per signed roof</strong>. On a roof worth $9,522 (the national average on ${HA_COST()}), that's 13% of the job gone to marketing before materials or labor.</p></div>
<p>Roofers who track this are often surprised that the "expensive" source is the cheap one. If you don't track where leads come from yet, start there: ask every caller how they found you and note it next to their name.</p>

<h2>Is HomeAdvisor or Angi worth it for roofers?</h2>
<p>Sometimes, for a new company with no reviews and an empty calendar. A shared lead goes to several pros at once, so you're racing the others to the phone. Prices aren't published. ${WBOC("A 2026 press release on shared roofing leads")} put them around $40 to $110 per lead plus an annual fee. Treat that as one estimate, not a price list.</p>
<p>The bad months are worse. ${PAVADO("One marketing vendor tracked")} a roofer who spent $4,800 in a month on shared leads: 32 leads, 11 inspections, 1 signed job. That's a vendor's example, but anyone who has bought shared leads in a slow month will recognise it.</p>
<p>Where shared leads still make sense: you're brand new, you can call back in under five minutes every time, and you treat it as a bridge while you build the sources below.</p>

<h2>Roofing lead sources compared by cost per signed roof</h2>
<p>The cost-per-lead figures are from the sources named. The close rates are <strong>example numbers</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-signed rate</th><th>Cost per signed roof</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>~$40 to $110 (press release estimate)</td><td>6%</td><td>$75 ÷ 0.06 = $1,250</td><td>Several other pros</td></tr>
<tr><td>Google Local Services Ads</td><td>$45 to $120 (${RESULTCALLS()}, 2025); $162 (Media Captain client data, Aug 2025)</td><td>20%</td><td>$100 ÷ 0.20 = $500</td><td>Nobody: the homeowner chose you</td></tr>
<tr><td>Google Search ads</td><td>$228.15 for roofing and gutters (${LOCALIQ()})</td><td>15%</td><td>$228 ÷ 0.15 = $1,520</td><td>Nobody, but the homeowner may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $1,000 a month ÷ 12 calls = $83</td><td>30%</td><td>$83 ÷ 0.30 = $277</td><td>Nobody</td></tr>
<tr><td>Referrals and past customers</td><td>Your thank-you gift. Example: $250 per signed job</td><td>Paid only when signed</td><td>$250</td><td>Nobody</td></tr>
<tr><td>Door knocking after a storm</td><td>Rep pay. Example: $200 a day for 3 inspections</td><td>25% of inspections</td><td>$200 ÷ 3 ÷ 0.25 = $267, plus commission</td><td>Every other crew on the street</td></tr>
</tbody>
</table>
<p>Two honest notes on that table. Search ads for roofing are expensive: LocaliQ's figure is the highest of every home-services category it measured, against a home-services median of $90.92, from 3,211 campaigns between April 2024 and March 2025. Smaller recent samples come in lower (${WEBTONIC()} show $124 for non-branded roofing leads in Q1 2026). And door knocking only looks cheap after a storm: ${WALKLISTS()} puts knock-to-inspection at 8 to 15% after a storm and 3 to 8% on cold streets.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=roofing", "cost per lead calculator, preloaded for roofing")} does the division for you.</p>

<h2>Why referrals and Google Maps usually win per roof</h2>
<p>${RC_2025()} found 79% of homeowners use word of mouth to find a roofer and 62% use search engines; ${RC_2026()} put word of mouth at 74%. Both are sources nobody else is sold. The catch is time: a Maps listing that ranks and a referral habit take months, not days.</p>
<ul>
<li><strong>Referrals:</strong> ask every happy customer at the final walk and again with a text a few weeks later. A thank-you gift for a signed referral is common; check your state's rules first, especially on insurance-claim jobs. (A reward for a <em>review</em> is not: Google doesn't allow it.)</li>
<li><strong>Past customers:</strong> roofs last a long time, but gutters, storm checks and neighbors' roofs don't wait. A yearly text to your past-customer list costs almost nothing.</li>
<li><strong>Google Maps:</strong> a homeowner searching "roofer near me" sees three businesses in the map pack before anything else. Your primary category, service area, photos and especially your Google review count and how recent they are decide who's there. The full checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps for roofers")}.</li>
</ul>
<p>Reviews are the part you can move fastest. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them.</p>

<h2>What about exclusive roofing leads or booked appointments?</h2>
<p>Some lead sellers promise exclusive leads or set appointments instead of shared ones. They cost more per lead, and the same formula tells you whether they're worth it. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per signed roof × the share of those leads that sign.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $600 per signed roof and a seller's exclusive leads sign 12% of the time, you can pay up to $600 × 0.12 = <strong>$72 a lead</strong>. At $150 a lead, you'd need a 25% lead-to-signed rate to break even.</p></div>
<p>Before you sign with any seller, ask in writing: how the leads are generated, whether the same homeowner is sold to anyone else, what counts as a bad lead and how refunds work, and whether there's a contract or minimum spend. Then run a test month and do the division. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper on the trade-off.</p>

<h2>Where should a roofer start if they quit shared leads?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while you're on a roof. Fix this first.</li>
<li><strong>Follow up on every estimate.</strong> Moving your inspection-to-signed rate from 20% to 25% cuts the cost per roof of every source by a fifth.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most roofers that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-roofers", "Local Services Ads guide for roofers")} covers costs and when they're worth it.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per signed roof from the other sources is lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, estimate follow-ups and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you want paid ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a roofer get leads without HomeAdvisor or Angi?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, referrals and past customers, and door knocking after storms. Compare them by cost per signed roof, not cost per lead."],
      ["How do I calculate cost per signed roof?", "Divide your cost per lead by the share of leads that sign. Example: $75 per lead with 6 signed roofs per 100 leads is $75 divided by 0.06, which is $1,250 per signed roof."],
      ["How much do roofing leads cost on Angi or HomeAdvisor?", "Angi doesn't publish prices. One 2026 press release estimated about $40 to $110 per shared roofing lead plus an annual fee. Ask for current terms in writing before you sign up."],
      ["Are Google Local Services Ads cheaper than Angi for roofers?", "Often per signed roof, because the homeowner picked you rather than being sent to several pros. Agency figures put roofing Local Services leads at roughly $45 to $162 each. Google doesn't publish prices."],
      ["What is the cheapest source of roofing leads?", "Usually referrals, past customers and your own Google Maps listing, because nobody else gets the lead. They take months to build, so most roofers keep one measured paid source running meanwhile."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews and referrals, then cut it when your cost per signed roof from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for roofers
  {
    slug: "local-services-ads-for-roofers",
    path: "/guides/local-services-ads-for-roofers",
    title: "Local Services Ads for Roofers: Cost, Badge, Worth It?",
    description: "Local Services Ads for roofers: how Google charges per lead, roofing cost per lead, the Google Verified badge change, reviews, disputes and when LSA pays.",
    h1: "Google Local Services Ads for roofers: what leads cost and when they're worth it",
    lede: "Google Local Services Ads charge roofers per lead (a call, message or booking), not per click. Agency figures put roofing leads at roughly $45 to $162 each; Google publishes no prices. They're worth it when you answer fast, your Google reviews hold up against the roofers around you, and your cost per signed roof comes in under what you're willing to pay.",
    eyebrow: "Roofing ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your roofing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during your business hours. Roofing leads run about $45 to $120 (one agency, 2025) up to $162 (another agency's client data, August 2025), well below roofing Search ads at $228 a lead. Google replaced Google Guaranteed with a single Google Verified badge in October 2025. Your rating and number of Google reviews affect where you show. As roofing moves into Google Ads (from August 2026), manual lead disputes go away, so set job types, area and hours carefully.</p></div>

<p>This is the roofing version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge roofers?</h2>
<p>From ${LSA_LEADS()}, read December 2026:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email calling again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding. Message leads are usually cheaper than calls, but not always.</li>
</ul>
<p>That missed-call rule matters more for roofers than most trades. You're on a roof, the phone rings, the homeowner waits 25 seconds and hangs up: you've paid for a lead you never spoke to, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show.</p>

<h2>What does a roofing Local Services Ads lead cost?</h2>
<p>Google doesn't publish prices. These are the figures we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Roofing cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${RESULTCALLS()}</td><td>$45 to $120 (2025), higher in storm season</td><td>An agency's range</td></tr>
<tr><td>The Media Captain (${FASTDM("via Fast Digital Marketing")})</td><td>$162 (August 2025)</td><td>One agency's client data</td></tr>
<tr><td>For comparison: Google Search ads, roofing and gutters (${LOCALIQ("LocaliQ")})</td><td>$228.15</td><td>3,211 campaigns, April 2024 to March 2025; not Local Services Ads</td></tr>
</tbody>
</table>
<p>Your real number depends on your town and season. ResultCalls notes prices run higher in storm season.</p>

<h2>Settings that keep roofing lead costs down</h2>
<p>Most wasted Local Services spend comes from settings, not the price per lead:</p>
<ul>
<li><strong>Service area:</strong> list the towns you actually drive to. A lead 90 minutes away that you turn down is still a lead you paid for, and Google no longer credits "area not serviced".</li>
<li><strong>Job types:</strong> review the roofing job types in your dashboard and switch off anything you don't do or don't want at the going lead price.</li>
<li><strong>Hours:</strong> list only the hours someone picks up. Outside them, turn on message leads so homeowners can still reach you, usually at a lower price.</li>
<li><strong>Budget by season:</strong> raise it ahead of your busy season and after storms, and lower it when crews are booked weeks out.</li>
<li><strong>Mark every lead:</strong> in your CRM or a spreadsheet, note whether each lead booked an inspection and whether it signed. Without that, you can't do the math above.</li>
</ul>

<h2>Is it worth it? Do the math per signed roof</h2>
<div class="callout"><p><strong>The formula:</strong> cost per signed roof = cost per lead ÷ share of leads you sign.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $4,000 in a month at $100 a lead: 40 leads. Five are spam or wrong numbers (Google may credit some of those), ten are small repairs, and you sign 6 replacements from the rest. $4,000 ÷ 6 = <strong>$667 per signed roof</strong>, plus whatever the repairs bring in. On an average replacement of $9,522 (${HA_COST()}), that's about 7% of the job.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per signed roof × your lead-to-signed rate. If you'll pay $800 per roof and sign 15% of leads, your ceiling is $120 a lead.</p></div>
<p>To compare Local Services Ads with shared leads, referrals and door knocking on the same math, see ${A("/guides/roofing-leads-without-angi", "roofing leads without Angi or HomeAdvisor")}.</p>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace its Local Services badges, including Google Guaranteed, Google Screened and License Verified by Google, with one Google Verified badge. ${SERT()} reported the notice Google sent advertisers, with the switch effective October 20, 2025. ${LSA_VERIFIED()} adds:</p>
<ul>
<li>Advertisers who already met the checks got the new badge automatically. New advertisers get it by completing screening.</li>
<li>The money-back guarantee is gone. Homeowners could only claim for services booked through the ads before December 7, 2025, within 30 days of the job being done.</li>
<li>Google says ranking isn't affected by the change.</li>
</ul>
<p>What to do as a roofer: if your website, truck wraps or estimates still say "Google Guaranteed", update them. Homeowners who look it up will find the guarantee no longer exists.</p>

<h2>Do reviews matter for roofing Local Services Ads?</h2>
<p>Yes, a lot. ${LSA_REVIEWS()} says your reviews are managed in your Google Business Profile, not the ads account, and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} lists rating, review count, average response time, photos and completed checks as profile quality, next to your bid and how responsive you are.</p>
<p>So every Google review helps twice: in the map pack and in your ads. Roofing makes this harder than most trades because a homeowner buys a roof once every couple of decades and rarely thinks to leave a review. A text with your direct Google review link the day you finish is easy to act on; asking at the door is easy to forget. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them. See ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</p>

<h2>Can you dispute bad roofing leads?</h2>
<p>Less than you used to. Per ${LSA_LEADS("Google's leads page")}, Google reviews charged leads over 30 days and may credit poor-quality, duplicate or invalid ones automatically, and you can flag a lead through the survey on your Leads page. Two changes limit that:</p>
<ul>
<li>${LSA_CREDITS()} says Google no longer gives credits for "job type not serviced" or "geo not serviced" leads. If you leave a job type on that you don't want, you pay for those calls.</li>
<li>${LSA_MIGRATION()} names roofing in the first group of US home-service advertisers moving Local Services Ads into Google Ads, starting August 2026. After the move, manual lead disputes are no longer supported, weekly budgets become daily averages, and there's one target cost per lead for the campaign. Your Google Verified badge carries over.</li>
</ul>
<p>Practical takeaway: switch off any roofing job types you don't want to pay for, keep your service area to where you really go, and list only the hours someone answers.</p>

<h2>When are Local Services Ads worth it for a roofer, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even when you're on a roof</td><td>Most calls go to voicemail during the day</td></tr>
<tr><td>Your Google rating and review count are close to the roofers around you</td><td>You have a handful of reviews and competitors have hundreds</td></tr>
<tr><td>Your cost per signed roof comes in under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
<tr><td>You want residential replacements and repairs in a defined area</td><td>Most of your work is commercial bids or insurance referrals</td></tr>
</tbody>
</table>
<p>If the ads are working, many roofers add Google Search ads for the searches Local Services Ads don't cover. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our packages work on what these ads rank on: Google reviews after every job, a managed Google Business Profile, and calls that get answered, including ${A("/services/ai-answering-service", "AI answering")} that picks up when you're on a roof or another call. Want to see how your reviews and profile stack up against the roofers you'd be bidding against? Get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["How much do Google Local Services Ads cost for roofers?", "Google doesn't publish prices. Agency figures put roofing leads at about $45 to $120 (2025) and $162 in one agency's August 2025 client data. Prices rise in storm season when more roofers bid."],
      ["Do I pay for missed calls with Local Services Ads?", "Yes, in some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds. Missed calls can also hurt your ranking."],
      ["Is Google Guaranteed still available for roofers?", "No. Google replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge starting October 2025, and ended the money-back guarantee for services booked from December 7, 2025."],
      ["Do Google reviews affect Local Services Ads ranking?", "Yes. Google says star rating and number of reviews affect how you rank, and the reviews come from your Google Business Profile. Response time, photos and completed checks count too, alongside your bid."],
      ["Can roofers still dispute Local Services Ads leads?", "Google reviews charged leads over 30 days and may credit invalid ones automatically. It no longer credits job type or area not serviced, and after the 2026 move into Google Ads, manual disputes are no longer supported."],
      ["Are Local Services Ads better than Google Search ads for roofers?", "Usually cheaper per lead: roofing Search ads averaged $228 a lead in LocaliQ's 2025 benchmarks. Search ads cover more searches and give more control. Many roofers start with Local Services Ads and add Search once it's working."],
    ],
  },

  // ---------------------------------------------------------------- 3. Roofing marketing budget
  {
    slug: "roofing-marketing-budget",
    path: "/guides/roofing-marketing-budget",
    title: "Roofing Marketing Budget: How Much to Spend (With Math)",
    description: "How much a roofing company should spend on marketing: work back from your revenue goal to roofs, estimates, leads and a budget per channel. Worked example.",
    h1: "How much should a roofing company spend on marketing?",
    lede: "Most roofing advice says 5 to 7% of revenue, more when you're pushing to grow. A better answer comes from working backward: your revenue goal ÷ average roof = roofs, roofs ÷ close rate = estimates, estimates ÷ show rate = leads, and leads × cost per lead for each channel = your budget. Here's that worked through for a $1 million goal.",
    eyebrow: "Roofing budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a roofing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 5 to 7% of revenue as a sanity check, not a target. Build the real number from the roofs you need: in the example below, $1 million in roofs at $10,000 each needs 100 roofs, 333 estimates and about 555 leads, and a mix of channels that costs about $54,000, or 5.4% of revenue. Raising your close rate from 30% to 35% cuts the leads you need to buy or earn by 54, worth about $6,600 a year at that mix. Fix answering and follow-up before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into roofs. For general benchmarks across trades and growth stages, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the roofing version, built from the job up.</p>

<h2>What percentage of revenue do roofers spend on marketing?</h2>
<p>${HOOK()}, a roofing marketing agency, recommends 5 to 7% of revenue, with more during an aggressive growth push (page edited November 2026). Other agencies and software vendors quote wider ranges that run higher. We couldn't find a large, independent survey of what roofers actually spend, so treat all of these as guardrails.</p>
<p>What a percentage means in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>5%</th><th>7%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$750,000</td><td>$37,500 ($3,125/mo)</td><td>$52,500 ($4,375/mo)</td><td>$75,000 ($6,250/mo)</td></tr>
<tr><td>$1,500,000</td><td>$75,000 ($6,250/mo)</td><td>$105,000 ($8,750/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
<tr><td>$3,000,000</td><td>$150,000 ($12,500/mo)</td><td>$210,000 ($17,500/mo)</td><td>$300,000 ($25,000/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a roofing company?</h2>
<p>Budgets go wrong when half the costs live somewhere else in the books. Count everything you pay to get a homeowner to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency or management fees.</li>
<li>Shared or exclusive leads, and lead-site memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Yard signs, truck wraps, door hangers and mailers.</li>
<li>Referral thank-you gifts and canvasser pay, if canvassers find the leads.</li>
</ul>
<p>Sales commissions on signed jobs usually sit under cost of sales, not marketing. Whatever you decide, decide it once and keep it the same every year so you can compare.</p>

<h2>How to build a roofing marketing budget from your revenue goal</h2>
<p>Five numbers, all of which you can pull from your own records:</p>
<ol>
<li><strong>Revenue goal</strong> from new work (leave out work you already have booked).</li>
<li><strong>Average roof.</strong> HomeAdvisor puts the national average replacement at $9,522 (${HA_COST()}); ${RC_CLAIMS()} reported $17,631 on insurance claims in 2025. Use your own.</li>
<li><strong>Close rate on estimates.</strong> Vendors quote 28 to 35% for residential bids (${ROOFPREDICT()}). Yours may be higher on referrals and lower on bought leads.</li>
<li><strong>Lead-to-estimate rate:</strong> the share of leads that turn into an inspection and estimate.</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or the published ranges below.</li>
</ol>

<h2>Worked example: a $1 million roofing goal</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>Roofs needed:</strong> $1,000,000 ÷ $10,000 average roof = <strong>100 roofs</strong>.</p>
<p><strong>Estimates needed:</strong> 100 ÷ 30% close rate = <strong>333 estimates</strong>.</p>
<p><strong>Leads needed:</strong> 333 ÷ 60% of leads that reach an estimate = <strong>about 555 leads</strong>.</p>
<p><strong>Free-ish leads:</strong> say 30% come from referrals and past customers = 167 leads. That leaves <strong>388 leads</strong> to buy or earn.</p></div>
<p>Now spread those 388 across channels:</p>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website (fixed monthly cost)</td><td>150</td><td>$120 ($1,500/mo)</td><td>$18,000</td></tr>
<tr><td>Google Local Services Ads</td><td>130</td><td>$100 (within agency ranges of $45 to $162)</td><td>$13,000</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$228 (${LOCALIQ("LocaliQ")} roofing average)</td><td>$13,680</td></tr>
<tr><td>Yard signs, truck, neighbor letters near finished jobs</td><td>48</td><td>$62.50</td><td>$3,000</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest close)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>388</strong></td><td></td><td><strong>$53,680 (5.4% of $1M)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per roof:</strong> 30 of the 100 roofs came from referrals, so the other 70 cost $53,680 ÷ 70 = <strong>about $767 per signed roof</strong>. If that's more than you're willing to pay on a $10,000 job, change the mix or the close rate, not just the total. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice what drives the total: the number of roofs, not the revenue. If your average job is closer to the $17,631 insurance-claim figure, the same 100 roofs is about $1.76 million, and the same $53,680 is about 3% of revenue. A repair-heavy roofer with smaller tickets needs more roofs for the same revenue, so the percentage climbs. That's why a flat percentage can mislead you in either direction.</p>

<h2>Why close rate matters more than budget</h2>
<p>Same example, one change: close 35% of estimates instead of 30%.</p>
<ul>
<li>Estimates needed: 100 ÷ 0.35 = 286 (down from 333).</li>
<li>Leads needed: 286 ÷ 0.60 = 477 (down from 555).</li>
<li>Leads to buy or earn after 30% referrals (143): 334 (down from 388), so <strong>54 fewer</strong>.</li>
<li>At the blended channel cost above ($47,680 ÷ 388 leads = about $123 a lead), that's <strong>about $6,600 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is follow-up. Many homeowners get more than one roofing quote, and the roofer who checks in on day 2, day 5 and day 10 is often the one who signs. If nobody on your team does that consistently, our ${A("/tools/estimate-follow-up-texts?trade=roofing", "estimate follow-up text generator")} writes the sequence for you. The same logic applies to answering: a missed call is a lead you paid for and threw away.</p>

<h2>How should a roofing budget change through the year?</h2>
<p>Split the budget into two parts:</p>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly and lose ground when you stop. Stop them for a winter and spring starts from behind.</li>
<li><strong>Flexible:</strong> ad spend. Raise it before and during your busy season and after storms; lower it when the calendar is full or the weather stops work.</li>
</ul>
<p>Don't spread the yearly number evenly by month. A roofer in hail country might spend half the ad budget in four months.</p>

<h2>Signs your roofing budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have gaps in peak season, you can't name where last month's signed roofs came from, or one source brings almost all your work.</li>
<li><strong>Too high:</strong> leads come in but calls go unanswered, estimates go out with no follow-up, or your cost per signed roof keeps climbing while the number of roofs stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to sources other roofers also get, while your Google reviews and past-customer list sit untouched.</li>
</ul>
<p>When it's "too high", spending less is rarely the first fix. Answering every call and following up on every estimate usually lowers your cost per roof faster than cutting channels.</p>

<h2>Roofing marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews)</td><td>More on paid leads (Local Services Ads, Search), plus heavy review collection</td><td>Paid sources fill the calendar while the free ones build</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>More on Google Maps, website pages and past-customer campaigns; ads to fill gaps</td><td>Sources nobody else is sold get cheaper per roof over time</td></tr>
<tr><td>Expanding into new towns</td><td>Town pages on your website, ads targeted at the new area</td><td>You have no word of mouth there yet</td></tr>
</tbody>
</table>
<p>This is from planning with contractors, not survey data. To compare channels on cost per signed roof, see ${A("/guides/roofing-leads-without-angi", "roofing leads without Angi or HomeAdvisor")}, and track every lead's source from day one (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}).</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where your budget would do the most.</p>
`,
    faq: [
      ["How much should a roofing company spend on marketing?", "A common guideline is 5 to 7% of revenue, more during a growth push. Build the real number by working back from your revenue goal: roofs needed, estimates needed, leads needed, then cost per lead by channel."],
      ["How do I calculate how many roofing leads I need?", "Divide your revenue goal by your average roof to get roofs, divide roofs by your close rate to get estimates, then divide estimates by the share of leads that reach an estimate. Example: 100 roofs at a 30% close rate and 60% show rate is about 555 leads."],
      ["What is a good cost per signed roof?", "It depends on your average job and margin. Work out the most you'll pay per roof first, then check each channel: cost per lead divided by the share of leads that sign. Then compare that number with your profit on an average roof."],
      ["Should roofers cut marketing in winter?", "Cut flexible ad spend if the calendar can't take work, but keep reviews, your Google profile and follow-up running. Those keep working for you in spring."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In a $1 million example, going from a 30% to a 35% close rate cut the leads to buy or earn by 54, about $6,600 a year at that channel mix. Consistent estimate follow-up is the usual fix."],
      ["What should a new roofing company spend on marketing?", "Often toward the high end of the range at first, with more on paid leads like Local Services Ads while you collect Google reviews and build referrals. Shift toward owned channels as reviews grow."],
    ],
  },
];
