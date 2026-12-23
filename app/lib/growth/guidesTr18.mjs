// "<trade> marketing ideas" guides, family 5 (added 2026-12-01 from Search Console: "handyman marketing" 24 impressions,
// 0 clicks, plus the owner's ask to customize every keyword for each trade). Each page ranks marketing channels by cost per
// booked job for one trade, with math the owner can redo with their own numbers. It is NOT "how to choose an agency"
// (the <trade>-marketing-company / SEO pages) and NOT a list of 50 ideas.
//
// Queries targeted:
// 1. tree-service-marketing-ideas: "tree service marketing ideas", "tree service marketing", "how to get tree service
//    customers". Intent: a 1-3 crew tree company owner wants to know which channels bring booked removals and trims
//    cheapest, and what to do first.
//    2026-12-05 upgrade of remodeling-marketing-ideas (avg position 43.2 from Search Console): page 1 is numbered idea
//    lists (WebFX, Hook, Angi, onthemap), so added 30 remodeling-specific ideas grouped by budget above the cost-per-
//    signed-job ranking, new title/lede and 3 FAQs. No new outside figures.
// 2. remodeling-marketing-ideas: "remodeling contractor marketing ideas", "remodeling marketing ideas", "how to get
//    remodeling jobs". Intent: a small remodeler (owner sells, 1-2 crews) wants signed kitchen and bath jobs and needs to
//    know where to put money and time.
// 3. pressure-washing-marketing-ideas: "pressure washing marketing ideas", "how to get pressure washing customers",
//    "power washing marketing". Intent: an owner-operator with a small rig wants more booked washes, repeat customers
//    and commercial accounts without lead costs eating a small ticket.
//
// Sources read 2026-12-01: Google's "Getting started with Local Services Ads - United States" category list (lists "Tree
// services", "Bathroom remodeling", "Kitchen remodeling", "General contractor"; no pressure/power washing category, but
// "Window cleaning services" is listed); Google LSA automated lead credits page; Google local ranking page (7091),
// Business Profile guidelines (3038177), prohibited and restricted content (7400114); Fixr tree removal and tree
// trimming cost pages (updated Jan 31, 2025); Fixr bathroom and kitchen remodeling cost pages (updated Jan 27, 2026);
// Fixr bathroom remodeling leads page (2026 averages; Fixr sells these leads); Housecall Pro pressure washing pricing
// guide (updated Oct 28, 2026); LocaliQ home services search benchmarks (updated July 15, 2026; medians, Apr 2024 to
// Mar 2025; no tree, remodeling or pressure washing category, so the closest categories are named as proxies); 99 Calls
// LSA cost per lead by industry (Q1 2026, published May 7, 2026; general contracting $50.17, landscaping $25.20,
// pressure washing $26.33 with no LSA category named; no tree figure in the text); Angi opportunities and leads FAQ (no more than five pros; charged even if you don't respond);
// Housecall Pro's Thumbtack vs Angi page (Oct 9, 2026: no Thumbtack sign-up/membership fee, lead prices vary); Nextdoor
// business page (free page, recommendations, free posts); EPA RRP page (pre-1978 homes need certified firms); Portland
// BES pressure washing rules (wash water may not enter storm drains).
// Left out (couldn't verify): any tree-service-specific or pressure-washing-specific LSA or Google Ads cost per lead,
// Thumbtack's own help pages (would not load), ISA credential directory details (page would not render), any review
// response rate, any "X% of homeowners" statistic. Rough costs labeled "say" are stated assumptions, not data.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} and {{DEMO}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages (read 2026-12-01)
const LSA_LIST = (t = "Google's list of Local Services Ads categories") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const G_RANK = (t = "Google says local results are mainly based on relevance, distance and prominence") => A("https://support.google.com/business/answer/7091", t);
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_REVIEW = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);

