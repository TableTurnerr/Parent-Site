// revive-estimates page upgrades (2026-12-05). See ./apply.mjs for the format.
//
// What changed: the six "revive old <trade> estimates" guides shared a generic sorting table, a generic consent list,
// a generic 5% math box, a generic "keep it from piling up" list and the same closing pitch. Each page now replaces
// those with material built around that trade's quote types, its real stall reasons, segment-by-segment wording,
// seasonal timing and CRM pipeline stages with triggers. Every page uses a different structure:
//   roofing:      insurance vs retail vs repair triage table with "how long it stays winnable", insurance stall section,
//                 numbered segment messages, season table, pipeline stage table.
//   electrical:   one block per job type (panel, EV charger, generator, rewire, tech recommendation), tax-credit
//                 correction box (25C and 30C ended), timing list, pipeline as ordered "waiting on" stages.
//   plumbing:     where-to-find-it checklist, job lifecycle table, scripts keyed to tech notes, if/then automation rules.
//   garage door:  door vs opener vs spring split, tech-note codes incl. pre-1993 openers, HOA/style scripts, board table.
//   painting:     interior vs exterior stall table, month-by-month calendar, segment scripts, numbered pipeline.
//   fence:        material/HOA/permit/811/neighbor table, scripts, frozen-ground timing, stage-by-stage setup, short math.
// Generic FAQs (legal, honor price, how many come back) dropped or rewritten per trade.
//
// Sources read 2026-12-05:
//   https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit (25C: property placed in service
//     through Dec 31, 2025; panelboards 200 A+ up to $600; heat pump water heaters in the $2,000 heat pump group)
//   https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit (already cited on the
//     electrical page: home charger credit for property placed in service Jan 1, 2023 to June 30, 2026)
//   https://www.law.cornell.edu/cfr/text/47/64.1200 (prior express written consent for autodialed telemarketing,
//     8 a.m. to 9 p.m. local time, opt-out by any reasonable means honored within 10 business days)
//   https://www.law.cornell.edu/cfr/text/16/1211.1 and /16/1211.8 (opener safety standard applies to residential
//     operators made on or after Jan 1, 1993; secondary entrapment protection such as photo eyes or edge sensors)
//   https://811beforeyoudig.com/811-your-call/before-you-dig/ ("Installing a fence or mailbox? You must contact 811.",
//     call a few business days ahead, state laws vary)
//   https://www.kin.com/blog/recoverable-depreciation/ (withheld depreciation paid after replacement is shown;
//     can become nonrecoverable if a policy deadline for repair or replacement is missed)
//   https://www.clopaydoor.com/residential/buyingguide/garage-door-spring-system (about 1,500 open/close cycles a year)
//   Kept from the existing pages (already sourced there): Policygenius / Progressive on hail coverage, Fixr fence and
//   survey prices, EPA RRP rule, Sherwin-Williams Q2 2026 price increase.
// Left out (could not verify on an official page today): state deadlines for finishing insured roof work, cycle
//   ratings for springs, water heater lifespans, fence permit heights, shingle cold-weather temperatures.

const TCPA = "https://www.law.cornell.edu/cfr/text/47/64.1200";
const TENDLC = "/guides/a2p-10dlc-for-contractors";

