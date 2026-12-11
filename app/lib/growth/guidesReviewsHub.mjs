// Review requests that sound like a person (owner request 2026-12-04): "a lot of people have their CRM or invoicing system
// which already sends the text message, but it's a generic text. So how can you get more reviews?"
//
// 1. Hub guide /guides/why-customers-ignore-review-request-texts. Targets: "customers not leaving reviews", "review
//    request not getting reviews", "how to get customers to leave a review", "jobber review request not working",
//    "personalized review request text", "review request text with photo". The trade guides
//    (/guides/how-to-get-more-google-reviews-for-<trade>) link here.
// 2. reviewTextUpgradesFsm: a section for the four software guides (Jobber, Housecall Pro, ServiceTitan, Workiz), where
//    owners land when the built-in request isn't bringing reviews.
//
// Software facts stay as careful as the existing guides: review requests are offered "on some plans" (Jobber, Housecall
// Pro, Workiz), ServiceTitan through Marketing Pro Reputation (guides2.mjs, read 2026-11-30). No product's default
// wording is quoted. Google's rules: contributionpolicy/answer/7400114 (no incentives, no selective asking, no staff
// quotas) and business/answer/16816815 (review link and QR code), both linked from the existing guides.
// TableTurnerr facts only from OWNER-FACTS.md; prices only via {{PRICE:<key>}}. No outside statistics.
import { A, textCompare, ccProof } from "./reviewTextKit.mjs";

const DATE = "2026-12-04";
const X = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const POLICY = (t = "Google's review content policy") => X("https://support.google.com/contributionpolicy/answer/7400114", t);
const LINK = (t = "Google's help page on review links") => X("https://support.google.com/business/answer/16816815", t);

