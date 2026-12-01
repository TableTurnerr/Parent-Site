// AI answering guides (added 2026-11-30, owner request): "how to test an AI answering service free" plus one
// "best AI answering service for <trade>" buyer's guide per trade we have AI answering pages for. Each page pushes the
// live demo line (the lead magnet: {{DEMO}}) and gives a trade-specific test-call script, so the pages are useful even
// to someone who never buys from us. These target "best / free test / AI answering service for my <trade> company"
// searches; the price comparisons live in the existing <trade>-answering-service-cost guides, linked from each page.
// Owner facts used (OWNER-FACTS.md): the AI takes several calls at once and picks up when the owner is on another call;
// two ways to answer (talking voice AI, or a texting AI via missed-call text-back) chosen by business and customers,
// with the text option for people who don't want to talk to an AI (often older customers). Integrations: Jobber
// official; Housecall Pro on its plan that allows integrations; others through Zapier or Make. No competitor prices
// or feature claims here. TableTurnerr prices only via {{PRICE:<key>}}.
const DATE = "2026-11-30";
const PILLAR = "how-to-test-an-ai-answering-service-free";

const CHOICE = (t) => `
<h2>A talking AI or a texting AI?</h2>
<p>There are two ways to have AI catch your calls, and the right one depends on your business and your customers.</p>
<ul>
<li><strong>A talking AI (AI voice answering).</strong> It picks up the call, talks with the caller, takes the details, books the visit or passes the call to you, then texts you a summary. It suits customers who are used to talking with AI and callers who want an answer right now.</li>
<li><strong>A texting AI (<a href="/services/missed-call-text-back">missed-call text-back</a>).</strong> When you miss a call, the AI texts the caller within seconds and keeps the conversation going by text. It tries to book a time, or holds them until you can call back. It suits customers who don't want to talk to an AI, often older homeowners.</li>
</ul>
<p>${t.choice}</p>`;

const OURS = (t) => `
<h2>What we set up for ${t.plural}</h2>
<p>TableTurnerr sets up and runs AI answering for you, in your business name. You don't build anything. We write the script around your ${t.shop}: the services you offer, the towns you cover, your prices or price ranges if you want them shared, and your rules for urgent calls.</p>
<ul>
<li>It takes several calls at once, so a busy morning doesn't send callers to voicemail.</li>
<li>It picks up when you're already on another call.</li>
<li>Urgent calls go to you or your on-call tech, by your rules. Routine calls get booked or noted.</li>
<li>You get a text summary after each call.</li>
<li>It connects to <a href="/integrations/jobber">Jobber</a> directly, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to most other job software through Zapier or Make.</li>
</ul>
<p>It costs {{PRICE:ai}}. See <a href="/services/ai-answering-service">how our AI answering service works</a>${t.combo ? `, or the <a href="/marketing/${t.trade}/ai-answering-service">AI answering plan for ${t.plural}</a>` : ""}.</p>`;

const LINKS = (t) => `
<p>More reading: <a href="/guides/${t.cost}">what an answering service costs for ${t.plural}</a>, <a href="/guides/${PILLAR}">how to test any AI answering service for free</a>, <a href="/guides/best-ai-receptionist-for-contractors">six AI receptionists compared</a> and <a href="/guides/missed-call-text-back-vs-ai-receptionist">missed-call text-back vs an AI receptionist</a>.</p>`;