export const guideUpgrades = {
  // ---------------------------------------------------------------- ROOFING
  "revive-old-roofing-estimates": {
    title: "Revive Old Roofing Estimates: Insurance, Retail and Repairs",
    description:
      "Old roofing estimates split three ways: insurance claims, retail replacements and repairs. What stalls each, what to text, when, and the CRM stages to set up.",
    lede:
      "An old roofing estimate is one of three different leads: an insurance job waiting on an adjuster or a check, a retail replacement waiting on money or timing, or a repair with a replacement note. Each one stalls for its own reason and stays winnable for a different length of time, so each needs its own message and its own CRM stage.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> sort your unsold estimates into insurance claims, retail replacements and repairs before you send anything. Insurance estimates stall on the adjuster, a partial payment or deductible worries, and the homeowner's policy may set a deadline for finishing the work. Retail estimates stall on price and timing and can stay winnable for years. Repairs come back after the next leak or storm. Give each group its own message, send in small batches before your install season, and park every estimate in a CRM stage that knows what it is waiting on.</p></div>

<p>Most roofers keep one pile of "estimates that didn't close". That pile hides three very different homeowners. One has a claim number and an adjuster's scope and isn't sure what happens next. One wanted a price on a 20-year-old roof and decided to wait a year. One paid you to fix a leak and heard you say the roof was near the end. A single "still interested?" text treats them all the same and wakes up almost none of them.</p>

<p>This page is for estimates that are months old. For ones you sent this week, run the <a href="/guides/roofing-estimate-follow-up" rel="noopener">7-touch roofing estimate follow-up sequence</a> instead.</p>
`,
    replace: [
      {
        h2: /^Which old roofing estimates are worth contacting/,
        html: `
<h2>Which old roofing estimates can I still win, and for how long?</h2>
<table>
<thead><tr><th>Estimate type</th><th>What usually stalled it</th><th>How long it stays winnable</th><th>What reopens it</th></tr></thead>
<tbody>
<tr><td>Insurance claim, approved</td><td>Deductible worry, choosing a roofer, waiting on the first check, a supplement still open</td><td>Shortest clock. Replacement-cost policies often hold back depreciation until the work is done, and a missed policy deadline can make that money unrecoverable</td><td>"Where does the claim stand?"</td></tr>
<tr><td>Insurance claim, denied or underpaid</td><td>Adjuster called it wear or cosmetic, or paid depreciated value only</td><td>Usually turns into a retail decision</td><td>An honest repair-or-replace look</td></tr>
<tr><td>Retail replacement</td><td>Price, "next year", waiting on a bonus or tax refund</td><td>Years, as long as they own the house. The roof only gets older</td><td>Spring scheduling, financing you really offer, a different shingle line</td></tr>
<tr><td>Repair done, replacement noted</td><td>You patched it and they hoped it would hold</td><td>Until the next leak or storm</td><td>A check after real wind or hail in their area</td></tr>
<tr><td>HOA approval pending</td><td>The association has to approve shingle color or material</td><td>As long as the approval holds</td><td>Offer the spec sheet and color sample for the application</td></tr>
<tr><td>Pre-sale reroof</td><td>Seller or buyer was deciding after an inspection</td><td>Weeks. Once the house closes, the person you quoted is gone</td><td>Usually nothing. The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Leave out anyone who said no, had another roofer install, or asked not to be contacted. Work the insurance group first because it has a real clock, then retail estimates from the last 12 months, then older ones.</p>

<h2>Why do insurance roof estimates stall, and what can I honestly say?</h2>
<p>Usually because the homeowner doesn't understand their policy and is afraid of saying yes to a bill they can't cover. A few things are worth explaining in plain terms, always followed by "confirm it with your agent or adjuster":</p>
<ul>
<li><strong>The money comes in two parts on many policies.</strong> With replacement-cost coverage, the insurer often pays the depreciated amount first and releases the rest after the roof is replaced. <a href="https://www.kin.com/blog/recoverable-depreciation/" rel="noopener">Kin</a> notes that this withheld amount can become nonrecoverable if the policy's deadline for repair or replacement is missed. The deadline is in the policy, not a state-wide number, so ask the homeowner to look it up.</li>
<li><strong>Older roofs may be paid at actual cash value.</strong> Hail damage is usually covered, some policies exclude purely cosmetic damage, and many policies in hail-prone areas carry a separate percentage deductible for wind and hail, per <a href="https://www.policygenius.com/homeowners-insurance/does-homeowners-insurance-cover-roof-hail-damage/" rel="noopener">Policygenius</a> and <a href="https://www.progressive.com/answers/hail-damage-home-insurance/" rel="noopener">Progressive</a>. Example: a 2% deductible on $300,000 of dwelling coverage is $6,000, not the $1,000 the homeowner remembers.</li>
<li><strong>Never offer to absorb the deductible.</strong> Several states make it illegal for a contractor to waive or rebate it, and it can be treated as insurance fraud. Check your state insurance department before you put anything about deductibles in writing.</li>
<li><strong>Stay out of negotiating the claim.</strong> You can document damage and explain your estimate. What a roofer may do beyond that varies by state, so check your state's rules.</li>
</ul>

<h2>What should I text each group of old roofing estimates?</h2>
<p>One reason, one question, an easy way out. Re-check pricing instead of promising last year's number: shingle and labor costs move.</p>
<ol>
<li><strong>Approved claim, never signed.</strong> <em>"[First name], [your name] from [Company]. We inspected your roof on [street] for the [month] storm claim. Has the insurance side settled? If you're still deciding, I can walk you through the adjuster's scope line by line. Reply STOP to opt out."</em></li>
<li><strong>Denied or underpaid claim.</strong> <em>"[First name], this is [your name] with [Company]. Last year your claim on [street] didn't cover what you hoped. If you'd like a straight answer on whether a repair gets you a few more years, I'm glad to come back up. Reply STOP to opt out."</em></li>
<li><strong>Retail, "next year".</strong> <em>"Hi [first name], [your name] at [Company]. You asked us to check back before spring about the roof on [street]. We're building the install calendar now. Want me to update the estimate and pencil in a week? Reply STOP to opt out."</em></li>
<li><strong>Retail, price.</strong> <em>"[First name], [your name] from [Company]. Budget was the sticking point on your roof last year. I can price [a different shingle line] or show you [the monthly payment option through our lender]. Want both side by side? Reply STOP to opt out."</em> Only name financing you really offer.</li>
<li><strong>Repair watch, after a real storm.</strong> <em>"[First name], [your name] with [Company]. [Area] had hail on [day]. When we fixed your leak in [month], the roof already had lifted shingles. Want a quick look to see if anything changed? Reply STOP to opt out."</em> Send a few days after, never the same night.</li>
</ol>
<p>Then one short follow-up if there's no answer ("No problem if it's handled. Want me to close your file?") and stop until next season. Our free <a href="/tools/estimate-follow-up-texts" rel="noopener">estimate follow-up text generator</a> writes variations for your own company.</p>
`,
      },
      {
        h2: /^What should I say to revive an old roofing estimate/,
        html: `
<h2>When should a roofer work the old estimate list?</h2>
<table>
<thead><tr><th>When</th><th>Who to contact</th><th>Why it works</th></tr></thead>
<tbody>
<tr><td>Late winter</td><td>Retail "next year" and price groups</td><td>You can still offer real spring dates before the calendar fills</td></tr>
<tr><td>A few days after confirmed hail or high wind</td><td>Repair-watch homeowners in the affected zip codes</td><td>The reason is real and local. Don't send during the storm rush, when you can't answer replies</td></tr>
<tr><td>Late summer into early fall (cold regions)</td><td>Anyone who said "before winter"</td><td>Homeowners want it done before snow. Check your shingle maker's cold-weather installation guidance before you promise late dates</td></tr>
<tr><td>Every few weeks while a claim is open</td><td>Approved and pending insurance jobs</td><td>The policy may have a deadline the homeowner hasn't read</td></tr>
</tbody>
</table>
<p>Hail belts and hurricane coasts run on different calendars, so set these by your own storm season. Our <a href="/guides/roofing-storm-season-playbook" rel="noopener">roofing storm season playbook</a> covers storm week itself.</p>
`,
      },
      {
        h2: /^How do I contact old leads without spamming them/,
        html: `
<h2>Can I text homeowners from a two-year-old roofing estimate?</h2>
<p>Only if they agreed to texts. Under the FCC's rule (<a href="${TCPA}" rel="noopener">47 CFR 64.1200</a>), marketing texts sent with an autodialer need the person's prior express written consent, solicitations can't go out before 8 a.m. or after 9 p.m. their time, and an opt-out sent by any reasonable means has to be honored within 10 business days. Texting from a CRM on a local number also needs A2P 10DLC registration; see <a href="${TENDLC}" rel="noopener">A2P 10DLC for contractors</a>. No consent on file? Call, email or mail a postcard. State rules can be stricter, so check with a lawyer if you're unsure.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old roofing estimates worth/,
        html: `
<h2>How do I set up roofing CRM stages so estimates stop dying?</h2>
<p>Give every open estimate a stage that names what it is waiting on. Then the follow-up fires from the stage, not from someone's memory during a storm month.</p>
<table>
<thead><tr><th>Stage</th><th>An estimate moves here when</th><th>What the CRM does</th></tr></thead>
<tbody>
<tr><td>Estimate sent</td><td>The proposal goes out</td><td>Runs your short follow-up sequence, then moves the card on if nobody signs</td></tr>
<tr><td>Claim: waiting on adjuster</td><td>The homeowner gives you a claim number</td><td>Creates a call task every 14 days and a text the day after the adjuster visit</td></tr>
<tr><td>Claim: scope or supplement open</td><td>The adjuster's scope arrives</td><td>Reminds you to review it, then asks the homeowner for a decision date</td></tr>
<tr><td>Waiting on HOA</td><td>The homeowner submits the application</td><td>Checks in after 3 weeks with "did the board approve the color?"</td></tr>
<tr><td>Retail nurture</td><td>30 days pass with no decision</td><td>Sends the late-winter and one-year messages, nothing in between</td></tr>
<tr><td>Repair watch</td><td>A repair is invoiced with a replacement note</td><td>Sends the storm check when you tag a zip code after a real event</td></tr>
<tr><td>Won, lost, do not contact</td><td>Signed, another roofer installed, or the homeowner replied STOP</td><td>Stops every automation at once</td></tr>
</tbody>
</table>
<p>Want a dollar figure before you start? Plug your own count, close rate and average roof into the <a href="/tools/unsold-estimate-calculator?trade=roofing" rel="noopener">unsold roofing estimate calculator</a>. For what a full setup looks like, see <a href="/marketing/roofing/crm-automation" rel="noopener">CRM automation for roofers</a>.</p>
`,
      },
      {
        h2: /^How do I keep old estimates from piling up again/,
        html: `
<h2>What breaks a roofing reactivation campaign?</h2>
<ul>
<li><strong>No reason field.</strong> If nobody tagged "insurance", "price" or "repair" when the estimate went quiet, you can't segment later. Make it a required dropdown when a card leaves the "estimate sent" stage.</li>
<li><strong>Sending 400 at once.</strong> Twenty to forty a day lets someone answer every reply while the homeowner still cares.</li>
<li><strong>Replies landing on a tech's cell.</strong> Revived roofing leads ask about claims and dates. Route them to one inbox the office watches.</li>
<li><strong>Storm season.</strong> The crews are slammed and the list sits. That's the case for automations that fire from stages instead of a person.</li>
</ul>
<p>For homeowners whose roof you already finished, the play is different: see <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for roofers and other home-service businesses; call (332) 333-1008 and an owner answers. We build the stages above in the CRM we run for you, import your old estimates, write the messages for each group and send them from a registered number, with replies landing in one inbox. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and AccuLynx, JobNimbus and others through Zapier or Make. A spreadsheet works too. The same system sends Google review requests after each install; that's how <a href="/results/presidential-roofing" rel="noopener">Presidential Roofing went from 27 to 43 Google reviews in 20 days</a>. More on <a href="/services/crm-automation" rel="noopener">CRM automation</a> and <a href="/marketing/roofing" rel="noopener">marketing for roofers</a>.</p>
`,
      },
    ],
    faq: [
      [
        "How long does a homeowner have to finish a roof after an insurance claim?",
        "It depends on the policy. Many replacement-cost policies release the withheld depreciation only after the roof is replaced, and that money can become unrecoverable if the policy's repair deadline is missed. Ask the homeowner to check the policy wording or ask their adjuster.",
      ],
      [
        "Should a roofer follow up on estimates where the insurance claim was denied?",
        "Yes, as a retail conversation. Offer an honest repair-or-replace look and a price without the claim. Don't promise an appeal will succeed, and don't negotiate the claim for them.",
      ],
      [
        "What CRM pipeline stages should a roofing company use for insurance jobs?",
        "At minimum: estimate sent, waiting on adjuster, scope or supplement open, waiting on HOA if it applies, then won, lost and do not contact. Each stage should trigger its own reminder so open claims get a check-in every couple of weeks.",
      ],
      [
        "When is the best time to text old roofing estimates?",
        "Late winter for retail estimates, a few days after confirmed hail or wind for repair customers in that area, and regularly while a claim is open. Avoid storm week itself, when nobody can answer the replies.",
      ],
    ],
    dropFaq: [/^Is it worth following up/, /^Is it legal to text/, /^What should I say to a homeowner/, /^Should I honor/, /^How many old roofing/],
    updated: "2026-12-05",
    addMinutes: 1,
  },

  // ---------------------------------------------------------------- ELECTRICAL
  "revive-old-electrical-estimates": {
    description:
      "Revive unsold panel upgrade, EV charger, generator and rewire quotes: what each is waiting on, what to send, which tax credits ended, and CRM stages to set up.",
    lede:
      "Most unsold electrical quotes didn't die on price. They were waiting on something: the car, the heat pump, the remodel, the utility, the next outage. Tag what each quote was waiting on, contact it when that thing should have happened, and correct any old quote that leaned on a federal tax credit that has since ended.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> group your old quotes by job type, because a panel upgrade, an EV charger, a standby generator and a rewire go cold for different reasons. Panel quotes wait on the project that needs the capacity. Charger quotes wait on the car. Generator quotes lose urgency weeks after the power comes back. Rewires wait on money after a home purchase. Message each group about the thing it was waiting on, pull any mention of the 25C or 30C federal credits (both have ended), and give each quote a "waiting on" date in your CRM so the follow-up fires on its own.</p></div>

<p>An electrical shop's unsold quotes are unusually easy to revive because so many of them were never a "no". The customer needed 200 amps for an EV that hadn't shipped, or a generator quote right after an ice storm that felt less urgent by spring. On top of that sit the recommendations your techs wrote on service tickets that nobody priced.</p>

<p>This page covers quotes that are months old. For quotes sent this week, use the <a href="/guides/electrical-estimate-follow-up" rel="noopener">6-touch electrical estimate follow-up sequence</a>.</p>
`,
    replace: [
      {
        h2: /^Which old electrical estimates are worth contacting/,
        html: `
<h2>Which electrical quotes stay winnable, and what is each one waiting on?</h2>

<h3>Panel upgrades and service changes</h3>
<ul>
<li><strong>Usually stalls on:</strong> the project that needs the capacity (EV, heat pump, induction range, addition), the price, or coordinating the utility disconnect and reconnect.</li>
<li><strong>Stays winnable:</strong> a long time. The panel doesn't change until someone replaces it.</li>
<li><strong>Message:</strong> <em>"[First name], [your name] from [Company]. When we quoted the panel at [street], you were waiting on [the heat pump install]. Is that moving? If you still want to hold off on the full upgrade, I can price [a load management option] where the utility and inspector allow it. Reply STOP to opt out."</em></li>
</ul>

<h3>EV chargers</h3>
<ul>
<li><strong>Usually stalls on:</strong> the car not arriving yet, or the run from the panel to the garage pricing higher than expected.</li>
<li><strong>Stays winnable:</strong> until a few weeks after the car shows up. Then they either live with a standard outlet or hire whoever answers first.</li>
<li><strong>Message:</strong> <em>"Hi [first name], it's [your name] at [Company]. Did the [car] arrive? Your charger quote for [street] is on file. I can re-check it and get an install date on the calendar. Reply STOP to opt out."</em></li>
</ul>

<h3>Standby generators</h3>
<ul>
<li><strong>Usually stalls on:</strong> fading urgency once the power is back, plus permits, gas supply and pad placement that make the install take time.</li>
<li><strong>Stays winnable:</strong> long, but it wakes up only around outages. The best window is the quiet stretch before your storm or ice season.</li>
<li><strong>Message:</strong> <em>"[First name], [your name] with [Company]. You asked about a generator for [street] after the outage last [season]. Installs need permits and gas work, so now is the time to schedule ahead of the next one. Want an updated quote? Reply STOP to opt out."</em> For outage week itself, see the <a href="/guides/electrician-storm-outage-playbook" rel="noopener">electrician storm outage playbook</a>.</li>
</ul>

<h3>Rewires and old wiring</h3>
<ul>
<li><strong>Usually stalls on:</strong> money. These often surface in a home inspection, and the new owners spend the first year on everything else.</li>
<li><strong>Stays winnable:</strong> years. Reach out around the one-year mark in the house, or room by room.</li>
<li><strong>Message:</strong> <em>"Hi [first name], [your name] from [Company]. When we looked at the wiring at [street], the full rewire was more than you wanted to take on at once. Many owners start with [the kitchen and bathrooms]. Want that priced on its own? Reply STOP to opt out."</em></li>
</ul>

<h3>Tech recommendations on service tickets</h3>
<ul>
<li><strong>Usually stalls on:</strong> nobody ever turning the note into a price.</li>
<li><strong>Message:</strong> <em>"[First name], [your name] with [Company]. When we fixed your [outlet] in [month], our tech noted [no GFCI protection in the kitchen]. Want a price to take care of it on a day we're nearby? Reply STOP to opt out."</em> State what the tech saw. Don't dramatize it.</li>
</ul>
<p>Skip anyone who said no, hired another electrician, moved or opted out. Send one follow-up if you hear nothing, then stop until the next season.</p>
`,
      },
      {
        h2: /^What should I say to revive an old electrical quote/,
        html: `
<h2>What do I tell customers whose old quote mentioned a tax credit?</h2>
<div class="callout"><p><strong>Two federal credits that showed up on a lot of 2024 and 2025 electrical quotes are gone.</strong></p>
<p>The <a href="https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit" rel="noopener">energy efficient home improvement credit (25C)</a> covered panelboards and related wiring of 200 amps or more, up to $600, when installed with qualifying equipment. The IRS page says it applies to property placed in service through December 31, 2025.</p>
<p>The <a href="https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit" rel="noopener">home EV charger credit (30C)</a> covered property placed in service from January 1, 2023 to June 30, 2026.</p></div>
<p>If an old quote listed either one as a reason to buy, don't resend it. Re-quote without it and say so plainly. Utility rebates for panels, chargers or load management may still exist in your area; check your utility's site before you mention one, and don't give tax advice.</p>
`,
      },
      {
        h2: /^How do I contact old electrical leads without spamming them/,
        html: `
<h2>When should an electrician contact old quotes?</h2>
<ul>
<li><strong>Before storm or ice season:</strong> generator quotes, while you still have install capacity.</li>
<li><strong>When the "waiting on" date passes:</strong> the car's expected delivery, the heat pump install, the remodel start. This beats any calendar date.</li>
<li><strong>Winter, in cold regions:</strong> indoor work like rewires, panel swaps and lighting, when outdoor trenching slows down.</li>
<li><strong>Never during an outage:</strong> your phones are already full and the message looks opportunistic.</li>
</ul>
<p>Texting rules first: marketing texts from an autodialing system need prior express written consent and must go out between 8 a.m. and 9 p.m. the customer's time, per <a href="${TCPA}" rel="noopener">47 CFR 64.1200</a>. Software texting on a local number needs <a href="${TENDLC}" rel="noopener">A2P 10DLC registration</a>. Without consent, call or email instead.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old electrical quotes worth/,
        html: `
<h2>How should an electrician's CRM pipeline handle quotes that are waiting on something?</h2>
<ol>
<li><strong>Quote sent.</strong> Your short follow-up sequence runs for about ten days.</li>
<li><strong>Waiting on: [car / heat pump / remodel / utility / permit].</strong> A required field plus an expected date. When the date passes, the CRM sends the matching message and creates a call task.</li>
<li><strong>Seasonal: generator.</strong> Every generator quote without a decision lands here. One message goes out in the quiet weeks before your storm season, once a year.</li>
<li><strong>Tech recommendation.</strong> When a tech picks an item from a short list on the ticket (GFCI, surge protection, panel at capacity, aluminum branch wiring), the CRM creates a priced quote and a 30-day follow-up.</li>
<li><strong>Re-quote needed.</strong> Anything older than your pricing window, or anything that mentioned an expired credit, gets flagged before it can be resent.</li>
<li><strong>Won, lost, do not contact.</strong> A STOP reply moves the customer here and stops every automation.</li>
</ol>
<p>Run your own numbers in the <a href="/tools/unsold-estimate-calculator?trade=electricians" rel="noopener">unsold electrical estimate calculator</a> (type your quoted-job average over the default), and see <a href="/marketing/electricians/crm-automation" rel="noopener">CRM automation for electricians</a> for the full setup.</p>
`,
      },
      {
        h2: /^How do I keep old electrical quotes from piling up again/,
        html: `
<h2>Why do tech recommendations need their own list?</h2>
<p>Because they're the leads nobody owns. The service tech wrote "panel at capacity" and moved to the next call; the office never saw it as a sale. Make the recommendation a pick-list field instead of free text, have the CRM turn it into a quote, and review once a month how many became jobs. The same list feeds your slow-season campaigns; see <a href="/guides/electrician-slow-season-marketing" rel="noopener">electrician slow season marketing</a>. For past customers with nothing open, use <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for electricians and other home-service businesses. Call (332) 333-1008 and you reach an owner. We set up the "waiting on" stages, the generator season list and the tech-recommendation flow inside the CRM we manage for you, import your old quotes, and send from a registered number so replies come back to one inbox. Jobber connects as an official integration and Housecall Pro on its plan that allows integrations; ServiceTitan, FieldPulse and QuickBooks connect through Zapier or Make where the software allows it. See <a href="/services/crm-automation" rel="noopener">CRM automation</a> and <a href="/marketing/electricians" rel="noopener">marketing for electricians</a>.</p>
`,
      },
    ],
    insert: [
      {
        before: /^Where we fit/,
        html: `
<h2>What should change when I re-quote a year-old electrical job?</h2>
<p>Don't resend the old PDF. Check what has moved since your visit:</p>
<ul>
<li><strong>The load.</strong> A customer who added an EV, a heat pump, a hot tub or an induction range since you were there has a different load calculation. A charger quote may now need the panel work you priced separately, or the panel quote may need to grow.</li>
<li><strong>The utility side.</strong> Service upgrades need the utility to disconnect and reconnect, and some need a new meter base. Requirements and scheduling differ by utility, so confirm the current process before you promise a date.</li>
<li><strong>Permit and inspection.</strong> Fees and the code edition your jurisdiction enforces can change between visits. Check with the local building department before re-pricing.</li>
<li><strong>Equipment.</strong> Generators, transfer switches and panels move in price and lead time. Quote what you can actually get.</li>
<li><strong>Incentives.</strong> Remove the expired federal credits. Add a utility rebate only if you confirmed it is still open.</li>
</ul>
<p>A re-quote with a reason ("your new EV changes the load, here's the updated plan") reads as service. The same PDF with a bigger number reads as a price hike.</p>

<h2>What is an old electrical quote list worth? An example by job mix</h2>
<p>Example only. Replace the counts and rates with your own. Say your cleaned list holds 200 quotes and each group revives at its own rate:</p>
<table>
<thead><tr><th>Group</th><th>Quotes on the list</th><th>Assumed share that books</th><th>Jobs (rounded down)</th></tr></thead>
<tbody>
<tr><td>Panel upgrades waiting on a project</td><td>60</td><td>5%</td><td>3</td></tr>
<tr><td>EV chargers waiting on the car</td><td>40</td><td>10%</td><td>4</td></tr>
<tr><td>Generators, contacted before storm season</td><td>30</td><td>7%</td><td>2</td></tr>
<tr><td>Tech recommendations</td><td>70</td><td>6%</td><td>4</td></tr>
</tbody>
</table>
<p>That's 13 jobs from people who already let you in the house. Multiply each row by your own average for that job type rather than one blended number, because a charger install and a standby generator are very different tickets. Then track what actually books and adjust the rates for next season.</p>
`,
      },
    ],
    faq: [
      [
        "Can I still offer the federal tax credit for a panel upgrade in 2026?",
        "No. The IRS page for the energy efficient home improvement credit (25C) says it covers property placed in service through December 31, 2025, so re-quote without it. Check your utility for local rebates instead, and don't give tax advice.",
      ],
      [
        "When should I follow up on an old EV charger quote?",
        "Right around when the car was due to arrive. Charger quotes stay alive until a few weeks after delivery, then the customer either makes do with a standard outlet or hires someone else.",
      ],
      [
        "When is the best time to contact old generator quotes?",
        "In the quiet weeks before your storm or ice season, while you still have install capacity. Avoid outage week itself, when your phones are full and the message looks opportunistic.",
      ],
    ],
    dropFaq: [/^Is it worth following up/, /^Is it legal to text/, /^Should I honor/, /^Can I still mention the federal EV/, /^How many old electrical/],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PLUMBING
  "revive-old-plumbing-estimates": {
    title: "Revive Old Plumbing Estimates and Tech Recommendations",
    description:
      "Find unsold water heater, repipe and sewer quotes and tech notes in your software, see how each plays out, what to send, and CRM rules that follow up.",
    lede:
      "In plumbing, the old quote usually ends one of two ways: the customer calls you back, or the thing fails and they call whoever answers first. Reviving old water heater, repipe and sewer quotes, plus the notes your techs left on invoices, is about being the name they remember before that happens.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> pull two lists from your software: unsold quotes (water heaters, repipes, sewer lines, water treatment, gas lines) and finished tickets where a tech noted a future problem. Each job type ends differently. Water heaters often end in a failure and an emergency call, sewer lines in the next backup, repipes in a slow decision about disruption and cost. Ask an honest question tied to what the tech saw, send before freeze season in cold climates, and set CRM rules so every new recommendation gets a follow-up without anyone remembering.</p></div>

<p>Plumbing has two piles of unclaimed work. The quotes are obvious. The tickets are quieter: "roots at 40 ft", "PRV failing, 110 psi", "anode gone, tank rusting at the base". The customer paid for the small fix and the big one was never priced or followed up.</p>

<p>For quotes left this week, use the <a href="/guides/plumbing-estimate-follow-up" rel="noopener">6-touch plumbing estimate follow-up plan</a>. This page is for the older ones.</p>
`,
    replace: [
      {
        h2: /^Which old plumbing estimates are worth contacting/,
        html: `
<h2>Where are the old plumbing quotes hiding in my software?</h2>
<p>Run these searches before writing a single message:</p>
<ul>
<li>Unsold quotes by job type for the last 24 months: water heater, tankless, repipe, sewer or main line, water treatment, gas line, fixture or remodel rough-in.</li>
<li>Ticket notes containing "recommend", "end of life", "camera", "roots", "belly", "offset", "galvanized", "polybutylene", "PRV" or "pressure".</li>
<li>Water heater tickets where the tech recorded the unit's age or serial number.</li>
<li>Drain calls to the same address more than once. Repeat clogs are a sewer conversation waiting to happen.</li>
</ul>
<p>Remove anyone who said no, hired another plumber, moved or opted out. What's left is your list.</p>

<h2>How does each kind of old plumbing quote usually play out?</h2>
<table>
<thead><tr><th>Job</th><th>Why it stalled</th><th>How it usually ends if nobody follows up</th><th>Good reason to get back in touch</th></tr></thead>
<tbody>
<tr><td>Water heater replacement</td><td>"It still works"</td><td>It fails on a busy morning and they call the first plumber who picks up</td><td>A check of the unit you noted, before winter demand</td></tr>
<tr><td>Repipe</td><td>Cost, walls opened, living around the work</td><td>A leak forces a partial fix, then the decision comes back</td><td>Doing the worst section first</td></tr>
<tr><td>Sewer or main line</td><td>Price, hoping the cleaning holds</td><td>The next backup</td><td>"Has it backed up since?"</td></tr>
<tr><td>Pressure regulator</td><td>Felt minor</td><td>Leaking fixtures or a relief valve dripping</td><td>A free pressure check on the next nearby call, if you offer it</td></tr>
<tr><td>Water treatment</td><td>Low urgency</td><td>Nothing happens. It stays a "someday" item</td><td>New hard-water spotting or appliance problems they mention</td></tr>
<tr><td>Gas line for an appliance</td><td>Waiting on the kitchen remodel</td><td>The remodeler brings their own plumber</td><td>"Is the kitchen still on for [season]?"</td></tr>
</tbody>
</table>
<p>Sewer laterals carry one extra wrinkle: who is responsible for which part of the line varies by city, so tell customers to check with their city or water utility rather than guessing.</p>
`,
      },
      {
        h2: /^What should I say to revive an old plumbing quote/,
        html: `
<h2>What do I text a customer whose ticket has a tech note?</h2>
<p>Ask, don't warn. Name the tech, the visit and exactly what was seen. Re-check prices rather than promising the old number.</p>

<h3>"Water heater near end of life"</h3>
<div class="callout"><p>[First name], this is [your name] with [Company]. When [tech] was at [street] in [month], he noted your water heater was showing its age. Is it still holding up? If you'd rather replace it on a day you choose than on the morning it quits, I can send an updated price. Reply STOP to opt out.</p></div>

<h3>"Roots in the line" or "belly at 60 ft"</h3>
<div class="callout"><p>Hi [first name], [your name] at [Company]. We cleared your main line in [month] and the camera showed [roots at the clay joint]. Any slow drains or backups since? If so, we can take another look before it gets worse. Reply STOP to opt out.</p></div>

<h3>"Galvanized supply, recommend repipe"</h3>
<div class="callout"><p>[First name], [your name] from [Company]. Last year the full repipe at [street] was a lot to take on. Some customers start with [the main supply line] and do the rest later. Want that priced by itself? Reply STOP to opt out.</p></div>

<h3>"Pressure high, PRV failing"</h3>
<div class="callout"><p>Hi [first name], it's [your name] with [Company]. When we fixed your leak, [tech] measured high water pressure, which is hard on fixtures and the water heater. Want us to check it next time we're in [neighborhood]? Reply STOP to opt out.</p></div>
<p>Only offer a free check if you mean it, and only send a script when the note really says so. One follow-up, then leave them alone until the next season.</p>
`,
      },
      {
        h2: /^How do I contact old plumbing leads without spamming them/,
        html: `
<h2>When should a plumber run an old-quote campaign?</h2>
<ul>
<li><strong>Early fall in freeze country:</strong> exposed pipes, hose bibs, crawlspace insulation and the water heaters your techs flagged. Our <a href="/guides/plumbing-freeze-playbook" rel="noopener">plumbing freeze playbook</a> covers the night the phones light up.</li>
<li><strong>Your slow weeks:</strong> repipes and sewer replacements need crew days you can only offer when emergencies are quiet. See <a href="/guides/plumbing-slow-season-marketing" rel="noopener">plumbing slow season marketing</a>.</li>
<li><strong>When the remodel was due:</strong> gas lines and rough-ins tied to someone else's project.</li>
</ul>
<p>If an old heat pump water heater quote mentioned the federal 25C credit, update it: the <a href="https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit" rel="noopener">IRS page</a> says that credit covers property placed in service through December 31, 2025.</p>
<p>On texting: marketing texts from software need prior written consent and must respect the 8 a.m. to 9 p.m. window in <a href="${TCPA}" rel="noopener">the FCC rule</a>, and your number needs <a href="${TENDLC}" rel="noopener">10DLC registration</a>. Without consent, call or email.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old plumbing quotes worth/,
        html: `
<h2>What CRM automations stop plumbing quotes from going cold?</h2>
<p>Write them as plain if-then rules. If your CRM can't do one of these, it's the wrong CRM for a plumbing shop.</p>
<ul>
<li><strong>If</strong> a tech picks "water heater: replace soon" on a ticket, <strong>then</strong> create a quote, send it with the invoice, and schedule a check-in for early fall.</li>
<li><strong>If</strong> a sewer camera note says roots, belly or offset, <strong>then</strong> tag the address and send the "any backups since?" text after 90 days.</li>
<li><strong>If</strong> the same address books a drain cleaning twice in a year, <strong>then</strong> alert the office to offer a camera inspection.</li>
<li><strong>If</strong> a repipe or sewer quote sits 30 days unsigned, <strong>then</strong> move it to a nurture stage that sends the "worst section first" option once.</li>
<li><strong>If</strong> a customer replies STOP or "don't text me", <strong>then</strong> stop every campaign for that number.</li>
</ul>
<p>Count what it could be worth with the <a href="/tools/unsold-estimate-calculator?trade=plumbing" rel="noopener">unsold plumbing estimate calculator</a>, and see <a href="/marketing/plumbing/crm-automation" rel="noopener">CRM automation for plumbing companies</a> for how we build it.</p>
`,
      },
      {
        h2: /^How do I stop old quotes from piling up again/,
        html: `
<h2>Why do plumbing recommendations need to be a field, not a note?</h2>
<p>A sentence typed in a ticket's notes box can't be searched, sorted or automated. A short pick list (water heater age, sewer condition, pipe material, pressure, fixture wear) can. Once the item is a field, every rule above runs by itself, and a monthly report tells you which techs' recommendations turn into jobs. For customers with no open quote, use <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for plumbers and other home-service businesses. Call (332) 333-1008 and you're talking to an owner. We set up the recommendation fields and if-then rules in the CRM we manage for you, import old quotes and tickets, and send from a registered number with replies in one inbox. When an emergency call comes in after hours, AI answering or missed-call text-back picks it up so the customer doesn't move on to the next plumber. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan, Workiz, FieldEdge and QuickBooks through Zapier or Make where the software allows it. See <a href="/services/crm-automation" rel="noopener">CRM automation</a> and <a href="/marketing/plumbing" rel="noopener">marketing for plumbing companies</a>.</p>
`,
      },
    ],
    insert: [
      {
        before: /^Where we fit/,
        html: `
<h2>What should a plumbing re-quote check before I send it?</h2>
<ul>
<li><strong>Water heaters:</strong> household size may have changed, so re-check capacity. A switch from tank to tankless can mean a larger gas line, new venting or a new circuit, so price it after a look, not from the old quote. Many jurisdictions require a permit for water heater replacement; check yours.</li>
<li><strong>Sewer lines:</strong> if the camera footage is more than a year old, offer a new inspection before quoting replacement. Roots and offsets don't stand still, and the method (spot repair, lining or full replacement) may change with what you see.</li>
<li><strong>Repipes:</strong> confirm the material and how many fixtures are being served, and whether a remodel since your visit already replaced part of the system.</li>
<li><strong>Access:</strong> a finished basement, new flooring or a new deck can change how you reach the pipe and what the job costs.</li>
</ul>

<h2>What is a list of old water heater, sewer and repipe quotes worth?</h2>
<div class="callout"><p><strong>Example, assumptions stated:</strong> after cleaning, you have 80 water heater quotes and notes, 40 sewer camera notes and 30 repipe quotes. If 8% of the water heater group books (6 jobs), 5% of the sewer group (2 jobs) and 3% of the repipes (about 1 job), that's 9 jobs.</p>
<p>Multiply each group by your own average ticket for that job, since a water heater swap and a sewer replacement are far apart. Every visit is also a chance at service work you find while you're there.</p></div>
<p>The water heater group usually carries the most jobs because those units fail on their own schedule. Being the plumber they remember on that morning is the whole point of the campaign.</p>
`,
      },
    ],
    faq: [
      [
        "When should a plumber contact old water heater quotes?",
        "Early fall, before winter demand, and whenever a tech's note shows the unit is aging. The goal is to replace it on a day the customer picks instead of the morning it fails.",
      ],
      [
        "How do I find old plumbing recommendations in my software?",
        "Search finished tickets for words like recommend, end of life, roots, belly, galvanized and PRV, and pull water heater tickets where the tech recorded the unit's age. Going forward, make recommendations a pick-list field so you never have to search notes again.",
      ],
      [
        "Should I follow up on an old sewer line replacement quote?",
        "Yes. Ask whether the line has backed up since the cleaning instead of warning them. Repeat drain calls to the same address are the strongest sign the quote is still live.",
      ],
      [
        "Is the heat pump water heater tax credit still available in 2026?",
        "Not the federal 25C credit. The IRS page says it covers property placed in service through December 31, 2025. Update any old quote that mentioned it, check for utility rebates, and don't give tax advice.",
      ],
    ],
    dropFaq: [/^Is it worth following up/, /^Is it legal to text/, /^Should I honor/, /^How many old plumbing/, /^How do I stop plumbing quotes/],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- GARAGE DOOR
  "revive-old-garage-door-estimates": {
    title: "Revive Old Garage Door Quotes: Doors, Openers and Springs",
    description:
      "New doors, openers and spring notes go cold for different reasons. Which old garage door quotes to revive, what to send, when, and the CRM setup.",
    lede:
      "A new-door quote, an opener quote and a tech's note about an original spring are three different leads. The door quote waits on style, HOA or budget and can stay alive for a year or more. The opener and hardware leads end the day something breaks. Revive each one on its own clock, and set up your CRM so tech notes turn into follow-ups.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> split your old garage door leads into new doors, openers, and spring or hardware notes. New-door quotes stall on style choices, HOA approval or price and stay winnable for a long time. Opener quotes and hardware notes go to whoever answers when the door stops working, so reach them before that, ideally before the first hard cold. Pass on what your tech actually saw, including openers made before the 1993 federal safety standard, and give each kind of lead its own column in your CRM.</p></div>

<p>Garage door companies sit on more revivable work than most trades because so many visits end with a note: "one spring replaced, other original", "rollers worn", "opener has no photo eyes". Add the new-door quotes that stalled on color or HOA, and you have a list worth working every fall.</p>

<p>For quotes sent this week, use the <a href="/guides/garage-door-estimate-follow-up" rel="noopener">6-touch garage door quote follow-up plan</a>.</p>
`,
    replace: [
      {
        h2: /^Which old garage door quotes are worth contacting/,
        html: `
<h2>Is it a door, an opener or a spring lead? Each goes cold differently</h2>
<table>
<thead><tr><th>Lead</th><th>Why it stalled</th><th>How long it stays yours</th><th>What reopens it</th></tr></thead>
<tbody>
<tr><td>New door</td><td>Style, color, windows, insulated or not, HOA approval, price, a custom order's lead time</td><td>A year or more. Often comes back with a home sale or exterior refresh</td><td>Spring scheduling, a lower-priced line, help with the HOA application</td></tr>
<tr><td>New opener</td><td>The old one still works most days</td><td>Until it quits. Then it's an emergency call to whoever answers</td><td>A check before cold weather, a safety note if the opener is very old</td></tr>
<tr><td>Spring, cable or roller note</td><td>Customer paid for the urgent part only</td><td>Until the next part fails</td><td>"Our tech noted..." and a fair price to finish the job</td></tr>
<tr><td>Commercial or multi-door</td><td>Budget cycle, property manager approval</td><td>Tied to their fiscal year</td><td>A check-in before their budget is set</td></tr>
</tbody>
</table>
<p>Drop anyone who bought elsewhere, said no, moved or opted out. New owners never agreed to hear from you, so don't text them.</p>

<h2>Which tech notes on old repair tickets are worth a message?</h2>
<ul>
<li><strong>One spring replaced, the other original.</strong> Springs on the same door have done the same work. <a href="https://www.clopaydoor.com/residential/buyingguide/garage-door-spring-system" rel="noopener">Clopay</a> says an average door opens and closes about 1,500 times a year, so a two-year-old note describes a door with roughly 3,000 more trips. <em>"[First name], [your name] from [Company]. When we replaced one spring at [street] in [month], [tech] noted the other was original. Want us to look before it gets cold? Reply STOP to opt out."</em></li>
<li><strong>Opener made before 1993.</strong> The federal standard for residential openers (<a href="https://www.law.cornell.edu/cfr/text/16/1211.1" rel="noopener">16 CFR Part 1211</a>) applies to units manufactured on or after January 1, 1993, and <a href="https://www.law.cornell.edu/cfr/text/16/1211.8" rel="noopener">section 1211.8</a> covers secondary entrapment protection such as photo eyes or edge sensors. An older unit was built before those requirements. <em>"Hi [first name], it's [your name] at [Company]. Your opener at [street] predates the federal safety standard for openers. Want a price on a current one with photo eyes? Reply STOP to opt out."</em></li>
<li><strong>Photo eyes missing, misaligned or bypassed.</strong> A safety item, worth a plain note, not a scare.</li>
<li><strong>Worn rollers, frayed cables, bent track.</strong> Bundle them into one honest tune-up price.</li>
<li><strong>Dented panel or failed weather seal.</strong> Low urgency. Save it for the new-door campaign.</li>
</ul>
`,
      },
      {
        h2: /^What should I say to revive an old garage door quote/,
        html: `
<h2>What do I say to old new-door quotes stuck on HOA, price or style?</h2>
<h3>Stuck on the HOA</h3>
<div class="callout"><p>[First name], [your name] with [Company]. Last year you were waiting on the HOA to approve the new door for [street]. Did they sign off? I can send a spec sheet and photo of the exact model and color for the application. Reply STOP to opt out.</p></div>
<h3>Stuck on price</h3>
<div class="callout"><p>Hi [first name], [your name] from [Company]. The door you liked came in over budget. I can price [a non-insulated version] or [a simpler panel style], or just replace the opener if the door has life left. Want a couple of options? Reply STOP to opt out.</p></div>
<h3>Stuck on style or color</h3>
<div class="callout"><p>[First name], it's [your name] at [Company]. Picking the style was the hold-up on your new door. Want me to send photos of [two or three options] on houses like yours in [neighborhood]? Reply STOP to opt out.</p></div>
<p>Re-check pricing before you resend anything, since door and opener prices change. One follow-up, then stop until next season.</p>
`,
      },
      {
        h2: /^How do I contact old leads without spamming them/,
        html: `
<h2>When do old garage door quotes get the best response?</h2>
<ul>
<li><strong>A week or two before the first hard cold:</strong> spring, roller and opener notes. Cold is when worn parts give out, so this is the honest moment. Don't send during the cold snap itself; see the <a href="/guides/garage-door-cold-snap-playbook" rel="noopener">garage door cold snap playbook</a>.</li>
<li><strong>Late winter into spring:</strong> new-door quotes, when homeowners start exterior projects and listing prep.</li>
<li><strong>Your slow weeks:</strong> tune-up bundles to fill the schedule. See <a href="/guides/garage-door-slow-season-marketing" rel="noopener">garage door slow season marketing</a>.</li>
</ul>
<p>Before texting anyone, check consent. The FCC rule at <a href="${TCPA}" rel="noopener">47 CFR 64.1200</a> requires prior express written consent for autodialed marketing texts and limits them to 8 a.m. to 9 p.m. local time. Register your number under <a href="${TENDLC}" rel="noopener">A2P 10DLC</a>. Customers without text consent get a call or an email.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old garage door quotes worth/,
        html: `
<h2>How should a garage door company set up its CRM board?</h2>
<table>
<thead><tr><th>Column</th><th>A card enters when</th><th>Automatic action</th></tr></thead>
<tbody>
<tr><td>Door quote sent</td><td>The proposal goes out</td><td>Short follow-up sequence over about ten days</td></tr>
<tr><td>Waiting on HOA</td><td>Customer says the board has to approve</td><td>Sends the spec sheet, checks in after 3 weeks</td></tr>
<tr><td>Door nurture</td><td>30 days with no decision</td><td>One message in late winter, one on the anniversary</td></tr>
<tr><td>Hardware watch</td><td>Tech picks a note from the list: original spring, rollers, cables, old opener, no photo eyes</td><td>Pre-cold check message each fall</td></tr>
<tr><td>Opener replacement</td><td>Opener quoted but not sold</td><td>Fall check-in; flags pre-1993 units for the safety message</td></tr>
<tr><td>Done or do not contact</td><td>Sold, bought elsewhere, or replied STOP</td><td>Ends all automations</td></tr>
</tbody>
</table>
<p>The key is the tech's pick list. A note buried in a PDF invoice never becomes a follow-up. Run your numbers with the <a href="/tools/unsold-estimate-calculator?trade=garage-door-repair" rel="noopener">unsold garage door estimate calculator</a> and see <a href="/marketing/garage-door-repair/crm-automation" rel="noopener">CRM automation for garage door companies</a>.</p>
`,
      },
      {
        h2: /^How do I stop old quotes from piling up again/,
        html: `
<h2>What should a garage door tech write on every ticket?</h2>
<p>Three things, picked from a list, not typed: the opener's approximate age, the state of the springs (original, one replaced, both replaced), and any safety item (photo eyes, auto-reverse, cables). That takes a tech 20 seconds and gives the office a list it can work every fall for years. Pair it with a review request after each job, and the same customers who get the fall check also become your Google reviews. For customers with no open item, see <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for garage door companies and other home-service businesses; call (332) 333-1008 and you get an owner. We build the board above in the CRM we manage for you, import your old quotes and repair tickets, and send each group its own message from a registered number, with replies in one inbox. When a stuck-door call comes in while your techs are on jobs, AI answering or missed-call text-back keeps the customer from calling the next company. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and Workiz, ServiceTitan and Service Fusion through Zapier or Make where the software allows it. See <a href="/services/crm-automation" rel="noopener">CRM automation</a> and <a href="/marketing/garage-door-repair" rel="noopener">marketing for garage door companies</a>.</p>
`,
      },
    ],
    insert: [
      {
        before: /^Where we fit/,
        html: `
<h2>What should a garage door re-quote check?</h2>
<ul>
<li><strong>The opening:</strong> re-measure width, height, headroom and backroom. A storage loft, a new car or a ceiling-mounted rack added since your visit can change the track or the opener choice.</li>
<li><strong>Door weight:</strong> an insulated or wood door weighs more than the one you quoted against, and the springs have to be sized to the new door.</li>
<li><strong>Opener fit:</strong> a heavy or tall door may need a different drive or mount. Ask about the features they wanted last time, like phone control or a battery backup.</li>
<li><strong>Local rules:</strong> some coastal areas require wind-rated doors. Check with your local building department before quoting a door that has to meet a wind requirement.</li>
<li><strong>HOA approval:</strong> confirm it's still valid if you're quoting a different style or color than what was approved.</li>
<li><strong>Lead time:</strong> custom colors, windows and wood doors can take weeks to arrive. Say so up front so the install date you give is real.</li>
</ul>

<h2>What could old door quotes plus tech notes be worth? An example</h2>
<div class="callout"><p><strong>Example, assumptions stated:</strong> 200 contactable new-door and opener quotes. 5% book a visit and you sell half of those: 5 jobs. Separately, 150 repair tickets carry a hardware note, and 8% of those book in the fall: 12 tune-ups or spring jobs.</p>
<p>Multiply the 5 by your average door or opener ticket and the 12 by your average repair ticket. The hardware list is small money per job but it fills the weeks before cold weather.</p></div>
<p>Run your own counts in the <a href="/tools/unsold-estimate-calculator?trade=garage-door-repair" rel="noopener">unsold estimate calculator</a> and track which group actually books.</p>
`,
      },
    ],
    faq: [
      [
        "Do I need to re-measure for an old garage door quote?",
        "Usually, yes. Check width, height, headroom and backroom again, and confirm the new door's weight so the springs and opener are sized right. Storage racks, lofts or a new car added since your visit can change what fits.",
      ],
      [
        "Should I contact customers whose garage door opener is older than 1993?",
        "Yes, with a factual note. The federal opener standard in 16 CFR Part 1211 applies to openers made on or after January 1, 1993, and covers entrapment protection such as photo eyes. Tell them their unit predates it and offer a price, without scare language.",
      ],
      [
        "Is it worth following up when we replaced only one of two springs?",
        "Usually. Both springs have done the same number of cycles, so the original one is a real follow-up reason. Send a short note before the first cold weather and offer a check.",
      ],
      [
        "How long do new garage door quotes stay winnable?",
        "Often a year or more. They tend to come back with a home sale, an exterior refresh or HOA approval, so keep them in a nurture stage with a late-winter message rather than closing them out.",
      ],
    ],
    dropFaq: [/^Is it worth following up on garage door/, /^Is it legal to text/, /^Should I honor/, /^How many old garage door/],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PAINTING
  "revive-old-painting-estimates": {
    title: "Revive Old Painting Estimates by Season: Interior vs Exterior",
    description:
      "Interior and exterior painting estimates stall differently. A month-by-month plan for old quotes, texts for each group, and CRM stages that wake them up.",
    lede:
      "Old painting estimates follow the weather. Exterior quotes die when the season runs out and come back in late winter; interior quotes stall on colors, the holidays or a busy life and can be revived almost any month. Sort by interior and exterior first, then by why each one stopped, and contact each group in the month it is most likely to say yes.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> split old estimates into interior and exterior, then by what stopped them: weather, colors, HOA color approval, price, or a sale. Contact exteriors in late winter with real start dates, interiors in early fall ahead of the holidays and in the winter slow months, and price-stalled jobs with a smaller first phase. Re-check pricing with a fresh walk-through, price lead-safe work on pre-1978 homes, and use CRM stages that wake each estimate up in its month.</p></div>

<p>A painter's lost estimates aren't random. The exterior you quoted in October lost to the calendar. The whole-interior quote lost to the cost of doing every room at once. The kitchen-and-cabinets job lost to a homeowner who couldn't pick between two whites. Each needs a different nudge at a different time of year.</p>

<p>For estimates sent this week, use the <a href="/guides/painting-estimate-follow-up" rel="noopener">7-touch painting estimate follow-up sequence</a>.</p>
`,
    replace: [
      {
        h2: /^Which old painting estimates are worth contacting/,
        html: `
<h2>Why do interior and exterior painting estimates stall differently?</h2>
<table>
<thead><tr><th></th><th>Interior estimates</th><th>Exterior estimates</th></tr></thead>
<tbody>
<tr><td>Most common stall</td><td>Colors, moving furniture, "after the holidays", every room at once felt too big</td><td>Quoted too late in the season, weather, price of a full house</td></tr>
<tr><td>Hidden stall</td><td>A life event: new baby, guests, a move</td><td>HOA color approval, or rot repair that has to happen before paint</td></tr>
<tr><td>Window to revive</td><td>Almost any month</td><td>The weeks before your exterior season opens</td></tr>
<tr><td>Best opener</td><td>Help choosing colors, or one or two rooms first</td><td>Real start dates, or front and trim first</td></tr>
<tr><td>Watch for</td><td>Cabinet jobs drifting into "maybe we'll just replace them"</td><td>Pre-1978 homes. Under <a href="https://www.epa.gov/lead/lead-renovation-repair-and-painting-program" rel="noopener">EPA's lead-safe (RRP) rule</a>, firms paid to disturb paint there must be certified, sole proprietors included</td></tr>
</tbody>
</table>
<p>Leave out anyone who said no, hired another painter, sold the house or opted out. Re-quote rather than resend: <a href="https://investors.sherwin-williams.com/press-releases/press-release-details/2026/The-Sherwin-Williams-Company-Reports-2026-Second-Quarter-Financial-Results/default.aspx" rel="noopener">Sherwin-Williams' second-quarter 2026 results</a> announced an 8% Paint Stores price increase effective September 1, 2026, and a year of weather adds peeling and rot the old estimate didn't price.</p>
`,
      },
      {
        h2: /^What should I say to revive an old painting estimate/,
        html: `
<h2>What month should I contact each old painting estimate?</h2>
<table>
<thead><tr><th>When</th><th>Who</th><th>What to offer</th></tr></thead>
<tbody>
<tr><td>January to February</td><td>Exteriors put off last fall</td><td>First pick of spring start dates</td></tr>
<tr><td>March to April</td><td>HOA-pending exteriors</td><td>Help with the color application before the board's next meeting</td></tr>
<tr><td>Late spring</td><td>Pre-listing jobs</td><td>A fast interior refresh before photos</td></tr>
<tr><td>Late summer</td><td>Exteriors that missed spring</td><td>Fall dates while temperatures still work for the product</td></tr>
<tr><td>September to October</td><td>Interiors</td><td>"Done before the family visits"</td></tr>
<tr><td>November to December</td><td>Interiors, cabinets</td><td>Winter interior openings during your slow months</td></tr>
</tbody>
</table>
<p>Shift these for your climate. In warm regions exterior season runs most of the year; in the north it's a few months. Before promising a cold-weather exterior date, check the minimum application temperature on the product label. For filling winter, see the <a href="/guides/painting-slow-season-marketing" rel="noopener">painting slow season marketing guide</a>.</p>

<h2>What do I send each group of old painting estimates?</h2>
<h3>Exterior, waiting for spring</h3>
<div class="callout"><p>[First name], [your name] with [Company]. Last [fall] you wanted to wait for warmer weather on the outside of your house on [street]. We're setting spring exterior dates now. Want a fresh walk-through and first pick of a start week? Reply STOP to opt out.</p></div>
<h3>Exterior, waiting on HOA colors</h3>
<div class="callout"><p>Hi [first name], it's [your name] at [Company]. Did your HOA approve the colors for [street]? If you still need to apply, I can put together the color names, codes and a mock-up for the form. Reply STOP to opt out.</p></div>
<h3>Interior, price</h3>
<div class="callout"><p>[First name], [your name] from [Company]. The whole interior came in higher than you wanted. Plenty of homeowners start with [the main living area and kitchen] and do bedrooms next year. Want that priced on its own? Reply STOP to opt out.</p></div>
<h3>Interior, couldn't pick colors</h3>
<div class="callout"><p>Hi [first name], [your name] with [Company]. Choosing colors was the hold-up last time. I can bring large samples or paint test patches so you see them in your own light, at no charge. Want to set a time? Reply STOP to opt out.</p></div>
<h3>Rest of the house (past customers)</h3>
<div class="callout"><p>[First name], it's [your name] from [Company]. Hope the [living room] still looks good. You mentioned [the hallway and bedrooms] were next. We have openings in [month]. Want me to come look? Reply STOP to opt out.</p></div>
<p>One short follow-up if there's no answer, then wait for that group's next month.</p>
`,
      },
      {
        h2: /^How do I contact old painting leads without spamming them/,
        html: `
<h2>Can I text painting customers who never booked?</h2>
<p>Only with their written consent to marketing texts. The FCC rule (<a href="${TCPA}" rel="noopener">47 CFR 64.1200</a>) requires prior express written consent for autodialed marketing texts, limits solicitations to 8 a.m. to 9 p.m. in the customer's time zone, and says opt-outs made by any reasonable means must be honored within 10 business days. Software texting from a local number also needs <a href="${TENDLC}" rel="noopener">A2P 10DLC registration</a>. If your estimate form had no texting line, call, email or drop off a postcard instead.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old painting estimates worth/,
        html: `
<h2>How do I set up painting pipeline stages so estimates wake up on time?</h2>
<ol>
<li><strong>Estimate sent:</strong> the 7-touch sequence runs, then unsigned cards move on with a required reason.</li>
<li><strong>Exterior hold:</strong> any exterior with reason "weather" waits here; the CRM sends the spring message on a date you set for your area and makes a call task.</li>
<li><strong>Colors pending:</strong> sends the sample or test-patch offer after 10 days, once.</li>
<li><strong>HOA pending:</strong> stores the board's meeting date if the customer knows it and checks in the week after.</li>
<li><strong>Phase two:</strong> every job where the customer said "the rest later" gets a message 6 to 12 months after the first job closes.</li>
<li><strong>Lead-safe check:</strong> any home built before 1978 gets flagged so the re-quote includes RRP work.</li>
<li><strong>Won, lost, do not contact:</strong> a STOP reply lands here and ends all messages.</li>
</ol>
<p>Run your numbers in the <a href="/tools/unsold-estimate-calculator?trade=painting" rel="noopener">unsold painting estimate calculator</a>, which starts from a $3,500 example job you can overwrite. Want variations of the texts above? Try the <a href="/tools/estimate-follow-up-texts" rel="noopener">estimate follow-up text generator</a>.</p>
`,
      },
      {
        h2: /^How do I keep old painting estimates from piling up again/,
        html: `
<h2>What is one old painting list worth? A worked example</h2>
<div class="callout"><p><strong>Example, with assumptions stated:</strong> you have 90 exteriors put off to spring and 60 interiors that stalled on price or colors. In late winter, 6 of the exteriors book a walk-through and you sell 3. In the fall, 4 interiors take a smaller first phase and 1 more books the whole house.</p>
<p>That's 8 jobs from people who already invited you in once. Multiply by your own exterior and interior averages; <a href="https://www.housecallpro.com/resources/painting-price-guide/" rel="noopener">Housecall Pro's 2026 painting price guide</a> puts a full exterior at roughly $2,500 to $10,000 or more. The cost is a few hours of replies and texting fees.</p></div>
<p>The phase-two list compounds: every first-phase customer is a second job and a likely referral. For past customers with nothing open, see <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for painters and other home-service businesses. Call (332) 333-1008 and you speak with an owner. We set up the stages above in the CRM we run for you, so exterior holds wake up on their own each spring and phase-two jobs don't get forgotten. We import your estimates, write messages for each group and send from a registered number into one inbox. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and PaintScout, DripJobs and others through Zapier or Make where the software allows it. See <a href="/marketing/painting/crm-automation" rel="noopener">CRM automation for painting contractors</a> and <a href="/services/crm-automation" rel="noopener">how our CRM automation works</a>.</p>
`,
      },
    ],
    insert: [
      {
        before: /^Where we fit/,
        html: `
<h2>What should I re-check before re-quoting a year-old painting estimate?</h2>
<p>Book a fresh walk-through instead of resending the number. A year of weather and living changes the job:</p>
<ul>
<li><strong>Prep:</strong> new peeling, failed caulk and chalking on the sunny sides add scraping, priming and caulk time.</li>
<li><strong>Carpentry:</strong> soft fascia, sills and trim found now should be a separate line, so the homeowner sees what's repair and what's paint.</li>
<li><strong>Scope creep the other way:</strong> they may have painted a room themselves, replaced siding or had the deck stained. Take it off the quote.</li>
<li><strong>Colors and sheen:</strong> confirm the choices, especially if an HOA approved specific colors.</li>
<li><strong>Access:</strong> grown-in shrubs, a new fence or a new deck can change ladder and lift plans.</li>
<li><strong>Lead-safe work:</strong> for homes built before 1978, include RRP practices if the old estimate didn't.</li>
</ul>
<p>Walking the house also restarts the relationship. The homeowner meets you again, sees you notice details, and you leave with an updated estimate they can sign that week.</p>

<h2>Should I discount an old painting estimate to win it back?</h2>
<p>Usually not as your opening move. A discount on a year-old number tells the homeowner the first price was padded, and it trains your list to wait for the next offer. Painting gives you better levers than price:</p>
<ul>
<li><strong>Scope:</strong> a first phase, like the front elevation and trim or the main living area, gets the job started at a number they can say yes to.</li>
<li><strong>Timing:</strong> winter interior dates or early spring exterior slots are worth something to you. If you want to reward flexibility, tie any incentive to a date you need filled, and say so.</li>
<li><strong>Help:</strong> color consults, sample boards and HOA paperwork remove the real reason many of these stalled.</li>
</ul>
<p>If price really was the only issue and you choose to adjust, explain what changed: a smaller scope, a different product line or fewer coats on a surface that doesn't need them.</p>
`,
      },
    ],
    faq: [
      [
        "Should I lower the price to revive an old painting quote?",
        "Usually not first. Offer a smaller first phase, a slow-season date or help with colors instead. If you do adjust the price, explain what changed in scope or product so it doesn't look like the first number was padded.",
      ],
      [
        "When should I follow up on an old interior painting estimate?",
        "Early fall, when homeowners want rooms done before holiday guests, and again in your winter slow months. Interiors can be revived almost any time, unlike exteriors, which belong in late winter.",
      ],
      [
        "What do I say to a homeowner whose HOA hadn't approved the paint colors?",
        "Ask whether the board signed off, and offer to prepare the color names, codes and a mock-up for the application. Help with the paperwork is a real reason to get back in touch.",
      ],
      [
        "Do I need to re-quote an old painting estimate on a house built before 1978?",
        "Yes, if the old estimate didn't include lead-safe work. Under EPA's RRP rule, firms paid to disturb paint in pre-1978 homes must be certified and follow lead-safe practices, which changes the price.",
      ],
    ],
    dropFaq: [/^Is it worth following up/, /^Is it legal to text/, /^What should I say to a homeowner who got a painting/, /^Should I honor/, /^How many old painting/],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- FENCE
  "revive-old-fence-estimates": {
    title: "Revive Old Fence Estimates Stuck on HOA, Price or Permits",
    description:
      "Old fence quotes stall on material cost, HOA approval, permits, 811 or the neighbor. What fixes each, what to text, when to send, and CRM stages to build.",
    lede:
      "Fence quotes rarely die because the homeowner stopped wanting a fence. They stall on something you can help with: a cheaper material, the HOA packet, a permit, the utility locate, or a talk with the neighbor about the shared side. Find out which one, offer to solve it, and pre-book the yes for spring.",
    intro: `
<div class="callout"><p><strong>Short version:</strong> tag each old fence quote by what held it up: material and price, HOA approval, a permit, the property line or neighbor, or timing. Each has a fix you can offer: a different material or a shorter run, a drawing and spec sheet for the HOA, help with the permit, a survey recommendation. Contact the list in winter so you can hand out early spring install weeks, send repair offers after real windstorms, and build CRM stages for each stall so nothing waits on memory during the spring rush.</p></div>

<p>A fence quote has more outside parties than most residential jobs. The HOA's architectural committee, the city's permit desk, the 811 locate, and the neighbor on the shared side can each stop a homeowner who is otherwise ready. Those quotes didn't go cold because of you. They went cold because nobody helped the homeowner get past the hold-up.</p>

<p>For quotes sent this week, use the <a href="/guides/fence-estimate-follow-up" rel="noopener">7-touch fence estimate follow-up sequence</a>.</p>
`,
    replace: [
      {
        h2: /^Which old fence quotes are worth contacting/,
        html: `
<h2>What held up the fence quote: material, HOA, permit or the neighbor?</h2>
<table>
<thead><tr><th>Hold-up</th><th>What it looks like</th><th>What you can offer</th><th>How long it stays winnable</th></tr></thead>
<tbody>
<tr><td>Material and price</td><td>Loved vinyl, budgeted for wood</td><td>A different material, a shorter run, the back yard first</td><td>Long. The need doesn't go away</td></tr>
<tr><td>HOA approval</td><td>Application never filed, or the style was denied</td><td>A drawing and spec sheet with height, material and color</td><td>As long as the homeowner still wants it</td></tr>
<tr><td>Permit</td><td>Unsure if one is needed, or put off applying</td><td>Pulling or helping with the permit; rules vary by city</td><td>Long, but adds weeks to the start date</td></tr>
<tr><td>Property line or neighbor</td><td>Shared cost talk, unsure where the line is</td><td>A re-quote with or without the shared side; a survey recommendation</td><td>Until the neighbor builds their own</td></tr>
<tr><td>Deadline need</td><td>New dog, pool, privacy issue</td><td>The earliest install date you have</td><td>Short. They'll hire whoever can start first</td></tr>
<tr><td>Timing</td><td>"Next spring"</td><td>Pre-booking a spring week</td><td>Until spring is over</td></tr>
</tbody>
</table>
<p>Drop anyone who hired another company, said no, moved or opted out. Work deadline-driven quotes first, then HOA and permit stalls, then price, then "next spring".</p>
`,
      },
      {
        h2: /^What should I say to revive an old fence quote/,
        html: `
<h2>What do I text each stalled fence quote?</h2>
<h3>Material or price</h3>
<div class="callout"><p>[First name], [your name] from [Company]. The [6 ft vinyl privacy] fence came in over budget last year. I can price [cedar], [4 ft along the front], or the back yard now and the sides next year. Want a couple of options? Reply STOP to opt out.</p></div>
<p>Those options are honest because the ranges really differ: <a href="https://www.fixr.com/costs/fence-installation" rel="noopener">Fixr</a> lists installed prices of $12.25 to $40 a foot for chain link, $15 to $35 for wood, and $15 to $40 for vinyl or aluminum. Height, run length and gates move the number as much as the material.</p>
<h3>HOA approval</h3>
<div class="callout"><p>Hi [first name], it's [your name] at [Company]. Were you able to get HOA approval for the fence on [street]? If not, I can send a drawing and spec sheet with height, material and color to attach to the application. Reply STOP to opt out.</p></div>
<h3>Property line or neighbor</h3>
<div class="callout"><p>[First name], [your name] with [Company]. When we quoted, you were going to talk with your neighbor about the shared side. Did that get settled? I'm glad to re-quote with or without that side. Reply STOP to opt out.</p></div>
<p>Don't decide the property line yourself. A survey does that; Fixr puts one at $400 to $1,000 for a boundary fence, cheap next to moving a fence built on the neighbor's land.</p>
<h3>After a real windstorm</h3>
<div class="callout"><p>Hi [first name], [your name] from [Company]. After the wind in [area] on [day], I thought of your fence on [street]. A few posts were already leaning when we looked. Want us to check it? Reply STOP to opt out.</p></div>
<p>Storm damage is often a repair: <a href="https://www.fixr.com/costs/fence-repair" rel="noopener">Fixr</a> puts post replacement at $200 to $500. Do the repair honestly and the new fence is yours later. One follow-up per group, then stop.</p>
`,
      },
      {
        h2: /^How do I contact old fence leads without spamming them/,
        html: `
<h2>When should a fence company work its old quote list?</h2>
<ul>
<li><strong>Winter:</strong> the whole "next spring" group, plus HOA and permit stalls, because both take weeks to clear. Homeowners who sign now get the early install weeks.</li>
<li><strong>Where the ground freezes:</strong> plan installs around frozen ground and use those weeks for selling and paperwork instead.</li>
<li><strong>A few days after a real windstorm:</strong> repair offers to old quotes in the affected area.</li>
<li><strong>Before every install:</strong> the utility locate. Per <a href="https://811beforeyoudig.com/811-your-call/before-you-dig/" rel="noopener">811</a>, installing a fence means you must contact 811 a few business days before digging, and state laws vary on timing. Build that delay into the start date you promise.</li>
</ul>
<p>Texting old quotes requires consent: the FCC rule (<a href="${TCPA}" rel="noopener">47 CFR 64.1200</a>) requires prior express written consent for autodialed marketing texts and keeps them between 8 a.m. and 9 p.m. local time. Register under <a href="${TENDLC}" rel="noopener">A2P 10DLC</a>, and call or email anyone who never agreed to texts.</p>
`,
      },
      {
        h2: /^What is reviving 5% of old fence quotes worth/,
        html: `
<h2>What should a fence company's CRM pipeline look like?</h2>
<h3>Quote sent</h3>
<p>The short follow-up sequence runs. If nobody signs, the card can't leave this stage without a reason: price, HOA, permit, neighbor, timing.</p>
<h3>HOA or permit pending</h3>
<p>The CRM sends the drawing and spec sheet the day the card arrives, then checks in every 3 weeks until approval. When the customer replies "approved", the card moves to scheduling and a deposit request goes out.</p>
<h3>Neighbor or survey</h3>
<p>One check-in after 30 days offering a re-quote without the shared side.</p>
<h3>Spring pre-book</h3>
<p>Every "next spring" and price-stalled card waits here until the date you set for your area, then gets the material-options message and a call task.</p>
<h3>Repair watch and do not contact</h3>
<p>Repair customers get the windstorm message when you tag an area. Anyone who replies STOP moves to do not contact and every automation stops.</p>
<p>See <a href="/marketing/fence-companies/crm-automation" rel="noopener">CRM automation for fence companies</a> for how we build this, and use the <a href="/tools/estimate-follow-up-texts" rel="noopener">estimate follow-up text generator</a> for more message variations.</p>
`,
      },
      {
        h2: /^How do I stop fence quotes from piling up again/,
        html: `
<h2>What could an old fence list be worth?</h2>
<div class="callout"><p><strong>Worked example (example numbers):</strong> 120 contactable quotes after removing no's and opt-outs. 15 book a new visit in winter, you sell 6 of those, and the average job matches <a href="https://www.fixr.com/costs/fence-installation" rel="noopener">Fixr's national average</a> of $4,500. That's 6 × $4,500 = <strong>$27,000</strong>, plus any repairs from the windstorm list.</p></div>
<p>An HOA-heavy list behaves nothing like a "next spring" list, so run your own count in the <a href="/tools/unsold-estimate-calculator?trade=fence-companies" rel="noopener">unsold fence estimate calculator</a>. To keep up once spring hits, see the <a href="/guides/fence-company-busy-season-playbook" rel="noopener">fence company busy season playbook</a>. For finished customers, use <a href="/guides/win-back-past-customers" rel="noopener">winning back past customers</a>.</p>
`,
      },
      {
        h2: /^Where we fit/,
        html: `
<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for fence companies and other home-service businesses. Call (332) 333-1008 and an owner picks up. We build the HOA, permit and spring pre-book stages in the CRM we manage for you, import your old quotes, write each group's messages and send from a registered number with every reply in one inbox. Jobber connects as an official integration, Housecall Pro on its plan that allows integrations, and JobNimbus, QuickBooks and others through Zapier or Make where the software allows it. See <a href="/services/crm-automation" rel="noopener">CRM automation</a> and <a href="/marketing/fence-companies" rel="noopener">marketing for fence companies</a>.</p>
`,
      },
    ],
    insert: [
      {
        before: /^Where we fit/,
        html: `
<h2>How do I re-quote an old fence job?</h2>
<p>Go back out or ask for a few photos before you send a new number. Fence jobs change more than people expect in a year:</p>
<ul>
<li><strong>The run:</strong> a neighbor may have built their own fence on the shared side, a shed may sit on the old line, or the homeowner may now want the front yard too. Re-measure.</li>
<li><strong>Gates:</strong> a wider driveway gate, a second walk gate or a pool gate all change the price. Pool barriers have local code requirements for gates and latches, so check yours before quoting one.</li>
<li><strong>Tear-out:</strong> if an old fence has to come down and be hauled away, price it as its own line.</li>
<li><strong>Paperwork:</strong> ask whether the HOA approval or the permit has a time limit, and plan a new 811 request before digging, since the old one won't cover a job a year later.</li>
<li><strong>Material:</strong> confirm the material and style are still what they want and still available in the color and height you quoted.</li>
</ul>
<p>Put the changes in the message: "The neighbor's new fence means we only need three sides now, so the price went down." A re-quote that explains itself gets signed. One that just changes the total gets ignored.</p>

<h2>What do I do when the HOA denied the fence?</h2>
<p>Ask the homeowner for the denial letter and the association's written fence guidelines. Denials usually come down to a few things you can design around: height, material, color, style (privacy versus picket or open rail), or where the fence sits relative to the front of the house or the lot line. Then offer a version that fits:</p>
<ul>
<li>A shorter fence along the front with full height in back.</li>
<li>A color or material on the approved list instead of the one they first picked.</li>
<li>A setback from the sidewalk or street if the rules require one.</li>
</ul>
<p>Send it with a new drawing and spec sheet so the resubmission is easy. Homeowners who were denied once often assume the fence is off the table; showing them an approvable design is the most valuable message on this whole list.</p>
`,
      },
    ],
    faq: [
      [
        "What should I say to a homeowner whose HOA denied their fence?",
        "Ask for the denial letter and the HOA's written guidelines, then offer a design that fits them, such as a different height, color or style, with a new drawing and spec sheet for the resubmission.",
      ],
      [
        "How do I follow up on a fence quote waiting on HOA approval?",
        "Ask whether the board approved it and offer a drawing and spec sheet with height, material and color for the application. Then check in every few weeks until it's approved, and send the deposit request the day it is.",
      ],
      [
        "Do I need to call 811 before installing a fence?",
        "Yes. The 811 site says installing a fence means you must contact 811, a few business days before digging, and timing rules vary by state. Build that wait into the start date you give the homeowner.",
      ],
      [
        "When is the best time to contact old fence quotes?",
        "Winter, so you can offer early spring install weeks and give HOA and permit paperwork time to clear. Send repair offers a few days after a real windstorm, not during it.",
      ],
    ],
    dropFaq: [/^Is it worth following up/, /^Is it legal to text/, /^What should I say to a homeowner I quoted/, /^Should I honor/, /^How many old fence/],
    updated: "2026-12-05",
    addMinutes: 0,
  },
};

export const comboUpgrades = {};
