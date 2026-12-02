// "How to get Google reviews for <trade>" guides, family 4 (added 2026-12-01 from Google Search Console, all 0 clicks).
// Queries and intent:
// 1. how-to-get-more-google-reviews-for-hvac: "how to get google reviews for hvac" (+ "how to get more google reviews
//    hvac company"). Intent: an HVAC owner wants the exact moments to ask on each kind of HVAC job, words to use, and how
//    many reviews it takes to catch the shop above them on the map, at their own job volume.
// 2. how-to-get-more-google-reviews-for-plumbers: "how to get google reviews for plumbers". Intent: same, for a plumbing
//    shop whose work is mostly stressful emergencies, after-hours calls and one-time customers.
// 3. how-to-get-more-google-reviews-for-electricians: "how to get google reviews for electricians" (22 impressions).
//    Intent: same, for an electrical contractor whose bigger jobs run through permits, inspections and the utility.
// These are practical "how to ask" pages. The system view (software, monitoring, replies, done-for-you comparison) lives in
// /guides/<trade>-review-management; ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>.
//
// Sources read 2026-12-01: Google's prohibited and restricted content policy (contributionpolicy/answer/7400114: no
// incentives, no discouraging negative reviews or selectively soliciting positive ones, no pressure to review "while on
// the premises", and staff should not be asked to get "a certain number of reviews" or reviews naming a staff member);
// Google's review tips page (business/answer/3474122: Google Account needed, can be a non-Gmail address; link or QR code);
// Google's "Create a Google link or QR code to request reviews" (business/answer/16816815: Read reviews > Get more
// reviews; QR codes only from a computer browser); Google's local ranking page (business/answer/7091: "More reviews and
// positive ratings can help your business's local ranking"). Fixr cost guides: AC repair $250-$700, avg $375 (updated
// 2026-01-29); central AC installation $5,000-$12,000, about $6,000 avg (2026-01-28); emergency plumbing visit $215-$655,
// avg $377 (published 2026-10-31); gas water heater replacement $1,000-$2,700, avg $1,900 (2026-01-30); electrician visit
// $176-$327 and panel replacement $1,325-$2,466 (2025-01-31).
// Left out (could not verify): any "share of customers who leave a review when asked" figure (the guides use a stated
// assumption and tell the owner to measure their own), review-to-call conversion stats, any Google category names, state
// licensing specifics, how often Google filters reviews.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const TIPS = (t = "Google's review tips page") => A("https://support.google.com/business/answer/3474122", t);
const LINK = (t = "Google's help page on review links and QR codes") => A("https://support.google.com/business/answer/16816815", t);
const RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);

// Cost guides (read 2026-12-01)
const FIXR_ACR = (t = "Fixr's AC repair cost guide") => A("https://www.fixr.com/costs/air-conditioner-repair", t);
const FIXR_ACI = (t = "Fixr's AC installation guide") => A("https://www.fixr.com/costs/air-conditioner-installation", t);
const FIXR_PLUMB = (t = "Fixr's emergency plumbing cost guide") => A("https://www.fixr.com/articles/emergency-plumbing-costs-an-in-depth-guide-to-repairs-and-insurance", t);
const FIXR_WH = (t = "Fixr's gas water heater guide") => A("https://www.fixr.com/costs/gas-water-heater", t);
const FIXR_ELEC = (t = "Fixr's electrician cost guide") => A("https://www.fixr.com/costs/electrician", t);

