// "How to get more Google reviews for <trade>", new set 1 (written 2026-12-04, owner request of 2026-12-04: customize
// every trade, cover the stock review text that job software or invoicing tools already send, show the Cooling Comfort
// photo and strategy, create more pages).
//
// Target searches and intent:
// 1. how-to-get-more-google-reviews-for-pool-service: "how to get more google reviews for pool service", "pool service
//    google reviews", "how to get reviews for pool cleaning business". Intent: a pool route owner whose weekly clients
//    are happy but never write anything, and whose route software already sends a review text nobody reads.
// 2. how-to-get-more-google-reviews-for-appliance-repair: "how to get more google reviews for appliance repair",
//    "appliance repair google reviews". Intent: a shop whose jobs often take two visits (diagnose, then a part), with
//    home warranty dispatches and landlords in the mix.
// 3. how-to-get-more-google-reviews-for-junk-removal: "how to get more google reviews for junk removal", "junk removal
//    reviews". Intent: a hauler whose customers hire once, often in the middle of a move or an estate cleanout.
// 4. how-to-get-more-google-reviews-for-window-cleaning: "how to get more google reviews for window cleaning", "window
//    cleaning business reviews". Intent: a window cleaner whose customers are often not home and see the result later.
//
// Sources read 2026-12-04 (all opened with WebFetch):
// - Google's prohibited and restricted content policy, support.google.com/contributionpolicy/answer/7400114: no
//   incentives (payment, discounts, free goods or services); no discouraging negative reviews or selectively soliciting
//   positive ones; conflict of interest includes current or former employment and family relationships; don't require or
//   pressure users to review while on the premises; don't ask staff to solicit a certain number of reviews.
// - Google's "Create a Google link or QR code to request reviews", support.google.com/business/answer/16816815: Read
//   reviews > Get more reviews; QR code only from a computer browser; free or discounted goods for reviews prohibited.
// - Fixr pool maintenance cost (updated 2025-01-31): weekly service $20 to $50 a week, $1,040 to $2,600 a year on an
//   annual contract with weekly visits.
// - Fixr refrigerator repair cost (updated 2025-08-29): $350 to $500, national average $400.
// - Fixr junk removal service cost (updated 2025-01-31): $150 to $600, national average $300.
// - Fixr window cleaning cost (updated 2025-08-29): $190 to $460, average $310.
// - Software names checked to exist via vendor and directory pages (2026-12-04): Skimmer and Pool Brain (pool route
//   software), QuoteIQ and ServiceM8 (used by window cleaners). Only Jobber, Housecall Pro, ServiceTitan and Workiz are
//   said to send review requests (each has its own guide on our site); the rest get "if yours sends one".
// Left out (could not verify): any "share of customers who review when asked" figure, Reddit quotes (searches returned
// no usable threads), Fieldd (could not confirm it serves appliance repair), any product's real default review wording.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

const DATE = "2026-12-04";
const ext = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-04)
const POLICY = (t = "Google's review content policy") => ext("https://support.google.com/contributionpolicy/answer/7400114", t);
const LINK = (t = "Google's help page on review links") => ext("https://support.google.com/business/answer/16816815", t);

// Cost guides (read 2026-12-04)
const FIXR_POOL = (t = "Fixr's pool maintenance cost guide") => ext("https://www.fixr.com/costs/swimming-pool-maintenance", t);
const FIXR_FRIDGE = (t = "Fixr's refrigerator repair cost guide") => ext("https://www.fixr.com/costs/refrigerator-repair", t);
const FIXR_JUNK = (t = "Fixr's junk removal cost guide") => ext("https://www.fixr.com/costs/junk-removal-service", t);
const FIXR_WINDOW = (t = "Fixr's window cleaning cost guide") => ext("https://www.fixr.com/costs/window-cleaning", t);

