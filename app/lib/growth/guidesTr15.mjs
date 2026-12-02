// "How to get Google reviews for <trade>" guides, family 4 (added 2026-12-01 from Google Search Console, 0 clicks).
// Queries and intent:
// 1. how-to-get-more-google-reviews-for-tree-service: "how to get google reviews for tree service" (+ "how to get more
//    google reviews tree company"). Intent: a tree care owner wants to know who on the crew should ask, at which moment
//    of a removal, trim, stump or storm job, the exact words, and how many reviews it takes to catch the top tree company
//    on the map at their own job volume.
// 2. how-to-get-more-google-reviews-for-concrete-contractors: "how to get google reviews for concrete contractors".
//    Intent: same, for a flatwork contractor with few, big, one-time jobs, where pour day is the wrong moment and the
//    past-customer list matters more than new jobs.
// These are practical "how to ask" pages. The system view (software, monitoring, replies, done-for-you comparison) lives in
// /guides/tree-service-review-management and /guides/concrete-contractor-reputation-management; ranking lives in
// /guides/how-to-rank-higher-on-google-maps-for-<trade>.
//
// Sources read 2026-12-01 (December 2026), each linked where used:
// - Google: prohibited and restricted content policy (contributionpolicy/answer/7400114: no incentives, no discouraging
//   negative reviews or selectively soliciting positive ones, no asking staff for "a certain number of reviews" or
//   reviews with "specific content", no pressure to review "while on the premises", conflicts of interest incl. current or
//   former employment); review tips (business/answer/3474122: reviewer must be signed into a Google Account, can make one
//   with a non-Gmail address); review link and QR code (business/answer/16816815: Read reviews > Get more reviews; QR
//   codes only from a computer browser); local ranking (business/answer/7091: "More reviews and positive ratings can help
//   your business's local ranking").
// - Tree: LawnStarter tree removal cost guide (updated Oct 5, 2026: average $630, most $385-$1,070); Housecall Pro tree
//   trimming and removal pricing (updated Aug 21, 2026: small tree $150-$450, medium $450-$1,200, emergency/storm removal
//   estimated at two to three times standard pricing); Insurance Information Institute on trees falling on houses
//   (removal generally covered when the tree hits an insured structure, "generally up to about $500 to $1,000").
// - Concrete: LawnStarter concrete driveway cost guide (updated Dec 27, 2025: average $3,500, most $1,885-$6,475); Fixr
//   stamped concrete patio (updated Jan 31, 2025: average $3,073, most $2,400-$5,600); Concrete Network on driving on new
//   concrete (drive and park after seven days, about 70% of potential strength; walk after at least 24 hours, stamped
//   about a day more; heavy vehicles 28 days); Portland Cement Association (cement.org) on contraction joints (jointing
//   "eliminates unsightly random cracks").
// Left out (could not verify): any "share of customers who leave a review when asked" figure (the guides use stated
// assumptions and tell the owner to measure their own), any Google category names, state tree-work or concrete licensing
// rules, ISA credential lookup details (the directory page does not say how to search), crack-width thresholds.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const TIPS = (t = "Google's review tips page") => A("https://support.google.com/business/answer/3474122", t);
const LINK = (t = "Google's help page on review links and QR codes") => A("https://support.google.com/business/answer/16816815", t);
const RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);

// Trade sources (read 2026-12-01)
const LS_TREE = (t = "LawnStarter's tree removal cost guide") => A("https://www.lawnstarter.com/blog/cost/tree-removal-price", t);
const HCP_TREE = (t = "Housecall Pro's tree pricing guide") => A("https://www.housecallpro.com/resources/tree-trimming-removal-pricing/", t);
const III_TREE = (t = "the Insurance Information Institute") => A("https://www.iii.org/article/if-a-tree-falls-on-your-house-are-you-covered-2", t);
const LS_DRIVE = (t = "LawnStarter's concrete driveway cost guide") => A("https://www.lawnstarter.com/blog/cost/concrete-driveway-price", t);
const FIXR_STAMP = (t = "Fixr's stamped concrete patio page") => A("https://www.fixr.com/costs/lay-stamped-concrete-patio", t);
const CN_DRIVE = (t = "Concrete Network") => A("https://www.concretenetwork.com/concrete/concrete_driveways/how-long-before-you-can-drive-on-concrete.html", t);
const PCA_JOINTS = (t = "the Portland Cement Association") => A("https://www.cement.org/learn/concrete-technology/concrete-construction/contraction-control-joints-in-concrete-flatwork", t);

