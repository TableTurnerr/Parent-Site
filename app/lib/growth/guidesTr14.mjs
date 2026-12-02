// "How to get Google reviews for <trade>" guides, family 4, landscapers and painters (added 2026-12-01 from Google
// Search Console, all 0 clicks).
// Queries and intent:
// 1. how-to-get-more-google-reviews-for-landscapers: "how to get google reviews for landscapers", "how to get google
//    reviews for lawn care", "how to get more google reviews for landscaping business". Intent: a landscaping or lawn care
//    owner wants to know when to ask on a route business (the same houses every week, crews who rarely meet the
//    homeowner), what to say, and how many reviews it takes to catch the company above them on the map.
// 2. how-to-get-more-google-reviews-for-painters: "how to get google reviews for painters" (+ "painting company google
//    reviews"). Intent: a painting contractor with few, large jobs a month wants the moments to ask, scripts, and the math
//    showing why past customers, not new jobs, close the gap.
// These are practical "how to ask" pages. The system view (replies, photos, software, done-for-you) lives in
// /guides/landscaping-reputation-management and /guides/painting-company-reputation-management; ranking lives in
// /guides/how-to-rank-higher-on-google-maps-for-<trade>.
//
// Sources read 2026-12-01: Google's prohibited and restricted content policy (contributionpolicy/answer/7400114: no
// incentives "payment, discounts, free goods and/or services"; no selectively soliciting positive reviews; staff must not
// be asked to solicit "a certain number of reviews"; current or former employment is a conflict of interest; no pressure
// to review "while on the premises"); Google's review tips page (business/answer/3474122: reviewers need a Google
// Account, which can use a non-Gmail address); Google's review link and QR page (business/answer/16816815: Read reviews >
// Get more reviews; QR codes only from a computer browser); Google's local ranking page (business/answer/7091: "More
// reviews and positive ratings can help your business's local ranking"); Google's page on reviews for service businesses
// (business/answer/9950987: job types come from your service list, website or a standard list). LawnStarter mowing
// price guide (updated 2026-12-01): about $58 a visit, typical $44-$71; Midwest season about 26 weeks, Southeast about 45.
// LawnStarter yard cleanup guide (updated 2026-11-03): $169 average. Lawn Love paver patio guide (updated 2026-11-03):
// $3,350 average for 280 sq ft, typical $2,275-$6,950. Housecall Pro 2026 painting price guide (last posted November
// 2026): interior $400-$1,200 a room or $3,000-$8,000 a whole 1,500-2,000 sq ft home; exterior $2,500-$10,000+;
// cabinets $3,000-$10,000. Sherwin-Williams exterior application FAQ: traditional latex 50-60 F (the page gives both),
// some low-temperature lines to 35 F, keep above the dew point 48 hours. EPA RRP page: paid work that disturbs paint in
// homes, childcare facilities and preschools built before 1978 needs lead-safe certification, sole proprietors included.
// Left out (could not verify): any "share of customers who review when asked" figure (both guides use a stated
// assumption and tell the owner to measure their own), customer retention or repaint-interval figures, any claim that
// Google limits customers to one review per business, mailbox rules for door hangers.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const TIPS = (t = "Google's review tips page") => A("https://support.google.com/business/answer/3474122", t);
const LINK = (t = "Google's help page on review links and QR codes") => A("https://support.google.com/business/answer/16816815", t);
const RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const ASPECTS = (t = "Google's page on reviews for service businesses") => A("https://support.google.com/business/answer/9950987", t);

