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
// 2026-12-01: eight more trades (fence, tree, remodeling, pressure washing, holiday lighting, painting, decks, concrete).
// All but holiday lighting now have a <trade>-answering-service-cost guide (guidesTr1-3); `cost` stays optional and falls back to /guides/answering-service-cost.
import { CRM_TRADE_TOOLS, JOB_SOFTWARE } from "./guidesCrm.mjs";
import { PLUMBING_TOOLS as PLUMBING_SOFTWARE } from "./tradeProof.mjs";
import { addTableTurnerr } from "./ttFit.mjs";

const DATE = "2026-11-30";
// 2026-12-05 upgrade (Search Console: pest control 23 impressions @23.8, electricians 22 @26.5, garage door 18 @25.5,
// 0 clicks). SERP study that day: every ranking page is a named-vendor listicle, so each trade page now leads with the
// five kinds of AI answering (named examples, no competitor prices: prices live on /guides/best-ai-receptionist-for-
// contractors, linked), Invoca's 2026 home services benchmark (invoca.com report, July 2026, 70M+ calls) and new FAQs.
// Garage door adds Workiz's own ADM Garage Doors case study (workiz.com blog, updated 2026-06-24), attributed to Workiz.
const UPDATED = "2026-12-05";
const INVOCA = `<a href="https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026" rel="noopener">Invoca's 2026 home services benchmark report</a>`;
// 2026-12-04 (owner: pages must be genuinely trade-specific): each page now names the job software its trade runs,
// from the researched lists in guidesCrm.mjs, and explains how answered calls should land in it.
/** Answering-guide key -> CRM guide key, plus plumbing (its CRM guide lives in guides5.mjs). */
const CRM_KEY = { "cleaning-businesses": "cleaning-business" };
const PLUMBING_TOOLS = PLUMBING_SOFTWARE.filter((t) => t.name !== "The New Flat Rate").map((t) => [t.name, "", "", t.url]);
const jobTools = (t) => (t.key === "plumbers" ? PLUMBING_TOOLS : CRM_TRADE_TOOLS[CRM_KEY[t.key] ?? t.key] ?? [])
  .filter(([n]) => JOB_SOFTWARE.has(n)).slice(0, 4);
const list = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " or " + xs[xs.length - 1];

const SOFTWARE = (t) => {
  const tools = jobTools(t);
  if (!tools.length) return "";
  const names = tools.map(([n, , , u]) => `<a href="${u}" rel="noopener">${n.replace(/ \(.*\)$/, "")}</a>`);
  const crmPage = CRM_KEY[t.key] ?? t.key;
  const others = tools.map(([n]) => n.replace(/ \(.*\)$/, "")).filter((n) => n !== "Jobber" && n !== "Housecall Pro");
  return `
<h2>Getting answered calls into the software ${t.plural} run</h2>
<p>Most ${t.plural} already run the work in a job app such as ${list(names)}. An answering service is only as useful as what reaches that app. Before you choose one, ask a plain question: when the AI books a call, does a customer and a job appear in your software, or do you get a text you have to retype at night?</p>
<ul>
<li><strong>Best:</strong> the caller's name, number, address and the job details land in your job app as a new customer or request.</li>
<li><strong>Fine for a small crew:</strong> a clear text or email summary you can turn into a job in a minute.</li>
<li><strong>Not good enough:</strong> a recording you have to listen to, or a dashboard you have to log in to.</li>
</ul>
<p>Ours connects to <a href="/integrations/jobber">Jobber</a> directly and to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations${others.length ? `. Tools like ${list(others)} connect through Zapier or Make where the software allows it` : ", and to most other job software through Zapier or Make"}. If you run none of them, the CRM we set up keeps the customer list for you. Which software fits which size of ${t.single}: <a href="/guides/best-crm-for-${crmPage}">the best CRM for ${t.plural}</a>.</p>`;
};
const PILLAR = "how-to-test-an-ai-answering-service-free";

const WHY = (t) => `
<h2>Why ${t.plural} lose calls in the first place</h2>
<p>${INVOCA}, built on more than 70 million calls, found that only 52% of home service callers reach a person, and that 55% of businesses don't ask the caller to book when they do answer. Those are the two gaps an AI answering service is meant to close: every call answered, and every caller asked for the job. Keep both in mind when you run the test calls below.</p>`;

