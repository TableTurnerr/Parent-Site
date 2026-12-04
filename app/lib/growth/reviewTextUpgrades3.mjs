// Review-text upgrades, batch 3 (2026-12-04): one trade-specific section per "how to get more Google reviews for <trade>"
// guide, for remodelers, pressure washing, holiday lighting, cleaning businesses and deck builders. Owner request
// (2026-12-04): most owners already have job or invoicing software that sends a generic review text; explain why it
// underperforms in each trade, how to fix it without dropping the software, and show the Cooling Comfort strategy and photo.
// Each section is inserted by applyReviewTextUpgrade() (reviewTextKit.mjs) before the guide's closing "How we automate" part.
// Sources used: app/lib/growth/batch/guides-reviews-trades.mjs (so nothing here repeats the guides),
// app/lib/growth/reviewTextKit.mjs, app/(marketing)/results/cooling-comfort-google-reviews/page.tsx, and
// research/OWNER-FACTS.md for every fact about TableTurnerr. No outside statistics are used. A product is only said to have
// an automatic review request when it is Jobber or Housecall Pro; for every other tool the text says "if yours sends one".
// All names and companies in the example texts are made up.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

export const reviewTextUpgrades3 = {
  // ------------------------------------------------------------------ Remodelers
  "how-to-get-more-google-reviews-for-remodelers": {
    section: `
<h2>Why does a remodel client who loved the project ignore the automatic review text?</h2>
<p>Most remodelers already run the business on software: Buildertrend, JobTread or CoConstruct for the project, QuickBooks for the invoices. Smaller shops doing bath refreshes and flooring often use Jobber or Housecall Pro, and both can send an automatic review request when a job closes (see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")} and ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")}). If yours sends one, it's a generic text that reads the same for a tile repair as for a six-month kitchen.</p>

<h3>Why the stock text falls flat on a remodel</h3>
<ul>
<li><strong>It's tied to money, not to the moment.</strong> The trigger is usually the final invoice or the project being closed. On a remodel, that can land weeks after the client's best day in the new room, or before the last punch-list item is done.</li>
<li><strong>It arrives with the bill.</strong> A review ask in the same breath as the biggest payment of the year reads like part of the paperwork.</li>
<li><strong>The relationship was personal, the text isn't.</strong> For months the client texted the owner or the project manager by name. Then an unsigned message shows up from a number they never saved.</li>
<li><strong>It knows nothing about the job.</strong> No mention of the kitchen, the backordered cabinets, the heated floor or the crew. Nothing in it reminds them why they were happy.</li>
</ul>

${textCompare({
  title: "A kitchen remodel: the stock ask vs the owner's ask",
  stockFrom: "Sent with the final invoice",
  stock: "Thank you for choosing us for your project! We value your feedback. Please take a moment to rate your experience: [link]",
  personalFrom: "From Rob, the owner, a week after the walk-through, with a photo of the finished kitchen",
  personal: "Hi Denise, it's Rob from Hearthstone Remodeling. One week of cooking in the new kitchen! I still think the green backsplash was the right call, even with the two-week wait for the tile. If you're up for it, an honest Google review of the project would mean a lot to me and the crew: [link]. And if a drawer needs adjusting, just text me.",
  notes: [
    "Sent by the person Denise worked with, not a no-reply number",
    "Names her, the kitchen and the tile delay she lived through",
    "Goes a week after the punch list, not with the final bill",
    "A photo of her own finished room, not a logo",
    "One link, straight to the Google review page",
  ],
})}

<h3>Keep the software, change the message</h3>
<p>You don't need to drop your project software. Let it handle the trigger and the timing, and change three things: who the text is from, what it says and when it goes.</p>
<ul>
<li><strong>Trigger on the punch list, not the invoice.</strong> Use the "project closed" or "punch list signed off" status and add about a week before the text goes out.</li>
<li><strong>Send it in the name of the owner or project manager,</strong> from a number the client already knows if you can.</li>
<li><strong>Add a photo:</strong> the finished room, or you standing in it.</li>
<li><strong>Use the first name and one detail of the job.</strong> The room, the material, the problem you solved.</li>
<li><strong>One reminder, only to clients who haven't clicked.</strong> Then stop.</li>
<li><strong>Ask every client the same way,</strong> including the one whose project ran long, and send everyone to the Google review page only. If your tool shows a "how did we do?" screen first and sends only happy clients to Google, turn that off: see ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, not a remodeler, but his starting point looks a lot like yours: a short list of happy past clients who had never been asked. A remodeler's list is short and personal too, which is exactly when a request from a real person works best.")}

<p>The general version of this is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and ${A("/marketing/remodeling/review-generation", "review generation for remodelers")} shows how we run it for you.</p>
`,
    faq: [
      ["Should a remodeler use the review request built into their project software?", "Use it for timing if yours sends one, but rewrite it. It should come from the owner or project manager, name the room, and go about a week after the punch list closes, not with the final invoice."],
      ["Why don't remodel clients leave a review after the final invoice?", "The request arrives with the bill, from a number they don't know, in words that could be about any job. Send it on its own, a week later, in the name of the person they worked with."],
      ["What's the best text to ask a remodel client for a Google review?", "A short note from the person they worked with: their first name, the room, one thing that happened on the job, a photo of the finished space and one link to your Google review page. Offer nothing in return."],
    ],
  },

  // ------------------------------------------------------------------ Pressure washing
  "how-to-get-more-google-reviews-for-pressure-washing": {
    section: `
<h2>Your scheduling app sends a review link after every wash. Why are you still stuck at a handful of reviews?</h2>
<p>Most pressure washing companies book and bill through software. Jobber and Housecall Pro both can send an automatic review request when you mark a job done (our guides on ${A("/guides/jobber-google-reviews", "Jobber")} and ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")} show where). Plenty of washers quote with ResponsiBid and invoice from QuickBooks, and if yours sends a review request too, it's the same story: one generic text that reads the same for a roof soft wash as for a dumpster pad.</p>

<h3>Why the stock text underperforms in pressure washing</h3>
<ul>
<li><strong>It has no picture.</strong> Your best argument is the before-and-after, and the stock text leaves it out. A customer who wasn't home gets a request to review something they haven't seen yet.</li>
<li><strong>It fires in the driveway.</strong> The tech taps "complete" while the siding is still wet, so the ask arrives before the surface looks its best.</li>
<li><strong>It rides with the invoice and the upsell.</strong> Payment link, "add gutter cleaning", "book next spring" and "review us" in one thread looks like a sales message.</li>
<li><strong>They may not know your name.</strong> Many customers booked from a door hanger or a quote form. A text from a number they never saved, signed with a business name they half remember, gets swiped away.</li>
<li><strong>Yearly customers get it every year,</strong> word for word, and stop reading it.</li>
</ul>

${textCompare({
  title: "A driveway and walkway wash: the stock ask vs the owner's ask",
  stockFrom: "Sent by your job app when the tech taps complete",
  stock: "Your service is complete and your invoice is ready. We'd love your feedback! Leave us a review here: [link]",
  personalFrom: "From Tony, the owner, before leaving the driveway, with a before-and-after photo",
  personal: "Hi Carla, Tony from Clearwater Pressure Washing. Here's your driveway this morning and right now. That oil spot by the garage came up more than I expected. If you have a minute, an honest Google review helps a small crew like ours a lot: [link]. Thanks for having us out.",
  notes: [
    "The before-and-after does the convincing, not the words",
    "Names Carla, the driveway and the oil spot she cared about",
    "Signed by a person she can picture, not a business account",
    "No invoice, no upsell, no next-year offer in the same text",
    "One link to the Google review page",
  ],
})}

<h3>How to fix it without ditching your software</h3>
<p>Keep the app doing what it's good at: knowing when each job is done. Change who the text is from, what it says and when it goes.</p>
<ul>
<li><strong>Time it by surface.</strong> Flatwork can go when you leave. For house washes, if your app lets you set a delay, use it so the text lands the next morning, once the siding is dry.</li>
<li><strong>Attach the photo pair</strong> every time, same angle, taken before you pull away.</li>
<li><strong>Write it as the owner or the tech,</strong> with the customer's first name and the surface you cleaned.</li>
<li><strong>Send it on its own,</strong> not in the invoice thread and not with a booking offer.</li>
<li><strong>Remind once, only the people who haven't clicked.</strong> Yearly customers who already reviewed don't get asked again.</li>
<li><strong>Every customer gets the same ask,</strong> plain driveways included, and every link goes to your Google review page.</li>
</ul>

${ccProof("Cooling Comfort fixes air conditioners in Inglewood, CA, but what worked for him suits a visual trade like yours: one photo made for one customer, with their first name on it, sent in the owner's name. For a pressure washer, that photo can be you, or their clean driveway next to the dirty one.")}

<p>More on why the stock text gets ignored is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and ${A("/marketing/pressure-washing/review-generation", "review generation for pressure washing companies")} shows how we handle it for you.</p>
`,
    faq: [
      ["Why doesn't my Jobber review request get pressure washing reviews?", "It goes out the moment the job is marked done, often before the surface is dry or the customer is home, with no photo and the same words for everyone. Send a before-and-after photo, the customer's first name and the surface you cleaned, in your own name."],
      ["Should I send the review request with the invoice?", "No. Send it as its own message. A review ask next to a payment link or a next-season offer reads like a sales text, and it can look like the booking depends on the review."],
      ["What's the best text to ask for a review after a pressure washing job?", "A before-and-after photo, a line that names the customer and the surface, one detail from the job and one link to your Google review page. Keep it short and offer nothing in return."],
    ],
  },

  // ------------------------------------------------------------------ Holiday lighting
  "how-to-get-more-google-reviews-for-holiday-lighting": {
    section: `
<h2>Your software sends the review text when the install is marked done. Why is that the wrong moment?</h2>
<p>Most lighting companies run the season on software: Jobber for scheduling installs and takedowns, QuickBooks for invoices and deposits. Jobber can send an automatic review request when a job is closed (see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}), and if your other tools send one, it works the same way. It's a generic text that reads the same for a single roofline as for a whole yard of wrapped trees.</p>

<h3>Why the stock text misses in holiday lighting</h3>
<ul>
<li><strong>It goes out in daylight.</strong> The crew closes the job at 2 pm. The homeowner gets a request to review lights they haven't seen turned on.</li>
<li><strong>December phones are full.</strong> Delivery updates, school events, party invites, store promos. A plain text from a number they never saved disappears in a day.</li>
<li><strong>It can fire twice with the same words.</strong> Install and takedown are often two separate jobs in the software, so the customer gets the same stock text in December and again in January. Your one reminder is spent on a copy.</li>
<li><strong>Returning customers get it every season,</strong> even the ones who reviewed you two years ago.</li>
<li><strong>It never mentions the house.</strong> Lighting customers bought a picture in their head. The stock text doesn't show it.</li>
</ul>

${textCompare({
  title: "Switch-on night: the stock ask vs the owner's ask",
  stockFrom: "Sent when the install job is closed, mid-afternoon",
  stock: "Hi! Your appointment has been completed. How did we do? Tap here to review us: [link]",
  personalFrom: "From Kelsey, the owner, at 5:15 pm on switch-on night, with a photo of the house lit",
  personal: "Hi Marcus, Kelsey from Bright Eaves Lighting. Your house just came on, and the warm white on the two maples out front turned out even better than the mockup. That's the view from the street. If you like it, a quick Google review helps families find us next fall: [link]. If a strand goes dark, text me and we'll fix it.",
  notes: [
    "Sent at dusk, when the lights come on, not when the crew leaves",
    "A photo of his own house lit up, from the street",
    "Names Marcus and the two maples he asked for",
    "Signed by the owner, with a promise to fix any dark strand",
    "One link to the Google review page, nothing offered for it",
  ],
})}

<h3>Keep the software, move the moment</h3>
<p>Your job software still knows every install and takedown date. Use it for that, and change who the text is from, what it says and when it goes.</p>
<ul>
<li><strong>Schedule the ask for switch-on time,</strong> not for when the job is closed. If your tool can't delay a message, send it from your own list each evening.</li>
<li><strong>Add a night photo</strong> of their house, or of you and the crew in front of it.</li>
<li><strong>First name and one detail:</strong> the trees, the wreaths, the color they picked.</li>
<li><strong>Turn the automatic request off on takedown jobs.</strong> Use your own takedown text as the one reminder, and only for customers who haven't clicked.</li>
<li><strong>Skip customers who already reviewed,</strong> and ask everyone else the same way, including the house that had a section go dark.</li>
<li><strong>Google review page only.</strong> One link, nothing else.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, yet his request looked a lot like a lighting company's should: a holiday photo of the owner and his twins with the customer's first name on it. Your version is the same idea, with your own face or the customer's house lit up at dusk.")}

<p>The full reasoning is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and ${A("/marketing/holiday-lighting/review-generation", "review generation for holiday lighting installers")} shows how we set it up for your season.</p>
`,
    faq: [
      ["Should I use my software's automatic review request for holiday lighting jobs?", "Only if you can move it to switch-on time and rewrite it. A stock text sent when the crew closes the job reaches people before they've seen the lights on, and it may fire again on the takedown job with the same words."],
      ["Why didn't my customers review after the lights went up?", "Usually because the request came in daylight, from a number they didn't know, in the busiest week of their year. Send it at dusk on switch-on night, with a photo of their house lit and your name on it."],
      ["What's the best text to ask for a review after a holiday light install?", "A short dusk text with a night photo of their house, their first name, one detail of the display and one link to your Google review page. Add that you'll fix any dark section, and offer nothing for the review."],
    ],
  },

  // ------------------------------------------------------------------ Cleaning businesses
  "how-to-get-more-google-reviews-for-cleaning-businesses": {
    section: `
<h2>Your booking software texts clients after the clean. Why do so few of them leave a Google review?</h2>
<p>Most cleaning companies book, charge and remind clients through software: Jobber, ZenMaid, Launch27 and others. Jobber can send an automatic review request after a visit (see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}), and if your booking tool sends one too, it's a generic text that reads the same for a first deep clean as for the fortieth biweekly visit.</p>

<h3>Why the stock text doesn't work for cleaning clients</h3>
<ul>
<li><strong>Recurring clients get it again and again.</strong> If the request goes out after every visit, a biweekly client sees the same words every other week. They learn to ignore it within a month, and your one real chance to ask is gone.</li>
<li><strong>The trust is with the cleaner, not the company.</strong> Clients know Rosa, who has their key. The stock text is signed by a business name and never mentions her.</li>
<li><strong>It lands before they walk in.</strong> The job closes at 1 pm while the client is at work. The best moment, walking into a clean house that evening, is hours later.</li>
<li><strong>It sits among receipts.</strong> "Your cleaner is on the way", "your card was charged", "rate your visit": all from the same number, all automatic.</li>
<li><strong>Private clients feel pushed.</strong> Some people don't want it public that they have a cleaner. One polite ask is fine. A text after every clean starts to feel like pressure.</li>
</ul>

${textCompare({
  title: "A first deep clean: the stock ask vs the owner's ask",
  stockFrom: "Sent by your booking software after every visit",
  stock: "Thanks for booking with us! Your opinion matters to us. Please review your recent cleaning: [link]",
  personalFrom: "From Grace, the owner, at 6 pm, with a photo of the two cleaners (with their OK)",
  personal: "Hi Jordan, it's Grace from Tidy Nest. Rosa and Lupe did your first deep clean today, and Rosa says the oven put up a real fight! Hope it felt good walking in tonight. If you have a minute, an honest Google review helps other families find a cleaner they can trust: [link]. If we missed a spot, just reply here.",
  notes: [
    "Sent once, after the first clean, not after every visit",
    "Names the two cleaners Jordan will see again",
    "One small true detail from the job: the oven",
    "Timed for the evening, when the client is home",
    "One link to the Google review page",
  ],
})}

<h3>Fix it inside the software you already use</h3>
<p>Your booking tool is good at knowing when a client's first clean is done, or when they hit their fourth visit. Keep it for that, and change who the text is from, what it says and when it goes.</p>
<ul>
<li><strong>Turn off the after-every-visit request</strong> for recurring clients. Ask each client once: after the first deep clean, or after the third or fourth recurring visit.</li>
<li><strong>Send it in the owner's name,</strong> and name the cleaner the client knows.</li>
<li><strong>Add a photo</strong> of the team (with their OK), or the owner. Many clients don't want photos of inside their home, so a face works better than a room.</li>
<li><strong>Send it in the evening,</strong> after they've walked in.</li>
<li><strong>One reminder, only to clients who haven't clicked.</strong> Clients who say they'd rather not post are thanked and left alone.</li>
<li><strong>Same ask for every client,</strong> one-time move-outs included, and the link goes to your Google review page only.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA, but the reason his request worked matters even more in cleaning: it came from a real person, the owner they had hired, with a photo and their first name. In your business, that person is the owner or the cleaner who has been in their home.")}

<p>More on this is in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, and ${A("/marketing/cleaning-services/review-generation", "review generation for cleaning businesses")} shows how we run it for you.</p>
`,
    faq: [
      ["Should my cleaning software send a review request after every visit?", "No. Recurring clients stop reading a text they get every week or two. Ask each client once, after the first deep clean or a few recurring visits, in the owner's name and naming their cleaner."],
      ["Why don't recurring cleaning clients leave Google reviews?", "Usually they were asked too often by an automated text, or never asked by a person. One personal message that names their cleaner, sent in the evening, works far better than a stock text after every clean."],
      ["What's the best text to ask a cleaning client for a Google review?", "A short evening text from the owner: the client's first name, the cleaners' names, one small detail from the clean and one link to your Google review page. Never offer a free clean or discount for it."],
    ],
  },

  // ------------------------------------------------------------------ Deck builders
  "how-to-get-more-google-reviews-for-deck-builders": {
    section: `
<h2>Why doesn't the review text that goes out with your final deck invoice bring in reviews?</h2>
<p>Most deck builders already run jobs on software: Jobber for scheduling and invoicing, Buildertrend on bigger builds, QuickBooks for the books. Jobber can send an automatic review request when a job closes (see ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}), and if your other tools send one, it's the same generic text for a board replacement and a two-level composite deck with lighting.</p>

<h3>Why the stock text misses on a deck build</h3>
<ul>
<li><strong>It goes out before anyone has stood on the deck with a drink.</strong> The trigger is the final payment or the job closing, often on inspection day. The family hasn't had their first weekend out there yet.</li>
<li><strong>It shows up among the paperwork.</strong> Change orders, permit updates, the final invoice, then "rate your service". It reads like one more form.</li>
<li><strong>It ignores the season.</strong> A deck finished in late October gets the same instant text as one finished in June. Nobody is out on a new deck in a November rain.</li>
<li><strong>It leaves out the best photo you have.</strong> A new deck at sunset sells itself, and the stock text has no picture at all.</li>
<li><strong>The client knew your lead carpenter for weeks.</strong> The text is signed by the company, from a number they never saved.</li>
</ul>

${textCompare({
  title: "A composite deck build: the stock ask vs the crew lead's ask",
  stockFrom: "Sent with the final invoice on inspection day",
  stock: "Your project is complete! We hope you enjoyed working with us. Please share your experience: [link]",
  personalFrom: "From Luis, the lead carpenter, the Monday after, with a sunset photo of the deck",
  personal: "Hi Natalie, it's Luis from Cedar Ridge Decks. Here's your deck Friday evening, right after we wired the last stair light. Hope the first cookout went well and the kids found the new steps down to the yard. If you have a minute, an honest Google review helps other families planning a deck: [link]. Anything loose, text me.",
  notes: [
    "Sent after the first weekend on the deck, not on inspection day",
    "From the lead carpenter she met every morning",
    "Names Natalie, the stair lights and the steps to the yard",
    "A sunset photo of her own deck",
    "One link to the Google review page",
  ],
})}

<h3>How to fix it and keep your software</h3>
<p>Keep the software for what it does well: knowing when the final inspection passed. Change who the text is from, what it says and when it goes.</p>
<ul>
<li><strong>Trigger on the inspection, send after the weekend.</strong> If your tool lets you set a delay, aim for the Monday after the first weekend on the deck.</li>
<li><strong>Plan for late-season builds.</strong> For decks finished in late fall, ask after the walk-through and save your one reminder for the first warm weekend in spring.</li>
<li><strong>Send it as the owner or the lead carpenter,</strong> with a photo of the finished deck or the crew on it.</li>
<li><strong>Use the first name and one detail:</strong> the material, the lights, the stairs, the railing they picked.</li>
<li><strong>One reminder, only to clients who haven't clicked.</strong></li>
<li><strong>Ask every client the same way,</strong> including the build that ran long, and link to your Google review page only.</li>
</ul>

${ccProof("Cooling Comfort is an HVAC company in Inglewood, CA. Like most deck builders, he had a short list of past customers who had never been asked, and fewer than 100 names was enough. For you, that list is the last two seasons of decks.")}

<p>For the bigger picture, read ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}, or see ${A("/marketing/deck-builders/review-generation", "review generation for deck builders")} to have us run it for you.</p>
`,
    faq: [
      ["Why doesn't my Jobber review request get deck reviews?", "It usually goes out with the final invoice, before the family has used the deck, with no photo and the same words as every other job. Send it the Monday after their first weekend on the deck, with a photo, from the person who built it."],
      ["When should the automatic review text go out after a deck build?", "After the final inspection and the first weekend on the deck, not on inspection day. For decks finished late in the fall, ask after the walk-through and save the one reminder for spring."],
      ["What's the best text to ask a deck client for a Google review?", "A short text from the owner or lead carpenter with a photo of their deck, their first name, one detail of the build and one link to your Google review page. Offer nothing in return."],
    ],
  },
};
