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

// smith-ai-vs-ruby-answering-service (added 2026-12-05 afternoon, AEO run): "Smith.ai vs Ruby" is a classic answer-engine
// comparison. Page 1 is Smith.ai's own comparison page, G2, getvoip, dialzara and other generic SaaS blogs: none is written
// for a contractor, none models a contractor's month, a storm month or a long emergency call, and none says whether either
// one books into Jobber, Housecall Pro or ServiceTitan. Prices read on smith.ai/pricing, smith.ai/pricing/ai-receptionist
// and ruby.com/pricing on 2026-12-05 and dated in the copy. Ruby's page shows two price sets for the same minute tiers
// (e.g. $250 and $255 for 50 minutes) without saying which billing option each is: the copy says so. Smith.ai's AI Pro
// price levels ($150/75 calls, $270/150 calls) follow its per-call table ($2.00, $1.80). Worked months use stated
// assumptions, not results. TableTurnerr prices only via {{PRICE:<key>}} tokens. Safety brake on: the run's single new page.
const SMITH_HUMAN = (t = "Smith.ai's pricing page") => A("https://smith.ai/pricing", t);
const SMITH_AI = (t = "Smith.ai's AI Receptionist pricing page") => A("https://smith.ai/pricing/ai-receptionist", t);
const RUBY = (t = "Ruby's pricing page") => A("https://www.ruby.com/pricing/", t);

