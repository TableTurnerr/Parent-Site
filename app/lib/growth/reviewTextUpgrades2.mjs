// Trade sections for the "your software already sends a review text, so why so few reviews?" upgrade, batch 2
// (owner request 2026-12-04): landscapers, painters, tree service, concrete contractors, handyman, fence companies.
// Each entry is dropped into the existing "how to get more Google reviews for <trade>" guide by applyReviewTextUpgrade()
// in reviewTextKit.mjs, just before the guide's closing pitch. Written 2026-12-04.
//
// Sources used:
// - The six guides themselves (guidesTr14.mjs, guidesTr15.mjs, batch/guides-reviews-trades.mjs), read in full so these
//   sections add the software/stock-text angle and don't repeat each guide's timing tables, scripts and gap math.
// - reviewTextKit.mjs (textCompare, ccProof, A) and /results/cooling-comfort-google-reviews (page.tsx) for the real
//   Cooling Comfort strategy: profile verified first, fewer than 100 past customers, one personal text each with a photo
//   of the owner and his twins saying "Hey" plus the customer's first name, clicks tracked, one reminder to non-clickers,
//   everyone asked, Google review page only; 30 reviews in 25 days, 5.0 stars.
// - research/OWNER-FACTS.md for every TableTurnerr fact.
// Software claims: only Jobber, Housecall Pro and Workiz are said to HAVE an automatic review request (our own guides
// cover them). LMN, Aspire, PaintScout, ArboStar, SingleOps and QuickBooks are only ever "if yours sends one". No
// product's real default wording is quoted: every stock text below is an invented illustration. No outside statistics.
// No title/description changes: the existing titles already match each guide's Search Console queries.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

const HUB = (t = "why customers ignore review request texts") => A("/guides/why-customers-ignore-review-request-texts", t);

