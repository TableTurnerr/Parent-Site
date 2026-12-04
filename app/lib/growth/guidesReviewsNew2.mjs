// "How to get more Google reviews for <trade>", new family 2 (written 2026-12-04, owner request of 2026-12-04: "How to get
// more reviews for HVAC, plumbers, tree service, all these businesses. Customize all the content... a lot of people have
// their CRM or invoicing system which already sends the text message, but it's a generic text... Redirect to the Cooling
// Comfort case study, show that picture and our strategy").
// Target searches and intent:
// 1. how-to-get-more-google-reviews-for-lawn-care: "how to get more google reviews for lawn care", "lawn care google
//    reviews", "how often to ask lawn customers for reviews". Intent: a lawn owner with weekly recurring clients who rarely
//    meets them wants to know when to ask, what to say, and why the software's review text isn't working.
// 2. how-to-get-more-google-reviews-for-carpet-cleaning: "how to get more google reviews for carpet cleaning", "carpet
//    cleaning reviews", "how to ask for reviews carpet cleaning". Intent: one-time and annual customers who are home during
//    the job; when to ask (walkthrough vs dry carpet), scripts, the stock text problem, complaints about stains coming back.
// 3. how-to-get-more-google-reviews-for-water-damage-restoration: "how to get more google reviews for water damage
//    restoration", "restoration company google reviews". Intent: a restoration owner whose customers are stressed, whose
//    invoices go to insurers, and who wants to ask kindly and at the right time.
// 4. how-to-get-more-google-reviews-for-solar-installers: "how to get more google reviews for solar installers", "when to
//    ask solar customers for reviews", "solar reviews after PTO". Intent: an installer with a long sales cycle who wants to
//    know which milestone to ask at and how to answer savings and PTO complaints.
//
// Sources read 2026-12-04:
// - Google's prohibited and restricted content policy (support.google.com/contributionpolicy/answer/7400114): merchants may
//   not "offer incentives, such as payment, discounts, free goods and/or services"; may not "selectively solicit positive
//   reviews from customers"; should not "require or pressure users to leave ratings or write reviews while on the
//   premises"; "merchants requesting that staff solicit a certain number of reviews" is an example of what's not allowed;
//   conflict of interest includes current or former employment and familial relationships.
// - Google's "Create a Google link or QR code to request reviews" (support.google.com/business/answer/16816815): Business
//   Profile > Read Reviews > Get more reviews; copy the link or save the QR code; "reviews QR codes can only be generated on
//   a computer browser, not on mobile devices".
// - Web searches 2026-12-04 for owner questions in each trade (vendor blogs on lawn care, carpet cleaning and solar review
//   timing; restoration review pages on Trustpilot/ConsumerAffairs showing common complaints: insurer-assigned jobs, slow
//   rebuilds, billing disputes; solar reviews describing silence between install and permission to operate). Used only to
//   choose angles and objections, no numbers taken from them.
// - Software names checked 2026-12-04: LMN (golmn.com now redirects to granum.com/lmn), Service Autopilot (landscaping
//   software, serviceautopilot.com), Albi (restoration job management/CRM, albiware.com), DASH (restoration job management,
//   now listed under Cotality), Encircle (field documentation for restoration), Enerflo (solar sales platform with CRM).
//   A review-request feature is only stated for Jobber, Housecall Pro and Workiz (our own guides); for every other product
//   the copy says "if yours sends one". No product's real default wording is quoted.
// Left out (could not verify): any share of customers who review when asked, any trade cost figures, PTO timelines, any
// statistic about how many buyers read reviews.
// TableTurnerr facts from OWNER-FACTS.md only; price only via {{PRICE:reviews}}.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

const DATE = "2026-12-04";
const ext = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const POLICY = (t = "Google's review content policy") => ext("https://support.google.com/contributionpolicy/answer/7400114", t);
const LINK = (t = "Google's help page on review links and QR codes") => ext("https://support.google.com/business/answer/16816815", t);

