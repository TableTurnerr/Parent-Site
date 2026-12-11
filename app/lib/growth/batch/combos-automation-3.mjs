// Trade + service pages for CRM and automations (added 2026-12-01): /marketing/<trade>/crm-automation for
// holiday-lighting, painting, cleaning-services, deck-builders and concrete-contractors. Same shape as combos2.mjs.
// No competitor prices. TableTurnerr price only via {{PRICE:crm}}. Integrations (owner-confirmed): Jobber official;
// Housecall Pro on its plan that allows integrations; others through Zapier or Make; no software = we import the list.
// Owner note: job software organizes the jobs you have; a CRM with automations gets you more jobs.
export const combos = [
  // ------------------------------------------------------------------ HOLIDAY LIGHTING
  {
    trade: 'holiday-lighting', service: 'crm-automation',
    title: 'CRM and Automations for Holiday Lighting',
    description: `A CRM with automations for holiday lighting installers: rebook last year's customers in late summer, confirm install and takedown dates, and ask for reviews.`,
    h1: 'A CRM for holiday lighting installers that rebooks last year before the rush',
    lede: `Your best customers are the ones you lit up last year. The CRM messages them in late summer, fills the install calendar first, then handles the dates, takedowns and review requests while your crews are on ladders.`,
    why: `<p>A CRM with automations helps a holiday lighting business by doing the follow-up you have no time for in a short season: rebooking last year's customers before new leads arrive, answering new leads in seconds, confirming install and takedown dates, and asking for a Google review once the lights are on. It costs {{PRICE:crm}}.</p>
<p>Your job software keeps track of the installs you already sold. The CRM is what sells the next ones. Here is how the season runs:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Late summer</td><td>Rebooking message to last year's customers</td><td>"Want the same design again? Reply YES to hold your spot" before you open to new leads</td></tr>
<tr><td>A new lead calls or fills in a form</td><td>Speed-to-lead reply and missed-call text-back</td><td>A text in seconds asking for the address and what they want lit</td></tr>
<tr><td>Quote sent</td><td>Quote follow-up that stops when they reply</td><td>A friendly nudge, plus a note on how many install weeks are left</td></tr>
<tr><td>Install booked</td><td>Install date reminder</td><td>A reminder to unlock the gate and leave an outdoor outlet free</td></tr>
<tr><td>Lights on</td><td>Google review request</td><td>A link to your Google review page while the house still looks great</td></tr>
<tr><td>After the holidays</td><td>Takedown scheduling</td><td>A choice of takedown dates, and an offer to book next season</td></tr>
</tbody>
</table>
<p>It runs alongside the software you already use: Jobber through its official integration, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make. No software? We import your list from a spreadsheet or your phone. We set it up, write the messages in your voice and keep it running. Your customer list stays yours.</p>
<p>Before you pick tools, our <a href="/guides/holiday-lighting-software-reviews">holiday lighting software reviews</a> compare the options. The full service is on the <a href="/services/crm-automation">CRM and automation page</a>.</p>`,
    tactics: [
      ['Past customers get first pick', `Last year's customers hear from you in late summer, before any ads run. Their replies land in one inbox, so you can lock in the repeat installs and plan crews and stock early.`],
      ['Every lead answered during the rush', `In November nobody can pick up every call. Missed calls get a text right away, and form leads get a reply in seconds. See <a href="/marketing/holiday-lighting/missed-call-text-back">missed-call text-back for holiday lighting</a>.`],
      ['Install and takedown dates confirmed', `Customers get a reminder before the install with anything your crew needs, and in January a message to pick a takedown date, so you aren't chasing people by phone.`],
      ['Reviews while the lights are up', `The review request goes out after the install, when the house looks its best. It goes to your Google review page only. More on <a href="/marketing/holiday-lighting/review-generation">review generation for holiday lighting</a>.`],
      ['Permanent lighting follow-up', `Customers who asked about permanent lighting but didn't buy can get a short message in spring or summer, when there's time to plan it.`],
    ],
    faq: [
      ['How much does the CRM cost for a holiday lighting business?', `It costs {{PRICE:crm}}. Month to month, no contract, and we set it up and run it for you.`],
      ['Do I have to leave Jobber or Housecall Pro?', `No. Jobber connects through its official integration and Housecall Pro on its plan that allows integrations. Other tools connect through Zapier or Make. Your job software keeps running the installs; the CRM handles follow-up and rebooking.`],
      ['When should last year\'s customers hear from me?', `Late summer works well for most installers, before new leads fill the calendar. We set the date with you and adjust it for your area and crew size.`],
      ['Can it text customers in my season if I only work a few months a year?', `Yes. Campaigns, reminders and review requests run on the dates you choose. US business texting needs 10DLC registration, which we handle.`],
      ['Who owns the customer list?', `You do. We import it, keep it clean and use it only to message your customers on your behalf.`],
    ],
  },

  // ------------------------------------------------------------------ PAINTING
  {
    trade: 'painting', service: 'crm-automation',
    title: 'CRM and Automations for Painters',
    description: `A CRM with automations for painting contractors: estimate follow-up, color-choice reminders before start day, review requests and touch-up offers later.`,
    h1: 'A CRM for painters that follows up on every estimate while you paint',
    lede: `Homeowners collect two or three painting quotes and take their time deciding. The CRM follows up on yours, gets colors picked before start day, and checks back later with touch-up and next-room offers.`,
    why: `<p>A CRM with automations helps a painting contractor turn more estimates into jobs and more jobs into repeat work. It replies to new leads in seconds, follows up on quiet estimates, reminds customers to pick their colors, asks for a Google review at the final walkthrough and comes back months later with a touch-up or next-room offer. It costs {{PRICE:crm}}.</p>
<p>Job software like Jobber or Housecall Pro organizes the jobs you already have. The CRM is what wins the next ones. A painting job's journey looks like this:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Lead from your site, Google or a lead app</td><td>Speed-to-lead reply</td><td>A text in seconds asking interior or exterior, rooms and timing</td></tr>
<tr><td>Call missed while you're on a ladder</td><td>Missed-call text-back</td><td>A text so they don't call the next painter on the list</td></tr>
<tr><td>Estimate sent, no answer</td><td>Estimate follow-up that stops on reply</td><td>A polite check-in a few days later, then one more</td></tr>
<tr><td>Job booked</td><td>Color-choice reminder</td><td>A reminder to confirm colors and sheen before start day</td></tr>
<tr><td>Day before</td><td>Appointment reminder</td><td>Start time and a note to clear furniture or move cars</td></tr>
<tr><td>Final walkthrough</td><td>Google review request</td><td>A link to your Google review page</td></tr>
<tr><td>Months later</td><td>Touch-up and next-room offer</td><td>A check-in on how the paint is holding up</td></tr>
</tbody>
</table>
<p>It runs alongside your job software: Jobber through its official integration, Housecall Pro on its plan that allows integrations, and tools like PaintScout or DripJobs through Zapier or Make where the software allows it. No software yet? We import your customers from a spreadsheet or your phone. We set it up, write every message in your voice and keep it running. Your customer list stays yours.</p>
<p>For a side-by-side of tools, see our <a href="/guides/best-crm-for-painters">best CRM for painters</a> guide, or the full <a href="/services/crm-automation">CRM and automation service</a>.</p>`,
    tactics: [
      ['Estimate follow-up that sounds like you', `Quiet estimates get a short check-in, then one more. It stops the moment the customer replies. Our guide on <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a> covers the timing.`],
      ['Colors picked before day one', `A booked job gets a reminder to confirm colors and sheen, so your crew isn't standing around waiting on a decision.`],
      ['Fast replies to shared leads', `Lead apps send the same homeowner to several painters. A reply in seconds, and a text after every missed call, puts you first. See <a href="/marketing/painting/missed-call-text-back">missed-call text-back for painters</a>.`],
      ['Reviews that mention prep and cleanup', `The request goes out at the final walkthrough and names the job, so reviews tend to talk about the work itself. More on <a href="/marketing/painting/review-generation">review generation for painters</a>.`],
      ['Touch-ups and the next room', `Past customers get a check-in months later. Many homeowners who loved the living room want the kitchen or cabinets next.`],
    ],
    faq: [
      ['How much does a CRM for a painting business cost?', `Ours costs {{PRICE:crm}}. Month to month, no contract, set up and run by us.`],
      ['I already use Jobber. Why add a CRM?', `Jobber runs your jobs, quotes and invoices well. The CRM adds missed-call text-back, speed-to-lead replies, past-customer campaigns and one inbox for every lead. We connect to Jobber through its official integration. Our <a href="/guides/jobber-automations">Jobber automations guide</a> explains what each one covers.`],
      ['How many times will it follow up on an estimate?', `Usually two or three times over a couple of weeks, then it stops. You choose the timing, and any reply stops it right away.`],
      ['Can it handle commercial and residential painting differently?', `Yes. Commercial bids and homeowner estimates can get different messages and timing.`],
      ['Who owns my customer list?', `You do. We import it, keep it clean and only use it to message your customers for you.`],
    ],
  },

  // ------------------------------------------------------------------ CLEANING
  {
    trade: 'cleaning-services', service: 'crm-automation',
    title: 'CRM and Automations for Cleaning Companies',
    description: `A CRM with automations for cleaning companies: recurring clean reminders, easy reschedules, fast replies to move-out leads and one-time to recurring offers.`,
    h1: 'A CRM for cleaning companies that keeps clients on a schedule',
    lede: `Recurring clients are the business. The CRM reminds them before each clean, handles reschedules by text, answers move-out leads in seconds and turns one-time cleans into regular visits.`,
    why: `<p>A CRM with automations helps a cleaning company keep recurring clients on schedule and turn one-time cleans into regular ones. It sends a reminder before every clean, lets clients ask to reschedule by text, replies to move-out and deep clean leads in seconds, and follows up after a one-time clean with a recurring offer. It costs {{PRICE:crm}}.</p>
<p>Your scheduling software keeps track of the clients you have. The CRM brings in and keeps more of them. A cleaning client's journey looks like this:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the client gets</th></tr></thead>
<tbody>
<tr><td>Move-out or deep clean inquiry</td><td>Speed-to-lead reply</td><td>A text in seconds asking for the move-out date, home size and address</td></tr>
<tr><td>Call missed during a clean</td><td>Missed-call text-back</td><td>A text so they don't book an app or another company</td></tr>
<tr><td>Quote sent</td><td>Quote follow-up that stops on reply</td><td>A check-in before their move-out deadline</td></tr>
<tr><td>Day before each clean</td><td>Recurring schedule reminder</td><td>Time of arrival and a note about keys, codes or pets</td></tr>
<tr><td>Client needs to change the day</td><td>Reschedule request by text</td><td>A quick reply, and your team confirms the new slot</td></tr>
<tr><td>After the first few cleans</td><td>Google review request</td><td>One request, not one every week</td></tr>
<tr><td>After a one-time clean</td><td>Recurring offer</td><td>An offer to set up weekly or biweekly cleans</td></tr>
</tbody>
</table>
<p>It runs alongside your scheduling software: Jobber through its official integration, Housecall Pro on its plan that allows integrations, and tools like ZenMaid, Launch27 or BookingKoala through Zapier or Make where the software allows it. Running on a calendar and a phone? We import your client list. We set it up, write the messages in your voice and keep it running. Your client list stays yours.</p>
<p>Compare tools in our <a href="/guides/best-crm-for-cleaning-business">best CRM for cleaning businesses</a> guide, or see the full <a href="/services/crm-automation">CRM and automation service</a>.</p>`,
    tactics: [
      ['Reminders before every clean', `Clients get a text the day before with arrival time and anything your cleaners need, like a gate code or a pet that should be put away. Fewer lockouts, fewer wasted trips.`],
      ['Reschedules without phone tag', `Clients reply to the reminder to ask for a different day. It lands in one inbox, and your team confirms the new time.`],
      ['Move-out leads answered first', `Move-out cleans have a hard deadline, and the first company to reply often gets the job. New inquiries get a text in seconds, and missed calls get a text too. See <a href="/marketing/cleaning-services/missed-call-text-back">missed-call text-back for cleaning companies</a>.`],
      ['One-time to recurring', `After a deep clean or move-in clean, the client gets an offer to start a regular schedule. This is where most of your margin comes from.`],
      ['Reviews from regulars, once', `Recurring clients get one review request after their first few cleans, not a request every visit. More on <a href="/marketing/cleaning-services/review-generation">review generation for cleaning companies</a>.`],
      ['Seasonal campaigns', `Spring cleaning and pre-holiday deep cleans offered to past clients who don't have a regular schedule.`],
    ],
    faq: [
      ['How much does a CRM for a cleaning business cost?', `It costs {{PRICE:crm}}. Month to month, no contract, and we set it up and run it.`],
      ['Will my recurring clients get too many texts?', `No. They get a reminder before each clean and the occasional message you approve. Review requests go out once, not every visit, and every text has an easy opt-out.`],
      ['Can clients reschedule by text?', `They can reply to ask for a new day. The request lands in one inbox and your team confirms the slot, so nobody gets double-booked.`],
      ['Do I need to switch scheduling software?', `No. We connect to Jobber through its official integration, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make.`],
      ['Who owns my client list?', `You do. We import it and use it only to message your clients for you.`],
    ],
  },

  // ------------------------------------------------------------------ DECKS
  {
    trade: 'deck-builders', service: 'crm-automation',
    title: 'CRM and Automations for Deck Builders',
    description: `A CRM with automations for deck builders: follow up through long quote cycles, send permit and material updates, ask for reviews and remind about staining.`,
    h1: 'A CRM for deck builders that keeps long quotes from going cold',
    lede: `Homeowners plan a deck for months. The CRM stays in touch through the whole quote cycle, keeps booked customers updated on permits and materials, and comes back years later when the deck needs stain.`,
    why: `<p>A CRM with automations helps a deck builder stay in touch through quote cycles that can run from winter planning to a summer build. It answers new leads in seconds, follows up on design consults and quotes without pestering, keeps booked customers updated on permits and materials, asks for a Google review with a photo at completion and reminds wood deck owners about staining years later. It costs {{PRICE:crm}}.</p>
<p>Job software organizes the builds already on your board. The CRM is what puts more on it. A deck customer's journey looks like this:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Inquiry in winter or early spring</td><td>Speed-to-lead reply</td><td>A text in seconds asking size, material and when they want it built</td></tr>
<tr><td>Design consult booked</td><td>Appointment reminder</td><td>A reminder to have photos, measurements or ideas ready</td></tr>
<tr><td>Quote sent</td><td>Slow quote follow-up</td><td>Check-ins spaced over weeks, with answers on wood vs. composite</td></tr>
<tr><td>Contract signed</td><td>Permit and material updates</td><td>A text when the permit is filed, approved and materials are ordered</td></tr>
<tr><td>Build done</td><td>Google review request</td><td>A link to your Google review page, inviting a photo of the deck</td></tr>
<tr><td>A few years later</td><td>Staining and sealing reminder</td><td>A note that a wood deck is due for care, with an easy way to book</td></tr>
</tbody>
</table>
<p>It runs alongside your job software: Jobber through its official integration, Housecall Pro on its plan that allows integrations, and tools like JobTread or Buildertrend through Zapier or Make where the software allows it. No software? We import your past customers. We set it up, write the messages in your voice and keep it running. Your customer list stays yours.</p>
<p>See our <a href="/guides/best-crm-for-deck-builders">best CRM for deck builders</a> guide, or the full <a href="/services/crm-automation">CRM and automation service</a>.</p>`,
    tactics: [
      ['Follow-up paced for a big decision', `A deck quote isn't decided in a week. Follow-ups are spaced out over weeks and stop the moment the homeowner replies, so you stay in the picture without pushing.`],
      ['Permit and material updates', `Between signing and building there can be a long quiet stretch. Short texts when the permit is filed or approved and materials are ordered cut down on "any update?" calls.`],
      ['Winter planning campaign', `Past leads who didn't build last year get a message in late winter, when homeowners start planning again.`],
      ['Answered while you\'re on a build', `Calls you miss on site get a text right away. See <a href="/marketing/deck-builders/missed-call-text-back">missed-call text-back for deck builders</a>.`],
      ['Reviews with photos', `At completion, the request goes to your Google review page and invites a photo of the finished deck. More on <a href="/marketing/deck-builders/review-generation">review generation for deck builders</a>.`],
      ['Staining reminders that bring work back', `Wood deck customers get a reminder on the schedule you set. It turns old builds into staining, repair and railing jobs.`],
    ],
    faq: [
      ['How much does a CRM for deck builders cost?', `It costs {{PRICE:crm}}. Month to month, no contract, set up and run by us.`],
      ['How long will it follow up on a deck quote?', `As long as you want, at a pace you set. Many builders space check-ins over several weeks. Any reply stops the sequence, and you take it from there.`],
      ['Can it send permit and material updates automatically?', `Yes. We set up the stages with you (permit filed, permit approved, materials ordered, build date set), and the customer gets a short text when the job reaches each one. You decide which stages get a text.`],
      ['Do I have to leave Jobber or Housecall Pro?', `No. Jobber connects through its official integration and Housecall Pro on its plan that allows integrations. Other tools connect through Zapier or Make.`],
      ['Who owns my customer list?', `You do. We import it and use it only to message your customers for you.`],
    ],
  },

  // ------------------------------------------------------------------ CONCRETE
  {
    trade: 'concrete-contractors', service: 'crm-automation',
    title: 'CRM and Automations for Concrete Contractors',
    description: `A CRM with automations for concrete contractors: follow up on driveway and patio quotes, confirm pour days, ask homeowners for reviews, send sealing reminders.`,
    h1: 'A CRM for concrete contractors that wins more driveway and patio quotes',
    lede: `Homeowners get several quotes for a driveway or patio. The CRM replies to the lead first, follows up on your quote, keeps the customer posted on pour day and comes back when stamped or decorative work needs sealing.`,
    why: `<p>A CRM with automations helps a concrete contractor win more homeowner jobs and bring past customers back. It replies to new leads in seconds, follows up on driveway, patio and walkway quotes, confirms pour days and weather changes, asks every homeowner for a Google review and sends sealing reminders on stamped and decorative work. It costs {{PRICE:crm}}.</p>
<p>Job software keeps track of the pours on your schedule. The CRM fills that schedule with direct homeowner work. A concrete job's journey looks like this:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Driveway or patio inquiry</td><td>Speed-to-lead reply</td><td>A text in seconds asking the project, rough size and photos</td></tr>
<tr><td>Call missed on a pour</td><td>Missed-call text-back</td><td>A text so they don't move down the list</td></tr>
<tr><td>Quote sent</td><td>Quote follow-up that stops on reply</td><td>A check-in, then one more, answering common questions</td></tr>
<tr><td>Pour scheduled</td><td>Pour-day reminder and weather updates</td><td>A reminder to move cars, and a text if weather moves the date</td></tr>
<tr><td>Job finished</td><td>Care instructions, then a Google review request</td><td>When they can walk and drive on it, then a link to your review page</td></tr>
<tr><td>Years later</td><td>Sealing reminder</td><td>A note that the patio or driveway is due for sealing</td></tr>
</tbody>
</table>
<p>It runs alongside your job software: Jobber through its official integration, Housecall Pro on its plan that allows integrations, and tools like QuoteIQ, Projul or JobTread through Zapier or Make where the software allows it. Work only from a phone and a spreadsheet? We import your customers. We set it up, write the messages in your voice and keep it running. Your customer list stays yours.</p>
<p>Our <a href="/guides/best-crm-for-concrete-contractors">best CRM for concrete contractors</a> guide compares tools, and the full service is on the <a href="/services/crm-automation">CRM and automation page</a>.</p>`,
    tactics: [
      ['Quote follow-up that wins the comparison', `Homeowners rarely pick on the day they get the quote. A short check-in, then one more, keeps your number in front of them. It stops as soon as they reply.`],
      ['Pour days and weather changes', `Rain or cold can move a pour. Customers get a reminder before pour day and a text if the date changes, instead of you calling each one.`],
      ['Care instructions after the job', `A text after the pour tells them when they can walk and drive on the new concrete, using the times you give us. Fewer tire marks, fewer callbacks.`],
      ['Reviews from homeowners, not just builders', `Builder clients rarely leave reviews. Every homeowner gets a request to your Google review page. More on <a href="/marketing/concrete-contractors/review-generation">review generation for concrete contractors</a>.`],
      ['Sealing reminders and repeat work', `Stamped and decorative customers get a sealing reminder on the schedule you set. Past customers also hear from you in spring about steps, walkways and patio extensions.`],
      ['Missed calls from the job site', `When your hands are in wet concrete, missed calls get a text right away. See <a href="/marketing/concrete-contractors/missed-call-text-back">missed-call text-back for concrete contractors</a>.`],
    ],
    faq: [
      ['How much does a CRM for a concrete company cost?', `It costs {{PRICE:crm}}. Month to month, no contract, and we set it up and run it for you.`],
      ['Can it handle builder clients and homeowners differently?', `Yes. Homeowner leads get quote follow-ups, review requests and sealing reminders. Builder and GC contacts can be kept out of those messages.`],
      ['How does the sealing reminder know when to go out?', `It counts from the job's finish date, on the interval you choose for each type of work. You can change it any time.`],
      ['Do I have to switch from Jobber or Housecall Pro?', `No. Jobber connects through its official integration and Housecall Pro on its plan that allows integrations. ServiceTitan, QuickBooks and others connect through Zapier or Make.`],
      ['Who owns my customer list?', `You do. We import it and use it only to message your customers for you.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
