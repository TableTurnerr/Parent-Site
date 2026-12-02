// Pressure washing "blueprint" guides, batch B (added 2026-12-02, copied from the roofing families in roofing-b.mjs and
// roofing-d.mjs and rewritten for pressure washing and soft washing owners). Each page answers one money question a
// pressure washing owner searches, does the math with labeled example numbers (the trade-presets pressure-washing
// inputs: $350 average job, 25 calls a week, 50% close rate, spring rush 2x), and links the existing generic page
// instead of repeating it.
//
// Queries targeted and intent:
// 1. pressure-washing-leads-without-angi: "pressure washing leads without Angi", "pressure washing leads without
//    Thumbtack", "is Thumbtack worth it for pressure washing", "how to get pressure washing leads", "best lead sources
//    for pressure washing". Intent: an owner paying for shared leads that want a $99 house wash wants cheaper sources
//    and a way to compare them. Angle: cost per booked job on a small ticket, plus what a customer who rebooks every
//    year is worth. Links (does not repeat) pressure-washing-marketing-ideas, angi-vs-thumbtack-vs-homeadvisor and
//    why-angi-thumbtack-leads-only-want-cheap-prices.
// 2. local-services-ads-for-pressure-washing-businesses: "local services ads pressure washing", "google local services
//    ads power washing", "can pressure washers get google verified", "pressure washing LSA cost per lead". Intent: an
//    owner wants to know if Local Services Ads are open to them and worth it. Angle: Google's US category list has no
//    pressure washing category (read 2026-12-02), what that means, and the small-ticket math if you do qualify.
// 3. pressure-washing-marketing-budget: "pressure washing marketing budget", "how much should a pressure washing
//    company spend on marketing", "power washing advertising budget". Intent: an owner wants a number and a way to check
//    it. Angle: work back from the revenue goal, separating repeat customers from new ones, because on a $350 ticket the
//    percentage depends on how much revenue comes back on its own. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-pressure-washing-company: "does chatgpt recommend my pressure washing company", "AI search for
//    pressure washing", "how to show up in chatgpt power washing". Intent: an owner heard homeowners ask AI for a
//    pressure washer and wants to check and fix it. Angle: a 5-prompt pressure washing self-test and fix order.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - Google "Getting started with Local Services Ads" (support.google.com/localservices/answer/6224841): US category list
//   includes "House cleaning services", "Window cleaning services", "Carpet cleaning services"; no pressure washing,
//   power washing or gutter cleaning category.
// - Google migration notice (support.google.com/google-ads/answer/17213585): August 2026 first phase names house
//   cleaning (not window cleaning or pressure washing); late 2026 service-area businesses without storefronts; 2027
//   remaining categories. After migration: no manual lead disputes, weekly budgets become daily averages, one campaign
//   target CPA, badge carries over.
// - LocaliQ home-services search benchmarks: no pressure washing category; Window Cleaning CPC $9.12, CVR 13.58%,
//   CPL $66.69; Cleaning/Maid CPL $46.99; home-services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Jobber Academy "pressure washing ads" (Seth Richtsmeier, published Nov 12, 2026): forum owner paying about $500 a
//   month for LSA and turning down about half the calls as too small; LSA leads about $8 a call in 2020; one newer owner
//   paid $30 for a lead in 2026; "no more than $50 a day" to start online ads; LocaliQ search CVR 7.33%.
// - Housecall Pro "how to price pressure washing jobs" (updated Oct 28, 2026, data for 12 months to Sept 2026): house
//   soft wash $250-$597, whole-house pressure wash $213-$449, driveway $150-$400, deck $100-$250, roof $450-$700,
//   commercial maintenance contracts $100-$600 a month.
// - Housecall Pro "Thumbtack vs Angi" (posted Oct 9, 2026): Angi matches a request with no more than five pros; Thumbtack
//   charges no sign-up or membership fee, you pay when a customer contacts or hires you; neither publishes lead prices.
// - Company119 "How much do power washers spend on advertising?" (Aug 5, 2022): 3-5% of gross revenue; 1-2% likely too
//   little; November to March is the shoulder season.
// - BrightLocal Local Consumer Review Survey 2026 (Feb 11, 2026): 45% used AI tools for local recommendations (6% in
//   2025), 82% read AI review summaries, 97% read reviews.
// - OpenAI help "ChatGPT search" (9237897): partners with search providers, approximate location, third-party local
//   listings, "multiple factors", "placement is not guaranteed", OAI-SearchBot.
// - Reused from the roofing pages (read there 2026-12-01/02) with their links: Google Local Services leads and charging
//   (7195435), ranking (7527305), reviews (7496631), lead credits (15100654), Google Verified badge (16498018), Google Ads
//   & Commerce blog Aug 20, 2025, Search Engine Roundtable (Oct 20, 2025 switch), Google "AI features and your website".
// Left out as unverifiable: any current Angi or Thumbtack price per pressure washing lead (neither publishes one; the
// examples are labeled), the Enrich Labs "$300 per booked job" chart (vendor model, no data), a vendor's $30-$65 LSA
// range for pressure washing (no source shown), any LSA price for window cleaning, rebooking rates (written as examples).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google (read 2026-12-02, or by the roofing pages the same day)
const LSA_CATS = (t = "Google's list of Local Services Ads categories") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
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
// Cost, price and benchmark sources
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const JOBBER_ADS = (t = "Jobber Academy's November 2026 guide to pressure washing ads") => A("https://www.getjobber.com/academy/pressure-washing/pressure-washing-ads/", t);
const HCP_PRICE = (t = "Housecall Pro's pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const HCP_ANGI = (t = "Housecall Pro's Thumbtack vs Angi comparison") => A("https://www.housecallpro.com/resources/thumbtack-vs-angi/", t);
const C119 = (t = "Company119, a marketing firm that works with power washers") => A("https://www.company119.com/home-service-marketing/power-washer-advertising/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Pressure washing leads without Angi
  {
    slug: "pressure-washing-leads-without-angi",
    path: "/guides/pressure-washing-leads-without-angi",
    title: "Pressure Washing Leads Without Angi: Cost Per Job Math",
    description: "How to get pressure washing leads without Angi or Thumbtack: compare Google, neighbors, realtors and past customers by cost per booked job, with the math.",
    h1: "Pressure washing leads without Angi or Thumbtack: judge every source by cost per booked job",
    lede: "You can get pressure washing leads without Angi or Thumbtack from your Google Maps listing, Google Search ads, the neighbors of every house you wash, realtors and property managers, and past customers who book again each spring. On a $350 job, the price of a lead matters far more than it does on a roof or a remodel, so divide what a lead costs by how often that kind of lead books. That gives you cost per booked job, the number to compare sources on.",
    eyebrow: "Pressure washing leads", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to see what your leads really cost per job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked job = cost per lead ÷ the share of those leads that book. With example numbers, a $30 shared lead that books 15% of the time costs $200 per job, more than half of a $350 house wash. The same $30 spent on a lead nobody else got, booking 50% of the time, costs $60. Pressure washing has a second number that matters just as much: whether the customer books again next year. The sources that win on both are usually neighbors of finished jobs, past customers, realtor and property manager referrals, and your Google Maps listing.</p></div>

<p>If you're searching for pressure washing leads without Angi or Thumbtack, you've probably paid for a few that wanted a whole house, driveway and deck done for $99, or never picked up when you called back. This page doesn't repeat how the lead sites bill (see our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}), why those customers shop on price (${A("/guides/why-angi-thumbtack-leads-only-want-cheap-prices", "why lead-site customers only want the cheapest price")}), or list every tactic (${A("/guides/pressure-washing-marketing-ideas", "pressure washing marketing ideas")}). It gives you one number to compare every source on, and a second one for the long run.</p>

<h2>How do you work out cost per booked pressure washing job?</h2>
<p>Cost per lead is what shows on the invoice. It's the wrong number to judge by, because a lead sent to five companies books far less often than a homeowner who called you directly. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked job = cost per lead ÷ (share of leads you quote × share of quotes that book).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $30 a lead. Of 100 leads, you reach and quote 40, and 15 of those book (37.5% of quotes). That's 15 jobs from 100 leads, a 15% lead-to-booked rate. $30 ÷ 0.15 = <strong>$200 per booked job</strong>. On a $350 house wash, that's 57% of the ticket gone before chemicals, fuel or labor.</p></div>
<p>On a roof or a remodel, $200 to win a job is a rounding error. On a house wash it can be the whole profit. That's why pressure washing owners feel lead-site pain faster than most trades. If you don't track where jobs come from yet, start today: ask every caller how they found you and write it next to their name.</p>

<h2>Is Angi or Thumbtack worth it for pressure washing?</h2>
<p>Sometimes, for a brand-new company with no reviews and an empty week. ${HCP_ANGI()} (October 2026) notes Angi can match a request with up to five pros, and that Thumbtack charges no membership fee but bills you when a customer contacts or hires you. Neither publishes a price per pressure washing lead, so get current terms in writing from your own account before you budget.</p>
<p>Where lead sites still make sense:</p>
<ul>
<li>You're new, you have fewer reviews than the companies around you, and you need jobs to collect reviews from.</li>
<li>You can reply within a few minutes, every time, even with a wand in your hand.</li>
<li>You treat it as a bridge for a gap week, not as the plan.</li>
</ul>

<h2>Pressure washing lead sources compared by cost per booked job</h2>
<p>Where a source publishes a figure, it's named. Everything else is an <strong>example number</strong> to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-booked rate</th><th>Cost per booked job</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / Thumbtack</td><td>Not published. Example: $30</td><td>15%</td><td>$30 ÷ 0.15 = $200</td><td>Up to four other pros on Angi</td></tr>
<tr><td>Google Search ads</td><td>No pressure washing figure; the nearest category, window cleaning, averaged $66.69 (${LOCALIQ("LocaliQ")})</td><td>50%</td><td>$66.69 ÷ 0.50 = $133</td><td>Nobody, but the homeowner may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $600 a month ÷ 20 calls = $30</td><td>50%</td><td>$30 ÷ 0.50 = $60</td><td>Nobody</td></tr>
<tr><td>Door hangers on neighbors of a finished job</td><td>Example: $100 in printing and time for 200 hangers, 2 jobs</td><td>Counted per job</td><td>$100 ÷ 2 = $50</td><td>Nobody</td></tr>
<tr><td>Past customers, realtors, property managers</td><td>Example: a $25 thank-you credit per booked referral</td><td>Paid only when booked</td><td>$25</td><td>Nobody</td></tr>
</tbody>
</table>
<p>One honest note on Search ads: LocaliQ has no pressure washing category, so the window cleaning figure (from 3,211 home-services campaigns, April 2024 to March 2025, against a home-services median of $90.92) is a stand-in, not your price. Want this side by side with your own numbers? Our ${A("/tools/cost-per-lead-calculator?trade=pressure-washing", "cost per lead calculator, preloaded for pressure washing")} does the division for you.</p>

<h2>What is a pressure washing customer worth over three years?</h2>
<p>A house wash is not a once-in-20-years purchase. Siding gets green again, driveways get dark again, and plenty of homeowners would book every spring if someone reminded them. That changes which source is cheap.</p>
<div class="callout"><p><strong>Worked example (example numbers):</strong> a customer books a $350 house wash, then books again the next two springs and adds a $150 driveway once. That's $350 × 3 + $150 = <strong>$1,200 over three years</strong>. Paying $100 to win that customer is 8% of what they spend. Paying $60 for a bargain hunter who books one $99 wash and never answers again is 61% of what they spend.</p></div>
<p>${HCP_PRICE()} (updated October 2026) puts house soft washes at $250 to $597, driveways at $150 to $400 and decks at $100 to $250, and lists commercial maintenance contracts for HOAs, retail centers and property managers at $100 to $600 a month. One of those contracts can be worth more than a season of lead-site jobs. Track, by source, how many customers book a second time. After one year, that column will tell you more than cost per lead ever did.</p>

<h2>Where do pressure washing leads that nobody else gets come from?</h2>
<ul>
<li><strong>The street you're already on.</strong> A clean house next to a dirty one is the best ad in this trade. Hang a door hanger on the houses either side and across the street the same day, with a before-and-after photo and a "neighbor" price that's good this week. Ask the customer if a yard sign can stay up for a few days.</li>
<li><strong>Past customers, every spring.</strong> A short text ("it's been a year since we washed your house, want the same day as last time?") costs almost nothing and goes to people who already trust you. Time it before the spring rush fills your calendar.</li>
<li><strong>Realtors and property managers.</strong> Houses going on the market need curb appeal fast, which is a big part of the spring rush. Leave a card with local agents and offer a quick turnaround on listings. Property managers and HOAs bring repeat work across many doors.</li>
<li><strong>Your Google Maps listing.</strong> A homeowner searching "pressure washing near me" sees three businesses in the map pack first. Your category, service area, photos and especially your Google review count decide who's there. The full checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-pressure-washing", "how to rank higher on Google Maps for pressure washing")}.</li>
<li><strong>Nextdoor and local Facebook groups.</strong> Before-and-after photos do the selling, and a neighbor tagging you in a thread is a referral you didn't pay for.</li>
</ul>
<p>Reviews are the part you can move fastest, because almost every customer sees the result the same day. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the Google review requests we set up for them. Ask on the spot, while the customer is looking at a clean driveway, and send the link by text the same hour.</p>

<h2>What about exclusive pressure washing leads or booked jobs?</h2>
<p>Some sellers promise exclusive leads or booked appointments. Work it backward before you sign:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per booked job × the share of those leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $70 to win a $350 job (20%) and a seller's leads book 30% of the time, you can pay up to $70 × 0.30 = <strong>$21 a lead</strong>. At $40 a lead, you'd need 57% of them to book.</p></div>
<p>Ask in writing how the leads are found, whether anyone else gets the same homeowner, what counts as a bad lead, and whether there's a minimum spend. Then run a test month and do the division.</p>

<h2>Where should a pressure washing company start if it quits lead sites?</h2>
<ol>
<li><strong>Answer every call and text.</strong> Every source above is wasted if calls ring out while the machine is running. A text-back within a minute saves most of them.</li>
<li><strong>Follow up on every quote.</strong> Moving from booking 40% of quotes to 50% cuts the cost per job of every source by a fifth. A text the next day and another two days later is usually enough.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds Google Maps and any ads you run later.</li>
<li><strong>Add one paid source you can measure.</strong> Check first whether Local Services Ads are even open to you: ${A("/guides/local-services-ads-for-pressure-washing-businesses", "Local Services Ads for pressure washing businesses")}.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back, quote follow-ups and spring reminder texts to past customers. Review requests are {{PRICE:reviews}}. Not sure where you stand on Google Maps today? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a pressure washing business get leads without Angi or Thumbtack?", "The main alternatives are your Google Maps listing and website, Google Search ads, door hangers on neighbors of finished jobs, realtors and property managers, and spring reminder texts to past customers. Compare them by cost per booked job, not cost per lead."],
      ["How do I calculate cost per booked pressure washing job?", "Divide your cost per lead by the share of leads that book. Example: a $30 lead with 15 booked jobs per 100 leads is $30 divided by 0.15, which is $200 per booked job."],
      ["How much do pressure washing leads cost on Angi or Thumbtack?", "Neither publishes a price per pressure washing lead. Thumbtack charges no membership fee and bills when a customer contacts or hires you; Angi can match a request with up to five pros. Check current terms in your own account."],
      ["What is the cheapest source of pressure washing leads?", "Usually the neighbors of a house you just washed, past customers, realtor and property manager referrals, and your own Google Maps listing, because nobody else gets those leads."],
      ["Why does the repeat customer matter so much in pressure washing?", "Because the ticket is small. A $350 wash that books again for two more springs plus a $150 driveway is $1,200 over three years, so a source that brings loyal customers can beat a cheaper one full of one-time bargain hunters."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build reviews, your Google profile and past-customer reminders, then cut it when your cost per booked job from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for pressure washing
  {
    slug: "local-services-ads-for-pressure-washing-businesses",
    path: "/guides/local-services-ads-for-pressure-washing-businesses",
    title: "Local Services Ads for Pressure Washing: Can You Get Them?",
    description: "Can pressure washing companies run Google Local Services Ads? What Google's category list shows, how leads are charged, the small-ticket math, and what to do.",
    h1: "Google Local Services Ads for pressure washing businesses: can you get them, and do they pay?",
    lede: "Google's US list of Local Services Ads categories, checked December 2, 2026, has window cleaning and house cleaning but no pressure washing category. So most pressure washing companies can't advertise pressure washing there; if you genuinely sell window cleaning, you may qualify under that category for those jobs. Where owners do run them, the math is tight on a $350 ticket, so check eligibility, then run the numbers below before you spend.",
    eyebrow: "Pressure washing ads", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to know which Google channel will pay for your pressure washing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ${LSA_CATS()} (read December 2, 2026) lists "Window cleaning services" and "House cleaning services" in the US, but no pressure washing, power washing or gutter cleaning category. Use the "Check eligibility" link on that page for your business and area before you plan on it. If you do get in, you pay per lead, including some missed calls, and you can't filter out small jobs by price. One owner quoted in ${JOBBER_ADS()} pays about $500 a month and turns down about half the calls because the jobs are too small. For most pressure washers, the Google Maps listing and Google Search ads are the surer bets.</p></div>

<p>This is the pressure washing version. For the full sign-up and screening steps in trades that are eligible, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Can a pressure washing company run Google Local Services Ads?</h2>
<p>Not as "pressure washing", going by Google's own list. Local Services Ads are only open to the categories Google names, and Google's page tells businesses to check eligibility for their area. What that means for you:</p>
<ul>
<li><strong>If you only pressure wash and soft wash:</strong> there's no matching category on the list we read. Don't sign up under a category you don't really serve. Google screens businesses, and leads would come for work you don't do.</li>
<li><strong>If you also clean windows as a real service:</strong> you may be eligible under "Window cleaning services". Your ads would show for window cleaning searches, not for "pressure wash my driveway".</li>
<li><strong>If you also do residential cleaning:</strong> "House cleaning services" is a separate trade with its own screening. It's not a back door for exterior washing.</li>
</ul>
<p>Categories do change. Re-check Google's list each year rather than relying on anyone's blog, including this one.</p>

<h2>How do Local Services Ads charge, if you qualify?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> calls, messages, voicemails and booking requests, not clicks.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days</strong> from the same number or email.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule hits pressure washers hard. With a surface cleaner running and ear protection on, you won't hear the phone, and ${LSA_RANKING("Google's ranking page")} says unanswered calls can also hurt where you show.</p>

<h2>What does a Local Services lead cost for pressure washing work?</h2>
<p>Google doesn't publish prices, and we found no reliable figure for pressure washing or window cleaning. The only numbers we could verify are owner reports in ${JOBBER_ADS("Jobber Academy's November 2026 article")}:</p>
<table>
<thead><tr><th>What was reported</th><th>Figure</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>Forum owners' cost per call, 2020</td><td>About $8</td><td>Six years old</td></tr>
<tr><td>One newer owner's lead, 2026</td><td>$30</td><td>A single lead</td></tr>
<tr><td>One owner's monthly spend</td><td>About $500, turning down about half the calls as too small</td><td>The article doesn't say which category they're listed under</td></tr>
<tr><td>For comparison: Google Search ads, window cleaning (${LOCALIQ("LocaliQ")})</td><td>$66.69 a lead, $9.12 a click, 13.58% of clicks became leads</td><td>3,211 home-services campaigns, April 2024 to March 2025; not Local Services Ads</td></tr>
</tbody>
</table>

<h2>Is it worth it on a $350 job? Do the math per booked job</h2>
<div class="callout"><p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per booked job × the share of leads you book.</p>
<p><strong>Worked example (example numbers):</strong> say you'll pay up to $70 to win a $350 wash (20%), and you book 40% of leads. Your ceiling is $70 × 0.40 = <strong>$28 a lead</strong>. A $30 lead is already over it.</p>
<p><strong>Now the small-job problem:</strong> if half the calls are jobs too small to take, and you book 60% of the rest, you book 30% of everything you paid for. $30 ÷ 0.30 = <strong>$100 per booked job</strong>, 29% of the ticket. At $500 a month that's about 16 leads, about 5 booked jobs (16 × 0.30 = 4.8) and about $1,680 in first-visit revenue (4.8 × $350).</p></div>
<p>That's only worth it if those customers book again next year, or if your average job is well above $350. The same check, side by side with shared leads and referrals, is in ${A("/guides/pressure-washing-leads-without-angi", "pressure washing leads without Angi or Thumbtack")}.</p>

<h2>Settings that keep costs down, if you're in</h2>
<ul>
<li><strong>Job types:</strong> switch off anything you don't want at the going lead price. ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads.</li>
<li><strong>Service area:</strong> list only the towns you'll drive a trailer to for a single house.</li>
<li><strong>Hours:</strong> list only hours when someone picks up, so missed calls don't bill you.</li>
<li><strong>Budget by season:</strong> raise it before the spring rush; lower it when you're booked two weeks out.</li>
</ul>
<p>${LSA_MIGRATION()} also matters. It names house cleaning in the August 2026 move of Local Services Ads into Google Ads, with service-area businesses without storefronts following in late 2026 and remaining categories in 2027. After the move, manual lead disputes are no longer supported, weekly budgets become daily averages, and there's one target cost per lead per campaign.</p>

<h2>What happened to Google Guaranteed?</h2>
<p>${G_BLOG()} said Google would replace its Local Services badges, including Google Guaranteed, with one Google Verified badge "starting in October". ${SERT()} reported the switch was set for October 20, 2025. ${LSA_VERIFIED()} says Google is discontinuing the money-back guarantee: reimbursement requests only cover services booked through the ads before December 7, 2025. If your flyers or truck still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews are managed through your Google Business Profile and that star rating and number of reviews affect how you rank. Those same reviews decide the Google Maps map pack, which is open to every pressure washer, eligible for ads or not. That's why reviews are the safer place to put effort first. See ${A("/guides/google-business-profile-for-pressure-washing", "Google Business Profile for pressure washing")}.</p>

<h2>What should pressure washers do instead of Local Services Ads?</h2>
<table>
<thead><tr><th>Channel</th><th>Open to pressure washers?</th><th>How you pay</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Google Maps listing</td><td>Yes</td><td>Free to list; time or help to manage</td><td>"Pressure washing near me" searches, steady calls all year</td></tr>
<tr><td>Google Search ads</td><td>Yes</td><td>Per click</td><td>Specific jobs: roof soft wash, driveway cleaning, a new town</td></tr>
<tr><td>Local Services Ads</td><td>Only if you fit a listed category</td><td>Per lead</td><td>Window cleaning, if you sell it</td></tr>
</tbody>
</table>
<p>For Search ads, Jobber's article suggests starting with "no more than $50 a day". At the window cleaning average of $66.69 a lead, $1,500 a month buys about 22 leads; booking half is about 11 jobs, or $66.69 ÷ 0.50 = about $133 per job. Compare that to your Maps listing with the same math. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our packages focus on what pays whether or not you're eligible for Local Services Ads: Google reviews after every job, a managed Google Business Profile, and calls that get answered while you're washing. If you want ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. To see how your reviews and profile compare with the pressure washers near you, get a ${A("/free-google-maps-audit", "free Google Maps audit")} first.</p>
`,
    faq: [
      ["Can pressure washing companies use Google Local Services Ads?", "Google's US category list, checked December 2, 2026, includes window cleaning and house cleaning but no pressure washing category. Use the Check eligibility link on Google's page for your area, and only sign up for a category you really serve."],
      ["Can I list my pressure washing company under window cleaning?", "Only if you genuinely sell window cleaning. Your ads would then show for window cleaning searches, not for pressure washing ones, and Google screens businesses before they can run."],
      ["How much does a Local Services lead cost for pressure washing work?", "Google doesn't publish prices. Owners quoted by Jobber Academy in 2026 reported about $8 a call back in 2020 and $30 for one lead in 2026; one owner spends about $500 a month and turns down about half the calls as too small."],
      ["Do I pay for missed calls with Local Services Ads?", "In some cases, yes. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds."],
      ["Is Google Guaranteed still available?", "No. Google replaced Google Guaranteed with a single Google Verified badge in October 2025 and ended the money-back guarantee for services booked from December 7, 2025."],
      ["What should a pressure washer do if Local Services Ads aren't available?", "Build your Google Maps listing and reviews first, since the map pack is open to every pressure washer, then test Google Search ads on a small daily budget and judge them by cost per booked job."],
    ],
  },

  // ---------------------------------------------------------------- 3. Pressure washing marketing budget
  {
    slug: "pressure-washing-marketing-budget",
    path: "/guides/pressure-washing-marketing-budget",
    title: "Pressure Washing Marketing Budget: How Much to Spend",
    description: "How much a pressure washing company should spend on marketing: work back from your revenue goal, split repeat and new customers, and price each channel.",
    h1: "How much should a pressure washing company spend on marketing?",
    lede: "One marketing firm that works with power washers says 3 to 5% of revenue. A better answer comes from working backward: take out the revenue your past customers will bring back on their own, divide the rest by your average job to get new jobs, divide by your close rate to get quotes, then price the leads by channel. Here's that worked through for a $300,000 year.",
    eyebrow: "Pressure washing budget", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a pressure washing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> treat 3 to 5% of revenue as a sanity check, not a target. On a $350 average job you need a lot of jobs, so the real number depends on how much of your revenue comes back from past customers. In the example below, $210,000 of new work needs 600 jobs, 1,200 quotes and 1,500 leads, and a channel mix that costs about $30,000, or 10% of a $300,000 year. Raising your close rate from 50% to 55% cuts 88 paid leads, about $2,300 a year. Getting more past customers to rebook does even more.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money turns into washed houses. For general benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the pressure washing version, built from the job up.</p>

<h2>What percentage of revenue do pressure washing companies spend on marketing?</h2>
<p>${C119()} says power washing companies spending 3 to 5% of gross revenue can generate qualified leads year-round, and that 1 to 2% probably isn't enough anymore (page from 2022). There's no large independent survey of what pressure washers actually spend, so treat it as a guardrail. What the percentages mean in dollars:</p>
<table>
<thead><tr><th>Yearly revenue</th><th>3%</th><th>5%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$150,000</td><td>$4,500 ($375/mo)</td><td>$7,500 ($625/mo)</td><td>$15,000 ($1,250/mo)</td></tr>
<tr><td>$300,000</td><td>$9,000 ($750/mo)</td><td>$15,000 ($1,250/mo)</td><td>$30,000 ($2,500/mo)</td></tr>
<tr><td>$600,000</td><td>$18,000 ($1,500/mo)</td><td>$30,000 ($2,500/mo)</td><td>$60,000 ($5,000/mo)</td></tr>
</tbody>
</table>
<p>A company that's mostly repeat customers and commercial contracts can live at the low end. A company in its first two years, with few past customers to call, usually can't.</p>

<h2>What counts as marketing spend for a pressure washing company?</h2>
<p>Count everything you pay to get a homeowner or property manager to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Google Search, Facebook, Nextdoor) and any management fees.</li>
<li>Lead-site charges and memberships.</li>
<li>Website, hosting and the tools that answer, text and follow up.</li>
<li>Door hangers, yard signs, truck and trailer wraps.</li>
<li>Referral credits for realtors, property managers and past customers.</li>
</ul>
<p>Decide once what goes in the bucket and keep it the same each year, so you can compare.</p>

<h2>How to build a pressure washing marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal</strong> for the year.</li>
<li><strong>Repeat revenue:</strong> what past customers and contracts will bring back with only a reminder.</li>
<li><strong>Average job.</strong> ${HCP_PRICE()} (October 2026) puts house soft washes at $250 to $597, driveways at $150 to $400 and roof washing at $450 to $700. Use your own average.</li>
<li><strong>Close rate on quotes</strong> and the <strong>share of leads you quote</strong>.</li>
<li><strong>Cost per lead by channel</strong> from your invoices, or the figures below.</li>
</ol>

<h2>Worked example: a $300,000 pressure washing year</h2>
<p>All numbers here are <strong>example numbers</strong>. Swap in yours.</p>
<div class="callout"><p><strong>New revenue needed:</strong> $300,000 goal − $90,000 from past customers rebooking = <strong>$210,000</strong>.</p>
<p><strong>New jobs needed:</strong> $210,000 ÷ $350 average job = <strong>600 jobs</strong>.</p>
<p><strong>Quotes needed:</strong> 600 ÷ 50% close rate = <strong>1,200 quotes</strong>.</p>
<p><strong>Leads needed:</strong> 1,200 ÷ 80% of leads that get a quote = <strong>1,500 leads</strong>, about 29 a week.</p>
<p><strong>Free-ish leads:</strong> say 35% come from referrals, realtors and neighbors = 525. That leaves <strong>975 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website ($800/mo)</td><td>500</td><td>$19.20</td><td>$9,600</td></tr>
<tr><td>Google Search ads</td><td>150</td><td>$66.69 (${LOCALIQ("LocaliQ")} window cleaning, the nearest category)</td><td>$10,003.50</td></tr>
<tr><td>Door hangers and yard signs near finished jobs</td><td>200</td><td>$10</td><td>$2,000</td></tr>
<tr><td>Lead sites, only to fill gap weeks</td><td>125</td><td>$30</td><td>$3,750</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest close)</td><td>n/a</td><td>$4,800</td></tr>
<tr><td><strong>Total</strong></td><td><strong>975</strong></td><td></td><td><strong>$30,153.50 (10% of $300,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> 210 of the 600 new jobs came from referrals, so the other 390 cost $30,153.50 ÷ 390 = <strong>about $77 per booked job</strong>, 22% of a $350 wash. That looks steep for one visit. It looks very different if those customers come back: if 40% of the 600 rebook next spring at $350, that's $84,000 next year for the price of a reminder text. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>This is why a flat percentage misleads in pressure washing. Two companies with the same revenue can need very different budgets, depending on how much of that revenue walks back in on its own.</p>

<h2>Why close rate and rebooking matter more than budget</h2>
<p>Same example, one change: close 55% of quotes instead of 50%.</p>
<ul>
<li>Quotes needed: 600 ÷ 0.55 = 1,091 (down from 1,200).</li>
<li>Leads needed: 1,091 ÷ 0.80 = 1,364 (down from 1,500).</li>
<li>Leads to buy or earn after 35% referrals (477): 887 (down from 975), so <strong>88 fewer</strong>.</li>
<li>At the blended paid cost above ($25,353.50 ÷ 975 leads = $26 a lead), that's <strong>about $2,300 a year</strong> you don't spend.</li>
</ul>
<p>Most of that gap is follow-up. Homeowners often ask two or three companies for a price, and the one who texts back the same day and checks in two days later often gets the job. Our ${A("/guides/pressure-washing-estimate-follow-up", "pressure washing estimate follow-up guide")} has the sequence. Rebooking is the bigger lever: every past customer who books again is one fewer lead to buy. A reminder text to last year's list before spring is the cheapest marketing in this trade.</p>

<h2>How should a pressure washing budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and follow-up. These build slowly, and they're what keeps the phone ringing in the quiet months.</li>
<li><strong>Flexible:</strong> ad spend and lead sites. Raise them before the spring rush (in the example inputs, spring brings about twice the normal call volume) and pull back when you're booked two weeks out.</li>
</ul>
<p>Company119 calls November to March the shoulder season. That's when to call past customers, pitch property managers and HOAs on contracts, and line up realtors for spring listings. Our ${A("/guides/pressure-washing-spring-rush-playbook", "spring rush playbook")} and ${A("/guides/pressure-washing-slow-season-marketing", "slow season marketing guide")} cover each end of the year.</p>

<h2>Signs your pressure washing budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> gaps in your spring calendar, one source brings almost all your work, or you can't name where last month's jobs came from.</li>
<li><strong>Too high:</strong> calls ring out while you're washing, quotes go out with no follow-up, or cost per booked job keeps climbing while jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads five other companies also get, while last year's customer list sits untouched.</li>
</ul>
<p>One more check before you raise the budget: look at the calls you already get. If a third of spring calls go to voicemail because the crew is out washing, more ad spend just buys more voicemails. Fix answering and quote follow-up first, then spend. The same goes for slow weeks: a quiet Tuesday is a good time to call the 20 quotes from last month that never booked, before you pay for new leads.</p>
<p>Track every lead's source from day one (${A("/guides/how-to-track-lead-sources", "how to track lead sources")}), or none of this math works.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}. The packages cover the always-on side: Google profile, reviews, website, follow-up, spring reminder texts and answering. If you want ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a pressure washing company spend on marketing?", "One marketing firm that works with power washers suggests 3 to 5% of gross revenue. Build the real number by working back from your goal: subtract repeat revenue, divide by your average job, then work out quotes, leads and cost per lead by channel."],
      ["How many leads does a pressure washing business need?", "Divide new revenue by your average job to get jobs, jobs by your close rate to get quotes, and quotes by the share of leads you quote. Example: $210,000 at $350 a job, a 50% close rate and 80% quoted is 1,500 leads."],
      ["What is a good cost per booked pressure washing job?", "It depends on your average job and how often customers rebook. Work out the most you'll pay to win a customer, then check each channel: cost per lead divided by the share of leads that book."],
      ["Why might a pressure washer spend more than 5% of revenue?", "Because the ticket is small. A company with few repeat customers needs many new jobs to hit its goal, and buying those leads costs a larger share of revenue. As rebooking grows, the percentage usually falls."],
      ["Should pressure washers cut marketing in winter?", "Cut flexible ad spend if there's little work, but keep reviews, your Google profile and follow-up running, and use the quiet months to sign property managers, HOAs and realtors for spring."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate and rebooking first. In the $300,000 example, going from a 50% to a 55% close rate cut 88 paid leads, about $2,300 a year."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend pressure washing company
  {
    slug: "chatgpt-recommend-pressure-washing-company",
    path: "/guides/chatgpt-recommend-pressure-washing-company",
    title: "Does ChatGPT Recommend Your Pressure Washing Company?",
    description: "Find out if ChatGPT names your pressure washing company: how AI assistants pick local washers, a 5-prompt self-test to run today, and what to fix first.",
    h1: "Does ChatGPT recommend your pressure washing company? How AI picks, and a 5-prompt test",
    lede: "Ask ChatGPT for the best pressure washing company in your town and it usually names a handful, not ten links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the companies it names tend to have strong reviews, the same details everywhere and clear pages for each service. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for pressure washing",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your pressure washing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service you sell, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a pressure washing company?</h2>
<p>Here's what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and rewrites the question into searches it sends to them.</li>
<li>It may use your approximate location, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode: your pages need to be indexed and eligible to show in Search, and it lists keeping your Business Profile current as a best practice.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, listings, reviews and other sites that mention you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best pressure washing companies in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"Who can soft wash my house in [town] without damaging the siding?"</strong> Checks whether the AI knows you do soft washing, not just high pressure.</li>
<li><strong>"I'm listing my house next month in [town]. Who can pressure wash the house and driveway this week?"</strong> The pre-sale question, a big part of the spring rush.</li>
<li><strong>"Is [your company] a good pressure washing company? What do reviews say?"</strong> Checks whether the AI knows you, and whether its review summary is fair.</li>
<li><strong>"Compare [your company] and [the company you lose to most] for a house wash in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so run each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong town, no mention of soft washing or roof cleaning</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about a stained driveway</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site, or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a pressure washer?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every new caller "how did you find us?" Say 3 calls a month start with an AI answer. At a 50% close rate and a $350 average job: 3 × 0.50 × $350 = <strong>$525 a month</strong>, or $6,300 a year in first washes, before anyone books again next spring. Flip it: if a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my pressure washing company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a bare Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or towns across listings, often left over from a truck-only start</td><td>Make Google, Bing, Apple Maps, Yelp, Facebook and Nextdoor match exactly</td></tr>
<tr><td>Described vaguely ("offers cleaning services")</td><td>Website doesn't say what you wash, or where</td><td>One page each for house soft washing, roof cleaning, driveways and concrete, decks and fences, gutters, commercial, with the towns you serve</td></tr>
<tr><td>Competitor named from a "best in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where locals look: chamber of commerce, local business directories, a community sponsorship that gets written up</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers, or services and towns are only in photos</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, real before-and-after photos, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-pressure-washing", "Google Business Profile for pressure washing")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those are built from your reviews, so recent ones that name the job (for example, "soft washed our vinyl siding in Brandon, the green is gone and the plants were fine") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "how to get more Google reviews for pressure washing")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question answered in plain words, on a page with your name and town.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Local associations, a realtor's preferred-vendor list, a sponsorship that gets a write-up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about pressure washing?</h2>
<p>People ask the questions that come before the call, and the AI answers with whatever pages explain it best, sometimes with a company's name attached. Each is worth a plain-words page on your site, written for your town:</p>
<ul>
<li>What's the difference between soft washing and pressure washing, and which does my house need?</li>
<li>Will pressure washing damage my siding, windows or roof shingles?</li>
<li>How much does it cost to pressure wash a house or driveway in [town]? (Give a real range and what moves it: size, stories, how dirty, access.)</li>
<li>How often should I wash my house, and what are the black streaks on my roof?</li>
<li>Is the cleaning solution safe for my plants, pets and lawn?</li>
<li>Should I pressure wash my house before selling it?</li>
</ul>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a link, phone number or map listing for each company named. If that call rings out while the machine is running, they tap the next name. Being recommended only pays if the call gets answered or texted back within minutes; see ${A("/guides/missed-call-cost-for-pressure-washing-businesses", "what missed calls cost a pressure washing business")}.</p>
<p>Nobody publishes a timeline for when AI notices changes. Google profile edits show once Google approves them, new pages have to be crawled and indexed, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google profile, reviews and website against the companies ranking above you, the same material AI assistants draw on, so you know what to fix before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local pressure washing companies?", "Yes, when it searches the web it often names a few local companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my pressure washing company?", "Open ChatGPT in a private window with web search on and ask for the best pressure washing companies in your town, who can soft wash a house, who can wash a house before a sale, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my pressure washing company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's ChatGPT search help page doesn't describe any way for a business to pay for placement, and it says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that name the job and town give AI tools better material."],
      ["Is AI search optimization different from SEO for pressure washers?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements for AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