export const guidesReviewsNew2 = [
  // ---------------------------------------------------------------- 1. LAWN CARE
  {
    slug: "how-to-get-more-google-reviews-for-lawn-care",
    path: "/guides/how-to-get-more-google-reviews-for-lawn-care",
    title: "How to Get More Google Reviews for Lawn Care Companies",
    description: "How to get more Google reviews for lawn care: when to ask weekly mowing clients, scripts for crews, fixing your software's stock text, and Google's rules.",
    h1: "How to get more Google reviews for a lawn care company",
    lede: "To get more Google reviews for lawn care, ask each client once a season, right after a visit they can see from the street, like the first sharp mow of spring or a finished cleanup. Send a personal text from the owner or crew lead with a photo of their yard and your direct Google review link. Then ask last season's clients once, in late winter, before the phones get busy.",
    eyebrow: "Lawn care reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every lawn client asked, without the nagging?",
    content: `
<div class="callout"><p><strong>Short version:</strong> lawn clients see your trailer every week but rarely see your crew, so most asks happen by text, and they have to be rare. Ask each client once a season, after a visit where the change is obvious: the first clean mow of spring, a finished cleanup, new grass after overseeding. Send it from a real person, with their first name and a photo of their own lawn. If your software already sends a review text, keep it as the trigger but change the words and how often it goes out. Ask last season's clients in late winter.</p></div>

<p>Lawn care is a different review problem from most home services. A plumber meets a customer once. Your crew visits the same yard every week from spring to fall, mostly while the client is at work. They know your truck. They might not know a single name on your crew.</p>
<p>So a review from a long-time weekly client is worth a lot, because it answers the question every lawn buyer has: will they keep showing up? And "ask after every job" works badly, because in lawn care the job never ends. There's just next week. (If you also do design and install work, see our ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "guide for landscapers")}.)</p>

<h2>Why one weekly client's review beats ten one-liners</h2>
<p>People shopping for lawn service are picking a company to trust with their yard, their gate and sometimes their dog for a whole season. So they read reviews for reliability. Did the crew come on the same day? Did they skip a week after rain without a word? Did the bill match the quote?</p>
<p>A client who writes "same crew every Tuesday for three years, and they text when rain pushes them back" answers all of that in one line. Five "great job!" reviews from one-time cleanups don't.</p>
<p>Reviews also need to keep arriving. A lawn company whose newest review is from last May looks half closed in March, just when homeowners start comparing. Asking a few clients every week, instead of everyone on one day, keeps your profile fresh.</p>

<h2>Which lawn visits to ask after, and which to skip</h2>
<p>The rule is simple: ask each client once per season, after a visit where the result is easy to see from the driveway.</p>
<table>
<thead><tr><th>Service</th><th>When to ask</th><th>Why that visit</th></tr></thead>
<tbody>
<tr><td>Weekly mowing, new client</td><td>After the third or fourth mow, once you've come on the same day every week</td><td>One mow proves nothing. A few on schedule prove the thing they were worried about</td></tr>
<tr><td>Weekly mowing, returning client</td><td>After the first full mow of spring</td><td>The yard goes from shaggy to sharp in one visit, and they've missed that look all winter</td></tr>
<tr><td>Spring or fall cleanup</td><td>Same day, with a photo of the finished beds and edges</td><td>A one-time change anyone can see. Leaves and branches gone is easy to praise</td></tr>
<tr><td>Aeration and overseeding</td><td>Once the new grass is visibly up, not on aeration day</td><td>Aeration day leaves plugs all over the lawn. Green fill-in later is what they paid for</td></tr>
<tr><td>Fertilizer and weed control program</td><td>After a round where the weeds are clearly gone, usually mid-season</td><td>The first application rarely shows. Ask when the dandelions stop coming back</td></tr>
<tr><td>HOA or commercial property</td><td>Once a year, to the board member or property manager who hired you</td><td>Other managers read their reviews. Don't ask every resident</td></tr>
</tbody>
</table>
<p>If a visit went wrong (a missed week, a broken sprinkler head), fix it first, then ask that client the same way as everyone else. Leaving them out for good is the selective asking Google forbids.</p>

<h2>Words for your crew lead and your texts</h2>
<p>Most lawn reviews come from a text, but your crew lead still matters on the days a client happens to be home. Three versions you can adapt:</p>
<div class="callout"><p><strong>In person, when the client comes out to the yard:</strong> "Morning! We cleaned up the edges along the walk, and we'll be back next Thursday like always. If you've been happy with us this year, a Google review would really help us. This card opens the page if you tap it with your phone. No rush at all."</p></div>
<div class="callout"><p><strong>Text, after the first spring mow:</strong> "Hi Janet, it's Marcus, crew lead at Greenway Lawn Co. First cut of the season is done, here's how the front looks [photo]. You've been with us since last April and we've never asked: would you leave us an honest Google review? [link] If anything isn't right with the yard, just reply here."</p></div>
<div class="callout"><p><strong>Text, to last season's client in late winter:</strong> "Hi Dale, it's Ana at Greenway Lawn Co. We mowed your place on Birch Street every week last season and never asked for a review. Before spring gets busy, would you share how it went on Google? [link] Thanks either way, and we'd be glad to have you back."</p></div>
<p>Each one carries a person's name, a street or a date, and a photo of their own yard. That's how a client knows a human sent it. More in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Your software already sends a review text. So why so few reviews?</h2>
<p>Most lawn companies run on ${A("/guides/jobber-google-reviews", "Jobber")}, LMN, Service Autopilot or similar (compared in ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")}). Jobber can send an automatic review request when work is done. If LMN, Service Autopilot or whatever you use sends one too, it may be switched on already while your review count barely moves.</p>
<p>The problem is usually the text. A stock request reads the same for every client, and in lawn care it misses in specific ways:</p>
<ul>
<li><strong>Weekly clients learn to ignore it.</strong> If the request is tied to each visit or each invoice, a weekly client can get the same message again and again. By the third time it's background noise.</li>
<li><strong>It rides along with the bill.</strong> A request attached to an invoice asks for a favor at the exact moment they're paying you.</li>
<li><strong>Nothing in it is about their yard.</strong> No street, no service, no photo. It could be from any company in town.</li>
<li><strong>It comes from a number they don't know,</strong> signed by the company, not a person. Nobody can tell a human sent it.</li>
</ul>
<p>We dig into the general problem in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the lawn version side by side:</p>
${textCompare({
  title: "A weekly mowing client: stock text vs personal text",
  stockFrom: "Sent automatically after a visit",
  stock: "Thanks for choosing us! We'd love your feedback. Please take a moment to rate your service: [link]",
  personalFrom: "From Marcus, crew lead",
  personal: "Hi Janet, it's Marcus from Greenway. First spring cut is done and the front edges look sharp (photo above). You've been with us a year and we've never asked: would you leave us an honest Google review? [link]",
  notes: [
    "A person's name instead of a company signature",
    "Her first name and a visit she can see from the driveway",
    "A photo of her own lawn, not a logo",
    "Sent once this season, not after every mow",
    "The link opens the Google review page directly",
  ],
})}

<h3>Keep the software, change the message</h3>
<p>You don't need to rip anything out. Let the software do what it's good at, knowing which visit just closed, and fix the rest:</p>
<ul>
<li><strong>From a person.</strong> Sign it from the owner or the crew lead the client knows by sight.</li>
<li><strong>First name and the service.</strong> "First spring cut", "fall cleanup", "the overseeding on your back lawn".</li>
<li><strong>A photo.</strong> Their finished yard, or a quick shot of you and the crew by the trailer.</li>
<li><strong>Once a season.</strong> Turn off per-visit requests and use a tag or field so each client is asked once, after the visit from the table above.</li>
<li><strong>One reminder, only to people who didn't open it.</strong> A few days later, one polite nudge. Nobody gets a third text.</li>
<li><strong>Everyone, the same way.</strong> Every active client gets the same request at the same point in the season.</li>
<li><strong>Straight to Google.</strong> Your direct Google review link, not a survey first. Make one with the ${A("/tools/google-review-link-generator", "Google review link generator")}.</li>
</ul>

<h2>Your off-season list is the fastest win</h2>
<p>Lawn care has something most trades don't: a quiet stretch of the year with a full client list, most of whom were never asked. Late winter is the time. Crews are idle, you can answer every reply yourself, and the reviews land just as homeowners start looking for spring service.</p>
<p>Pull the list newest first, with each street and main service, and text about 15 to 20 a day. Clients who didn't renew go on the list too. Some will tell you why they left, which is worth knowing before spring. The full walkthrough is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, and the done-for-you version is ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, not a lawn company, but its list looked a lot like a lawn company's in February: fewer than 100 past customers who had never been asked. One personal text each, with a photo and their first name, did the work.")}
<p>For lawn care, the photo can be you and your crew next to the trailer, with "Hey" and the client's first name on it.</p>

<h2>The complaints lawn companies get, and how to answer them</h2>
<p>Lawn reviews go bad over a short list: a week skipped after rain with no message, a scalped lawn, clippings in the pool, a broken sprinkler head, a gate left open, or a charge for a visit the client says never happened. Reply calmly, in public, within a day or two:</p>
<ul>
<li>Thank them and name the problem in plain words: "Sorry the gate was left open on your last visit."</li>
<li>Say what changed, if something did: "Our crew now checks every gate before the trailer leaves."</li>
<li>Take the rest offline with a name and a number. Never post their address, their bill or their visit history.</li>
<li>Don't argue about the weather. Readers care how you handle a missed week, not whose fault the rain was.</li>
</ul>
<p>If a pet got out, apologize first and explain later. More wording is in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and the ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Google's rules, applied to a lawn business</h2>
<p>${POLICY()} is short. For a lawn company, it rules out:</p>
<ul>
<li><strong>Freebies for reviews.</strong> No free mow, no discount on aeration, no gift card. The policy names "payment, discounts, free goods and/or services". More in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Asking only the happy ones.</strong> Businesses may not "selectively solicit positive reviews", so don't only ask the clients who complimented the crew. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Reviews from your crew, family or friends.</strong> Google treats current or former employment and family ties as a conflict of interest.</li>
<li><strong>Quotas and pressure.</strong> Don't give crews a number of reviews to bring in, and don't wait at the door while a client writes one.</li>
</ul>
<p>To make your link, ${LINK()} says to open your Business Profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code for door hangers can only be made from a computer browser, not a phone. Or skip printing: see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Where we fit for lawn care companies</h2>
<p>If you'd rather not run this yourself, we do it for you. We send each client a personal Google review request by text after a visit they'll remember, once a season, not after every mow, run a one-time campaign to your past clients, send one reminder to anyone who hasn't clicked, and write replies to your reviews. Every request goes to your Google review page only, every client is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their crews.</p>
<p>We connect to Jobber through our ${A("/integrations/jobber", "official Jobber integration")}, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to other software through Zapier or Make. No software, or software that won't connect? We import your client list. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")}, our ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")}, and the rest of what we do for ${A("/industries/lawn-care", "lawn care companies")} and ${A("/marketing/landscaping", "landscaping marketing")}.</p>
`,
    faq: [
      ["How do lawn care companies get more Google reviews?", "Ask each client once a season, after a visit they can see, like the first spring mow or a finished cleanup. Send a personal text with their first name, a photo of their yard and your direct Google review link, and ask last season's clients in late winter."],
      ["How often should I ask a weekly mowing client for a review?", "Once a season is plenty. Asking after every visit trains clients to ignore the message. Add one reminder only if they didn't open the first text."],
      ["My lawn software already sends review requests. Why don't they work?", "A stock request reads the same for every client, comes from a number they don't know and says nothing about their yard. Keep the software as the trigger, but send it from a person, with their name, the service and a photo, once a season."],
      ["Can I give a free mow in exchange for a Google review?", "No. Google's policy bans payment, discounts and free services in exchange for reviews, whether the review is good or bad. Ask every client the same way and offer nothing."],
      ["When is the best time to ask past lawn clients for reviews?", "Late winter, before the season starts. Crews are free, you can answer replies yourself, and the new reviews show up when homeowners begin shopping for spring service."],
      ["Can my crew members or family leave reviews for us?", "No. Google treats current or former employment and family ties as a conflict of interest. Reviews have to come from real clients."],
    ],
  },

  // ---------------------------------------------------------------- 2. CARPET CLEANING
  {
    slug: "how-to-get-more-google-reviews-for-carpet-cleaning",
    path: "/guides/how-to-get-more-google-reviews-for-carpet-cleaning",
    title: "How to Get More Google Reviews for Carpet Cleaning",
    description: "How to get more Google reviews for carpet cleaning: when to ask after stains, pet odor and move-outs, texts that beat the stock request, and Google's rules.",
    h1: "How to get more Google reviews for carpet cleaning",
    lede: "To get more Google reviews for carpet cleaning, mention it at the final walkthrough, when the customer sees the stain is gone, then text your direct Google review link the next morning, once the carpet is dry and the furniture is back. Send it from the tech by name, with a before-and-after photo. Ask annual customers once a year, and ask last year's customers now.",
    eyebrow: "Carpet cleaning reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every carpet customer asked at the right moment?",
    content: `
<div class="callout"><p><strong>Short version:</strong> carpet cleaning has two review moments. The first is the walkthrough, when the customer looks at the spot that was there an hour ago. The second is the next morning, when the carpet is dry, soft and smells clean. Mention the review at the first, send the link at the second. Sign the text with the tech's name, include a before-and-after photo of their own carpet, and keep coupons out of the same message. If Housecall Pro, Jobber or Workiz already sends a stock request, keep it as the trigger and change the words and the timing.</p></div>

<p>Most carpet cleaning customers book you once, or once a year. They're home for the job, they watch the wand go over the stain they were embarrassed about, and they're usually pleased at the end. Then they go back to their week, and by the time a generic "how did we do?" arrives, the moment is gone.</p>
<p>Few trades show a result as clearly as yours. The customer saw the wine stain or the gray traffic lane by the couch disappear. Ask while that picture is still in their head.</p>

<h2>What people check in carpet cleaning reviews</h2>
<p>Carpet cleaning buyers come in nervous about a few specific things, and they read reviews looking for those words:</p>
<ul>
<li><strong>The price at the door.</strong> Did the quote on the phone match the bill, or did the "special" grow once the tech was inside?</li>
<li><strong>Whether the stain came back.</strong> Spots that reappear after drying are a common worry. Reviews that say "still gone a month later" carry weight.</li>
<li><strong>Drying time and smell.</strong> Was the carpet wet for days? Did the house smell musty after?</li>
<li><strong>The tech in their home.</strong> On time, polite, careful with furniture, shoes off.</li>
</ul>
<p>A review that names one of those, in a customer's own words, answers a question for the next buyer. So invite detail ("tell people how it went"), not just stars.</p>

<h2>Two moments to ask: the walkthrough and the dry carpet</h2>
<p>Ask on every job. What changes by job type is when the text goes out.</p>
<table>
<thead><tr><th>Job</th><th>Mention it</th><th>Send the link</th></tr></thead>
<tbody>
<tr><td>Whole-home carpet cleaning</td><td>At the walkthrough, standing on the cleanest room</td><td>Next morning, once it's dry and furniture is back</td></tr>
<tr><td>Pet urine and odor treatment</td><td>At the walkthrough, but don't promise the smell is gone yet</td><td>A day or two later, after they've lived with it and the house still smells clean</td></tr>
<tr><td>Single stain (wine, coffee, makeup)</td><td>Right when they see it's gone</td><td>That evening, with the before-and-after photo</td></tr>
<tr><td>Move-out cleaning</td><td>To whoever paid: tenant, landlord or agent</td><td>Once the deposit walkthrough or listing photos are done</td></tr>
<tr><td>Upholstery or sofa</td><td>When they sit on it dry for the first time, if you're still there</td><td>Next morning</td></tr>
<tr><td>Area rug (picked up and returned)</td><td>When you lay it back down</td><td>Same day, with a photo of the rug in place</td></tr>
<tr><td>Office or property manager account</td><td>Once a year, to the person who books you</td><td>After a job that went smoothly</td></tr>
</tbody>
</table>
<p>Annual customers deserve a note. Ask them once, not every year. If they reviewed you last spring, don't send the same request this spring. And keep the review request separate from your "time for your yearly cleaning" reminder, so one doesn't read as a condition of the other.</p>

<h2>Words your techs can use</h2>
<p>Your tech is the only person from your company the customer has met. Give them a line that doesn't sound like a sales pitch:</p>
<div class="callout"><p><strong>In person, at the walkthrough:</strong> "Here's where the dog spot was by the slider. Give it till tonight to dry fully. If it all looks good tomorrow, I'll send you a link to our Google page. A review with a line about the spot really helps the next person with a pet. Here's a card too, just tap it with your phone."</p></div>
<div class="callout"><p><strong>Text, the next morning:</strong> "Hi Megan, it's Devon from Clearwater Carpet Care. Hope the living room dried well overnight. Here's the before and after of that spot by the slider [photo]. If you're happy with it, would you leave us an honest Google review? [link] And if anything comes back up as it dries, text me and I'll come take a look."</p></div>
<div class="callout"><p><strong>Text, to last year's customer:</strong> "Hi Luis, it's Priya at Clearwater Carpet Care. We cleaned your stairs and the upstairs hallway last March. We never asked how it held up. If you have a minute, would you share it on Google? [link] Thanks, Luis."</p></div>
<p>Notice the offer to come back if a spot reappears. It's honest, it lowers the worry, and it isn't an incentive: you'd do it for anyone, review or not. For more versions, see the ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>The stock text from your job app, and why it gets skipped</h2>
<p>Most carpet cleaners book and invoice through ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")}, ${A("/guides/jobber-google-reviews", "Jobber")} or ${A("/guides/workiz-google-reviews", "Workiz")} (compared in ${A("/guides/carpet-cleaning-software-reviews", "carpet cleaning software reviews")}). All three can send an automatic review request after a job, so many owners already have one going out while reviews trickle in.</p>
<p>It's the message. A stock request reads the same for every customer, and in carpet cleaning it misses in specific ways:</p>
<ul>
<li><strong>It goes out while the carpet is still wet.</strong> If it fires when the tech closes the job, the customer hasn't seen the dry result yet, the thing they'd actually praise.</li>
<li><strong>One-time customers don't have your number saved.</strong> A text with a link from an unknown number looks like spam, and plenty of people delete those on sight.</li>
<li><strong>Nothing in it mentions the stain.</strong> "Rate your service" could be from the dentist.</li>
<li><strong>No tech name.</strong> The customer met Devon. The text is signed by a company.</li>
<li><strong>Annual customers get the identical text every year,</strong> and stop reading it.</li>
</ul>
<p>We cover the general pattern in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the carpet version:</p>
${textCompare({
  title: "A pet stain job: stock text vs personal text",
  stockFrom: "Sent by your job app when the job closes",
  stock: "Hi! Thank you for your business today. How did we do? Leave us a review here: [link]",
  personalFrom: "From Devon, the tech who cleaned it",
  personal: "Hi Megan, it's Devon from Clearwater. Hope the living room dried well overnight. Here's the before and after of that spot by the slider. If you're happy with it, would you leave us an honest Google review? [link]",
  notes: [
    "Sent the next morning, after the carpet dried, not while it was still damp",
    "Signed by the tech who was in her home",
    "Names the exact spot she was worried about",
    "A before-and-after photo of her own carpet",
    "No coupon in the same message, so nothing looks like a trade",
  ],
})}

<h3>How to fix it without switching software</h3>
<ul>
<li><strong>Who it's from:</strong> the tech by first name, or the owner if it's a small shop. Add the business name after.</li>
<li><strong>Their first name and the job:</strong> "the stairs and hallway", "the sofa", "the spot by the slider".</li>
<li><strong>A photo:</strong> the before-and-after of their own carpet beats any logo. Techs can snap both in seconds.</li>
<li><strong>Timing:</strong> delay the send until the next morning, or schedule it by job type using the table above.</li>
<li><strong>One reminder:</strong> a few days later, only to people who didn't open the link. Then stop.</li>
<li><strong>Everyone asked:</strong> every finished job, including the one where the customer grumbled about the price.</li>
<li><strong>Google only:</strong> one direct link to your Google review page. Get it from the ${A("/tools/google-review-link-generator", "Google review link generator")}.</li>
</ul>

<h2>Last year's customers: your yearly list is a review list</h2>
<p>Carpet cleaners sit on long lists of one-time and once-a-year customers who were never asked. Pull everyone from the last 12 to 24 months, newest first, with the rooms and the month, and text about 15 a day in a slow week. Mention the job. "We cleaned your stairs last March" gets read. "Thanks for being a customer" doesn't. The step-by-step is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, and the done-for-you version is ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, but it had the same list most carpet cleaners have: past customers who liked the work and were never asked. Fewer than 100 of them, one personal text each, and 30 Google reviews came in.")}
<p>For a carpet cleaner, the personal photo can be the tech who did their job, waving from the van, with "Hey" and the customer's first name. People answer a face they've already let into their home.</p>

<h2>When the spot comes back: replying to carpet cleaning complaints</h2>
<p>Carpet cleaning complaints follow a pattern: a stain that reappeared after drying, carpet that stayed damp too long, a musty smell, a price higher than the phone quote, or rust marks from furniture set back too soon. Reply in public, calmly:</p>
<ul>
<li><strong>Stain came back:</strong> don't lecture about what was under the pad. Say you'll come back and look, and do it.</li>
<li><strong>Price dispute:</strong> thank them, say you'd like to go over the invoice, and give a direct number. Don't post line items or what they "agreed to".</li>
<li><strong>Damp carpet or smell:</strong> apologize for the hassle and offer a visit. Readers want to see you show up, not explain airflow.</li>
<li><strong>Keep private details out:</strong> no addresses, no notes about their pets or their home.</li>
</ul>
<p>Wording ideas are in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and the ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What Google won't let you do</h2>
<p>From ${POLICY()}:</p>
<ul>
<li><strong>No incentives.</strong> No "10% off your next cleaning for a review", no free deodorizer, no gift card. The policy names "payment, discounts, free goods and/or services". See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only happy customers.</strong> Businesses may not "selectively solicit positive reviews". No "rate us first and we'll send 5-star customers to Google". More in ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from techs, family or friends.</strong> Employment and family ties count as conflicts of interest.</li>
<li><strong>No pressure in the home.</strong> Google says not to "pressure users to leave ratings or write reviews while on the premises". Don't hand over your tablet and wait.</li>
</ul>
<p>To get your link, ${LINK()} says to open your Business Profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code for leave-behind cards can only be made from a computer browser. Or hand over a tap card instead: see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Where we fit for carpet cleaners</h2>
<p>If you'd rather hand this off, we send a Google review request by text after every job, run a one-time campaign to your past customers, send one reminder to anyone who hasn't clicked, and write replies to your reviews. Every request goes to your Google review page only. Every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their techs.</p>
<p>We work with Jobber through our ${A("/integrations/jobber", "official integration")}, with ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and with Workiz and other software through Zapier or Make. No software? We import your customer list. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")}, and if you're choosing tools, ${A("/guides/carpet-cleaning-software-reviews", "carpet cleaning software reviews")}.</p>
`,
    faq: [
      ["How do carpet cleaners get more Google reviews?", "Mention it at the final walkthrough, when the customer sees the stain is gone, then text your direct Google review link the next morning once the carpet is dry. Sign it with the tech's name and include a before-and-after photo of their carpet."],
      ["Should I send the review request before the carpet is dry?", "Usually not. The customer hasn't seen the finished result yet. Send it the next morning, or a day or two later for pet odor treatments."],
      ["Housecall Pro already sends a review request. Why so few reviews?", "A stock request reads the same for every customer, often arrives while the carpet is still wet, and comes from a number one-time customers don't recognize. Keep it as the trigger, but add the tech's name, the job and a photo, and send it later."],
      ["Can I give a discount on the next cleaning for a review?", "No. Google bans discounts, free services and gifts in exchange for reviews. You can still offer to come back and check a spot that reappears, as long as you do that for every customer, review or not."],
      ["How often should I ask annual customers for a review?", "Once. If they already reviewed you, don't ask again next year. Keep the review request separate from your yearly booking reminder."],
      ["Can my techs ask customers for reviews in the home?", "They can mention it and hand over a card. They shouldn't hand over a tablet and wait, since Google says not to pressure people to review while on the premises."],
    ],
  },

  // ---------------------------------------------------------------- 3. WATER DAMAGE RESTORATION
  {
    slug: "how-to-get-more-google-reviews-for-water-damage-restoration",
    path: "/guides/how-to-get-more-google-reviews-for-water-damage-restoration",
    title: "How to Get More Google Reviews for Water Damage Restoration",
    description: "How to get more Google reviews for water damage restoration: when to ask once the home is dry, kind scripts, insurance timing and Google's rules.",
    h1: "How to get more Google reviews for a water damage restoration company",
    lede: "To get more Google reviews for water damage restoration, ask once, after the home is dry and your part of the work is done, never during the emergency. Send a personal text from the project manager the homeowner dealt with, mention their home and the work, and include your direct Google review link. Don't tie the request to the insurance payment, which can arrive weeks later.",
    eyebrow: "Restoration reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every restoration client asked, kindly and on time?",
    content: `
<div class="callout"><p><strong>Short version:</strong> your customers meet you on one of the worst days of their year. Don't ask then. Ask once, when the house is dry, the equipment is gone and they can see the end of it. The request should come from the person they actually dealt with, by name, and say something about their home. If your software sends a review request when an invoice is paid, move the trigger: in restoration the insurer often pays weeks after you've left, and a request that late lands cold. Ask everyone, including the client who argued with their adjuster, once things settle.</p></div>

<p>Restoration is the hardest home service to ask reviews for, and one of the most important. A homeowner searching at 2 am with water coming through the ceiling isn't comparing five websites. They're looking at stars and recent reviews on the map, and calling the first company that looks trustworthy and awake.</p>
<p>Yet that customer is in no state to write anything for weeks: the cleanup, the claim, the adjuster, the open walls, the noise of the equipment. Good restoration companies earn deep gratitude and still get few reviews, because nobody asks at the right moment.</p>

<h2>Who reads a restoration company's reviews</h2>
<ul>
<li><strong>Homeowners in a crisis</strong> want proof you answer at night, show up fast and explain things in plain words. They scan the newest reviews.</li>
<li><strong>People who refer work</strong> (plumbers, property managers, agents, sometimes adjusters) want to know you won't embarrass them. A bad review about a job they sent you reflects on them.</li>
<li><strong>Homeowners choosing a rebuild contractor</strong> have a little more time, and read longer reviews about finish quality and communication.</li>
</ul>
<p>The reviews that help most say things like "they explained what the insurance company would need" or "the project manager texted every day". Those come from customers who were asked kindly, by someone they remember.</p>

<h2>When it's kind to ask, and when it isn't</h2>
<p>The rule: one ask per job, when the home is dry and your work is finished. Never during the emergency, and never while you're the bearer of bad news.</p>
<table>
<thead><tr><th>Situation</th><th>When to ask</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Clean water loss (burst pipe, supply line)</td><td>The day the last fans and dehumidifiers leave and you've shared the final dry readings</td><td>The noise stops, the house is theirs again. That's the relief moment</td></tr>
<tr><td>Sewage backup</td><td>After cleanup and sanitizing are finished and the area is safe to use</td><td>Before that, they're thinking about health and smell, not reviews</td></tr>
<tr><td>Mitigation, then your own rebuild</td><td>Once, at the final rebuild walkthrough</td><td>One ask for the whole story. Asking twice feels like a sales funnel</td></tr>
<tr><td>Mitigation only, rebuild by someone else</td><td>When drying is done and you hand over the paperwork</td><td>Your part is over. Waiting months for someone else's rebuild loses them</td></tr>
<tr><td>Mold remediation</td><td>After the work is done and any clearance testing has passed</td><td>Their worry is "is it really gone?" Ask once they have that answer</td></tr>
<tr><td>Property manager or plumber who referred the job</td><td>Once per relationship, after a job that closed cleanly</td><td>Their review speaks to the next manager or plumber reading</td></tr>
</tbody>
</table>
<p>What about a client stuck in a claim dispute? Wait until it's settled, then ask them the same way as everyone else. Waiting for a calmer moment is fine. Leaving them out for good because they might be unhappy is the selective asking Google bans.</p>

<h2>What to say to someone who's had a hard month</h2>
<p>Tone matters more here than in any other trade. Acknowledge what they went through, keep it short, and give them an easy out.</p>
<div class="callout"><p><strong>In person, at the final walkthrough:</strong> "That's the last of it. The readings are back to normal and the equipment's coming out today. I know this wasn't the month you planned. If you feel up to it sometime, a Google review helps the next family who calls us in the middle of the night. Here's a card. Tap it with your phone whenever you're ready, no pressure."</p></div>
<div class="callout"><p><strong>Text, the day the equipment leaves:</strong> "Hi Alicia, it's Tom from Bluepeak Restoration. We picked up the last dehumidifier this morning and your kitchen is dry. Thank you for trusting us with your home. If you have a minute, an honest Google review would mean a lot: [link]. If anything comes up, text me here."</p></div>
<div class="callout"><p><strong>Text, to a past client:</strong> "Hi Carol, it's Tom at Bluepeak Restoration. We dried out your basement after the water heater failed last spring. I hope the house has been quiet since. We never asked: would you share how we did on Google? [link] Thank you, and I hope you never need us again."</p></div>
<p>More versions are in the ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Why the text from your job software lands at the wrong time</h2>
<p>Restoration companies run on tools like Encircle for documentation, DASH or Albi for job management, and QuickBooks for invoicing (we compare them in ${A("/guides/restoration-company-software-reviews", "restoration company software reviews")}). If yours sends an automatic review request, it's probably a generic text that reads the same for every customer. In restoration that misses badly:</p>
<ul>
<li><strong>It's tied to payment, and the insurer pays.</strong> A request triggered by an invoice being paid can show up weeks after you left, long after the relief, sometimes in the middle of a fight with the carrier.</li>
<li><strong>The invoice may not go to the homeowner at all.</strong> If the bill goes to the insurer or a property manager, the person who lived through it may never get asked.</li>
<li><strong>It sounds like a store receipt.</strong> "Thanks for your business!" reads cold to someone whose kitchen was gutted.</li>
<li><strong>It comes from a number they don't know,</strong> signed by the company. They remember Tom, the project manager. They don't remember your main line.</li>
<li><strong>Nothing in it is about their home.</strong> No room, no loss, no sign a human wrote it.</li>
</ul>
<p>The general pattern is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the restoration version:</p>
${textCompare({
  title: "A burst pipe in the kitchen: stock text vs personal text",
  stockFrom: "Sent automatically when the invoice is paid",
  stock: "Thank you for your payment! We value your feedback. Please click here to leave us a review: [link]",
  personalFrom: "From Tom, her project manager",
  personal: "Hi Alicia, it's Tom from Bluepeak. We picked up the last dehumidifier this morning and your kitchen is dry. I know it's been a rough few weeks. If you feel up to it, an honest Google review would help the next family who calls us at 2 am: [link]",
  notes: [
    "Sent the day the home is dry, not when the insurer pays weeks later",
    "From the project manager she spoke with, by name",
    "Names her kitchen and the last step she saw",
    "Acknowledges the stress without pushing",
    "Goes straight to the Google review page",
  ],
})}

<h3>Keep the trigger, move it to the day the home is dry</h3>
<p>You don't need new software. You need the request to fire at a different step, with different words:</p>
<ul>
<li><strong>Timing:</strong> tie it to drying complete or the final walkthrough, not to payment. If your tool can't do that, the project manager sends it by hand that day.</li>
<li><strong>From a person:</strong> the project manager or crew lead who was on site, by first name.</li>
<li><strong>Their first name and their home:</strong> "your kitchen", "the basement", "the upstairs bathroom".</li>
<li><strong>A photo:</strong> the finished room, or the crew who did the work. Never a photo of the damage.</li>
<li><strong>One reminder:</strong> a week later, only to people who didn't open it. Then nothing.</li>
<li><strong>Everyone:</strong> every homeowner, including the ones who were frustrated with their claim.</li>
<li><strong>Google only:</strong> your direct Google review link, from the ${A("/tools/google-review-link-generator", "Google review link generator")}.</li>
</ul>

<h2>Past clients: ask after the dust settles</h2>
<p>Most restoration companies have years of finished jobs where nobody was asked, because asking felt wrong in the moment. Now the houses are long dry, and many of those people remember exactly who helped them.</p>
<p>Pull every job from the last two years with the homeowner's name, the room and the month. Go newest first, about 15 a day, sent by the project manager who handled the job if possible. Jobs still in a claim dispute wait until they're settled, then go on the list. The process is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, or let us run it with ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, and its customers called when the heat or AC failed, so they knew a stressful day too. It asked fewer than 100 past customers with one warm, personal text each, and 30 of them left a Google review.")}
<p>For restoration, the photo can be the project manager or the crew by the van, with "Hey" and the homeowner's first name. They'll recognize the face from a bad day.</p>

<h2>Insurance fights, mold worries and other hard reviews</h2>
<p>Restoration's bad reviews are familiar: a denied or underpaid claim blamed on you, a bill for the deductible or uncovered items, more drywall cut than expected, worry that mold is still behind the wall, or a rebuild that dragged on. Replies need extra care:</p>
<ul>
<li><strong>Never post claim details.</strong> No claim numbers, coverage, amounts or what the adjuster said. That's private, and arguing it in public looks bad even when you're right.</li>
<li><strong>Don't blame the insurer by name.</strong> Say you understand the claim was frustrating and you'd like to go through the paperwork with them directly.</li>
<li><strong>Mold worries:</strong> don't diagnose in a reply. Offer to come back and check moisture, and give a direct number.</li>
<li><strong>Cut drywall:</strong> explain in one plain sentence why wet materials come out, then take it offline.</li>
</ul>
<p>Readers know restoration is messy. What they judge is whether you stayed calm and kept helping. See ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and the ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Google's rules matter more when customers are vulnerable</h2>
<p>${POLICY()} applies to everyone, but restoration has a few traps:</p>
<ul>
<li><strong>No discounts for reviews, of any kind.</strong> Not off the deductible, not off the bill, no gift card. The policy names "payment, discounts, free goods and/or services". See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No pressure.</strong> Google says not to "pressure users to leave ratings or write reviews while on the premises". Asking someone standing in a wet basement to review you is exactly that.</li>
<li><strong>No asking only the happy ones.</strong> Businesses may not "selectively solicit positive reviews". See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from techs, family or partner companies.</strong> Employment, family ties and business relationships count as conflicts of interest.</li>
</ul>
<p>${LINK()} shows how to get your link: open your Business Profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>. QR codes can only be made from a computer browser. For a card your crew can leave behind, see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Where we fit for restoration companies</h2>
<p>If you'd rather not handle this yourself, we send a Google review request by text after every job, run a one-time campaign to your past clients, send one reminder to anyone who hasn't clicked, and write replies to your reviews. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards for their crews.</p>
<p>We connect to Jobber through our ${A("/integrations/jobber", "official integration")}, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to other software through Zapier or Make. If your restoration software doesn't connect, we import your customer list. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")}, and compare tools in ${A("/guides/restoration-company-software-reviews", "restoration company software reviews")}.</p>
`,
    faq: [
      ["When should a restoration company ask for a Google review?", "Once, after the home is dry and your part of the work is finished, such as the day the drying equipment leaves or the final rebuild walkthrough. Never during the emergency itself."],
      ["Why don't automatic review requests work for restoration?", "They're often tied to payment, and the insurer may pay weeks after you've left, so the text arrives late and cold. They also read the same for everyone. Send it the day the home is dry, from the project manager, with a line about their home."],
      ["Should I ask a homeowner who is fighting their insurance claim?", "Wait until the dispute is settled, then ask them the same way as everyone else. Leaving unhappy customers out for good is selective asking, which Google's policy bans."],
      ["Can I take money off the deductible for a review?", "No. Google bans payment, discounts and free services in exchange for reviews. Ask every customer the same way and offer nothing."],
      ["How should I reply to a review blaming us for a denied claim?", "Stay calm, say you understand it was frustrating, and offer to go through the paperwork directly. Never post claim numbers, coverage details or amounts."],
      ["Should plumbers and property managers who refer us leave reviews?", "Only if they hired you for their own property or tenants and experienced the work. A partner with a business relationship reviewing as a favor can count as a conflict of interest under Google's policy."],
    ],
  },

  // ---------------------------------------------------------------- 4. SOLAR INSTALLERS
  {
    slug: "how-to-get-more-google-reviews-for-solar-installers",
    path: "/guides/how-to-get-more-google-reviews-for-solar-installers",
    title: "How to Get More Google Reviews for Solar Installers",
    description: "How to get more Google reviews for solar installers: ask after permission to operate, not at signing, with scripts, better texts and Google's rules.",
    h1: "How to get more Google reviews for solar installers",
    lede: "To get more Google reviews as a solar installer, ask after the utility grants permission to operate and the system is switched on, when the homeowner can watch it produce power in the app. Don't ask at contract signing or on install day. Send a personal text from the person who guided them through the project, with a photo of their array and your direct Google review link.",
    eyebrow: "Solar reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want every solar customer asked the day it switches on?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a solar project has a lot of milestones, and only one is the right time to ask: the day the system is switched on after the utility gives permission to operate. Before that, the customer has panels on the roof that aren't allowed to run, and a review written then is about waiting. Ask once, at switch-on, from the person who answered their questions for months. If your CRM sends a stock review email at contract signing or when the final invoice is paid, move it. Reply to savings and delay complaints calmly and privately.</p></div>

<p>Solar is the biggest purchase most of your customers will make for their home, short of the home itself. They take weeks or months to decide. They get quotes from several installers. And they read reviews closely, including the one-star ones, looking for a single thing: what happens after they sign.</p>
<p>Plenty of installers have reviews written on signing day, praising a friendly sales rep. Careful buyers know those don't tell them much. They want a homeowner who says the crew was clean, the company kept them updated while the utility took its time, and the system makes what was promised.</p>

<h2>Solar buyers read reviews differently</h2>
<p>A homeowner choosing an installer is weighing a long project with many hands: a sales rep, a site survey, a design, a permit, an install crew, an inspection, and finally the utility's permission to operate. Any of those can go wrong, and reviews are where they look for the pattern.</p>
<ul>
<li><strong>They look for silence.</strong> A long quiet stretch between install and switch-on is the kind of thing unhappy solar customers write about. Reviews that say "they texted me every week while we waited on the utility" stand out.</li>
<li><strong>They look for the install, not the pitch.</strong> Was the crew careful on the roof? Were there leaks later?</li>
<li><strong>They look for the outcome.</strong> Does the system produce what the proposal said?</li>
<li><strong>They read your replies.</strong> How you answer the angry ones tells them how you'll treat them in year three.</li>
</ul>
<p>Every one of those answers comes from customers who have reached the end of the project. That's who you need to ask.</p>

<h2>The right milestone: switch-on, not signing</h2>
<table>
<thead><tr><th>Milestone</th><th>Ask for a review?</th><th>What to do instead</th></tr></thead>
<tbody>
<tr><td>Contract signed</td><td>No</td><td>Thank them and explain the steps ahead. A review now is about the sales rep</td></tr>
<tr><td>Permit and design</td><td>No</td><td>Send a short update at each step so they're never left wondering</td></tr>
<tr><td>Install day</td><td>No</td><td>Send a photo of the finished array and what happens next: inspection, then the utility</td></tr>
<tr><td>Inspection passed</td><td>Not yet</td><td>Tell them it passed and that you're waiting on the utility. Nothing runs until then</td></tr>
<tr><td>Permission to operate, system switched on</td><td><strong>Yes, now</strong></td><td>Walk them through the monitoring app, then send the personal request</td></tr>
<tr><td>Battery added later</td><td>Yes, once it's commissioned</td><td>Ask after they've seen it working in the app</td></tr>
<tr><td>Service call (inverter, monitoring, a leak)</td><td>Yes, once it's fixed</td><td>Ask when production is back, the same way as everyone else</td></tr>
<tr><td>Commercial system</td><td>Yes, at switch-on</td><td>Ask the owner or facility manager who signed, by name</td></tr>
</tbody>
</table>
<p>Switch-on is the moment the customer has waited for since signing. They open the app, see the numbers climb, and the long wait finally makes sense. That relief is what good solar reviews are made of.</p>

<h2>Scripts for the day the system goes live</h2>
<div class="callout"><p><strong>In person or on the phone, at switch-on:</strong> "Okay, you're live. See this number? That's what your roof is making right now. I know the wait for the utility felt long, and thanks for sticking with us. When you've had a chance to watch it for a few days, would you leave us a Google review? I'll text you the link so it's easy."</p></div>
<div class="callout"><p><strong>Text, the day after switch-on:</strong> "Hi Greg, it's Erin, your project coordinator at Highline Solar. The utility approved your system and it's on. Here's the photo of your array from install day [photo]. If you're happy with how the whole project went, would you leave us an honest Google review? [link] Any questions about the app, text me here."</p></div>
<div class="callout"><p><strong>Text, to a customer from a past year:</strong> "Hi Teresa, it's Erin at Highline Solar. We installed the panels on your garage roof two summers ago. I hope it's been running well. We never asked how the project went for you. Would you share it on Google? [link] If you ever want us to look at your production, just reply."</p></div>
<p>The offer in the last one is fine only because you'd look at anyone's production, review or not. Never make a free system check the reward for a review. More versions are in the ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Your CRM's review request fires at the wrong milestone</h2>
<p>Solar companies usually run sales and projects in a CRM such as Enerflo or Salesforce, with QuickBooks or similar for billing (we compare options in ${A("/guides/solar-installer-software-reviews", "solar installer software reviews")}). If yours sends an automatic review request, it's likely a generic message that reads the same for everyone, and it's usually tied to the wrong event:</p>
<ul>
<li><strong>At signing:</strong> the review praises the rep and says nothing about the install. Careful buyers skip those.</li>
<li><strong>At install complete:</strong> the panels are on the roof but can't run until the utility says yes. You're asking someone to review a system they can't use yet.</li>
<li><strong>At the final invoice:</strong> in solar, the last payment can land months after the sale, when the rep they liked is long gone from their life. If they financed, they may never get a final invoice from you at all.</li>
<li><strong>From an unknown number or a no-reply email,</strong> signed by the company. They worked with Erin for four months. Nobody can tell a person sent it.</li>
<li><strong>With no detail.</strong> No mention of their roof, the switch-on, or the wait they went through.</li>
</ul>
<p>The broader problem is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. Here's the solar version:</p>
${textCompare({
  title: "A residential solar project: stock message vs personal text",
  stockFrom: "Sent automatically when the project closes",
  stock: "Your project is complete! We hope you enjoyed working with us. Please share your experience: [link]",
  personalFrom: "From Erin, his project coordinator",
  personal: "Hi Greg, it's Erin at Highline Solar. The utility approved your system and it's on: the app shows your first full day of production. Here's your array from install day. If you're happy with how the project went, would you leave an honest Google review? [link]",
  notes: [
    "Sent the day the system is switched on, not at signing or when an invoice is paid",
    "From the coordinator who answered his questions for months",
    "Names the milestone he waited for",
    "A photo of his own roof",
    "One link, to the Google review page",
  ],
})}

<h3>Put the trigger on switch-on and the words on one person</h3>
<ul>
<li><strong>Trigger:</strong> use your permission-to-operate status as the trigger. If your CRM can't do that, the coordinator sends it by hand the same day.</li>
<li><strong>From:</strong> the project coordinator or the person the customer talked to most, by first name. Often that's not the sales rep.</li>
<li><strong>Their name and their project:</strong> "your garage roof", "the battery in your utility room".</li>
<li><strong>A photo:</strong> their array from install day, or the crew on their roof.</li>
<li><strong>One reminder:</strong> after a week or two, only to people who didn't open it. They'll have seen real production by then.</li>
<li><strong>Everyone:</strong> every customer who reaches switch-on, including the ones whose project ran late.</li>
<li><strong>Google only:</strong> a direct link from the ${A("/tools/google-review-link-generator", "Google review link generator")}.</li>
</ul>

<h2>Customers from past years are your best reviewers</h2>
<p>A homeowner who's had panels for two years knows whether the roof stayed dry, whether production held up, and whether you answered the phone after the sale. That's exactly what new buyers want to read.</p>
<p>Pull every system that reached switch-on in the last two or three years, with the install month and roof. Text about 15 a day, newest first, and answer every reply. If someone raises a service question, handle it first. The process is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, or let us run it with ${A("/features/review-reactivation", "review reactivation")}.</p>
${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA. Like a solar installer, it sells big-ticket equipment for the home, and its past customers had simply never been asked. Fewer than 100 people got one personal text each, and 30 Google reviews followed.")}
<p>For a solar installer, the photo can be the coordinator or the install crew by the truck, with "Hey" and the customer's first name. After months of emails, a friendly face stands out.</p>

<h2>Replying to savings complaints and permission delays</h2>
<p>Solar's bad reviews have a familiar shape: savings lower than expected, a long wait for the utility, a roof leak, a rep who stopped answering, a monitoring app that went offline, or confusion about financing. Reply carefully, because buyers read these replies closely:</p>
<ul>
<li><strong>Savings:</strong> don't argue in public. Offer to compare their production with the design in private. Never post their bill, usage or loan details.</li>
<li><strong>Waiting for permission to operate:</strong> the utility sets that timeline, but you control the updates. "We should have kept you better informed while you waited" is honest and reads well.</li>
<li><strong>Roof leak:</strong> treat it as urgent, give a direct number, and say you'll send someone.</li>
<li><strong>Rep went quiet:</strong> name a real person who will call them back, and make sure they do.</li>
</ul>
<p>More wording is in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and the ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>What Google says solar companies can't do</h2>
<p>From ${POLICY()}:</p>
<ul>
<li><strong>No incentives.</strong> No gift cards, no referral credit, no free panel cleaning for a review. The policy names "payment, discounts, free goods and/or services". See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>No asking only satisfied customers.</strong> Businesses may not "selectively solicit positive reviews". The customer whose switch-on was late gets asked too. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>No reviews from reps, family or partners.</strong> Current or former employment and family ties are conflicts of interest. That includes sales reps reviewing their own company.</li>
<li><strong>No quotas.</strong> Google lists "requesting that staff solicit a certain number of reviews" as a problem, so don't build review counts into rep commissions.</li>
</ul>
<p>Per ${LINK()}, get your link from your Business Profile under <em>Read reviews</em>, then <em>Get more reviews</em>. The QR code can only be made from a computer browser. For a card to leave at switch-on, see ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Where we fit for solar installers</h2>
<p>If you'd rather hand this off, we send a Google review request by text after every job, run a one-time campaign to your past customers, send one reminder to anyone who hasn't clicked, and write replies to your reviews. Every request goes to your Google review page only. Every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards.</p>
<p>We connect to Jobber through our ${A("/integrations/jobber", "official integration")}, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to other software through Zapier or Make. If your solar CRM doesn't connect, we import your customer list. Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. It costs {{PRICE:reviews}}. See ${A("/services/review-generation", "Google review generation")}, and if you're weighing tools, ${A("/guides/solar-installer-software-reviews", "solar installer software reviews")}.</p>
`,
    faq: [
      ["When should a solar installer ask for a Google review?", "After the utility grants permission to operate and the system is switched on. Not at contract signing, not on install day, and not while the customer is still waiting on the utility."],
      ["Why not ask for a review when the contract is signed?", "A review written then is about the sales rep, not the project. Careful solar buyers know that, and it does little for the next buyer weighing your company."],
      ["Our CRM sends a review email when the project closes. Is that enough?", "Usually not. Project close or the final invoice can come at the wrong time, and the stock message reads the same for everyone. Trigger it at switch-on and send it from the coordinator by name, with a photo of their array."],
      ["Can we give a referral credit or free panel cleaning for a review?", "No. Google bans payment, discounts and free services in exchange for reviews. Offer a production check to anyone who asks, review or not, but never as a reward."],
      ["How should we reply to a review saying savings are lower than promised?", "Thank them, offer to compare their production with the system design in private, and give a direct contact. Never post their bill, usage or financing details."],
      ["Can our sales reps leave reviews or be paid per review?", "No. Employees reviewing their own company is a conflict of interest, and Google lists asking staff to get a certain number of reviews as something businesses should not do."],
    ],
  },
];