// Trade sources (read 2026-12-01)
const LS_MOW = (t = "LawnStarter's mowing price guide") => A("https://www.lawnstarter.com/blog/cost/lawn-mowing-price", t);
const LS_CLEANUP = (t = "LawnStarter's yard cleanup guide") => A("https://www.lawnstarter.com/blog/cost/yard-cleanup-price/", t);
const LL_PATIO = (t = "Lawn Love's paver patio guide") => A("https://lawnlove.com/blog/paver-patio-cost/", t);
const HCP_PAINT = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const SW_TEMP = (t = "Sherwin-Williams' exterior application FAQ") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const EPA_RRP = (t = "EPA's lead-safe painting rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);

export const guidesTr14 = [
  // ---------------------------------------------------------------- 1. LANDSCAPERS / LAWN CARE
  {
    slug: "how-to-get-more-google-reviews-for-landscapers",
    path: "/guides/how-to-get-more-google-reviews-for-landscapers",
    title: "How to Get Google Reviews for Landscapers and Lawn Care",
    description: "How to get Google reviews for landscapers and lawn care: ask each route account once, time installs right, texts for crews, and the math to pass the top shop.",
    h1: "How to get Google reviews for landscapers and lawn care companies",
    lede: "To get Google reviews as a landscaper, ask every maintenance account once (not every week), ask install customers when they first use the new yard, and ask cleanup customers the same day. Most of your reviews are sitting on your route list: people your crews see every week who have never been asked.",
    eyebrow: "Landscaping reviews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every landscaping customer asked for a Google review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> count your review pool in customers, not visits. A weekly account gets one ask in its life, so start by texting every current route customer once, with the crew lead's name and your direct review link. After that, ask new accounts after their fourth visit, cleanup customers the evening of the cleanup, and install customers the first weekend they can use the patio, beds or lights. Do the gap math below, ask everyone the same way, and never trade a free mow for a review.</p></div>

<p>Landscaping has an unusual review problem. Your crews may visit the same 100 houses every week from April to November while the homeowner is at work. Nothing "happens" on a mowing visit, so nobody thinks to write anything, and the work that gets noticed (a patio, a cleanup) is a small slice of your year. So the question isn't "how do I ask after every job". It's "how do I ask every customer once, at a moment they'll notice".</p>
<p>This page is about that ask: when, what to say, and how many reviews you need. Replies, bad reviews and software are in our ${A("/guides/landscaping-reputation-management", "landscaping reputation management guide")}.</p>

<h2>How many Google reviews does a landscaping company need?</h2>
<p>Enough to pass whoever sits at the top of the map for "lawn care near me" or "landscaping near me" in the towns on your route. ${RANK()} says "more reviews and positive ratings can help your business's local ranking". Reviews feed what Google calls prominence, which sits alongside relevance and distance. Write down the top company's review count and rating, and yours.</p>
<p>Say you have 38 reviews at 4.3 and the leader has 96 at 4.8.</p>
<ul>
<li><strong>Count gap:</strong> their count minus yours, plus one. 96 - 38 + 1 = <strong>59 reviews</strong>.</li>
<li><strong>Rating gap:</strong> five-star reviews needed to lift 4.3 to 4.6. Solve (4.3 × 38 + 5 × N) / (38 + N) ≥ 4.6. That's 163.4 + 5N ≥ 174.8 + 4.6N, so N = 29 (rounded up). Check: (163.4 + 145) / 67 = 4.60. Getting all the way to 4.8 would take 95 five-star reviews in a row. Ratings move slowly; counts move faster.</li>
</ul>
<p>Now where those reviews come from. Here's one season for a made-up company with 110 weekly accounts (85 returning, 25 new), 90 spring and fall cleanups, and about 4 installs a month for seven months. We assume 1 in 4 people review when asked. That's an assumption, not an industry figure: measure yours for a month and swap it in.</p>
<table>
<thead><tr><th>Who you ask</th><th>How many</th><th>When</th><th>Reviews at 1 in 4</th></tr></thead>
<tbody>
<tr><td>Returning maintenance accounts</td><td>85</td><td>Once, in the first weeks of the season</td><td>about 21</td></tr>
<tr><td>New maintenance accounts</td><td>25</td><td>After their fourth visit</td><td>about 6</td></tr>
<tr><td>Spring and fall cleanups</td><td>90</td><td>The evening of the cleanup</td><td>about 23</td></tr>
<tr><td>Installs (patios, sod, beds, lighting)</td><td>28</td><td>First weekend they use it</td><td>about 7</td></tr>
<tr><td><strong>Season total</strong></td><td><strong>228</strong></td><td></td><td><strong>about 57</strong></td></tr>
</tbody>
</table>
<p>Fifty-seven reviews nearly closes a 59 gap in one season, if the leader stood still. They won't: sort their reviews by newest and count the last 90 days. If they add 2 a month, plan on about a season and a half. Notice the biggest rows: the route list and the cleanups, not the patios. Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one more customer worth to a landscaper?</h2>
<p>${LS_MOW()} puts the national average at about $58 a visit, with most between $44 and $71, and a mowing season of about 26 weeks in the Midwest and about 45 in the Southeast. Prices vary by yard and region, so use your own. At $58 a week for 26 weeks, one weekly account is about $1,508 a season (about $2,610 in a 45-week market). Say an account stays three seasons (check how long yours really stay): that's about $4,500 from one homeowner who picked you off the map. Two extra accounts a season is about $3,000 a year, every year they stay.</p>
<p>One-off work adds to it: ${LS_CLEANUP()} gives $169 as the average cleanup, and ${LL_PATIO()} puts an average paver patio at $3,350 for 280 square feet. And a cleanup customer who likes the crew can turn into a weekly account.</p>

<h2>When should a landscaper ask for a Google review?</h2>
<p>Ask when the homeowner sees the yard, which is often not when the crew is there.</p>
<table>
<thead><tr><th>Landscaping job</th><th>The moment to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Weekly mowing, new account</td><td>A text after the fourth visit. If they text a thank-you earlier, ask then (but everyone gets asked by visit four)</td><td>By then they've seen the crew show up on the same day four weeks running. That's what weekly customers care about</td></tr>
<tr><td>Weekly mowing, long-time account</td><td>Once, early in the season, from the owner, naming the crew lead</td><td>They've been happy for years and nobody asked. One text fixes that</td></tr>
<tr><td>Spring or fall cleanup</td><td>A text the same evening, with a before-and-after photo pair</td><td>They come home to a clean yard and empty beds. The photo reminds them what it looked like that morning</td></tr>
<tr><td>Paver patio, wall or walkway</td><td>A text Friday afternoon after the final sweep, before their first weekend on it</td><td>The first evening out on the new patio is the high point. Install week was noise and dust</td></tr>
<tr><td>New sod or seed</td><td>After the first mow on the new lawn, not on install day</td><td>Day-one sod shows seams. Once it's rooted and cut, it looks like a lawn</td></tr>
<tr><td>Landscape lighting</td><td>A text at dusk on install day</td><td>The lights only make sense in the dark</td></tr>
<tr><td>Snow plowing</td><td>The morning after the first big storm, if the driveway was clear before they left for work</td><td>That one morning is the whole reason they pay you</td></tr>
</tbody>
</table>

<h2>What to say: scripts for landscaping crews and owners</h2>
<p>Many mowing crews never talk to the homeowner, so the main ask is a text from the owner or office, using the crew lead's name. Save in-person asks for installs, when the homeowner usually walks the job with you.</p>
<div class="callout"><p><strong>Text to a long-time weekly account:</strong> "Hi Janet, it's Luis at Greenline Lawn. Marco and his crew have been doing your yard on Tuesdays for three seasons now, and I realized I've never asked: would you leave us an honest Google review? It helps neighbors find a crew that shows up. [link] Thanks either way."</p></div>
<div class="callout"><p><strong>Text the evening of a cleanup:</strong> "Hi Sam, your spring cleanup is done: beds edged, leaves hauled off, fresh mulch out front. Here's the before and after. If you have a minute, a Google review really helps us: [link]. If anything looks off, just reply here."</p></div>
<div class="callout"><p><strong>In person, at the patio walkthrough:</strong> "That's it, the joints are sanded and it's ready for furniture. Enjoy it this weekend. If you get a minute after, a Google review means a lot to a small outfit like ours. This card opens the page if you tap it with your phone."</p></div>
<p>Get your link from your Business Profile: per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>, and copy it. The same screen makes a QR code, but only from a computer browser. For installs, leave a QR or tap card with the care sheet for new sod or plants (see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}). Reviewers need a Google Account, and ${TIPS()} notes it can use a non-Gmail address.</p>

<h2>How to get reviews from past lawn care customers</h2>
<p>Past customers already chose you: accounts that moved away, one-time cleanups, the patio from two years ago. Pull everyone billed in the last 24 months with a mobile number (export it from your scheduling app, or go through paid invoices). Text them in the slow weeks after leaf season or in late winter, newest first, about 15 a day, naming the job and year: "We put in your patio in 2025" is much easier for someone to place than "your recent service". One reminder a few days later, then stop. The full method is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>
<p>Build the list by that plain rule, not by who you think liked you. Leaving off the account that complained about clippings on the driveway is the gating Google bans.</p>

<h2>What to do on the jobs that went badly</h2>
<p>Every landscaper has them: the mower that scalped a high spot, the sprinkler head a trimmer cracked, the week the crew skipped after a rain delay and never called, the sod that died because it wasn't watered. Fix it first: replace the head, re-seed the scalp, call about the missed week. Then send the same request everyone else gets. Skipping unhappy customers isn't allowed, and you don't want to: "they came back the next day and replaced the sprinkler head without being asked" is what a homeowner choosing a weekly crew needs to read. If the problem was on their side, talk it through first, but don't drop them from the list.</p>

<h2>What helps a landscaping review, and what Google bans</h2>
<p>You can't tell customers what to write, but naming the job and town in your text reminds them of the details. List every service you do on your Business Profile: ${ASPECTS()} says the job types reviewers can pick come from your service list, your website or a standard list. So "aeration", "mulching", "paver patio" and "snow removal" should all be on it if you do them.</p>
<p>${POLICY()} rules out the common shortcuts:</p>
<ul>
<li><strong>No rewards.</strong> No free mow, no discount on the next cleanup, no gift card, for any review, good or bad. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only the happy ones.</strong> The policy bans selectively asking for positive reviews, so the account that complained gets the same text as the one that sends you cookies.</li>
<li><strong>No quotas for crew leads.</strong> The policy names asking staff to get "a certain number of reviews" as something not to do. Reward crews for closing jobs in the app instead, which is what triggers the text.</li>
<li><strong>No reviews from your crew or family.</strong> Current or former employment counts as a conflict of interest.</li>
</ul>

<h2>Where we fit</h2>
<p>If you'd rather not run this yourself, TableTurnerr sends a Google review request by text when each job closes and can run a one-time campaign to your whole route list and past customers. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards. It connects to Jobber as an official integration, or we import your customer list. Presidential Roofing went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. It costs {{PRICE:reviews}}; see ${A("/marketing/landscaping/review-generation", "review generation for landscapers")}, and for the rest of the map picture, ${A("/guides/how-to-rank-higher-on-google-maps-for-landscapers", "how to rank higher on Google Maps as a landscaper")} and ${A("/guides/google-business-profile-for-landscapers", "Google Business Profile for landscapers")}.</p>
`,
    faq: [
      ["How do landscapers get more Google reviews?", "Ask every customer once at a moment they notice the work: weekly accounts after the fourth visit or once early in the season, cleanups the same evening, installs the first weekend they use the new yard. Text your direct review link with the job and crew lead named, and send one reminder."],
      ["Should I ask my weekly mowing customers for a review every visit?", "No. Ask each account once. After that, keep showing up on the same day. Asking every week gets annoying fast and doesn't add reviews."],
      ["How many Google reviews does a lawn care company need?", "Enough to pass the top company on the map in your area. The count gap is their reviews minus yours plus one. Divide that by the reviews you add each month minus the reviews they add each month to see how long it takes."],
      ["Can I give a free mow or a discount for a Google review?", "No. Google's policy bans payments, discounts and free services in exchange for any review, good or bad. Ask everyone the same way and offer nothing."],
      ["My crews never see the homeowner. Who should ask?", "The owner or office, by text, using the crew lead's name. Save in-person asks and review cards for installs, where the homeowner usually walks the finished job with you."],
      ["When is the best time to ask past landscaping customers?", "In the slow weeks after leaf season or in late winter, when you have time to answer replies. Text everyone from the last 24 months once, newest first, and name the job and year."],
    ],
  },

  // ---------------------------------------------------------------- 2. PAINTERS
  {
    slug: "how-to-get-more-google-reviews-for-painters",
    path: "/guides/how-to-get-more-google-reviews-for-painters",
    title: "How to Get Google Reviews for Painters After Every Job",
    description: "How to get Google reviews for painters: ask after the touch-up walk, texts for interior, exterior and cabinet jobs, and why past customers close the gap.",
    h1: "How to get Google reviews for painters",
    lede: "To get Google reviews as a painter, ask when the last piece of blue tape comes off the touch-up list, then text your direct review link that evening with a photo of the finished work. A painting company finishes few jobs a month, so every customer has to be asked, and your past customers are where the fastest gains are.",
    eyebrow: "Painter reviews", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every painting customer asked for a Google review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask in person at the end of the final walkthrough, once the touch-ups are done and the furniture is back, and text the link that evening with a photo. Exterior customers get a text the next morning with a curb shot of the house. Cabinet customers get asked after a week of using the kitchen. Because a crew finishes only a handful of jobs a month, new jobs alone rarely catch the top painter on the map: text every past customer once. Ask everyone the same way and offer nothing for it.</p></div>

<p>Painting reviews have an odd setup. The customer spends days with your crew in their house, watches every step, and usually ends the job happy. Then nobody asks, because the last day is about pulling tape, folding drop cloths and getting paid. And a painting crew doesn't finish many jobs. A two-person crew might complete six or eight a month. A plumber can miss half his review chances and still collect plenty. A painter who misses half barely moves.</p>
<p>This page covers the ask: when, the words, and how many reviews you need. Photos, color complaints and replies are in our ${A("/guides/painting-company-reputation-management", "painting company reputation management guide")}.</p>

<h2>How many Google reviews does a painting company need?</h2>
<p>Enough to pass the painter at the top of the map for "house painters near me" or "interior painters near me" in your area. Google ranks local results on relevance, distance and prominence, and ${RANK()} puts reviews under prominence. Search those phrases from a job address, not your shop, and note the first painter's count and star rating next to yours.</p>
<p>Say you have 22 reviews at 4.6 and the leader has 71 at 4.9.</p>
<ul>
<li><strong>Count gap:</strong> 71 - 22 + 1 = <strong>50 reviews</strong>.</li>
<li><strong>Rating gap:</strong> five-star reviews to reach 4.8: solve (4.6 × 22 + 5 × N) / (22 + N) ≥ 4.8. That's 101.2 + 5N ≥ 105.6 + 4.8N, so N = 22. Check: (101.2 + 110) / 44 = 4.8.</li>
</ul>
<p>Now the hard part. Months to close the gap = gap ÷ (your new reviews a month - the leader's new reviews a month). Say 1 in 3 customers review when asked. That's our assumption, not an industry number, so count yours. And say the leader adds 2 a month (sort their reviews by newest and check).</p>
<table>
<thead><tr><th>Jobs finished a month</th><th>Your new reviews at 1 in 3</th><th>Leader adds</th><th>You gain a month</th><th>Months to close 50</th></tr></thead>
<tbody>
<tr><td>4 (owner plus a helper)</td><td>about 1.3</td><td>2</td><td>you fall behind</td><td>never</td></tr>
<tr><td>8 (one full crew)</td><td>about 2.7</td><td>2</td><td>about 0.7</td><td>about 6 years</td></tr>
<tr><td>15 (two or three crews)</td><td>about 5</td><td>2</td><td>about 3</td><td>about 17 months</td></tr>
</tbody>
</table>
<p>That's the honest picture for most painters: asking on every new job keeps you from falling further behind, but it doesn't catch a busy leader. Your back catalog does. If you've run one crew for five years at 8 jobs a month, that's about 480 finished jobs. Say 400 of them have a working mobile number and 1 in 5 review (older jobs reply less, so we assume less). That's about 80 reviews, enough to close a 50 gap with room to spare, from one campaign spread over a few weeks. Try your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is a review worth to a painter?</h2>
<p>${HCP_PAINT()} lists interior work at $400 to $1,200 a room or $3,000 to $8,000 for a whole 1,500 to 2,000 square foot home, exterior repaints at $2,500 to $10,000 and up, and cabinets at $3,000 to $10,000. Your prices depend on your market and your work, so use your own. Say your average job is $4,000. One extra job a month from a stronger profile is $48,000 a year in sales. Even one extra job a quarter is $16,000. Some painting customers come back, too: the same family repaints a bedroom when the kids grow up, and a realtor or property manager who likes you can send work all year.</p>

<h2>When should a painter ask for a review?</h2>
<p>Ask after the touch-ups, never before. A customer who can still see a holiday (a thin, missed spot) on the ceiling will either not review or mention it. The moment that works is the blue-tape walk: you walk the rooms together, they mark anything they see, you fix it, and the last piece of tape comes off.</p>
<table>
<thead><tr><th>Painting job</th><th>The moment to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Interior repaint</td><td>In person when the last touch-up tape comes off and the furniture is back. Text that evening with a photo of the main room</td><td>The room looks finished and lived-in, not like a job site</td></tr>
<tr><td>Full exterior</td><td>Final walk on the last day, then a text the next morning with a photo taken from the street</td><td>They see it from the curb when they pull in that evening. The street photo puts that view in their hand</td></tr>
<tr><td>Kitchen cabinets</td><td>A text after they've used the kitchen for about a week</td><td>Doors back on, hardware tight, drawers opened a hundred times. That's when they trust the finish</td></tr>
<tr><td>Deck or fence stain</td><td>When it's dry and the furniture is back out</td><td>They can stand on it, and the color has settled</td></tr>
<tr><td>Pre-1978 home with lead-safe work</td><td>After containment comes down and the cleanup is done</td><td>${EPA_RRP()} requires lead-safe certification for paid work that disturbs paint in homes built before 1978. Owners of older homes worry about dust, and a clean finish is what they'll write about</td></tr>
<tr><td>Pre-listing paint for a seller</td><td>Ask the realtor once, after the listing photos come out</td><td>The seller may be moving. The realtor hires painters all year and other agents and homeowners read their reviews</td></tr>
<tr><td>Rental turnover or commercial</td><td>Once, to the property manager by name, after the first few units are signed off</td><td>One person decides on every unit. Ask the person, not per unit</td></tr>
</tbody>
</table>
<p>The calendar matters too. ${SW_TEMP()} mentions a usual 50 F minimum for latex and says traditional latex needs temperatures above 60 F to cure properly. Some of its low-temperature lines go down to 35 F, and it wants temperatures above the dew point for at least 48 hours after application. So in cold climates, exterior work bunches into a few months. That's when you're too busy to ask, and it's exactly when you should have the request go out automatically. Winter, when you're doing interiors, is the time to text last season's exterior customers.</p>

<h2>Scripts painters can use</h2>
<p>The crew lead or owner who walked the job should ask. One plain line, then a card, then leave it alone.</p>
<div class="callout"><p><strong>In person, as the last tape comes off:</strong> "That's the last one. Everything on your list is done, and the furniture's back where it was. If you've got a minute this week, a Google review helps a small painting company more than anything. This card opens the page if you tap it with your phone."</p></div>
<div class="callout"><p><strong>Text, the morning after an exterior:</strong> "Morning Dana, it's Chris from Brightline Painting. Here's your house from the street yesterday afternoon. Thanks for putting up with ladders all week. If you're happy with how it came out, an honest Google review would mean a lot: [link]. If you spot anything, text me and we'll come fix it."</p></div>
<div class="callout"><p><strong>Text to a past customer, once:</strong> "Hi Mark, it's Chris from Brightline. We painted your living room and hallway back in 2024. We're asking past customers for honest Google reviews this month. If you have a minute: [link]. Thanks either way, and hope the color's still holding up."</p></div>
<p>To get the link, ${LINK()} says to open your Business Profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>. QR codes can only be made there from a computer browser, so make it once and print it on your cards, or use an NFC card the customer taps with their phone. If your past jobs are spread across estimates, invoices and a phone, an export from your job app is the fastest way to build the list. Our ${A("/guides/painting-contractor-software-reviews", "painting contractor software reviews")} cover which apps keep a clean customer history.</p>

<h2>What to do when a painting job went badly</h2>
<p>Painting complaints are usually about a few things: paint on the floor or a light fixture, a color that looks different on four walls than on a chip, flashing or roller marks in raking light, trim lines that wander, or peeling a year later because the prep was rushed. Fix what's yours first. Come back with the touch-up kit, clean the fixture, re-coat the wall. Once the customer signs off on the fix, they go on the review list like any other job. Leaving them off is gating, and a review that says "they came back on a Saturday and fixed the hallway without arguing" sells your company to every careful homeowner who reads it.</p>
<p>Color regret is different. If the customer chose the color and the work is clean, the color isn't a workmanship problem, but don't argue it. Offer a sample patch or a quote for a change, and ask for the review like you would anyone else. Replying to the review if it comes in unhappy is covered in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}.</p>

<h2>What Google doesn't allow</h2>
<p>${POLICY()} is short and worth reading once. For painters, the common traps are:</p>
<ul>
<li><strong>"10% off your next room for a review."</strong> Any payment, discount or free service in exchange for a review is banned, good review or bad. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Asking only after the jobs that went smoothly.</strong> Selectively asking for positive reviews breaks the policy. Ask every finished job.</li>
<li><strong>Review targets for crew leads.</strong> The policy lists asking staff for "a certain number of reviews" as something not to do. Reward handing over the card instead.</li>
<li><strong>Standing there while they write it.</strong> The policy says not to pressure people into reviewing on the spot. Hand over the card and start loading the van.</li>
<li><strong>Reviews from your painters or family.</strong> The policy treats current or former employment as a conflict of interest, so those reviews break the rules.</li>
</ul>

<h2>Where we fit</h2>
<p>We can handle both halves of this for a painting company: a Google review text that goes out when each job is marked done, and a one-time campaign to your past customers. Requests only ever point to your Google review page, nobody is skipped, and no one is offered a discount. Your crews also get free custom NFC review cards when you start. Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers, which is the same back-catalog idea as above. It costs {{PRICE:reviews}}; see ${A("/marketing/painting/review-generation", "review generation for painters")}, ${A("/guides/google-business-profile-for-painters", "Google Business Profile for painters")} and ${A("/guides/how-to-rank-higher-on-google-maps-for-painters", "how to rank higher on Google Maps for painters")}.</p>
`,
    faq: [
      ["How do painters get more Google reviews?", "Ask every customer in person when the touch-ups are done, text your direct review link that evening with a photo of the work, and text every past customer once. Painting crews finish few jobs a month, so the past-customer list usually adds more reviews than new jobs do."],
      ["When should a painting contractor ask for a review?", "After the final walkthrough and touch-ups, never before. For exteriors, text the next morning with a photo from the street. For cabinets, wait until the customer has used the kitchen for about a week."],
      ["How many Google reviews does a painting company need?", "Enough to pass the top painter on the map near you. Take their count minus yours plus one, then divide by the reviews you add each month minus what they add. If that number is huge, a past-customer campaign is the way to close it."],
      ["Can I offer a discount on the next job for a Google review?", "No. Google bans payments, discounts and free services in exchange for any review, good or bad. Ask every customer the same way and offer nothing."],
      ["Should I ask a customer who complained about the color?", "Yes, once the work itself is right. If they picked the color and the job is clean, offer options for a change, then send the same request everyone gets. Leaving unhappy customers out is review gating."],
      ["Can my painters ask for reviews?", "Yes, the crew lead who walked the job is often the best person to ask. Just don't give them a quota: Google's policy lists asking staff for a certain number of reviews as something not to do."],
    ],
  },
];