export const guidesReviewsHub = [
  {
    slug: "why-customers-ignore-review-request-texts",
    path: "/guides/why-customers-ignore-review-request-texts",
    title: "Why Customers Ignore Review Request Texts (and the Fix)",
    description: "Your job software already texts customers for a review, and few answer. Why stock texts fail, and the personal method that got 30 reviews in 25 days.",
    h1: "Your software already asks for reviews. Why don't customers leave them?",
    lede: "Because a stock review text reads like every other automated message on their phone: no name, no job, often sent with the invoice. Customers answer a person, not a system. Keep your software for the timing, but make each request come from you, name the customer and the job, add a photo, and follow up once.",
    eyebrow: "Google reviews", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want review requests that sound like you, sent for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> most home-service shops already have Jobber, Housecall Pro, ServiceTitan, Workiz or an invoicing tool that sends a review request. It works a little, then stalls, because the text is the same for every customer, comes with the bill and doesn't sound like anyone. The fix isn't a new tool. It's a different message: from the owner or tech by name, to the customer by first name, about their job, with a photo and one link, sent when they're happy, with one reminder to people who didn't click. That's how Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers.</p></div>

<h2>"But my software already sends review requests"</h2>
<p>This is the most common thing we hear from owners. And it's usually true. Jobber, Housecall Pro and Workiz offer automatic review requests on some plans. ServiceTitan does it through its Marketing Pro Reputation add-on. Plenty of invoicing and payment tools send a "thanks for your business, please review us" message too.</p>
<p>So the request goes out. The owner sees a few new reviews in the first month, then a trickle, then almost nothing. The software is doing its job. The message isn't.</p>
<p>Look at it from the customer's side. On the day you finish their job, their phone gets an appointment reminder, an "on my way" text, an invoice, a payment receipt, maybe a financing link. Then one more automated text asks them to "rate their experience". It looks exactly like the four before it. Most people swipe it away, not because they're unhappy, but because nothing in it tells them a real person is asking.</p>

<h2>Seven reasons stock review texts get ignored</h2>
<ol>
<li><strong>It doesn't sound like anyone.</strong> "Thank you for choosing ABC Services" is written by nobody. People do favors for people, not for company names.</li>
<li><strong>It says nothing about their job.</strong> No tech's name, no "the water heater", no "the back fence". The customer has to remember who you are before they can help you.</li>
<li><strong>It arrives with the bill.</strong> Many tools tie the request to the invoice being sent or paid. That's the least happy moment of the whole job. And on bigger jobs the invoice can be paid days or weeks after the moment they were thrilled.</li>
<li><strong>It's the same text every time.</strong> Recurring customers (lawn, pool, pest, cleaning) can get the identical message after every visit. After the third one, it's noise.</li>
<li><strong>It comes from a number they don't know.</strong> If it isn't the number they texted with the office or the tech, it reads like marketing.</li>
<li><strong>The link makes them work.</strong> Some requests open a survey or your profile first, not the review box. Every extra tap loses people. Use your direct link: per ${LINK()}, open your Business Profile, choose <em>Read reviews</em>, then <em>Get more reviews</em>.</li>
<li><strong>Half your customers never get one.</strong> Jobs left open in the app, customers with no mobile number, jobs closed by the office days later. The automation can't ask people it doesn't know about.</li>
</ol>

<h2>Stock text vs personal text, side by side</h2>
<p>Here is the same request twice, for a plumbing job. Same customer, same link, same day. Only the words and the sender change.</p>
${textCompare({
  title: "A water heater swap: the review text, two ways",
  stock: "Thank you for choosing Valley Plumbing Co. We value your feedback! Please take a moment to rate your recent service: [link]. Reply STOP to opt out.",
  personalFrom: "From Dan, the owner, on the shop's number",
  personal: "Hi Rachel, it's Dan from Valley Plumbing. Hope the hot water's lasting through the kids' showers now! Marco said the old tank was 19 years old, so it was time. If you have a minute, an honest Google review would really help us: [link]",
  notes: [
    "It comes from a named person the customer met or spoke to.",
    "It uses her first name and mentions the actual job.",
    "It refers to something real from the visit, so it can't be a template.",
    "One link, straight to the Google review box. Nothing offered in return.",
  ],
})}
<p>You don't need to write a novel. Two short sentences of real detail are enough to show a person is on the other end.</p>

<h2>What a request that gets answered has in it</h2>
<ul>
<li><strong>A sender with a name.</strong> The owner, or the tech who did the work. Sent from the number the customer already knows.</li>
<li><strong>Their first name.</strong> Every job tool stores it. Use it.</li>
<li><strong>The job, in their words.</strong> "The AC", "the leak under the sink", "the oak over the garage". Not "your recent service".</li>
<li><strong>A photo.</strong> The finished job, the crew, or the owner. A face or a before-and-after stops the thumb mid-swipe.</li>
<li><strong>One honest line and one link.</strong> "An honest Google review would really help us" and the direct review link. No stars to pick, no survey first.</li>
<li><strong>The right moment.</strong> When they feel the result: cold air at the vent, water running again, the yard cleared. Not when the invoice prints.</li>
<li><strong>One reminder, only to people who didn't click.</strong> Track who opened the link. Everyone else gets left alone.</li>
</ul>

<h2>The Cooling Comfort method: a personal text to every past customer</h2>
<p>Cooling Comfort Inc. is a veteran-owned HVAC company in Inglewood, California. Once its Google profile was verified, the owner had fewer than 100 past customers and almost no reviews. Here's exactly what we did, with the real photo each customer received.</p>
${ccProof("Every past customer got one text in the owner's name, with a photo of him and his twins saying \"Hey\" plus that customer's first name. Not a template blast: each one was made for one person. That is the whole difference between this and a stock review request.")}
<p>Notice what wasn't needed: no discount, no contest, no gift card, no screening out unhappy customers. Everyone on the list got the same honest ask. The personal touch did the work.</p>

<h2>How to keep your software and still sound like a person</h2>
<p>You don't have to rip anything out. Keep your job software for what it's good at, knowing when a job is done, and change the rest:</p>
<ol>
<li><strong>Rewrite the template in your own voice.</strong> If your plan lets you edit the message, add the customer's first name, the tech's name and the job type as fields. Read it out loud: if it sounds like a bank, rewrite it.</li>
<li><strong>Move the trigger to "job complete".</strong> Not "invoice sent" or "invoice paid". For installs and big projects, the next morning is often better than the same hour.</li>
<li><strong>Make sure every job gets closed.</strong> No closed job, no request. Check your open jobs weekly.</li>
<li><strong>Collect a mobile number for everyone.</strong> Texts reach people; emails sit unread.</li>
<li><strong>Send past customers a separate, personal campaign.</strong> Built-in automation usually only covers new jobs. Your last two years of customers were never asked. Text about 15 a day, newest first, with their name and their job. The steps are in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}.</li>
<li><strong>Track clicks and remind once.</strong> A CRM that tags "review link clicked" lets you nudge only the people who haven't got to it yet.</li>
<li><strong>Reply to every review.</strong> By name, mentioning the job. Future customers read the replies too.</li>
</ol>
<p>Software-specific setup: ${A("/guides/jobber-google-reviews", "Jobber")}, ${A("/guides/housecall-pro-google-reviews", "Housecall Pro")}, ${A("/guides/servicetitan-review-requests", "ServiceTitan")} and ${A("/guides/workiz-google-reviews", "Workiz")}. Ready-made wording is in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Doesn't personal take too long?</h2>
<p>Less than you'd think. The customer's name, the tech's name and the job type come out of your software automatically. The owner records one friendly photo or short video once. The only truly hand-written part is the line about what happened on the job, and the tech already knows it.</p>
<p>The past-customer push is the bigger lift: a list to clean, messages to send in daily batches, replies to answer, one reminder to track. That's a weekend of work for most shops, or something you hand off.</p>

<h2>Personal doesn't mean bending Google's rules</h2>
<p>${POLICY()} sets the limits, and they apply however nice your message is:</p>
<ul>
<li><strong>Ask everyone the same way.</strong> Only asking customers you think are happy is review gating. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Offer nothing.</strong> No discounts, free services or gift cards for a review, good or bad. See ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</li>
<li><strong>Don't tell them what to write.</strong> Mentioning the job reminds them of the details. Asking for five stars or for a tech's name to be included crosses the line.</li>
<li><strong>No quotas for techs.</strong> Google's policy names asking staff to get a certain number of reviews as something not to do.</li>
<li><strong>No reviews from you, family or staff.</strong></li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/services/review-generation", "Google review generation service")} does the personal version for you: a review request by text after every job, in your name and about that job; a one-time ${A("/features/review-reactivation", "past-customer campaign")}; one reminder to people who didn't click; and replies to your new reviews. Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything. New clients get free custom NFC review cards to hand over on the job.</p>
<p>It connects to ${A("/integrations/jobber", "Jobber")} (official integration), ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and other software such as ServiceTitan or Workiz through Zapier or Make. No software? We import your customer list. Results so far: ${A("/results/presidential-roofing", "Presidential Roofing")} in Utah went from 27 to 43 Google reviews in 20 days, and Cooling Comfort got 30 in 25 days. It costs {{PRICE:reviews}}.</p>
<p>Trade-by-trade timing and scripts: ${A("/guides/how-to-get-more-google-reviews-for-hvac", "HVAC")}, ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "plumbers")}, ${A("/guides/how-to-get-more-google-reviews-for-electricians", "electricians")}, ${A("/guides/how-to-get-more-google-reviews-for-roofers", "roofers")}, ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "tree service")}, ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "landscapers")}, ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "pest control")}, ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "garage doors")}, ${A("/guides/how-to-get-more-google-reviews-for-painters", "painters")}, ${A("/guides/how-to-get-more-google-reviews-for-cleaning-businesses", "cleaning")} and ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "remodelers")}.</p>
`,
    faq: [
      ["Why aren't my customers leaving reviews when my software asks?", "Usually because the request is a stock text: no name, no job detail, often sent with the invoice from a number they don't know. It looks like every other automated message, so people swipe it away. A personal text from the owner or tech, naming the customer and the job, gets far more replies."],
      ["Should I turn off my Jobber or Housecall Pro review requests?", "No, keep the software for timing. Edit the message so it sounds like you and uses the customer's first name, the tech's name and the job, move the trigger to job completion, and run a separate personal campaign to past customers."],
      ["What should a review request text say?", "Who it's from, the customer's first name, one line about their job, an honest ask and your direct Google review link. For example: \"Hi Rachel, it's Dan from Valley Plumbing. Hope the hot water's holding up! An honest Google review would really help us: [link]\"."],
      ["Does adding a photo to a review request help?", "A photo makes the text stand out from automated messages and shows a real person is asking. Cooling Comfort sent each past customer a photo of the owner and his twins saying hello with the customer's first name, and got 30 Google reviews in 25 days from fewer than 100 customers."],
      ["How many times should I remind a customer to leave a review?", "Once. Track who clicked the link and send one polite reminder a few days later only to people who didn't. More than that annoys customers."],
      ["Is it OK to personalize review requests under Google's rules?", "Yes. Using the customer's name and mentioning the job is fine. What Google bans is offering anything in exchange, asking only happy customers, telling people what to write, review quotas for staff, and reviews from you, family or staff."],
    ],
  },
];

// ------------------------------------------------------------------ Software guides (Jobber, Housecall Pro, ServiceTitan, Workiz)
const fsmSection = ({ tool, h2, intro, stock, personal, from, notes, fix }) => `
<h2>${h2}</h2>
${intro}
${textCompare({ title: `The same ${tool} review request, two ways`, stockFrom: `Sent automatically by ${tool}`, stock, personalFrom: from, personal, notes })}
${fix}
${ccProof(`Cooling Comfort's requests were sent from its CRM, but they didn't read like it: each one came in the owner's name with a photo made for that person. The software handled who to text and when. The words and the photo did the rest.`)}
<p>More on why stock texts stall, and the full fix, in ${A("/guides/why-customers-ignore-review-request-texts", "why customers ignore review request texts")}.</p>`;

export const reviewTextUpgradesFsm = {
  "jobber-google-reviews": {
    title: "Jobber Google Reviews: Make Review Requests Actually Work",
    description: "Jobber review requests on but few reviews? How to set them up, rewrite the stock text so it sounds like you, add a photo, and reach past customers too.",
    addMinutes: 3,
    section: fsmSection({
      tool: "Jobber",
      h2: "Jobber's review requests are on. Why are so few customers answering?",
      intro: `<p>Turning the feature on is step one. The default message is written to work for every Jobber customer in every trade, so it can't mention your tech, the job or anything that happened. Your customer sees it next to Jobber's appointment reminders, the "on my way" text and the invoice, and it looks like one more of those. If your plan lets you edit the request, that's the biggest single change you can make.</p>`,
      stock: "Hi there! Thanks for choosing Greenline Fence & Gate. We'd love your feedback. Leave us a review: [link]",
      from: "From Jess, the owner, on the office number",
      personal: "Hi Tom, it's Jess at Greenline. Luis said the new gate latch is finally clicking shut, no more chasing the dog! If you have a minute, an honest Google review would mean a lot to our little crew: [link]",
      notes: ["Comes from a person, not the company name.", "First name, the job and one real detail from the visit.", "Straight to the Google review box, nothing offered."],
      fix: `<p>In Jobber, check that requests fire when the job is closed, not only when the invoice is paid, and that every client has a mobile number. Then handle the part automation skips: a one-time, personal text to everyone you've worked for in the last year or two. Jobber is an official integration for us, so we can run both from your Jobber jobs (see ${A("/integrations/jobber", "how we work with Jobber")}).</p>`,
    }),
    faq: [
      ["Why is my Jobber review request not getting reviews?", "Usually because the message is generic, comes with the invoice and doesn't mention the job or a person. Edit it to use the client's first name, the tech and the job, send it at job completion, and run a separate personal campaign to past clients."],
      ["Can I customize Jobber's review request message?", "Check the review request settings on your plan, since Jobber's features vary by plan and change over time. If you can edit it, write it the way you'd text a customer yourself."],
    ],
  },
  "housecall-pro-google-reviews": {
    addMinutes: 3,
    section: fsmSection({
      tool: "Housecall Pro",
      h2: "Housecall Pro sends the request. Why does it read like a receipt?",
      intro: `<p>A request from Housecall Pro arrives in the same stream as its booking confirmations, "on my way" alerts and invoices. If it reads like those, customers treat it like those. The words carry more weight than the setting: who it's from, whether it names the customer, and whether it says anything about the job.</p>`,
      stock: "Thanks for your business with Summit Garage Doors! How did we do? Please review us: [link]",
      from: "From Andre, the tech, on the shop's number",
      personal: "Hi Nadia, it's Andre from Summit. That spring snapped at the worst time, glad the car's out again! If you've got a minute, an honest Google review would help me and the team a lot: [link]",
      notes: ["Named sender the customer actually met.", "Mentions what broke and that it's fixed now.", "One link, no survey first, no offer."],
      fix: `<p>Make sure every customer record has a mobile number and that closing a job in the app actually triggers the request. Then send a personal, one-time text to past customers, newest first. We connect to Housecall Pro on its plan that allows integrations (see ${A("/integrations/housecall-pro", "how we work with Housecall Pro")}).</p>`,
    }),
    faq: [
      ["Why are my Housecall Pro review requests not working?", "Often the request is generic and arrives with invoices and reminders, so customers ignore it. Rewrite it with the customer's name, the tech and the job, check every job gets closed, and send past customers a personal request."],
    ],
  },
  "servicetitan-review-requests": {
    addMinutes: 3,
    section: fsmSection({
      tool: "ServiceTitan",
      h2: "Marketing Pro is sending requests. Why isn't the review count moving?",
      intro: `<p>Bigger shops on ServiceTitan often have the reverse problem of small ones: requests go out at volume, but each one is the same corporate message from the company name. A homeowner whose furnace your tech fixed at 9 pm remembers the tech, not the brand. If the text doesn't mention either, it competes with every other automated message they got that week.</p>`,
      stock: "Thank you for choosing Northside Heating & Air. Your feedback is important to us. Please rate your service: [link]",
      from: "From Priya, the service manager",
      personal: "Hi Greg, it's Priya at Northside. Kevin told me he got your furnace lit again last night just before the cold front. If the house is warm this morning, would you leave us an honest Google review? [link]",
      notes: ["Sent the next morning, when the house is warm, not at 9 pm.", "Names the tech the customer met.", "Mentions the actual job and the timing that mattered."],
      fix: `<p>Send requests at job completion rather than when the invoice is paid, and look for the jobs that never get asked: no mobile number, or closed by the office days later. If you don't use Marketing Pro, we connect to ServiceTitan through Zapier or Make, not an official integration.</p>`,
    }),
    faq: [
      ["Why doesn't ServiceTitan Marketing Pro get us more Google reviews?", "The tool sends requests, but a generic message from the company name gets ignored. Name the tech and the job, send it when the customer feels the result, and make sure every completed job actually gets one."],
    ],
  },
  "workiz-google-reviews": {
    addMinutes: 3,
    section: fsmSection({
      tool: "Workiz",
      h2: "Workiz asks every customer. Why do so few write a review?",
      intro: `<p>Workiz shops often run fast, high-volume jobs: locksmith calls, appliance repairs, junk pickups, garage doors. The request goes out, but it's the same message for a 20-minute lockout and a full day of work, and it doesn't sound like the person who showed up. Customers had a stranger fix a problem; a text from that person lands very differently from one signed by a company name.</p>`,
      stock: "Thank you for choosing QuickKey Locksmith! Please share your experience: [link]",
      from: "From Sam, the locksmith who came out",
      personal: "Hi Ellie, it's Sam from QuickKey. Glad we got you back in before your groceries melted! New deadbolt's set to your key. If you have a sec, an honest Google review would really help me out: [link]",
      notes: ["From the person who showed up, by name.", "Mentions the real situation the customer was in.", "One link to the review box, nothing offered."],
      fix: `<p>Check that your job statuses fire the request when a job is truly done, add the tech's name and the job type to the message if your plan allows edits, and send past customers a separate personal request. We connect to Workiz through Zapier or Make.</p>`,
    }),
    faq: [
      ["Why don't my Workiz review requests get reviews?", "A generic message from a company name gets ignored, especially after quick jobs. Send it from the tech by name, mention the job, and follow up once only with people who didn't click."],
    ],
  },
};
