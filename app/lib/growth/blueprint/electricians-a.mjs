// Electrician "blueprint" guides, batch A: phones, night calls and storm outages (added 2026-12-02, copied from the
// roofing blueprint in roofing-a.mjs and rewritten for electrical contractors). Sibling pages are linked, not repeated:
// electrician-answering-service-cost (prices of answering options), best-ai-answering-service-for-electricians
// (vendor picks), missed-call-text-back-vs-ai-receptionist, speed-to-lead-home-services, electrician-marketing-ideas.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-electricians: electrician missed calls, missed calls electrical contractor cost,
//    electrician answering service worth it, how much does a missed call cost an electrician. Intent: an owner who
//    knows the phone rings while they're in an attic wants a dollar figure before paying for answering.
// 2. after-hours-calls-for-electricians: after hours electrician calls, emergency electrician call handling,
//    electrician on call rules, sparking outlet call at night, burning smell outlet who to call. Intent: an owner
//    tired of night voicemails wants rules for which calls wake someone up and which wait for a booked morning slot.
// 3. electrician-storm-outage-playbook: electrician leads after a storm, power outage electrician calls, meter base
//    repair after storm, generator demand after outage, generator install leads. Intent: an owner wants a plan for
//    the first 72 hours after a storm outage and the generator calls that follow.
//
// Sources read 2026-12-01 / 2026-12-02 (each linked where used):
// - Fixr electrician cost guide (updated Jan 31, 2025): $176-$327 a visit, $70-$131 an hour.
// - Fixr panel upgrade cost (Jan 2025, already cited on electrician-answering-service-cost): about $3,000 average.
// - EnergySage EV charger installation (June 2026, already cited on electrician-answering-service-cost): $800-$3,000.
// - Housecall Pro "How to price electrical work" (updated Oct 27, 2026): $50-$130/hr, $100-$200 service call fee,
//   $100-$200 added for nights/weekends/holidays or 1.5-2x the regular rate. Vendor page; named as such.
// - EIA Today in Energy (Dec 1, 2025): 11 hours of interruptions per customer in 2024, nearly 9 from major events,
//   80% of hours from major events incl. Beryl, Helene, Milton; South Carolina nearly 53 hours.
// - ServiceTitan State of the Trades, generator demand (July 16, 2026): installs +25.8% in 2024, -17.8% in 2025.
// - Inch Calculator backup generator cost guide (last updated Aug 2023): standby average about $7,500.
// - Entergy storm center "What's yours? What's ours?": meter base, mast, weatherhead are the customer's; qualified
//   electrician must repair before power is restored; may need local inspection.
// - ESFI pages (warning signs, downed lines) returned 403 on the 2026-12-02 fact-check, so they are no longer cited;
//   the safety lines that remain are plain advice, not attributed statistics.
// - HBR 2011 speed-to-lead study via HubSpot (from research/roofer-search-problems-2026-12-02.md).
// Left out as unverifiable: an electrician-specific missed-call rate, post-storm call multipliers for electricians,
// emergency-call conversion rates. Miss rates and storm inputs are labeled example numbers. Example job, call volume
// and close rate match app/lib/trade-presets.ts (electricians: $350, 40 calls/week, 50%, storm outage week x2).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens; {{DEMO}} = demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources
const FIXR_ELEC = (t = "Fixr's electrician cost guide") => A("https://www.fixr.com/costs/electrician", t);
const FIXR_PANEL = (t = "Fixr") => A("https://www.fixr.com/costs/install-electrical-circuit-panel-upgrade", t);
const ENERGYSAGE = (t = "EnergySage") => A("https://www.energysage.com/ev-charging/how-much-does-ev-charger-installation-cost/", t);
const HCP = (t = "Housecall Pro's electrical pricing guide") => A("https://www.housecallpro.com/resources/how-to-price-electrical-work/", t);
const EIA = (t = "the U.S. Energy Information Administration") => A("https://www.eia.gov/todayinenergy/detail.php?id=66744", t);
const ST_GEN = (t = "ServiceTitan's contractor data") => A("https://www.servicetitan.com/toolbox/state-of-the-trades/trends/installed-generator-demand", t);
const INCH = (t = "Inch Calculator's generator cost guide") => A("https://www.inchcalculator.com/backup-generator-cost-guide/", t);
const ENTERGY = (t = "Entergy's storm center") => A("https://www.entergy.com/stormcenter/weatherhead", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-electricians",
    path: "/guides/missed-call-cost-for-electricians",
    title: "Missed Calls for Electricians: What Each One Really Costs",
    description: "What a missed call costs an electrical contractor, with a formula you can run on your own call log, plus why outage weeks and generator calls cost the most.",
    h1: "What a missed call costs an electrician (and why outage weeks cost far more)",
    lede: "A missed call costs an electrician the value of that caller's job times the odds you would have won it, and most people who reach voicemail just call the next electrician. With example numbers, a normal week of missed calls is worth around $500 in service work. A storm outage week, plus the generator calls that follow it, comes to about $10,000 with the same kind of example numbers.",
    eyebrow: "Electrician phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every electrical call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. With the example numbers below, a normal week loses about $525 in service calls. That sounds survivable until you add the occasional panel upgrade, EV charger or generator caller, and until a storm knocks the power out. An outage week, with the generator quotes that come after it, comes to roughly $10,000 with example numbers. Run it with your own call log before you buy anything.</p></div>

<p>Every electrician misses calls. You're in a crawl space, you have both hands on a panel, you're on a ladder with a fixture half hung. You're not going to pick up, and you shouldn't. The real question is whether those calls add up to enough money to fix. Most missed-call statistics online come from companies selling answering services, so this page gives you the formula and lets you plug in your own numbers.</p>

<h2>How much does a missed call cost an electrician?</h2>
<p>Here's the formula. Every input comes from your phone records or your job list:</p>
<ol>
<li><strong>Calls in the period.</strong> A week, a month, an outage week. Your phone provider's call log has it.</li>
<li><strong>Share you miss.</strong> Calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li><strong>Share who never come back.</strong> Some missed callers try again or leave a message. Many call the next electrician on Google.</li>
<li><strong>Share who are new customers with real work.</strong> Take out existing customers, suppliers, general contractors checking on a rough-in, sales calls and spam.</li>
<li><strong>Your close rate</strong> on those new callers: how many end up as paid work?</li>
<li><strong>Your average job</strong> across everything you bill, small service calls included.</li>
</ol>
<p>On the average job: ${FIXR_ELEC()} (updated January 2025) puts a typical electrician visit at $176 to $327. The bigger tickets are planned projects: ${FIXR_PANEL()} puts the average panel upgrade around $3,000, and ${ENERGYSAGE()} puts a home EV charger installation at $800 to $3,000 before equipment (June 2026). Your blended average depends on your mix. The examples below use $350, a service-heavy shop.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 40 calls a week.<br>
40 calls × 25% missed = 10 missed calls<br>
10 × 50% who never come back = 5 lost callers<br>
5 × 60% who are real new customers = 3 lost leads<br>
3 × 50% close rate = 1.5 lost jobs<br>
1.5 × $350 average job = <strong>about $525 a week</strong>, or roughly $2,100 over a four-week month.</p></div>
<p>Now adjust for the calls that don't fit the average. Of those 12 lost leads a month, say one in ten was a panel, charger or generator quote. That's 1.2 project leads a month. Above, they were counted as $350 service calls at a 50% close rate (1.2 × 50% × $350 = $210). Counted as quotes instead, at a 30% win rate (an example; use your own): 1.2 × 30% × $3,000 = $1,080, so about $870 more than the first estimate. Together, roughly $3,000 a month walks to the next electrician, from a shop that misses one call in four.</p>
<p>If that looks high, cut the inputs you doubt and run it again. Even with every guess halved, most shops lose at least one decent job a month, and a single lost panel upgrade is worth more than many months of small service calls.</p>

<h2>Why storm outage weeks cost so much more</h2>
<p>When a storm takes the power out, your phone changes. People call about surges that killed a circuit, a meter base the tree pulled off the house, half the house dead, and a generator they want hooked up before the next one. ${EIA()} reported that U.S. customers averaged 11 hours without power in 2024, nearly twice the yearly average of the decade before, with major events like Hurricanes Beryl, Helene and Milton behind 80% of those hours. In your market, check your own call log from the last big outage.</p>
<p>Here's the same formula with only the inputs that really change:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Outage week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>40</td><td>80</td><td>Whole streets have the same problem at once</td></tr>
<tr><td>Share missed</td><td>25%</td><td>45%</td><td>You're on jobs all day and the second and third calls stack up</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>65%</td><td>People with no power call down the list until someone answers</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>70%</td><td>Outage calls are mostly homeowners you've never met</td></tr>
<tr><td>Close rate</td><td>50%</td><td>50%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$350</td><td>$600</td><td>More meter base, service and surge repairs, fewer small fixes (example)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $525</strong></td><td><strong>about $4,900</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Outage week math:</strong> 80 calls × 45% missed = 36 missed. 36 × 65% gone = 23.4. 23.4 × 70% real new customers = 16.4 lost leads. 16.4 × 50% close rate = 8.2 jobs. 8.2 × $600 = <strong>about $4,900</strong> in one week.<br><br>
<strong>Then the generator calls (example numbers):</strong> 12 standby generator calls in the two weeks after. 12 × 40% missed = 4.8. 4.8 × 60% who go elsewhere = 2.9 lost quotes. 2.9 × 25% close rate = 0.72 jobs. 0.72 × $7,500 = <strong>about $5,400</strong>. The $7,500 is the average standby install in ${INCH()}; that page was last updated in 2023, so today's prices may be higher.</p></div>
<p>Add those two and one outage costs about $10,300, close to five months of normal-week losses. ${ST_GEN()} shows generator installs rose 25.8% in 2024, the year of Helene and Milton, then fell 17.8% in 2025. Storms speed up decisions people were already thinking about, and the shop that answers gets the quote.</p>
<p>Want this done with your numbers and the electrical preset filled in? The ${A("/tools/missed-call-calculator?trade=electricians", "missed call calculator for electricians")} takes about a minute.</p>

<h2>Why electricians miss calls (it's the job, not the attitude)</h2>
<ul>
<li><strong>You can't answer with your hands in a panel.</strong> Safe work comes first, and it should.</li>
<li><strong>The owner is also the estimator.</strong> You're walking a remodel or quoting a service change while the office line rings.</li>
<li><strong>Nights and weekends.</strong> A burning smell or a dead circuit doesn't wait for Monday. Our ${A("/guides/after-hours-calls-for-electricians", "guide to after-hours electrical calls")} covers which ones should wake you up.</li>
<li><strong>Shoppers don't leave voicemails.</strong> Someone pricing an EV charger calls three shops and books whoever answers.</li>
</ul>
<p>Speed matters even when they leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Electrician answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Existing customers who know you'll call back</td><td>New callers hang up and dial the next electrician</td></tr>
<tr><td>An office manager or dispatcher</td><td>Knows your crews, your customers and your schedule. Hard to beat on a normal day.</td><td>One person, one line. Lunch, outage weeks, nights.</td></tr>
<tr><td>Live answering service</td><td>A human voice that follows a script</td><td>Per-minute bills climb in busy weeks; many only take messages</td></tr>
<tr><td>Missed-call text-back</td><td>Catches hang-ups; plenty of people would rather text a photo of their panel</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Several calls at once, 24/7, books estimates, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up</td></tr>
</tbody>
</table>
<p>Prices for each are in our ${A("/guides/electrician-answering-service-cost", "electrician answering service cost guide")}, and vendor picks are in ${A("/guides/best-ai-answering-service-for-electricians", "the best AI answering services for electricians")}. A setup that works for most small shops: the office answers first, AI picks up what they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for electricians. You can hear the AI side by calling our demo line at {{DEMO}} and asking about an outlet that sparked when you plugged something in.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, hit voicemail or lasted under 10 seconds.</li>
<li>Pull your last outage week separately. That's the number that hurts.</li>
<li>Call back 10 missed numbers from a month ago and ask whether they got the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull your invoices from Jobber, Housecall Pro, ServiceTitan or your spreadsheet and work out your real average job.</li>
<li>Put the numbers in the formula, then decide what a fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For electricians we set up AI answering that takes several calls at once, picks up when you're on another call, books estimates, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/electricians/missed-call-text-back", "missed-call text-back for electricians")} for people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost an electrician?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (40 calls a week, 25% missed, half never return, 60% new, 50% close, $350 average job) that's about $525 a week before counting bigger project calls."],
      ["Why does a storm outage week cost electricians so much more?", "Several things get worse at once: more calls, a higher miss rate, callers who keep dialing until someone answers, more new customers and bigger repairs like meter bases and surge damage. Generator quote calls in the weeks after add more. With example numbers one outage can cost about $10,000."],
      ["What average job should an electrician use in the math?", "Your own blended average across everything you bill. For reference, Fixr puts a typical electrician visit at $176 to $327 and the average panel upgrade around $3,000, and EnergySage puts EV charger installation at $800 to $3,000 before equipment."],
      ["Do people leave voicemails for electricians?", "Existing customers often do. New callers, especially someone shopping for a charger or with part of the house dark, usually call the next electrician. A text sent within a minute of the missed call catches some of them."],
      ["Is an answering service worth it for an electrician?", "Usually, if one saved job a month covers it. Run the missed call math with your own call log first, then compare live services, AI answering and missed-call text-back on what they cost and whether they can book estimates."],
      ["Did generator demand really jump after storms?", "ServiceTitan's contractor data shows generator installs rose 25.8% in 2024, the year of Hurricanes Helene and Milton, then fell 17.8% in 2025. Storms tend to speed up decisions, so answering those calls fast matters most right after an outage."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-electricians",
    path: "/guides/after-hours-calls-for-electricians",
    title: "After-Hours Electrical Calls: Triage Rules for Electricians",
    description: "Night and weekend electrical calls: who gets woken up for a sparking outlet or burning smell, what the caller hears, what you get texted, and what answers.",
    h1: "After-hours electrical calls: who answers at 11 p.m., and which calls wake you up",
    lede: "Most after-hours calls to an electrician aren't emergencies, but the few that are can be dangerous, and the rest are still paid work. The fix is a short set of written rules: smoke, flames or a downed line go to 911 first, a sparking outlet or a burning smell goes to whoever is on call, and everything else gets answered, booked and summarized in a text you read in the morning. Here's how to set that up.",
    eyebrow: "Electrician phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a midnight sparking-outlet call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down four rules. (1) Smoke, flames or a downed power line: the caller is told to get away and call 911 (and the utility for lines), then your on-call phone gets a heads-up. (2) A sparking outlet, a burning smell, a hot breaker or half the house dead: forward to the on-call phone. (3) Everything else (a dead circuit, a tripped breaker, quotes for chargers, panels or generators): answer, get the details, book a time and text the owner a summary. (4) Nobody gets woken up for a quote, and nobody coaches a caller through their panel. Voicemail can't follow those rules. An AI receptionist or a good live service can.</p></div>

<p>If you've ever woken up to five voicemails and found that the one about a burning smell came in at 9:40 p.m., this page is for you. You don't need to answer every call at midnight. You need something that decides which calls are dangerous, sends those to a person fast, and books the rest so they don't keep dialing your competitors.</p>

<h2>How many electrical calls come after hours?</h2>
<p>Check your own call log: count calls after 6 p.m. and on weekends over the last three months, and look at storm nights separately. Those calls are worth more than daytime ones, too. ${HCP()} (a job-software vendor, updated October 2026) says electricians typically add $100 to $200 for nights, weekends, holidays or urgent same-day calls, or charge 1.5 to 2 times their regular rate.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 8 of your 40 weekly calls come in after hours and go to voicemail.<br>
8 calls × 50% who hire someone else before you call back = 4 lost callers<br>
4 × 60% who are real new customers = 2.4 lost leads<br>
2.4 × 50% close rate = 1.2 lost jobs<br>
1.2 × ($350 average job + $150 after-hours fee) = <strong>about $600 a week</strong>, or roughly $2,400 a month.</p></div>
<p>The full formula, including storm outage weeks, is in our guide to ${A("/guides/missed-call-cost-for-electricians", "what a missed call costs an electrician")}.</p>

<h2>Which after-hours electrical calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your shop and your on-call setup, then write it down so whoever answers, a person or an AI, follows the same rules every time. Treat a burning smell, scorch marks, a warm outlet or switch, or lights that keep dimming as signs of a wiring problem worth a fast look, and treat any downed line as live.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Smoke, flames, or sparks that won't stop</td><td>Caller is told to get everyone out and call 911 now. Nothing else first.</td><td>On-call person gets a heads-up</td><td>Text flagged urgent with name and address</td></tr>
<tr><td>A power line down in the yard or on the house</td><td>Stay far away, call 911 and the utility. It's the utility's until they clear it.</td><td>Nobody, unless the service mast is damaged too</td><td>Morning text; book the repair once the utility clears it</td></tr>
<tr><td>Outlet sparked and now smells burnt, scorch marks, a breaker that's hot to the touch</td><td>Stop using it, keep away from it; forwarded to the on-call phone</td><td>On-call electrician</td><td>Live call plus a text summary</td></tr>
<tr><td>Half the house dead, lights getting brighter and dimmer</td><td>First question: do the neighbors have power? If they don't, it's the utility. If they do, forwarded.</td><td>On-call electrician</td><td>Live call plus text</td></tr>
<tr><td>Whole street dark after a storm</td><td>Told to report it to the utility; booked if they see damage to the meter or the mast</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>One circuit dead, breaker won't reset, GFCI keeps tripping, no smell or heat</td><td>Answered, details taken, first available slot booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Quote for an EV charger, panel upgrade, generator, lighting</td><td>Booked for an estimate or a callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>Two honest notes. First, some on-call work won't pay much on its own. Many electricians answer anyway because the family you showed up for at 10 p.m. calls you for the panel upgrade. Second, the line between rows 3 and 6 is your call. Some shops forward every burning smell; others ask a few questions first. Pick one and write it down.</p>

<h2>What should the caller hear?</h2>
<p>The caller is worried and maybe standing in the dark. They need a real answer, a sense that someone's handling it, and a time. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is there any smoke, fire or sparking right now?"</li>
<li><strong>If smoke or flames:</strong> "Please get everyone out and call 911 now. I'll let our on-call electrician know."</li>
<li><strong>If it sparked and stopped, or smells burnt:</strong> "Okay. Don't use that outlet or anything plugged into it, and keep away from it. I'm connecting you to our on-call electrician now."</li>
<li><strong>If it's not urgent:</strong> "Got it. I can get someone out. What's the address, and is morning or afternoon better tomorrow?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If you see smoke or sparks before then, call 911 first."</li>
</ul>
<p>What not to do: tell a caller to open the panel, flip breakers or touch anything, promise a truck in 30 minutes you can't send, or quote a price for a job nobody has seen. Whoever answers takes details. You diagnose.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 10:18 p.m. James, 88 Elm Ct. Kitchen outlet sparked when he plugged in the toaster, faint burning smell, nothing plugged in now. Neighbors have power. Forwarded to on-call at 10:20, no answer, so booked 8 a.m. tomorrow. House about 40 years old. Callback (555) 010-0147.</p></div>
<p>Emergency calls get the same text plus the live forward, so even if you sleep through the forwarded call, you know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows safety rules?</th><th>Books jobs?</th><th>Handles an outage night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Nobody hears the burning-smell call until morning</td></tr>
<tr><td>Live answering service</td><td>Yes, if the script is good; can patch through</td><td>Often takes a message instead</td><td>Can queue callers; bills climb by the minute</td><td>Cost in busy weeks</td></tr>
<tr><td>Missed-call text-back</td><td>Can send safety lines by text</td><td>A texting AI can try to book</td><td>Yes, texts go out to everyone</td><td>Not right for someone with smoke in the room</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many shops the answer is a mix: AI answering for callers who'll talk to it, text-back for those who hang up. Older homeowners sometimes won't talk to an AI but will text; see ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")}.</p>
<p>A good live service is a fair choice too, especially if your callers expect a human voice. Ask how they bill on storm nights and whether they can book into your calendar. Prices are compared in our ${A("/guides/electrician-answering-service-cost", "electrician answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line four times: as smoke from an outlet, as a sparking outlet that stopped, as half the house dark, and as an EV charger shopper.</li>
<li>Check what happened. Was the smoke call told to call 911 first? Did the sparking outlet get forwarded? Did the charger shopper get a booked estimate? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask things you didn't think of.</li>
</ol>
<p>You can try ours right now: call the AI receptionist demo line at {{DEMO}}, say your outlet sparked and smells burnt, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/electricians/ai-answering-service", "AI answering for electricians")} with your rules: it answers 24/7, takes several calls at once, tells callers in danger to call 911 first, forwards urgent calls to your on-call phone, books the rest and texts you a summary. It's set up never to coach anyone through their panel. Missed-call text-back covers people who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as an electrical emergency after hours?", "Smoke, flames or sparks that won't stop (call 911 first), a downed power line (911 and the utility), an outlet that sparked and smells burnt, a breaker that's hot, or half the house dead while the neighbors have power. A single dead circuit or a quote request can wait for a booked morning slot."],
      ["What should an after-hours line say about a sparking outlet?", "Ask first whether there's smoke, fire or ongoing sparking. If yes, tell them to get out and call 911. If it sparked and stopped, tell them not to use that outlet or anything plugged into it, keep away from it, and connect them to the on-call electrician."],
      ["Should an answering service tell callers to reset breakers?", "No. Whoever answers, person or AI, should never coach a caller through opening a panel, flipping breakers or touching wiring. They take details, give basic safety lines and book or forward the call. Diagnosis is the electrician's job."],
      ["How much do electricians charge for after-hours calls?", "Housecall Pro's 2026 pricing guide says electricians typically add $100 to $200 for nights, weekends, holidays or urgent same-day calls, or charge 1.5 to 2 times their regular hourly rate. Your own pricing may differ."],
      ["What if the whole street has no power?", "That's the utility's problem, so the caller should report it to them. It becomes your job if the storm damaged the meter base, the mast or the weatherhead on the house. Many utilities, Entergy for one, require a qualified electrician to repair those before they restore power."],
      ["Is an AI receptionist safe for after-hours electrical calls?", "It can be, if it's set up with your rules: send danger calls to 911 first, forward urgent ones to your on-call phone, and book the rest. Test it yourself with a fake sparking-outlet call before you rely on it, and pair it with text-back for callers who won't talk to an AI."],
    ],
  },

  // ---------------------------------------------------------------- 3. Storm outage playbook
  {
    slug: "electrician-storm-outage-playbook",
    path: "/guides/electrician-storm-outage-playbook",
    title: "Electrician Storm Outage Playbook: First 72 Hours After",
    description: "An electrician's plan for the first 72 hours after a storm outage: sorting utility calls from yours, meter base repairs, generator quotes and reviews.",
    h1: "Electrician storm outage playbook: the first 72 hours, and the generator calls after",
    lede: "After a storm knocks the power out, the electrician who answers, sorts the utility's problems from theirs, and books a time on the call gets the work. Then a second wave comes: people who just sat in the dark want a generator quote. Here's an hour-by-hour plan for the phones, meter base and surge repairs, follow-up, your Google profile and reviews.",
    eyebrow: "Electrician storms", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones outage-ready before the next storm",
    content: `
<div class="callout"><p><strong>Short version:</strong> before storm season, make sure every call gets answered (overflow to AI or a service, text-back for hang-ups) and your Google profile is current. In the first 12 hours, sort calls fast: street outages and downed lines go to the utility, damage to the meter base, mast or weatherhead and anything smoking or sparking comes to you or 911. Book times on the call. Days 1 to 3, text every caller a confirmed time or an honest wait, group jobs by neighborhood and post updates on Google. Then follow up every generator quote for weeks, and ask every finished customer for a Google review.</p></div>

<p>You know the week: the phone rings nonstop, half the callers need the utility and not you, and the half who need you are calling three electricians at once. This is a plan you can print and pin up, built around the part most shops lose: answering, sorting and following up.</p>

<h2>How many calls does an electrician get after a storm outage?</h2>
<p>It depends on the storm and your market, so start with your own call log from the last big outage. Outages are getting longer: ${EIA()} reported U.S. customers averaged 11 hours without power in 2024, nearly twice the yearly average of the decade before, and South Carolina customers averaged nearly 53 hours. Major events caused 80% of those hours.</p>
<p>Two quick calculations show where you'll break first:</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> your normal 40 calls a week doubles to 80 in an outage week, and half of them land in the first two days. That's 40 calls in about 20 office hours, 2 an hour on average, but they bunch up the morning after the storm and the evening when people get home to a dark house. If each intake call takes 5 minutes and the office is also dispatching, the second and third calls ringing together go to voicemail.<br><br>
<strong>Jobs (example numbers):</strong> backlog in days = repair requests ÷ (electricians × repairs per day). 50 requests ÷ (3 electricians × 4 repairs a day) = <strong>about 4 days of backlog</strong>. People will wait 4 days for an electrician who gave them a confirmed time. They won't wait 4 days for one who never called back.</p></div>
<p>For the dollar side, our guide to ${A("/guides/missed-call-cost-for-electricians", "what a missed call costs an electrician")} runs the full math. With example numbers, one outage week plus the generator calls after it can cost around $10,000 in missed work.</p>

<h2>Sort the calls: what's the utility's and what's yours</h2>
<p>A lot of outage calls aren't your job, and saying so quickly is a service. Many utilities draw the line in a similar place. ${ENTERGY()} says the meter base, the pipe above it and the weatherhead belong to the customer, that a qualified electrician has to repair them before the utility can restore power, and that a local inspection may be needed first. Check your own utilities' rules and put them in your intake script.</p>
<table>
<thead><tr><th>Caller says</th><th>Whose job</th><th>What happens on the call</th></tr></thead>
<tbody>
<tr><td>Whole street is dark, no visible damage</td><td>Utility</td><td>Tell them to report it to the utility; offer a booked check if something doesn't work once power is back</td></tr>
<tr><td>Line down in the yard or on the house</td><td>Utility first</td><td>Stay away and call 911 and the utility. Treat any downed line as live.</td></tr>
<tr><td>Tree pulled the wires off, mast bent, meter box hanging</td><td>Yours (after the utility makes it safe)</td><td>Book the repair; explain that the utility won't reconnect until it's fixed and possibly inspected</td></tr>
<tr><td>Power's back but some outlets or appliances are dead</td><td>Yours</td><td>Book a service call; ask what stopped working</td></tr>
<tr><td>Smoke, burning smell or sparking</td><td>911, then yours</td><td>Get out and call 911 if there's smoke; otherwise forward to on-call</td></tr>
<tr><td>"Can you hook up my generator?"</td><td>Yours</td><td>Never tell them to plug it into a wall outlet; book a time to install a proper connection, or quote a standby unit</td></tr>
</tbody>
</table>
<p>Night calls follow the same sorting. Our ${A("/guides/after-hours-calls-for-electricians", "after-hours electrical call rules")} has the full table of who gets woken up.</p>

<h2>The 72-hour outage checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Jobs and follow-up</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before storm season</td><td>Set overflow: office first, then AI or a service for second calls, lunch and nights. Turn on missed-call text-back.</td><td>Write the sorting script above. Stock meter bases and mast parts. Decide who's on call.</td><td>Check your Google profile: category, hours, service area, phone, recent photos.</td></tr>
<tr><td>Hours 0 to 12</td><td>Answer every call. Sort utility vs yours on the call. Book times; don't take "we'll call you back" messages.</td><td>Forward danger calls by your rules. Start a list: name, address, damage, booked time.</td><td>Post a Google update: "We're repairing storm-damaged meters and service in [towns]. Call or text [number]."</td></tr>
<tr><td>Hours 12 to 24</td><td>Call back every voicemail and hang-up. Text anyone you can't reach.</td><td>Group jobs by neighborhood. Line up inspections where your town requires them.</td><td>Add real photos of your trucks and crew at work in the area.</td></tr>
<tr><td>Hours 24 to 72</td><td>Keep overflow on; calls keep coming as power comes back and people find what's broken.</td><td>Text every booked customer a reminder. Text the waitlist an honest timeline.</td><td>Second post with an update. Reply to every new review.</td></tr>
<tr><td>Weeks 2 to 8</td><td>Generator calls arrive. Answer them like quotes, not service calls.</td><td>Follow up every generator and panel quote: text, call, text.</td><td>Ask every finished customer for a Google review the day the job is done.</td></tr>
</tbody>
</table>

<h2>The generator wave: where the big tickets are</h2>
<p>A few days after the lights come back, a different call starts: "We don't want to do that again." These are planned purchases, not emergencies, and they're worth far more than a service call. ${INCH()} puts the average standby generator at about $7,500 installed (last updated in 2023, so local prices may be higher). ${ST_GEN()} found generator installs rose 25.8% in 2024, the year Hurricanes Helene and Milton hit, then fell 17.8% in 2025. In their words, storms "accelerate purchasing decisions".</p>
<p>That means two things. Answer generator calls fast while the outage is fresh, and follow up for weeks, because many buyers wait on a gas line, a financing decision or a spouse. Our guide to ${A("/guides/electrical-estimate-follow-up", "following up on electrical estimates")} has the timing and wording.</p>
<p>The phone setup that works for most small shops: the office answers first, AI or a service picks up what they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for electricians. Call our demo line at {{DEMO}} and say a tree just pulled the wires off your house to hear how the AI handles it.</p>

<h2>Your Google profile during an outage</h2>
<p>People search "electrician near me" and "meter base repair" on their phones while the power's out, so your map listing is often where they call from. What helps, and what can hurt:</p>
<ul>
<li><strong>Do</strong> post short updates (which towns you're in, how to book) and add fresh, real photos. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> keep your hours accurate and reply to reviews and questions.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of a storm week. Edits like that can trigger a re-verification at the worst time.</li>
</ul>
<p>If you're not showing up in your own towns at all, start with ${A("/guides/how-to-rank-higher-on-google-maps-for-electricians", "how to rank higher on Google Maps as an electrician")}.</p>

<h2>Reviews: the outage advantage that lasts</h2>
<p>Every meter base you rebuild and every generator you install is a review you can ask for. Ask every customer the same way, by text, the day the job is done, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers: both break Google's rules. It can move fast: one roofing client went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. More in ${A("/guides/how-to-get-more-google-reviews-for-electricians", "getting more Google reviews as an electrician")}.</p>
<p>Before the next storm, run your own numbers through the ${A("/tools/missed-call-calculator?trade=electricians", "missed call calculator for electricians")} to see what one bad outage week could cost.</p>

<h2>Where we fit</h2>
<p>${WHO} For electricians we set up the outage-week side: AI answering that takes several calls at once, sorts and books, missed-call text-back, follow-up texts on generator and panel quotes, Google review requests after every job and Google Business Profile management. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["What should an electrician do right after a storm outage?", "Make sure every call gets answered: overflow to AI or an answering service, text-back for hang-ups. Sort utility problems from yours on the call, book times instead of taking messages, group jobs by neighborhood, post an update on your Google profile and follow up every generator quote for weeks."],
      ["Who fixes a meter base or weatherhead damaged in a storm?", "Many utilities treat them as the customer's. Entergy, for example, says the meter base, the pipe above it and the weatherhead are the customer's to repair, that a qualified electrician must fix them before power is restored, and that a local inspection may be needed. The meter itself is the utility's. Check your local utility's rules."],
      ["Do generator sales really go up after outages?", "ServiceTitan's contractor data shows generator installs rose 25.8% in 2024, the year of Hurricanes Helene and Milton, then fell 17.8% in 2025. Storms tend to speed up decisions people were already considering, so answer and follow up fast while the outage is fresh."],
      ["How much is a standby generator job worth?", "Inch Calculator puts the average standby generator at about $7,500 installed, though that page was last updated in 2023 and local prices vary. Either way, one generator job is worth many service calls, so treat those calls like quotes and follow up."],
      ["Should an electrician tell callers to plug a generator into an outlet?", "No. Plugging a portable generator into a wall outlet can feed power back into the lines and is dangerous. Book a time to install a proper connection or quote a standby unit instead."],
      ["How long will people wait for an electrician after a storm?", "Longer than you'd think if you give them a confirmed time and keep them updated by text. Silence is what loses them. Work out your backlog: repair requests divided by electricians times repairs per day, and tell people the honest timeline."],
    ],
  },
];
