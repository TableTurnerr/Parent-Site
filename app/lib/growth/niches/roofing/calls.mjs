// Roofing niche, cluster "calls" (writer C, added 2026-12-01).
// Answer every lead: answering services, virtual assistants, AI texting, phone scripts, storm call surges.
// Rules for every niche file: app/lib/growth/niches/PLAYBOOK.md. Check with: node scripts/check-niche.mjs roofing
//
// Competitor facts below were read on the vendors' own pages on December 1, 2026 (Ruby pricing, Smith.ai pricing,
// AnswerConnect homepage, Rosie roofing page, Stealth Agents and VA Masters roofing VA pages, HighLevel help center).
// Stats are only the ones already sourced elsewhere on the site (HBR 2011, Invoca 2026 and 2024, Insurance Business 2026).
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources
const HBR = (t = "Harvard Business Review") => A("https://hbr.org/2011/03/the-short-life-of-online-sales-leads", t);
const INVOCA26 = (t = "Invoca's 2026 Home Services Benchmarks report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const INVOCA_VM = (t = "Invoca") => A("https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses", t);
const STORM_LOSSES = (t) => A("https://www.insurancebusinessmag.com/us/news/catastrophe/severe-storm-losses-stay-above-50-billion-for-third-year-571849.aspx", t);
const FIXR_REPAIR = (t) => A("https://www.fixr.com/costs/repair-roof", t);
const FIXR_REPLACE = (t) => A("https://www.fixr.com/costs/roof-replacement", t);
const ECFR_TCPA =(t = "federal telemarketing rules") => A("https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200", t);
const DMLP = (t = "the Digital Media Law Project") => A("https://www.dmlp.org/legal-guide/recording-phone-calls-and-conversations", t);
const GBP_PHONE = (t = "Google's help page on phone numbers") => A("https://support.google.com/business/answer/16750496?hl=en", t);
const CR_GBP = (t = "CallRail's setup guide for Google Business Profile") => A("https://support.callrail.com/hc/en-us/articles/5712674568717-Using-CallRail-with-Google-My-Business", t);
// Vendors (read December 1, 2026)
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const ANSWERCONNECT = (t = "AnswerConnect") => A("https://www.answerconnect.com/", t);
const ROSIE = (t = "Rosie") => A("https://heyrosie.com/industries/roofing", t);
const STEALTH = (t = "Stealth Agents") => A("https://stealthagents.com/virtual-assistant-for-roofing-companies", t);
const VAMASTERS = (t = "VA Masters") => A("https://vamasters.com/roofing-virtual-assistant/", t);
const HL_BOT = (t = "HighLevel's help center") => A("https://help.gohighlevel.com/support/solutions/articles/155000008266-how-to-manage-conversation-ai-bot-channels-and-routing", t);
const HL_BOOK = (t = "booking action") => A("https://help.gohighlevel.com/support/solutions/articles/155000003467-appointment-booking-conversation-ai-workflow-action", t);

/** Guides served at /guides/<slug>. Same shape as every other guide (see app/lib/growth/index.ts, interface Guide). */
export const guides = [
  // ------------------------------------------------------------------ BEST ANSWERING SERVICE
  {
    slug: "best-answering-service-for-roofers",
    path: "/guides/best-answering-service-for-roofers",
    title: "Best Answering Service for Roofers: Live, AI or Text-Back",
    description: "The best answering service for roofers, compared honestly: live call centers, AI receptionists, missed-call text-back and in-house, with a storm-day test.",
    h1: "The best answering service for roofers: live, AI, text-back or in-house?",
    lede: "You can't take a call 30 feet up, and after hail nobody can take them all. Four kinds of answering cover a roofing company's phone. Here's what each is good at, where each breaks, and how to test them before storm season.",
    eyebrow: "Roofing answering services", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Hear how a storm call should be answered.",
    content: `
<div class="callout"><p><strong>Short version:</strong> the best answering service for a roofer is the one that still answers on the morning after a hailstorm, sorts active leaks from inspection requests, and books inspections into your calendar instead of handing you a list of messages. For most small and mid-size roofers that means missed-call text-back always on, plus an AI receptionist or a live service for overflow and after hours. A live service is worth it when your calls are few, large and often upset.</p></div>

<h2>What a roofing answering service actually has to do</h2>
<p>Forget the feature lists for a minute. Every call to a roofing company needs three things to happen:</p>
<ol>
<li><strong>Catch it.</strong> The phone gets answered, or the caller gets a text within seconds. Homeowners rarely leave voicemail: ${INVOCA_VM()} reported in 2024 that fewer than 3% of callers sent to voicemail leave a message.</li>
<li><strong>Sort it.</strong> Water coming through a ceiling right now is a different call from "my neighbor got a new roof, can you look at mine?" Whoever answers must know the difference and follow your rule for each.</li>
<li><strong>Move it forward.</strong> An inspection on the calendar, a tarp crew called, or a clear note in your CRM. A stack of "please call back" messages isn't answering. It's voicemail with extra steps.</li>
</ol>
<p>Roofing makes all three harder than most trades because of how calls arrive. Most weeks are steady: replacement quotes, small leaks, gutter questions. Then a storm puts a neighborhood's worth of calls into two days, and those homeowners usually call more than one roofer. Any option you pick has to survive that week, not just a normal Tuesday.</p>

<h2>The calls it will get</h2>
<table>
<thead><tr><th>Call</th><th>What good answering does</th></tr></thead>
<tbody>
<tr><td>Active leak, water inside</td><td>Asks where the water is and how bad, then forwards to your on-call person or books the first tarp slot, by your rule</td></tr>
<tr><td>Tree or debris through the roof</td><td>If anyone is in danger or the structure looks unsafe, tells them to get out and call 911, then gets your crew the details</td></tr>
<tr><td>Hail or wind damage, no leak</td><td>Takes the address, roof age if known, and whether they've called their insurer, then books an inspection</td></tr>
<tr><td>Replacement quote</td><td>Takes roof type, age, stories and the best time to visit, then books the estimate</td></tr>
<tr><td>Insurance question</td><td>Says whether you work with insurance claims, offers an inspection, and never comments on coverage</td></tr>
<tr><td>Price shopper</td><td>Explains that pricing needs an inspection, or states your inspection fee if you have one</td></tr>
<tr><td>Existing customer or warranty</td><td>Flags it for you instead of booking it as a new lead</td></tr>
<tr><td>Sales calls and solicitors</td><td>Takes a message or ends the call politely, so it doesn't eat your time</td></tr>
</tbody>
</table>
<p>Keep this table. It's your test sheet later.</p>

<h2>The four options, compared</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Weak at</th><th>Storm week</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Live call center</td><td>Upset callers, odd questions, sounding like a person because it is one</td><td>Per-minute or per-call bills, scripts that drift, booking only if connected to your calendar</td><td>Callers can wait in a queue if few agents are on your account. Bills climb with volume.</td><td>Commercial roofers and low-volume, high-value calls</td></tr>
<tr><td>AI receptionist</td><td>Answering every call at once, 24/7, asking the same intake questions every time, booking into your calendar</td><td>Callers who want a person, messy edge cases, anything you didn't write a rule for</td><td>Takes several calls at the same time, so nobody hits voicemail. Cost moves much less.</td><td>Residential roofers with storm surges and after-hours calls</td></tr>
<tr><td>Missed-call text-back</td><td>Holding a lead for minutes until you can call back, cheap, works from your own number</td><td>It doesn't talk. If you never call back, the text only delays the loss.</td><td>Every missed caller gets a text in seconds. You still need someone to work the replies.</td><td>Every roofer, as the safety net under whatever else you use</td></tr>
<tr><td>In-house (office person or you)</td><td>Knowing your jobs, your crews and your customers</td><td>Lunch, sick days, nights, two calls at once, and you on a roof</td><td>One person answers one call at a time. The rest go to voicemail.</td><td>Daytime calls once you're big enough for an office manager</td></tr>
</tbody>
</table>
<p>The deeper side-by-side of text-back and AI is in <a href="/guides/missed-call-text-back-vs-ai-receptionist">missed-call text-back vs AI receptionist</a>. If you've already decided on AI and want to pick a vendor, read <a href="/guides/best-ai-answering-service-for-roofers">the best AI answering service for roofers</a>. For the money side, <a href="/guides/roofing-answering-service-cost">roofing answering service costs</a> works out a quiet month against a storm month.</p>

<h2>Some names you'll come across</h2>
<p>These are popular options that work with roofing companies. What follows is what each company says on its own site as of December 2026, not a ranking.</p>
<ul>
<li><strong>${RUBY()}</strong> (live receptionists): answers 24/7 including nights, weekends and holidays, with Spanish and appointment scheduling as options. Its home services page names roofers. It publishes minute-based plans, starting at 50 minutes for $250 a month. Good if you want a person on every call and your volume is modest.</li>
<li><strong>${SMITH()}</strong> (AI-first, hybrid or human-first): priced per call rather than per minute, starting at $300 a month for 30 calls. Booking appointments is an extra charge per call, and it says spam calls aren't charged. Good if you want to start with AI and keep a person behind it.</li>
<li><strong>${ANSWERCONNECT()}</strong> (live only): advertises a 24/7 live service with people, not bots, and appointment booking. Its homepage doesn't show prices, so ask for a quote based on storm-month volume, not a quiet month.</li>
<li><strong>${ROSIE()}</strong> (AI): has a page for roofers, answers 24/7 and books inspections. It lists plans from $49 a month with a 7-day free trial. Good if you'll set it up and tune it yourself.</li>
</ul>
<p>There are also call centers that market only to roofers. Treat them like any other vendor: ask the questions below and run the test calls. A roofing-only label doesn't tell you how many agents will be on your account the day after hail.</p>

<h2>Six questions that sort them fast</h2>
<ol>
<li><strong>What happens at 30 calls in an hour?</strong> Answered, queued, busy signal or voicemail? Get it in writing.</li>
<li><strong>Can it book into my calendar, or only take messages?</strong> Ask which calendar or CRM it connects to and test it.</li>
<li><strong>How does it handle an active leak at 11 p.m.?</strong> It should follow your rule: forward, text your on-call person, or book first thing.</li>
<li><strong>What will it say about insurance?</strong> The right answer: only what you approve. It never promises coverage.</li>
<li><strong>How do I change the script?</strong> Storm season needs a different greeting. If changes take a week, that's too slow.</li>
<li><strong>What does a storm month cost?</strong> Ask for the bill at ten times your normal calls. Per-minute and per-call plans grow with volume.</li>
</ol>

<h2>The storm-morning test</h2>
<p>Before you sign anything, call the service yourself (or have two friends help) and play these five callers. Use the same five on every option you're comparing.</p>
<ol>
<li>"Water is dripping through my bedroom ceiling right now."</li>
<li>"We had hail last night. Can someone look at my roof? I haven't called insurance yet."</li>
<li>"Will my insurance pay for a new roof?"</li>
<li>"Just give me a ballpark for a 2,000 square foot house."</li>
<li>"You replaced my roof last year and now there's a stain on the ceiling."</li>
</ol>
<p>Then call twice at once. Score each on: did it answer, did it ask the right questions, did it follow your rule, did the right thing land in your calendar or phone, and did it avoid promises. The full wording for what should be said on each of these calls is in our <a href="/guides/roofing-phone-script">roofing phone script</a>.</p>

<h2>The setup most roofers end up with</h2>
<p>Few roofing companies use just one option. A setup that holds up for a company with one to three crews:</p>
<ul>
<li><strong>Your phone rings first</strong> during the day, for a few rings, then the office or a second phone.</li>
<li><strong>AI or a live service picks up</strong> when nobody answers, when you're already on a call, and after hours.</li>
<li><strong>Text-back stays on</strong> for any call that still slips through, so the caller hears from you in seconds. See <a href="/marketing/roofing/missed-call-text-back">missed-call text-back for roofers</a>.</li>
<li><strong>Everything lands in one place</strong>, so the owner, the office and the estimators see the same conversation.</li>
<li><strong>A storm plan is written down</strong> before the season, not during the first surge. Ours is in <a href="/guides/roofing-storm-call-volume">how to handle roofing calls after a hail storm</a>.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Picking on a quiet month's price.</strong> The bill that matters is the storm month.</li>
<li><strong>Taking messages instead of booking.</strong> Fifty messages the morning after hail means fifty callbacks, and by then many have booked someone else.</li>
<li><strong>No emergency rule.</strong> If you don't say what counts as an emergency and who gets it, the service guesses.</li>
<li><strong>Letting it talk about insurance.</strong> A receptionist who says "insurance should cover that" creates a promise you can't keep.</li>
<li><strong>Never listening to calls.</strong> Read or listen to ten a week. You'll find the script gaps fast.</li>
<li><strong>Turning off text-back because "the service answers everything."</strong> Lines drop and forwarding breaks. Keep the safety net.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We set up and run the whole chain for roofers: <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a> that answers 24/7, takes several calls at once, follows the rules we write with you for leaks and emergencies, books inspections and hands over to a person when it should. It's {{PRICE:ai}}. Missed-call text-back is {{PRICE:textback}}. Call our demo line at {{DEMO}} and run the storm-morning test on it yourself.</p>`,
    faq: [
      [`What is the best answering service for roofers?`, `The one that answers every call during a storm surge, sorts active leaks from inspection requests, and books inspections into your calendar. For most residential roofers that's an AI receptionist or a live service for overflow and after hours, with missed-call text-back as the safety net.`],
      [`Is a live answering service or an AI receptionist better for a roofing company?`, `Live services handle upset callers and odd questions well but cost more as calls rise. AI answers several calls at once at a steadier cost, which suits storm surges. Commercial roofers with few, large calls often prefer a person. Residential roofers with storm spikes usually do better with AI plus a person to hand over to.`],
      [`Do roofers need an answering service if they have an office manager?`, `Usually for overflow and after hours. One person can take one call at a time, and storms bring many at once. An answering service picks up the rest and the calls that come in at night.`],
      [`Can an answering service book roof inspections?`, `Many can, if they connect to your calendar or CRM. Test it before you sign: call, ask for an inspection and check that it really lands on your calendar with the address and details.`],
      [`What should a roofing answering service say about insurance?`, `Only what you approve, such as whether you work with insurance claims. It should offer an inspection and never say whether a policy will pay or how much.`],
      [`How do I test an answering service before storm season?`, `Call it with an active leak, a hail damage request, an insurance question, a price shopper and a warranty complaint, then make two calls at once. Check what it asked, what it promised and where the booking landed.`],
    ],
  },

  // ------------------------------------------------------------------ VIRTUAL ASSISTANT
  {
    slug: "best-virtual-assistant-for-roofers",
    path: "/guides/best-virtual-assistant-for-roofers",
    title: "Best Virtual Assistant for Roofers (VA vs AI vs Office)",
    description: "What a roofing virtual assistant really does, VA vs AI receptionist vs office manager, offshore agencies vs freelancers, and what to automate first.",
    h1: "The best virtual assistant for roofers: what to hire, what to automate",
    lede: "You're estimating all day, updating the CRM at night and chasing adjusters on Sunday. A virtual assistant can take part of that off you, but only part. Here's what a roofing VA does well, what software does better, and how to hire one without losing a month.",
    eyebrow: "Roofing virtual assistants", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Automate the repetitive half first.",
    content: `
<div class="callout"><p><strong>Short version:</strong> a roofing virtual assistant is best at back-office work that needs judgment but not a ladder: scheduling, CRM updates, permit packages, supplement paperwork and follow-up calls. It's weak at catching every phone call, because a person works shifts and takes one call at a time. Automate the repetitive parts first (text-back, reminders, follow-ups, review requests), put AI or an answering service on the phone, and then hire a VA for what's left.</p></div>

<h2>"Virtual assistant" means three different things</h2>
<p>When a roofer searches for a virtual assistant, they usually mean one of these. They solve different problems, so be clear which one you need before you shop.</p>
<table>
<thead><tr><th>What it is</th><th>What it does</th><th>What it isn't</th></tr></thead>
<tbody>
<tr><td>Remote human VA</td><td>A person working a set number of hours for you, from home or an agency office, often in another country</td><td>Not available every hour, and not several people at once</td></tr>
<tr><td>AI receptionist or AI assistant</td><td>Software that answers calls, texts and web chats, asks your questions and books inspections</td><td>Not a person. It follows rules and can be wrong, so someone reviews it.</td></tr>
<tr><td>Answering service</td><td>A call center whose agents answer your calls by your script</td><td>Not someone who works inside your CRM or chases your supplements</td></tr>
</tbody>
</table>
<p>The common mistake is hiring a human VA to "answer the phones" and finding out in the first storm that one person in one time zone can't cover a phone that rings 40 times before lunch.</p>

<h2>What a roofing VA is good at</h2>
<table>
<thead><tr><th>Task</th><th>Good fit for a VA?</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Scheduling inspections and installs</td><td>Yes</td><td>Needs access to your calendar and clear rules on drive time and crew capacity</td></tr>
<tr><td>CRM and production board updates</td><td>Yes</td><td>AccuLynx, JobNimbus, Roofr or whatever you use. Give them their own login with limited permissions.</td></tr>
<tr><td>Supplement and insurance paperwork</td><td>Yes, with limits</td><td>Organizing photos, measurements and documents, and tracking adjuster follow-ups. Negotiating a claim for a homeowner can count as public adjusting in some states, so check your state's rules and keep the VA in a support role.</td></tr>
<tr><td>Permit packages</td><td>Yes</td><td>Gathering forms, tracking approvals, scheduling final inspections</td></tr>
<tr><td>Material orders and delivery confirmations</td><td>Yes</td><td>Works best with a written checklist per job</td></tr>
<tr><td>Estimate follow-up calls</td><td>Yes</td><td>A real conversation with a homeowner who went quiet often beats one more automated text</td></tr>
<tr><td>Invoice and balance follow-up</td><td>Yes</td><td>Polite, persistent, on a schedule</td></tr>
<tr><td>Answering every inbound call</td><td>Partly</td><td>Fine in their shift. Not at night, not during a surge, not when they're on another call.</td></tr>
<tr><td>Estimating in Xactimate or from measurements</td><td>Depends</td><td>Some VAs are trained estimators. Check their work against yours for a month before you trust it.</td></tr>
</tbody>
</table>

<h2>VA vs AI receptionist vs office manager</h2>
<table>
<thead><tr><th></th><th>Remote VA</th><th>AI receptionist</th><th>In-house office manager</th></tr></thead>
<tbody>
<tr><td>Phone coverage</td><td>Their shift, one call at a time</td><td>24/7, several calls at once</td><td>Office hours, one call at a time</td></tr>
<tr><td>Back-office work</td><td>Strong</td><td>Weak (it answers and books, it doesn't chase paperwork)</td><td>Strong</td></tr>
<tr><td>Knows your local area and customers</td><td>Learns over months</td><td>Knows what you write down</td><td>Best</td></tr>
<tr><td>Storm surge</td><td>Overwhelmed fast</td><td>Handles the volume, hands over the hard ones</td><td>Overwhelmed fast</td></tr>
<tr><td>Cost shape</td><td>Hourly, fixed hours</td><td>Monthly plus minutes</td><td>Salary, taxes, benefits</td></tr>
<tr><td>Management time</td><td>Training, checklists, weekly check-ins</td><td>Setup, then reviewing conversations</td><td>Normal employee management</td></tr>
</tbody>
</table>
<p>Read it this way: AI covers the phone, a VA covers the paperwork, and an office manager covers both in the daytime once you can afford one. Many growing roofers run AI on the phone plus a part-time VA long before they hire a full-time office person.</p>

<h2>Offshore agencies vs freelancers vs US-based</h2>
<p>As of December 2026, here's what two agencies that market roofing VAs say on their own pages:</p>
<ul>
<li><strong>${STEALTH()}</strong> lists inquiries and inspection booking, estimate follow-up, crew calendars, storm-claim paperwork, invoicing and review requests. It says VAs start at $10 an hour, roughly $1,600 a month for a 40-hour week.</li>
<li><strong>${VAMASTERS()}</strong> lists lead handling, scheduling, estimate admin, crew and permit coordination, invoicing and insurance restoration support. It recruits from a pool of Filipino applicants and lists $6.50 to $10 an hour for office work and $8 to $14 an hour for supplement or estimating support.</li>
</ul>
<p>Freelance marketplaces such as Upwork and Fiverr have individual roofing VAs too, some of whom price supplement work as a percentage of the approved increase. Read those terms carefully.</p>
<table>
<thead><tr><th>Route</th><th>Upside</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Offshore agency</td><td>They recruit, replace people who leave and handle payroll</td><td>Time zone overlap, agency markup, who actually trains them on roofing</td></tr>
<tr><td>Freelancer</td><td>Lower cost, direct relationship, can find real roofing experience</td><td>No backup when they're sick or quit, uneven quality, contracts and data handling are on you</td></tr>
<tr><td>US-based VA</td><td>Same time zones, knows how US insurance claims and permits feel</td><td>Higher hourly cost</td></tr>
</tbody>
</table>
<p>Whichever you choose: give the VA their own logins, never your password. Turn on two-factor sign-in, give them only the CRM permissions they need, and keep payment details and homeowner insurance documents in systems you control.</p>

<h2>Automate these before you hire anyone</h2>
<p>Paying a person to send the same text 30 times a day is the expensive way to do it. These run on their own once they're set up, and they free a VA (or you) for the work that needs a brain:</p>
<ol>
<li><strong>Missed-call text-back.</strong> Every missed caller gets a text in seconds. See <a href="/marketing/roofing/missed-call-text-back">missed-call text-back for roofers</a>.</li>
<li><strong>Inspection confirmations and reminders.</strong> Sent automatically when the inspection is booked and the day before.</li>
<li><strong>Estimate follow-ups.</strong> A short sequence that stops the moment the homeowner replies.</li>
<li><strong>Review requests.</strong> Sent to every customer when the job is marked done.</li>
<li><strong>Form leads into the CRM.</strong> Website forms, Facebook leads and web chat go straight into one list with the source attached, no copy and paste.</li>
<li><strong>Phone overflow and after hours.</strong> An AI receptionist answers and books, so the VA isn't the only thing between a storm lead and voicemail.</li>
</ol>
<p>Wording for most of these is in our <a href="/guides/roofing-text-message-templates">roofing text message templates</a>.</p>

<h2>Questions to ask a VA agency or freelancer</h2>
<ul>
<li><strong>Have they worked for a roofing company before,</strong> and in which software? Ask for a short sample task in yours.</li>
<li><strong>Who covers when they're sick or quit?</strong> An agency should replace them. A freelancer usually can't.</li>
<li><strong>What hours overlap with yours,</strong> and can they flex during storm season?</li>
<li><strong>How do they handle your data?</strong> Separate logins, no saved passwords on shared computers, and what happens to your files when the contract ends.</li>
<li><strong>What's the notice period and minimum term?</strong> Month to month is easier to walk away from.</li>
<li><strong>Is pricing hourly, monthly or a percentage?</strong> Percentage-of-supplement deals can add up fast on big storm jobs.</li>
</ul>

<h2>How to hire and start a roofing VA</h2>
<ol>
<li><strong>Write down the job before you post it.</strong> List the tasks from the table above that you want gone, and how many hours a week each takes you now.</li>
<li><strong>Record yourself doing each task once.</strong> A screen recording of you booking an inspection or building a permit package beats any written manual.</li>
<li><strong>Start with one task.</strong> Scheduling or CRM cleanup is a good first week. Add supplements only after they've proven accurate.</li>
<li><strong>Set a scorecard.</strong> Inspections booked, follow-ups done, errors found. Check it weekly for the first two months.</li>
<li><strong>Agree on overlap hours.</strong> If they're overseas, decide which of your hours they must be online, especially during storm season.</li>
<li><strong>Decide what they may never say.</strong> No promises about insurance, no prices without an estimate, no comments on another contractor's work.</li>
</ol>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Hiring a VA as your only phone coverage.</strong> One person can't absorb a storm surge or cover 2 a.m.</li>
<li><strong>Handing over everything on day one.</strong> Errors in supplements and schedules cost real money. Build up.</li>
<li><strong>Sharing your own login.</strong> When they leave, you have to change everything. Separate accounts from the start.</li>
<li><strong>Letting a VA argue claims with adjusters for homeowners.</strong> Check your state's rules on public adjusting first.</li>
<li><strong>Paying a person to do what software does free.</strong> Reminders and follow-up texts shouldn't take anyone's hours.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We don't supply human VAs. We set up and run the parts that shouldn't need one: <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a> ({{PRICE:ai}}), missed-call text-back ({{PRICE:textback}}), and the CRM with reminders, estimate follow-ups and review requests (<a href="/marketing/roofing/crm-automation">CRM automation for roofers</a>, {{PRICE:crm}}). If you still want a VA for supplements and permits, they'll work in a tidier system. Call our demo line at {{DEMO}} to hear the AI side.</p>`,
    faq: [
      [`What does a virtual assistant do for a roofing company?`, `Scheduling inspections and installs, updating the CRM, building permit packages, organizing supplement paperwork, following up on estimates and invoices, and answering calls during their shift.`],
      [`How much does a roofing virtual assistant cost?`, `It depends on where they're based. As of December 2026, Stealth Agents said its VAs start at $10 an hour and VA Masters listed $6.50 to $14 an hour depending on the work. US-based VAs cost more. Freelancers set their own rates.`],
      [`Should a roofer hire a VA or use an AI receptionist?`, `For phones, AI covers more: 24/7 and several calls at once. For back-office work like permits, supplements and CRM updates, a VA is better. Many roofers use both.`],
      [`Can a virtual assistant handle insurance supplements?`, `They can organize photos, measurements and documents and track adjuster follow-ups. Negotiating a claim for a homeowner may count as public adjusting in some states, so check your state's rules and keep the VA in a support role.`],
      [`Is an offshore VA a good idea for a roofing company?`, `It can be, for back-office work. Agree on overlap hours, train them on your process, start with one task and use separate logins with limited permissions.`],
      [`What should I automate before hiring a VA?`, `Missed-call text-back, inspection reminders, estimate follow-ups, review requests and getting form leads into your CRM. These run on their own once set up.`],
    ],
  },

  // ------------------------------------------------------------------ AI TEXTING
  {
    slug: "ai-texting-for-roofers",
    path: "/guides/ai-texting-for-roofers",
    title: "AI Texting for Roofers: Reply, Book and Follow Up by Text",
    description: "AI texting for roofers: how an AI SMS assistant answers leads by text and web chat, books inspections, follows up, stays compliant and knows when to hand over.",
    h1: "AI texting for roofers: an SMS assistant that books inspections",
    lede: "Homeowners text from work, send photos of the damage at 10 p.m. and fill in your web form while you're on a roof. An AI texting assistant can reply in seconds, ask the right questions and book the inspection. Here's how it works, how to set it up and where a person has to take over.",
    eyebrow: "AI texting for roofers", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every text answered in seconds?",
    content: `
<div class="callout"><p><strong>Short version:</strong> AI texting for roofers means an assistant that replies to leads by text, web chat and social messages, asks your intake questions, books inspections into your calendar and follows up until the homeowner answers. It needs a registered texting number (A2P 10DLC), clear rules about what it may say, and a person who reads the conversations. It should never quote prices, promise insurance coverage or judge whether a roof is safe.</p></div>

<h2>Why texting matters so much for roofers</h2>
<p>A lot of roofing leads never start as a phone call. The homeowner is at work and can't talk. They found you on Facebook at night. They filled in the form on your site and want to send photos. After a missed call, your text-back message starts a text conversation too.</p>
<p>Those leads go cold the same way calls do: the first roofer who replies with something useful tends to get the inspection. The trouble is that texts arrive while you're measuring a roof, and a text answered three hours later is often answered after someone else booked them. Google also switched off chat in Business Profiles on July 31, 2024, so text and web chat on your own number and site matter more.</p>

<h2>What an AI texting assistant does</h2>
<ul>
<li><strong>Replies in seconds</strong> to missed-call texts, web chat, website forms, and Facebook and Instagram messages.</li>
<li><strong>Asks your intake questions:</strong> address, what happened, is water coming in, roof age and type if they know, have they called their insurer.</li>
<li><strong>Asks for photos</strong> of the damage or the ceiling stain, which helps you sort urgent jobs.</li>
<li><strong>Answers common questions</strong> from what you've written down: towns you cover, services, whether you work with insurance claims, how long an inspection takes.</li>
<li><strong>Books the inspection</strong> into the slots you allow, and sends a confirmation.</li>
<li><strong>Follows up</strong> when the homeowner goes quiet, and stops as soon as they reply.</li>
<li><strong>Hands over</strong> to you or the office when the conversation hits one of your rules.</li>
</ul>
<p>As one example of how this works in practice, ${HL_BOT()} says its Conversation AI bots can run on SMS, Facebook, Instagram, WhatsApp and web chat, and its ${HL_BOOK()} checks the calendar, suggests open times and books the slot the contact picks (as of December 2026).</p>

<h2>What a good thread looks like</h2>
<p>A missed call at 6:40 p.m., the night after a hailstorm:</p>
<ul>
<li><strong>You (auto):</strong> Hi, this is Summit Roofing. Sorry we missed your call. What's going on with your roof, and what's the address?</li>
<li><strong>Homeowner:</strong> Hail last night, there are dents on the gutters and I think some shingles are damaged. 412 Elm St.</li>
<li><strong>AI:</strong> Thanks. Is any water coming inside right now?</li>
<li><strong>Homeowner:</strong> No, nothing inside.</li>
<li><strong>AI:</strong> Good. We can come out for a free inspection. I have Thursday at 9 a.m. or 1 p.m. Which works? If you can, send a photo of the gutters too.</li>
<li><strong>Homeowner:</strong> 1 works. Will insurance cover it?</li>
<li><strong>AI:</strong> That's up to your insurance company. We do work with insurance claims, and the inspector will document any damage they find. You're booked for Thursday at 1 p.m. at 412 Elm St. You'll get a reminder the day before.</li>
</ul>
<p>Notice what it didn't do: no price, no promise about the claim, no "your roof definitely needs replacing." Swap in your own inspection policy (free or paid) and wording.</p>

<h2>Where a person must step in</h2>
<table>
<thead><tr><th>Situation</th><th>What the AI should do</th></tr></thead>
<tbody>
<tr><td>Water coming in, tree on the house, anything about safety</td><td>Tell them to get out and call 911 if anyone is in danger, then alert your on-call person right away</td></tr>
<tr><td>Asks for a price</td><td>Explain that pricing needs an inspection, or state your inspection fee. No ballparks unless you've written one it may give.</td></tr>
<tr><td>Coverage, deductibles, "will insurance pay?"</td><td>Say that's up to their insurer and offer the inspection</td></tr>
<tr><td>Angry customer, complaint, warranty issue</td><td>Apologize, collect the details and hand to you. No arguing, no admitting fault.</td></tr>
<tr><td>Commercial or multi-building job</td><td>Collect contact details and hand to you or your commercial estimator</td></tr>
<tr><td>Anything it isn't sure about</td><td>Say someone will follow up, and flag it</td></tr>
</tbody>
</table>
<p>The assistant can still get things wrong, so read the conversations. In the first month, read all of them. After that, skim a sample every week and fix the instructions where it stumbled.</p>

<h2>How to set it up, step by step</h2>
<ol>
<li><strong>Register your texting number.</strong> Business texting from software on a local number needs A2P 10DLC registration, or carriers block or filter your messages. Our <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC guide for contractors</a> explains what you need.</li>
<li><strong>Write the facts it may use.</strong> Towns you serve, services you offer and don't, your inspection policy, your hours, whether you work with insurance claims, financing if you offer it.</li>
<li><strong>Write what it must never say.</strong> Prices, coverage, legal advice, comments on other roofers, guarantees on timelines.</li>
<li><strong>Set the booking rules.</strong> Which calendar, which slots, how far ahead, and how many inspections per day in storm week.</li>
<li><strong>Set the hand-over rules.</strong> Use the table above, and add who gets alerted and how (text, app notification, call).</li>
<li><strong>Connect every channel.</strong> Text-back, web chat, website forms, Facebook and Instagram, so all of it lands in one inbox. See <a href="/marketing/roofing/unified-inbox">one inbox for roofers</a>.</li>
<li><strong>Test it like a homeowner.</strong> Text it a leak, a hail question, a price question and a complaint. Fix what it gets wrong before you switch it on.</li>
</ol>

<h2>The texting rules you can't skip</h2>
<ul>
<li><strong>Replying is not marketing.</strong> Answering someone who just called or texted you about their roof is a service conversation. Adding them to promotions is different and needs their permission.</li>
<li><strong>Honor every opt-out</strong>, however it's worded: stop, quit, cancel, unsubscribe. Good software does this automatically.</li>
<li><strong>Identify yourself.</strong> Your company name in the first message.</li>
<li><strong>Mind the hour.</strong> Replies to a homeowner who texted you at 10 p.m. are fine. Promotional texts are another matter: ${ECFR_TCPA()} limit solicitations to 8 a.m. to 9 p.m. local time, and some states are stricter.</li>
<li><strong>Don't text bought lists.</strong> Storm-season blasts to lists you bought are marketing without consent, and carriers filter them.</li>
</ul>
<p>This is general information, not legal advice. Check your state's rules before any marketing texts.</p>

<h2>AI texting vs plain text-back vs a person</h2>
<table>
<thead><tr><th></th><th>Plain text-back</th><th>AI texting assistant</th><th>Person texting</th></tr></thead>
<tbody>
<tr><td>First reply</td><td>Seconds</td><td>Seconds</td><td>When they're free</td></tr>
<tr><td>Carries the conversation</td><td>No, one message</td><td>Yes, asks questions and books</td><td>Yes</td></tr>
<tr><td>Nights and storm surges</td><td>Sends the first text only</td><td>Handles many at once</td><td>Falls behind</td></tr>
<tr><td>Judgment on hard cases</td><td>None</td><td>Follows rules, hands over</td><td>Best</td></tr>
</tbody>
</table>
<p>For the basics of the first message, see <a href="/guides/how-missed-call-text-back-works">how missed-call text-back works</a>.</p>

<h2>What to measure once it's running</h2>
<ul>
<li><strong>Reply rate:</strong> how many leads answer the first message. If it's low, the first text is too long or doesn't name your company.</li>
<li><strong>Booked from text:</strong> inspections booked inside a text or chat conversation, without a call.</li>
<li><strong>Hand-overs:</strong> how often the AI passes to a person, and why. Repeated hand-overs on the same question mean it needs a written answer.</li>
<li><strong>Time to human reply</strong> after a hand-over. The AI buys you minutes, not hours.</li>
<li><strong>Opt-outs and complaints:</strong> a rise usually means too many follow-ups or messages that sound pushy.</li>
</ul>
<p>Check these monthly. Most of the gains come from small edits to the first message and the follow-up timing.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Switching it on without written rules.</strong> An assistant without a "never say" list will eventually say something you regret.</li>
<li><strong>Letting it chase forever.</strong> Three or four follow-ups, then stop. Endless nudges lead to opt-outs and complaints.</li>
<li><strong>Skipping registration.</strong> Unregistered messages get blocked, and you won't always know.</li>
<li><strong>Sounding like a robot.</strong> Short messages, plain words, your company name. No walls of text.</li>
<li><strong>Nobody reading the threads.</strong> The AI handles volume. You still own the customer.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We set up AI texting and web chat for roofers inside the CRM we run for you: registration handled, rules written with you, inspections booked into your calendar, follow-ups that stop when the homeowner replies, and every conversation in one inbox on your phone. Missed-call text-back is {{PRICE:textback}}. AI answering for calls is {{PRICE:ai}}. Call our demo line at {{DEMO}} to hear the phone side.</p>`,
    faq: [
      [`What is AI texting for roofers?`, `An assistant that replies to leads by text, web chat and social messages, asks your intake questions, books inspections and follows up. It works from your business number and hands hard conversations to a person.`],
      [`Can an AI text assistant book roof inspections?`, `Yes, if it's connected to your calendar. It offers open slots, books the one the homeowner picks and sends a confirmation and reminder.`],
      [`Do I need A2P 10DLC registration for AI texting?`, `Yes, if you text customers from software on a local 10-digit number. Unregistered messages are blocked or filtered by carriers.`],
      [`Is it legal to have AI text my leads?`, `Replying to someone who contacted you about their roof is generally a service conversation. Marketing texts need permission, every opt-out must be honored, and state rules vary. This is general information, not legal advice.`],
      [`What should an AI texting assistant never say to a roofing lead?`, `Prices it can't stand behind, anything about what insurance will pay, judgments about whether a roof is safe, and comments about other contractors.`],
      [`Will homeowners know they're texting with AI?`, `Many will guess. Keep the messages short and honest, and hand over to a person whenever they ask for one.`],
    ],
  },

  // ------------------------------------------------------------------ TEXT TEMPLATES
  {
    slug: "roofing-text-message-templates",
    path: "/guides/roofing-text-message-templates",
    title: "Roofing Text Message Templates: Copy-Ready and Compliant",
    description: "Roofing text message templates to copy: missed calls, new leads, inspection reminders, estimate follow-ups, storm check-ins and payment reminders.",
    h1: "Roofing text message templates you can copy today",
    lede: "Most roofing texts are the same dozen messages sent a thousand times. Write them once, well, and every lead hears from you fast and the same way. Here are the templates, grouped by the moment you'd send them, plus the rules that keep your number from being blocked.",
    eyebrow: "Roofing text templates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want these sent automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> keep roofing texts short, put your company name in the first message, ask one question at a time and always give a next step. Service texts (replies, confirmations, reminders) go to anyone who contacted you about a job. Marketing texts (storm check-ins, offers) go only to people who agreed to them, with opt-out wording. Copy the templates below and replace the [brackets].</p></div>

<h2>Five rules before you copy anything</h2>
<ol>
<li><strong>Name yourself.</strong> "This is Dave at Summit Roofing" in the first message. Unknown numbers get ignored.</li>
<li><strong>One question per text.</strong> "What's the address?" gets an answer. A paragraph of questions gets a call to the next roofer.</li>
<li><strong>Keep it under 160 characters when you can.</strong> Longer texts are split into parts and billed as several. Emojis and some special characters shrink each part to 70 characters.</li>
<li><strong>Service vs marketing.</strong> Replies, confirmations, reminders and invoices are service texts. Anything promotional, including a storm check-in to past customers, needs their permission first.</li>
<li><strong>Register your number.</strong> Texting from software on a local number needs A2P 10DLC registration. See our <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC guide</a>.</li>
</ol>

<h2>Missed-call text-back</h2>
<p><strong>Normal week:</strong></p>
<blockquote><p>Hi, this is [Name] at [Company]. Sorry I missed your call, I'm on a roof. What can I help with, and what's the address?</p></blockquote>
<p><strong>After a storm:</strong></p>
<blockquote><p>Hi, this is [Company]. We're getting a lot of calls after [yesterday's] storm. Reply with your address and whether water is coming inside, and we'll get you on the inspection list.</p></blockquote>
<p><strong>After hours:</strong></p>
<blockquote><p>Thanks for calling [Company]. We're closed for the night. If water is coming inside, reply LEAK and we'll call you. Otherwise reply with your address and we'll be in touch at [7 a.m.].</p></blockquote>
<p>Only offer the LEAK option if someone will actually call back tonight. More wording by trade is in <a href="/guides/missed-call-text-back-examples-by-trade">missed-call text-back examples</a> and the <a href="/tools/missed-call-text-templates">missed-call text template tool</a>.</p>

<h2>New web or Facebook lead</h2>
<blockquote><p>Hi [First name], this is [Name] at [Company]. Got your request about your roof. Is anything leaking right now, or are you looking for an inspection or a quote?</p></blockquote>
<blockquote><p>Thanks. I can come out [Thursday at 9 a.m. or 1 p.m.]. Which works best? Feel free to text me photos in the meantime.</p></blockquote>

<h2>Inspection confirmation and reminders</h2>
<p><strong>Right after booking:</strong></p>
<blockquote><p>You're booked: roof inspection [Thu, Mar 12] at [1 p.m.], [412 Elm St]. [Name] will inspect and take photos. Reply C to confirm or R to reschedule.</p></blockquote>
<p><strong>Day before:</strong></p>
<blockquote><p>Reminder from [Company]: [Name] will be at [412 Elm St] tomorrow at [1 p.m.] for your roof inspection. No need to be on the roof, just make sure we can reach the yard. Reply R to reschedule.</p></blockquote>
<p><strong>On the way:</strong></p>
<blockquote><p>[Name] from [Company] is on the way, about [20] minutes out. Look for the white truck with our logo.</p></blockquote>

<h2>Reschedules and no-shows</h2>
<p><strong>Homeowner asks to reschedule:</strong></p>
<blockquote><p>No problem, [First name]. I can do [Friday at 10 a.m.] or [Monday at 2 p.m.]. Which is better?</p></blockquote>
<p><strong>Nobody home at the inspection:</strong></p>
<blockquote><p>Hi [First name], [Name] from [Company] here. I'm at [412 Elm St] for your inspection but couldn't reach anyone. I can inspect the roof from outside and send you photos, or we can pick a new time. Which do you prefer?</p></blockquote>
<p>Only offer the outside inspection if your process allows it without the homeowner present.</p>

<h2>Estimate follow-ups</h2>
<p>Roofing estimates get compared for days or weeks. A polite sequence that stops as soon as the homeowner replies keeps you in the running.</p>
<table>
<thead><tr><th>When</th><th>Text</th></tr></thead>
<tbody>
<tr><td>Same day</td><td>Hi [First name], your estimate from [Company] is in your email. The photos from your roof are attached too. Any questions, just text me here.</td></tr>
<tr><td>Day 2</td><td>Hi [First name], did the estimate make sense? Happy to walk you through the options on a quick call.</td></tr>
<tr><td>Day 7</td><td>Hi [First name], checking in on your roof estimate. Our install schedule is filling for [month]. Want me to hold a date?</td></tr>
<tr><td>Day 14</td><td>Hi [First name], still thinking it over? If you got other quotes, I'm glad to go through them side by side.</td></tr>
<tr><td>Day 30</td><td>Hi [First name], last check-in from me on your roof. If now isn't the time, no problem. I'm here when you're ready.</td></tr>
</tbody>
</table>
<p>Only say the schedule is filling if it is. More on the follow-up side in <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.</p>

<h2>Insurance job steps</h2>
<p>Keep these factual. Never promise what the insurer will pay.</p>
<blockquote><p>Hi [First name], a reminder that your adjuster visit is [Tue] at [10 a.m.]. [Name] from our team plans to be there to point out the damage we documented.</p></blockquote>
<blockquote><p>Hi [First name], when you get the decision letter from your insurance company, could you text us a photo of it? That helps us plan the next step with you.</p></blockquote>

<h2>Contract signed</h2>
<blockquote><p>Thanks for choosing [Company], [First name]. Your signed contract is in your email. Next step: we'll [order materials and] text you an install date within [3 business days].</p></blockquote>

<h2>Install day</h2>
<blockquote><p>Your install is set for [Mon, Apr 6]. Materials arrive [Fri]. Please move cars out of the driveway and anything fragile off the walls inside. Crew arrives around [7 a.m.].</p></blockquote>
<blockquote><p>Weather update from [Company]: rain is forecast for [Monday], so we're moving your install to [Wednesday]. Reply if that doesn't work and we'll find another day.</p></blockquote>
<blockquote><p>Your roof is done. The crew ran a magnet sweep for nails, but let us know if you find anything we missed. Your final walkthrough photos are in your email.</p></blockquote>

<h2>Review request</h2>
<p>Ask every customer, the same way, for Google. No filtering out unhappy customers first and no rewards for reviews: Google's policies don't allow either, and the FTC's rule bans rewards tied to positive reviews.</p>
<blockquote><p>Thanks for choosing [Company], [First name]. If you have a minute, a Google review helps other homeowners find us: [link]. Thank you!</p></blockquote>
<p>More options are in our <a href="/tools/review-request-templates">review request templates</a>.</p>

<h2>Payment reminders</h2>
<table>
<thead><tr><th>When</th><th>Text</th></tr></thead>
<tbody>
<tr><td>Invoice sent</td><td>Hi [First name], your invoice from [Company] for [$X] is here: [pay link]. Thanks again for your business.</td></tr>
<tr><td>Due tomorrow</td><td>Friendly reminder that your [Company] invoice for [$X] is due tomorrow. Pay here: [link]. Questions? Just reply.</td></tr>
<tr><td>7 days past due</td><td>Hi [First name], your [Company] invoice for [$X] is now past due. Can you pay today, or should we set up a payment date? [link]</td></tr>
</tbody>
</table>
<p>Keep past-due messages calm and private. Anything beyond a reminder is a phone call, not a text.</p>

<h2>Storm check-in to past customers (opted in only)</h2>
<p>This is a marketing message, even though it's helpful. Send it only to customers who agreed to receive texts from you, and include opt-out wording. No scare tactics: don't tell people their roof is damaged when you haven't seen it.</p>
<blockquote><p>Hi [First name], it's [Company]. Checking in after [Tuesday's] hail in [town]. If you notice leaks or damage, reply here and we'll put you first on our inspection list. Reply STOP to opt out.</p></blockquote>
<p><strong>Annual roof check (opted in only):</strong></p>
<blockquote><p>Hi [First name], it's been a year since we [replaced your roof]. Want a free check before storm season? Reply YES and we'll book it. Reply STOP to opt out.</p></blockquote>
<p>Promotional texts should go out during the day: ${ECFR_TCPA()} limit solicitations to 8 a.m. to 9 p.m. local time, and some states are stricter.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Texting storm offers to everyone in your phone.</strong> Only past customers who opted in. Never bought lists.</li>
<li><strong>Long first messages.</strong> Ask one thing. Get the reply. Then the next thing.</li>
<li><strong>Fake urgency.</strong> "Only two spots left" when you have twenty erodes trust fast.</li>
<li><strong>Insurance promises.</strong> "Your insurance will cover this" isn't yours to say.</li>
<li><strong>No opt-out on marketing texts.</strong> Add "Reply STOP to opt out" and honor it, however they word it.</li>
<li><strong>Sending by hand.</strong> Copying these one by one at night is how messages get skipped. Automate them.</li>
</ul>
<p>Templates for other trades and moments are in our <a href="/tools/contractor-text-templates">contractor text templates</a>.</p>

<h2>How we can do it for you</h2>
<p>We load these into the CRM we run for you, so confirmations, reminders, estimate follow-ups and review requests go out by themselves and stop when the homeowner replies. Missed-call text-back is {{PRICE:textback}}. The full follow-up system is part of <a href="/marketing/roofing/crm-automation">CRM automation for roofers</a>, {{PRICE:crm}}. We also handle texting registration. Want to hear how calls are handled? Our demo line is {{DEMO}}.</p>`,
    faq: [
      [`What should a roofer text after a missed call?`, `Your name and company, a short apology and one question: "Hi, this is Dave at Summit Roofing. Sorry I missed your call, I'm on a roof. What can I help with, and what's the address?"`],
      [`Can I text past customers after a storm?`, `Only those who agreed to receive texts from you, with opt-out wording. Keep it helpful, not scary, and never claim their roof is damaged before you've seen it.`],
      [`How long should a roofing text message be?`, `Under 160 characters when possible. Longer texts are split into several parts, and emojis shrink each part to 70 characters.`],
      [`How many times should I follow up on a roofing estimate by text?`, `A sequence of four or five over about a month works well: same day, day 2, day 7, day 14 and day 30. Stop as soon as the homeowner replies.`],
      [`Do I need permission to text roofing leads?`, `Replying about a job someone contacted you about is a service conversation. Marketing texts need their permission, and every opt-out must be honored. Your texting number also needs A2P 10DLC registration.`],
      [`Can I offer a discount for a Google review by text?`, `No. Google's policies don't allow rewards for reviews, and the FTC's rule bans rewards tied to positive reviews. Ask every customer the same way, with no incentive.`],
    ],
  },

  // ------------------------------------------------------------------ PHONE SCRIPT
  {
    slug: "roofing-phone-script",
    path: "/guides/roofing-phone-script",
    title: "Roofing Phone Script: Inbound Calls, Storms and Leaks",
    description: "A roofing phone script for inbound calls: storm damage, active leaks, replacement quotes, insurance questions and price shoppers, plus what never to promise.",
    h1: "Roofing phone script for inbound calls",
    lede: "Whoever answers your phone decides whether a homeowner books with you or calls the next roofer. Here's a script for the calls a roofing company actually gets, word for word, with the questions to ask and the promises never to make.",
    eyebrow: "Roofing phone script", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Hear the script answered live.",
    content: `
<div class="callout"><p><strong>Short version:</strong> every roofing call follows the same path: greet with your company name, find out what happened and whether water is coming in, get the address and contact details, then book an inspection or route the emergency. Branch for active leaks, storm damage, replacement quotes, insurance questions and price shoppers. Never promise that insurance will pay, never quote a price without an inspection, and never call a roof safe or unsafe over the phone.</p></div>

<h2>The spine of every call</h2>
<p>Whoever answers, whether you, an office manager, a VA, a live service or an AI receptionist, follows these five steps. The branches below plug into step 2.</p>
<ol>
<li><strong>Greet:</strong> "Thanks for calling [Company], this is [Name]. How can I help?"</li>
<li><strong>Find out what happened:</strong> "What's going on with your roof?" Then: "Is any water coming inside right now?"</li>
<li><strong>Get the details:</strong> name, address, best number, and how they found you.</li>
<li><strong>Book or route:</strong> an inspection on the calendar, or the emergency rule.</li>
<li><strong>Confirm and close:</strong> repeat the date, time and address, and tell them what happens next.</li>
</ol>
<p>The single most important question is "Is any water coming inside right now?" It decides whether this is an emergency or an inspection.</p>

<h2>Branch 1: active leak</h2>
<p><strong>Caller:</strong> "Water is coming through my ceiling."</p>
<ul>
<li>"I'm sorry, let's get you help. Is anyone in danger, or is the ceiling sagging or the structure looking unsafe?"</li>
<li>If yes: "Please get everyone out of that area and call 911. I'll get your details to our team right now."</li>
<li>If no: "Where is the water coming in, and how much? A drip, or a steady stream?"</li>
<li>"If it's safe, put a bucket under it and move anything valuable away. Don't go up on the roof yourself."</li>
<li>Then your rule: "I'm sending this to our on-call person now. They'll call you within [30 minutes]." Or: "You're first on our list for [7 a.m.] tomorrow for an emergency tarp."</li>
</ul>
<p>Write your rule down: who's on call, how they're reached, what happens if they don't pick up, and whether you charge for emergency tarping.</p>

<h2>Branch 2: storm or hail damage, no leak</h2>
<p><strong>Caller:</strong> "We had hail last night. Can someone look at my roof?"</p>
<ul>
<li>"Absolutely. Is any water coming inside?" (If yes, go to branch 1.)</li>
<li>"What did you notice? Dents on gutters, shingles on the ground, damage to the siding or car?"</li>
<li>"Do you know roughly how old the roof is, and whether it's shingle, metal or something else?"</li>
<li>"Have you called your insurance company yet?" (Just note the answer. It isn't a qualifier.)</li>
<li>"We can come out for an inspection and photograph anything we find. I have [Thursday at 9 or 1]. Which works?"</li>
</ul>
<p>After a big storm, book by area: "We're in [neighborhood] on Thursday" keeps your inspector from driving across town between stops.</p>

<h2>Branch 3: replacement quote</h2>
<p><strong>Caller:</strong> "I need a quote for a new roof."</p>
<ul>
<li>"Happy to help. What's prompting it: age, leaks, selling the house, or something else?"</li>
<li>"About how old is the current roof, and how many stories is the house?"</li>
<li>"Are you thinking about the same material, or looking at options like metal?"</li>
<li>"Will anyone else be part of the decision? We like to go over the estimate with everyone together."</li>
<li>"The estimate is free and takes about [an hour]. I have [Tuesday at 4 or Wednesday at 10]."</li>
</ul>
<p>The "anyone else" question saves a wasted trip: an estimate given to one spouse often gets "we'll talk about it" and no answer.</p>

<h2>Branch 4: insurance question</h2>
<p><strong>Caller:</strong> "Will my insurance pay for a new roof?"</p>
<ul>
<li>"That's up to your insurance company and your policy, so I can't say. What we can do is inspect the roof and document any damage with photos, which you can share with your insurer."</li>
<li>"We [do / don't] work with insurance claims." (Say only what's true for you.)</li>
<li>"Would you like to book that inspection?"</li>
</ul>
<p>Don't comment on deductibles, coverage, or what a "good adjuster" will approve. Rules on contractors and insurance claims differ by state, and in some states a contractor can't negotiate a claim for a homeowner or waive a deductible. Check your state's rules and keep your script inside them.</p>

<h2>Branch 5: price shopper</h2>
<p><strong>Caller:</strong> "Just give me a ballpark for a 2,000 square foot house."</p>
<ul>
<li>"I wish I could, but two houses the same size can be very different: pitch, layers to tear off, decking, vents and material all change the price. That's why we measure first."</li>
<li>"The estimate is free and you'll have a written price [the same day]. Would [Tuesday or Wednesday] work?"</li>
<li>If you have a range you're comfortable giving, write it into the script with conditions. If not, don't let anyone improvise one.</li>
</ul>

<h2>Branch 6: existing customer or complaint</h2>
<p><strong>Caller:</strong> "You did my roof last year and now there's a stain on the ceiling."</p>
<ul>
<li>"I'm sorry to hear that. Let's get it looked at. Can I get your name and address so I can pull up your job?"</li>
<li>"When did you first notice it, and is it getting bigger or wet to the touch?"</li>
<li>"I'll get this to [owner or warranty contact] today and they'll call you by [time]."</li>
</ul>
<p>Never argue, never say it's not your fault, and never promise a free repair on the phone. Get the details to the right person fast.</p>

<h2>Other calls</h2>
<ul>
<li><strong>"Do you do [gutters / skylights / commercial]?"</strong> Answer from your real service list. If not, say so and, if you can, name someone who does.</li>
<li><strong>Solicitors and lead sellers:</strong> "Thanks, please email [address]," then end the call.</li>
<li><strong>Subcontractors looking for work after a storm:</strong> take a name and number for whoever handles crews.</li>
</ul>

<h2>The intake sheet</h2>
<table>
<thead><tr><th>Field</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Name, phone, email</td><td>To confirm, remind and follow up</td></tr>
<tr><td>Property address</td><td>Booking by area, and checking you serve it</td></tr>
<tr><td>Water coming in? (yes / no)</td><td>Emergency or inspection</td></tr>
<tr><td>What happened and when</td><td>Storm date, leak location, visible damage</td></tr>
<tr><td>Roof age and material, stories</td><td>Prepares the estimator</td></tr>
<tr><td>Insurance contacted? (yes / no / not sure)</td><td>Notes only, not a promise or a qualifier</td></tr>
<tr><td>Decision makers</td><td>Everyone present for the estimate</td></tr>
<tr><td>How they found you</td><td>Tells you which marketing works. See <a href="/marketing/roofing/call-tracking">call tracking for roofers</a>.</td></tr>
</tbody>
</table>

<h2>Never promise these</h2>
<ul>
<li>That insurance will pay, or how much.</li>
<li>That you'll cover or waive a deductible. That's illegal in some states.</li>
<li>A price without an inspection, unless it's written into your script.</li>
<li>That a roof is safe or unsafe, judged over the phone.</li>
<li>A same-day visit you don't have room for, especially after a storm.</li>
<li>Anything about another contractor's work.</li>
</ul>

<h2>Voicemail greeting (for when it still happens)</h2>
<blockquote><p>You've reached [Company]. We're on a roof or with a customer. If water is coming into your home, [press 1 / text LEAK to this number]. Otherwise leave your name, address and what's going on, or just hang up and we'll text you in a minute.</p></blockquote>
<p>Only promise the text if <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> is actually on.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Skipping the water question.</strong> An active leak booked for next Thursday is a lost customer and maybe a damaged house.</li>
<li><strong>Interrogating.</strong> Ask what you need to book. The rest the inspector can learn on site.</li>
<li><strong>Ending without a booking or a next step.</strong> "Someone will call you" with no time is how leads drift away.</li>
<li><strong>Different scripts for different people.</strong> You, the office, a VA and an AI should all follow the same branches.</li>
<li><strong>Never reviewing calls.</strong> Listen to a handful each week and update the script.</li>
</ul>
<p>Scripts for other trades are in our <a href="/tools/phone-scripts">phone scripts tool</a>.</p>

<h2>How we can do it for you</h2>
<p>Our <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a> runs this script on every call, 24/7, several calls at once, with your rules for leaks, insurance questions and hand-overs. It books inspections into your calendar and texts you a summary. It's {{PRICE:ai}}. Call our demo line at {{DEMO}} and try the "water through my ceiling" call yourself.</p>`,
    faq: [
      [`What should a roofing receptionist ask on the phone?`, `What happened, whether water is coming inside right now, the address, name and number, roof age and material if known, whether they've contacted insurance, who makes the decision, and how they found you.`],
      [`How should a roofer answer an active leak call?`, `Ask if anyone is in danger and tell them to call 911 if so. Then ask where the water is coming in, suggest a bucket and moving valuables, tell them not to go on the roof, and follow your on-call or emergency tarp rule.`],
      [`What should I say when a caller asks if insurance will pay?`, `That it's up to their insurer and their policy, that you can inspect and document any damage, whether you work with insurance claims, and then offer an inspection.`],
      [`Should a roofer give prices over the phone?`, `Generally no. Pitch, tear-off layers, decking and material change the price. Offer a free or set-fee estimate instead, unless you've written a range into your script.`],
      [`What should a roofer never promise on the phone?`, `That insurance will pay, that a deductible will be covered or waived, a price without an inspection, whether a roof is safe, or a visit time you can't keep.`],
      [`Can an AI receptionist follow a roofing phone script?`, `Yes. It follows the branches and rules you give it, books inspections and hands calls to a person when a rule says so. Test it with each branch before you rely on it.`],
    ],
  },

  // ------------------------------------------------------------------ LEAD RESPONSE TIME
  {
    slug: "roofing-lead-response-time",
    path: "/guides/roofing-lead-response-time",
    title: "Roofing Lead Response Time: Speed to Lead for Roofers",
    description: "Roofing speed to lead: why the first roofer to respond tends to win, how fast to reply to calls, forms and storm leads, and how a small crew gets there.",
    h1: "Roofing lead response time: how fast is fast enough?",
    lede: "A homeowner with hail damage calls three roofers, or fills in three forms, and books the first one who gets back with something useful. Here's what the research says about response time, the targets that make sense for roofing, and how a small crew hits them from a roof.",
    eyebrow: "Roofing speed to lead", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Reply to every roofing lead in seconds.",
    content: `
<div class="callout"><p><strong>Short version:</strong> respond to roofing leads in minutes, not hours. Answer calls live or with an AI receptionist, text back every missed call within a minute, and call form and social leads within five minutes. Then get an inspection on the calendar fast, because speed to the first reply only matters if it leads to a booked visit. A small crew gets there with automation, not by staring at a phone on a roof.</p></div>

<h2>Why the first roofer tends to win</h2>
<p>Think about the homeowner. After a storm, the whole street is calling roofers, and canvassers are knocking on doors. For a replacement, they collect a few quotes but tend to book the first estimates that are easy to get. In both cases, the roofer who gets back first, with something useful, gets the first look at the roof, and the first look often becomes the job.</p>
<p>The research isn't about roofing, but it points the same way. In "The Short Life of Online Sales Leads" (${HBR()}, March 2011), an audit of 2,241 US companies found that only 37% responded to a web lead within an hour, and firms that contacted a lead within an hour were nearly 7 times as likely to have a meaningful conversation with a decision maker as those that waited longer. Treat it as direction, not a promise: it measured web leads across many industries.</p>
<p>Closer to home, ${INVOCA26()} (July 2026, home-service calls) found that 52% of callers to home-service businesses spoke with a person, or 65% for calls longer than 15 seconds. And ${INVOCA_VM()} reported that fewer than 3% of callers pushed to voicemail leave a message. So a missed call usually isn't a message waiting. It's a homeowner calling the next roofer.</p>
<p>The general version of this, for every trade, is in our <a href="/guides/speed-to-lead-home-services">speed to lead guide</a>. This one is about the roofing side.</p>

<h2>Response targets for a roofing company</h2>
<table>
<thead><tr><th>Lead type</th><th>First response</th><th>Inspection booked</th></tr></thead>
<tbody>
<tr><td>Active leak call</td><td>Answered live, routed to on-call</td><td>Same day or first thing tomorrow</td></tr>
<tr><td>Storm damage call, no leak</td><td>Answered live, or text within 1 minute</td><td>On the first call, within a few days</td></tr>
<tr><td>Replacement quote call</td><td>Answered live, or text within 1 minute</td><td>On the first call, within a week</td></tr>
<tr><td>Website form or quote request</td><td>Text within 1 minute, call within 5</td><td>On that call</td></tr>
<tr><td>Facebook or Instagram message</td><td>Reply within 5 minutes in business hours</td><td>In the conversation</td></tr>
<tr><td>Shared lead from a lead service</td><td>Call within 5 minutes, text if no answer</td><td>On that call</td></tr>
<tr><td>Door-knock or canvass lead</td><td>Text that day with the inspection time</td><td>At the door, ideally</td></tr>
<tr><td>After-hours routine request</td><td>Acknowledged that night</td><td>Called back at opening</td></tr>
</tbody>
</table>
<p>Shared leads deserve special speed: if a lead service sends the same homeowner to several roofers, the first good call usually wins and the rest are leftovers.</p>

<h2>Measure where you are first</h2>
<p>Most roofers think they're faster than they are. For one week, track:</p>
<ul>
<li><strong>Answer rate:</strong> calls answered by a person or AI, divided by all calls (ignore very short calls and spam).</li>
<li><strong>Median first response:</strong> for forms and messages, the minutes between the lead arriving and your first reply. Use the median, because one 3-day miss skews an average.</li>
<li><strong>Time to inspection:</strong> days between first contact and the inspection.</li>
<li><strong>Missed calls by hour:</strong> they cluster. For most roofers it's mid-morning on roofs, lunch and after 5.</li>
</ul>
<p>Your phone system or call tracking shows most of this. Plug the numbers into our <a href="/tools/lead-response-calculator">lead response calculator</a> or the <a href="/tools/missed-call-calculator">missed call calculator</a> to see what slow responses are costing.</p>

<h2>How a small crew gets fast</h2>
<p>You can't answer from a roof and you shouldn't try. Build it so speed doesn't depend on you:</p>
<ol>
<li><strong>Set a ring order.</strong> Your phone, then the office or a second person, then AI or an answering service. Four rings each, not voicemail.</li>
<li><strong>Turn on missed-call text-back.</strong> Anything that slips through gets a text from your number in seconds. See <a href="/marketing/roofing/missed-call-text-back">missed-call text-back for roofers</a>.</li>
<li><strong>Put AI on overflow and after hours.</strong> It answers when you're busy or already on a call, books inspections and sends true emergencies to your on-call person. See <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a>.</li>
<li><strong>Send forms to a phone, not an inbox.</strong> Form leads should trigger an instant text to the homeowner and an alert to whoever's covering.</li>
<li><strong>One inbox for everything.</strong> Calls, texts, forms, Facebook and Instagram in one place on your phone, so nothing waits in an app nobody opened. See <a href="/marketing/roofing/unified-inbox">one inbox for roofers</a>.</li>
<li><strong>Give the first reply a next step.</strong> "Got it" is not a response. "I can inspect Thursday at 9 or 1, which works?" is.</li>
<li><strong>Follow up three times if you can't reach them.</strong> Call at 5 minutes, text at 1 hour, call again the next morning.</li>
</ol>

<h2>What slow response costs a roofer</h2>
<p>Roofing leads are worth more than most home-service leads, so slow replies cost more. Fixr puts ${FIXR_REPLACE("a full roof replacement at about $10,000")} on average, mostly $7,500 to $14,000 (February 2026), and ${FIXR_REPAIR("a roof repair at about $1,150")} (January 2026).</p>
<p>Example math, labeled as an example: say you get 60 leads a month and reply late to 10 of them. If slow replies lose half of those to faster roofers, and one in four of the lost leads would have become a replacement, that's about one replacement a month, roughly $10,000 at Fixr's average. Over a storm season it adds up to more than a year of any phone setup on this page. Put your own numbers in and the conclusion rarely changes: speed is the cheapest way to sell more roofs from the leads you already pay for.</p>

<h2>A day of leads, routed</h2>
<p>Here's how a one-crew roofing company with no full-time office can still reply in minutes:</p>
<table>
<thead><tr><th>Time</th><th>Lead</th><th>What happens</th></tr></thead>
<tbody>
<tr><td>7:40 a.m.</td><td>Web form: "hail last week, need inspection"</td><td>Instant text with two inspection times. Homeowner picks one by reply.</td></tr>
<tr><td>10:15 a.m.</td><td>Call while you're on a roof</td><td>Rings your phone, then AI answers, asks about water inside, books Thursday.</td></tr>
<tr><td>12:30 p.m.</td><td>Facebook message asking about metal roofs</td><td>Lands in the same inbox. You reply from the truck at lunch.</td></tr>
<tr><td>3:05 p.m.</td><td>Two calls at once</td><td>You take one. AI takes the other.</td></tr>
<tr><td>9:20 p.m.</td><td>"Water coming through the ceiling"</td><td>AI follows your emergency rule and calls your on-call number.</td></tr>
</tbody>
</table>
<p>Nobody stared at a phone all day, and every lead heard back in minutes.</p>

<h2>Fast and useful beats just fast</h2>
<p>An instant reply that says nothing can do more harm than a slower one that books the visit. The first response should:</p>
<ul>
<li>Use your company name and a real person's name if possible.</li>
<li>Ask the one question that matters most: is water coming in?</li>
<li>Offer specific inspection times, not "when are you free?"</li>
<li>Avoid promises about insurance, price or timelines you can't keep.</li>
</ul>
<p>Wording you can copy is in our <a href="/guides/roofing-text-message-templates">roofing text message templates</a> and the <a href="/guides/roofing-phone-script">roofing phone script</a>.</p>

<h2>Storm weeks change the math</h2>
<p>After hail, response time stretches for everyone. Your goal shifts from "answer in seconds" to "every caller hears from us in minutes and knows when we'll be there." Honest wait times work: "We're booking inspections in your area for Thursday" beats silence or a promise you'll break. Our <a href="/guides/roofing-storm-call-volume">storm call plan</a> covers triage and batch booking.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Calling back at the end of the day.</strong> By then the homeowner has talked to two other roofers.</li>
<li><strong>Letting forms sit in email.</strong> If nobody's phone buzzed, the lead isn't being worked.</li>
<li><strong>Measuring averages.</strong> Track the median and the misses, by hour.</li>
<li><strong>Fast but empty replies.</strong> Every first response offers a next step.</li>
<li><strong>Relying on one person.</strong> If speed depends on the owner checking a phone, it fails every day you're on a roof.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We set up the whole response chain for roofers: missed-call text-back ({{PRICE:textback}}), AI answering that books inspections and routes leaks ({{PRICE:ai}}), and one inbox with alerts on your phone. You talk to an owner, it's month to month, and we tune it with you before storm season. Call our demo line at {{DEMO}} to hear how fast a call gets answered.</p>`,
    faq: [
      [`How fast should a roofer respond to a lead?`, `Answer calls live or with AI, text back missed calls within a minute, and call form and social leads within five minutes. Then book the inspection on that first contact if you can.`],
      [`Does the first roofer to respond really win the job?`, `Not always, but often. Homeowners call several roofers after a storm and tend to book the first useful response. Research on web leads, such as the 2011 Harvard Business Review study, found much better contact rates for companies that responded within an hour.`],
      [`How can a small roofing crew respond fast while on roofs?`, `Set a ring order, turn on missed-call text-back, use AI answering for overflow and after hours, send form leads to a phone and keep every lead in one inbox.`],
      [`What should the first reply to a roofing lead say?`, `Your company name, a real question (is water coming inside?) and specific inspection times. Avoid promises about insurance or price.`],
      [`How do I measure my roofing lead response time?`, `For one week, track your answer rate, median minutes to first reply for forms and messages, days to inspection and missed calls by hour.`],
      [`Do roofing leads from lead services need a faster response?`, `Yes. When the same homeowner is sent to several roofers, the first good call usually wins, so call within five minutes and text if they don't answer.`],
    ],
  },

  // ------------------------------------------------------------------ STORM CALL VOLUME
  {
    slug: "roofing-storm-call-volume",
    path: "/guides/roofing-storm-call-volume",
    title: "How to Handle Roofing Calls After a Hail Storm: Surge Plan",
    description: "How to handle calls after a hail storm: a roofer's surge plan for overflow answering, leak triage, batch-booked inspections, text-back and past customers first.",
    h1: "How to handle roofing calls after a hail storm",
    lede: "The morning after hail, your phone rings more in an hour than in a normal week, and every caller wants someone today. Here's a surge plan you can set up now: who answers, which calls go first, how to book inspections in batches and how to keep past customers from waiting behind strangers.",
    eyebrow: "Storm call surges", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Be ready before the next storm.",
    content: `
<div class="callout"><p><strong>Short version:</strong> plan the surge before storm season. Put overflow answering in place (AI or a live service), switch text-back to a storm message, triage every caller by one question (is water coming inside?), handle active leaks first, book inspections in batches by neighborhood, and give past customers priority. Tell everyone an honest wait time, and never use scare tactics or promise what insurance will pay.</p></div>

<h2>Why storms break a roofer's phone</h2>
<p>Storm damage drives a huge share of roofing work. Insurance Business, reporting ${STORM_LOSSES("Insurance Information Institute figures in April 2026")}, said severe convective storms caused $51 billion in insured US losses in 2025, and that roofs account for an estimated 70% to 90% of insured residential catastrophe losses.</p>
<p>For a roofing company that means a whole area calls within the same day or two. Homeowners often call several roofers. Canvassers are on the same streets. A one-person office answers one call while ten more ring through to voicemail, and very few of those callers leave a message. The companies that come out of storm season with a full schedule are usually the ones that planned how to answer, not the ones with the most trucks.</p>

<h2>Before storm season: the setup checklist</h2>
<ul>
<li><strong>Overflow answering in place and tested.</strong> An AI receptionist that takes several calls at once, or a live service with enough agents on your account. Test both with two calls at once.</li>
<li><strong>A storm version of every message ready:</strong> phone greeting, text-back message, website banner, social post. Written now, switched on in minutes.</li>
<li><strong>Triage rules written down.</strong> Who's on call for active leaks, how they're reached, whether you do emergency tarping and what it costs.</li>
<li><strong>Inspection capacity decided.</strong> How many inspections each inspector can do per day, and which days go to which areas.</li>
<li><strong>Past-customer list cleaned</strong>, with who has agreed to receive texts from you.</li>
<li><strong>Texting number registered</strong> (A2P 10DLC), so storm-day texts aren't blocked. See the <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC guide</a>.</li>
<li><strong>Your minute or call allowance checked.</strong> Know what a storm month costs on your answering plan. The math is in <a href="/guides/roofing-answering-service-cost">roofing answering service costs</a>.</li>
</ul>

<h2>The first 48 hours: triage</h2>
<p>Every caller gets the same first question: "Is any water coming inside right now?" Then sort:</p>
<table>
<thead><tr><th>Tier</th><th>Situation</th><th>Response</th></tr></thead>
<tbody>
<tr><td>1. Danger</td><td>Tree through the roof, sagging ceiling, structure looks unsafe</td><td>Tell them to get out and call 911. Alert your on-call person.</td></tr>
<tr><td>2. Active leak</td><td>Water coming in now</td><td>Same-day tarp or first slot tomorrow, by your rule. Call back within the hour.</td></tr>
<tr><td>3. Past customer</td><td>Any damage concern from someone you've worked for</td><td>Priority inspection slot</td></tr>
<tr><td>4. Visible damage, no leak</td><td>Shingles down, dented gutters, hail marks</td><td>Batch inspection in their area within a few days</td></tr>
<tr><td>5. "Just want it checked"</td><td>No visible damage, neighbors got roofers out</td><td>Batch inspection in the next open area slot</td></tr>
<tr><td>6. Questions only</td><td>Insurance questions, price shopping, info</td><td>Answer what you can, offer an inspection, no promises</td></tr>
</tbody>
</table>
<p>The full wording for each of these calls is in our <a href="/guides/roofing-phone-script">roofing phone script</a>.</p>

<h2>Who answers what</h2>
<ul>
<li><strong>AI or live overflow</strong> answers every call it can't hand to a person, asks the triage question, books tiers 4 and 5 into area slots and routes tiers 1 and 2 by your rules.</li>
<li><strong>Missed-call text-back</strong> catches anything that still slips through, with the storm message.</li>
<li><strong>Your office or VA</strong> calls tier 2 back, confirms bookings, and works the replies to text-back messages.</li>
<li><strong>You and your estimators</strong> stay on roofs and at inspections. That's where the money is made this week.</li>
</ul>
<p>If you're choosing an overflow option now, compare them in <a href="/guides/best-answering-service-for-roofers">the best answering service for roofers</a>.</p>

<h2>Storm messages you can switch on</h2>
<p><strong>Phone greeting:</strong></p>
<blockquote><p>Thanks for calling [Company]. We're getting a lot of calls after [Tuesday's] storm and want to help you as quickly as we can. If water is coming into your home right now, [press 1].</p></blockquote>
<p><strong>Text-back:</strong></p>
<blockquote><p>Hi, this is [Company]. We're busy after [Tuesday's] storm but we'll get to you. Reply with your address and whether water is coming inside, and we'll get you on the inspection list.</p></blockquote>
<p><strong>When booking further out:</strong></p>
<blockquote><p>We're inspecting in [your area] on [Thursday]. I can put you at [9 a.m. or 1 p.m.]. If anything starts leaking before then, call or text us and we'll move you up.</p></blockquote>
<p>More templates are in <a href="/guides/roofing-text-message-templates">roofing text message templates</a>.</p>

<h2>Book inspections in batches</h2>
<p>Driving across town between inspections wastes the hours you have least of. Instead:</p>
<ol>
<li><strong>Split your area into zones</strong> by zip code or neighborhood.</li>
<li><strong>Give each zone days.</strong> "North side Thursday, east side Friday."</li>
<li><strong>Book callers into their zone's slots</strong>, and tell them the day honestly.</li>
<li><strong>Keep a few open slots each day</strong> for active leaks and past customers.</li>
<li><strong>Confirm the day before</strong> by text, so no-shows don't waste a stop.</li>
</ol>
<p>Batching also helps homeowners trust the wait: "We're on your street Thursday" sounds organized, not slow.</p>

<h2>Past customers first</h2>
<p>The people whose roofs you already did, or whose repairs you handled, should never wait behind strangers. They're the easiest jobs to win, the most likely to refer neighbors, and the ones who'll be upset if you're "too busy" for them.</p>
<ul>
<li><strong>Flag them</strong> in your CRM so overflow answering recognizes their number or name and books them into priority slots.</li>
<li><strong>Check in with those who opted in.</strong> A short text after the storm: "Checking in after Tuesday's hail. If you notice leaks or damage, reply here and we'll put you first." Include opt-out wording, and only send it to customers who agreed to texts.</li>
<li><strong>No scare tactics.</strong> Don't tell anyone their roof is damaged before you've seen it.</li>
</ul>

<h2>A daily routine for storm week</h2>
<ol>
<li><strong>6:30 a.m.:</strong> the office or owner reads the overnight summaries and texts. Active leaks first, then past customers.</li>
<li><strong>7:00 a.m.:</strong> tarp crew and inspectors get their routes by zone.</li>
<li><strong>All day:</strong> overflow answering books inspections into zone slots. One person works text replies and callbacks every hour.</li>
<li><strong>Noon:</strong> check tomorrow's capacity. If a zone is full, open the next day for it and update the booking slots.</li>
<li><strong>5:00 p.m.:</strong> confirmations go out for tomorrow's inspections. Anyone not yet called back gets a text with when they'll hear from you.</li>
<li><strong>Evening:</strong> switch the greeting to after-hours, confirm who's on call for leaks overnight.</li>
</ol>
<p>Write it on one page and tape it next to the office phone. When a storm hits, nobody has to think about the process.</p>

<h2>Be honest about wait times</h2>
<p>People handle waiting much better than silence. Tell every caller when they'll hear from you and when you can inspect. If a big storm puts you a week out, say so, and offer to move them up if something starts leaking. Don't promise a same-day visit you can't make, and don't let anyone tell a homeowner their insurance will pay. That's up to their insurer.</p>

<h2>After the surge</h2>
<ul>
<li><strong>Follow up every inspection</strong> that hasn't signed, on a schedule that stops when they reply.</li>
<li><strong>Call back everyone you couldn't book</strong> during the surge. Some still need you.</li>
<li><strong>Ask for reviews</strong> on finished jobs, from every customer, for Google, with no rewards.</li>
<li><strong>Review the numbers:</strong> calls, missed calls, answer rate by hour, inspections booked, and jobs signed. Fix the weak spot before the next storm.</li>
</ul>
<p>For the marketing side of storm season, see <a href="/guides/storm-damage-roofing-marketing">storm damage roofing marketing</a>. For how to stand apart from out-of-town crews, see <a href="/guides/roofing-storm-chasers">roofing storm chasers</a>.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Planning during the storm.</strong> Messages, rules and overflow answering need to exist before the first hail day.</li>
<li><strong>First come, first served.</strong> An active leak shouldn't wait behind a "just want it checked."</li>
<li><strong>Booking inspections all over the map.</strong> Zone days double what an inspector can do.</li>
<li><strong>Forgetting past customers.</strong> They should never have to wait in line behind strangers.</li>
<li><strong>Scaring people into booking.</strong> It brings complaints and erodes the trust that wins jobs.</li>
<li><strong>Letting the answering plan surprise you.</strong> Know your storm-month bill in advance.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We set up the storm plan with you before the season: <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a> that takes several calls at once, asks the triage question, books inspections by area and routes leaks to your on-call person ({{PRICE:ai}}), storm text-back messages ready to switch on ({{PRICE:textback}}), and past customers flagged in the CRM. Call our demo line at {{DEMO}} and report hail damage to it.</p>`,
    faq: [
      [`How do roofers handle calls after a hail storm?`, `With a plan made beforehand: overflow answering (AI or live), a storm text-back message, triage by whether water is coming inside, active leaks first, inspections booked in batches by area, and past customers given priority.`],
      [`Which storm calls should a roofer handle first?`, `Anyone in danger (tell them to call 911), then active leaks, then past customers, then visible damage, then routine inspection requests and questions.`],
      [`How can a small roofing company answer every call during a storm?`, `Use an AI receptionist or a live service for overflow, keep missed-call text-back on with a storm message, and have one person work replies and callbacks while estimators stay in the field.`],
      [`Should I text my past customers after a storm?`, `Only those who agreed to receive texts from you, with opt-out wording. Keep it a helpful check-in and never claim their roof is damaged before you've seen it.`],
      [`How do I book roof inspections efficiently after a storm?`, `Split your area into zones, give each zone set days, book callers into their zone's slots, keep a few slots daily for leaks and past customers, and confirm the day before.`],
      [`What should I tell homeowners about wait times after a storm?`, `The truth: when they'll hear from you and which day you can inspect their area. Offer to move them up if a leak starts, and never promise what insurance will pay.`],
    ],
  },
];