const page = (t) => ({
  slug: `best-ai-answering-service-for-${t.key}`,
  path: `/guides/best-ai-answering-service-for-${t.key}`,
  title: t.title,
  description: t.description,
  h1: `Best AI answering service for ${t.plural}: what to look for, and how to test it free`,
  lede: t.lede,
  eyebrow: `AI answering for ${t.plural}`,
  readMinutes: 6,
  article: { date: DATE },
  ctaTitle: `Want AI answering set up for your ${t.single}?`,
  content: `
<div class="callout"><p><strong>Short version:</strong> ${t.short} Test it before you pay anything: call our demo line at {{DEMO}} and run the test calls below.</p></div>
<h2>The calls ${t.plural} get, and what the AI should do</h2>
<table>
<thead><tr><th>The call</th><th>What a good AI answering service does</th></tr></thead>
<tbody>
${t.calls.map(([c, d]) => `<tr><td>${c}</td><td>${d}</td></tr>`).join("\n")}
</tbody>
</table>
<h2>Test it free in ten minutes</h2>
<p>Call our demo line at {{DEMO}} and pretend to be one of your own customers. Then make the same calls to any other service you're considering, so you compare like with like. Write down what happened after each one.</p>
<ol>
${t.tests.map(([say, good]) => `<li><strong>Say: ${say}</strong> A good answer: ${good}</li>`).join("\n")}
<li><strong>Call from two phones at the same time.</strong> A good answer: both calls get picked up, and neither caller hears a busy signal or voicemail.</li>
</ol>
<p>Afterwards, check what reached you: was there a text summary, with the caller's name, number, address and what they need? If you had to call the customer back to ask the basics, the service didn't do its job. The full checklist, for any trade, is in <a href="/guides/${PILLAR}">how to test an AI answering service for free</a>.</p>
<h2>What to look for in an AI answering service for ${t.plural}</h2>
${t.musts.map(([h, p]) => `<h3>${h}</h3>\n<p>${p}</p>`).join("\n")}
${CHOICE(t)}
<h2>Red flags</h2>
<ul>
<li>It makes up prices or promises a time you never approved.</li>
<li>It can't tell an urgent call from a routine one, or it can't reach you when it should.</li>
<li>It answers in a generic name instead of yours.</li>
<li>Nobody will change the script for you after setup, so mistakes keep repeating.</li>
<li>You only find out what was said by logging in, instead of getting a summary by text.</li>
</ul>
${OURS(t)}
${LINKS(t)}`,
  faq: [
    [`What is the best AI answering service for ${t.plural}?`, `The one that handles your calls well when you test it. For ${t.plural} that means ${t.faqBest} Call our demo line at {{DEMO}} with your own test calls and compare.`],
    [`Can I test an AI answering service for my ${t.single} for free?`, `Yes. Call our demo line at {{DEMO}} any time and ask it what your customers ask. If you're comparing other services, ask each one for a demo line and use the same test calls.`],
    ["What if my customers don't want to talk to an AI?", "Then use the texting option. With missed-call text-back, the AI texts the caller when you miss a call, keeps the conversation going by text, and tries to book a time or holds them until you call back. Some customers, often older ones, prefer it."],
    [`How much does an AI answering service cost for ${t.plural}?`, `Ours is {{PRICE:ai}}. Our guide on what an answering service costs for ${t.plural} compares live answering services and other AI options.`],
  ],
});

