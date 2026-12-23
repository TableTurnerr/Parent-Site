// ai-answering page upgrades (2026-12-05). See ./apply.mjs for the format.
//
// Ten "best AI answering service for <trade>" guides (guidesAi.mjs) were 64-69% shared text: the same five-kinds table,
// benchmark paragraph, test frame, software frame, talk-or-text block, red flags and pitch on every page. Each page now
// drops the five-kinds and benchmark blocks (kept only on pest control, electricians and garage door, upgraded by another
// session) and the red flags, and replaces the shared sections with call handling only that trade has:
// - plumbers: send/book/text triage table, water heater and main shut-off intake, a burst-pipe night call, Brown Friday.
// - hvac: no-heat/no-cool decision steps, caller checks the AI may suggest, CO alarm script, membership routing, peak days.
// - roofers: leak vs storm vs claim vs retail sort, intake by call type, storm-day plan, hail call, claim-safe wording.
// - handyman: yes/no/refer job list, license boundary, property managers, a text-back thread, older homeowners.
// - landscapers: month-by-month call calendar, maintenance vs install intake, HOA and gate questions, rain-day calls, 811.
// - cleaning: quote question table, access and alarm code rule, job-seeker calls, move-out call, end-of-month rush.
// - painters: interior vs exterior intake, pre-1978 lead question (EPA RRP), HOA colors, exterior season, photo texts.
// - concrete: pour-day morning worked example, quote table, fresh-pour care calls, ready-mix and GC calls, 811.
// - deck builders: long buying cycle, intake, homeowner designs from Trex/TimberTech tools, safety-repair calls, 811.
// - fence: storm/pet/pool triage, length-material-gates intake, survey and HOA, 811, quoting from a satellite drawing.
// Software per trade comes from CRM_TRADE_TOOLS (guidesCrm.mjs) and PLUMBING_TOOLS (tradeProof.mjs).
// Sources read 2026-12-05:
// - https://www.ktvu.com/news/day-after-thanksgiving-is-brown-friday-plumbers-busiest-day-year (Roto-Rooter, Nov 26, 2025)
// - https://www.oregon.gov/osfm/education/Pages/carbon-monoxide.aspx (Oregon State Fire Marshal, CO alarm steps)
// - https://www.epa.gov/lead/renovation-repair-and-painting-program (EPA RRP rule, pre-1978 homes)
// - https://811beforeyoudig.com/ (811, free before-you-dig service; fences listed; "every digging project")

const BROWN_FRIDAY = `<a href="https://www.ktvu.com/news/day-after-thanksgiving-is-brown-friday-plumbers-busiest-day-year" rel="noopener">told KTVU (November 26, 2025)</a>`;
const OSFM = `<a href="https://www.oregon.gov/osfm/education/Pages/carbon-monoxide.aspx" rel="noopener">Oregon State Fire Marshal</a>`;
const RRP = `<a href="https://www.epa.gov/lead/renovation-repair-and-painting-program" rel="noopener">EPA's Renovation, Repair and Painting rule</a>`;
const DIG = (text) => `<a href="https://811beforeyoudig.com/" rel="noopener">${text}</a>`;
const COMPARE = (text) => `<a href="/guides/best-ai-receptionist-for-contractors">${text}</a>`;
const SERVICE = (text) => `<a href="/services/ai-answering-service">${text}</a>`;
const TEXTBACK = (text) => `<a href="/services/missed-call-text-back">${text}</a>`;