export const guidesTr15 = [
  // ---------------------------------------------------------------- 1. TREE SERVICE
  {
    slug: "how-to-get-more-google-reviews-for-tree-service",
    path: "/guides/how-to-get-more-google-reviews-for-tree-service",
    title: "How to Get Google Reviews for Tree Service Companies",
    description: "How to get Google reviews for tree service: who on the crew asks, when on removals, stumps and storm jobs, word-for-word texts, and the math to pass the top.",
    h1: "How to get Google reviews for a tree service",
    lede: "To get Google reviews for a tree service, have the crew lead shoot a before-and-after photo from the same spot, then text it with your direct review link the evening the yard is clean, from a name the customer already knows. Ask once per job, after the last visit. Storm customers get their photos and invoice first and the request a day later.",
    eyebrow: "Tree service reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every tree job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the estimator tells the customer at the quote that photos will come when the job is done. The crew lead takes a before shot and an after shot from the same spot. That evening, a text with both photos and your direct Google review link goes out under the estimator's name. If stump grinding is a separate visit, wait until it's done and ask once. For storm jobs, send what the customer needs for their insurance claim first, then ask the next day. Never offer a discount or a free stump for a review.</p></div>

<p>Tree work has a review problem: the person who hired you often isn't there when the work happens. They met your estimator three weeks ago, left for work in the morning, and came home to a stump and a clean lawn. They never saw the climber, the rigging or the crew raking up chips. If you ask them for a review with a plain "thanks for your business" text, they have nothing to write about. Photos fix that.</p>
<p>This page is the asking and the math. For software, replies and monitoring, see our ${A("/guides/tree-service-review-management", "tree service review management guide")}.</p>

<h2>How many Google reviews does a tree service need?</h2>
<p>Enough to pass the tree company at the top of the map when people near you search "tree removal near me" or "tree service near me". ${RANK()} lists relevance, distance and prominence, and says more reviews and positive ratings can help your local ranking. Write down two numbers for the leader and for you: review count and star rating.</p>
<p>Say you have 38 reviews at 4.5 and the leader has 140 at 4.8.</p>
<ul>
<li><strong>Count gap:</strong> their count minus yours, plus one. 140 - 38 + 1 = <strong>103 reviews</strong>.</li>
<li><strong>Rating gap:</strong> how many five-star reviews lift 4.5 to 4.8? Solve (4.5 × 38 + 5 × N) / (38 + N) ≥ 4.8. That gives N = 57. Check: (171 + 285) / 95 = 4.8. So <strong>57 five-star reviews</strong>, more if some come in at four stars.</li>
</ul>
<p>Now the time. Months = gap ÷ (your new reviews a month - the leader's). Your new reviews = jobs a month × the share who review when asked. We know of no reliable industry figure for that share, so the table uses assumptions; measure yours. For the leader, sort their reviews by newest and count the last 30 days.</p>
<table>
<thead><tr><th>Your jobs a month</th><th>Share who review</th><th>Your new reviews</th><th>Leader adds</th><th>Months to close a 103 gap</th></tr></thead>
<tbody>
<tr><td>30 (one crew, slow season)</td><td>1 in 4</td><td>7.5</td><td>6</td><td>about 69 (103 ÷ 1.5)</td></tr>
<tr><td>70 (two crews)</td><td>1 in 4</td><td>17.5</td><td>6</td><td>about 9 (103 ÷ 11.5)</td></tr>
<tr><td>70 (two crews, if more respond)</td><td>1 in 2</td><td>35</td><td>6</td><td>about 4 (103 ÷ 29)</td></tr>
</tbody>
</table>
<p>The gap closes when every job gets asked. What kills it is asking on some jobs and not others. Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one more tree job worth?</h2>
<p>${LS_TREE()} (updated October 2026) puts the average removal at $630, with most between $385 and $1,070. ${HCP_TREE()} (updated August 2026) lists small trees at $150 to $450 and medium trees at $450 to $1,200, and notes that many companies charge two to three times their standard rates for emergency and storm calls. Use your own average. If a stronger profile wins you two more removals a month at $630, that's $1,260 a month, or about $15,000 a year. Sell plant health care on a yearly program? At $X a year for five years, a customer is worth 5X.</p>

<h2>Who should ask: the estimator or the crew lead?</h2>
<p>Both. The customer trusts the estimator who walked the property and wrote the price; the crew did the work, often unseen. Split it:</p>
<ul>
<li><strong>Estimator, at the quote:</strong> sets the expectation. "When the crew's done, you'll get photos from me." Now the later text is expected, not a surprise.</li>
<li><strong>Crew lead, on the job:</strong> takes the before photo before the first cut and the after photo from the same spot once the chips are raked and the lawn is blown off. Same angle, same framing.</li>
<li><strong>Office or software, that evening:</strong> sends the text with both photos, signed with the estimator's name, from a number the customer has seen before.</li>
</ul>
<p>Don't put review quotas on crews. ${POLICY()} lists asking staff to get "a certain number of reviews" as something businesses must not do. Reward what the crew lead controls: before-and-after photos on every closed job.</p>

<h2>When to ask on each kind of tree job</h2>
<table>
<thead><tr><th>Job</th><th>Is the customer usually home?</th><th>The moment to ask</th><th>What to attach</th></tr></thead>
<tbody>
<tr><td>Removal near the house or over a roof</td><td>Often yes: people watch big removals</td><td>In person at the cleanup walk, when they see the lawn has no ruts and the gutters are clear, then the evening text</td><td>Wide before-and-after showing the house</td></tr>
<tr><td>Removal while they're at work</td><td>No</td><td>The evening text, plus a door hanger with a QR code left on the door</td><td>Same-spot before-and-after</td></tr>
<tr><td>Removal now, stump grinding on a later visit</td><td>Varies</td><td>After the stump visit, once, covering the whole job</td><td>The flat, seeded or mulched patch</td></tr>
<tr><td>Storm or emergency removal</td><td>Yes, and stressed</td><td>The day after you send photos and the invoice they need for the claim</td><td>The cleared roof, car or driveway</td></tr>
<tr><td>Pruning, deadwood or roof clearance</td><td>Varies</td><td>The evening of the job</td><td>The shaped crown and the clear roofline</td></tr>
<tr><td>Plant health care program</td><td>Rarely</td><td>Once a year, after the visit where the tree visibly improved</td><td>A short note on how the tree is doing</td></tr>
<tr><td>HOA or property manager work order</td><td>No</td><td>After the last tree on the order, to the manager by name</td><td>A short list of what was done, by address</td></tr>
</tbody>
</table>
<p>On storm work, ${III_TREE()} says a homeowners policy generally covers removal when a tree hits an insured structure, usually up to about $500 to $1,000 depending on the policy. Those customers are dealing with an adjuster. Help first with clear photos and an itemized invoice; ask after.</p>

<h2>Word-for-word scripts for tree service</h2>
<div class="callout"><p><strong>Estimator, at the quote:</strong> "Our crew will probably start before you're home. I'll text you before-and-after photos when they finish, so you can see how it went."</p></div>
<div class="callout"><p><strong>Text, the evening of the job:</strong> "Hi Diane, it's Marcus from Hilltop Tree. The crew finished the silver maple today. Before and after are attached, and the stump's ground and the chips hauled. If you're happy with it, an honest Google review helps other homeowners find a careful tree company: [link]. If anything's not right, text me here."</p></div>
<div class="callout"><p><strong>Text, the day after a storm job:</strong> "Hi Paul, Marcus again. I sent the photos and itemized invoice for your adjuster yesterday. Let me know if they need anything else. When things settle down, a Google review would help neighbors find us next storm: [link]. Hope the roof repair goes smoothly."</p></div>
<div class="callout"><p><strong>In person, at the cleanup walk:</strong> "We matted the lawn, so no ruts, and the gutters are clear. If you get a minute this week, a Google review helps us a lot. Tap this card with your phone."</p></div>
<p>Get the link from your Business Profile. Per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code for the door hanger can only be made from a computer browser, not a phone. ${TIPS()} says reviewers must be signed into a Google Account, which they can create with a non-Gmail address. NFC cards are covered in ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Can neighbors review your tree service?</h2>
<p>Tree jobs draw a crowd, and the neighbor who watched the crane may love what they saw. Don't hand them a review link. They weren't your customer, and a review should be about a real experience with your business. Hand them your card for their own trees instead: they're a warm lead. The same goes for the tenant at a rental: ask the owner or the manager who hired you, once.</p>

<h2>How to get Google reviews for tree service from past customers</h2>
<p>Your job history is full of removals and trims that were never asked. Text them in your slow season, when you can answer every reply. Pull the last 12 to 24 months, newest first, and name the job: "We took down the leaning pine by your garage in March" gets far more replies than "your recent service". Send about 15 a day and one reminder a few days later. Texting customers from business software in the US usually means registering your number first (10DLC registration). The full method is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>
<p>The math, with assumptions you should replace: a list of 400 past customers where 1 in 6 leave a review is about 67 reviews, which would cut the 103 gap above to 36 in a few weeks.</p>

<h2>What about the tree jobs that went badly?</h2>
<p>Every tree company has them: ruts across a soft lawn, a sprinkler head chewed up by the stump grinder, a paver cracked by a dropped log, a crew that arrived two hours late. Fix it first. Then send the same request everyone else gets. Skipping unhappy customers is review gating, and Google's policy bans selectively asking for positive reviews. A customer who watched you come back and reseed the lawn can write the review that answers the big fear: what if something gets damaged?</p>

<h2>What's against Google's rules</h2>
<ul>
<li><strong>Incentives.</strong> No free stump grinding, no discount on the next trim, no gift card, for any review, good or bad.</li>
<li><strong>Asking only happy customers.</strong> Ask every closed job the same way.</li>
<li><strong>Pressure on site.</strong> The policy says businesses shouldn't pressure people to review while on the premises. Hand over a card and leave; don't wait while they type.</li>
<li><strong>Telling staff what reviews must say,</strong> including asking crews to get reviews that name them or mention "certified arborist".</li>
<li><strong>Reviews from you, your crew or your family.</strong> Current or former employment is named as a conflict of interest.</li>
</ul>
<p>Reviews work best on a complete profile. See the ${A("/guides/google-business-profile-for-tree-service", "Google Business Profile guide for tree service")} and ${A("/guides/how-to-rank-higher-on-google-maps-for-tree-service", "how to rank higher on Google Maps for tree service")}.</p>

<h2>Where we fit</h2>
<p>If you'd rather not run this yourself, we send a Google review request by text after every closed job, run a one-time past-customer campaign, send one reminder and write replies to your reviews. Every request goes to your Google review page only, everyone is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their crew leads. Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. It costs {{PRICE:reviews}}; see ${A("/marketing/tree-service/review-generation", "review generation for tree service companies")}.</p>
`,
    faq: [
      ["How do tree service companies get more Google reviews?", "Take a before and after photo from the same spot on every job, then text both with your direct Google review link the evening the yard is clean, signed by the estimator the customer met. Ask once per job, after the last visit, and ask past customers once in a slow season."],
      ["When should a tree service ask for a review after storm work?", "The day after you send the photos and itemized invoice the customer needs for their insurance claim. Asking while they are still dealing with damage and an adjuster feels like asking for a favor at the wrong time."],
      ["Should I ask after the removal or after stump grinding?", "If stump grinding is a separate visit, wait until it is done and ask once for the whole job. Two requests for one job annoys people, and the finished patch is the better photo."],
      ["Can neighbors who watched the job leave a review?", "Don't ask them. They were not your customer. Give them your card for their own trees instead, since a neighbor who watched you work is a good lead."],
      ["How many Google reviews does my tree service need?", "Enough to pass the top tree company on the map near you. The count gap is their reviews minus yours plus one. Divide it by your new reviews a month minus theirs to see how many months it will take."],
      ["Can I offer free stump grinding for a Google review?", "No. Google bans discounts, free services and gifts in exchange for reviews, good or bad. Ask every customer the same way and offer nothing."],
    ],
  },

  // ---------------------------------------------------------------- 2. CONCRETE CONTRACTORS
  {
    slug: "how-to-get-more-google-reviews-for-concrete-contractors",
    path: "/guides/how-to-get-more-google-reviews-for-concrete-contractors",
    title: "How to Get Google Reviews for Concrete Contractors",
    description: "How to get Google reviews for concrete contractors: ask on drive day, not pour day. Scripts, past customers, crack expectations and the review gap math.",
    h1: "How to get Google reviews for a concrete contractor",
    lede: "To get Google reviews as a concrete contractor, mention it in person on pour day, then send the real request on drive day, about a week later, when the customer can finally use the slab. If you finish 10 or so jobs a month, new jobs alone may never catch the leader, so your past-customer list is where most of the reviews are.",
    eyebrow: "Concrete reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request on every drive day?",
    content: `
<div class="callout"><p><strong>Short version:</strong> on pour day, the finisher hands over a review card and says a text is coming. Seven days later, when ${CN_DRIVE()} says a car can usually go on a new driveway, the customer gets a text with care tips and your direct Google review link. Stamped work gets its text after sealing. Tell every customer before the pour where control joints go and why, so "it cracked" doesn't turn into a one-star review. Then text every past customer once: at 10 or so jobs a month, that list can be worth more than a year of new jobs.</p></div>

<p>Concrete contractors have tough review math. Each job is big and visible from the street, but you might finish 8 or 12 a month, almost nobody needs a second driveway, and the most exciting day of the job is the one day the customer can't use anything. Ask on pour day and you get "they showed up on time". Ask a week later, the morning they back the car onto a smooth, square slab, and you get a review that sells the next driveway.</p>
<p>This page is the asking and the numbers. For replies to crack complaints, photos and which lead sources reviews help, see our ${A("/guides/concrete-contractor-reputation-management", "concrete contractor reputation management guide")}.</p>

<h2>How many Google reviews does a concrete contractor need?</h2>
<p>Enough to pass the company at the top of the map for "concrete contractor near me" or "concrete driveway near me". ${RANK()} says more reviews and positive ratings can help a business's local ranking, alongside relevance and distance. Write down the leader's count and rating and yours.</p>
<p>Say you have 22 reviews at 4.6 and the leader has 95 at 4.9.</p>
<ul>
<li><strong>Count gap:</strong> 95 - 22 + 1 = <strong>74 reviews</strong>.</li>
<li><strong>Rating gap:</strong> solve (4.6 × 22 + 5 × N) / (22 + N) ≥ 4.9. N = 66. Check: (101.2 + 330) / 88 = 4.9. So <strong>66 five-star reviews</strong> just to match a 4.9. Ratings near 5 are slow to move, and one four-star review sets you back.</li>
</ul>
<p>Now the time: months = gap ÷ (your new reviews a month - the leader's new reviews a month). The share of customers who review when asked varies, and we don't know of a reliable industry number, so these are assumptions to replace with yours.</p>
<table>
<thead><tr><th>Plan</th><th>Your new reviews a month</th><th>Leader adds</th><th>Months to close a 74 gap</th></tr></thead>
<tbody>
<tr><td>10 jobs a month, 1 in 3 review</td><td>3.3</td><td>3</td><td>about 220 (74 ÷ 0.33): realistically never</td></tr>
<tr><td>15 jobs a month (counting repairs and small pours), 1 in 2 review</td><td>7.5</td><td>3</td><td>about 16 (74 ÷ 4.5)</td></tr>
<tr><td>Same, plus a past-customer campaign: 400 past customers, 1 in 8 review = 50 at once</td><td>7.5</td><td>3</td><td>about 6 in all: roughly a month to send the campaign, then about 5 for the last 24 (24 ÷ 4.5)</td></tr>
</tbody>
</table>
<p>The first row is the honest lesson. At concrete job volumes, new jobs alone barely keep pace with a busy leader. The two levers are asking on every small job too (a step repair or a slab section counts the same as a driveway) and working your past list. Plug in your numbers with the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>

<h2>What is one more concrete job worth?</h2>
<p>${LS_DRIVE()} (updated December 2025) puts the average concrete driveway at $3,500, with most between $1,885 and $6,475. ${FIXR_STAMP()} (updated January 2025) puts a stamped patio at about $3,073 on average, mostly $2,400 to $5,600. Your prices will differ. Think in bids won: say you bid 10 driveways a month and win 3. If stronger reviews move that to 4, that's one more job a month, about $42,000 a year at a $3,500 average, with the same estimating time you already spend. If a customer is holding two or three bids, your stars and recent job photos are things they can compare side by side.</p>

<h2>Ask on drive day, not pour day</h2>
<p>A concrete job has a clear timeline, and each step has a job in getting the review:</p>
<table>
<thead><tr><th>Step</th><th>What the customer sees</th><th>What you do</th></tr></thead>
<tbody>
<tr><td>Pour and finish</td><td>A crew working fast, wet concrete, a slab they can't touch</td><td>Hand over a card, explain the joints, say a text is coming when it's ready to use</td></tr>
<tr><td>About a day later</td><td>They can walk on it (${CN_DRIVE()} says at least 24 hours for broom or trowel finish, about a day more for stamped)</td><td>Strip forms and clean up; a quick photo of the edges</td></tr>
<tr><td>About 7 days</td><td>They can drive and park on it; Concrete Network puts it at about 70% of potential strength</td><td><strong>Send the review text</strong> with care tips</td></tr>
<tr><td>Sealing (stamped and colored work)</td><td>The color and pattern at their best</td><td>For decorative jobs, send the request now instead</td></tr>
<tr><td>28 days</td><td>Heavy trucks and RVs can go on it</td><td>Nothing; you've already asked</td></tr>
</tbody>
</table>
<p>The drive-day text works because it's useful first. You were going to remind them when the car can go on it anyway. Adding the review link to a message they want to read beats a cold "please review us".</p>
<p>Other jobs: repairs, leveling and small pours get asked the same day or the next. Basement or garage slabs get asked at the final walk-through. Commercial and builder work gets asked once per contact, after the last pour on the project.</p>

<h2>Word-for-word scripts for concrete contractors</h2>
<div class="callout"><p><strong>Finisher, on pour day:</strong> "Those cuts every few feet are control joints. Concrete shrinks as it cures, and the joints give it a place to crack in a straight line instead of across the middle. Keep cars off it for a week. I'll text you when it's ready, and if you're happy then, this card opens our Google review page."</p></div>
<div class="callout"><p><strong>Text, drive day:</strong> "Hi Rachel, it's Tony from Summit Concrete. Your driveway's a week old today, so it's ready for your car. Keep heavy trucks and RVs off it for another three weeks. If you're happy with how it turned out, an honest Google review helps other homeowners pick a contractor: [link]. Any questions, text me here."</p></div>
<div class="callout"><p><strong>Text, after sealing a stamped patio:</strong> "Hi Greg, the sealer's on and the patio's ready for furniture. Photos of your finished patio are welcome on a review if you'd like to add them: [link]. Thanks for choosing us."</p></div>
<div class="callout"><p><strong>To a builder or property manager, once:</strong> "Hi Dana, we've poured four jobs for you this year and I've never asked: would you leave us a short, honest Google review? [link]. Thanks for the steady work."</p></div>
<p>Make the link in your Business Profile: ${LINK()} says to choose <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code for the card can only be made from a computer browser. ${TIPS()} notes the reviewer needs to be signed into a Google Account.</p>

<h2>Who is your customer: homeowner, builder or GC?</h2>
<p>Ask the person who hired and paid you. On a homeowner's driveway, that's the homeowner. When you're a sub on a general contractor's remodel, the homeowner is the GC's customer, and your review belongs from your contact at the GC, once a year or at the end of a project, not after every pour. A review from a builder or GC can help when other builders look you up, and builder work is often the steadiest you get. HOA sidewalk or curb jobs: ask the board member or manager who signed off.</p>

<h2>Past customers are your biggest review bank</h2>
<p>A driveway poured five years ago is still sitting there, and if it still looks good, that customer is happy to say so. That's the advantage of a permanent product. Pull every job from your estimates, invoices or software, newest first. Name the job and the year: "We poured your driveway and front walk in 2022. Hope it's holding up." Send about 15 a day with one reminder, and fix any open complaints before you ask those customers. If your area slows down for winter, that's your window. The step-by-step version is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}. If your past jobs live in a spreadsheet and a text thread, our ${A("/guides/best-crm-for-concrete-contractors", "best CRM for concrete contractors")} guide covers getting them in one place.</p>

<h2>Cracks, color and the jobs that went badly</h2>
<p>Some bad concrete reviews are really expectation problems. A homeowner who sees a hairline crack along a joint and was never told about joints thinks the job failed. ${PCA_JOINTS()} explains that jointing is what "eliminates unsightly random cracks": the slab still cracks, but along the line you cut. Say it in the quote, say it on pour day, and put it in the drive-day text.</p>
<p>When a job really did go wrong (a crack across a panel, a low spot that holds water, color that doesn't match the old section), go look, say what you'll do, and do it. Then send the same review request everyone gets. Skipping those customers is review gating, which ${A("/guides/is-review-gating-allowed", "Google doesn't allow")}. A review that says "a section cracked and they came back and replaced it" is worth more to a nervous buyer than ten that say "looks great".</p>

<h2>What's against Google's rules</h2>
<p>${POLICY()} rules out:</p>
<ul>
<li><strong>Incentives:</strong> no free sealing, no discount on the patio, no gift cards, for any review.</li>
<li><strong>Selective asking:</strong> every finished job gets the same request.</li>
<li><strong>Pressure on site:</strong> no standing over the homeowner with your phone on pour day.</li>
<li><strong>Quotas or scripts for staff:</strong> don't ask finishers for a set number of reviews or reviews with specific content.</li>
<li><strong>Reviews from your crew, family or business partners:</strong> the policy names current or former employment, family ties and contractual relationships as conflicts of interest.</li>
</ul>
<p>Reviews work best on a complete profile; see the ${A("/guides/google-business-profile-for-concrete-contractors", "Google Business Profile guide for concrete contractors")} and ${A("/guides/how-to-rank-higher-on-google-maps-for-concrete-contractors", "how to rank higher on Google Maps for concrete contractors")}.</p>

<h2>Where we fit</h2>
<p>We can do the asking for you: a review request by text after each finished job with one reminder, a one-time campaign to your past-customer list (the big lever in the math above), and replies written for your reviews. Requests only ever point to your Google review page, every customer gets the same message, and nobody is offered anything for a review. New clients get free custom NFC review cards for the finishers to hand out on pour day. ${A("/results/presidential-roofing", "Presidential Roofing")} in Utah went from 27 to 43 Google reviews in 20 days. It costs {{PRICE:reviews}}; see ${A("/marketing/concrete-contractors/review-generation", "review generation for concrete contractors")}.</p>
`,
    faq: [
      ["When should a concrete contractor ask for a Google review?", "On drive day, about seven days after the pour, when the customer can first use the driveway. Mention it in person on pour day and hand over a card, then send the text with care tips and your review link a week later. For stamped work, ask after sealing."],
      ["Why not ask for a review on pour day?", "The customer can't use the slab yet and has only seen wet concrete and a busy crew. A week later they are driving on a finished driveway, which is what they will write about."],
      ["How many Google reviews does a concrete company need?", "Enough to pass the top concrete company on the map near you. The count gap is their reviews minus yours plus one. If you finish 10 or so jobs a month, a past-customer campaign is often the only way to close a big gap in months instead of years."],
      ["How do I stop crack complaints from becoming bad reviews?", "Explain control joints before the pour, on pour day and in your drive-day text. When a crack goes where it should not, go look, fix it, then ask for a review the same way you ask everyone else."],
      ["Should I ask the homeowner or the general contractor?", "Ask whoever hired and paid you. On subcontract work for a GC, ask your contact at the GC once, at the end of a project or once a year, rather than the homeowner."],
      ["Can I offer free sealing for a Google review?", "No. Google bans discounts, free services and gifts in exchange for reviews, good or bad. Ask every customer the same way and offer nothing."],
    ],
  },
];
