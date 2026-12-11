// Trade review-management guides, family 2 (added 2026-12-01 from Google Search Console: trade + "review management"
// queries with impressions and 0 clicks, modeled on /guides/electrician-review-management, 67 impressions).
// Intent: a small home-service owner wants the whole review SYSTEM for their trade (getting reviews, replying, watching
// for new and fake ones, staying inside Google's rules) and wants to know whether to DIY it, use the review feature in
// their job software, buy review software or pay a done-for-you service. Each page also does the review gap math for
// that trade's map pack. The "how to get more Google reviews for <trade>" siblings cover ask moments and scripts; these
// pages link them and cover the system around the ask instead.
//
// Queries targeted:
// 1. handyman-review-management: handyman review management, review management for handyman business,
//    handyman reputation management, handyman review software.
// 2. fence-company-review-management: fence company review management, review management for fence companies,
//    fence contractor reputation management, fence company review software.
// 3. deck-builder-review-management: deck builder review management, review management for deck builders,
//    deck company reputation management, deck builder review software.
//
// Sources read 2026-12-01: Google help pages on replying to reviews (business/answer/3474050), reporting reviews and the
// Reviews Management Tool appeal (business/answer/4596773), review notifications (business/answer/7198436), local
// ranking (business/answer/7091), Business Profile guidelines (business/answer/3038177), prohibited and restricted
// content (contributionpolicy/answer/7400114). Vendor pages: NiceJob pricing (Starter $95/mo, Pro $135/mo), GatherUp
// pricing (Local Businesses $99/mo billed annually), Housecall Pro pricing (review management on all plans; Basic $79/mo
// month to month), Jobber pricing (mentions a Reviews add-on, no price shown) and Jobber Reviews page,
// Podium and Birdeye pricing (no prices: quote-based). Job prices: Fixr cost guides for handyman (updated Jan 30, 2025),
// fence installation (updated Jan 31, 2025) and deck building (updated Jan 11, 2023; flagged as dated in the copy).
// Angi, HomeAdvisor and HomeGuide blocked automated reads, so no figures from them are used.
// "Fence contractor" and "Deck builder" category names are not used here (not needed); categories are described.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google sources (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const RANK = (t = "Google's help page on local ranking") => A("https://support.google.com/business/answer/7091", t);
const REPLY = (t = "Google's help page on replying to reviews") => A("https://support.google.com/business/answer/3474050", t);
const REPORT = (t = "Google's page on reporting reviews") => A("https://support.google.com/business/answer/4596773", t);
const NOTIFY = (t = "Google's notification settings") => A("https://support.google.com/business/answer/7198436", t);
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);

// Vendor pages (read 2026-12-01)
const NICEJOB = (t = "NiceJob's pricing page") => A("https://get.nicejob.com/pricing", t);
const GATHERUP = (t = "GatherUp's pricing page") => A("https://gatherup.com/pricing/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const JOBBER_REVIEWS = (t = "Jobber's Reviews page") => A("https://www.getjobber.com/features/reviews/", t);
const PODIUM = (t = "Podium") => A("https://www.podium.com/pricing", t);
const BIRDEYE = (t = "Birdeye") => A("https://www.birdeye.com/pricing/", t);

// Job price sources (read 2026-12-01)
const FIXR_HANDY = (t = "Fixr's handyman cost guide") => A("https://www.fixr.com/costs/handyman", t);
const FIXR_FENCE = (t = "Fixr's fence installation cost guide") => A("https://www.fixr.com/costs/fence-installation", t);
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);

