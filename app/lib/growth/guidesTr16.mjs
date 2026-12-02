// "<trade> marketing ideas" guides, trade batch 16 (added 2026-12-01 from the Search Console trade-keyword brief).
// Intent: an owner of a small electrical, garage door or pest control business wants practical ways to get more booked
// jobs and wants to know which ones pay. Every page ranks ideas by cost per booked job (or per plan customer), with the
// math shown so the owner can redo it. It is NOT "how to choose an agency" (electrician-marketing-company) and NOT our
// service page (/marketing/<trade>).
//
// Queries targeted:
// 1. electrician-marketing-ideas: electrician marketing ideas, electrical contractor marketing, marketing for electricians.
// 2. garage-door-marketing-ideas: garage door marketing ideas, garage door company marketing.
// 3. pest-control-marketing-ideas: pest control marketing ideas, pest control marketing.
//
// Sources read 2026-12-01: Google's Local Services Ads eligible categories (lists "Electricians", "Garage door services",
// "Pest control services"); Google's LSA-to-Google-Ads migration notice (first phase Aug 2026 includes electrical and
// pest control); Google Ads Advanced Verification policy (required for garage door services in the US); Fixr cost
// guides (electrician visit, panel upgrade, garage door repair, garage door install; all updated Jan 31, 2025);
// Housecall Pro's 2026 pest control price guide (updated May 27, 2026); 99 Calls Q1 2026 LSA report (electrical $35.70);
// Hook Agency 2026 cost guide (electrical LSA $50-$100, Google Ads $163-$220); LocaliQ home services search benchmarks
// (electricians CPL $93.69, Apr 2024-Mar 2025); IRS EV charger credit page (ends June 30, 2026); Zonda 2025 Cost vs Value
// (garage door replacement 267.7% recouped); Wisconsin BBB garage door scam alert (Jan 9, 2025); Chase on VA termite
// inspections; Nextdoor free Business Page. Not used (couldn't verify): LSA cost per lead for garage door and pest
// control from a source we could open, Angi and Thumbtack lead prices (their pro pages didn't load), any "share of
// customers who..." statistics.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google
const GBP_RULES = (t = "Google Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const REVIEW_POLICY = (t = "Google's rules on review content") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const LOCAL_RANK = (t = "Google's own explanation of local ranking") => A("https://support.google.com/business/answer/7091", t);
const LSA_CATS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585?hl=en", t);
const ADV_VERIFY = (t = "Google's Advanced Verification policy") => A("https://support.google.com/adspolicy/answer/7167922?hl=en", t);

// Cost and benchmark sources
const FIXR_ELEC = (t = "Fixr's electrician cost guide") => A("https://www.fixr.com/costs/electrician", t);
const FIXR_PANEL = (t = "Fixr's panel upgrade guide") => A("https://www.fixr.com/costs/install-electrical-circuit-panel-upgrade", t);
const FIXR_GD_REPAIR = (t = "Fixr's garage door repair guide") => A("https://www.fixr.com/costs/garage-door-repair", t);
const FIXR_GD_INSTALL = (t = "Fixr's garage door installation guide") => A("https://www.fixr.com/costs/install-garage-door", t);
const HCP_PEST = (t = "Housecall Pro's 2026 pest control price guide") => A("https://www.housecallpro.com/resources/pest-control-prices/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const HOOK = (t = "Hook Agency's 2026 cost guide") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const LOCALIQ = (t = "LocaliQ's home services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const IRS_30C = (t = "the IRS page on the EV charger credit") => A("https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit", t);
const ZONDA = (t = "Zonda's 2025 Cost vs. Value report") => A("https://zondahome.com/2025-cost-vs-value/", t);
const BBB_GD = (t = "a Wisconsin BBB scam alert") => A("https://urbanmilwaukee.com/pressrelease/bbb-scam-alert-garage-door-repair-scams/", t);
const CHASE_VA = (t = "Chase's guide to VA termite inspections") => A("https://www.chase.com/personal/mortgage/education/buying-a-home/va-loan-termite-inspection", t);
const NEXTDOOR = (t = "free Nextdoor Business Page") => A("https://business.nextdoor.com/en-us/getting-started/business-page", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses; when you call (332) 333-1008, you talk to an owner.`;

export const guidesTr16 = [
  // ---------------------------------------------------------------- 1. ELECTRICIANS
  {
    slug: "electrician-marketing-ideas",
    path: "/guides/electrician-marketing-ideas",
    title: "Electrician Marketing Ideas Ranked by Cost per Booked Job",
    description: "Electrician marketing ideas ranked by what each booked job costs: Google profile, reviews, answering calls, past customers, referrals, LSA, ads and SEO.",
    h1: "Electrician marketing ideas, ranked by what a booked job costs you",
    lede: "The electrician marketing ideas that cost least per booked job are the ones aimed at people who already know you or are already searching: past customers, your Google Business Profile and reviews, and answering every call. Paid channels like Local Services Ads and Google Ads come next, and they pay best on panel, generator and EV charger work, not on $200 service calls. Below is the math for each one, so you can check it against your own numbers.",
    eyebrow: "Electrician marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see which of these would book the most jobs for your shop?",
    content: `
<div class="callout"><p><strong>Short version:</strong> rank every idea by cost per booked job, and judge it against the job type it brings. A $150 cost per booked job is a bargain on a panel upgrade and a loss on an outlet repair. For most 1 to 5 truck electrical shops the order is: past customers and seasonal reminders, Google Business Profile and reviews, answering every call, referral partners, then Local Services Ads, Google Ads and SEO pages for the big-ticket jobs. Lead sites last.</p></div>

<p>Electrical work has a wide spread of ticket sizes. A tripped breaker or dead outlet is a short visit. A panel upgrade, standby generator or rewire is many times that. That spread is what makes electrician marketing different from most trades: the same channel can be great for one job type and useless for another. If you're choosing an agency rather than ideas to try, read ${A("/guides/electrician-marketing-company", "how to choose an electrician marketing company")} instead; this page is the do-it-yourself ranking.</p>

<h2>What is one booked electrical job worth to you?</h2>
<p>Start here, because every idea below gets judged against it. ${FIXR_ELEC()} puts a typical visit at $176 to $327, and ${FIXR_PANEL()} puts the average panel upgrade around $3,000, mostly $1,500 to $4,500 (both updated January 2025). Prices vary a lot by region, so use your own averages.</p>
<p>A worked example. Say you miss 15 calls a month while you're in attics and crawl spaces. Say 9 of them were real jobs and you'd have booked 6. If 5 were service calls at $250 and one was a panel upgrade at $3,000, those missed calls were worth <strong>$4,250 a month</strong>, or about $51,000 a year. Redo it with your numbers in the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>
<p>Now the break-even. If a $250 service call leaves you about half as gross profit, you have roughly $125 to spend to win it before you lose money on the first visit. A $3,000 panel job at the same margin gives you $1,500. That's why paid ads that look "too expensive" can still be your best channel for upgrades.</p>

<h2>Electrician marketing ideas ranked by cost per booked job</h2>
<p>Every number in the "math" column is an assumption stated so you can swap in your own. Cost per booked job = monthly cost ÷ jobs it books, or cost per lead ÷ share of leads you book.</p>
<table>
<thead><tr><th>Idea</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (example math)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Past-customer and seasonal texts/emails</td><td>Texting or email tool, say $50 a month</td><td>Days</td><td>600 past customers, 2% book = 12 jobs → about $4 a job</td><td>Generator service, panel checks, surge protection, EV chargers</td></tr>
<tr><td>Google Business Profile + reviews</td><td>Free, plus your time (say 12 hours a month at $50 = $600)</td><td>Weeks for reviews, months for rank</td><td>If it drives 20 extra booked jobs a month → $30 a job</td><td>"Electrician near me" service calls</td></tr>
<tr><td>Answering every call (or texting back fast)</td><td>Say $150 to $400 a month for a service, or your office time</td><td>Immediately</td><td>Saves 4 jobs a month → about $38 to $100 a job</td><td>Evening and weekend calls, outages</td></tr>
<tr><td>Referral partners (inspectors, realtors, HVAC and solar installers)</td><td>Lunches, thank-you cards, say $100 a month</td><td>1 to 3 months</td><td>3 jobs a month → about $33 a job</td><td>Panel upgrades, pre-sale repairs</td></tr>
<tr><td>Local Services Ads</td><td>Per lead. Published electrical figures: $35.70 (${NINETY9()}) and $50 to $100 (${HOOK()})</td><td>Days to weeks after approval</td><td>Say $60 a lead, you book 45% → about $133 a job</td><td>Urgent residential work</td></tr>
<tr><td>Google Search Ads</td><td>Per click. ${LOCALIQ()} found a $93.69 median cost per lead for electricians (April 2024 to March 2025); ${HOOK("Hook Agency's guide")} puts it at $163 to $220</td><td>Days</td><td>Say $120 a lead, you book 35% → about $343 a job</td><td>Panel, generator, EV charger searches only</td></tr>
<tr><td>Service-and-town pages (SEO)</td><td>Your time, or say $1,000 a month from a pro</td><td>3 to 9 months</td><td>Once it brings 10 jobs a month → $100 a job</td><td>High-ticket jobs in your core towns</td></tr>
<tr><td>Truck lettering, yard signs, door hangers</td><td>Get local quotes; say $3,000 for a wrap spread over 5 years = $50 a month</td><td>Slow, steady</td><td>2 jobs a month → $25 a job</td><td>Neighborhoods where you already work</td></tr>
<tr><td>Nextdoor and local Facebook groups</td><td>Free page, your time</td><td>Hit or miss</td><td>Hard to predict; track it before you spend on ads there</td><td>Neighbor recommendations</td></tr>
<tr><td>Lead sites (Angi, Thumbtack)</td><td>Per lead, often shared with other pros</td><td>Days</td><td>Say $45 a lead, you book 15% → $300 a job</td><td>Brand-new shops filling a calendar</td></tr>
</tbody>
</table>

<h2>The cheapest ideas: people who already know you</h2>
<h3>1. Seasonal reminders to past customers</h3>
<p>Electrical jobs are often triggered by events the customer doesn't connect to you. Send a few messages a year, from your name, tied to those moments:</p>
<ul>
<li><strong>Before storm season:</strong> generators, transfer switches, whole-house surge protection.</li>
<li><strong>Older homes on your list:</strong> "Is your panel original to the house? We'll look at it while we're in the area."</li>
<li><strong>Generator owners:</strong> a yearly maintenance reminder. This is real recurring work.</li>
<li><strong>"Bought an EV?"</strong> A charger message works without a tax credit pitch. Per ${IRS_30C()}, the home charger credit only covered property placed in service through June 30, 2026, so drop any ads that still promise it.</li>
</ul>
<h3>2. Your Google Business Profile and reviews</h3>
<p>Most residential service calls start on the Google map. ${LOCAL_RANK()} says results are based on relevance, distance and prominence, and reviews feed prominence. List each service separately (panel upgrades, EV chargers, generators, lighting, troubleshooting), add photos of clean, labeled panels and finished installs, and keep the business name your real name per ${GBP_RULES()}. The full checklist is in ${A("/guides/google-business-profile-for-electricians", "Google Business Profile for electricians")}.</p>
<p>Customers can't judge wiring, so they read reviews for three things: did you show up when you said, was the price what you quoted, and did you clean up. Ask right after the customer sees the result: lights on, breaker holding, charger working. Word-for-word texts are in ${A("/guides/how-to-get-more-google-reviews-for-electricians", "how to get Google reviews for electricians")}.</p>
<h3>3. Answer every call</h3>
<p>Someone with half the house dark rarely leaves a voicemail. They call the next listing. If you can't pick up because you're holding a live wire or up in an attic, a text back within a minute or two gives them a reason to wait for you. ${A("/guides/electrician-answering-service-cost", "What an answering service costs an electrician")} has the per-minute math.</p>
<h3>4. Referral partners</h3>
<p>Home inspectors flag panels and wiring in their reports. Realtors need those fixed before closing. HVAC and solar installers hit panel capacity limits. Remodelers need a reliable sub. Meet two of each, give them a direct number, and call back the same day every time. One steady inspector relationship can bring more upgrade work than an ad budget.</p>

<h2>How many Google reviews does an electrician need?</h2>
<p>Check the top three electricians on the map for your main town. The math:</p>
<ul>
<li><strong>Reviews to pass the leader</strong> = their count − yours + 1. If they have 112 and you have 38, you need 75.</li>
<li><strong>Five-star reviews to raise your rating:</strong> (rating × count + 5N) ÷ (count + N) ≥ target. At 38 reviews and 4.6 stars, reaching 4.8 takes 38 five-star reviews, because (4.6 × 38 + 5 × 38) ÷ 76 = 4.8.</li>
<li><strong>Months to get there</strong> = gap ÷ (jobs a month × share who review when asked). At 60 jobs a month and 1 in 4 leaving a review, that's 15 a month, so 75 reviews takes about 5 months.</li>
</ul>
<p>Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. Ask every customer, not just the happy-looking ones: ${REVIEW_POLICY()} rule out paying for reviews and selective asking.</p>

<h2>Paid ideas: when do LSA, Google Ads and SEO pay for an electrician?</h2>
<p>Electricians are on ${LSA_CATS()}, so after Google's checks you can run Local Services Ads with the Google Verified badge and pay per lead. Per ${LSA_MIGRATION()}, LSA is moving into Google Ads as Performance Max campaigns with pay-per-lead goals. Electrical is one of the trades Google names for the first phase, which starts with select US advertisers in August 2026, so expect the dashboard to change. The comparison is in ${A("/guides/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>
<p>Google Search Ads cost more per lead but let you pick the job. Run them on "panel upgrade", "generator installation" and "EV charger installation", not on "electrician", and send each to its own page. SEO pages work the same way, slower: one page per high-ticket service, then pages for the towns you really work in, each with real job photos. Ranking on the map is its own topic: ${A("/guides/how-to-rank-higher-on-google-maps-for-electricians", "how to rank higher on Google Maps for electricians")}.</p>

<h2>Electrical contractor marketing for commercial work</h2>
<p>If most of your revenue is commercial or new construction, the map and ads matter less. That work comes from general contractors, property managers and bid lists. Your marketing there is a clean website with your license, insurance and project photos, fast bid turnaround, and showing up for walk-throughs. Put your energy into five relationships, not a Google Ads budget.</p>

<h2>A 30/60/90-day marketing plan for a small electrical shop</h2>
<ol>
<li><strong>Days 1 to 30:</strong> fix your Google profile (services, photos, hours, real name). Pull every past customer into one list. Ask the last 90 days of customers for a review. Set up a text-back for missed calls. Write down your average ticket for service calls and for upgrades.</li>
<li><strong>Days 31 to 60:</strong> send one seasonal message to past customers. Ask every new customer for a review the day of the job. Meet two inspectors and two realtors. Order lettering or yard signs if your trucks are blank.</li>
<li><strong>Days 61 to 90:</strong> start Local Services Ads with a small budget, or Google Ads on one upgrade service with its own page. Track every lead to booked or not booked. Keep only the channels whose cost per booked job fits the job type they bring.</li>
</ol>

<h2>What to skip</h2>
<ul>
<li>Town names or "best electrician" in your Google business name. It breaks the rules and risks suspension.</li>
<li>Broad "electrician" ad keywords that bring $150 jobs at $300 a lead.</li>
<li>Dozens of town pages for places you've never worked.</li>
<li>Paying for reviews or only asking happy customers.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} We set up and run the cheap end of this list for electrical shops: missed-call text-back, review requests after every job that go to your Google page, seasonal campaigns to past customers, and Google Business Profile management. We don't do technician leaderboards or Yelp and Angi reviews. If you'd rather do it yourself, the plan above works without us. See ${A("/marketing/electricians", "marketing for electricians")}; packages start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the cheapest way to market an electrical business?", "Reaching people who already know you: seasonal texts or emails to past customers, asking every customer for a Google review, and answering every call or texting back within minutes. Those cost little per booked job compared with ads or lead sites."],
      ["Do Local Services Ads work for electricians?", "They can. Electricians are an eligible Local Services Ads category and you pay per lead. Published electrical figures we found ranged from about $36 to $100 a lead. They work best for urgent residential calls when you answer fast and have strong reviews."],
      ["How much should an electrician spend per lead?", "Work back from the job. Take your average ticket, multiply by your gross margin, and that is the most you can spend to win one job. Divide by the share of leads you book to get your maximum cost per lead. It is much higher for panel upgrades than for service calls."],
      ["How many Google reviews does an electrician need?", "Enough to pass the top electrician on the map in your town: their count minus yours plus one. At 60 jobs a month with one in four customers leaving a review when asked, you gain about 15 reviews a month."],
      ["What is the best marketing for electrical contractors doing commercial work?", "Relationships more than ads: general contractors, property managers and bid lists. Keep a clean website with license, insurance and project photos, turn bids around fast and show up for walk-throughs."],
      ["Should electricians still advertise the EV charger tax credit?", "No. Per the IRS, the home charger credit covered chargers placed in service through June 30, 2026. Market charger installs on panel capacity, permits and convenience instead."],
    ],
  },

  // ---------------------------------------------------------------- 2. GARAGE DOOR
  {
    slug: "garage-door-marketing-ideas",
    path: "/guides/garage-door-marketing-ideas",
    title: "Garage Door Marketing Ideas That Book Jobs (Ranked by Cost)",
    description: "Garage door marketing ideas ranked by cost per booked job: trust signals, reviews, answering stuck-door calls, LSA, ads, signs and new-door upsells.",
    h1: "Garage door marketing ideas that book jobs, ranked by what each job costs",
    lede: "The garage door marketing ideas that pay best are the ones that win a panicked homeowner's trust in the first 30 seconds: a real Google profile with reviews that say \"honest\" and \"on time\", a posted service-call fee, and someone answering the phone. Then come Local Services Ads and new-door upsells. Garage door customers rarely need you again soon, so the first job has to pay for its own marketing; the math below shows how to check that.",
    eyebrow: "Garage door marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see how your garage door company shows up on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> garage door repair is urgent, mostly one-time, and has a scam reputation many homeowners have heard about. So the best marketing is proof you're the honest local company: real name, real trucks, posted prices, lots of recent Google reviews, and a fast answer. Rank every channel by cost per booked job against your average repair ticket, and count the share of repairs that turn into a new door or opener.</p></div>

<p>Garage door marketing ideas only work if they fit how this trade's customer buys. The door is stuck, the car is inside, and they're calling whoever looks trustworthy on the map. Later, maybe years later, the same customer might buy a new door. This page ranks ideas for that pattern. For reviews in depth, see ${A("/guides/garage-door-reputation-management", "garage door reputation management")}; this page covers the whole marketing mix.</p>

<h2>What is a garage door customer worth?</h2>
<p>${FIXR_GD_REPAIR()} puts a typical repair at $150 to $350, about $250 on average, with torsion spring replacement around $200 to $350. ${FIXR_GD_INSTALL()} puts a new door installed at about $993, mostly $700 to $2,000 (both updated January 2025). Your market may run well above that, so use your own averages.</p>
<p>The difference from other trades: repeat business is thin. A spring lasts years. So a repair customer's value is the repair plus any chance they buy more. A worked example:</p>
<table>
<thead><tr><th>Line</th><th>Example (your numbers will differ)</th></tr></thead>
<tbody>
<tr><td>Average repair ticket</td><td>Say $300</td></tr>
<tr><td>Share of repair customers who buy an opener or new door within a year</td><td>Say 1 in 10, at $1,200</td></tr>
<tr><td>Expected value per repair customer</td><td>$300 + ($1,200 ÷ 10) = $420</td></tr>
<tr><td>Gross profit at a 50% margin</td><td>$210</td></tr>
<tr><td>Most you can spend to book one repair and break even</td><td>About $210</td></tr>
</tbody>
</table>
<p>Run this with your own cost per lead and booking rate in the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")}. If a channel's cost per booked job is above your break-even line, it's losing money no matter how many calls it brings.</p>

<h2>Why trust is the core of garage door marketing</h2>
<p>Homeowners have been warned. ${BBB_GD()} (January 2025) lists the signs of a garage door repair scam: several generic names, no real address, no ID or marked vehicle, a low advertised service-call fee followed by demands for more money, high-pressure "this can't wait" sales, and payment in full before any work. Turn every one of those warnings into a marketing asset:</p>
<ul>
<li><strong>Use one real business name</strong> everywhere: Google, trucks, invoices, website.</li>
<li><strong>Post your service-call fee and typical spring price range</strong> on your site and Google profile. "Too cheap to be true" is a red flag customers now look for.</li>
<li><strong>Uniforms, ID, lettered trucks.</strong> Put a photo of your tech and truck on the profile.</li>
<li><strong>Written estimate before work,</strong> and say so in your ads and on the phone.</li>
<li><strong>Reviews that name the tech and the price.</strong> "Mike quoted $X and that's what I paid" sells more than five stars alone.</li>
</ul>

<h2>Garage door marketing ideas ranked by cost per booked job</h2>
<p>Every figure in the math column is an assumption. Swap in yours.</p>
<table>
<thead><tr><th>Idea</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (example math)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Answering every call, 24/7 or text-back</td><td>Say $150 to $400 a month</td><td>Immediately</td><td>Saves 5 repairs a month → $30 to $80 a job</td><td>Stuck doors, broken springs, nights and weekends</td></tr>
<tr><td>Google Business Profile + reviews</td><td>Free, plus say 10 hours a month of your time ($500)</td><td>Weeks to months</td><td>25 extra booked jobs a month → $20 a job</td><td>"Garage door repair near me"</td></tr>
<tr><td>Past customers: tune-up and opener reminders</td><td>Say $50 a month in texting</td><td>Days</td><td>800 past customers, 1.5% book = 12 jobs → about $4 a job</td><td>Tune-ups, opener upgrades, door replacement</td></tr>
<tr><td>Yard signs and door hangers at new-door installs</td><td>Say $200 for signs and hangers</td><td>Weeks</td><td>2 jobs from the street → $100 a job</td><td>New doors (the whole block sees it)</td></tr>
<tr><td>Builder, realtor and property manager partners</td><td>Your time, say $100 a month</td><td>1 to 3 months</td><td>3 jobs a month → $33 a job</td><td>Pre-listing door swaps, rentals, townhome HOAs</td></tr>
<tr><td>Local Services Ads</td><td>Per lead; check your own market's price</td><td>After screening</td><td>Say $70 a lead, you book 50% → $140 a job</td><td>Urgent repair calls</td></tr>
<tr><td>Google Search Ads</td><td>Per click</td><td>Days, after verification</td><td>Say $110 a lead, you book 45% → about $244 a job</td><td>New door and opener searches, not $150 repairs</td></tr>
<tr><td>SEO service-and-town pages</td><td>Your time, or say $1,000 a month</td><td>3 to 9 months</td><td>10 jobs a month → $100 a job</td><td>Spring repair, opener, new door pages</td></tr>
<tr><td>Lead sites (Angi, Thumbtack)</td><td>Per lead, often shared</td><td>Days</td><td>Say $40 a lead, you book 15% → about $267 a job</td><td>New companies with no reviews yet</td></tr>
</tbody>
</table>

<h2>The ideas, in order</h2>
<h3>1. Answer every call, especially the stuck-car ones</h3>
<p>A door that won't open at 7 a.m. is a call that gets booked by someone within minutes. If you're under a door, a missed-call text ("This is Dan from [Company]. On a job, what's going on with your door?") gives that person a reason not to dial the next listing. Costs are compared in ${A("/guides/garage-door-answering-service-cost", "what a garage door answering service costs")}.</p>
<h3>2. Google Business Profile and reviews</h3>
<p>Fill in every service (spring repair, cable and roller repair, off-track doors, opener repair and installation, new doors, commercial doors if you do them). Photos that sell: finished new doors from the curb, the tech beside a lettered truck, a clean spring install. Keep the name real and the service area honest, per ${GBP_RULES()}. The setup checklist is in ${A("/guides/google-business-profile-for-garage-door-companies", "Google Business Profile for garage door companies")}.</p>
<p>Ask for the review when the door goes up smoothly and the customer presses the remote. That's the moment. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "how to get Google reviews for garage door companies")}.</p>
<p>The gap math: if the top company on your map has 290 reviews and you have 64, you need 290 − 64 + 1 = 227. At 90 jobs a month and 30% leaving a review when asked, that's 27 a month, about 8 to 9 months. To move a 4.4 rating on 64 reviews up to 4.7, you need 64 five-star reviews: (4.4 × 64 + 5 × 64) ÷ 128 = 4.7. Use the ${A("/tools/google-review-calculator", "Google review calculator")} for yours. You don't have to beat the leader everywhere; ${LOCAL_RANK()} weighs distance too, so start with the towns closest to your shop. More in ${A("/guides/how-to-rank-higher-on-google-maps-for-garage-door-companies", "how to rank higher on Google Maps for garage door companies")}.</p>
<h3>3. Past customers and the new-door upsell</h3>
<p>Garage door customers forget you between repairs. A yearly tune-up reminder and an opener-upgrade message keep your name in their phone. And when a repair customer's door is old, say so honestly and leave a quote. A new door is one of the easier upgrades to sell: ${ZONDA()} ranked garage door replacement first, with an estimated 267.7% of the cost recouped at resale. That's a survey estimate, not a promise, but it's a good line for a realtor partner.</p>
<h3>4. Signs and hangers where the work is visible</h3>
<p>A new garage door changes the front of the house, and the neighbors notice. Put a yard sign up for a week (with permission) and hang door tags on the houses either side and across the street. This works far better for new doors than for repairs nobody can see.</p>
<h3>5. Local Services Ads and Google Ads</h3>
<p>"Garage door services" is on ${LSA_CATS()}. Expect more screening than other trades: ${ADV_VERIFY()} requires Advanced Verification for US garage door advertisers, including a recorded video interview. Getting through it is itself a trust edge. Point Search Ads at "new garage door" and "garage door opener installation" searches, where the ticket can carry the cost. For LSA against lead sites, read ${A("/guides/angi-vs-thumbtack-vs-local-services-ads", "Angi vs Thumbtack vs Local Services Ads")}.</p>
<h3>6. Lead sites, honestly</h3>
<p>Angi and Thumbtack can fill a calendar for a new company with no reviews, and that's a fair reason to use them for a few months. The downside is shared leads and customers shopping on price, which squeezes a $250 repair. Plan to wean off as your Google reviews grow.</p>

<h2>A 30/60/90-day plan for a 1 to 4 truck garage door company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> one real name everywhere. Post your service-call fee. Fill in every Google service and add 20 real photos. Set up missed-call text-back or after-hours answering. Ask the last 90 days of customers for a review.</li>
<li><strong>Days 31 to 60:</strong> ask every customer for a review at the remote-test moment. Start yard signs and door tags on every new-door job. Send past customers a tune-up reminder. Call three realtors and two property managers.</li>
<li><strong>Days 61 to 90:</strong> apply for Local Services Ads (screening takes time). If you run Search Ads, start with new doors and openers only. Track every lead: booked or not, repair or install, and the ticket. Drop anything above your break-even line.</li>
</ol>

<h2>What to skip</h2>
<ul>
<li>Extra Google listings at virtual offices or addresses you don't staff. It's against the guidelines and a fast way to lose your real profile.</li>
<li>"$19 service call" style ads. They look like the scam pattern customers are warned about.</li>
<li>Upsell pressure on the first visit. One bad "they tried to sell me a whole door" review costs more than the sale.</li>
<li>Asking only happy customers for reviews. ${REVIEW_POLICY()} don't allow it.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For garage door companies we run the cheap, high-return part of this list: missed-call text-back or AI answering for the stuck-door calls, review requests after every job that go straight to your Google page, past-customer reminders, and Google Business Profile management. If you can answer every call yourself and ask every customer, you may not need us. See ${A("/marketing/garage-door-repair", "marketing for garage door companies")}; packages start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the best marketing for a garage door company?", "Proof that you are the honest local company, plus a fast answer. A complete Google Business Profile with many recent reviews, a posted service-call fee, lettered trucks and someone picking up every call. After that, Local Services Ads and new-door upsells to past customers."],
      ["How much can a garage door company afford to pay for a lead?", "Take your average repair ticket, add the expected value of follow-on sales like openers and new doors, multiply by your gross margin, then multiply by the share of leads you book. With a $420 expected value, 50% margin and 50% booking rate, that is about $105 a lead."],
      ["Can garage door companies run Local Services Ads?", "Yes. Garage door services is an eligible Local Services Ads category. Google also requires Advanced Verification for US garage door advertisers, which includes a recorded video interview, so plan for extra screening time."],
      ["How many Google reviews does a garage door company need?", "Enough to pass the top company on the map in your area: their count minus yours plus one. Garage door markets can have leaders with hundreds of reviews, so focus first on the towns closest to your shop, where distance helps you."],
      ["Are Angi and Thumbtack worth it for garage door repair?", "They can help a new company with no reviews fill its schedule. Leads are often shared and price-shopped, which is hard on a typical repair ticket, so treat them as a bridge while you build Google reviews."],
      ["How do I get more new garage door sales?", "Tell repair customers honestly when a door is near the end of its life and leave a written quote, put yard signs and door tags around every new-door install, and work with realtors who want curb appeal before a listing."],
    ],
  },

  // ---------------------------------------------------------------- 3. PEST CONTROL
  {
    slug: "pest-control-marketing-ideas",
    path: "/guides/pest-control-marketing-ideas",
    title: "Pest Control Marketing Ideas: Win Plan Customers, Not Clicks",
    description: "Pest control marketing ideas ranked by cost per new plan customer: converting one-time calls, reviews, seasonal campaigns, referrals, LSA, door-to-door.",
    h1: "Pest control marketing ideas, ranked by what a new plan customer costs",
    lede: "The best pest control marketing ideas aim at recurring plan customers, not one-time sprays. The cheapest wins are turning one-time callers into plans, bringing back cancelled customers before the season, and steady Google reviews. Paid channels like Local Services Ads pay off when you measure them against a plan customer's yearly value, which the math below shows how to work out.",
    eyebrow: "Pest control marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want more plan customers before the spring rush?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a pest control business lives on recurring plans, so measure every marketing idea by cost per new plan customer, compared with what a plan customer pays you in a year. That makes some "expensive" channels fine and some cheap ones pointless. Start with offering a plan on every one-time call, win-back texts to cancelled customers in late winter, reviews after the first service, and realtor and property manager referrals. Then add Local Services Ads and seasonal pages.</p></div>

<p>Pest control marketing ideas differ from other trades because the first job is the start, not the sale. A customer who signs up for regular service may pay you for years, so you can afford to spend more to win them, as long as they actually stay. This page ranks ideas on that basis. Reviews and Google Maps each have their own deep guide for pest control, linked below; this page ranks the whole marketing mix against each other.</p>

<h2>What is a pest control customer worth?</h2>
<p>${HCP_PEST()} puts a one-time service at $100 to $300 and monthly plan visits at $40 to $80 each, with termite treatment from $500 to $3,000 or more (updated May 2026). Prices vary by region and pest, so use your own.</p>
<table>
<thead><tr><th>Customer type</th><th>Example math (swap in yours)</th><th>Value</th></tr></thead>
<tbody>
<tr><td>One-time service</td><td>Say one visit at $200</td><td>$200</td></tr>
<tr><td>Monthly plan, first year</td><td>Say $55 a visit × 12</td><td>$660</td></tr>
<tr><td>Monthly plan, lifetime</td><td>$660 × the average years your customers stay (say 3)</td><td>$1,980</td></tr>
<tr><td>Gross profit on that lifetime at 50%</td><td>$1,980 × 0.5</td><td>$990</td></tr>
</tbody>
</table>
<p>So in this example you could spend $300 to win a plan customer and still make good money, while the same $300 on a one-time $200 job is a loss. Your real retention number is the most important figure here. Pull it from your software: how many customers who started two years ago are still active? Then run it through the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>

<h2>Pest control marketing ideas ranked by cost per new plan customer</h2>
<p>All figures are assumptions so you can see the math. Cost per plan customer = monthly cost ÷ plan customers it brings.</p>
<table>
<thead><tr><th>Idea</th><th>Rough cost</th><th>How fast</th><th>Cost per plan customer (example math)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Offer a plan on every one-time call</td><td>A script and a price sheet</td><td>Immediately</td><td>40 one-time calls a month, 1 in 5 more convert = 8 plans → near $0</td><td>Every shop</td></tr>
<tr><td>Win-back texts to cancelled customers</td><td>Say $50 in texting</td><td>Days</td><td>300 cancelled, 4% restart = 12 plans → about $4 each</td><td>Late winter, before spring calls</td></tr>
<tr><td>Google Business Profile + reviews</td><td>Free, plus say 10 hours a month ($500)</td><td>Weeks to months</td><td>10 extra plans a month → $50 each</td><td>"Pest control near me", "exterminator near me"</td></tr>
<tr><td>Answering every call</td><td>Say $150 to $400 a month</td><td>Immediately</td><td>Saves 4 plans a month → $38 to $100 each</td><td>Peak-season overflow, evenings</td></tr>
<tr><td>Realtor, property manager and HOA referrals</td><td>Your time, say $100 a month</td><td>1 to 3 months</td><td>3 plans or contracts a month → $33 each</td><td>Termite inspections, rentals, communities</td></tr>
<tr><td>Neighbor door hangers and door-to-door</td><td>Printing, or reps on commission</td><td>Days</td><td>Say $250 of hangers near 50 customers, 3 plans → about $83 each</td><td>Streets you already service</td></tr>
<tr><td>Local Services Ads</td><td>Per lead; check your market</td><td>Days to weeks after screening</td><td>Say $40 a lead, 50% book, 40% of those take a plan → $200 each</td><td>Urgent callers: mice, wasps, bed bugs</td></tr>
<tr><td>Google Search Ads</td><td>Per click</td><td>Days</td><td>Say $80 a lead, 45% book, 40% plan → about $444 each</td><td>Termite and bed bug searches</td></tr>
<tr><td>Pest-and-town pages (SEO)</td><td>Your time, or say $1,000 a month</td><td>3 to 9 months</td><td>8 plans a month → $125 each</td><td>Seasonal pests in your core towns</td></tr>
<tr><td>Lead sites (Angi, Thumbtack)</td><td>Per lead, often shared</td><td>Days</td><td>Say $35 a lead, 15% book, 30% plan → about $778 each</td><td>Rarely worth it for plans</td></tr>
</tbody>
</table>

<h2>The ideas, in order</h2>
<h3>1. Turn one-time calls into plans</h3>
<p>The cheapest new plan customer is the person already paying you. When a one-time customer calls about ants, have the tech or office explain what happens next season, and offer the plan with the first visit credited. Put the plan price on the invoice. It costs nothing but a script.</p>
<h3>2. Seasonal win-back and reminder campaigns</h3>
<p>Pest problems follow the calendar, so your messages should too: spring for ants and termite swarms, summer for mosquitoes and wasps, fall for rodents moving indoors. Text cancelled customers a few weeks before their pest season starts, not after. A simple version: "Hi Linda, it's Carlos from [Company]. Ant season starts soon on your street. Want us back on your monthly service? Reply YES and I'll set it up." More on this in ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>
<h3>3. Google Business Profile and reviews</h3>
<p>People with mice in the kitchen search "pest control near me" or "exterminator near me" and call from the map. List each service (general pest, rodents, termites, mosquitoes, bed bugs, wildlife if you do it) and keep the name real per ${GBP_RULES()}. Photos that work: a uniformed tech, sealed entry points on rodent jobs, bait stations placed neatly, the service vehicle. The full setup is in ${A("/guides/google-business-profile-for-pest-control", "Google Business Profile for pest control")}.</p>
<p>Pest control customers worry about chemicals around kids and pets, about strangers in the house, and about whether you'll come back if the bugs do. Reviews that mention those ("safe for our dog", "came back free when the ants returned") answer those worries better than anything you write. Ask after the follow-up visit when the problem is gone, not at the first spray when they're still seeing bugs. Scripts are in ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "how to get Google reviews for pest control")}, and replying to the bad ones is in ${A("/guides/pest-control-review-management", "pest control review management")}.</p>
<p>Your gap math has a twist: you already have a list of happy plan customers who've never been asked. Say the leader on your map has 140 reviews and you have 21. The gap is 140 − 21 + 1 = 120. Ask 400 active plan customers once and, if 1 in 5 leave one, that's 80 in the first month or two. The other 40 come from new customers: at 40 a month and 35% reviewing, about 3 more months. To lift a 4.3 rating on those 21 reviews to 4.6, you need 16 five-star reviews, since (4.3 × 21 + 5 × 16) ÷ 37 ≈ 4.6. Check yours in the ${A("/tools/google-review-calculator", "Google review calculator")}. Ask everyone: ${REVIEW_POLICY()} forbid paying for reviews or asking only the happy ones.</p>
<h3>4. Answer every call in peak season</h3>
<p>Spring and summer bring call spikes your office can't always cover. Each missed caller in that window could be a plan customer worth years of visits. Compare options and prices in ${A("/guides/pest-control-answering-service-cost", "what a pest control answering service costs")}.</p>
<h3>5. Referral partners: realtors, property managers, HOAs</h3>
<p>Home sales bring termite inspections. Per ${CHASE_VA()}, VA loans generally require one in areas the VA rates as moderate to heavy termite risk. Realtors and lenders need an inspector who can turn reports around fast; be that company. Property managers need recurring service across many units, and HOAs sometimes contract for common areas. One property manager can equal dozens of homeowners.</p>
<h3>6. Door hangers and door-to-door</h3>
<p>Door-to-door selling is a long-standing pest control tactic, and it can work because neighbors share the same pests. The honest cons: reps can be pushy, some people who sign at the door cancel quickly, and some towns require a solicitor permit, so check yours. The low-pressure version is door hangers on the houses around each customer: "We service your neighbor's home on Tuesdays."</p>
<h3>7. Local Services Ads, Google Ads and SEO</h3>
<p>"Pest control services" is on ${LSA_CATS()}, and per ${LSA_MIGRATION()}, pest control is one of the trades Google names for the first phase of LSA moving into Google Ads as pay-per-lead campaigns, starting with select US advertisers in August 2026. Search Ads fit higher-ticket searches like termite treatment and bed bugs. SEO pages for each pest, plus the towns you service, pay off over months; time them before each pest's season. Ranking on the map is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-pest-control", "how to rank higher on Google Maps for pest control")}.</p>
<h3>8. Nextdoor and lead sites</h3>
<p>A ${NEXTDOOR()} lets neighbors recommend you and costs nothing but time. Lead sites like Angi and Thumbtack bring mostly one-time, price-shopped jobs, so they rarely pay on a cost-per-plan basis unless you're brand new.</p>

