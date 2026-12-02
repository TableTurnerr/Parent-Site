// "<trade> marketing ideas" guides, family 5, batch Tr17 (added 2026-12-01 from Google Search Console; the owner asked for
// first-principles pages customized per trade). Each page ranks marketing channels by cost per BOOKED job for one trade,
// with a channel table (rough cost, speed, the math with stated assumptions, best for) and a 30/60/90-day plan.
// Different from /guides/handyman-marketing-ideas (a general idea list for handymen) and from the GBP, review and
// answering-cost siblings, which each go deep on one channel.
//
// Queries targeted and intent:
// 1. landscaping-marketing-ideas: "landscaping marketing ideas", "lawn care marketing", "lawn care marketing ideas".
//    Intent: a lawn care or landscaping owner (1 to 5 crews) wants to know which marketing fills routes and projects for
//    the least money, with the spring rush, route density and recurring-season value in mind.
// 2. painting-contractor-marketing-ideas: "painting contractor marketing ideas", "marketing ideas for painters".
//    Intent: a residential painting contractor wants more booked jobs, where every lead costs an estimate visit.
// 3. cleaning-business-marketing-ideas: "cleaning business marketing ideas", "house cleaning marketing ideas".
//    Intent: a residential cleaning company owner wants recurring clients, not one-off price shoppers.
//
// Sources read 2026-12-01:
// - Google Local Services Ads "Getting started" page (support.google.com/localservices/answer/6224841): the eligible list
//   includes "Landscaping services", "Lawn care services", "Painter" and "House cleaning services" (availability varies
//   by area).
// - 99 Calls' Q1 2026 LSA cost-per-lead report (published May 7, 2026, updated Nov 29, 2026; 3,367 leads, $176,892 spend):
//   landscaping $25.20, painting $30.46, commercial cleaning $34.01; no figure for house cleaning.
// - LocaliQ home services search ad benchmarks (updated July 15, 2026; medians, April 2024 to March 2025): landscaping
//   $8.76 CPC, 6.42% CVR, $117.92 CPL; paint & painting $13.74, 10.80%, $138.38; cleaning/maid $8.50, 17.65%, $46.99.
// - LawnStarter lawn mowing price page (updated Dec 1, 2026): $58 average per visit, $44 to $71 typical.
// - Housecall Pro 2026 painting price guide (updated November 2026): room $400 to $1,200; whole interior $3,000 to
//   $8,000 for 1,500 to 2,000 sq ft; exterior $2,500 to $10,000+.
// - Housecall Pro house cleaning prices (updated Oct 27, 2026): standard clean $140 to $220; move-in/move-out $220 to $400.
// - USPS Every Door Direct Mail page: retail flats $0.26 per piece postage, 200 to 5,000 pieces per day per ZIP Code.
// - USPS release (2010) that mailboxes are for postage-paid mail only.
// - Angi help center: each request matched with no more than five pros; lead fees vary by task, location and demand.
// - Nextdoor business page: free Business Page and recommendations.
// - EPA RRP page (pre-1978 homes; paid work that disturbs paint needs a certified firm); EPA applicator certification page
//   (states certify; many require all commercial applicators to be certified).
// - Sherwin-Williams exterior application FAQ (50 F normal latex recommendation; named lines to about 35 F).
// - Google: Business Profile guidelines (3038177), local ranking (7091), prohibited and restricted content (7400114).
// Left out (could not verify): Thumbtack's lead prices (its help pages did not load), any printing price for door hangers
// or yard signs (written as "say ..." assumptions), an LSA cost per lead for house cleaning, any response rate for mail,
// any industry retention or churn rate. All close rates, response rates, margins, season lengths and review rates are
// labeled assumptions for the owner to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources (read 2026-12-01)
const LSA = (t = "Google's Local Services Ads list") => A("https://support.google.com/localservices/answer/6224841", t);
const NINETY9 = (t = "99 Calls' Q1 2026 Local Services Ads report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const LOCALIQ = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const LAWNSTARTER = (t = "LawnStarter's lawn mowing price page") => A("https://lawnstarter.com/blog/cost/lawn-mowing-price", t);
const HCP_PAINT = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const HCP_CLEAN = (t = "Housecall Pro's house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const EDDM = (t = "USPS Every Door Direct Mail") => A("https://www.usps.com/business/every-door-direct-mail.htm", t);
const USPS_BOX = (t = "USPS says") => A("https://about.usps.com/news/state-releases/tx/2010/tx_2010_0909.htm", t);
const ANGI = (t = "Angi's help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const NEXTDOOR = (t = "free Business Page") => A("https://business.nextdoor.com/en-us/small-business", t);
const EPA_RRP = (t = "EPA's lead-safe (RRP) rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);
const EPA_APP = (t = "EPA notes") => A("https://www.epa.gov/pesticide-worker-safety/how-get-certified-pesticide-applicator", t);
const SW_TEMP = (t = "Sherwin-Williams") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);
const POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);

export const guidesTr17 = [
  // ------------------------------------------------------------------ LANDSCAPING / LAWN CARE
  {
    slug: "landscaping-marketing-ideas",
    path: "/guides/landscaping-marketing-ideas",
    title: "Landscaping Marketing Ideas Ranked by Cost per Booked Job",
    description: "Landscaping and lawn care marketing ideas ranked by cost per booked job: route-dense door hangers, reviews, spring calls, LSA, ads and a 90-day plan.",
    h1: "Landscaping marketing ideas, ranked by what each booked customer costs you",
    lede: "The landscaping marketing ideas that cost least per booked customer are the ones aimed at streets you already mow: door hangers next to current stops, referrals from those customers, and a Google profile with steady reviews. Answering every call in the spring rush comes next, then Local Services Ads. Google search ads, broad mailers and lead sites cost the most per signed customer, so add them last.",
    eyebrow: "Landscaping marketing",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want your spring calls answered and your routes filled?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a weekly mowing customer is worth a whole season, not one cut, and a customer on a street you already serve is worth more than one across town. So rank lawn care marketing by cost per <em>signed, route-friendly</em> customer. Cheapest first: neighbors of current stops, referrals, Google reviews, and picking up every spring call. Paid ads come after those are working.</p></div>

<h2>What is one new lawn care customer worth?</h2>
<p>Start here, because every idea below gets judged against it. ${LAWNSTARTER()} puts the national average at $58 a mowing visit, with most homeowners paying $44 to $71 (updated December 1, 2026). Your price may be very different, so swap in your own.</p>
<table>
<thead><tr><th>Assumption (replace with yours)</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Price per weekly visit</td><td>$58</td></tr>
<tr><td>Visits per season</td><td>30 (shorter up north, longer in the South)</td></tr>
<tr><td>Mowing revenue per season</td><td>30 × $58 = $1,740</td></tr>
<tr><td>Seasons the average customer stays</td><td>3</td></tr>
<tr><td>Lifetime mowing revenue</td><td>$5,220, before aeration, cleanups or a patio job</td></tr>
</tbody>
</table>
<p>Now the part most owners skip: where the customer lives. Say your crew costs you $60 an hour all-in. A new stop that adds 15 minutes of driving each way costs $30 a visit, or $900 over a 30-visit season. That eats half the season's revenue. A new stop two doors from a current one costs almost nothing to reach. That's why the cheapest lawn care marketing is local to the street, not the city.</p>

<h2>Which landscaping marketing ideas cost least per booked job?</h2>
<p>Here's the ranking, with the math shown. Every close rate and response rate is an assumption: track your own for one season and redo the table. The ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} does the arithmetic for you.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked customer (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Door hangers on streets you already mow</td><td>Printing (say 20 cents each) plus crew minutes</td><td>Days</td><td>500 hangers = $100. If 1 in 200 signs up, that's 2.5 customers, about $40 each, and all on your route</td><td>Route density</td></tr>
<tr><td>Referrals from current customers</td><td>A credit, say $25 off a visit</td><td>Weeks</td><td>$25 per signed customer, often a neighbor</td><td>Filling streets</td></tr>
<tr><td>Google Business Profile and reviews</td><td>Free, about 2 hours a week</td><td>Weeks to months</td><td>Your time only</td><td>Every "lawn care near me" search</td></tr>
<tr><td>Answering every call and text in spring</td><td>Your time, a text-back tool or an answering service</td><td>Same day</td><td>Saves customers you already paid to attract (see the next section)</td><td>March to May</td></tr>
<tr><td>Texting past and current customers</td><td>Texting tool or your phone</td><td>Days</td><td>150 customers, 8% book aeration or a fall cleanup = 12 jobs for a few dollars each</td><td>Add-on revenue</td></tr>
<tr><td>Local Services Ads</td><td>Pay per lead</td><td>Days once approved</td><td>$25.20 a lead (landscaping, ${NINETY9()}). If 1 in 3 books: about $76</td><td>Steady calls with a "Google" badge</td></tr>
<tr><td>Postcards by mail</td><td>$0.26 postage each via ${EDDM()}, plus printing (say 15 cents)</td><td>2 to 3 weeks</td><td>1,000 cards = $410. If 3 sign up: about $137 each</td><td>Whole neighborhoods you want to own</td></tr>
<tr><td>Google search ads</td><td>Pay per click plus management</td><td>Days</td><td>$117.92 median per lead for landscaping (${LOCALIQ()}, April 2024 to March 2025). If 1 in 3 books: about $354, before management fees</td><td>Design-build and hardscape projects</td></tr>
<tr><td>Angi or other shared lead sites</td><td>Pay per lead</td><td>Days</td><td>Say $30 a lead and 1 in 5 books: $150, and you compete on price</td><td>A brand-new company with no reviews</td></tr>
</tbody>
</table>
<p>Two things the table hides. Search ads and Local Services Ads bring customers from anywhere in your area, so some land off-route and cost you drive time every week. And project work changes the math: a $15,000 paver patio can absorb a $354 lead cost easily. A $58 mow can't. Many lawn companies run ads only for projects and grow mowing routes by street.</p>

<h2>What does a missed call cost in the spring rush?</h2>
<p>Lawn care demand comes in a wave. When the grass starts growing, people search "lawn mowing service near me" and call the first two or three companies on the map. The one that answers usually gets the season. Say you miss 8 new-customer calls a week for four weeks in April, and 1 in 3 would have signed up for weekly mowing. That's 32 calls and about 11 customers (32 ÷ 3), or roughly $18,500 of season revenue using the $1,740 figure above. Put your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>
<p>You don't need a receptionist to fix this. A text that goes out the second you miss a call ("Sorry, we're on a mower. Want a quote? Send your address") saves a lot of them. An answering service works too: ${A("/guides/landscaping-answering-service-cost", "what an answering service costs for landscapers")} walks through the per-minute math for spring call volumes.</p>

<h2>How do reviews help lawn care marketing, and how many do you need?</h2>
<p>${RANK("Google says")} local results depend on relevance, distance and prominence, and reviews feed prominence. They also decide who gets the call once someone is looking at three profiles. The math is simple:</p>
<ul>
<li><strong>Reviews to pass the top map competitor</strong> = their count - yours + 1. They have 94, you have 31: you need 64.</li>
<li><strong>Five-star reviews to lift your rating</strong>: at 31 reviews averaging 4.4, you need 31 more five-star reviews to reach 4.7, because (4.4 × 31 + 5 × 31) / 62 = 4.7.</li>
<li><strong>Months to get there</strong> = gap ÷ (new asks per month × share who leave one). Ask your 120 current weekly customers once and say 25% leave a review: that's 30. Then 25 new customers and cleanups a month at 30% adds about 7.5 a month, so the other 34 take about 4.5 months.</li>
</ul>
<p>The ${A("/tools/google-review-calculator", "Google review calculator")} runs this with your numbers. Lawn care has a timing quirk: don't ask after the first cut, when the customer hasn't seen consistency yet. Ask after the third visit, or right after a spring or fall cleanup, when the yard looks most different. Reviews that mention the crew showing up on the same day every week sell recurring service better than "great job." Never pay for reviews or offer a discount for them: that breaks ${POLICY()}. The full timing and scripts are in ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "how to get Google reviews for landscapers")}, and handling bad ones is in ${A("/guides/landscaping-reputation-management", "landscaping reputation management")}.</p>

<h2>Is your Google profile set up for how people search for lawn care?</h2>
<p>People search the task: "lawn mowing service," "yard cleanup," "aeration and overseeding," "mulch installation," "sod installation," "paver patio contractor," "snow removal." Your profile's services list should name each one you do. Add photos that prove the work: striped lawns, the before-and-after of an overgrown yard, edged beds, finished patios. Most lawn companies run from home, so hide the address and set a service area, as ${GUIDE()} require for businesses that serve customers at their location. Don't stuff "Best Lawn Care Austin" into your business name: it's against the rules and risks suspension. The step-by-step checklist lives in ${A("/guides/google-business-profile-for-landscapers", "Google Business Profile for landscapers")}. This page is about where to spend money. Ranking tactics are in ${A("/guides/how-to-rank-higher-on-google-maps-for-landscapers", "how to rank higher on Google Maps for landscapers")}.</p>
<p>If you apply weed control or fertilizer with pesticides, put your applicator license on the profile and website. ${EPA_APP()} that states certify applicators and that many states require it of all commercial applicators. Customers and HOA boards ask.</p>

<h2>What about HOAs, property managers and commercial accounts?</h2>
<p>These buyers don't search "lawn care near me" at 9 pm. They send bid requests and renew contracts once a year, often in winter. One HOA or apartment complex can equal 20 residential stops on a single trailer drop. The marketing here is a one-page capabilities sheet, proof of insurance ready to send, photos of similar properties and a phone call in November or December, before budgets are set. The trade-off: thinner margins and slower payment. Decide on purpose whether you want this work.</p>

<h2>Nextdoor, Facebook groups, yard signs and truck lettering</h2>
<ul>
<li><strong>Nextdoor:</strong> claim the ${NEXTDOOR()}. Neighbors can recommend you there. Ask happy customers on a street to do it, and reply to "anyone know a good lawn guy?" posts with a short, plain answer.</li>
<li><strong>Facebook groups:</strong> useful in tight towns. Post before-and-after shots, not ads, and follow each group's rules.</li>
<li><strong>Yard signs:</strong> a small sign on a lawn you just transformed works for a week or two, with the customer's OK.</li>
<li><strong>Trucks and trailers:</strong> your trailer is parked on the same streets every week. Lettering with a phone number and "lawn care" in big type is a one-time cost that keeps working.</li>
<li><strong>Mailboxes:</strong> keep door hangers out of them. ${USPS_BOX()} mailboxes are for postage-paid mail only. Hang them on the door, or pay postage through EDDM.</li>
</ul>

<h2>A 30/60/90-day plan for a 1 to 3 crew lawn company</h2>
<p>Winter is the best time to start. Spring customers decide in a two-to-four-week window, and you want everything working before it opens.</p>
<ol>
<li><strong>Days 1 to 30:</strong> fix the Google profile (services, service area, 20 real photos). Text every current and past customer: renew for spring, plus a review request. Set up missed-call text-back. Write down your price per visit, season length and close rate.</li>
<li><strong>Days 31 to 60:</strong> start a referral credit. Print door hangers and have crews hang five on each side of every stop. Text past customers about aeration, cleanups or spring sign-ups. Call two HOAs or property managers.</li>
<li><strong>Days 61 to 90:</strong> if calls still don't fill the routes, start Local Services Ads with a small weekly budget and track cost per signed customer, not per lead. Add Google search ads only for projects. Reply to every review. Run the numbers again with the ROI calculator and cut whatever costs more than its share of a season.</li>
</ol>

<h2>Where we fit</h2>
<p>We set up and run the parts of this plan that slip in a busy spring: missed-call text-back that holds a conversation and tries to book, AI answering that picks up when you're on the mower, Google review requests after jobs (Google only, no gating), seasonal texts to past customers, and your Google Business Profile. If you'd rather do it yourself, the plan above works with a phone and a free profile. If not, see ${A("/marketing/landscaping", "marketing for landscaping companies")}. Plans start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the cheapest landscaping marketing idea that works?", "Door hangers and referral asks on the streets you already mow. They cost little, and every customer they bring sits on an existing route, so you don't pay extra drive time every week for the rest of the season."],
      ["How much is a new lawn care customer worth?", "Multiply your price per visit by visits per season and seasons they stay. At $58 a visit (LawnStarter's national average in December 2026), 30 visits and 3 seasons, that's about $5,220 before add-ons. Use your own numbers."],
      ["Are Local Services Ads available for lawn care companies?", "Google's Local Services Ads list includes Landscaping services and Lawn care services, but availability depends on your area. 99 Calls reported landscaping leads at $25.20 each in Q1 2026, based on contractor campaigns it ran. Your cost will differ by market."],
      ["Should a lawn care company run Google search ads?", "Mostly for projects such as patios, sod or design-build, where the ticket can carry a lead cost of over $100. For weekly mowing, LocaliQ's median of $117.92 per landscaping lead is hard to earn back unless the customer stays several seasons and sits on your route."],
      ["When should lawn care companies do their marketing?", "Start in winter. Spring customers choose in a short window when the grass starts growing, so the profile, reviews, text-back and door hangers should be ready before then. HOA and commercial bids are often decided in late fall and winter too."],
      ["When should I ask a lawn care customer for a review?", "After the third visit, or right after a spring or fall cleanup, when the change is easy to see. Ask by text with your direct Google review link, and never offer a discount or reward for it."],
    ],
  },

  // ------------------------------------------------------------------ PAINTING
  {
    slug: "painting-contractor-marketing-ideas",
    path: "/guides/painting-contractor-marketing-ideas",
    title: "Painting Contractor Marketing Ideas That Book Estimates",
    description: "Painting contractor marketing ideas ranked by cost per booked job, counting estimate visits: follow-up, yard signs, reviews, LSA, ads and a 90-day plan.",
    h1: "Painting contractor marketing ideas, ranked by what a booked job really costs",
    lede: "For a painting contractor, the best marketing ideas are the ones that turn estimates you already gave into jobs: follow-up texts, yard signs on houses you're painting, reviews, and asking past customers and property managers for the next project. Every new lead costs a drive and an hour at a kitchen table, so a cheap lead that never books isn't cheap. Paid ads work best once those basics are in place.",
    eyebrow: "Painting marketing",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want every estimate followed up without you remembering?",
    content: `
<div class="callout"><p><strong>Short version:</strong> painting is an estimate business. Count the estimate visit as part of what each lead costs, and the ranking changes: following up on open estimates and yard signs on active jobs beat almost every paid channel. Then come reviews, past customers and property managers. Local Services Ads are a reasonable paid channel. Google search ads fit big exterior and commercial work.</p></div>

<h2>What is a painting job worth, and what does it cost to win one?</h2>
<p>${HCP_PAINT()} (updated November 2026) puts a single room at $400 to $1,200, a whole interior at $3,000 to $8,000 for a 1,500 to 2,000 square foot home, and an exterior repaint at roughly $2,500 to $10,000 or more. Prices vary a lot by region and prep, so use your own average.</p>
<p>Here's the funnel math every painter should run once. The numbers are examples to replace:</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Your number</th></tr></thead>
<tbody>
<tr><td>Average job</td><td>$4,000</td><td></td></tr>
<tr><td>Gross margin after paint and labor</td><td>40%, so $1,600</td><td></td></tr>
<tr><td>Leads that turn into an estimate visit</td><td>70%</td><td></td></tr>
<tr><td>Estimates you win</td><td>35%</td><td></td></tr>
<tr><td>Leads needed per booked job</td><td>1 ÷ (0.70 × 0.35) = about 4.1</td><td></td></tr>
<tr><td>Estimate visits per booked job</td><td>4.1 × 0.70 = about 2.9</td><td></td></tr>
<tr><td>Time per estimate, with driving</td><td>1.5 hours, so about 4.3 hours per booked job</td><td></td></tr>
</tbody>
</table>
<p>At $50 an hour for your time, that's about $215 of estimating per booked job before you spend a dollar on leads. Any idea that raises your close rate cuts that number, and so does any channel that sends people who already trust you.</p>

<h2>Which painting contractor marketing ideas cost least per booked job?</h2>
<p>Ranked cheapest first. Lead costs are published figures. Close rates and printing costs are assumptions. Run your own in the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")}.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Following up on open estimates</td><td>Your time or an automated text</td><td>This week</td><td>20 estimates a month. If follow-up lifts close rate from 35% to 40%, that's 1 more job a month for $0 in lead cost</td><td>Every painter</td></tr>
<tr><td>Yard sign on the job (with the owner's OK)</td><td>Say $20 a sign, reused</td><td>During the job</td><td>One sign used on 10 jobs that brings 2 jobs: $10 each, plus neighbors who watched the house change</td><td>Exteriors</td></tr>
<tr><td>Past customers</td><td>A text or a card</td><td>Weeks</td><td>Near $0. The trust is already there</td><td>Next rooms, cabinets, deck stain</td></tr>
<tr><td>Property managers and realtors</td><td>Calls and a fast turnaround</td><td>1 to 3 months</td><td>Near $0 in ads, repeat work, lower prices</td><td>Unit turns and pre-listing touch-ups</td></tr>
<tr><td>Google profile and reviews</td><td>Free, your time</td><td>Weeks to months</td><td>Time only</td><td>"House painters near me"</td></tr>
<tr><td>Local Services Ads</td><td>Pay per lead</td><td>Days once approved</td><td>$30.46 a lead (painting, ${NINETY9()}) × 4.1 = about $125, plus estimate time</td><td>Homeowners ready to hire</td></tr>
<tr><td>Shared lead sites</td><td>Pay per lead</td><td>Days</td><td>Say $40 a lead. Competing with up to five pros, say 1 in 8 books: $320</td><td>Filling a slow month</td></tr>
<tr><td>Google search ads</td><td>Pay per click plus management</td><td>Days</td><td>$138.38 median per painting lead (${LOCALIQ()}, April 2024 to March 2025) × 4.1 = about $567, plus estimate time and fees</td><td>Large exteriors and commercial</td></tr>
</tbody>
</table>
<p>On shared leads, ${ANGI()} says each request is matched with no more than five pros and fees vary by task, location and demand. That's why the close rate is lower: the homeowner is collecting quotes. For every lead source side by side with its published prices, see ${A("/guides/house-painting-leads", "house painting leads")}. This page is about order: what to do first and what each choice costs once it turns into a signed job.</p>

<h2>Why is estimate follow-up the best painting marketing idea?</h2>
<p>Because the lead is already paid for and the hardest part is done. Homeowners often take days or weeks to choose a painter, compare two or three quotes, and talk it over with a spouse. The painter who stays in touch politely often wins. A simple sequence:</p>
<ul>
<li><strong>Same day:</strong> send the written estimate with photos of a similar job you did.</li>
<li><strong>Day 2:</strong> "Any questions on the estimate? Happy to walk through colors or prep."</li>
<li><strong>Day 7:</strong> "We have openings the week of the 14th if you'd like to get on the schedule."</li>
<li><strong>Day 21:</strong> "Still thinking about the exterior? No pressure. The estimate's good through the end of the month."</li>
</ul>
<p>More wording and timing in ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</p>

<h2>How many Google reviews does a painter need?</h2>
<p>Painters do fewer jobs a month than mowing or cleaning companies, so reviews build slowly. Do the math before you plan:</p>
<ul>
<li><strong>Gap to the top map competitor</strong> = their count - yours + 1. They have 142, you have 48: you need 95.</li>
<li><strong>To move a 4.3 rating on 48 reviews up to 4.6</strong>, you need 36 five-star reviews: (4.3 × 48 + 5 × 36) / 84 = 4.6.</li>
<li><strong>Time</strong>: 10 jobs a month and half leave a review when asked = 5 a month, or 19 months for 95. Ask 150 past customers once, say 20% respond, and you get 30 right away. The other 65 then take about 13 months.</li>
</ul>
<p>The moment to ask is the final walkthrough, when the homeowner is standing in a finished room and the drop cloths are coming up. Ask in person, then text the link that evening. Reviews that mention clean lines, careful prep and a tidy house answer the fears painting customers have: mess, drips and shortcuts. Never offer a discount for a review: ${POLICY()} bans that. Check your own gap in the ${A("/tools/google-review-calculator", "Google review calculator")}, and see word-for-word scripts in ${A("/guides/how-to-get-more-google-reviews-for-painters", "how to get Google reviews for painters")}.</p>

<h2>What should a painter's Google profile and website show?</h2>
<p>People search by job: "interior painters near me," "exterior house painting," "cabinet painting," "deck staining," "drywall repair and painting," "commercial painting contractor." Each one you do belongs in your profile's services and on its own page of your site. Photos sell this trade more than most: before and after, prep shots (scraping, caulking, masking), and close-ups of cut lines. ${A("/guides/google-business-profile-for-painters", "Google Business Profile for painters")} is the setup checklist, and ${A("/guides/painting-contractor-seo", "painting contractor SEO")} covers what SEO help costs.</p>
<p>Trust signals that win estimates: proof of insurance, and if you work on homes built before 1978, your lead-safe certification. Under ${EPA_RRP()}, firms paid to disturb paint in those homes must be certified. Say so on the site and in the estimate. Older-home owners and property managers look for it.</p>

<h2>How do you market a painting business in winter?</h2>
<p>Exterior work stops when it gets cold. ${SW_TEMP()} gives a normal recommendation of 50 F for latex paint, with some low-temperature lines rated to about 35 F. So winter marketing has two jobs:</p>
<ul>
<li><strong>Sell interiors now:</strong> holiday-ready rooms, cabinets, basements, rental turnovers. Text past exterior customers about inside work.</li>
<li><strong>Book spring exteriors early:</strong> offer estimates in late winter so homeowners are on your schedule before the first warm week, when everyone calls at once.</li>
</ul>
<p>The spring rush is also when missed calls hurt most. If you can't pick up from a ladder, a text-back or answering service saves the estimate. ${A("/guides/painting-contractor-answering-service-cost", "What an answering service costs for painting contractors")} runs those numbers.</p>

<h2>A 30/60/90-day plan for a small painting company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> list every open estimate from the last 90 days and follow up on each one. Text past customers with a review request and a note about winter interior openings. Fix your Google profile services and upload 20 job photos. Write down your close rate.</li>
<li><strong>Days 31 to 60:</strong> order yard signs and ask every exterior customer if you can place one. Call three property managers and two realtors and offer quick unit turns and pre-listing touch-ups. Set up automatic estimate follow-up and missed-call text-back.</li>
<li><strong>Days 61 to 90:</strong> start Local Services Ads with a set weekly budget and track cost per <em>booked job</em>, counting estimate time. Add Google search ads only if your exterior or commercial tickets carry the cost. Drop any channel whose cost per booked job runs past a third of your gross profit per job.</li>
</ol>

<h2>Where we fit</h2>
<p>We run the follow-up side for painting contractors: estimate follow-up texts, missed-call text-back that keeps the conversation going, AI answering when you're on a ladder, Google review requests after the final walkthrough (Google only, no gating), seasonal texts to past customers, and your Google Business Profile. A solo painter with a good phone habit can do most of this alone, and the plan above shows how. If you'd rather have it done, see ${A("/marketing/painting", "marketing for painting contractors")}. Plans start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the best marketing idea for a painting contractor?", "Following up on estimates you already gave. The lead and the visit are already paid for, so every extra job it wins costs nothing in lead fees. After that: yard signs on active exteriors, reviews, and asking past customers and property managers for the next project."],
      ["How much does a painting lead cost?", "It depends on the source. 99 Calls reported Local Services Ads painting leads at $30.46 in Q1 2026, and LocaliQ put the median Google search ad painting lead at $138.38 for April 2024 to March 2025. Shared lead sites vary by task and area. Divide by your close rate to get cost per booked job."],
      ["Are painters eligible for Google Local Services Ads?", "Google's Local Services Ads list includes the Painter category, but availability depends on your area. Check eligibility for your location in Local Services Ads."],
      ["Do yard signs work for painters?", "They work well on exteriors, because neighbors watch the house change for days. Ask the homeowner first, keep the sign simple with your name, phone and \"painting,\" and take it down when the job is done."],
      ["How do painters get work in winter?", "Sell interior work, cabinets and rental turnovers, text past exterior customers about inside projects, and book spring exterior estimates early. Many latex paints are recommended for 50 F and up, so exterior demand drops in the cold."],
      ["How many Google reviews does a painting company need?", "Enough to pass the top competitor in your map results: their count minus yours plus one. At 10 jobs a month and half leaving a review, a 95-review gap takes about 19 months, so ask past customers too."],
    ],
  },

  // ------------------------------------------------------------------ CLEANING
  {
    slug: "cleaning-business-marketing-ideas",
    path: "/guides/cleaning-business-marketing-ideas",
    title: "Cleaning Business Marketing Ideas for Recurring Clients",
    description: "Cleaning business marketing ideas ranked by cost per recurring client: referrals, keeping clients, fast replies, reviews, LSA, search ads and a 90-day plan.",
    h1: "Cleaning business marketing ideas, ranked by what each recurring client costs",
    lede: "The cleaning business marketing ideas that pay best are aimed at recurring clients, not one-time cleans: referrals from clients you already have, keeping those clients longer, replying to quote requests within minutes, and Google reviews that mention your cleaners by name. Search ads convert well for cleaning, but many one-time deep cleans never turn into regular visits. Judge every idea by what a recurring client costs you, not what a lead costs.",
    eyebrow: "Cleaning business marketing",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want every quote request answered in minutes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a biweekly client can be worth thousands of dollars a year, and a one-time deep clean is worth a few hundred. So the cleaning business marketing ideas that win are the ones that bring and keep recurring clients: referrals, retention, instant replies with a clear price, and reviews. Paid search and Local Services Ads come next. Lead marketplaces fill gaps but tend to bring price shoppers.</p></div>

<h2>What is one recurring cleaning client worth?</h2>
<p>${HCP_CLEAN()} (updated October 27, 2026) puts a standard house cleaning at $140 to $220 a visit and a move-in or move-out clean at $220 to $400. Here's what that means over time, with assumptions you should replace:</p>
<table>
<thead><tr><th>Assumption</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Price per biweekly visit</td><td>$170</td></tr>
<tr><td>Visits per year</td><td>26</td></tr>
<tr><td>Revenue per year</td><td>26 × $170 = $4,420</td></tr>
<tr><td>How long the average client stays</td><td>18 months</td></tr>
<tr><td>Lifetime value</td><td>About $6,630</td></tr>
<tr><td>One-time move-out clean, for comparison</td><td>About $300, once</td></tr>
</tbody>
</table>
<p>Two things follow. First, you can afford to spend far more to win a recurring client than a one-time job. Second, keeping clients is marketing too. If you lose two recurring clients a month, that's $8,840 of yearly revenue walking out each month, and you have to buy it back with new leads. A thank-you, the same cleaner each visit and a fast fix when something gets missed are often the cheapest growth you'll find.</p>

<h2>Which cleaning business marketing ideas cost least per recurring client?</h2>
<p>Ranked cheapest first. Published lead costs are linked. Booking and conversion rates are assumptions: track yours for three months and redo the math in the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per recurring client (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Keeping current clients</td><td>Your attention, a quality check text</td><td>Now</td><td>Every client kept saves the full cost of replacing one</td><td>Every cleaning company</td></tr>
<tr><td>Referrals</td><td>A credit, say $50 off a clean for each side</td><td>Weeks</td><td>$100 per recurring client</td><td>Clients who love their cleaner</td></tr>
<tr><td>Google profile and reviews</td><td>Free, your time</td><td>Weeks to months</td><td>Time only</td><td>"House cleaning near me"</td></tr>
<tr><td>Replying to calls, texts and forms within minutes</td><td>Your time, text-back or answering</td><td>Same day</td><td>Saves leads you already paid for</td><td>Evenings and weekends, when people book</td></tr>
<tr><td>Converting one-time cleans to recurring</td><td>An offer on the spot</td><td>At the first clean</td><td>Near $0. Say 1 in 4 deep cleans converts</td><td>Move-outs, holiday cleans</td></tr>
<tr><td>Google search ads</td><td>Pay per click plus management</td><td>Days</td><td>$46.99 median per cleaning lead (${LOCALIQ()}). If 1 in 3 books and half of those go recurring, that's 6 leads: about $282</td><td>Fast volume in a new area</td></tr>
<tr><td>Local Services Ads</td><td>Pay per lead</td><td>Days once approved</td><td>No published house-cleaning figure we could verify. Use your own lead cost × 6</td><td>Calls with a Google badge</td></tr>
<tr><td>Lead marketplaces</td><td>Pay per lead</td><td>Days</td><td>Say $25 a lead, 1 in 6 books, 1 in 3 of those go recurring: about $450</td><td>Filling a new cleaner's schedule</td></tr>
</tbody>
</table>
<p>A note on search ads: LocaliQ's figures show cleaning with the highest conversion rate of the 16 home services categories it lists, 17.65% of clicks turning into leads, at a median $8.50 a click (April 2024 to March 2025). That makes cleaning one of the friendlier trades for paid search. The catch is that many of those leads want a one-time clean. Ads only pay if you turn first cleans into regular visits.</p>
<p>${LSA("Google's Local Services Ads list")} includes House cleaning services, so check whether it's available in your area. ${NINETY9()} gives $34.01 a lead for commercial cleaning but nothing for residential, so we haven't used a house-cleaning figure.</p>

<h2>How do you get recurring cleaning clients instead of one-time jobs?</h2>
<ul>
<li><strong>Show a price before the call.</strong> Cleaning customers want a number. A price range by bedrooms and bathrooms on your site, with recurring visits priced lower than one-time, gets more quote requests and fewer surprises.</li>
<li><strong>Offer recurring at the end of the first clean.</strong> When the house looks its best, the cleaner or a follow-up text says: "Want us back every other Friday? Regular visits are $X instead of the deep-clean price."</li>
<li><strong>Same cleaner, same day.</strong> Customers worry about strangers in their home. Promising a consistent cleaner, and keeping the promise, is a selling point you can put in your ads and on your profile.</li>
<li><strong>Answer fast.</strong> People often send quote requests to two or three companies at night. The first clear, friendly reply with a price and an open slot usually wins.</li>
</ul>

<h2>How many Google reviews does a cleaning business need?</h2>
<p>Cleaning companies see the same clients again and again, so ask each client once, not after every visit. The math:</p>
<ul>
<li><strong>Gap to the top map competitor</strong> = their count - yours + 1. They have 210, you have 60: you need 151.</li>
<li><strong>Rating</strong>: lifting 60 reviews at 4.5 to 4.8 takes 90 five-star reviews, because (4.5 × 60 + 5 × 90) / 150 = 4.8. A higher rating takes more reviews the closer you get to 5.</li>
<li><strong>Time</strong>: ask your 40 recurring clients once and say half leave one: 20. Then 6 new recurring clients a month at 40% plus 20 one-time cleans at 25% adds about 7 a month (2.4 + 5). The other 131 take about a year and a half, which is why the one-time ask to your whole client list matters so much.</li>
</ul>
<p>Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. The best moments to ask are after the first deep clean, when the change is biggest, and after the third regular visit, when the client trusts the routine. Ask the same way every time and let them write what they want; don't ask them to name a cleaner, since Google's review rules don't allow steering what customers say. Recurring clients often name their cleaner on their own, and those reviews sell recurring service better than any ad. No discounts or free cleans for reviews: ${POLICY()} prohibits incentives. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "how to get Google reviews for cleaning businesses")}, and replies, monitoring and tools are in ${A("/guides/cleaning-business-review-management", "cleaning business review management")}.</p>
<p>For proof this can move fast: an HVAC client of ours got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} by asking a list of fewer than 100 past customers. A cleaning company's recurring clients know you even better.</p>

<h2>What do cleaning customers search, and what should your profile show?</h2>
<p>Searches name the job and the moment: "house cleaning near me," "maid service," "deep cleaning service," "move out cleaning," "recurring house cleaning," "Airbnb cleaning," "office cleaning." Put each service you offer in your profile's services list. Photos that sell this trade are clean, bright kitchens and bathrooms, before-and-after of a move-out, and your team in uniform. Your clients never come to you, so under ${GUIDE()} you leave the street address hidden and list the towns or ZIP codes your teams drive to. The full setup is in ${A("/guides/google-business-profile-for-cleaning-businesses", "Google Business Profile for cleaning businesses")}.</p>
<p>One trap specific to cleaning: job seekers. Many calls and messages are people asking for work. Put a "Join our team" page on your site, link it from the profile description, and set your text-back to point applicants there. That keeps your line open for clients.</p>

<h2>Seasonal and partner ideas for cleaning companies</h2>
<ul>
<li><strong>Spring cleaning and holidays:</strong> text past one-time clients in March and in early November ("Book your pre-Thanksgiving deep clean"). Offer a recurring plan at the end of each.</li>
<li><strong>Move season:</strong> realtors and property managers need move-out and move-in cleans on short notice. Fast, reliable turnarounds bring repeat work with no ad cost.</li>
<li><strong>Short-term rental hosts:</strong> turnovers are frequent and scheduled, a recurring client in a different shape. They care about speed and photos.</li>
<li><strong>Gift cards:</strong> a deep clean as a gift for new parents or a parent who's moving. Easy to sell in December.</li>
<li><strong>Nextdoor:</strong> letting a stranger into your home is a big step, so many people ask neighbors who they trust. Claim your ${NEXTDOOR()} so a long-time client's recommendation has somewhere to point.</li>
</ul>
<p>Missed calls cost more here than the one clean: a caller who wanted biweekly service was worth about $4,420 a year in the example above. ${A("/guides/cleaning-business-answering-service-cost", "What an answering service costs for cleaning businesses")} compares the options at real call volumes.</p>

<h2>A 30/60/90-day plan for a small cleaning company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> text every recurring client a thank-you and a one-time review request. Post a price range on your site. Fix your Google profile services and photos. Set up missed-call text-back and a job-seeker page. Write down how many first cleans become recurring.</li>
<li><strong>Days 31 to 60:</strong> launch a two-sided referral credit. Train cleaners (or yourself) to offer recurring service at the end of every first clean. Call three realtors or property managers about move-out cleans.</li>
<li><strong>Days 61 to 90:</strong> start Google search ads or Local Services Ads with a small weekly budget, tracking cost per <em>recurring</em> client. Text past one-time clients before the next holiday. Drop any channel whose cost per recurring client is more than a few months of that client's revenue.</li>
</ol>

<h2>Where we fit</h2>
<p>We run the fast-reply and follow-up side for cleaning companies: missed-call text-back that holds a conversation and tries to book, AI answering for evenings and weekends, Google review requests after first cleans (Google only, no gating), and seasonal texts to past clients. If you have the time and a good phone habit, the plan above works without us. If you'd rather have it handled, see ${A("/marketing/cleaning-services", "marketing for cleaning businesses")}. Plans start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the best marketing for a cleaning business?", "Referrals from clients you already have, keeping those clients longer, replying to quote requests within minutes, and Google reviews that mention your cleaners by name. These bring recurring clients for little or no ad cost."],
      ["How much is a recurring cleaning client worth?", "Multiply your visit price by visits per year and how long clients stay. At $170 every two weeks for 18 months, that's about $6,630. Housecall Pro's October 2026 guide puts standard cleans at $140 to $220 a visit."],
      ["Do Google Ads work for cleaning businesses?", "Often, yes. LocaliQ's data showed cleaning with a 17.65% click-to-lead rate and a median $46.99 per lead for April 2024 to March 2025. The risk is paying for one-time cleans, so track how many become recurring."],
      ["Can cleaning companies use Google Local Services Ads?", "Google's Local Services Ads list includes House cleaning services, but availability depends on your area. Check eligibility in Local Services Ads for your location."],
      ["How do I turn one-time cleans into recurring clients?", "Offer it at the end of the first clean, when the home looks its best, at a lower recurring price. Promise the same cleaner each visit and follow up with a text the next day."],
      ["Can I give a discount for a Google review?", "No. Google's review policy prohibits offering incentives for reviews. You can reward referrals with a credit, but review requests must be a plain ask with your link."],
    ],
  },
];
