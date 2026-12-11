// Google review automation guides (added 2026-12-01): five meta guides for home-service owners on how automatic
// review requests work end to end, when to send them, reminder sequences, AI review replies, and setting up the
// job-done trigger with or without job software. They avoid the angles already covered by how-to-get-more-google-reviews,
// ask-past-customers-for-google-reviews, the per-software guides (Jobber, Housecall Pro, ServiceTitan, Workiz) and the
// per-trade review-management guides, and link to them instead.
// Rules (owner facts): every request goes to the client's Google review page only; no gating, no incentives; we do not
// do Facebook/Yelp/Angi reviews; one request plus at most one reminder. Prices only via {{PRICE:reviews}}.
const DATE = "2026-12-01";

export const guides = [
  // 1. The end-to-end explainer
  {
    slug: "google-review-automation",
    path: "/guides/google-review-automation",
    title: "Google Review Automation: How It Works, Step by Step",
    description:
      "How Google review automation works for home-service businesses: the job-done trigger, the text, one reminder and the reply, plus what should stay human.",
    h1: "Google review automation: how it works from finished job to posted reply",
    lede: "Review automation is not a robot writing reviews. It is a short chain of steps that makes sure every customer gets asked, at the right moment, without you remembering to do it.",
    eyebrow: "Review automation",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Want the whole review loop running for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google review automation means a finished job triggers a short text with your Google review link, one reminder goes out if nothing happens, the sequence stops when the customer acts, and every new review gets a reply. You still do the work that earns the review. The automation only makes sure nobody is forgotten.</p></div>

<h2>What "review automation" actually means</h2>
<p>Most owners already know they should ask for reviews. The problem is the asking. You finish a water heater swap at 6pm, you're tired, the customer is happy, and you mean to text them later. Later never comes. Multiply that by every job in a busy month and you lose most of the reviews you earned.</p>
<p>Automation fixes the forgetting, nothing more. A system watches for one event (usually a job marked complete), sends a request that sounds like you, follows up once, and then gets out of the way. It does not write reviews, it does not pick who gets asked, and it does not post anything on Google for the customer. The customer still opens your Google review page and writes it themselves.</p>
<p>That matters, because anything that goes further than this breaks Google's rules. If you want the details on what's allowed, read <a href="/guides/is-review-gating-allowed">whether review gating is allowed</a> and <a href="/guides/can-you-incentivize-google-reviews">whether you can offer incentives</a>. The short answer to both is no.</p>

<h2>The full loop, from finished job to posted reply</h2>
<p>Here is what a working setup does, in order. Every piece is simple. The value is that all of them run every time.</p>
<ol>
<li><strong>The trigger fires.</strong> Your tech marks the job complete in your job software, or the invoice gets paid, or you tap "done" on the customer in your CRM. That event is the starting gun.</li>
<li><strong>The system waits a short, set time.</strong> Not seconds. Long enough for the tech to pull out of the driveway, usually an hour or two, or the next morning for a late emergency call.</li>
<li><strong>A text goes out with your direct Google review link.</strong> First name, your name, the job, one link. No survey first, no star picker, no "were you happy?" question. Email can go alongside it for customers who prefer it.</li>
<li><strong>One reminder goes out a few days later</strong> if the customer hasn't left a review or replied. Then the sequence ends.</li>
<li><strong>Replies come back to a person.</strong> If the customer texts back "the AC is making a noise again," that lands in your inbox for someone to answer, and the reminder is paused.</li>
<li><strong>The review gets a reply.</strong> A short, specific thank-you for good reviews. A calm, human answer for the bad ones.</li>
</ol>

<h2>What automation does better than asking in person</h2>
<p>Asking face to face still works, and a tech who says "a Google review would really help us" while handing over a card gets results. Automation is what catches the jobs where that didn't happen.</p>
<table>
<thead><tr><th>Part of the job</th><th>Done by hand</th><th>Automated</th></tr></thead>
<tbody>
<tr><td>Who gets asked</td><td>Whoever the tech remembers, often only the chatty, happy ones</td><td>Every customer with a completed job and a mobile number</td></tr>
<tr><td>Timing</td><td>Whenever someone gets to it, often days later</td><td>The same set delay after every job</td></tr>
<tr><td>Wording</td><td>Changes by tech and by mood</td><td>Your best version, every time, with the customer's name and job</td></tr>
<tr><td>Follow-up</td><td>Rarely happens</td><td>One reminder, then it stops</td></tr>
<tr><td>Busy season</td><td>The first thing dropped when the phones are ringing</td><td>Runs the same in July as in March</td></tr>
<tr><td>Tracking</td><td>Guesswork</td><td>You can see who was asked and who reviewed</td></tr>
</tbody>
</table>

<h2>What should stay human</h2>
<p>A few things should never be automated, even if the software allows it.</p>
<ul>
<li><strong>The work itself.</strong> No message fixes a sloppy job or a tech who left a mess in the attic.</li>
<li><strong>Answers to customers who text back.</strong> A reply to a review request is often a small complaint or a question. A person should read it the same day.</li>
<li><strong>Replies to bad reviews.</strong> AI can draft the polite thank-you for a five-star review. A one-star review about a flooded basement needs you. See <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative reviews</a>.</li>
<li><strong>Deciding to wait.</strong> If a job has an open callback, a person should hold the request until it's fixed. That's a delay, not a filter: the customer still gets asked.</li>
</ul>

<h2>The parts that break most often</h2>
<p>When review automation "doesn't work," it's almost always one of these, not the idea itself:</p>
<ul>
<li><strong>Jobs never get marked complete.</strong> If techs leave jobs open, the trigger never fires. Fix the habit first, or trigger on invoice paid instead.</li>
<li><strong>Wrong or landline numbers.</strong> Plenty of homeowners, especially older ones, give a landline. Texts can't reach it. Send those by email.</li>
<li><strong>Unregistered texting.</strong> Business texting in the US needs 10DLC registration, or carriers filter your messages. See <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>.</li>
<li><strong>The link goes to the wrong place.</strong> A link to your Maps listing makes people hunt for the review button. Use the direct review link. Our <a href="/tools/google-review-link-generator">Google review link generator</a> builds it.</li>
<li><strong>Too many reminders.</strong> Three or four follow-ups turn a happy customer into an annoyed one. One reminder, two or three days after the request, is enough.</li>
</ul>

<h2>What it looks like when it runs</h2>
<p>Automation on new jobs builds steadily. The fast jump usually comes from adding your past customers once at the start. Presidential Roofing, a roofer in Utah, went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. Cooling Comfort, an HVAC company in Inglewood, CA, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of under 100 past customers. Neither used anything clever: the right customers got a short, polite ask with one link.</p>
<p>Your results depend on how many jobs you finish and how good the work is. A shop doing five jobs a week will grow slower than one doing fifty, and that's fine. Recent, steady reviews matter to homeowners comparing you with the next company.</p>

<h2>Rules that keep your profile safe</h2>
<ul>
<li>Ask every customer, not only the ones you think are happy.</li>
<li>Send people straight to your Google review page. No "rate us first" screen that routes unhappy customers somewhere private.</li>
<li>No discounts, gift cards, raffle entries or "free filter change" for a review.</li>
<li>Never write reviews for customers or have staff and family post them.</li>
<li>Include an opt-out on texts and honor it.</li>
</ul>

<h2>What we set up</h2>
<p>We run the whole loop for you: the trigger from Jobber (official integration), Housecall Pro (on its plan that allows integrations), ServiceTitan, Workiz and others through Zapier or Make, or a customer list we import if you don't use job software. We write the messages in your voice, send one reminder, handle 10DLC registration, reply to your reviews and run a one-time past-customer campaign at the start. Every request goes to your Google review page only. New clients get free custom NFC review cards for the crew. It costs {{PRICE:reviews}}. See <a href="/services/review-generation">our review generation service</a>, or how it works for <a href="/marketing/hvac/review-generation">HVAC</a>, <a href="/marketing/plumbing/review-generation">plumbing</a> and <a href="/marketing/roofing/review-generation">roofing</a>.</p>
`,
    faq: [
      ["Is automating review requests allowed by Google?", "Yes. Google allows businesses to ask customers for reviews, including by automated text or email. What it does not allow is asking only happy customers, offering anything in return, or posting reviews on a customer's behalf."],
      ["Does review automation write the reviews?", "No. It only sends the request and the reminder. The customer opens your Google review page and writes the review in their own words. Anything else would be a fake review."],
      ["Do I need job software to automate review requests?", "No. Job software makes the trigger easier, but without it we import your customer list and you mark each new job done in the CRM on your phone, which sends the request."],
      ["How long until I see more reviews?", "New-job requests build steadily from the first week. A one-time request to past customers usually gives the fastest jump. Presidential Roofing went from 27 to 43 Google reviews in 20 days."],
      ["How much does it cost to have it done for me?", "Our review automation costs {{PRICE:reviews}}. Setup, messages, the reminder, 10DLC registration and review replies are included."],
    ],
  },

  // 2. Timing
  {
    slug: "when-to-send-a-review-request",
    path: "/guides/when-to-send-a-review-request",
    title: "When to Send a Google Review Request (by Job Type)",
    description:
      "The best time to send a Google review request depends on the job. A timing table for repairs, installs, roofs, recurring service and emergencies.",
    h1: "When to send a Google review request, job by job",
    lede: "The same text can get a review or get ignored depending on when it lands. Here is the timing that fits each kind of home-service job, and when to hold off.",
    eyebrow: "Review timing",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Want your review requests timed to every job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Send the request when the customer can see the result and still remembers your name: for most repairs, an hour or two after the job; for installs, once it has run for a day; for roofs and remodels, after the final cleanup or walkthrough; for recurring service, after a visit early on, not every visit. If a callback is open, wait until it's fixed, then ask.</p></div>

<h2>Why timing matters more than wording</h2>
<p>Owners spend a lot of time polishing the review text. The wording matters less than the moment it arrives. A customer whose AC was fixed at 3pm is relieved and grateful at 5pm. Ask them a week later and the relief is gone, the tech's name is gone, and your text gets the same treatment as every other message from a business.</p>
<p>Too early is also a problem. A request that arrives while the tech is still in the driveway feels pushy. A request for a new furnace before the customer has felt it run tells them nothing. The aim is simple: the job is done, the customer can see or feel the result, and it is still fresh.</p>

<h2>Timing by job type</h2>
<p>Use this as a starting point and adjust for your own customers.</p>
<table>
<thead><tr><th>Kind of job</th><th>Examples</th><th>When to send</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Same-day repair</td><td>AC not cooling, clogged drain, tripped breaker, broken garage door spring</td><td>1 to 2 hours after the job is closed</td><td>The problem is fixed, the relief is real and the tech's name is fresh</td></tr>
<tr><td>Late-night emergency</td><td>Burst pipe at midnight, no heat in a cold snap, sewage backup</td><td>The next morning, around 9 or 10am</td><td>Nobody wants a review text at 1am, and by morning they've slept on how much you helped</td></tr>
<tr><td>System install</td><td>New furnace, heat pump, water heater, panel upgrade</td><td>The next day, once it has run</td><td>They can say it works, not just that the crew was polite</td></tr>
<tr><td>Roof replacement</td><td>Tear-off and reroof, gutters, storm repair</td><td>After final cleanup and the yard nail sweep, same day or next</td><td>Homeowners judge a roofer on the mess as much as the shingles</td></tr>
<tr><td>Multi-day project</td><td>Remodel, deck, fence, concrete driveway, interior paint</td><td>After the final walkthrough and punch list</td><td>Asking mid-project invites a review about the dust, not the result</td></tr>
<tr><td>Recurring service</td><td>Pest control, lawn care, house cleaning, pool service</td><td>After the first or second visit, then not again for months</td><td>One ask per customer, not one per visit</td></tr>
<tr><td>Visible-result service</td><td>Pressure washing, window cleaning, holiday lighting</td><td>Same day, while it looks its best (lighting: the evening they're first lit)</td><td>The before-and-after is the whole sale, and it's strongest that day</td></tr>
<tr><td>Maintenance visit</td><td>AC tune-up, furnace check, drain cleaning plan visit</td><td>1 to 2 hours after the visit</td><td>Short and routine, so ask while they remember the tech came</td></tr>
</tbody>
</table>
<p>Trade pages go deeper on this: see review generation for <a href="/marketing/roofing/review-generation">roofers</a>, <a href="/marketing/pest-control/review-generation">pest control</a>, <a href="/marketing/landscaping/review-generation">landscaping</a> and <a href="/marketing/garage-door-repair/review-generation">garage door repair</a>.</p>

<h2>Time of day and day of week</h2>
<p>Daytime and early evening are safe. Late night and early morning are not: a review text at 11pm from a business feels wrong, even if the job ran late. If your automation fires the moment a job closes, add a rule that holds anything after about 8pm until the next morning.</p>
<p>Weekends are fine for homeowners. If you do commercial or property-manager work, those contacts usually answer during business hours, so hold their requests for a weekday.</p>

<h2>When to wait before asking</h2>
<p>Some jobs aren't really finished when the tech closes them. In those cases, hold the request until they are. Waiting is not review gating, as long as the customer still gets asked once the job is truly done.</p>
<ul>
<li><strong>A callback is scheduled.</strong> The drain is slow again or the breaker tripped twice. Fix it, then ask.</li>
<li><strong>Parts are on order.</strong> The tech made a temporary fix and is coming back with the part. Ask after the second visit.</li>
<li><strong>The invoice is in dispute.</strong> Sort out the bill first.</li>
<li><strong>An insurance job is still open.</strong> For storm and water damage work, ask once the work is done, not while the adjuster is still involved.</li>
</ul>
<p>What you must not do is skip people because you think they'll leave a bad review. Every customer gets asked. See <a href="/guides/is-review-gating-allowed">what Google says about review gating</a>.</p>

<h2>Past customers: when is it too late?</h2>
<p>For jobs from the last year or two, it is not too late. Many of those customers were never asked at all. A one-time, polite text that names the job and the month usually gets a good response, because people remember a good contractor. Older than that, the response drops and more numbers have changed. Our guide on <a href="/guides/ask-past-customers-for-google-reviews">asking past customers for Google reviews</a> has the templates. Cooling Comfort, an HVAC company in Inglewood, CA, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> this way, from a list of under 100 past customers.</p>

<h2>How to build timing into your automation</h2>
<ol>
<li><strong>Pick one trigger per job type.</strong> "Job completed" for repairs and tune-ups, "final walkthrough done" or "invoice paid" for projects.</li>
<li><strong>Set the delay.</strong> One to two hours for repairs, next morning for anything closed late, next day for installs.</li>
<li><strong>Add quiet hours.</strong> Nothing goes out late at night or very early. Held messages go the next morning.</li>
<li><strong>Add a hold for open callbacks.</strong> A tag or job status that pauses the request until the callback is closed.</li>
<li><strong>Limit recurring customers to one ask.</strong> Once a customer has been asked, don't ask again on every visit.</li>
<li><strong>Check the first two weeks.</strong> Read who got asked and when. Fix anything that went out too early or too late.</li>
</ol>

<h2>What we set up</h2>
<p>We set the timing for your job types, connect it to Jobber, Housecall Pro (on its plan that allows integrations), or other software through Zapier or Make, and import your list if you don't use job software. One request, one reminder, straight to your Google review page. It costs {{PRICE:reviews}}. See <a href="/services/review-generation">how our review generation works</a>, or copy a message from our <a href="/tools/review-request-templates">review request templates</a>.</p>
`,
    faq: [
      ["What is the best time to ask for a Google review?", "When the job is done and the customer can see the result, while it is still fresh. For most repairs that's an hour or two after the job. For installs, the next day. For roofs and remodels, after the final cleanup or walkthrough."],
      ["Should I send a review request right after the job?", "Not the second the tech leaves. A short delay of an hour or two feels natural. Instant requests can arrive while the crew is still packing up, which feels pushy."],
      ["Is it OK to wait if the customer had a problem?", "Yes, if the job isn't really finished. Fix the callback, then ask. What you can't do is skip customers you think will be unhappy. Everyone gets asked."],
      ["How often should I ask recurring customers like pest control or lawn care?", "Once, early in the relationship. Asking after every visit annoys people, and each Google account can only leave one review per business anyway, so a second ask only asks them to edit it. A single ask after the first or second visit is enough."],
      ["Can someone set the timing up for me?", "Yes. We set the timing per job type as part of our review automation, which costs {{PRICE:reviews}}."],
    ],
  },

  // 3. Reminder sequences
  {
    slug: "review-request-reminders",
    path: "/guides/review-request-reminders",
    title: "Review Request Reminders: How Many and How Far Apart",
    description:
      "How many review request reminders to send, how far apart, and when to stop. Why one reminder works better than three, with a sequence you can copy.",
    h1: "Review request reminders: how many to send and when to stop",
    lede: "Most customers who don't respond to your first review request aren't saying no. They forgot. One well-timed reminder catches them. More than that starts costing you goodwill.",
    eyebrow: "Review reminders",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Want a reminder sequence that knows when to stop?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Send one review request and one reminder, two to three days apart, then stop. Stop early if the customer leaves a review, texts back, or opts out. A second or third reminder adds a few reviews at the cost of annoying people who already paid you.</p></div>

<h2>Why a reminder is worth sending</h2>
<p>Picture the homeowner who got your text. They were in the middle of dinner, they meant to do it later, and by the next day your message was buried under school group chats and delivery updates. They weren't unhappy. They just forgot.</p>
<p>That is most of the people who don't respond the first time. A single reminder a couple of days later reaches them when they have a minute. It's the cheapest review you'll ever get, because the work is already done and the customer already likes you.</p>

<h2>How many reminders: the trade-off</h2>
<table>
<thead><tr><th>Sequence</th><th>What tends to happen</th><th>Our take</th></tr></thead>
<tbody>
<tr><td>Request only, no reminder</td><td>You only hear from people who act right away. The forgetful-but-happy customers are lost.</td><td>Leaves easy reviews on the table</td></tr>
<tr><td>Request plus one reminder</td><td>Catches the people who meant to do it. Few complaints, because one nudge feels polite.</td><td>What we recommend and use</td></tr>
<tr><td>Request plus two reminders</td><td>A few more reviews, and more "please stop" replies and opt-outs.</td><td>Not worth it for most shops</td></tr>
<tr><td>Three or more reminders</td><td>Customers feel chased. Some opt out of all your texts, including future maintenance reminders and offers.</td><td>Avoid</td></tr>
</tbody>
</table>
<p>The hidden cost of over-reminding is the opt-out. A customer who replies STOP to your third review reminder won't get your fall furnace tune-up text either. That list is worth more than one review.</p>

<h2>The sequence we recommend</h2>
<ol>
<li><strong>Day 0: the request.</strong> A short text an hour or two after a repair, or the next day after an install, with first name, your name, the job and your direct Google review link. Email goes alongside it when you have one.</li>
<li><strong>Day 2 or 3: one reminder.</strong> Only to people who haven't reviewed, replied or opted out. Shorter than the first message, no guilt, same link.</li>
<li><strong>Then stop.</strong> No third message, no "last chance," no weekly drip. The customer moves to your normal list for maintenance reminders and seasonal offers.</li>
</ol>
<p>For a past-customer campaign, the same rule applies: one message, one reminder, done. If someone didn't respond to either, they've made their choice.</p>

<h2>What the reminder should say</h2>
<p>The reminder is not a copy of the first text. It's shorter, lighter, and makes it clear you won't ask again. Something like:</p>
<div class="callout"><p>Hi Dana, Mike from Valley Heating again. No pressure at all. If you get a minute, here's that review link: [link]. Thanks again for having us out.</p></div>
<p>Things to leave out: "We noticed you haven't left a review yet" (sounds like surveillance), "last chance" (there's nothing to lose), and any offer. A discount for a review breaks Google's rules, see <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews</a>. More wording in our <a href="/tools/review-request-templates">review request templates</a>.</p>

<h2>When the sequence should stop early</h2>
<ul>
<li><strong>They left a review.</strong> Most review tools match new reviews to customers by name. It's not perfect, since people review under nicknames or a spouse's account, which is one more reason to keep it to one reminder.</li>
<li><strong>They texted back anything.</strong> A reply means a conversation has started. Whether it's "done!" or "the unit's making a noise," a person should answer it, and no automated reminder should land on top.</li>
<li><strong>They opted out.</strong> STOP means stop, for everything, immediately.</li>
<li><strong>A callback got booked.</strong> Pause the reminder until the follow-up visit is finished.</li>
</ul>
<p>Stopping because someone replied with a complaint is not review gating. They already received the request and the link. Gating is deciding who gets asked based on whether you think they're happy. See <a href="/guides/is-review-gating-allowed">what Google says about review gating</a>.</p>

<h2>Text or email for the reminder?</h2>
<p>Text gets read. Most homeowners open a text within minutes, and an email can sit unopened for days. For most home-service customers, text for the request and text for the reminder works best.</p>
<p>Email earns its place in two cases: when the number on file is a landline (texts can't reach it), and when the customer is a property manager or office contact who lives in their inbox. Some shops send the request by text and the reminder by email, which gives people a second way to find the link without a second buzz on their phone.</p>
<p>Either way, business texting in the US needs 10DLC registration, or carriers may block your messages. See <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>.</p>

<h2>Reminders in busy season</h2>
<p>The first heat wave, the first hard freeze, the week after a hailstorm: that's when your volume doubles and nobody in the office has time to think about reviews. It's also when a sequence with too many steps causes trouble. A customer who had an AC repair on Monday and a follow-up visit on Thursday can end up with a request, a reminder and a second request from the second job, all inside a week.</p>
<p>Two simple rules prevent that. First, one ask per customer in a set window, for example 90 days, no matter how many jobs they book. Second, if a customer already reviewed you, they don't get asked again for the next job. Both are easy to set up once and save you from the "you already asked me" reply.</p>

<h2>Check your sequence once a month</h2>
<p>Look at three numbers: how many requests went out, how many reviews came in, and how many people opted out. If opt-outs climb, your messages are too frequent or too long. If reviews are low but opt-outs are low too, look at timing and whether the link opens straight to the review box. Our <a href="/tools/google-review-calculator">Google review calculator</a> shows how many reviews you need to catch the shops ahead of you.</p>

<h2>What we set up</h2>
<p>Our review automation sends one request and at most one reminder, stops when the customer reviews, replies or opts out, and sends every request to your Google review page only. Replies land in one inbox so someone can answer them. It costs {{PRICE:reviews}}. See <a href="/services/review-generation">our review generation service</a>, or how it works for <a href="/marketing/electricians/review-generation">electricians</a> and <a href="/marketing/handyman/review-generation">handyman businesses</a>.</p>
`,
    faq: [
      ["How many times should I remind a customer to leave a review?", "Once. A request plus one reminder two to three days later catches most of the people who meant to do it. More reminders add a few reviews but raise opt-outs and annoy customers."],
      ["How long should I wait before sending a review reminder?", "Two to three days after the first request. Sooner feels pushy, and much later the job is no longer fresh."],
      ["Should the reminder offer a discount?", "No. Offering anything in return for a review breaks Google's rules and can get reviews removed. Keep the reminder short, friendly and free of offers."],
      ["What if a customer replies to the review request with a complaint?", "Stop the reminder and have a person answer the same day. They already have the link. Fixing the problem is what matters, and they may still review later."],
      ["Can you run the reminders for me?", "Yes. One request and one reminder, with stop rules, are part of our review automation. It costs {{PRICE:reviews}}."],
    ],
  },

  // 4. AI review replies
  {
    slug: "automate-google-review-replies",
    path: "/guides/automate-google-review-replies",
    title: "Automating Google Review Replies With AI: What to Hand Off",
    description:
      "Which Google review replies you can automate with AI, which to approve first and which to write yourself. A simple split for home-service owners.",
    h1: "Automating Google review replies with AI: what to hand off and what to keep",
    lede: "AI can take most of the reply work off your plate. It should not be the one answering a customer whose basement flooded. Here is how to split it.",
    eyebrow: "Review replies",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Want every review answered in your voice?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Let AI draft replies to positive reviews and post them after a quick look. Have it draft 3 and 4-star replies for you to approve. Write 1 and 2-star replies yourself, along with anything about damage, safety, money or a named employee. Never put job details, addresses or prices in a public reply.</p></div>

<h2>Why replies are worth the time</h2>
<p>Your replies aren't for the person who left the review. They're for the next homeowner reading your profile at 10pm, deciding who to call about their leaking water heater. A short, specific reply under every review shows a real owner who pays attention. A profile with forty reviews and no replies looks like nobody is home.</p>
<p>The problem is time. Writing a fresh, non-generic thank-you under every five-star review is the kind of task that falls apart in busy season. That's where AI earns its keep.</p>

<h2>What to automate, what to approve, what to write yourself</h2>
<table>
<thead><tr><th>Review</th><th>Who writes it</th><th>How</th></tr></thead>
<tbody>
<tr><td>5 stars with a comment</td><td>AI drafts, posts after a quick check</td><td>Thank them by first name and mention the job or the tech they named</td></tr>
<tr><td>5 stars, no text</td><td>AI, short</td><td>One or two sentences. Vary them so they don't all read the same</td></tr>
<tr><td>4 stars with a small gripe</td><td>AI drafts, you approve</td><td>Thank them and answer the gripe plainly ("we've told dispatch about the arrival window")</td></tr>
<tr><td>3 stars</td><td>AI drafts, you edit</td><td>Usually a real issue under polite words. Acknowledge it and offer a call</td></tr>
<tr><td>1 or 2 stars</td><td>You</td><td>Calm, short, no arguing, take it offline. See our <a href="/guides/how-to-respond-to-negative-google-reviews">negative review reply guide</a></td></tr>
<tr><td>Mentions damage, safety, injury, insurance or a refund</td><td>You, maybe after a call</td><td>Anything you post can be read later by an adjuster or a lawyer</td></tr>
<tr><td>Names an employee in a complaint</td><td>You</td><td>Talk to the employee first. Never blame them in public</td></tr>
<tr><td>Not your customer or looks fake</td><td>You</td><td>Report it through Google first. See <a href="/guides/how-to-remove-fake-google-reviews">removing fake Google reviews</a></td></tr>
</tbody>
</table>

<h2>What AI does well</h2>
<ul>
<li><strong>Variety.</strong> Thirty reviews in a month need thirty replies that don't all say "Thanks for choosing us!" AI can write different, natural replies without you staring at a blank box.</li>
<li><strong>Picking up details.</strong> If the review says "Carlos had our furnace running in an hour," a good draft thanks them and mentions Carlos and the furnace.</li>
<li><strong>Speed.</strong> Replies go up within a day or two instead of piling up for a slow week that never comes.</li>
<li><strong>Your voice.</strong> Given a few of your own past replies, it can sound like you: short and plain if that's how you talk, warmer if that's your style.</li>
</ul>

<h2>Where AI gets it wrong</h2>
<ul>
<li><strong>It invents things.</strong> It may thank someone for a "new AC install" when they had a repair. Someone should glance at every draft.</li>
<li><strong>It over-apologizes or over-promises.</strong> "We will make this right at no cost" is a promise you may not want to make in public.</li>
<li><strong>It stuffs keywords.</strong> Replies that all end with "best plumber in Mesa" read like spam to customers. Mention your service or town only where it fits naturally.</li>
<li><strong>It shares too much.</strong> Never post the address, the price, what was found in the crawlspace or anything the customer told you privately.</li>
</ul>

<h2>How a reply workflow runs</h2>
<ol>
<li><strong>A new review comes in.</strong> Your review tool or Google sends a notification.</li>
<li><strong>It gets sorted by stars and keywords.</strong> Positive reviews go to the auto-draft lane. Low stars, or words like "damage," "leak," "refund," "lawyer" or a staff name in a complaint, go straight to you.</li>
<li><strong>AI drafts a reply</strong> using the review text, the job type and examples of your past replies.</li>
<li><strong>Someone checks it.</strong> For five-star reviews it's a ten-second read. For 3 and 4-star reviews, you approve or edit.</li>
<li><strong>The reply posts on your Google Business Profile.</strong> You can edit it later if needed.</li>
<li><strong>Bad reviews get a phone call.</strong> The public reply is short. The real fix happens on the phone.</li>
</ol>

<h2>Three replies, side by side</h2>
<p>Here's what the split looks like in practice for a plumbing shop.</p>
<p><strong>Five stars, "Jake fixed our water heater same day and explained everything."</strong> AI draft, posted after a quick read: "Thanks, Linda. Glad Jake got your hot water back the same day. We'll pass your note along to him."</p>
<p><strong>Four stars, "Great work, but the arrival window was four hours."</strong> AI draft, approved with one change: "Thanks for the honest feedback, Tom. You're right that four hours is a long window. We're tightening how we schedule morning calls. Glad the drain is running clear."</p>
<p><strong>One star, "They left a puddle under my sink and won't return my calls."</strong> Written by the owner after calling the customer: "Karen, I'm sorry about this. I called you this afternoon and we've set a time for me to come out myself on Thursday. Thanks for letting us know."</p>
<p>The first two take seconds. The third takes a phone call, and it's the one future customers read most closely.</p>

<h2>Rules for every reply, written by anyone</h2>
<ul>
<li>Never ask a customer to change or remove a review in exchange for a refund, discount or redo. Fix the problem because it's right. If they choose to update the review, that's up to them.</li>
<li>Don't argue facts in public, even when you're right. State your side in one calm sentence and offer a call.</li>
<li>Keep it short. Two or three sentences for good reviews, four or five at most for bad ones.</li>
<li>Reply to every review. Skipping the bad ones looks worse than a calm reply.</li>
</ul>
<p>Want wording to start from? Our <a href="/tools/review-response-templates">review response templates</a> cover the common cases.</p>

<h2>What we do</h2>
<p>We reply to every Google review in your voice. Positive reviews get specific, varied replies. For bad reviews, we check the facts with you before anything is posted. Replies are part of our review automation, along with requests after every job and one reminder, all sent to your Google review page only. It costs {{PRICE:reviews}}. See <a href="/services/review-generation">our review generation service</a> or the <a href="/features/ai-review-requests-and-replies">AI review requests and replies feature</a>. For the bigger picture, see <a href="/guides/home-services-review-management">review management for home services</a>.</p>
`,
    faq: [
      ["Is it OK to use AI to reply to Google reviews?", "Yes, as long as the replies are accurate, polite and don't share private details. Have someone read every draft before it posts, and write replies to bad reviews yourself."],
      ["Should I reply to reviews with no text, just stars?", "Yes, briefly. A one or two sentence thank-you is enough. Vary the wording so your profile doesn't fill up with identical replies."],
      ["Should I put keywords like my city and service in review replies?", "Only where they fit naturally. Replies stuffed with the same keyword phrase read like spam to the people you're trying to win over."],
      ["Can I ask a customer to change a bad review after I fix the problem?", "Fix the problem first. Don't tie a refund, discount or redo to changing the review. If they decide to update it on their own, that's their choice."],
      ["Do you reply to reviews for me?", "Yes. Review replies are included in our review automation, which costs {{PRICE:reviews}}. For bad reviews we check the facts with you before anything is posted."],
    ],
  },

  // 5. Setup with or without job software
  {
    slug: "set-up-automatic-review-requests",
    path: "/guides/set-up-automatic-review-requests",
    title: "How to Set Up Automatic Review Requests (Any Software)",
    description:
      "Set up automatic Google review requests from a job-completed trigger in Jobber, Housecall Pro, ServiceTitan, Workiz or QuickBooks, or with no software.",
    h1: "How to set up automatic review requests, with or without job software",
    lede: "Whatever you run your jobs in, the setup comes down to the same pieces: a trigger, a message, a link, one reminder and a test. Here's how to wire it up for your tools.",
    eyebrow: "Review request setup",
    readMinutes: 7,
    article: { date: DATE },
    ctaTitle: "Want us to wire up your review requests?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Get your direct Google review link, pick one trigger (job completed or invoice paid), connect it to a texting tool, write one request and one reminder, register your number for business texting, and test it on your own phone before turning it on. Jobber connects directly, Housecall Pro on its plan that allows integrations, most other software through Zapier or Make, and with no software you start from a customer list.</p></div>

<h2>What you need before you start</h2>
<ul>
<li><strong>Your direct Google review link.</strong> Not your website and not your Maps listing: the link that opens the review box. Build it with our <a href="/tools/google-review-link-generator">Google review link generator</a>.</li>
<li><strong>A verified Google Business Profile.</strong> If yours isn't verified, reviews can't build up on it. See <a href="/guides/google-business-profile-verification-problems">Google Business Profile verification problems</a>.</li>
<li><strong>Mobile numbers on your customer records.</strong> Texts can't reach landlines. Collect email too, as a fallback.</li>
<li><strong>A registered texting number.</strong> US business texting needs 10DLC registration. See <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>.</li>
<li><strong>A habit of closing jobs.</strong> If techs leave jobs open in the app, no trigger will fire. This is the most common reason setups fail.</li>
</ul>

<h2>Pick your trigger</h2>
<p>The trigger is the event that starts the request. Pick one and stick with it.</p>
<table>
<thead><tr><th>Trigger</th><th>Best for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Job marked complete</td><td>Repairs, service calls, tune-ups, cleaning and pest visits</td><td>Techs who forget to close jobs, or close them from the truck days later</td></tr>
<tr><td>Invoice paid</td><td>Installs and projects where payment means the customer is satisfied</td><td>Commercial and property-manager accounts that pay weeks later</td></tr>
<tr><td>Final walkthrough or stage change</td><td>Roofs, remodels, decks, fences, concrete</td><td>Needs a clear stage in your software that the crew actually uses</td></tr>
<tr><td>Manual tap in the CRM</td><td>Shops with no job software, or very low volume</td><td>Only works if someone taps it every day</td></tr>
</tbody>
</table>
<p>Whichever you pick, add a short delay. A request that lands while the crew is still loading the truck feels pushy. An hour or two after a repair, the next morning for anything that closed late at night, and the next day for an install all work well.</p>

<h2>How it connects to your software</h2>
<table>
<thead><tr><th>Your software</th><th>How the trigger reaches the review system</th><th>Guide</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Official integration. A completed job flows straight through.</td><td><a href="/blog/jobber-google-reviews">Jobber Google reviews</a></td></tr>
<tr><td>Housecall Pro</td><td>Connects on its plan that allows integrations</td><td><a href="/blog/housecall-pro-google-reviews">Housecall Pro Google reviews</a></td></tr>
<tr><td>ServiceTitan</td><td>Through Zapier or Make</td><td><a href="/blog/servicetitan-review-requests">ServiceTitan review requests</a></td></tr>
<tr><td>Workiz</td><td>Through Zapier or Make</td><td><a href="/blog/workiz-google-reviews">Workiz Google reviews</a></td></tr>
<tr><td>QuickBooks</td><td>Through Zapier or Make, usually on a paid invoice</td><td><a href="/integrations/quickbooks">QuickBooks integration</a></td></tr>
<tr><td>Other job software</td><td>Through Zapier or Make if it offers a job or invoice event</td><td><a href="/integrations">All integrations</a></td></tr>
<tr><td>No software</td><td>We import your customer list. New jobs go in by marking the customer done in the CRM on your phone.</td><td><a href="/guides/ask-past-customers-for-google-reviews">Asking past customers</a></td></tr>
</tbody>
</table>
<p>Some job software has its own review request feature on certain plans. If yours works and actually goes out after every job, keep using it. The per-software guides above explain where those built-in features fall short.</p>

<h2>Setting it up, step by step</h2>
<ol>
<li><strong>Get your review link</strong> and open it on your phone to make sure it goes straight to the review box.</li>
<li><strong>Choose the trigger</strong> from the table above. One trigger, not three.</li>
<li><strong>Connect your software.</strong> Use the direct integration if there is one. Otherwise, a Zapier or Make step that watches for "job completed" or "invoice paid" and passes the customer's first name, mobile number, email and job type.</li>
<li><strong>Register your texting number</strong> for 10DLC before you send anything, so carriers don't filter you.</li>
<li><strong>Send as jobs finish, not in one big blast.</strong> Steady requests look normal. If reviews you expected never appear, see <a href="/guides/google-reviews-not-showing-up">why Google reviews aren't showing up</a>.</li>
<li><strong>Write the request.</strong> First name, your name, the job, one link, an opt-out. No survey, no star picker, no offer. Start from our <a href="/tools/review-request-templates">review request templates</a>.</li>
<li><strong>Write one reminder</strong> for two to three days later, sent only if they haven't reviewed, replied or opted out. More than one reminder costs you opt-outs.</li>
<li><strong>Set quiet hours and a delay</strong> so nothing goes out the second the tech closes the job or late at night.</li>
<li><strong>Test it.</strong> Create a fake job with your own name and number, complete it, and check the text arrives, reads well and the link opens the review box.</li>
<li><strong>Turn it on</strong> and read every message that goes out in the first week.</li>
</ol>

<h2>What the techs need to do</h2>
<p>Almost nothing, and that's the point. The one habit that matters is closing the job in the app before leaving the driveway, with the right customer phone number on file. Tell the crew why: the review text goes out from that tap, and their name in a review is good for them too. If a tech mentions the review in person ("you'll get a short text from us, an honest Google review would really help"), the text that follows doesn't come out of nowhere. A review card with an NFC chip helps too, see <a href="/guides/google-review-qr-code-and-nfc-cards">Google review QR codes and NFC cards</a>.</p>

<h2>Mistakes that quietly break a setup</h2>
<ul>
<li><strong>Testing on a customer.</strong> Always test on your own phone first.</li>
<li><strong>Two systems sending at once.</strong> Your job software's built-in request and a separate tool both fire, and the customer gets two texts. Turn one off.</li>
<li><strong>A filter step that routes unhappy customers away.</strong> Some tools offer a "how did we do?" page that sends low scores to a private form. That's review gating, and Google doesn't allow it. See <a href="/guides/is-review-gating-allowed">is review gating allowed</a>.</li>
<li><strong>Forgetting the past customers.</strong> Automation only covers new jobs. A one-time request to customers from the last year or two is usually the fastest way to close the gap.</li>
</ul>

<h2>What it can look like</h2>
<p>A working setup plus a one-time past-customer push is what moved Presidential Roofing in Utah from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>, and got Cooling Comfort in Inglewood, CA, <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of under 100 past customers. Your numbers will depend on your job volume and your work.</p>

<h2>Or we set it up for you</h2>
<p>We connect your software, import your list if you don't have any, register your texting, write the request and the one reminder in your voice, test it, and reply to the reviews that come in. Every request goes to your Google review page only, with no filtering and no incentives. New clients also get free custom NFC review cards. It costs {{PRICE:reviews}}. See <a href="/services/review-generation">our review generation service</a>, or how it works for <a href="/marketing/fence-companies/review-generation">fence companies</a>, <a href="/marketing/cleaning-services/review-generation">cleaning services</a> and <a href="/marketing/painting/review-generation">painters</a>.</p>
`,
    faq: [
      ["How do I send review requests automatically when a job is completed?", "Connect your job software to a texting tool so the 'job completed' event sends a short text with your Google review link. Jobber connects directly, Housecall Pro on its plan that allows integrations, and most other software through Zapier or Make."],
      ["Can I automate review requests without job software?", "Yes. Start with a list of past customers, then mark each new job done in a CRM on your phone. That one tap sends the request and the reminder."],
      ["Should I trigger on job completed or invoice paid?", "Job completed for repairs and service visits. Invoice paid or a final walkthrough stage for installs and projects. Avoid invoice paid for accounts that pay on long terms."],
      ["Do I need to register my number to send review texts?", "Yes. Business texting in the US needs 10DLC registration, or carriers may filter or block your messages. We handle it for clients."],
      ["How much does it cost to have it set up and run?", "Our review automation costs {{PRICE:reviews}}, including setup, the integration, texting registration, the reminder and review replies."],
    ],
  },
];

export const meta = {
  "google-review-automation": { topics: ["reviews"] },
  "when-to-send-a-review-request": { topics: ["reviews"] },
  "review-request-reminders": { topics: ["reviews"] },
  "automate-google-review-replies": { topics: ["reviews"] },
  "set-up-automatic-review-requests": { topics: ["reviews"] },
};
