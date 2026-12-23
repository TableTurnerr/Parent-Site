// Search Console guides, batch 2 (added 2026-11-30). Every page answers queries that already show impressions in
// Google Search Console (28-day data, numbers = impressions) but had no page written for them.
//
// Trade reputation guides (modelled on /guides/electrician-review-management, which earned 67 impressions):
// - landscaping-reputation-management: "landscaping reputation management" 6, "how to get more google reviews for
//   landscaping business" 2. Intent: a landscaping owner wants a system for reviews: recurring maintenance vs one-off
//   installs, seasonality, replies, DIY vs software vs done for you.
// - concrete-contractor-reputation-management: "concrete contractor reputation management" 8, "concrete contractor
//   leads near me" 5, "best concrete driveway service" 7. Intent: a concrete owner wants more reviews and calls; the
//   homeowner side (what people compare in reviews and photos) is covered in its own section.
// - painting-company-reputation-management: "painting company reputation management" 5. Intent: a painting owner
//   wants a review system: before/after photos, color and finish complaints, replies.
//
// "Review not showing" cluster. /guides/google-reviews-not-showing-up (guides4.mjs) is written for the BUSINESS
// OWNER and is our best page; these three cover different intents and all link to it:
// - why-is-my-google-review-not-showing: written for the CUSTOMER whose own review doesn't appear. Queries: "why is my
//   review not showing up on google" 18, "why is my google review not showing" 16, "why isn't my google review showing
//   up" 11, "my google review is not showing up" 11, "why isn t my google review showing" 10, "why won't my google
//   review show up" 8, "why does my google review not show up" 8, "why isn't my review showing on google" 7, "google
//   review not showing" 6, "why my review is not showing on google" 1.
// - cant-see-google-reviews: a VIEWER who can't see reviews at all. Queries: "why can't i see google reviews" 6, "why
//   can't i see google reviews anymore" 3, "can't see google reviews on mobile" 1, "why can t i see new reviews on
//   google" 2, "newest reviews" 1, "google not showing reviews" 1, "missing google reviews" 2, "google my business
//   reviews not showing" 2.
// - google-review-stars-not-showing: stars missing in Search/Maps or for the website, how the rating is worked out,
//   how to check it. Queries: "google review stars not showing" 4, "google review stars" 4, "google star rating" 6,
//   "check google rating" 6, "google rating check" 3, "google rating" 2, "google rating tool" 2.
//
// 2026-12-09: why-is-my-google-review-not-showing and cant-see-google-reviews sharpened (both ~pos 15, 600+ impressions).
// why-is-my = one specific review isn't appearing (reviewer, or the owner it was meant for); cant-see = reviews at all
// (display, app, account, profile level). Added quick triage, Google's own wording/timelines (10313341, re-read
// 2026-12-09), trade-specific prevention ("while on the premises" and "selectively solicit" from 7400114; the
// "unusually high number ... over a short period" pattern from Google's 2022 blog post). Not cited: NiceJob's
// "292M reviews removed" and "API bug" claims (not found on a Google page); anything about Wi-Fi or shared devices is
// labelled as our practice, since Google doesn't publish it.
// Sources below were read 2026-11-30. Left out because Google doesn't say it officially: that new accounts or ALL-CAPS
// reviews get held (forum reports only), any exact hold period for reviewers, how Google rounds the displayed rating,
// Local Services Ads ranking factors beyond "star ratings and number of reviews", whether Jobber's own plans send
// review requests, concrete cure times. TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-11-30)
const POLICY = (t = "Google's prohibited and restricted content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const MISSING = (t = "About missing or delayed reviews") => A("https://support.google.com/business/answer/10313341", t);
const REMOVED = (t = "Google's help page on removed and rejected content") => A("https://support.google.com/contributionpolicy/answer/13780397", t);
const APPEAL = (t = "Google's appeals page") => A("https://support.google.com/maps/answer/16673099", t);
const MAPS_REVIEWS = (t = "Google's help page on writing and editing reviews") => A("https://support.google.com/maps/answer/6230175", t);
const HOW_WORKS = (t = "How reviews on Google Maps work") => A("https://blog.google/products/maps/how-google-maps-reviews-work/", t);
const REPLY = (t = "Google's help page on replying to reviews") => A("https://support.google.com/business/answer/3474050", t);
const SCORE = (t = "Google's help page on review scores") => A("https://support.google.com/business/answer/4801187", t);
const ASPECTS = (t = "reviews for service businesses") => A("https://support.google.com/business/answer/9950987", t);
const RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);
const PHOTOS = (t = "Google's photo guidelines") => A("https://support.google.com/business/answer/6103862", t);
const SNIPPET = (t = "Google's review snippet documentation") => A("https://developers.google.com/search/docs/appearance/structured-data/review-snippet", t);
const REPORT = (t = "report it to Google") => A("https://support.google.com/business/answer/4596773", t);
const LSA = (t = "Reviews and ratings on Local Services Ads") => A("https://support.google.com/localservices/answer/7496631", t);
const LIMITED = (t = "9to5Google reported") => A("https://9to5google.com/2026/02/23/google-maps-limited-view-signed-out/", t);
// Added 2026-12-05 for the stars page: Search Engine Roundtable on the local pack "No reviews" display bug.
const PACK_BUG = (t = "Search Engine Roundtable reported") => A("https://seroundtable.com/google-local-pack-no-reviews-bug-42624.html", t);

// Shared closing section for the three trade guides.
const TRADE_CLOSE = (t) => `
<h2>What we do for ${t.plural}</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and when you call, you talk to an owner. For ${t.plural} we send a Google review request after every job, by text, to Google only, the same way to every customer. We run a one-time request to your past customers, reply to every review, keep your Google Business Profile active, and give new clients free custom NFC review cards for the crew. We connect to Jobber directly, to Housecall Pro on its plan that allows integrations, and to most other tools through Zapier or Make. No software? We import your customer list. Our review service costs {{PRICE:reviews}}. Month to month, no contract.</p>
<p>For example, Cooling Comfort, an HVAC company in Inglewood, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from fewer than 100 past customers, and Presidential Roofing went from 27 to 43 reviews in 20 days. See where you stand against the ${t.single} companies near you with a <a href="/free-google-maps-audit">free Google Maps audit</a>, read about <a href="${t.marketing}">marketing for ${t.plural}</a>, or see <a href="/pricing">all packages</a>.</p>`;