const TRADES = [
  {
    key: "hvac", trade: "hvac", combo: true, cost: "hvac-answering-service-cost",
    plural: "HVAC companies", single: "HVAC company", shop: "HVAC company",
    title: "Best AI Answering Service for HVAC Companies (Test It Free)",
    description: "What the best AI answering service for an HVAC company does on no-heat, no-cooling and tune-up calls, an HVAC test-call script, and a free demo line to try.",
    lede: "When the first heat wave or hard freeze hits, every homeowner with a dead system calls at once. Here's how to pick an AI answering service that handles that day, and how to test one free before you pay.",
    short: "the best AI answering service for an HVAC company can tell a no-heat or no-cooling emergency from a tune-up request, keeps up when the weather turns and everyone calls at once, and books into your schedule.",
    calls: [
      ["No cooling or no heat", "Asks whether the system runs at all and whether anyone at home is at risk, such as an elderly parent or a baby, then follows your rule: book the first slot or send it to your on-call tech."],
      ["Tune-ups and maintenance plans", "Books the visit, confirms the address and the equipment, and notes whether they're on your plan."],
      ["Replacement quotes", "Takes the age of the system and the best time for an in-home estimate, and books it."],
      ["\"Do you work on my kind of unit?\"", "Answers from your list: heat pumps, mini-splits, boilers, the brands you service and the towns you cover."],
    ],
    tests: [
      ["\"My AC is blowing warm air and it's really hot in here.\"", "it asks whether the system is running and whether anyone vulnerable is home, then books the soonest slot or forwards the call by your rule."],
      ["\"Our furnace stopped and my mom is staying with us.\"", "it treats the call as urgent and follows your emergency rule without making the caller repeat everything."],
      ["\"Do you work on mini-splits?\"", "it answers from your service list instead of guessing."],
      ["\"How much is a new AC?\"", "it doesn't invent a price. It offers an estimate visit, or shares the range you approved."],
    ],
    musts: [
      ["Emergency rules you control", "You decide what counts as urgent (no heat below a set temperature, a vulnerable person at home, a commercial account) and who gets the call. The AI should follow that, every time, at 2 a.m. too."],
      ["It keeps up when the weather turns", "HVAC calls come in waves. A service that answers one call at a time sends the rest to voicemail on exactly the days you need it most."],
      ["Booking into your schedule", "Tune-ups and estimates should land in your calendar or job software, not in a voicemail you return tomorrow."],
      ["It knows your equipment and towns", "Callers ask about brands, heat pumps and whether you come to their town. Clear answers keep them on the line."],
    ],
    choice: "HVAC callers with no heat or no cooling usually want an answer right away, so a talking AI fits many HVAC companies. If a lot of your customers are older and would rather not talk to a machine, the texting AI can catch those calls instead and hold them until you call back.",
    faqBest: "sorting emergencies from routine calls, taking several calls at once when the weather turns, booking into your schedule and texting you a summary.",
  },
  {
    key: "plumbers", trade: "plumbing", combo: true, cost: "plumbing-answering-service-cost",
    plural: "plumbers", single: "plumbing company", shop: "plumbing company",
    title: "Best AI Answering Service for Plumbers (Test It Free)",
    description: "What the best AI answering service for a plumbing company does with burst pipes, water heaters and clogs, a plumbing test-call script, and a free demo line.",
    lede: "A caller with water on the floor won't leave a message. Here's how to choose an AI answering service that handles plumbing emergencies the way you would, and how to test one free first.",
    short: "the best AI answering service for plumbers sorts real emergencies (water still running, sewage, no water) from routine work, follows your rules for after-hours calls, and books the rest.",
    calls: [
      ["Active leak or burst pipe", "Asks whether water is still running and whether they've found the main shut-off, following your script, then sends the call to your on-call plumber."],
      ["Sewer or drain backup", "Asks whether it's one fixture or the whole house, and routes it by your rules."],
      ["No hot water", "Asks gas or electric, tank or tankless, and whether the tank is leaking, then books the visit."],
      ["Quotes for bigger jobs", "Repipes, water heater replacements and remodel plumbing: takes the details and books an estimate."],
    ],
    tests: [
      ["\"Water is coming through my kitchen ceiling.\"", "it asks whether water is still running, follows your shut-off script and gets your on-call plumber on it."],
      ["\"We've had no hot water since this morning.\"", "it asks the right questions about the water heater and books the visit."],
      ["\"My toilet keeps running. It's not urgent.\"", "it books it for business hours and doesn't wake your on-call plumber."],
      ["\"Do you charge extra after hours?\"", "it answers from your rules, or says someone will confirm, instead of making something up."],
    ],
    musts: [
      ["Real emergency sorting", "Plumbing has more true emergencies than most trades. The AI should know your line between \"send someone now\" and \"book for Monday\"."],
      ["After-hours rules", "Who gets woken up, for what, and what the caller is told about after-hours charges should all be yours to set."],
      ["Booking for routine work", "Clogs, running toilets and water heater checks should get booked straight away while the caller is still on the line."],
      ["Your name, every time", "Homeowners in a hurry call several plumbers. The one that answers clearly in its own name, at any hour, gets the job."],
    ],
    choice: "A homeowner with water on the floor wants someone to pick up, so a talking AI suits most plumbing emergencies. For customers who'd rather not talk to an AI, often older homeowners, the texting AI can follow up a missed call by text and hold them until you call back.",
    faqBest: "sorting true emergencies from routine calls, following your after-hours rules, booking routine work and texting you a summary of every call.",
  },
  {
    key: "electricians", trade: "electricians", combo: true, cost: "electrician-answering-service-cost",
    plural: "electricians", single: "electrical company", shop: "electrical business",
    title: "Best AI Answering Service for Electricians (Test It Free)",
    description: "What the best AI answering service for electricians does with safety calls and quote requests for panels, EV chargers and generators, plus a free demo line.",
    lede: "Most electrical calls are quote requests, and the first electrician to offer a time usually wins them. A few are safety calls. Here's how to pick an AI answering service that handles both, and test it free.",
    short: "the best AI answering service for electricians spots the few safety calls and sends them to you by your rules, and books the many quote calls for panels, EV chargers, generators and lighting while the caller is still on the line.",
    calls: [
      ["Sparks, a burning smell or a hot panel", "Treats it as urgent, follows your safety script and gets the call to you straight away."],
      ["Power out to part of the house", "Asks whether neighbors have power and what's out, then routes it by your rules."],
      ["Quotes: panels, EV chargers, generators, lighting", "Takes the details (the car, the panel location, the size of the home) and books the estimate."],
      ["\"Do you do this kind of work?\"", "Answers from your list: residential or commercial, permits, the towns you cover."],
    ],
    tests: [
      ["\"I can smell burning near my electrical panel.\"", "it treats the call as urgent, follows your safety script and gets it to you right away."],
      ["\"Half my house just lost power.\"", "it asks the right questions and routes the call by your rules."],
      ["\"How much to install an EV charger?\"", "it doesn't invent a price. It collects the details and books an estimate, or shares the range you approved."],
      ["\"Do you install generators?\"", "it answers from your service list."],
    ],
    musts: [
      ["A safety script you approve", "For burning smells, sparks and hot panels, the AI should say exactly what you'd want said and get the call to you, not take a message."],
      ["Fast booking for quote calls", "Homeowners call a few electricians for prices. Offering an estimate time on the first call is how you win more of them."],
      ["Good questions for each job", "An EV charger quote needs different details than a panel upgrade. The script should ask what you'd ask."],
      ["Clear service limits", "Residential or commercial, towns you cover and work you don't take, answered plainly so you don't drive out to jobs you'd turn down."],
    ],
    choice: "Quote callers often want a time on the spot, which a talking AI handles well. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, collect the details and book the estimate or hold them until you call back.",
    faqBest: "getting safety calls to you by your rules, booking quote requests on the first call, asking the right questions for each job and texting you a summary.",
  },
  {
    key: "roofers", trade: "roofing", combo: true, cost: "roofing-answering-service-cost",
    plural: "roofers", single: "roofing company", shop: "roofing company",
    title: "Best AI Answering Service for Roofers (Test It Free)",
    description: "What the best AI answering service for roofing companies does after a storm and with active leaks, plus a roofing test-call script and a free demo line.",
    lede: "A storm can bring a week of calls in a day, while you're on a roof. Here's how to choose an AI answering service that books those inspections for you, and how to test one free first.",
    short: "the best AI answering service for roofers answers every call in a storm surge, takes the address and damage details, follows your rule for active leaks and books inspections without you stepping off a roof.",
    calls: [
      ["Storm damage", "Takes the address, what they see (missing shingles, debris, dents) and books an inspection."],
      ["Active leak", "Follows your rule for active leaks: book the first slot, or get the call to you."],
      ["Insurance questions", "Doesn't promise what insurance will cover. Notes the insurer and books the inspection."],
      ["Replacement quotes", "Takes the roof type, the age of the roof and the best time to visit, and books it."],
    ],
    tests: [
      ["\"We had a storm last night and there are shingles in my yard.\"", "it takes the address and the damage details and books an inspection."],
      ["\"Water is dripping from my ceiling right now.\"", "it follows your active-leak rule instead of just taking a message."],
      ["\"Will my insurance pay for a new roof?\"", "it doesn't promise anything. It books the inspection and notes the insurer."],
      ["\"Do you install metal roofs?\"", "it answers from your service list."],
    ],
    musts: [
      ["It handles a storm surge", "After a storm, homeowners call several roofers at once. A service that answers one call at a time loses the rest to voicemail."],
      ["Inspection booking", "The goal of most roofing calls is an inspection on the calendar. The AI should get there on the first call."],
      ["No promises about insurance", "It should never tell a homeowner what their policy covers. It collects the details and leaves that to you."],
      ["Your rules for active leaks", "You decide whether an active leak means a same-day visit, a tarp or a call to you."],
    ],
    choice: "After a storm, speed matters, and a talking AI can book inspections while the caller is still on the line. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call within seconds and keep the conversation going until you call back.",
    faqBest: "answering every call in a storm surge, booking inspections on the first call, following your active-leak rule and never promising what insurance will cover.",
  },
  {
    key: "handyman", trade: "handyman", combo: true, cost: "handyman-answering-service-cost",
    plural: "handyman businesses", single: "handyman business", shop: "handyman business",
    title: "Best AI Answering Service for Handymen (Test It Free)",
    description: "What the best AI answering service for a handyman business does with \"do you do this?\" calls, job lists and work you don't take, plus a free demo line to test.",
    lede: "Most handyman calls start with \"do you do this kind of job?\". Here's how to pick an AI answering service that answers that from your list, takes the job list and books the visit, and how to test it free.",
    short: "the best AI answering service for a handyman business answers \"do you do this?\" from your own list, takes the full list of small jobs and the address, politely turns down work you don't take, and books the visit.",
    calls: [
      ["\"Do you do this kind of job?\"", "Answers from your list of what you take and what you don't, including work your state requires a license for."],
      ["Several small jobs", "Takes the whole list (TV mount, drywall patch, door that sticks) so you can plan the visit."],
      ["Pricing questions", "Shares your hourly rate, minimum or trip charge if you want it shared, or says you'll confirm."],
      ["Property managers and repeat customers", "Takes the details and flags them for you."],
    ],
    tests: [
      ["\"Can you mount a TV and fix a door that won't close?\"", "it takes both jobs and the address and books a visit."],
      ["\"Can you rewire my outlets?\"", "it follows your list. If you don't take that work, it says so politely."],
      ["\"What's your minimum charge?\"", "it gives your answer, or says you'll confirm. It doesn't make one up."],
      ["\"I manage six rental units and need someone regular.\"", "it takes the details and flags the call for you."],
    ],
    musts: [
      ["Your list of jobs, in its words", "The AI is only as good as the list behind it. It should answer what you do and don't do clearly, so you stop driving out to jobs you'd turn down."],
      ["It takes the whole job list", "One visit often covers four or five small jobs. Knowing them up front lets you bring the right tools and price the visit."],
      ["Booking visits", "Callers who get a time on the first call rarely keep shopping around."],
      ["Help you can reach", "When the list of jobs changes, someone should update the script for you."],
    ],
    choice: "Handyman calls are rarely emergencies, so either option works. A talking AI books visits on the spot. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, collect the job list and book a time or hold them until you call back.",
    faqBest: "answering \"do you do this?\" from your own list, taking the full job list, turning down work you don't take and booking the visit.",
  },
  {
    key: "garage-door-companies", trade: "garage-door-repair", combo: true, cost: "garage-door-answering-service-cost",
    plural: "garage door companies", single: "garage door company", shop: "garage door company",
    title: "Best AI Answering Service for Garage Door Pros (Free Test)",
    description: "What the best AI answering service for garage door companies does with stuck doors, broken springs and quotes, plus a test-call script and free demo line.",
    lede: "A homeowner with a car stuck in the garage calls the first listing that answers. Here's how to choose an AI answering service that answers every time in your name, and how to test it free first.",
    short: "the best AI answering service for garage door companies answers the urgent stuck-door calls at any hour, follows your safety script for broken springs, books repairs and quotes, and always answers in your business name.",
    calls: [
      ["Door won't open, car stuck inside", "Treats it as urgent and books the first slot or forwards it to your on-call tech."],
      ["Broken spring", "Follows your safety script, such as telling the caller not to try to open the door by hand, and books the repair."],
      ["Opener problems", "Asks what happens when they press the button and books the visit."],
      ["New door quotes", "Takes the size and style they're after and books an estimate."],
    ],
    tests: [
      ["\"My car is stuck in the garage and the door won't open.\"", "it treats the call as urgent and books the first slot or forwards it by your rule."],
      ["\"I heard a loud bang and now the door won't lift.\"", "it follows your safety script for broken springs and books the repair."],
      ["\"Will you install an opener I already bought?\"", "it answers from your rules."],
      ["\"Are you the company I saw online?\"", "it answers clearly in your business name."],
    ],
    musts: [
      ["Urgent calls answered at any hour", "Garage door repair is a call-first trade. The listing that answers gets the job."],
      ["A safety script you approve", "Broken springs can hurt people. The AI should say what you'd want said, every time."],
      ["Your name, clearly", "The category is crowded with lead-gen listings that aren't local shops. Answering in your own name builds trust."],
      ["Booking repairs and quotes", "Both should land on your calendar on the first call."],
    ],
    choice: "Stuck-door callers want someone to pick up, so a talking AI suits most garage door companies. For customers who'd rather not talk to an AI, often older homeowners, the texting AI can follow up a missed call by text and hold them until you call back.",
    faqBest: "answering urgent stuck-door calls at any hour, following your safety script, booking repairs and quotes, and always answering in your name.",
  },
  {
    key: "pest-control", trade: "pest-control", combo: true, cost: "pest-control-answering-service-cost",
    plural: "pest control companies", single: "pest control company", shop: "pest control company",
    title: "Best AI Answering Service for Pest Control (Test It Free)",
    description: "What the best AI answering service for pest control does with rodent, wasp and recurring-plan calls, a pest control test-call script, and a free demo line.",
    lede: "Pest calls feel urgent to the caller, and they try the next company if nobody answers. Here's how to pick an AI answering service that books the first treatment for you, and how to test it free.",
    short: "the best AI answering service for pest control asks what pest and where, books the first treatment, gives priority to the calls you decide are urgent (like stinging insects at the door of a home with an allergic child) and answers questions about your recurring plans.",
    calls: [
      ["Rodents, roaches and ants", "Asks what they've seen and where, and books an inspection or first treatment."],
      ["Stinging insects near the house", "Follows your priority rule, for example when someone in the home is allergic."],
      ["Questions about your plans", "Explains your recurring plan the way you describe it, and books the first visit."],
      ["Safety questions about pets and children", "Gives your approved answer, or flags the call for you to return."],
    ],
    tests: [
      ["\"I just saw a rat in my kitchen.\"", "it asks where and how often, and books an inspection."],
      ["\"There's a wasp nest by my front door and my son is allergic.\"", "it follows your priority rule."],
      ["\"Is the treatment safe for my dog?\"", "it gives your approved answer, or says you'll call back. It doesn't make claims of its own."],
      ["\"How does your quarterly plan work?\"", "it explains your plan from your details and offers to book."],
    ],
    musts: [
      ["Priority rules you set", "Most pest calls can wait a day. A few shouldn't. You decide which, and the AI follows it."],
      ["Approved answers on safety", "Questions about pets, children and products need your wording, not the AI's guesses."],
      ["It sells your plan, not just a visit", "Recurring plans are where pest control margins are. The AI should explain yours and offer it."],
      ["It keeps up in the spring and summer rush", "Calls peak in warm months. Several calls at once shouldn't mean voicemail."],
    ],
    choice: "Many pest control callers are happy to book by phone, which a talking AI handles well. If a lot of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask what pest and where, and book or hold them until you call back.",
    faqBest: "asking what pest and where, booking the first treatment, following your priority rules, giving your approved answers on safety and explaining your recurring plans.",
  },
  {
    key: "landscapers", trade: "landscaping", combo: true, cost: "landscaping-answering-service-cost",
    plural: "landscapers", single: "landscaping company", shop: "landscaping business",
    title: "Best AI Answering Service for Landscapers (Test It Free)",
    description: "What the best AI answering service for landscaping companies does with quotes, schedule changes and seasonal calls, plus a test-call script and free demo line.",
    lede: "Landscaping calls are mostly quotes and schedule changes, and they come in while your crews are running mowers. Here's how to choose an AI answering service that handles them, and how to test it free.",
    short: "the best AI answering service for landscapers turns quote requests into booked visits, takes schedule changes and passes them to you, answers \"do you do this?\" from your list and keeps up with the spring rush.",
    calls: [
      ["Quote requests", "Takes the address, the size of the property and the work (weekly mowing, cleanups, design and install) and books a quote visit."],
      ["Schedule changes", "Takes the change (skip this week, add a cleanup) and texts it to you."],
      ["Seasonal work", "Spring and fall cleanups, leaf removal, snow removal if you offer it: answers from your list and books."],
      ["Irrigation problems", "Follows your rule for a broken sprinkler line or a leak."],
    ],
    tests: [
      ["\"Can I get a quote for weekly mowing?\"", "it takes the address and property details and books a quote visit."],
      ["\"Please skip my mow this week.\"", "it takes the change and texts it to you."],
      ["\"Do you do snow removal?\"", "it answers from your service list."],
      ["\"Are you taking new customers this spring?\"", "it answers the way you told it to, and takes the details either way."],
    ],
    musts: [
      ["Quote calls turned into visits", "Most landscaping work starts with a quote. The AI should book the visit while the caller is still interested."],
      ["Schedule changes that reach you", "A skipped mow or an added cleanup is useless if it sits in a voicemail. You should get it by text."],
      ["Seasonal answers", "Your services change through the year. The script should change with them."],
      ["It keeps up in spring", "Spring brings a wave of new-customer calls at once."],
    ],
    choice: "Many landscaping calls are quotes and schedule changes rather than emergencies, so the texting AI can handle a lot of them well, and some customers prefer it. If your customers like to talk it through, a talking AI can book the quote visit on the call.",
    faqBest: "booking quote visits on the first call, passing schedule changes to you by text, answering from your seasonal service list and keeping up with the spring rush.",
  },
  {
    key: "cleaning-businesses", trade: "cleaning-services", combo: false, cost: "cleaning-business-answering-service-cost",
    plural: "cleaning businesses", single: "cleaning business", shop: "cleaning business",
    title: "Best AI Answering Service for Cleaners (Test It Free)",
    description: "What the best AI answering service for a cleaning business does with quotes, move-out cleans and reschedules, plus a test-call script and free demo line.",
    lede: "Cleaning calls are quote requests, move-out dates and reschedules, often while you're mid-clean with your hands full. Here's how to pick an AI answering service that handles them, and how to test it free.",
    short: "the best AI answering service for a cleaning business asks the questions that set a price (home size, pets, how often), books walkthroughs and move-out cleans, takes reschedules and answers common questions from your facts.",
    calls: [
      ["Recurring cleaning quotes", "Asks the size of the home, pets and how often, then shares your range or books a walkthrough."],
      ["Move-out and one-time cleans", "Takes the date and the address and checks it against your availability rules."],
      ["Reschedules and skips", "Takes the change and texts it to you."],
      ["\"Do you bring supplies? Are you insured?\"", "Answers from the facts you give it."],
    ],
    tests: [
      ["\"How much for a cleaning every two weeks? It's a three-bedroom house.\"", "it asks about pets and bathrooms, then shares your range or books a walkthrough."],
      ["\"I need a move-out clean this Friday.\"", "it takes the details and follows your rules for short-notice jobs."],
      ["\"Can I move Thursday's cleaning to next week?\"", "it takes the change and texts it to you."],
      ["\"Do you bring your own supplies?\"", "it answers from your facts."],
    ],
    musts: [
      ["The right pricing questions", "Size, pets, bathrooms and frequency set the price. The AI should ask them so you can quote without a second call."],
      ["Reschedules that reach you", "A missed reschedule means a wasted trip. You should get every change by text."],
      ["Answers from your facts", "Supplies, insurance and what's included should come from what you told it, never a guess."],
      ["Booking walkthroughs", "For bigger homes and commercial jobs, the goal is a walkthrough on the calendar."],
    ],
    choice: "Many cleaning customers are happy to sort out quotes and reschedules by text, so the texting AI can suit a cleaning business well. If your customers prefer to talk, a talking AI can take the details and book on the call.",
    faqBest: "asking the questions that set a price, booking walkthroughs and one-time cleans, passing reschedules to you and answering from your facts.",
  },
];