export const guidesTr12 = [
  // ---------------------------------------------------------------- 1. HVAC
  {
    slug: "how-to-get-more-google-reviews-for-hvac",
    path: "/guides/how-to-get-more-google-reviews-for-hvac",
    title: "How to Get Google Reviews for HVAC Companies, Job by Job",
    description: "How to get Google reviews for HVAC: when to ask on repairs, installs and tune-ups, scripts for techs, the gap math to pass the top shop, and Google's rules.",
    h1: "How to get Google reviews for an HVAC company",
    lede: "To get Google reviews for an HVAC company, ask every customer at the moment the house is comfortable again, then text your direct review link within the hour. For a new system, wait until the morning after the first night on it. Ask maintenance members once a year, and work out how many reviews you need with simple math before you start.",
    eyebrow: "HVAC reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every HVAC call?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the tech asks in person when cold (or warm) air is coming out of the vents, and a text with your direct Google review link goes out before the van leaves the street. Replacement customers get their text the morning after the install. Maintenance members get asked once a year, after a visit where the tech found something. Do the gap math below so you know your target, and never put review quotas on techs: Google's policy names that as a problem.</p></div>

<p>HVAC has a problem most trades don't. Your best review moments all land in the same few weeks: the first heat wave and the first cold snap. Those are the weeks when techs run back-to-back calls, skip closing jobs in the app, and nobody asks anyone for anything. Most HVAC companies don't have a review problem. They have a July problem.</p>
<p>This page is about the asking: when, what to say, and how many you need. If you want the whole system (software, monitoring, replies), that's our ${A("/guides/hvac-review-management", "HVAC review management guide")}.</p>

<h2>How many Google reviews does an HVAC company need?</h2>
<p>Enough to pass the shop that sits at the top of the map for "AC repair near me" in your area. ${RANK()} says plainly that more reviews and positive ratings can help your local ranking, next to relevance and distance. So start by writing down two numbers for the top shop and for you: review count and star rating.</p>
<p>Say you have 64 reviews at 4.4, and the leader has 212 at 4.7. Two separate gaps:</p>
<ul>
<li><strong>Count gap:</strong> their count minus yours, plus one. 212 - 64 + 1 = <strong>149 reviews</strong>.</li>
<li><strong>Rating gap:</strong> how many five-star reviews lift 4.4 to 4.7? Solve (4.4 × 64 + 5 × N) / (64 + N) ≥ 4.7. That gives N = 64. Check it: (281.6 + 320) / 128 = 4.7. So <strong>64 five-star reviews</strong>, and more if some come in at four stars.</li>
</ul>
<p>Now the time it takes. Months = gap ÷ (jobs a month × share of customers who review when asked). We don't know of a reliable industry number for that share, so measure yours for a month. If you closed 120 jobs a month and 1 in 5 reviewed, that's 24 new reviews a month. But the leader doesn't stand still: sort their reviews by newest and count the last 30 days. If they add 8 a month, you gain 16 a month on them.</p>
<table>
<thead><tr><th>Your jobs a month</th><th>Share who review</th><th>Your new reviews</th><th>Leader adds</th><th>Months to close a 149 gap</th></tr></thead>
<tbody>
<tr><td>60</td><td>1 in 5</td><td>12</td><td>8</td><td>about 38 (149 ÷ 4)</td></tr>
<tr><td>120</td><td>1 in 5</td><td>24</td><td>8</td><td>about 10 (149 ÷ 16)</td></tr>
<tr><td>120</td><td>1 in 3</td><td>40</td><td>8</td><td>about 5 (149 ÷ 32)</td></tr>
</tbody>
</table>
<p>The first row is the honest lesson: a small shop asking now and then never catches a busy one. The fix is asking on every job and lifting the share who say yes, not another month of hoping. Plug your own numbers into the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is a review worth to an HVAC shop?</h2>
<p>${FIXR_ACR()} puts the average AC repair at $375, with most between $250 and $700. ${FIXR_ACI()} puts a central AC install at $5,000 to $12,000, about $6,000 on average. Your prices will differ, so use your own. The point: if a stronger profile brings you just two more repair calls a month at $375, that's $750 a month, or 24 extra callers a year. Say one in ten of them later replaces a system with you: that's about two installs, roughly $12,000 at Fixr's average. And a repair customer who joins your maintenance plan is worth the plan price times the years they stay. Say yours is $X a year and members stay four years: that's 4X per member, before any repairs.</p>

<h2>When should an HVAC tech ask for a review?</h2>
<p>Ask when the customer feels the result, not when the paperwork is done. In HVAC that moment is physical: air coming out of the register, the house getting quieter, the furnace lighting on the first try.</p>
<table>
<thead><tr><th>HVAC job</th><th>The moment to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>No-cool call in summer</td><td>In person, when the tech holds a hand to the vent with the homeowner and shows the failed part (capacitor, contactor). Text follows within the hour</td><td>Relief peaks when the cold air starts. By evening, they're back to normal life</td></tr>
<tr><td>No-heat call at night or on a weekend</td><td>Text the next morning, not at 11 pm</td><td>A tired family at midnight won't write anything. A warm one at breakfast will</td></tr>
<tr><td>Full system replacement</td><td>Text the morning after install day, with a photo of the new unit</td><td>One night of quiet, even temperature is the proof. Install day itself is noise, ladders and a crew in the attic</td></tr>
<tr><td>Ductless mini-split</td><td>After the tech walks them through the remote</td><td>The room that was always too hot is fixed, and they know how to use it</td></tr>
<tr><td>Maintenance tune-up</td><td>Once a year per member, after a visit where the tech caught something (a weak capacitor, a clogged drain line)</td><td>"They found it before it broke" is the best review a plan can get</td></tr>
<tr><td>Commercial rooftop unit</td><td>After sign-off, to the facility or property manager by name</td><td>They hire every year and other managers trust their word</td></tr>
</tbody>
</table>
<p>Replacement buyers are a special case. They usually met a comfort advisor or estimator first, and some compared several quotes. Ask after the install, not after the sale: a review written on signing day is about the salesperson, and one written after a quiet first night is about the whole company.</p>

<h2>Scripts HVAC techs can use</h2>
<p>Give techs one line they can say without feeling like salespeople, and a card to hand over. Here's what that can sound like:</p>
<div class="callout"><p><strong>At the vent, after a repair:</strong> "Feel that? That's 20 degrees colder than the room. It was the capacitor, and here's the old one. If you've got a minute later, a Google review helps us a lot. This card opens the page when you tap it with your phone."</p></div>
<div class="callout"><p><strong>Text, the morning after an install:</strong> "Morning Linda, it's Mike at Desert Air. How was the first night on the new heat pump? Here's a photo of it from yesterday. If you're happy with how the crew did, an honest Google review would mean a lot: [link]. If anything's off, text me here."</p></div>
<div class="callout"><p><strong>Text to a maintenance member, once a year:</strong> "Hi Ray, thanks for having Carlos out for the fall check. Glad he caught that drain line before it backed up. You've been on our plan three years and we've never asked: would you leave us a Google review? [link]"</p></div>
<p>Make the link from your Google Business Profile: per ${LINK()}, open the profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>. The same screen makes a QR code, but only from a computer browser. Print it on the card, or use an NFC card the customer taps (see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}).</p>

<h2>Tech bonuses and Google's rules</h2>
<p>Lots of shops want to reward techs for reviews. Read ${POLICY()} before you set that up. It lists two things owners do with staff as examples of what not to do: asking staff to get <em>a certain number of reviews</em>, and asking staff to get reviews with specific content, including content that names a staff member. So "five reviews a week" quotas and "make sure they mention your name" coaching are out, even if customers often mention the tech on their own.</p>
<p>What you can reward instead: closing every job in the app (no closed job, no request), and the share of jobs where the tech handed over the card. Those are things the tech controls.</p>
<p>The same policy also bans:</p>
<ul>
<li><strong>Incentives.</strong> No discounts, free filter changes or gift cards for a review, good or bad.</li>
<li><strong>Asking only happy customers.</strong> Selectively asking for positive reviews breaks the rules. Ask every completed job the same way. More in ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Pressure.</strong> Don't hand the customer the tech's tablet and wait while they write it. Hand over the card and leave.</li>
<li><strong>Reviews from you, your family or your staff.</strong> Current or former employment is named as a conflict of interest.</li>
</ul>

<h2>How to get Google reviews for HVAC from past customers</h2>
<p>Your service history is a list of people who were never asked. Pull every customer from the last 12 to 24 months, newest first, with the job and the month. Spring and fall shoulder weeks are the right time to text them: the phones are quieter and you can answer every reply yourself. Mention the job: "We replaced your furnace in January" gets far more replies than "your recent service". Send about 15 a day and one reminder a few days later. The step-by-step version is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>

<h2>What about the jobs that went badly?</h2>
<p>Ask them too, after you fix it. The callback where the same unit failed twice in a week, the install where the crew scratched the floor: deal with it first, then send the same request everyone else gets. Skipping unhappy customers is gating. And a customer who watched you come back on a Saturday often writes the most convincing review you'll get, because it answers the fear every HVAC buyer has: what happens when something goes wrong?</p>

<h2>Where we fit</h2>
<p>If you'd rather not run this yourself, we send a Google review request by text after every closed job and run a one-time past-customer campaign. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their techs. Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. It costs {{PRICE:reviews}}; see ${A("/marketing/hvac/review-generation", "review generation for HVAC companies")}, and for the rest of the map picture, ${A("/guides/how-to-rank-higher-on-google-maps-for-hvac", "how to rank higher on Google Maps for HVAC")}.</p>
`,
    faq: [
      ["How do HVAC companies get more Google reviews?", "Ask every customer when they feel the result (cold air at the vent, heat back on), then text your direct Google review link within the hour. Text replacement customers the morning after install, ask maintenance members once a year, and ask past customers once in a slow season."],
      ["How many Google reviews does my HVAC company need?", "Enough to pass the top shop on the map. The count gap is their reviews minus yours plus one. Divide that by the reviews you add each month minus the reviews they add each month to see how long it takes."],
      ["Can I pay my techs a bonus for Google reviews?", "Be careful. Google's policy lists asking staff to get a certain number of reviews, or reviews that name a staff member, as examples of what not to do. Reward techs for closing jobs in the app and handing over review cards instead."],
      ["Should I ask for a review on install day?", "Usually not. Text the morning after, once the family has had a quiet night on the new system. Install day is about ladders and noise, and the review will be shorter."],
      ["Can I offer a free tune-up for a Google review?", "No. Google bans discounts, free services and gifts in exchange for reviews, even if you'd give it for any review. Ask everyone the same way and offer nothing."],
      ["How do I get my Google review link or QR code?", "Open your Business Profile, choose Read reviews, then Get more reviews, and copy the link. Google says the QR code can only be made from a computer browser, not a phone."],
    ],
  },

  // ---------------------------------------------------------------- 2. PLUMBERS
  {
    slug: "how-to-get-more-google-reviews-for-plumbers",
    path: "/guides/how-to-get-more-google-reviews-for-plumbers",
    title: "How to Get Google Reviews for Plumbers: Scripts and Timing",
    description: "How to get Google reviews for plumbers: when to ask after leaks, clogs and water heaters, texts that work after hours, the gap math, and what Google bans.",
    h1: "How to get Google reviews for plumbers",
    lede: "To get Google reviews as a plumber, ask once the water is stopped and the floor is dry, then text your direct review link within an hour. For water heaters, text the next morning after the first hot shower. Set the request to go out when the job closes, so after-hours calls get asked too.",
    eyebrow: "Plumber reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every plumbing customer asked for a Google review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't ask while the customer is standing in water. Ask when the leak is fixed and the mess is cleaned up, hand over a card, and text the link within the hour. Water heater customers get their text the next morning. Make the request go out when the plumber closes the job, not when the office opens, so your 9 pm and Sunday calls (often your happiest customers) get asked. Work out your gap to the top plumber below, and ask everyone the same way.</p></div>

<p>Most plumbing customers don't plan to meet you. They find you on their phone with water spreading across the floor, pick from the map in a few minutes, and never think about plumbers again once the problem's gone. That makes plumbing reviews strange: the customers are grateful, but they're one-time, and they forget your name fast. The ask has to happen while the relief is fresh.</p>
<p>This page covers how to get Google reviews for plumbers: when to ask, what to say and how many you need. The software and reply side is in our ${A("/guides/plumbing-review-management", "plumbing review management guide")}.</p>

<h2>When should a plumber ask for a Google review?</h2>
<p>The rule for plumbing: ask after the stress ends, not during it. A homeowner with towels on the floor isn't writing anything. The same homeowner an hour later, with dry floors and running water, often will.</p>
<table>
<thead><tr><th>Plumbing job</th><th>When to ask</th><th>What's on their mind</th></tr></thead>
<tbody>
<tr><td>Burst pipe or active leak</td><td>Once the water is back on and the area is wiped down. In person, then a text within the hour</td><td>The damage stopped. They're relieved and still a bit shaken</td></tr>
<tr><td>Main line or toilet clog</td><td>Right after you show them the camera footage of a clear line, or flush twice together</td><td>Seeing it work beats being told it works</td></tr>
<tr><td>Water heater replacement</td><td>Text the next morning</td><td>The first hot shower is the review moment. Install day was a cold shower and a tank in the driveway</td></tr>
<tr><td>Sewer line repair or replacement</td><td>After the trench is backfilled and any inspection has passed</td><td>A yard that looks like a yard again</td></tr>
<tr><td>Slab leak or repipe</td><td>After drywall patches and the final walkthrough</td><td>The open walls were the scary part</td></tr>
<tr><td>Faucet, disposal or toilet install</td><td>Same day, before you leave</td><td>Small job, small memory. Ask while it's fresh</td></tr>
<tr><td>Landlord or property manager call</td><td>Once per manager, after a job that went smoothly, not per unit</td><td>One manager's review speaks to every other manager reading</td></tr>
</tbody>
</table>
<p>After-hours calls deserve a note. The 10 pm burst pipe is your most grateful customer of the week, and the one least likely to be asked, because the office is closed and the plumber goes straight home. If your request goes out when the job is closed in the app, it doesn't matter what time it is. If you text by hand, send it at 8 the next morning rather than at midnight.</p>

<h2>What to say: plumbing review scripts</h2>
<p>Plumbing customers worry about three things: a price that grows once you're in the house, being sold a repipe when a valve would do, and a mess left behind. Your ask works better if you've just answered one of those out loud.</p>
<div class="callout"><p><strong>In person, after a leak:</strong> "Okay, the new shutoff's in and there's no more drip. I wiped down under the sink and took the old valve with me. If you get a minute this week, a Google review really helps people find a plumber when they're in a panic like you were. Tap this card with your phone and it opens the page."</p></div>
<div class="callout"><p><strong>Text, the morning after a water heater:</strong> "Hi Priya, it's Joe at Northside Plumbing. Hope the first hot shower was a good one. We hauled the old tank away yesterday. If you're happy with the job, an honest Google review helps your neighbors find us: [link]. Any trouble with the new heater, text me here."</p></div>
<div class="callout"><p><strong>Text, after a late-night call:</strong> "Hi Dan, Rosa from Northside here. Sorry your Sunday night ended with a flooded laundry room, and glad it's dry now. If you have a minute, a Google review would help us a lot: [link]. Thanks for calling us."</p></div>
<p>Two things trip customers up. They need to be signed in to a Google Account to post, and ${TIPS()} notes the account can use a non-Gmail email address. And send the link, not "look us up on Google": with several plumbers nearby, they'll land on the wrong one. Make yours in seconds with our ${A("/tools/google-review-link-generator", "Google review link generator")}, or in your Business Profile under <em>Read reviews</em>, then <em>Get more reviews</em> (${LINK("Google's steps")}).</p>

<h2>How many Google reviews does a plumber need?</h2>
<p>Look up the plumber in the top spot when you search "plumber near me" from the middle of your service area. Write down their review count and rating, and yours.</p>
<p>Say you have 38 reviews at 4.6 and the leader has 96 at 4.8.</p>
<ul>
<li><strong>Reviews to pass them:</strong> 96 - 38 + 1 = <strong>59</strong>.</li>
<li><strong>Five-star reviews to reach 4.8:</strong> solve (4.6 × 38 + 5 × N) / (38 + N) ≥ 4.8, which gives N = 38. Check: (174.8 + 190) / 76 = 4.8.</li>
<li><strong>Months:</strong> gap ÷ (jobs a month × share who review when asked), minus what the leader adds. Count the leader's reviews from the last 30 days to see their pace.</li>
</ul>
<table>
<thead><tr><th>Shop</th><th>Jobs a month</th><th>Share who review (assumed)</th><th>New reviews a month</th><th>Leader adds</th><th>Months to close 59</th></tr></thead>
<tbody>
<tr><td>Solo plumber</td><td>40</td><td>1 in 5</td><td>8</td><td>4</td><td>about 15</td></tr>
<tr><td>2 trucks</td><td>70</td><td>1 in 5</td><td>14</td><td>4</td><td>about 6</td></tr>
<tr><td>2 trucks, every job asked well</td><td>70</td><td>1 in 3</td><td>about 23</td><td>4</td><td>about 3</td></tr>
</tbody>
</table>
<p>The share is the number you control. We don't know of a trustworthy industry figure, so track your own for a month: reviews received ÷ requests sent. The ${A("/tools/google-review-calculator", "Google review calculator")} runs these numbers for you.</p>

<h2>What is one plumbing review worth?</h2>
<p>${FIXR_PLUMB()} puts a typical emergency visit at $215 to $655, averaging $377. ${FIXR_WH()} puts a gas water heater replacement at $1,000 to $2,700, about $1,900 on average. Your prices will be different, so use your own. If passing the leader brings even three more emergency calls a month at $377, that's about $1,130 a month, or roughly $13,600 a year. One of those callers who later calls you for a water heater adds another $1,900. And a property manager who finds you through your reviews can send work for years.</p>

<h2>How to get Google reviews for plumbers from past customers</h2>
<p>Plumbing customer lists are full of one-time emergency calls nobody followed up on. Pull the last 12 months from your job software or invoices, with the job and the month: "the burst pipe in your garage in February" jogs the memory. Text about 15 a day, newest first. Put each property manager and realtor on the list once. The first hard freeze or the week after a holiday are bad times to start: you'll be too busy to answer replies. Late spring is quieter. Full walkthrough: ${A("/guides/ask-past-customers-for-google-reviews", "asking past customers for reviews")}.</p>

<h2>Plumbing jobs that went wrong: ask anyway</h2>
<p>The drain that clogged again two weeks later (tree roots, usually) or the after-hours bill that shocked someone: fix what you can, explain what you can't, then send the same request everyone gets. Leaving them out is selective asking, which Google's policy bans. When a bad review does come in, reply calmly and leave prices out of it. Our guide to ${A("/guides/how-to-respond-to-negative-google-reviews", "responding to negative Google reviews")} has wording.</p>

<h2>What Google doesn't allow</h2>
<p>From ${POLICY()}:</p>
<ul>
<li><strong>No incentives:</strong> not $20 off the next drain cleaning, not a free water heater flush. Details in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only the happy ones,</strong> and no discouraging negative reviews.</li>
<li><strong>No pressure on the spot:</strong> the policy says not to require or pressure people to review while on the premises. Leave the card, don't hover.</li>
<li><strong>No quotas or scripted content for your plumbers:</strong> asking staff for a set number of reviews, or reviews that name them, is listed as a problem.</li>
<li><strong>No reviews from yourself, family or employees.</strong></li>
</ul>

<h2>Where we fit</h2>
<p>We run this for plumbing shops: a Google review request by text after each job, after-hours calls included, plus a one-time past-customer campaign. Every request goes to your Google review page only, and every customer is asked the same way with nothing offered. New clients get free custom NFC review cards for their plumbers. It costs {{PRICE:reviews}}. See ${A("/marketing/plumbing/review-generation", "review generation for plumbers")}; for the profile itself, our ${A("/guides/google-business-profile-for-plumbers", "Google Business Profile guide for plumbers")}, and for the map, ${A("/guides/how-to-rank-higher-on-google-maps-for-plumbers", "ranking higher on Google Maps as a plumber")}.</p>
`,
    faq: [
      ["When should a plumber ask for a Google review?", "After the stress ends: once the leak is fixed and the area is clean, with a text within the hour. For water heaters, text the next morning after the first hot shower. For sewer jobs, wait until the trench is backfilled."],
      ["How do I get reviews from after-hours emergency calls?", "Have the request go out automatically when the plumber closes the job, whatever the time. If you text by hand, send it at 8 the next morning, not at midnight."],
      ["How many Google reviews does a plumber need?", "Enough to pass the top plumber on the map near you. Take their count, subtract yours and add one. Then divide by your monthly reviews minus theirs to see how many months it takes."],
      ["What if the customer doesn't have a Google account?", "They need one to post. Google says it can be made with a non-Gmail email address. Never post a review for them from your own phone."],
      ["Can I give a discount for a Google review?", "No. Google's policy bans payments, discounts and free services in exchange for reviews, good or bad. Ask every customer the same way and offer nothing."],
      ["Should I ask property managers for reviews?", "Yes, once per manager after a job that went well, not once per unit. A manager's review is read closely by other managers and landlords."],
    ],
  },

  // ---------------------------------------------------------------- 3. ELECTRICIANS
  {
    slug: "how-to-get-more-google-reviews-for-electricians",
    path: "/guides/how-to-get-more-google-reviews-for-electricians",
    title: "How to Get Google Reviews for Electricians: Scripts + Math",
    description: "How to get Google reviews for electricians: ask after the inspection passes, scripts for panels and EV chargers, the math to pass the top shop, the rules.",
    h1: "How to get Google reviews for electricians",
    lede: "To get Google reviews as an electrician, ask on service calls the moment the power is back and you've explained the cause. On permitted jobs, ask after the inspection passes and the power is back on, not on the day the panel is open. Then text your direct review link, and use the math below to see how many reviews you actually need.",
    eyebrow: "Electrician reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every electrical job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners can't see your work. It's inside the walls and behind the panel cover, so reviews are how they judge it. Ask on service calls when the power's back and you've shown them what failed. On panels, rewires and generators, ask after the inspection passes and the utility has reconnected. On EV chargers, ask after the car's first charge. Text your direct link every time, ask past customers once, and don't tell customers or techs what the review should say.</p></div>

<p>Here's how to get Google reviews for electricians in plain steps, built around the parts of an electrical job no other trade has: permits, inspections, the utility, and work the customer will never look at again. A homeowner hiring for a panel upgrade is worried about fire, a failed inspection and someone cutting corners they can't see. A review from a neighbor saying "pulled the permit, passed the first time, left the garage clean" settles all three.</p>
<p>This page is the how-to-ask playbook. Our ${A("/guides/electrician-review-management", "electrician review management guide")} covers the wider system (software, monitoring, weekly routine) and doesn't repeat here.</p>

<h2>When to ask: the electrical job moments that work</h2>
<table>
<thead><tr><th>Electrical job</th><th>Ask at this moment</th><th>Don't ask</th></tr></thead>
<tbody>
<tr><td>Troubleshooting (dead outlets, tripping breaker)</td><td>When the power's back and you've shown them the cause: the burnt backstab connection, the overloaded circuit</td><td>Before you've explained it. "It works now" earns a short review; "here's what was wrong" earns a good one</td></tr>
<tr><td>Panel upgrade or replacement</td><td>After the inspection passes and the utility has reconnected, with a text that says so</td><td>On install day, while the power's off and the fridge is warming up</td></tr>
<tr><td>EV charger</td><td>After their car's first successful charge, often the next morning</td><td>Before the car has been plugged in. That's the test they care about</td></tr>
<tr><td>Standby generator</td><td>After start-up and the transfer test walkthrough</td><td>Before they've heard it run and switch over</td></tr>
<tr><td>Recessed lighting or fixtures</td><td>That evening, by text, when they flip the lights on after dark</td><td>Mid-afternoon, when the new lights look like nothing</td></tr>
<tr><td>Commercial or tenant build-out</td><td>After final inspection, to the GC or property manager by name</td><td>Before the punch list is closed</td></tr>
<tr><td>New-construction builder</td><td>Once per builder contact, after a project closes well</td><td>Every house. One review from each person is enough</td></tr>
</tbody>
</table>
<p>The inspection pass is the electrician's best moment, and it often happens when you're not there. When the inspector signs off, text the customer the good news and the review link in the same message. They've been waiting to hear it.</p>

<h2>Word-for-word scripts for electricians</h2>
<div class="callout"><p><strong>In person, after a service call:</strong> "This was it. The connection in this outlet was loose and starting to burn, so I replaced it and checked the others on the circuit. If you have a minute, a Google review helps people find an electrician they can trust with stuff they can't see. Just tap this card with your phone."</p></div>
<div class="callout"><p><strong>Text, after the panel passes inspection:</strong> "Hi Sarah, good news from Bright Line Electric: your new 200-amp panel passed inspection today and the power company has reconnected. Thanks for your patience on the shutoff day. If you're happy with the work, an honest Google review would help us a lot: [link]."</p></div>
<div class="callout"><p><strong>Text, the morning after an EV charger install:</strong> "Hi Tom, it's Dave from Bright Line. Did the car charge okay overnight? If so, a short Google review would mean a lot to a small shop: [link]. If anything looks off on the app, text me here."</p></div>
<p>Notice what the scripts don't do: tell the customer to mention "licensed", "permit" or the tech's name. ${POLICY()} says owners shouldn't ask for specific content, and it lists asking staff to get reviews that name a staff member as an example of what not to do. You can name the job in your own message, which reminds them of the details. What they write is up to them. More wording for other jobs is in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>How many reviews does an electrician need to get ahead?</h2>
<p>${RANK()} says more reviews and positive ratings can help your local ranking. Electricians usually do fewer jobs a month than plumbers or HVAC shops, so the numbers are smaller, but the rating matters more, because one angry review moves a small count a lot.</p>
<p>Say you have 19 reviews at 4.2 (two bad ones from a rough year) and the leader for "electrician near me" has 47 at 4.9.</p>
<ul>
<li><strong>Reviews to pass their count:</strong> 47 - 19 + 1 = <strong>29</strong>.</li>
<li><strong>Five-star reviews to reach 4.5:</strong> solve (4.2 × 19 + 5 × N) / (19 + N) ≥ 4.5. N = 11.4, so <strong>12</strong>. Check: (79.8 + 60) / 31 = 4.51.</li>
<li><strong>Five-star reviews to reach 4.8:</strong> same formula gives <strong>57</strong>. Check: (79.8 + 285) / 76 = 4.8.</li>
</ul>
<p>That last line is why asking everyone matters. Twelve good reviews get you out of the 4.2 zone fast. Getting to 4.8 takes 57 straight five-star reviews: almost a year for a one-truck shop adding 5 a month, and longer if some come in at four stars. That's steady asking, not a burst.</p>
<table>
<thead><tr><th>Shop size</th><th>Jobs a month</th><th>New reviews a month (1 in 5 assumed)</th><th>Leader adds</th><th>Months to pass 47</th><th>Months to 4.5 stars</th></tr></thead>
<tbody>
<tr><td>1 truck</td><td>25</td><td>5</td><td>2</td><td>about 10 (29 ÷ 3)</td><td>about 3 (12 ÷ 5)</td></tr>
<tr><td>3 trucks</td><td>60</td><td>12</td><td>2</td><td>about 3 (29 ÷ 10)</td><td>about 1</td></tr>
</tbody>
</table>
<p>The 1 in 5 is an assumption, not a statistic. Count your own for a month: reviews in ÷ requests sent. Then run the numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}, or read ${A("/guides/how-many-reviews-to-raise-google-rating", "how many reviews it takes to raise a rating")}.</p>

