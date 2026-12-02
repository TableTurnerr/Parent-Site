// Trade review-management guides, batch Tr5 (added 2026-12-01, keyword family 2: "<trade> review management").
// Each page is the WHOLE review system for one trade (ask, reply, watch, stay inside Google's rules, pick a tool),
// built on gap math the owner can redo. The "when and how to ask" detail lives on the sibling
// /guides/how-to-get-more-google-reviews-for-<trade> pages, so these pages summarize it and link there.
//
// Queries targeted and intent:
// 1. cleaning-business-review-management: "cleaning business review management", "review management for cleaning
//    companies", "house cleaning review software". Intent: a cleaning company owner wants a system (or a tool or a
//    service) to get and handle Google reviews from recurring and one-time clients.
// 2. remodeling-review-management: "remodeling contractor review management", "remodeler review management",
//    "reputation management for remodelers". Intent: a remodeler with few, big jobs wants more and better reviews and a
//    plan for handling budget/schedule complaints in public.
// 3. pressure-washing-review-management: "pressure washing review management", "pressure washing review software".
//    Intent: an operator in a crowded, seasonal market wants reviews to keep coming all season and wants to handle
//    damage complaints and suspicious reviews.
//
// Sources read 2026-12-01: Google help pages on replying to reviews (business/answer/3474050), reporting reviews and
// the Reviews Management Tool (business/answer/4596773), notifications (business/answer/7198436), prohibited and
// restricted content (contributionpolicy/answer/7400114), local ranking (business/answer/7091), Business Profile
// guidelines (business/answer/3038177). Job values: Housecall Pro's 2026 house cleaning price guide, Housecall Pro's 2026
// pressure washing pricing guide (price-book data to Sept 2026), Fixr kitchen and bathroom remodeling cost pages
// (updated Jan 27, 2026). Vendor pages: Jobber Reviews and Jobber pricing (Reviews is an add-on, no price shown),
// Housecall Pro pricing (review tools on Basic and up), NiceJob pricing, GatherUp pricing, Birdeye and Podium pricing
// (quote-based), ZenMaid help article on its Service Rating feature (Pro Max plan). Angi and HomeGuide blocked automated
// reads, so no Angi/HomeGuide figures are quoted. Houzz Pro's pricing page did not load, so no Houzz claims are made.
// Category names ("House cleaning service", "Pressure washing service", "Remodeler") as already used in the
// how-to-rank guides. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google sources (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const GUIDE = (t = "Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google's help page on local ranking") => A("https://support.google.com/business/answer/7091", t);
const REPLY = (t = "Google's help page on replying to reviews") => A("https://support.google.com/business/answer/3474050", t);
const REPORT = (t = "Google's help page on reporting reviews") => A("https://support.google.com/business/answer/4596773", t);
const NOTIFY = (t = "Business Profile notifications") => A("https://support.google.com/business/answer/7198436", t);

