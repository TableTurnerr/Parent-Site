// "How to get more Google reviews for <trade>" guides (added 2026-12-01). Targets searches like
// "how to get more google reviews for my handyman business". These add to the general guides
// (/guides/how-to-get-more-google-reviews, /guides/ask-past-customers-for-google-reviews) instead of repeating them:
// each page gives the review moments, scripts, objections, reply cases and mistakes that are specific to one trade.
// Shared pieces (past-customer method, rules, replies, our service) are built once below; the trade parts are written
// per trade. Facts about TableTurnerr only from OWNER-FACTS.md: Google-only requests, no gating, no incentives, free NFC
// review cards, integrations, Presidential Roofing 27 -> 43 in 20 days, Cooling Comfort 30 reviews in 25 days from
// fewer than 100 past customers. Prices only via {{PRICE:<key>}}.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}">${text}</a>`;

const rows = (list) => list.map(([m, how, why]) => `<tr><td>${m}</td><td>${how}</td><td>${why}</td></tr>`).join("\n");
const lis = (list) => list.map(([h, t]) => `<li><strong>${h}</strong> ${t}</li>`).join("\n");

const page = (t) => ({
  slug: `how-to-get-more-google-reviews-for-${t.key}`,
  path: `/guides/how-to-get-more-google-reviews-for-${t.key}`,
  title: t.title,
  description: t.description,
  h1: t.h1,
  lede: t.lede,
  eyebrow: t.eyebrow,
  readMinutes: 8,
  article: { date: DATE },
  ctaTitle: t.ctaTitle,
  content: `
<div class="callout"><p><strong>Short version:</strong> ${t.short}</p></div>

<h2>Why Google reviews matter for ${t.plural}</h2>
${t.why}

<h2>The best moments to ask in a ${t.single} job</h2>
<p>${t.momentsIntro}</p>
<table>
<thead><tr><th>Moment</th><th>How to ask</th><th>Why it works</th></tr></thead>
<tbody>
${rows(t.moments)}
</tbody>
</table>
<p>Whatever the moment, send people straight to the review box with your direct link. Get it from your Google Business Profile (choose <em>Ask for reviews</em>) or with our ${A("/tools/google-review-link-generator", "Google review link generator")}.</p>

<h2>Scripts you can use this week</h2>
<p>Swap in your names, the job and your link. One link, no offer of any kind.</p>
${t.scripts.map(([label, text]) => `<h3>${label}</h3>\n<div class="callout"><p>${text}</p></div>`).join("\n")}
<h3>What customers say, and what to say back</h3>
<ul>
${lis(t.objections)}
</ul>
<p>More wording for other situations is in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Getting your past customers to review</h2>
${t.past}
<p>Text about 15 a day, newest first, with their name, the job and one link, and send one reminder after a few days. Keep everyone on the list: if someone has an open problem, fix it first, then ask. Texting from software needs a registered number (10DLC). The full walkthrough is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}, or our ${A("/features/review-reactivation", "review reactivation campaign")} does it for you.</p>

<h2>What makes a ${t.single} review actually help</h2>
<p>${t.helpsIntro}</p>
<ul>
${lis(t.helps)}
</ul>
<p>You can't tell customers what to write or which stars to give. It has to be their review, in their words. What you can do is name the job and the town in your own message, which reminds them of the details, and mention that photos are welcome.</p>

<h2>Replying to ${t.single} reviews</h2>
<p>Reply to every review within a few days. Thank people by first name and mention the job. Bad reviews in this trade tend to be about the same few things:</p>
<ul>
${lis(t.replies)}
</ul>
<p>Stay calm, share no prices or private details, and take the rest offline. Wording for each case is in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>Mistakes to avoid, and the rules</h2>
<ul>
${lis(t.mistakes)}
<li><strong>Only asking the happy ones.</strong> Asking only customers you expect to be pleased is review gating, and Google doesn't allow it. Ask everyone the same way. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Any reward for a review.</strong> Google's policy bans discounts, gift cards, free services and raffle entries in exchange for a review, good or bad. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Reviews from you, your family or your crew,</strong> or reviews you type for a customer. They break Google's rules and get removed.</li>
</ul>

<h2>Set it up in a week</h2>
<ol>
${t.week.map((s) => `<li>${s}</li>`).join("\n")}
</ol>
<p>Not sure how many you need? The ${A("/tools/google-review-calculator", "Google review calculator")} works it out from your current count and rating.</p>

<h2>How we automate it for ${t.plural}</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/services/review-generation", "Google review generation service")} sends a review request by text ${t.auto}, runs a one-time past-customer campaign, sends one reminder and writes replies to your new reviews. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything for a review. New clients get free custom NFC review cards for the ${t.crew} to hand over. It connects to ${A("/integrations/jobber", "Jobber")} (official integration), ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and other job software through Zapier or Make, or we import your customer list. We handle the texting registration.</p>
<p>What it has done for other trades: ${A("/results/presidential-roofing", "Presidential Roofing")} in Utah went from 27 to 43 Google reviews in 20 days, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.</p>
<p>It costs {{PRICE:reviews}}. For a limited time you can get your first 10 Google reviews free. See ${A(`/marketing/${t.trade}/review-generation`, `review generation for ${t.plural}`)} or everything we do for ${A(`/marketing/${t.trade}`, t.plural)}.</p>
`,
  faq: t.faq,
});

