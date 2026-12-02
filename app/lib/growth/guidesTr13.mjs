// "How to get Google reviews for <trade>" guides, family 4, batch Tr13 (added 2026-12-01 from Google Search Console,
// modeled on "how to get google reviews for electricians" 22 impressions, 0 clicks; owner: first principles, each keyword
// customized for each trade).
// Queries and intent:
// 1. how-to-get-more-google-reviews-for-roofers: "how to get google reviews for roofers", "how to get more google reviews
//    roofing company". Intent: a roofing owner with few, big jobs wants to know who should ask (the rep, not the crew),
//    when on a multi-week replacement or insurance job, what to say, and how to close a review gap when a crew only
//    finishes a handful of roofs a month (answer: past customers from years of roofs).
// 2. how-to-get-more-google-reviews-for-garage-door-companies: "how to get google reviews for garage door companies".
//    Intent: a garage door owner whose work is fast, one-visit, often urgent and full of price-bait competitors wants
//    driveway scripts, a way to make sure reviews land on the real profile, and the math at a high call volume.
// 3. how-to-get-more-google-reviews-for-pest-control: "how to get google reviews for pest control". Intent: a pest control
//    owner with recurring plans wants to know when to ask when results take weeks, how often to ask members, how to keep
//    embarrassing pests private, and why the member list is the biggest lever in the gap math.
// These are practical "how to ask" pages. The system view (software, monitoring, replies, done-for-you comparison) lives in
// /guides/roofing-review-management, /guides/pest-control-review-management and /guides/garage-door-reputation-management;
// ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>. Each page links both and says how it differs.
//
// Sources read 2026-12-01: Google's prohibited and restricted content policy (contributionpolicy/answer/7400114: no
// incentives "such as payment, discounts, free goods and/or services"; no discouraging negative reviews or selectively
// soliciting positive ones; don't "require or pressure" reviews "while on the premises"; no asking staff to solicit "a
// certain number of reviews" or content "that identifies a staff member"; conflict of interest includes "current or former
// employment"); Google's "Create a Google link or QR code to request reviews" (business/answer/16816815: reviews section >
// get more reviews; QR codes "can only be generated on a computer browser"); Google's local ranking page (7091: relevance,
// distance, prominence; reviews and ratings count); Google Ads Advanced Verification policy (adspolicy/answer/7167922:
// required for garage door services in the US, and for locksmiths in the US and Canada; it is an ads rule, described that
// way); FTC "How to avoid scams after weather emergencies and natural disasters" (check "online review sites you trust",
// search the name with "scam" or "complaint", confirm license and insurance); EPA "How to get certified as a pesticide
// applicator" (states, territories and tribes certify; many states require all commercial applicators to be certified).
// Job prices: Fixr roof repair ($1,150 avg, $400-$1,900, leak $350-$1,500, updated 2026-01-21); Fixr roof replacement
// (about $10,000, $7,500-$14,000, updated 2026-02-04); Fixr garage door repair ($250 avg, $150-$350, torsion springs
// $200-$350, opener repair $100-$300, updated 2025-01-31); Fixr garage door installation ($993 avg, $700-$2,000, updated
// 2025-01-31); Housecall Pro pest control prices (one-time $100-$300, quarterly plan $120-$300 a year, monthly $40-$80 a
// visit, termites $500-$3,000+, mice $150-$400, bed bugs $1,000-$4,000+, updated 2026-05-27).
// Left out (could not verify): any industry "share of customers who review when asked" (the guides use stated assumptions
// and tell the owner to measure their own), typical review counts in any trade's map pack, which states license roofers,
// whether any state bans deductible waivers (not mentioned), Google Business Profile category names (not needed here),
// how long pest treatments take to work for each pest (written as "if your treatment needs time", owner's own experience).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens. No "first 10 reviews free" offer.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const LINK = (t = "Google's help page on review links and QR codes") => A("https://support.google.com/business/answer/16816815", t);
const RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const ADS_AV = (t = "Google's Advanced Verification policy for ads") => A("https://support.google.com/adspolicy/answer/7167922?hl=en", t);

// Other outside sources (read 2026-12-01)
const FTC_STORM = (t = "the FTC's advice on avoiding scams after storms") => A("https://www.consumer.ftc.gov/articles/how-avoid-scams-after-weather-emergencies-and-natural-disasters", t);
const EPA_CERT = (t = "the EPA's page on applicator certification") => A("https://www.epa.gov/pesticide-worker-safety/how-get-certified-pesticide-applicator", t);
const FIXR_ROOF_REPAIR = (t = "Fixr's roof repair cost guide") => A("https://www.fixr.com/costs/repair-roof", t);
const FIXR_ROOF_REPLACE = (t = "Fixr's roof replacement cost guide") => A("https://www.fixr.com/costs/roof-replacement", t);
const FIXR_GD_REPAIR = (t = "Fixr's garage door repair cost guide") => A("https://www.fixr.com/costs/garage-door-repair", t);
const FIXR_GD_INSTALL = (t = "Fixr's garage door installation guide") => A("https://www.fixr.com/costs/install-garage-door", t);
const HCP_PEST = (t = "Housecall Pro's pest control price guide") => A("https://www.housecallpro.com/resources/pest-control-prices/", t);