// Job values (read 2026-12-01)
const HCP_CLEAN = (t = "Housecall Pro's 2026 house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const HCP_PW = (t = "Housecall Pro's 2026 pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const FIXR_KITCHEN = (t = "Fixr's kitchen remodeling cost page") => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_BATH = (t = "Fixr's bathroom remodeling cost page") => A("https://www.fixr.com/costs/bathroom-remodeling", t);

// Vendor pages (read 2026-12-01)
const JOBBER_REVIEWS = (t = "Jobber's Reviews page") => A("https://www.getjobber.com/features/reviews/", t);
const JOBBER_PRICE = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const HCP_PRICE = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const NICEJOB = (t = "NiceJob") => A("https://get.nicejob.com/pricing", t);
const GATHERUP = (t = "GatherUp") => A("https://gatherup.com/pricing/", t);
const BIRDEYE = (t = "Birdeye") => A("https://www.birdeye.com/pricing/", t);
const PODIUM = (t = "Podium") => A("https://www.podium.com/pricing", t);
const ZENMAID = (t = "ZenMaid's help article") => A("https://zenmaid.com/answers/en/articles/9783352-service-rating-feature", t);

export const guidesTr5 = [
  // ---------------------------------------------------------------- 1. Cleaning business
  {
    slug: "cleaning-business-review-management",
    path: "/guides/cleaning-business-review-management",
    title: "Cleaning Business Review Management: Ask, Reply, Watch",
    description: "Cleaning business review management: what a recurring client is worth, how many reviews you need, replies that protect client privacy, and which tools fit.",
    h1: "Cleaning business review management: a system for recurring clients",
    lede: "Cleaning business review management means asking every new client once for a Google review, replying to every review without giving away anything about the client's home, and catching problems before they turn into one-star reviews. Because most of your money comes from clients who stay for months, one review that wins one recurring client is worth far more than one clean.",
    eyebrow: "Cleaning business reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your cleaning reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask each new recurring client once, a few cleans in, and ask one-time clients (deep, move-out, post-construction) the day the job is done. Reply to every review within a few days, and never mention the street, the key, the alarm or the schedule. Fix complaints before you ask. Work out your gap to the top cleaner on the map, then count how many months your current client flow needs to close it. If the answer is "years", ask your past clients once.</p></div>

<p>A house cleaning company lives on trust. People hand you a key or a door code and leave. Before they do, they read what other people wrote about you. Review management for a cleaning business is the routine that keeps those reviews coming, keeps your replies safe, and keeps one bad week from defining you.</p>

<h2>What is cleaning business review management?</h2>
<p>It's three jobs, done every week:</p>
<ul>
<li><strong>Ask.</strong> Every client gets asked, the same way, at a set moment. Recurring clients get asked once, not after every visit.</li>
<li><strong>Reply.</strong> Every review gets a short, human answer. In cleaning, the reply has one extra rule: it must never give a stranger useful information about the client's home.</li>
<li><strong>Watch.</strong> You know the day a new review lands, and you hear about a missed bathroom from the client before Google does.</li>
</ul>
<p>The exact words and timing for asking are in our guide on ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "how to get more Google reviews for a cleaning business")}. This page is the system around it: the math, the replies, the rules and the tools.</p>

<h2>What is one review worth to a cleaning company?</h2>
<p>Price one clean and you underprice a review. ${HCP_CLEAN()} puts a one-time standard clean at $140 to $220 and a move-in or move-out deep clean at $220 to $400, and says recurring clients often pay a lower rate per visit. Prices vary a lot by city and home size, so use your own numbers in the table below.</p>
<table>
<thead><tr><th>Line</th><th>Example (swap in yours)</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Price per biweekly visit</td><td>Say $150</td><td>$150</td></tr>
<tr><td>Visits a year</td><td>26</td><td>$3,900 a year</td></tr>
<tr><td>How long a client stays</td><td>Say 18 months (check your own records)</td><td>About $5,850 per client</td></tr>
<tr><td>Gross margin after cleaner pay and supplies</td><td>Say 35%</td><td>About $2,050 profit per recurring client</td></tr>
</tbody>
</table>
<p>So if your reviews tip even one extra caller a month into becoming a biweekly client, that's 12 new clients a year at about $2,050 each, or roughly $24,600 of profit over their time with you, at these numbers.</p>

<h2>How many Google reviews does a cleaning business need?</h2>
<p>Look up "house cleaning near me" from a client's neighborhood and note the top three businesses on the map. ${RANK()} says local results are based mainly on relevance, distance and prominence, and that more reviews and positive ratings can help your local ranking. You can't change distance. You can change your reviews. Here's the math:</p>
<ul>
<li><strong>Reviews to pass the top competitor</strong> = their count − your count + 1.</li>
<li><strong>Five-star reviews to raise your rating</strong>: solve (your rating × your count + 5 × N) ÷ (your count + N) ≥ target for N.</li>
<li><strong>Months to get there</strong> = the gap ÷ (clients asked per month × the share who leave a review).</li>
</ul>
<table>
<thead><tr><th>Example cleaning company</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>38 reviews at 4.6</td></tr>
<tr><td>Top cleaner on the map</td><td>112 reviews at 4.8</td></tr>
<tr><td>Reviews to pass their count</td><td>112 − 38 + 1 = 75</td></tr>
<tr><td>Five-star reviews to reach 4.8</td><td>(4.6 × 38 + 5N) ÷ (38 + N) ≥ 4.8, so N = 38</td></tr>
<tr><td>Clients asked a month</td><td>12 new recurring clients + 20 one-time cleans = 32</td></tr>
<tr><td>Share who review when asked</td><td>Say 1 in 4 (track your own)</td></tr>
<tr><td>Months from new clients alone</td><td>75 ÷ (32 × 0.25) = about 9 months</td></tr>
<tr><td>With one past-client push first</td><td>150 past clients × 0.25 = about 37 reviews, then 38 ÷ 8 = about 5 more months</td></tr>
</tbody>
</table>
<p>Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. The point of the exercise: your long-time recurring clients are a pile of unasked reviews, and asking them once is usually the fastest way to close the gap.</p>

<h2>How should a cleaning company reply to reviews?</h2>
<p>Per ${REPLY()}, the reviewer is notified when you reply, Google checks replies against its policies, and the client can still change their review after reading your answer. That last part matters: a calm reply plus a re-clean often turns a two-star review into a four.</p>
<p>The cleaning-specific rule: your reply is public and permanent, so never confirm a street, a gate code, where the key is kept, an alarm, or which days the home is empty. "Thanks, Erin, Maria loves your Thursday slot while you're at work" tells a stranger when the house is empty. Write "Thanks, Erin, we'll pass this on to Maria" instead.</p>
<table>
<thead><tr><th>Review says</th><th>Reply with</th><th>Don't</th></tr></thead>
<tbody>
<tr><td>"They skipped the baseboards and the oven."</td><td>Thanks, an apology, and "we've been in touch to come back and finish it." Then actually go back.</td><td>Argue about what the checklist included</td></tr>
<tr><td>"Different cleaner every time."</td><td>Say what you're doing to keep the same team on each home, briefly</td><td>Blame staff turnover or name the cleaner who left</td></tr>
<tr><td>"Charged more than the quote."</td><td>Explain in one line that first deep cleans are priced on the home's condition, and offer to talk</td><td>Post the invoice or the price</td></tr>
<tr><td>"Something broke" or "something went missing."</td><td>"We take this seriously and have contacted you directly." Nothing more in public.</td><td>Deny it, accuse anyone, or name the cleaner</td></tr>
</tbody>
</table>
<p>A missing-item complaint is the one to slow down on. Get the facts from the client and your team, talk to your insurer if you carry bonding or liability coverage, and keep the public reply to one or two sentences. Wording for the other cases is in our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What if a former cleaner or a competitor leaves a review?</h2>
<p>Cleaning companies hire often, so this happens. ${POLICY()} lists conflict of interest as not allowed, and says that can include current or former employment. A review from someone who used to work for you, or from a competing cleaner, can be reported. Reviews from people who were never clients can be reported as fake engagement.</p>
<p>${REPORT()} explains the steps: report the review from your profile, or use the Reviews Management Tool. If Google finds no violation you get one appeal. Google only removes reviews that break its policies, not ones you simply disagree with, so reply calmly as well, in case it stays. More in ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}.</p>