export const guidesTr4 = [
  // ---------------------------------------------------------------- 1. Handyman
  {
    slug: "handyman-review-management",
    path: "/guides/handyman-review-management",
    title: "Handyman Review Management: A Simple System That Works",
    description: "Handyman review management for small shops: the review gap math, asking after many small jobs, replies to minimum-charge complaints, and DIY vs software.",
    h1: "Handyman review management: a simple system for a business built on small jobs",
    lede: "Handyman review management is a short routine: ask every customer once (not every visit), reply to every review within a few days, check weekly for new and fake reviews, and track which of your tasks your reviews actually mention. Most solo handymen can run it free with a review link and a phone reminder. Software or a service starts to pay once you do more visits than you can remember to follow up on.",
    eyebrow: "Handyman reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your handyman reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a handyman sees more different customers than almost any trade, so the raw material for reviews is there. The system is: one ask per customer (regulars and landlords once, not every visit), replies to every review, a weekly 10-minute check, and a short list of the tasks you want reviews to mention. Work out the gap to the top handyman on your map with the math below, and only pay for software if you won't keep the routine up by hand.</p></div>

<p>Handyman work is a stream of small, mixed jobs: a dripping faucet, a door that won't latch, a TV over the fireplace, a rental unit's punch list. That shapes how review management works for you. You have lots of chances to ask, but each job is small enough that the customer forgets you by Friday. And because you do forty kinds of tasks, the reviews that help most are the ones that name the task the next person is searching for.</p>
<p>This page is about the system around the ask: the numbers, replies, monitoring, rules and tools. For the exact moments to ask and word-for-word texts, see ${A("/guides/how-to-get-more-google-reviews-for-handyman", "how to get more Google reviews for your handyman business")}.</p>

<h2>What does handyman review management include?</h2>
<ul>
<li><strong>Asking:</strong> every customer, once, the same way. Regulars and property managers get asked once per person, not once per job.</li>
<li><strong>Replying:</strong> to every review, good and bad. Short, named, specific.</li>
<li><strong>Monitoring:</strong> knowing within a day or two when a new review lands, including ones that aren't about you.</li>
<li><strong>Task coverage:</strong> a handyman-only idea. Keep a list of your 10 most profitable tasks and notice which ones no review mentions yet. That tells you whose job to follow up on next.</li>
<li><strong>Staying inside the rules:</strong> no rewards, no asking only the happy ones, no reviews from family.</li>
</ul>

<h2>What is one review worth to a handyman?</h2>
<p>Start with your own numbers. If you don't track them, here's a public reference: ${FIXR_HANDY()} (updated January 2025) puts the national average handyman project at about $300, with most between $150 and $600 and hourly rates of $50 to $100. Your area and your mix will differ, so swap in your own average ticket.</p>
<table>
<thead><tr><th>Customer type</th><th>Assumption (use yours)</th><th>Worth per year</th></tr></thead>
<tbody>
<tr><td>One-time homeowner</td><td>1 job at $300</td><td>$300</td></tr>
<tr><td>Regular homeowner</td><td>3 visits a year at $300</td><td>$900</td></tr>
<tr><td>Small landlord or property manager</td><td>20 turnover and repair jobs a year at $300</td><td>$6,000</td></tr>
</tbody>
</table>
<p>The point of the table: a review that wins you one landlord is worth twenty one-off jobs. That's why a handyman's review system should make sure every property manager is asked, and why a sloppy reply to a landlord's complaint costs more than it looks.</p>

<h2>How many reviews does a handyman need to catch the top shop on the map?</h2>
<p>Look up the three handyman businesses that show in the map results for "handyman near me" from a customer's address in your main town. Write down their review count and rating. Then do the math:</p>
<ul>
<li><strong>Count gap</strong> = their count minus yours, plus 1.</li>
<li><strong>Five-star reviews to reach a target rating</strong> = solve (your rating × your count + 5 × N) ÷ (your count + N) ≥ target for N.</li>
<li><strong>Months to close it</strong> = gap ÷ (customers per month × share who leave a review when asked).</li>
</ul>
<table>
<thead><tr><th>Worked example</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>38 reviews at 4.4</td></tr>
<tr><td>Top handyman on your map</td><td>112 reviews at 4.8</td></tr>
<tr><td>Count gap</td><td>112 - 38 + 1 = 75 reviews</td></tr>
<tr><td>Five-star reviews to reach 4.8</td><td>(4.4 × 38 + 5N) ÷ (38 + N) ≥ 4.8, so N = 76. Those 76 also put you past their count.</td></tr>
<tr><td>Pace from new jobs</td><td>Say 50 different customers a month and 1 in 5 leaves a review: 10 a month, so about 8 months</td></tr>
<tr><td>Pace with a past-customer push first</td><td>Say 300 customers from the last year and 15% respond: 45 right away, then 31 more at 10 a month, so about 4 months</td></tr>
</tbody>
</table>
<p>The "1 in 5" and "15%" are assumptions to show the method, not industry figures. Track your own for a month and redo it, or plug your numbers into the ${A("/tools/google-review-calculator", "Google review calculator")}. Review count is only one part of ranking: ${RANK()} names relevance, distance and prominence, and says more reviews and positive ratings can help. The map side for handymen is in ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handyman businesses")}.</p>

<h2>Where handyman review systems usually break</h2>
<ul>
<li><strong>The customer you see every month never gets asked.</strong> It feels awkward after the third visit, so nobody does it. Ask once, then never again.</li>
<li><strong>Small jobs never get "closed out".</strong> If your jobs live in texts and a notebook, there's no trigger to send anything. A paid invoice is the cleanest trigger, whether you use an app or not.</li>
<li><strong>Some customers won't tap a link in a text.</strong> Grab bars, stair railings and small safety fixes often go to older homeowners, and some of them would rather not review from a phone. Leave a printed card with a QR code they can use later, on a tablet or computer.</li>
<li><strong>The landlord gets asked per unit.</strong> One person, one ask. Ten texts for ten units reads as spam.</li>
</ul>

<h2>How should a handyman reply to reviews?</h2>
<p>Per ${REPLY()}, the reviewer gets notified when you reply, Google checks replies against its policies before they show, and the customer can still update their review afterward. That last part matters: a calm reply to a fair complaint sometimes turns a 2-star into a 4-star. Handyman complaints cluster around a few things:</p>
<table>
<thead><tr><th>Review says</th><th>What to write back (short)</th></tr></thead>
<tbody>
<tr><td>"Charged me a two-hour minimum for a 20-minute fix"</td><td>Thank them, explain in one line that your minimum covers the drive and setup and was on the quote, and invite them to call. Don't argue the bill in public.</td></tr>
<tr><td>"The caulk (or patch) failed after a month"</td><td>Say you'll come back and look, and once you have, add a line: "We redid it on the 14th." The next reader sees you stand behind small jobs.</td></tr>
<tr><td>"Never called me back about a small job"</td><td>Apologize, say what changed (for example, a text back on every missed call), and leave it there.</td></tr>
<tr><td>"Wouldn't touch my electrical panel"</td><td>Explain that some work needs a licensed trade where you are, and that you turned it down to keep them safe. This reads well to careful buyers.</td></tr>
<tr><td>Five stars, "Dave fixed everything on my list"</td><td>Name two of the tasks back: "Glad the slider and the bathroom fan are sorted, Karen." It shows the next reader what you do.</td></tr>
</tbody>
</table>
<p>Copy-ready wording is in our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What about fake reviews, or reviews meant for another handyman?</h2>
<p>Handyman business names are often generic, so you will sometimes get a review meant for a different company, or one from someone you never worked for. ${POLICY()} bans fake engagement and reviews based on a conflict of interest, such as a competitor. Report the review from your Business Profile or through Google's Reviews Management Tool. ${REPORT()} explains the steps, lets you check the status, and allows a one-time appeal if you disagree with the decision. It also says not to report a review just because you disagree with it or dislike it. Reply politely anyway ("We can't find a job under this name; please call us so we can help"), because readers see the reply long before Google decides. More in ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}.</p>

<h2>Monitoring: a 10-minute weekly check</h2>
<ol>
<li>Turn on "Customer activity" alerts in ${NOTIFY()} so new reviews and photos reach you.</li>
<li>Once a week, compare paid invoices against review requests sent. Anyone missed gets asked.</li>
<li>Reply to every new review.</li>
<li>Tick off which of your top 10 tasks got mentioned. If nobody has mentioned TV mounting this year, ask your next TV-mount customer first.</li>
<li>Write down your count and rating next to the top three handymen on your map. Monthly is fine.</li>
</ol>

<h2>DIY, job software, review software or done-for-you?</h2>
<table>
<thead><tr><th>Option</th><th>Cost (checked December 2026)</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>DIY with your review link</td><td>Free</td><td>Solo handymen doing up to roughly 10 to 15 visits a week who will actually text every customer</td><td>It's the first thing dropped in a busy week</td></tr>
<tr><td>Housecall Pro</td><td>${HCP()} lists review management on all three plans; Basic was listed at $79 a month billed monthly ($59 billed annually) in December 2026</td><td>Handymen who also want scheduling, invoicing and payments</td><td>Paying for a job app just to send review texts</td></tr>
<tr><td>Jobber</td><td>${JOBBER()} mentions a Reviews add-on but listed no price for it in December 2026. ${JOBBER_REVIEWS()} says requests can go out automatically after a completed job or a paid invoice</td><td>Handymen already quoting and invoicing in Jobber</td><td>Ask Jobber what Reviews costs on your plan before you count on it</td></tr>
<tr><td>Standalone review software</td><td>In December 2026, ${NICEJOB()} listed Starter at $95 a month and Pro at $135; ${GATHERUP()} listed $99 a month billed annually for one location; ${PODIUM()} and ${BIRDEYE()} showed no prices (quote-based)</td><td>Shops with someone who will log in weekly</td><td>Another login, and features a one-truck handyman won't use</td></tr>
<tr><td>Done-for-you service</td><td>A monthly fee</td><td>Owners who are on a ladder all day and know they won't keep up</td><td>Make sure requests go straight to Google and nobody filters out unhappy customers</td></tr>
</tbody>
</table>
<p>A quick break-even: say a review tool costs $95 a month and you keep about half of a $300 ticket after labor and materials. That's $150 a job, so the tool pays for itself if it brings in a little under one extra job a month. If you already run a job app, check its review feature first. Our ${A("/guides/handyman-software-reviews", "handyman software reviews")} compare the usual options.</p>

<h2>Rules that trip up handymen</h2>
<ul>
<li><strong>"$20 off your next visit for a review"</strong> is an incentive. ${POLICY()} bans discounts or free services for reviews.</li>
<li><strong>Asking only the customers who seemed happy</strong> is selective solicitation, also banned. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Typing the review on an older customer's phone</strong> makes it your review, not theirs. Leave a card.</li>
<li><strong>Reviews from your helper, your spouse or the guy you sub tile to</strong> fall under the conflict-of-interest rule.</li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/handyman/review-generation", "review generation for handyman businesses")} sends a Google review request automatically after every job and comes with free custom NFC review cards for your tool bag. Every request goes to your Google review page, every customer is asked the same way, and nobody is offered anything. It costs {{PRICE:reviews}}. If you're a solo handyman who will text your own link after every job, you may not need us at all.</p>
`,
    faq: [
      ["What is handyman review management?", "It's a simple routine: ask every customer for a Google review once, reply to every review, check weekly for new or fake reviews, and keep track of which of your tasks your reviews mention. Software or a service can run it, but a solo handyman can do it with a review link and a reminder."],
      ["How many Google reviews does a handyman need?", "Enough to pass the handymen who show above you on the map. Take the top one's count, subtract yours and add one. Then divide by how many reviews you get a month to see how long it will take. A one-time push to past customers usually cuts that time a lot."],
      ["Should I ask regular customers for a review every visit?", "No. Ask a regular once. Asking every visit wears out a good customer. Ask landlords and property managers once per person, not once per unit."],
      ["How do I reply to a review complaining about my minimum charge?", "Thank them, explain in one line that the minimum covers travel and setup and was on the quote, and invite them to call. Keep prices and arguments out of the public reply."],
      ["Is review software worth it for a one-person handyman business?", "Often not at first. If you'll text your Google review link after every paid invoice, that's free and works. Software or a done-for-you service pays off when you're doing more visits than you can remember to follow up on."],
      ["Can I give a discount for a Google review?", "No. Google's policy bans discounts, free services and gifts in exchange for reviews. Ask everyone the same way and offer nothing in return."],
    ],
  },

  // ---------------------------------------------------------------- 2. Fence companies
  {
    slug: "fence-company-review-management",
    path: "/guides/fence-company-review-management",
    title: "Fence Company Review Management: Reviews, Replies, Tools",
    description: "Fence company review management: what one review is worth per install, the map-pack gap math, replies to line and gate complaints, and which tools fit.",
    h1: "Fence company review management: turning each install into a review that sells the next one",
    lede: "Fence company review management means getting a Google review from every install and repair, replying to every review (including the ones about property lines and sagging gates), and keeping a steady flow through the slow months so spring buyers see recent reviews. For most fence companies the cheapest setup is the review feature in their job software plus a late-winter push to last year's customers.",
    eyebrow: "Fence company reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review from every fence job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> fence buyers often collect several estimates and read reviews to decide who digs along their property line. Your review system needs a request after every install and repair (with a photo of the finished run), a reply to every review within a few days, a check for reviews from people who never hired you, and a late-winter push to last season's customers. In the example below, one 1-star review on a 24-review profile takes nine five-star reviews to undo.</p></div>

<p>A fence is a planned, seasonal, visible purchase. Homeowners shop for it in spring and summer, compare bids on material and price, and worry about things they can't check on an estimate: whether the price will hold, whether the crew will hit a buried line, whether the fence ends up on the right side of the property line, whether the gates still latch next year. They read your Google reviews to see if those things went right for someone nearby.</p>
<p>This guide covers the system: numbers, replies, monitoring, rules and tools. The ask moments and scripts for fence jobs are in ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "how to get more Google reviews for fence companies")}.</p>

<h2>What is a fence review worth?</h2>
<p>${FIXR_FENCE()} (updated January 2025) puts a typical fence project at about $4,500, with most between $3,000 and $7,000 and $12 to $35 per linear foot depending on material. Yours could be far from that, so use your own average job.</p>
<table>
<thead><tr><th>Step</th><th>Assumption (swap in yours)</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Average install</td><td>$4,500</td><td></td></tr>
<tr><td>Estimates you win</td><td>Say 3 in 10</td><td>Each estimate request is worth about $1,350 in expected sales</td></tr>
<tr><td>What you keep</td><td>Say 30% after materials and labor</td><td>About $405 of profit per estimate request</td></tr>
<tr><td>Say a review tool costs $95 a month</td><td>4 months = $380, less than $405</td><td>Pays for itself with about one extra estimate request every four months</td></tr>
</tbody>
</table>
<p>That's why reviews matter so much in fencing: the buyer is choosing between bids, and the company with recent reviews that mention the same material in the same subdivision often gets the benefit of the doubt.</p>

<h2>How many reviews does a fence company need to catch the map leader?</h2>
<p>Search "fence company near me" or "fence installation" from an address in your main town and write down the top three results' review counts and ratings. Then:</p>
<table>
<thead><tr><th>Worked example</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>24 reviews at 4.6</td></tr>
<tr><td>Top fence company on the map</td><td>87 reviews at 4.7</td></tr>
<tr><td>Count gap</td><td>87 - 24 + 1 = 64 reviews</td></tr>
<tr><td>Five-star reviews to reach 4.7</td><td>(4.6 × 24 + 5N) ÷ (24 + N) ≥ 4.7, so N = 8</td></tr>
<tr><td>In-season pace</td><td>Say 14 installs and 8 repairs a month, and 3 in 10 customers leave a review: about 6.6 a month, so close to 10 months</td></tr>
<tr><td>With a late-winter push first</td><td>Say 220 customers from the last 18 months and 15% respond: 33 before the season, then 31 more at 6.6 a month, so done by late summer</td></tr>
</tbody>
</table>
<p>The response rates are assumptions to show the method. Measure your own for a month. The rating gap here is small; the count gap is the real fight, and the past-customer list is the fastest way to close it. Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. Reviews are one input to local ranking: ${RANK()} lists relevance, distance and prominence, and says more reviews and positive ratings can help. The rest is in ${A("/guides/how-to-rank-higher-on-google-maps-for-fence-companies", "how to rank higher on Google Maps for fence companies")}.</p>

<h2>What one bad review does to a small fence company</h2>
<p>Say you're at 24 reviews and 4.6, and a homeowner leaves 1 star over where the fence went. Your average drops to (4.6 × 24 + 1) ÷ 25 = about 4.46, which shows as 4.5. Your stars now total 111.4, so to get back to 4.6 you need (111.4 + 5N) ÷ (25 + N) ≥ 4.6, which gives N = 9 five-star reviews. At 6 or 7 a month in season, that's six weeks of work erased by one review. Two lessons: keep the review flow steady so one complaint is a small share, and reply to that 1-star well, because readers judge the reply as much as the complaint.</p>

<h2>Fence company review management: replying to the reviews this trade gets</h2>
<p>Fence complaints often arrive months after the crew leaves, when a gate drops or a post heaves. A reply still counts then: per ${REPLY()}, the customer is told when you reply and can change their review after reading it. Fence reviews have their own patterns:</p>
<table>
<thead><tr><th>Review says</th><th>How to reply</th></tr></thead>
<tbody>
<tr><td>"They put the fence on my neighbor's side"</td><td>Short and calm: you'd like to sort it out, please call. Never argue about surveys, pins or the neighbor in public.</td></tr>
<tr><td>"Gate sags and won't latch" (often months later)</td><td>Offer to come back, then update the reply after: "We reset the gate posts on May 3." A fix shown in public sells the next job.</td></tr>
<tr><td>"Six weeks before they started"</td><td>One line on why (material lead times, utility locates, permits or HOA approval) and how you keep customers updated now. No excuses.</td></tr>
<tr><td>"Price was too high" from someone who got an estimate</td><td>Thank them for considering you, say your quote includes what it includes (posts set in concrete, haul-off, warranty) and leave it. They had a real experience with your estimate, so this one usually stays up.</td></tr>
<tr><td>Five stars with a photo of a cedar privacy fence</td><td>Name the material and the town: "Glad the cedar is doing its job in Maple Grove, Jen." That's what the next buyer searches for.</td></tr>
</tbody>
</table>
<p>More wording in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}.</p>

<h2>Reviews from neighbors and people who never hired you</h2>
<p>Fence work happens on a property line, so fence companies get a kind of review most trades don't: from the neighbor. Sometimes it's fair (your crew blocked their driveway), and sometimes it's a dispute with your customer dragged onto your profile. ${POLICY()} requires reviews to be based on a real experience and bans harassment, conflicts of interest and fake engagement. A neighbor whose driveway your trailer blocked had a real experience: apologize and say what you changed. A review attacking your customer, or one from a competitor or someone with no connection to the job, can be reported. ${REPORT()} walks through flagging it in your profile or the Reviews Management Tool, checking its status and the one-time appeal, and says not to report a review just because you dislike it. Details in ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}.</p>

<h2>A fence company's review calendar</h2>
<ul>
<li><strong>Every job:</strong> the request goes out when the job is marked complete, with a photo of the finished fence if the homeowner wasn't home.</li>
<li><strong>Weekly:</strong> reply to new reviews, check that every completed job got a request, and check "Customer activity" alerts in ${NOTIFY()} are on.</li>
<li><strong>Late winter:</strong> one text to every customer from the last 12 to 18 months, naming their material and the month you built it.</li>
<li><strong>After the first winter (the first freeze-thaw season in cold climates):</strong> a check-in text to last year's installs. Fix any gate that moved. That's how you keep the "sagged after a year" review from ever being written.</li>
<li><strong>Monthly:</strong> your count and rating next to the top three fence companies on the map.</li>
</ul>

<h2>Which review tool fits a fence company?</h2>
<table>
<thead><tr><th>Option</th><th>Cost (checked December 2026)</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>DIY: office texts the review link at day's end</td><td>Free</td><td>A company with an office person and under about 30 jobs a month</td></tr>
<tr><td>Housecall Pro</td><td>Review management is included on every plan on ${HCP()} (December 2026)</td><td>Fence companies already scheduling crews in it</td></tr>
<tr><td>Jobber</td><td>Reviews is an add-on; ${JOBBER()} showed no price for it in December 2026. Per ${JOBBER_REVIEWS()}, a request can go out on its own when the job closes or the invoice is paid</td><td>Fence companies quoting and invoicing in Jobber</td></tr>
<tr><td>Standalone review software</td><td>Listed in December 2026: ${NICEJOB()} Starter $95 and Pro $135 a month; ${GATHERUP()} $99 a month billed annually; ${PODIUM()} and ${BIRDEYE()} by quote only</td><td>Multi-crew companies with someone to run it, or several locations</td></tr>
<tr><td>Done-for-you service</td><td>A monthly fee</td><td>Owners who sell, measure and run crews, and have no one to do follow-up</td></tr>
</tbody>
</table>
<p>Honest take: if your job software already sends review requests, set it up properly (text, straight to Google, same day) before buying anything else. Pay for a separate tool or service only when nobody will run the routine. Fence-specific tools such as Fence Cloud, ArcSite and Visual Fence Pro are built for measuring and quoting, so check whether yours sends review requests before you assume it does. If your customer list is scattered across estimates and texts, start with ${A("/guides/best-crm-for-fence-companies", "the best CRM for fence companies")}.</p>

<h2>Rules that catch fence companies</h2>
<ul>
<li><strong>"Free gate upgrade (or stain) for a 5-star review"</strong> is an incentive, which ${POLICY()} bans.</li>
<li><strong>Asking only the jobs that went smoothly</strong> is selective solicitation. Ask everyone, including the job where the HOA held you up.</li>
<li><strong>Reviews from your supplier rep, your post-hole subcontractor or crew members</strong> are conflicts of interest.</li>
<li><strong>Extra words in your business name</strong> ("Best Cheap Fence Installation Denver") put the reviews themselves at risk. ${GUIDE()} say the name should reflect your real-world name and that adding unnecessary information could get the profile suspended. A suspended profile drops out of sight, and its reviews go with it.</li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/fence-companies/review-generation", "review generation for fence companies")} sends a Google review request automatically after every install and repair, can ask your past customers too, and comes with free custom NFC review cards for crew leads. Every request goes to your Google review page only, and everyone is asked the same way. It costs {{PRICE:reviews}}. For a sense of pace on big outdoor jobs, ${A("/results/presidential-roofing", "Presidential Roofing")} went from 27 to 43 Google reviews in 20 days. If calls are slipping through in spring, see ${A("/guides/fence-company-answering-service-cost", "what an answering service costs a fence company")}.</p>
`,
    faq: [
      ["What is fence company review management?", "It's the system for getting a Google review after every fence install and repair, replying to every review, watching for reviews from neighbors or people who never hired you, and keeping reviews coming through winter so spring buyers see recent ones."],
      ["How many Google reviews does a fence company need?", "Enough to pass the companies above you on the map. Take the top one's count, subtract yours and add one, then divide by the reviews you get a month. A late-winter push to last season's customers usually closes most of the gap fastest."],
      ["Can I remove a review from my customer's neighbor?", "Only if it breaks Google's rules, for example harassment, a conflict of interest or no real experience. If the neighbor had a real problem with your crew, like a blocked driveway, it will likely stay, so reply with an apology and what you changed."],
      ["How should I reply to a review saying the gate sags?", "Offer to come back, do the repair, then update your reply with what you did and when. A visible fix reassures the next buyer more than the complaint worries them."],
      ["Do fence companies need review software?", "Not always. If your job software already sends review requests by text after a completed job, set that up first. Standalone tools or a done-for-you service make sense when nobody in the company will keep the routine going."],
      ["Can I offer a free stain or gate upgrade for a review?", "No. Google bans discounts, gifts and free services in exchange for reviews. Ask every customer the same way and offer nothing."],
    ],
  },

  // ---------------------------------------------------------------- 3. Deck builders
  {
    slug: "deck-builder-review-management",
    path: "/guides/deck-builder-review-management",
    title: "Deck Builder Review Management: Make Every Deck Count",
    description: "Deck builder review management for low-volume, high-ticket builders: review gap math, why one bad review costs so much at 4.9, replies and which tools fit.",
    h1: "Deck builder review management: a review system for a business that builds a few dozen decks a year",
    lede: "Deck builder review management is about making a small number of jobs count: ask every client personally after the final inspection and again after they've used the deck, fill the gaps with repair and staining customers, reply to every review in detail, and keep reviews recent through the winter planning months. You won't win a pure review-count race quickly, so the system leans on recency, photos and detail.",
    eyebrow: "Deck builder reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every deck you build to turn into a review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a deck builder might finish 20 to 40 decks a season, so every client has to be asked, by you, by name. Add repair, board replacement and staining customers to keep reviews coming between builds. Reply to every review with the material and the town. Watch your rating closely: at 4.9, a single 2-star costs you about 29 five-star reviews to undo. And keep reviews coming in winter, because that's when next year's buyers do their reading.</p></div>

<p>Deck work is the opposite of a handyman's. Few jobs, big tickets, long timelines: design, permits, a wait for material, the build, the final inspection. The buyer is usually a couple who has been planning for months, scrolling photos and comparing builders before anyone measures the yard. They worry about permits and inspections, a builder who vanishes mid-season, deposits, boards that cup or gap, and railings that wobble. Your reviews are where they check.</p>
<p>This page covers the review system for deck builders: numbers, replies, monitoring, rules and tools. When exactly to ask, and what to say, is in ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get more Google reviews for deck builders")}.</p>

<h2>What is one deck review worth?</h2>
<p>Use your own average. For a public reference, ${FIXR_DECK()} put the national average deck at about $14,000, with most between $9,000 and $20,000 and $15 to $55 per square foot with labor. That page was last updated in January 2023, so treat it as a rough guide, not today's price.</p>
<table>
<thead><tr><th>Step</th><th>Assumption (use yours)</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Average deck</td><td>Say $15,000</td><td></td></tr>
<tr><td>What you keep</td><td>Say 25% after materials, labor and permits</td><td>$3,750 per deck</td></tr>
<tr><td>Review software at $95 a month</td><td>$1,140 a year</td><td>One extra deck a year pays for it about three times over</td></tr>
<tr><td>Design consults you close</td><td>Say 1 in 4</td><td>Each serious inquiry is worth about $3,750 in expected sales</td></tr>
</tbody>
</table>
<p>With numbers like these, the question isn't whether reviews are worth managing. It's whether you'll do it consistently in July, when you're framing three decks at once.</p>

<h2>How many reviews does a deck builder need?</h2>
<p>Search "deck builder near me" from an address in your main town and note the top three results' counts and ratings.</p>
<table>
<thead><tr><th>Worked example</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>19 reviews at 4.9</td></tr>
<tr><td>Top deck builder on your map</td><td>61 reviews at 4.8</td></tr>
<tr><td>Count gap</td><td>61 - 19 + 1 = 43 reviews</td></tr>
<tr><td>Rating gap</td><td>None: you're already ahead</td></tr>
<tr><td>Pace from new jobs</td><td>Say 28 decks and 20 repair or staining jobs a year, and half leave a review when you ask in person: 24 a year, so about 21 months</td></tr>
<tr><td>With a past-client push first</td><td>Say 80 clients from the last three seasons and 30% respond: 24 now, then 19 more at 2 a month, so about 10 months</td></tr>
</tbody>
</table>
<p>The response rates are assumptions; a client you worked with for months may be more willing than a one-visit customer, but measure yours. The honest conclusion: a low-volume builder catches up on count slowly. So the system should also make each review do more work: recent dates, photos of finished decks, and details like composite or cedar, covered or open, permit pulled and inspection passed. Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. ${RANK()} says ranking depends on relevance, distance and prominence, and that more reviews and positive ratings can help. The ranking side is in ${A("/guides/how-to-rank-higher-on-google-maps-for-deck-builders", "how to rank higher on Google Maps for deck builders")}.</p>

<h2>Why one bad review hurts a high-rated deck builder so much</h2>
<p>At 19 reviews and 4.9, one 2-star drops you to (4.9 × 19 + 2) ÷ 20 = about 4.76, which shows as 4.8. Your stars now total 95.1, so getting back to 4.9 takes (95.1 + 5N) ÷ (20 + N) ≥ 4.9, which gives N = 29 five-star reviews. That's more than a year of reviews at the pace above. Compare a builder at 4.5 on the same 19 reviews: the same 2-star takes them to about 4.38 (shown as 4.4), and about 5 five-star reviews win it back. A high rating on a small count is fragile, which is why deck builders should:</p>
<ul>
<li>Fix problems before the final walk-through, not after the review.</li>
<li>Stay in touch during long waits for permits or material. A client who hears nothing for weeks after paying a deposit is the one likely to write an angry review before the deck is even built.</li>
<li>Ask every client, including the slow and difficult jobs, so your count grows and any one review matters less.</li>
</ul>

<h2>Deck builder review management: how to reply</h2>
<p>For a project that took months, a good reply can bring the client back to revise. That works because, per ${REPLY()}, Google checks your reply against its content policies, tells the reviewer you answered, and lets them change their review afterward. Deck-specific cases:</p>
<table>
<thead><tr><th>Review says</th><th>How to reply</th></tr></thead>
<tbody>
<tr><td>"Took our deposit and we waited three months"</td><td>Acknowledge the wait, explain in one line (permit office, material delays, weather), say how you update clients now, and invite a call. Don't post dates or contract terms.</td></tr>
<tr><td>"Boards are gapping" or "cupping"</td><td>Explain kindly that wood moves with the seasons, and offer to come and look. If it's a real install problem, say you'll fix it.</td></tr>
<tr><td>"Stain peeling after a year"</td><td>Offer to inspect, and explain upkeep without blaming the client.</td></tr>
<tr><td>Written mid-project, angry about delays</td><td>Reply the same day, finish the job well, then ask (once) whether they'd like to update their review now that it's done. No pressure and no offers.</td></tr>
<tr><td>Five stars with an evening photo of a composite deck</td><td>Thank them by name and mention the details: "Glad the lighting on the stairs turned out the way you pictured, Kevin."</td></tr>
</tbody>
</table>
<p>Readers spend real time on deck builders' reviews, and your replies are part of what they read. More wording in our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Keep reviews recent through the winter</h2>
<p>Deck building is seasonal in most of the country, but deck buying isn't: couples plan in winter and book in early spring. If your newest review is from last August, a buyer reading in February may wonder if you're still busy, or still in business. To keep the dates fresh:</p>
<ul>
<li><strong>Space out the past-client push.</strong> Ask a few clients a week from November through March instead of all at once.</li>
<li><strong>Use repair and maintenance work.</strong> Board replacements, railing fixes and fall cleaning-and-sealing jobs are real reviews between builds.</li>
<li><strong>Post photos of finished decks on your profile all winter.</strong> See ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")}.</li>
<li><strong>Turn on "Customer activity" alerts</strong> in ${NOTIFY()} so a winter review gets a reply that week, not in April.</li>
</ul>

<h2>Do deck builders need review software?</h2>
<table>
<thead><tr><th>Option</th><th>Cost (checked December 2026)</th><th>Honest fit</th></tr></thead>
<tbody>
<tr><td>DIY: personal text from the owner</td><td>Free</td><td>Most builders under about 40 decks a year. A calendar reminder for the Monday after each final inspection may be all you need.</td></tr>
<tr><td>Housecall Pro</td><td>Part of every plan, according to ${HCP()} in December 2026</td><td>Builders who also run repairs and staining through it</td></tr>
<tr><td>Jobber</td><td>An add-on with no price shown on ${JOBBER()} in December 2026; ${JOBBER_REVIEWS()} covers automatic requests after a finished job or a paid invoice</td><td>Builders already quoting and invoicing in Jobber</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} listed $95 or $135 a month and ${GATHERUP()} $99 a month billed annually in December 2026; ${PODIUM()} and ${BIRDEYE()} quote each customer</td><td>Larger builders with several crews and an office</td></tr>
<tr><td>Done-for-you service</td><td>A monthly fee</td><td>Owners who sell, design and build, and whose follow-up stops in peak season</td></tr>
</tbody>
</table>
<p>If you build 25 decks a year and will text each client yourself, do that: it's free and more personal than any tool. What a tool or service adds is the stuff that slips: the past-client campaign, replies within a few days, and asks on small repair jobs. For job software options, see ${A("/guides/deck-builder-software-reviews", "deck builder software reviews")}. Design tools such as ArcSite or the Trex and TimberTech deck designers are built for drawing and quoting, so the review ask usually comes from your job app or from you.</p>

<h2>Rules deck builders run into</h2>
<ul>
<li><strong>"10% off staining for a review"</strong> or a free light kit is an incentive, banned by ${POLICY()}.</li>
<li><strong>Your lumberyard rep, composite supplier or subcontractors</strong> have a business relationship with you, which the policy counts as a conflict of interest. Don't ask them.</li>
<li><strong>Asking only the smooth projects</strong> is selective solicitation. Ask the client whose permit took two months too.</li>
<li><strong>Pressuring a client to review on the spot</strong> at the walk-through goes against the spirit of the policy, which says businesses shouldn't require or pressure customers to review while on the premises. Ask, hand over a card and let them do it later.</li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/deck-builders/review-generation", "review generation for deck builders")} sends a Google review request automatically after each finished deck and repair, can ask your past clients too, and comes with free custom NFC review cards for your lead carpenter. Every request goes to your Google review page, every client is asked the same way, and nobody is offered anything. It costs {{PRICE:reviews}}. Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers, close in size to the 80-client list in the example above. If inquiries go unanswered while you're on a build, see ${A("/guides/deck-builder-answering-service-cost", "what an answering service costs a deck builder")}.</p>
`,
    faq: [
      ["What is deck builder review management?", "It's the system for asking every deck client for a Google review after the final inspection, replying to every review, keeping reviews recent through winter, and using repair and staining jobs to add reviews between builds."],
      ["How many Google reviews does a deck builder need?", "Enough to compete with the builders above you on the map. Take the top builder's count, subtract yours and add one, then divide by how many reviews you get a month. Low-volume builders catch up slowly, so recent reviews with photos and details matter as much as the count."],
      ["Why did one bad review drop my rating so much?", "With few reviews, each one carries a lot of weight. At 19 reviews and 4.9, one 2-star brings you to about 4.76, and you would need about 29 five-star reviews to get back to 4.9."],
      ["Should I ask for a review before the final inspection?", "No. Wait until the deck is finished and signed off, then ask again after the family has used it. A review about an open item helps nobody."],
      ["Can I ask a client to update a review written during the project?", "Yes, once, after the job is finished and the issue is fixed, with no pressure and nothing offered. Google lets reviewers edit their reviews at any time."],
      ["Can I offer a discount on staining for a Google review?", "No. Google bans discounts, gifts and free services in exchange for reviews. Ask every client the same way and offer nothing."],
    ],
  },
];
