// Trade + service pages: /marketing/<trade>/missed-call-text-back for cleaning services, deck builders and
// concrete contractors (added 2026-12-01). Same shape and rules as combos2.mjs. No prices typed by hand: {{PRICE:textback}}
// is filled in from app/lib/pricing.ts. Texting AI facts are owner-confirmed (OWNER-FACTS.md, 2026-11-30).
export const combos = [
  // ------------------------------------------------------------------ CLEANING SERVICES
  {
    trade: 'cleaning-services', service: 'missed-call-text-back',
    title: `Missed-Call Text-Back for Cleaning Companies`,
    description: `Missed-call text-back for cleaning companies: callers you miss mid-clean get a text in seconds, and a texting AI gets home size, schedule and a walkthrough.`,
    h1: `Missed-call text-back for cleaning companies whose hands are busy all day`,
    lede: `You're scrubbing a shower with gloves on when the phone buzzes in your apron. That caller wanted a biweekly clean and has two other names open in Google. A text in seconds keeps them talking to you.`,
    why: `<p>Missed-call text-back sends a text to every caller you miss, within seconds, from your business number. For a cleaning company, it is a texting AI that holds a real conversation: it asks about the home, how often they want cleaning and when, then tries to book a walkthrough or a first clean, or keeps the customer warm until you call back. It costs {{PRICE:textback}}.</p>
<p>Most small cleaning companies have the owner cleaning too. Gloves on, vacuum running, phone in the car or across the house. Between houses you're driving. Callers for a move-out clean often have a deadline, and a host with an Airbnb turnover needs an answer today, so they don't wait for a callback.</p>
<p>Some callers would rather not talk to an AI at all, and many recurring clients are older homeowners who feel that way. A friendly text feels normal to them, and they can answer at their own pace. If your callers are fine talking to an AI, an <a href="/marketing/cleaning-services/ai-answering-service">AI answering service for cleaning companies</a> can pick up the call itself.</p>
<p>Example opening texts we might write for you:</p>
<ul>
<li>"Hi, this is [your name] from [your business]. Sorry I missed you, I'm with a client. Are you looking for a regular clean, a deep clean or a move-out clean?"</li>
<li>"Thanks for calling! I'm on a job right now. How many bedrooms and bathrooms is the home, and any pets?"</li>
<li>"Sorry we missed your call. If it's a rental turnover, reply with the address and checkout time and we'll check the schedule."</li>
</ul>
<h3>How it works</h3>
<ol>
<li>A customer calls while you're mid-clean and you can't pick up.</li>
<li>Within seconds they get a text from your business number, in your name.</li>
<li>The texting AI replies to what they say and asks what you'd ask: type of clean, bedrooms and bathrooms, pets, how often, and the address.</li>
<li>It offers a walkthrough or first-clean time from the slots you allow, or tells them when you'll call back.</li>
<li>You see the whole thread in one inbox on your phone and take it from there.</li>
</ol>
<p>It works on your existing number. Texts can't reach landlines, so callers on a home landline still need a callback. More message ideas are in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      [`Questions that size the job`, `Bedrooms, bathrooms, rough square footage, pets and how often. By the time you call back, you know if it's a two-hour biweekly or a full-day move-out.`],
      [`Recurring vs one-time, sorted`, `A deep or move-out clean caller gets asked about the date. A weekly or biweekly caller gets asked which day works best, so the conversation fits the job.`],
      [`Replies in one inbox`, `Every thread lands in the app on your phone and in the CRM, which connects to Jobber officially, to Housecall Pro on its plan that allows integrations, and to other tools through Zapier or Make.`],
      [`Your regulars left out`, `Your cleaners, suppliers and family can be excluded, so only new and returning customers get the automatic text.`],
      [`Registered for business texting`, `US carriers require business texting to be registered (10DLC). We handle the registration so your texts get delivered.`],
    ],
    faq: [
      [`How much does missed-call text-back cost for a cleaning company?`, `Ours costs {{PRICE:textback}}, set up and run for you: we write the messages, handle 10DLC registration and connect it to your number. See our <a href="/guides/missed-call-text-back-cost">missed-call text-back cost guide</a> for what to compare.`],
      [`Will my clients know they're texting an AI?`, `The texts are friendly and written in your voice. We can have it say it's an assistant, and any client who asks for you gets a callback. Many people who hang up on a voice bot are happy to reply to a text.`],
      [`Can it quote a price for a clean?`, `Only if you want it to. If you have set starting prices, it can share them. Otherwise it collects the home details and books a walkthrough or tells the client you'll send a quote.`],
      [`What happens with callers on a landline?`, `They won't get the text, because landlines can't receive SMS. You'll still see the missed call, so you can call them back.`],
      [`Do I need a new phone number?`, `No. It works with your existing business number, and texts go out under your business name.`],
    ],
  },

  // ------------------------------------------------------------------ DECK BUILDERS
  {
    trade: 'deck-builders', service: 'missed-call-text-back',
    title: `Missed-Call Text-Back for Deck Builders`,
    description: `Missed-call text-back for deck builders: callers you miss on the saw get a text in seconds, and a texting AI gets deck size and material and books a quote.`,
    h1: `Missed-call text-back for deck builders who can't answer from the saw`,
    lede: `You're cutting joists with ear protection on, and the phone in the truck rings out. That homeowner has been planning a composite deck all winter and is calling three builders today. A text in seconds puts you first.`,
    why: `<p>Missed-call text-back sends a text to every caller you miss, within seconds, from your business number. For a deck builder, it is a texting AI that holds a real conversation: it asks whether they want a new deck, a replacement or a repair, gets the rough size and material, and tries to book a site visit, or keeps the homeowner warm until you call back. It costs {{PRICE:textback}}.</p>
<p>Deck crews are loud and busy. Circular saw, nail gun, ear protection, the owner on a ladder setting a beam. Calls pile up in spring, when homeowners who planned all winter want a date before summer, and that's exactly when your crew is building. Most deck callers are shopping several builders, and the first one to reply usually gets the site visit.</p>
<p>Some callers don't want to talk to an AI, and many deck buyers are older homeowners who feel that way. A text lets them answer when it suits them, and send photos of the yard or the old deck. If your callers are fine talking to an AI, an <a href="/marketing/deck-builders/ai-answering-service">AI answering service for deck builders</a> can take the call itself.</p>
<p>Example opening texts we might write for you:</p>
<ul>
<li>"Hi, this is [your name] with [your business]. Sorry I missed you, I'm on a build. Are you thinking about a new deck, a replacement or a repair?"</li>
<li>"Thanks for calling! Can't talk right now. Do you have a material in mind, wood or composite? A photo of the space helps a lot."</li>
<li>"Sorry we missed you. Reply with your address and roughly how big a deck you want, and we'll find a time to come measure."</li>
</ul>
<h3>How it works</h3>
<ol>
<li>A homeowner calls while you're cutting or fastening and you can't pick up.</li>
<li>Within seconds they get a text from your business number, in your name.</li>
<li>The texting AI asks what you'd ask: new, replacement or repair, ground level or second story, rough size, material, railings or stairs, and the address.</li>
<li>It offers a site-visit time from the slots you allow, or tells them when you'll call back.</li>
<li>You read the whole thread, photos included, in one inbox and call back already knowing the job.</li>
</ol>
<p>It works on your existing number. Texts can't reach landlines, so those callers need a callback. For more message ideas, see our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      [`Photos before the site visit`, `The text asks for a photo of the yard, the back door or the old deck. You can spot a second-story build, a slope or rotted framing before you drive out.`],
      [`Repairs and builds sorted`, `A soft board or loose railing is a different call from a new composite deck with a pergola. The AI asks enough to tell them apart, so you can prioritize.`],
      [`Spring rush covered`, `When every crew is building and the planners all call in the same few weeks, each missed caller still gets a reply and a time, not voicemail.`],
      [`Replies in one inbox`, `Threads land in the app on your phone and in the CRM, so quotes don't get lost in your personal texts. It connects to Jobber, Housecall Pro on its plan that allows integrations, or other tools through Zapier or Make.`],
      [`Registered for business texting`, `US carriers require business texting to be registered (10DLC). We take care of it so your texts get delivered.`],
    ],
    faq: [
      [`How much does missed-call text-back cost for a deck builder?`, `Ours costs {{PRICE:textback}}, set up and run for you. We write the texts in your voice, register your number for business texting and connect it to your CRM. Our <a href="/guides/missed-call-text-back-cost">cost guide</a> covers what to compare.`],
      [`Can it quote a deck price by text?`, `No. Deck pricing depends on size, height, material and site, so it collects those details and books the measure. If you share a rough per-square-foot range with every caller, it can pass that on.`],
      [`What about older homeowners who don't like AI?`, `That's who the text option is for. Many people who won't talk to a voice assistant are happy to reply to a text, at their own pace, with a photo of the yard.`],
      [`Does it work for callers on a landline?`, `No. Landlines can't receive texts, so those callers won't get one. You'll still see the missed call and can call them back.`],
      [`Is text-back enough on its own, or do I need AI answering too?`, `For many deck builders, text-back is enough, because deck calls are rarely urgent. Read <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist</a> to compare.`],
    ],
  },

  // ------------------------------------------------------------------ CONCRETE CONTRACTORS
  {
    trade: 'concrete-contractors', service: 'missed-call-text-back',
    title: `Missed-Call Text-Back for Concrete Contractors`,
    description: `Missed-call text-back for concrete contractors: callers you miss mid-pour get a text in seconds, and a texting AI gets the job details and books an estimate.`,
    h1: `Missed-call text-back for concrete contractors who can't stop mid-pour`,
    lede: `Once the truck starts pouring, nobody on your crew is picking up a phone. The homeowner who called about a new driveway calls the next contractor. A text in seconds keeps that job talking to you.`,
    why: `<p>Missed-call text-back sends a text to every caller you miss, within seconds, from your business number. For a concrete contractor, it is a texting AI that holds a real conversation: it asks about the project, the size and whether old concrete comes out, then tries to book an estimate, or keeps the homeowner warm until you call back. It costs {{PRICE:textback}}.</p>
<p>Concrete doesn't wait. During a pour and the finishing after it, everyone is screeding, floating and edging before it sets, and stopping to answer a call is not an option. Add the noise of the truck and the saw, and the busy season when you're pouring most days, and a lot of calls go unanswered. Homeowners pricing a driveway or patio usually call several contractors, and the first one who replies tends to get the estimate.</p>
<p>Some callers don't want to talk to an AI, and many homeowners replacing a driveway or front steps are older and feel that way. A text is easy for them to answer, and they can send a photo of the cracked slab. If your callers are fine talking to an AI, an <a href="/marketing/concrete-contractors/ai-answering-service">AI answering service for concrete contractors</a> can take the call itself.</p>
<p>Example opening texts we might write for you:</p>
<ul>
<li>"Hi, this is [your name] with [your business]. Sorry I missed you, we're in the middle of a pour. What project are you planning?"</li>
<li>"Thanks for calling! Can't talk right now. Is it a new driveway, a patio, or a repair? A photo of the area helps."</li>
<li>"Sorry we missed you. Reply with your address and roughly how big the area is, and we'll set up a time to look at it."</li>
</ul>
<h3>How it works</h3>
<ol>
<li>A homeowner calls while your crew is mid-pour and nobody can stop.</li>
<li>Within seconds they get a text from your business number, in your name.</li>
<li>The texting AI asks what you'd ask: driveway, patio, steps, walkway or repair, rough size, tear-out of old concrete, plain or stamped, and the address.</li>
<li>It offers an estimate time from the slots you allow, or tells them when you'll call back.</li>
<li>You read the whole thread in one inbox after the pour and call back knowing the job.</li>
</ol>
<p>It works on your existing number. Texts can't reach landlines, so those callers need a callback. More message ideas are in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      [`Tear-out and access questions`, `The AI asks whether old concrete comes out and whether a truck can get close, two things that change the price and the crew you send.`],
      [`Photos of the slab`, `Cracked driveway, sunken steps, heaved walkway: a photo by text shows you whether it's a repair or a full replacement before you drive out.`],
      [`Homeowner work, not just builders`, `Builder and GC calls usually come from people who know you. Homeowner calls are the ones that leave when nobody answers, and text-back keeps them. More in our <a href="/marketing/concrete-contractors">concrete contractor marketing plan</a>.`],
      [`Replies in one inbox`, `Threads land in the app on your phone and in the CRM, connected to Jobber, Housecall Pro on its plan that allows integrations, or other tools through Zapier or Make.`],
      [`Registered for business texting`, `US carriers require business texting to be registered (10DLC). We handle it so your texts get delivered.`],
    ],
    faq: [
      [`How much does missed-call text-back cost for a concrete contractor?`, `Ours costs {{PRICE:textback}}, set up and run for you: messages written in your voice, 10DLC registration and the connection to your number and CRM. See the <a href="/guides/missed-call-text-back-cost">missed-call text-back cost guide</a> for what to compare.`],
      [`Can it give a price for a driveway or patio?`, `No. Concrete pricing depends on size, tear-out, base, access and finish, so it collects those details and books the estimate. You give the price.`],
      [`Will it text my supplier or the ready-mix dispatcher?`, `Not if we set rules. We leave out the numbers you choose, so only customers get the automatic text.`],
      [`What about callers on a landline?`, `They won't get the text, because landlines can't receive SMS. You'll still see the missed call and can call back after the pour.`],
      [`Should I use text-back or AI answering?`, `It depends on your callers. If many don't want to talk to an AI, text-back fits. If they're used to it, AI answering picks up the call itself. Our <a href="/guides/missed-call-text-back-vs-ai-receptionist">comparison guide</a> covers both.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
