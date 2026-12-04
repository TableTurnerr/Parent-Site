// Review-text upgrades, batch 1 (2026-12-04). Owner request: "a lot of people have their CRM or invoicing system which
// already sends the text message, but it's a generic text. So how can you get more reviews?" Each entry is a trade-specific
// section inserted into an existing "how to get more Google reviews for <trade>" guide (guidesTr12.mjs: HVAC, plumbers,
// electricians; guidesTr13.mjs: roofers, garage door companies, pest control) by applyReviewTextUpgrade() in reviewTextKit.
// Each section: why the stock text from the trade's job or invoicing software underperforms in THAT trade, a stock vs
// personal text figure (textCompare), how to fix it while keeping the software as the trigger, and the Cooling Comfort
// proof block (ccProof) with the real personalized photo.
//
// Sources used: the owner's request (2026-12-04); OWNER-FACTS.md (integrations: Jobber official, Housecall Pro on its plan
// that allows integrations, ServiceTitan and others through Zapier or Make; Google review page only; no gating; Cooling
// Comfort: 30 reviews in 25 days from fewer than 100 past customers, personal photo with the customer's first name, one
// reminder to people who hadn't clicked); app/(marketing)/results/cooling-comfort-google-reviews/page.tsx; the six guides
// themselves (read in full so nothing here repeats their timing tables, scripts, gap math or rules lists).
// Product claims: only Jobber, Housecall Pro, ServiceTitan and Workiz are said to have an automatic review request (each has
// its own guide on this site). Every other product (JobNimbus, AccuLynx, QuickBooks, GorillaDesk, PestPac) is written as
// "if yours sends one". No product's real default wording is quoted: every stock text below is an illustration.
// No outside statistics used. Example names and companies are made up and differ from the names in each guide's scripts.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

