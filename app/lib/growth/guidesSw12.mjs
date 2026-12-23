// "Software reviews" guides, batch 12 (added 2026-12-02 morning by the daily growth run).
//
// 1. hvac-service-reminder-software: new cluster from fresh Search Console data (28 days to 2026-11-30):
//    "boiler service reminder software" 18 impressions @ 38.8 with no dedicated page. Intent: an HVAC / heating owner
//    who wants tune-up and boiler service reminders to go out on their own so past customers rebook every season.
//    Page 1 on 2026-12-02: UK vendor pages (Tradify, Joblogic, Gas Engineer Software) and affiliate "top 10" lists
//    (WifiTalents, Gitnux, ZipDo, Worldmetrics). None is written for a US shop, none gives message wording, timing or the
//    "stop once they book" logic. That's the gap.
//    Sources: ENERGY STAR maintenance checklist (spring/fall contractor check-ups, 5-10% savings from regular maintenance,
//    consider replacing a furnace or boiler over 15 years old); vendor pages named in the text.
// 2. gorilladesk-reviews: owner's next-ideas list (research/gsc-keywords-2026-11-30.md, "more product reviews").
//    Page 1: Capterra and GetApp listings quoting older prices (one Capterra listing shows Growth at $299).
//    Sources read 2026-12-02: gorilladesk.com/pricing ($49 / $99 / $149 per route a month, extra routes, 14-day trial,
//    no contract, SMS number $5/mo + text credits); Capterra/GetApp summaries (about 277 reviews, mostly positive; cost
//    rising with routes and Pro features is the main complaint). Capterra blocked the automated read, so no star
//    rating is quoted.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const ES = (t = "ENERGY STAR's maintenance checklist") => A("https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist", t);
const GD_PRICE = (t = "GorillaDesk's pricing page") => A("https://gorilladesk.com/pricing/", t);
const CAPTERRA = (t = "Capterra") => A("https://www.capterra.com/p/130290/GorillaDesk/", t);
const GETAPP = (t = "GetApp") => A("https://www.getapp.com/industries-software/a/gorilladesk/reviews/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No software yet? We import your customer list.`;
const PROOF = `Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.`;

export const guidesSw12 = [
  // ---------------------------------------------------------------- 1. HVAC / boiler service reminder software
  {
    slug: "hvac-service-reminder-software",
    path: "/guides/hvac-service-reminder-software",
    title: "HVAC & Boiler Service Reminder Software: Automate Tune-Ups",
    description: "How HVAC and boiler service reminder software works, what it must do to fill your shoulder seasons, where to get it, and 3 reminder texts you can copy today.",
    h1: "HVAC and boiler service reminder software: get past customers to rebook every season",
    lede: "Service reminder software keeps each customer's last service date and sends a text or email when the next tune-up or boiler service is due, with an easy way to book. For a US heating and cooling shop it's the cheapest way to fill spring and fall: the customers already know you, and the reminder does the asking. What separates good reminder software from a calendar alert is four things: a due date per piece of equipment, texts the customer can reply to, a way to book, and follow-ups that stop the moment they book.",
    eyebrow: "Repeat customers", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your past customers booked before the busy season?",
    content: `
<div class="callout"><p><strong>Short version:</strong> set the next due date when a tune-up is finished, send the first reminder about six weeks before it's due, follow up twice if there's no reply, and stop as soon as they book. Text first, email second. Put maintenance-plan members at the front of the line. You may already own the software (most job software has some kind of reminder); what's usually missing is someone setting up the timing, the wording and the follow-up.</p></div>

<h2>What is service reminder software?</h2>
<p><strong>Service reminder software</strong> is a tool that tracks when each customer's equipment was last serviced and automatically contacts them when the next service is due. In heating and cooling that means AC tune-ups in spring, furnace and boiler service in fall, filter changes and maintenance-plan visits. A good one sends the reminder by text, lets the customer reply or book, and keeps following up until they do or say no.</p>
<p>Searches for "boiler service reminder software" mostly turn up UK tools, because annual gas boiler servicing is a big deal there. In the US the same need shows up as HVAC tune-up reminders, and boilers matter most in older homes in the Northeast and Midwest. The steps on this page work for both.</p>

<h2>Why tune-up reminders are worth setting up</h2>
<ul>
<li><strong>The customer already trusts you.</strong> A reminder to someone you've served is a far easier yes than winning a stranger from Google.</li>
<li><strong>There's a real reason to book.</strong> ${ES()} tells homeowners to have a contractor check the system each spring and fall, and says regular maintenance can cut heating and cooling costs by 5% to 10%. That's a line you can use in the reminder.</li>
<li><strong>It fills the slow weeks.</strong> Tune-ups booked in March, April, September and October keep techs busy before the heat and the cold hit.</li>
<li><strong>It finds replacement jobs.</strong> The same ENERGY STAR checklist says to consider replacing a furnace or boiler that's more than 15 years old. A tune-up on old equipment is often where a replacement conversation starts.</li>
<li><strong>It brings in Google reviews.</strong> Every finished tune-up is a happy customer you can ask for a review the same day.</li>
</ul>

<div class="remind-year" role="img" aria-label="A heating and cooling reminder year. Cooling tune-ups are booked March to May, heating and boiler service September to November. Each season gets three reminder texts: about six weeks before the window, two weeks later if there is no reply, and a day before the booked visit, then a Google review request after the job.">
<p class="remind-year-title">A reminder year for a heating and cooling shop</p>
<ol class="remind-year-months">
<li>Jan</li><li class="is-send">Feb</li><li class="is-cool">Mar</li><li class="is-cool">Apr</li><li class="is-cool">May</li><li>Jun</li><li>Jul</li><li class="is-send">Aug</li><li class="is-heat">Sep</li><li class="is-heat">Oct</li><li class="is-heat">Nov</li><li>Dec</li>
</ol>
<ul class="remind-year-key">
<li><span class="remind-year-dot is-send"></span>First reminder goes out (about 6 weeks before the window)</li>
<li><span class="remind-year-dot is-cool"></span>AC tune-up window</li>
<li><span class="remind-year-dot is-heat"></span>Furnace and boiler service window</li>
</ul>
<ol class="remind-year-touches">
<li><strong>Week 0</strong>Reminder text with a reply-to-book line</li>
<li><strong>Week 2</strong>One follow-up if no reply</li>
<li><strong>Week 4</strong>Last nudge, or an email</li>
<li><strong>Day before</strong>Visit confirmation</li>
<li><strong>Same day</strong>Google review request after the job</li>
</ol>
<p class="remind-year-note">Shift the months to your climate. Maintenance-plan members get the first texts and the first open slots.</p>
</div>

<h2>What good reminder software must do</h2>
<p>Most tools can send a reminder. Fewer can run the whole thing without someone babysitting it. Check for these before you pay for anything new:</p>
<ol>
<li><strong>A due date per piece of equipment, not per customer.</strong> A home with a furnace and an AC needs two dates. A boiler and a heat pump need different visits.</li>
<li><strong>The next due date sets itself.</strong> When the tech closes the job, the next service date should be set without anyone typing it in.</li>
<li><strong>Text first.</strong> People read texts. Email is a backup, not the main channel.</li>
<li><strong>Two-way replies.</strong> If the customer texts back "next Tuesday?", someone (or a texting AI) has to see it and answer fast.</li>
<li><strong>A way to book.</strong> A booking link, or a simple "reply YES and we'll call you". A reminder with no next step is just a notice.</li>
<li><strong>Follow-ups that stop.</strong> Two or three touches if there's no reply, and nothing more once they book or say no.</li>
<li><strong>Groups.</strong> Maintenance-plan members, equipment over 15 years old, customers you haven't seen in two years: each group gets its own message.</li>
<li><strong>Sent a few at a time.</strong> Spread across days, not your whole list in one afternoon. That's easier on your phones, and texting carriers watch for sudden blasts.</li>
</ol>

<h2>Where do you get service reminder software?</h2>
<table>
<thead><tr><th>Option</th><th>Examples</th><th>Good at</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>The job software you already pay for</td><td>Jobber, Housecall Pro, ServiceTitan and similar</td><td>Your customer and job history are already there</td><td>Reminders are often basic. Check whether it texts, handles replies and follows up on its own</td></tr>
<tr><td>UK boiler and gas tools</td><td>${A("https://www.joblogic.com/en-us/features/boiler-servicing-software/", "Joblogic")}, ${A("https://gasengineersoftware.co.uk/blog/how-to-set-up-gas-boiler-service-reminders/", "Gas Engineer Software")}, ${A("https://www.tradifyhq.com/uk/features/service-reminder-software", "Tradify")}</td><td>Annual service dates per property, reminders tied to service records and certificates</td><td>Built around UK gas-safety paperwork; less useful for a US HVAC shop</td></tr>
<tr><td>Texting-only tools</td><td>SMS platforms with HVAC templates</td><td>Sending and scheduling texts</td><td>You still have to export lists, track due dates and answer replies yourself</td></tr>
<tr><td>A CRM with automations</td><td>HighLevel and similar, connected to your job software</td><td>Due-date triggers, two-way texts, follow-up that stops on booking, campaigns by group</td><td>Needs to be set up and kept running by someone</td></tr>
</tbody>
</table>
<p>Not sure which job software you should be on in the first place? See our ${A("/guides/hvac-software-reviews", "HVAC software reviews")} and ${A("/guides/best-crm-for-hvac", "best CRM for HVAC")}.</p>

<h2>Three reminder texts you can copy</h2>
<p>Keep them short, use the customer's first name, and give one clear next step. Replace the brackets.</p>
<blockquote class="msg-template"><p><strong>First reminder (about 6 weeks before):</strong> Hi [first name], it's [your name] at [company]. Your [AC / furnace / boiler] is due for its [spring / fall] check-up. A tune-up now helps avoid a breakdown when it gets [hot / cold]. Reply YES and we'll text you a couple of times that work, or book here: [link].</p></blockquote>
<blockquote class="msg-template"><p><strong>Follow-up (2 weeks later, no reply):</strong> Hi [first name], just checking you saw this. We're booking [spring / fall] tune-ups now and the good slots go first. Want me to hold one for you? Reply with a day that works.</p></blockquote>
<blockquote class="msg-template"><p><strong>Day before the visit:</strong> Hi [first name], [tech name] from [company] is booked for your [system] check-up tomorrow between [time window]. Reply C to confirm or R to move it.</p></blockquote>
<p>More wording for other moments in ${A("/tools/contractor-text-templates", "our free text templates for contractors")}.</p>

<h2>Do the math with your own numbers</h2>
<p>Here's how to work out what a reminder program is worth to you. These are example numbers, not a promise: put in yours.</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Yours</th></tr></thead>
<tbody>
<tr><td>Past customers due for a tune-up this season</td><td>400</td><td></td></tr>
<tr><td>Share who book after the reminders</td><td>1 in 5 = 80 visits</td><td></td></tr>
<tr><td>Your tune-up price</td><td>Your price × 80</td><td></td></tr>
<tr><td>Repairs and replacements found on those visits</td><td>Count them for one season</td><td></td></tr>
<tr><td>Google review requests sent after those visits</td><td>80</td><td></td></tr>
</tbody>
</table>
<p>Track the second line for one season and you'll know your real number. If you sell maintenance plans, our ${A("/tools/maintenance-plan-calculator", "maintenance plan calculator")} and guide on ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")} show how reminders and plans work together.</p>

<h2>Mistakes that kill reminder programs</h2>
<ul>
<li><strong>Texting the whole list on one day.</strong> Your phone rings off the hook for a day, then nothing. Spread it out.</li>
<li><strong>Texting without permission or a registered number.</strong> Business texting in the US runs through carrier registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} before you send, and only text customers who gave you their number for service.</li>
<li><strong>No one answers the replies.</strong> A customer who replies "yes" and hears nothing for two days books with someone else.</li>
<li><strong>Reminders keep coming after they booked.</strong> It looks careless and people opt out.</li>
<li><strong>One message for everyone.</strong> A plan member, a customer with a 20-year-old boiler and someone you haven't seen in three years need different words.</li>
</ul>

<h2>What about customers who haven't booked in years?</h2>
<p>Reminders keep current customers coming back. Customers you haven't seen in two or more years need a different message: a "we haven't seen you in a while" check-in rather than a "you're due" note. See ${A("/guides/win-back-past-customers", "how to win back past customers")}.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that brings jobs in, and seasonal and past-customer campaigns are part of that: reminder texts by group, follow-ups that stop when someone books, and missed-call text-back so a customer who calls back about a reminder never hits voicemail. After every finished job, a Google review request goes out, to Google only. ${CONNECT}</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or call us.</p>
<p>More on repeat business: ${A("/guides/how-to-sell-maintenance-plans", "selling maintenance plans")}, ${A("/guides/win-back-past-customers", "winning back past customers")} and ${A("/guides/hvac-software-reviews", "HVAC software reviews")}.</p>
`,
    faq: [
      ["What is service reminder software?", "It's software that tracks when each customer's equipment was last serviced and automatically texts or emails them when the next service is due, with a way to book. HVAC shops use it for spring AC tune-ups, fall furnace and boiler service, filter changes and maintenance-plan visits."],
      ["When should HVAC tune-up reminders go out?", "About six weeks before the season's tune-up window, with one follow-up two weeks later and a last nudge two weeks after that, then a confirmation the day before the visit. Stop as soon as the customer books or says no."],
      ["How often should a boiler or furnace be serviced?", "ENERGY STAR's maintenance checklist tells homeowners to have a contractor check the heating and cooling system each spring and fall, and says regular maintenance can cut heating and cooling costs by 5% to 10%. Manufacturers may set their own service intervals, so check the equipment's manual."],
      ["Does Jobber or Housecall Pro send service reminders?", "Most job software has some kind of reminder or recurring job. Check whether it sends texts on its own, lets the customer reply or book, and follows up when there's no answer. If it doesn't, a CRM connected to your job software can run that part."],
      ["Is it legal to text customers service reminders?", "Business texting in the US needs a registered number (A2P 10DLC) and the customer's permission. Only text customers who gave you their number for service, include a way to opt out, and ask a lawyer if you're unsure about marketing messages."],
      ["What's the best boiler service reminder software?", "UK tools such as Joblogic, Gas Engineer Software and Tradify are built around UK gas-safety servicing. For a US heating and cooling shop, the best option is usually the job software you already use, or a CRM connected to it, set up with a due date per system, two-way texts and follow-ups."],
    ],
  },

  // ---------------------------------------------------------------- 2. GorillaDesk reviews
  {
    slug: "gorilladesk-reviews",
    path: "/guides/gorilladesk-reviews",
    title: "GorillaDesk Reviews 2026: Real Pricing Per Route, Pros & Cons",
    description: "GorillaDesk reviewed for pest control, lawn and pool companies: real prices per route ($49 to $149), extra-route costs, what's only on Pro, texting fees and who it fits.",
    h1: "GorillaDesk reviews: is GorillaDesk worth it for a route-based service business?",
    lede: "GorillaDesk is job and route software for route-based service businesses such as pest control, lawn care and pool service. Its own pricing page charges per route, not per user: Basic $49, Pro $99 and Growth $149 a month for one route, with unlimited office users, a 14-day free trial and no contract. Reviewers mostly praise how easy it is and the support; the main complaint is that cost climbs as you add routes and need Pro features such as online booking, QuickBooks sync and review requests.",
    eyebrow: "Software reviews", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Routes running smoothly? Let's fill them.",
    content: `
<div class="callout"><p><strong>Short version:</strong> GorillaDesk is priced per route (a tech running their own schedule), and every plan includes unlimited office and admin users. One route costs $49, $99 or $149 a month depending on the plan. Online booking, QuickBooks Online sync, review requests and Zapier start on Pro. Texting needs a $5-a-month number plus prepaid text credits. It's a solid, simple pick for a pest, lawn or pool company with a few routes. It runs your routes; it won't fill them.</p></div>

<p>This GorillaDesk review looks at it the way an owner would before signing up: what it costs once you add your routes, what each plan leaves out, what reviewers say, and where you'd need something else. We don't sell GorillaDesk and don't get paid if you buy it. Prices are from ${GD_PRICE()}, read December 2, 2026. Check it again before you buy, because software prices change.</p>

<h2>What is GorillaDesk?</h2>
<p>GorillaDesk is field service software for businesses that run regular routes: pest control, lawn care, pool service and similar recurring work. It covers scheduling and routing, work orders, estimates, invoices, online payments through Stripe or Square, automated reminders and a mobile app for techs.</p>
<p>The main thing that makes it different is how it charges. Most job software charges per user. GorillaDesk charges per route, which it calls a schedule: one tech running their own day. Two techs riding together can share one schedule. Office, sales and admin users are unlimited on every plan.</p>

<h2>How much does GorillaDesk cost?</h2>
<p>Review sites don't agree on GorillaDesk's prices (one Capterra listing showed Growth at $299 a month when we checked). Go by GorillaDesk's own page, which lists:</p>
<table>
<thead><tr><th>Plan</th><th>1 route</th><th>Extra routes</th><th>What it adds</th></tr></thead>
<tbody>
<tr><td>Basic</td><td>$49/mo</td><td>Routes 2 and 3: +$50 each. Route 4 and up: +$30 each</td><td>Invoices, estimates and work orders, basic routing (up to 25 stops), Stripe and Square payments, broadcast email and text, automated reminders and late-payment messages, 20 reports</td></tr>
<tr><td>Pro</td><td>$99/mo</td><td>+$50 per route</td><td>Online booking, customer portal, subscriptions, routing with real drive times, review generation, e-signatures, QuickBooks Online sync, GPS tracking, time clock, Zapier and API</td></tr>
<tr><td>Growth</td><td>$149/mo</td><td>Route 2: +$100. Routes 3 and 4: +$50 each</td><td>Map estimating, best-available-time booking, sales pipeline, custom fields and job statuses, multi-branch</td></tr>
</tbody>
</table>
<p>Other things the pricing page says:</p>
<ul>
<li><strong>Free trial:</strong> 14 days, no credit card.</li>
<li><strong>Contract:</strong> monthly plans are month to month with no setup fee, and accounts can be paused for a slow season. Paying yearly gets one month free, billed up front.</li>
<li><strong>Texting:</strong> a local number for $5 a month, plus text credits: $50 for 1,000 texts, $100 for 2,500, $200 for 8,000. Credits don't expire and only outgoing texts use them.</li>
<li><strong>Moving your data in:</strong> free, but limited to contacts, addresses, notes and starting balances. Past job and billing history doesn't come across.</li>
</ul>
<p>What the page doesn't list: card processing rates through Stripe or Square. Ask before you switch.</p>

<div class="route-grid" role="img" aria-label="GorillaDesk monthly cost by plan and number of routes. Basic: 49 dollars for 1 route, 99 for 2, 149 for 3. Pro: 99, 149, 199. Growth: 149, 249, 299.">
<p class="route-grid-title">GorillaDesk: monthly cost by plan and routes</p>
<div class="route-grid-table">
<span class="route-grid-head"></span><span class="route-grid-head">1 route</span><span class="route-grid-head">2 routes</span><span class="route-grid-head">3 routes</span>
<span class="route-grid-plan">Basic</span><span class="route-grid-cell" style="--h: 16%">$49</span><span class="route-grid-cell" style="--h: 33%">$99</span><span class="route-grid-cell" style="--h: 50%">$149</span>
<span class="route-grid-plan">Pro</span><span class="route-grid-cell" style="--h: 33%">$99</span><span class="route-grid-cell" style="--h: 50%">$149</span><span class="route-grid-cell is-dark" style="--h: 67%">$199</span>
<span class="route-grid-plan">Growth</span><span class="route-grid-cell" style="--h: 50%">$149</span><span class="route-grid-cell is-dark" style="--h: 83%">$249</span><span class="route-grid-cell is-dark" style="--h: 100%">$299</span>
</div>
<p class="route-grid-note">Monthly list prices worked out from GorillaDesk's pricing page, December 2, 2026. Darker = more per month. Texting number and credits are extra.</p>
</div>

<p>The lesson in that grid: for a one- or two-route company, the jump from Basic to Pro is where the money goes, and it's the jump most owners make, because online booking, QuickBooks sync and review requests are all on Pro. A three-route pest company on Pro pays $199 a month before texting. That's still reasonable for what it does. Compare it at your real route count with our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/housecall-pro-reviews", "Housecall Pro review")}.</p>

<h2>What do owners like about GorillaDesk?</h2>
<p>The listing summaries on ${CAPTERRA()} and ${GETAPP()} (about 277 reviews when we checked, nearly all positive) point to the same praise:</p>
<ul>
<li><strong>Easy to learn.</strong> Office staff and techs pick it up quickly.</li>
<li><strong>Scheduling, invoicing and payments in one place.</strong> Reviewers like getting paid online without a separate tool.</li>
<li><strong>Support.</strong> Fast, friendly support comes up again and again.</li>
<li><strong>Unlimited office users.</strong> You don't pay extra for the person answering the phone.</li>
</ul>

<h2>What do owners complain about in GorillaDesk reviews?</h2>
<p>These are reviewers' experiences and what the vendor's own page shows, not verified facts:</p>
<ul>
<li><strong>Cost climbs with routes.</strong> Some reviewers say the price goes up quickly once you add schedules, and that Pro feels expensive for a small company.</li>
<li><strong>Features you want are on Pro.</strong> Online booking, QuickBooks sync and review requests aren't on Basic.</li>
<li><strong>Invoice customization and payment options.</strong> Reviewers mention limits on invoice layout, email tracking and which payment processors you can use.</li>
<li><strong>Texting is pay-as-you-go.</strong> Fine for reminders, but a busy shop sending lots of texts needs to watch credits.</li>
<li><strong>History doesn't move.</strong> Switching in? Past jobs and invoices stay in your old system.</li>
</ul>

<h2>GorillaDesk vs Jobber vs Housecall Pro</h2>
<table>
<thead><tr><th></th><th>GorillaDesk</th><th>Jobber</th><th>Housecall Pro</th></tr></thead>
<tbody>
<tr><td>How it's priced</td><td>Per route; office users unlimited</td><td>Plans with a set number of users, extra users cost more</td><td>Plans with a set number of users, extra users cost more</td></tr>
<tr><td>Free trial</td><td>14 days, no card</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Best at</td><td>Recurring routes: pest, lawn, pool</td><td>Easy start, quotes and client hub across many trades</td><td>Marketing extras and a big user community</td></tr>
<tr><td>Weak spot</td><td>Key features on Pro, texting billed separately</td><td>Costs climb as you add users and features</td><td>Many features are add-ons</td></tr>
<tr><td>Works with TableTurnerr</td><td>Through Zapier (on Pro and up) or a customer list import</td><td>Official integration</td><td>On its plan that allows integrations</td></tr>
</tbody>
</table>

<h2>Is GorillaDesk worth it? It depends on your routes</h2>
<table>
<thead><tr><th>Your business</th><th>Our honest take</th></tr></thead>
<tbody>
<tr><td>Owner-operator, one route</td><td>Basic at $49 is one of the cheaper ways to get routing, invoices and online payments. If your real problem is too few customers, fix that first.</td></tr>
<tr><td>2 to 4 routes, recurring work</td><td>GorillaDesk's sweet spot. Pro is worth it for online booking and QuickBooks sync. Budget for text credits.</td></tr>
<tr><td>5+ routes, sales team, branches</td><td>Look at Growth, and compare it against the pest-specific and larger platforms in our ${A("/guides/pest-control-software-reviews", "pest control software reviews")}.</td></tr>
<tr><td>One-off jobs, not routes (plumbing, electrical, roofing)</td><td>It can work, but it's built around routes. Tools built for one-off jobs usually fit better.</td></tr>
</tbody>
</table>

<h2>What GorillaDesk doesn't do: fill your routes</h2>
<p>GorillaDesk runs the stops you already have. What adds new stops happens before a customer is ever on a route:</p>
<ul>
<li>A verified Google Business Profile with the right categories and fresh reviews. That's where most "pest control near me" calls start.</li>
<li>A Google review request after every first visit, sent the same way every time.</li>
<li>Answering every call, or texting back within a minute when you can't. In spring, a missed call is a lost yearly customer.</li>
<li>Following up on quotes until the customer says yes or no.</li>
<li>Seasonal campaigns and win-backs to customers who cancelled.</li>
</ul>
<p>GorillaDesk's broadcast texts and review requests help with some of this. Someone still has to write the messages and run it. See ${A("/guides/field-service-software-doesnt-get-you-customers", "why field service software doesn't get you customers")} and ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Questions to ask before you pay for GorillaDesk</h2>
<ol>
<li>How many schedules do I need if some techs ride together?</li>
<li>What are the card processing rates through Stripe and Square?</li>
<li>How many texts will I send a month, and what will credits cost?</li>
<li>Which features I need are only on Pro or Growth?</li>
<li>What exactly can you import from my current software, and what stays behind?</li>
<li>Can I export my customers and history if I leave?</li>
</ol>

<h2>If you already run GorillaDesk</h2>
<p>Keep it if your routes run well. Put a CRM behind it for the part that brings customers in: missed-call text-back, quote follow-up, a Google review request after every first visit and campaigns to past customers. GorillaDesk lists Zapier on Pro and up, and Zapier is one of the ways we connect to job software that doesn't have an official integration with us.</p>

<h2>How TableTurnerr fits</h2>
<p>${WHO} We don't sell job software. We run the part that gets you more customers: your Google Business Profile (you own it, we manage it), a Google review request after every job, missed-call text-back, and on higher packages AI answering, your website and campaigns to past customers. ${CONNECT}</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or call us.</p>
<p>More software reviews: ${A("/guides/pest-control-software-reviews", "pest control software reviews")}, ${A("/guides/lawn-care-software-reviews", "lawn care software reviews")}, ${A("/guides/pool-service-software-reviews", "pool service software reviews")}, ${A("/guides/kickserv-reviews", "Kickserv review")} and ${A("/guides/best-crm-for-pest-control", "best CRM for pest control")}.</p>
`,
    faq: [
      ["How much does GorillaDesk cost?", "GorillaDesk's pricing page lists Basic at $49, Pro at $99 and Growth at $149 a month for one route (December 2026). Extra routes cost more: on Pro it's $50 per added route. Office and admin users are unlimited. Texting needs a $5-a-month number plus text credits."],
      ["Does GorillaDesk charge per user?", "No. It charges per route, which it calls a schedule: one tech running their own day. Techs who ride together can share a schedule, and office, sales and admin users are unlimited on every plan."],
      ["Does GorillaDesk have a free trial?", "Yes, 14 days with no credit card, according to its pricing page."],
      ["Is GorillaDesk good for pest control?", "For a pest control company with a few recurring routes, it's a simple, affordable option that reviewers say is easy to learn with good support. Bigger companies with sales teams and branches should compare Growth with larger pest-specific platforms."],
      ["Does GorillaDesk have a contract?", "Monthly plans are month to month with no setup fee, per its pricing page. Yearly plans are billed up front with one month free."],
      ["Does GorillaDesk integrate with QuickBooks?", "Yes, QuickBooks Online sync is listed from the Pro plan up. It's not on Basic."],
      ["Will GorillaDesk get me more customers?", "Not on its own. It runs your routes. New customers mostly come from your Google Business Profile, Google reviews, answering every call fast and following up on quotes, which is the work a CRM and someone running it cover."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesSw12);