<h2>What's a review worth to an electrician?</h2>
<p>${FIXR_ELEC()} puts a typical electrician visit at $176 to $327 and a panel replacement at $1,325 to $2,466. Prices vary a lot by city, so use your own average. Electrical customers also come back for bigger work: the homeowner who called about a tripping breaker is the one who'll want the panel, the EV charger or the generator later. Say your average service call is $250: if a stronger profile brings two more a month, that's $6,000 a year. If one caller in ten later books a $2,000 panel job, add about $4,800 more.</p>

<h2>How to get Google reviews for electricians from past customers</h2>
<p>Most electrical contractors have a permit history: every permitted job has a name, an address and a date. That's a clean list. Add service calls from your invoices for the last 12 to 24 months. Text about 15 a day, newest first, naming the job ("the panel we swapped in March"). Builders, GCs and property managers go on the list once each. Older homeowners often don't text much: hand a card on the next visit or email the link. Google says the QR code for your review link can only be made from a computer browser (${LINK("Google's steps")}), so make it at your desk and print it.</p>

<h2>Failed inspections, utility delays and other bad days</h2>
<p>Electrical jobs go sideways in ways the customer can't control or see: the inspection fails on a detail, the utility takes two weeks to reconnect a meter, the wall had to be opened. Tell the customer what's happening before they ask. Fix it, then send the same review request everyone gets. A review that says "failed the first inspection, they came back the next day at no charge and it passed" is reassuring to the next buyer, not scary. If a bad review comes in anyway, reply calmly, explain the facts without blaming the inspector or the utility by name, and offer to talk offline.</p>