export const reviewTextUpgrades1 = {
  // ---------------------------------------------------------------- HVAC
  "how-to-get-more-google-reviews-for-hvac": {
    section: `
<h2>Your HVAC software already sends review texts. Why don't customers answer them?</h2>
<p>Most HVAC shops already run their calls through job software, usually ServiceTitan, Housecall Pro or Jobber. All three can send an automatic review request when a job is closed (see our guides to ${A("/guides/servicetitan-review-requests", "ServiceTitan review requests")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro reviews")} and ${A("/guides/jobber-google-reviews", "Jobber reviews")}). So in a lot of shops the asking is already switched on. The problem is the text itself: one generic message that reads the same for every customer, whether the tech swapped a capacitor or the crew put in a whole heat pump.</p>

<h3>Why the stock text gets skipped in HVAC</h3>
<ul>
<li><strong>It fires at the wrong hour.</strong> The tech closes the no-heat call at 11 pm, and the review text lands while the family is heading back to bed. On a replacement, it can go out on install day, before the quiet first night that makes people want to write.</li>
<li><strong>It gets buried in July.</strong> During a heat wave your customer gets an appointment confirmation, an "on the way" alert, the invoice and maybe a financing message, often from the same number. One more automated text looks like one more receipt.</li>
<li><strong>Maintenance members get it after every visit.</strong> If the request goes out on every closed job, a plan member sees the same words after every tune-up. By the second year they swipe it away unread.</li>
<li><strong>It says nothing about the job.</strong> No tech, no part, no "the house is cool again". The customer can't tell if a person sent it or a system did, so they treat it like a system.</li>
</ul>

${textCompare({
  title: "After a late-night no-heat call",
  stockFrom: "Sent when the job closed, 11:14 pm",
  stock: "Thank you for choosing Ridgeline Heating and Air! We value your feedback. Please rate your recent service: [link]",
  personalFrom: "From Tasha, the owner, 8:05 the next morning",
  personal: "Morning Gloria, it's Tasha, I own Ridgeline Heating and Air. Andre told me your furnace quit last night with the kids home. Glad the house is warm again. That's Andre in the photo with the old igniter. If you have a minute, would you leave us a Google review? [Google review link]",
  notes: [
    "Held until morning instead of firing at 11 pm",
    "From the owner by first name, not a company signature",
    "Names the furnace, the tech and the night it happened",
    "A photo of the real tech, so it can't pass for an ad",
    "One link, straight to the Google review page",
  ],
})}

<h3>Fix the text, keep the software</h3>
<p>You don't need new software. Keep yours for the part it does well: knowing the moment a job closed. Then change who the text is from, what it says and when it goes:</p>
<ul>
<li><strong>From a person:</strong> the owner or the tech by first name, from a number the customer has already texted with.</li>
<li><strong>At the right time:</strong> night and weekend calls wait until about 8 the next morning. Installs wait for the morning after. Members get one request a year, not one per tune-up.</li>
<li><strong>About their job:</strong> their first name, the unit or the part, and one detail from the visit.</li>
<li><strong>With a photo:</strong> the tech next to the new condenser, or the owner at the shop. A real face tells them a person sent it.</li>
<li><strong>One reminder only:</strong> a few days later, and only to people who didn't open the link. Then stop.</li>
<li><strong>Same ask for everyone:</strong> the callback customer too, once it's fixed. One link, to your Google review page, and nothing offered for a review.</li>
</ul>
<p>Writing a personal text after every call is hard in July, and that's the part we can run. Your software still marks the job done: Jobber connects to us through an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan through Zapier or Make. See ${A("/integrations/jobber", "our Jobber integration")} and ${A("/integrations/housecall-pro", "our Housecall Pro integration")}.</p>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, so this is your trade exactly. The owner didn't send a better template. He sent a personal text with a photo of himself, in his own name, to every past customer.")}

<p>For the full story of why automated requests get skipped, read ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and to hand the whole thing off, see ${A("/marketing/hvac/review-generation", "review generation for HVAC companies")}.</p>
`,
    faq: [
      ["Should I use ServiceTitan's or Housecall Pro's automatic review request for my HVAC company?", "Use it as the trigger, not as the message. Let the software tell you a job closed, then send a personal text from the tech or owner with the customer's first name, the job and one Google review link, timed for the morning after night calls and installs."],
      ["Why don't my HVAC customers answer the automatic review text?", "Usually because it reads like every other automated message they get in peak season, it can arrive at the wrong hour, and maintenance members see the same words after every visit. A short personal text with a photo and the job named gets read as a message from a person."],
      ["What is the best text to ask an HVAC customer for a Google review?", "Their first name, your first name, what you fixed or installed, one line about how it ended (the house is warm again) and your direct Google review link. Send it the morning after night calls and installs, and offer nothing for the review."],
    ],
  },

  // ---------------------------------------------------------------- PLUMBERS
  "how-to-get-more-google-reviews-for-plumbers": {
    section: `
<h2>Jobber already texts your plumbing customers for a review. Why does the count barely move?</h2>
<p>Most plumbing shops already have job software: Jobber, Housecall Pro, ServiceTitan or Workiz. Each of them can send an automatic review request after a job (we cover the setup in our guides to ${A("/guides/jobber-google-reviews", "Jobber")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")}, ${A("/guides/servicetitan-review-requests", "ServiceTitan")} and ${A("/guides/workiz-google-reviews", "Workiz")}). Plenty of plumbers turned it on, watched a trickle of reviews come in, and decided reviews just don't happen in plumbing. They do. The stock text is the weak part: it reads the same for a burst pipe at midnight as it does for a new faucet.</p>

<h3>Why it underperforms for plumbers</h3>
<ul>
<li><strong>Emergency customers don't know you.</strong> They picked you off the map in a panic. The next day, a text from a number they never saved, with a company name they barely remember and a short link, looks a lot like spam. Many people don't tap links from strangers.</li>
<li><strong>It follows the paperwork, not the customer.</strong> If the plumber closes the job from the truck at midnight, the text goes at midnight. If the office closes weekend jobs in a batch on Monday, the Saturday night leak gets asked two days late, after the relief has worn off.</li>
<li><strong>It lands on the wrong day for water heaters.</strong> Install day is the day of the cold shower and the old tank in the driveway. A request that fires when that job closes catches them at the worst moment.</li>
<li><strong>Property managers get buried.</strong> A manager with twenty units can get the same text twenty times. After the third one, they stop reading anything from you.</li>
</ul>

${textCompare({
  title: "After a Saturday night leak under the kitchen sink",
  stockFrom: "Sent by the job software, Monday 9:30 am",
  stock: "Harbor Plumbing Co.: Your job is complete. How did we do? Leave us a review here: [link]. Reply STOP to opt out.",
  personalFrom: "From Wes, the plumber who came out, Sunday morning",
  personal: "Hi Marisol, it's Wes from Harbor Plumbing, the one under your kitchen sink last night. The photo is the cracked supply line I pulled out. Floors staying dry? If you have a minute, a Google review would really help us: [Google review link]",
  notes: [
    "Sent the next morning, not two days later",
    "The plumber's name, which she heard at the door",
    "Names the room, the part and the night",
    "A photo of the actual part, so it reads as real",
    "Checks on her before it asks",
  ],
})}

<h3>Keep the software, change the message</h3>
<p>Your software is good at one thing here: knowing a job is done. Let it keep doing that. Change the rest:</p>
<ul>
<li><strong>Send it from the plumber who came,</strong> by first name. On an emergency call, that's the name they heard on the phone or at the door.</li>
<li><strong>Hold late jobs until morning.</strong> Anything that closes after about 9 pm goes out at 8 the next day. Water heaters go out the morning after the first hot shower.</li>
<li><strong>Name the job and the room:</strong> "the supply line under your kitchen sink" beats "your recent service" every time.</li>
<li><strong>Add a photo:</strong> the plumber by the van, or the part they replaced. It shows a real person from the company that came is texting.</li>
<li><strong>One reminder,</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Property managers once per manager,</strong> not once per unit.</li>
<li><strong>Same ask for everyone,</strong> including the drain that clogged again once it's cleared. Google review page only, nothing offered.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC shop, not a plumber, but its list was the same kind of list you have: homeowners the owner had already worked for, who had never been asked for a review. A text with the owner's face and their own first name is what got them to answer.")}

<p>There's more on why stock requests get skipped in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. To have it run for you, see ${A("/marketing/plumbing/review-generation", "review generation for plumbers")}.</p>
`,
    faq: [
      ["Why doesn't my Jobber review request get reviews from plumbing customers?", "Jobber can send the request, but stock wording reads the same for every customer and often arrives from a number an emergency customer never saved. Keep Jobber as the trigger and make the text personal: the plumber's first name, the job, a photo and one Google review link."],
      ["When should an automatic review text go out after an emergency plumbing call?", "Not at midnight when the job closes, and not days later when the office catches up. Hold late jobs until about 8 the next morning, and send water heater requests the morning after the first hot shower."],
      ["What is the best text to ask a plumbing customer for a Google review?", "Name them, name the job and where it was (the leak under the kitchen sink), say who you are, and add one direct Google review link. A photo of the plumber or the part you replaced shows a real person sent it."],
    ],
  },

  // ---------------------------------------------------------------- ELECTRICIANS
  "how-to-get-more-google-reviews-for-electricians": {
    section: `
<h2>Your invoice already asks for a review. Why do so few electrical customers leave one?</h2>
<p>Most electrical contractors already send quotes and invoices from software, usually Jobber, Housecall Pro or ServiceTitan. All three can send an automatic review request after a job (our guides to ${A("/guides/jobber-google-reviews", "Jobber")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")} and ${A("/guides/servicetitan-review-requests", "ServiceTitan")} cover how). So the request often goes out already. What goes out is a generic line that asks the customer to rate their experience, and that's a hard question when the work is hidden behind a panel cover.</p>

<h3>Why the stock request struggles in electrical work</h3>
<ul>
<li><strong>It's timed to the invoice, not the inspection.</strong> On a panel or service upgrade, the bill can go out before the inspector signs off or the utility reconnects. A review request that arrives then asks the customer to judge a job that isn't finished in their eyes.</li>
<li><strong>"Rate your experience" gives them nothing to say.</strong> The customer never saw the burnt connection or the new breakers. A text that doesn't tell them what was done leaves them with "it works, I guess", and most people won't write that.</li>
<li><strong>Builders and GCs get it on every house.</strong> One builder contact can get the same stock text for every job you close for them. They learn to ignore it fast.</li>
<li><strong>Some customers don't read texts from numbers they don't know.</strong> Older homeowners in particular. A request sent from an unknown number, with no name on it, never gets opened.</li>
</ul>

${textCompare({
  title: "After a panel upgrade passes inspection",
  stockFrom: "Sent with the final invoice, before the inspection",
  stock: "Thanks for your business! Your invoice from Keystone Electric is ready. We'd love your feedback: [link]",
  personalFrom: "From Owen, the electrician, the day it passed",
  personal: "Hi Denise, it's Owen from Keystone Electric. Good news: the inspector signed off on your new panel this morning, so you're all set. The photo is the finished panel with every breaker labeled. If you're happy with the work, would you leave us a Google review? [Google review link]",
  notes: [
    "Sent the day the inspection passed, not with the bill",
    "Tells her what was done, in plain words",
    "A photo of the finished panel she'll never open herself",
    "From the electrician who did the job",
    "Asks for a review, not for what to put in it",
  ],
})}

<h3>Fix it without throwing the software away</h3>
<p>Keep your software for scheduling, invoicing and knowing when a job is closed. Change who the request is from, what it says and when it goes:</p>
<ul>
<li><strong>Trigger on done, not billed.</strong> If your software can only send on the invoice, send the review text yourself when the inspection passes. It's the one text the customer is already waiting for.</li>
<li><strong>From the electrician who did the work,</strong> by first name, from a number the customer has seen.</li>
<li><strong>Say what you did:</strong> the panel, the circuit, the EV charger, and whether it passed inspection. That gives them words for a review without you telling them what to write.</li>
<li><strong>Add a photo:</strong> the labeled panel, the new charger on the garage wall, or the electrician. Invisible work becomes something they can see.</li>
<li><strong>One reminder,</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Builders and GCs once per contact.</strong> Everyone else, every job, asked the same way, including the job whose first inspection failed. Google review page only.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, a trade where customers rarely look at the equipment, much like yours. What moved the count wasn't new software. It was who the text came from and how personal it looked.")}

<p>Read more in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, or see ${A("/marketing/electricians/review-generation", "review generation for electricians")} to have us run it.</p>
`,
    faq: [
      ["Should I use my software's automatic review request as an electrician?", "Use it to know when a job is done, but check when it fires. On permitted work the invoice can go out before the inspection passes, and the better moment is the day the inspector signs off, with a personal text that says so."],
      ["What should a review request text from an electrician say?", "The customer's first name, who you are, what you did in plain words (a new panel, a rewired kitchen circuit), the inspection result if there was one, and your direct Google review link. Don't ask them to mention your license or your electrician's name."],
      ["Why do so few customers answer my electrical company's review texts?", "Most automatic texts ask people to rate their experience and nothing else, and customers can't judge wiring they never saw. Telling them what was fixed and that it passed inspection gives them something to say."],
    ],
  },

  // ---------------------------------------------------------------- ROOFERS
  "how-to-get-more-google-reviews-for-roofers": {
    section: `
<h2>Why does a canned review text fall flat after a new roof?</h2>
<p>Most roofing companies already run jobs through software: JobNimbus, AccuLynx, Jobber, or invoices out of QuickBooks. Jobber can send an automatic review request (see our ${A("/guides/jobber-google-reviews", "Jobber reviews guide")}). If yours sends one too, look at what it actually says. It's usually a generic line from the company, the same for a flashing repair and a full tear-off, and for a purchase this big that falls flat.</p>

<h3>Why the stock text misses in roofing</h3>
<ul>
<li><strong>It's tied to money, and roofing money is slow.</strong> On insurance jobs, the last check can come weeks or months after the walkthrough. If the request waits for "paid in full", it lands long after the homeowner stopped thinking about the roof. If it rides on an emailed invoice, it sits under the balance due.</li>
<li><strong>It comes from the company, not the rep.</strong> The homeowner spent weeks with one person. A text signed with the company name, from an office number, doesn't feel like it's from anyone they know.</li>
<li><strong>After a storm it looks like a canvasser.</strong> The neighborhood is full of roofers' flyers, door knocks and texts. A short message with a company name and a link blends right in.</li>
<li><strong>It never reaches your old customers.</strong> Automatic requests only fire on new jobs. The homeowners you roofed three or five years ago, your biggest unasked list, never get one.</li>
</ul>

${textCompare({
  title: "The evening after a full replacement",
  stockFrom: "Sent by the office system when the invoice was paid, 7 weeks later",
  stock: "Hi, thank you for choosing Copperline Roofing. Please take a moment to share your experience with us: [link]",
  personalFrom: "From Heather, the project manager, the evening of the walkthrough",
  personal: "Hi Victor, it's Heather from Copperline. First photo is the crew finishing up Thursday, second is the house from the street. We swept the driveway twice for nails, and your warranty papers are in the folder on the counter. If you're happy with how it went, a Google review would mean a lot: [Google review link]",
  notes: [
    "Sent the night of the walkthrough, not when the check cleared",
    "From the person he dealt with for weeks",
    "Photos of the crew and the finished house",
    "Mentions the cleanup and the warranty, his two worries",
    "Clearly from his roofer, not a storm canvasser",
  ],
})}

<h3>How to fix it and keep your roofing software</h3>
<p>Your software knows where every job stands. Use that, but change who the request comes from, what it says and when it goes:</p>
<ul>
<li><strong>Trigger on the walkthrough, not the payment.</strong> If your tool can only send on "paid", send the review text yourself the evening of the final walkthrough.</li>
<li><strong>From the rep or project manager,</strong> by first name, from the number the homeowner has been texting all along.</li>
<li><strong>A photo:</strong> the crew on the roof, or the rep in front of the finished house. Not a stock image.</li>
<li><strong>Their name and their job:</strong> tear-off and new shingles, the skylight, the leak over the bedroom. One detail they'll remember.</li>
<li><strong>One reminder,</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Every homeowner asked the same way,</strong> including the one whose claim came in short. One link, to your Google review page, nothing offered.</li>
<li><strong>Then the old list:</strong> one personal text to each past roof customer. That's ${A("/features/review-reactivation", "review reactivation")}, and it's where most of a roofer's reviews are waiting.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company, but its starting point looked like a roofer's: a small list of past customers, fewer than 100, who had never been asked. One personal text each, from the owner, turned that list into 30 reviews.")}

<p>For more on why stock requests get ignored, read ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and to have it done for you, see ${A("/marketing/roofing/review-generation", "review generation for roofers")}.</p>
`,
    faq: [
      ["Should a roofer send the review request when the invoice is paid?", "Usually not. Roofing payments, especially on insurance jobs, can come in weeks or months after the work. Send it the evening of the final walkthrough, from the rep the homeowner knows, with a photo of the finished roof."],
      ["What is the best text to ask a roofing customer for a Google review?", "From the rep or project manager by first name, naming the homeowner, the job and one detail (the cleanup, the warranty folder), with a photo and your direct Google review link. Send one reminder a few days later only if they didn't open it."],
      ["Why doesn't my roofing software's review text get reviews?", "If yours sends one, it probably uses the same words for every job and comes from the company, not the person the homeowner dealt with. After a storm it also blends in with every other roofer's texts. A personal message from the rep stands out."],
    ],
  },

  // ---------------------------------------------------------------- GARAGE DOOR COMPANIES
  "how-to-get-more-google-reviews-for-garage-door-companies": {
    section: `
<h2>Your job app already sent the review link. Why didn't the garage door customer tap it?</h2>
<p>Most garage door companies already dispatch and invoice from software: Housecall Pro, Jobber, ServiceTitan or Workiz. Each of them can send an automatic review request when a job closes (see our guides to ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")}, ${A("/guides/jobber-google-reviews", "Jobber")}, ${A("/guides/servicetitan-review-requests", "ServiceTitan")} and ${A("/guides/workiz-google-reviews", "Workiz")}). So the link usually does go out. It goes out as a generic text that reads the same after every spring, cable and opener, and in this trade generic is a problem.</p>

<h3>Why the stock text gets ignored in garage doors</h3>
<ul>
<li><strong>Your customers are already on guard.</strong> They've heard about the cheap service call that turns into a big bill. A text from a name they don't recognize, with a short link, looks like exactly the kind of message they've learned not to tap.</li>
<li><strong>They may not remember your name.</strong> They called the first company that looked right while the car was stuck inside. With look-alike names in many areas, a text signed only with a company name leaves them asking: was that the company that came?</li>
<li><strong>It arrives hours after the driveway.</strong> On a five-call day, techs often close jobs in a batch at night. The review text lands at 7 pm, long after the test run that made the customer happy.</li>
<li><strong>It says nothing they care about.</strong> Not the spring, not the tech, not that the price matched the quote. Those are the things they'd write about, and the text doesn't remind them.</li>
</ul>

${textCompare({
  title: "Before the truck leaves after a broken spring",
  stockFrom: "Sent when the job was closed that night",
  stock: "Thanks for choosing Eastgate Garage Doors! Tell us about your visit today: [link]",
  personalFrom: "From Tyrell, the tech, at the end of the driveway",
  personal: "Hi Lorraine, it's Tyrell from Eastgate Garage Doors. Just pulled out of your driveway. That's me with your snapped spring. Door's balanced and the safety reverse works. Thanks for waiting on us with the car stuck inside. If you have a minute, a Google review helps a lot: [Google review link]",
  notes: [
    "Sent while the door is still working in front of her",
    "The tech's name and face, the one she just met",
    "Names the spring and the stuck car",
    "Direct link, so the review can't land on a look-alike",
    "Short enough to read at the curb",
  ],
})}

<h3>Change the message, not the software</h3>
<p>Your software already knows when a job is done. Keep it as the trigger and change the rest:</p>
<ul>
<li><strong>Close the job in the driveway.</strong> If the review text fires on job close, have techs close it right after the test run, not at the end of the day.</li>
<li><strong>From the tech by first name,</strong> with a photo of them, the old spring or the truck the customer just watched leave.</li>
<li><strong>Name the job:</strong> the spring, the cable, the new opener paired to their car. New doors get their text the next day, with a photo from the street.</li>
<li><strong>Your own direct Google review link,</strong> never "find us on Google". That's how reviews stay on your real profile.</li>
<li><strong>One reminder,</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Everyone asked the same way,</strong> including the customer whose second spring broke a month later, once it's fixed. Nothing offered for a review.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, but the problem it solved is yours too: making a review text look like it came from a real person, not a system. A photo of the owner with the customer's first name on it is hard to mistake for spam.")}

<p>More on why stock requests get skipped is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}. To have us send them for you, see ${A("/marketing/garage-door-repair/review-generation", "review generation for garage door companies")}.</p>
`,
    faq: [
      ["Why doesn't my Housecall Pro review request get garage door reviews?", "Housecall Pro can send the request, but a stock text from a name many customers don't remember is easy to skip, and if techs close jobs at the end of the day it arrives hours after they left. Keep it as the trigger, but have the text come from the tech by first name, with a photo, before the truck leaves the street."],
      ["What is the best text to ask a garage door customer for a Google review?", "Their first name, the tech's first name, the part you replaced and your direct Google review link, sent before the truck leaves. A photo of the tech or the old spring shows it's a real message from the company that just came."],
      ["Should garage door techs close the job in the driveway?", "Yes, if your software sends the review request when the job closes. Closing it right after the test run means the text lands while the door is working and the relief is fresh."],
    ],
  },

  // ---------------------------------------------------------------- PEST CONTROL
  "how-to-get-more-google-reviews-for-pest-control": {
    section: `
<h2>Your pest control software texts after every service. Is that why members stopped answering?</h2>
<p>Most pest control companies already route and bill from software, often GorillaDesk, PestPac or Jobber. Jobber can send an automatic review request (our ${A("/guides/jobber-google-reviews", "Jobber reviews guide")} covers it), and if yours sends one too, it's usually a generic text that goes out after a visit. In most trades that's a missed chance. In pest control, where the same customer sees you four or twelve times a year, it can work against you.</p>

<h3>Why the stock text backfires in pest control</h3>
<ul>
<li><strong>It repeats every visit.</strong> If the request fires on every completed service, a quarterly member gets the same words four times a year, and a monthly one twelve. They learn to ignore it, and then they ignore you when you really do want a review.</li>
<li><strong>It comes before the result.</strong> A new customer's first treatment closes, the text goes out, and that night they still see ants. You've asked them to rate a promise.</li>
<li><strong>It can say too much.</strong> If your template fills in the service name from the job, a lock-screen preview might show the pest. Check exactly what your software puts in that text.</li>
<li><strong>It looks like paperwork.</strong> It lands in the same thread as the "tech on the way" notice and the service report. One more system message, easy to swipe away.</li>
<li><strong>It leaves out the person they trust.</strong> Members have let the same tech into their yard for years. The stock text is signed by the company.</li>
</ul>

${textCompare({
  title: "A plan member's first review request in two years",
  stockFrom: "Sent after every quarterly visit",
  stock: "Your service is complete. Thank you for being a valued Greenway Pest Solutions customer! Review us: [link]",
  personalFrom: "From Hector, her tech, once a year",
  personal: "Hi Naomi, it's Hector from Greenway, your tech for the last two years. That's me at your side gate last week. Everything looked clean on this visit. We've never asked before: would you leave us a short Google review? [Google review link]",
  notes: [
    "Sent once a year, not after every visit",
    "From the tech she already knows, with his photo",
    "Never names a pest, so the lock screen stays private",
    "Mentions her home and the last visit",
    "Says plainly it's the first time asking",
  ],
})}

<h3>Fix it and keep your pest control software</h3>
<p>Your software is still the best record of who you serve and when. Keep it for that, and change who asks, what they say and how often:</p>
<ul>
<li><strong>Stop the every-visit text.</strong> If your software can't limit requests to once a year per customer, turn the automatic one off and send from your customer list instead.</li>
<li><strong>Ask at the right point:</strong> new customers after the follow-up visit, when the results show. Members once a year, after a visit where the tech caught something early.</li>
<li><strong>From the tech they know,</strong> by first name, with a photo of that tech. For a member, that face does more than any wording.</li>
<li><strong>Discreet words:</strong> their name and the visit, never the pest.</li>
<li><strong>One reminder,</strong> a few days later, only to people who didn't open the link.</li>
<li><strong>Every customer asked the same way,</strong> including the one whose ants came back, once it's handled. Google review page only, and no free visit or discount for a review.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company, not a pest control shop, but the method carries straight over to a member list: ask each customer once, personally, with a photo, and send one reminder only to people who hadn't clicked. That's how its past customers turned into 30 reviews.")}

<p>For more on why stock requests get ignored, read ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and to have it run for you, see ${A("/marketing/pest-control/review-generation", "review generation for pest control companies")}.</p>
`,
    faq: [
      ["Should I let my pest control software send a review request after every service?", "No. A quarterly member would get the same text four times a year and learn to ignore it. Ask new customers once results show and members once a year, from the tech they know."],
      ["What is the best text to ask a pest control customer for a Google review?", "From the tech by first name, with their photo, naming the customer and the visit but never the pest. Add one direct Google review link, and if it's the first time you've asked, say so."],
      ["Why do pest control customers ignore review request texts?", "Because the request usually arrives with the service notice and receipt, reads the same every visit and can come before the treatment has had time to work. A once-a-year personal text from their tech gets read."],
    ],
  },
};