// podium-vs-birdeye-review-software (added 2026-12-06 early run): "Podium vs Birdeye" is a classic AI-answer comparison and
// we already get impressions for podium/birdeye alternatives (podium alternatives 317 impressions, "best birdeye
// alternatives for plumbing companies" @ 7.2). Page 1 (G2, Capterra, TrustRadius, SocialPilot, Signpost, Birdeye's own
// compare page, a dev.to post) is generic SaaS: none is written for a contractor, none says Podium now sells its own
// scheduling and dispatch to home services (which changes the question for a shop already on ServiceTitan, Jobber or
// Housecall Pro), and none lays out which job software each one actually connects to. Facts read 2026-12-06 on
// podium.com/pricing (no prices; "Add on AI Employee to any plan"), homeservices.podium.com (HVAC, plumbing, electrical,
// garage door; AI answering, scheduling and dispatch board, tech app, estimates, invoicing, payments, memberships,
// reviews), birdeye.com/pricing (Starter, Growth, Dominate, quote per location per month), birdeye.com/integration/
// housecallpro, Birdeye's ServiceTitan support article, Housecall Pro's Podium integration help article. The ServiceTitan-
// Podium shutdown is only reported by a competitor's article (Thrive, 2026-08-25) and the Birdeye contract terms only by
// SocialPilot: the copy attributes both and tells the reader to confirm. No vendor prices are guessed. Safety brake on:
// the run's single new page. Review offer by URL (slug contains "review").
const PODIUM_HS = (t = "Podium's home services page") => A("https://homeservices.podium.com/", t);
const BE_HCP = (t = "Birdeye's Housecall Pro integration page") => A("https://birdeye.com/integration/housecallpro/", t);
const BE_ST = (t = "Birdeye's ServiceTitan setup article") => A("https://support.birdeye.com/1205046-integrating-birdeye-with-servicetitan", t);
const BE_SOFT = (t = "Birdeye's list of business software integrations") => A("https://support.birdeye.com/en/articles/12653692-how-do-i-integrate-my-business-software-with-birdeye", t);
const HCP_PODIUM = (t = "Housecall Pro's Podium integration article") => A("https://help.housecallpro.com/en/articles/5455939-podium-integration-overview", t);
const THRIVE_ST = (t = "an August 25, 2026 article from Thrive, which sells a competing review tool") => A("https://thriveagency.com/news/servicetitan-podium-integration-ending-keep-your-online-reviews-flowing/", t);
const SOCIALPILOT = (t = "SocialPilot's Birdeye vs Podium comparison") => A("https://www.socialpilot.co/reviews/comparison/birdeye-vs-podium", t);
const FTC_RULE = (t = "the FTC's rule on fake reviews") => A("https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers", t);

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
<p>Weighing the two big quote-based names? Our ${A("/guides/podium-vs-birdeye-review-software", "Podium vs Birdeye comparison")} covers what each one sells, which job software each connects to, and the contract terms to check.</p>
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
  {
    slug: "smith-ai-vs-ruby-answering-service",
    path: "/guides/smith-ai-vs-ruby-answering-service",
    title: "Smith.ai vs Ruby for Contractors: Prices, Billing & Fit (2026)",
    description: "Smith.ai vs Ruby for home-service contractors: per-call vs per-minute billing, 2026 plan prices, a normal and a storm month worked out, and who each one suits.",
    h1: "Smith.ai vs Ruby: which answering service fits a contractor?",
    lede: "Smith.ai and Ruby are both US live answering services, but they bill differently: Smith.ai charges per call (live plans from $300 for 30 calls, AI plans from $50 for 25 calls), and Ruby charges per minute (from $250 for 50 minutes of live receptionist time), going by their pricing pages on December 5, 2026. For a contractor, that one difference decides most of the bill: per-call billing is kinder to long emergency calls, per-minute billing is kinder to lots of short ones. Here's how the two compare on price, booking, integrations and contracts, worked out for a normal month and a storm month.",
    eyebrow: "Answering service comparison", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want to hear an AI answer your calls first?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Ruby is the pick if your callers must reach a live person every time and your calls are short. Smith.ai is the pick if your calls run long (emergencies, insurance questions) or you want an AI-first plan with live people as backup. For about 60 calls a month, Smith.ai's live plan worked out to about $645 and Ruby's to about $720; Smith.ai's AI plan was $150. Neither pricing page names Jobber, Housecall Pro or ServiceTitan, so ask how calls get into your job software before you sign.</p></div>

<h2>What are Smith.ai and Ruby?</h2>
<p><strong>Smith.ai</strong> is a virtual receptionist company with three ways to answer: AI first, a hybrid, or live people first. It bills per call, and its live plans are "live-staffed 24/7", per ${SMITH_HUMAN()}. Its AI Receptionist answers first and can hand a caller to a live North America-based agent, per ${SMITH_AI()}.</p>
<p><strong>Ruby</strong> is a live virtual receptionist service. Every call is answered by a person, and it bills by the minute. ${RUBY()} lists 24/7 live answering, including nights, weekends and holidays, and says optional AI features (transcripts, sentiment analysis) come at no extra cost.</p>
<p>Both are general answering services. They serve law firms, clinics and agencies as well as contractors, so neither is set up for trade calls out of the box. You'll write the call script yourself.</p>

<h2>Smith.ai vs Ruby side by side (pricing pages, December 5, 2026)</h2>
<table>
<thead><tr><th></th><th>Smith.ai</th><th>Ruby</th></tr></thead>
<tbody>
<tr><td>Who answers</td><td>Live people, AI first, or a hybrid</td><td>Live people</td></tr>
<tr><td>How it bills</td><td>Per call, however long it lasts</td><td>Per minute of receptionist time</td></tr>
<tr><td>Live plans</td><td>$300 for 30 calls, $810 for 90, $2,100 for 300</td><td>$250 for 50 minutes, $395 for 100, $720 for 200, $1,725 for 500 (a second set on the page reads $255, $405, $740 and $1,770)</td></tr>
<tr><td>AI plans</td><td>$50 for 25 calls, $150 for 75, $270 for 150, $500 for 300 (about $1.67 to $2.00 a call)</td><td>No AI-only plan listed</td></tr>
<tr><td>Going over</td><td>Live: $11.50, $10.50 or $8.50 a call by plan. AI: $2.17 to $3.00 a call</td><td>Extra-minute rate not listed on the page</td></tr>
<tr><td>Setup fee</td><td>None listed</td><td>"No additional or hidden fees" for setup or onboarding</td></tr>
<tr><td>Booking appointments</td><td>Live: $1.50 a call add-on. AI: included</td><td>Scheduling listed as a feature</td></tr>
<tr><td>Spanish</td><td>Dedicated Spanish line, $1.00 a call add-on</td><td>Spanish and bilingual answering available</td></tr>
<tr><td>Spam calls</td><td>Live plans: says spam isn't charged</td><td>Not covered on the pricing page</td></tr>
<tr><td>Contract</td><td>Month to month. Live plans: 10% off for 12 months. AI: 30 days' notice to cancel</td><td>Not stated on the pricing page: ask</td></tr>
<tr><td>Guarantee</td><td>30-day money-back guarantee</td><td>Not stated on the pricing page</td></tr>
<tr><td>Integrations named</td><td>HubSpot, Salesforce, Clio and Zapier; first CRM free, $0.50 a call for each extra CRM</td><td>"5000+ integrations", none named on the pricing page</td></tr>
</tbody>
</table>
<p>Prices change. Check ${SMITH_HUMAN("Smith.ai's live plans")}, ${SMITH_AI("Smith.ai's AI plans")} and ${RUBY("Ruby's plans")} before you buy. Ruby's page shows two prices for each minute tier without saying which billing option each one is, so ask which applies to you.</p>

<h2>Per call vs per minute: why it matters on trade calls</h2>
<p>Trade calls aren't all the same length. A "can you come Tuesday?" call takes two minutes. A homeowner with water coming through the ceiling, or a roofing customer asking how the insurance claim works, can take ten. Here's what the same two calls cost on each billing model, using each company's mid-size live plan.</p>
<div class="svr-meter" role="img" aria-label="Two example calls priced two ways, from pricing pages read December 5, 2026. A 2-minute booking call costs about $9.00 on Smith.ai's 90-call live plan ($810 divided by 90 calls) and about $7.20 on Ruby's 200-minute plan ($720 divided by 200 minutes). A 9-minute emergency call still costs about $9.00 on Smith.ai, but about $32.40 on Ruby.">
<p class="svr-title">Same calls, two billing meters</p>
<div class="svr-grid">
<div class="svr-call"><p class="svr-label">2-minute booking call</p>
<div class="svr-line"><span>Smith.ai (per call)</span><b class="svr-tag">$9.00</b></div>
<div class="svr-line"><span>Ruby (per minute)</span><b class="svr-tag svr-low">$7.20</b></div></div>
<div class="svr-call"><p class="svr-label">9-minute emergency call</p>
<div class="svr-line"><span>Smith.ai (per call)</span><b class="svr-tag svr-low">$9.00</b></div>
<div class="svr-line"><span>Ruby (per minute)</span><b class="svr-tag svr-high">$32.40</b></div></div>
</div>
<p class="svr-note">Effective rates: Smith.ai $810 ÷ 90 calls = $9.00 a call. Ruby $720 ÷ 200 minutes = $3.60 a minute. Green = cheaper for that call.</p>
</div>
<p>The rule of thumb: if most of your calls are quick booking calls, per-minute billing wins. If your calls are emergencies, estimates explained over the phone, or worried homeowners, per-call billing wins. Look at a month of call lengths in your phone bill before you choose.</p>

<h2>What a contractor's month costs on each (worked out)</h2>
<p>These months use assumptions, not results: swap in your own numbers.</p>
<table>
<thead><tr><th></th><th>Normal month: 60 calls, about 200 minutes</th><th>Storm or peak month: 150 calls, about 600 minutes</th></tr></thead>
<tbody>
<tr><td>Smith.ai live</td><td>$645 ($300 plan + 30 extra calls at $11.50), or $735 if every call books a job ($1.50 each)</td><td>$1,440 ($810 plan + 60 extra calls at $10.50), plus $225 if every call books</td></tr>
<tr><td>Ruby live</td><td>$720 (200-minute plan)</td><td>Over $1,725 (500-minute plan, plus 100 minutes at a rate the page doesn't list)</td></tr>
<tr><td>Smith.ai AI</td><td>$150 (75-call level, booking included)</td><td>$270 (150-call level)</td></tr>
</tbody>
</table>
<p>Two things stand out. First, the storm month is where the bill jumps, and it's also the month you can least afford to miss a call. Ask each company what happens when you blow past your plan. Second, AI answering costs a fraction of live answering at both volumes. Whether that's right for you depends on your callers, which is the next question.</p>

<h2>Which one fits which contractor?</h2>
<table>
<thead><tr><th>Your situation</th><th>Better fit</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Older customers who hang up on anything that sounds automated</td><td>Ruby, or Smith.ai live</td><td>A person on every call</td></tr>
<tr><td>Long calls: emergencies, insurance, detailed estimates</td><td>Smith.ai</td><td>A 10-minute call costs the same as a 1-minute call</td></tr>
<tr><td>Many short calls: "when can you come?", "are you open?"</td><td>Ruby</td><td>You only pay for the minutes used</td></tr>
<tr><td>Lots of spam and robocalls</td><td>Smith.ai</td><td>Says spam isn't charged</td></tr>
<tr><td>Tight budget, want 24/7 coverage</td><td>An AI plan (Smith.ai's, or another AI receptionist)</td><td>Roughly $2 a call instead of $9 to $11</td></tr>
<tr><td>Spanish-speaking customers</td><td>Either</td><td>Both offer Spanish; Smith.ai charges $1.00 a call for a dedicated Spanish line</td></tr>
</tbody>
</table>

<h2>The question neither pricing page answers: does it book into my job software?</h2>
<p>This matters more than the price. A message in your inbox at 9pm isn't a booked job. Neither pricing page names Jobber, Housecall Pro or ServiceTitan. Smith.ai sends call details to your CRM or Zapier and names HubSpot, Salesforce and Clio. Ruby says it has more than 5,000 integrations but doesn't list them on the pricing page. Ask both, in the demo:</p>
<ol>
<li>Can you create the customer and the job (or request) in my software, or only send me an email?</li>
<li>Can you book straight onto my calendar, and does that cost extra per call?</li>
<li>How do you reach my on-call tech for a real emergency at 2am? How many transfer numbers are included?</li>
<li>What counts as a billable call or minute? Are wrong numbers, spam and hang-ups charged?</li>
<li>What's the rate once I go over my plan in a storm week?</li>
<li>Is there a contract, and how much notice do I give to cancel?</li>
<li>Can I hear recordings of real calls you've taken for another contractor?</li>
</ol>
<p>For a wider look at what answering costs across services, see our ${A("/guides/answering-service-cost", "answering service cost guide")}, and for live vs AI, read ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}.</p>

<h2>A third option: AI answering built around your jobs</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. We're not a general answering service, and we won't pretend a live receptionist is never the right call: if your customers need a person on every call, Ruby or Smith.ai's live plans are built for that.</p>
<p>What we offer is AI answering made for contractors. It answers 24/7, takes several calls at once, and picks up when you're already on another call. On its own it costs {{PRICE:ai}}. For the normal month above, about 200 minutes, that's {{PRICE:aiAt200}}; for the 600-minute storm month, {{PRICE:aiAt600}}. For customers who'd rather not talk to an AI, we can set up a texting AI instead: when a call is missed, it texts the caller back, holds the conversation and tries to book a time.</p>
<p>It connects to ${A("/integrations/jobber", "Jobber")} as an official integration, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to ServiceTitan, Workiz and others through Zapier or Make. Hear it answer on our demo line, (270) 207-9006, or call (332) 333-1008 and talk to an owner. See ${A("/services/ai-answering-service", "how our AI answering works")} or ${A("/pricing", "all our packages")}.</p>
`,
    faq: [
      ["What is the main difference between Smith.ai and Ruby?", "How they bill. Smith.ai charges per call, whatever the length. Ruby charges per minute of receptionist time. Smith.ai also sells AI-first plans; Ruby's plans are live receptionists."],
      ["Is Smith.ai or Ruby cheaper for a contractor?", "It depends on call length. On December 5, 2026 pricing, about 60 calls and 200 minutes a month came to about $645 on Smith.ai's live plan and $720 on Ruby. Long emergency calls favor Smith.ai; lots of short calls favor Ruby. Smith.ai's AI plan for 75 calls was $150."],
      ["Does Ruby or Smith.ai work with Jobber or Housecall Pro?", "Neither pricing page names Jobber, Housecall Pro or ServiceTitan. Smith.ai sends call details to a CRM or Zapier; Ruby says it has more than 5,000 integrations. Ask each one to show you a call landing in your software before you sign."],
      ["Do Smith.ai and Ruby answer 24/7?", "Yes. Smith.ai lists 24/7 live staffing and 24/7 AI call handling. Ruby lists 24/7 live answering, including nights, weekends and holidays."],
      ["Do Smith.ai or Ruby have contracts?", "Smith.ai says its plans are month to month, with 10% off live plans for 12 months and 30 days' notice to cancel the AI plan. Ruby's pricing page doesn't state its terms, so ask."],
      ["What does TableTurnerr's AI answering cost?", "On its own it costs {{PRICE:ai}}. It answers 24/7, takes several calls at once and connects to Jobber officially. Hear it on the demo line, (270) 207-9006."],
    ],
  },
  {
    slug: "podium-vs-birdeye-review-software",
    path: "/guides/podium-vs-birdeye-review-software",
    title: "Podium vs Birdeye for Contractors: Reviews, Software Fit (2026)",
    description: "Podium vs Birdeye for home-service contractors: what each one really sells, which job software each connects to, contract traps, and cheaper options.",
    h1: "Podium vs Birdeye: which review platform fits a contractor?",
    lede: "Podium and Birdeye both send review requests by text and reply to reviews, but they sell different things. Birdeye is a reputation and listings platform priced per location; Podium now sells home-service companies a full system with AI call answering, its own scheduling and dispatch board, payments and reviews. Neither shows a price on its pricing page (checked December 6, 2026), so you'll get a quote either way. For a contractor, the real question is what you already run your jobs on, and which one connects to it.",
    eyebrow: "Review software comparison", readMinutes: 10, article: { date: "2026-12-06" },
    ctaTitle: "Want Google reviews coming in without a big platform?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pick <strong>Birdeye</strong> if you have several locations, care about listings and reviews on many sites, and want the review tool to plug into ServiceTitan or Housecall Pro. Look at <strong>Podium</strong> if you want one vendor for calls, texting, payments and reviews, and you're open to its own scheduling and dispatch. If you already run Jobber, Housecall Pro or ServiceTitan and only need more Google reviews, you may not need either: start with the review feature in your job software or a cheaper review tool, and compare by cost per review.</p></div>

<h2>What do Podium and Birdeye actually sell?</h2>
<p><strong>Birdeye</strong> sells a reputation platform. Its ${BIRDEYE("pricing page")} lists three plans, Starter, Growth and Dominate, each priced "per location per month" by quote. All three include reviews, listings, messaging, a website chatbot and what Birdeye calls AI Search; Dominate adds social posting. Marketing automation, referrals, surveys, mass texting, payments and more are add-ons.</p>
<p><strong>Podium</strong> started as a review and texting tool and has grown well past that. Its ${PODIUM("pricing page")} shows no plans or prices and says you can "add on AI Employee to any plan". ${PODIUM_HS()} pitches HVAC, plumbing, electrical and garage door companies an "AI operating system": AI that answers calls and books them onto a dispatch board, a scheduling and dispatch board, a technician app, estimates, invoices, payments, membership renewals, campaigns and reviews.</p>
<p>So this isn't two review tools side by side. One is a review and listings platform you add to the software you have. The other increasingly wants to <em>be</em> the software you have.</p>

<h2>Podium vs Birdeye side by side (vendor pages, December 6, 2026)</h2>
<table>
<thead><tr><th></th><th>Podium</th><th>Birdeye</th></tr></thead>
<tbody>
<tr><td>Main job</td><td>Calls, texting, payments and reviews in one inbox; now scheduling and dispatch for home services</td><td>Reviews, listings and messaging across locations</td></tr>
<tr><td>Prices on the pricing page</td><td>None: "talk to our sales team"</td><td>None shown: quote per location per month</td></tr>
<tr><td>Plans</td><td>Not named on the page; AI Employee is an add-on to any plan</td><td>Starter, Growth, Dominate</td></tr>
<tr><td>Review requests</td><td>By text</td><td>By text and email</td></tr>
<tr><td>AI answering phone calls</td><td>Yes, pitched to home services (AI Employee)</td><td>Website chatbot listed; phone answering not listed on the pricing page</td></tr>
<tr><td>Its own scheduling and dispatch</td><td>Yes, on its home services page</td><td>No</td></tr>
<tr><td>Listings management</td><td>Not a headline feature</td><td>In every plan</td></tr>
<tr><td>Review sites watched</td><td>Not stated on the pricing page</td><td>Says it pulls reviews from 150+ sites</td></tr>
<tr><td>Payments</td><td>Included in its feature list (text-to-pay, tap-to-pay)</td><td>Add-on</td></tr>
<tr><td>Texting fees</td><td>Its pricing FAQ mentions a base 10DLC fee: ask what it covers</td><td>Mass texting is an add-on</td></tr>
</tbody>
</table>
<p>Both pages change often and neither publishes numbers, so treat this as a checklist for the demo, not a price sheet.</p>

<div class="pvb-map" role="img" aria-label="What each platform covers, from vendor pages read December 6, 2026. Both: review requests by text, review replies, two-way texting and website chat. Birdeye only: listings on many directories, reviews pulled from 150 plus sites, pricing per location, surveys and referrals as add-ons. Podium only: AI answering phone calls, its own scheduling and dispatch board, technician app, estimates and invoices, payments, membership renewals. Neither: answering every customer the way you would, or deciding who gets asked for a review.">
<p class="pvb-title">Where they overlap, and where they don't</p>
<div class="pvb-cols">
<div class="pvb-col pvb-be"><p class="pvb-head">Birdeye only</p><ul><li>Listings on many directories</li><li>Reviews pulled from 150+ sites</li><li>Priced per location</li><li>Surveys and referrals (add-ons)</li></ul></div>
<div class="pvb-col pvb-both"><p class="pvb-head">Both</p><ul><li>Review requests by text</li><li>Review replies and alerts</li><li>Two-way texting inbox</li><li>Website chat</li></ul></div>
<div class="pvb-col pvb-po"><p class="pvb-head">Podium only</p><ul><li>AI answering phone calls</li><li>Own scheduling and dispatch board</li><li>Technician app, estimates, invoices</li><li>Payments and membership renewals</li></ul></div>
</div>
<p class="pvb-note">If your job software already does what's in the "Podium only" column, you'd be paying for it twice.</p>
</div>

<h2>Which job software does each one connect to?</h2>
<p>This decides more than any feature list. A review request only goes out by itself if the platform knows the job is done, and it only knows that if it's connected to the software your techs close jobs in.</p>
<table>
<thead><tr><th>Your job software</th><th>Birdeye</th><th>Podium</th></tr></thead>
<tbody>
<tr><td>ServiceTitan</td><td>Yes: ${BE_ST()} covers the setup, and it syncs appointments both ways</td><td>Unclear. Podium had a ServiceTitan connection, but ${THRIVE_ST()} says ServiceTitan is ending it. We couldn't confirm that from ServiceTitan or Podium, so ask both</td></tr>
<tr><td>Housecall Pro</td><td>Yes: ${BE_HCP()} says it sends review and survey requests after a completed job</td><td>Yes: ${HCP_PODIUM()} says it syncs customers and sends messages based on the job flow</td></tr>
<tr><td>Jobber</td><td>Listed in ${BE_SOFT()}</td><td>We found no Jobber connector named on Podium's pages; Podium says it hooks up to 200+ integrations, so ask whether Jobber is native or through Zapier</td></tr>
<tr><td>Workiz, FieldEdge, others</td><td>Ask, or connect through Zapier</td><td>Ask, or connect through Zapier</td></tr>
</tbody>
</table>
<p>There's a pattern worth noticing. Now that Podium sells its own scheduling and dispatch to home-service companies, it competes with ServiceTitan, Jobber and Housecall Pro. If you plan to keep your job software for years, ask Podium in writing how the connection to it works today and what happens if it changes.</p>

<h2>Contracts, renewals and the real cost</h2>
<p>Neither company publishes prices, so you can't compare sticker prices. Compare the terms instead:</p>
<ul>
<li><strong>Term and renewal.</strong> ${SOCIALPILOT()} says Birdeye's terms auto-renew unless you give written notice 90 days before the end, and that renewals add 8%. That's a third party's reading: ask for the actual contract and find the renewal and notice clauses before you sign. Ask Podium the same questions.</li>
<li><strong>Per location.</strong> Birdeye prices per location. A two-shop HVAC company pays for two.</li>
<li><strong>Texting fees.</strong> US business texting has to be registered (10DLC). Ask whether registration and message fees are in the price.</li>
<li><strong>Add-ons.</strong> On Birdeye, payments, surveys, referrals and mass texting are add-ons. On Podium, the AI Employee is an add-on. Price the bundle you'd actually use.</li>
<li><strong>Your time.</strong> Someone has to reply to reviews and keep the connection to your job software working.</li>
</ul>
<p>Then work out cost per review: the monthly price divided by the extra Google reviews it brings in. Our ${A("/guides/review-management-cost", "review management cost guide")} walks through that maths and lists the tools that do publish prices.</p>

<h2>Which one fits which contractor?</h2>
<table>
<thead><tr><th>Your situation</th><th>Better fit</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Several locations, you care about listings everywhere</td><td>Birdeye</td><td>Listings and reviews per location are its core</td></tr>
<tr><td>On ServiceTitan and staying there</td><td>Birdeye (check Podium's status)</td><td>Birdeye documents the ServiceTitan setup; the Podium connection is reported as ending</td></tr>
<tr><td>On Housecall Pro</td><td>Either; or HCP's own review feature</td><td>Both connect; Housecall Pro includes review requests on its plans</td></tr>
<tr><td>No job software yet, want one vendor for calls, texts, payments and scheduling</td><td>Podium</td><td>It now sells that whole bundle to home services</td></tr>
<tr><td>Small shop, 1 to 5 trucks, only need more Google reviews</td><td>Probably neither</td><td>A simpler tool or a done-for-you service usually costs less per review</td></tr>
<tr><td>Want AI to answer missed calls</td><td>Podium, or a separate AI receptionist</td><td>Birdeye's pricing page lists a website chatbot, not phone answering</td></tr>
</tbody>
</table>

<h2>Eight questions to ask in both demos</h2>
<ol>
<li>What exactly does my price include, per location, per month, and for how long?</li>
<li>Is it a 12-month term? How much notice do I give to cancel, and does it auto-renew at a higher price?</li>
<li>Show me a review request going out by itself when a job closes in my software. Native connection or Zapier?</li>
<li>Are 10DLC registration and texting fees in the price?</li>
<li>Where does the review link send the customer? (It should be your Google review page.)</li>
<li>Does the platform screen unhappy customers before they reach Google? (If yes, don't turn that on. See below.)</li>
<li>Who writes the review replies: you, the software, or a person?</li>
<li>If I leave, can I export my contacts, reviews and message history?</li>
</ol>

<h2>The rules both have to follow (and so do you)</h2>
<p>Whatever you buy, ask every customer the same way. Sending only happy customers to Google ("review gating") breaks ${POLICY()}, and ${FTC_RULE()} bans fake reviews, buying reviews and suppressing negative ones. Some platforms can route customers to a private feedback form first. Leave that switched off for Google requests: a few honest 4-star reviews do far less harm than a removed profile.</p>

<h2>Cheaper ways to get the same Google reviews</h2>
<ul>
<li><strong>The review feature in your job software.</strong> Jobber and Housecall Pro both offer automatic review requests (see ${JOBBER()} and ${HCP()} for which plans).</li>
<li><strong>A self-serve review tool with published prices.</strong> ${NICEJOB("NiceJob")} and ${GATHERUP("GatherUp")} published prices around $95 to $124 a month when we checked on November 27, 2026.</li>
<li><strong>Do it by hand.</strong> Text your Google review link after every job. Free, but it only works if someone does it every day. Our ${A("/tools/google-review-link-generator", "review link generator")} makes the link.</li>
</ul>
<p>For a wider list, see ${A("/alternatives/podium-alternative", "Podium alternatives")}, ${A("/alternatives/birdeye-alternative", "Birdeye alternatives")} and ${A("/guides/best-review-management-software-for-contractors", "the best review management software for contractors")}.</p>

<h2>Where TableTurnerr fits</h2>
<p>We're a small, owner-run marketing company for home-service businesses, not a software vendor, so we won't tell you Podium or Birdeye is wrong for everyone. If you run several locations and want listings managed everywhere, Birdeye is built for that.</p>
<p>What we do is narrower and done for you: we ask your past and new customers for an honest Google review by text, in your name, every request goes to your Google review page only, and nobody gets screened out. It costs {{PRICE:reviews}}, month to month with no contract. It connects to ${A("/integrations/jobber", "Jobber")} as an official integration, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to ServiceTitan, Workiz and others through Zapier or Make. No software? We import your customer list.</p>
<p>Two real results: ${A("/results/presidential-roofing", "Presidential Roofing went from 27 to 43 Google reviews in 20 days")}, and ${A("/results/cooling-comfort-google-reviews", "Cooling Comfort got 30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Call (332) 333-1008 to talk to an owner, or see ${A("/services/review-generation", "how our review service works")}.</p>
`,
    faq: [
      ["What is the difference between Podium and Birdeye?", "Birdeye is a reputation and listings platform priced per location, with reviews, listings, messaging and a chatbot in every plan. Podium combines calls, texting, payments and reviews, and now sells home-service companies its own AI call answering, scheduling and dispatch. Both send review requests by text."],
      ["Is Podium or Birdeye cheaper?", "Neither publishes prices. Both pricing pages ask you to talk to sales (checked December 6, 2026). Birdeye prices per location per month. Compare the full quote, the contract term, renewal terms and add-ons, then work out cost per extra Google review."],
      ["Does Birdeye or Podium work with ServiceTitan?", "Birdeye documents a ServiceTitan integration that syncs appointments. Podium had one, but an August 2026 article from a competing vendor says ServiceTitan is ending it. Confirm with both companies before you sign."],
      ["Does Podium or Birdeye integrate with Jobber or Housecall Pro?", "Both connect to Housecall Pro. Birdeye lists Jobber among its integrations. We found no Jobber connector named on Podium's pages, so ask whether it's native or through Zapier."],
      ["Do Podium and Birdeye have contracts?", "Neither pricing page states terms. SocialPilot's comparison says Birdeye's terms auto-renew unless you give 90 days' written notice and that renewals add 8%. Ask both for the contract and read the renewal clause."],
      ["Do I need Podium or Birdeye to get more Google reviews?", "Not always. A small contractor can get the same Google reviews from the review feature in Jobber or Housecall Pro, a cheaper review tool, or a done-for-you service. What matters is asking every customer, every time."],
      ["What does TableTurnerr's review service cost?", "It costs {{PRICE:reviews}}, month to month. Every request goes to your Google review page only, and we never screen customers out."],
    ],
  },
];
