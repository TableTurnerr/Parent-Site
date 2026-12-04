// Trade + service pages for CRM and automations (added 2026-12-01): /marketing/<trade>/crm-automation for
// pest-control, landscaping, fence-companies, tree-service, remodeling and pressure-washing. Same shape as combos2.mjs.
// Owner angle: job software (Jobber, Housecall Pro) organizes the jobs you have; a CRM with automations gets you more.
// Integrations (owner-confirmed): Jobber official; Housecall Pro on its plan that allows integrations; others through
// Zapier or Make; no software = we import the customer list. Price only via {{PRICE:crm}}.
export const combos = [
  // ------------------------------------------------------------------ Pest control
  {
    trade: 'pest-control', service: 'crm-automation',
    title: 'CRM and Automations for Pest Control Companies',
    description: `A CRM with automations for pest control: instant replies to new leads, quarterly service reminders, plan renewal follow-ups and Google review requests.`,
    h1: 'CRM and automations for pest control: keep every customer on a plan',
    lede: `The first treatment pays for the marketing. The quarterly plan is the business. We set up a CRM that answers new leads fast, reminds customers before each service and follows up on renewals, so fewer accounts quietly lapse.`,
    why: `<p>A CRM with automations helps a pest control company by doing the follow-up nobody has time for: texting a new lead back within seconds, reminding plan customers before their quarterly visit, nudging people whose plan is up for renewal, and asking for a Google review after the first service. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your routing software organizes the services you already have on the books. A CRM gets you more of them: the caller who saw a wasp nest and hung up on voicemail, the homeowner who got a one-time ant treatment and never heard from you again, the customer who skipped a renewal because nobody asked. Here's how one customer moves through it:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Calls about ants or a wasp nest, you're in a crawl space</td><td>Missed-call text-back</td><td>A text in seconds asking what they're seeing and where</td></tr>
<tr><td>Fills in the form on your website at night</td><td>Speed-to-lead reply</td><td>An instant text, and a call from you first thing</td></tr>
<tr><td>Initial treatment booked</td><td>Appointment reminder</td><td>A reminder the day before, with prep notes for pets and kids</td></tr>
<tr><td>Initial treatment done</td><td>Review request</td><td>A link to your Google review page</td></tr>
<tr><td>Quarterly service coming up</td><td>Service reminder</td><td>A heads-up before the tech arrives, so the gate is open</td></tr>
<tr><td>Plan up for renewal, or a one-time customer months later</td><td>Renewal and reactivation follow-up</td><td>A friendly note before the season their pest usually comes back</td></tr>
</tbody>
</table>
<p>It runs alongside the software you dispatch from. Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like FieldRoutes, PestPac or GorillaDesk connect through Zapier or Make where the software allows it. No software yet? We import your customer list from a spreadsheet or your phone. Either way, the list is yours.</p>
<p>Want just the pieces? See <a href="/marketing/pest-control/missed-call-text-back">missed-call text-back for pest control</a> and <a href="/marketing/pest-control/review-generation">review requests for pest control</a>, or the full <a href="/services/crm-automation">CRM and follow-up service</a>.</p>`,
    tactics: [
      [`Reminders tied to your service cycle`, `Quarterly, bi-monthly or monthly: reminders follow the schedule each customer is on, so the homeowner knows when you're coming and lets you into the backyard.`],
      [`Renewals that don't slip`, `Termite and annual plans get a reminder before they lapse and a short follow-up if nobody answers. Replies come to you, and the reminders stop the moment the customer writes back.`],
      [`One-time customers turned into plans`, `A homeowner who paid for a single treatment gets a note before spring ants or fall rodents, asking if they want to stay covered.`],
      [`Seasonal pushes to past customers`, `Mosquito season, termite swarm season, rodent season: we write a short text to the customers who fit, in your voice, and you approve it before it goes out.`],
      [`One inbox for the office and the truck`, `Calls, texts and form leads land in one place with a phone app, so a tech between stops can see who asked about bed bugs.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a pest control company?`, `Ours costs {{PRICE:crm}}. Month to month, no contract. We set it up, write the messages and keep it running.`],
      [`I already use routing software. Do I have to switch?`, `No. Jobber connects officially and Housecall Pro connects on its plan that allows integrations. Other pest software, such as FieldRoutes, PestPac or GorillaDesk, can usually connect through Zapier or Make; we check yours on the first call. If it can't connect, we import your list instead.`],
      [`Will customers get too many texts?`, `No. Each customer gets the messages that fit where they are: a reminder before a visit, a renewal note once a year, a seasonal note now and then. Every text has an easy opt-out, and we handle the US carrier registration (10DLC) business texting needs.`],
      [`Do review requests go to Google?`, `Yes, every request goes to your Google review page, and every customer gets the same request. No filtering out unhappy customers and no incentives.`],
      [`Who owns the customer list?`, `You do. The CRM setup and the automations we build stay with us if you ever leave, but your customers are yours.`],
    ],
  },

  // ------------------------------------------------------------------ Landscaping
  {
    trade: 'landscaping', service: 'crm-automation',
    title: 'CRM and Automations for Landscaping Companies',
    description: `A CRM with automations for landscapers: spring signup campaigns, instant replies to new leads, skip and add requests in one inbox, and Google review requests.`,
    h1: 'CRM and automations for landscapers: fill the routes before spring',
    lede: `Most of a landscaper's year is decided in late winter, when maintenance customers sign back up and new ones shop around. We set up a CRM that brings last year's customers back, answers new leads fast and keeps every skip, add and cleanup request in one place.`,
    why: `<p>A CRM with automations helps a landscaping company by handling the messages that pile up around the work: spring signup reminders to last year's maintenance customers, instant replies to new leads, quote follow-ups on patios and cleanups, and Google review requests once a job is done. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your scheduling software keeps the routes and the invoices. It doesn't chase the customer who meant to renew and forgot, or the design lead who went quiet after the estimate. A CRM with automations does, and that's where new work comes from. Here's a season through it:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Late winter, last year's mowing customers</td><td>Spring signup campaign</td><td>A text asking if they want the same service again, with a simple yes reply</td></tr>
<tr><td>New lead calls while the crew is mowing</td><td>Missed-call text-back</td><td>A text in seconds asking for the address and what they need</td></tr>
<tr><td>Quote sent for a patio or cleanup</td><td>Estimate follow-up</td><td>A couple of friendly check-ins that stop when they reply</td></tr>
<tr><td>Customer wants to skip a week or add mulch</td><td>One inbox</td><td>A quick answer, without the request getting lost on someone's phone</td></tr>
<tr><td>Install finished or first month of service done</td><td>Review request</td><td>A link to your Google review page</td></tr>
<tr><td>Late summer</td><td>Seasonal campaign</td><td>An offer for aeration, overseeding or fall cleanup</td></tr>
</tbody>
</table>
<p>It runs next to the software you already use. Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like LMN, Aspire or RealGreen connect through Zapier or Make where the software allows it. If your customer list lives in a spreadsheet, we import it. The list stays yours.</p>
<p>Related: <a href="/marketing/landscaping/missed-call-text-back">missed-call text-back for landscapers</a>, <a href="/marketing/landscaping/review-generation">review requests for landscapers</a>, and our <a href="/services/crm-automation">CRM and follow-up service</a>.</p>`,
    tactics: [
      [`Spring signups started early`, `We send last year's maintenance customers a renewal text before the grass starts growing, so you know which routes are full before the first cut.`],
      [`Skip and add requests in one place`, `"Skip us this week, we're away." "Can you add the side yard?" Requests come into one inbox the office and the crew lead can both see, instead of a text to whoever answered last.`],
      [`Follow-up on design and install quotes`, `Patios, retaining walls and plantings take a while to decide. Quiet quotes get a check-in after a few days and again later, and stop as soon as the homeowner replies.`],
      [`Rain day messages`, `When weather pushes the schedule, you send one update to the affected customers instead of fielding a dozen calls.`],
      [`Fall work from the summer list`, `Aeration, overseeding, leaf cleanup and winter prep: we write a short note to the customers who fit and you approve it before it goes out.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a landscaping company?`, `Ours costs {{PRICE:crm}}. Month to month, no contract, set up and run for you.`],
      [`Do I need this if I already have Jobber or other landscaping software?`, `Probably not instead of it, maybe alongside it. Your software runs routes and invoices. The CRM brings customers back, answers leads and follows up on quotes. Jobber connects officially, Housecall Pro on its plan that allows integrations, and others through Zapier or Make.`],
      [`Can it handle commercial accounts too?`, `Yes. Commercial contacts get their own messages, for example a reminder before the contract renews, separate from your residential spring signups.`],
      [`What about customers who don't text?`, `Text-back can't reach landlines. Those customers can still get email, and anyone who calls is in the same inbox. The CRM also includes 24/7 AI answering for calls you can't pick up.`],
      [`Who owns my customer list?`, `You do. If you leave, your customers stay yours; the CRM setup and automations we built stay with us.`],
    ],
  },

  // ------------------------------------------------------------------ Fence companies
  {
    trade: 'fence-companies', service: 'crm-automation',
    title: 'CRM and Automations for Fence Companies',
    description: `A CRM with automations for fence companies: instant replies to quote requests, follow-up after the measure, install reminders and Google review requests.`,
    h1: 'CRM and automations for fence companies: follow up after every measure',
    lede: `Fence buyers get three or four quotes and take their time. The company that follows up politely after the measure often wins. We set up a CRM that does that follow-up for you, plus everything from the first call to the review.`,
    why: `<p>A CRM with automations helps a fence company win more of the quotes it already gives. It texts a new lead back within seconds, reminds the homeowner before the measure, follows up after the quote while they compare, and asks for a Google review once the last post is set. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your job software tracks installs and invoices. What it usually doesn't do well is the in-between: the week after you measured, when the homeowner is waiting on the HOA, talking to their neighbor about splitting the cost, or looking at a lower quote. A short, friendly check-in at the right time keeps you in the conversation. Here's the full path:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Calls about a privacy fence, you're on a dig</td><td>Missed-call text-back</td><td>A text in seconds asking about the yard and the fence they want</td></tr>
<tr><td>Fills in your quote form</td><td>Speed-to-lead reply</td><td>An instant text offering measure times</td></tr>
<tr><td>Measure booked</td><td>Appointment reminder</td><td>A reminder the day before, with a note to have the survey or HOA rules handy</td></tr>
<tr><td>Quote sent after the measure</td><td>Estimate follow-up</td><td>A few check-ins over the next weeks that stop when they reply</td></tr>
<tr><td>Install scheduled</td><td>Install reminder</td><td>A heads-up before the crew arrives, so pets are inside and the gate area is clear</td></tr>
<tr><td>Fence finished</td><td>Review request</td><td>A link to your Google review page while the new fence still looks its best</td></tr>
</tbody>
</table>
<p>It works next to your current setup: Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like JobNimbus connect through Zapier or Make where the software allows it. No software? We import your list. Your customer list stays yours.</p>
<p>See also <a href="/marketing/fence-companies/missed-call-text-back">missed-call text-back for fence companies</a>, <a href="/marketing/fence-companies/review-generation">review requests for fence companies</a> and <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.</p>`,
    tactics: [
      [`Follow-up timed to how fence buyers decide`, `A check-in a few days after the quote, another a week or so later, then a last note. Messages mention the fence they asked about and stop the moment they reply.`],
      [`HOA and neighbor delays handled`, `If a homeowner says they're waiting on HOA approval, the follow-up pauses and picks up later instead of pestering them.`],
      [`Old quotes brought back in spring`, `Homeowners who got a quote last fall and never booked get a note before your busy season starts, when they're thinking about the yard again.`],
      [`Install-day messages`, `A reminder before the crew comes and a note when they're on the way cut down on locked gates and loose dogs.`],
      [`Care reminders after the job`, `If you recommend staining or sealing a new wood fence after it weathers, the CRM can remind the customer when you say, which is also a reason to hear from you again.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a fence company?`, `Ours costs {{PRICE:crm}}. Month to month, no contract. We build it, write the messages in your voice and run it.`],
      [`Will follow-up texts annoy homeowners?`, `Not if they're short, spaced out and stop when the customer replies, which is how we set them up. Every message has an opt-out, and we handle the 10DLC registration US business texting requires.`],
      [`Does it work with my estimating or job software?`, `Jobber connects officially, Housecall Pro on its plan that allows integrations, and most other tools through Zapier or Make. We confirm yours on the first call.`],
      [`Can it ask for reviews with photos of the fence?`, `The request goes to your Google review page, where customers can add a photo if they want. Every customer gets the same request, with no filtering.`],
      [`What happens to my customer list if I cancel?`, `It's yours. The CRM setup and automations stay with us, but your customers go with you.`],
    ],
  },

  // ------------------------------------------------------------------ Tree service
  {
    trade: 'tree-service', service: 'crm-automation',
    title: 'CRM and Automations for Tree Service Companies',
    description: `A CRM with automations for tree service: instant replies during storm season, estimate follow-up, job-day reminders and Google review requests after cleanup.`,
    h1: 'CRM and automations for tree service: keep up when the storm calls come',
    lede: `After a windstorm, your phone rings all day while every crew is already out. Between storms, estimates sit unanswered. We set up a CRM that replies to every lead, follows up on every estimate and asks for a review when the cleanup is done.`,
    why: `<p>A CRM with automations helps a tree service company in two very different weeks: the storm week, when it texts every caller back within seconds and keeps the list in order, and the quiet week, when it follows up on the removal and pruning estimates you walked last month. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your job software holds the work orders and crew schedule. It doesn't text the homeowner whose call you missed while you were in a bucket, and it doesn't remind the customer who said "let me think about the oak" three weeks ago. That's the work a CRM with automations does, and it's where most of the extra jobs come from. Here's how it runs:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Storm night, a limb is on the roof, you're on another call</td><td>Missed-call text-back</td><td>A text in seconds asking for the address, what came down and whether it's on the house</td></tr>
<tr><td>Fills in your estimate form</td><td>Speed-to-lead reply</td><td>An instant text offering a time to walk the property</td></tr>
<tr><td>Estimate given for a removal or pruning</td><td>Estimate follow-up</td><td>A few check-ins that stop when they reply</td></tr>
<tr><td>Job scheduled</td><td>Job-day reminder</td><td>A note to move cars and open the gate for the chipper</td></tr>
<tr><td>Cleanup finished</td><td>Review request</td><td>A link to your Google review page</td></tr>
<tr><td>A year later, or before storm season</td><td>Reactivation campaign</td><td>A reminder to have the trees over the house looked at</td></tr>
</tbody>
</table>
<p>It runs alongside your existing software. Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like ArboStar, SingleOps or Arborgold connect through Zapier or Make where the software allows it. Starting from a notebook? We import your list. Either way, the customer list is yours.</p>
<p>More: <a href="/marketing/tree-service/missed-call-text-back">missed-call text-back for tree service</a>, <a href="/marketing/tree-service/review-generation">review requests for tree service</a>, and our <a href="/services/crm-automation">CRM and follow-up service</a>.</p>`,
    tactics: [
      [`A storm-mode message`, `When a storm hits, we switch the missed-call text to one that asks what came down, where, and whether it's on the house or a line. Anything involving power lines tells the caller to stay clear and call the utility. You see the worst jobs first.`],
      [`A storm list you can work through`, `Every storm lead lands in one inbox with the address and the reply, so you can sort the week's work instead of scrolling through voicemails.`],
      [`Estimate follow-up that fits big decisions`, `A large removal is a big spend. Quiet estimates get a check-in after a few days, another later, then stop, and every message stops the moment they reply.`],
      [`Stump grinding and add-ons`, `Customers who had a removal without the stump ground get a note later offering it, while your grinder is working nearby.`],
      [`Yearly reminders before storm season`, `Past customers get a short note before your region's storm or ice season about trees over the house and driveway.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a tree service company?`, `Ours costs {{PRICE:crm}}. Month to month, no contract, set up and run for you.`],
      [`Can it handle a flood of storm calls?`, `The text-back replies to every missed call, however many come in, and the CRM also includes 24/7 AI answering that takes several calls at once. Text-back can't reach landlines, so those callers need a call back.`],
      [`Will it give prices for tree removal?`, `No. Tree pricing depends on height, access and hazard. The messages collect details and photos, and offer a time for you to see the tree.`],
      [`Does it connect to my tree service software?`, `Jobber connects officially, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make. We check yours on the first call.`],
      [`Who owns the customer list?`, `You do. If you leave, the CRM setup and automations stay with us, but your customers are yours.`],
    ],
  },

  // ------------------------------------------------------------------ Remodeling
  {
    trade: 'remodeling', service: 'crm-automation',
    title: 'CRM and Automations for Remodeling Contractors',
    description: `A CRM with automations for remodelers: fast replies to project inquiries, follow-up through long sales cycles, milestone updates and Google review requests.`,
    h1: 'CRM and automations for remodelers: stay in touch through a long sale',
    lede: `A kitchen or bath remodel can take months from the first call to a signed contract, then months more to finish. We set up a CRM that keeps every prospect warm, keeps clients updated during the project and asks for a review when it's done.`,
    why: `<p>A CRM with automations helps a remodeling contractor by keeping in touch over a long sale without you writing every message: a fast reply to every inquiry, check-ins while the homeowner saves up or waits on design, updates at each project milestone, and a Google review request at the walkthrough. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your project software tracks schedules, selections and change orders for signed jobs. The jobs you lose are usually lost earlier: the inquiry nobody answered for two days, or the homeowner who loved your design meeting and then went quiet for three months. A CRM with automations follows up on those. Here's the path from first call to review:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Calls about a kitchen remodel, you're on a jobsite</td><td>Missed-call text-back</td><td>A text in seconds asking about the project and timeline</td></tr>
<tr><td>Fills in your project form</td><td>Speed-to-lead reply</td><td>An instant text offering a consultation time</td></tr>
<tr><td>Consultation booked</td><td>Appointment reminder</td><td>A reminder with what to bring: photos, ideas, a rough budget</td></tr>
<tr><td>Proposal sent, homeowner deciding</td><td>Long-cycle follow-up</td><td>Check-ins spaced over weeks and months, stopping when they reply</td></tr>
<tr><td>Demo done, cabinets in, final walkthrough</td><td>Milestone updates</td><td>A short note at each stage, so they're not wondering what's next</td></tr>
<tr><td>Project finished</td><td>Review request</td><td>A link to your Google review page</td></tr>
</tbody>
</table>
<p>It works alongside the software you run projects in. Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like Buildertrend, JobTread or Leap connect through Zapier or Make where the software allows it. If your leads live in email and a spreadsheet, we import them. The customer list stays yours.</p>
<p>See also <a href="/marketing/remodeling/missed-call-text-back">missed-call text-back for remodelers</a>, <a href="/marketing/remodeling/review-generation">review requests for remodelers</a> and <a href="/guides/remodeling-leads-cost">what remodeling leads cost</a>.</p>`,
    tactics: [
      [`Follow-up measured in months, not days`, `Remodeling prospects aren't ready in a week. We space check-ins out over months, mention the project they asked about, and stop the moment they reply.`],
      [`Milestone updates you trigger`, `Move a project to the next stage and the client gets a short note: demo complete, rough-in passed inspection, cabinets arriving, walkthrough scheduled. Fewer "what's happening?" calls.`],
      [`Prospects sorted by project`, `Kitchens, baths, basements and additions are tagged, so a seasonal note about basement finishing only goes to people who asked about basements.`],
      [`Reviews from every finished project`, `You finish fewer jobs than a service trade, so each one counts. Every client gets a request to your Google review page after the walkthrough.`],
      [`Past clients remembered`, `Clients from a finished kitchen get an occasional note later, when they may be thinking about the bathroom next.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a remodeling company?`, `Ours costs {{PRICE:crm}}. Month to month, no contract. We set it up and keep it running.`],
      [`I already use project management software. Is this a replacement?`, `No. Project software runs signed jobs. The CRM handles the sales side and client updates. Jobber connects officially, Housecall Pro on its plan that allows integrations, and other tools through Zapier or Make where they support it; we check yours on the first call.`],
      [`Will the follow-ups feel pushy to a homeowner planning a big project?`, `We write them in your voice, keep them short and space them out. They stop when the homeowner replies, and each one has an opt-out.`],
      [`Can it send updates by email instead of text?`, `Yes. Some clients prefer email for longer updates. Text needs US carrier registration (10DLC), which we handle.`],
      [`Who owns the client list?`, `You do. If you leave, the CRM setup and automations stay with us, but your clients are yours.`],
    ],
  },

  // ------------------------------------------------------------------ Pressure washing
  {
    trade: 'pressure-washing', service: 'crm-automation',
    title: 'CRM and Automations for Pressure Washing',
    description: `A CRM with automations for pressure washing: instant replies to quote requests, yearly re-wash reminders, weather reschedules and Google review requests.`,
    h1: 'CRM and automations for pressure washing: turn one wash into a yearly customer',
    lede: `A house wash is a once-a-year job at best, so the money is in getting last year's customers back. We set up a CRM that reminds them when it's time, replies to new quote requests fast and asks for a review while the driveway still looks new.`,
    why: `<p>A CRM with automations helps a pressure washing company turn one-off jobs into yearly customers. It sends re-wash reminders when the siding or driveway is due again, texts new leads back within seconds, follows up on quotes and asks for a Google review the day of the job. We set it up and run it. It costs {{PRICE:crm}}.</p>
<p>Your scheduling software books the jobs you already have. It doesn't remember that a customer's house wash was last April and they'll want it again. Without that reminder, you pay to find a new customer when an old one would have said yes. Here's how one customer moves through it:</p>
<table>
<thead><tr><th>Moment</th><th>Automation</th><th>What the customer gets</th></tr></thead>
<tbody>
<tr><td>Calls for a quote while you're on a roof</td><td>Missed-call text-back</td><td>A text in seconds asking what surfaces they want cleaned</td></tr>
<tr><td>Sends a quote request online</td><td>Speed-to-lead reply</td><td>An instant text asking for a few photos of the house or driveway</td></tr>
<tr><td>Quote sent</td><td>Estimate follow-up</td><td>A couple of check-ins that stop when they reply</td></tr>
<tr><td>Job booked, rain in the forecast</td><td>Reminder and reschedule note</td><td>A reminder to close windows and move cars, or a new date if weather moves the job</td></tr>
<tr><td>Job done</td><td>Review request</td><td>A link to your Google review page, where they can add a before and after photo</td></tr>
<tr><td>About a year later</td><td>Re-wash reminder</td><td>A note that it's time again, with an easy reply to book</td></tr>
</tbody>
</table>
<p>It runs next to whatever you book jobs in. Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and tools like ResponsiBid, QuoteIQ or GorillaDesk connect through Zapier or Make where the software allows it. If your past customers are only in your phone, we import them. The customer list is yours.</p>
<p>Related: <a href="/marketing/pressure-washing/missed-call-text-back">missed-call text-back for pressure washing</a>, <a href="/marketing/pressure-washing/review-generation">review requests for pressure washing</a> and <a href="/guides/win-back-past-customers">how to win back past customers</a>.</p>`,
    tactics: [
      [`Re-wash reminders by surface`, `Siding, driveways, roofs and decks get dirty at different speeds. Reminders follow the gap you choose for each, so a soft-washed roof doesn't get the same note as a driveway.`],
      [`Spring campaign to last year\'s list`, `Before your busy season, past customers get a short note with an easy reply to get on the schedule early, which helps you plan routes by neighborhood.`],
      [`Add-on offers after the job`, `A customer who had the house washed gets a later note about the driveway, gutters or deck, written in your voice and approved by you.`],
      [`Weather reschedules in one message`, `When rain moves a day's jobs, the affected customers get one update instead of you calling each of them.`],
      [`Reviews while the result is fresh`, `The request goes out the day of the job, when the driveway still looks new and a before and after photo is easy to add on Google.`],
    ],
    faq: [
      [`How much does a CRM with automations cost for a pressure washing business?`, `Ours costs {{PRICE:crm}}. Month to month, no contract, set up and run for you.`],
      [`I mostly book through Jobber. Does this replace it?`, `No. Jobber is an official integration, so it keeps running your jobs and invoices while the CRM handles reminders, follow-ups and reviews. Housecall Pro connects on its plan that allows integrations, and other tools through Zapier or Make.`],
      [`Can it handle commercial and storefront customers?`, `Yes. Commercial accounts can get their own reminders on whatever schedule you clean them, separate from the yearly residential note.`],
      [`Is texting past customers allowed?`, `Business texting in the US needs the customer's permission and an easy way to opt out. We handle the 10DLC registration US business texting requires and build the opt-outs in. You tell us who you have permission to message.`],
      [`Who owns my customer list?`, `You do. The CRM setup and automations stay with us if you leave, but your customers are yours.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