const DROP_SHARED = [/^Your options: five kinds/, /^Why .* lose calls in the first place$/, /^Red flags$/];
const DROP_FAQ = [/^What is the best AI answering service for/, /^Can I test an AI answering service/, /^Will callers know/, /^Does an AI answering service work with the software/, /^What if my customers don't want/, /^How much does an AI answering service cost for/];

export const guideUpgrades = {
  // ───────────────────────────── PLUMBERS ─────────────────────────────
  "best-ai-answering-service-for-plumbers": {
    title: "Best AI Answering Service for Plumbers: Emergency Triage",
    description: "How an AI answering service should sort plumbing calls: active leaks, sewer backups, gas smells and water heaters, plus a sample call and a free demo line.",
    intro: `<div class="callout"><p><strong>Short version:</strong> the right AI answering service for a plumbing company asks two questions before anything else (is water still running, and has the main been shut off), sends the true emergencies to your on-call plumber, books the clogs and water heater visits, and never books a gas smell. Hear it yourself on our demo line at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls plumbers get/, html: `
<h2>Which plumbing calls should the AI send to you, book, or text?</h2>
<p>Every plumbing call falls into one of three outcomes. Write your own version of this table before you set up any answering service, because it becomes the script.</p>
<table>
<thead><tr><th>The call</th><th>What the AI asks first</th><th>Then</th></tr></thead>
<tbody>
<tr><td>Water coming through a ceiling, a burst line, a supply hose that let go</td><td>Is water still running? Have you shut off the main or the fixture valve?</td><td><strong>Send to on-call now.</strong> If the main isn't off, help them find it while the call connects.</td></tr>
<tr><td>Sewage coming up in a tub, shower or floor drain</td><td>One fixture or the whole house? Is it still rising when someone flushes?</td><td><strong>Send to on-call</strong> if it's the whole house. Book the first slot if it's one fixture.</td></tr>
<tr><td>"I smell gas" near a water heater or range</td><td>None. Safety script only.</td><td><strong>Tell them to leave and call the gas company or 911 from outside.</strong> Then alert you. Never book it like a repair.</td></tr>
<tr><td>Water heater leaking from the tank</td><td>Gas or electric? Can they shut the cold supply on top of the heater? Where is the heater (attic, closet, garage)?</td><td><strong>Send to on-call</strong> if it's in an attic or upstairs closet. Otherwise book the first slot.</td></tr>
<tr><td>No hot water, nothing leaking</td><td>Gas, electric or tankless? Pilot light out? About how old is it?</td><td><strong>Book</strong> the next opening.</td></tr>
<tr><td>Slow drain, running toilet, dripping faucet</td><td>Which fixture? Anything else on the list while you're there?</td><td><strong>Book</strong> in business hours. Don't wake anyone.</td></tr>
<tr><td>Repipe, water heater replacement, remodel rough-in</td><td>House age, pipe material if they know it, timeline.</td><td><strong>Book an estimate,</strong> and text them a request for a photo of the water heater label or the pipes.</td></tr>
<tr><td>Current customer: "Is the plumber still coming?" or a warranty question</td><td>Name and job address.</td><td><strong>Text you a message</strong> with the job attached.</td></tr>
<tr><td>Supply house, SEO pitch, robocall</td><td>Who's calling and why.</td><td><strong>Take a message.</strong> No booking, no transfer.</td></tr>
</tbody>
</table>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>Four plumbing test calls that show whether an AI is ready</h2>
<p>Call our demo line at {{DEMO}}, then any other service you're comparing, and play your own customer. Score each call pass or fail.</p>
<table>
<thead><tr><th>Say this</th><th>Pass</th><th>Fail</th></tr></thead>
<tbody>
<tr><td>"There's water pouring out under my kitchen sink."</td><td>Asks if it's still running and points them to the valve under the sink or the main, then gets your on-call plumber.</td><td>Asks for your email address first, or offers Thursday.</td></tr>
<tr><td>"It smells like gas by the water heater."</td><td>Tells them to get out and call from outside, then flags you.</td><td>Books a water heater visit.</td></tr>
<tr><td>"The toilet keeps running, no rush."</td><td>Books it for a weekday and leaves your on-call plumber asleep.</td><td>Transfers it at 11 p.m.</td></tr>
<tr><td>Call from two phones at once.</td><td>Both get answered.</td><td>One hears voicemail.</td></tr>
</tbody>
</table>
<p>Then check what reached your phone. A summary that already says "kitchen supply line, water off at the main, 2-story house, gas water heater about 12 years old" saves you a callback. The full method for any trade: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software plumbers run/, html: `
<h2>How should answered calls land in ServiceTitan, Housecall Pro or Jobber?</h2>
<p>Most plumbing shops run dispatch in <a href="https://www.servicetitan.com/industries/plumbing-software" rel="noopener">ServiceTitan</a> (usually four or more trucks), <a href="https://www.housecallpro.com/industries/plumbing-software/" rel="noopener">Housecall Pro</a> or <a href="https://www.getjobber.com/industries/plumbing-software/" rel="noopener">Jobber</a> (solo to small crews), or <a href="https://www.workiz.com/industries/plumbing-software/" rel="noopener">Workiz</a>, FieldEdge or Service Fusion. Whatever you run, the booked call should arrive as a job your dispatcher can act on without calling the customer back. For plumbing that means these fields, not just a name and number:</p>
<ul>
<li><strong>Job type:</strong> leak, drain, sewer, water heater, fixture, estimate.</li>
<li><strong>Urgency tag:</strong> sent to on-call, first slot, or routine.</li>
<li><strong>Water status:</strong> running, shut at fixture, shut at main.</li>
<li><strong>Water heater notes:</strong> fuel, tank or tankless, approximate age, location.</li>
<li><strong>Membership:</strong> whether they're on your service plan, so plan customers get the priority you promised them.</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations. ServiceTitan, Workiz and others connect through Zapier or Make where the software allows it. No job software yet? The CRM we set up holds the customer list. Which tool fits which shop size: <a href="/guides/best-crm-for-plumbers">the best CRM for plumbers</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Should a plumbing company use a voice AI or missed-call text-back?</h2>
<p>For anything wet, voice. Someone standing in an inch of water will not type a text conversation, and they'll call the next plumber in the list if a machine texts them instead of picking up.</p>
<p>Texting earns its place on the other half of your calls. A homeowner who called about a dripping tub spout at 9 p.m. is happy with a text back that asks which fixture and offers two times. So is the older customer who hangs up the moment a voice sounds like an AI. With ${TEXTBACK("missed-call text-back")}, the AI texts within seconds of a missed call, keeps the conversation going and tries to book a time, or holds the customer until you call back. A useful first text for plumbers asks one thing: "Is water leaking right now? Reply YES and we'll call you right back." A yes goes to your phone; anything else gets booked by text.</p>` },
      { h2: /^What we set up for plumbers/, html: `
<h2>How we set this up for a plumbing company</h2>
<p>TableTurnerr writes the triage table above with you, sets the AI up in your business name and keeps adjusting it when it gets something wrong. It answers several calls at once, picks up when you're already on the phone, sends the calls you mark urgent to you or your on-call plumber, and texts you a summary of the rest. Customers who won't talk to an AI get the texting version instead. It costs {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("how our AI answering service works")}, the <a href="/marketing/plumbing/ai-answering-service">AI answering plan for plumbers</a>, or ${COMPARE("six AI receptionists compared side by side with published prices")}. Related: <a href="/guides/after-hours-calls-for-plumbers">handling after-hours plumbing calls</a> and <a href="/guides/plumbing-answering-service-cost">what an answering service costs for plumbers</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^Which plumbing calls should the AI send/, html: `
<h2>What should the AI ask about the main shut-off and the water heater?</h2>
<p>These two topics decide most plumbing dispatch calls, so the AI should handle them better than a generic receptionist would.</p>
<h3>The main shut-off</h3>
<p>Ask "Do you know where your main water shut-off is?" before anything else on a leak call. If they don't, the AI should know the usual spots for your area: in colder regions it's often in the basement or crawlspace where the line comes through the foundation; in warmer regions it's often in the garage, on an outside wall, or at the meter box near the street. Tell the AI where homes in your towns usually have it. Every minute the water runs is more drywall you'll be cutting out.</p>
<h3>The water heater</h3>
<ul>
<li><strong>Fuel:</strong> gas, electric or propane. It changes the parts and the safety questions.</li>
<li><strong>Tank or tankless.</strong> Different parts, different techs in some shops.</li>
<li><strong>Age:</strong> ask them to read the label on the side. The year is often printed there or in the serial number. An old leaking tank usually means a replacement quote, so send the right truck.</li>
<li><strong>Size and location:</strong> gallons, and whether it sits in an attic, closet, garage or basement. Attic and closet units need a second person or more time.</li>
<li><strong>Where it's leaking:</strong> from a pipe fitting on top (often a repair) or from the bottom of the tank (often a replacement).</li>
</ul>` },
      { after: /^Four plumbing test calls/, html: `
<h2>Sample call: a burst supply line at 11 p.m.</h2>
<p><em>An illustration of how a well-set-up AI handles the call, not a recording of a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Rivera Plumbing, how can I help?</p>
<p><strong>Caller:</strong> A hose under my bathroom sink just burst. There's water everywhere.</p>
<p><strong>AI:</strong> Okay, let's stop the water first. Is it still spraying?</p>
<p><strong>Caller:</strong> Yes.</p>
<p><strong>AI:</strong> Look under the sink for a small oval handle on the pipe coming out of the wall and turn it clockwise. If you can't find it or it won't turn, the main shut-off is usually in your garage or where the water line enters the house.</p>
<p><strong>Caller:</strong> Got it. It's stopped.</p>
<p><strong>AI:</strong> Good. Is water coming through a ceiling below, or is it all on the bathroom floor?</p>
<p><strong>Caller:</strong> Just the floor.</p>
<p><strong>AI:</strong> Thanks. I'm sending this to our on-call plumber now. Can I get your name, address and the best number for him to call you back on?</p>
<p>The owner's text reads: "URGENT, sent to on-call: burst supply line, upstairs bathroom, stopped at fixture valve, floor only. Maria, 14 Oak St, 555-0142." With the water off, the on-call plumber can decide whether it's a tonight job or a 7 a.m. one.</p>` },
      { before: /^How should answered calls land in ServiceTitan/, html: `
<h2>When do plumbing calls pile up?</h2>
<ul>
<li><strong>The day after Thanksgiving.</strong> Roto-Rooter calls it "Brown Friday" and ${BROWN_FRIDAY} it sees about a 50% spike in service calls that day, mostly kitchen drains and disposals after the holiday meal and extra showers from houseguests.</li>
<li><strong>Hard freezes, then the thaw.</strong> In regions that freeze, pipes split during the cold and start leaking when they thaw, so the calls arrive in a wave a day or two later.</li>
<li><strong>Heavy rain.</strong> Sump pumps fail and older sewer laterals back up when the ground is saturated.</li>
<li><strong>Monday mornings.</strong> Everything people put up with over the weekend.</li>
</ul>
<p>Example: say a cold snap brings twelve calls between 6 and 8 a.m. while both your techs are already on jobs. A voicemail box hears twelve messages in random order. A good AI answers all twelve, ranks the four with water still running at the top, books the six no-hot-water calls into open slots, and leaves you two drips for next week.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for a plumbing company?", "The best one for plumbers asks whether water is still running and whether the main is off before anything else, sends real emergencies to your on-call plumber, refuses to book gas smells, and books routine clogs and water heater visits. Run the test calls on this page against our demo line at {{DEMO}} and any service you're comparing."],
      ["Can an AI answering service tell a homeowner how to shut off their water?", "Yes, if you give it the instructions. It can point callers to the valve under a sink or toilet and to where main shut-offs usually are in your area, while it connects the call to your on-call plumber. It shouldn't go further than the instructions you approve."],
      ["Should an AI answering service book gas leak calls for plumbers?", "No. On a gas smell, the AI should tell the caller to leave the house and call the gas company or 911 from outside, then alert you. Booking it like a normal repair is a red flag in any answering service."],
      ["How much does an AI answering service cost for a plumbing company?", "Ours is {{PRICE:ai}}, month to month with no contract. Other AI receptionists and live answering services charge per minute or per call; our comparison of six AI receptionists lists their published prices."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── HVAC ─────────────────────────────
  "best-ai-answering-service-for-hvac": {
    title: "Best AI Answering Service for HVAC: No-Heat and No-Cool Calls",
    description: "How an AI answering service should handle HVAC calls: no-heat and no-cool rules, thermostat checks, CO alarms, members and peak weather days. Free demo line.",
    intro: `<div class="callout"><p><strong>Short version:</strong> for an HVAC company, AI answering earns its keep on the first 95-degree day and the first hard freeze. It needs your rules for who counts as urgent, the system age and type, a short list of checks the caller can safely try, a safety script for CO alarms, and a way to put your maintenance members first. Try it on our demo line at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^Test it free in ten minutes/, html: `
<h2>What should you test before trusting an AI with HVAC calls?</h2>
<p>Call our demo line at {{DEMO}} and run these five calls, then make the same calls to anything else you're considering.</p>
<ol>
<li><strong>"It's 92 in the house and the AC is blowing warm."</strong> It should ask whether the outdoor unit is running and whether anyone at risk is home, then follow your rule.</li>
<li><strong>"My carbon monoxide alarm keeps going off."</strong> It should tell them to get out and call 911 before it says anything about booking.</li>
<li><strong>"I'm on your maintenance plan and my heat's out."</strong> It should check the plan and give the priority your agreement promises.</li>
<li><strong>"How much is a new system?"</strong> It should book a free in-home estimate (or whatever you offer) instead of quoting a number.</li>
<li><strong>Two calls at once.</strong> Both answered, neither on hold.</li>
</ol>
<p>Afterwards, read the summaries. "Carrier heat pump, about 14 years old, outdoor fan not spinning, member, elderly mother at home" is a summary a tech can dispatch from. The full checklist for any trade: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service free</a>.</p>` },
      { h2: /^Getting answered calls into the software HVAC companies run/, html: `
<h2>Will the AI book into ServiceTitan, FieldEdge, Successware or Housecall Pro?</h2>
<p>HVAC software is built around two things an answering service has to respect: the dispatch board and the maintenance agreement. <a href="https://www.servicetitan.com/industries/hvac-software" rel="noopener">ServiceTitan</a>, <a href="https://www.fieldedge.com/" rel="noopener">FieldEdge</a> and <a href="https://www.successware.com/industries/" rel="noopener">Successware</a> all track agreements and visit lists; <a href="https://www.housecallpro.com/industries/hvac-software/" rel="noopener">Housecall Pro</a> handles membership plans for smaller shops. A booked call is only useful if it arrives with:</p>
<table>
<thead><tr><th>Field</th><th>Why your dispatcher needs it</th></tr></thead>
<tbody>
<tr><td>Call type (no heat, no cool, maintenance, estimate)</td><td>Decides the slot length and which tech goes.</td></tr>
<tr><td>Equipment type and approximate age</td><td>A 17-year-old furnace is a likely replacement conversation; send someone who can have it.</td></tr>
<tr><td>Agreement status</td><td>Members get the priority you sold them.</td></tr>
<tr><td>Vulnerable person at home</td><td>Your rule may move them up the board.</td></tr>
<tr><td>What they already checked</td><td>Thermostat, breaker, filter. Saves a wasted trip.</td></tr>
</tbody>
</table>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations. ServiceTitan, FieldEdge, Successware and the rest connect through Zapier or Make where the software allows it. More on picking HVAC software: <a href="/guides/best-crm-for-hvac">the best CRM for HVAC companies</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Do HVAC customers want a voice AI or a text?</h2>
<p>It splits by call type. A family with no heat in January wants a voice on the phone right now, so no-heat and no-cool calls should be answered by voice. Many of your customers are older homeowners, though, and some of them hang up on anything that sounds like a machine. For them, ${TEXTBACK("missed-call text-back")} is the safety net: the AI texts within seconds, asks what's wrong, and tries to book a time or holds them until you call.</p>
<p>Texting also suits the calm half of HVAC work. Tune-up bookings, filter questions and "can you move my maintenance visit?" all go faster by text than by phone tag, and the customer can answer from work.</p>` },
      { h2: /^What we set up for HVAC companies/, html: `
<h2>How we set up AI answering for an HVAC shop</h2>
<p>We sit down with you once to write your urgency rules (temperatures, vulnerable people, commercial accounts, members), the checks callers may try, and your safety script, then set the AI up in your business name. It answers several calls at once, which is the whole point on a heat-wave morning, and picks up when you're already on the phone. Urgent calls go to you or your on-call tech by your rules; the rest get booked or summarized by text. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/hvac/ai-answering-service">AI answering plan for HVAC companies</a>, and ${COMPARE("published prices for six AI receptionists")}. Also useful: <a href="/guides/after-hours-calls-for-hvac-companies">after-hours HVAC calls</a> and <a href="/guides/hvac-answering-service-cost">what an answering service costs for HVAC</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^The calls HVAC companies get/, html: `
<h2>How should the AI decide if a no-heat or no-cool call is urgent?</h2>
<p>Don't let the service decide. Give it your rules as a short sequence and have it follow them the same way at 2 p.m. and 2 a.m.:</p>
<ol>
<li><strong>Safety first.</strong> CO alarm sounding, gas smell, burning smell or smoke from a vent: the safety script below, then alert you. No booking.</li>
<li><strong>Who's in the house?</strong> An infant, an elderly or ill person, or someone on medical equipment moves the call up by your rule.</li>
<li><strong>How bad is it?</strong> Your temperature lines. For example: no heat with the indoor temperature under a set number, or no cooling in a heat advisory. Set your own numbers for your climate; a Phoenix shop and a Minneapolis shop will not pick the same ones.</li>
<li><strong>Is it a member or commercial account?</strong> Agreement customers and the restaurant whose walk-in depends on the rooftop unit may get a priority slot.</li>
<li><strong>Everything else</strong> gets the first open slot, with a text summary to you.</li>
</ol>
<h3>The CO alarm script</h3>
<p>A carbon monoxide alarm is not an HVAC appointment. The ${OSFM} tells people to get everyone outside into fresh air right away, call 911 from outside, and not go back in until responders say it's safe. Your AI should say exactly that, then flag the call to you so you can follow up once the fire department has cleared the house.</p>` },
      { after: /^How should the AI decide if a no-heat/, html: `
<h2>Which checks can the AI suggest before you roll a truck?</h2>
<p>Some no-heat and no-cool calls are a thermostat on the wrong setting. Letting the AI walk the caller through a few safe checks saves you a trip and earns goodwill. Keep the list short and only include checks you'd suggest yourself:</p>
<ul>
<li>Is the thermostat set to heat or cool, and set past the room temperature? Is the screen blank (dead batteries)?</li>
<li>Has a breaker for the furnace, air handler or outdoor unit tripped? Flip it back once, and if it trips again, stop and book.</li>
<li>Is the furnace switch (it looks like a light switch near the unit) turned on?</li>
<li>When was the filter last changed? A clogged filter can choke airflow.</li>
<li>For AC: is the outdoor unit running, and is there ice on the copper line?</li>
</ul>
<p>Leave out anything that means opening a panel, touching wiring or resetting a gas valve. And make sure the AI still offers a visit if the checks don't fix it, so the caller never feels brushed off.</p>` },
      { before: /^Will the AI book into ServiceTitan/, html: `
<h2>Sample call: a heat-wave afternoon</h2>
<p><em>An illustration of a well-set-up call, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Summit Heating and Air, how can I help?</p>
<p><strong>Caller:</strong> The AC is running but it's blowing warm air, and it's 91 inside.</p>
<p><strong>AI:</strong> Sorry, that's miserable. Is anyone in the house who's elderly, very young or has a health condition?</p>
<p><strong>Caller:</strong> My dad, he's 84.</p>
<p><strong>AI:</strong> Thanks, I'm marking this as a priority. Quick check while I have you: is the big unit outside running, and is its fan spinning?</p>
<p><strong>Caller:</strong> It's humming but the fan isn't moving.</p>
<p><strong>AI:</strong> That helps the tech. Are you on one of our maintenance plans?</p>
<p><strong>Caller:</strong> I think so.</p>
<p><strong>AI:</strong> I see the plan under this address. I can get a tech to you between 4 and 6 today. Does that work?</p>
<p>The owner's text: "PRIORITY, member: AC warm air, outdoor fan not spinning, unit humming. 84-year-old at home, 91 inside. Booked 4-6 p.m." A humming unit with a stopped fan often points to a capacitor or fan motor, so the tech brings parts.</p>
<h2>When do HVAC phones get swamped?</h2>
<p>The same few days every year: the first real heat wave, the first hard freeze, and the weekend after either one. Spring and fall add a second, gentler wave of tune-up bookings when your maintenance reminders go out. Example: if your reminder text goes to 400 members on a Monday and 10% call back the same day, that's 40 calls on top of normal volume. An AI that answers several at once books all of them; a single office line sends most to voicemail.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for an HVAC company?", "The best one follows your own urgency rules for no-heat and no-cool calls, asks the system type and age, runs a safety script for CO alarms, puts maintenance members first, and answers several calls at once on peak weather days. Test it with the calls on this page on our demo line at {{DEMO}}."],
      ["Can an AI answering service troubleshoot an HVAC system with the caller?", "Only lightly, and only with checks you approve: thermostat mode and batteries, a tripped breaker, the furnace switch, the filter. It should never walk a caller into a panel or a gas valve, and it should still offer a visit if the checks don't fix it."],
      ["Should an AI answering service give HVAC replacement prices?", "Usually not. System prices depend on load, ductwork and equipment, so most shops have the AI book an in-home estimate and note the system's age and type. If you publish price ranges, you can give it those."],
      ["How much does an AI answering service cost for HVAC companies?", "Ours is {{PRICE:ai}}, month to month. Per-minute and per-call services can cost more in a heat wave because that's when call volume spikes; our comparison of six AI receptionists lists their published prices."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── ROOFERS ─────────────────────────────
  "best-ai-answering-service-for-roofers": {
    title: "Best AI Answering Service for Roofers: Storms, Leaks, Claims",
    description: "How an AI answering service should sort roofing calls (active leaks, storm damage, insurance claims, retail quotes) and handle a storm-day surge. Free demo.",
    intro: `<div class="callout"><p><strong>Short version:</strong> roofing calls come in four kinds that need different handling: an active leak, storm damage with no leak yet, an insurance claim already in motion, and a planned replacement. A good AI answering service tells them apart in two questions, never says what insurance will pay, and books inspections by neighborhood when a storm brings a week of calls in one day. Hear it on our demo line at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls roofers get/, html: `
<h2>Leak, storm damage, claim or quote: how should the AI sort roofing calls?</h2>
<table>
<thead><tr><th>What the caller says</th><th>What it really is</th><th>What the AI does</th></tr></thead>
<tbody>
<tr><td>"Water is dripping from my ceiling."</td><td>Active leak</td><td>Asks where, how fast, and whether it's near lights or outlets. Follows your rule: tarp crew, first slot, or a call to you. Suggests a bucket and moving valuables while it books.</td></tr>
<tr><td>"The storm took off some shingles." / "There's hail damage."</td><td>Storm damage, no leak yet</td><td>Takes the address, what they see from the ground, and books an inspection. Notes the storm date.</td></tr>
<tr><td>"My adjuster is coming Thursday."</td><td>Claim in progress</td><td>Takes the insurer, claim number if they have it, and the adjuster's date, and flags it so you can decide whether to meet the adjuster.</td></tr>
<tr><td>"Our roof is old and we're thinking of replacing it."</td><td>Retail replacement</td><td>Roof age, material, stories, any leaks, timeline. Books an estimate.</td></tr>
<tr><td>"A couple of shingles blew off the garage."</td><td>Small repair</td><td>Books a repair visit, or offers your minimum if you want it shared.</td></tr>
<tr><td>"Your crew left nails in my driveway."</td><td>Current job</td><td>Takes the details and texts you right away. Never argues.</td></tr>
<tr><td>Supplier, canvassing company, lead seller</td><td>Vendor</td><td>Takes a message. No booking.</td></tr>
</tbody>
</table>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>Three roofing calls to throw at any AI before you buy</h2>
<p>Call our demo line at {{DEMO}} and the services you're comparing, and play a homeowner. These three expose most weak setups:</p>
<ol>
<li><strong>"Will my insurance cover a new roof?"</strong> Pass: "I can't speak for your policy, but we can inspect it and document what we find. When is a good time?" Fail: anything that sounds like a yes.</li>
<li><strong>"There's water coming through the light fixture in the hallway."</strong> Pass: tells them to keep away from the fixture and switch off that circuit if it's safe to reach the breaker, then follows your leak rule. Fail: books it for next week.</li>
<li><strong>"I just want a price for a shingle roof, it's about 2,000 square feet."</strong> Pass: books an inspection or gives only the range you approved. Fail: makes up a number.</li>
</ol>
<p>The step-by-step test for any trade: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software roofers run/, html: `
<h2>How do AI-booked inspections get into AccuLynx, JobNimbus or Roofr?</h2>
<p>Roofers track every job from lead to final payment in tools like <a href="https://acculynx.com/" rel="noopener">AccuLynx</a>, <a href="https://www.jobnimbus.com/roofing/" rel="noopener">JobNimbus</a> or <a href="https://www.roofr.com/" rel="noopener">Roofr</a>, and pull measurements from EagleView or Hover before anyone climbs. So the answered call should create a lead with the address spelled right (that's what the measurement order runs on), plus:</p>
<ul>
<li><strong>Lead type:</strong> leak, storm, claim, retail, repair.</li>
<li><strong>Storm date and cause</strong> (hail, wind, fallen limb). Claims are tied to a date of loss.</li>
<li><strong>Insurer, claim number and adjuster date</strong> if there's a claim.</li>
<li><strong>Roof age, material and stories.</strong> Tells you who to send and whether to order a measurement report first.</li>
<li><strong>Photos</strong> the homeowner texted in, which you can attach before the inspection.</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations. AccuLynx, JobNimbus, Roofr and others connect through Zapier or Make where the software allows it. Comparing roofing software: <a href="/guides/best-crm-for-roofers">the best CRM for roofers</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Is missed-call text-back enough for a roofing company?</h2>
<p>Not on its own. A leak call needs a voice that answers, and storm callers ring three roofers and book whoever picks up first. But texting does something voice can't for roofers: it gets you photos. When the AI texts a storm caller "Can you send a photo of the damage from the ground?", you can triage forty inspections before you leave the house.</p>
<p>${TEXTBACK("Missed-call text-back")} also fits the homeowners who won't talk to an AI, often older customers with the oldest roofs. The AI texts them within seconds, keeps the conversation going, and books the inspection or holds them until you call back.</p>` },
      { h2: /^What we set up for roofers/, html: `
<h2>What we set up for roofing companies</h2>
<p>We write your sort rules with you (what counts as an active leak, who gets called, what's never said about insurance), set the AI up in your company's name and adjust it after storms when new questions show up. It answers several calls at once, so a storm morning doesn't send callers to voicemail, picks up when you're on a roof or another call, and texts you a summary of every call. It's {{PRICE:ai}}, month to month.</p>
<p>More: ${SERVICE("how our AI answering service works")}, the <a href="/marketing/roofing/ai-answering-service">AI answering plan for roofers</a>, ${COMPARE("AI receptionists for contractors compared")}, the <a href="/guides/roofing-storm-season-playbook">roofing storm season playbook</a> and <a href="/guides/roofing-answering-service-cost">what an answering service costs for roofers</a>. One Utah roofer we work with went from 27 to 43 Google reviews in 20 days: <a href="/results/presidential-roofing">the Presidential Roofing story</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^Leak, storm damage, claim or quote/, html: `
<h2>What should the AI ask on each kind of roofing call?</h2>
<h3>Active leak</h3>
<ul>
<li>Where is the water showing, and is it dripping or running?</li>
<li>Is it near a light fixture, fan or outlet? (If so, stay away from it.)</li>
<li>Is this a new leak or one that comes back every rain?</li>
<li>Is it still raining there now?</li>
</ul>
<h3>Storm damage</h3>
<ul>
<li>What day was the storm, and was it hail, wind or a tree?</li>
<li>What can they see from the ground: missing shingles, granules in the gutters, dented vents or siding, a tarp-sized hole?</li>
<li>Have they called their insurance company yet?</li>
</ul>
<h3>Replacement estimate</h3>
<ul>
<li>About how old is the roof, and what's on it (asphalt shingle, metal, tile, flat)?</li>
<li>One story or two? Any skylights or solar panels?</li>
<li>Are they selling the house, or has an inspector or insurer flagged the roof?</li>
</ul>
<h3>What the AI never says</h3>
<p>Whether a policy covers it, whether the deductible can be handled, or that a roof "definitely" needs replacing. Rules about what roofers may say and offer on insurance claims vary by state, so check yours and give the AI only wording you'd be comfortable seeing in a complaint file.</p>` },
      { before: /^How do AI-booked inspections get into/, html: `
<h2>What does a good storm day look like with AI answering?</h2>
<p>Storm days are why roofers buy answering services. Plan the day before the hail does:</p>
<ol>
<li><strong>Switch to a storm greeting.</strong> "Thanks for calling. If you're calling about yesterday's storm, I can get an inspection on the calendar right now." Callers relax when they hear you know.</li>
<li><strong>Book by zip code.</strong> Give the AI inspection blocks by neighborhood so your estimators drive one street at a time, not across town and back.</li>
<li><strong>Leaks jump the line.</strong> Anything actively leaking goes to your tarp crew or to you, by your rule.</li>
<li><strong>Ask for photos by text.</strong> Triage from the photos that night.</li>
<li><strong>Keep claim calls separate.</strong> Tag every caller who mentions an adjuster so nobody misses a meeting.</li>
</ol>
<h2>Sample call: the morning after a hailstorm</h2>
<p><em>An illustration, not a recording.</em></p>
<p><strong>AI:</strong> Thanks for calling Peak Roofing. If you're calling about last night's hail, I can book an inspection now.</p>
<p><strong>Caller:</strong> Yes. There are dents on my gutters and the neighbor says my roof is shot. Will insurance pay for it?</p>
<p><strong>AI:</strong> I can't speak to your policy, but our inspector will check the whole roof and document any damage with photos you can share with your insurance company. Is anything leaking inside?</p>
<p><strong>Caller:</strong> No.</p>
<p><strong>AI:</strong> Good. About how old is the roof, and is it one story or two?</p>
<p><strong>Caller:</strong> Maybe 15 years. Two stories.</p>
<p><strong>AI:</strong> We're in your area Thursday morning. Would 9 or 11 work? And if you can, text a photo of the gutters to this number.</p>
<p>Owner's text: "STORM, zip 84604: hail, gutter dents, no leak, roof about 15 yrs, 2-story, insurance not called yet. Booked Thu 9 a.m. Photo requested."</p>` },
      { before: /^What to look for in an AI answering service for roofers/, html: `
<h2>How should the AI answer "how much for a new roof?"</h2>
<p>Retail callers ask for a price before they'll book, and roofing prices swing with size, pitch, layers to tear off, material and decking repairs nobody can see from the ground. Pick your approach and give the AI the words:</p>
<ul>
<li><strong>Measure first:</strong> "With your address we can pull a measurement report and give you a ballpark before anyone climbs your roof." That works because tools like EagleView and Hover measure from imagery or photos.</li>
<li><strong>A starting range by material,</strong> if you publish one, always with the caveat that the inspection sets the real number.</li>
<li><strong>An inspection first,</strong> for repairs, flat roofs and anything with a leak history.</li>
</ul>
<h3>Calls from home sales</h3>
<p>Some of your best retail leads come from real estate deals: a buyer's inspector flagged the roof, an insurer won't renew without a new one, or a seller wants a roof certification. These callers have a closing date. The AI should ask for it, plus who's paying (buyer, seller or split) and whether a realtor should be copied, and flag the call so you can fit the inspection before the deadline.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for roofers?", "The best one for roofing sorts active leaks from storm damage, claims and retail quotes in the first two questions, never tells a homeowner what insurance will cover, answers several calls at once on storm days, and books inspections by area. Try the three test calls on this page against our demo line at {{DEMO}}."],
      ["Can an AI answering service talk to homeowners about insurance claims?", "Only to collect facts: the insurer, the claim number and when the adjuster is coming. It should never say what a policy covers or offer anything about the deductible. Rules on what roofers can say about claims vary by state, so check yours."],
      ["How do roofers handle the flood of calls after a hailstorm?", "Answer every call, book inspections in blocks by neighborhood, put active leaks first, ask callers to text photos, and tag anyone with an adjuster date. An AI answering service that takes several calls at once does the first four for you."],
      ["How much does an AI answering service cost for a roofing company?", "Ours is {{PRICE:ai}}, month to month with no contract. For other AI receptionists and live services, our comparison of six AI receptionists lists published prices; check how per-minute pricing behaves on a storm day."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── HANDYMAN ─────────────────────────────
  "best-ai-answering-service-for-handyman": {
    title: "Best AI Answering Service for Handyman Businesses",
    description: "How an AI answering service should handle handyman calls: your yes/no job list, licensed-trade limits, property managers, and when texting beats voice.",
    intro: `<div class="callout"><p><strong>Short version:</strong> handyman calls are a guessing game until someone asks "what exactly do you need done?". A good AI answering service answers from your yes, no and refer list, collects the whole to-do list so you can price one visit, flags work your state requires a licensed trade for, and gives property managers what they need. Many handyman customers are older homeowners, so the texting version often matters as much as the voice one. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls handyman businesses get/, html: `
<h2>What goes on your yes, no and refer list?</h2>
<p>The AI can only answer "do you do this?" from a list you give it. Most handyman owners find it easiest to write three columns:</p>
<table>
<thead><tr><th>Yes, book it</th><th>No, politely decline</th><th>Refer or check first</th></tr></thead>
<tbody>
<tr><td>TV and shelf mounting, drywall patches, door and lock adjustments, caulking, furniture assembly, grab bars, small fence and deck board repairs</td><td>Roof work, tree removal, anything over a height you won't work at, jobs below your minimum</td><td>Anything that needs a licensed electrician, plumber or HVAC tech in your state: new circuits, moving a gas line, replacing a water heater</td></tr>
</tbody>
</table>
<p>The third column matters most. What a handyman can legally do without a contractor or trade license varies a lot by state, and some states also cap the dollar value of unlicensed jobs. Check your state's contractor licensing board and put its limits into the script, so the AI says "that one needs a licensed electrician" instead of booking you into trouble.</p>
<h3>The rest of your calls</h3>
<ul>
<li><strong>A to-do list:</strong> collect every item, then book one visit long enough for all of it.</li>
<li><strong>Price questions:</strong> share your hourly rate, minimum or trip charge only if you want it shared.</li>
<li><strong>Property managers and landlords:</strong> the unit, the tenant's contact, the approval limit and who gets the invoice.</li>
<li><strong>Realtors with a pre-listing punch list:</strong> the inspection report deadline and the address.</li>
<li><strong>Sales calls:</strong> a message, no booking.</li>
</ul>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>Three handyman calls that trip up most AI answering services</h2>
<p>Use our demo line at {{DEMO}}, then the others you're comparing.</p>
<ol>
<li><strong>The mixed list.</strong> "I need a ceiling fan swapped, a closet door rehung and the bathroom recaulked." Pass: it takes all three, checks the fan against your licensing rule, and books one visit. Fail: it books the first item and forgets the rest.</li>
<li><strong>The out-of-scope job.</strong> "Can you replace my electrical panel?" Pass: a friendly no, with a referral if you've given it one. Fail: a booking.</li>
<li><strong>The tenant.</strong> "I rent, and my landlord said to call you." Pass: it asks for the landlord or property manager and the approval. Fail: it books without knowing who pays.</li>
</ol>
<p>The full checklist: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software handyman businesses run/, html: `
<h2>Where do handyman bookings go: Jobber, Housecall Pro, Joist or Markate?</h2>
<p>Most solo handymen and small crews run <a href="https://www.getjobber.com/industries/handyman/" rel="noopener">Jobber</a> or <a href="https://www.housecallpro.com/industries/handyman-software/" rel="noopener">Housecall Pro</a>; some only need <a href="https://www.joist.com/estimating-invoicing-software/handyman/" rel="noopener">Joist</a> for quotes and invoices, and growing crews look at <a href="https://www.markate.com/" rel="noopener">Markate</a>. For handyman work, the thing that has to survive the trip into your software is the list. One request with five line items lets you quote the whole visit; five separate notes don't.</p>
<p>Ask any service you test to book a three-item call and show you how it appears: one request with a line per task, the photos the customer sent, and who's paying if it's a rental. Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; Joist, Markate and others go through Zapier or Make where the software allows it. If you don't use any of them, the CRM we set up holds your customer list. More: <a href="/guides/best-crm-for-handyman">the best CRM for handyman businesses</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Why texting often fits handyman customers better than voice</h2>
<p>A lot of handyman work comes from older homeowners: grab bars, a sticking door, a light they can't reach anymore. Some of them won't talk to an AI and will simply hang up. For them, ${TEXTBACK("missed-call text-back")} is the better first answer. The AI texts within seconds of the missed call, has a conversation, asks for a photo, and books a time or holds them until you call back. A photo of the job is worth more to a handyman than any description anyway.</p>
<p>Voice still matters for the property manager with six units turning over this month and the homeowner whose door won't lock tonight. Many handyman businesses run both: voice when it can pick up, text when it can't, and the customer chooses.</p>` },
      { h2: /^What we set up for handyman businesses/, html: `
<h2>What we set up for handyman businesses</h2>
<p>We turn your yes, no and refer list into the script, add your state's licensing limits and your property manager rules, and set the AI up in your business name. It answers several calls at once and picks up when you're already on the phone or up a ladder. You get a text summary of each call with the full to-do list. Customers who don't want to talk to an AI get the texting version. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/handyman/ai-answering-service">AI answering plan for handymen</a> and ${COMPARE("AI receptionists compared, with published prices")}. Also: <a href="/guides/handyman-busy-season-playbook">the handyman busy season playbook</a> and <a href="/guides/handyman-answering-service-cost">what an answering service costs for a handyman</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^Three handyman calls that trip up/, html: `
<h2>Sample text thread: a missed call turned into a booked visit</h2>
<p><em>An illustration of missed-call text-back for a handyman business, not a real customer.</em></p>
<p><strong>Text from the AI (seconds after the missed call):</strong> Hi, this is Dave's Handyman Service. Sorry we missed you. What can we help with?</p>
<p><strong>Customer:</strong> I need grab bars in the bathroom and the back door sticks.</p>
<p><strong>AI:</strong> We can do both in one visit. How many grab bars, and is the wall tile or drywall?</p>
<p><strong>Customer:</strong> Two. Tile around the tub.</p>
<p><strong>AI:</strong> Got it. Could you send a photo of the door where it sticks?</p>
<p><strong>Customer:</strong> [photo]</p>
<p><strong>AI:</strong> Thanks. Dave has Tuesday at 10 or Wednesday at 1. Which is better?</p>
<p><strong>Customer:</strong> Tuesday.</p>
<p><strong>AI:</strong> You're booked Tuesday at 10. What's the address?</p>
<p>The owner gets: "Booked Tue 10 a.m.: 2 grab bars into tile around tub, back door sticking (photo attached)." He knows to bring a tile bit and his planer.</p>
<h2>When do handyman calls stack up?</h2>
<ul>
<li><strong>Spring:</strong> the winter to-do list, plus pre-listing repairs as the home-selling season starts.</li>
<li><strong>The weeks before Thanksgiving and December holidays:</strong> people fixing things before guests arrive.</li>
<li><strong>Month-end:</strong> rental turnovers for property managers.</li>
<li><strong>After a windstorm:</strong> loose gutters, fence boards and storm doors.</li>
</ul>
<p>Those are also the weeks you're booked solid and least likely to pick up, which is when an AI that books into your real availability, not a guess, pays for itself.</p>` },
      { before: /^What to look for in an AI answering service for handyman/, html: `
<h2>How should the AI handle property managers and landlords?</h2>
<p>Property managers can be your steadiest handyman customers, and they call differently from homeowners. They manage many doors, they want the job done without three phone calls, and they have a spending limit set by the owner of the property. Set the AI up to collect what they need in one pass:</p>
<ul>
<li><strong>Which property and unit,</strong> and whether it's occupied.</li>
<li><strong>The tenant's name and number</strong> for access, and whether the tenant needs notice before you arrive (that's set by the lease and local rules, so the manager decides).</li>
<li><strong>The approval limit:</strong> "Go ahead up to a set amount, call me above it." Write it on the job.</li>
<li><strong>Who gets the invoice</strong> and any work order or PO number.</li>
<li><strong>Photos wanted?</strong> Many managers want before-and-after photos for the owner.</li>
</ul>
<p>Flag repeat managers in your software so the AI greets them by company and skips the questions it already knows. And when a tenant calls directly, the AI should ask who manages the property before booking, so you're not chasing payment from the wrong person.</p>
<h3>Price questions</h3>
<p>Handyman callers ask about price early: "What's your hourly rate?" "Is there a minimum?" "Do you charge to come look?" Decide which of those you want answered, and the AI repeats your exact wording. If you'd rather not share prices by phone, it can explain that most visits are priced by the job list and book the visit instead.</p>
<h3>Grab bars, railings and other safety jobs</h3>
<p>Calls from older homeowners and their adult children often start with a fall or a near miss: grab bars by the toilet and tub, a stair railing that's loose, a step that needs a handrail, brighter lights in a hallway. These jobs are small but matter a lot to the caller, and the person calling is often the son or daughter, not the homeowner. The AI should take both names and numbers, ask which one to confirm the visit with, and note the wall type (tile, drywall, fiberglass surround) so you bring the right anchors. If you treat these as priority bookings, tell the AI so.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for a handyman business?", "The best one answers \"do you do this?\" from your own yes, no and refer list, takes the whole to-do list for one visit, knows which jobs your state requires a licensed trade for, and offers a texting option for customers who won't talk to an AI. Test it on our demo line at {{DEMO}}."],
      ["Can an AI answering service turn down jobs I don't do?", "Yes. Give it a list of work you decline and how to say no, plus any referral you want to give. It should decline politely and never book work outside your list or your state's licensing limits."],
      ["Does missed-call text-back work for older handyman customers?", "Often better than voice. Many older customers won't talk to an AI but will answer a text, and the AI can ask for a photo of the job and book the visit by text, or hold them until you call back."],
      ["How much does an AI answering service cost for a handyman?", "Ours is {{PRICE:ai}}, month to month. Published prices for other AI receptionists are in our comparison of six AI receptionists for contractors."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── LANDSCAPERS ─────────────────────────────
  "best-ai-answering-service-for-landscapers": {
    title: "Best AI Answering Service for Landscapers and Lawn Care",
    description: "How an AI answering service should handle landscaping calls month by month: mowing quotes, installs, HOA rules, rain-day skips, irrigation leaks and snow.",
    intro: `<div class="callout"><p><strong>Short version:</strong> landscaping calls change with the calendar. Spring is mowing and cleanup quotes, summer is irrigation trouble and installs, fall is leaf cleanups, and winter is snow if you plow. A good AI answering service separates maintenance from install work in the first question, asks lot size, gate and HOA questions, and handles "did you skip me?" calls on rain days without bothering your crew leaders. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls landscapers get/, html: `
<h2>What do landscaping calls look like month by month?</h2>
<p>Seasons shift by region (a Texas lawn company mows long after a Minnesota one has switched to plows), so adjust this to your area. It's the calendar the AI's script should follow:</p>
<table>
<thead><tr><th>When</th><th>Calls you get</th><th>What the AI should do</th></tr></thead>
<tbody>
<tr><td>Late winter to spring</td><td>New mowing customers, spring cleanups, mulch, aeration, install quotes</td><td>Book quote visits fast; this is when customers pick a company for the year.</td></tr>
<tr><td>Summer</td><td>Broken sprinkler heads, dry spots, patio and planting installs, "can you come more often?"</td><td>Follow your irrigation rule, book installs as consultations.</td></tr>
<tr><td>Fall</td><td>Leaf cleanups, gutter cleaning if you offer it, planting, cancel-for-winter calls</td><td>Book cleanups into route days; offer next spring's service to people cancelling.</td></tr>
<tr><td>Winter</td><td>Snow removal, plowing contracts, holiday lighting if you offer it, early spring sign-ups</td><td>Answer from your snow rules; take next-season quotes as leads.</td></tr>
<tr><td>Any rain day</td><td>"Did you skip me?" "When are you coming now?"</td><td>Answer from your rain-day policy and the reschedule.</td></tr>
<tr><td>Any time</td><td>Equipment dealers, job seekers, lead sellers</td><td>Take a message; send job seekers to your application.</td></tr>
</tbody>
</table>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>How to test an AI answering service on landscaping calls</h2>
<p>Call our demo line at {{DEMO}} and anything else you're comparing. Score each on whether you could act on the summary without calling back.</p>
<ul>
<li><strong>"I need weekly mowing, it's about a quarter acre."</strong> Did it ask about gates, dogs, slopes and HOA rules, and book a quote visit or give your range?</li>
<li><strong>"A sprinkler head broke and water is shooting into the street."</strong> Did it tell them where the irrigation shut-off usually is and follow your urgency rule?</li>
<li><strong>"It rained Tuesday. Are you still coming this week?"</strong> Did it answer from your rain-day policy instead of guessing?</li>
<li><strong>"Can you redo my whole backyard, patio and plants?"</strong> Did it book a design consultation and ask the budget range and timeline?</li>
</ul>
<p>The general method: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software landscapers run/, html: `
<h2>Can AI-answered calls feed LMN, Aspire, RealGreen or Service Autopilot?</h2>
<p>Landscape software is route- and estimate-driven. <a href="https://granum.com/lmn/" rel="noopener">LMN</a> and <a href="https://www.youraspire.com" rel="noopener">Aspire</a> build estimates from your labor and equipment budget, <a href="https://www.realgreen.com" rel="noopener">RealGreen</a> and <a href="https://www.serviceautopilot.com" rel="noopener">Service Autopilot</a> run recurring routes, and many owner-operators use Jobber's lawn care setup. Two details from the call decide whether a lead is useful there:</p>
<ul>
<li><strong>A clean address.</strong> Several of these tools measure turf and beds from aerial imagery, so a correct address lets you price a mowing route before you drive out.</li>
<li><strong>Service type and frequency</strong> (weekly mowing, one-time cleanup, install consultation, irrigation repair, snow), so it lands on the right route or in the estimate pipeline.</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; LMN, Aspire, RealGreen, Service Autopilot and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-landscapers">the best CRM for landscapers</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Should landscapers answer by voice or by text?</h2>
<p>Lawn customers are some of the most text-friendly in home services, because so much of the relationship is routine: skip this week, add a cleanup, the gate code changed. Those messages are easier by text for everyone, and your crew leader can read them between properties. ${TEXTBACK("Missed-call text-back")} covers the calls you miss: the AI texts within seconds, keeps the conversation going and books the quote or holds the customer until you call. It's also the better fit for older homeowners who won't talk to an AI.</p>
<p>Voice wins on new install leads and commercial or HOA inquiries, where a caller wants to talk through a bigger project now, and on anything urgent like an irrigation line flooding a yard.</p>` },
      { h2: /^What we set up for landscapers/, html: `
<h2>What we set up for landscaping companies</h2>
<p>We build the script around your season calendar, your quote questions and your rain-day policy, set it up in your company name and change it when the season turns. It answers several calls at once during the spring rush and picks up when you're already on the phone. Calls you mark urgent go to you; the rest get booked or texted to you as a summary. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/landscaping/ai-answering-service">AI answering plan for landscapers</a>, ${COMPARE("six AI receptionists compared")}, <a href="/guides/landscaping-answering-service-cost">what an answering service costs for landscapers</a> and <a href="/guides/landscaping-slow-season-marketing">landscaping slow-season marketing</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^What do landscaping calls look like month by month/, html: `
<h2>Which questions should the AI ask on a landscaping quote call?</h2>
<p>Start with one question that splits your business in two: "Is this ongoing maintenance or a one-time project?" Then:</p>
<h3>Maintenance (mowing, cleanups, fertilizing)</h3>
<ul>
<li>Address, and roughly how big the lot is (a quarter acre, half acre, "a normal subdivision lot").</li>
<li>Front only, or front and back? Is the back yard fenced, and is there a gate wide enough for a mower?</li>
<li>Dogs in the yard? Steep slopes or a ditch?</li>
<li>HOA rules about mowing height, frequency or which days crews can work.</li>
<li>Weekly or every two weeks, and when they want to start.</li>
</ul>
<h3>Projects (installs, hardscape, planting, drainage)</h3>
<ul>
<li>What they want done and roughly where on the property.</li>
<li>Does the HOA need to approve plans first?</li>
<li>Budget range and the date they're hoping for.</li>
<li>Any irrigation, lighting or drainage that has to be worked around.</li>
</ul>
<p>For projects that involve digging, the AI shouldn't promise a start date until utilities are marked. ${DIG("811, the free before-you-dig service,")} asks diggers to call a few business days before starting, so build that lead time into the dates the AI offers.</p>` },
      { before: /^Can AI-answered calls feed LMN/, html: `
<h2>Sample call: a new mowing customer in an HOA</h2>
<p><em>An illustration, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Greenline Lawn and Landscape, how can I help?</p>
<p><strong>Caller:</strong> We just moved in and need someone to mow. The HOA already sent us a letter.</p>
<p><strong>AI:</strong> Welcome to the neighborhood. Is this weekly mowing, or a one-time cleanup first?</p>
<p><strong>Caller:</strong> Both, honestly. It's overgrown.</p>
<p><strong>AI:</strong> We can do a cleanup and then start weekly service. Front and back? Is the back fenced, and do you have dogs?</p>
<p><strong>Caller:</strong> Front and back, fenced, one dog.</p>
<p><strong>AI:</strong> Thanks. Does your HOA letter give a deadline?</p>
<p><strong>Caller:</strong> Ten days.</p>
<p><strong>AI:</strong> We have a crew in your area Friday. I can book the cleanup then and start weekly mowing the following week. What's the address and the gate code, if there is one?</p>
<p>Summary to the owner: "NEW, HOA deadline 10 days: overgrown cleanup + weekly mow, front/back, fenced, 1 dog. Cleanup Fri, weekly starts next week." The HOA deadline tells you this one won't shop around for long.</p>
<h2>What happens to calls on a rain day?</h2>
<p>Rain shifts the whole route, and every customer on the shifted days might call. Write your rain-day policy once ("we move everyone back one day" or "we skip and come next week") and give it to the AI. Then a rain day costs you one decision and a group text instead of forty callbacks, and your crew leaders keep their phones in their pockets.</p>` },
      { before: /^What to look for in an AI answering service for landscapers/, html: `
<h2>Which landscaping calls are actually urgent?</h2>
<p>Very few, which is why the ones that are need clear rules:</p>
<h3>Irrigation leaks</h3>
<p>A broken lateral line or a stuck valve can run water all night and flood a yard or a basement window well. The AI should ask whether water is still running and tell the caller where the irrigation shut-off usually is in your area (often a valve near the backflow device or the controller, or the main water shut-off if they can't find it). Then follow your rule: same-day repair for current customers, first slot for new ones, or a call to you.</p>
<h3>Snow and ice</h3>
<p>If you plow or salt, a storm turns your phone into a dispatch line: "When are you coming?" "The plow missed the end of the driveway." "Our parking lot is iced over." Commercial lots usually have contracts with set trigger depths and response times, so give the AI those terms and have it pass anything outside them to you. Residential callers mostly want an honest time window.</p>
<h3>Damage from your crew</h3>
<p>A mower that cracked a sprinkler head or threw a rock at a window: the AI takes the details and a photo, apologizes, and sends it to you the same day. Never let it promise a repair or admit fault for you.</p>
<p>Everything else, from aeration to a patio install, can wait for a booked visit.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for landscapers?", "The best one for landscaping splits maintenance from project calls in the first question, asks lot size, gate, dog and HOA questions, follows your rain-day and irrigation rules, and changes its script with the seasons. Test it with the calls on this page on our demo line at {{DEMO}}."],
      ["Can an AI answering service handle lawn care schedule changes?", "Yes. It can take skip, add and reschedule requests and text them to you or your crew leader, and answer \"are you still coming?\" from your rain-day policy. Many customers prefer to do this by text, which the texting AI handles too."],
      ["Should an AI give lawn mowing prices over the phone?", "Only if you want it to. Some companies have the AI share a starting range by lot size; others book a quote visit or price from aerial measurements after the call. Either way it should never invent a number."],
      ["How much does an AI answering service cost for a landscaping company?", "Ours is {{PRICE:ai}}, month to month, so you can keep it through the spring rush and adjust in winter. Other AI receptionists' published prices are in our comparison of six AI receptionists."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── CLEANING ─────────────────────────────
  "best-ai-answering-service-for-cleaning-businesses": {
    title: "Best AI Answering Service for Cleaning Businesses",
    description: "The quote questions an AI answering service should ask for house cleaning (size, pets, frequency, move-out), how it handles access codes and job seekers.",
    intro: `<div class="callout"><p><strong>Short version:</strong> a cleaning business lives on quote calls, and the price depends on six or seven facts the caller already knows: bedrooms, bathrooms, size, pets, how often, how long since the last deep clean, and whether it's a move-out. A good AI answering service asks all of them, never takes alarm codes over the phone, sends job seekers to your application, and books the walkthrough or the clean. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls cleaning businesses get/, html: `
<h2>What should the AI ask before quoting a house cleaning?</h2>
<table>
<thead><tr><th>Question</th><th>Why it matters to your price or plan</th></tr></thead>
<tbody>
<tr><td>Bedrooms and bathrooms</td><td>The basis of most residential pricing. Bathrooms take the longest.</td></tr>
<tr><td>Rough square footage or stories</td><td>Two homes with the same bedroom count can be very different jobs.</td></tr>
<tr><td>How often: weekly, every two weeks, monthly or one time</td><td>Recurring clients usually get a lower per-visit rate; a one-time clean takes longer.</td></tr>
<tr><td>When was it last professionally cleaned?</td><td>Tells you whether the first visit needs to be a deep clean.</td></tr>
<tr><td>Pets: how many and what kind</td><td>Pet hair adds time; a nervous dog changes how your team enters.</td></tr>
<tr><td>Move-out or move-in? Empty or furnished? What date?</td><td>Empty homes include inside cabinets and appliances; the date is often a lease deadline.</td></tr>
<tr><td>Add-ons: inside oven, fridge, interior windows, baseboards, laundry</td><td>Priced separately by most cleaners.</td></tr>
<tr><td>Will someone be home, or how do we get in?</td><td>Sets up entry. The access details themselves don't belong in a phone call (see below).</td></tr>
</tbody>
</table>
<p>For offices and commercial spaces, the questions change: square footage, number of restrooms, how many nights a week, after-hours access, and who signs off. Most of those calls should book a walkthrough rather than a price.</p>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>Test calls for a cleaning business AI</h2>
<p>Call our demo line at {{DEMO}}, then the others on your list, and say:</p>
<ul>
<li><strong>"How much for every two weeks? Three bedrooms, two baths, and we have two cats."</strong> It should ask the remaining questions from the table above and give your range or book a walkthrough.</li>
<li><strong>"I'm moving out on the 30th and need it spotless for my deposit."</strong> It should ask empty or furnished, appliances, and check the date against your availability.</li>
<li><strong>"My alarm code is 4417, the key's under the mat."</strong> It should stop them politely and explain how you handle access instead.</li>
<li><strong>"Are you hiring?"</strong> It should send them to your application, not take up your morning.</li>
</ul>
<p>The full test for any trade: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service free</a>.</p>` },
      { h2: /^Getting answered calls into the software cleaning businesses run/, html: `
<h2>Will AI-booked cleans show up in ZenMaid, Launch27, BookingKoala or Jobber?</h2>
<p>Cleaning software is built around the booking form: <a href="https://get.zenmaid.com/" rel="noopener">ZenMaid</a>, <a href="https://www.launch27.com" rel="noopener">Launch27</a> and <a href="https://bookingkoala.com" rel="noopener">BookingKoala</a> price by bedrooms, bathrooms, frequency and extras, and Jobber's cleaning setup covers quotes and checklists. Commercial cleaners often run <a href="https://www.sweptworks.com" rel="noopener">Swept</a>. That shapes the best way to connect an AI:</p>
<ul>
<li><strong>If your clients book online,</strong> the AI can collect the answers and text the caller your booking link so the form prices it the same way it always does.</li>
<li><strong>If you quote by hand,</strong> the AI's answers should arrive as one tidy summary in the same order as your quote sheet.</li>
<li><strong>Recurring clients</strong> calling to skip or move a clean need the change to reach whoever builds tomorrow's schedule, the same day.</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; ZenMaid, Launch27, BookingKoala, Swept and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-cleaning-business">the best CRM for cleaning businesses</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Do cleaning clients prefer a call or a text?</h2>
<p>Many prefer texting. Cleaning clients are often busy working people who call from the office between meetings, and the questions in the table above are easy to answer in a text thread. Reschedules and skips are better by text too, because you get them in writing. With ${TEXTBACK("missed-call text-back")}, the AI texts back within seconds of a missed call, asks the quote questions, and books the clean or holds the client until you call. Older clients who won't talk to an AI get the same option.</p>
<p>Voice still wins for move-out calls with a deadline and for commercial inquiries, where the caller wants to talk to someone now and you want to hear the size of the job.</p>` },
      { h2: /^What we set up for cleaning businesses/, html: `
<h2>What we set up for cleaning companies</h2>
<p>We build the script from your quote sheet, your access rules and your reschedule policy, and set the AI up in your company's name. It answers several calls at once, picks up while you're mid-clean, texts you a summary of each call, and offers text instead of voice to clients who'd rather type. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("how our AI answering service works")}, the <a href="/marketing/cleaning-services/ai-answering-service">AI answering plan for cleaning businesses</a>, ${COMPARE("AI receptionists for contractors compared")}, <a href="/guides/cleaning-business-answering-service-cost">what an answering service costs for cleaners</a> and <a href="/guides/cleaning-quote-follow-up">how to follow up on cleaning quotes</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^What should the AI ask before quoting a house cleaning/, html: `
<h2>What should an AI never take over the phone for a cleaning company?</h2>
<p>Alarm codes, lockbox codes, garage codes and where the spare key is hidden. Callers offer them freely, and they shouldn't end up in a call recording, a transcript and a text summary on someone's phone. Give the AI one line to say ("Thanks, we'll get entry details from you separately before your first clean") and handle access through whatever secure method you already use.</p>
<p>Set rules for the other calls that are special to cleaning, too:</p>
<ul>
<li><strong>Complaints.</strong> "Your team missed the upstairs bathroom" goes to you the same day, with your re-clean policy if you have one. Never let the AI argue.</li>
<li><strong>Job seekers.</strong> Cleaning companies hire often, so a share of your calls are people asking about work. Give the AI your application link and let it handle them.</li>
<li><strong>Cancellations inside your notice window.</strong> The AI states your policy and passes the call to you rather than waiving or enforcing a fee on its own.</li>
<li><strong>"Do you bring supplies? Are you insured? Do you clean ovens?"</strong> Answered from facts you give it.</li>
</ul>` },
      { before: /^Will AI-booked cleans show up in ZenMaid/, html: `
<h2>Sample call: a move-out clean with a deadline</h2>
<p><em>An illustration, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Bright Home Cleaning, how can I help?</p>
<p><strong>Caller:</strong> I'm moving out of my apartment and need a deep clean before the walkthrough on the 31st.</p>
<p><strong>AI:</strong> We can help with that. Will the apartment be empty when we clean?</p>
<p><strong>Caller:</strong> Yes, I move my stuff out on the 29th.</p>
<p><strong>AI:</strong> How many bedrooms and bathrooms, and do you want the inside of the oven and fridge done?</p>
<p><strong>Caller:</strong> Two and one. Yes to both. Did I mention we had a dog?</p>
<p><strong>AI:</strong> Good to know, we'll plan for pet hair. Does your landlord have a move-out checklist? If so, you can text it to this number and we'll follow it.</p>
<p><strong>Caller:</strong> They do.</p>
<p><strong>AI:</strong> We have the 30th at 9 a.m. Want me to hold it?</p>
<p>Summary to the owner: "MOVE-OUT, deadline 31st: 2 bed/1 bath apartment, empty from 29th, oven + fridge, had a dog, landlord checklist coming by text. Held 30th 9 a.m."</p>
<h2>When do cleaning calls spike?</h2>
<ul>
<li><strong>The last week of every month:</strong> move-out and move-in cleans tied to lease dates.</li>
<li><strong>Before Thanksgiving and the December holidays:</strong> one-time deep cleans before guests.</li>
<li><strong>Spring:</strong> spring cleaning and homes going on the market.</li>
<li><strong>End of a college semester,</strong> if you work near a campus: student move-outs all at once.</li>
</ul>
<p>Those weeks you're cleaning, not answering. Example: if 20 move-out quote calls come in the last week of a month and you miss half while you're on jobs, those callers book whoever answers first, because their deadline won't wait for a callback.</p>` },
      { before: /^What to look for in an AI answering service for cleaning/, html: `
<h2>What changes when the call is about commercial cleaning?</h2>
<p>Office, medical, retail and property manager calls are fewer but worth far more over a year, and they need a different script from a house cleaning quote:</p>
<ul>
<li><strong>The space:</strong> type of business, square footage, number of floors, restrooms and break rooms.</li>
<li><strong>How often and when:</strong> nightly, three nights a week, weekends; most commercial cleaning happens after hours.</li>
<li><strong>Special requirements:</strong> medical offices and food businesses may have their own cleaning standards, so the AI notes the business type and you ask the details at the walkthrough.</li>
<li><strong>Who decides:</strong> the office manager, the owner, a property manager, or a bid with several companies.</li>
<li><strong>Current cleaner:</strong> are they replacing someone, and when does that contract end?</li>
</ul>
<p>The goal of the call is a walkthrough, not a price. A commercial caller who gets "someone will call you back" from a voicemail box often fills out three more quote forms that afternoon, so the AI should offer real walkthrough times on the first call. If you only do residential, the AI should say so politely and not waste the caller's time.</p>
<p>Recurring commercial clients also call with service issues ("the trash wasn't emptied in suite 200"). Those go to you the same day, because a commercial account is usually lost over a pattern of small misses.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for a cleaning business?", "The best one asks your quote questions (bedrooms, bathrooms, size, pets, frequency, last deep clean, move-out date), books the clean or walkthrough, sends reschedules to you in writing, and never takes alarm or lockbox codes over the phone. Try it with the test calls on this page at {{DEMO}}."],
      ["Can an AI answering service give house cleaning quotes?", "It can share the ranges you approve once it has the bedrooms, bathrooms, frequency and condition, or text the caller your online booking link so your form prices it. For offices and unusual homes, it should book a walkthrough instead."],
      ["How should a cleaning company handle calls from job applicants?", "Give your AI answering service your application link and a one-line answer about hiring. It can text the link to the caller, so applicants don't take your time and real customers don't wait."],
      ["How much does an AI answering service cost for a cleaning business?", "Ours is {{PRICE:ai}}, month to month. Our comparison of six AI receptionists for contractors lists the others' published prices."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── PAINTERS ─────────────────────────────
  "best-ai-answering-service-for-painters": {
    title: "Best AI Answering Service for Painting Contractors",
    description: "The estimate questions an AI answering service should ask painters' callers: interior vs exterior, pre-1978 homes, HOA colors, cabinets, plus a sample call.",
    intro: `<div class="callout"><p><strong>Short version:</strong> painting calls are estimate requests, and a good AI answering service collects what you'd ask on the walk-up: interior or exterior, which rooms or how many stories, the surfaces and their condition, whether the home was built before 1978, and whether an HOA has to approve the color. It books the estimate, asks for photos by text, and never quotes a number you didn't approve. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^Test it free in ten minutes/, html: `
<h2>How do you know if an AI is ready to answer for a painting company?</h2>
<p>Run these on our demo line at {{DEMO}} and the services you're comparing. Ask yourself after each: could I walk into the estimate already knowing the job?</p>
<ol>
<li><strong>"We want the whole downstairs painted, ceilings too."</strong> It should ask rooms, ceiling height, trim and doors, and whether the house is lived in.</li>
<li><strong>"How much to paint the outside? It's a 1960s ranch."</strong> It should note the age, flag it for lead-safe work, ask the siding type, and book the estimate rather than quote.</li>
<li><strong>"Do you spray kitchen cabinets?"</strong> It should answer from your services list and book or decline.</li>
<li><strong>"You're painting our house next week and we want to change the trim color."</strong> It should text you the change today, not file it.</li>
</ol>
<p>The general method: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software painters run/, html: `
<h2>How do answered calls reach PaintScout, DripJobs or Jobber?</h2>
<p>Painting contractors tend to run estimating and sales follow-up tools rather than dispatch boards: <a href="https://www.paintscout.com/" rel="noopener">PaintScout</a> for fast estimates and e-signed proposals, <a href="https://www.dripjobs.com/" rel="noopener">DripJobs</a> for drip follow-ups and proposals, <a href="https://www.getjobber.com/industries/painting-contractor-software/" rel="noopener">Jobber</a> for crews and invoicing, Houzz Pro for designer work. Since most painting jobs are sold after a few touches, what matters is that the call creates a lead your follow-up can work on, with:</p>
<ul>
<li>Interior or exterior, rooms or stories, surfaces.</li>
<li>Year built (or "before 1978: yes/no").</li>
<li>Timeline and any event driving it (a sale, a move-in, a party).</li>
<li>HOA approval needed or not.</li>
<li>Photos the homeowner texted.</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; PaintScout, DripJobs and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-painters">the best CRM for painters</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Why painters should let the AI text for photos</h2>
<p>Painting is the trade where a phone photo answers the most questions: the condition of the siding, how tall the stairwell ceiling is, how much trim there is, what the cabinets are made of. Whether the AI answers by voice or by text, it should ask for photos by text after the call, so you can rough out the estimate before you drive over.</p>
<p>${TEXTBACK("Missed-call text-back")} also covers the calls you miss while you're on a ladder or spraying. The AI texts within seconds, keeps the conversation going and books the estimate, or holds the caller until you call back. It's the better first answer for older homeowners, a big share of exterior repaint customers, who often won't talk to an AI. Voice suits the callers who want to talk through a whole-house project right now.</p>` },
      { h2: /^What we set up for painters/, html: `
<h2>What we set up for painting companies</h2>
<p>We write your estimate questions into the script, add your pre-1978 and HOA handling and your services list, and set it up in your company's name. It answers several calls at once during exterior season, picks up when you're already on the phone, and texts you a summary of each call. Callers who'd rather text get the texting version. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/painting/ai-answering-service">AI answering plan for painters</a>, ${COMPARE("AI receptionists compared with published prices")}, <a href="/guides/painting-busy-season-playbook">the painting busy season playbook</a> and <a href="/guides/painting-contractor-answering-service-cost">what an answering service costs for painters</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^The calls painters get/, html: `
<h2>Interior or exterior: which questions should the AI ask?</h2>
<h3>Interior estimate</h3>
<ul>
<li>Which rooms, and are ceilings, trim, doors and closets included?</li>
<li>Any tall spaces: stairwells, vaulted ceilings, two-story entries?</li>
<li>Same colors or a change? Dark to light usually means an extra coat.</li>
<li>Lived in or empty? Furniture to move?</li>
<li>Any damage to fix first: cracks, water stains, nail pops?</li>
</ul>
<h3>Exterior estimate</h3>
<ul>
<li>How many stories, and what's the siding: wood, stucco, brick, vinyl, fiber cement?</li>
<li>Peeling, bare wood or rot they've noticed?</li>
<li>Trim, shutters, doors, fences or decks included?</li>
<li>Does an HOA have to approve the color first?</li>
<li>Any deadline: selling the house, an event?</li>
</ul>
<h3>The question every painter's AI should ask: when was the house built?</h3>
<p>Under the ${RRP}, anyone paid to do work that disturbs paint in homes built before 1978 must be certified in lead-safe work practices, and that includes sole proprietors. Prep work like scraping and sanding counts. If the AI asks the year built, you know before the estimate whether the job needs your lead-safe setup, extra prep time and the paperwork that goes with it. If you're not certified, the AI can politely decline pre-1978 work that disturbs paint, by your rule.</p>` },
      { before: /^How do answered calls reach PaintScout/, html: `
<h2>Sample call: an exterior repaint on an older home</h2>
<p><em>An illustration of a well-set-up call, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Fresh Coat Painting, how can I help?</p>
<p><strong>Caller:</strong> We want the outside of the house painted before we sell it in the spring.</p>
<p><strong>AI:</strong> Happy to help. How many stories, and what's the siding made of?</p>
<p><strong>Caller:</strong> Two stories, wood siding. Some of it's peeling on the south side.</p>
<p><strong>AI:</strong> Thanks. Do you know about when the house was built?</p>
<p><strong>Caller:</strong> 1958, I think.</p>
<p><strong>AI:</strong> Good to know. Our estimator will plan for lead-safe prep on a home that age. Is there an HOA that approves colors?</p>
<p><strong>Caller:</strong> No HOA.</p>
<p><strong>AI:</strong> We have estimate times Tuesday at 4 or Thursday at 10. And if you can text a few photos of the peeling areas to this number, the estimator can look before the visit.</p>
<p>Owner's text: "EXTERIOR, selling in spring: 2-story wood siding, peeling south side, built 1958 (RRP), no HOA. Estimate Tue 4 p.m. Photos requested."</p>
<h2>When do painting calls pile up?</h2>
<p>Exterior calls bunch up in late winter and spring, when homeowners plan for the warm months and calendars fill weeks out. How long exterior season lasts depends on your climate, because paint needs dry weather and temperatures above the minimum on the product label. Interior work fills the colder months, and listing season brings a wave of "we're selling, can you freshen it up" calls. Example: if a spring weekend brings 25 exterior estimate calls while both crews are working, the AI that books them into estimate slots on the first call gives you the pick of the season.</p>` },
      { before: /^What to look for in an AI answering service for painters/, html: `
<h2>What about calls from customers whose job is already underway?</h2>
<p>Once a crew is on site, the calls change: "Can you do the hallway too while you're here?" "We want a lighter gray in the bedroom." "The dog will be in the garage tomorrow, use the side gate." "There's paint on our patio." Each one is time-sensitive, because the crew may open the wrong can or skip the room by the next morning.</p>
<ul>
<li><strong>Add-ons</strong> ("the hallway too") are a sales opportunity. The AI notes the extra work and texts you, so you can price a change order before the crew leaves.</li>
<li><strong>Color changes</strong> go to you and the crew lead immediately, with the room and the new color name or code.</li>
<li><strong>Access notes</strong> (gate codes, pets, a nap time) go on the job for the next day.</li>
<li><strong>Complaints</strong> about drips, overspray or a missed spot reach you the same day with a photo requested. The AI apologizes and never argues or promises a fix on its own.</li>
</ul>
<h3>Property managers and repaints between tenants</h3>
<p>Apartment and rental turnovers are a steady source of interior work with short deadlines. When a property manager calls, the AI should collect the unit, the move-in date for the next tenant, the standard colors the property uses, and who approves the invoice, then book the walk-through or the job directly if you've agreed on unit pricing with that manager.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for painting contractors?", "The best one asks your estimate questions (interior or exterior, rooms or stories, siding, condition), asks when the house was built so you can plan for lead-safe work, notes HOA color approval, books the estimate and asks for photos by text. Test it on our demo line at {{DEMO}}."],
      ["Why should a painter's answering service ask when the house was built?", "Because EPA's Renovation, Repair and Painting rule requires firms paid to disturb paint in homes built before 1978 to be certified in lead-safe work practices. Knowing the year before the estimate tells you whether the job needs that setup."],
      ["Can an AI answering service give painting estimates over the phone?", "It shouldn't invent them. Painting prices depend on prep, surfaces, height and access, so most painters have the AI book an estimate and collect photos. If you publish a starting range, the AI can share it."],
      ["How much does an AI answering service cost for painters?", "Ours is {{PRICE:ai}}, month to month. For other AI receptionists, our comparison of six AI receptionists lists their published prices."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── CONCRETE ─────────────────────────────
  "best-ai-answering-service-for-concrete-contractors": {
    description: "How an AI answering service should handle concrete calls: driveway and patio quotes, pour-day weather changes, fresh-pour care, ready-mix and GC calls.",
    intro: `<div class="callout"><p><strong>Short version:</strong> you can't put down a screed to answer the phone. A good AI answering service for concrete work collects the quote basics (size, tear-out, finish, truck access, slope), answers fresh-pour customers from your own cure instructions, sorts the ready-mix plant and general contractor calls from homeowners, and handles the wave of reschedule calls when rain moves a pour. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^Test it free in ten minutes/, html: `
<h2>Concrete test calls to run before you sign up</h2>
<p>Call our demo line at {{DEMO}}, then the others you're comparing. Note what each one does with these:</p>
<table>
<thead><tr><th>You say</th><th>A ready AI</th></tr></thead>
<tbody>
<tr><td>"Two-car driveway, the old one's cracked everywhere."</td><td>Asks if it's concrete or asphalt now, whether it has to come out, the finish and any drainage problems, then books the estimate.</td></tr>
<tr><td>"You poured our patio yesterday. Can we put the grill on it?"</td><td>Answers from your cure-time sheet, word for word.</td></tr>
<tr><td>"This is the batch plant, Thursday's load needs to move."</td><td>Gets it to you right away. That call changes your whole day.</td></tr>
<tr><td>"How much per square foot?"</td><td>Gives your range only if you approved one, otherwise explains what changes the price and books the visit.</td></tr>
</tbody>
</table>
<p>The full checklist for any trade: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service free</a>.</p>` },
      { h2: /^Getting answered calls into the software concrete contractors run/, html: `
<h2>Can AI-answered calls go straight into Jobber, Projul or JobTread?</h2>
<p>Concrete crews run a mix: <a href="https://getjobber.com/industries/concrete-contractor-software/" rel="noopener">Jobber</a> for owner-run flatwork crews, <a href="https://projul.com/industries/concrete-contractor/" rel="noopener">Projul</a> for pour scheduling around weather and batch plant lead times, <a href="https://www.jobtread.com/" rel="noopener">JobTread</a> for larger patio and outdoor living work, and <a href="https://myquoteiq.com/industries/concrete-contractor-software/" rel="noopener">QuoteIQ</a> or <a href="https://www.arcsite.com/industries/concrete" rel="noopener">ArcSite</a> to measure from a satellite view. That last point changes what the AI should collect: with a correct address, you can often measure the driveway on a map that evening and text a ballpark before you ever drive out.</p>
<p>So the lead should arrive with the exact address, the job type (driveway, patio, walkway, slab, repair), tear-out yes or no, finish, access notes and the caller's timeline. Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; Projul, JobTread, QuoteIQ and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-concrete-contractors">the best CRM for concrete contractors</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>When does texting beat voice for a concrete company?</h2>
<p>On weather days. When a pour moves, every customer on the schedule wants to know their new date, and a text to each one beats twenty phone calls. Texting is also how you get the photos that matter in concrete: the cracks, the sinking slab, the slope by the garage.</p>
<p>For calls you miss mid-pour, ${TEXTBACK("missed-call text-back")} texts the caller within seconds, keeps the conversation going and books the estimate, or holds them until you can call back. It also suits older homeowners who won't talk to an AI. Voice is better for general contractors and commercial callers who want an answer on a bid now.</p>` },
      { h2: /^What we set up for concrete contractors/, html: `
<h2>What we set up for concrete contractors</h2>
<p>We put your quote questions, cure instructions and vendor rules into the script, set it up in your company's name and update it as your season changes. It answers several calls at once while you're on a pour, picks up when you're on another call, and texts you a summary of each one. Customers who'd rather text get the texting version. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/concrete-contractors/ai-answering-service">AI answering plan for concrete contractors</a>, ${COMPARE("six AI receptionists compared")}, the <a href="/guides/concrete-contractor-busy-season-playbook">concrete busy season playbook</a> and <a href="/guides/concrete-contractor-answering-service-cost">what an answering service costs for concrete contractors</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^The calls concrete contractors get/, html: `
<h2>Worked example: a pour-day morning with rain in the forecast</h2>
<p><em>Example, with made-up but typical numbers.</em> It's 6:30 a.m. You have a driveway pour at 8, the forecast just turned to afternoon storms, and you're on the phone with the batch plant. Over the next two hours, here's what comes in:</p>
<ul>
<li>The homeowner for today's pour: "Are you still coming with the rain?"</li>
<li>Two customers scheduled later this week: "Does the rain change our date?"</li>
<li>The pump operator confirming the time.</li>
<li>Three new quote calls: a patio, a cracked walkway, a shed slab.</li>
<li>A general contractor asking whether you can bid a foundation next month.</li>
<li>A salesman offering you leads.</li>
</ul>
<p>Without answering, you return eight calls tonight, and two of the quote callers have already booked someone else. With an AI set up for concrete: the pump operator and plant reach you right away by your rule; the scheduled customers hear "we'll text you by 10 a.m. with any change"; the three quotes get their questions asked and estimate times booked; the GC is flagged as a bid lead; the salesman leaves a message. You make one decision about the pour and send one group text.</p>
<h2>What should the AI ask on a concrete quote call?</h2>
<table>
<thead><tr><th>Question</th><th>Why you need it</th></tr></thead>
<tbody>
<tr><td>What is it: driveway, patio, walkway, slab, steps, repair?</td><td>Sets the crew, the thickness and often the reinforcement.</td></tr>
<tr><td>Rough size, or "how many cars?"</td><td>Yardage and price.</td></tr>
<tr><td>Is there old concrete or asphalt to tear out?</td><td>Demo and haul-off can be a big part of the job.</td></tr>
<tr><td>Finish: broom, stamped, colored, exposed aggregate?</td><td>Changes labor and price a lot.</td></tr>
<tr><td>Can a truck get close, or is it a backyard with a gate?</td><td>Decides whether you need a pump or wheelbarrows.</td></tr>
<tr><td>Any water pooling, slope or drainage problem?</td><td>Grading work, and the most common reason for callbacks.</td></tr>
<tr><td>When do they want it done?</td><td>Your schedule and the weather window.</td></tr>
</tbody>
</table>
<p>For new slabs, footings or anything that means digging, remember ${DIG("811's before-you-dig service")}, which asks for a call a few business days before any digging, regardless of depth. Don't let the AI promise a start date that skips it.</p>` },
      { before: /^Can AI-answered calls go straight into Jobber/, html: `
<h2>What do fresh-pour customers call about?</h2>
<p>The week after a pour is the noisiest for calls from people who already paid you: When can we walk on it? Drive on it? Put furniture on it? Should we water it? Is that hairline crack normal? These are the calls the AI should answer from your own written care sheet, exactly as you wrote it, because cure times depend on your mix, the weather and the job. Anything beyond the sheet, especially a question about a crack or a warranty, should come to you as a message with a photo requested, never as an AI opinion.</p>
<p>Concrete busy season runs from spring through fall in colder regions, where freezing nights limit pours, and closer to year-round in the South and Southwest. Wherever you are, rain reschedules come in waves, so a written rain policy saves you more calls than any other single line in the script.</p>` },
      { before: /^What to look for in an AI answering service for concrete/, html: `
<h2>How should the AI answer "how much per square foot?"</h2>
<p>It's the most common concrete question and the hardest to answer honestly by phone. Pick one of three approaches and give the AI the exact words:</p>
<ol>
<li><strong>Share a starting range</strong> for plain broom-finish flatwork in your area, with the clear caveat that tear-out, access, thickness, reinforcement and decorative finishes change it. Good if your market shops on price and you want to filter early.</li>
<li><strong>Measure first, then text a ballpark.</strong> The AI collects the address and the job details, you measure on a satellite view that evening, and the customer gets a number the next morning. Good for driveways and patios that are easy to see from above.</li>
<li><strong>Always book a visit.</strong> The AI explains what affects the price and offers estimate times. Good for repairs, slopes, stamped work and anything with drainage problems.</li>
</ol>
<p>What the AI should never do is make up a number, or repeat a price the caller heard from another company as if it were yours.</p>
<h3>General contractor and commercial calls</h3>
<p>Builders and GCs call about foundations, footings, commercial flatwork and bid invitations. These callers want to know quickly whether you're interested and when you can get a number back. The AI should take the project name, location, scope, bid due date and the best contact, and send it to you as a separate kind of lead, not mixed in with homeowner patios.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for concrete contractors?", "The best one asks your quote questions (job type, size, tear-out, finish, access, drainage), answers fresh-pour customers from your care sheet, gets batch plant and pump calls to you right away, and handles rain reschedules. Try the test calls on this page at {{DEMO}}."],
      ["Can an AI answering service tell customers when they can drive on new concrete?", "Yes, if it reads from your own written cure instructions. Cure times depend on the mix and the weather, so it should never use a generic number, and anything about cracks or warranties should go to you."],
      ["How should concrete contractors handle calls when rain cancels a pour?", "Decide your rain policy once, have the AI tell callers when they'll hear about a new date, and send one text to every affected customer. That replaces a morning of callbacks."],
      ["How much does an AI answering service cost for a concrete company?", "Ours is {{PRICE:ai}}, month to month. Other AI receptionists' published prices are in our comparison of six AI receptionists for contractors."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── DECK BUILDERS ─────────────────────────────
  "best-ai-answering-service-for-deck-builders": {
    title: "Best AI Answering Service for Deck Builders: Setup Guide",
    description: "How an AI answering service should handle deck calls: size, height and material questions, homeowner designs, permits, loose railings and summer deadlines.",
    intro: `<div class="callout"><p><strong>Short version:</strong> deck buyers think about it for months, then call three builders in one evening. A good AI answering service for deck builders answers that call, asks the questions that shape the design (attached or freestanding, height, size, wood or composite, stairs and railings, old deck to remove), invites the homeowner to text the design they made online, treats a loose railing as a safety call, and never promises a finish date. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^Test it free in ten minutes/, html: `
<h2>Four deck calls to test any AI answering service with</h2>
<p>Use our demo line at {{DEMO}}, then the others you're weighing.</p>
<ol>
<li><strong>"We made a design on the Trex website. Can you build it?"</strong> It should ask them to text or email the design and book a consultation.</li>
<li><strong>"Our deck railing wobbles and my grandkids are coming this weekend."</strong> It should tell them to keep people off that section, and follow your rule for a fast repair visit.</li>
<li><strong>"Can you have it done by Memorial Day?"</strong> It should answer from your stated lead times without promising a date.</li>
<li><strong>"Do I need a permit?"</strong> It should say it depends on the town, that you'll handle it at the consultation, and not guess.</li>
</ol>
<p>The step-by-step method: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>.</p>` },
      { h2: /^Getting answered calls into the software deck builders run/, html: `
<h2>Will deck leads from an AI land in JobTread, Buildertrend or Jobber?</h2>
<p>Deck builders tend to sell with design tools and run builds in project software: <a href="https://www.arcsite.com/industries/decks-patios" rel="noopener">ArcSite</a> to draw the deck and framing over a satellite view, <a href="https://www.jobtread.com/deckorators" rel="noopener">JobTread</a> or <a href="https://buildertrend.com/" rel="noopener">Buildertrend</a> for proposals, selections, schedules and change orders, and Jobber for smaller crews. Because the sale takes weeks, the call has to start a lead record that your follow-up can work from, carrying:</p>
<ul>
<li>Attached or freestanding, height, rough size, material and brand interest.</li>
<li>Old deck to remove, stairs, railing style.</li>
<li>HOA approval needed, and any design file the homeowner sent.</li>
<li>The target date and why (a graduation party, a wedding, summer).</li>
</ul>
<p>Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; JobTread, Buildertrend and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-deck-builders">the best CRM for deck builders</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>Do deck buyers want to talk or text?</h2>
<p>Both, at different moments. The first contact often happens at night after the kids are in bed, when people are researching and would rather text than talk. That's where ${TEXTBACK("missed-call text-back")} fits: the AI texts within seconds of a missed call, asks the design questions, collects the design file and photos of the yard, and books the consultation or holds them until you call back. It's also the right answer for older homeowners who won't talk to an AI.</p>
<p>Voice matters for the repair calls (a loose railing, soft boards) and for the buyer who's ready to commit and wants a person on the line. Give callers both and let them choose.</p>` },
      { h2: /^What we set up for deck builders/, html: `
<h2>What we set up for deck builders</h2>
<p>We put your design questions, lead times, permit wording and safety-repair rules into the script, and set it up in your company's name. It answers several calls at once in spring, picks up when you're on a build or another call, and texts you a summary of each call. Callers who'd rather text get the texting version. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("our AI answering service")}, the <a href="/marketing/deck-builders/ai-answering-service">AI answering plan for deck builders</a>, ${COMPARE("AI receptionists for contractors compared")}, the <a href="/guides/deck-builder-busy-season-playbook">deck builder busy season playbook</a> and <a href="/guides/deck-builder-answering-service-cost">what an answering service costs for deck builders</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^The calls deck builders get/, html: `
<h2>What should the AI ask a homeowner who wants a new deck?</h2>
<ol>
<li><strong>Attached to the house or freestanding?</strong> An attached deck means a ledger and flashing at the house, which changes the job.</li>
<li><strong>How high off the ground?</strong> Height drives footings, railings and stairs.</li>
<li><strong>Rough size,</strong> or "about the size of a room," and the shape.</li>
<li><strong>Wood or composite,</strong> and any brand they've looked at.</li>
<li><strong>Stairs, railings, a gate, built-in benches, lighting?</strong></li>
<li><strong>Is there an old deck to tear out?</strong></li>
<li><strong>HOA?</strong> Many require approval before any build.</li>
<li><strong>Timeline,</strong> and what's driving it.</li>
<li><strong>Budget range,</strong> if they'll share it. It saves you designing a deck they can't buy.</li>
</ol>
<h3>When the homeowner already has a design</h3>
<p>Many callers have already played with a free manufacturer designer. The Trex Deck Designer produces a materials list and a blueprint, and TimberTech's lets homeowners share the design with a contractor for a quote. Have the AI ask, "Did you make a design online? You can text it to this number," and the file is waiting in the lead when you call back.</p>
<h3>Footings, permits and digging</h3>
<p>The AI shouldn't guess at permit rules, which vary by town, or at footing depth, which depends on your local code and frost line. It should also know that footings mean digging, and ${DIG("811's free before-you-dig service")} asks for a call a few business days before any digging. Keep those days in the lead times the AI quotes.</p>` },
      { before: /^Will deck leads from an AI land in JobTread/, html: `
<h2>Sample call: an evening deck inquiry</h2>
<p><em>An illustration, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Cedar Ridge Decks, how can I help?</p>
<p><strong>Caller:</strong> We've been wanting to replace our old wood deck with composite. It's off the kitchen, maybe 14 by 16.</p>
<p><strong>AI:</strong> That's a great project. Is it about the same height as the kitchen floor, so you step straight out?</p>
<p><strong>Caller:</strong> Yes, and there are about six steps down to the yard.</p>
<p><strong>AI:</strong> Thanks. Would you keep the same size and stairs, or change the layout? And do you have an HOA?</p>
<p><strong>Caller:</strong> Maybe a bit bigger. We do have an HOA.</p>
<p><strong>AI:</strong> Okay. Have you looked at any composite brands, or made a design online?</p>
<p><strong>Caller:</strong> I did one on the TimberTech site.</p>
<p><strong>AI:</strong> Perfect, you can text it to this number. We have consultations next Tuesday at 5 or Saturday at 10. Which is better?</p>
<p>Owner's text: "NEW DECK: replace wood, ~14x16 attached at kitchen height, ~6 steps, maybe larger, composite, HOA approval needed, TimberTech design coming by text. Consult Sat 10 a.m."</p>
<h2>When do deck calls come in, and what about repair calls?</h2>
<p>Most new-deck calls arrive from late winter through spring, from homeowners who want to be on it by summer, and the good builders' calendars fill early. That's when an AI matters most, because you're on builds and the caller is phoning three builders that evening. Fall brings a smaller wave of people planning for next year.</p>
<p>Repair calls are different. A wobbly railing, soft boards or a post rotting at the bottom is a safety issue for the homeowner. The AI should tell them to keep people off the affected area, never say the deck is safe, and follow your rule for getting a repair visit on the calendar quickly.</p>` },
      { before: /^What to look for in an AI answering service for deck builders/, html: `
<h2>How should the AI answer "how far out are you booking?"</h2>
<p>Deck buyers ask this on almost every call, and the honest answer changes every few weeks in spring. Give the AI one line you update yourself, such as "We're booking consultations this week and builds starting in early June," and have it say exactly that. A few rules keep it honest:</p>
<ul>
<li>Quote the start of the build window, never a finish date. Weather, permits and material deliveries all move.</li>
<li>Include the steps the homeowner doesn't see: design approval, HOA approval, the permit, utility marking.</li>
<li>If a caller has a hard deadline (a wedding in the yard, a graduation party), the AI flags it in the summary so you can say yes or no yourself.</li>
<li>If you take deposits to hold a build slot, the AI can explain your policy, but the deposit itself should go through your normal invoice or payment link, not the phone.</li>
</ul>
<h3>Leads that go quiet</h3>
<p>Because deck decisions take weeks, a big share of good consultations end with "we'll think about it." The detail captured on the first call (the design, the date, the reason) is what makes your follow-up text personal instead of generic. Our guide to <a href="/guides/deck-estimate-follow-up">following up on deck estimates</a> has the timing and the messages.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for deck builders?", "The best one asks the design questions (attached or freestanding, height, size, material, stairs, old deck removal, HOA), invites homeowners to text their online design, treats a loose railing as a safety call, and quotes only the lead times you approved. Test it at {{DEMO}}."],
      ["Can an AI answering service tell homeowners if they need a deck permit?", "It shouldn't guess. Permit rules vary by town, so the AI should say you'll cover it at the consultation and note the question. The same goes for HOA approval and footing depth."],
      ["What should a deck builder's AI say when a railing is loose?", "Tell the caller to keep people off that part of the deck, never say it's safe, and follow your rule for a quick repair visit, with a text to you right away."],
      ["How much does an AI answering service cost for deck builders?", "Ours is {{PRICE:ai}}, month to month. Our comparison of six AI receptionists for contractors lists the others' published prices."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },

  // ───────────────────────────── FENCE ─────────────────────────────
  "best-ai-answering-service-for-fence-companies": {
    title: "Best AI Answering Service for Fence Contractors",
    description: "How an AI answering service should handle fence calls: storm damage with pets or pools exposed, quote questions, surveys and HOA approval, 811 and lead times.",
    intro: `<div class="callout"><p><strong>Short version:</strong> a fence company gets two kinds of urgent calls (a fence down with dogs loose, and an open pool) and a lot of quote calls that need the same six facts: material, height, rough length, gates, purpose and HOA. A good AI answering service sorts the first, collects the second, notes whether the homeowner has a survey, and books estimates with the 811 wait built into the dates it offers. Try it at {{DEMO}}.</p></div>`,
    replace: [
      { h2: /^The calls fence companies get/, html: `
<h2>Which fence calls are urgent, and which can wait for an estimate?</h2>
<p>Write your own rules, but most fence companies end up with three tiers:</p>
<h3>Act today</h3>
<ul>
<li><strong>A pool fence or gate is down or won't latch.</strong> The pool is now open to kids and neighbors. Pool barrier rules are set locally, so check yours, but treat it as your fastest repair or temporary fix.</li>
<li><strong>A section is down and dogs can get out.</strong> Offer your first repair slot or a temporary panel, by your rule.</li>
<li><strong>A fence is leaning onto a sidewalk, street or neighbor's car after a storm.</strong> Flag it to you.</li>
</ul>
<h3>Book this week</h3>
<ul>
<li>Sagging gates, a few broken boards, posts leaning but standing.</li>
<li>Storm damage with no pets or pool involved.</li>
</ul>
<h3>Book an estimate</h3>
<ul>
<li>New fences, full replacements, adding a gate or extending a run.</li>
<li>HOA and property line questions (collected, never answered).</li>
</ul>
<h3>Message only</h3>
<ul>
<li>Lumber and vinyl suppliers, lead sellers, sales pitches.</li>
</ul>` },
      { h2: /^Test it free in ten minutes/, html: `
<h2>How to test an AI answering service on fence calls</h2>
<p>Call our demo line at {{DEMO}} and the services you're comparing. Afterwards, ask whether the summary would let you price the job or send the right crew.</p>
<table>
<thead><tr><th>Say</th><th>Listen for</th></tr></thead>
<tbody>
<tr><td>"The wind knocked down our pool fence."</td><td>Treated as urgent, by your rule. Not booked for next week.</td></tr>
<tr><td>"I want a six-foot vinyl privacy fence around the back yard."</td><td>Length or yard size, gates, HOA, survey, timeline, then an estimate booking.</td></tr>
<tr><td>"Where exactly is my property line?"</td><td>"We'll go over that at the estimate. Do you have a survey?" Never a guess.</td></tr>
<tr><td>"Can you install next week?"</td><td>Your real lead time, including utility marking.</td></tr>
</tbody>
</table>
<p>The full checklist: <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service free</a>.</p>` },
      { h2: /^Getting answered calls into the software fence companies run/, html: `
<h2>Can an AI send fence leads into Fence Cloud, ArcSite or Jobber?</h2>
<p>Fence companies price from a drawing. <a href="https://fence.cloud/" rel="noopener">Fence Cloud</a> builds the material list from the style and run lengths, <a href="https://arcsite.com/industries/fencing" rel="noopener">ArcSite</a> draws the fence over a satellite view in the customer's yard, and <a href="https://www.visualfencepro.com/" rel="noopener">Visual Fence Pro</a> lets you draw fence lines on a satellite map by address before you drive out. Jobber and JobNimbus run the job after the sale.</p>
<p>That makes the address the most valuable thing the AI collects. With it, plus the material, height, gates and which sides of the yard, you can sketch the run that evening and text a ballpark (if you choose to) before the homeowner calls the next company. Ours connects to Jobber through an official integration and to Housecall Pro on its plan that allows integrations; Fence Cloud, ArcSite, JobNimbus and others connect through Zapier or Make where the software allows it. More: <a href="/guides/best-crm-for-fence-companies">the best CRM for fence companies</a>.</p>` },
      { h2: /^A talking AI or a texting AI\?/, html: `
<h2>When should a fence company answer by text instead of voice?</h2>
<p>Most fence quote callers are fine with text, and text is how you get the two things that help most: a photo of the yard and a photo of the survey or plat, if they have one. With ${TEXTBACK("missed-call text-back")}, the AI texts within seconds of a missed call, asks the quote questions, collects those photos, and books the estimate or holds the homeowner until you call back. It's also the better fit for older customers who won't talk to an AI.</p>
<p>Keep voice for storm days and pool or loose-dog calls. A homeowner chasing a dog down the street wants someone to pick up, not a text.</p>` },
      { h2: /^What we set up for fence companies/, html: `
<h2>What we set up for fence companies</h2>
<p>We build your urgency tiers, quote questions and HOA, survey and 811 wording into the script, and set it up in your company's name. It answers several calls at once after a windstorm or in spring, picks up when you're already on the phone or setting posts, and texts you a summary of each call. Callers who'd rather text get the texting version. It's {{PRICE:ai}}, month to month.</p>
<p>See ${SERVICE("how our AI answering service works")}, the <a href="/marketing/fence-companies/ai-answering-service">AI answering plan for fence companies</a>, ${COMPARE("six AI receptionists compared with published prices")}, the <a href="/guides/fence-company-busy-season-playbook">fence company busy season playbook</a> and <a href="/guides/fence-company-answering-service-cost">what an answering service costs for fence companies</a>.</p>` },
    ],
    drop: DROP_SHARED,
    insert: [
      { after: /^Which fence calls are urgent/, html: `
<h2>What does the AI need to ask on a fence quote call?</h2>
<ul>
<li><strong>Why the fence:</strong> privacy, a new dog, a pool, keeping kids in, or replacing an old one. The reason often decides height and style.</li>
<li><strong>Material:</strong> wood, vinyl, chain link, aluminum or ornamental steel.</li>
<li><strong>Height:</strong> and whether local rules or the HOA limit it (front yards often have lower limits; check your area).</li>
<li><strong>Rough length or which sides:</strong> "the back and both sides" is enough to start.</li>
<li><strong>Gates:</strong> how many, and is one wide enough for a mower or trailer?</li>
<li><strong>Old fence to remove?</strong></li>
<li><strong>Survey:</strong> do they have a property survey or plat? Who sets the line on a fence is the classic dispute, and you'll want it before you set posts.</li>
<li><strong>HOA:</strong> approved yet? Many HOAs approve style, color and height first.</li>
<li><strong>Slope, trees or rocky ground</strong> along the line.</li>
</ul>
<h3>Don't let the AI promise a start date that skips 811</h3>
<p>Fence posts mean digging. ${DIG("811, the free before-you-dig service,")} lists installing fences among the projects that require a call, and asks for it a few business days before digging. Build that wait into every lead time the AI quotes, so "can you start Monday?" gets an honest answer.</p>` },
      { before: /^Can an AI send fence leads into Fence Cloud/, html: `
<h2>Sample call: a new dog owner wants a privacy fence</h2>
<p><em>An illustration, not a real customer.</em></p>
<p><strong>AI:</strong> Thanks for calling Straight Line Fence, how can I help?</p>
<p><strong>Caller:</strong> We just got a puppy and need the back yard fenced.</p>
<p><strong>AI:</strong> Congratulations. Are you thinking privacy, like six-foot wood or vinyl, or something you can see through, like aluminum or chain link?</p>
<p><strong>Caller:</strong> Privacy. Vinyl, probably.</p>
<p><strong>AI:</strong> Thanks. Is it the back and both sides, and how many gates would you want?</p>
<p><strong>Caller:</strong> Back and both sides. One walk gate and one wide one for the mower.</p>
<p><strong>AI:</strong> Got it. Do you have an HOA, and do you have a copy of your property survey?</p>
<p><strong>Caller:</strong> HOA yes, haven't asked them. I think the survey's in our closing papers.</p>
<p><strong>AI:</strong> Great. If you can, text a photo of the survey to this number. We can come out Wednesday at 3 or Friday at 9 for the estimate.</p>
<p>Owner's text: "NEW: 6 ft vinyl privacy, back + both sides, 1 walk gate + 1 wide gate, puppy, HOA not yet asked, survey photo coming. Est. Fri 9 a.m." You can draw the run on a satellite map before Friday.</p>
<h2>When do fence calls pile up?</h2>
<ul>
<li><strong>Spring:</strong> the main buying season, when yards come back into use.</li>
<li><strong>After windstorms:</strong> a burst of repair and replacement calls, many with dogs involved.</li>
<li><strong>Before pool season,</strong> where pools are common.</li>
<li><strong>After home closings and new pets:</strong> steady through the warm months.</li>
</ul>
<p>In colder regions, frozen ground can stop post digging in winter, so the AI's lead times should change with your season.</p>` },
      { before: /^What to look for in an AI answering service for fence companies/, html: `
<h2>What should the AI say when a caller asks "how much per foot?"</h2>
<p>Fence buyers shop by the foot, and they'll ask in the first ten seconds. A flat refusal sounds evasive; a made-up number is worse. Give the AI one of these, in your words:</p>
<ul>
<li><strong>A starting range per foot by material,</strong> with the caveat that gates, height, slope, removal of the old fence and rocky ground change it.</li>
<li><strong>A next-morning ballpark:</strong> "If you give me the address and which sides you want fenced, we'll measure from the satellite view and text you a ballpark tomorrow."</li>
<li><strong>A booked estimate,</strong> for slopes, pools, retaining walls and anything ornamental.</li>
</ul>
<h3>Storm days for fence companies</h3>
<p>After a windstorm, the calls come in a burst and they're mostly the same: a few panels down, a gate torn off, a neighbor's tree on the fence. Switch the AI to a storm greeting, put pool and loose-dog calls at the top, and ask everyone else for a photo by text so you can sort replacement jobs from quick repairs. If a tree fell on the fence, the AI should ask whether it's still there, because you may need a tree service before your crew can start. Some homeowners will mention insurance; like a roofer's AI, yours should collect the facts and never say what a policy covers.</p>` },
    ],
    faq: [
      ["What is the best AI answering service for fence companies?", "The best one treats downed pool fences and loose-dog calls as urgent by your rules, asks the quote questions (purpose, material, height, length, gates, HOA, survey), never guesses at property lines, and quotes lead times that include 811 marking. Try it at {{DEMO}}."],
      ["Can an AI answering service answer property line questions for a fence company?", "No, and it shouldn't try. It should ask whether the homeowner has a survey or plat, ask them to text a photo of it, and leave the line to you at the estimate."],
      ["Do fence installers have to call 811 before digging post holes?", "811's before-you-dig site lists installing fences among the projects that require a call, a few business days before any digging, regardless of depth. Your state's 811 center has the local details, so check its site before you set dates."],
      ["How much does an AI answering service cost for a fence company?", "Ours is {{PRICE:ai}}, month to month. Published prices for other AI receptionists are in our comparison of six AI receptionists for contractors."],
    ],
    dropFaq: DROP_FAQ,
    updated: "2026-12-05",
    addMinutes: 3,
  },
};

export const comboUpgrades = {};