const TRADES = [
  // ------------------------------------------------------------------ Handyman
  {
    key: "handyman", trade: "handyman", single: "handyman", plural: "handyman businesses", crew: "you or your techs",
    title: "How to Get More Google Reviews for Your Handyman Business",
    description: "When to ask handyman customers for a Google review, what to text after a honey-do list, how to ask regulars and landlords, and a one-week setup plan.",
    h1: "How to get more Google reviews for your handyman business",
    lede: "A handyman does more small jobs for more people than almost any trade, so you have more chances to ask than most. The catch is that small jobs are easy to forget, for you and for the customer. Here's when to ask, what to say, and how to keep it going without thinking about it.",
    eyebrow: "Handyman reviews",
    ctaTitle: "Want a Google review after every handyman visit?",
    short: "ask at the end-of-visit walk-through, when you show the customer each finished task, then text that evening with the tasks listed and your direct review link. Ask regulars once, not every visit. Ask landlords and property managers once per person, not per unit. Never offer anything for a review.",
    why: `<p>Hiring a handyman means letting a stranger into your house for a job that's too small for a contractor. Homeowners worry about three things: will he show up, does he actually know how to do this, and will he bother with a job this small. A list of recent Google reviews answers all three before they pick up the phone.</p>
<p>Reviews also tell people what you do. Homeowners search for the task ("TV mounting", "drywall patch", "door won't latch"), then read reviews to see if anyone mentions it. A review that says you mounted a TV over the fireplace and hid the cords sells that job better than a line on your website. If you do forty kinds of jobs, you want reviews that mention as many of them as possible, and the only way to get there is to ask after almost every visit. The map side of this is in ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handyman businesses")}.</p>`,
    momentsIntro: "Handyman visits are short and often stack several small tasks. Ask when the customer sees the whole list done, not halfway through.",
    moments: [
      ["End-of-visit walk-through of a honey-do list", "Walk them through each finished task, then ask in person and hand over a review card", "They just watched every item get ticked off. That's the moment of most relief"],
      ["Same evening after a multi-task visit", "A text that lists what you did, plus your review link", "The list reminds them how much got done in one visit"],
      ["Drywall patch or paint touch-up", "Text the next day, once the patch is dry and painted", "Today it's a damp patch. Tomorrow it's a wall they can't tell was damaged"],
      ["Grab bars, railings or safety fixes for an older customer", "Ask in person and leave a printed card with a QR code", "Many older customers won't review from a text, but will from a card later, in their own time"],
      ["A regular's third or fourth visit", "Ask once, in person, then never again", "Regulars are your biggest fans and are almost never asked, because it feels awkward"],
      ["Landlord or property manager after a turnover punch list", "One text to the person who hired you, once the unit is rent-ready", "One review from someone who sends you jobs all year carries weight with other landlords"],
    ],
    scripts: [
      ["In person, at the walk-through", "\"That's everything on the list: the door latches, the faucet's stopped dripping and the TV's up. If you've got a minute this week, a Google review really helps a small shop like mine. This card opens the review page, just tap it with your phone.\""],
      ["Text, the same evening", "\"Hi Karen, it's Dave from Dave's Home Repair. Thanks for having me out today: the bathroom fan, the sticking slider and the garage shelves. If you have a minute, an honest Google review helps neighbors find someone who'll take small jobs: [link]. Thanks!\""],
      ["Text to a regular or a landlord", "\"Hi Tom, Dave here. I've been out to your rentals a few times this year and never asked: would you mind leaving a short, honest Google review? [link]. No worries if not, and thanks for the steady work.\""],
    ],
    objections: [
      ["\"It was only a small job, there's nothing to write.\"", "Small jobs are exactly what people search for. One line about what you fixed is plenty."],
      ["\"I don't have a Google account.\"", "Thank them and leave it. Don't offer to post it for them from your phone."],
      ["\"I'll do it later.\"", "Fine. One reminder text in three days, then stop."],
    ],
    past: `<p>Most handyman businesses have years of one-visit customers from word of mouth, and almost none of them were asked. Start with the last 12 months. Put each regular and each property manager on the list once, not once per job. If your jobs live in a notebook and your text history, go through your paid invoices: that's still a list. If you're ready to move off paper, our ${A("/guides/handyman-software-reviews", "handyman software reviews")} compare the usual options.</p>`,
    helpsIntro: "For a handyman, the best reviews read like a list of jobs the next customer needs done.",
    helps: [
      ["The task.", "\"Hung a heavy mirror\", \"fixed a sagging gate\", \"replaced rotted trim\". Each one tells the next homeowner you do it."],
      ["Showing up and cleaning up.", "For a handyman, \"came when he said and cleaned up after\" is half the decision."],
      ["The town or neighborhood.", "People trust a review from someone near them."],
      ["A photo.", "A mounted TV, a finished patch, a new vanity. Customers can add photos to a Google review if they want to."],
    ],
    replies: [
      ["\"Charged a minimum for a 20-minute job.\"", "Explain your minimum calmly and that it was on the quote, and offer to talk. Don't argue the bill in public."],
      ["\"Late\" or \"didn't show up.\"", "Own it if it's true and say what changed, like a reminder text the day before every visit."],
      ["\"Wouldn't do the electrical\" or \"said it was too small.\"", "Explain what you don't do and why, for example licensing. The next reader sees a careful pro."],
    ],
    mistakes: [
      ["Asking a regular after every visit.", "Once is enough. After that, keep doing good work."],
      ["Typing the review for an older customer on their phone.", "It has to be their own review. Leave a card instead."],
      ["Skipping the visit that went wrong.", "The job where the part didn't fit and you came back to finish it counts too, and often earns the most convincing review."],
    ],
    week: [
      "Open your Google Business Profile, copy your review link, and check that your services list names the tasks you actually do.",
      "Pull every customer from the last 12 months out of your invoices, job app or phone: name, mobile number and what you did.",
      "Text the first 15, newest first, and answer every reply yourself.",
      "Order or print review cards with a QR code. Keep some in the truck and some in your tool bag.",
      "Use the walk-through line on every visit today until it feels normal.",
      "Set your job app, or a phone reminder, to send the same-evening text whenever you close out a visit.",
      "Send reminders to day three's list, text the next 15, and reply to every new review.",
    ],
    auto: "after every visit, with the tasks named",
    faq: [
      ["When should a handyman ask for a Google review?", "At the end-of-visit walk-through, in person, then with a text the same evening that names the tasks. For drywall and paint, wait until the next day when the patch is dry."],
      ["Should I ask repeat customers every time I go out?", "No. Ask a regular once. Asking every visit gets old fast, and Google only shows one review per customer anyway."],
      ["How do I get reviews from older customers who don't text?", "Ask in person and leave a printed card with a QR code, or email the link if they use email. Never write or post the review for them."],
      ["Can I give a discount on the next visit for a review?", "No. Google's policy bans discounts, free services and gifts in exchange for a review, even if you'd give it for any review, good or bad. Ask everyone the same way and offer nothing."],
      ["Can someone handle review requests for my handyman business?", "Yes. We send a request after every visit, run a one-time past-customer campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Fence companies
  {
    key: "fence-companies", trade: "fence-companies", single: "fence", plural: "fence companies", crew: "crew leads",
    title: "How to Get More Google Reviews for Fence Companies",
    description: "When to ask fence customers for a Google review, texts to send with a photo of the finished fence, and how to turn last season's installs into spring reviews.",
    h1: "How to get more Google reviews for your fence company",
    lede: "Fence buyers compare three or four companies and read reviews closely before they let anyone dig along their property line. Most fence companies finish a good install, collect the check and never ask. Here's when to ask on a fence job, what to text, and how to turn last season's installs into reviews this spring.",
    eyebrow: "Fence company reviews",
    ctaTitle: "Want a Google review from every fence install?",
    short: "ask at the final walk-through, when the gates swing and latch, or text a photo of the finished fence with your review link the same evening if the homeowner wasn't home. Ask repair customers the same day. Ask last season's customers before spring. Ask everyone, and never offer anything for a review.",
    why: `<p>A new fence is a big, visible purchase, and the homeowner is choosing who gets to dig holes along their property line. They worry about the price changing after the estimate, the crew hitting a buried line, the fence ending up on the neighbor's side, gates that sag after a year, and a yard left full of dirt and empty concrete bags. Reviews from neighbors who already went through it settle those worries.</p>
<p>Fence buyers also shop by material and style. Someone pricing a cedar privacy fence wants to see that you've built cedar privacy fences near them, not just that you're "a great company". Every install is a chance for a review that names the material, the style and the town. And because most residential demand comes in spring and summer, the reviews you collect in fall and winter are the ones homeowners read when the season opens. The rest of the picture is in our ${A("/blog/fence-company-marketing-guide", "fence company marketing guide")}.</p>`,
    momentsIntro: "On many installs the crew finishes while the homeowner is at work. Plan the ask around when they first see the fence, not when the crew packs up.",
    moments: [
      ["Final walk-through with the homeowner", "Open and close each gate together, show the latch and the post caps, then ask and hand over a card", "They just checked the part that worries them most: gates that swing and latch"],
      ["Install finished while they were at work", "Text a photo of the finished run with your review link that evening", "The photo gets them to the window. They see the fence before they see the dirt by the corner post"],
      ["The dog's first day in the new yard", "If they mentioned a dog, text a day or two later: \"Hope Max likes the new yard\"", "For many buyers the dog was the reason for the fence, and the relief is real"],
      ["Gate repair or storm damage fix", "Text the same day the gate closes right again", "Repair customers are often the most grateful, and the job is fresh"],
      ["HOA, commercial or property-manager job", "One text to the person who signed, after sign-off", "A review from a manager carries weight with other managers who hire every year"],
    ],
    scripts: [
      ["In person, at the gate", "\"Gates are hung and latching, holes are filled and we hauled off the dirt. If you're happy with it, would you leave us a Google review? People choosing a fence company read those closely. This card opens the page.\""],
      ["Text with a photo, the evening of the install", "\"Hi Jen, it's Mark from Ridgeline Fence. Here's your new cedar privacy fence. The crew wrapped up at 3. If you have a minute, an honest Google review helps other homeowners in Maple Grove pick a fence company: [link]. If a gate gives you any trouble, text me here.\""],
      ["Text to last season's customer, before spring", "\"Hi Bill, Mark from Ridgeline Fence. We put in your vinyl fence last June. Hope it came through the winter in good shape. If you have a minute, a short Google review would help us a lot this spring: [link]. Thanks either way.\""],
    ],
    objections: [
      ["\"Let me see how it holds up first.\"", "Fair enough. Send your one reminder in a week or two instead of three days, then stop."],
      ["\"I'm not good at writing reviews.\"", "One sentence about the fence and the crew is perfect."],
      ["\"The neighbor's still upset about where it went.\"", "Don't ask yet. Sort out the line question first, then ask like you would anyone else."],
    ],
    past: `<p>Fence companies usually have a clean list: every install has a name, an address and a material on the estimate. Pull the last 12 to 18 months of installs and repairs and send the requests in late winter or early spring, so new reviews land just as buyers start shopping. Mention the material and the month in each text; it jogs the memory far better than "your recent project". Our ${A("/guides/best-crm-for-fence-companies", "best CRM for fence companies")} guide covers where to keep that list.</p>`,
    helpsIntro: "Fence buyers read reviews looking for a fence like the one they want, built near them, by a crew that didn't cause trouble.",
    helps: [
      ["The material and style.", "Cedar privacy, vinyl, aluminum, chain link, horizontal slat, pool fencing."],
      ["The worries that came true or didn't.", "The bill matched the estimate, the crew had the utility lines marked before digging, the gates work, the yard was clean."],
      ["The town or neighborhood.", "A fence in their subdivision is the most convincing kind."],
      ["A photo of the finished fence.", `Fences photograph well. Customers can add one to their review, and you should add your own to your profile: see ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")}.`],
    ],
    replies: [
      ["\"Took six weeks to start.\"", "Explain briefly (material lead times, utility locates, weather) without making excuses, and say how you keep customers updated now."],
      ["\"Gate sags\" or \"won't latch.\"", "Offer to come back, and say so in the reply. \"We came back Tuesday and reset the gate\" reads well to the next buyer."],
      ["\"Put it on the wrong side of the line.\"", "Take this offline right away. Don't argue about surveys or neighbors in public."],
    ],
    mistakes: [
      ["Asking before the gates are hung or the holes are filled.", "Wait until it's actually done."],
      ["Leaving the ask to the crew lead at 5 pm with no card and no words.", "It won't happen. Give the crew a card and a line, and send the text from the office."],
      ["Waiting until May to ask about last fall's installs.", "By then the customer has forgotten the crew, and buyers have already started shopping."],
    ],
    week: [
      "Copy your review link and check your Google Business Profile category is \"Fence contractor\".",
      "Export the last 12 to 18 months of installs and repairs: name, mobile, material, town and month.",
      "Write your three texts: install photo, repair and past customer, each naming the material and town.",
      "Send the first 15 past-customer texts, newest installs first.",
      "Give each crew lead review cards and the gate-walk line, and add \"photo of the finished run\" to the job checklist.",
      "Set your job software to send the review text when a job is marked complete, or put it on the office's end-of-day list.",
      "Send reminders to the first batch, text the next 15 and reply to every new review.",
    ],
    auto: "after every install or repair, with a photo of the finished fence",
    faq: [
      ["When should a fence company ask for a Google review?", "At the final walk-through once the gates swing and latch, or the same evening with a photo of the finished fence if the homeowner wasn't home. For repairs, ask the same day."],
      ["What if the customer wants to see how the fence holds up first?", "That's fine. Send your one reminder a week or two later instead of after three days, then leave it."],
      ["Should I ask last year's fence customers for reviews?", "Yes. Late winter or early spring is a good time, before buyers start shopping. Mention the material and the month you installed it."],
      ["Can I offer a discount on staining for a Google review?", "No. Google's policy bans discounts, free services and gifts in exchange for reviews, even small ones. Ask everyone the same way and offer nothing."],
      ["Can someone run review requests for my fence company?", "Yes. We send a request after every job, run a one-time past-customer campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Remodelers
  {
    key: "remodelers", trade: "remodeling", single: "remodeling", plural: "remodelers", crew: "project managers",
    title: "How to Get More Google Reviews for Remodelers",
    description: "When remodelers should ask for a Google review (and when not to), scripts for the final walk-through and past clients, and how to reply to budget complaints.",
    h1: "How to get more Google reviews for your remodeling business",
    lede: "A remodeler might finish 20 to 50 projects a year. Each one is months of work and one of the biggest checks the homeowner will write, so every review counts and gets read closely. Here's when to ask on a remodel, what to say, and how to handle clients who want to wait.",
    eyebrow: "Remodeler reviews",
    ctaTitle: "Want a Google review from every remodel?",
    short: "ask at the final walk-through after the punch list is signed off, not before, then text about a week later once they've lived with the new kitchen or bath. Ask past clients from the last two years with a personal note. Never ask mid-project, and never offer a credit or gift for a review.",
    why: `<p>A kitchen or bath remodel means a crew in the house for weeks, dust everywhere, no working sink for a while and a very big check. Before they call, homeowners want to know: will you stay on budget, will you finish when you said, will the crew respect the house, and what happens when something goes wrong halfway. Your portfolio shows the finished room. Reviews show what it was like to live through the project, and that's what buyers read most closely.</p>
<p>Remodelers also have fewer jobs than most trades, so a profile can sit at a handful of reviews for years while a competitor who asks on every project pulls ahead. The upside: remodel clients often write long, detailed reviews, because the project was a big part of their year. A few of those can do more than dozens of one-line reviews.</p>`,
    momentsIntro: "Timing matters more in remodeling than in any other trade. Ask too early and the open punch-list items are what they write about.",
    moments: [
      ["Final walk-through, punch list signed off", "Walk the room together, hand over the warranty folder and care sheets, then ask in person", "The project is officially done and they just saw every detail finished"],
      ["About a week after completion", "Text with a photo of the finished room: \"How's the first week in the new kitchen?\"", "They've cooked a real meal or used the new shower, and the dust is a memory"],
      ["Move-back day after a whole-house or basement project", "Ask once they're settled, not while boxes are everywhere", "Getting their house back is the emotional high point of the whole job"],
      ["Smaller jobs: bath refresh, flooring, built-ins", "Same-day text after the final walk-through", "Shorter project, shorter memory, so ask while it's fresh"],
      ["After you fixed a warranty item", "If they haven't reviewed yet, ask once the fix is done", "How you handled a problem is what the next buyer most wants to read about"],
    ],
    scripts: [
      ["In person, at the final walk-through", "\"That's the last item on the punch list. Here's your warranty folder and the care sheet for the quartz. Most of our work comes from people reading about projects like yours, so if you'd be willing to write an honest Google review, this card opens the page.\""],
      ["Text, a week after completion", "\"Hi Priya, it's Sam from Oakline Remodeling. One week in the new kitchen! I hope it's working the way you pictured. If you have time, an honest Google review about the project would mean a lot to us: [link]. And if anything needs adjusting, just text me.\""],
      ["Personal note to a past client", "\"Hi Greg and Lisa, Sam from Oakline. It's been about a year since we finished your primary bath. I'm asking past clients for Google reviews this month, and if you're willing, here's the link: [link]. Hope the heated floor is still everyone's favorite part.\""],
    ],
    objections: [
      ["\"We still have a couple of things open.\"", "Then it isn't time. Finish the punch list, then ask."],
      ["\"We're private. We don't want our house online.\"", "They don't need to post photos or mention their street, but Google does show the reviewer's name. If they'd still rather not, thank them and drop it."],
      ["\"My partner handled most of it.\"", "Ask whoever was your main contact, or say either of them is welcome to write it."],
    ],
    past: `<p>Your list is short, so make every message personal. Pull completed projects from the last two years out of your project software or contracts, with the room, the month and who your main contact was. Send from the owner or the project manager they knew, not an anonymous company number, and mention one detail you remember. Our ${A("/guides/remodeling-software-reviews", "remodeling software reviews")} cover where that list usually lives.</p>`,
    helpsIntro: "People planning a remodel read reviews for the middle of the story, not just the ending.",
    helps: [
      ["The project.", "Kitchen remodel, tub-to-shower conversion, basement finish, whole-home."],
      ["How it went.", "Budget, schedule, communication, how the crew treated the house, how problems were handled."],
      ["The town.", "Buyers want a remodeler who knows their kind of house."],
      ["A photo of the finished room.", "Many clients are proud enough to add one. Add your own project photos to your profile too."],
    ],
    replies: [
      ["\"Went way over budget.\"", "Don't post numbers or argue change orders in public. Say briefly that changes were agreed in writing, and offer to talk."],
      ["\"Took much longer than promised.\"", "Own the part that was yours. Mention what caused the rest (inspections, backordered cabinets) without blaming the client."],
      ["\"Your sub damaged our floors.\"", "It's your review. Reply as the company and say how it was put right."],
    ],
    mistakes: [
      ["Asking mid-project or on demo day \"while they're excited\".", "The review will be about the dust."],
      ["Sending a generic request after a six-month project.", "Write it the way you'd talk to them on the jobsite."],
      ["Offering a credit on the final invoice for a review.", "That's an incentive, and it's not allowed."],
    ],
    week: [
      "Copy your review link and check that your newest project photos are on your profile.",
      "List every project finished in the last 24 months, with the room, the month and your main contact.",
      "Write a personal, owner-signed note for the first 10.",
      "Send them and answer every reply yourself.",
      "Add the review ask to your final walk-through checklist, right after the warranty folder.",
      "Set a one-week-after-completion reminder text in your project software or calendar.",
      "Reply to every new review, then send the next 10 notes.",
    ],
    auto: "at the end of every project, timed after the punch list rather than before it",
    faq: [
      ["When should a remodeler ask for a Google review?", "At the final walk-through after the punch list is signed off, then one text about a week later once the client has lived with the new room. Never mid-project."],
      ["Should I ask while the project is going well?", "No. Even a happy client mid-project is living with dust and a torn-up room. Wait until it's finished and the punch list is closed."],
      ["How many Google reviews does a remodeler need?", "There's no set number. Compare your count and your newest review date with the remodelers who show up first near you. Our Google review calculator works out how many you need for a target rating."],
      ["Can I give a credit on the final bill for a review?", "No. Google's policy bans discounts, credits, gifts and free work in exchange for a review. Ask every client the same way and offer nothing."],
      ["Can someone handle review requests for my remodeling company?", "Yes. We send a request when each project closes, run a one-time past-client campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Pressure washing
  {
    key: "pressure-washing", trade: "pressure-washing", single: "pressure washing", plural: "pressure washing companies", crew: "you or your techs",
    title: "How to Get More Google Reviews for Pressure Washing",
    description: "When to ask pressure washing customers for a Google review, texts with before-and-after photos for customers who weren't home, and how to ask yearly regulars.",
    h1: "How to get more Google reviews for your pressure washing business",
    lede: "Pressure washing is the most visual job in home services. The customer sees the difference the moment the surface dries, and that's the moment to ask. Here's how to time the request when they're not home, what to text with your before-and-after photos, and how to ask yearly customers without wearing them out.",
    eyebrow: "Pressure washing reviews",
    ctaTitle: "Want a Google review after every wash?",
    short: "ask when the customer sees the clean surface: in person on the driveway, or by text with a before-and-after photo if they weren't home. For house washes, ask the next morning when it's dry. For roofs, ask when it looks its best. Ask yearly customers once. Never offer a discount for a review.",
    why: `<p>Getting into pressure washing is cheap, so most towns have plenty of operators with a truck and a trailer. Homeowners can't tell who's careful from photos alone. They worry about etched concrete, stripes on the driveway, dead flower beds, water forced behind siding, and someone blasting a surface that needed a soft wash. Reviews from neighbors are how they pick the careful one.</p>
<p>The work helps you here. Results are obvious and photograph well, jobs are short, and you do a lot of them in spring and early summer. That's a lot of happy customers in a short window, and a lot of reviews lost if you don't ask while you're busy. Reviews that name the surface ("house wash", "roof soft wash", "driveway and patio") also tell the next homeowner exactly what you do.</p>`,
    momentsIntro: "On many jobs the customer isn't home. Your phone camera does the asking for you.",
    moments: [
      ["Customer is home when the driveway is done", "Walk them out to look, then ask and hand over a card", "Clean concrete next to the neighbor's is the most convincing thing you'll ever show them"],
      ["Customer wasn't home", "Text a before-and-after photo pair with the review link before you leave", "The photo is the proof, and they'll look the moment it arrives"],
      ["House wash or soft wash on siding", "Ask the next morning, once it's dry in daylight", "Wet siding shows nothing off. Dry siding in daylight does"],
      ["Roof soft wash", "Ask when the roof looks its best. If moss or lichen needs more time and rain to fall off, wait for that", "Asking on the day risks a review that says \"still some spots\""],
      ["Yearly repeat customer", "Ask once, on the first wash they haven't reviewed", "Loyal customers make the best reviewers. Asking every year gets old"],
      ["Storefront, HOA or property-manager job", "Text the manager who booked, after they've seen it", "Business owners trust other business owners' reviews"],
    ],
    scripts: [
      ["In person, on the driveway", "\"That's the driveway and the front walk done. Bit different from next door, right? If you're happy with it, a Google review really helps a small company like ours. This card opens the review page.\""],
      ["Text with before-and-after photos", "\"Hi Dana, it's Chris from Bright Side Exterior Cleaning. All done! Here's the before and after of your siding and back patio. If you have a minute, an honest Google review would help us a lot: [link]. Thanks for choosing us.\""],
      ["Text to a yearly customer", "\"Hi Ray, Chris here. Driveway's done for another year. You've had us out a few times and I've never asked: would you leave us a short Google review? [link]. No pressure, and see you next spring.\""],
    ],
    objections: [
      ["\"I'll look when I get home.\"", "Send the photos now and leave it. One reminder in three days if they haven't reviewed."],
      ["\"There's still a mark where the car leaks oil.\"", "Explain what can and can't come out and offer a treatment if one would help. Then ask like you would anyone else."],
      ["\"I already reviewed you last year.\"", "Thank them and stop. One review per customer."],
    ],
    past: `<p>Pull last season's customers from your quoting or scheduling app. Spring is the natural time to ask, because you're contacting them about this year's wash anyway. Send the review request as its own message, not bundled with "book your spring wash". Mixing a review ask with a sales offer confuses people, and it can read like the booking depends on the review. If your customer list is scattered, our ${A("/guides/best-crm-for-pressure-washing", "best CRM for pressure washing")} guide helps.</p>`,
    helpsIntro: "Pressure washing reviews work best when they name what was cleaned and show that you were careful.",
    helps: [
      ["The surface and method.", "House soft wash, roof, driveway, deck, fence, gutter brightening."],
      ["Care.", "Plants watered or covered, outlets and windows protected, no stripes, nothing left behind."],
      ["The town.", "Neighbors with the same siding and the same driveway trust each other."],
      ["Before-and-after photos.", "The strongest photos in home services. Customers can add their own to a review, and yours belong on your profile."],
    ],
    replies: [
      ["\"Left stripes on the driveway.\"", "Offer to come back and re-clean, and say in the reply that you did."],
      ["\"Killed my plants.\"", "Take it offline and say you've been in touch. Don't argue chemistry in public."],
      ["\"Didn't get the stains off.\"", "Explain briefly that rust, oil and some stains need a different treatment, and offer the options."],
    ],
    mistakes: [
      ["Putting the ask in the same text as the invoice and next year's offer.", "Keep the review request on its own."],
      ["Asking before the surface is dry or the roof is at its best.", "Wet siding and half-dead lichen make for a lukewarm review."],
      ["Only asking the jobs with the most dramatic before-and-after.", "Ask every customer the same way, including the plain driveway."],
    ],
    week: [
      "Copy your review link and check your profile category is \"Pressure washing service\" with every surface you clean listed as a service.",
      "Pull customers from the last 12 months with the surface you cleaned and the town.",
      "Start a photo habit: before and after on every job, same angle, before you leave.",
      "Text the first 15 past customers, newest first.",
      "Put review cards in the truck and use the driveway line on every job where the customer is home.",
      "Set your scheduling app to send the review text when you mark a job done, or the next morning for house washes.",
      "Send reminders to the first batch, text the next 15 and reply to every new review.",
    ],
    auto: "after every wash, with your before-and-after photos",
    faq: [
      ["When should a pressure washing company ask for a review?", "When the customer sees the clean surface: in person on the driveway, or by text with a before-and-after photo if they weren't home. Ask the next morning for house washes, and wait until a roof looks its best."],
      ["Should I send before-and-after photos with the review request?", "Yes. For customers who weren't home, the photos are the reason they open the text. Keep it to the photos, a short thank-you and one link."],
      ["How do I ask yearly customers for a review?", "Once. Ask on the first wash they haven't reviewed, as its own message, then never again."],
      ["Can I give a discount on next year's wash for a review?", "No. Google's policy bans discounts, free add-ons and gifts in exchange for a review, good or bad. Ask everyone and offer nothing."],
      ["Can someone handle review requests for my pressure washing business?", "Yes. We send a request after every job, run a one-time past-customer campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Holiday lighting
  {
    key: "holiday-lighting", trade: "holiday-lighting", single: "holiday lighting", plural: "holiday lighting installers", crew: "crew leads",
    title: "How to Get More Google Reviews for Holiday Lighting",
    description: "When holiday lighting installers should ask for a Google review: the first night the lights come on and at takedown. Scripts, mistakes and a one-week setup.",
    h1: "How to get more Google reviews for your holiday lighting business",
    lede: "Holiday lighting has the shortest season in home services, and the best review moment happens after dark, often when your crew is long gone. Here's when to ask, what to text at switch-on and at takedown, and how to have fresh reviews on your profile when people start shopping next fall.",
    eyebrow: "Holiday lighting reviews",
    ctaTitle: "Want a Google review from every lit house?",
    short: "ask the first evening the lights come on, by text, when the customer sees the house lit. If they don't review, the takedown text in January is your one reminder. Ask each customer once, not every season. Never offer a discount on next year's display for a review.",
    why: `<p>Hiring someone to hang lights on your roof means trusting them on a ladder at your house, around your gutters and shingles. Homeowners worry about clips that damage the roof, a section that goes dark a week before the party, a crew that installs late, and whether you'll actually come back to take it all down. Reviews from last season's customers answer all of that.</p>
<p>Timing is the other reason. Homeowners start looking in early fall, and every review shows its date. If your newest review is from last December, you look busy and trusted. If it's from two seasons ago, you look like you might not be around this year. Most installers do the bulk of their year's work in a few weeks, so if you don't ask during the season, a whole year of happy customers goes unrecorded.</p>`,
    momentsIntro: "Most installs happen in daylight while the homeowner is at work. The review moment is at dusk.",
    moments: [
      ["First night the lights come on", "A text at dusk: \"Your lights come on tonight. Step outside!\" with your review link", "The house looks its best and they're seeing it lit for the first time"],
      ["Switch-on with the homeowner there", "Turn the timer on together at dusk, then ask in person and hand over a card", "You share the moment, and they see the crew cared about the result"],
      ["Quick service call after a storm or a dark section", "Text once it's lit again", "A fast fix in December is what people remember"],
      ["Takedown and storage in January", "Text once the last clip is off and everything is packed: \"All down, gutters clear\"", "Your calmest month, and a second relief: no ladder, no attic boxes"],
      ["HOA entrance, storefront or office display", "Text the manager who signed, after the first lit evening", "A business review carries weight with other businesses"],
      ["Returning customers who already reviewed", "Don't ask again. Just thank them", "One review per customer. This year you're asking the new ones"],
    ],
    scripts: [
      ["Text at dusk on switch-on night", "\"Hi Melissa, it's Jake from Northstar Lights. Your lights are set to come on at 5 tonight, so step out and take a look! If you like them, a quick Google review helps other families find us next year: [link]. If any section is out, text me and we'll fix it.\""],
      ["In person, at switch-on", "\"Here goes. There it is. The timer's set for 5 to 11 every night. If you're happy with it, would you leave us a Google review? This card opens the page.\""],
      ["Text after takedown", "\"Hi Tom, Jake from Northstar. Your lights are down, the gutters are clear and everything's packed and labeled for next year. If you didn't get a chance during the holidays, a Google review would really help us: [link]. Happy new year!\""],
    ],
    objections: [
      ["\"We're slammed right now.\"", "It's December, so of course. Leave it. If they haven't reviewed by takedown, the takedown text is your one reminder."],
      ["\"Let me see them for a few nights first.\"", "Fine. That's what the takedown text is for, too."],
      ["\"You did our house last year too.\"", "If they reviewed last year, thank them. If they never did, ask once."],
    ],
    past: `<p>If you have past seasons' customers who were never asked, January and February are the time to work through that list: you have time, and the season is still fresh in their memory. Mention the house and what you put up. Keep the review request separate from your "book next season" message, so it never looks like one depends on the other. Our ${A("/guides/holiday-lighting-software-reviews", "holiday lighting software reviews")} cover tools that keep install and takedown dates in one place.</p>`,
    helpsIntro: "A good lighting review lets the next homeowner picture their own house lit up, and trust you on their roof.",
    helps: [
      ["What you put up.", "Roofline, wrapped trees, wreaths, custom-fit lights, timers."],
      ["The full season.", "Install, any service call, and takedown and storage. Coming back in January is what many people worry about most."],
      ["The town or neighborhood.", "People drive around looking at houses, and they recognize streets."],
      ["A night photo.", "The best photo a lighting company can have. Customers can add their own, and yours belong on your profile."],
    ],
    replies: [
      ["\"Half the roofline went out.\"", "Say what happened and when you fixed it."],
      ["\"Clips were left on the roof after takedown.\"", "Apologize and offer to come back, and say so in the reply."],
      ["\"Installed later than promised.\"", "Own it, explain peak-week scheduling briefly, and say what you're changing for next season."],
    ],
    mistakes: [
      ["Asking in daylight right after the install.", "They haven't seen it lit. Wait for dusk."],
      ["Saving all the asks for the week of Christmas.", "Nobody reads texts that week. Ask on each house's switch-on night."],
      ["Asking returning customers every season.", "One review per customer is the rule that keeps people happy to rebook."],
    ],
    week: [
      "Copy your review link and set your Google Business Profile category to the closest category Google offers for holiday lighting.",
      "List this season's installs with each one's switch-on date.",
      "Write the dusk text and schedule it for each install's first night.",
      "Give crew leads review cards for switch-ons where the homeowner is home.",
      "Write the takedown text now and set it to go after each removal in January.",
      "Reply to every new review within a couple of days, even in peak weeks.",
      "Each Friday, check your newest review date against the installers who show up first near you.",
    ],
    auto: "on each house's switch-on night, with one reminder at takedown",
    faq: [
      ["When should a holiday lighting company ask for a review?", "The first evening the lights come on, by text at dusk, or in person if the homeowner is there for switch-on. If they don't review, use the takedown text in January as your one reminder."],
      ["Is it too late to ask for reviews after the holidays?", "No. January is a good time: you're calmer, the lights are coming down, and the season is still fresh in the customer's memory."],
      ["Should I ask returning customers every year?", "No. Ask each customer once. If they reviewed last season, just thank them."],
      ["Can I give a discount on next year's install for a review?", "No. Google's policy bans discounts, free add-ons and gifts in exchange for a review. Ask everyone and offer nothing."],
      ["Can someone handle review requests for my lighting business?", "Yes. We send the requests, run a one-time past-customer campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Cleaning businesses
  {
    key: "cleaning-businesses", trade: "cleaning-services", single: "cleaning", plural: "cleaning businesses", crew: "cleaning teams",
    title: "How to Get More Google Reviews for a Cleaning Business",
    description: "When cleaning businesses should ask for a Google review: after the first deep clean, once for recurring clients, and after move-outs. Scripts and rules inside.",
    h1: "How to get more Google reviews for your cleaning business",
    lede: "In cleaning, trust is the purchase. People are deciding who gets a key to their home, and reviews are how they decide. Your recurring clients are your best reviewers, but most were never asked. Here's when to ask, what to say, and how to handle clients who'd rather not say in public that they have a cleaner.",
    eyebrow: "Cleaning business reviews",
    ctaTitle: "Want a Google review from every new client?",
    short: "ask the evening after the first deep clean, when the difference is biggest, and ask recurring clients once, after a few visits. Ask move-out and post-construction clients when the job is done. Use the cleaner's first name in your message. Never trade a free clean for a review.",
    why: `<p>Hiring a cleaner means letting someone into your home, often while you're out. Before they book, people want to know: are they honest, will it be the same cleaner each time, will they actually clean or just wipe surfaces, and what happens if something breaks. You can write "insured and background-checked" on your website, but a stranger's review saying they trust you with their keys counts for more.</p>
<p>Cleaning is also crowded: solo cleaners, franchises and booking apps all show up for "house cleaning near me". A local company with plenty of recent reviews that mention real cleaners looks established and personal at the same time, which is what people are looking for. And because most of your revenue comes from recurring clients, a few reviews from long-time clients ("every other week for two years") are very convincing.</p>`,
    momentsIntro: "Most cleans happen while the client is out. They walk into a clean house that evening, and that's the moment.",
    moments: [
      ["Evening after the first deep clean", "Text with the cleaners' names and your review link", "The first clean shows the biggest difference. They just walked into a house that hasn't looked like this in months"],
      ["Recurring client, after the third or fourth visit", "One text, once", "By then they trust the routine and the cleaner. Ask once, then never again"],
      ["Move-out clean", "Text once the clean is done and the keys are handed over", "One less thing to worry about in a stressful move"],
      ["Post-construction or post-renovation clean", "Ask the homeowner after they walk through", "Dust everywhere to move-in ready is a huge, visible change"],
      ["Client is home when the team finishes", "Ask in person with a short line and a card. Don't hover while they write", "A face and a name beat any text"],
      ["Vacation rental host or property manager", "Ask once, after a few turnovers", "They judge you on consistency, so let them see it first"],
    ],
    scripts: [
      ["Text, the evening after the first clean", "\"Hi Erin, it's Lisa from Fresh Start Cleaning. Maria and Ana finished your deep clean today. Hope you love walking in tonight! If you have a minute, an honest Google review helps other families find a cleaner they can trust: [link]. If we missed anything, just reply here.\""],
      ["Text to a recurring client", "\"Hi Paul, Lisa here. Maria has been cleaning for you every other Thursday since spring, and I realized I've never asked: would you leave us a short Google review? [link]. Totally fine if not. Thanks for being with us.\""],
      ["In person, if the client is home", "\"That's everything: the kitchen, both baths and the floors. If you're happy with it, a Google review really helps a local company like ours. This card opens the review page.\""],
    ],
    objections: [
      ["\"I don't want people knowing I have a cleaner.\"", "Respect it. Google shows the reviewer's name. Thank them and don't ask again."],
      ["\"Can I just tell you instead?\"", "Thank them warmly. Say a review helps, but there's no pressure."],
      ["\"Last week's clean wasn't great.\"", "Stop and fix it first, with a re-clean if needed. Then ask like you would anyone else."],
    ],
    past: `<p>Your list is your recurring clients plus one-time deep, move-out and post-construction clients from the last year. Start with long-time recurring clients: they're most likely to say yes, and you can name the cleaner they know. Then work through the one-time clients, newest first. If your client list lives in a booking app, our ${A("/guides/cleaning-business-software-reviews", "cleaning business software reviews")} explain how to export it.</p>`,
    helpsIntro: "For a cleaning business, the reviews that win new clients are the ones that talk about trust as much as clean floors.",
    helps: [
      ["The type of clean.", "Deep clean, biweekly, move-out, post-construction, vacation rental turnover."],
      ["Trust details.", "Same cleaner each time, on time, careful with belongings, let themselves in and locked up."],
      ["The town.", "People want a cleaner who already works in their area."],
      ["Photos, if they want.", "Many clients won't post pictures of inside their home, and that's fine. Your own before-and-after shots, taken with permission, can go on your profile."],
    ],
    replies: [
      ["\"Missed the baseboards\" or \"didn't do the oven.\"", "Apologize, offer a re-clean, and say in the reply that you did."],
      ["\"Something was broken.\"", "Take it offline right away and say you've been in touch."],
      ["\"A different cleaner every time.\"", "Explain what you're doing to keep the same team with each client."],
    ],
    mistakes: [
      ["Asking after every recurring visit.", "Once per client, ever."],
      ["Offering a free clean, a discount or a raffle entry for a review.", "Common in cleaning, and banned by Google either way."],
      ["Asking clients to mention the cleaner by name.", "Name the cleaner in your own message and let the client write what they want."],
    ],
    week: [
      "Copy your review link and check your profile category is \"House cleaning service\" and your services list each type of clean.",
      "Export clients from your booking software: name, mobile, type of clean, cleaner and start date.",
      "Text your 15 longest-standing recurring clients, naming their cleaner.",
      "Add the first-clean evening text to your new-client routine, so every new client gets it.",
      "Give each team review cards and the short in-person line for clients who are home.",
      "Text the one-time deep, move-out and post-construction clients from the last year.",
      "Send reminders to the first batch and reply to every new review.",
    ],
    auto: "after each new client's first clean, and once to every recurring client",
    faq: [
      ["When should a cleaning business ask for a Google review?", "The evening after a new client's first clean, when the difference is biggest. Ask recurring clients once, after three or four visits, and one-time clients when the job is done."],
      ["Should my cleaners ask in person?", "If the client is home, yes: a short line and a card. Don't hover or ask them to write it right then."],
      ["What if a client doesn't want people to know they have a cleaner?", "Respect it and don't ask again. Google shows the reviewer's name, so some clients will never post, and that's fine."],
      ["Can I offer a free clean or a discount for a Google review?", "No. Google's policy bans discounts, free services and gifts in exchange for a review, even if you'd give it for any review. Ask everyone and offer nothing."],
      ["Can someone handle review requests for my cleaning business?", "Yes. We send the requests, run a one-time past-client campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },

  // ------------------------------------------------------------------ Deck builders
  {
    key: "deck-builders", trade: "deck-builders", single: "deck", plural: "deck builders", crew: "lead carpenters",
    title: "How to Get More Google Reviews for Deck Builders",
    description: "When deck builders should ask for a Google review: after final inspection and the first weekend on the deck. Scripts, past-client timing and a one-week plan.",
    h1: "How to get more Google reviews for your deck building business",
    lede: "Deck buyers plan for months, scroll through photos all winter and read reviews before they invite anyone to measure the backyard. You only build so many decks a season, so each one needs to turn into a review. Here's when to ask, what to say, and how to have fresh reviews waiting when planning season starts.",
    eyebrow: "Deck builder reviews",
    ctaTitle: "Want a Google review from every deck you build?",
    short: "ask at the final walk-through after the final inspection, then text after the family's first weekend on the deck. Ask repair and resurfacing customers the same day. Ask last season's clients in late winter, when next year's buyers are planning. Never offer anything for a review.",
    why: `<p>A new deck is a big project the homeowner will look at every day for years. Before they call, they worry about permits, whether it will feel solid underfoot, boards that cup or gap, railings that wobble, and a builder who disappears halfway through the season. They read reviews looking for builders who pulled permits, passed inspection, showed up when they said and left the yard clean.</p>
<p>Deck buyers also shop by material and design: composite or wood, multi-level, covered, built-in lighting, stairs down to a patio. Reviews that name those details help the next buyer picture their own deck. The timing works in your favor if you plan for it: most building happens spring through fall, but planning happens in winter, so the reviews you collect this season are what next year's buyers read. More on that in ${A("/guides/deck-builder-seo", "SEO for deck builders")}.</p>`,
    momentsIntro: "Decks have two good moments: when the deck is done and inspected, and when the family has actually used it.",
    moments: [
      ["Final walk-through after the final inspection", "Walk the deck together, hand over the inspection sign-off and a care sheet, then ask in person", "Done, passed and solid underfoot: every worry is answered at once"],
      ["The Monday after their first weekend on it", "Text: \"How was the first weekend on the new deck?\" plus your review link", "They've had people over and heard the compliments"],
      ["Repair, board replacement or loose railing fix", "Text the same day", "A fast, visible fix, and a safety worry gone"],
      ["Staining or sealing a wood deck", "Ask once the stain has dried and the color shows", "The deck looks better than it has in years"],
      ["Last season's clients, in late winter", "A personal text that names the deck and asks how it came through the winter", "They're thinking about spring on the deck, and next year's buyers are reading reviews now"],
    ],
    scripts: [
      ["In person, at the final walk-through", "\"Final inspection passed this morning, and here's the sign-off for your records. Railings are tight, the stairs are done and the scraps are gone. If you're happy with it, would you leave us a Google review? People planning a deck read those all winter. This card opens the page.\""],
      ["Text, the Monday after", "\"Hi Kevin, it's Dan from Timberline Decks. How was the first weekend on the new deck? If you have a minute, an honest Google review would help other homeowners who are planning one: [link]. Photos are welcome if you took any.\""],
      ["Text to last season's client, in late winter", "\"Hi Sarah, Dan from Timberline Decks. We built your composite deck last July, and I hope it came through the winter well. I'm asking past clients for Google reviews before the season starts: [link]. Thanks either way, and let me know if anything needs a look this spring.\""],
    ],
    objections: [
      ["\"Let us use it a bit first.\"", "Of course. That's what the Monday text is for."],
      ["\"We're still waiting on the stair railing.\"", "Then wait too. Ask once it's finished."],
      ["\"I'm not much of a writer.\"", "A sentence about the deck and the crew is plenty."],
    ],
    past: `<p>Pull every deck from the last two seasons: client, material, size or features, town and month. It's a short list, so write each message yourself and mention the deck. Send it in late winter, when clients are starting to think about spring and buyers are planning. If your jobs are spread across estimates, texts and a calendar, our ${A("/guides/best-crm-for-deck-builders", "best CRM for deck builders")} guide covers where to keep them.</p>`,
    helpsIntro: "Deck buyers want to picture their own backyard, so the best reviews describe the deck and how the build went.",
    helps: [
      ["Material and features.", "Composite, pressure-treated, cedar, aluminum railings, lighting, covered, multi-level."],
      ["The process.", "Permits pulled, inspection passed, schedule kept, yard cleaned up."],
      ["The town.", "Lot sizes, slopes and permit offices differ from town to town, and buyers know it."],
      ["A photo of the deck.", "A deck in evening light is one of the best photos in home services. Customers can add their own, and yours belong on your profile."],
    ],
    replies: [
      ["\"Took months to start.\"", "Explain briefly (permits, weather, material lead times) and say how you keep clients updated while they wait."],
      ["\"The boards are gapping.\"", "Explain that wood moves with the seasons, and offer to come and take a look."],
      ["\"The stain is peeling after a year.\"", "Offer to look, and explain upkeep kindly, without blaming the client."],
    ],
    mistakes: [
      ["Asking before final inspection or with the stairs unfinished.", "Wait until it's done and signed off."],
      ["Waiting until May to ask last season's clients.", "By then next year's buyers have already picked their builder."],
      ["Offering a discount on staining or lighting for a review.", "That's an incentive, and it's not allowed."],
    ],
    week: [
      "Copy your review link, check your profile category is \"Deck builder\", and add photos of your newest decks.",
      "List every deck from the last two seasons: client, material, features, town and month.",
      "Write your three messages: walk-through line, Monday text and past-client text.",
      "Send the first 10 past-client texts, newest decks first.",
      "Add the review ask to your final-inspection walk-through checklist, and give your lead carpenter review cards.",
      "Schedule the Monday-after text for every deck you finish.",
      "Reply to every new review and send the next 10 texts.",
    ],
    auto: "after every finished deck, timed for after the first weekend on it",
    faq: [
      ["When should a deck builder ask for a Google review?", "At the final walk-through after the final inspection, then with a text the Monday after the family's first weekend on the deck. For repairs, ask the same day."],
      ["When should I ask last season's deck clients?", "Late winter. Clients are starting to think about spring, and next year's buyers are reading reviews while they plan."],
      ["Should I ask before the final inspection?", "No. Wait until the deck is finished and signed off, so the review is about a finished deck, not an open item."],
      ["Can I give a discount on staining for a Google review?", "No. Google's policy bans discounts, free services and gifts in exchange for a review. Ask everyone the same way and offer nothing."],
      ["Can someone handle review requests for my deck business?", "Yes. We send a request after every deck, run a one-time past-client campaign and reply to your reviews. It costs {{PRICE:reviews}}."],
    ],
  },
];

export const guides = TRADES.map(page);

export const meta = Object.fromEntries(TRADES.map((t) => [`how-to-get-more-google-reviews-for-${t.key}`, { topics: ["reviews", "trades"], trade: t.trade }]));
