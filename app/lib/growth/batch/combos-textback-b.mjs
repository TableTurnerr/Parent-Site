// Trade + service pages: /marketing/<trade>/missed-call-text-back for pressure washing, holiday lighting and painting
// (added 2026-12-01). Same shape and rules as combos2.mjs. The text-back is a conversational texting AI (owner fact,
// 2026-11-30): it texts within seconds, holds a conversation, tries to book a time or keeps the customer warm until the
// owner calls back. Prices only through {{PRICE:...}} tokens. No competitor prices, no invented stats or clients.
export const combos = [
  // ------------------------------------------------------------------ PRESSURE WASHING
  {
    trade: 'pressure-washing', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Pressure Washing',
    description: `Missed-call text-back for pressure washing companies: a texting AI replies in seconds while your surface cleaner runs, gets photos and books the wash.`,
    h1: 'Missed-call text-back for pressure washers who can\'t hear the phone over the machine',
    lede: `With a surface cleaner roaring and wet gloves on, you won't hear the phone, let alone answer it. Our texting AI replies to every missed caller within seconds, asks for photos of the job and tries to get the wash on your calendar.`,
    why: `<p>Missed-call text-back for a pressure washing company is a texting AI that replies to every call you miss within seconds, holds a real back-and-forth with the homeowner, asks for photos of the driveway, siding or roof, and tries to book a time. If it can't book, it keeps the customer warm until you call back. It costs {{PRICE:textback}}.</p><p>Pressure washing is loud, wet work. You miss calls while a surface cleaner runs across a driveway, while you're on a ladder soft washing a second story, or while you're mixing chemicals with gloves on. Spring and early summer bring the most calls, and homeowners who reach voicemail usually just call the next washer on the map.</p><p>Text also suits this trade. A customer can send three photos of a green north wall or a stained driveway faster than they can describe it, and you can rough out a quote between jobs. Some customers, often older homeowners, would rather not talk to an AI on the phone at all, and a text feels normal to them. For callers who do want a voice, there's our <a href="/marketing/pressure-washing/ai-answering-service">AI answering service for pressure washing</a>.</p><h3>Example opening texts</h3><ul><li>"Hi, this is [your company]. Sorry we missed you, we're out on a job. What can we wash for you: house, driveway, deck or roof?"</li><li>"Thanks for calling! If you text us a couple of photos of the area, we can get you a price faster."</li><li>"Sorry we couldn't pick up. Is this for a house wash or concrete cleaning? We have openings this week."</li></ul><h3>How it works</h3><ol><li>A customer calls and you can't answer.</li><li>Within seconds they get a text from your business number.</li><li>The AI asks what needs washing, the address and for photos.</li><li>It offers times you've opened, or tells them you'll call back shortly.</li><li>You get the whole conversation, with photos, in one inbox on your phone.</li></ol><p>We write the messages with you, handle the 10DLC registration US carriers require for business texting, and keep it running. One limit: a text can't reach a landline, so those callers still need a call back. More wording ideas are in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['Photos before you quote', `The AI asks for photos of the siding, driveway, fence or roof, so you can tell a quick rinse from a heavy soft wash before you drive out.`],
      ['Soft wash or pressure wash, sorted', `It asks what surface it is and what they're seeing (green growth, black streaks on the roof, oil stains), so you know which setup to bring.`],
      ['Booking or a warm hand-off', `It offers the slots you open. If the job needs you, it tells the customer when to expect your call, so they don't keep shopping.`],
      ['Replies in one inbox', `Every text thread lands in the app on your phone and in the CRM, ready to answer between houses.`],
      ['Repeat customers next season', `Once the number is in your CRM, you can remind last year's customers when spring comes around. See <a href="/marketing/pressure-washing">pressure washing marketing</a>.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a pressure washing company?', `Ours costs {{PRICE:textback}}. We set it up, write the messages and handle texting registration for you.`],
      ['Is this a canned auto-reply or a real conversation?', `A real conversation. The texting AI answers questions you've approved, asks for photos and details, and tries to book a time. If it can't, it lets the customer know you'll call back.`],
      ['Will it give prices?', `Only what you tell it to say, like a minimum charge or a starting price for a driveway. Anything that needs a look gets photos and a callback or an estimate visit.`],
      ['Does it work with my current number?', `Yes. It uses your existing business number. We register it for business texting (10DLC), which US carriers require.`],
      ['What about callers on a landline?', `Texts can't reach landlines. Those missed calls still show in your call log so you can call them back.`],
    ],
  },

  // ------------------------------------------------------------------ HOLIDAY LIGHTING
  {
    trade: 'holiday-lighting', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Holiday Lighting',
    description: `Missed-call text-back for holiday light installers: a texting AI replies in seconds while you're on a roofline, gets house photos and books installs.`,
    h1: 'Missed-call text-back for holiday light installers working on rooflines',
    lede: `Install season is short, and most of it is spent on ladders and rooftops. Our texting AI answers every missed call within seconds, collects photos of the house and tries to lock in an install date before the customer calls someone else.`,
    why: `<p>Missed-call text-back for a holiday lighting business is a texting AI that replies to every call you miss within seconds, holds a real conversation with the homeowner, asks for a photo of the front of the house and tries to book an install date. If it can't, it keeps them warm until you call back. It costs {{PRICE:textback}}.</p><p>Holiday lighting has a short, packed season. From fall into December your crews are clipping lights to gutters and ridgelines, and nobody on a roof can answer a phone. Calls also bunch up after the first cold snap and right before Thanksgiving, when everyone decides at once. A homeowner who gets voicemail in that rush usually tries the next installer, and your open install slots disappear to someone else.</p><p>A photo of the house tells you more than a call does: the rooflines, the trees, the bushes and how tall the house is. Many of your customers are older homeowners who hire out precisely so they don't climb a ladder, and plenty of them prefer a simple text to talking with an AI on the phone. If your customers are fine with voice, compare our <a href="/marketing/holiday-lighting/ai-answering-service">AI answering service for holiday lighting</a>.</p><h3>Example opening texts</h3><ul><li>"Hi, this is [your company]. Sorry we missed you, we're up on a roof. Are you looking for a Christmas light install this year?"</li><li>"Thanks for calling! Text us a photo of the front of your house and we'll get you a quote."</li><li>"Sorry we couldn't answer. Is this about an install, a repair to your lights or takedown in January?"</li></ul><h3>How it works</h3><ol><li>A homeowner calls while your crew is on a roof.</li><li>Within seconds they get a text from your business number.</li><li>The AI asks what they want lit, the address and for a photo of the house.</li><li>It offers install dates you've opened, or says when you'll call back.</li><li>The thread, photos included, lands in one inbox on your phone.</li></ol><p>We write the texts with you, handle the 10DLC registration US carriers require, and change the messages as the season moves from installs to repairs to takedowns. Texts can't reach landlines, so those callers still need a call. For wording ideas, see our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['A message for each part of the season', `Early fall: "booking installs now." Late November: "a few install dates left." January: "ready to schedule your takedown?" We swap them for you.`],
      ['House photos for faster quotes', `The AI asks for a photo of the front of the house, so you can measure rooflines and plan the design before you visit.`],
      ['Honest about a full calendar', `When install dates are gone, it says so and offers a waitlist or next year's early booking, instead of leaving the customer hanging.`],
      ['Repairs and takedowns too', `"A strand went out" and "when do you take them down?" calls get sorted and sent to you, so they don't sit behind new installs.`],
      ['Last year\'s customers, found', `Every texter ends up in your CRM, so next fall you can invite them back. More on that in <a href="/marketing/holiday-lighting">holiday lighting marketing</a>.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a holiday lighting company?', `Ours costs {{PRICE:textback}}, set up for you, with messages written for your season.`],
      ['Can it book install dates?', `Yes, into the slots you open. If a design needs a site visit or your sign-off, it tells the customer when you'll call back.`],
      ['Will it tell customers if you supply the lights?', `It answers the questions you approve, such as whether you supply the lights, whether you store them after takedown, or whether you offer permanent lighting. It won't make anything up.`],
      ['Do I need a new phone number?', `No. It runs on your existing business number, which we register for business texting (10DLC).`],
      ['Does it work in the off-season?', `Yes. Calls in spring and summer get a text too, which is a good time to book early for next season.`],
    ],
  },

  // ------------------------------------------------------------------ PAINTING
  {
    trade: 'painting', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Painting Contractors',
    description: `Missed-call text-back for painters: a texting AI replies in seconds while you're on a ladder or spraying, gets photos of the rooms and books the estimate.`,
    h1: 'Missed-call text-back for painters on a ladder or behind a sprayer',
    lede: `You can't answer with a brush in one hand or a sprayer running. Our texting AI replies to every missed call within seconds, asks what needs painting and for photos, and tries to book the estimate before the homeowner calls the next painter.`,
    why: `<p>Missed-call text-back for a painting contractor is a texting AI that replies to every call you miss within seconds, holds a real conversation, asks for photos of the rooms or the outside of the house, and tries to book an estimate. If it can't, it keeps the homeowner warm until you call back. It costs {{PRICE:textback}}.</p><p>Painters miss calls all day: on an extension ladder cutting in a gable, mid-pass with an airless sprayer, rolling a ceiling, or walking a homeowner through colors at an estimate. Homeowners shopping for a painter often call two or three companies and give the estimate to whoever gets back first. If you return the call at five, someone else may already have the appointment.</p><p>Painting is easy to start quoting by text. A few photos show peeling trim, water stains, the size of the room or how many cabinet doors there are, and you can tell a quick interior refresh from a full exterior with heavy prep. Some customers, often older homeowners, would rather text than talk to an AI on the phone, and a text from your number feels like a person. If your customers are happy on the phone, see our <a href="/marketing/painting/ai-answering-service">AI answering service for painters</a>.</p><h3>Example opening texts</h3><ul><li>"Hi, this is [your company]. Sorry we missed you, we're on a job. Is this for interior, exterior or cabinets?"</li><li>"Thanks for calling! If you text a few photos of the rooms or the house, we can give you a rough idea before the estimate."</li><li>"Sorry we couldn't pick up. When would be a good time for us to come take a look?"</li></ul><h3>How it works</h3><ol><li>A homeowner calls while you're on a ladder or spraying.</li><li>Within seconds they get a text from your business number.</li><li>The AI asks what needs painting, the address, timing and for photos.</li><li>It offers estimate times you've opened, or says when you'll call back.</li><li>The thread and photos land in one inbox on your phone.</li></ol><p>We write the messages with you, handle the 10DLC registration US carriers require for business texting, and keep it running. Texts can't reach landlines, so those callers still need a call back. More wording ideas are in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['The questions you ask at the door', `Interior or exterior, which rooms, ceilings and trim included, any peeling or water damage, and when they want it done. You walk into the estimate prepared.`],
      ['Photos that size the job', `Room photos, siding close-ups and cabinet counts help you plan the estimate and spot the jobs worth driving to first.`],
      ['Estimates on your calendar', `It books estimate visits in the times you choose, so they fit around the jobs you're already painting.`],
      ['Quotes that don\'t go quiet', `Once the lead is in your CRM, estimate follow-ups can run on their own. See <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.`],
      ['Replies in one inbox', `Every thread is in the app on your phone and in the CRM, so you or your office can answer between coats.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a painting contractor?', `Ours costs {{PRICE:textback}}. We set it up, write the texts in your voice and handle carrier registration.`],
      ['Will the AI quote a paint job?', `No firm prices unless you give it a set number to share, like a minimum job size. Painting prices depend on prep and surfaces, so it collects photos and books the estimate.`],
      ['Does it help with leads from lead sites?', `It answers calls to your own number. When a lead site sends a homeowner who calls you, a fast text helps you reply first. More in <a href="/guides/house-painting-leads">house painting leads</a>.`],
      ['Do I keep my business number?', `Yes. It runs on your existing number, registered for business texting (10DLC).`],
      ['Text-back or AI answering: which do painters need?', `If most callers are fine texting, start with text-back. If you get many callers who want to talk, add voice answering. Compare them in <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist</a>.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