<h2>How do you watch for problems before they become reviews?</h2>
<ul>
<li><strong>Turn on review alerts.</strong> ${NOTIFY()} include alerts when customers leave new reviews. Turn them on for whoever replies.</li>
<li><strong>Give every client a private line back.</strong> End your review text with "if we missed anything, just reply here." A client who can text you about a dusty ceiling fan usually doesn't need to write about it.</li>
<li><strong>Check the first three cleans of every new client.</strong> If a new client is going to be unhappy, you want to hear it in a text after clean two, not read it on Google.</li>
<li><strong>Fix before you ask.</strong> If a client complained this month, sort it out, then ask like you would anyone else. Skipping them for good is gating.</li>
</ul>

<h2>What does Google allow, and what gets you in trouble?</h2>
<p>${POLICY()} bans offering payment, discounts or free services for reviews, discouraging negative reviews, and asking only the clients you expect to be happy. In cleaning, the common slip is "$20 off your next clean for a review." It's against the rules even if you'd give it for any review. Separately, Google's ${GUIDE()} cover how your business name and details must appear. Keep your name the real business name, not "Best House Cleaning Maids Near Me".</p>

<h2>Which cleaning business review software fits?</h2>
<p>Prices below were listed on each vendor's page in December 2026. They change, so check before you buy.</p>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Good at</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>DIY: your review link, texted by you or the team lead</td><td>Free</td><td>Personal, and fine for a solo cleaner</td><td>Stops the week you're short a cleaner</td></tr>
<tr><td>ZenMaid's Service Rating feature</td><td>Needs the Pro Max plan, per ${ZENMAID()}</td><td>Collects a private rating after each appointment; you then send review links as a follow-up</td><td>If you only send the Google link to clients who rated you high, that's gating. Send it to everyone.</td></tr>
<tr><td>Jobber or Housecall Pro</td><td>${JOBBER_REVIEWS()} sends requests at moments like a completed job or a paid invoice; ${JOBBER_PRICE()} lists Reviews as an add-on without a price. ${HCP_PRICE()} lists review tools from its Basic plan ($59 a month billed annually, $79 monthly), as listed on their pricing page in December 2026.</td><td>Already tied to your schedule</td><td>Set it to ask recurring clients once, not after every visit</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} Starter $95 a month; ${GATHERUP()} $99 a month billed annually; ${BIRDEYE()} and ${PODIUM()} quote-based</td><td>Extra features: surveys, widgets, many locations</td><td>Someone has to log in and run it every week</td></tr>
<tr><td>Done-for-you</td><td>A monthly fee</td><td>Requests and replies run without you</td><td>You still have to fix the complaints</td></tr>
</tbody>
</table>
<p>For most small cleaning companies, the best review management software is the one inside the booking or job software you already pay for, set up to ask once per client. Our ${A("/guides/cleaning-business-software-reviews", "cleaning business software reviews")} compare those tools on the jobs side. Reviews also feed your map ranking, which our ${A("/guides/how-to-rank-higher-on-google-maps-for-cleaning-businesses", "Google Maps ranking guide for cleaning businesses")} covers on its own.</p>

<h2>A 15-minute weekly routine</h2>
<ol>
<li>List new clients who've had their first few cleans and one-time jobs finished this week. Check each got one request.</li>
<li>Send one reminder to anyone asked three or more days ago who hasn't reviewed.</li>
<li>Reply to every new review, checking each reply for addresses, codes and schedules before you post.</li>
<li>Read any client texts that came back with a complaint, and book the re-clean.</li>
<li>Write down your count, rating and newest review date next to the top three cleaners near you.</li>
</ol>