export const guidesGsc2 = [
  // ---------------------------------------------------------------- 1. Landscaping
  {
    slug: "landscaping-reputation-management",
    path: "/guides/landscaping-reputation-management",
    title: "Landscaping Reputation Management: Get More Google Reviews",
    description: "How landscaping companies get more Google reviews: when to ask maintenance vs install clients, beating the spring rush, replies, and DIY vs software vs help.",
    h1: "Landscaping reputation management: how to get more Google reviews",
    lede: "Landscaping reputation management comes down to asking every client for a Google review at the right moment, replying to every review, and keeping new ones coming all year. Ask maintenance clients once, after a few visits; ask install clients at the final walkthrough. Build up reviews in fall and winter so you look busy and trusted when the spring searches start.",
    eyebrow: "Landscaping reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to run your landscaping reviews?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text every client your direct Google review link at the right moment for their kind of work (after the third or fourth maintenance visit, or at the final walkthrough of an install), send one reminder, ask past clients once before spring, and reply to every review within a few days. Ask everyone the same way and never offer anything in return.</p></div>

<h2>Why reviews matter so much for landscapers</h2>
<p>Homeowners hiring a landscaper are trusting a crew to be on their property every week, or to spend real money on a patio, sod or irrigation they'll look at for years. They can't judge that from a price. They read reviews. Reviews also help where you show up: ${RANK()} that more reviews and positive ratings can help a business's local ranking, alongside relevance and distance.</p>
<p>Landscaping has two problems most trades don't. Your best clients, the weekly maintenance accounts, rarely think to leave a review because nothing "happened". And demand is seasonal, so the businesses with fresh reviews when spring searches start pick up the calls. A good reputation system fixes both.</p>

<h2>How to get more Google reviews for a landscaping business</h2>
<p>The method is the same one that works in every trade, adjusted for how landscaping work runs:</p>
<ol>
<li><strong>Get your direct review link.</strong> In your Google Business Profile, choose <em>Ask for reviews</em> and copy the link. Save it somewhere every crew lead can find it.</li>
<li><strong>Ask by text, not email.</strong> Most clients read a text the same day.</li>
<li><strong>Ask at the right moment for the job type</strong> (table below).</li>
<li><strong>Mention the work and the crew lead</strong> in your message. That makes the request feel personal.</li>
<li><strong>Send one reminder</strong> three or four days later. No more.</li>
<li><strong>Ask past clients once</strong>, ideally late winter, before the spring rush.</li>
<li><strong>Reply to every review</strong>, good and bad.</li>
</ol>

<h2>Maintenance clients vs one-off installs: when to ask</h2>
<table>
<thead><tr><th>Type of work</th><th>When to ask</th><th>What to mention in your request</th></tr></thead>
<tbody>
<tr><td>Weekly or biweekly mowing and maintenance</td><td>Once, after the third or fourth visit, or with the first monthly invoice</td><td>The crew lead's name and how the property looks</td></tr>
<tr><td>Spring or fall cleanup</td><td>The same day the cleanup is done</td><td>The cleanup and the haul-away</td></tr>
<tr><td>Patio, walls, hardscape</td><td>At the final walkthrough</td><td>The project by name</td></tr>
<tr><td>Sod, planting, garden beds</td><td>At completion, with care instructions</td><td>The new lawn or beds</td></tr>
<tr><td>Irrigation install or repair</td><td>After the system is tested and you've shown them the controller</td><td>The system and the walkthrough</td></tr>
<tr><td>Commercial or HOA account</td><td>Once the first month is done, to your contact by name</td><td>Working around their tenants or residents</td></tr>
</tbody>
</table>
<p>Don't ask a maintenance client every week. One ask and one reminder per client is enough. If a long-time client never responds, leave it; you can include them in a once-a-year past-client request.</p>

<h2>Use the seasons instead of fighting them</h2>
<ul>
<li><strong>Spring:</strong> searches and calls peak. You're too busy to think about reviews, so make sure requests go out automatically when jobs close.</li>
<li><strong>Summer:</strong> maintenance routes are steady. Ask the clients who signed up in spring, once they've had a few visits.</li>
<li><strong>Fall:</strong> cleanups and installs finish. These clients are happy and the work is fresh. A good time for reviews.</li>
<li><strong>Winter:</strong> the slow season. Send one polite request to every past client from the last year or two, so your profile has recent reviews when spring searches start. It's the cheapest marketing you'll do all year.</li>
</ul>

<h2>Texts you can copy</h2>
<p><strong>To a maintenance client after a few visits:</strong></p>
<div class="callout"><p>"Hi [name], it's [your name] from [company]. Hope the yard's looking good. [Crew lead] and the team have enjoyed taking care of it. If you have a minute, a Google review helps neighbors find us: [link]. Thank you!"</p></div>
<p><strong>After an install:</strong></p>
<div class="callout"><p>"Hi [name], thanks for trusting us with your new [patio/sod/irrigation]. If you're happy with how it turned out, would you leave a quick Google review? [link] – [your name], [company]"</p></div>
<p><strong>To past clients in late winter (send once):</strong></p>
<div class="callout"><p>"Hi [name], it's [your name] from [company]. We did your [job] last year. We're asking past clients for honest Google reviews before the season starts. If you have a minute: [link]. Thanks either way!"</p></div>
<p>More wording in our <a href="/tools/review-request-templates">review request templates</a>. Send the same message to everyone. Don't add "if you were happy" filters.</p>

<h2>List every service on your Google profile</h2>
<p>For some service businesses, Google asks reviewers which jobs you did and shows ratings for parts of the experience. Google's page on ${ASPECTS()} says the job choices come from your services list, your website or a standard list, and that you can add missing job types to your services list. So list them all: mowing, cleanups, mulching, sod, planting, irrigation, hardscaping, snow removal if you do it. More in our <a href="/marketing/landscaping/google-business-profile">Google Business Profile service for landscapers</a>.</p>

<h2>Replying to reviews, including the bad ones</h2>
<p>Every reply is public, and ${REPLY()} says the reviewer is notified when you reply. You need a verified profile to reply. Thank people for good reviews and name the work: "Glad the new beds came through the heat."</p>
<p>The bad reviews landscapers get tend to repeat: a missed visit, a broken sprinkler head, clippings left on the driveway, plants that died. For each:</p>
<ul>
<li><strong>Reply within a few days, calmly.</strong> The next homeowner reads your reply more than the complaint.</li>
<li><strong>Own what's yours.</strong> "You're right, we missed your Tuesday visit after the storm. We should have called."</li>
<li><strong>Explain briefly if there's a fact to add</strong>, like a watering schedule for new plants, without blaming the client.</li>
<li><strong>Take it offline:</strong> give a name and a number. Fix it if you can, then you may ask whether they'd update the review. Don't push.</li>
<li><strong>Report only reviews that break Google's rules</strong> (fake, off-topic, from someone who was never a client). You can't remove a review because it's negative.</li>
</ul>
<p>More examples in <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative Google reviews</a>.</p>

<h2>Stay inside Google's rules</h2>
<p>Under ${POLICY()}, incentivized reviews are removed, including reviews posted for a discount. Reviews from employees, family or competitors count as a conflict of interest. So: no "free mow for a review", no asking only the happy clients, no reviews from your crew.</p>

<h2>DIY, software or done for you?</h2>
<table>
<thead><tr><th>Option</th><th>Good fit when</th><th>What it takes</th></tr></thead>
<tbody>
<tr><td>Do it yourself</td><td>Small crew, under a few hundred clients, an owner who's disciplined about texting</td><td>15 minutes a week, your review link and the texts above</td></tr>
<tr><td>Your job software</td><td>You already run jobs in Jobber or similar and it can send requests when jobs close</td><td>Check your plan, set the trigger, keep client mobile numbers clean</td></tr>
<tr><td>Review software</td><td>You want dashboards and messaging tools and have someone to run them</td><td>A monthly fee plus someone's time each week</td></tr>
<tr><td>Done for you</td><td>The season is too busy to think about reviews</td><td>A service that sends requests, runs past-client campaigns and writes replies</td></tr>
</tbody>
</table>
<p>If you're on Jobber, start with <a href="/guides/jobber-google-reviews">how to get more Google reviews with Jobber</a>. If you're choosing software, read <a href="/guides/best-crm-for-landscapers">the best CRM for landscapers</a>.</p>

<h2>A 15-minute weekly routine for landscapers</h2>
<ol>
<li>Check that every install or cleanup finished this week got a review request.</li>
<li>Check which new maintenance clients hit their third or fourth visit, and ask them.</li>
<li>Send the one reminder to anyone who hasn't reviewed after three or four days.</li>
<li>Reply to every new review.</li>
<li>Add three real photos of this week's work to your Google profile.</li>
<li>Write down your review count and newest review date next to the top three landscapers near you.</li>
</ol>
${TRADE_CLOSE({ plural: "landscapers", single: "landscaping", marketing: "/marketing/landscaping/review-generation" })}`,
    faq: [
      ["How do I get more Google reviews for my landscaping business?", "Text every client your direct Google review link at the right moment: after the third or fourth maintenance visit, or at the final walkthrough of an install. Send one reminder, ask past clients once before spring, and reply to every review."],
      ["When should I ask a weekly maintenance client for a review?", "Once, after a few visits or with the first monthly invoice, when they've seen the property looking good. Don't ask every week; one ask and one reminder is enough."],
      ["What is the best time of year to get landscaping reviews?", "Fall and winter are good times to ask, because installs and cleanups are fresh and you have time. That way your profile has recent reviews when the spring searches start."],
      ["Can I offer a free mow or discount for a review?", "No. Google removes reviews posted in exchange for a discount or anything else, and asking only happy clients isn't allowed either. Ask everyone the same way."],
      ["Should landscapers reply to every Google review?", "Yes. Replies are public and the reviewer is notified. Thank people for good reviews, and answer bad ones calmly with a name and number to sort it out."],
      ["Does TableTurnerr work with Jobber?", "Yes. Jobber is an official integration, so a Google review request can go out when a job is closed. Housecall Pro works on its plan that allows integrations, and most other tools connect through Zapier or Make."],
    ],
  },

  // ---------------------------------------------------------------- 2. Concrete
  {
    slug: "concrete-contractor-reputation-management",
    path: "/guides/concrete-contractor-reputation-management",
    title: "Concrete Contractor Reputation Management: Reviews and Leads",
    description: "How concrete contractors get more Google reviews and more leads: when to ask after a pour, what homeowners look for in reviews, replies to crack complaints.",
    h1: "Concrete contractor reputation management: reviews that bring in leads",
    lede: "Concrete contractor reputation management means getting a Google review from every finished job, replying to every review (especially the \"it cracked\" ones), and showing photos that prove your work holds up. Concrete jobs are big, one-time and visible from the street, so a homeowner comparing contractors leans hard on reviews and photos. Here's how to collect them and turn them into calls.",
    eyebrow: "Concrete reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to run your concrete reviews?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text every customer your direct Google review link when they're first using the new driveway or patio, after the cure time you gave them. Send one reminder, ask past customers once, post real photos of your jobs every month, and reply calmly to every review, including complaints about cracks. Never offer anything for a review and never ask only the happy ones.</p></div>

<h2>Why reputation matters more for concrete contractors</h2>
<p>A driveway, patio or foundation is a big check and a permanent result. Homeowners know a bad pour means cracks, standing water and a tear-out. They also know they can't tell good prep from bad once the slab is down. So they read reviews and look at photos. And because most customers only need concrete once or twice in their lives, you rarely get repeat business to make up for a weak profile. Every lead comes from someone deciding to trust you on a first call.</p>

<h2>How reviews turn into concrete contractor leads near me</h2>
<p>When someone searches "concrete contractor near me" or "concrete driveway near me", Google shows the map first. ${RANK()} that it ranks local results on relevance, distance and prominence, and that more reviews and positive ratings can help a business's local ranking. So reviews do two jobs: they help you show up, and they decide who gets the call once you do.</p>
<p>Compare that with paying for leads:</p>
<table>
<thead><tr><th>Lead source</th><th>What you pay</th><th>What reviews do for it</th></tr></thead>
<tbody>
<tr><td>Your Google Business Profile</td><td>Nothing per lead</td><td>Help you show up on the map and win the call</td></tr>
<tr><td>Local Services Ads</td><td>Per lead</td><td>${LSA("Google says")} star ratings and number of reviews affect how you rank in these ads</td></tr>
<tr><td>Lead sites (Angi, Thumbtack and similar)</td><td>Per lead or per contact, often shared with other contractors</td><td>Reviews there are separate from your Google reviews</td></tr>
<tr><td>Referrals and yard signs</td><td>Nothing per lead</td><td>The neighbor still checks your Google reviews before calling</td></tr>
</tbody>
</table>
<p>Shared leads mean racing other contractors to the phone. A strong Google profile brings people who already picked you. More in <a href="/guides/exclusive-vs-shared-leads">exclusive vs shared leads</a>.</p>

<h2>What homeowners look for when choosing the best concrete driveway service</h2>
<p>Put yourself in the homeowner's chair. When people compare the best concrete driveway service in town, they tend to look for:</p>
<ul>
<li><strong>Recent reviews</strong> that mention driveways, patios or the kind of job they need, not just "great guys".</li>
<li><strong>Photos of finished work</strong>, ideally from the street, so they can picture their own house.</li>
<li><strong>Signs of good prep:</strong> reviews or photos that show base work, forms and reinforcement before the pour.</li>
<li><strong>Clear communication:</strong> showing up when promised, explaining how long before they can drive on it, cleaning up.</li>
<li><strong>How problems were handled:</strong> one complaint with a calm, helpful reply often reassures more than a perfect score.</li>
<li><strong>Older jobs that still look good.</strong> Concrete is judged over years, so a photo of a two-year-old driveway with no cracks is gold.</li>
</ul>
<p>Make all of that easy to find. Post photos of each stage on your Google profile: prep, forms, the pour, the finish, and the job a year later if the customer lets you. ${PHOTOS()} say photos should be in focus, well lit and represent reality, without heavy filters. More ideas in <a href="/guides/google-business-profile-photos-and-posts">Google Business Profile photos and posts</a>.</p>

<h2>When to ask for a review, by concrete job</h2>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What to mention</th></tr></thead>
<tbody>
<tr><td>Driveway</td><td>When they can first drive on it, after the cure time you gave them</td><td>The new driveway and the crew lead</td></tr>
<tr><td>Patio or walkway</td><td>When they can use it, or the first weekend after</td><td>The patio and the finish they chose</td></tr>
<tr><td>Stamped or decorative concrete</td><td>After sealing, when the color and pattern look their best</td><td>The pattern or color</td></tr>
<tr><td>Repair or replacement section</td><td>The same day or the next</td><td>The repair</td></tr>
<tr><td>Foundation, slab or garage floor</td><td>At sign-off or final walkthrough</td><td>The project and the schedule</td></tr>
<tr><td>Commercial or builder work</td><td>At sign-off, to your contact by name</td><td>Meeting their schedule</td></tr>
</tbody>
</table>
<p>The point is to ask when the customer is enjoying the result, not on pour day when they can't even walk on it.</p>

<h2>Texts you can copy</h2>
<p><strong>After a driveway or patio:</strong></p>
<div class="callout"><p>"Hi [name], it's [your name] from [company]. Your new [driveway] should be ready to use now. Thanks for choosing us. If you have a minute, a Google review helps other homeowners find us: [link]. Thank you!"</p></div>
<p><strong>To past customers (send once):</strong></p>
<div class="callout"><p>"Hi [name], it's [your name] from [company]. We poured your [driveway/patio] in [year]. Hope it's holding up well. We're asking past customers for honest Google reviews this month. If you have a minute: [link]. Thanks either way!"</p></div>
<p>The past-customer text is the fastest boost for most concrete companies, because years of happy customers were never asked. Here's a <a href="/guides/ask-past-customers-for-google-reviews">7-day plan for asking past customers</a> without sending everything at once.</p>

<h2>How to reply to "my concrete cracked" and other complaints</h2>
<p>Concrete reviews often turn on cracks, color differences and timing. Your reply is read by every future customer, and ${REPLY()} says the reviewer is notified when you reply. A good reply:</p>
<ul>
<li><strong>Thanks them and stays calm.</strong> Never argue in public.</li>
<li><strong>Explains in plain words, without blaming.</strong> For example, that control joints are cut so concrete cracks there instead of across the slab, or that fresh concrete color evens out as it cures, if those things are true for the job.</li>
<li><strong>Says what you'll do.</strong> "I'd like to come look at it this week. Please call me at [number]."</li>
<li><strong>Follows through.</strong> If you fix it, you may ask whether they'd update the review. Don't pressure them.</li>
</ul>
<p>If a review is fake, from a competitor or from someone who was never a customer, you can ${REPORT()}. A review you simply disagree with stays. More in <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative Google reviews</a>.</p>

<h2>Stay inside Google's rules</h2>
<p>Under ${POLICY()}, reviews posted for a discount or anything else are removed, and reviews from employees, family or competitors are a conflict of interest. Don't offer "$50 off for a review", don't ask only happy customers, and don't have your crew review you. Breaking these rules can cost you the reviews you already have.</p>

<h2>DIY, software or done for you?</h2>
<table>
<thead><tr><th>Option</th><th>Good fit when</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Do it yourself</td><td>You finish a few jobs a week and you'll actually text each customer</td><td>Busy weeks, when requests quietly stop</td></tr>
<tr><td>Your job or estimating software</td><td>It can send a request when a job is closed</td><td>The request going out on pour day, before the customer can use the slab</td></tr>
<tr><td>Review software</td><td>You want dashboards and have someone in the office to run them</td><td>Paying for a tool nobody logs into</td></tr>
<tr><td>Done for you</td><td>You're on job sites all day</td><td>Anyone who offers "review gating" or fake reviews: walk away</td></tr>
</tbody>
</table>
<p>See our <a href="/guides/best-crm-for-concrete-contractors">best CRM for concrete contractors</a> guide if you're choosing software.</p>

<h2>A 15-minute weekly routine</h2>
<ol>
<li>List the jobs customers could start using this week and send each a review request.</li>
<li>Send one reminder to anyone from last week who hasn't reviewed.</li>
<li>Reply to every new review.</li>
<li>Add three photos from this week's jobs to your Google profile, including one of prep work.</li>
<li>Note your review count and newest review date next to the top three concrete contractors near you.</li>
</ol>
${TRADE_CLOSE({ plural: "concrete contractors", single: "concrete", marketing: "/marketing/concrete-contractors" })}`,
    faq: [
      ["How do concrete contractors get more Google reviews?", "Text every customer your direct Google review link when they can first use the new driveway or patio, send one reminder, ask past customers once, and reply to every review. Asking every customer, every time, is what makes the count grow."],
      ["When should I ask for a review after a concrete pour?", "When the customer can enjoy the result: after the cure time you gave them for a driveway, or the first weekend for a patio. Asking on pour day, when they can't use it yet, gets fewer and weaker reviews."],
      ["How do reviews help me get concrete contractor leads near me?", "Google says more reviews and positive ratings can help local ranking, so reviews help you show up on the map. Once you show up, reviews and photos decide who gets the call, without paying per lead."],
      ["What do homeowners look for when choosing a concrete driveway company?", "Recent reviews that mention driveways, real photos of finished work, signs of good prep, clear communication about cure time and cleanup, and calm replies to any complaints."],
      ["How should I reply to a review about cracked concrete?", "Thank them, stay calm, explain in plain words without blaming, for example how control joints work if that applies, and offer to come look. If you fix it, you may ask whether they'd update the review."],
      ["Can I give a discount for a Google review?", "No. Google removes reviews posted in exchange for a discount or anything else. Ask every customer the same way, with nothing attached."],
    ],
  },

  // ---------------------------------------------------------------- 3. Painting
  {
    slug: "painting-company-reputation-management",
    path: "/guides/painting-company-reputation-management",
    title: "Painting Company Reputation Management: Reviews and Replies",
    description: "How painting companies get more Google reviews: when to ask by job type, honest before-and-after photos, and how to reply to color and finish complaints.",
    h1: "Painting company reputation management: reviews, photos and replies",
    lede: "Painting company reputation management means three things: get a Google review from every finished job at the final walkthrough, show honest before-and-after photos, and reply calmly to every review, including complaints about color or finish. Painting is judged by how it looks, so photos and specific reviews do more of the selling than in almost any other trade.",
    eyebrow: "Painting reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to run your painting reviews?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text every customer your direct Google review link right after the final walkthrough and touch-ups, send one reminder, ask past customers once, post honest before-and-after photos every week, and reply to every review within a few days. Never offer anything for a review and never ask only the happy customers.</p></div>

<h2>Why reputation matters so much for painters</h2>
<p>Almost anyone can buy a brush, and homeowners know it. What they're scared of is drips on the floor, sloppy lines, a crew that disappears for days, and a color that looks nothing like the chip. Reviews are how they decide who to trust inside their home. Reviews also help you get found: ${RANK()} that more reviews and positive ratings can help a business's local ranking.</p>
<p>The reviews that sell best are specific: "They painted our two-story exterior in four days, covered every plant, and the trim lines are perfect." That tells the next homeowner exactly what they'll get.</p>

<h2>When to ask for a review, by painting job</h2>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What to mention</th></tr></thead>
<tbody>
<tr><td>Interior rooms</td><td>Right after the final walkthrough, once furniture is back</td><td>The rooms and the clean-up</td></tr>
<tr><td>Full exterior</td><td>After the walkthrough and any touch-ups are done</td><td>The house and how the crew protected the yard</td></tr>
<tr><td>Cabinets</td><td>After doors and hardware are back on and the customer has used the kitchen a few days</td><td>The cabinets and the finish</td></tr>
<tr><td>Deck or fence staining</td><td>When the stain is dry and they can use it</td><td>The deck or fence</td></tr>
<tr><td>Drywall repair and small jobs</td><td>The same day</td><td>The repair</td></tr>
<tr><td>Commercial or property manager work</td><td>At sign-off, to your contact by name</td><td>Working around tenants or business hours</td></tr>
</tbody>
</table>
<p>Never ask before touch-ups are finished. A customer who still sees a missed spot will either not review or mention the spot.</p>

<h2>Before-and-after photos: your best sales tool</h2>
<p>Painting is visual, so your Google profile and website should be full of real before-and-after shots. A few rules that keep them working for you:</p>
<ul>
<li><strong>Same angle, same spot.</strong> Stand where you stood for the "before" photo. Side-by-side pairs sell better than random finished shots.</li>
<li><strong>Daylight, no heavy filters.</strong> ${PHOTOS()} say photos should be well lit and represent reality, without significant alterations or heavy filters. That matters even more for a painter: a filtered photo can make a color look different from what the customer will get.</li>
<li><strong>Show the prep.</strong> Masking, plastic over floors, covered shrubs. Homeowners worry about mess, so show them you don't make one.</li>
<li><strong>Label the job and town</strong> in the caption: "Exterior repaint, two-story colonial, [town]."</li>
<li><strong>Ask permission</strong> before posting photos that show a customer's house number or anything personal.</li>
</ul>
<p>Add a few photos every week. More in <a href="/guides/google-business-profile-photos-and-posts">Google Business Profile photos and posts</a>.</p>

<h2>Texts you can copy</h2>
<p><strong>After an interior or exterior job:</strong></p>
<div class="callout"><p>"Hi [name], thanks for having [crew lead] and the team paint your [rooms/house]. We hope you love it. If you have a minute, a Google review helps other homeowners find us: [link]. Thank you! – [your name], [company]"</p></div>
<p><strong>After cabinets:</strong></p>
<div class="callout"><p>"Hi [name], hope you're enjoying the kitchen now that the cabinets are back together. If you're happy with how they turned out, would you leave a quick Google review? [link] – [your name]"</p></div>
<p><strong>To past customers (send once):</strong></p>
<div class="callout"><p>"Hi [name], it's [your name] from [company]. We painted your [house/rooms] in [year]. We're asking past customers for honest Google reviews this month. If you have a minute: [link]. Thanks either way!"</p></div>
<p>Send the same message to every customer, with no "if you were happy" filter.</p>

<h2>How to reply to color and finish complaints</h2>
<p>Painters get a particular kind of bad review: "the color is wrong", "the sheen is too shiny", "I can see roller marks", "they got paint on my floor". Every reply is public, and ${REPLY()} says the reviewer is notified when you reply. Handle them like this:</p>
<ul>
<li><strong>Thank them and stay calm.</strong> Don't argue about whose fault the color choice was.</li>
<li><strong>Explain gently if it helps.</strong> If it's true for the job, say that colors can look different in different light and on large walls than on a small chip, and that you're happy to look at it together.</li>
<li><strong>Offer a fix.</strong> "We'd like to come back and look at the trim this week. Please call me at [number]." If you have a touch-up policy, mention it.</li>
<li><strong>Keep private details out of it.</strong> No prices, no addresses, no "you signed off on this color".</li>
<li><strong>Follow through.</strong> After you fix it, you may ask whether they'd update the review. Don't push.</li>
</ul>
<p>To avoid the color complaint in the first place, put the exact color name, brand and sheen in writing before you start, and paint a test patch on the wall for big color changes.</p>
<p>For good reviews, thank them and name the work: "Glad the new front door color is getting compliments." Ready-made replies are in our <a href="/tools/review-response-templates">review response templates</a> and <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative Google reviews</a>.</p>

<h2>List every service on your Google profile</h2>
<p>For some service businesses, Google asks reviewers which jobs you did and shows ratings for parts of the experience. Google's page on ${ASPECTS()} says those job choices come partly from your services list, and that you can add missing job types to it. List interior painting, exterior painting, cabinet painting, deck staining, drywall repair and anything else you do.</p>

<h2>Stay inside Google's rules</h2>
<p>Under ${POLICY()}, reviews posted for a discount or anything else are removed, and reviews from employees, family or competitors count as a conflict of interest. So no "free touch-up for a review", no asking only happy customers, and no reviews from your crew.</p>

<h2>DIY, software or done for you?</h2>
<table>
<thead><tr><th>Option</th><th>Good fit when</th><th>What it takes</th></tr></thead>
<tbody>
<tr><td>Do it yourself</td><td>One or two crews, an owner who walks every finished job</td><td>Your review link, the texts above and 15 minutes a week</td></tr>
<tr><td>Your job software</td><td>It can send a request when a job is marked done</td><td>Make sure it fires after touch-ups, not when the crew leaves on day one</td></tr>
<tr><td>Review software</td><td>You want messaging and dashboards and have office help</td><td>A monthly fee and someone to run it</td></tr>
<tr><td>Done for you</td><td>You're bidding and running jobs all day</td><td>A service that sends requests, runs past-customer campaigns and writes replies</td></tr>
</tbody>
</table>
<p>Choosing software? See <a href="/guides/best-crm-for-painters">the best CRM for painters</a>.</p>

<h2>A 15-minute weekly routine for painting companies</h2>
<ol>
<li>Check that every job with a finished walkthrough this week got a review request.</li>
<li>Send the one reminder to anyone who hasn't reviewed after three days.</li>
<li>Reply to every new review.</li>
<li>Post two or three before-and-after pairs to your Google profile.</li>
<li>Note your review count and newest review date next to the top three painters near you.</li>
</ol>
<p>Reviews are one part of getting calls. If you also want more estimates, read about <a href="/guides/house-painting-leads">house painting leads</a>.</p>
${TRADE_CLOSE({ plural: "painting companies", single: "painting", marketing: "/marketing/painting" })}`,
    faq: [
      ["How do painting companies get more Google reviews?", "Text every customer your direct Google review link right after the final walkthrough and touch-ups, send one reminder, ask past customers once, and reply to every review. Asking every customer is what makes the count grow."],
      ["When should a painter ask for a review?", "After the final walkthrough and any touch-ups. For cabinets, wait until the doors are back on and the customer has used the kitchen for a few days."],
      ["Should painters post before-and-after photos on Google?", "Yes. Take both shots from the same spot in daylight, skip heavy filters so colors look true, and caption them with the job and town. Google's photo guidelines say photos should represent reality."],
      ["How do I reply to a review saying the paint color is wrong?", "Thank them, stay calm, explain gently if it helps that colors look different in different light, and offer to come look. Keep prices and private details out of the reply."],
      ["Can I offer a free touch-up for a Google review?", "No. Google removes reviews posted in exchange for anything of value. Offer touch-ups because they're part of good service, not in exchange for a review."],
      ["Do I need review software as a painting contractor?", "Not always. If your job software sends a request after each job and you reply to reviews yourself, that can be enough. Software or a done-for-you service helps when nobody has time to keep it going."],
    ],
  },

  // ---------------------------------------------------------------- 4. Customer: my review isn't showing
  {
    slug: "why-is-my-google-review-not-showing",
    path: "/guides/why-is-my-google-review-not-showing",
    title: "Why Is My Google Review Not Showing Up? 9 Reasons + Fixes",
    description: "Left a Google review that isn't showing up? Why Google holds or rejects reviews, how to check its status, how long to wait, and what to do. For reviewers.",
    h1: "Why is my Google review not showing? 9 reasons and what to do",
    lede: "If your Google review isn't showing up, it's usually because Google's checks held or rejected it, or because it's visible to you but not yet to anyone else. Google checks every review before it's published; most go live within seconds, but some are held or marked \"Not posted\" for breaking a rule, like including a link or phone number. Open your contributions in Google Maps to see its status, then edit it or appeal instead of posting it again.",
    eyebrow: "Google reviews", readMinutes: 10, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Run a business and missing reviews?",
    content: `
<div class="callout"><p><strong>Short version:</strong> open Google Maps, go to your profile and look at your reviews. If yours says "Not posted", "Private" or "Not accepted", Google's checks stopped it. Remove anything that breaks the rules (links, phone numbers, insults, personal details) and repost, or appeal once if you think Google got it wrong. If it shows normally for you but not for others, give it a few days. Don't post the same review over and over or from another account.</p></div>

<p>This page is about one review that someone wrote and that isn't appearing. It's for the person who <em>wrote</em> it, and for the business owner whose customer says "I left you a review". If you can't see any Google reviews at all, read <a href="/guides/cant-see-google-reviews">why you can't see Google reviews</a>. If you own the business and lots of reviews are missing from your profile, read <a href="/guides/google-reviews-not-showing-up">Google reviews not showing up: 12 causes, for business owners</a> instead.</p>

<h2>Quick triage: which problem do you have?</h2>
<table>
<thead><tr><th>Question</th><th>If yes</th></tr></thead>
<tbody>
<tr><td>Is it only this one review that's missing, while other recent reviews of the business show?</td><td>It's almost always about the review or the account that wrote it. Read on from the next section.</td></tr>
<tr><td>Are several recent reviews of the business missing at once?</td><td>It's more likely the business's profile or how reviews were requested. Owners should read the owner section below.</td></tr>
<tr><td>Can the reviewer see it, but the business and other people can't?</td><td>It's still being checked, or it was rejected and only the writer sees it. Check the label (steps below).</td></tr>
<tr><td>Was the business's profile recently merged, suspended or reinstated?</td><td>Google says reviews can take a few days to show after a merge, and some may be removed after a reinstatement (table below).</td></tr>
<tr><td>Was the review written on the business's tablet or phone, or on the spot at the job?</td><td>That's a setup we'd avoid. See "For home-service owners" below.</td></tr>
</tbody>
</table>

<h2>Why is my review not showing up on Google?</h2>
<p>Google explains in ${HOW_WORKS()} that every review goes to its moderation system as soon as it's posted. Machines check the content, the account's history and the place being reviewed. If nothing looks wrong, the review can post within seconds. If something does, it's held, rejected or sent to a person to check. Here are the nine reasons we see, in order of how often they come up:</p>
<table>
<thead><tr><th>#</th><th>Reason</th><th>How you can tell</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>1</td><td>It broke a content rule</td><td>Marked "Not posted" or similar in your profile</td><td>Edit out the problem and repost, or appeal</td></tr>
<tr><td>2</td><td>It's visible to you but not to others</td><td>You see it; a friend doesn't</td><td>Check the status; wait a few days</td></tr>
<tr><td>3</td><td>It's still being checked</td><td>Posted in the last day or two</td><td>Wait</td></tr>
<tr><td>4</td><td>You're looking in the wrong place</td><td>The business's reviews are sorted by "Most relevant"</td><td>Sort the business's reviews by Newest</td></tr>
<tr><td>5</td><td>It's on the wrong listing</td><td>The name or address in your profile isn't the business you meant</td><td>Delete it and review the right listing</td></tr>
<tr><td>6</td><td>Something about your account</td><td>Several of your reviews are missing, or posting is restricted</td><td>Check your Google Account settings; appeal once</td></tr>
<tr><td>7</td><td>Reviews are turned off for that business</td><td>No one can post there right now</td><td>Wait; tell the business</td></tr>
<tr><td>8</td><td>It was removed later</td><td>It showed for a while, then vanished</td><td>Check the status; appeal if eligible</td></tr>
<tr><td>9</td><td>An old app version</td><td>The post failed or never saved</td><td>Update Google Maps and try again</td></tr>
</tbody>
</table>

<h2>How to check if your Google review is live</h2>
<ol>
<li><strong>Open Google Maps</strong> on your phone or computer, signed in with the account you used.</li>
<li><strong>Go to your profile</strong> (tap your picture) and open your reviews, or go to <em>Your contributions</em> and then <em>Reviews</em>, as ${MAPS_REVIEWS()} describes.</li>
<li><strong>Look for a label.</strong> ${REMOVED()} says content removed or rejected for a policy violation may still show in your Maps profile, marked "Not posted", "Private", "Not accepted" or similar.</li>
<li><strong>Check it as someone else would.</strong> Open the business in a private browser window, signed out, or ask a friend to look. Then sort the business's reviews by <em>Newest</em>. The default sort is "Most relevant", so a new review can be far down the list even when it's live.</li>
</ol>

<h2>Why isn't my Google review showing to other people?</h2>
<p>This is the most common version of the problem: you can see your review, but the business or your friends can't. It usually means one of two things. Either the review is still being checked, or it was rejected and is only visible to you, with a label like "Not posted". Look closely at the review in your own profile. If there's a label, it isn't public. If there's no label and it's been more than a few days, try the "check as someone else" step above, because the review may simply be lower down the list than you expected.</p>

<h2>Policy reasons Google won't post a review</h2>
<p>These come from ${POLICY()}. Any one of them can stop a review:</p>
<ul>
<li><strong>Links and contact details.</strong> Website links, email addresses, phone numbers and social media links aren't allowed in reviews. This catches a lot of honest reviewers who add "call them at..." to be helpful.</li>
<li><strong>Conflict of interest.</strong> Reviewing a business you work for or used to work for, one owned by family, a competitor, or a business you have a contract with.</li>
<li><strong>Profanity used to offend.</strong> Swearing to insult or to stress a complaint gets removed. Plain criticism is fine.</li>
<li><strong>Off-topic content.</strong> Reviews must be about your own experience with that business. Political or social commentary and general rants aren't allowed.</li>
<li><strong>Personal information.</strong> Details about private people without their consent, such as someone's phone number or home address.</li>
<li><strong>Incentives.</strong> If the business gave you a discount or anything else for the review, Google removes it, even if your review is honest.</li>
<li><strong>Fake engagement.</strong> Reviews must reflect a real experience. One person using several accounts isn't allowed.</li>
</ul>

<h2>Can my Google account be why my review won't show up?</h2>
<p>It can. Google says its systems ask whether the account has a history of suspicious behavior, and they watch for unusual patterns, like a place getting lots of reviews in a short time. A few things to know:</p>
<ul>
<li><strong>Being a Local Guide doesn't skip the checks.</strong> Google says its systems check every single review.</li>
<li><strong>Your posting can be restricted.</strong> ${APPEAL()} says feature access can be restricted because of past violations, that restrictions show on your Google Account settings page, and that some can be appealed once.</li>
<li><strong>Your name may not be what the business expects.</strong> Reviews show the name on your Google profile. If the business says "we can't find it", tell them the name it's under.</li>
</ul>

<h2>Did I review the wrong business?</h2>
<p>It happens more than you'd think: a business with a similar name, an old listing from a previous address, or a duplicate listing. Open the review in your profile and check the business name and address. If it's the wrong one, delete it and post your review on the right listing. If the business sent you a link, use that, since it goes straight to their review form.</p>

<h2>How long does it take for a Google review to show up?</h2>
<p>Often seconds. Google says reviews with no problems can post within a matter of seconds. When there's a check, Google tells businesses that it might take a few days (see ${MISSING()}). If it's been more than about five days and your review has no label, it's worth checking the other reasons on this page. If it has a label, waiting won't change it.</p>

<h2>What Google itself says, in its own words</h2>
<p>These are the reasons and timelines Google gives businesses on its ${MISSING()} page and in ${HOW_WORKS()}, checked December 2026:</p>
<table>
<thead><tr><th>Situation</th><th>Google's wording</th><th>What it means for you</th></tr></thead>
<tbody>
<tr><td>Review checks</td><td>"this process might take a few days"</td><td>A new review can lag for days without anything being wrong</td></tr>
<tr><td>No problems found</td><td>the review "can post within a matter of seconds"</td><td>A long wait usually means a check, a rejection or a filter</td></tr>
<tr><td>Merged profiles</td><td>"it might take a few days" for reviews from both profiles to show</td><td>Wait a few days before worrying</td></tr>
<tr><td>Old phone or app</td><td>customers with older phones or software "might have trouble"</td><td>Update Google Maps and post again</td></tr>
<tr><td>Removed for a policy violation</td><td>reviews removed for policy violations "won't be restored"</td><td>Waiting won't bring it back. The writer can still appeal once from their Maps profile, per ${APPEAL()}</td></tr>
<tr><td>Profile reinstated after a suspension</td><td>"reviews might be removed after a Business Profile is reinstated"</td><td>Google points owners to its support team for this one</td></tr>
<tr><td>Reviews turned off for a profile</td><td>Google "might temporarily disable" reviews for some profiles or categories</td><td>Nobody can post there until Google turns them back on</td></tr>
<tr><td>Unusual patterns</td><td>an "unusually high number of 1 or 5-star reviews over a short period"</td><td>A burst of reviews is something Google's systems look for</td></tr>
</tbody>
</table>

<h2>What should I do if my Google review isn't showing?</h2>
<ol>
<li><strong>Check the status</strong> in your Maps profile, as above.</li>
<li><strong>If it's marked "Not posted" or similar, fix and repost.</strong> Google says you can review its policies, then edit and repost your content. Take out links, phone numbers, emails, swearing, other people's personal details and anything not about your own experience.</li>
<li><strong>Or appeal, once.</strong> If you think Google got it wrong, ${APPEAL()} says that for most violations you can appeal from your Maps profile page and track it there. Removals can only be appealed once, and editing or deleting the review after you appeal cancels the appeal. So choose: edit, or appeal, not both.</li>
<li><strong>Don't keep reposting.</strong> Posting the same review again and again, or from another account, looks like spam, and one person using several accounts breaks Google's rules.</li>
<li><strong>Update the Google Maps app</strong> if the review never saved. Google says people on older phones or software can have trouble posting.</li>
<li><strong>Tell the business.</strong> They can't publish your review for you, and Google doesn't let them, but they'll want to know, and they may tell you if reviews are turned off for them right now.</li>
</ol>
<p>One more thing to know before you edit: ${MAPS_REVIEWS()} says that when you edit a review, the date of the last edit shows as the post date.</p>

<h2>Why did my Google review disappear after it was posted?</h2>
<p>Google keeps checking after a review goes live. Its systems keep watching for questionable patterns, and Google says reviews are taken down if others report them and they break its review policies. A review can also disappear for a while when the business's profile is merged with another one or comes back from a suspension (Google lists both on its ${MISSING("missing reviews page")}). And Google may temporarily turn off reviews for certain profiles or business categories. Check your profile for a label first; if there's none and the whole business is missing reviews, the problem is probably on the business's side.</p>

<h2>For home-service owners: how to stop customers' reviews getting filtered</h2>
<p>If you run a plumbing, HVAC, roofing or other service business and customers keep saying "I left a review but it's not there", look at how you ask. Google doesn't publish its filter rules, so the list below mixes what ${POLICY("Google's review policy")} says with what we do for our own clients:</p>
<ul>
<li><strong>Space out your requests.</strong> Ask after each job, as jobs finish. Google says its systems watch for a place getting an unusually high number of reviews over a short period. Sending a one-time request to your whole past-customer list on one afternoon creates exactly that.</li>
<li><strong>No bulk text blasts.</strong> If you do ask past customers, send in small batches over a few weeks, not 500 texts at once.</li>
<li><strong>Don't have customers post on the tech's tablet or phone.</strong> Google's policy says businesses shouldn't pressure customers to review "while on the premises", and for a trade the premises is often the customer's own kitchen with your tech standing in it. Send a link they can open later, on their own phone, with their own account.</li>
<li><strong>Don't collect reviews on your office Wi-Fi.</strong> Google doesn't say how it treats several reviews from one network, but its checks look at the account and at patterns. A row of reviews posted from your shop's Wi-Fi or one device is a pattern we'd rather not create.</li>
<li><strong>No incentives, no screening.</strong> Google's policy doesn't allow discounts or anything else for a review, and doesn't allow businesses to "selectively solicit positive reviews". Send the same request to every customer.</li>
<li><strong>Never have staff or family post.</strong> Current or former employment is a conflict of interest under the same policy, and those reviews get removed.</li>
</ul>

<h2>If you're the business owner</h2>
<p>If you run the business and lots of reviews are missing, not just one, the reasons and fixes are different: merged profiles, suspensions and spam filters. Read <a href="/guides/google-reviews-not-showing-up">why Google reviews don't show up, and what to do about each</a>, and if reviews keep vanishing, see <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews the right way</a>.</p>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our <a href="/services/review-generation">review generation service</a> sends every customer the business's direct Google review link after the job, the same way to everyone, with nothing offered in return, so fewer reviews get caught by Google's filters. Business owners can start with a <a href="/free-google-maps-audit">free Google Maps audit</a> or see <a href="/pricing">pricing</a>.</p>`,
    faq: [
      ["Why is my Google review not showing up?", "Usually because Google's checks held or rejected it, or because it's visible to you but not to others yet. Open your reviews in your Google Maps profile and look for a label such as \"Not posted\". Links, phone numbers, insults, conflicts of interest and incentives are common reasons."],
      ["How long does it take for a Google review to show?", "Google says reviews with no problems can post within seconds. When there's a check, Google tells businesses it might take a few days. If it's been about five days, check the review's status in your profile."],
      ["Why can I see my Google review but others can't?", "It's probably still being checked, or it was rejected and is only visible to you. Google says rejected content may still show in your Maps profile marked \"Not posted\", \"Private\" or \"Not accepted\"."],
      ["Should I post my review again?", "Not the same review over and over, and never from another account. If it was marked \"Not posted\", fix what broke the rules and repost, or appeal once. Editing after an appeal cancels it."],
      ["Can I appeal if Google removed my review?", "For most violations, yes. Google says you can appeal from your Maps profile page and track it there, but removals can only be appealed once."],
      ["Can the business remove or hide my review?", "A business can't publish or hide reviews on its own. It can report a review it thinks breaks Google's policy, and Google decides. If a business offered you something for the review, Google may remove it."],
      ["Why did my review disappear after it was posted?", "Google keeps checking reviews after they go live, removes ones that break its policies, and may temporarily turn off reviews for some businesses. Profile merges and reinstatements can also hide reviews for a while."],
      ["Will Google put back a review it removed?", "Google's help page for businesses says reviews removed for policy violations won't be restored. The person who wrote it can appeal once from their Google Maps profile, or fix what broke the rules and post again."],
      ["Should a customer leave a review on the technician's tablet before we leave?", "We'd advise against it. Google's policy says businesses shouldn't pressure customers to review while on the premises. Text the customer your review link after the job so they can post later from their own phone and account."],
    ],
  },

  // ---------------------------------------------------------------- 5. Viewer: can't see reviews at all
  {
    slug: "cant-see-google-reviews",
    path: "/guides/cant-see-google-reviews",
    title: "Why Can't I See Google Reviews Anymore? Causes and Fixes",
    description: "Can't see Google reviews, or the newest ones? Why reviews vanish on mobile or in the browser, how to sort by newest, and when it's Google's side, not yours.",
    h1: "Why can't I see Google reviews? Causes and quick fixes",
    lede: "If you can't see Google reviews, the cause is usually on your end: you're signed out, a browser extension or network is triggering a \"limited view\", the app is out of date, or the reviews are sorted by \"Most relevant\" so new ones are buried. Sometimes it's the business: Google can turn off reviews for a profile for a while. Sign in, sort by Newest, and try another device to find out which.",
    eyebrow: "Google reviews", readMinutes: 8, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Own the business and reviews are missing?",
    content: `
<div class="callout"><p><strong>Short version:</strong> sign in to your Google account, update the Google Maps app, turn off browser extensions, and open the business's reviews again. To see new reviews, tap <em>Sort</em> and choose <em>Newest</em>. If one business shows no reviews on every device, Google may have turned them off for that profile for now, or you're looking at a duplicate listing.</p></div>

<p>This page is for when you can't see reviews at all. If you wrote a review and it isn't showing, read <a href="/guides/why-is-my-google-review-not-showing">why your Google review isn't showing</a>. If you own the business and reviews are missing from your profile, read <a href="/guides/google-reviews-not-showing-up">Google reviews not showing up, for business owners</a>.</p>

<h2>Why can't I see Google reviews? Find your situation</h2>
<table>
<thead><tr><th>What you see</th><th>Likely cause</th><th>Try this</th></tr></thead>
<tbody>
<tr><td>No reviews or photos for any business, and a "limited view" message</td><td>Signed out, unusual traffic on your network, browser extensions, or a Google problem</td><td>Sign in, turn off extensions, switch networks</td></tr>
<tr><td>Reviews show, but not the new ones</td><td>Reviews sorted by "Most relevant"</td><td>Sort by Newest</td></tr>
<tr><td>Can't see Google reviews on mobile, but can on a computer</td><td>Old app version, or you're signed out on the phone</td><td>Update the app; sign in; try the browser</td></tr>
<tr><td>One business shows no reviews anywhere</td><td>Reviews turned off for that profile, a recent merge, or a duplicate listing</td><td>Check the business name and address; try later</td></tr>
<tr><td>The business has vanished from Maps</td><td>The profile may be suspended or removed</td><td>Nothing you can do as a viewer</td></tr>
<tr><td>Many businesses at once, for many people</td><td>A problem on Google's side</td><td>Wait and try later</td></tr>
</tbody>
</table>

<h2>Why can't I see Google reviews anymore?</h2>
<p>If reviews used to show and now don't for any business, look for a "limited view" message. In February 2026, ${LIMITED()} that signed-out users saw a "limited view" of Google Maps that hid reviews, photos and more. Google's pop-up said it could appear if Maps was having issues, if unusual traffic was detected on your network, or if browser extensions were interfering, and suggested signing in. Within days, the report says, full reviews were visible again to signed-in and signed-out users.</p>
<p>Even though that episode ended, the same message can still appear for the reasons Google listed. So:</p>
<ol>
<li><strong>Sign in</strong> to your Google account in the browser or app.</li>
<li><strong>Turn off browser extensions</strong>, especially ad blockers and privacy tools, or try a different browser.</li>
<li><strong>Switch networks.</strong> A VPN, a work network or shared public Wi-Fi can look like "unusual traffic". Try your phone's data instead.</li>
</ol>

<h2>Why can't I see new reviews on Google?</h2>
<p>This is usually just sorting. On a business's reviews, Google shows "Most relevant" first, not newest. To see the newest reviews:</p>
<ol>
<li>Open the business on Google Maps or in Google Search.</li>
<li>Go to the <em>Reviews</em> tab.</li>
<li>Tap <em>Sort</em> and choose <em>Newest</em>.</li>
</ol>
<p>Two more reasons a new review might not be there yet. Google checks every review before it's published, and tells businesses this might take a few days (see ${MISSING()}). And the overall star score can lag: ${SCORE()} says that after a new review, it may take up to 2 weeks for the score to update.</p>

<h2>Can't see Google reviews on mobile?</h2>
<p>Reviews can look different in the Google Maps app, the Google app and your phone's browser. If they're missing on your phone:</p>
<ul>
<li><strong>Update Google Maps.</strong> Google says older phones and software can have trouble with reviews.</li>
<li><strong>Check you're signed in</strong> in the app you're using. Being signed in on the computer doesn't sign you in on the phone.</li>
<li><strong>Try the other app.</strong> If the Google app doesn't show reviews, open the business in Google Maps, or the other way round.</li>
<li><strong>Try your phone's browser</strong> at maps.google.com.</li>
<li><strong>Switch off a VPN</strong> or Wi-Fi and use mobile data.</li>
</ul>
<p>These are standard troubleshooting steps, not a Google guarantee. If reviews show on another device, the problem is your phone or app; if they're missing everywhere, it's the business or Google.</p>

<h2>Google not showing reviews for one business</h2>
<p>If every other business shows reviews but one doesn't, the reason is usually on the business's profile. Google's ${MISSING()} page lists several:</p>
<ul>
<li><strong>Reviews turned off for now.</strong> Google says it may temporarily turn off reviews and other user content for certain profiles or business categories, to protect business owners.</li>
<li><strong>A recent merge.</strong> When two profiles are merged, Google says it might take a few days for reviews from both to show on Search and Maps.</li>
<li><strong>A recent reinstatement.</strong> Google says reviews are sometimes removed after a profile comes back from a suspension.</li>
<li><strong>Schools.</strong> Google says reviews and ratings are removed and turned off for profiles whose main category is a school for students aged 6 to 18.</li>
</ul>
<p>Also check you have the right listing. A business can have an old listing at a previous address, or a duplicate with a slightly different name. Compare the address and phone number with what you know.</p>

<h2>Missing Google reviews: is Google having a problem?</h2>
<p>Sometimes, yes. If reviews disappear for many businesses at once, and other people say the same thing, it's on Google's side and usually clears up without anyone doing anything. Google doesn't publish a status page for Maps reviews, so the quickest check is to look at another business you know has reviews. If those are missing too, wait a few hours and try again.</p>

<h2>Owners: quick triage when you can't see your reviews</h2>
<p>If it's your own business and reviews you know you had aren't showing, sort it out in this order:</p>
<ol>
<li><strong>Check signed out.</strong> Open your profile in a private window. If reviews show there, it's your device, browser or account, and the fixes above apply.</li>
<li><strong>Is it one review or many?</strong> One missing review is usually about that review or the customer's account; see the guide linked at the top of this page. Many at once points at your profile.</li>
<li><strong>Did something happen to the profile?</strong> After a merge, Google says reviews from both profiles might take a few days to show. After a suspension, Google says "reviews might be removed after a Business Profile is reinstated" and points owners to its support team (see ${MISSING()}).</li>
<li><strong>Did the count drop by a few?</strong> Google says reviews removed for policy violations won't be restored. That often follows a burst of requests, reviews posted on a company device, or offers in exchange for reviews. Spreading requests out over time and sending every customer the same link, with nothing offered, keeps that from happening again; ${POLICY("Google's policy")} doesn't allow incentives or selectively asking happy customers.</li>
</ol>

<h2>Google My Business reviews not showing (for owners)</h2>
<p>If you own the business and reviews aren't showing on your own profile, the fixes are different: how you ask for reviews, bursts of requests, profile merges and suspensions. Start with <a href="/guides/google-reviews-not-showing-up">why Google reviews aren't showing up on your profile</a>. If your profile itself is missing from Maps, read <a href="/guides/google-business-profile-suspended">what to do about a suspended Google Business Profile</a>. To reply to reviews, Google says you must have a verified profile; if you're stuck there, see <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>.</p>

<h2>Can you see Google reviews without a Google account?</h2>
<p>Normally, yes. ${MAPS_REVIEWS()} says reviews are public and anyone can find what you add. You only need an account to write a review, not to read one. The February 2026 "limited view" was the exception, and it was reported fixed within days. If you're signed out and reviews are hidden again, signing in is the quickest test.</p>

<h2>Why do some reviews come from other websites, and sometimes disappear?</h2>
<p>Some Business Profiles also show reviews from other review sites. ${SCORE()} says these are generated automatically from information Google gathers from the web, and that questions about them should go to the site they came from. So if a block of reviews from another site appears or disappears, that's Google's automatic process, not the business hiding them. The star score you see is worked out from ratings published on Google itself.</p>

<h2>A quick checklist</h2>
<ol>
<li>Are you signed in to Google on this device?</li>
<li>Are extensions, a VPN or a work network in the way?</li>
<li>Is the app up to date?</li>
<li>Have you sorted by Newest?</li>
<li>Do other businesses show reviews? If yes, the problem is that one profile.</li>
<li>Is it the right listing (address and phone match)?</li>
</ol>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. We manage our clients' Google Business Profiles and send every customer a Google review request after the job, so their reviews keep coming in and stay inside Google's rules. If your business profile is unverified, call us: we'll walk you through verification for free, usually in under 3 days, the way we did for <a href="/results/cooling-comfort">Cooling Comfort</a>. See our <a href="/services/google-business-profile">Google Business Profile management</a>, get a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see <a href="/pricing">pricing</a>.</p>`,
    faq: [
      ["Why can't I see Google reviews?", "Usually because you're signed out, a browser extension or network is triggering Google's \"limited view\", the app is out of date, or reviews are sorted so new ones are buried. If one business shows none anywhere, Google may have turned reviews off for that profile."],
      ["Why can't I see Google reviews anymore?", "In February 2026, signed-out users briefly got a \"limited view\" of Google Maps that hid reviews; Google's message blamed Maps issues, unusual network traffic or browser extensions, and it was reported fixed within days. Sign in, turn off extensions and try another network."],
      ["How do I see the newest Google reviews?", "Open the business, go to the Reviews tab, tap Sort and choose Newest. The default sort is Most relevant, which can bury recent reviews."],
      ["Why can't I see Google reviews on my phone?", "Update the Google Maps app, make sure you're signed in on the phone, try the other Google app or your browser, and switch off any VPN. If reviews show on another device, the problem is your phone or app."],
      ["Why does a business have no Google reviews?", "Google may temporarily turn off reviews for certain profiles or categories, reviews can take a few days to show after a profile merge, and schools for ages 6 to 18 have reviews turned off. Or it may be a duplicate listing."],
      ["How long does it take for new Google reviews to appear?", "Google tells businesses that review checks might take a few days, and that the overall star score can take up to 2 weeks to update after a new review."],
      ["Why did my business's Google review count go down?", "Google removes reviews that break its policies, and says those won't be restored. Reviews can also be removed after a suspended profile is reinstated, and can take a few days to reappear after a merge. Check signed out first to rule out your own device."],
      ["Why can I see my business's reviews but my customers can't?", "Check how they're looking. Signed-out visitors can hit a limited view, the default sort buries new reviews, and new reviews can take a few days to clear Google's checks. Open your profile in a private window and sort by Newest to see what they see."],
    ],
  },

  // ---------------------------------------------------------------- 6. Stars / rating
  {
    slug: "google-review-stars-not-showing",
    path: "/guides/google-review-stars-not-showing",
    title: "Google Review Stars Not Showing? 9 Causes and How to Fix",
    description: "Google review stars not showing in Maps, the map pack, search results or a site widget? 9 causes, the fix for each, and how to check your Google rating.",
    h1: "Google review stars not showing? 9 causes, the fixes, and how to check your rating",
    lede: "Google review stars show on your Business Profile in Search and Maps once you have published reviews. They won't show next to your own website in search results for reviews about your own business: Google's rules say LocalBusiness and Organization pages that control their own reviews aren't eligible for review stars. Your Google star rating is the average of all published ratings, and it can take up to 2 weeks to update.",
    eyebrow: "Google rating", readMinutes: 9, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want a higher Google rating, the honest way?",
    content: `
<div class="callout"><p><strong>Short version:</strong> stars on your Google Business Profile come from your Google reviews and show once you have them, unless Google has reviews turned off for your profile. Stars next to your <em>website</em> in search results are a different thing, and Google doesn't give them to a business's own reviews of itself. Your rating is the simple average of your published Google ratings, updated within about 2 weeks. To raise it, get more real reviews from every customer.</p></div>

<h2>Google review stars not showing: 9 causes at a glance</h2>
<ol>
<li><strong>No published reviews yet.</strong> Fix: start asking every customer.</li>
<li><strong>A new review hasn't been counted.</strong> Fix: wait. Google says the score can take up to 2 weeks to update.</li>
<li><strong>Google has reviews switched off for your profile or category for now.</strong> Fix: nothing to do but wait; it's on Google's side.</li>
<li><strong>Your profile was just merged, moved or reinstated.</strong> Fix: give it a few days, then check which listing the reviews are on.</li>
<li><strong>Your profile is suspended or unverified.</strong> Fix: get it reinstated or verified first.</li>
<li><strong>You're seeing Google Maps in "limited view".</strong> Fix: sign in to Google or try another browser, then check again.</li>
<li><strong>The map pack shows "No reviews" but your full profile shows stars.</strong> Fix: nothing on your side. It's a display problem Google has to fix.</li>
<li><strong>You expected stars next to your website's link in search results.</strong> Fix: none. Google doesn't give those stars to a business's own reviews of itself.</li>
<li><strong>The review widget on your website broke.</strong> Fix: reconnect it to the right Google profile and clear its cache.</li>
</ol>
<p>Each one is explained below, in the order owners usually run into them.</p>

<h2>Which Google review stars are missing?</h2>
<p>"Google review stars" means three different things, and each has a different fix:</p>
<table>
<thead><tr><th>Where the stars are missing</th><th>What controls them</th><th>Can you fix it?</th></tr></thead>
<tbody>
<tr><td>Your Business Profile in Google Search and Maps</td><td>Your Google reviews</td><td>Usually: get reviews, check the profile isn't suspended or merged</td></tr>
<tr><td>Next to your website's link in search results</td><td>Google's review snippet rules for structured data</td><td>Not for reviews of your own business</td></tr>
<tr><td>A reviews widget on your website</td><td>The widget or plugin you installed</td><td>Yes: check the widget's settings and connection</td></tr>
</tbody>
</table>

<h2>Why are my Google review stars not showing on my Business Profile?</h2>
<p>Your star rating shows on your profile in Google Search and Maps once there are published reviews. ${SCORE()} says Search and Maps show the review score, top reviews and the total number of reviews. If yours are missing:</p>
<ul>
<li><strong>You have no published reviews yet.</strong> No reviews, no stars. Start asking customers: <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a>.</li>
<li><strong>The score hasn't caught up.</strong> Google says that after a new review, the score may take up to 2 weeks to update.</li>
<li><strong>Reviews are turned off for now.</strong> Google says it may temporarily turn off reviews for certain profiles or business categories (see ${MISSING()}).</li>
<li><strong>Your profile was merged or reinstated.</strong> Google says reviews can take a few days to show after a merge, and are sometimes removed after a reinstatement.</li>
<li><strong>Your profile is suspended or unverified.</strong> See <a href="/guides/google-business-profile-suspended">suspended profile fixes</a>, or call us for free help getting verified.</li>
<li><strong>Stars missing only in the map pack.</strong> On November 26, 2026, ${PACK_BUG()} that some businesses showed "No reviews" or no stars in the three-pack of local results, while their full profile still showed them (one example had 83 reviews at 4.7). Google hadn't commented. If your full profile shows your stars, your reviews are fine: screenshot it with the date and check again in a few days.</li>
<li><strong>You're looking at a "limited view" of Maps.</strong> In February 2026, ${LIMITED()} that some signed-out users saw a limited version of Google Maps that hid reviews and photos for every business, not just yours. If no business shows stars, sign in or try another browser before you worry.</li>
</ul>
<p>If individual reviews are missing too, read <a href="/guides/google-reviews-not-showing-up">why Google reviews don't show up</a>.</p>

<h2>Why don't stars show next to my website in Google search results?</h2>
<p>This is the one that confuses most owners. You add review markup (structured data) to your website, maybe through a plugin, expecting gold stars under your link. They never appear. That's by design.</p>
<p>${SNIPPET()} says that if the business being reviewed controls the reviews about itself, its pages that use LocalBusiness or any other type of Organization structured data are not eligible for the star review feature. A plumber, roofer or landscaper showing reviews of their own business on their own site falls squarely under that rule. The same documentation also says:</p>
<ul>
<li>Don't aggregate reviews or ratings from other websites, so copying your Google reviews into markup doesn't qualify.</li>
<li>Review content you mark up must be readily available to users on that page.</li>
<li>Google doesn't guarantee that features using structured data will show up in search results.</li>
</ul>
<p>What to do instead:</p>
<ol>
<li><strong>Show real reviews on your website for people</strong>, with a link to your Google profile so visitors can check them. They still build trust, even without stars in search.</li>
<li><strong>Don't fake it.</strong> Marking up reviews that aren't on the page, or that you made up, goes against Google's guidelines.</li>
<li><strong>Put the effort into your Business Profile.</strong> That's where your stars show in local results anyway, right next to your phone number.</li>
</ol>

<h2>Why aren't stars showing in the reviews widget on my website?</h2>
<p>If you use a plugin or widget to show your Google reviews on your site, the stars there come from the widget, not from Google Search. When they disappear, it's usually one of these:</p>
<ul>
<li><strong>The connection expired.</strong> Many widgets sign in to your Google account or use a Google API key. If the key was removed, the billing card on it expired or the account password changed, the widget goes blank. Reconnect it in the widget's settings.</li>
<li><strong>It points at the wrong listing.</strong> After a merge, a move or a new profile, the widget may still be pulling the old listing. Check that it uses your current profile.</li>
<li><strong>It only shows a few reviews.</strong> Google's own Places data returns a handful of reviews per business, not all of them, so free widgets often show only five. That's normal, not a bug.</li>
<li><strong>A cache or filter is hiding them.</strong> Clear the plugin's cache, and check you haven't set a "4 stars and up only" filter that hides everything when there's nothing new to show.</li>
</ul>
<p>Whatever widget you use, link it to your real Google profile so visitors can read every review there.</p>

<h2>How is the Google star rating calculated?</h2>
<p>Simply. ${SCORE()} says the review score is the average of all ratings published on Google for that business, on a scale of 1 to 5 stars. Reviews that were removed aren't published, so they aren't part of that average. A few worked examples:</p>
<table>
<thead><tr><th>Starting point</th><th>What happens</th><th>New average</th></tr></thead>
<tbody>
<tr><td>10 reviews, all 5 stars (5.0)</td><td>One 1-star review</td><td>51 ÷ 11 = about 4.64</td></tr>
<tr><td>40 reviews at 4.5 (180 stars)</td><td>Ten new 5-star reviews</td><td>230 ÷ 50 = 4.6</td></tr>
<tr><td>50 reviews at 4.2 (210 stars)</td><td>Thirty new 5-star reviews</td><td>360 ÷ 80 = 4.5</td></tr>
<tr><td>200 reviews at 4.8 (960 stars)</td><td>One 1-star review</td><td>961 ÷ 201 = about 4.78</td></tr>
</tbody>
</table>
<p>The last row is the point: the more reviews you have, the less any single bad one moves your rating. A small business with ten reviews feels every 1-star; a business with 200 barely notices.</p>
<p>For some service businesses, Google also shows a "Review summary" with ratings for parts of the experience, worked out as the share of positive ratings for each part. See Google's page on ${ASPECTS()}.</p>

<h2>How to check your Google rating</h2>
<p>You don't need a paid "Google rating check" tool. Google shows it for free:</p>
<ol>
<li><strong>Search your business name and town</strong> on Google. Your profile shows on the right on a computer, or near the top on a phone, with your star rating and review count.</li>
<li><strong>Open Google Maps</strong> and search your business name. Tap <em>Reviews</em> to see the rating, the spread of 1 to 5 stars, and each review.</li>
<li><strong>Check it signed out</strong>, in a private window, to see what customers see.</li>
<li><strong>Check competitors the same way.</strong> Search your main service and town ("roofer in [town]") and write down the rating and review count of the top three.</li>
</ol>

<h2>Google rating tool: how many 5-star reviews to raise your rating</h2>
<p>To work out how many 5-star reviews you need to reach a target rating, and how long it'll take at your job volume, use our free <a href="/tools/google-review-calculator">Google review calculator</a>. The math behind it: your current total stars plus N five-star reviews, divided by your review count plus N, has to reach the target. For example, with 50 reviews at 4.2 you need 30 new 5-star reviews to average 4.5. More in <a href="/guides/how-many-reviews-to-raise-google-rating">how many reviews it takes to raise your Google rating</a>.</p>

<h2>Do Google stars affect ranking?</h2>
<p>${RANK()} its local results are based on relevance, distance and prominence, and that more reviews and positive ratings can help a business's local ranking. Stars also decide who gets clicked: a searcher comparing three businesses on the map sees the rating and review count before anything else. That's why a steady flow of new reviews matters more than chasing a perfect 5.0. More in <a href="/guides/how-many-google-reviews-to-rank">how many Google reviews you need to rank</a>.</p>

<h2>How to raise your Google star rating the right way</h2>
<ul>
<li><strong>Ask every customer</strong>, not just the ones you think are happy. Asking only happy customers is review gating, which Google doesn't allow.</li>
<li><strong>Never offer anything for a review.</strong> ${POLICY()} says incentivized reviews are removed.</li>
<li><strong>Ask right after the job</strong>, by text, with your direct review link.</li>
<li><strong>Reply to every review</strong>, especially bad ones, calmly. Future customers read the replies.</li>
<li><strong>Report reviews that break Google's rules</strong> (fake, off-topic, from competitors). You can't remove one just because it's low.</li>
</ul>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our <a href="/services/review-generation">review generation service</a> sends every customer a Google review request after the job, by text, to Google only, and replies to every review. More real reviews is the only honest way to raise a rating. Presidential Roofing went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. Our review service costs {{PRICE:reviews}}. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> or see <a href="/pricing">pricing</a>.</p>`,
    faq: [
      ["Why are my Google review stars not showing?", "On your Business Profile, stars show once you have published reviews, unless Google has turned reviews off for your profile, it was recently merged or reinstated, or it's suspended. Next to your website in search results, Google doesn't show stars for a business's own reviews of itself."],
      ["Why can't my website get review stars in Google search?", "Google's review snippet rules say pages using LocalBusiness or Organization structured data that control their own reviews aren't eligible for star review results. Show real reviews on your site for visitors instead."],
      ["How is the Google star rating calculated?", "Google says the review score is the average of all ratings published on Google for the business, on a 1 to 5 scale. Removed reviews aren't published, so they don't count."],
      ["How long does it take for my Google rating to update?", "Google says it may take up to 2 weeks for the review score to update after someone leaves a new review."],
      ["How do I check my Google rating?", "Search your business name and town on Google or Google Maps. Your profile shows the star rating and review count; tap Reviews to see the breakdown. Check signed out to see what customers see."],
      ["How many 5-star reviews do I need to raise my Google rating?", "It depends on your current count and rating. With 50 reviews at 4.2, you need 30 new 5-star reviews to average 4.5. Our free Google review calculator works it out for your numbers."],
      ["Why does Google say \"No reviews\" in the map pack when I have reviews?", "In late November 2026, Search Engine Roundtable reported a display problem where some businesses showed no stars or \"No reviews\" in the local three-pack while their full profile still showed every review. If your full profile looks right, your reviews haven't gone anywhere."],
      ["Why are Google stars not showing for any business on Maps?", "You may be seeing a limited view of Google Maps. In February 2026 some signed-out users saw a version that hid reviews and photos for every business. Sign in to Google or try another browser and check again."],
      ["Why did the Google review stars disappear from my website?", "If the stars were in a reviews widget or plugin, its connection to Google probably broke: an expired API key or login, or it points at an old listing. Reconnect it to your current profile and clear its cache."],
    ],
  },
];