// Job values, benchmarks and trade rules (read 2026-12-01)
const FIXR_TREE = (t = "Fixr's tree removal cost guide") => A("https://www.fixr.com/costs/tree-removal", t);
const FIXR_TRIM = (t = "Fixr's tree trimming cost guide") => A("https://www.fixr.com/costs/tree-trimming", t);
const FIXR_BATH = (t = "Fixr's bathroom remodeling cost guide") => A("https://www.fixr.com/costs/bathroom-remodeling", t);
const FIXR_KITCHEN = (t = "Fixr's kitchen remodeling cost guide") => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_LEADS = (t = "Fixr's bathroom remodeling leads page") => A("https://www.fixr.com/pros/bathroom-remodeling-leads", t);
const HCP_PW = (t = "Housecall Pro's pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const LOCALIQ = (t = "LocaliQ's home services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 Local Services Ads report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const ANGI = (t = "Angi's leads FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const HCP_TT = (t = "Housecall Pro's Thumbtack vs Angi comparison") => A("https://www.housecallpro.com/resources/thumbtack-vs-angi/", t);
const NEXTDOOR = (t = "Nextdoor's free business page") => A("https://business.nextdoor.com/en-us/getting-started/business-page", t);
const EPA_RRP = (t = "EPA's lead-safe renovation (RRP) rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);
const PDX_PW = (t = "Portland's pressure washing rules") => A("https://www.portland.gov/bes/preventing-pollution/prevent-pollution/pressure-washing-rules", t);

export const guidesTr18 = [
  // ---------------------------------------------------------------- 1. Tree service
  {
    slug: "tree-service-marketing-ideas",
    path: "/guides/tree-service-marketing-ideas",
    title: "Tree Service Marketing Ideas, Ranked by Cost per Job",
    description: "Tree service marketing ideas ranked by what a booked job costs: neighbors of today's job, Google profile and reviews, storm-day calls, Local Services Ads.",
    h1: "Tree service marketing ideas, ranked by what each booked job costs you",
    lede: "The tree service marketing ideas that cost the least per booked job are the ones next to work you already have: the neighbors watching your crane, past customers due for a trim, and a Google profile with steady reviews. Next come answering every storm-day call and Local Services Ads, which Google lists for tree services. Broad Google Ads and lead sites cost the most per job, so they come last.",
    eyebrow: "Tree service marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want help putting this plan in place for your tree company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> rank every idea by cost per booked job, not by cost per click or how busy it looks. For most 1 to 3 crew tree companies, the order is: door hangers and a note to neighbors on every big removal, texts to past customers, your Google Business Profile and reviews, answering the phone on storm days, then Local Services Ads. Google search ads and lead sites can work, but they cost the most per job, so add them last and track them.</p></div>

<p>Most lists of tree service marketing ideas give you 40 things to try. This one gives you about ten, in order, with the math behind each. The goal is booked removals, trims and stump jobs, not likes.</p>

<h2>What is one tree job worth to your business?</h2>
<p>Start here, because it sets how much a lead can cost before you lose money. ${FIXR_TREE()} puts tree removal at $400 to $1,100 nationally, with about $435 typical, stump grinding at roughly $100 to $500 per stump, and emergency removal at up to two or three times the normal price. ${FIXR_TRIM()} puts trimming at $175 to $750, about $450 on average. Both pages were last updated January 31, 2025, and your market will differ. Crane removals over a house run far higher.</p>
<p>A worked example. Use your own numbers in place of these:</p>
<ul>
<li>Say your average ticket is $900 (a mix of removals, trims and stumps).</li>
<li>Say 45% is left after crew wages, fuel, dump fees and equipment. That's <strong>$405 gross profit per job</strong>.</li>
<li><strong>Cost per booked job</strong> = cost per lead ÷ share of leads that book. A $60 lead that books 40% of the time costs $150 per job.</li>
<li><strong>Break-even jobs per month</strong> = monthly spend ÷ gross profit per job. $1,200 a month ÷ $405 = about 3 jobs.</li>
</ul>
<p>Tree customers come back: the homeowner whose dead pine you dropped this year has a maple that needs a trim in a few years. Count that when you judge a channel. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} does this math for you.</p>

<h2>Tree service marketing ideas ranked by cost per booked job</h2>
<p>Anything marked "say" is an assumption to show the math, not a benchmark.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Door hangers on the street around each removal</td><td>Printing plus 20 minutes</td><td>Days</td><td>Say 150 hangers at $0.40 = $60. One booked trim = $60 per job</td><td>Every crane or bucket job neighbors can see</td></tr>
<tr><td>Texts to past customers</td><td>Almost nothing</td><td>Days</td><td>Say 300 past customers, 3% book = 9 jobs for a few dollars of texting</td><td>Anyone with two years of customer records</td></tr>
<tr><td>Google Business Profile and reviews</td><td>Free, 1 to 2 hours a week</td><td>1 to 3 months</td><td>No ad cost; the cost is your time</td><td>Every tree company</td></tr>
<tr><td>Answering every call, texting back the ones you miss</td><td>Tool or service fee</td><td>Same day</td><td>Say 60 calls a month, 15% missed, 40% of those would book: 3.6 jobs × $900 = $3,240 you don't lose</td><td>Storm weeks and crews working out of earshot</td></tr>
<tr><td>Referral partners (landscapers, roofers, property managers, HOAs)</td><td>A thank-you or swapped referrals</td><td>Weeks</td><td>Say a $50 thank-you per booked job = $50</td><td>Removals and recurring property work</td></tr>
<tr><td>Local Services Ads</td><td>Per lead</td><td>Days, once screened</td><td>Say $60 a lead, 40% book = $150</td><td>Licensed, insured crews who answer fast</td></tr>
<tr><td>Google search ads</td><td>Per click</td><td>Days</td><td>${LOCALIQ("LocaliQ")} has no tree category; landscaping, the closest, had a median $117.92 per lead. At 30% booked, about $393</td><td>Emergency and crane removals with big tickets</td></tr>
<tr><td>Angi, Thumbtack</td><td>Per lead</td><td>Days</td><td>Say $45 a lead, 1 in 6 books = $270</td><td>New companies with few reviews</td></tr>
<tr><td>Service and town pages (SEO)</td><td>Your time or a monthly fee</td><td>3 to 12 months</td><td>Falls over time as pages rank</td><td>Companies planning to stay in one area</td></tr>
<tr><td>Truck lettering and yard signs</td><td>One-time</td><td>Ongoing</td><td>Hard to track; ask every caller how they heard</td><td>Crews parked in the same towns daily</td></tr>
</tbody>
</table>
<p>Look at the Google Ads row: about $393 per booked job against $405 of gross profit on a $900 ticket leaves almost nothing. Ads make sense on bigger jobs, like emergency and crane removals, once the cheap channels are running.</p>

<h2>Why should neighbors of today's job come first?</h2>
<p>Tree work is loud and visible. A crane in a driveway gets the whole street outside, and those neighbors often have trees the same age that took the same storm. You're already there, so a job on the same street costs no extra drive time.</p>
<ul>
<li>Before the job, leave a note on the houses either side: who you are, the day, that you'll keep the street clear. Put a yard sign out with the customer's OK.</li>
<li>After, hang a door hanger on 10 to 20 houses each way: "We removed the oak at 214 this week. Want us to look at yours while we're nearby?" Add your review count if it's strong.</li>
</ul>

<h2>How does a tree service get found on Google Maps?</h2>
<p>${G_RANK()}. You can't move your shop closer, so the two levers are relevance (does your profile say you do what they searched?) and prominence (reviews, links, how well known you are). People search the job, not the trade: "tree removal near me", "emergency tree removal", "stump grinding near me", "tree trimming" plus a town.</p>
<ul>
<li>List each service you do: removal, trimming, stump grinding, storm cleanup, crane removal, lot clearing. Only the ones you actually offer.</li>
<li>Upload real photos: crane picks, before and after, a raked-clean yard, the crew in gear. Those photos answer the homeowner's biggest fear, which is damage to the house and lawn.</li>
<li>Keep the business name your real name. ${G_GUIDE()} don't allow extra service words or location details in it ("Oak Tree Co" works, "Oak Tree Co Tree Removal Springfield" doesn't), and breaking that can get the profile suspended.</li>
<li>Don't show 24-hour hours unless someone really answers at 2 a.m.</li>
</ul>
<p>Our ${A("/guides/google-business-profile-for-tree-service", "Google Business Profile guide for tree services")} is the full checklist.</p>

<h2>How many Google reviews does a tree company need?</h2>
<p>Look at the three companies in the map pack for "tree removal" in your main town. Reviews needed to pass the leader = their count − yours + 1.</p>
<p>Example: the leader has 140 reviews at 4.8, you have 60 at 4.6. You need 81 more reviews to pass their count. To raise your rating to 4.8: (4.6 × 60 + 5N) ÷ (60 + N) ≥ 4.8, so N = 60 five-star reviews. If you do 40 jobs a month and 1 in 4 customers leaves a review when asked, that's 10 a month, or about 8 months to pass them. Try your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>
<p>When to ask in tree work: at the final walk-around, once the yard is raked and the customer can see the light where the tree was. On storm jobs, wait a day; people are stressed while the tree is still on the garage. Keep the ask simple and leave the wording to them. ${G_REVIEW()} says businesses shouldn't request specific content, offer a discount or anything else for a review, or ask only the happy customers. Scripts and texts are in ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "how to get Google reviews for a tree service")}.</p>

<h2>What should a tree service do on storm days?</h2>
<p>After a windstorm, your phone rings while you're up a tree with a saw running. The homeowner with a limb on the roof calls the next company if you don't pick up. Plan for it:</p>
<ul>
<li>Set up missed-call text-back so every missed caller gets a text within a minute asking for the address and a photo.</li>
<li>Write a triage list: tree on the house or a car first, blocked driveways next, cleanup last. Anything touching a power line goes to the utility first.</li>
</ul>
<p>What it costs to cover the phone, with call math for tree companies, is in ${A("/guides/tree-service-answering-service-cost", "tree service answering service cost")}.</p>

<h2>Are Local Services Ads worth it for tree service?</h2>
<p>Tree companies can run them: "Tree services" is on ${LSA_LIST()} for the United States (checked December 2026). You pay per lead, not per click, and ${LSA_CREDITS()} says leads Google judges invalid aren't charged and some low-quality leads are credited later. We couldn't find a published tree-specific cost per lead. ${NINETY9("99 Calls' Q1 2026 report")} puts landscaping at $25.20 a lead but doesn't break out tree work, and big removals may cost more to win, so the table uses a cautious $60 assumption. Run the math with your own cost once you've had a month of leads.</p>
<p>Pros: you show above the map and pay only when someone contacts you. Cons: you go through Google's screening first, and leads go cold fast if nobody answers.</p>

<h2>What about Angi, Thumbtack, Nextdoor and Facebook groups?</h2>
<ul>
<li><strong>Angi</strong> sends a request to no more than five pros and charges you when you and the homeowner both show interest, even if you never open the lead (${ANGI()}).</li>
<li><strong>Thumbtack</strong> has no sign-up or membership fee and lead prices vary (${HCP_TT()}). Useful when you're new. The catch for tree work is price shoppers asking you to "just top it".</li>
<li><strong>Nextdoor</strong>: ${NEXTDOOR()} lets neighbors recommend you and lets you post for free. After a storm, a short post with photos works.</li>
</ul>
<p>More on the lead sites in ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor")}.</p>

<h2>A 30/60/90-day plan for a 1 to 3 crew tree company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> finish your Google profile, make your review link, text every customer from the last two years (a trim check plus a review ask), print door hangers and use them on every job, and set up missed-call text-back.</li>
<li><strong>Days 31 to 60:</strong> build pages for removal, trimming, stump grinding and storm work, plus pages for your top two or three towns where you have real jobs and photos. Call five landscapers, roofers and property managers about swapping referrals. Test Local Services Ads with a small budget.</li>
<li><strong>Days 61 to 90:</strong> work out cost per booked job for each channel. Keep the two cheapest, cut the worst. Before your slow months, text past customers about pruning and stump work.</li>
</ol>
<p>If you want the deep dive on pages and rankings, ${A("/guides/tree-service-seo", "tree service SEO")} covers it; this page decides where SEO sits among your other options.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For tree companies we run the parts above that slip on busy weeks: missed-call text-back and AI answering for storm days, Google review requests after every job, past-customer campaigns, and your Google Business Profile. Presidential Roofing, a Utah roofer, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with the same review system. Packages start at {{PRICE:from}}, month to month. See ${A("/marketing/tree-service", "marketing for tree service companies")}, or call (332) 333-1008 and talk to an owner.</p>
`,
    faq: [
      ["What is the best marketing for a tree service company?", "The cheapest per booked job: door hangers and notes to neighbors around every removal, texts to past customers, a complete Google Business Profile with steady reviews, and answering every call. Add Local Services Ads next, and Google search ads and lead sites last."],
      ["Can tree service companies use Google Local Services Ads?", "Yes. Tree services is on Google's list of Local Services Ads categories for the United States as of December 2026. You pay per lead, and Google says leads it judges invalid are not charged."],
      ["How much should a tree company spend per lead?", "Work backward from your own job. If your average job leaves 405 dollars of gross profit and 40 percent of leads book, a lead can cost up to about 160 dollars before you lose money on the first job. Spend less if you want profit."],
      ["How do tree companies get more storm work?", "Answer the phone or text back within a minute when a storm hits, triage callers by danger, post storm photos on your Google profile and Nextdoor, and have a storm page on your website before storm season starts."],
      ["Do door hangers work for tree service?", "Often, because tree work is visible and neighbors have trees of the same age that took the same storm. Hang them on 10 to 20 houses each way after a job and track how many calls mention them."],
      ["How many Google reviews does a tree service need?", "Enough to pass the leader in your map pack: their count minus yours plus one. At 40 jobs a month with 1 in 4 customers reviewing, you'd add about 10 a month."],
    ],
  },

  // ---------------------------------------------------------------- 2. Remodeling
  {
    slug: "remodeling-marketing-ideas",
    path: "/guides/remodeling-marketing-ideas",
    title: "30 Remodeling Marketing Ideas, by Budget and Cost per Job",
    description: "30 remodeling marketing ideas sorted by budget: job-site signs, neighbor letters, designer and realtor referrals, estimate follow-up, reviews, LSA and ads.",
    h1: "30 remodeling contractor marketing ideas, by budget and cost per signed job",
    lede: "The remodeling marketing ideas that pay best are past clients, trade referrals, estimate follow-up and a Google profile full of finished projects, because they turn into signed jobs for little or no lead cost. Paid ads and lead sites can work for remodelers, but they cost far more per signed job, so they come after the basics. Below are 30 ideas sorted by budget, then the main channels ranked by cost per signed job.",
    eyebrow: "Remodeling marketing", readMinutes: 13, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want help turning more estimates into signed remodels?",
    content: `
<div class="callout"><p><strong>Short version:</strong> remodeling jobs are big and rare, so one signed job can carry a lot of marketing cost. What usually loses remodelers money is not the cost of leads but estimates nobody follows up and too little proof. Do these in order: past clients and trade referrals, estimate follow-up, Google profile with project photos and reviews, then Local Services Ads (Google lists bathroom remodeling, kitchen remodeling and general contractor) and Google Ads. Bought leads come last.</p></div>

<p>A handyman needs a steady stream of small jobs. A remodeler needs maybe two to five signed projects a month, and each one is a long sale with a couple deciding together. That changes which marketing pays. Here's a ranked list built for remodelers, with math you can check against your own books.</p>

<h2>30 remodeling marketing ideas, by budget</h2>
<p>Pick three or four from the first two groups before you spend on the last two. Every idea here is built for remodeling: big tickets, long decisions, and a house full of neighbors watching the dumpster.</p>
<h3>Free: your time only</h3>
<ol>
<li><strong>Follow up on every open estimate</strong> on a set schedule (the one further down this page).</li>
<li><strong>Call or text every past client</strong> from the last five years: how's the kitchen holding up, any next project?</li>
<li><strong>Ask for a Google review at the final walkthrough</strong>, once the punch list is done.</li>
<li><strong>Post one finished project a week</strong> to your Google Business Profile, with the town and room in the caption.</li>
<li><strong>Shoot a 30-second before-and-after video</strong> on your phone for every job, from the same spot both times.</li>
<li><strong>Reply to every review</strong>, naming the project.</li>
<li><strong>Introduce yourself to two kitchen designers</strong> and their showrooms with a photo book of real jobs.</li>
<li><strong>Meet the realtors</strong> who list in your best neighborhoods. Sellers want quick updates, buyers want a bathroom done before move-in.</li>
<li><strong>Set up a free Nextdoor business page</strong> and ask past clients to recommend you there.</li>
<li><strong>Answer the web form in minutes</strong>, not tomorrow. The first remodeler to call back often gets the consult.</li>
<li><strong>Keep a "next project" note</strong> for every client (the basement, the second bath) and check in when the season fits.</li>
</ol>
<h3>Under $500</h3>
<ol start="12">
<li><strong>A job-site yard sign</strong> on every project, with permission.</li>
<li><strong>A neighbor letter before demo day:</strong> dumpster dates, work hours and your number. It heads off complaints and reaches people with the same 1990s bathroom.</li>
<li><strong>Door hangers to the 20 to 30 closest houses</strong> when the job wraps: "We just finished the kitchen at number 14."</li>
<li><strong>A printed project book</strong> for consults, designers and showrooms.</li>
<li><strong>Truck and trailer lettering</strong> with your name, number and website.</li>
<li><strong>A thank-you gift at handover</strong> with two referral cards inside.</li>
<li><strong>A free Houzz profile</strong> with your best project photos, since many remodeling clients browse there for ideas.</li>
<li><strong>A finished-project open house:</strong> with the client's OK, invite their neighbors to see the new kitchen for an hour.</li>
</ol>
<h3>$500 to $2,000 a month</h3>
<ol start="20">
<li><strong>Local Services Ads</strong> for bathroom remodeling, kitchen remodeling or general contractor, paid per lead.</li>
<li><strong>Google search ads on specific projects</strong> ("walk-in shower conversion" plus your town), sent to a matching project page.</li>
<li><strong>Project and town pages</strong> on your website, one per project type and main town, with real jobs.</li>
<li><strong>Estimate follow-up and review requests automated</strong> in a CRM, so nothing depends on memory.</li>
<li><strong>A seasonal email or text to past clients:</strong> spring for decks and baths, fall for kitchens before the holidays.</li>
<li><strong>Financing through a lender partner</strong>, mentioned on your site and estimates, so a $40,000 kitchen reads as a monthly number.</li>
</ol>
<h3>Bigger budgets</h3>
<ol start="26">
<li><strong>Video walkthroughs of finished projects</strong> with the client talking, for your site and social posts.</li>
<li><strong>3D renderings in proposals</strong>, so a couple can agree on a design without imagining it.</li>
<li><strong>A booth at a local home show</strong>, with your project book and a consult sign-up.</li>
<li><strong>A showroom or design event</strong> with a cabinet or tile partner.</li>
<li><strong>Bought leads</strong> (Angi, Fixr and others) to fill a gap in the calendar, tracked to signed jobs.</li>
</ol>
<p>How do you choose? The table below ranks the main channels by what one signed job costs, using numbers you can swap for your own.</p>

<h2>What is one signed remodel worth?</h2>
<p>${FIXR_BATH()} puts a bathroom remodel at $6,000 to $18,000 nationally, about $12,000 on average. ${FIXR_KITCHEN()} puts a kitchen at $15,000 to $45,000, about $27,000. Both were updated January 27, 2026. Prices vary a lot by region and finish level, so use your own average.</p>
<p>A worked example:</p>
<ul>
<li>Say your average signed job is $20,000 and 30% is left after materials, subs and crew. That's <strong>$6,000 gross profit per job</strong>.</li>
<li>Say 10 leads turn into 5 in-home consults, 4 estimates and 1 signed job. That's a 10% lead-to-signed rate.</li>
<li><strong>Cost per signed job</strong> = cost per lead ÷ 10%. A $150 lead costs $1,500 per signed job.</li>
<li><strong>Break-even</strong> = monthly spend ÷ gross profit per job. $3,000 a month ÷ $6,000 = half a job.</li>
</ul>
<p>So remodelers can afford expensive leads. The trap is the other direction: paying for 40 leads a month when you can only run three crews' worth of work, or losing the ones you paid for because the estimate sat in someone's inbox. Run your own numbers in the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")}.</p>

<h2>Remodeling marketing ideas ranked by cost per signed job</h2>
<p>Anything marked "say" is an assumption to show the math. Swap in your own close rates.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per signed job (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Estimate follow-up</td><td>Your time or automation</td><td>Immediately</td><td>No new lead cost. Say 40 estimates a quarter: lifting close rate from 20% to 25% = 2 more jobs</td><td>Every remodeler</td></tr>
<tr><td>Past clients</td><td>A card, a call, a text</td><td>Weeks</td><td>Near zero. They know your work and your crew</td><td>Anyone 3+ years in business</td></tr>
<tr><td>Trade referrals (designers, realtors, cabinet and tile showrooms)</td><td>Time, lunches, a thank-you</td><td>1 to 3 months</td><td>Say a $250 thank-you per signed job = $250</td><td>Higher-end kitchens and full remodels</td></tr>
<tr><td>Job-site sign and neighbor letters</td><td>Say $80 printing per job</td><td>During the job</td><td>One signed job a year from it = $80</td><td>Neighborhoods with similar-age houses</td></tr>
<tr><td>Google Business Profile, reviews, project photos</td><td>Free, your time</td><td>1 to 6 months</td><td>No ad cost</td><td>Everyone; it's where referrals check you</td></tr>
<tr><td>Local Services Ads</td><td>Per lead</td><td>Days, once screened</td><td>${NINETY9("99 Calls")} saw $50.17 per general contracting lead in Q1 2026. At 10% signed, about $502</td><td>Bath and kitchen remodelers in steady markets</td></tr>
<tr><td>Google search ads</td><td>Per click</td><td>Days</td><td>${LOCALIQ("LocaliQ")}'s median for its general contractors category was $165.67 per lead. At 10% signed, about $1,657</td><td>Specific project searches with high tickets</td></tr>
<tr><td>Bought leads (Fixr, Angi and others)</td><td>Per lead</td><td>Days</td><td>${FIXR_LEADS("Fixr")} lists exclusive bath leads at $150 to $180 (it sells them). At 10%: $1,500 to $1,800. Shared leads at $80 to $120 closing 5%: $1,600 to $2,400</td><td>Filling a gap in the calendar</td></tr>
<tr><td>Project and town pages (SEO)</td><td>Your time or a monthly fee</td><td>3 to 12 months</td><td>Falls as pages start ranking</td><td>Remodelers staying in one metro</td></tr>
<tr><td>Facebook and Nextdoor posts</td><td>Free, or ads per click</td><td>Days to weeks</td><td>Hard to track; ask every lead</td><td>Before-and-after reveals</td></tr>
</tbody>
</table>
<p>Even the most expensive row is a fraction of $6,000 gross profit, which is why lead sellers can charge what they do. The real question is volume: do you want 10 paid leads a month to sign one job, or two referrals that sign one?</p>

<h2>Why does estimate follow-up beat new leads for remodelers?</h2>
<p>Homeowners usually get more than one bid on a big remodel and take weeks to decide. Many contractors send the estimate and wait. A follow-up schedule wins jobs you already paid to get:</p>
<ol>
<li>Same day: thank them, recap what they asked for, and say when you'll check in.</li>
<li>Day 3: answer the questions people forget to ask (permits, timeline, where they'll cook or shower during the work).</li>
<li>Day 7: send photos of a finished job like theirs, with the client's OK.</li>
<li>Day 14: ask if anything in the estimate needs changing. Offer a second option at a lower scope.</li>
<li>Day 30: a short check-in. Some projects just move to next season.</li>
</ol>
<p>The first response matters too: the remodeler who calls back the web form in minutes often gets the consult. See ${A("/guides/speed-to-lead-home-services", "speed to lead for home services")}.</p>

<h2>How do remodelers get more referrals?</h2>
<p>Your best leads come from people who've seen your work. Make it easy for them:</p>
<ul>
<li><strong>Past clients:</strong> call or text everyone from the last five years. Ask how the kitchen is holding up, whether there's a next project, and whether they'd leave a Google review.</li>
<li><strong>Designers and showrooms:</strong> kitchen designers, cabinet shops and tile showrooms meet homeowners before they pick a contractor. Bring a photo book of finished jobs and leave cards.</li>
<li><strong>Realtors:</strong> buyers want a bathroom redone before move-in, and sellers want quick updates before listing.</li>
<li><strong>The street:</strong> a short courtesy letter to neighbors before demo day (dumpster dates, work hours, your number) heads off complaints and gets your name in front of people with the same 1990s bathroom.</li>
</ul>
<p>A simple structure for rewards and tracking is in our ${A("/guides/contractor-referral-program", "contractor referral program guide")}.</p>

<h2>What do homeowners check before they call a remodeler?</h2>
<p>Remodeling clients worry about a job that runs over budget, a contractor who disappears halfway, dust everywhere and a punch list that never ends. Your marketing should answer those fears with proof:</p>
<ul>
<li><strong>Project photos with a story:</strong> before, during and after, the town, the timeline. On your website make one page per project type (bathroom, kitchen, basement, walk-in shower conversion) and per main town, showing real jobs.</li>
<li><strong>License and insurance:</strong> show your state license number where your state requires one. If you work on homes built before 1978, ${EPA_RRP()} requires a certified firm for work that disturbs paint. Say you're certified if you are.</li>
<li><strong>Reviews that mention communication, schedule and a clean house:</strong> those answer the fears above better than any claim you make yourself. Clients who lived through a well-run job tend to bring those things up on their own, so don't script it; ${G_REVIEW("Google's review policy")} says businesses shouldn't ask for specific content.</li>
</ul>
<p>The setup for your profile itself is in ${A("/guides/google-business-profile-for-remodelers", "Google Business Profile for remodelers")}.</p>

<h2>How many Google reviews does a remodeling contractor need?</h2>
<p>Use the gap math against the leader in your map pack: reviews needed = their count − yours + 1. Example: they have 70, you have 25 at 4.6. You need 46 more. To reach 4.8: (4.6 × 25 + 5N) ÷ (25 + N) ≥ 4.8, so N = 25 five-star reviews.</p>
<p>Here's where remodeling differs from fast-ticket trades. At 4 finished jobs a month and say half of clients reviewing when asked, you add 2 a month. That's almost two years to close a 46-review gap from new jobs alone. Past clients fix it: 120 clients from the last five years, with say 30% leaving a review, adds 36. The best moment to ask is the final walkthrough, once the punch list is done and the final payment is settled, while they're still showing the room to friends. Check your gap with the ${A("/tools/google-review-calculator", "Google review calculator")}, and get scripts in ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get Google reviews for remodelers")}. Stay inside ${G_REVIEW()}: no gift cards or discounts for reviews, and ask every client, not just the happy ones. Replying to the tough ones is covered in ${A("/guides/remodeling-review-management", "remodeling review management")}.</p>

<h2>Are Local Services Ads, Google Ads and lead sites worth it for remodelers?</h2>
<p><strong>Local Services Ads:</strong> "Bathroom remodeling", "Kitchen remodeling" and "General contractor" are on ${LSA_LIST()} for the United States (checked December 2026). You pay per lead, and ${LSA_CREDITS()} explains which leads aren't charged. A good fit for bath and kitchen specialists with strong reviews.</p>
<p><strong>Google search ads:</strong> work best when you bid on specific projects ("walk-in shower conversion", "kitchen remodel" plus town) and send people to a matching project page, not your home page. ${LOCALIQ()} show a median 2.61% conversion rate for general contractors, against 7.33% for home services overall, so a weak landing page wastes money fast.</p>
<p><strong>Lead sites:</strong> on Angi, the same project request can reach up to five contractors, and a lead is billed whether or not you open or answer it (${ANGI()}). On a $20,000 kitchen, that means a homeowner comparing several bids line by line. Use them to fill a gap, not as the plan. Our ${A("/guides/remodeling-leads-cost", "remodeling leads cost guide")} prices each channel in detail; this page is about which order to use them in.</p>

<h2>A 30/60/90-day plan for a small remodeling company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> list every open estimate and start the follow-up schedule. Contact every past client from five years back. Finish your Google profile with 20+ project photos and start asking for reviews at every walkthrough.</li>
<li><strong>Days 31 to 60:</strong> visit three designers or showrooms and two realtors. Build pages for your top two project types and towns. Order job-site signs and a neighbor letter template.</li>
<li><strong>Days 61 to 90:</strong> if the calendar has room, test Local Services Ads or one tightly targeted Google Ads campaign. Track leads to signed jobs, not just leads. Keep what signs.</li>
</ol>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For remodelers, we build the follow-up that usually slips: instant replies to web forms, estimate follow-up, past-client campaigns and Google review requests after every finished job, in a CRM on HighLevel. If you run Jobber, we connect as an official integration; Housecall Pro connects on its plan that allows integrations, and tools like ServiceTitan connect through Zapier or Make. Packages start at {{PRICE:from}}, month to month. See ${A("/marketing/remodeling", "marketing for remodeling contractors")}, or call (332) 333-1008 and talk to an owner.</p>
`,
    faq: [
      ["What is the best marketing for a remodeling contractor?", "Past clients, referrals from designers, showrooms and realtors, and following up on every estimate. Then a Google profile full of project photos and reviews. Paid ads and bought leads work, but cost far more per signed job."],
      ["Can remodelers use Google Local Services Ads?", "Yes. Bathroom remodeling, kitchen remodeling and general contractor are on Google's Local Services Ads category list for the United States as of December 2026. You pay per lead, not per click."],
      ["How much should a remodeler pay per lead?", "Work from your gross profit and close rate. If a signed job leaves 6,000 dollars of gross profit and 1 in 10 leads signs, even a 300 dollar lead pays back. The limit is usually how many jobs your crews can take, not lead cost."],
      ["Are Angi and other lead sites worth it for remodelers?", "They can fill a gap in the calendar. Shared leads go to several contractors, so expect price comparisons. Exclusive leads cost more but close better. Track leads to signed jobs before buying more."],
      ["How do I get more remodeling referrals?", "Stay in touch with past clients, build relationships with kitchen designers, cabinet and tile showrooms and realtors, and send neighbors a courtesy letter before demo day. Thank referrers when a job signs."],
      ["How long does it take a remodeler to get enough Google reviews?", "From new jobs alone it's slow, often a couple of reviews a month. Asking past clients from the last five years closes the gap much faster."],
      ["How do I market a remodeling business with no money?", "Start with the free list: follow up on every open estimate, contact past clients, ask for a Google review at every final walkthrough, post a finished project to your Google profile each week, and introduce yourself to kitchen designers and realtors."],
      ["Do yard signs work for remodelers?", "They're one of the cheapest ideas for remodelers, because a project runs for weeks in front of neighbors with similar houses. Pair the sign with a courtesy letter before demo day and door hangers when the job wraps, and ask every new lead how they heard of you."],
      ["Is Houzz worth it for remodelers?", "A free Houzz profile with your best project photos is worth setting up, since many remodeling clients browse there. Treat paid Houzz products like any lead source: track leads to signed jobs before you spend more."],
    ],
  },

  // ---------------------------------------------------------------- 3. Pressure washing
  {
    slug: "pressure-washing-marketing-ideas",
    path: "/guides/pressure-washing-marketing-ideas",
    title: "Pressure Washing Marketing Ideas: What Pays per Job",
    description: "Pressure washing marketing ideas ranked by cost per booked job: neighbor offers, repeat customers, Google reviews, commercial accounts, ads and lead sites.",
    h1: "Pressure washing marketing ideas that pay for themselves",
    lede: "The pressure washing marketing ideas that pay best are the cheap, repeatable ones: a neighbor offer on the street you're already washing, a yearly reminder to last year's customers, before-and-after photos on a Google profile with steady reviews, and commercial accounts that book on a schedule. Google Ads and lead sites can work, but on a few-hundred-dollar ticket they leave thin margins, so they come last.",
    eyebrow: "Pressure washing marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want help filling your wash calendar every spring?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pressure washing tickets are small and the work repeats every year, so the best marketing is cheap per job and builds a list. In order: neighbors of today's job, last year's customers, your Google profile with before-and-after photos and reviews, then commercial accounts. Google Ads and lead sites can work on bundled jobs but are thin on a single house wash. When we checked Google's Local Services Ads list in December 2026, it had no pressure washing category.</p></div>

<p>Pressure washing is easy to start, so most towns have a lot of rigs. The companies that do well aren't the ones running the most ads. They're the ones that get the same houses back every spring and fill a street once they're on it. Here are the ideas, ranked, with math you can redo.</p>

<h2>What is a pressure washing customer worth?</h2>
<p>${HCP_PW()} (updated October 28, 2026) shows the middle half of its users' listed prices at $250 to $597 for an exterior house soft wash and $150 to $400 for driveway and concrete washing. For decks it cites third-party cost guides at $100 to $250. Your prices depend on your market and how you price (per square foot, per job or hourly).</p>
<p>A worked example with your own numbers in place of these:</p>
<ul>
<li>Say your average residential job is $350 and 60% is left after chemicals, fuel and labor. That's <strong>$210 gross profit per job</strong>.</li>
<li>Bundle the driveway and the job is maybe $550. Bundles matter more in this trade than almost any other.</li>
<li>A customer who books every year for four years is $1,400 of revenue and $840 of gross profit. That's the number to judge a first-time customer by.</li>
<li><strong>Break-even jobs per month</strong> = monthly spend ÷ gross profit per job. $600 ÷ $210 = about 3 jobs.</li>
</ul>
<p>Our ${A("/tools/maintenance-plan-calculator", "maintenance plan calculator")} shows what a yearly-wash plan is worth across your list.</p>

<h2>Pressure washing marketing ideas ranked by cost per booked job</h2>
<p>Anything marked "say" is an assumption. Track your own numbers for a season and replace them.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Yearly reminder to last year's customers</td><td>Texts, almost free</td><td>Days</td><td>Say 200 customers, 25% rebook = 50 jobs for a few dollars</td><td>Anyone in their second season</td></tr>
<tr><td>Neighbor door hangers and offers</td><td>Say $0.30 a hanger</td><td>Same week</td><td>100 hangers = $30. Two bookings = $15 per job</td><td>Every residential job</td></tr>
<tr><td>Google Business Profile, reviews, before-and-after photos</td><td>Free, your time</td><td>1 to 3 months</td><td>No ad cost</td><td>Everyone</td></tr>
<tr><td>Texting back missed calls</td><td>Tool fee</td><td>Same day</td><td>Say 80 calls in May, 25% missed while the machine runs, 30% would book: 6 jobs × $350 = $2,100 kept</td><td>Owner-operators washing all day</td></tr>
<tr><td>Commercial outreach (property managers, HOAs, restaurants, storefronts)</td><td>Your time</td><td>Weeks to months</td><td>Zero ad cost; one contract can be many visits a year</td><td>Crews who can work nights and weekends</td></tr>
<tr><td>Facebook groups and Nextdoor</td><td>Free</td><td>Days</td><td>Hard to track; ask every caller</td><td>Spring, with a short video</td></tr>
<tr><td>Angi, Thumbtack</td><td>Per lead</td><td>Days</td><td>Say $25 a lead, 1 in 4 books = $100</td><td>First season, few reviews</td></tr>
<tr><td>Google search ads</td><td>Per click</td><td>Days</td><td>${LOCALIQ("LocaliQ")} has no pressure washing category; window cleaning, the closest, had a median $66.69 per lead. At 35% booked, about $191</td><td>Bundled jobs and commercial searches</td></tr>
<tr><td>Service and town pages (SEO)</td><td>Your time or a monthly fee</td><td>3 to 12 months</td><td>Falls as pages rank</td><td>Companies building a brand in one area</td></tr>
<tr><td>Trailer wrap and yard signs</td><td>One-time</td><td>Ongoing</td><td>Ask every caller how they heard</td><td>Rigs parked on busy streets</td></tr>
</tbody>
</table>
<p>The Google Ads row is the warning: about $191 per booked job against $210 gross profit on a single house wash is close to break-even. It works when the booked job is a bundle, a repeat customer or a commercial account. It doesn't work as the only way you get customers.</p>

<h2>Why are the neighbors of today's job your cheapest customers?</h2>
<p>Your results are visible from the street: a bright stripe of clean driveway next to a gray one. And a second house on the same street costs you no drive time and no setup trip.</p>
<ul>
<li>Before you start, knock on two doors either side: "We're washing your neighbor's house today. Want a price for yours while we're set up?"</li>
<li>After, hang door hangers with a before-and-after photo and a same-week neighbor price. Offering a lower price for route-friendly work is fine; just never tie a discount to a review.</li>
<li>Put a yard sign out while you work, with the customer's OK.</li>
</ul>

<h2>How do you get pressure washing customers to book every year?</h2>
<p>Houses and driveways get dirty again. The marketing is mostly a reminder:</p>
<ol>
<li>Save every customer with the date and what you washed.</li>
<li>About 11 months later, text them: "Hi Pat, it's been a year since we washed your house and driveway. Want the same date this spring?"</li>
<li>Offer a yearly plan (house wash every spring, driveway and deck added) at a set price, booked ahead.</li>
<li>Text the whole list before your busy season opens, so your regulars are booked before the spring rush.</li>
</ol>
<p>Customers who went quiet for two years are worth a try too: see ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>How many Google reviews does a pressure washing company need?</h2>
<p>Look at the top three on the map for "pressure washing" in your town. Reviews needed = the leader's count − yours + 1. Example: they have 95, you have 30 at 4.6. You need 66 more. To reach 4.8: (4.6 × 30 + 5N) ÷ (30 + N) ≥ 4.8, so N = 30 five-star reviews. At 50 jobs a month in season and say 1 in 5 customers reviewing when asked, you add 10 a month, so under 7 months, slower in winter. Put in your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>
<p>The best moment to ask is the reveal: walk the customer around, show them the before photo on your phone, and ask if they'd be willing to leave a review. Text the link as you pack up so they can write it when they're ready, in their own words. ${G_REVIEW()} rules out pressuring people to review on the spot, asking for specific wording, rewarding reviews and asking only happy customers. Word-for-word texts are in ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "how to get Google reviews for pressure washing")}, and handling bad ones (a streak on siding, a killed plant) is in ${A("/guides/pressure-washing-review-management", "pressure washing review management")}.</p>

<h2>How does a pressure washing company show up on Google Maps?</h2>
<p>${G_RANK()}. For pressure washing, relevance means listing each service you do: house washing, soft washing, roof cleaning, driveway and concrete cleaning, deck and fence cleaning, commercial and fleet washing. People search the surface: "driveway cleaning near me", "house washing", "roof soft wash". Post before-and-after photos and short videos every week in season. Keep your business name your real name; ${G_GUIDE()} don't allow added service or location words, and a name like "Bright Wash Pressure Washing Soft Washing Roof Cleaning" invites a suspension. The full setup is in ${A("/guides/google-business-profile-for-pressure-washing", "Google Business Profile for pressure washing")}.</p>

<h2>Is commercial pressure washing worth marketing to?</h2>
<p>Often, yes, because commercial work repeats on a schedule: storefronts, dumpster pads, drive-thrus, apartment breezeways, HOA sidewalks. The buyers are different: property managers, HOA boards and facility managers, not homeowners. They want:</p>
<ul>
<li>A certificate of insurance before you start.</li>
<li>Night or early-morning work so customers aren't in the way.</li>
<li>Proof you handle wash water legally. Some cities don't allow it in storm drains: ${PDX_PW()}, for example, prohibit it and describe barriers and vacuum recovery. Check your own city's rules and say how you comply.</li>
</ul>
<p>Make a one-page commercial sheet with photos, insurance and a schedule option, and visit the businesses on your residential routes.</p>

<h2>What about Local Services Ads, Angi and Thumbtack?</h2>
<p>When we checked ${LSA_LIST()} in December 2026, there was no pressure or power washing category. "Window cleaning services" is listed, which only helps if you really offer window cleaning; don't advertise a service to get into a category. ${NINETY9("99 Calls' Q1 2026 report")} does show a pressure washing cost per lead of $26.33 but doesn't say which category those ads ran under, so check what Google offers in your own sign-up before you plan around it. On Angi, a lead is billed once you and the homeowner both show interest, whether or not you open it (${ANGI()}). Thumbtack charges no sign-up or membership fee; you pay when customers contact you, at prices that vary by job and area (${HCP_TT()}). Both help in a first season, when you have few reviews. Once your reviews and repeat list grow, they're usually your most expensive customers. ${NEXTDOOR()} costs nothing and before-and-after posts do well there.</p>

<h2>A 30/60/90-day plan for a one-rig pressure washing company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> finish your Google profile with 15+ before-and-after photos, make your review link and ask at every reveal, print neighbor door hangers, and set up text-back for calls you miss while washing. Plan for the phone: what that costs is in ${A("/guides/pressure-washing-answering-service-cost", "pressure washing answering service cost")}.</li>
<li><strong>Days 31 to 60:</strong> put every past customer in one list with wash dates. Price a yearly plan. Post a video in two local Facebook groups and on Nextdoor. Visit five businesses on your routes with a commercial sheet.</li>
<li><strong>Days 61 to 90:</strong> work out cost per booked job for each channel. If you have room in the calendar, test a small Google Ads campaign aimed at bundles ("house and driveway washing") and commercial work.</li>
</ol>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For pressure washing companies, we run the list-building side: missed-call text-back and AI answering while your machine is running, Google review requests after every job, and yearly reminders and seasonal campaigns to past customers. Missed-call text-back costs {{PRICE:textback}}. If missed calls are your biggest gap, that's a fine place to start. Call our demo line at {{DEMO}} to hear the AI, see ${A("/marketing/pressure-washing", "marketing for pressure washing companies")}, or call (332) 333-1008 and talk to an owner.</p>
`,
    faq: [
      ["What is the best marketing for a pressure washing business?", "The cheapest per job: neighbor door hangers and offers on the street you're washing, a yearly reminder to last year's customers, a Google profile full of before-and-after photos and reviews, and commercial accounts that repeat."],
      ["Can pressure washing companies use Google Local Services Ads?", "When we checked Google's Local Services Ads category list for the United States in December 2026, it had no pressure or power washing category. Window cleaning services is listed, which only applies if you actually offer window cleaning."],
      ["Are Google Ads worth it for pressure washing?", "Sometimes. On a single house wash the cost per booked job can come close to the job's gross profit. Ads work better for bundled jobs, repeat customers and commercial work. Track cost per booked job, not clicks."],
      ["How do I get repeat pressure washing customers?", "Save every customer with the date and services, text them about 11 months later to book the same time, offer a yearly plan, and text your whole list before your busy season opens."],
      ["How do I get commercial pressure washing contracts?", "Visit property managers, HOAs, restaurants and storefronts on your routes with a one-page sheet showing photos, insurance and scheduling. Explain how you handle wash water, since some cities prohibit it in storm drains."],
      ["Do door hangers work for pressure washing?", "Usually, because neighbors can see the clean driveway next to theirs and you're already set up on the street. Add a before-and-after photo and a same-week neighbor price."],
    ],
  },
];