export const guidesReviewsNew1 = [
  // ---------------------------------------------------------------- 1. POOL SERVICE
  {
    slug: "how-to-get-more-google-reviews-for-pool-service",
    path: "/guides/how-to-get-more-google-reviews-for-pool-service",
    title: "How to Get More Google Reviews for Pool Service Companies",
    description: "How to get more Google reviews for a pool service: when to ask weekly route clients, green-to-clean and repair customers, scripts, and a better review text.",
    h1: "How to get more Google reviews for a pool service company",
    lede: "To get more Google reviews for a pool service, ask each client once, at a visit they will remember: clear water after a green pool, a new heater running, or the end of their first month. Send the request as a personal text from the tech they know, with a photo of their own pool. Then ask your current route once in the slow season.",
    eyebrow: "Pool service reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every pool job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't ask weekly clients for a review after every visit. Ask each client once, at a visit they will remember: the first week of clear water after a green-to-clean, the day a new pump or heater runs, or the end of a new client's first month. Send it from the tech they know, with their first name and a photo of their own pool, and send one reminder only to people who didn't open it. Then ask your current route once, in the slow season. The people who already pay you every week are the easiest reviews you will ever get.</p></div>

<h2>Why a pool route needs reviews more than it thinks</h2>
<p>A pool client is not a one-time job. ${FIXR_POOL()} puts weekly pool service at $20 to $50 a week, or $1,040 to $2,600 a year on an annual contract with weekly visits. So when someone buys a house with a pool, or their old pool guy stops showing up, they read reviews closely for two things: does this company show up every week, and does the water stay clear?</p>
<p>That creates an odd problem. Your best clients never think about you. The water is clear, the bill never changes, and they rarely meet the tech, because the visit happens while they're at work. A good week gives nobody a reason to write. Your ask has to bring back one moment they'll remember.</p>
<p>You also have different kinds of customers: weekly route clients, one-time repair customers, spring openings in colder states, and HOA pools run by a manager. Each gets asked a little differently. More on how we work with ${A("/industries/pool-service", "pool service companies")}.</p>

<h2>The pool visits worth asking about</h2>
<p>One rule for everyone: each client is asked once a year at most, at the first visit on this list that applies. That keeps the asking fair, which is what Google's rules require.</p>
<table>
<thead><tr><th>Visit</th><th>When to ask</th><th>Why it works</th></tr></thead>
<tbody>
<tr><td>Green-to-clean</td><td>When the main drain is visible again. Text a before and after photo that evening</td><td>The most visible result in the trade</td></tr>
<tr><td>New weekly client</td><td>After the fourth or fifth visit, not the first</td><td>A month of clear water and a latched gate proves the service</td></tr>
<tr><td>Pump or filter repair</td><td>The same day, once it runs quiet</td><td>"It was loud, now it's quiet" is felt right away</td></tr>
<tr><td>Heater install or repair</td><td>The next day, once the water is warm</td><td>Install day is just a box on a pad. Warm water is the result</td></tr>
<tr><td>Leak detection</td><td>After the water level holds for a few days</td><td>The proof is a pool that stops dropping</td></tr>
<tr><td>Spring opening (colder states)</td><td>The first warm weekend after opening</td><td>Opening day is cloudy water and chemicals. Swim day is the result</td></tr>
<tr><td>Long-time weekly client</td><td>Once, after the tech catches something early: a cracked lid, a pump starting to whine</td><td>"They noticed before I did" is the review every pool company wants</td></tr>
<tr><td>HOA or commercial pool</td><td>Once, to the manager by name, after a smooth season</td><td>Other managers read those reviews before they hire</td></tr>
</tbody>
</table>
<p>Take a before photo on day one of every green-to-clean. When the water clears, it's what makes the request hard to ignore.</p>

<h2>What to say: three pool scripts</h2>
<p>Most pool clients aren't home when you are, so the text does most of the work. Use the in-person line when they are.</p>
<div class="callout"><p><strong>In person, at the end of a green-to-clean:</strong> "Remember what this looked like three weeks ago? You can see the drain now. If you'd share that on Google, it really helps a small company like ours. I'll text you the link tonight with the before photo."</p></div>
<div class="callout"><p><strong>Text, the day after a heater install:</strong> "Hi Gloria, it's Tony from Clearwater Pool Co. Your new heater has been running since yesterday and the water is at 84, so you're set for Saturday. If you're happy with how it went, would you leave us a Google review? [link] If anything's off, just text me back here."</p></div>
<div class="callout"><p><strong>Text to a client who has been on the route for years:</strong> "Hi Mr. Okafor, it's Dee at Clearwater Pool Co. Marco has done your pool every Thursday for two years now, and we've never asked you this: would you leave us a short Google review? [link] It helps people find a pool company that shows up. Thanks either way."</p></div>
<p>Get your link from your Google Business Profile: per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code there can only be made from a computer browser. Or use our ${A("/tools/google-review-link-generator", "Google review link generator")}, and see ${A("/guides/google-review-qr-code-and-nfc-cards", "review QR codes and NFC cards")} for a card to leave at the gate.</p>

<h2>Your route software already sends a review text. Here's why pool clients skip it</h2>
<p>Skimmer and Pool Brain are built for pool routes, and plenty of pool companies use Jobber or Housecall Pro. Jobber and Housecall Pro can send an automatic review request when a job is done (see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")} and ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")}). If your pool software sends one, it works the same way. The trouble is that the message is generic, the same for every client, and in a pool business that costs you more than in most trades:</p>
<ul>
<li><strong>Weekly clients see it again and again.</strong> If it fires on every visit, it's noise by the third week.</li>
<li><strong>It rides along with the visit report or the bill.</strong> They open it to check readings or the amount, not to write.</li>
<li><strong>It comes from a number they don't know.</strong> They know Marco and the white truck, not a company name.</li>
<li><strong>It has no detail.</strong> "Your recent service" could be any one of fifty Thursdays.</li>
<li><strong>Nobody can tell a person sent it.</strong> Software they can ignore without feeling rude.</li>
</ul>
<p>We wrote more about this in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the difference on one pool:</p>
${textCompare({
  title: "The same green-to-clean, two ways to ask",
  stockFrom: "Sent by your route software after the visit",
  stock: "Thank you for choosing Clearwater Pool Co! Your service is complete. We'd love to hear about your experience. Leave a review: [link]",
  personalFrom: "Marco, their weekly tech",
  personal: "Hi Dana, it's Marco, your Tuesday pool guy. Photo from today next to the one from three weeks ago. Your pool is back! If you're happy with how we brought it around, would you leave us a Google review? [link] Thanks, Marco",
  notes: [
    "From the tech who has their gate code, not a company name",
    "Their first name and their pool's story, not \"your recent service\"",
    "Before and after photos of their own backyard",
    "Sent once, after a visit worth remembering, not after every weekly stop",
    "One link, straight to the Google review page",
  ],
})}
<h3>Keep the software, change the message</h3>
<p>Keep the software as the trigger that tells you a visit happened, and change what goes out:</p>
<ol>
<li><strong>From a person:</strong> "Marco from Clearwater", not a company name.</li>
<li><strong>First name and one detail:</strong> the green pool, the new pump, two years of Thursdays.</li>
<li><strong>A photo:</strong> their clear water, the new heater, or the tech.</li>
<li><strong>Once per client:</strong> turn off any review text that fires on every weekly visit.</li>
<li><strong>Early evening:</strong> when they're home and can look at the pool.</li>
<li><strong>One reminder:</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Same rule for everyone:</strong> and every link goes to your Google review page.</li>
</ol>

<h2>Your current route is a review list</h2>
<p>Every client on your route, plus everyone you've done a repair or green-to-clean for in the last two years, is someone you can ask this week. You're at these homes every week, so a personal text from the tech feels normal, not like marketing. Send it in the slow months, about 15 a day. The method is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, and we run it for clients as ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, but its customer list was about the size of a one-truck pool route: fewer than 100 people the owner had already worked for and never asked. This is what one personal text to each of them did.")}