<h2>Where we fit</h2>
<p>If you'd rather not run this yourself, TableTurnerr, a small owner-run marketing company, can. For a cleaning company we send one Google review request to each client at the moment you pick (a few cleans in, or the day a deep clean is done), reply to new Google reviews, and give new clients free custom NFC review cards for the team. Requests go to your Google review page only, and every client gets the same ask: no gating, no incentives. Our reviews package costs {{PRICE:reviews}}. Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers, and our ${A("/marketing/cleaning-services/review-generation", "review generation for cleaning companies")} page shows how it's set up for cleaners, as part of our wider ${A("/marketing/cleaning-services", "cleaning business marketing")}.</p>
`,
    faq: [
      ["What is cleaning business review management?", "It's a weekly routine: ask every client once for a Google review at a set moment, reply to every review without revealing anything about the client's home, and watch for complaints so you can fix them first. It can run by hand, inside your job software, through review software, or as a done-for-you service."],
      ["How often should I ask recurring cleaning clients for a review?", "Once. Ask after a few cleans, when they trust the routine and the cleaner. Asking after every visit annoys the clients who pay you most."],
      ["How many Google reviews does a cleaning company need?", "Enough to pass the cleaners that show up first on the map near your clients. Take their review count, subtract yours and add one. Then divide by how many reviews you get a month to see how long it takes."],
      ["Can I give a discount on the next clean for a Google review?", "No. Google's policy bans discounts, free services and gifts in exchange for reviews, even if you'd give them for any review."],
      ["A former cleaner left us a one-star review. Can I get it removed?", "You can report it. Google's policy lists conflict of interest, including current or former employment, as not allowed. Use the report option on your profile or the Reviews Management Tool, and reply calmly in case it stays up."],
      ["What should I never put in a reply to a cleaning review?", "Anything that helps a stranger: the street, the key or code, the alarm, or the days the home is empty. Thank the client by first name and keep it short."],
    ],
  },

  // ---------------------------------------------------------------- 2. Remodeling
  {
    slug: "remodeling-review-management",
    path: "/guides/remodeling-review-management",
    title: "Remodeling Contractor Review Management (2026 Guide)",
    description: "Remodeling contractor review management: why a few detailed reviews beat many short ones, gap math at 2 projects a month, and replies to budget complaints.",
    h1: "Remodeling contractor review management: making a small number of reviews count",
    lede: "Remodeling contractor review management is different from other trades because you finish few jobs and each one is huge. You will rarely win on review count. You win on recency, detail and how you answer the one unhappy client, because people about to spend tens of thousands of dollars read every review and every reply.",
    eyebrow: "Remodeler reviews", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a review system that fits a project business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask once per project, after the punch list is signed off, from the person the client knew. Ask past clients from the last few years once, personally. Don't ask your subs, designers or suppliers to review you: Google counts that as a conflict of interest. Reply to every review, and answer budget and schedule complaints with facts, not numbers. Because one bad review moves a small count a lot, watch your profile weekly and settle disputes before the final invoice, not after.</p></div>

<p>A remodeler might finish two projects a month. A pressure washer might finish two a day. That changes everything about review management. You can't out-ask a high-volume trade, and you don't need to. What you need is a steady trickle of long, specific reviews, and replies that show a careful buyer how you behave when a project goes sideways.</p>

<h2>What is remodeling contractor review management?</h2>
<p>It's the process of getting a review from every finished project, answering every review in public, and protecting a profile where each review carries a lot of weight. For a remodeler that means:</p>
<ul>
<li><strong>One ask per project</strong>, at the right moment, from the owner or project manager.</li>
<li><strong>A reply to every review</strong>, written like you're talking to the next client, because you are.</li>
<li><strong>Weekly monitoring</strong>, because a single one-star review on a profile of 15 shows up for months.</li>
<li><strong>Clean rules</strong>: no credits on the final invoice, no reviews from your trade partners.</li>
</ul>
<p>Timing and scripts for the ask are in ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get more Google reviews for remodelers")}. This page covers the system: what a review is worth, the math, replies, rules and tools.</p>

<h2>What is one review worth to a remodeler?</h2>
<p>${FIXR_KITCHEN()} puts the typical kitchen remodel at about $27,000, with most homeowners paying $15,000 to $45,000. ${FIXR_BATH()} gives $6,000 to $18,000 for a bathroom, with a national average of $12,000. Both were updated January 2026, and both vary a lot by region and finish level.</p>
<table>
<thead><tr><th>Line</th><th>Kitchen</th><th>Bathroom</th></tr></thead>
<tbody>
<tr><td>Typical project price (Fixr, 2026)</td><td>About $27,000</td><td>About $12,000</td></tr>
<tr><td>Gross margin (say 30%, use yours)</td><td>About $8,100</td><td>About $3,600</td></tr>
<tr><td>Close rate on estimates (say 1 in 4, use yours)</td><td>4 estimates per signed job</td><td>4 estimates per signed job</td></tr>
<tr><td>Profit per qualified estimate request</td><td>About $2,025</td><td>About $900</td></tr>
</tbody>
</table>
<p>So every homeowner who reads your reviews and decides not to call costs you, on average, about $900 (bathroom) to $2,000 (kitchen) of profit at these assumptions. Reviews can also move your close rate: a buyer comparing bids can see, in your reviews and replies, how you handled problems on other projects. If you buy leads, compare this with what you pay per lead in our ${A("/guides/remodeling-leads-cost", "remodeling leads cost guide")}.</p>

<h2>How many reviews does a remodeler need, and how long will it take?</h2>
<p>${RANK()} says local results depend on relevance, distance and prominence, and that reviews count toward prominence. Search "kitchen remodeler near me" from the neighborhoods you want, write down the top three, and do the math:</p>
<table>
<thead><tr><th>Example remodeling company</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>19 reviews at 4.7</td></tr>
<tr><td>Top remodeler on the map</td><td>64 reviews at 4.9</td></tr>
<tr><td>Reviews to pass their count</td><td>64 − 19 + 1 = 46</td></tr>
<tr><td>Five-star reviews to reach 4.9</td><td>(4.7 × 19 + 5N) ÷ (19 + N) ≥ 4.9, so N = 38</td></tr>
<tr><td>Projects finished a month</td><td>2</td></tr>
<tr><td>Share who review when asked personally</td><td>Say 60% (track your own)</td></tr>
<tr><td>Months from new projects alone</td><td>46 ÷ (2 × 0.6) = about 38 months</td></tr>
<tr><td>With past clients first</td><td>5 years × 24 projects = 120 past clients; say half review, since older clients answer less often: about 60 reviews, so the gap closes in one campaign</td></tr>
</tbody>
</table>
<p>That 38-month line is the whole lesson. New projects alone won't close a count gap in a reasonable time. Your past clients will, because remodel clients remember you for years. Try your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>Why one bad review hurts a remodeler more</h2>
<p>Small counts are fragile. Run the same average-rating formula backwards:</p>
<ul>
<li>15 reviews, all five stars, then one 1-star: (75 + 1) ÷ 16 = <strong>4.75</strong>.</li>
<li>150 reviews, all five stars, then one 1-star: (750 + 1) ÷ 151 = <strong>4.97</strong>.</li>
</ul>
<p>The same angry client costs a small remodeler a quarter of a star and a big one almost nothing. Two habits follow. First, settle disputes before the final invoice, while you still have a working relationship. Second, keep the trickle of new reviews going, so one bad one gets pushed down the list.</p>

<h2>How to reply to remodeling reviews, including budget and schedule complaints</h2>
<p>Per ${REPLY()}, the reviewer is notified when you reply, replies are checked against Google's policies, and the reviewer can still edit their review. Write for the couple reading it six months from now, who are planning a $40,000 kitchen and looking for how you handle trouble.</p>
<table>
<thead><tr><th>Review says</th><th>A good reply does</th><th>Avoid</th></tr></thead>
<tbody>
<tr><td>"Went way over budget."</td><td>Says changes were agreed in writing as the project went, and offers to go over them by phone</td><td>Posting numbers or listing their change orders</td></tr>
<tr><td>"Took three months longer than promised."</td><td>Owns your part, names outside causes in one line (backordered cabinets, inspection dates) without blaming the client</td><td>A wall of excuses</td></tr>
<tr><td>"Your sub damaged the floor."</td><td>Replies as the company: it's your job and your review. Says how it was put right.</td><td>"That was the flooring sub, not us"</td></tr>
<tr><td>"Never got my estimate."</td><td>Apologizes and invites them to call. This person had a real experience with you, so it will likely stay up.</td><td>Reporting it as fake</td></tr>
<tr><td>A long, glowing five-star review</td><td>Thanks them by first name and mentions one real detail of the project</td><td>Pasting the client's address or budget</td></tr>
</tbody>
</table>
<p>If a dispute is heading to a lien, small claims or a lawyer, keep the public reply to a sentence and get advice before you write more. Anything you post stays. More wording is in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}.</p>

<h2>Can your subs, designers or suppliers review you?</h2>
<p>No, and it's a common mistake in remodeling. ${POLICY()} lists conflict of interest as not allowed, and says that can include contractual relationships and current or former employment. Your tile setter, your cabinet supplier and the designer you split jobs with all count. Reviews from them can be removed, and a profile full of them looks bad to a buyer anyway. The same policy bans paying for reviews "directly or in kind", which covers a credit on the final invoice or a free upgrade. Separately, Google's ${GUIDE()} say your business name must be your real name: "Smith Kitchen Remodeling Bath Remodeling Contractor" is the kind of name that gets profiles suspended.</p>
<p>If a competitor or someone who was never a client leaves a review, ${REPORT()} walks through reporting it from your profile or the Reviews Management Tool, with one appeal if Google finds no violation.</p>

<h2>Which review management tools fit a remodeler?</h2>
<p>Prices were listed on each vendor's page in December 2026.</p>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Fits a remodeler when</th></tr></thead>
<tbody>
<tr><td>Personal text or email from the owner, with your review link</td><td>Free</td><td>You finish a few projects a month. At this volume, doing it by hand is realistic, and it gets the best response.</td></tr>
<tr><td>Your project or job software</td><td>Depends on the tool and plan</td><td>It sends a request when a project is closed out. Check that the trigger is "project complete", not "invoice sent" mid-project.</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} from $95 a month; ${GATHERUP()} $99 a month billed annually; ${BIRDEYE()} and ${PODIUM()} quote-based</td><td>You have several locations or an office person who will run it</td></tr>
<tr><td>Done-for-you service</td><td>A monthly fee</td><td>You want the past-client campaign and replies handled, and you're on jobsites all day</td></tr>
</tbody>
</table>
<p>Honest take: a remodeler finishing two projects a month can run good review management with a calendar reminder and a well-written text. Software earns its cost when you have a past-client list to work through, several project managers who forget to ask, or no time to write replies. Our ${A("/guides/remodeling-software-reviews", "remodeling software reviews")} cover the project tools, and our ${A("/guides/how-to-rank-higher-on-google-maps-for-remodelers", "Google Maps guide for remodelers")} covers categories and photos, which this page leaves out.</p>

<h2>A monthly remodeler review routine</h2>
<ol>
<li>For each project closed this month, confirm the punch list was signed off and the request went out from the person the client knew.</li>
<li>Send one follow-up a week later to anyone who hasn't reviewed, with a photo of their finished room.</li>
<li>Reply to every review. For long reviews, mention one real detail.</li>
<li>Send personal notes to the next ten past clients on your list.</li>
<li>Compare your count, rating and newest review date with the top three remodelers near you.</li>
</ol>

<h2>Where we fit</h2>
<p>Most remodelers can do all of this by hand. If the past-client list and the replies keep slipping, TableTurnerr, a small owner-run marketing team, can take them on: a Google review request when a project closes, one personal-style request to your past clients, replies to new Google reviews, and free custom NFC review cards for final walk-throughs. Every client gets the same request to your Google review page, with no gating and no invoice credits. Our reviews package costs {{PRICE:reviews}}. Presidential Roofing, a project-based contractor in Utah, went ${A("/results/presidential-roofing", "from 27 to 43 Google reviews in 20 days")}; see ${A("/marketing/remodeling/review-generation", "review generation for remodelers")} or our full ${A("/marketing/remodeling", "remodeling marketing")} plan.</p>
`,
    faq: [
      ["What is remodeling contractor review management?", "It's a system for getting a Google review from every finished project, replying to every review, watching your profile weekly and staying inside Google's rules. For remodelers it leans on past clients and detailed reviews, because you finish few projects."],
      ["When should a remodeler ask for a review?", "After the punch list is signed off, not during the project. Ask from the owner or project manager the client knew, then follow up once about a week later."],
      ["How many Google reviews does a remodeling contractor need?", "Compare yourself with the top remodelers on the map near your best clients. Their count minus yours plus one is your gap. At a couple of projects a month, past clients are usually the only quick way to close it."],
      ["Can my subcontractors or suppliers leave us a review?", "No. Google's policy treats contractual relationships as a conflict of interest, and those reviews can be removed. Ask clients only."],
      ["How do I reply to a review that says we went over budget?", "Stay calm, say changes were agreed in writing as the project went, and offer to talk by phone. Don't post numbers or argue change orders in public."],
      ["Can I give a credit on the final invoice for a review?", "No. Google bans payment for reviews directly or in kind, which includes credits, discounts and free upgrades."],
    ],
  },

  // ---------------------------------------------------------------- 3. Pressure washing
  {
    slug: "pressure-washing-review-management",
    path: "/guides/pressure-washing-review-management",
    title: "Pressure Washing Review Management: Reviews All Season",
    description: "Pressure washing review management: the gap math for a crowded map, asking during your busy months, replies to stripes and dead-plant complaints, and tools.",
    h1: "Pressure washing review management: keep reviews coming through the season",
    lede: "Pressure washing review management is about volume and timing. You finish lots of short jobs in a few busy months, often while the customer isn't home, in a market where anyone with a trailer can compete. The system has to ask after every job without slowing you down, answer damage complaints well, and keep your newest review from going stale over the winter.",
    eyebrow: "Pressure washing reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a review after every wash without the busywork?",
    content: `
<div class="callout"><p><strong>Short version:</strong> make the review request part of closing each job, with before-and-after photos for customers who weren't home. Most of your reviews will come in your busy months, so the system has to run when you have no time. Reply to every review, and handle stripes, plant and stain complaints with an offer to come back. Report reviews from people who were never customers. Use the gap math below to see whether one season of asking passes the top washer on your map.</p></div>

<p>Pressure washing has two things going for it on reviews. The result is obvious the moment the surface dries, and you do a lot of jobs. It also has two problems: those jobs bunch up into a few hot months, and your map is full of competitors because starting out costs little. Review management is how you turn the first two into a lead the competition can't match.</p>

<h2>What is pressure washing review management?</h2>
<p>It's a routine that covers four things:</p>
<ul>
<li><strong>Asking</strong> every customer after every job, including the ones who weren't home.</li>
<li><strong>Replying</strong> to every review, with special care on damage complaints.</li>
<li><strong>Watching</strong> for new reviews and for suspicious ones.</li>
<li><strong>Pacing</strong> it across the year so your newest review isn't from last August.</li>
</ul>
<p>The scripts and the best moment for each surface (driveway, house wash, roof) are in ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "how to get more Google reviews for pressure washing")}. This page is the management side: the numbers, the replies and the tools.</p>

<h2>What is a pressure washing customer worth?</h2>
<p>${HCP_PW()} reports what its users listed in their price books in the 12 months to September 2026: the middle half of driveway and concrete jobs ran $150 to $400, and exterior house soft washing ran $250 to $597. Your market may be higher or lower, so use your own average.</p>
<table>
<thead><tr><th>Line</th><th>Example (swap in yours)</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Average ticket (house wash, often with a driveway)</td><td>Say $400</td><td>$400</td></tr>
<tr><td>Customers who book again next year</td><td>Say half, for 2 more years</td><td>About $400 more per customer over time</td></tr>
<tr><td>Value of one new customer</td><td>$400 + $400</td><td>About $800 in revenue</td></tr>
<tr><td>Gross margin after labor, chemicals and fuel</td><td>Say 50%</td><td>About $400 profit per new customer</td></tr>
</tbody>
</table>
<p>Ten extra customers a season from a stronger profile is about $4,000 of profit at these numbers. The real lever is the neighbors: a clean driveway is visible from the street, and a neighbor who checks your reviews before calling is the cheapest lead you'll get.</p>

<h2>How many reviews does a pressure washing company need?</h2>
<p>Search "pressure washing near me" from the neighborhoods you want and write down the top three on the map. ${RANK()} names prominence as one of three main local ranking factors, along with relevance and distance, and says more reviews and positive ratings can help.</p>
<table>
<thead><tr><th>Example pressure washing company</th><th>Numbers</th></tr></thead>
<tbody>
<tr><td>You</td><td>22 reviews at 4.8</td></tr>
<tr><td>Top washer on the map</td><td>89 reviews at 4.9</td></tr>
<tr><td>Reviews to pass their count</td><td>89 − 22 + 1 = 68</td></tr>
<tr><td>Five-star reviews to reach 4.9</td><td>(4.8 × 22 + 5N) ÷ (22 + N) ≥ 4.9, so N = 22</td></tr>
<tr><td>Jobs a month, busy season</td><td>Say 60</td></tr>
<tr><td>Jobs a month, slow season</td><td>Say 15</td></tr>
<tr><td>Share who review when asked</td><td>Say 1 in 5 (track your own)</td></tr>
<tr><td>Reviews a month</td><td>12 in season, 3 out of season</td></tr>
<tr><td>Months to pass</td><td>Starting at the beginning of your busy season: 68 ÷ 12 = under 6 months. Starting in your slow months: much longer.</td></tr>
</tbody>
</table>
<p>The table shows why the start date matters. If you set up your system before the rush, one season of asking can close a big gap. If you wait until the rush is on, you lose weeks of your best review months to setup. Plug in your numbers with the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>How to keep reviews coming all year</h2>
<ul>
<li><strong>Close every job in your app before you pull away.</strong> If the request is tied to "job complete", a job left open is a review never asked for.</li>
<li><strong>Send photos when they're not home.</strong> A before-and-after pair from the same angle is the reason they open the text.</li>
<li><strong>Ask commercial and HOA contacts too.</strong> A property manager who books you for several buildings is one reviewer, asked once, after they've seen the work.</li>
<li><strong>Use the slow months for past customers.</strong> One request to last season's customers who never reviewed keeps your newest review date fresh when job volume drops.</li>
<li><strong>Answer the phone.</strong> Reviews bring calls, and calls come while you're holding a wand. Our ${A("/guides/pressure-washing-answering-service-cost", "pressure washing answering service cost guide")} runs that math.</li>
</ul>

<h2>How to reply to pressure washing reviews, including damage complaints</h2>
<p>Per ${REPLY()}, the reviewer is notified when you reply, Google checks replies against its policies, and the reviewer can update the review afterwards. Damage complaints are where your reply does the most work, because every future customer has the same fear.</p>
<table>
<thead><tr><th>Review says</th><th>A good reply</th><th>Avoid</th></tr></thead>
<tbody>
<tr><td>"Left stripes on my driveway."</td><td>Apologize, say you've arranged to come back, and update the reply once it's re-cleaned</td><td>Explaining surface-cleaner technique in public</td></tr>
<tr><td>"Killed my flower bed."</td><td>Take it offline: "We've reached out to make this right." Then do.</td><td>Arguing about chemical strength or rinse steps</td></tr>
<tr><td>"The rust stain is still there."</td><td>Explain briefly that rust and oil need a separate treatment, and that you've offered it</td><td>"Pressure washing doesn't remove rust, read the quote"</td></tr>
<tr><td>"Rescheduled me twice."</td><td>Own it, mention the rain delays in one line, thank them for their patience</td><td>Blaming the customer's schedule</td></tr>
<tr><td>"Overspray on my car" (from a neighbor)</td><td>Thank them for telling you and ask them to call so you can look at it</td><td>Replying that they weren't the customer</td></tr>
</tbody>
</table>
<p>Ready-made wording for the general cases is in our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What about fake or suspicious reviews?</h2>
<p>In a crowded category you may see a run of one-star reviews from names you can't match to any job. ${POLICY()} bans fake engagement, content posted from several accounts by one person, and reviews based on a conflict of interest, which can include a competitor. ${REPORT()} explains the steps: report from your profile or the Reviews Management Tool, check the status there, and use the one-time appeal if Google finds no violation. Before reporting, search your job records for the name and the address; a "fake" review is sometimes a real customer under a nickname. Reply calmly to anything that stays up: "We can't find a job under this name. Please call us so we can look into it."</p>

<h2>Staying inside Google's rules</h2>
<p>Pressure washers often bundle offers: "leave a review and get 10% off your spring wash." ${POLICY()} bans discounts, payment and free services for reviews, and asking only the customers you think are happy. Keep the review request on its own, separate from next year's booking offer. Don't let your crew review the company, and don't type reviews for customers. And under Google's ${GUIDE()}, your profile name must be your real business name, not "Pressure Washing Soft Wash Roof Cleaning [Town]".</p>

<h2>Which pressure washing review software fits?</h2>
<p>Prices were listed on each vendor's page in December 2026.</p>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Best for</th><th>Trade-off</th></tr></thead>
<tbody>
<tr><td>Your review link texted from your phone with photos</td><td>Free</td><td>Owner-operators doing a few jobs a day</td><td>Falls apart at 60 jobs a month</td></tr>
<tr><td>Jobber Reviews</td><td>An add-on; ${JOBBER_PRICE()} shows no price for it</td><td>Shops already on Jobber. ${JOBBER_REVIEWS()} sends requests after a completed job or a paid invoice and lets you reply from its dashboard.</td><td>Another line on the monthly bill</td></tr>
<tr><td>Housecall Pro</td><td>${HCP_PRICE()} lists review tools from Basic: $59 a month billed annually, $79 monthly</td><td>Shops already on Housecall Pro</td><td>Check how and when your plan sends requests</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} Starter $95, Pro $135 a month; ${GATHERUP()} $99 a month billed annually; ${BIRDEYE()} and ${PODIUM()} quote-based</td><td>Multi-truck or multi-location companies</td><td>Someone has to run it</td></tr>
<tr><td>Done-for-you</td><td>A monthly fee</td><td>Owners who are on the trailer from March to October</td><td>You still own fixing the complaints</td></tr>
</tbody>
</table>
<p>For a one- or two-truck operation, the honest answer is often the review feature in your job software, or just your link and your phone. Our ${A("/guides/pressure-washing-software-reviews", "pressure washing software reviews")} compare the job tools, and our ${A("/guides/how-to-rank-higher-on-google-maps-for-pressure-washing", "Google Maps guide for pressure washing")} covers the category, services and photos.</p>

<h2>A 10-minute weekly routine in season</h2>
<ol>
<li>Check every job closed this week got a request, with photos where the customer wasn't home.</li>
<li>Send one reminder to anyone who hasn't reviewed after three days.</li>
<li>Reply to every new review. Flag damage complaints for a call the same day.</li>
<li>Check for reviews you can't match to a job, and report the ones that break the rules.</li>
<li>Write down your count, rating and newest review date next to the top three on your map.</li>
</ol>

<h2>Where we fit</h2>
<p>When you're on the trailer all season, the asking is what slips. TableTurnerr is a small, owner-run marketing company that can run it for you: a Google review request after each closed job, one request to last season's customers in your slow months, replies to new Google reviews, and free custom NFC review cards for the customers who are home at the end of the job. Every customer gets the same request to your Google review page: no gating, no discounts. Our reviews package costs {{PRICE:reviews}}. Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers; see ${A("/marketing/pressure-washing/review-generation", "review generation for pressure washing")} or our full ${A("/marketing/pressure-washing", "pressure washing marketing")} plan.</p>
`,
    faq: [
      ["What is pressure washing review management?", "It's a routine for asking every customer for a Google review after the job, replying to every review, watching for new and suspicious ones, and pacing it so reviews keep coming through the slow months."],
      ["How many Google reviews does a pressure washing company need?", "Enough to pass the top washers on the map near your customers. Take their count, subtract yours and add one, then divide by how many reviews you get a month. Starting before your busy season makes a big difference."],
      ["Should I send before-and-after photos with the review request?", "Yes, when the customer wasn't home. The photos show the result, so the customer has a reason to open the text and leave a review."],
      ["How do I reply to a review that says I left stripes on the driveway?", "Apologize, offer to come back and re-clean, and update your reply once it's fixed. Don't argue technique in public."],
      ["Can I offer a discount on next year's wash for a review?", "No. Google's policy bans discounts, payment and free services for reviews. Keep the review request separate from any booking offer."],
      ["What do I do about one-star reviews from people who were never customers?", "Check your job records first, then report reviews that break Google's rules from your profile or the Reviews Management Tool. You get one appeal if Google finds no violation. Reply calmly in case they stay up."],
    ],
  },
];
