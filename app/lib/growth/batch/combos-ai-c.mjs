// Trade + service pages: AI answering service for cleaning companies, deck builders and concrete contractors
// (added 2026-12-01). Same shape as combos2.mjs. Never type a TableTurnerr price: {{PRICE:ai}} and {{DEMO}} are
// filled in at render time. Integrations (owner-confirmed): Jobber official; Housecall Pro on its plan that allows
// integrations; others through Zapier or Make; no software = we import the customer list.
export const combos = [
  // ------------------------------------------------------------------ CLEANING
  {
    trade: 'cleaning-services', service: 'ai-answering-service',
    title: 'AI Answering Service for Cleaning Companies',
    description: `An AI answering service for cleaning companies: answers while your team is cleaning, takes home size and pets for the quote, and books walkthroughs.`,
    h1: 'AI answering for cleaning companies that are busy cleaning',
    lede: `Your phone rings while you're mid-clean with gloves on. The assistant answers in your business name, gets the details you need to quote, and books the walkthrough or first clean, so the caller doesn't move on to the next maid service on the list.`,
    why: `<p>An AI answering service picks up the calls your cleaning company can't get to, asks the questions you need to quote (bedrooms, bathrooms, square footage, pets, how often), and books a walkthrough or a first clean in the slots you allow. It costs {{PRICE:ai}}, set up and tuned by us.</p>
<p>Most cleaning calls come in during the day, which is exactly when you and your cleaners are inside someone's home. Someone shopping for a recurring clean or a move-out clean usually calls two or three companies. The one that answers and gets back to them with a price tends to get the job. The assistant takes several calls at once and picks up when you're already on another line.</p>
<h3>The calls you get, and what it does with each</h3>
<table>
<thead><tr><th>Who's calling</th><th>What the assistant does</th></tr></thead>
<tbody>
<tr><td>New client wanting a recurring clean</td><td>Asks home size, bedrooms and bathrooms, pets, weekly or biweekly, preferred day, then books a walkthrough or sends you the details to quote</td></tr>
<tr><td>Move-out or move-in clean</td><td>Gets the move date, whether the home will be empty, the address and size, and flags it as time-sensitive</td></tr>
<tr><td>Rental or Airbnb host</td><td>Asks how many units, turnover days and checkout times, then takes a message for you</td></tr>
<tr><td>Existing client rescheduling or skipping</td><td>Takes the new day they want and texts you, so you can confirm against your cleaners' routes</td></tr>
<tr><td>"Do you bring supplies?" "Are you insured?"</td><td>Answers from the facts you give us, word for word</td></tr>
<tr><td>Complaint about a clean</td><td>Takes the details politely and flags it for your callback the same day</td></tr>
</tbody>
</table>
<p>It won't quote a price you haven't approved. If you have set starting prices by home size, it can share them. Otherwise it collects the details and you send the quote.</p>
<p>Some callers, often older clients, would rather not talk to an AI at all. For them, a texting AI is the better fit: <a href="/services/missed-call-text-back">missed-call text-back</a> texts them, holds the conversation and tries to book or keeps them warm until you call back. See <a href="/marketing/cleaning-services/missed-call-text-back">text-back for cleaning companies</a>. Comparing options? Our <a href="/guides/best-ai-answering-service-for-cleaning-businesses">guide to AI answering for cleaning businesses</a> covers what to look for. To hear it yourself, call the demo line at {{DEMO}} and ask it something a client would.</p>`,
    tactics: [
      ['Quote details in one call', `Bedrooms, bathrooms, rough square footage, pets and shedding, how often, and anything extra like inside the fridge or oven. You can price the job without calling back to ask.`],
      ['Walkthroughs booked into open time', `If you like to see a home before the first clean, it books the walkthrough in the windows you set, with the address and notes in the summary.`],
      ['Reschedules handled without phone tag', `Regular clients who need to move or skip a clean leave the new day they want. You get a text and confirm it against your routes.`],
      ['No codes taken over the phone', `Tell us what it should never ask for, like alarm codes or where the key is hidden, and your team gets those from the client directly.`],
      ['Notes where you work', `Every call has a transcript and summary in the app on your phone. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other software connects through Zapier or Make.`],
    ],
    faq: [
      ['How much does an AI answering service cost for a cleaning company?', `Ours costs {{PRICE:ai}}, and we set it up, write the script with you and tune it from real calls. For a wider look at the options, read our guide to <a href="/guides/cleaning-business-answering-service-cost">cleaning business answering service cost</a>.`],
      ['Can it give callers a price for a house clean?', `Only the prices you give it. Many cleaning companies share a starting price for a standard home and quote the rest after a walkthrough. The assistant follows whichever way you work.`],
      ['Will it ask about pets?', `Yes. Pets change how long a clean takes and which cleaner you send, so it asks what animals are in the home and notes anything your team should know.`],
      ['What if a client calls to cancel tomorrow\'s clean?', `It takes the cancellation or new day they want and texts you right away, so you can fill the slot or move a cleaner.`],
      ['I don\'t use cleaning software. Does that matter?', `No. Calls, summaries and bookings show up in the app on your phone. If you'd like a client list in our CRM, we import it for you.`],
    ],
  },

  // ------------------------------------------------------------------ DECK BUILDERS
  {
    trade: 'deck-builders', service: 'ai-answering-service',
    title: 'AI Answering Service for Deck Builders',
    description: `An AI answering service for deck builders: answers while you're on a build, takes deck size, material and permit details, and books estimate visits.`,
    h1: 'AI answering for deck builders, so spring calls don\'t hit voicemail',
    lede: `When you're setting posts or framing a joist, you can't pick up. The assistant answers in your business name, asks the questions you'd ask about the deck, and books the estimate visit.`,
    why: `<p>An AI answering service answers the calls you miss on a build, asks what you need to know before an estimate (size, height, wood or composite, permits, tear-out of an old deck), and books the site visit in the slots you allow. It costs {{PRICE:ai}}, set up and tuned by us.</p>
<p>Deck calls bunch up. Homeowners plan over the winter and start calling as the weather turns, right when your crews are busiest. A homeowner pricing a new deck usually calls a few builders, and the ones that reach voicemail often don't get called back. The assistant takes several calls at once and answers when you're already on another line with a customer.</p>
<h3>The calls you get, and what it does with each</h3>
<table>
<thead><tr><th>Who's calling</th><th>What the assistant does</th></tr></thead>
<tbody>
<tr><td>New deck or full replacement</td><td>Asks rough size, ground level or second story, wood or composite, any existing deck to tear out, address and timeline, then books the estimate</td></tr>
<tr><td>Covered deck, pergola or railing add-on</td><td>Notes what they want added and to which deck, and books a visit or sends you the details</td></tr>
<tr><td>Repair: soft boards, loose railing, rot</td><td>Gets what's wrong and photos by text if they have them, and flags loose railings or stairs as a safety call for you</td></tr>
<tr><td>"Do you pull the permit?" "Do I need HOA approval?"</td><td>Answers from what you tell us you do, and notes the HOA for your estimate</td></tr>
<tr><td>Customer moving a scheduled estimate</td><td>Takes the new time they want and texts you to confirm</td></tr>
<tr><td>Current customer asking about their build</td><td>Takes the question and flags it for your callback</td></tr>
</tbody>
</table>
<p>It won't price a deck or tell someone whether their town needs a permit. It gathers the facts so you walk onto the site already knowing the job.</p>
<p>Not every homeowner wants to talk to an AI. For callers like that, a texting AI fits better: <a href="/services/missed-call-text-back">missed-call text-back</a> holds a text conversation, asks for photos of the yard or old deck, and tries to book or holds them until you call back. Here's how it works for <a href="/marketing/deck-builders/missed-call-text-back">deck builders who prefer text</a>. Our <a href="/guides/best-ai-answering-service-for-deck-builders">guide to AI answering for deck builders</a> compares the options. To hear it, call the demo line at {{DEMO}} and ask about a composite deck.</p>`,
    tactics: [
      ['The estimate questions you always ask', `Approximate size or footprint, height off the ground, attached to the house or freestanding, wood or composite, stairs, railings, and whether an old deck has to come off first.`],
      ['Permits and HOA noted up front', `It asks if the home is in an HOA and tells callers whether you handle permits, using only what you give us. You walk in knowing what paperwork the job needs.`],
      ['Estimate visits booked in your windows', `Site visits go into the days and times you set aside, with the address, deck details and best callback number in the summary.`],
      ['Reschedules that don\'t cost you a morning', `When a homeowner moves an estimate or asks to push a build because of weather, you get a text with the new time they want.`],
      ['Summaries in the tools you use', `Transcripts and summaries land in the app on your phone. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other software connects through Zapier or Make.`],
    ],
    faq: [
      ['How much does an AI answering service cost for a deck builder?', `Ours costs {{PRICE:ai}}. That includes setup, writing the script with you and tuning it as real calls come in.`],
      ['Can it quote a price for a new deck?', `No. Deck pricing depends on size, height, material and site, so it books the estimate instead. If you share a rough per-square-foot range on your website and want it said on calls, it can say that too.`],
      ['Will it tell homeowners if they need a permit?', `No. Permit rules depend on the town. It can say whether you take care of permits, and it notes the address so you can check.`],
      ['What happens with calls in the off-season?', `Winter is when many homeowners start planning. The assistant answers those early calls and books consults, so your spring schedule starts filling before the season.`],
      ['What if a caller wants to talk to me, not an AI?', `It takes a message marked for a quick callback, or forwards the call if you'd rather. For callers who prefer text, missed-call text-back is the other option.`],
    ],
  },

  // ------------------------------------------------------------------ CONCRETE
  {
    trade: 'concrete-contractors', service: 'ai-answering-service',
    title: 'AI Answering Service for Concrete Contractors',
    description: `An AI answering service for concrete contractors: answers during pours, takes driveway and patio size and tear-out details, and books estimate visits.`,
    h1: 'AI answering for concrete contractors who can\'t stop a pour',
    lede: `Once the truck is there, nobody on your crew is taking a call. The assistant answers in your business name, gets the size and tear-out details, and books the estimate, so the homeowner doesn't call the next contractor.`,
    why: `<p>An AI answering service answers the calls your crew can't take during a pour or finishing, asks what you need to estimate the job (driveway or patio size, tear-out, finish, access for the truck), and books the site visit in the slots you allow. It costs {{PRICE:ai}}, set up and tuned by us.</p>
<p>Concrete work runs on timing. When the mixer arrives and the slab is being placed and finished, the phone waits. A homeowner pricing a new driveway usually gets several bids, and a missed call can mean you're not one of them. The assistant takes several calls at once and answers when you're already on the phone with a supplier or another customer.</p>
<h3>The calls you get, and what it does with each</h3>
<table>
<thead><tr><th>Who's calling</th><th>What the assistant does</th></tr></thead>
<tbody>
<tr><td>New driveway or driveway replacement</td><td>Asks rough length and width or number of cars, what's there now (old concrete, asphalt, gravel), tear-out, address and timeline, then books the estimate</td></tr>
<tr><td>Patio, walkway or steps</td><td>Gets approximate size, plain, stamped or colored, and whether there's old concrete or pavers to remove</td></tr>
<tr><td>Cracks, sunken slabs, repair</td><td>Asks where and how big, and requests photos by text so you can tell repair from replacement</td></tr>
<tr><td>Builder or GC with a job</td><td>Takes the project, address and deadline and flags it for your callback</td></tr>
<tr><td>Customer asking if a pour is still on</td><td>Answers from what you've told it about weather calls, or takes the question and texts you right away</td></tr>
<tr><td>Customer moving an estimate</td><td>Takes the new time they want and texts you to confirm</td></tr>
</tbody>
</table>
<p>It won't price a slab or judge a crack over the phone. It collects the facts so your estimate visit starts with the measurements and the tear-out question already answered.</p>
<p>Some homeowners won't talk to an AI. For them, a texting AI works better: <a href="/services/missed-call-text-back">missed-call text-back</a> texts them, asks for photos of the driveway or cracks, and tries to book or keeps them until you call back. See how it works for <a href="/marketing/concrete-contractors/missed-call-text-back">concrete contractors who'd rather text</a>. Our <a href="/guides/best-ai-answering-service-for-concrete-contractors">guide to AI answering for concrete contractors</a> walks through the choices. To hear it, call the demo line at {{DEMO}} and ask about a new driveway.</p>`,
    tactics: [
      ['Size and tear-out on every call', `Rough dimensions or number of car spaces, what has to come out first, and whether a truck can reach the spot or it needs a pump or wheelbarrows. That is most of what you need to know before you go out.`],
      ['Finish and extras noted', `Broom finish, stamped or colored, steps, a sidewalk tie-in or a retaining wall. It writes down what the homeowner pictures so your estimate matches.`],
      ['Estimate visits in your windows', `Site visits are booked into the times you set aside, with the address, measurements and photos in the summary.`],
      ['Weather reschedules without the phone tag', `When rain or cold moves a pour, customers call to ask. The assistant passes on what you've told it, takes new times, and texts you anything it can't answer.`],
      ['Notes where your office works', `Transcripts and summaries are in the app on your phone. Jobber is an official integration, Housecall Pro works on its plan that allows integrations, and other tools like QuickBooks connect through Zapier or Make.`],
    ],
    faq: [
      ['How much does an AI answering service cost for a concrete contractor?', `Ours costs {{PRICE:ai}}. That covers setup, the script we write with you and tuning it from your real calls.`],
      ['Can it give a price for a driveway or patio?', `No. Concrete pricing depends on size, tear-out, base work, finish and access, so it books the estimate. If you want it to share a set minimum or a rough range, it can say exactly what you approve.`],
      ['Will it handle calls from builders and GCs?', `Yes. It takes the project details and deadline and flags those calls so you can call back quickly, since builder work often moves fast.`],
      ['What if a customer calls during a pour and wants me now?', `It takes the message and marks it urgent, or forwards the call to whoever you choose. You decide which calls are worth interrupting a pour for.`],
      ['I don\'t use job software. Can I still use it?', `Yes. Everything shows up in the app on your phone. If you want past customers in our CRM for follow-ups, we import your list.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