<h2>What not to do</h2>
<ul>
<li><strong>Offer anything for a review.</strong> No free outlet swap, no money off the EV charger install. Google bans payments, discounts and free services in exchange for reviews, good or bad.</li>
<li><strong>Skip the customer whose inspection failed.</strong> Selectively asking for positive reviews is against the policy. Ask every job the same way, once it's put right.</li>
<li><strong>Give electricians review quotas.</strong> Asking staff for a set number of reviews is named in the policy, and so is asking for reviews that name them.</li>
<li><strong>Stand over the customer.</strong> No pressure to post on the spot. Hand the card over and go.</li>
<li><strong>Post reviews from your crew, family or friends,</strong> or type one up for a customer.</li>
</ul>

<h2>Where we fit</h2>
<p>We send a Google review request by text after every job and run a one-time past-customer campaign. Requests go to your Google review page only, every customer is asked the same way, and nobody gets anything for a review. New clients get free custom NFC review cards for their electricians. One of our clients, ${A("/results/presidential-roofing", "Presidential Roofing")} in Utah (a roofer, not an electrician), went from 27 to 43 Google reviews in 20 days. It costs {{PRICE:reviews}}; see ${A("/marketing/electricians/review-generation", "review generation for electricians")}, our ${A("/guides/google-business-profile-for-electricians", "Google Business Profile guide for electricians")}, or ${A("/guides/how-to-rank-higher-on-google-maps-for-electricians", "how to rank higher on Google Maps as an electrician")}.</p>
`,
    faq: [
      ["How do electricians get more Google reviews?", "Ask every customer at the moment the result is clear: power back on a service call, inspection passed on a panel, the car charged on an EV charger. Text your direct Google review link, send one reminder, and ask past customers from your permit history once."],
      ["Should I ask for a review before or after the inspection?", "After. Before the inspection the job isn't really done, and on install day the power may be off. Text the good news when it passes, with the review link in the same message."],
      ["How many Google reviews does an electrician need?", "Enough to pass the top electrician on the map near you: their count minus yours plus one. With a low rating, also work out how many five-star reviews lift you to 4.5. From 19 reviews at 4.2 it takes 12."],
      ["Can I ask customers to mention that we're licensed or name the tech?", "No. Google's policy says businesses shouldn't ask for specific content, including content naming a staff member. Name the job in your own message and let the customer write what they want."],
      ["Can I give a discount for a Google review?", "No. Google bans payments, discounts and free services in exchange for reviews. Ask everyone the same way and offer nothing."],
      ["How do I get reviews from older customers who don't text?", "Hand them a printed card with a QR code or tap card, or email the link. They need a Google Account to post, which can use a non-Gmail address. Never post it for them."],
    ],
  },
];