export const guidesTr13 = [
  // ---------------------------------------------------------------- 1. ROOFERS
  {
    slug: "how-to-get-more-google-reviews-for-roofers",
    path: "/guides/how-to-get-more-google-reviews-for-roofers",
    title: "How to Get Google Reviews for Roofers: Who Asks and When",
    description: "How to get Google reviews for roofers: who should ask, the right day on replacements and storm jobs, scripts, past-customer math and what Google bans.",
    h1: "How to get Google reviews for roofers",
    lede: "To get Google reviews as a roofer, have the person the homeowner trusts (usually the sales rep or project manager) ask at the final walkthrough, after the magnet sweep, then text the direct review link that evening. Because a crew finishes only a few roofs a month, your fastest source is the past customers you roofed in the last few years.",
    eyebrow: "Roofing reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every roofing customer asked for a Google review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the rep or project manager who sold the job asks, not the crew. Ask at the final walkthrough, once the dumpster is gone and the driveway has been swept for nails, and text your direct review link that evening. Ask repair and inspection customers too, because they're most of your volume. Then text every past roof customer from the last three to five years once. Do the gap math below first: at a few replacements a month, new jobs alone won't catch the top roofer for years.</p></div>

<p>Roofing is a low-count, high-stakes trade. Homeowners buy a roof once every couple of decades, so they read reviews closely. But a roofing company finishes far fewer jobs than a plumber or a garage door shop, so every job you forget to ask on costs you more.</p>
<p>This page is about the asking. If you want the whole system (software, monitoring, replying, choosing a tool), read our ${A("/guides/roofing-review-management", "roofing review management guide")}.</p>

<h2>Who should ask: the rep, not the crew</h2>
<p>On most roofing jobs, the homeowner spent weeks with one person: the rep who did the inspection, walked them through shingle colors, maybe sat with them for the adjuster meeting. The crew showed up at 7 am, worked fast and left. The homeowner may not know a single crew member's name.</p>
<p>So the ask should come from the person they know: the rep at the walkthrough where they collect the final check, or the project manager if that's who runs it.</p>
<p>One rule to know before you build this into rep pay: ${POLICY()} lists asking staff to get "a certain number of reviews" and asking for reviews that name a staff member as things not to do. So no "five reviews a month" quotas and no "make sure they mention Jake". Reward the thing the rep controls: doing the walkthrough and handing over the card on every job.</p>

<h2>When should a roofer ask for a Google review?</h2>
<p>Not contract day (no work yet) and not the day the last insurance check clears (often months later). Ask when the house looks finished and the mess is gone.</p>
<table>
<thead><tr><th>Roofing job</th><th>The moment to ask</th><th>What the homeowner is feeling</th></tr></thead>
<tbody>
<tr><td>Full replacement</td><td>Final walkthrough, after the dumpster leaves and the magnet sweep is done. Text that evening with a photo of the finished roof</td><td>Relief that the yard, the driveway and the flower beds survived</td></tr>
<tr><td>Storm or insurance job</td><td>Same walkthrough. Don't wait for the depreciation check or the final supplement</td><td>The scary part (a tarp, a leak, a claim) is over</td></tr>
<tr><td>Leak repair</td><td>Text after the first real rain with a dry ceiling</td><td>Proof. On repair day they only have your word</td></tr>
<tr><td>Inspection where you said "you don't need a roof yet"</td><td>Same day, while they're still surprised</td><td>Trust. These are some of the most convincing reviews a roofer can get</td></tr>
<tr><td>Gutters, skylights, small repairs</td><td>Before you leave, in person, plus a text</td><td>Small job, short memory. Ask while it's fresh</td></tr>
<tr><td>Property manager or HOA job</td><td>Once per manager or board contact, after a job that went smoothly</td><td>They hire every year and other managers believe them</td></tr>
</tbody>
</table>
<p>Insurance jobs carry a trap. If the claim was denied or came in short, the homeowner may be angry at the process, not at you. Ask anyway, the same way you ask everyone, after you've explained what happened. Skipping them is selective asking, which ${POLICY("Google's policy")} bans.</p>

<h2>Roofing review scripts</h2>
<p>Homeowners fear three things with a roofer: a crew that wrecks the yard, a company that won't be there if it leaks, and a storm chaser who disappears. Say the ask right after you've answered one of those.</p>
<div class="callout"><p><strong>At the final walkthrough:</strong> "We ran the magnet over the driveway and the beds twice, and here's the bag of nails we pulled. Your warranty paperwork is in this folder. If you've got a few minutes this week, a Google review really helps people around here pick a local roofer. Tap this card with your phone and it opens the review page."</p></div>
<div class="callout"><p><strong>Text, the evening of the walkthrough:</strong> "Hi Megan, it's Chris from Summit Roofing. Here's a photo of the finished roof from the street. Thanks for trusting us with it. If you're happy with how it went, an honest Google review would mean a lot: [link]. Anything you notice in the next few weeks, text me here."</p></div>
<div class="callout"><p><strong>Text, after the first rain on a leak repair:</strong> "Hi Sam, Chris from Summit. That was a real storm last night. Is the bedroom ceiling still dry? If it is and you have a minute, a Google review helps us a lot: [link]."</p></div>
<p>Send your direct link, never "look us up": after a hail storm, plenty of roofers are working your area. To get it, per ${LINK()}, open your Business Profile, go to your reviews and choose the option to get more reviews. The QR code can only be made from a computer browser, so print the card from your desktop.</p>

<h2>How many Google reviews does a roofer need?</h2>
<p>Search "roofer near me" or "roof repair" from the middle of your service area and look at who's on top of the map. ${RANK()} says ranking comes from relevance, distance and prominence, that prominence includes how many reviews you have, and that more reviews and positive ratings can help. Write down the leader's count and rating, and yours.</p>
<p>Say you have 22 reviews at 4.6 and the leader has 140 at 4.8.</p>
<ul>
<li><strong>Reviews to pass their count:</strong> 140 - 22 + 1 = <strong>119</strong>.</li>
<li><strong>Five-star reviews to reach 4.8:</strong> solve (4.6 × 22 + 5 × N) / (22 + N) ≥ 4.8. That's 101.2 + 5N ≥ 105.6 + 4.8N, so N = <strong>22</strong>. Check: (101.2 + 110) / 44 = 4.8.</li>
<li><strong>Months to close the count gap:</strong> gap ÷ (your new reviews a month - the leader's new reviews a month). Your new reviews = jobs a month × share who review when asked. To see the leader's pace, sort their reviews by newest and count the last 30 days.</li>
</ul>
<p>Say you finish 10 replacements and 25 repairs or inspections a month, and 1 in 4 customers you ask leaves a review (we know of no reliable industry figure, so measure your own). That's about 9 a month (8.75). If the leader adds 5, you gain a little under 4: 119 ÷ 3.75 is about 32 months.</p>
<table>
<thead><tr><th>Plan</th><th>Customers asked</th><th>Share who review (assumed)</th><th>New reviews</th><th>Months to close 119 (leader adds 5 a month)</th></tr></thead>
<tbody>
<tr><td>Ask replacements only</td><td>10 a month</td><td>1 in 4</td><td>about 2.5 a month</td><td>never (you're losing ground)</td></tr>
<tr><td>Ask every job, including repairs and inspections</td><td>35 a month</td><td>1 in 4</td><td>about 9 a month</td><td>about 32</td></tr>
<tr><td>Every job, plus one text to 500 past customers</td><td>500 once, then 35 a month</td><td>1 in 6 for the old list</td><td>about 83 in the first month or two, then 9 a month</td><td>about 11 (the list leaves 36, then you gain under 4 a month)</td></tr>
</tbody>
</table>
<p>The last row is the lesson: the people you roofed five years ago still live under your roof, and they're the biggest pile of unasked customers you have. Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one roofing review worth?</h2>
<p>${FIXR_ROOF_REPLACE()} puts the national average replacement at about $10,000, with most between $7,500 and $14,000. ${FIXR_ROOF_REPAIR()} puts the average repair at about $1,150, and a leak repair at $350 to $1,500. Prices swing a lot by region, roof size and material, so use your own.</p>
<p>Now the math. Say a stronger profile wins you one extra replacement a quarter. At $10,000 that's $40,000 a year in revenue. Say your gross margin is 25%: that's $10,000 a year in gross profit, from four jobs. And the homeowner who trusted you with a $400 flashing fix is the one who calls you when the whole roof is due.</p>

<h2>Storm season: why reviews matter more after hail</h2>
<p>After a big storm, homeowners get door knocks, flyers and calls from roofers they've never heard of, some from out of state. ${FTC_STORM()} tells them to check "online review sites you trust", search the company's name with words like "scam" or "complaint", and confirm license and insurance before signing. In other words, the government is telling your future customers to read your reviews.</p>
<p>What helps you then is recent reviews from people in nearby towns, built up steadily over years. That's one more reason to ask on every job all year, not in a burst every spring.</p>

<h2>How to get Google reviews for roofers from past customers</h2>
<p>Pull every job from the last three to five years from your roofing software, your accounting system or your contract folder: name, mobile number, the job and the month. Mention the job in the text, because "we replaced your roof after the June hail in 2023" jogs the memory better than "your recent service". Send about 15 a day, newest first, and one reminder a few days later. Winter is a good time in most of the country, when crews are slower and someone can answer every reply. The full walkthrough is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>
<p>Some will reply with a problem instead, like a drip by the chimney. Send someone out, fix it, then ask: a warranty call handled well is what the next homeowner wants to read about.</p>

<h2>What to do when a roofing job went badly</h2>
<p>A nail in a tire, a crushed shrub, a leak after the new roof, a claim that came in short. Fix what's yours to fix, explain what isn't (like the insurer's decision), then send the same request everyone gets. If a bad review comes in, reply calmly, skip the price talk and the claim details, and offer to talk offline.</p>

<h2>What Google doesn't allow</h2>
<ul>
<li><strong>No incentives.</strong> ${POLICY("Google's policy")} bans offering "payment, discounts, free goods and/or services" for reviews. That includes money off the final bill, a free gutter cleaning or a gift card. More in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only the happy ones,</strong> and no talking customers out of negative reviews. Ask every finished job the same way. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No pressure on the spot.</strong> Don't hand over the rep's tablet and wait. Leave the card.</li>
<li><strong>No reviews from canvassers' friends, family or crew,</strong> and no reviews from neighbors who watched the job but didn't hire you. Only customers.</li>
</ul>

<h2>Where we fit</h2>
<p>If you'd rather not run this by hand, we send a Google review request by text when each roofing job closes and run a one-time campaign to the homeowners you roofed in past years. Requests go to your Google review page only, every homeowner gets the same ask, and nobody is offered anything for a review. New clients get free custom NFC review cards their reps can hand over at the walkthrough. ${A("/results/presidential-roofing", "Presidential Roofing")} in Utah went from 27 to 43 Google reviews in 20 days. It costs {{PRICE:reviews}}; see ${A("/marketing/roofing/review-generation", "review generation for roofers")}. For the profile itself, read our ${A("/guides/google-business-profile-for-roofers", "Google Business Profile guide for roofers")}, and for the map, ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps for roofers")}.</p>
`,
    faq: [
      ["Who should ask roofing customers for a Google review?", "The person the homeowner knows best, usually the sales rep or project manager, at the final walkthrough. Most homeowners never learn the crew's names, so a request from the crew lands flat."],
      ["When should a roofer ask for a review on a replacement?", "At the final walkthrough, once the dumpster is gone and the driveway has been swept for nails, then by text that evening with a photo. Don't wait for the last insurance check, which can be months later."],
      ["How many Google reviews does a roofing company need?", "Enough to pass the top roofer on the map near you. Take their count, subtract yours and add one. Divide that by your new reviews a month minus theirs to see how many months it takes."],
      ["How can a roofer get reviews faster with so few jobs?", "Ask every job, including repairs and free inspections, and text every past roof customer from the last three to five years once. The old list is usually far bigger than a year of new jobs."],
      ["Can I knock money off the final bill for a Google review?", "No. Google's policy bans payments, discounts and free services in exchange for reviews, good or bad. Ask every customer the same way and offer nothing."],
      ["Can I pay my sales reps a bonus for reviews?", "Be careful. Google's policy lists asking staff to get a certain number of reviews, or reviews that name a staff member, as things not to do. Reward reps for doing the walkthrough and handing over the review card instead."],
    ],
  },

  // ---------------------------------------------------------------- 2. GARAGE DOOR COMPANIES
  {
    slug: "how-to-get-more-google-reviews-for-garage-door-companies",
    path: "/guides/how-to-get-more-google-reviews-for-garage-door-companies",
    title: "How to Get Google Reviews for Garage Door Companies",
    description: "How to get Google reviews for garage door companies: driveway scripts for techs, the best moment on spring and opener jobs, the gap math and Google's rules.",
    h1: "How to get Google reviews for garage door companies",
    lede: "To get Google reviews for a garage door company, have the tech ask in the driveway after running the door with the customer a few times, then text your direct review link before the truck pulls away. Garage door techs run several calls a day, so a shop that asks on every one can close a big review gap faster than most trades.",
    eyebrow: "Garage door reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every garage door call?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask in the driveway, right after the tech runs the door up and down with the customer and shows them the old spring or part. Text your direct review link before the truck leaves the street, so the review lands on your real profile and not a look-alike. New door installs get their text the next day. Your call volume is your advantage: at several calls per tech per day, asking on every one is how a small shop catches a big one.</p></div>

<p>Garage door calls have a shape most trades don't. The customer usually needs you today: the car is stuck inside, the door won't close at night, a spring snapped with a bang. They search on their phone, pick fast, and worry about being overcharged by a company they've never heard of. The job is often done in under two hours, and then they never think about garage doors again for years.</p>
<p>That gives you one clean chance to ask, in the driveway, while the door is working and the relief is real. This page covers that chance. For the wider picture (fake listings, copycat profiles, review software, replies), read our ${A("/guides/garage-door-reputation-management", "garage door reputation management guide")}.</p>

<h2>Why garage door reviews carry extra weight</h2>
<p>Google singles out this trade for advertisers: ${ADS_AV()} names just two categories that must pass Advanced Verification to run ads, garage door services in the US and locksmiths in the US and Canada. That rule is for Google Ads, not your Business Profile, but it tells you something about the trade. Customers have learned to be wary of the "low service call" that turns into a big bill.</p>
<p>So when a garage door customer reads reviews, they're looking for one thing above all: did the price on the phone match the price in the driveway? You can't tell customers what to write. But if your techs quote clearly before starting and stick to it, customers mention it on their own, and those reviews sell the next call better than anything on your website.</p>

<h2>When should a garage door tech ask for a review?</h2>
<p>The moment is the test run. The tech finishes, runs the door a few times with the customer watching, shows the balance and the safety reverse, and the customer sees it work. Ask right there.</p>
<table>
<thead><tr><th>Garage door job</th><th>The moment to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Broken spring, car stuck inside</td><td>After the customer backs the car out, or watches the door open smoothly</td><td>The emergency just ended. Their day is back on track</td></tr>
<tr><td>Door off track or cable snapped</td><td>After the test run, once you've explained what caused it</td><td>A door hanging crooked looks dangerous. Fixed, it's a big relief</td></tr>
<tr><td>Door stuck open at night</td><td>Text the next morning, not at 10 pm</td><td>They slept with a closed garage. Morning is when they'll write</td></tr>
<tr><td>New opener</td><td>After the tech pairs the remotes, keypad, car buttons or phone app with the customer</td><td>Setup is the part they dreaded. Done for them, it's the highlight</td></tr>
<tr><td>New door install</td><td>Text the next day with a photo from the street</td><td>Install day is noise and an old door on the driveway. The next day they see the house from the curb</td></tr>
<tr><td>Tune-up where nothing was needed</td><td>Same visit, in person</td><td>An honest "you're fine" is rare in this trade, and customers notice</td></tr>
<tr><td>Commercial overhead door</td><td>After sign-off, to the facility manager by name</td><td>A bay door down costs them money. Short downtime is what they'll mention</td></tr>
</tbody>
</table>

<h2>Garage door review scripts techs will actually use</h2>
<p>Techs on a five-call day won't read a paragraph. Give them one or two sentences and a card.</p>
<div class="callout"><p><strong>In the driveway, after a spring job:</strong> "That's your old spring, see where it snapped? New ones are on, the door's balanced and it reverses when it hits something. Same price we quoted on the phone. If you've got a minute later, a Google review helps us a lot. Just tap this card with your phone."</p></div>
<div class="callout"><p><strong>Text, before the truck leaves:</strong> "Hi Angela, it's Marcus from Valley Garage Doors. Thanks for having us out for the spring today. If you're happy with how it went, an honest Google review helps your neighbors find a garage door company they can trust: [link]. Any noise or trouble with the door, text me here."</p></div>
<div class="callout"><p><strong>Text, the day after a new door:</strong> "Morning Paul, Marcus from Valley. Here's a photo of the new door from the street yesterday. Hope it looks as good from the kitchen window. If you have a minute, a Google review would mean a lot: [link]."</p></div>

<h2>Make sure the review lands on your real profile</h2>
<p>In some areas, search results for garage door repair are crowded with similar names. If you say "find us on Google", a happy customer can end up reviewing the wrong company. Always send the direct link. Per ${LINK()}, open your Business Profile, go to your reviews and choose the option to get more reviews, then copy the link. The QR code for printed cards can only be made from a computer browser. Or make the link in a few seconds with our ${A("/tools/google-review-link-generator", "Google review link generator")}.</p>
<p>Put the same link on the card, in the text, on the invoice email and on the sticker some shops leave on the opener. One link, everywhere.</p>

<h2>How many Google reviews does a garage door company need?</h2>
<p>Search "garage door repair" from the middle of your service area and note the top company on the map: review count and rating. ${RANK()} says ranking depends on relevance, distance and prominence, and that more reviews and positive ratings can help. Then do two gaps.</p>
<p>Say you have 85 reviews at 4.7 and the leader has 410 at 4.9.</p>
<ul>
<li><strong>Count gap:</strong> 410 - 85 + 1 = <strong>326 reviews</strong>.</li>
<li><strong>Rating gap:</strong> solve (4.7 × 85 + 5 × N) / (85 + N) ≥ 4.9. That's 399.5 + 5N ≥ 416.5 + 4.9N, so N = <strong>170 five-star reviews</strong>. Check: (399.5 + 850) / 255 = 4.9. A rating gap of 0.2 at the top end takes a lot of reviews, so protect your rating while you grow your count.</li>
</ul>
<p>Now the time. Say you run 2 techs at 4 calls a day, 22 days a month: 176 jobs. We don't know of a reliable industry figure for the share of customers who review when asked, so the rows below assume one. Count the leader's reviews from the last 30 days to see their pace; say they add 20 a month.</p>
<table>
<thead><tr><th>Shop</th><th>Jobs a month</th><th>Share who review (assumed)</th><th>New reviews a month</th><th>Gain on leader</th><th>Months to close 326</th></tr></thead>
<tbody>
<tr><td>2 techs, asking now and then</td><td>176</td><td>1 in 10</td><td>about 18</td><td>losing 2 a month</td><td>never</td></tr>
<tr><td>2 techs, every job asked</td><td>176</td><td>1 in 5</td><td>about 35</td><td>15</td><td>about 22</td></tr>
<tr><td>2 techs, every job, card plus text</td><td>176</td><td>1 in 3</td><td>about 59</td><td>39</td><td>about 8</td></tr>
<tr><td>Solo tech, every job, card plus text</td><td>88</td><td>1 in 3</td><td>about 29</td><td>9</td><td>about 35</td></tr>
</tbody>
</table>
<p>The same two techs are years apart depending on whether they ask every time. Measure your own share for a month (reviews received ÷ customers asked) and plug it into the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one garage door review worth?</h2>
<p>${FIXR_GD_REPAIR()} puts the national average repair at about $250, mostly $150 to $350, with torsion springs at $200 to $350 and opener repairs at $100 to $300. ${FIXR_GD_INSTALL()} puts an installed door at about $993 on average, mostly $700 to $2,000. Both were last updated in January 2025, and your prices will differ, so use your own.</p>
<p>Say a stronger profile brings two more spring calls a week at $250. That's $500 a week, about $2,170 a month (500 × 52 ÷ 12), or $26,000 a year. Now say one in every 20 of those repair customers comes back for a new door or opener within a few years. Repair customers who trusted you once are your cheapest install leads, and they found you through reviews.</p>

<h2>How to get Google reviews for garage door companies from past customers</h2>
<p>Garage door customers are mostly one-visit, which means your job history is full of people who had a good experience and were never asked. Pull the last 12 to 24 months with the job and the month: "the spring we replaced in March" jogs the memory. Text about 15 a day, newest first, with one reminder. Put builders, property managers and realtors on the list once each, not once per address. If an old customer replies with a problem (a noisy opener, a door that drifts), send someone, fix it, then ask.</p>

<h2>When a garage door job went wrong</h2>
<p>The common ones: the second spring broke a month after you replaced one (and the customer wonders why you didn't do both), a remote stopped working, a price that felt high for a short visit, or a tech who was late on an emergency. Make it right, explain plainly, then send the same request everyone gets. Leaving them out is selective asking. If a review looks fake, like a competitor or someone who was never your customer, there's a process to report it: see ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}.</p>

<h2>What Google doesn't allow</h2>
<p>From ${POLICY()}:</p>
<ul>
<li><strong>No incentives:</strong> no $25 off the next tune-up, no free lube service, no gift card, for any review, good or bad.</li>
<li><strong>No selective asking:</strong> ask every customer the same way, and don't talk anyone out of a bad review. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No pressure on the premises:</strong> don't stand in the driveway holding the customer's phone while they type.</li>
<li><strong>No tech quotas or name coaching:</strong> asking staff to get a certain number of reviews, or reviews that name a staff member, is listed as a problem. Reward techs for closing every job in the app and handing over the card.</li>
<li><strong>No reviews from you, family or employees,</strong> current or former.</li>
</ul>

<h2>Where we fit</h2>
<p>If you want this to run without a tech having to remember on a five-call day, we text a Google review request when each garage door job closes and run a one-time campaign to your past customers. The link goes straight to your own Google review page, so reviews don't drift to a look-alike listing, and no customer is skipped or offered anything. New clients get free custom NFC review cards techs can leave in the driveway. It costs {{PRICE:reviews}}; see ${A("/marketing/garage-door-repair/review-generation", "review generation for garage door companies")}. For the profile itself, read our ${A("/guides/google-business-profile-for-garage-door-companies", "Google Business Profile guide for garage door companies")}, and for the map, ${A("/guides/how-to-rank-higher-on-google-maps-for-garage-door-companies", "how to rank higher on Google Maps for garage door companies")}.</p>
`,
    faq: [
      ["When should a garage door tech ask for a Google review?", "In the driveway, right after running the door a few times with the customer and showing them the old part. Then text the direct review link before the truck leaves. For new doors, text the next day with a photo from the street."],
      ["How do I stop customers reviewing the wrong garage door company?", "Never say find us on Google. Send your direct review link from your Business Profile on the card, in the text and on the invoice, so every review lands on your real profile."],
      ["How many Google reviews does a garage door company need?", "Search garage door repair from the middle of your area and note the top company's count. Their count minus yours plus one is your gap. Divide it by your new reviews a month minus theirs for the months. Because garage door shops run many calls a month, asking on every job closes a big gap much faster than in low-volume trades."],
      ["Can I give a discount on the next service for a review?", "No. Money off a future tune-up or a free lube service is an incentive, which Google's policy bans for any review, good or bad. A clear quote that matches the final bill earns better reviews than a coupon would."],
      ["Can I pay my techs per Google review?", "Paying per review pushes techs toward quotas, and Google's policy lists asking staff to get a certain number of reviews, or reviews that name a staff member, as things not to do. Pay for what the tech controls instead: closing every job in the app and leaving a review card in every driveway."],
      ["How do I get my Google review link or QR code?", "Open your Business Profile, go to your reviews and choose the option to get more reviews, then copy the link. Google says the QR code can only be made from a computer browser, not a phone."],
    ],
  },

  // ---------------------------------------------------------------- 3. PEST CONTROL
  {
    slug: "how-to-get-more-google-reviews-for-pest-control",
    path: "/guides/how-to-get-more-google-reviews-for-pest-control",
    title: "How to Get Google Reviews for Pest Control Companies",
    description: "How to get Google reviews for pest control: when to ask if results take weeks, how often to ask plan members, keeping bed bugs private, and the gap math.",
    h1: "How to get Google reviews for pest control companies",
    lede: "To get Google reviews for a pest control company, ask when the customer has seen the result (no more ants on the counter, empty traps), not on the first treatment day. Ask recurring plan members once a year, and send your direct review link by text with a message that never names an embarrassing pest. Your member list is your biggest source of reviews.",
    eyebrow: "Pest control reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every pest control customer asked for a Google review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask when the customer can see the result, which in pest control is often the follow-up visit, not the first one. One-time jobs with instant results (a wasp nest, a wildlife removal) get asked the same day. Recurring members get asked once a year, not every quarter. Keep review texts discreet: a lock-screen preview that says "bed bugs" is a good way to lose a customer. Then text your current and past members once. In the gap math below, that list closes more of the gap than a year of new customers.</p></div>

<p>Pest control has a timing problem most trades don't. A plumber fixes the leak and the customer sees it stop. When your treatment needs days or weeks to work, the customer you just treated may still see bugs tonight. Ask for a review then and you're asking them to rate a promise.</p>
<p>The other thing that sets pest control apart: much of your revenue is recurring. A customer on a quarterly plan sees your tech four times a year for years. That's a relationship to protect, not a review to squeeze out every visit. This page covers when and how to ask. The system view (software, monitoring, replies, choosing a tool) is in our ${A("/guides/pest-control-review-management", "pest control review management guide")}.</p>

<h2>When should a pest control company ask for a review?</h2>
<p>Ask at the point where the customer can tell the difference. That point depends on the pest.</p>
<table>
<thead><tr><th>Pest control job</th><th>The moment to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Ants or roaches, new customer</td><td>At or after the follow-up visit, once activity has clearly dropped</td><td>On day one they still see bugs. A week or two later they notice the kitchen is clear</td></tr>
<tr><td>Mice or rats</td><td>After exclusion work is done and the traps come up empty on the check visit</td><td>Silence in the attic at night is the result they care about</td></tr>
<tr><td>Wasp or hornet nest</td><td>Same day, before the tech leaves</td><td>Instant result. The kids can use the back door again</td></tr>
<tr><td>Bed bugs</td><td>After the final follow-up inspection finds nothing, with a discreet text</td><td>Weeks of stress just ended. Privacy matters more here than anywhere</td></tr>
<tr><td>Termite treatment</td><td>After treatment is complete and you've walked them through the warranty</td><td>The fear is damage to the house. The warranty is the relief</td></tr>
<tr><td>Termite or wood-destroying insect inspection for a home sale</td><td>After the report is delivered, to the buyer, seller or agent who hired you</td><td>Agents refer inspections all year. One agent's review reaches other agents</td></tr>
<tr><td>Mosquito service</td><td>Text after the first weekend</td><td>A backyard evening without bites is the proof</td></tr>
<tr><td>Recurring plan member</td><td>Once a year, after a visit where the tech caught something early</td><td>"They found it before it was a problem" is the best review a plan can get</td></tr>
</tbody>
</table>
<p>If you run a quarterly plan, a simple rhythm works: ask a new member after the second visit, then once a year at most. Asking every visit trains people to ignore you, and a member who already left a review has nothing more to give you.</p>

<h2>Keep it private: discreet review requests</h2>
<p>Nobody wants a neighbor, a coworker glancing at their phone, or a guest to know they had bed bugs or rats. Some would rather the neighbors didn't notice your truck at all. So:</p>
<ul>
<li><strong>Don't name the pest in the text.</strong> "Thanks for having us out for your follow-up" works. "Thanks for trusting us with your bed bug problem" shows up on a lock screen.</li>
<li><strong>Don't ask them to mention it.</strong> You can't tell customers what to write anyway. Many will leave a short, general review, and that's fine. A five-star review that says "fast, professional, problem solved" still counts.</li>
<li><strong>Commercial accounts are different.</strong> A restaurant or property manager may not want a public review that ties them to pests at all. Ask once, make it easy to say no, and never push.</li>
</ul>

<h2>Pest control review scripts</h2>
<p>Pest control customers worry about two things you can speak to: is this safe around my kids and pets, and will the bugs come back. Answer the worry out loud first, then ask.</p>
<div class="callout"><p><strong>In person, at the follow-up visit:</strong> "Traps are empty and I didn't find any new droppings, so the entry points we sealed are holding. I'll keep checking them on your regular visits. If you've got a minute this week, a Google review helps people around here find us. This card opens the page if you tap it with your phone."</p></div>
<div class="callout"><p><strong>Text, after a follow-up (discreet):</strong> "Hi Jen, it's Luis from Clearview Pest. Thanks for having us back out today. Glad things have calmed down. If you're happy with the service, an honest Google review would mean a lot to our small team: [link]. Anything you see before your next visit, text me here."</p></div>
<div class="callout"><p><strong>Text to a plan member, once a year:</strong> "Hi Mark, Luis from Clearview. You've been on our quarterly plan for two years and we've never asked: would you leave us a short Google review? [link]. Thanks for sticking with us."</p></div>
<p>Use your direct link every time. Per ${LINK()}, open your Business Profile, go to your reviews and choose the option to get more reviews, then copy the link. Make the QR code for your cards on a computer browser, since Google says it can't be made on a phone.</p>

<h2>How many Google reviews does a pest control company need?</h2>
<p>Search "pest control near me" or "exterminator" from the middle of your service area and write down the top company's review count and rating, and yours. ${RANK()} names relevance, distance and prominence, counts your number of reviews under prominence, and says more reviews and positive ratings can help.</p>
<p>Say you have 48 reviews at 4.5 and the leader has 260 at 4.8.</p>
<ul>
<li><strong>Count gap:</strong> 260 - 48 + 1 = <strong>213 reviews</strong>.</li>
<li><strong>Rating gap:</strong> solve (4.5 × 48 + 5 × N) / (48 + N) ≥ 4.8. That's 216 + 5N ≥ 230.4 + 4.8N, so N = <strong>72 five-star reviews</strong>. Check: (216 + 360) / 120 = 4.8.</li>
</ul>
<p>Now the time. Say you add 40 new customers a month and have 600 people on recurring plans. We don't know of a reliable industry figure for the share who review when asked, so the table assumes 1 in 4; measure your own. Say the leader adds 10 a month (count their last 30 days to check).</p>
<table>
<thead><tr><th>Plan</th><th>Customers asked a month</th><th>New reviews a month (1 in 4)</th><th>Gain on leader</th><th>Months to close 213</th></tr></thead>
<tbody>
<tr><td>Ask new customers only</td><td>40</td><td>10</td><td>0</td><td>never</td></tr>
<tr><td>New customers, plus each member once a year</td><td>40 + 50 (600 ÷ 12)</td><td>about 22</td><td>about 12</td><td>about 17</td></tr>
<tr><td>New customers, plus one text to all 600 members up front</td><td>600 once, then about 78 a month (40 new + the 450 who didn't review, re-asked once a year)</td><td>150 from the list, then about 20</td><td>about 10</td><td>about 8 (63 left after the list)</td></tr>
</tbody>
</table>
<p>These are rough: a member who already reviewed won't review again, so the yearly re-asks shrink over time.</p>
<p>For most pest control companies, the member list is the lever. These are people who've paid you for years and were never asked. Try your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one pest control review worth?</h2>
<p>${HCP_PEST()} (updated May 2026) lists a one-time residential service at $100 to $300, a quarterly plan at $120 to $300 a year, monthly plans at $40 to $80 a visit, mouse treatment at $150 to $400, termite treatment at $500 to $3,000 or more, and bed bugs at $1,000 to $4,000 or more. Prices vary a lot by region, pest and home size, so use your own.</p>
<p>The value is in what a customer becomes. Say your plan bills $X a year and the average member stays Y years: each new member is worth X × Y, plus any one-time jobs (a mouse problem, a termite treatment) along the way. If your plan is $300 a year and members stay three years, that's $900 per member before add-ons. So if a stronger profile brings just three new members a month, that's 36 a year, or about $32,400 in plan revenue over their lifetime, from reviews you asked for.</p>

<h2>Licensing and the questions reviews answer</h2>
<p>Customers often want to know the tech is trained and licensed. Per ${EPA_CERT()}, states, territories and tribes certify pesticide applicators, and many states require all commercial applicators to be certified. You can't ask customers to mention that, but you can make it visible: techs who explain what they're applying and where, and leave a written service note, tend to get reviews that mention being careful and explaining things. Those reviews answer the safety worry for the next parent or pet owner reading.</p>

<h2>How to get Google reviews for pest control from past customers</h2>
<p>Start with current members, then customers who cancelled on good terms (moved away, sold the house), then one-time customers from the last 12 to 24 months. Text about 15 a day, with one reminder a few days later. Late winter, before ant and termite season picks up in most areas, is a calmer time to answer replies. Some will reply "actually, we're seeing ants again". Treat that as a service call: send the tech, fix it, then ask. The full method is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>

<h2>What Google doesn't allow</h2>
<ul>
<li><strong>No incentives.</strong> ${POLICY("Google's policy")} bans "payment, discounts, free goods and/or services" for reviews. A free re-treatment, a month off the plan or a free mosquito visit for a review all count. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only the happy ones.</strong> Don't skip the customer whose ants came back. Ask after you fix it, the same way as everyone. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No pressure at the door</strong> and no review quotas for techs. The policy lists asking staff to get a certain number of reviews, or reviews that name a staff member, as things not to do.</li>
<li><strong>No reviews from you, your family or your techs,</strong> current or former.</li>
</ul>
<p>Review cards help techs ask without a speech: a card the customer taps or scans later, in private, suits this trade well. More on that in ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Where we fit</h2>
<p>If you'd rather not run this by hand, we text a Google review request, worded so it never names the pest, when each job closes, and run a one-time campaign to your member and past-customer list. Requests go only to your Google review page, the customer whose ants came back gets the same ask as everyone else once it's fixed, and nobody is offered a free visit or anything else for a review. New clients get free custom NFC review cards techs can leave for customers to tap later, in private. It costs {{PRICE:reviews}}; see ${A("/marketing/pest-control/review-generation", "review generation for pest control companies")}. For the profile itself, read our ${A("/guides/google-business-profile-for-pest-control", "Google Business Profile guide for pest control")}, and for the map, ${A("/guides/how-to-rank-higher-on-google-maps-for-pest-control", "how to rank higher on Google Maps for pest control")}.</p>
`,
    faq: [
      ["When should a pest control company ask for a Google review?", "When the customer can see the result. For ants, roaches and rodents that's usually the follow-up visit. For wasp nests and other instant fixes, ask the same day. Text your direct review link right after."],
      ["How often should I ask recurring plan customers for a review?", "Ask a new member after the second visit, then no more than once a year, ideally after a visit where the tech caught something early. Asking every quarter trains people to ignore you."],
      ["How do I ask for reviews after bed bug or rodent jobs?", "Keep the text discreet: don't name the pest, since it can show on a lock screen. Thank them for the visit, send the link, and let them write whatever they want."],
      ["How many Google reviews does a pest control company need?", "Search pest control near me from the middle of your area and note the top company's count. Their count minus yours plus one is your gap. Count your recurring members when you work out the months, because asking them is usually the fastest way to close it."],
      ["Can I offer a free re-treatment or a month off for a review?", "No. A free visit or a plan discount counts as an incentive, and Google's policy bans payments, discounts and free goods or services in exchange for reviews, good or bad. Fix problems because they're problems, and ask for the review separately."],
      ["Where do most pest control reviews come from?", "Usually the recurring member list. Those customers have paid you for years and were never asked. Text each member once, then ask once a year after that."],
    ],
  },
];