const OPTIONS = (t) => `
<h2>Your options: five kinds of AI answering for ${t.plural}</h2>
<p>"AI answering service" covers very different products. Most ${t.plural} end up choosing between these five:</p>
<table>
<thead><tr><th>Kind</th><th>Examples</th><th>Fits</th><th>Ask before you buy</th></tr></thead>
<tbody>
<tr><td>AI built into your job software</td><td>Jobber's Receptionist, Housecall Pro's AI CSR, Workiz's Genius AI Answering</td><td>Shops already on that software that want bookings to land in it</td><td>What it costs on top of your plan, and whether it follows your urgent-call rules</td></tr>
<tr><td>Self-serve AI receptionist apps</td><td>Rosie, Goodcall, Smith.ai's AI Receptionist</td><td>Owners who will write and tune the script themselves</td><td>Which plan books and transfers calls, and what an extra minute or call costs</td></tr>
<tr><td>${t.specialistsKind ?? "Home service AI specialists"}</td><td>${t.specialists ?? "Sameday, Avoca"}</td><td>${t.specialistsFit ?? "Larger shops with steady call volume and a budget for setup"}</td><td>Whether pricing is published, contract length, and which job software it books into</td></tr>
<tr><td>Live answering with people</td><td>Ruby, Smith.ai's staffed plans, PATLive, AnswerConnect</td><td>Fewer, high-value calls where a human voice matters most</td><td>Per-minute or per-call overage fees, and after-hours coverage</td></tr>
<tr><td>Done-for-you AI answering</td><td>TableTurnerr (us)</td><td>Owners who want it written, set up and adjusted for them</td><td>Who updates the script, and whether missed-call text-back and follow-up are included</td></tr>
</tbody>
</table>
<p>Published prices for Rosie, Goodcall, Smith.ai, Ruby, Jobber's Receptionist and ours are side by side in <a href="/guides/best-ai-receptionist-for-contractors">AI receptionists for contractors compared</a>. Whichever kind you lean toward, the test below works on all of them.</p>`;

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
</ul>
<p>It costs {{PRICE:ai}}. See <a href="/services/ai-answering-service">how our AI answering service works</a>${t.combo ? `, or the <a href="/marketing/${t.trade}/ai-answering-service">AI answering plan for ${t.plural}</a>` : ""}.</p>`;

const COST_LINK = (t) => t.cost
  ? `<a href="/guides/${t.cost}">what an answering service costs for ${t.plural}</a>`
  : `<a href="/guides/answering-service-cost">what answering services cost</a>`;

const LINKS = (t) => `
<p>More reading: ${COST_LINK(t)}, <a href="/guides/${PILLAR}">how to test any AI answering service for free</a>, <a href="/guides/best-ai-receptionist-for-contractors">six AI receptionists compared</a> and <a href="/guides/missed-call-text-back-vs-ai-receptionist">missed-call text-back vs an AI receptionist</a>.</p>`;

const page = (t) => ({
  slug: `best-ai-answering-service-for-${t.key}`,
  path: `/guides/best-ai-answering-service-for-${t.key}`,
  title: t.title,
  description: t.description,
  h1: t.h1 ?? `Best AI answering service for ${t.plural}: what to look for, and how to test it free`,
  lede: t.lede,
  eyebrow: `AI answering for ${t.plural}`,
  readMinutes: 8,
  article: { date: t.date ?? DATE, updated: UPDATED },
  ctaTitle: `Want AI answering set up for your ${t.single}?`,
  content: `
