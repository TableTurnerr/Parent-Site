// Cost explainers, batch 1 (added 2026-12-05 morning by the daily growth run).
//
// review-management-cost: "how much does review management cost" for a contractor. Gap found in this run's study of
// "plumbing review management" (page 1: Thryv, ServiceTitan blog, Podium, schedulingkit, QuoteIQ's 2026 buyer guide).
// The vendor pages either show no prices or rank their own tool first; none compares the three ways to pay (DIY,
// software, done-for-you), counts the owner's time, or shows the extra costs (setup fees, annual terms, per-location
// pricing). Distinct from /guides/best-review-management-software-for-contractors, which answers "which tool": this page
// answers "what will I pay, and is it worth it". Safety brake is on (2026-12-05): this is the run's single new page.
//
// Vendor prices: read on each vendor's own pricing page on 2026-11-27 (same facts as guides11.mjs and
// alternatives-others.ts) and dated as such in the copy. Quote-based vendors are called quote-based, never guessed.
// The worked example uses stated assumptions the reader can swap; it is not a TableTurnerr result. Our only review
// results are the two case studies in OWNER-FACTS.md. TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-05";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const NICEJOB = (t = "NiceJob's pricing page") => A("https://get.nicejob.com/pricing", t);
const GATHERUP = (t = "GatherUp's pricing page") => A("https://gatherup.com/pricing/", t);
const GRADEUS = (t = "Grade.us's plans page") => A("https://www.grade.us/home/plans/", t);
const BIRDEYE = (t = "Birdeye") => A("https://www.birdeye.com/pricing/", t);
const PODIUM = (t = "Podium") => A("https://www.podium.com/pricing", t);
const BROADLY = (t = "Broadly's pricing page") => A("https://broadly.com/pricing", t);
const REPUTATION = (t = "Reputation's pricing page") => A("https://reputation.com/pricing/", t);
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const ST_REP = (t = "ServiceTitan's Reputation page") => A("https://www.servicetitan.com/features/pro/marketing/reputation", t);
const TWILIO_10DLC = (t = "A2P 10DLC registration") => A("https://www.twilio.com/docs/messaging/compliance/a2p-10dlc", t);