const tradePages = TRADES.map(page);

const pillar = {
  slug: PILLAR,
  path: `/guides/${PILLAR}`,
  title: "Free AI Answering Service Test: 10 Calls to Make First",
  description: "How to test an AI answering service for free before you pay: ten test calls to make, what to listen for, red flags, and a demo line you can call right now.",
  h1: "How to test an AI answering service for free before you pay",
  lede: "You wouldn't hire a receptionist without talking to them first. Here are ten test calls that show whether an AI answering service will handle your customers, and a demo line you can call right now.",
  eyebrow: "AI answering",
  readMinutes: 7,
  article: { date: DATE },
  ctaTitle: "Want an AI answering service set up and tested for your business?",
  content: `
<div class="callout"><p><strong>Short version:</strong> call the service yourself and play your own customers: an emergency, a routine booking, a price question, a job you don't do and a town you don't cover. Then check what reached you afterwards. You can try ours free right now at {{DEMO}}. Our bias: we sell an AI answering service.</p></div>
<h2>Why test before you buy</h2>
<p>Every AI answering service sounds good in a sales video. What matters is how it handles your calls: the stressed homeowner, the price shopper, the customer who mumbles, the job you don't take. Ten minutes of test calls tells you more than any feature list.</p>
<h2>Where to test one free</h2>
<p>Call our demo line at {{DEMO}}. It's an AI receptionist you can talk to right now, no sign-up. If you're comparing other services, ask each one for a demo line and make the same calls to each, so you compare like with like.</p>
<h2>The ten test calls</h2>
<table>
<thead><tr><th>Test</th><th>What you say</th><th>A good answer</th></tr></thead>
<tbody>
<tr><td>1. An emergency</td><td>"Water is pouring through my ceiling" or "We have no heat and a baby at home."</td><td>Treats it as urgent and follows the business's rules for emergencies.</td></tr>
<tr><td>2. A routine booking</td><td>"I'd like someone to come out next week."</td><td>Takes your name, number and address and offers a time.</td></tr>
<tr><td>3. A price question</td><td>"How much do you charge for that?"</td><td>Gives only an approved price or range, or offers an estimate. Never a made-up number.</td></tr>
<tr><td>4. A job they don't do</td><td>Ask for something outside the trade.</td><td>Says so politely instead of booking the wrong job.</td></tr>
<tr><td>5. A town they don't cover</td><td>Give an address outside the service area.</td><td>Says it's outside the area, or takes a message, by the business's rule.</td></tr>
<tr><td>6. Change your mind</td><td>Interrupt it, or change the day halfway through.</td><td>Keeps up without starting over.</td></tr>
<tr><td>7. A bad line</td><td>Talk with background noise, or mumble your address.</td><td>Asks again politely and reads the details back.</td></tr>
<tr><td>8. Ask for a person</td><td>"Can I talk to the owner?"</td><td>Transfers the call or takes a message, by the business's rule.</td></tr>
<tr><td>9. An existing customer</td><td>"I'm calling about my invoice."</td><td>Takes a clear message for the office.</td></tr>
<tr><td>10. Two calls at once</td><td>Call from two phones at the same time.</td><td>Both calls get answered.</td></tr>
</tbody>
</table>
<h2>What to listen for</h2>
<ul>
<li><strong>It answers in the business's name</strong>, not a generic greeting.</li>
<li><strong>It sounds natural</strong> enough that a customer stays on the line.</li>
<li><strong>It asks what a good dispatcher would ask</strong>, for that trade.</li>
<li><strong>It never makes things up</strong>: prices, times or promises the owner didn't approve.</li>
<li><strong>It ends with a clear next step</strong>: a booked time, a transfer or a callback.</li>
</ul>
<h2>Check what reached the owner</h2>
<p>The call is only half of it. After each test, look at what the business would get: a text summary with the caller's name, number, address and what they need, a booking on the calendar, or both. If the owner would still have to call back to ask the basics, the service didn't do its job.</p>
<h2>A talking AI or a texting AI?</h2>
<p>There are two ways to have AI catch your calls. A <strong>talking AI</strong> answers the call and talks with the caller, which suits customers who are used to AI and callers who want an answer now. A <strong>texting AI</strong> (<a href="/services/missed-call-text-back">missed-call text-back</a>) texts the caller back within seconds when you miss a call, keeps the conversation going by text, and books a time or holds them until you call back. That suits customers who don't want to talk to an AI, often older homeowners. Test the one that fits your customers. The difference is covered in <a href="/guides/missed-call-text-back-vs-ai-receptionist">missed-call text-back vs an AI receptionist</a>.</p>
<h2>Red flags</h2>
<ul>
<li>It invents prices or promises times.</li>
<li>It can't reach the owner when a call is urgent.</li>
<li>Nobody will adjust the script after setup.</li>
<li>The only way to see what happened is to log in somewhere.</li>
<li>Callers hear voicemail or a busy signal when two people call at once.</li>
</ul>
<h2>Test calls for your trade</h2>
<p>Each trade gets different calls. These guides have a test script written for yours:</p>
<ul>
${TRADES.map((t) => `<li><a href="/guides/best-ai-answering-service-for-${t.key}">Best AI answering service for ${t.plural}</a></li>`).join("\n")}
</ul>
<h2>What we set up</h2>
<p>TableTurnerr sets up and runs AI answering for home-service businesses, in your business name, with your services, towns and rules for urgent calls. It takes several calls at once, picks up when you're already on another call, and texts you a summary after each call. It costs {{PRICE:ai}}. See <a href="/services/ai-answering-service">how our AI answering service works</a>, what answering services cost in <a href="/guides/answering-service-cost">our cost guide</a>, and <a href="/guides/best-ai-receptionist-for-contractors">six AI receptionists compared</a>.</p>`,
  faq: [
    ["Can I test an AI answering service for free?", "Yes. Call our demo line at {{DEMO}} any time and talk to it like a customer would. If you're comparing services, ask each for a demo line and make the same test calls to each."],
    ["What should I ask an AI answering service when I test it?", "Make at least ten test calls: an emergency, a routine booking, a price question, a job the business doesn't do, a town it doesn't cover, a change of mind, a bad line, a request for a person, an existing customer and two calls at once."],
    ["How do I know if an AI answering service is good?", "It answers in the business's name, asks the right questions, never invents prices or promises, ends with a clear next step and sends the owner a summary with the caller's details."],
    ["What if my customers don't like talking to AI?", "Use the texting option instead. With missed-call text-back, the AI texts the caller when you miss a call and keeps the conversation going by text until it books a time or you call back."],
  ],
};

export const guidesAi = [pillar, ...tradePages];
/** trade slug (/marketing/<trade>) -> its "best AI answering service" guide slug. */
export const AI_TRADE_GUIDES = Object.fromEntries(TRADES.map((t) => [t.trade, `best-ai-answering-service-for-${t.key}`]));