/** slug -> { topics: string[] }. Topics come from architecture.mjs (maps, reviews, crm, calls, booking, repeat, seo, trades). */
export const meta = {
  "best-answering-service-for-roofers": { topics: ["calls", "trades"] },
  "best-virtual-assistant-for-roofers": { topics: ["calls", "crm", "trades"] },
  "ai-texting-for-roofers": { topics: ["calls", "booking", "trades"] },
  "roofing-text-message-templates": { topics: ["calls", "crm", "trades"] },
  "roofing-phone-script": { topics: ["calls", "trades"] },
  "roofing-lead-response-time": { topics: ["calls", "crm", "trades"] },
  "roofing-storm-call-volume": { topics: ["calls", "booking", "trades"] },
};

/** Trade + service pages served at /marketing/roofing/<service> (interface Combo). trade is always "roofing". */
export const combos = [
  {
    service: "unified-inbox",
    title: "Roofing Lead Management: Calls, Texts and DMs in One Inbox",
    description: "Roofing lead management in one inbox on your phone: calls, texts, Facebook, Instagram, web forms and email together, so no lead is lost or answered twice.",
    h1: "Roofing lead management: every lead in one inbox on your phone",
    lede: "A storm lead calls your cell, another fills in your web form, a third messages your Facebook page and a fourth emails the office. One of them gets missed every week. One inbox puts them all in a single list you can work from the truck.",
    why: `<p>Roofing leads don't come from one place. A homeowner calls after hail, their neighbor fills in your website form, someone else messages your Facebook page after seeing a before-and-after post, a property manager emails, and a door-knock lead texts your estimator's personal cell. Each lives in a different app, and on a busy week nobody checks all of them. The lead that sat in Instagram for two days booked another roofer on day one.</p>
<p>It also causes the opposite problem: two people answer the same lead. Your office calls back a homeowner your estimator already booked, or worse, quotes a different time. Homeowners notice, and it makes a company look disorganized right when they're deciding who to trust with a five-figure job.</p>
<p>One inbox fixes both. Calls, texts, web chat, website forms, email, and Facebook and Instagram messages land in one thread per homeowner, in order, on your phone and on the office computer. You can see who answered, assign the lead to an estimator and leave a note ("tarp needed, back bedroom"). Missed calls trigger a text, and the reply lands in the same thread. Google switched off chat in Business Profiles on July 31, 2024, so your own text and web chat now carry those conversations.</p>
<p>It doesn't replace your production software. Keep AccuLynx, JobNimbus or whatever runs your jobs and crews. The inbox is where leads come in and get answered fast. Jobber connects officially, Housecall Pro on its plan that allows integrations, and other tools connect through Zapier or Make, so a won lead can move to production without retyping. If you want help choosing what runs the rest, see <a href="/guides/best-roofing-software">the best roofing software</a>.</p>
<p>The inbox runs on the CRM we set up and run for you, included from {{PRICE:pkgGrowth}}. Add AI replies on text and chat if you want them, and AI answering for calls ({{PRICE:ai}}). Hear the call side on our demo line at {{DEMO}}.</p>`,
    tactics: [
      ["One thread per homeowner", "Their call, the text-back reply, the photos they sent and the estimate email, in order. Whoever picks it up sees the whole story before calling."],
      ["Every channel connected", "Your business number, website forms and chat, Facebook and Instagram messages, and email. Lead sources stay attached, so you know where each roof came from."],
      ["Assign and note", "Send a storm lead to the estimator working that area, add a note about the leak, and see what's still waiting for a reply."],
      ["Alerts that reach a phone", "New leads buzz whoever is covering, not an inbox checked at lunch. After hours, AI or text-back gives a first reply and the lead waits in the list."],
      ["AI replies with rules", "If you want them, AI replies on text and chat ask your intake questions and offer inspection times, then hand over. It never quotes prices or talks coverage, and someone reviews the conversations."],
    ],
    faq: [
      ["What is roofing lead management?", "Getting every lead from every source into one place, answering it fast, and tracking it to a booked inspection and a signed job. One inbox is the first part: calls, texts, forms, email and social messages together."],
      ["Does a unified inbox replace AccuLynx or JobNimbus?", "No. Keep your production software for jobs and crews. The inbox handles leads and conversations, and connects to other tools through Zapier or Make. Jobber connects officially."],
      ["Can my office and estimators share the inbox?", "Yes. Add each person, choose what they can see, assign conversations and leave notes, so two people don't answer the same lead."],
      ["Does it include Facebook and Instagram messages?", "Yes. Messages to your business pages come into the same inbox as calls, texts, web chat and email."],
      ["How much does it cost?", "The inbox runs on the CRM we set up and run for you, included from {{PRICE:pkgGrowth}}. AI answering for calls is {{PRICE:ai}}."],
    ],
  },
  {
    service: "call-tracking",
    title: "Call Tracking for Roofers: See Which Marketing Brings Roofs",
    description: "Call tracking for roofers: a number for each source, from your Google profile to yard signs, so you know which marketing makes the phone ring and sells roofs.",
    h1: "Call tracking for roofers: know which marketing makes the phone ring",
    lede: "Yard signs, truck wraps, door hangers, your Google profile, a lead service and a mailer after the last storm. The phone rings, but you can't say which one paid for itself. Call tracking gives each source its own number, so you can.",
    why: `<p>Roofing marketing is expensive and spread out. You pay for yard signs on every job, wraps on the trucks, door hangers after a storm, a website, maybe a lead service and some ads. When the phone rings, nobody knows which one did it, and "how did you hear about us?" gets "Google, I think" from half the callers. So you keep paying for what feels like it works and cut what might be your best source.</p>
<p>Call tracking gives each source its own local number, all ringing the phone you already use. One on the yard signs, one on the trucks, one on the door hangers, one on your website, one on your Google profile. Every call is logged: which number, when, how long, answered or missed. Tag each real lead as booked, not booked or not a fit, and after a storm season you can see cost per signed roof by source, not just calls.</p>
<p>It also shows you a problem roofers often miss: unanswered calls. You see every missed call, by hour, and which sources they came from. Often the marketing is fine and the leak is the phone, ringing out while the crew is on a roof at 10 a.m. Missed calls can trigger a text back automatically, so the lead isn't lost while you're up there.</p>
<p>It has to be set up carefully on Google. ${GBP_PHONE()} allows additional numbers alongside the primary one, and the setup call tracking companies document, such as ${CR_GBP()}, puts the tracking number as the primary number and your real number as an additional one, with your real number left everywhere else online. Recording calls needs consent in some states: according to ${DMLP()}, about a dozen states require everyone on the call to agree, so announce it or leave recording off. This is general information, not legal advice.</p>
<p>Call tracking runs on the CRM we set up and run for you, included from {{PRICE:pkgGrowth}}. Extra numbers and call minutes are usage-based and we confirm them first. The general how-to is in <a href="/guides/call-tracking-for-contractors">call tracking for contractors</a>.</p>`,
    tactics: [
      ["A number per roofing source", "Google profile, website, yard signs, truck wraps, door hangers, mailers and each lead service. Local numbers with your area code, all forwarding to your phone."],
      ["Set up safely on Google", "Tracking number as the primary number on your profile, your real number as an additional one, and your real number unchanged on directories and citations."],
      ["Booked, not just rang", "Every real lead is tagged booked, not booked or not a fit, so you judge each source on signed roofs, not call counts."],
      ["Missed calls by hour and source", "See when calls ring out, usually mid-morning on roofs and after 5, and catch them with text-back or AI answering."],
      ["One plain monthly report", "Calls, forms, inspections booked and signed jobs by source, on one page. After a storm season, you know what to keep paying for."],
    ],
    faq: [
      ["Will a tracking number hurt my roofing company's Google ranking?", "Not when it's set up properly: the tracking number as the primary number on your Google profile, your real number added as an additional number, and your real number left everywhere else online."],
      ["Which roofing marketing should get its own tracking number?", "Anything you pay for or print: your Google profile, website, yard signs, truck wraps, door hangers, mailers, and each lead service or ad channel."],
      ["Can I record calls with call tracking?", "Yes, if you follow your state's consent rules. Some states require everyone on the call to agree, so play a short announcement or leave recording off."],
      ["Do I keep my current phone number?", "Yes. Tracking numbers forward to the phone you already use, and your real number stays on your Google profile as an additional number."],
      ["How much does call tracking cost for roofers?", "It runs on the CRM we set up and run for you, included from {{PRICE:pkgGrowth}}. Extra numbers and call minutes are usage-based, and we confirm them before you start."],
    ],
  },
];