export const guidesCost1 = [
  {
    slug: "review-management-cost",
    path: "/guides/review-management-cost",
    title: "How Much Does Review Management Cost? Contractor Price Guide",
    description: "What contractors pay for review management: free DIY, $79 to $299/mo software, done-for-you services, hidden fees and a cost-per-review worked example.",
    h1: "How much does review management cost for a contractor?",
    lede: "Review management costs a contractor anywhere from $0 (texting your Google review link by hand) to about $95 to $299 a month for software with published prices, and more for quote-based platforms like Birdeye and Podium. The sticker price is only part of it: setup fees, annual contracts, per-location pricing and your own time can double what you really pay. Here's what each option costs, the extra fees to ask about, and how to work out what you pay per review.",
    eyebrow: "Review costs", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a fixed monthly price with the work done for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> DIY is free but costs you 1 to 3 hours a week. Review features inside job software are included or an add-on. Self-serve review tools published prices from about $95 to $124 a month (checked November 27, 2026). Broadly listed $299 a month on a 12-month agreement plus a $250 setup fee. Birdeye, Podium, pulseM and ServiceTitan's Reputation tool were quote-based. Done-for-you services charge a monthly fee and do the asking and replying for you. Compare by cost per review, not by monthly price.</p></div>

<h2>What does "review management" include?</h2>
<p>Review management means three jobs: <strong>asking</strong> every customer for a Google review after the work, <strong>replying</strong> to every review, and <strong>watching</strong> for new ones. What you pay depends on who does those three jobs: you, a piece of software you run, or a service that runs it for you.</p>

<h2>Review management prices by option (published prices, November 2026)</h2>
<table>
<thead><tr><th>Option</th><th>Published price</th><th>Contract and extras</th><th>Who does the work</th></tr></thead>
<tbody>
<tr><td>DIY: Google's free review link</td><td>$0</td><td>None</td><td>You, after every job</td></tr>
<tr><td>Housecall Pro (built in)</td><td>Review management on all plans; plans from $79/mo billed monthly, $59/mo billed annually, per ${HCP()}</td><td>You're paying for the job software anyway</td><td>Automatic asks; you reply</td></tr>
<tr><td>Jobber (add-on)</td><td>Reviews listed as an add-on with no price shown; Marketing Suite listed at $99/mo, per ${JOBBER()}</td><td>On top of your Jobber plan</td><td>Automatic asks; you reply</td></tr>
<tr><td>ServiceTitan Reputation</td><td>Quote-based, part of Marketing Pro (${ST_REP()})</td><td>On top of ServiceTitan</td><td>Automatic asks; your office replies</td></tr>
<tr><td>NiceJob</td><td>Starter $95/mo, Pro $135/mo, per ${NICEJOB()}</td><td>No contract, 14-day trial</td><td>You run it</td></tr>
<tr><td>GatherUp</td><td>$99/mo billed annually or $124/mo month to month for one location; $60 per location for several (annual), per ${GATHERUP()}</td><td>Annual saves $25/mo</td><td>You run it</td></tr>
<tr><td>Grade.us</td><td>From $99/mo for one location, per ${GRADEUS()}</td><td>Built for agencies</td><td>You or your agency</td></tr>
<tr><td>Reputation</td><td>From $80 per location per month, per ${REPUTATION()}</td><td>Aimed at multi-location brands</td><td>Your team</td></tr>
<tr><td>Broadly</td><td>$299/mo, per ${BROADLY()}</td><td>12-month agreement, $250 setup fee</td><td>AI front desk plus review asks and replies</td></tr>
<tr><td>${BIRDEYE()}, ${PODIUM()}, pulseM</td><td>Quote-based</td><td>Ask about term and setup in the demo</td><td>Your office runs it</td></tr>
<tr><td>Done-for-you review management</td><td>A fixed monthly fee</td><td>Varies: ask about contract length</td><td>The service asks, follows up and replies</td></tr>
</tbody>
</table>
<p>Prices were read on each vendor's own pricing page on November 27, 2026, and they change. Check the vendor's page before you buy. For which tool fits which shop, see our ${A("/guides/best-review-management-software-for-contractors", "comparison of 14 review tools")}.</p>

<div class="rmc-chart" role="img" aria-label="Published monthly starting prices for review management, checked November 27, 2026. DIY with Google's free link: $0. Housecall Pro plan with reviews included: $79 billed monthly. NiceJob Starter: $95. GatherUp one location billed annually: $99. GatherUp month to month: $124. Broadly: $299 a month on a 12-month agreement plus a $250 setup fee. Birdeye, Podium and pulseM are quote-based and not shown.">
<p class="rmc-title">Published monthly starting prices (checked Nov 27, 2026)</p>
<div class="rmc-row"><span>DIY, Google's free link</span><span class="rmc-bar" style="width:3.2rem">$0</span></div>
<div class="rmc-row"><span>Housecall Pro plan*</span><span class="rmc-bar rmc-alt" style="width:26%">$79</span></div>
<div class="rmc-row"><span>NiceJob Starter</span><span class="rmc-bar" style="width:32%">$95</span></div>
<div class="rmc-row"><span>GatherUp (annual)</span><span class="rmc-bar" style="width:33%">$99</span></div>
<div class="rmc-row"><span>GatherUp (monthly)</span><span class="rmc-bar" style="width:41%">$124</span></div>
<div class="rmc-row"><span>Broadly (12 months)</span><span class="rmc-bar" style="width:100%">$299 + $250 setup</span></div>
<p class="rmc-note">*The Housecall Pro price is the whole job software plan, with review management included. Birdeye, Podium and pulseM don't publish prices, so they aren't shown.</p>
</div>

<h2>The costs that aren't on the pricing page</h2>
<ul>
<li><strong>Setup fees.</strong> Broadly listed a $250 setup fee. Ask every vendor.</li>
<li><strong>Annual contracts.</strong> GatherUp's $99 price is billed annually; month to month is $124. Broadly's plan was a 12-month agreement. A year-long term on a tool nobody ends up running is the most expensive option of all.</li>
<li><strong>Per-location pricing.</strong> GatherUp, Grade.us and Reputation price per location. Two shops can mean twice the bill.</li>
<li><strong>Texting registration.</strong> Business texts sent from software in the US usually go through ${TWILIO_10DLC()}, a carrier rule for business texting. Some tools include it; some pass on a fee. Ask.</li>
<li><strong>Your time.</strong> Self-serve software still needs someone to check that requests went out, chase techs who didn't close jobs, and post replies. Plan on 30 to 60 minutes a week.</li>
</ul>

<h2>How to work out your cost per review</h2>
<p>Monthly price tells you little. What you're buying is reviews, so divide what you pay (money plus time) by the reviews you get. Here's a worked example. The numbers are assumptions, not results: swap in your own.</p>
<table>
<thead><tr><th></th><th>DIY</th><th>Self-serve tool</th></tr></thead>
<tbody>
<tr><td>Jobs closed a month</td><td>60</td><td>60</td></tr>
<tr><td>Requests actually sent</td><td>30 (half get forgotten in busy weeks)</td><td>60 (sent automatically)</td></tr>
<tr><td>Reviews, if 1 in 5 asked customers writes one</td><td>6</td><td>12</td></tr>
<tr><td>Software cost</td><td>$0</td><td>$99</td></tr>
<tr><td>Your time, at $75 an hour</td><td>8 hours = $600</td><td>3 hours = $225</td></tr>
<tr><td><strong>Cost per review</strong></td><td><strong>$100</strong></td><td><strong>about $27</strong></td></tr>
</tbody>
</table>
<p>The lesson isn't the exact numbers. It's that "free" stops being free once you count the hours and the requests that never go out. The cheapest option is whichever one sends a request after every single job.</p>
<p>How many reviews do you need in the first place? Our ${A("/tools/google-review-calculator", "Google review calculator")} works out the gap to the businesses above you on the map.</p>

<h2>Is review management worth paying for?</h2>
<p>Look at it as cost per job won, not cost per month. A review costs you the price of the tool divided by the reviews it brings in. Compare that with what one booked job is worth to you. For most trades, one extra job a month covers any option on the table above.</p>
<p>It's probably <strong>not</strong> worth paying if your job software already sends requests automatically and your review count keeps climbing. Turn that on properly first: our guides to ${A("/guides/jobber-google-reviews", "Jobber")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")} and ${A("/guides/servicetitan-review-requests", "ServiceTitan")} reviews show how.</p>
<p>It probably <strong>is</strong> worth paying if requests stop every busy season, replies sit for weeks, or you're the only person who could run a review tool and you're on jobs all day.</p>

<h2>What should never be in the price</h2>
<p>Some services sell reviews, or sell "review filtering" that only sends happy customers to Google. ${POLICY()} bans fake reviews, incentives and asking only happy customers (review gating), and the FTC has a rule against fake reviews too: see ${A("/guides/ftc-fake-review-rule-contractors", "what the FTC fake review rule means for contractors")}. If a quote mentions guaranteed 5-star reviews, a "rate us first" screen, or discounts for reviews, walk away. A ban or a removed batch of reviews costs more than any monthly fee.</p>

<h2>What TableTurnerr charges</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner. Our review management has a fixed price: it costs {{PRICE:reviews}}. It sends a Google review request after every job by text and email, writes a reply to every new review, sends a plain-English monthly report and comes with free custom NFC review cards. Month to month, no contract. Every request goes to your Google review page, to every customer the same way.</p>
<p>We connect to ${A("/integrations/jobber", "Jobber")} as an official integration, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to ServiceTitan, Workiz and others through Zapier or Make. No job software? We import your customer list.</p>
<p>Real results: Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers, and Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}. See ${A("/services/review-generation", "how our review service works")}, ${A("/pricing", "all our packages")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how your reviews compare with the shops near you.</p>
`,
    faq: [
      ["How much does review management cost?", "From $0 if you text your Google review link yourself, to about $95 to $124 a month for self-serve tools with published prices (NiceJob, GatherUp, checked November 2026), to $299 a month for Broadly on a 12-month agreement. Birdeye, Podium and pulseM are quote-based."],
      ["What hidden costs should I ask about?", "Setup fees, annual contracts, per-location pricing, texting registration fees, and the hours someone on your team has to spend running the tool each week."],
      ["Is review management software cheaper than a done-for-you service?", "On the monthly price, often yes. Once you count the time to run it and the requests that don't go out in busy weeks, the gap is smaller. Compare cost per review, not price per month."],
      ["Do I need review software if I use Jobber or Housecall Pro?", "Maybe not. Housecall Pro lists review management on all plans, and Jobber offers review requests as an add-on. Turn those on and set them to send by text when a job closes before paying for another tool."],
      ["Can I pay a company to get me Google reviews?", "You can pay a company to ask your real customers for reviews. You can't pay for fake reviews or offer customers anything in exchange for one. Google's policy and the FTC's fake-review rule ban both."],
      ["What does TableTurnerr's review management cost?", "It costs {{PRICE:reviews}}. It is month to month with no contract, and covers review requests after every job, replies to every review, a monthly report and free NFC review cards."],
    ],
  },
];