<h2>A 30/60/90-day plan for a small pest control company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> work out your retention and plan value. Write the plan offer into every one-time call and invoice. Fix your Google profile. Ask every active plan customer for a review once.</li>
<li><strong>Days 31 to 60:</strong> text cancelled customers before the next pest season. Ask every new customer for a review after the follow-up visit. Meet three realtors and two property managers. Start door hangers around current routes.</li>
<li><strong>Days 61 to 90:</strong> launch Local Services Ads or a pest-specific Search Ads campaign with a small budget. Track cost per plan customer, not cost per lead. Keep what beats your break-even.</li>
</ol>

<h2>What to skip</h2>
<ul>
<li>Judging channels by cost per lead. A cheap lead that never takes a plan is expensive.</li>
<li>Deep "first service $49" discounts that attract people who cancel after one visit.</li>
<li>Pages for pests you don't treat or towns you don't route.</li>
<li>Review requests at the first spray, before the problem is solved.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For pest control companies we run the recurring side of this list: review requests that go to your Google page after service, win-back and seasonal text campaigns, missed-call text-back or AI answering for peak-season overflow, and Google Business Profile management. We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to other software through Zapier or Make; no software, and we import your customer list. If your office already handles all of that well, keep doing it. See ${A("/marketing/pest-control", "marketing for pest control companies")}; packages start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the best marketing for a pest control company?", "Anything that brings recurring plan customers cheaply: offering a plan on every one-time call, win-back texts to cancelled customers before the season, Google reviews after the follow-up visit, and referrals from realtors and property managers. Then Local Services Ads and seasonal pages."],
      ["How much should a pest control company spend to get a customer?", "Work out what a plan customer pays you in a year and how many years they stay, multiply by your gross margin, and that is your ceiling. With a $55 monthly visit and three-year average stay, a customer is worth about $1,980 in revenue."],
      ["Does door-to-door work for pest control?", "It can, because neighbors share the same pests. The downsides are pushy reps, doorstep sign-ups that cancel quickly and local solicitor permit rules. Door hangers around current customers are a lower-pressure version."],
      ["Can pest control companies use Local Services Ads?", "Yes. Pest control services is an eligible Local Services Ads category, and Google is moving these ads into Google Ads as pay-per-lead campaigns. Pest control is one of the trades named for the first phase, starting with select US advertisers in August 2026."],
      ["When should a pest control company ask for a Google review?", "After the problem is solved, usually at or after the follow-up visit. Asking at the first spray, when the customer may still see pests, gets fewer and weaker reviews. Ask every customer, not only the happy ones."],
      ["When should pest control companies run seasonal campaigns?", "A few weeks before each pest season in your area: before spring ants and termite swarms, before summer mosquitoes and wasps, and before fall rodents. Messages that arrive after the problem starts are late."],
    ],
  },
];
