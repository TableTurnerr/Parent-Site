// reviews-batch page upgrades (2026-12-05). See ./apply.mjs for the format.
//
// Five batch "how to get more Google reviews for <trade>" guides (source: ../batch/guides-reviews-trades.mjs, plus the
// stock-review-text section from ../reviewTextUpgrades*.mjs, which is kept as is). The generic shared sections
// (past customers, what makes a review help, replying, mistakes and rules, the closing pitch) are replaced with
// trade-specific material; structure differs per page:
//   deck builders:     who asks (designer / lead carpenter / office) table, what a deck client writes about, three
//                      example replies (start delay, gapping boards, lawn damage), season velocity table incl. late winter.
//   cleaning:          cleaner vs office split, recurring vs one-time move-out comparison table, four example replies
//                      (missed areas, broken item, rotating cleaners, move-out deposit), incentive rules as cleaning
//                      companies break them (cleaner bonus per named review), monthly velocity example.
//   pressure washing:  photo-proof protocol for customers who weren't home, what a review tells the next homeowner,
//                      complaint triage table with a reply per row, spring velocity example (home-only vs photo text).
//   holiday lighting:  season review calendar table, who asks when the crew is gone by dark, four December/January
//                      example replies, one-season velocity example incl. returning customers.
//   remodelers:        milestone-by-milestone "ask or not" table and the phased-project exception, who asks (PM vs
//                      owner), four example replies (budget, schedule, dust, subcontractor), yearly velocity table.
// All velocity numbers are labeled worked examples with stated assumptions; no outside statistics.
//
// Source read 2026-12-05: Google, Prohibited and restricted content (Maps user-generated content policy),
// https://support.google.com/business/answer/7400114 : no incentives "such as payment, discounts, free goods and/or
// services" for posting, revising or removing a review; businesses shouldn't selectively solicit positive reviews or
// discourage negative ones; shouldn't request that reviews include specific content, including content that identifies
// a staff member; conflict-of-interest content includes current or former employment.

const POLICY = "https://support.google.com/business/answer/7400114";
const policy = (text = "prohibited and restricted content policy") => `Google's <a href="${POLICY}">${text}</a>`;
const replyLinks = (extra) =>
  `More wording is in <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative Google reviews</a> and our <a href="/tools/review-response-templates">review response templates</a>${extra ? `, and ${extra}` : ""}.`;