export const reviewTextUpgrades2 = {
  // ---------------------------------------------------------------- LANDSCAPERS / LAWN CARE
  "how-to-get-more-google-reviews-for-landscapers": {
    section: `
<h2>Your scheduling app already asks lawn customers for a review. Why do so few write one?</h2>
<p>Most landscaping companies run on job software now: ${A("/guides/jobber-google-reviews", "Jobber")}, LMN, Aspire, or plain QuickBooks invoices for smaller outfits. Jobber can send a review request on its own, and if LMN or Aspire sends one for you, the same goes for it. So plenty of owners figure the asking is handled. The text goes out by itself, after all. Then the review count barely moves all season.</p>
<p>The software isn't the problem. The message is. A stock request reads the same for every customer on your route, and on a route business that hurts more than in most trades.</p>

<h3>Why the stock text gets skipped on a lawn route</h3>
<ul>
<li><strong>It looks like every other text from you.</strong> Weekly customers may already get arrival notices, visit notes and a monthly bill from the same number. One more automated message blends right in.</li>
<li><strong>The timing is built for one-time jobs.</strong> Depending on the setup, it fires when a visit is closed or an invoice is paid. On a weekly account, that means after a routine mow when nothing new happened, or on the same day as the monthly bill. Asking for a favor in the same breath as asking for money rarely lands.</li>
<li><strong>Repeat asks train people to ignore it.</strong> If it goes out after every visit or every bill, the customer who skipped it in May skips it in August too, without reading.</li>
<li><strong>It never mentions the yard.</strong> No crew lead's name, no back slope, no cleanup photo. A homeowner who was at work all day has nothing to picture.</li>
<li><strong>Nobody signed it.</strong> It comes from the company name, so the customer can't tell if a person sent it or a system did. It gets a system's attention.</li>
</ul>

${textCompare({
  title: "A lawn care review request: the stock text vs one from the owner",
  stock: "Your service is complete! How did we do? Leave us a review here: [link] Reply STOP to opt out.",
  personalFrom: "Rosa, owner of Fairway Grounds Co.",
  personal: "Hi Glen, it's Rosa from Fairway Grounds. Hector's crew finished your fall cleanup on Birch Lane today: beds cut back, leaves off the back slope, gutters cleared. Before and after below. If you're happy with it, an honest Google review would help us a lot: [link]",
  notes: [
    "From the owner, by name, not from a system",
    "Names the crew lead the customer sees every Tuesday",
    "Names the job and the street, so they can picture it",
    "Sent the evening of the cleanup, not with the monthly bill",
    "One link, straight to the Google review page",
  ],
})}

<h3>Keep the software, change the message</h3>
<p>You don't need to drop Jobber or LMN. Let it handle the trigger and the timing, and change who the text is from, what it says and when it goes:</p>
<ul>
<li><strong>Fire it on the right event.</strong> A finished cleanup, a finished install, or a new account's fourth visit. Not every mow, and not the monthly invoice.</li>
<li><strong>Send it from a person.</strong> The owner's name on top, the crew lead's name inside. Customers who never meet the crew still know who shows up on their day.</li>
<li><strong>Add one photo.</strong> The cleanup before-and-after, the new lighting at dusk, or the crew lead by the truck in front of the house. A photo is the part a busy homeowner actually looks at.</li>
<li><strong>Use their first name and one real detail.</strong> The street, the beds, the new sod. One line is enough.</li>
<li><strong>Send one reminder, only to people who haven't clicked.</strong> Then stop.</li>
<li><strong>Ask everyone the same way.</strong> The account that complained about clippings on the driveway gets the same text as the one that leaves you cookies, and every link goes to your Google review page only. Our ${A("/tools/google-review-link-generator", "Google review link generator")} gives you that link.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, not a lawn company, but its customer list looked a lot like a landscaper's route: happy customers who had never been asked. One personal text each, with a photo from the owner, turned that list into reviews.")}

<p>For the bigger picture across every trade, read ${HUB()}, or see ${A("/marketing/landscaping/review-generation", "review generation for landscapers")} if you'd rather we send these for you.</p>
`,
    faq: [
      ["Why doesn't my Jobber review request get reviews from lawn customers?", "Usually because it reads the same for every customer and, depending on the setup, goes out after routine visits or with the bill, so weekly customers learn to skip it. Keep Jobber for the timing, but send the ask in the owner's name, naming the crew lead and the job, with a photo."],
      ["Should my software send a review request after every mowing visit?", "No. Ask each weekly account once, after the fourth visit or early in the season, and send cleanup and install customers their ask when that job is done. A request after every visit trains people to ignore it."],
      ["What is the best text to ask a landscaping customer for a review?", "A short text from a person they know, with their first name, the job (a cleanup, a patio, new sod), the crew lead's name, one photo and one link to your Google review page. Offer nothing in return."],
    ],
  },

  // ---------------------------------------------------------------- PAINTERS
  "how-to-get-more-google-reviews-for-painters": {
    section: `
<h2>Your job app sends a review request when the paint job closes. Why isn't it working?</h2>
<p>Plenty of painting companies run estimates and jobs through ${A("/guides/jobber-google-reviews", "Jobber")} or PaintScout and send invoices from QuickBooks. Jobber can send a review request automatically, and if your estimating or invoicing tool sends one, it was probably switched on once and forgotten. The count still barely moves.</p>
<p>A painter can't afford that. You finish only a handful of jobs a month, so every request that gets skipped is a big share of your year.</p>

<h3>Why a stock text falls flat after a paint job</h3>
<ul>
<li><strong>It runs on the office's clock, not the customer's.</strong> If it fires when the job is closed or the final invoice is paid, it can land before the touch-up list is done, while the customer is still looking at a thin spot on the ceiling. On cabinets, it lands the day the doors go back on, a week before they trust the finish.</li>
<li><strong>It rides along with the final bill.</strong> Many painters take a deposit and collect the balance at the end. A request tied to that payment shows up right next to a big receipt.</li>
<li><strong>The customer knows your crew lead, not your company name.</strong> They saw the same two painters every morning for a week. A text signed by the company feels like it came from a stranger.</li>
<li><strong>It says "your recent service".</strong> Painting customers remember rooms and colors: the green dining room, the front door they finally painted black. A text that names neither gives them nothing to start a review with.</li>
<li><strong>There's no picture.</strong> An exterior looks its best from the street, and a stock text can't show that.</li>
</ul>

${textCompare({
  title: "After an interior repaint: the stock request vs one from the crew lead",
  stock: "Hi! Thank you for your business. We hope you love your project. Would you take a moment to review us? [link]",
  personalFrom: "Andre, crew lead at Copperleaf Painting",
  personal: "Hi Monica, it's Andre from Copperleaf. Here's your living room and stairwell with the last of the blue tape gone. Thanks for the coffee all week, and sorry the spindles took an extra day. If you're happy with it, an honest Google review would mean a lot to our crew: [link]",
  notes: [
    "Sent by the crew lead who walked the rooms with her",
    "Goes out after the touch-ups, not with the final invoice",
    "Names the rooms and one thing that really happened",
    "A photo of the finished room does the reminding",
    "One link, to the Google review page only",
  ],
})}

<h3>How to fix it inside the software you already pay for</h3>
<ul>
<li><strong>Trigger on the touch-up sign-off, not the payment.</strong> Add a "touch-ups done" step to your jobs and send from that. For cabinets, hold it a week. If your tool can't delay a message, put it on the office calendar.</li>
<li><strong>Send it as the crew lead or the owner,</strong> whoever did the final walk.</li>
<li><strong>Attach the photo you'd post anyway.</strong> The finished room with the furniture back, or the house from the curb the morning after an exterior.</li>
<li><strong>Use their first name, the room and the color.</strong> That's what they'll write about.</li>
<li><strong>Send one follow-up, only to people who didn't open the link.</strong></li>
<li><strong>Ask everyone.</strong> That includes the customer who had second thoughts about the color. If your tool offers a "rate us first" screen that only sends happy customers on to Google, turn it off: that's ${A("/guides/is-review-gating-allowed", "review gating")}. Every link should open your Google review page.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company, but its lesson fits painting closely: when you finish few jobs a month, your past customers are where the reviews are. Its 30 came from fewer than 100 people it had already worked for, each sent one personal text with a photo.")}

<p>More on why stock requests get skipped is in ${HUB()}. If you'd like the requests written and sent for you, see ${A("/marketing/painting/review-generation", "review generation for painters")}.</p>
`,
    faq: [
      ["Why doesn't my painting software's review request get reviews?", "Most stock requests go out when the job closes or the invoice is paid, often before the touch-ups are done, and they read the same for every customer. Send it after the touch-up sign-off, from the crew lead or owner, naming the room and color, with a photo of the finished work."],
      ["Should a painter's review request go out with the final invoice?", "Better not. A review ask next to a big bill reads like paperwork. Send it on its own, after the customer has seen the finished rooms."],
      ["What is the best text to ask a painting customer for a review?", "A short text from the person who walked the job, with the customer's first name, the rooms and color, one real detail from the week, a photo and one link to your Google review page. Never offer a discount for it."],
    ],
  },

  // ---------------------------------------------------------------- TREE SERVICE
  "how-to-get-more-google-reviews-for-tree-service": {
    section: `
<h2>Why does the automatic review text after a tree removal so rarely turn into a review?</h2>
<p>Most tree companies past the one-truck stage schedule and invoice in ${A("/guides/jobber-google-reviews", "Jobber")}, ArboStar or SingleOps. Jobber can send a review request without anyone lifting a finger. If ArboStar or SingleOps sends one for you, it's likely a single stock message, the same for every customer, that goes out when a job is closed or paid.</p>
<p>That fits tree work badly. As this guide says above, the customer often isn't home, met only the estimator, and a big job can take more than one visit. A generic text runs into all three.</p>

<h3>Where the stock text goes wrong on tree jobs</h3>
<ul>
<li><strong>It fires on the wrong visit.</strong> If the removal and the stump grinding are separate visits, a request tied to closing a visit can go out while there's still a stump in the lawn, or go out twice for one job.</li>
<li><strong>Payment comes late.</strong> If it waits for the invoice to be paid, a big removal can sit for days waiting on a check, and a storm job can wait on an insurance adjuster. By the time the ask lands, the yard was cleaned up long ago and the customer is busy with the roofer.</li>
<li><strong>It shows nothing.</strong> A homeowner who was at work never saw the climber or the rigging. Without the before-and-after, you're asking them to review work they didn't watch.</li>
<li><strong>It isn't from the estimator.</strong> The one person they met and trusted with the price isn't on it. A company name is.</li>
<li><strong>It doesn't name the tree.</strong> "Your recent service" means nothing. "The dead oak over the garage" means a lot.</li>
</ul>

${textCompare({
  title: "After a tree removal: the stock request vs one from the estimator",
  stock: "We appreciate your business! Please take a moment to rate your experience with us: [link]",
  personalFrom: "Wade, estimator at Ironbark Tree Care",
  personal: "Hi Lorraine, it's Wade from Ironbark, the one who walked your yard last month. The crew finished today: the dead oak over your garage is down, the stump's ground and the lawn is raked clean. Same-spot before and after below. If you're happy with it, an honest Google review would help us a lot: [link]",
  notes: [
    "From the estimator she met, not the company name",
    "Sent once, after the stump visit, for the whole job",
    "Sent the evening the yard is clean, not when the check clears",
    "Names the tree and where it stood",
    "The before-and-after shows work she never saw",
  ],
})}

<h3>Keep the trigger, rewrite the request</h3>
<ul>
<li><strong>Trigger on the last visit.</strong> Mark the job done only when the stump is ground and the patch is raked, so one request covers the whole job.</li>
<li><strong>Don't wait for the check.</strong> Send it the evening the yard is clean. For storm work, send it the day after the photos and itemized invoice for the claim.</li>
<li><strong>Sign it with the estimator's name,</strong> the person who walked the property and wrote the price.</li>
<li><strong>Attach the crew lead's before-and-after</strong> from the same spot.</li>
<li><strong>Use the customer's first name and name the tree.</strong> Species, spot, or both.</li>
<li><strong>Send one reminder to anyone who hasn't clicked, then stop.</strong> Ask every closed job the same way, including the one where the grinder clipped a sprinkler head, once it's fixed. The link goes to your Google review page and nowhere else.</li>
</ul>

${ccProof("Cooling Comfort fixes air conditioners in Inglewood, CA, not trees, but the lesson carries over: tree customers usually know one person, the estimator or owner, while a crew does the work. Cooling Comfort put the owner's face and the customer's first name on every request, and a short list turned into 30 reviews.")}

<p>The full list of reasons people ignore these texts is in ${HUB()}. To have them sent for you, see ${A("/marketing/tree-service/review-generation", "review generation for tree service companies")}.</p>
`,
    faq: [
      ["Should I use my software's automatic review request for tree jobs?", "Use it for timing, not for the words. Set it to fire after the last visit (once the stump is ground), not when the invoice is paid, and change the message so it comes from the estimator, names the tree and carries the before-and-after photo."],
      ["Why do customers ignore review requests from my tree service?", "Most never saw the work, the stock text shows them nothing, and it often arrives days later when the check clears or comes from a company name they don't connect with the estimator they met. A personal text with photos fixes all of that."],
      ["What is the best text to ask for a tree service review?", "A text signed by the estimator, with the customer's first name, the tree and what was done, a same-spot before-and-after, and one link to your Google review page, sent the evening the yard is clean."],
    ],
  },

  // ---------------------------------------------------------------- CONCRETE CONTRACTORS
  "how-to-get-more-google-reviews-for-concrete-contractors": {
    section: `
<h2>Does the review request on your concrete invoice go out on the wrong day?</h2>
<p>Concrete contractors tend to run lighter software than other trades. Some book and bill in ${A("/guides/jobber-google-reviews", "Jobber")}, which can send an automatic review request. Many simply send QuickBooks invoices and never ask at all. Where a request does go out on its own, it's a generic text, the same for a driveway, a step repair or a garage slab.</p>
<p>Concrete has a clear best moment, drive day, and a stock text almost never hits it.</p>

<h3>Why a generic text misses on flatwork</h3>
<ul>
<li><strong>It lands on pour day.</strong> If the balance is due when the slab is poured, a request tied to the invoice goes out the day the customer can't touch anything. They've seen wet concrete and a busy crew, and that's what they'd write about.</li>
<li><strong>Or it lands whenever the check clears.</strong> On a big job, that can be any day, with no link to what the customer is looking at in the driveway.</li>
<li><strong>It can't say anything useful.</strong> The drive-day text works because it tells them the car can go on it. A stock text can't explain control joints or say when the moving truck is okay. It only asks.</li>
<li><strong>It sits among money messages.</strong> The estimate, the deposit receipt, the final invoice, maybe a past-due reminder. A review ask in that thread reads like more paperwork.</li>
<li><strong>Nobody's name is on it.</strong> The customer met the owner at the bid and the finisher on pour day. The text is from neither of them.</li>
</ul>

${textCompare({
  title: "A new driveway: the stock request vs a drive-day text from the owner",
  stock: "Your job has been completed. Thank you for choosing us! Tell us about your experience: [link]",
  personalFrom: "Ray, owner of Keystone Flatwork",
  personal: "Hi Denise, Ray from Keystone. Your driveway on Elm turned a week old today, so the car can go on it tonight. Keep the moving truck off until the 28th. That thin line by the garage is a control joint doing its job. If you're happy with it, an honest Google review would help us: [link]",
  notes: [
    "Sent on drive day, about a week after the pour, not on invoice day",
    "Useful first: the car, the truck, the joint",
    "From the owner she met at the bid",
    "Names her, the job and the street",
    "One link, to the Google review page only",
  ],
})}

<h3>Keep your system, move the ask to drive day</h3>
<ul>
<li><strong>Count from the pour date, not the payment.</strong> If your software can send a follow-up a set number of days after a job, set it to seven. If it can't, or you only use QuickBooks, a calendar reminder on the office phone does the same job.</li>
<li><strong>Hold stamped and colored work for the sealer.</strong> That's when the pattern looks its best.</li>
<li><strong>Send it as the owner or the finisher</strong> the customer actually met.</li>
<li><strong>Attach one photo.</strong> The finished slab with clean edges after the forms came off, or the crew with the slab on pour day.</li>
<li><strong>Use their first name, the job and the street.</strong> "Your driveway on Elm" beats "your project".</li>
<li><strong>Send one reminder, only to people who haven't clicked.</strong> Every customer gets the same ask, including the one with the crack you came back and fixed, and every link goes to your Google review page only.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, and it had what most concrete contractors have: a list of past customers who were happy and had never been asked. A driveway is still there years later, so that list may be worth even more to you than it was to Cooling Comfort's owner.")}

<p>Why stock requests get skipped, in every trade, is covered in ${HUB()}. To have drive-day requests sent for you, see ${A("/marketing/concrete-contractors/review-generation", "review generation for concrete contractors")}.</p>
`,
    faq: [
      ["Why doesn't the review request on my concrete invoice get answered?", "It usually goes out on pour day or whenever the check clears, reads the same for every job and sits among bills. Send it on drive day instead, about a week after the pour, in your own name, with care tips and one link to your Google review page."],
      ["Can I keep using Jobber's automatic review request for concrete jobs?", "Yes, for timing. Set it to go about seven days after the pour (after sealing for stamped work) rather than on payment, and rewrite it so it names the customer, the job and the street and comes from the owner or finisher."],
    ],
  },

  // ---------------------------------------------------------------- HANDYMAN
  "how-to-get-more-google-reviews-for-handyman": {
    section: `
<h2>If your software already asks every handyman customer for a review, why is your count stuck?</h2>
<p>A lot of handyman businesses book and bill in ${A("/guides/jobber-google-reviews", "Jobber")} or ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")}, and others just send QuickBooks invoices. Jobber and Housecall Pro can both send a review request on their own, and so can ${A("/guides/workiz-google-reviews", "Workiz")}. Switch it on and every customer gets asked. So why doesn't the count move?</p>
<p>Because the text is generic, and a handyman's customers are some of the quickest to tune out a generic text.</p>

<h3>Why handyman customers skip the stock request</h3>
<ul>
<li><strong>It can't see the list.</strong> You fixed a door latch, a running toilet and a bathroom fan in one visit. The stock text says "your appointment". The customer's relief is about the list, and the text leaves it out.</li>
<li><strong>Regulars get it again and again.</strong> If it fires after every visit, the customers who call you every couple of months have had the same request five times. They stopped reading it after the first.</li>
<li><strong>It shows up next to the card receipt.</strong> Small jobs are often paid on the spot. A request tied to payment arrives a minute after the receipt, in the same thread, before you've reached the truck.</li>
<li><strong>Older customers are wary of links.</strong> Many have learned to ignore any text with a link they didn't expect. A message from a business name with a link can look like the scam texts they've been warned about.</li>
<li><strong>Landlords get one per unit.</strong> A property manager who books you for six turnovers gets six identical asks.</li>
</ul>

${textCompare({
  title: "A honey-do visit: the stock request vs a text from the handyman",
  stock: "Thanks for choosing us! Reviews help small businesses like ours. Click below to leave one: [link]",
  personalFrom: "Nate, owner of Northside Fix-It",
  personal: "Hi Joan, it's Nate, who was at your place this morning. Glad we got the attic ladder working, plus the two smoke detectors and that wobbly porch rail. Photo of the rail below. If you have a minute, an honest Google review would really help me: [link]",
  notes: [
    "From the person she let into her house, by name",
    "Lists the tasks, which is what people search for",
    "Sent that afternoon, not a minute after the card tap",
    "A photo of the finished fix, or of Nate himself",
    "One link, to the Google review page only",
  ],
})}

<h3>How to keep the app and still sound like you</h3>
<ul>
<li><strong>Let the app pick the moment,</strong> the evening after you close the visit, not the minute the card clears. For drywall and paint, the next day.</li>
<li><strong>Ask each person once.</strong> If your app has customer tags, tag people "asked" and leave them out of the next automatic request, so regulars and landlords hear it once, not every visit or every unit.</li>
<li><strong>Put your face on it.</strong> A handyman is usually one person the customer let into the house. A photo of you, or of you with the finished job, tells them who's asking before they see the link.</li>
<li><strong>List the tasks and use their first name.</strong> Copy the tasks from your job notes.</li>
<li><strong>Send one reminder, only if they haven't clicked.</strong> For customers who don't do texts, a printed card works better than a second message.</li>
<li><strong>Ask everyone the same way.</strong> The visit where the part didn't fit and you came back counts too. Every link goes to your Google review page only.</li>
</ul>

${ccProof("A handyman sells the same thing Cooling Comfort's owner does in Inglewood, CA: one trusted person who comes into your home. That's why a photo of him with the customer's first name worked so well, and why your face, not a company logo, belongs on your request.")}

<p>The reasons people ignore stock review texts are laid out in ${HUB()}. If you'd rather not set this up yourself, see ${A("/marketing/handyman/review-generation", "review generation for handyman businesses")}.</p>
`,
    faq: [
      ["Why doesn't my Housecall Pro or Jobber review request get handyman reviews?", "The stock request reads the same for everyone, often lands right after the card receipt, and regulars get it after every visit, so they learn to skip it. Send it that evening in your own name, list the tasks you did, add a photo, and ask each person once."],
      ["What is the best text to ask a handyman customer for a review?", "A short text from you by name, with their first name, the tasks you finished, a photo of the work or of you, and one link to your Google review page. Offer nothing in return."],
      ["Will older customers click a review link in a text?", "Some won't click a link from a number they don't know. A text from you by name, with your photo, helps, and a printed card with a QR code lets them do it later on their own terms. Never type or post the review for them."],
    ],
  },

  // ---------------------------------------------------------------- FENCE COMPANIES
  "how-to-get-more-google-reviews-for-fence-companies": {
    section: `
<h2>What should a fence company send instead of the automatic review text from its job software?</h2>
<p>Most fence companies quote, schedule and invoice in ${A("/guides/jobber-google-reviews", "Jobber")}, or send QuickBooks invoices. Jobber can send a review request automatically, and if your system sends one, it's the same message for a long cedar privacy run as for a gate hinge repair.</p>
<p>Fence buyers read reviews closely, and a homeowner who just got a new fence is often glad to write one. The stock text doesn't catch them at the right moment or give them anything to say.</p>

<h3>Why the stock request misses on a fence job</h3>
<ul>
<li><strong>It can fire before there's a fence.</strong> Many installs take two trips: posts set in concrete, then rails and panels a few days later. If the first trip is closed as its own visit, a stock request can go out when the yard is a row of posts.</li>
<li><strong>It arrives before they've seen it.</strong> The crew often finishes while the homeowner is at work. A mid-afternoon text with no photo asks them to review a fence they haven't looked at.</li>
<li><strong>It's tied to the balance.</strong> Fence jobs often run a deposit up front and a final payment at the end. A review ask in the same message as the final bill is not one people open with a smile.</li>
<li><strong>It leaves out what fence buyers care about.</strong> The material, the gates, the dog, the clean yard. "Thank you for your business" gives the customer nothing to start with and the next buyer nothing to read.</li>
<li><strong>It comes from the same number as everything else.</strong> The estimate, the deposit receipt, the start-date confirmation, "your crew arrives tomorrow". Another automated text in that thread gets skimmed.</li>
</ul>

${textCompare({
  title: "A new aluminum fence: the stock request vs a text from the crew lead",
  stock: "Hello! Your project is complete. We value your opinion. Share your feedback: [link]",
  personalFrom: "Luis, crew lead at Stonepost Fence",
  personal: "Hi Brian, it's Luis from Stonepost. Your black aluminum fence is done, both gates latch, and we hauled the old chain link away. Here's how it looks from your back porch. Hope Biscuit likes the new yard! If you're happy with it, an honest Google review would help us: [link]",
  notes: [
    "Sent after the gate walk, not after the posts went in",
    "A photo from where he'll see it most: the back porch",
    "Names the material, the gates and the dog",
    "From the crew lead, by name, not a company number",
    "One link, to the Google review page only",
  ],
})}

<h3>Use the software for timing, and a person for the words</h3>
<ul>
<li><strong>Trigger on the gate walk, not the first trip.</strong> Mark the job done only when the gates latch and the dirt is hauled off.</li>
<li><strong>Send it in the evening,</strong> when they're home to look out the window.</li>
<li><strong>Send it from the crew lead or the owner,</strong> by name.</li>
<li><strong>Attach a photo of the finished run,</strong> taken from the spot they'll see it from most: the back door, the patio or the driveway.</li>
<li><strong>Name the material and one thing only they'd know:</strong> the dog, the pool, the corner by the neighbor's shed they worried about.</li>
<li><strong>Send one reminder to people who haven't clicked.</strong> Make it a week or two later for the "let me see how it holds up" customers. Ask everyone, including the customer whose start date slipped, and send every link to your Google review page only.</li>
</ul>

${ccProof("Fence buyers want to know who is behind the company before a crew digs along their property line. Cooling Comfort, an HVAC company in Inglewood, CA, put the owner's own face and the customer's first name on every request, and the same approach works on a fence company's past installs.")}

<p>Why customers skip stock review texts, in every trade, is in ${HUB()}. To have requests like this sent after every install, see ${A("/marketing/fence-companies/review-generation", "review generation for fence companies")}.</p>
`,
    faq: [
      ["Why doesn't my fence company get reviews from the automatic review text?", "The stock text often goes out after the wrong trip or with the final bill, before the homeowner has seen the fence, and it says nothing about the material or the gates. Send it the evening of the gate walk, from the crew lead, with a photo of the finished fence."],
      ["Should I use Jobber's automatic review request for fence installs?", "Yes, for the timing, as long as it fires when the whole install is done, not after the post-setting trip. Rewrite the message so it names the customer, the material and the gates, comes from a person, and links only to your Google review page."],
      ["What is the best text to ask a fence customer for a review?", "A short text from the crew lead or owner with the customer's first name, the material, the gates latching, a photo of the finished fence and one link to your Google review page. Offer nothing for it."],
    ],
  },
};