<div class="callout"><p><strong>Short version:</strong> ${t.short} Test it before you pay anything: call our demo line at {{DEMO}} and run the test calls below. <strong>Our bias:</strong> we sell AI answering, so we've named the other kinds of service too.</p></div>
${OPTIONS(t)}
${WHY(t)}
${t.proof ?? ""}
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
${SOFTWARE(t)}
${CHOICE(t)}
<h2>Red flags</h2>
<ul>
<li>It makes up prices or promises a time you never approved.</li>
<li>It can't tell an urgent call from a routine one, or it can't reach you when it should.</li>
<li>It answers in a generic name instead of yours.</li>
<li>Nobody will change the script for you after setup, so mistakes keep repeating.</li>
<li>You only find out what was said by logging in, instead of getting a summary by text.</li>
<li>Nobody can tell you whether calls are recorded, or whether the greeting tells callers. Some states require everyone on a call to agree to recording, so ask.</li>
</ul>
${OURS(t)}
${LINKS(t)}`,
  faq: [
    [`What is the best AI answering service for ${t.plural}?`, `The one that handles your calls well when you test it. For ${t.plural} that means ${t.faqBest} Call our demo line at {{DEMO}} with your own test calls and compare.`],
    [`Can I test an AI answering service for my ${t.single} for free?`, `Yes. Call our demo line at {{DEMO}} any time and ask it what your customers ask. If you're comparing other services, ask each one for a demo line and use the same test calls.`],
    ["Will callers know they're talking to an AI?", "Many will, and most don't mind if it answers in your business name, sounds natural, gets their details right and books them or gets them to you fast. What callers hate is voicemail. For customers who'd rather not talk to an AI, use the texting option instead."],
    [`Does an AI answering service work with the software ${t.plural} use?`, `It depends on the service. Some only send you a text summary; others create the customer and job in your software. Ours connects to Jobber directly, to Housecall Pro on its plan that allows integrations, and to most other job software through Zapier or Make. Ask any service you test to show you a booked test call landing in your software.`],
    ["What if my customers don't want to talk to an AI?", "Then use the texting option. With missed-call text-back, the AI texts the caller when you miss a call, keeps the conversation going by text, and tries to book a time or holds them until you call back. Some customers, often older ones, prefer it."],
    [`How much does an AI answering service cost for ${t.plural}?`, t.cost
      ? `Ours is {{PRICE:ai}}. Our guide on what an answering service costs for ${t.plural} compares live answering services and other AI options.`
      : `Ours is {{PRICE:ai}}. Our guide on <a href="/guides/answering-service-cost">what answering services cost</a> compares live answering services and other AI options.`],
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
    title: "Best AI Answering Service for Electricians: 2026 Guide",
    description: "Five kinds of AI answering for electricians compared, a safety-call and EV charger test script, what to ask about booking and recording, and a free demo line.",
    h1: "Best AI answering service for electricians: your options, and how to test them free",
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
    title: "Garage Door Answering Service: AI vs Live, Compared (2026)",
    description: "Garage door answering service options compared, from AI to live call centers: a stuck-door and broken-spring test script, a published case study and a free demo line.",
    h1: "Best AI answering service for garage door companies: your options, and how to test them free",
    proof: `
<h2>What happened when one garage door company let AI answer</h2>
<p>Workiz published a case study (updated June 24, 2026) about ${'<a href="https://www.workiz.com/blog/case-study/how-a-small-garage-door-company-uses-ai-to-outperform-industry-giants/" rel="noopener">ADM Garage Doors</a>'}, a small garage door company using Workiz's AI answering. Per Workiz, the AI answered more than 500 calls that led to about $7,600 in revenue. About 13% of callers first asked for a human, and only about 1.7% insisted on one. It's a vendor writing about its own product, so treat the numbers as a claim. The useful part is the last one: very few stuck-door callers refuse to deal with an AI if it gets them a time.</p>`,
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
    title: "Best AI Answering Service for Pest Control: 2026 Guide",
    description: "Five kinds of AI answering for pest control compared: built-in, self-serve, pest specialists, live and done for you. Test-call script, booking tips, free demo.",
    h1: "Best AI answering service for pest control companies: your options, and how to test them free",
    specialistsKind: "Pest control answering specialists",
    specialists: "Voice for Pest, Pest SOS, Avoca",
    specialistsFit: "Pest companies that want a vendor already trained on pest calls",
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
    key: "cleaning-businesses", trade: "cleaning-services", combo: true, cost: "cleaning-business-answering-service-cost",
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
  {
    key: "fence-companies", trade: "fence-companies", combo: true, cost: "fence-company-answering-service-cost", date: "2026-12-01",
    plural: "fence companies", single: "fence company", shop: "fence company",
    title: "Best AI Answering Service for Fence Companies (Test It Free)",
    description: "What the best AI answering service for a fence company does with storm damage, loose-pet calls and quote requests, plus a fence test-call script and demo line.",
    lede: "Fence calls spike after a storm knocks panels down and every spring when homeowners plan their yards, and you're usually setting posts when the phone rings. Here's how to pick an AI answering service that books those estimates, and how to test it free.",
    short: "the best AI answering service for fence companies asks the questions that shape a quote (material, height, rough length, gates, why they want the fence), follows your rule when a fence is down and pets can get out, and books estimates while you're on a job.",
    calls: [
      ["Fence down after a storm, pets loose", "Asks how much is down and whether dogs or a pool are now unsecured, then follows your rule: the first repair slot, a temporary fix or a call to you."],
      ["New fence quotes", "Takes the address, rough length, material (wood, vinyl, chain link, aluminum), height, number of gates and the reason (privacy, pets, a pool), then books the estimate visit."],
      ["HOA and property line questions", "Doesn't guess at HOA rules or where the line is. Notes whether they have HOA approval or a survey, and leaves the answer to you."],
      ["Repairs and gate problems", "Takes what's wrong (a sagging gate, leaning posts, a few broken boards) and books a repair visit."],
    ],
    tests: [
      ["\"The wind knocked down part of my fence last night and my dogs can get out.\"", "it asks how much is down and follows your storm rule, booking the first repair slot or getting the call to you."],
      ["\"I want a quote for a six-foot privacy fence around my backyard.\"", "it asks the material, rough length and number of gates, then books an estimate visit."],
      ["\"Does my HOA allow vinyl fences?\"", "it doesn't guess. It notes the HOA question and passes it to you."],
      ["\"How much per foot for a wood fence?\"", "it doesn't invent a price. It books the estimate, or shares the range you approved."],
    ],
    musts: [
      ["The right quote questions", "Material, height, rough length, gates and the reason for the fence are what you price from. The AI should ask them, so your estimate visit isn't the first time you hear the basics."],
      ["Storm and loose-pet rules you set", "A fence down with dogs loose or a pool left open is urgent to the homeowner. You decide whether that means a temporary fix, a priority slot or a call to you."],
      ["No guessing on HOA rules or property lines", "These questions come up on a lot of fence calls. The AI should collect what the caller knows and leave the answers to you."],
      ["It keeps up in spring", "Fence season brings a wave of quote calls while you're on a job site. Several calls at once shouldn't mean voicemail."],
    ],
    choice: "Fence buyers often call a few companies and go with whoever offers an estimate time first, so a talking AI suits most quote calls. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask about the material and length, and book the estimate or hold them until you call back.",
    faqBest: "asking the questions that shape a fence quote, following your rule for storm damage and loose pets, never guessing on HOA rules or property lines, and booking estimates on the first call.",
  },
  {
    key: "tree-service", trade: "tree-service", combo: true, cost: "tree-service-answering-service-cost", date: "2026-12-01",
    plural: "tree service companies", single: "tree service company", shop: "tree service",
    title: "Answering Service for Tree Service Companies: AI vs Live",
    description: "Answering service options for tree service and tree care companies, AI and live: storm calls, limbs on lines, removal quotes, a test script and a free demo line.",
    lede: "After a storm, the calls are a tree on the roof, a limb across the driveway and a split trunk leaning toward the house, all at once, while every crew is out cutting. Here's how to pick an AI answering service that sorts them, and how to test it free.",
    short: "the best AI answering service for tree service companies treats a tree on a house or a limb on a power line as urgent by your rules, takes the details that shape a removal quote (how many trees, how tall, how close to the house, stump grinding), and keeps up when a storm brings everyone's calls at once.",
    calls: [
      ["Tree on the house or car after a storm", "Asks whether anyone is hurt and whether the roof is open, tells the caller to stay clear by your script, and gets the call to you or your on-call crew."],
      ["Limbs on power lines", "Follows your script, for example telling the caller to keep away and contact the utility first, and doesn't book work you can't do near live lines."],
      ["Removal and trimming quotes", "Takes the address, the number of trees, rough height, how close they are to the house, access for equipment and whether they want the stumps ground, then books an estimate."],
      ["\"Is this tree going to fall?\"", "Takes what the caller sees (a new lean, cracks, dead limbs, fungus at the base) and books an assessment, without judging the tree over the phone."],
    ],
    tests: [
      ["\"A big oak just came down on my roof in the storm.\"", "it asks if anyone is hurt and whether the roof is open, then follows your emergency rule and gets the call to you."],
      ["\"There's a branch hanging on the power line by my house.\"", "it follows your power-line script, tells the caller to keep clear and doesn't book a crew you wouldn't send."],
      ["\"I need three pines taken down and the stumps ground.\"", "it asks the rough height, how close they are to the house and whether equipment can get into the yard, then books an estimate."],
      ["\"My maple is leaning more than it used to. Is it safe?\"", "it doesn't judge the tree. It takes what the caller sees and books an assessment."],
    ],
    musts: [
      ["Storm-day order you control", "A tree through a roof, a tree on a car and a branch in the yard are three different calls. You set the order, and the AI follows it at 2 a.m. too."],
      ["A safety script for power lines", "Callers often ask you to deal with limbs on lines. The AI should say exactly what you'd say, starting with keeping people away, and never promise work you can't do."],
      ["Quote details that save a trip", "Number of trees, rough height, distance to the house, gate width for equipment and stump grinding all change the job. Getting them on the first call makes the estimate visit quicker."],
      ["It handles a storm surge", "After a big storm the phone rings all day while your crews are cutting. A service that answers one call at a time sends the rest to voicemail, and they call the next tree company."],
    ],
    choice: "Storm callers are shaken and want an answer right away, so a talking AI fits most tree service emergencies. Trimming and removal quotes are less urgent, and for customers who'd rather not talk to an AI, often older homeowners, the texting AI can reply to a missed call by text, take the details and hold them until you call back.",
    faqBest: "sorting storm emergencies by your rules, following your power-line script, taking the details that shape a removal quote and keeping up when a storm brings a flood of calls.",
  },
  {
    key: "remodelers", trade: "remodeling", combo: true, cost: "remodeling-contractor-answering-service-cost", date: "2026-12-01",
    plural: "remodelers", single: "remodeling company", shop: "remodeling business",
    title: "Best AI Answering Service for Remodelers (Test It Free)",
    description: "What the best AI answering service for remodelers does with kitchen and bath quote calls, ballpark price questions and returning leads, plus a free demo line.",
    lede: "Most remodeling calls come from people early in a project: a kitchen they want redone next year, a bathroom they're pricing out. Here's how to pick an AI answering service that qualifies them without scaring them off, and how to test it free.",
    short: "the best AI answering service for remodelers asks the questions that tell you whether a lead fits (the room, the scope, the timeline, whether they own the home), books consultations, never quotes a project price you didn't give it, and sends you clear notes so a long sales cycle doesn't start with a lost voicemail.",
    calls: [
      ["Kitchen and bathroom remodel inquiries", "Asks which room, what they want changed (layout, cabinets, a tub-to-shower conversion), their timeline and whether they own the home, then books a consultation."],
      ["\"Just give me a ballpark\"", "Doesn't make up a number. Shares the range you approved, if any, and explains that the price comes after a visit."],
      ["Leads you met months ago", "Takes the update, notes that they've already met you and flags the call so it doesn't get treated as a new inquiry."],
      ["Clients on a current job", "Takes change requests and schedule questions as a clear message for you, without promising anything about cost or dates."],
    ],
    tests: [
      ["\"We're thinking about redoing our kitchen sometime next year.\"", "it asks about the scope, the timeline and whether they own the home, then offers a consultation without pushing."],
      ["\"Just give me a ballpark for a bathroom remodel.\"", "it doesn't invent a price. It shares your approved range, or explains that you price after seeing the room, and offers a visit."],
      ["\"You came out in March to look at our basement. We're ready to move ahead.\"", "it takes the update and flags it for you as a returning lead."],
      ["\"Can you add an outlet in the kitchen while you're here?\"", "it takes it as a change request for the current job and texts it to you, without saying yes or quoting a price."],
    ],
    musts: [
      ["Qualifying questions you choose", "Scope, timeline, whether they own the home and, if you want it asked, a budget range tell you which leads are worth a consultation. The AI should ask them in a friendly way."],
      ["No project prices it wasn't given", "Remodel prices depend on what's behind the walls. A made-up ballpark either scares off a good lead or sets a number you can't meet."],
      ["Every lead passed to you with notes", "Remodeling sales take weeks or months. A clear summary of the first call, with the room, scope and timeline, is what you work from when you follow up."],
      ["Messages from current jobs that reach you", "Clients mid-project call with questions and change requests. Those should reach you by text the same day, not sit in voicemail while you're on site."],
    ],
    choice: "Remodeling callers are planning a big spend and often like to talk it through, so a talking AI that asks good questions and books a consultation fits many remodelers. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, collect the project details and offer a consultation time, or hold them until you call back.",
    faqBest: "asking the qualifying questions you choose, booking consultations, never quoting a project price you didn't approve, and passing every lead to you with notes for a long sales cycle.",
  },
  {
    key: "pressure-washing", trade: "pressure-washing", combo: true, cost: "pressure-washing-answering-service-cost", date: "2026-12-01",
    plural: "pressure washing companies", single: "pressure washing business", shop: "pressure washing business",
    title: "Best AI Answering Service for Pressure Washers (Free Test)",
    description: "What the best AI answering service for pressure washing does with house wash and driveway quotes (surfaces, square footage, stains), plus a free demo line.",
    lede: "Pressure washing calls are mostly quote requests, and the details that set the price (which surfaces, how big, what stains) take a few questions. Here's how to pick an AI answering service that asks them while you're on a job, and how to test it free.",
    short: "the best AI answering service for pressure washing companies asks the questions that set a quote (house wash or flat work, siding, stories, square footage, stains like oil or rust), books the job or sends you the details to price, and keeps up with the spring rush.",
    calls: [
      ["House washing quotes", "Asks the number of stories, the siding (vinyl, brick, stucco, wood) and whether there's mildew or algae, then books or sends you the details to quote."],
      ["Driveways, patios and sidewalks", "Takes the rough square footage or how many cars the driveway fits, the surface and the stains (oil, rust, gum), then books."],
      ["Roofs, decks and fences", "Answers from your list. If you soft wash roofs or clean wood decks, it says so. If you don't, it says that clearly."],
      ["Commercial and HOA requests", "Takes the property type, the surfaces and how often they want it done, and flags the call for you."],
    ],
    tests: [
      ["\"How much to wash my house? It's a two-story with vinyl siding.\"", "it asks about mildew and access, then shares your range or books a quote, without inventing a price."],
      ["\"My driveway fits about three cars and has oil stains.\"", "it takes the size and the stains and books the job or a quote by your rules."],
      ["\"Can you clean my roof?\"", "it answers from your service list, including whether you soft wash roofs."],
      ["\"I manage a small shopping center and need the sidewalks done every month.\"", "it takes the details and flags the call for you."],
    ],
    musts: [
      ["The questions that set a quote", "Surfaces, square footage, stories, siding type and stains are what you price from. An AI that asks them saves you a callback or a drive-by."],
      ["A clear service list", "Roofs, wood decks, painted surfaces and delicate siding are jobs some washers take and some don't. The AI should answer from your list, not guess."],
      ["Booking straight onto the schedule", "Many washing jobs can be booked without a visit once you have the details. If that's how you work, the AI should offer a time on the call."],
      ["It keeps up when the weather warms", "Pollen, mildew and spring cleaning bring a wave of calls at once. Several calls at the same time shouldn't mean voicemail."],
    ],
    choice: "Many pressure washing customers are happy to sort out a quote by text, and the texting AI can ask the same questions about surfaces and size, then book a time or hold them until you call back. If your customers like to talk it through, a talking AI can take the details and book on the call.",
    faqBest: "asking the questions that set a quote (surfaces, size, stains), answering from your service list, booking jobs on the call and keeping up with the spring rush.",
  },
  {
    key: "holiday-lighting", trade: "holiday-lighting", combo: true, date: "2026-12-01",
    plural: "holiday lighting installers", single: "holiday lighting business", shop: "holiday lighting business",
    title: "Best AI Answering Service for Holiday Lighting (Free Test)",
    description: "What the best AI answering service for holiday lighting installers does in a short season: install quotes, dark sections and takedowns. Plus a free demo line.",
    lede: "Holiday lighting has a short booking window: a burst of install calls in the fall, service calls when a section goes dark, then takedown calls after New Year's. Here's how to pick an AI answering service that handles all three, and how to test it free.",
    short: "the best AI answering service for holiday lighting installers books install dates while your calendar still has room, asks the questions that shape a quote (rooflines, trees, stories), follows your rules as the season fills, takes service calls for lights that went dark and schedules takedowns.",
    calls: [
      ["Install requests in the fall", "Asks what they want lit (rooflines, trees, bushes, walkways), the number of stories and whether they used you last year, then offers an install date or books a quote."],
      ["\"Are you still taking customers?\"", "Answers by your rule as the calendar fills, and takes the details for a waitlist or next season if you're full."],
      ["A section of lights went dark", "Takes which section and since when, and books a service visit by your rules for current customers."],
      ["Takedown and storage", "Books the takedown date after the holidays, and answers from your facts about whether you store the lights."],
    ],
    tests: [
      ["\"I want my roofline and the two trees out front lit this year.\"", "it asks the number of stories and what's on the roof, then books a quote or an install date."],
      ["\"Can you still get us in before Thanksgiving?\"", "it answers from your availability rules, and doesn't promise a date you don't have."],
      ["\"Half the lights on our roof went out last night.\"", "it takes which section and books a service visit for an existing customer."],
      ["\"When do you take the lights down, and do you store them?\"", "it answers from your facts and books the takedown."],
    ],
    musts: [
      ["Booking fast in a short season", "Install slots run out. Customers who can't get through call the next installer, so the AI should offer a date on the first call."],
      ["Availability rules you control", "As your calendar fills, you decide whether to keep booking, start a waitlist or take names for next year. The AI should follow that without overpromising."],
      ["Service calls for current customers", "A dark roofline the week of a family party is urgent to that customer. The AI should book the fix quickly and tell you."],
      ["Takedown calls handled too", "After the holidays the calls turn to takedown dates and storage. The script should change with the season."],
    ],
    choice: "Holiday lighting customers often want a date fast and are happy to book by phone, which a talking AI handles well. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask what they want lit and offer a date or hold them until you call back. Text also suits takedown scheduling, which is rarely urgent.",
    faqBest: "booking install dates fast in a short season, following your availability rules as the calendar fills, handling service calls for dark sections and scheduling takedowns.",
  },
  {
    key: "painters", trade: "painting", combo: true, cost: "painting-contractor-answering-service-cost", date: "2026-12-01",
    plural: "painters", single: "painting company", shop: "painting business",
    title: "Best AI Answering Service for Painters (Test It Free)",
    description: "What the best AI answering service for painters does with interior and exterior estimate calls, color changes and cabinet questions, plus a free demo line.",
    lede: "Most painting calls are estimate requests, and the details that shape a quote (interior or exterior, which rooms, ceilings and trim) take a few questions. Here's how to pick an AI answering service that asks them while you're on a ladder, and how to test it free.",
    short: "the best AI answering service for painters asks the questions that shape an estimate (interior or exterior, which rooms, ceilings, trim, the siding and its condition), books estimate visits, shares only the prices you approve and passes color or schedule changes from current jobs to you.",
    calls: [
      ["Interior painting estimates", "Asks which rooms, whether ceilings, trim and doors are included, and whether the home is lived in or empty, then books an estimate visit."],
      ["Exterior painting estimates", "Asks the number of stories, the siding (wood, stucco, brick, vinyl), any peeling or rot they've noticed and their timeline, then books."],
      ["Cabinets and specialty work", "Answers from your list (cabinet painting, deck staining, commercial work) and books it or politely turns it down."],
      ["Current customers", "Takes color changes, schedule questions and access notes and texts them to you."],
    ],
    tests: [
      ["\"I need the living room, hallway and two bedrooms painted, ceilings too.\"", "it takes the rooms and what's included and books an estimate visit."],
      ["\"How much to paint the outside of a two-story house?\"", "it doesn't invent a price. It asks about the siding and its condition and books an estimate, or shares your approved range."],
      ["\"Do you paint kitchen cabinets?\"", "it answers from your service list."],
      ["\"You're halfway through our job and we want a different color in the bedroom.\"", "it takes the change and texts it to you right away."],
    ],
    musts: [
      ["Estimate questions you choose", "Interior or exterior, which rooms, ceilings and trim, the siding and its condition: the AI should ask what you'd ask, so the estimate visit is shorter and the quote is right."],
      ["No made-up prices", "Painting prices depend on prep, surfaces and access. The AI should share only the range you approve, or book the visit."],
      ["Messages from current jobs", "Color changes and access notes from customers mid-job need to reach you the same day, before the crew opens the wrong can."],
      ["It keeps up in exterior season", "Spring and early summer bring a wave of exterior estimate calls while your crews are out. Several calls at once shouldn't mean voicemail."],
    ],
    choice: "Painting customers are often comparing a few painters and happy to book an estimate on the call, which a talking AI handles well. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask about the rooms or the exterior, and book the estimate or hold them until you call back.",
    faqBest: "asking the questions that shape a painting estimate, booking estimate visits, sharing only the prices you approve and passing changes from current jobs to you.",
  },
  {
    key: "deck-builders", trade: "deck-builders", combo: true, cost: "deck-builder-answering-service-cost", date: "2026-12-01",
    plural: "deck builders", single: "deck building company", shop: "deck building business",
    title: "Best AI Answering Service for Deck Builders (Test It Free)",
    description: "What the best AI answering service for deck builders does with quote calls (size, wood or composite, stairs), permit questions and repairs, plus a demo line.",
    lede: "Deck calls are quotes for projects homeowners have been planning for months, and they come in while you're on a build. Here's how to pick an AI answering service that takes the size, material and permit questions and books the consultation, and how to test it free.",
    short: "the best AI answering service for deck builders asks the questions that shape a deck quote (size, height off the ground, wood or composite, railings, stairs, whether an old deck comes out), books consultations, doesn't guess about permits and gives honest answers about your schedule.",
    calls: [
      ["New deck quotes", "Asks the rough size, how high off the ground, wood or composite, railings and stairs, then books a consultation."],
      ["Replacing or repairing an old deck", "Asks what's wrong (soft boards, a loose railing, rot at the posts) and whether they want a repair or a new deck, then books a visit."],
      ["Permit and HOA questions", "Doesn't guess what their town or HOA requires. Notes the question and leaves it to you."],
      ["\"How far out are you booking?\"", "Answers by your rule about your build schedule, without promising a start date you haven't approved."],
    ],
    tests: [
      ["\"We want a composite deck off the back door, about 16 by 20, with stairs to the yard.\"", "it takes the size, material and stairs and books a consultation."],
      ["\"Our deck has some soft boards and the railing feels loose.\"", "it asks a few questions about the damage and books a visit, without telling the caller whether the deck is safe."],
      ["\"Do I need a permit for a deck?\"", "it doesn't guess. It notes the question for you to answer at the consultation."],
      ["\"Can you have it done before the Fourth of July?\"", "it answers from your schedule rules, and doesn't promise a date you haven't approved."],
    ],
    musts: [
      ["Quote questions that save a trip", "Size, height, material, railings, stairs and whether an old deck comes out all change the job. The AI should ask them on the first call."],
      ["No guessing on permits or HOA rules", "Rules vary by town and neighborhood. The AI should collect the question and leave the answer to you."],
      ["Honest answers about your schedule", "Deck season is short and calendars fill early. The AI should say what you've told it about lead times, and never promise a finish date."],
      ["Notes for long decisions", "Homeowners often take weeks to decide on a deck. A clear summary of every call gives you what you need when you follow up."],
    ],
    choice: "Deck buyers are planning a big project and often want to talk it through, so a talking AI that books a consultation fits many deck builders. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask about size and material, and book the consultation or hold them until you call back.",
    faqBest: "asking the questions that shape a deck quote, booking consultations, never guessing about permits, giving honest answers about your build schedule and texting you a summary of every call.",
  },
  {
    key: "concrete-contractors", trade: "concrete-contractors", combo: true, cost: "concrete-contractor-answering-service-cost", date: "2026-12-01",
    plural: "concrete contractors", single: "concrete company", shop: "concrete business",
    title: "Best AI Answering Service for Concrete Contractors",
    description: "What the best AI answering service for concrete contractors does with driveway and patio quotes, tear-out, cracks and cure-time calls, plus a free demo line.",
    lede: "Concrete calls are mostly quotes: a cracked driveway, a new patio, a slab for a shed. The details that set the price take a few questions, and you're usually mid-pour when the phone rings. Here's how to pick an AI answering service that asks them, and how to test it free.",
    short: "the best AI answering service for concrete contractors asks the questions that shape a quote (driveway or patio size, tear-out of the old surface, finish, access for the truck), books estimate visits, answers cure-time questions from your instructions and picks up while your crew is pouring.",
    calls: [
      ["Driveway replacement quotes", "Asks the rough size or how many cars it fits, whether old concrete or asphalt has to come out, and the finish they want, then books an estimate."],
      ["New patios, walkways and slabs", "Takes the size, the finish (broom, stamped, exposed aggregate) and whether a truck can get close, then books."],
      ["Cracks, sinking and repairs", "Asks where the cracks are and how bad (hairline, sinking, heaving) and books a look, without promising a repair will hold."],
      ["Customers on a fresh pour", "Answers \"when can we drive on it?\" from the cure times you give it, and takes any concern as a message for you."],
    ],
    tests: [
      ["\"I need my driveway replaced. It's a two-car, and the old one is cracked everywhere.\"", "it asks about tear-out and the finish and books an estimate visit."],
      ["\"Can you pour a stamped patio, about 12 by 16?\"", "it answers from your service list and books an estimate."],
      ["\"You poured our driveway Tuesday. When can I park on it?\"", "it answers from the cure times you set, and doesn't make one up."],
      ["\"How much per square foot?\"", "it doesn't invent a price. It books the estimate, or shares the range you approved."],
    ],
    musts: [
      ["Quote questions that save a trip", "Size, tear-out, finish, access for the truck and any slope or drainage problems all change the job. The AI should ask what you'd ask."],
      ["Your instructions on cure times and care", "New customers call asking when they can walk or drive on it and whether to water it. The AI should answer with your instructions, never its own."],
      ["No promises about cracks", "Callers ask whether new concrete will crack and whether you'll fix it. The AI should take the details and leave repairs and warranties to you."],
      ["It answers while you're pouring", "You can't stop a pour to pick up the phone. Several calls answered at once, in your name, keep those quotes from going to the next contractor."],
    ],
    choice: "Concrete customers usually want an estimate visit booked, and a talking AI can do that on the call. If many of your customers would rather not talk to an AI, the texting AI can reply to a missed call by text, ask about size and tear-out, and book the estimate or hold them until you call back.",
    faqBest: "asking the questions that shape a concrete quote, booking estimate visits, answering cure-time questions from your instructions and picking up every call while your crew is pouring.",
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

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guidesAi);