<h2>Replying to the reviews pool companies get</h2>
<p>Bad pool reviews come in a few shapes. Reply within a day or two, short and calm, and write for the future client reading it, not to win the argument.</p>
<ul>
<li><strong>"The tech was only here ten minutes."</strong> Explain what a visit includes and offer the service log with readings and photos.</li>
<li><strong>"My pool turned green."</strong> Often it follows a storm, a heat wave or a pump that quit. Say what happened and what you did, without blaming the client.</li>
<li><strong>"They left the gate open."</strong> With kids, dogs and a pool, it's a safety issue. Apologize and say what changed.</li>
</ul>
<div class="callout"><p><strong>Example reply:</strong> "Carla, you're right that the gate was left unlatched on the 14th, and with a dog and a pool that's serious. I've talked with the tech, and every visit now ends with a photo of the latched gate in your service log. I'm sorry, and thank you for telling us. Dee, owner."</p></div>
<p>More in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}, or start from our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Google's rules, in pool terms</h2>
<p>Read ${POLICY()} once. For a pool company it comes down to this:</p>
<ul>
<li><strong>No free week, free chemicals or discount for a review.</strong> Google bans incentives such as payment, discounts and free goods or services. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Don't only ask clients whose water has been perfect.</strong> The policy says not to selectively solicit positive reviews. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from your techs, their families or yours.</strong> Current or former employment and family relationships are named as conflicts of interest.</li>
<li><strong>No pressure.</strong> The policy says not to require or pressure people to review while on the premises, so don't wait by the pool while they type.</li>
<li><strong>No quotas for techs.</strong> The policy also says not to ask staff to get a certain number of reviews.</li>
</ul>