export const guideUpgrades = {
  // ───────────────────────────── Deck builders ─────────────────────────────
  "how-to-get-more-google-reviews-for-deck-builders": {
    replace: [
      {
        h2: /^Getting your past customers/,
        html: `
<h2>Who should ask on a deck job: the designer, the lead carpenter or the office?</h2>
<p>Deck clients usually know two people: the owner or designer who walked the yard, drew the plan and pulled the permit, and the lead carpenter who was in the backyard every morning for one to three weeks. The office mostly sent invoices. Each has a part in the ask.</p>
<table>
<thead><tr><th>Person</th><th>Their part in the ask</th><th>Where it goes wrong</th></tr></thead>
<tbody>
<tr><td>Owner or designer</td><td>Asks at the final walk-through, if they do it. They sold the picture, so they can say "this is the deck we drew in March."</td><td>Showing up for the sale, skipping the walk-through, and leaving the ask to whoever happens to be there</td></tr>
<tr><td>Lead carpenter</td><td>Hands over the review card at the end of the last day, and signs the Monday text if the client mostly dealt with them</td><td>Asking while the stair rail is still open, or saying "make sure you mention me"</td></tr>
<tr><td>Office</td><td>Sends the Monday text and the late-winter text from a list, and keeps track of who already reviewed</td><td>A text signed "The Team" from a number the client never saved</td></tr>
</tbody>
</table>
<p>One rule shapes how you pay your crew for this. ${policy()} says businesses shouldn't request that reviews include specific content, including content that identifies a staff member. So a bonus for every review that names your lead carpenter is out. Reward the part they control: doing the walk-through and handing over the card on every deck.</p>`,
      },
      {
        h2: /^What makes a deck review actually help/,
        html: `
<h2>What can a deck client write about that helps the next buyer?</h2>
<p>Next spring's buyer wants to know one thing: will my build go like theirs? Happy clients answer that on their own when they write about:</p>
<ul>
<li><strong>The material and the design.</strong> Gray composite, cedar with a picture-frame border, aluminum balusters, stairs down to the patio.</li>
<li><strong>The wait and the timeline.</strong> Deck builders often book weeks or months out in spring. "They said June and started the second week of June" answers the biggest worry in this trade.</li>
<li><strong>Permits and inspection.</strong> Many towns require a permit for attached or raised decks, and the rules vary by town. "They handled the permit and passed inspection" is worth a lot to a buyer who has never pulled one.</li>
<li><strong>The yard afterward.</strong> Ruts from the skid steer, torn-up sod, screws in the grass.</li>
<li><strong>How it held up.</strong> A review written after one winter ("no popped screws, boards still flat") says what no portfolio photo can.</li>
</ul>
<p>The list is for you, not for the text. Since Google's policy rules out requesting specific content, your message can name the deck ("your composite deck with the stair lights") so they remember the details, and say photos are welcome. The words and the stars are theirs. The rest of the policy is short: nothing offered for a review (no free staining, no discount on lighting), no asking only the clients you expect to be happy, and no reviews from you, your family or your crew. See <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews</a> and <a href="/guides/is-review-gating-allowed">is review gating allowed</a>.</p>`,
      },
      {
        h2: /^Replying to deck reviews/,
        html: `
<h2>How should a deck builder reply to a one-star review?</h2>
<p>Reply within a couple of days, keep it short, and write for the homeowner reading it next March, not for the angry client. Two complaints deck builders see again and again, with replies you can adapt. Keep prices, contract terms and private details out of it.</p>
<h3>"They took our deposit and didn't start for three months."</h3>
<div class="callout"><p>"Hi Mark, you're right that your start date moved, and we should have told you each time it did. Your build was waiting on the permit and then on the railing order, but you shouldn't have had to call us to find that out. Every client in our queue now gets a weekly status text. I'd like to talk this through, so please call me at the office. Dave, owner"</p></div>
<h3>"The boards are already gapping and one is cupping."</h3>
<div class="callout"><p>"Hi Janet, thanks for flagging this. Wood decking shrinks and swells with the seasons, and some gapping in the first year is normal, but a cupped board isn't something you should have to live with. I'll come out and look at it myself this week. Dave"</p></div>
<p>Each reply owns what's true, gives the deck reason in one line, names a fix and moves the details off Google. ${replyLinks(`the full system is in <a href="/guides/deck-builder-review-management">deck builder review management</a>`)}</p>`,
      },
      {
        h2: /^Mistakes to avoid/,
        html: `
<h2>How many Google reviews can a deck builder get in one season?</h2>
<p>Fewer than you'd like, which is why skipping even a few jobs hurts. Here is a worked example. Every number is an assumption, so swap in your own.</p>
<p><strong>Example:</strong> two crews build from April through October. Together they finish 35 new decks and about 50 smaller jobs (board replacements, railing fixes, staining). There are 60 clients from the last two seasons who never reviewed. Assume 1 in 3 new-deck clients, 1 in 5 small-job customers and 1 in 4 past clients leave a review when asked. We know of no reliable industry figure for this, so track your own rate.</p>
<table>
<thead><tr><th>Who you ask</th><th>How many</th><th>Assumed rate</th><th>Reviews</th></tr></thead>
<tbody>
<tr><td>New decks: walk-through plus the Monday text</td><td>35</td><td>1 in 3</td><td>about 12</td></tr>
<tr><td>Repairs, railing fixes, staining: same-day text</td><td>50</td><td>1 in 5</td><td>10</td></tr>
<tr><td>Last two seasons' clients: one late-winter text</td><td>60</td><td>1 in 4</td><td>15</td></tr>
<tr><td><strong>Total for the year</strong></td><td></td><td></td><td><strong>about 37</strong></td></tr>
</tbody>
</table>
<p>Small jobs add almost as many reviews as new builds, so ask on every board replacement. The late-winter list is your biggest batch, and it lands in February and March, while buyers are planning. Without it, a deck builder's newest review is usually from October. Texting a list from software needs a registered number (see <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>). To see what it takes to pass the top builder near you, use the <a href="/tools/google-review-calculator">Google review calculator</a>.</p>`,
      },
      {
        h2: /^How we automate it for deck builders/,
        html: `
<h2>Where we fit for deck builders</h2>
<p>TableTurnerr is a small, owner-run marketing team for home-service businesses. If you'd rather not keep the review list yourself, our <a href="/services/review-generation">Google review generation service</a> sends the text in your name after each build, timed for after the family's first weekend on the deck, and runs the past-client campaign. Every link goes to your Google review page only, every client is asked the same way, and nothing is offered in return. New clients get free custom NFC review cards for the lead carpenters to hand over at the walk-through. If your builds run through Jobber, that's an official integration. Housecall Pro works on its plan that allows integrations, other tools connect through Zapier or Make, and with no software we import your client list.</p>
<p>Presidential Roofing, another trade where every job is a big project, went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. It costs {{PRICE:reviews}}. See <a href="/marketing/deck-builders/review-generation">review generation for deck builders</a> or everything we do for <a href="/marketing/deck-builders">deck builders</a>.</p>`,
      },
    ],
    faq: [
      ["Should the lead carpenter or the owner ask a deck client for a review?", "Whoever the client dealt with most. Usually the lead carpenter hands over the review card at the walk-through and the owner or office sends the follow-up text in their name. Don't pay crew per review that names them: Google's policy says businesses shouldn't request reviews that identify a staff member."],
      ["How many Google reviews should a deck builder expect in a season?", "Roughly your finished jobs times the share who review when asked. For example, 35 decks at 1 in 3 plus 50 repairs at 1 in 5 is about 22 reviews, before a late-winter text to past clients adds more."],
      ["How do I reply to a review saying my deck boards are gapping?", "Explain in one line that wood decking moves with the seasons, say whether what they describe sounds normal, and offer to come look in person. Keep warranty terms and prices off Google."],
    ],
    drop: [/^Set it up in a week/],
    dropFaq: [/^Can someone handle review requests for my deck business/, /^Should I ask before the final inspection/, /^When should I ask last season's deck clients/],
    updated: "2026-12-05",
    addMinutes: 2,
  },

  // ───────────────────────────── Cleaning businesses ─────────────────────────────
  "how-to-get-more-google-reviews-for-cleaning-businesses": {
    replace: [
      {
        h2: /^Getting your past customers/,
        html: `
<h2>Should the cleaner ask for the review, or the office?</h2>
<p>Both, with different jobs. Clients book with the office once and then see only the cleaner, sometimes for years, so the trust sits with the cleaner. But the cleaner is a guest in their home on a tight schedule, and many cleaners don't like asking for favors. Split it like this.</p>
<h3>What the cleaner does</h3>
<ul>
<li>If the client is home at the end of a first clean, mentions the review once and leaves a card on the counter. No standing there while they write.</li>
<li>Tells the office about anything that went wrong, so nobody sends a review request into an open problem.</li>
</ul>
<h3>What the office does</h3>
<ul>
<li>Sends the one text, in the evening, in the owner's name, naming the cleaner the client knows.</li>
<li>Keeps the list of who was asked, who reviewed and who said they'd rather not, so no biweekly client is asked twice.</li>
</ul>
<p>Watch one incentive some cleaning companies use: a bonus to the cleaner for every review that mentions them by name. ${policy()} says businesses shouldn't request that reviews include specific content, including content that identifies a staff member. Naming the cleaner in your own message is fine. Asking clients to name the cleaner, or paying per mention, is the part to drop. Reward what cleaners control instead: cleans that pass your checklist and a card left at every first clean.</p>
<p>The same policy bans incentives "such as payment, discounts, free goods and/or services," which covers the offers cleaning companies reach for most: $20 off the next clean, a monthly drawing for a free deep clean. It also covers reviews from your own cleaners or their families (conflict of interest, which it says can include employment) and asking only the clients you know love you. See <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews</a> and <a href="/guides/is-review-gating-allowed">is review gating allowed</a>.</p>`,
      },
      {
        h2: /^What makes a cleaning review actually help/,
        html: `
<h2>Recurring clients vs one-time move-out cleans: how is the ask different?</h2>
<p>A cleaning company really runs two businesses, and the review ask works differently in each.</p>
<table>
<thead><tr><th></th><th>Recurring (weekly, biweekly, monthly)</th><th>One-time (move-out, move-in, deep, post-construction)</th></tr></thead>
<tbody>
<tr><td>When to ask</td><td>After the third or fourth visit, once the routine and the cleaner are settled</td><td>The same day, once the job is checked. For move-outs, before the keys go back, while it still matters to them</td></tr>
<tr><td>How often</td><td>Once, ever. An after-every-visit setting would text a biweekly client 26 times a year</td><td>Once. There's usually no second visit to make up a missed ask</td></tr>
<tr><td>What their review can tell the next client</td><td>Months of consistency, the same cleaner, trust with a key or alarm code</td><td>A hard deadline met, how the place looked for the landlord or the buyer's walk-through</td></tr>
<tr><td>Risk to watch</td><td>Asking while a complaint from a recent visit is still open</td><td>A deposit dispute with the landlord that gets blamed on the clean</td></tr>
</tbody>
</table>
<p>Recurring clients are worth more over a year, but one-time clients can be easier to get a review from: a clear before and after, and a deadline you helped them hit. Ask both, and don't let your software treat them the same. Your message can mention the type of clean and the cleaner; what they write is up to them.</p>`,
      },
      {
        h2: /^Replying to cleaning reviews/,
        html: `
<h2>How do you reply to a bad review for a cleaning company?</h2>
<p>Cleaning complaints are personal: something in their home was missed, moved or broken. Reply within a day or two, offer the fix in one line, and take everything else to the phone. Three common ones, with replies you can adapt:</p>
<ol>
<li><strong>"They missed the baseboards and never touched the shower glass."</strong> Reply: "Hi Lauren, thank you for telling us. Both are on our deep-clean checklist and should have been done. We'd like to send the team back this week to finish them at no charge. I'll text you to pick a time. Grace, owner"</li>
<li><strong>"A different cleaner every time, and half of them were late."</strong> Reply: "Hi Ana, that's fair. You booked with us for a steady cleaner, and staff changes this fall meant you didn't get one. From your next visit you'll have one regular cleaner, and if they're ever out, we'll text you the night before. Grace"</li>
<li><strong>"My landlord kept part of my deposit because the oven wasn't clean."</strong> Reply: "Hi Jordan, I'm sorry about the deposit. Please send us the landlord's notes. If the oven was on the move-out checklist we agreed on, we'll make it right. If it wasn't, we'll still help you work out what happened. Grace"</li>
</ol>
<p>For the deposit review, one habit helps: on every move-out, photograph the oven, fridge, bathrooms and floors before the keys go back. Never argue in public about the quote, and never post a client's address or schedule. ${replyLinks(`the full system is in <a href="/guides/cleaning-business-review-management">cleaning business review management</a>`)}</p>`,
      },
      {
        h2: /^Set it up in a week/,
        html: `
<h2>How many Google reviews a month can a cleaning company expect?</h2>
<p>It depends on how many new clients you add, not on how many cleans you do. Each client reviews once at most, so a client you clean for every other week is still one review. Here's a worked example with assumed numbers:</p>
<p><strong>Example:</strong> you have 140 recurring clients who were never asked, add 10 new recurring clients a month, and do 20 one-time cleans a month (move-outs, deep cleans, post-construction). Assume 1 in 4 people asked leave a review. That rate is a placeholder, so track your own.</p>
<ul>
<li><strong>The one-time catch-up:</strong> text each of the 140 recurring clients once, naming their cleaner. At 1 in 4, that's 35 reviews, most of them in the first two weeks.</li>
<li><strong>Every month after:</strong> 10 new recurring clients plus 20 one-time clients is 30 asks. At 1 in 4, that's 7 or 8 reviews a month.</li>
<li><strong>What doesn't help:</strong> a request after every visit. With 140 biweekly clients, that's about 3,600 texts a year and not one extra reviewer.</li>
</ul>
<p>After the catch-up, your review pace follows your sales: busy stretches of one-time cleans, like the <a href="/guides/cleaning-business-holiday-rush-playbook">holiday rush</a>, bring more reviews. Texting a list from software needs a registered number (see <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>), and the <a href="/tools/google-review-calculator">Google review calculator</a> shows how many you need to reach a target rating.</p>`,
      },
      {
        h2: /^How we automate it for cleaning businesses/,
        html: `
<h2>If you'd rather not run the asking yourself</h2>
<p>TableTurnerr is a small, owner-run team, and our <a href="/services/review-generation">Google review generation service</a> takes this off your office's plate. Requests go out by text in your name: the evening after a new client's first clean, once to each recurring client, and once to your existing client list. Every link goes to your Google review page only, every client is asked the same way, and nobody is offered a free clean or anything else. New clients get free custom NFC review cards your cleaners can leave on the counter. We plug into Jobber (official integration), Housecall Pro on its plan that allows integrations, or other booking tools through Zapier or Make. If your clients live in a spreadsheet, we import the list.</p>
<p>The closest result to a cleaning company's client list: Cooling Comfort, an HVAC company, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from fewer than 100 past customers. It costs {{PRICE:reviews}}. See <a href="/marketing/cleaning-services/review-generation">review generation for cleaning businesses</a> or everything we do for <a href="/marketing/cleaning-services">cleaning businesses</a>.</p>`,
      },
    ],
    faq: [
      ["Should house cleaners get a bonus for Google reviews?", "Not per review that names them. Google's policy says businesses shouldn't request reviews that include content identifying a staff member. Reward what the cleaner controls instead, like cleans that pass your checklist and a review card left at every first clean."],
      ["Should a cleaning company ask move-out clients or recurring clients for reviews?", "Both, once each, at different moments: move-out clients the same day, before the keys go back, and recurring clients after their third or fourth visit. Never ask a recurring client after every clean."],
      ["How many Google reviews can a cleaning company get a month?", "About your new clients each month times the share who review. For example, 10 new recurring clients and 20 one-time cleans at 1 in 4 is 7 or 8 a month. A one-time ask to existing recurring clients adds a bigger batch once."],
    ],
    drop: [/^Mistakes to avoid/],
    dropFaq: [/^Can someone handle review requests for my cleaning business/, /^Should my cleaners ask in person/],
    updated: "2026-12-05",
    addMinutes: 2,
  },

  // ───────────────────────────── Pressure washing ─────────────────────────────
  "how-to-get-more-google-reviews-for-pressure-washing": {
    replace: [
      {
        h2: /^Getting your past customers/,
        html: `
<h2>Who sends the review text when the customer wasn't home?</h2>
<p>On a lot of washes, nobody's home. The homeowner booked from a quote form, left the gate unlocked and went to work. So the person on site has to capture the proof, and someone has to send it before the moment passes. On a one-truck business that's the same person. With crews, split it:</p>
<ol>
<li><strong>Tech, on arrival:</strong> before photos from two or three fixed spots: the driveway from the street, the worst stretch of siding, the patio from the back door.</li>
<li><strong>Tech, before leaving:</strong> after photos from the same spots and the same angles. Mismatched angles make the result look smaller than it is.</li>
<li><strong>Tech or owner, from the curb:</strong> the review text with the photo pair, before the truck leaves the street. Flatwork goes the same day. For siding, send it the next morning, once it's dry in daylight.</li>
<li><strong>Office, three days later:</strong> one reminder to anyone who hasn't clicked. Then stop.</li>
</ol>
<p>Send it from a number the customer can reply to. If the before-and-after shows a spot that didn't come out, their reply is your chance to come back and treat it.</p>`,
      },
      {
        h2: /^What makes a pressure washing review actually help/,
        html: `
<h2>What can a pressure washing review tell the next homeowner?</h2>
<p>Buyers in this trade are mostly afraid of damage: striped driveways, stripped paint, dead shrubs. Happy customers answer that fear on their own when they write about:</p>
<ul>
<li><strong>The surface and the method.</strong> "Soft washed the vinyl siding", "low-pressure roof cleaning", "hot water on the oil stains". Homeowners who know a roof shouldn't be blasted look for those words.</li>
<li><strong>What didn't get hurt.</strong> Plants wetted down and rinsed, outlets and lights covered, windows checked, the car moved.</li>
<li><strong>Honest results.</strong> "The sprinkler rust mostly came out, and they told us up front it might not." Setting expectations is what separates a careful operator.</li>
<li><strong>Speed before a deadline.</strong> A graduation party, listing photos, an HOA notice.</li>
</ul>
<p>You can't ask for any of that. ${policy()} says businesses shouldn't request specific content in reviews, including content that identifies a staff member, so "mention Tony and the soft wash" is out. Your photo text does the reminding. The same policy rules out a discount or a free add-on for a review and asking only the customers you expect to be happy, so the photo text goes to everyone, including the driveway with the oil stain that only half lifted.</p>`,
      },
      {
        h2: /^Replying to pressure washing reviews/,
        html: `
<h2>Bad reviews pressure washers get, and a reply for each</h2>
<p>Most negative pressure washing reviews fall into a few buckets. Each has a usual cause, and knowing it helps you reply calmly and fix the process behind it.</p>
<table>
<thead><tr><th>The review says</th><th>What usually happened</th><th>A reply you can adapt</th></tr></thead>
<tbody>
<tr><td>"Now there are stripes all over my driveway."</td><td>Uneven wand passes, or overlapping surface cleaner passes</td><td>"Hi Mike, I'm sorry, stripes aren't the finish we aim for. I'd like to come back with the surface cleaner and even it out at no charge. I'll call you today to set a time."</td></tr>
<tr><td>"Your chemicals killed my hydrangeas."</td><td>Soft-wash runoff on plants that weren't wetted down before and rinsed after</td><td>"Hi Karen, I'm sorry about the hydrangeas. Wetting and rinsing plants is supposed to happen on every soft wash, and I want to see what went wrong. Can I come by this week and look at them with you?"</td></tr>
<tr><td>"Water got inside through a window."</td><td>Pressure aimed at a window seal, or a window left cracked open</td><td>"Hi Sam, I'm sorry. Water inside is the last thing you should deal with after a house wash. Please call me directly so we can look at it and sort it out."</td></tr>
<tr><td>"The rust stain is still there."</td><td>Rust needs a separate treatment, and nobody explained that before the wash</td><td>"Hi Dana, you're right, the rust by the sprinkler is still there. It needs a separate treatment, and we should have told you that before we started. I'd like to come back and treat it. I'll text you."</td></tr>
</tbody>
</table>
<p>Keep replies short, don't argue about what was in the quote, and never post the customer's address. ${replyLinks(`the full system is in <a href="/guides/pressure-washing-review-management">pressure washing review management</a>`)}</p>`,
      },
      {
        h2: /^Mistakes to avoid/,
        html: `
<h2>How many reviews can a pressure washing company get in one spring?</h2>
<p>More than most trades, because the jobs are short and there are many of them. The catch is how many customers were home to see the result. A worked example with assumed numbers:</p>
<p><strong>Example:</strong> one rig, three jobs a day, five days a week, through a 12-week spring rush. That's 180 jobs. Say the customer is home for 1 in 3 of them, and assume 1 in 4 people asked leave a review. Both rates are placeholders, so measure your own.</p>
<table>
<thead><tr><th>How you ask</th><th>Customers asked</th><th>Reviews at 1 in 4</th></tr></thead>
<tbody>
<tr><td>Only when the customer is home to walk the driveway</td><td>60</td><td>15</td></tr>
<tr><td>Everyone, with a same-day before-and-after text</td><td>180</td><td>45</td></tr>
</tbody>
</table>
<p>Same jobs, same crew, three times the reviews, and the only change is a photo text sent from the curb. A second rig or a longer season scales it up. Yearly regulars you've never asked are a one-time bonus on top: ask them once, on their next wash. Texting from software needs a registered number (see <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>), and our <a href="/guides/pressure-washing-spring-rush-playbook">spring rush playbook</a> covers the rest of the busy weeks.</p>`,
      },
      {
        h2: /^How we automate it for pressure washing/,
        html: `
<h2>Done for you: review texts after every wash</h2>
<p>TableTurnerr is a small, owner-run marketing team for home-service companies. With our <a href="/services/review-generation">Google review generation service</a>, a review request goes out by text after every job, in your name, timed for when the surface looks its best: the same day for flatwork, the next morning for house washes. We also run a one-time text to your past customers. Every link goes to your Google review page only, every customer gets the same ask, and nobody is offered a discount for it. New clients get free custom NFC review cards for the truck. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and anything else connects through Zapier or Make. Or we simply import your customer list.</p>
<p>For a sense of pace: <a href="/results/presidential-roofing">Presidential Roofing</a> went from 27 to 43 Google reviews in 20 days. It costs {{PRICE:reviews}}. See <a href="/marketing/pressure-washing/review-generation">review generation for pressure washing companies</a> or everything we do for <a href="/marketing/pressure-washing">pressure washing businesses</a>.</p>`,
      },
    ],
    faq: [
      ["Who should send the review text, the pressure washing tech or the owner?", "Whoever the customer can picture. On a one-truck business that's the owner. With crews, the tech takes the before-and-after photos and the text goes out in the owner's or tech's name before the truck leaves the street."],
      ["How do I reply to a review saying my soft wash killed someone's plants?", "Apologize, say that plants should be wetted down and rinsed on every soft wash, and offer to come look in person. Keep replacement costs and details off Google."],
      ["How many reviews can a pressure washing company get in a season?", "It depends on how many customers you ask. In a worked example of 180 spring jobs at 1 in 4, asking only customers who were home gives about 15 reviews, while a photo text to everyone gives about 45."],
    ],
    drop: [/^Set it up in a week/],
    dropFaq: [/^Can someone handle review requests for my pressure washing business/, /^How do I ask yearly customers/, /^Should I send before-and-after photos/],
    updated: "2026-12-05",
    addMinutes: 2,
  },

  // ───────────────────────────── Holiday lighting ─────────────────────────────
  "how-to-get-more-google-reviews-for-holiday-lighting": {
    replace: [
      {
        h2: /^Getting your past customers/,
        html: `
<h2>What does a holiday lighting review calendar look like?</h2>
<p>Your whole review year happens in about four months, and the people who read those reviews shop months later. Dates shift by region and by how early your market starts, so treat this as a rough calendar:</p>
<table>
<thead><tr><th>When</th><th>What's happening</th><th>Review action</th></tr></thead>
<tbody>
<tr><td>September to early October</td><td>Homeowners start getting quotes. Commercial and HOA clients often book earlier</td><td>Text last season's customers who never reviewed. They're thinking about lights again, and shoppers are reading</td></tr>
<tr><td>Mid-October to early December</td><td>Installs, often several a day per crew</td><td>The dusk text on each install's switch-on night. Crew leads carry cards for switch-ons where someone is home</td></tr>
<tr><td>December</td><td>Service calls: dark sections, timers, storm damage</td><td>Ask any customer who hasn't reviewed, once the fix is lit</td></tr>
<tr><td>January</td><td>Takedown and storage</td><td>The takedown text to customers who didn't review in December. This is your one reminder</td></tr>
<tr><td>February to August</td><td>Quiet, unless you also install permanent lighting</td><td>Reply to late reviews. Ask permanent-lighting customers when their system is finished</td></tr>
</tbody>
</table>
<p>A missed dusk text costs you most of a year, because the next natural moment is September, and that September text is also what puts fresh dates on your profile as shoppers start looking. If you sell permanent LED track lighting, those year-round installs are your off-season reviews. For the fall itself, see our <a href="/guides/holiday-lighting-october-rush-playbook">October rush playbook</a>.</p>`,
      },
      {
        h2: /^What makes a holiday lighting review actually help/,
        html: `
<h2>Who should ask when the crew is gone by dark?</h2>
<p>Most installs happen in daylight while the homeowner is at work, so the crew rarely sees the reaction. The ask has three owners:</p>
<ul>
<li><strong>The crew lead</strong> takes a photo of the finished display, notes what the customer asked for (warm white, the wrapped maples, the wreath over the garage) and confirms the timer setting.</li>
<li><strong>The owner or office</strong> sends the dusk text that evening, signed by a person, with a promise to fix a dark section fast. In peak weeks this is a list you work every evening.</li>
<li><strong>Whoever does switch-on visits,</strong> if you offer them for bigger displays, asks in person and leaves a card.</li>
</ul>
<h3>What a lighting customer can write that helps next fall's shoppers</h3>
<p>Shoppers worry about their roof, about the lights lasting all season and about whether you'll come back in January. Customers answer those on their own when the job went well: clips instead of nails or staples, no damage to gutters or shingles, a dark section fixed the next day, takedown on time and the lights stored for next year. You can't ask them to mention any of it, or to name your crew lead: ${policy()} says businesses shouldn't request specific content in reviews, including content that identifies a staff member. The same policy bans offering anything for a review, so no discount on next year's install, and no asking only the houses that came out perfect.</p>`,
      },
      {
        h2: /^Replying to holiday lighting reviews/,
        html: `
<h2>How do you answer a holiday lighting complaint on Google?</h2>
<p>In December, fast matters more than perfect. A one-star review about a dark roofline is read by people choosing an installer this week. Reply within a day, and fix the problem before you reply if you can, so the reply can say it's fixed.</p>
<ul>
<li><strong>"Half the roofline went dark three days before our party."</strong> Reply: "Hi Jen, a crew was back out the next morning and the whole roofline is lit again. A connection on the back corner failed in the rain, and we rechecked the rest of the run while we were there. Sorry it happened the week of your party. Kelsey, owner"</li>
<li><strong>"They bent our gutter guards."</strong> Reply: "Hi Paul, thanks for the photos. We hang everything on clips so nothing is nailed or screwed into your roof or gutters, but if our crew bent the guards, that's on us. I'll come look at them myself on Tuesday. Kelsey"</li>
<li><strong>"Installed two weeks after the date they gave us."</strong> Reply: "Hi Rachel, you're right, we installed later than we promised. Rain pushed our November schedule back, and we should have called every customer, not just some. Next season every install date change gets a call the same day. Kelsey"</li>
</ul>
<p>Don't offer next year's discount to get a review changed: Google's policy also bars incentives for revising or removing a negative review. ${replyLinks()}</p>`,
      },
      {
        h2: /^Mistakes to avoid/,
        html: `
<h2>How many reviews can one lighting season bring in?</h2>
<p><strong>Example, with assumed numbers:</strong> two crews, two residential installs a day each, six days a week, for seven weeks from late October to mid-December. That's 168 installs. Assume 1 in 5 customers review after the dusk text, and 1 in 10 of the rest review after the January takedown text. These rates are placeholders, so track yours.</p>
<ul>
<li><strong>Switch-on nights, November and December:</strong> about 34 reviews.</li>
<li><strong>Takedown, January:</strong> about 13 more, from the 134 who didn't review in December.</li>
<li><strong>February to August:</strong> close to zero, unless you sell permanent lighting.</li>
</ul>
<p>That's about 47 reviews, all dated between November and January. Returning customers change the math. If 100 of those 168 installs are repeat customers who reviewed in earlier years, you skip them, and you're really working with 68 asks, or about 14 reviews from the dusk text. In this trade, new customers, not repeat installs, drive your review count, so the September text to past non-reviewers matters even more. The <a href="/tools/google-review-calculator">Google review calculator</a> shows how many you need to pass the installer who shows up first near you.</p>`,
      },
      {
        h2: /^How we automate it for holiday lighting/,
        html: `
<h2>Want this done for you before the October rush?</h2>
<p>TableTurnerr is a small, owner-run team. Our <a href="/services/review-generation">Google review generation service</a> texts each lighting customer in your name, timed for switch-on night rather than when the crew closes the job, with the takedown as the one reminder. We also run a one-time text to past customers who never reviewed. Every link goes to your Google review page only, everyone is asked the same way, and nothing is offered for a review. New clients get free custom NFC review cards for the crew leads. It works with Jobber (official integration), with Housecall Pro on its plan that allows integrations, with other software through Zapier or Make, or from a customer list we import.</p>
<p>Cooling Comfort, an HVAC company, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of fewer than 100 past customers, which is about the size of many lighting companies' list. It costs {{PRICE:reviews}}. See <a href="/marketing/holiday-lighting/review-generation">review generation for holiday lighting installers</a> or everything we do for <a href="/marketing/holiday-lighting">holiday lighting companies</a>.</p>`,
      },
    ],
    faq: [
      ["Can I ask for holiday lighting reviews in September?", "Yes, from last season's customers who never reviewed. They're thinking about lights again and shoppers are reading reviews. Ask once, with your direct link, and offer nothing for it."],
      ["Who should ask for the review if the lights are installed during the day?", "The owner or office, by text at dusk on switch-on night. The crew lead takes the photo and notes the details for the text, and asks in person only at switch-on visits."],
      ["How do I reply to a review about holiday lights going out?", "Fix it first if you can, then reply that it's fixed, say in one line what failed and what you checked. In December, a fast reply matters as much as the wording."],
    ],
    drop: [/^Set it up in a week/],
    dropFaq: [/^Can someone handle review requests for my lighting business/, /^Should I ask returning customers every year/],
    updated: "2026-12-05",
    addMinutes: 2,
  },

  // ───────────────────────────── Remodelers ─────────────────────────────
  "how-to-get-more-google-reviews-for-remodelers": {
    replace: [
      {
        h2: /^Getting your past customers/,
        html: `
<h2>Should a remodeler ask at milestones or wait until completion?</h2>
<p>Wait for completion on almost every project. Long remodels run through milestones (demo, rough-in inspections, drywall, cabinets, countertops, substantial completion, punch list), and many contracts tie payment draws to them. It's tempting to ask when a client is thrilled mid-project. Here's why that usually backfires, milestone by milestone:</p>
<table>
<thead><tr><th>Milestone</th><th>Ask?</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Contract signed, design approved</td><td>No</td><td>Nothing is built. A review now is about your sales process, and it uses up the client's one review</td></tr>
<tr><td>Demo and rough-in</td><td>No</td><td>The house is torn up, the fridge may be in the garage, and inspections haven't passed</td></tr>
<tr><td>Cabinets and countertops in</td><td>No, even if they love it</td><td>The room looks done but isn't. The punch list is still ahead, and that's where clients judge you</td></tr>
<tr><td>Substantial completion</td><td>Not yet</td><td>They can use the room, but open items would end up in the review</td></tr>
<tr><td>Punch list signed off</td><td>Yes, in person</td><td>Everything is finished and they just walked it with you</td></tr>
<tr><td>About a week later</td><td>Yes, by text</td><td>They've cooked or showered in the new room, and the dust is gone</td></tr>
</tbody>
</table>
<p>The one exception is a phased project, like a kitchen this spring and the primary bath next year. If phase one has its own final walk-through and a signed punch list, it's a finished job, and you can ask then. Ask once. If they haven't reviewed by the end of phase two, that's your one reminder.</p>`,
      },
      {
        h2: /^What makes a remodeling review actually help/,
        html: `
<h2>Who should ask on a remodel, and what do clients write about?</h2>
<p>Ask through the person the client texted most during the project. In a small shop that's the owner. At a bigger firm it's usually the project manager, not the salesperson or designer the client met at the start, and never a sub. An owner's text carries weight on a big project, but it should mention the project manager the client worked with, so it doesn't read like a stranger stepping in at the end.</p>
<p>When a remodel went well, clients tend to write about what the next buyer needs to know:</p>
<ul>
<li><strong>Budget and change orders.</strong> Whether surprises, like rot behind the tile or old wiring that had to be replaced, were explained and priced before work went ahead.</li>
<li><strong>Timeline.</strong> How long they were without a kitchen, and whether delays such as backordered cabinets were explained when they happened.</li>
<li><strong>Living through it and communication.</strong> Dust walls, a temporary kitchen, a clean site each evening, weekly updates, one point of contact.</li>
</ul>
<p>Don't send them this list. ${policy()} says businesses shouldn't request specific content in a review, including content that identifies a staff member, so "please mention Jake and the budget" is out. It also rules out a credit on the final invoice or any other incentive, and asking only the clients you expect to be happy. Name the room and one detail of the project in your own message, and let the review be theirs. See <a href="/guides/is-review-gating-allowed">is review gating allowed</a> and <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews</a>.</p>`,
      },
      {
        h2: /^Replying to remodeling reviews/,
        html: `
<h2>How should a remodeler reply to "over budget and behind schedule"?</h2>
<p>Those two, plus dust and mess, cover most bad remodeling reviews. Future clients read your reply to see how you handle a project that goes sideways. Be specific about your process, and never discuss the client's money in public.</p>
<h3>"The final bill was way over the estimate."</h3>
<p>"Hi Steve, I understand how hard it is to see a final number above the estimate. The changes on your project came from what we found behind the walls and from choices made along the way, and each had a signed change order. I clearly didn't walk you through them well enough as they happened. I'd like to go through them with you line by line, so please call me. Rob, owner"</p>
<h3>"Six weeks turned into four months."</h3>
<p>"Hi Amanda, you're right, your project ran far longer than we planned. The cabinets arrived seven weeks late, and while that was out of our hands, keeping you informed wasn't, and we didn't do it well enough. Every client now gets a written schedule update every Friday. I'm sorry for the months without a kitchen. Rob"</p>
<h3>"Dust in every room of the house."</h3>
<p>"Hi Neil, I'm sorry. Dust walls and covered air returns are supposed to keep the rest of your house clean, and on your job they didn't. We'd like to send a cleaning crew for a full dust clean at our cost. I'll call you to set a date. Rob"</p>
<p>${replyLinks(`the full system is in <a href="/guides/remodeling-review-management">remodeling review management</a>`)}</p>`,
      },
      {
        h2: /^Mistakes to avoid/,
        html: `
<h2>How many Google reviews can a remodeler realistically get in a year?</h2>
<p><strong>Example, with assumed numbers:</strong> you finish 16 large projects a year (kitchens, baths, basements) and 30 small jobs (bath refreshes, flooring, built-ins). There are 30 large projects from the last two years whose clients never reviewed. Assume 1 in 2 large-project clients review after the walk-through and the one-week text, 1 in 4 small-job customers review, and 1 in 3 past clients respond to a personal note. These are placeholders, so track your own.</p>
<table>
<thead><tr><th>Who you ask</th><th>How many</th><th>Assumed rate</th><th>Reviews</th></tr></thead>
<tbody>
<tr><td>This year's large projects</td><td>16</td><td>1 in 2</td><td>8</td></tr>
<tr><td>This year's small jobs</td><td>30</td><td>1 in 4</td><td>7 or 8</td></tr>
<tr><td>Past clients, one note each</td><td>30</td><td>1 in 3</td><td>10</td></tr>
<tr><td><strong>First year total</strong></td><td></td><td></td><td><strong>about 25</strong></td></tr>
</tbody>
</table>
<p>The past-client notes add about two-thirds of a year's worth of reviews at once. After that, your pace is about 15 a year, a little over one a month, which is why every finished project needs the ask. Asking at milestones doesn't change the math: each client reviews once, so asking early only moves their review to a less finished point in the job. For how reviews fit with the rest of your profile, see <a href="/guides/how-to-rank-higher-on-google-maps-for-remodelers">how to rank higher on Google Maps for remodelers</a>.</p>`,
      },
      {
        h2: /^How we automate it for remodelers/,
        html: `
<h2>How TableTurnerr handles remodel review requests</h2>
<p>We're a small, owner-run team. Our <a href="/services/review-generation">Google review generation service</a> sends the request in your name when a project's punch list closes, follows up about a week later, and runs a one-time campaign to past clients. Every link goes to your Google review page only, every client is asked the same way, and no one is offered a credit or anything else. New clients get free custom NFC review cards to tuck into the warranty folder at the walk-through. Jobber is an official integration and Housecall Pro works on its plan that allows integrations. Other software goes through Zapier or Make, or we import your client list.</p>
<p>Presidential Roofing, another big-ticket trade with few jobs a month, went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. It costs {{PRICE:reviews}}. See <a href="/marketing/remodeling/review-generation">review generation for remodelers</a> or everything we do for <a href="/marketing/remodeling">remodeling companies</a>.</p>`,
      },
    ],
    faq: [
      ["Should a remodeler ask for a Google review at a project milestone?", "No, with one exception. Ask at the final walk-through after the punch list is signed off, then text a week later. On a phased project where a phase has its own walk-through and signed punch list, you can ask at the end of that phase."],
      ["How should a remodeler respond to a review about going over budget?", "Acknowledge the frustration, explain in one line where the changes came from (conditions found behind walls, signed change orders), keep numbers out of the public reply, and offer to go through it line by line by phone."],
      ["Should the project manager or the owner ask a remodel client for a review?", "The person the client texted most, which at larger firms is usually the project manager. If the owner sends it, mention the project manager so it doesn't read like a stranger stepping in."],
    ],
    drop: [/^Set it up in a week/],
    dropFaq: [/^Should I ask while the project is going well/, /^Can someone handle review requests for my remodeling company/],
    updated: "2026-12-05",
    addMinutes: 2,
  },
};

export const comboUpgrades = {};
