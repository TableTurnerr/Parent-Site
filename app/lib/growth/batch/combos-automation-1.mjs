// Trade + service pages: /marketing/<trade>/crm-automation for HVAC, plumbing, electricians, roofing, handyman and
// garage door companies (written 2026-12-01). Same shape and rules as combos2.mjs.
//
// Angle (owner, 2026-12-01): field service software (Jobber, Housecall Pro) organizes the jobs you have; a CRM with
// automations gets you more jobs. Each page walks the trade's own lead-to-review journey as a table.
// Integrations (owner-confirmed): Jobber official; Housecall Pro on its plan that allows integrations; ServiceTitan,
// Workiz, QuickBooks and others through Zapier or Make; no software = we import the customer list.
// Never type a TableTurnerr price: {{PRICE:crm}} is filled in from app/lib/pricing.ts.
export const combos = [
  // ------------------------------------------------------------------ HVAC
  {
    trade: 'hvac', service: 'crm-automation',
    title: 'CRM and Automations for HVAC Companies',
    description: 'A CRM with automations for HVAC companies: no-cool calls get a text in seconds, system quotes get followed up, tune-ups get booked and reviews get asked for.',
    h1: 'A CRM for HVAC companies that follows up while your techs are in attics',
    lede: `HVAC jobs slip away in the gaps: the no-cool call nobody answered, the replacement quote nobody chased, the tune-up customer nobody reminded. We set up the automations that cover those gaps and keep them running.`,
    why: `<p>A CRM with automations is a customer list that acts on its own. For an HVAC company, that means a missed no-cool call gets a text in seconds, a new-system quote gets a follow-up while the homeowner compares bids, and last year's tune-up customers hear from you before the first heat wave. We set it up and run it for you. It costs {{PRICE:crm}}.</p><p>Your job software organizes the jobs you already have: dispatch, work orders, invoices. A CRM with automations is there to get you more of them. Here is how that plays out across a typical HVAC customer:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>No-cool call missed on a 98-degree afternoon</td><td>Missed-call text-back</td><td>A text within seconds asking if the AC is out and for their address</td></tr>
<tr><td>Quote sent for a new system with two or three options</td><td>Estimate follow-up that stops when they reply</td><td>A short check-in a few days later, then again the next week, while they weigh brands and financing</td></tr>
<tr><td>Tune-up or install booked</td><td>Appointment reminder</td><td>A reminder the day before, so someone is home and the unit is reachable</td></tr>
<tr><td>Job marked done</td><td>Review request</td><td>A text with a direct link to your Google review page</td></tr>
<tr><td>Spring and fall</td><td>Seasonal campaign to customers who agreed to hear from you</td><td>A tune-up reminder before cooling or heating season</td></tr>
<tr><td>No visit in 18 months</td><td>Past-customer reactivation</td><td>A friendly "is your system due for a check?" message</td></tr>
</tbody>
</table>
<p>It runs alongside the software you use now. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan or tools like ServiceTitan, FieldEdge or Successware through Zapier or Make where the software allows it. No software? We import your list from your phone or a spreadsheet. Every reply lands in one inbox with an app for the truck, and your customer list stays yours. See the full <a href="/services/crm-automation">CRM and follow-up service</a>, or how it fits with <a href="/marketing/hvac/missed-call-text-back">text-back</a>, <a href="/marketing/hvac/review-generation">review requests</a> and <a href="/marketing/hvac/email-sms-campaigns">seasonal campaigns</a> on our <a href="/marketing/hvac">HVAC marketing</a> page.</p>`,
    tactics: [
      ['Speed to lead in peak season', 'Web form leads and missed calls get an answer in seconds, even when every tech is on a roof and the office line is full.'],
      ['Replacement quotes that stay warm', 'New-system quotes are big decisions. Two or three short follow-ups keep you in the conversation, and they stop the moment the homeowner replies.'],
      ['Tune-ups before the rush', 'Customers due for an AC or furnace check get a reminder in the shoulder weeks, while you still have open slots.'],
      ['Maintenance plan renewals', 'A reminder goes out before a plan lapses, so members renew instead of drifting to the next company.'],
      ['One inbox for the office and the truck', 'Texts, form leads and missed calls sit in one place, so nothing lives only in one person\'s phone.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for an HVAC company?', `It's {{PRICE:crm}}, set up and run by us. We import your customers, write the messages in your voice and keep the automations working.`],
      ['Do I have to stop using ServiceTitan, Housecall Pro or Jobber?', `No. Keep the software that runs your jobs. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan through Zapier or Make. Our <a href="/guides/hvac-software-reviews">HVAC software reviews</a> cover what each one does well.`],
      ['Can it text customers about tune-ups without spamming them?', `Seasonal campaigns only go to customers who agreed to hear from you. Reminders for a visit they already booked are different. We handle the 10DLC carrier registration US business texting needs.`],
      ['What happens when a customer replies?', `The automation stops for that customer and the reply lands in your inbox, so a person picks up the conversation.`],
      ['Who owns the customer list?', `You do. The CRM setup and automations are ours to run; the customers are yours.`],
    ],
  },

  // ------------------------------------------------------------------ PLUMBING
  {
    trade: 'plumbing', service: 'crm-automation',
    title: 'CRM and Automations for Plumbers',
    description: 'A CRM with automations for plumbers: missed leak calls get a text in seconds, water heater quotes get followed up and every finished job gets a review request.',
    h1: 'A CRM for plumbers that answers, follows up and asks for the review',
    lede: `When you're under a sink with your hands full, the phone keeps ringing. A CRM with automations replies to the calls you miss, chases the water heater quote and asks for the review, so you don't have to remember any of it.`,
    why: `<p>A CRM with automations keeps every plumbing lead and past customer in one list and does the follow-up for you. A missed call about a leak gets a text in seconds, a water heater or repipe quote gets a reminder, and a finished job gets a Google review request. We build it and run it. It costs {{PRICE:crm}}.</p><p>Plumbing work is mostly urgent, and urgent customers call the next plumber fast. Your job software organizes the work once it's booked. The CRM is there to get it booked in the first place, and to bring customers back for the next job:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Missed call about a burst pipe or backed-up drain</td><td>Missed-call text-back</td><td>A text in seconds asking what's going on and where, so they wait for you</td></tr>
<tr><td>Quote sent for a tank or tankless water heater</td><td>Estimate follow-up that stops when they reply</td><td>A check-in after a few days, while the old tank is still dripping</td></tr>
<tr><td>Camera inspection finds a sewer line problem</td><td>Follow-up on the repair quote</td><td>A reminder with your number, before they put it off until the next backup</td></tr>
<tr><td>Visit booked</td><td>Appointment reminder</td><td>A reminder the day before to clear under the sink or around the water heater</td></tr>
<tr><td>Job done</td><td>Review request</td><td>A text with a link straight to your Google review page</td></tr>
<tr><td>A year after a water heater install</td><td>Reminder to past customers who agreed to hear from you</td><td>A note that it's time to flush the tank</td></tr>
</tbody>
</table>
<p>It sits next to your job software. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan, Workiz or QuickBooks through Zapier or Make. No software? We import your customers from your phone or a spreadsheet. Replies go to one inbox with a mobile app, and your customer list stays yours. More on the <a href="/services/crm-automation">CRM service</a>, plus <a href="/marketing/plumbing/missed-call-text-back">text-back for plumbers</a>, <a href="/marketing/plumbing/review-generation">plumber review requests</a> and <a href="/marketing/plumbing/email-sms-campaigns">plumbing campaigns</a> on our <a href="/marketing/plumbing">plumbing marketing</a> page.</p>`,
    tactics: [
      ['Emergency callers get an answer', 'A missed call about water on the floor gets a text in seconds, and urgent replies are flagged to you right away.'],
      ['Bigger quotes get chased', 'Water heaters, sewer lines and repipes are the quotes people sit on. Short follow-ups keep you in mind until they decide.'],
      ['Reviews after every job, not just the good days', 'Every finished job sends a Google review request, so reviews come in every week instead of in bursts.'],
      ['Past customers come back', 'Tank flush reminders and before-winter pipe checks go to customers who agreed to hear from you, so the next call comes to you.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for a plumber?', `It's {{PRICE:crm}}. We set it up, import your customers, write the messages and keep it running.`],
      ['Do I need to leave Jobber or Housecall Pro?', `No. Keep it for scheduling and invoices. Jobber connects through an official integration and Housecall Pro on its plan that allows integrations. Our <a href="/guides/plumbing-software-reviews">plumbing software reviews</a> explain where job software stops and a CRM starts.`],
      ['Does text-back work for every caller?', `It reaches mobile phones. It can't text someone calling from a landline, so those calls still need a callback or an answering service.`],
      ['Will the follow-ups annoy customers?', `They're short, written in your voice, and stop as soon as the customer replies. Marketing messages only go to people who agreed to hear from you.`],
      ['Who owns my customer list?', `You do. We run the CRM and the automations; the customers stay yours.`],
    ],
  },

  // ------------------------------------------------------------------ ELECTRICIANS
  {
    trade: 'electricians', service: 'crm-automation',
    title: 'CRM and Automations for Electricians',
    description: 'A CRM with automations for electricians: missed calls get a text, panel upgrade and EV charger quotes get followed up, and done jobs get a review request.',
    h1: 'A CRM for electricians that keeps panel and EV charger quotes from going cold',
    lede: `Electrical jobs often sit between the quote and the yes: waiting on a permit, the utility or a spouse. A CRM with automations keeps in touch through that wait, so the job doesn't go to whoever called last.`,
    why: `<p>A CRM with automations holds all your leads and past customers in one list and follows up for you. For an electrician, that means a missed "breaker keeps tripping" call gets a text in seconds, a panel upgrade or EV charger quote gets a check-in while the homeowner decides, and a finished job gets a Google review request. We set it up and run it. It costs {{PRICE:crm}}.</p><p>Job software keeps the work you've won organized. A CRM with automations is about winning more of it, and electrical customers usually take time to say yes:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Missed call: half the house has no power</td><td>Missed-call text-back</td><td>A text in seconds asking what's happening; urgent replies are flagged to you</td></tr>
<tr><td>Quote sent for a panel upgrade or EV charger</td><td>Estimate follow-up that stops when they reply</td><td>A check-in after a few days, while they wait on the new car or the utility</td></tr>
<tr><td>Install day or inspection day booked</td><td>Appointment reminder</td><td>A reminder so someone is home and the panel and garage are clear</td></tr>
<tr><td>Job passes and is closed</td><td>Review request</td><td>A text with a link to your Google review page</td></tr>
<tr><td>Before storm season</td><td>Seasonal campaign to customers who agreed to hear from you</td><td>A reminder about generator service or a surge protector</td></tr>
<tr><td>A past service call from last year</td><td>Past-customer reactivation</td><td>A note asking if anything else is on their list, like lighting or outlets</td></tr>
</tbody>
</table>
<p>It works alongside the software you already use. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and tools like ServiceTitan or FieldPulse through Zapier or Make where the software allows it. No software yet? We import your customers from your phone or a spreadsheet. Every text and lead lands in one inbox with a mobile app, and the customer list is yours. Read the <a href="/services/crm-automation">CRM service details</a>, or see <a href="/marketing/electricians/missed-call-text-back">text-back for electricians</a>, <a href="/marketing/electricians/review-generation">review requests</a> and <a href="/marketing/electricians/email-sms-campaigns">campaigns</a> on our <a href="/marketing/electricians">electrician marketing</a> page.</p>`,
    tactics: [
      ['Fast replies to urgent calls', 'Power out, a tripping breaker or a burning smell: the caller gets a text in seconds and you get flagged, instead of a voicemail sitting until evening.'],
      ['Follow-up sized for slow decisions', 'Panel upgrades, generators and EV chargers can wait on permits, utilities or a car delivery. Follow-ups are spaced out and stop when they reply.'],
      ['Reviews that come after the inspection', 'The request goes out when the job is closed, so customers write it after everything passed.'],
      ['Turning one call into the next job', 'Customers who had an outlet fixed often have a lighting or charger project in mind. A check-in later gives them a reason to call you first.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for an electrician?', `It's {{PRICE:crm}}, done for you: setup, customer import, messages written in your voice and ongoing upkeep.`],
      ['Can I keep the software I use for jobs and invoices?', `Yes. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and others through Zapier or Make. See our <a href="/guides/electrical-contractor-software-reviews">electrical contractor software reviews</a> for how they compare.`],
      ['Is a CRM worth it for a one-truck electrician?', `If calls go to voicemail while you work and quotes go quiet, yes. The automations do the follow-up you don't have time for. Compare options in <a href="/guides/best-crm-for-electricians">the best CRM for electricians</a>.`],
      ['Does it send texts legally?', `We register your business for 10DLC, which US business texting needs, and marketing messages only go to customers who agreed to receive them. Every message has an easy opt-out.`],
      ['Who owns the customer list?', `You do. We run the CRM and the automations for you.`],
    ],
  },

  // ------------------------------------------------------------------ ROOFING
  {
    trade: 'roofing', service: 'crm-automation',
    title: 'CRM and Automations for Roofing Contractors',
    description: 'A CRM with automations for roofers: storm calls get a text in seconds, replacement and insurance quotes get followed up, finished roofs get review requests.',
    h1: 'A CRM for roofers built for long decisions and storm-week call spikes',
    lede: `Roofing leads come in waves after a storm, then take weeks to decide while insurance and spouses weigh in. A CRM with automations answers the wave and stays in touch through the wait.`,
    why: `<p>A CRM with automations keeps every roofing lead and past customer in one place and does the follow-up for you. A missed call after a hailstorm gets a text in seconds, a replacement quote gets check-ins spaced out over weeks, and a finished roof gets a Google review request. We set it up and run it. It costs {{PRICE:crm}}.</p><p>Job software organizes the roofs you've sold. A CRM with automations helps you sell more of them, and in roofing the follow-up is where most jobs are won or lost:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Missed call the day after a hailstorm</td><td>Missed-call text-back</td><td>A text in seconds offering an inspection and asking for the address</td></tr>
<tr><td>Inspection booked</td><td>Appointment reminder</td><td>A reminder the day before with the time and who is coming</td></tr>
<tr><td>Replacement quote sent, waiting on the insurance adjuster</td><td>Estimate follow-up spaced over weeks, stops when they reply</td><td>Check-ins that keep you in the picture while the claim moves</td></tr>
<tr><td>Final walkthrough done</td><td>Review request</td><td>A text with a link to your Google review page</td></tr>
<tr><td>Before fall rains or winter</td><td>Seasonal campaign to customers who agreed to hear from you</td><td>An offer to check flashing, gutters and problem spots</td></tr>
<tr><td>A roof you did years ago</td><td>Past-customer reactivation</td><td>A check-in after a big storm, and a reminder you're still local</td></tr>
</tbody>
</table>
<p>It runs alongside your job software. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and QuickBooks or tools like AccuLynx, JobNimbus or Roofr through Zapier or Make where the software allows it. No software? We import your list. Replies land in one inbox with a mobile app, and your customer list stays yours. A roof lasts decades, so reviews and referrals do the selling: Presidential Roofing went from 27 to 43 Google reviews in 20 days (<a href="/results/presidential-roofing">the result</a>). See the <a href="/services/crm-automation">CRM service</a>, plus <a href="/marketing/roofing/missed-call-text-back">text-back</a>, <a href="/marketing/roofing/review-generation">review requests</a> and <a href="/marketing/roofing/email-sms-campaigns">campaigns for roofers</a> on our <a href="/marketing/roofing">roofing marketing</a> page.</p>`,
    tactics: [
      ['Storm-week overflow handled', 'After hail or wind, calls stack up faster than anyone can answer. Every missed caller gets a text and goes into one list, so nobody falls through.'],
      ['Follow-up that matches a roofing timeline', 'Replacement decisions take weeks. Follow-ups are spaced to match and stop as soon as the homeowner replies.'],
      ['Reviews after the walkthrough', 'The request goes out when the roof is done and cleaned up, when the homeowner is happiest with it.'],
      ['Past customers as your referral list', 'A roof is a once-in-decades buy, so past customers matter for referrals. A check-in after a storm keeps your name in front of them and their neighbors.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for a roofing company?', `It's {{PRICE:crm}}, including setup, customer import, messages in your voice and upkeep.`],
      ['I already use a roofing CRM or Jobber. Do I switch?', `No. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make. Our <a href="/guides/roofing-software-reviews">roofing software reviews</a> cover what each one is good at.`],
      ['Can it handle the spike after a storm?', `Yes. Text-back replies to every missed caller at the same time, and every lead goes into one inbox to work through.`],
      ['Will it follow up on insurance jobs?', `It follows up on the quote on the schedule we set together, usually spaced out for insurance jobs, and stops when the homeowner replies.`],
      ['Who owns the customer list?', `You do. We set up and run the CRM and automations.`],
    ],
  },

  // ------------------------------------------------------------------ HANDYMAN
  {
    trade: 'handyman', service: 'crm-automation',
    title: 'CRM and Automations for Handyman Businesses',
    description: 'A CRM with automations for handyman businesses: missed calls get a text, quotes get followed up, visits get reminders and every job ends with a review request.',
    h1: 'A CRM for handymen that turns one small job into a regular customer',
    lede: `Handyman work runs on repeat customers: the same homeowner with a new list every few months. A CRM with automations replies while you're on a ladder, reminds them before the visit and checks in when the next list is probably ready.`,
    why: `<p>A CRM with automations is one list of every lead and customer that follows up on its own. For a handyman business, that means a missed call gets a text asking for the task list and photos, a quote for a day of small jobs gets a reminder, and every finished visit gets a Google review request. We set it up and run it. It costs {{PRICE:crm}}.</p><p>Small jobs can't carry paid leads, so the money is in people who call you again. Job software keeps today's visits organized. The CRM is what brings the next visit in:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Missed call while you're mounting a TV</td><td>Missed-call text-back</td><td>A text in seconds asking for the list of tasks and a few photos</td></tr>
<tr><td>Quote sent for drywall patches, a door and a fan</td><td>Estimate follow-up that stops when they reply</td><td>A short check-in a few days later</td></tr>
<tr><td>Visit booked</td><td>Appointment reminder</td><td>A reminder the day before to have parts, paint or the fixture ready</td></tr>
<tr><td>Visit done</td><td>Review request</td><td>A text with a link to your Google review page</td></tr>
<tr><td>A couple of months later</td><td>Past-customer reactivation</td><td>"Anything else on the list?" so the next job comes to you</td></tr>
<tr><td>Spring and fall</td><td>Seasonal campaign to customers who agreed to hear from you</td><td>Reminders for caulking, screens, gutters and weatherstripping</td></tr>
</tbody>
</table>
<p>It runs next to the tools you use. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and tools like Joist or Markate through Zapier or Make where the software allows it. Running on a phone and a notebook? We import your contacts. Every message lands in one inbox with a mobile app, and the customer list stays yours. More on the <a href="/services/crm-automation">CRM service</a>, plus <a href="/marketing/handyman/missed-call-text-back">text-back</a>, <a href="/marketing/handyman/review-generation">review requests</a> and <a href="/marketing/handyman/email-sms-campaigns">campaigns for handymen</a> on our <a href="/marketing/handyman">handyman marketing</a> page.</p>`,
    tactics: [
      ['Photos before you drive out', 'The text-back asks for photos of the job, so you can price it or bring the right parts before you leave the driveway.'],
      ['Small quotes still get chased', 'A quote for a few hours of work is easy for a homeowner to forget. One or two reminders bring a lot of them back.'],
      ['The "anything else?" check-in', 'Most homeowners have another list. A friendly text a couple of months after a visit gives them a reason to send it to you.'],
      ['Reviews from every visit', 'Small jobs add up to a lot of customers. A request after each one builds a steady flow of Google reviews.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for a handyman?', `It's {{PRICE:crm}}. We set it up, import your contacts, write the messages and keep it running.`],
      ['Do I need Jobber or Housecall Pro too?', `Not always. A one- or two-person handyman business can often run on the CRM alone. If you use Jobber or Housecall Pro, we connect to it. Our <a href="/guides/handyman-software-reviews">handyman software reviews</a> help you decide.`],
      ['My customers are mostly older homeowners. Will they text?', `Many do. Text-back can't reach landlines, though, so those callers still need a callback. Every reply comes to you, not to a bot.`],
      ['Can I message past customers about seasonal jobs?', `Yes, if they agreed to hear from you. We handle the 10DLC registration US business texting needs and add an easy opt-out to every message.`],
      ['Who owns the customer list?', `You do. We run the CRM and automations; the customers stay yours.`],
    ],
  },

  // ------------------------------------------------------------------ GARAGE DOOR
  {
    trade: 'garage-door-repair', service: 'crm-automation',
    title: 'CRM and Automations for Garage Door Companies',
    description: 'A CRM with automations for garage door companies: broken-spring calls get a text in seconds, new door quotes get followed up, repairs get review requests.',
    h1: 'A CRM for garage door companies, from broken spring to new door',
    lede: `A homeowner with a car stuck behind a broken spring calls whoever answers. The same homeowner shopping for a new insulated door takes weeks. A CRM with automations handles both: a fast reply to the first, patient follow-up for the second.`,
    why: `<p>A CRM with automations keeps your leads and past customers in one list and follows up for you. For a garage door company, a missed "door won't open" call gets a text in seconds, a new door or opener quote gets check-ins while they pick a style, and every repair gets a Google review request. We set it up and run it. It costs {{PRICE:crm}}.</p><p>Job software organizes the repairs you've booked. A CRM with automations is there to book more of them, and to turn repair customers into the bigger door and opener jobs later:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Missed call: spring snapped, car stuck inside</td><td>Missed-call text-back</td><td>A text in seconds asking what happened and where, before they call the next listing</td></tr>
<tr><td>Repair booked</td><td>Appointment reminder</td><td>A reminder with the arrival window, so someone is home to open up</td></tr>
<tr><td>Quote sent for a new insulated door or opener</td><td>Estimate follow-up that stops when they reply</td><td>Check-ins while they compare styles and colors</td></tr>
<tr><td>Repair done</td><td>Review request</td><td>A text with a link to your Google review page</td></tr>
<tr><td>Twelve months after a repair</td><td>Reminder to customers who agreed to hear from you</td><td>A note that the door is due for a tune-up and safety check</td></tr>
<tr><td>Before the first cold snap</td><td>Seasonal campaign</td><td>A reminder to get springs and rollers checked before winter</td></tr>
</tbody>
</table>
<p>It runs alongside your job software. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and tools like Workiz, ServiceTitan or Service Fusion through Zapier or Make where the software allows it. No software? We import your customer list. Calls, texts and form leads land in one inbox with a mobile app, and your customer list stays yours. See the <a href="/services/crm-automation">CRM service</a>, plus <a href="/marketing/garage-door-repair/missed-call-text-back">text-back</a>, <a href="/marketing/garage-door-repair/review-generation">review requests</a> and <a href="/marketing/garage-door-repair/email-sms-campaigns">campaigns for garage door companies</a> on our <a href="/marketing/garage-door-repair">garage door marketing</a> page.</p>`,
    tactics: [
      ['The urgent call gets an answer', 'In garage door repair, the first company to answer usually gets the job. Text-back replies in seconds, even when every tech is out.'],
      ['New door quotes followed up', 'Door and opener replacements take longer to decide. Short follow-ups keep your quote in front of them until they choose.'],
      ['Reviews that prove you\'re real', 'Garage door searches are crowded with listings that don\'t look local. Steady Google reviews from real repairs help homeowners trust you.'],
      ['Repair customers become install customers', 'A yearly tune-up reminder brings past customers back, and that visit is often where an old opener or worn door turns into a new one.'],
    ],
    faq: [
      ['How much does a CRM with automations cost for a garage door company?', `It's {{PRICE:crm}}, done for you: setup, import, messages in your voice and upkeep.`],
      ['Do I have to change my job software?', `No. Jobber connects through an official integration, Housecall Pro on its plan that allows integrations, and others through Zapier or Make. Our <a href="/guides/garage-door-software-reviews">garage door software reviews</a> compare the main options.`],
      ['Can the text-back reply after hours?', `Yes. It replies to every missed call, day or night, and urgent replies are flagged to whoever is on call.`],
      ['Do review requests go to every customer?', `Yes. Every finished job gets a request to your Google review page. We don't filter out unhappy customers.`],
      ['Who owns the customer list?', `You do. We run the CRM and the automations.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