<h2>Where we fit with your pool route</h2>
<p>If you'd rather not do this yourself, we do it for you. We send each client a personal Google review request by text after the right visit, once, not after every cleaning, run a one-time campaign to your past and current clients, send one reminder to anyone who didn't open the link, and write your review replies. Every request goes to your Google review page only, every client is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards.</p>
<p>We have an official ${A("/integrations/jobber", "Jobber integration")} and connect to Housecall Pro on ${A("/integrations/housecall-pro", "its plan that allows integrations")}. Other software connects through Zapier or Make, or we import your client list. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days (${A("/results/presidential-roofing", "see the case")}). It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")}, and our ${A("/guides/pool-service-software-reviews", "pool service software reviews")} if you're weighing your route software.</p>
`,
    faq: [
      ["How do pool service companies get more Google reviews?", "Ask each client once, at a visit they'll remember, like a green-to-clean or a new heater, with a personal text from their tech and a photo of their pool. Then ask your current route once in the slow season and send one reminder only to people who didn't open the link."],
      ["Should I ask weekly pool clients for a review after every visit?", "No. The same text every week turns into noise and people stop opening it. Ask each client once a year at most, by the same rule for everyone."],
      ["My pool software already sends a review request. Why so few reviews?", "The stock text reads the same for every client and often arrives with the visit report or the bill. A personal text from the tech, with the client's first name, a detail about their pool and a photo, is much harder to ignore."],
      ["Can I give a free week of pool service for a Google review?", "No. Google's policy bans discounts and free services in exchange for reviews, good or bad. Ask everyone the same way and offer nothing."],
      ["When is the best time to ask a pool client for a review?", "Right after a result they can see or feel: clear water after a green pool, a quiet new pump, warm water from a new heater. For a new weekly client, wait about a month so the review is about the service, not one visit."],
      ["How do I reply to a review that says the tech was only there ten minutes?", "Stay calm, explain what each visit includes, and offer to share the service log with readings and photos. Write for the future client reading it, not to win the argument."],
    ],
  },

  // ---------------------------------------------------------------- 2. APPLIANCE REPAIR
  {
    slug: "how-to-get-more-google-reviews-for-appliance-repair",
    path: "/guides/how-to-get-more-google-reviews-for-appliance-repair",
    title: "How to Get More Google Reviews for Appliance Repair Shops",
    description: "How to get more Google reviews for appliance repair: when to ask on two-visit jobs, tech scripts, fixing the stock review text, and Google's rules.",
    h1: "How to get more Google reviews for an appliance repair business",
    lede: "To get more Google reviews for appliance repair, ask when the appliance works again in front of the customer, and on part-order jobs that means the second visit, not the diagnosis. Follow with a personal text from the tech, naming the appliance and showing the old part. Then ask the customers from last year's repair tickets once.",
    eyebrow: "Appliance repair reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every appliance repair?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask when the appliance works again while the customer watches: the washer spins, the fridge starts cooling, the oven holds temperature. On jobs that need a part, that's the second visit, not the diagnosis. Check that your software's review text can't go out after the diagnostic visit, and make it a personal text from the tech, with a photo of the old part, and send one reminder only to people who didn't open it. Then work through last year's repair tickets once.</p></div>

<h2>How people pick an appliance tech: fast, and from the map</h2>
<p>Nobody shops for appliance repair ahead of time. The fridge is warm, the washer is full of water, or the oven quit two days before a family dinner. The customer searches on their phone, looks at three or four companies, and calls one that has recent good reviews. A review that says "fixed our ice maker the same day" sells your next ice maker call better than anything on your website.</p>
<p>Money is part of it too. ${FIXR_FRIDGE()} puts a refrigerator repair at $350 to $500, about $400 on average. Customers weigh that against buying new, and they read reviews to answer one question: will this company tell me honestly whether it's worth fixing?</p>
<p>Most of your customers are one-time, but not forever. A home has five or six big appliances, and they break one at a time. The family whose dryer you fixed in March calls about the dishwasher in October, if they remember your name. Landlords and property managers are the true repeat customers. See how we work with ${A("/industries/appliance-repair", "appliance repair companies")}.</p>

<h2>Diagnosis day or repair day: when to ask</h2>
<p>Appliance repair has a timing trap most trades don't: the two-visit job. The tech diagnoses, orders the part, and comes back days later. Ask on the first visit and you're asking someone whose clothes are still at the laundromat.</p>
<table>
<thead><tr><th>Job</th><th>When to ask</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Fixed on the first visit (belt, igniter, door switch)</td><td>In person once it runs, then a text within the hour</td><td>They just watched it work</td></tr>
<tr><td>Part ordered, second visit</td><td>After the second visit, once it runs. Never after the diagnosis</td><td>Between visits they're still living with the problem</td></tr>
<tr><td>Fridge or freezer</td><td>The next morning, once it's back to temperature</td><td>Right after the fix it's still cooling down. Cold milk in the morning is the proof</td></tr>
<tr><td>"Not worth fixing" diagnosis</td><td>A day later, the same way as everyone else</td><td>Honest advice not to repair a worn-out machine is something people remember</td></tr>
<tr><td>Home warranty dispatch</td><td>After the repair, if your agreement with the warranty company allows it</td><td>The warranty company sent you, but the review lands on your Google profile</td></tr>
<tr><td>Landlord or property manager</td><td>Once per manager, after a good run of units, not per unit</td><td>One manager's review speaks to every other manager reading it</td></tr>
<tr><td>Install or hookup (range, dishwasher)</td><td>Same day, after a test run</td><td>Small job, short memory. Ask while it's fresh</td></tr>
</tbody>
</table>
<p>The "not worth fixing" row matters. Skipping those customers because they didn't buy a repair is selective asking, and a review that says "they could have sold me a repair and didn't" is worth a lot.</p>

<h2>Three scripts for appliance techs</h2>
<p>The tech is next to the machine when it starts working. Give them one line and a card, and let the text do the rest.</p>
<div class="callout"><p><strong>At the machine, after a dishwasher repair:</strong> "Hear that? That's the drain pump doing its job. Here's the old one, see the cracked impeller? If you have a minute later, a Google review really helps us. I'll text you the link so it's right there."</p></div>
<div class="callout"><p><strong>Text, the morning after a two-visit fridge job:</strong> "Hi Renee, it's Luis from Northside Appliance. Checking in: is the fridge holding cold this morning? Here's the photo of the old fan motor I promised. Thanks for waiting on the part. If you're happy with how we handled it, would you leave us a Google review? [link]"</p></div>
<div class="callout"><p><strong>Text to a past customer:</strong> "Hi Mr. Delgado, it's Amy at Northside Appliance. We replaced the heating element in your dryer last winter, and I hope it's still going strong. We never asked back then: would you leave us a quick Google review? [link] Thanks either way."</p></div>
<p>Make your link from your Google Business Profile: per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>. Or use our ${A("/tools/google-review-link-generator", "Google review link generator")}. For the card, see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>ServiceTitan, Housecall Pro, Jobber, Workiz: the review text you already send</h2>
<p>Most appliance shops already run on job software, and these four can all send an automatic review request after a job: see ${A("/guides/servicetitan-review-requests", "ServiceTitan review requests")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")}, ${A("/guides/jobber-google-reviews", "Jobber Google reviews")} and ${A("/guides/workiz-google-reviews", "Workiz Google reviews")}. If you use a smaller tool, check whether yours sends one. So why don't more reviews come in? The stock text is generic, the same for every customer, and in appliance repair it runs into problems of its own:</p>
<ul>
<li><strong>It can fire on the wrong visit.</strong> If it goes out when an invoice is paid and you bill the diagnostic on visit one, the request can arrive while the washer is still full of water. Check how yours is set.</li>
<li><strong>It shows up with the invoice.</strong> Someone who just paid for a part they'd never heard of isn't in a writing mood.</li>
<li><strong>Warranty jobs may never get one.</strong> If the job is billed to the warranty company, the homeowner may not get your usual closing texts at all.</li>
<li><strong>It has no detail.</strong> "Your recent service" instead of "your dryer". From a number they don't know, it looks like spam.</li>
<li><strong>Nobody can tell a person sent it.</strong> The tech who fixed it is invisible.</li>
</ul>
<p>More in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's one dishwasher job, asked both ways:</p>
${textCompare({
  title: "The same dishwasher repair, two ways to ask",
  stock: "Thank you for choosing Northside Appliance! How did we do? Please take a moment to review your recent service: [link]",
  personalFrom: "Luis, the tech who fixed it",
  personal: "Hi Paul, it's Luis. Your dishwasher should drain clean now. Here's the old pump with the cracked impeller I showed you. If you're happy with the repair, would you leave us a quick Google review? [link] Any trouble, text me here.",
  notes: [
    "Sent after the repair visit, not after the diagnosis",
    "From the tech they met, by first name",
    "Names the appliance and the fix, so it can't be mistaken for spam",
    "A photo of the old part answers the question every customer has: did they really replace something?",
    "One link, to the Google review page only",
  ],
})}
<h3>How to fix it without changing software</h3>
<ol>
<li><strong>Move the trigger.</strong> Send after the repair visit. If your software can't tell the visits apart, send it by hand after visit two.</li>
<li><strong>Send it as the tech,</strong> the name they heard at the door.</li>
<li><strong>Name the appliance and the fix:</strong> "your dryer's heating element", not "your service".</li>
<li><strong>Add a photo</strong> of the old part, or the tech next to the working machine.</li>
<li><strong>Time it to the appliance:</strong> same hour for a washer, next morning for a fridge.</li>
<li><strong>One reminder,</strong> only to people who didn't open the link.</li>
<li><strong>Everyone asked, Google only.</strong> Repairs, "not worth fixing" calls and warranty jobs (where allowed) get the same request, and every link goes to your Google review page.</li>
</ol>

<h2>Last year's repair tickets</h2>
<p>Your job history is a list of people whose appliance you brought back to life and never asked. Pull every completed repair from the last 12 to 24 months, newest first, with the appliance and the month. "We fixed your dryer in January" is what makes a text personal. Send about 15 a day and answer every reply yourself. Step by step: ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, but its customers look a lot like yours: homeowners who called when something stopped working, got it fixed, and were never asked. Here is what one personal text to each of them did.")}

<h2>Diagnostic fees, part delays and repeat failures: replying to the hard ones</h2>
<p>Appliance repair gets the same few complaints over and over. Reply within a day or two, stay calm, and write for the next person reading, who is deciding whether to call you.</p>
<ul>
<li><strong>"They charged me just to look at it."</strong> Say the diagnostic fee was quoted on the phone, and whether you credit it toward the repair. Don't argue about fairness.</li>
<li><strong>"Took two weeks for the part."</strong> Say what happened with the part and how you kept them posted.</li>
<li><strong>"It broke again a month later."</strong> Say what your repair warranty covers and invite them to call so you can send someone back.</li>
<li><strong>Complaints about the warranty company.</strong> Be kind, say what you control (showing up, the repair) and what you don't (approvals, part choices).</li>
</ul>
<div class="callout"><p><strong>Example reply:</strong> "Mark, I'm sorry the washer stopped spinning again after our visit. That's not how a repair should end. Our work is covered, so please call the office and we'll send Luis back to make it right. Amy, owner."</p></div>
<p>See ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What Google won't let an appliance shop do</h2>
<p>All of this comes from ${POLICY()}:</p>
<ul>
<li><strong>No money off the diagnostic for a review.</strong> Google bans incentives such as payment, discounts and free goods or services. More in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only the happy ones.</strong> The policy says not to selectively solicit positive reviews. That includes skipping the customer who waited two weeks for a part. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from techs, family or you.</strong> Current or former employment and family relationships are named as conflicts of interest.</li>
<li><strong>No handing over the tablet.</strong> The policy says not to require or pressure people to review while on the premises. Hand over a card and leave.</li>
<li><strong>No review quotas for techs.</strong> Asking staff to get a certain number of reviews is on Google's list of what not to do.</li>
</ul>

<h2>Where we fit for appliance repair shops</h2>
<p>If you want this handled, we send a Google review request by text after every job, run a one-time campaign to your past customers, send one reminder to people who didn't open it, and write your review replies. Requests go to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their techs.</p>
<p>Jobber is an official integration (${A("/integrations/jobber", "Jobber")}), Housecall Pro works on ${A("/integrations/housecall-pro", "its plan that allows integrations")}, and ServiceTitan, Workiz and other software connect through Zapier or Make. No software? We import your customer list. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days (${A("/results/presidential-roofing", "see how")}). It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")} and our ${A("/guides/appliance-repair-software-reviews", "appliance repair software reviews")}.</p>
`,
    faq: [
      ["How do appliance repair companies get more Google reviews?", "Ask when the appliance works again in front of the customer, then send a personal text from the tech with a photo of the old part. On part-order jobs, ask after the second visit, and ask last year's customers once."],
      ["Should I ask for a review after the diagnostic visit?", "Not when a part is on order. Ask after the repair visit, once the appliance works, so the review is about the fix and not the wait."],
      ["Can I ask home warranty customers for Google reviews?", "Check your agreement with the warranty company first. If it allows it, ask them the same way as everyone else, since the review shows up on your Google profile."],
      ["Can I take money off the diagnostic fee for a Google review?", "No. Google bans discounts and free services in exchange for reviews, good or bad. Ask everyone the same way and offer nothing."],
      ["Why doesn't my ServiceTitan or Housecall Pro review text get more reviews?", "The stock text reads the same for every customer, often arrives with the invoice, and says nothing about the appliance or the fix. A personal text from the tech with a photo of the old part is much harder to ignore."],
      ["Should I ask customers whose appliance wasn't worth fixing?", "Yes, the same way as everyone else. Skipping them would be selective asking, and honest advice not to repair an old machine is something people remember."],
    ],
  },

  // ---------------------------------------------------------------- 3. JUNK REMOVAL
  {
    slug: "how-to-get-more-google-reviews-for-junk-removal",
    path: "/guides/how-to-get-more-google-reviews-for-junk-removal",
    title: "How to Get More Google Reviews for Junk Removal Businesses",
    description: "How to get more Google reviews for junk removal: asking at the empty-room moment, estate cleanouts, texts with before and after photos, and Google's rules.",
    h1: "How to get more Google reviews for a junk removal business",
    lede: "To get more Google reviews for junk removal, ask while the customer is standing in the empty space, then text a before and after photo of their room within the hour. Estate cleanouts get a gentler text a few days later. Since most customers hire you once, also ask everyone on your old invoices one time.",
    eyebrow: "Junk removal reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every haul?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask when the customer is standing in the empty space, the floor swept and the truck loaded. The crew asks in person, and a text with a before and after photo of their room follows within the hour, from the person who quoted the job, not with the payment receipt. Estate cleanouts get a gentler text a few days later. Agents and property managers get asked once, not per job. And because most people hire a hauler once, your old invoices are the biggest review list you have.</p></div>

<h2>One truck, one visit: why junk removal reviews work differently</h2>
<p>Most trades get a second chance with a customer. Junk removal usually doesn't. People hire a hauler when they move, clear a garage or empty a parent's house, then not again for years. Ask on the day, or probably never.</p>
<p>The people comparing haulers on the map are nervous about two things. The first is price: ${FIXR_JUNK()} puts junk removal at $150 to $600, with a national average of $300, and many haulers price by how much of the truck the load fills, so buyers worry the number will grow once the crew arrives. The second is strangers carrying heavy things past their walls and door frames. Reviews that say "the price matched the quote" and "they didn't scratch a thing" answer both fears better than your website can.</p>
<p>Then there are the people who hire you again and again: real estate agents, property managers and people who handle estates. One good review from an agent tells every other agent you're safe to send to a client. More on how we work with ${A("/industries/junk-removal", "junk removal companies")}.</p>

<h2>The empty-room moment, job by job</h2>
<p>The best time to ask is the moment the customer sees the space they forgot they had. It doesn't last. By tomorrow, the empty garage is just the garage.</p>
<table>
<thead><tr><th>Job</th><th>When to ask</th><th>What they're feeling</th></tr></thead>
<tbody>
<tr><td>Garage or basement cleanout</td><td>When the floor is swept and they walk in. Text the before and after within the hour</td><td>They haven't seen that floor in years</td></tr>
<tr><td>Single item (couch, mattress, old fridge)</td><td>Text within the hour with a photo of the empty spot</td><td>Small job, short memory</td></tr>
<tr><td>Move-out</td><td>Same day, before they leave town</td><td>Tomorrow they're unpacking somewhere else and your name is gone</td></tr>
<tr><td>Estate cleanout</td><td>A few days later, gently, from the owner</td><td>The family is grieving. A cheerful request on the day can feel cold</td></tr>
<tr><td>Hoarding cleanout</td><td>After the final load, privately, only to the person who hired you</td><td>There is real embarrassment. Never post photos of the home without clear permission</td></tr>
<tr><td>Remodel or construction debris</td><td>After the last haul, to the contractor or homeowner</td><td>Contractors hire again and their word carries</td></tr>
<tr><td>Agent or property manager</td><td>Once per person, after a few smooth jobs</td><td>One review from them speaks to every other agent and manager</td></tr>
</tbody>
</table>
<p>One habit makes this work: a before photo when the crew arrives and an after photo from the same spot when they finish. That pair is the best thing you can put in a review request.</p>

<h2>What the crew says, and what you text afterward</h2>
<div class="callout"><p><strong>In person, at the tailgate:</strong> "That's everything. Want to take a look at the garage before we pull out? If you're happy with how it went, a Google review means a lot to a small company like ours. I'll text you the link with the before and after photos."</p></div>
<div class="callout"><p><strong>Text, an hour after a cleanout:</strong> "Hi Jordan, it's Kayla from Curbside Haulers. Here's your garage this morning and your garage now. Hope the car is back inside tonight. If you're happy with how it went, would you leave us a Google review? [link]"</p></div>
<div class="callout"><p><strong>Text to a past customer:</strong> "Hi Ms. Brooks, it's Kayla at Curbside Haulers. We cleared out your basement back in April before your move. Hope the new place is treating you well. We never asked at the time: would you leave us a quick Google review? [link] Thanks either way."</p></div>
<p>For estate cleanouts, slow down and soften it: "I hope the sale is going smoothly. Thank you for trusting us with your mother's home. When you have a moment, a Google review helps other families find us: [link]." Ask them, just later and more gently. Skipping them would mean asking only some customers.</p>
<p>Get your link from your Google Business Profile: per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>. Or use our ${A("/tools/google-review-link-generator", "Google review link generator")}. For a tap card the crew hands over, see ${A("/guides/google-review-qr-code-and-nfc-cards", "review QR codes and NFC cards")}.</p>

<h2>Jobber, Housecall Pro, Workiz: the review text that goes out with the receipt</h2>
<p>Many haulers book and bill through Jobber, Housecall Pro or Workiz, and all three can send an automatic review request after a job: see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")} and ${A("/guides/workiz-google-reviews", "Workiz Google reviews")}. If you use something else, check whether yours sends one. Either way, it's a generic text that reads the same for every customer, and in junk removal that hurts in specific ways:</p>
<ul>
<li><strong>It lands with the payment.</strong> The customer pays at the tailgate, and the receipt and the review link arrive in the same minute, while the crew is still strapping down the load.</li>
<li><strong>The customer is mid-chaos.</strong> Movers, boxes, a closing date. A text from a number they don't know gets swiped away.</li>
<li><strong>It has no detail.</strong> "Your recent service" for a job they could show you a photo of.</li>
<li><strong>Nobody can tell a person sent it.</strong> They met Kayla and two guys in gloves, not a company name.</li>
<li><strong>The tone is wrong for some jobs.</strong> A cheerful stock message after an estate or hoarding cleanout can read as careless.</li>
</ul>
<p>We go deeper in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the same garage, two ways:</p>
${textCompare({
  title: "The same garage cleanout, two ways to ask",
  stockFrom: "Sent by your job software with the receipt",
  stock: "Thanks for your business! We hope you had a great experience with Curbside Haulers. Tell us how we did: [link]",
  personalFrom: "Kayla, who quoted the job",
  personal: "Hi Jordan, it's Kayla from Curbside Haulers. Here's your garage this morning and your garage now (photos attached). Hope the car is back inside tonight! If you're happy with how it went, would you leave us a Google review? [link]",
  notes: [
    "Before and after photos of their own garage",
    "From the person they met at the quote, by first name",
    "Sent an hour later, not in the same minute as the receipt",
    "Names the job, so it can't be mistaken for spam",
    "One link, to the Google review page only",
  ],
})}
<h3>How to fix it and keep your software</h3>
<ol>
<li><strong>Let the software tell you the job is done,</strong> then send the request an hour later, apart from the receipt.</li>
<li><strong>From the person who quoted it,</strong> the name the customer remembers.</li>
<li><strong>First name and the job:</strong> "your garage", "the old hot tub".</li>
<li><strong>The before and after</strong> of their own space.</li>
<li><strong>Tone to fit the job:</strong> bright for a garage, quiet and later for an estate.</li>
<li><strong>One reminder,</strong> only to people who didn't open the link.</li>
<li><strong>Everyone asked, Google only,</strong> including the customer who haggled. Every link goes to your Google review page.</li>
</ol>

<h2>Your old invoices are a review list</h2>
<p>Because almost every junk removal customer is a one-time customer, your job history is mostly people you'll never see again, and almost none of them were asked. Pull the last 12 to 24 months, newest first, with the job and the month. Agents and property managers go on their own short list: one personal text each. Send in the slow weeks, about 15 a day, and answer replies yourself. The method: ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, and its list had the same problem as most junk removal invoices: fewer than 100 past customers who were happy with the work and had never been asked. One personal text each, with a photo, changed that.")}

<h2>Price fights, scuffed walls and missing items: replying to junk removal reviews</h2>
<p>Haulers get a few kinds of bad reviews again and again. Reply to each, briefly, within a day or two. Your reply is really for the next customer, who is wondering what happens when something goes wrong.</p>
<ul>
<li><strong>"It cost more than the online estimate."</strong> Explain that you price by how much of the truck the load fills, and that the crew gave the final price before loading. Don't call them wrong.</li>
<li><strong>"They scuffed the wall."</strong> Own it and say how you'll fix it. That reply sells careful crews better than any promise.</li>
<li><strong>"They took something I wanted to keep."</strong> Apologize, and say how you'll walk through the job with customers from now on.</li>
<li><strong>"Where does my stuff end up?"</strong> Answer plainly, and only say what's true about where loads go.</li>
</ul>
<div class="callout"><p><strong>Example reply:</strong> "Tom, I'm sorry about the mark on the hallway wall. That's on us. I'd like to send someone to patch and paint it this week at no cost, so please call me directly. Kayla, owner."</p></div>
<p>More in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>The lines a junk hauler can't cross</h2>
<p>From ${POLICY()}, in junk removal terms:</p>
<ul>
<li><strong>No "$20 off for a review" on flyers, magnets or invoices.</strong> Google bans incentives such as payment, discounts and free goods or services. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Don't skip the customer who argued about the price.</strong> The policy says not to selectively solicit positive reviews. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from crew, family or you.</strong> Current or former employment and family relationships are listed as conflicts of interest.</li>
<li><strong>No phone handed over at the tailgate.</strong> The policy says not to require or pressure people to review while on the premises.</li>
<li><strong>No crew quotas, and no asking customers to name a crew member.</strong> Both are on Google's list of what not to ask staff to do.</li>
</ul>

<h2>Where we fit for junk removal companies</h2>
<p>We can run all of this for you. We send a Google review request by text after every job, run a one-time campaign to your past customers, send one reminder to people who didn't open it, and write your review replies. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for the crew.</p>
<p>Jobber is an official integration (${A("/integrations/jobber", "Jobber")}), Housecall Pro connects on ${A("/integrations/housecall-pro", "its plan that allows integrations")}, and Workiz and other software connect through Zapier or Make. If none of that fits, we import your customer list. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days (${A("/results/presidential-roofing", "read the case")}). It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")} and our ${A("/guides/junk-removal-software-reviews", "junk removal software reviews")}.</p>
`,
    faq: [
      ["How do junk removal companies get more Google reviews?", "Ask while the customer is standing in the empty space, then text a before and after photo within the hour from the person who quoted the job. Since most customers hire once, also ask everyone on your old invoices one time."],
      ["When should a junk removal crew ask for a review?", "At the tailgate, once the space is empty and swept, before the truck leaves. The text with photos follows within the hour, not in the same minute as the receipt."],
      ["Should I ask for a review after an estate cleanout?", "Yes, but wait a few days and keep it gentle, ideally from the owner. Ask them the same as everyone else, just later, and never post photos of the home without permission."],
      ["Can I put a discount for a Google review on my flyers or invoices?", "No. Google bans discounts and free services in exchange for reviews, good or bad. Ask everyone the same way and offer nothing."],
      ["Why do so few customers click my Jobber or Workiz review text?", "It usually arrives with the receipt, from a number they don't know, with no detail about the job, in the middle of a move. A personal text with their own before and after photo, sent an hour later, is much harder to ignore."],
      ["How should I reply when a customer says the price was higher than the estimate?", "Calmly explain that you price by how much of the truck the load fills and that the crew confirmed the price before loading. Write for the next customer reading, not to win the argument."],
    ],
  },

  // ---------------------------------------------------------------- 4. WINDOW CLEANING
  {
    slug: "how-to-get-more-google-reviews-for-window-cleaning",
    path: "/guides/how-to-get-more-google-reviews-for-window-cleaning",
    title: "How to Get More Google Reviews for Window Cleaning Companies",
    description: "How to get more Google reviews for window cleaning: when to ask so they see the glass, scripts, a better review text, and what Google won't allow.",
    h1: "How to get more Google reviews for a window cleaning business",
    lede: "To get more Google reviews for window cleaning, ask when the customer can see the result: at the walk-through with light on the glass, or by text that evening or the next morning with a photo. Ask recurring clients once a year, not after every cleaning. Use the winter slow season to ask last year's customers.",
    eyebrow: "Window cleaning reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a Google review request after every window job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> clean glass is a result people see in the light, so ask when they can see it. Do a quick walk-through if they're home. If not, text them that evening or the next morning with a photo, so they know where to look. Ask recurring clients once a year, at the spring cleaning, not after every visit. Swap the stock text from your job software for a personal one from the person who did the work, and send one reminder only to people who didn't open it. Then use the slow winter months to ask last year's customers.</p></div>

<h2>How homeowners pick a window cleaner</h2>
<p>Hiring a window cleaner means letting a crew into your home, onto ladders near your flower beds, and around your screens. So before they call, people read reviews for three things: did the crew show up on time, were they careful, and did the glass come out streak-free? Reviews that mention screens, tracks and hard water spots tell them you sweat the details.</p>
<p>${FIXR_WINDOW()} puts window cleaning at $190 to $460, about $310 on average. That's enough money that people compare a few companies, and few enough jobs a year that they won't remember who did it last time unless you give them a reason.</p>
<p>Your customers are a mix: homeowners once or twice a year, storefronts on a monthly route, and one-time move-ins and post-construction jobs. And the result often shows up after you leave: the customer was at work, comes home after dark, and only sees the glass when the morning sun hits it. More on how we work with ${A("/industries/window-cleaning", "window cleaning companies")}.</p>

<h2>Timing the ask to the light</h2>
<p>In window cleaning, the right time to ask is when the customer actually sees clean glass. That's not always when the job ends.</p>
<table>
<thead><tr><th>Job</th><th>When to ask</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Inside and out, customer home</td><td>At the walk-through, standing at the biggest window</td><td>They see it with you, and you can fix a missed spot on the spot</td></tr>
<tr><td>Exterior only, customer away</td><td>Text that evening with a photo from the yard</td><td>They'll check when they pull into the driveway</td></tr>
<tr><td>Hard water or stain removal</td><td>Same day, with a close-up before and after</td><td>Spots they gave up on years ago are gone. That's worth writing about</td></tr>
<tr><td>Post-construction cleanup</td><td>After the final walk-through with the builder or owner</td><td>Paint, stickers and mortar off brand-new glass is a dramatic before and after</td></tr>
<tr><td>Twice-a-year or quarterly client</td><td>Once a year, after the spring cleaning</td><td>After a winter of grime, the spring cleaning is the one they notice most</td></tr>
<tr><td>Storefront route</td><td>Once, in person, to the owner or manager</td><td>Business owners know what a review is worth to a small company</td></tr>
<tr><td>Move-in cleaning</td><td>A day or two after, once they're settling in</td><td>Move-in day is chaos. The next morning they'll notice the light</td></tr>
</tbody>
</table>

<h2>Three ways to ask, written for window cleaners</h2>
<div class="callout"><p><strong>In person, at the walk-through:</strong> "Take a look at the back slider, that's where the hard water was worst. Anything we missed, I'll fix now. And if you're happy, a Google review really helps us. I'll text you the link tonight with a before photo."</p></div>
<div class="callout"><p><strong>Text, the evening of an exterior job:</strong> "Hi Megan, it's Sam from Brightline Windows. We finished the outside today, and the spots on the patio door finally came off (photo attached). Take a look when the sun's on it tomorrow. If you're happy with it, would you leave us a Google review? [link]"</p></div>
<div class="callout"><p><strong>Text to last year's customer:</strong> "Hi Mr. Tran, it's Sam at Brightline Windows. We did your windows and screens last spring, the big two-story in back. We never asked at the time: would you leave us a short Google review? [link] Thanks either way, and talk soon."</p></div>
<p>Get your link from your Google Business Profile: per ${LINK()}, choose <em>Read reviews</em>, then <em>Get more reviews</em>. Or use our ${A("/tools/google-review-link-generator", "Google review link generator")}. When no one's home, a card left on the counter works: see ${A("/guides/google-review-qr-code-and-nfc-cards", "review QR codes and NFC cards")}.</p>

<h2>Jobber, Housecall Pro and the review text nobody reads</h2>
<p>Lots of window cleaners schedule and bill with Jobber or Housecall Pro, and both can send an automatic review request after a job: see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")} and ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")}. Others use tools like QuoteIQ or ServiceM8; if yours sends one, the same problems apply. It's a generic text, the same for every customer, and window cleaning makes it worse:</p>
<ul>
<li><strong>It arrives before they've seen the glass.</strong> The job closes at 2 pm, the text goes out at 2 pm, and the customer is at work. By evening, it's buried.</li>
<li><strong>It comes with the invoice.</strong> They open it to pay, not to write.</li>
<li><strong>Recurring clients get the same text every time.</strong> Quarterly clients learn to ignore it, and storefronts on a monthly route ignore it faster.</li>
<li><strong>It has no detail.</strong> "Your recent service" for 34 windows, three screens and a slider they've been fighting for years.</li>
<li><strong>Nobody can tell a person sent it.</strong> An unknown number, a company name, no face.</li>
</ul>
<p>More in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's one job, asked both ways:</p>
${textCompare({
  title: "The same exterior window job, two ways to ask",
  stock: "Hi! Your appointment with Brightline Windows is complete. We appreciate your business. Please rate your experience: [link]",
  personalFrom: "Sam, who cleaned the windows",
  personal: "Hi Rachel, it's Sam from Brightline Windows. All 22 windows are done, and the tall ones over the stairs finally let the light in again (before and after attached). Take a look when the sun comes up tomorrow. If you're happy with it, would you leave us a Google review? [link]",
  notes: [
    "Sent in the evening, when they're home to look",
    "From the person who did the work, by first name",
    "Points to the window they cared about most",
    "A before and after photo, since they weren't there to see it",
    "One link, to the Google review page only",
  ],
})}
<h3>Keep the trigger, change the text</h3>
<ol>
<li><strong>Delay it:</strong> let the software mark the job done, but send in the early evening or next morning.</li>
<li><strong>From a person:</strong> the cleaner or the owner, by first name.</li>
<li><strong>One detail:</strong> the slider, the skylight, the screens.</li>
<li><strong>A photo:</strong> before and after of their own glass.</li>
<li><strong>Once a year for recurring clients:</strong> turn off any review text that fires on every cleaning.</li>
<li><strong>One reminder,</strong> only to people who didn't open the link.</li>
<li><strong>Everyone asked, Google only:</strong> same rule for every customer, and every link goes to your Google review page.</li>
</ol>

<h2>Winter is review season for window cleaners</h2>
<p>Spring and fall are your busy weeks. Winter is quiet, and that's the time to ask everyone you cleaned for this year and last. Pull the list with the job and the month. "We did your windows and screens in April" is what makes it personal. Send about 15 a day and answer replies yourself. Those reviews are on your profile before the spring rush, when homeowners start searching again. The method: ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}. We run it for clients as ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA. Like many window cleaners, it had a list of past customers who liked the work and had never been asked, fewer than 100 of them. This is what one personal text to each did.")}

<h2>Streaks, bent screens and trampled flower beds: answering the bad ones</h2>
<p>Window cleaning complaints are usually small and visible. Reply within a day or two, and offer to come back. A reply that says "we'll fix it" is the best ad you can write.</p>
<ul>
<li><strong>"There were streaks."</strong> Thank them, explain that low sun can show marks you can't see at midday, and offer a free return to touch it up.</li>
<li><strong>"They bent a screen."</strong> Own it and replace it.</li>
<li><strong>"Ladders crushed my plants."</strong> Apologize and say what the crew does differently now.</li>
<li><strong>"They never showed up."</strong> Say what happened (weather often moves window jobs) and how you'll keep people informed next time.</li>
</ul>
<div class="callout"><p><strong>Example reply:</strong> "Linda, thanks for telling us. You're right that the dining room windows had streaks in the afternoon light. Sam will come back this week to redo them at no charge. Just reply to our text with a day that works. Pat, owner."</p></div>
<p>See ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Staying inside Google's rules</h2>
<p>All of these come from ${POLICY()}:</p>
<ul>
<li><strong>No free screen cleaning, no discount, no gift card for a review.</strong> Google bans incentives such as payment, discounts and free goods or services. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Ask everyone, not just the jobs that sparkled.</strong> The policy says not to selectively solicit positive reviews. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from your crew, family or you.</strong> Employment and family relationships are named as conflicts of interest.</li>
<li><strong>No waiting at the door for them to write it.</strong> The policy says not to require or pressure people to review while on the premises.</li>
<li><strong>No review quotas for cleaners.</strong> Asking staff to get a certain number of reviews is on Google's list of what not to do.</li>
</ul>

<h2>Where we fit for window cleaning companies</h2>
<p>If you'd rather spend winter on the books than on texting, we do it for you. We send a Google review request by text after every job, run a one-time campaign to your past customers, send one reminder to people who didn't open it, and write your review replies. Every request goes to your Google review page only. Every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards.</p>
<p>We have an official ${A("/integrations/jobber", "Jobber integration")}, connect to Housecall Pro on ${A("/integrations/housecall-pro", "its plan that allows integrations")}, and reach other software through Zapier or Make. If yours doesn't connect, we import your customer list. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days (${A("/results/presidential-roofing", "see the case")}). It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")} and our ${A("/guides/window-cleaning-software-reviews", "window cleaning software reviews")}.</p>
`,
    faq: [
      ["How do window cleaning companies get more Google reviews?", "Ask when the customer can see clean glass: at the walk-through, or by text that evening or the next morning with a before and after photo. Ask recurring clients once a year, and use the winter slow season to ask last year's customers."],
      ["When should a window cleaner ask for a review?", "When the customer sees the result, which is often not when the job ends. If they weren't home, text in the evening or the next morning so they can look at the glass in daylight."],
      ["Should I ask recurring window cleaning clients for a review every time?", "No. The same text every visit becomes noise. Ask each recurring client once a year, after the spring cleaning, by the same rule for everyone."],
      ["Can I offer free screen cleaning for a Google review?", "No. Google bans discounts and free services in exchange for reviews, good or bad. Ask everyone the same way and offer nothing."],
      ["What if the customer wasn't home during the window cleaning?", "Send the request that evening or the next morning with a before and after photo, and point to the window they cared about most. That way they know exactly what to look at."],
      ["How do I respond to a Google review complaining about streaks?", "Thank them, admit what you can see, and offer a free return to touch it up. Future customers read that reply as proof you stand behind the work."],
    ],
  },
];
