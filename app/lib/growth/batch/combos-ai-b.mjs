// Trade + service pages: AI answering service for pressure washing, holiday lighting and painting (added 2026-12-01).
// Same shape as combos2.mjs. Never type a TableTurnerr price: {{PRICE:ai}} and {{DEMO}} are filled in at render time.
// No competitor prices. Integrations (owner-confirmed): Jobber official; Housecall Pro on its plan that allows
// integrations; ServiceTitan, Workiz, QuickBooks and others through Zapier or Make; no software = we import the list.
export const combos = [
  // ------------------------------------------------------------------ PRESSURE WASHING
  {
    trade: 'pressure-washing', service: 'ai-answering-service',
    title: 'AI Answering Service for Pressure Washing',
    description: `An AI answering service for pressure washing companies: answers while the machine runs, takes surfaces and sizes for a quote, and books the estimate.`,
    h1: 'AI answering for pressure washing companies, so the spring rush doesn\'t go to voicemail',
    lede: `You can't hear a phone over a surface cleaner, and you can't answer one with wet gloves on a ladder. The assistant answers in your business name, asks what needs washing and how big it is, and books the quote or texts you the details.`,
    why: `<p>An AI answering service picks up the calls a <a href="/marketing/pressure-washing">pressure washing company</a> misses while the machine is running, then asks what you need to quote the job: the address, which surfaces, roughly how big, and what's on them. It books the estimate or texts you a short summary. It costs {{PRICE:ai}}.</p>
<p>Most of your year's calls land in a few spring weeks, when pollen, green mildew and winter grime show up on every house at once. A homeowner who gets voicemail calls the next washer on the map. The assistant takes several calls at the same time, including while you're on another call, and handles each one the way you would:</p>
<table>
<thead><tr><th>The call</th><th>What the AI does</th></tr></thead>
<tbody>
<tr><td>"How much to wash my house?"</td><td>Asks the address, how many stories, the siding (vinyl, stucco, brick, wood) and whether there's mildew or rust staining.</td></tr>
<tr><td>Roof cleaning</td><td>Asks the roof type, stories, and whether it has black streaks or moss. Says you soft wash, if you do.</td></tr>
<tr><td>Driveway, patio or pavers</td><td>Gets a rough size ("a two-car driveway"), oil or rust stains, and whether they want sealing.</td></tr>
<tr><td>Deck or fence</td><td>Wood or composite, rough size, and whether they plan to stain after.</td></tr>
<tr><td>HOA letter or a house going on the market</td><td>Takes the deadline and flags the call so you can fit it in.</td></tr>
<tr><td>Property manager, HOA board or restaurant</td><td>Takes the property, the surfaces and how often, and flags it for your callback.</td></tr>
<tr><td>"Will it kill my plants?"</td><td>Explains how you protect landscaping, in your words.</td></tr>
</tbody>
</table>
<p>If you quote by the house size, it books a time slot for the job or an on-site estimate in your calendar. If you quote from photos, it tells the caller where to send them. It never makes up a price you haven't given it.</p>
<p>Some of your customers won't want to talk to an AI, often older homeowners. For them, the texting option fits better: <a href="/marketing/pressure-washing/missed-call-text-back">missed-call text-back</a> texts the caller, holds the conversation and tries to book. Read how the two compare on our <a href="/services/missed-call-text-back">text-back service page</a>.</p>
<p>Call summaries land in the app on your phone and your CRM. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other tools connect through Zapier or Make. Call our demo line at {{DEMO}} and ask it to quote your own driveway.</p>`,
    tactics: [
      ['Surface questions, in your order', `House, roof, concrete, deck, fence, gutters: we write the questions for each surface the way you'd ask them, so the summary you read is quote-ready.`],
      ['Built for the spring rush', `When the first warm weeks bring a pile of calls at once, the assistant answers them all at the same time. Nobody hears a busy signal while you're on a roof.`],
      ['Add-ons it mentions', `If you also do gutter cleaning, window cleaning, sealing or holiday lights, it says so when it fits. A driveway caller may want the walkway done too.`],
      ['Water, access and pets', `It asks whether there's a working outdoor spigot, a gate code, or a dog in the yard, so you don't find out on arrival.`],
      ['Commercial calls flagged', `Property managers and HOA boards asking for a recurring schedule get flagged for a quick callback from you, not a generic booking.`],
    ],
    faq: [
      ['How much does an AI answering service for a pressure washing company cost?', `Ours costs {{PRICE:ai}}. We set it up, write the surface questions with you and tune it from real calls. If it only answers the calls you miss, the calls you pick up yourself don't use minutes.`],
      ['Can it give a price over the phone?', `Only prices you give it. If you have a set price for a standard single-story house wash or a two-car driveway, it can say that. Anything that depends on size or condition gets an estimate booked instead.`],
      ['Will it explain soft washing vs pressure washing?', `Yes, in the words you give us. Homeowners often ask whether a pressure washer will damage their siding or roof, and a short, calm answer builds trust before you show up.`],
      ['What if it rains and customers call to reschedule?', `It takes the message and texts it to you right away. You decide when jobs move, so your route stays yours.`],
      ['Can I hear it before signing up?', `Yes. Call our demo line at {{DEMO}} and ask about a house wash. For a side-by-side look at options, see our <a href="/guides/best-ai-answering-service-for-pressure-washing">guide to AI answering for pressure washing</a>.`],
    ],
  },

  // ------------------------------------------------------------------ HOLIDAY LIGHTING
  {
    trade: 'holiday-lighting', service: 'ai-answering-service',
    title: 'AI Answering Service for Holiday Lighting',
    description: `An AI answering service for holiday lighting installers: answers every fall call, takes rooflines, trees and dates for a quote, and books installs.`,
    h1: 'AI answering for holiday lighting installers, built for the fall booking window',
    lede: `Your season's bookings come in a few weeks of fall, while your crews are already on ladders. The assistant answers every call in your business name, gets what you need to quote the house, and books it before the caller tries the next installer.`,
    why: `<p>An AI answering service answers the calls a <a href="/marketing/holiday-lighting">holiday lighting installer</a> can't get to during the fall rush, takes what you need to quote the home (address, rooflines, trees, colors, install date) and books the install or texts you a summary. It costs {{PRICE:ai}}.</p>
<p>Holiday lighting is a short season with a hard deadline. Most bookings come in between September and early November, and many want lights up by Thanksgiving. When your install calendar is filling and your crews are on roofs, every missed call is a house that books with someone else. The assistant takes several calls at once, so a busy week doesn't turn into a voicemail pile.</p>
<table>
<thead><tr><th>The call</th><th>What the AI does</th></tr></thead>
<tbody>
<tr><td>"How much for my house?"</td><td>Takes the address so you can measure from satellite or street view, plus which rooflines, how many stories, trees and bushes to wrap, and warm white or multicolor.</td></tr>
<tr><td>"Can you have it up by Thanksgiving?"</td><td>Offers the open install dates you've set, books one, and tells them when the calendar is nearly full.</td></tr>
<tr><td>Last year's customer: "same as last year"</td><td>Confirms the address and books them first, ahead of new jobs if that's your rule.</td></tr>
<tr><td>"Some of my lights are out"</td><td>Takes the address and which section, and books a service visit or texts your crew lead.</td></tr>
<tr><td>Permanent lighting questions</td><td>Takes the roofline details and books a consultation.</td></tr>
<tr><td>Businesses, HOAs, entrances</td><td>Takes the property and what they want lit, and flags it for your callback.</td></tr>
<tr><td>January takedown and storage</td><td>Books the takedown date and notes whether you're storing their lights.</td></tr>
</tbody>
</table>
<p>It also answers the questions you hear over and over each season: do you use your lights or mine, do you take them down, what happens if a strand fails. It only says what you've approved.</p>
<p>Some homeowners would rather not talk to an AI. For them, <a href="/marketing/holiday-lighting/missed-call-text-back">missed-call text-back</a> texts the caller, keeps the conversation going and tries to book the install, or holds them until you call back. Many installers use both: see the <a href="/services/missed-call-text-back">text-back service</a> for how that works.</p>
<p>Call summaries go to the app on your phone and your CRM. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other tools connect through Zapier or Make. Call our demo line at {{DEMO}} and ask it to quote your own roofline.</p>`,
    tactics: [
      ['Quote details for remote measuring', `Address, the rooflines they want, stories, trees and their rough height, bushes, walkway stakes and colors. That's enough for most installers to price from a satellite view.`],
      ['Install dates you control', `You set which days and how many installs a day it can book. When the calendar fills, it offers a later date or a waitlist message instead of overbooking.`],
      ['Past customers first', `Callers who say "same as last year" get booked on your terms. Returning customers are your easiest jobs, so they shouldn't wait for a callback.`],
      ['Service calls in season', `A dead strand or a tripped timer the week before a party is urgent to the homeowner. It takes the details and gets them on your service list or to your crew lead.`],
      ['Ready before September', `We set it up and test it in the summer, so it's tuned before the first booking calls come in.`],
    ],
    faq: [
      ['How much does an AI answering service for holiday lighting cost?', `Ours costs {{PRICE:ai}}, set up and tuned for your season. If it only answers the calls you miss, the calls you take yourself don't use minutes.`],
      ['Can it quote a price on the call?', `Only if you give it one, like a per-foot roofline price or a minimum. Most installers measure first, so it takes the address and details and you send the quote, or it books an in-person look.`],
      ['Is it worth having for a season this short?', `The short season is the reason. You make most of your year's revenue in a few months, and missing calls in those weeks costs more than any other time of year. It's month to month.`],
      ['What happens in January?', `It books takedowns, answers "when are you coming to take them down?", and takes early requests for next season so you can start the list.`],
      ['How do I compare it to other options?', `Read our <a href="/guides/best-ai-answering-service-for-holiday-lighting">guide to AI answering for holiday lighting</a>, then call our demo line at {{DEMO}} and ask it a few of your real customer questions.`],
    ],
  },

  // ------------------------------------------------------------------ PAINTING
  {
    trade: 'painting', service: 'ai-answering-service',
    title: 'AI Answering Service for Painting Contractors',
    description: `An AI answering service for painting contractors: answers while you're on a ladder, takes rooms, surfaces and condition, and books the estimate walkthrough.`,
    h1: 'AI answering for painting contractors that books the estimate while you work',
    lede: `Homeowners call two or three painters and book whoever gets back first. The assistant answers in your business name, asks the questions you'd ask on the phone, and puts the estimate walkthrough on your calendar.`,
    why: `<p>An AI answering service answers the calls a <a href="/marketing/painting">painting contractor</a> misses while on a ladder, spraying or walking a job, takes what you need to size the estimate (interior or exterior, rooms or stories, surfaces, condition) and books the walkthrough or texts you a summary. It costs {{PRICE:ai}}.</p>
<p>Painting leads are price-shopped. A homeowner planning a repaint usually calls several painters, and the first one who answers and books a time often gets the job. Exterior season makes it harder: when spring arrives, everyone wants the outside done before summer, and you're on the busiest jobs of the year. The assistant takes several calls at once and handles each one like this:</p>
<table>
<thead><tr><th>The call</th><th>What the AI does</th></tr></thead>
<tbody>
<tr><td>Interior repaint</td><td>Asks which rooms, whether ceilings, trim and doors are included, wall condition, and whether there's a big color change.</td></tr>
<tr><td>Exterior repaint</td><td>Asks the stories, siding type (wood, stucco, brick, vinyl), rough size, and whether there's peeling or rot. Asks the year the house was built, since pre-1978 homes may need lead-safe work.</td></tr>
<tr><td>Cabinets</td><td>Asks how many doors and drawers, current finish, and the color they want.</td></tr>
<tr><td>Deck or fence stain</td><td>Rough size, wood type, and whether it's been stained before.</td></tr>
<tr><td>Realtor or property manager turnover</td><td>Takes the move-out date and unit size, and flags it as time-sensitive.</td></tr>
<tr><td>"When can you start?"</td><td>Tells them your current lead time, in your words, and books the estimate.</td></tr>
<tr><td>Current customer: "are you coming today?"</td><td>Takes the message and texts you or your crew lead right away.</td></tr>
</tbody>
</table>
<p>It books estimate walkthroughs only in the slots you choose, and it never quotes a price you haven't given it. You show up knowing the scope, not guessing from a voicemail.</p>
<p>Not every homeowner wants to talk to an AI, and some of your repaint customers will be retirees who would rather text. For them, <a href="/marketing/painting/missed-call-text-back">missed-call text-back</a> texts the caller, holds the conversation and tries to book the estimate, or holds them until you call back. Compare both on our <a href="/services/missed-call-text-back">text-back service page</a>.</p>
<p>Call summaries go to the app on your phone and your CRM. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other tools connect through Zapier or Make. Call our demo line at {{DEMO}} and ask it about painting your living room.</p>`,
    tactics: [
      ['Scope questions before the walkthrough', `Rooms, ceilings, trim, cabinets, stories and siding type: the summary tells you whether it's a half-day touch-up or a two-week exterior before you drive out.`],
      ['Spring exterior rush covered', `When exterior calls stack up in spring and you're on the busiest jobs of the year, it answers them all at once and fills your estimate slots.`],
      ['Your lead time, said honestly', `If you're booked out several weeks, it says so in your words. Homeowners who are fine with the wait book; the ones who aren't don't waste an estimate trip.`],
      ['Interior work in the slow months', `In winter, it helps fill the calendar with interior and cabinet estimates, and it can mention that you do them if a caller asks about exterior work out of season.`],
      ['Specialty work recognized', `Cabinet refinishing, deck staining, drywall repair and commercial repaints get their own questions and are flagged so you can follow up fast.`],
    ],
    faq: [
      ['How much does an AI answering service for painters cost?', `Ours costs {{PRICE:ai}}, including setup, the scope questions and tuning from your real calls. Calls you answer yourself don't use minutes if it only picks up the ones you miss.`],
      ['Can it give a price per room or per square foot?', `Only if you give it one. Most painters price after a walkthrough, so it gathers the scope and books the estimate. If you have a set price for something simple, like a single bedroom, it can say that.`],
      ['Does it help with estimate follow-up too?', `It answers callers who are checking on a quote and texts you the message. Following up on quotes that went quiet is part of our <a href="/marketing/painting/crm-automation">CRM and automations for painters</a>.`],
      ['Will it handle color questions?', `It can say whether you offer color consultation and book it. It won't pick colors for anyone, and it doesn't promise how a color will look on a wall.`],
      ['How do I choose between AI answering services?', `Our <a href="/guides/best-ai-answering-service-for-painters">guide to AI answering for painters</a> covers what to check. The fastest test is calling our demo line at {{DEMO}} with a real customer question.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
