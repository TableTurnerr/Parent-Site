// Website-design combo page upgrades (2026-12-05): /marketing/<trade>/contractor-websites for 8 trades. See ./apply.mjs.
// Each `why` is replaced with a trade-specific page plan (which pages that trade needs and which calls they bring,
// the first phone screen, trade proof, forms and their fields, honest town pages, and how the site ties to the Google
// Business Profile, reviews and the CRM). Structure differs per trade:
//   hvac: page map table (emergency vs replacement vs plan), seasonal first screen, data-plate estimate form.
//   plumbing: "two front doors" (stop-the-damage vs researched jobs), top-to-bottom phone screen, shutoff help, water
//     heater estimate fields, town pages by pipe age, water and sewer/septic.
//   roofing: buyer-journey table (leak/storm to warranty), maker vs workmanship warranties, storm-chaser contrast,
//     inspection form fields, insurance claim page kept within state rules.
//   electricians: symptom triage table (shut off and call vs book), researched-job pages (EV, panel, generator,
//     old wiring, inspection repairs), license and permits, EV quote and inspection-report fields.
//   handyman: jobs menu plus state minor-work limit, landlord/realtor/senior pages, "send your list" form, time blocks.
//   garage door: problem-to-page table, spring safety, fake-listing contrast, brand pages, new-door quote fields.
//   pest control: page per pest and per worry, seasonal pest calendar, plans, WDI inspections, safety page, commercial.
//   landscaping: two businesses on one site, route-based service area, regional season table, two quote forms.
// Each page also gets 2-3 tactics and 3-4 FAQs; the old "how much ... cost with you" FAQ is replaced by a trade-specific one
// that keeps the {{PRICE:website}} token and links the trade's website cost guide.
// TableTurnerr facts only from research/OWNER-FACTS.md and app/lib/pricing.ts (website in Starter with hosting, edits and
// Google Business Profile management; review requests and missed-call text-back in every package; CRM follow-up and AI
// answering in Growth; 4 new service-and-town pages a month in Complete). Trade credentials from ../tradeProof.mjs.
// Sources read 2026-12-05:
//   https://developers.google.com/search/docs/essentials/spam-policies (doorway abuse: "pages targeted at specific
//     regions or cities that funnel users to one page")
//   https://support.google.com/business/answer/6218037 (Business Profile booking and other links)
//   https://www.cslb.ca.gov/Resources/PressReleases/2024/AB2622.FINAL.pdf (CSLB, Dec 30 2024: California handyperson limit
//     under $1,000 from 2025, no workers or permits, ads must say not licensed). Arizona/Florida limits in tradeProof.mjs
//     were not re-checked today, so they are left out.
import { TRADE_PROOF } from "../tradeProof.mjs";

const A = (href, label) => `<a href="${href}">${label}</a>`;
const X = (href, label) => `<a href="${href}" rel="noopener">${label}</a>`;
const DOORWAY = "https://developers.google.com/search/docs/essentials/spam-policies";
const GBP_LINKS = "https://support.google.com/business/answer/6218037";
/** Outside credential link from tradeProof.mjs, by trade key and a name fragment. */
const P = (trade, re, label) => {
  const p = TRADE_PROOF[trade].find((x) => re.test(x.name));
  if (!p) throw new Error(`tradeProof: no ${re} for ${trade}`);
  return X(p.url, label);
};

export const guideUpgrades = {};

export const comboUpgrades = {
  // ------------------------------------------------------------------ HVAC
  "/marketing/hvac/contractor-websites": {
    title: "HVAC Website Design for Repair and Replacement Calls",
    description: "HVAC website design, page by page: repair pages for no-cool calls, replacement pages with financing, tune-up booking and forms that save a truck roll.",
    lede: `An HVAC site gets two visitors: someone in a hot house who needs a number in five seconds, and someone pricing a new system who will read four pages first. Most HVAC sites serve neither. Here's the page plan we build from.`,
    why: `<p>An HVAC website is really two sites sharing one domain. The repair visitor has a dead AC in July or a furnace that won't light in January, came from the map on a phone, and wants to know if you can come today. The replacement visitor is spending more on one system than on most repairs combined, compares two or three companies, and books an in-home estimate with whoever explained things best. The plan below gives each one its own path.</p>
<h3>Which pages does an HVAC website need?</h3>
<p>One page per job homeowners search for, and a clear idea of what each page is supposed to produce.</p>
<table><thead><tr><th>Page</th><th>What people type</th><th>What it brings</th><th>What the page must answer</th></tr></thead><tbody>
<tr><td>AC repair</td><td>"ac not cooling", "ac repair near me"</td><td>Same-day service calls, peaking in heat waves</td><td>Can you come today, is there a diagnostic fee, which brands you fix</td></tr>
<tr><td>Furnace and heat pump repair</td><td>"furnace not turning on", "heat pump blowing cold air"</td><td>Urgent calls, many at night and on weekends</td><td>Your after-hours policy, and what to check first (thermostat, breaker, filter)</td></tr>
<tr><td>AC and heat pump replacement</td><td>"new ac unit cost", "heat pump installation"</td><td>In-home estimates, your biggest tickets</td><td>Brands and efficiency options, financing, how long an install takes</td></tr>
<tr><td>Furnace replacement</td><td>"furnace replacement", "high efficiency furnace"</td><td>Estimates, mostly fall and winter</td><td>Gas, electric or heat pump, and which makes sense in your climate</td></tr>
<tr><td>Ductless mini-splits</td><td>"mini split installer"</td><td>Estimates for additions, garages, older homes without ducts</td><td>Which rooms they suit and how zones work</td></tr>
<tr><td>Maintenance plan</td><td>"ac tune up", "hvac maintenance plan"</td><td>Booked visits and recurring revenue</td><td>Visits per year, what's checked, member perks, how to sign up</td></tr>
</tbody></table>
<p>Add duct work, indoor air quality or boilers only if you do that work and want more of it. A thin page for a service you rarely sell just dilutes the site.</p>
<h3>What should be on the first screen of an HVAC site on a phone?</h3>
<p>Less than most owners think, and it should change with the season. Every page gets a tap-to-call button with the number written out and a line that says plainly whether someone answers after hours. In cooling season the homepage leads with AC repair and same-day service, if you can actually deliver it. In heating season it leads with no-heat calls. In spring and fall it leads with tune-ups. Replacement pages swap the emergency line for two things a system buyer looks for: a financing line, if you offer financing through a lender, and a button to book the in-home estimate.</p>
<h3>Proof that HVAC buyers look for</h3>
<p>Replacement buyers check credentials more than repair callers do, so put them on the replacement pages, not only on the About page:</p>
<ul>
<li>Your state HVAC or mechanical license number where your state issues one, such as ${P("hvac", /State HVAC/, "Texas TDLR's air conditioning license")} or California's C-20. Some states license HVAC locally.</li>
<li>${P("hvac", /NATE/, "NATE-certified technicians")}, worded that way. NATE certifies people, not companies.</li>
<li>Dealer status you hold, linked to the maker's own finder so a buyer can confirm it: ${P("hvac", /Carrier/, "Carrier Factory Authorized Dealer")} or ${P("hvac", /Trane/, "Trane Comfort Specialist")}, for example.</li>
<li>Warranty terms in plain words: what the manufacturer covers on parts, what you cover on labor, and whether the equipment has to be registered for the longer coverage (check each maker's terms).</li>
<li>Install photos that look like your work: the outdoor unit on its pad, the line set, the furnace closet after you cleaned up.</li>
</ul>
<h3>Forms that save a truck roll</h3>
<p>A repair request needs only a name, phone, address, system type (central AC, heat pump, furnace, boiler or mini-split) and what's happening (no cooling, no heat, water leaking, strange noise). Add one checkbox for "someone at home is elderly, an infant or has a medical need" so your dispatcher can prioritize in a heat wave. A replacement request should ask for the system's age or a photo of the outdoor unit's data plate, which carries the model and serial number, plus the home's size, fuel type and which rooms are uncomfortable. That photo alone tells your comfort advisor most of what they used to learn on a first visit.</p>
<h3>Town pages that aren't doorway pages</h3>
<p>Google's spam policies list ${X(DOORWAY, "pages targeted at specific regions or cities that funnel users to one page")} as doorway abuse. A town page earns its place when it carries things only true there: the heat pump swap you did in a 1960s ranch on the east side, the utility in that area and any rebate program you help customers apply for, and reviews from customers who live there. Start with the towns where you already have jobs and photos, and add more as the work comes in.</p>
<h3>How the site, your Google profile and your follow-up connect</h3>
<p>Your Google Business Profile links to the site, and Google also lets you ${X(GBP_LINKS, "add booking links to the profile")}, so the tune-up page with your Jobber or Housecall Pro booking widget can be one tap from the map. Every form lands in your CRM. Replacement estimates are where HVAC money leaks: homeowners go quiet while they think, so our Growth package sends estimate reminders and follow-ups (see ${A("/guides/hvac-estimate-follow-up", "HVAC estimate follow-up")}). Calls you can't take get a text back in every package, or ${A("/marketing/hvac/ai-answering-service", "AI answering")} on Growth. After each job, a Google review request goes out, and the best reviews feed back onto the replacement and town pages.</p>`,
    tactics: [
      ["Financing on replacement pages", "A short financing line and a link to your lender's application on every replacement page, if you offer it, so price doesn't end the visit."],
      ["Data-plate photos on estimate forms", "Replacement forms ask for a photo of the outdoor unit's label, so your advisor knows the system's age and size before the visit."],
      ["Tune-up booking from the map", "Your Google profile's booking link opens the tune-up page with your scheduling widget, filling shoulder-season slots without a phone call."],
    ],
    faq: [
      ["How much does an HVAC website cost?", `Ours is {{PRICE:website}}, month to month. Anywhere you buy, the price mostly follows how many service and town pages you need and whether booking, financing links and seasonal updates are part of it. Our ${A("/guides/hvac-website-cost", "HVAC website cost guide")} compares builders, freelancers and agencies.`],
      ["What pages should an HVAC company website have?", `At minimum: AC repair, heating repair, AC or heat pump replacement, furnace replacement, mini-splits if you install them, and your maintenance plan, plus a page for each main town with real jobs from there. Each page should answer the one question that searcher has, like "can you come today" or "can I finance a new system".`],
      ["Should an HVAC website show financing options?", `Yes, if you offer financing. Put a short line and an application link on replacement pages, where the buyer is looking at a big number. Don't advertise rates or terms you can't confirm with your lender.`],
      ["Do I need a website if my Google Business Profile already gets HVAC calls?", `For repair calls, a strong profile does a lot on its own. For replacements, buyers want to compare brands, financing and warranties before they let someone in, and a profile can't hold that. The website is where the high-ticket jobs get decided.`],
    ],
    dropFaq: [/How much does an HVAC website cost with you/],
  },

  // ------------------------------------------------------------------ PLUMBING
  "/marketing/plumbing/contractor-websites": {
    title: "Plumber Website Design for Emergency and Planned Jobs",
    description: "Plumber website design with two front doors: stop-the-damage pages for leaks and backups, researched pages for water heaters, repipes and sewer lines.",
    lede: `Someone with water on the floor and someone pricing a tankless water heater both land on your plumbing site. They need different pages, different buttons and different forms. Here's how we lay a plumbing site out so both call you.`,
    why: `<p>A plumbing website needs two front doors. The first is for damage that's happening right now: a burst pipe, a sewage backup in the basement, a water heater leaking into the garage. That visitor won't read; they need to call. The second is for jobs people research for days: a tankless conversion, a whole-house repipe, a sewer line replacement. That visitor reads everything and calls whoever explained it best. One "Services" page with a bulleted list serves neither.</p>
<h3>Stop-the-damage pages</h3>
<p>These earn your emergency calls, so each one is short, calm and built around the phone number:</p>
<ul>
<li><strong>Burst pipe and leak repair.</strong> Lead with what to do in the next two minutes: find the main shutoff (usually where the water line enters the house, in a basement, crawlspace, garage or a box at the curb, depending on how homes are built in your area), turn it off, then call.</li>
<li><strong>Drain and sewer backups.</strong> Explain the difference between one slow drain and every drain backing up at once, because the second usually means the main line and a bigger job.</li>
<li><strong>No hot water and leaking water heaters.</strong> Say whether you repair, replace same day, or both, and which tank and tankless types you carry on the truck.</li>
<li><strong>Gas line work</strong>, only if you're licensed for it, and with one line up top: if you smell gas, leave the house first and call the gas utility or 911 from outside.</li>
</ul>
<h3>Researched-job pages</h3>
<p>These bring planned, higher-ticket work, and they need depth: what the job involves, how long it takes, what changes the price, photos of your own installs, and a way to book an estimate.</p>
<ul>
<li>Tank versus tankless water heaters, gas versus electric, and what a conversion involves (venting, gas line size, electrical).</li>
<li>Repiping, written for the pipe materials actually found in your area's older homes, such as galvanized steel or polybutylene.</li>
<li>Sewer camera inspections and sewer line repair or replacement, including trenchless options if you offer them.</li>
<li>Water softeners and filtration, if hard water is a real local complaint and you install them.</li>
</ul>
<h3>What a plumber's site shows on a phone, top to bottom</h3>
<ol>
<li>Your name, a tap-to-call button and the number written out.</li>
<li>One honest line about hours: "We answer 24/7" only if someone really does, otherwise your hours and what happens when a call comes in after them.</li>
<li>A short emergency banner during freezes or storms, pointing to the burst pipe page.</li>
<li>Your service area in words ("Serving Mesa, Gilbert and Chandler"), so nobody calls from outside it.</li>
<li>Your Google rating and one or two recent reviews that mention speed or a fair price.</li>
</ol>
<h3>Trust a homeowner needs before letting a plumber in</h3>
<p>Show your license where your state or city issues one, such as ${P("plumbing", /plumbing license/, "Texas TSBPE")} or California's C-36 (some states license plumbers by city or county). Add proof of insurance, real photos of your team and trucks, and any listing you hold, such as ${P("plumbing", /Rheem/, "Rheem Pro Partner")} or ${P("plumbing", /PHCC/, "PHCC membership")}. If you price by flat rate, say so and explain it: upfront pricing removes the fear of a meter running. Our guide to ${A("/guides/flat-rate-pricing-for-plumbers", "flat-rate pricing for plumbers")} covers how to present it.</p>
<h3>Forms: none for emergencies, a good one for estimates</h3>
<p>An emergency shouldn't sit in a form inbox, so stop-the-damage pages push the call or a text instead. The water heater estimate form is different and worth getting right: tank or tankless, gas or electric, current tank size from the label, where it's installed (garage, attic, closet, basement), and a photo of the label and the venting. With that, you can often quote before you go out. Sewer pages can ask whether the home is on city sewer or septic, since the answer changes who the customer should call.</p>
<h3>Town pages built on what's true there</h3>
<p>Plumbing differs block by block more than most trades: the age of the housing stock and its pipe materials, hard or soft water, city water or wells, sewer or septic, and how deep the freeze line runs. A town page that says those things, with jobs and reviews from that town, is useful. One that swaps the city name into the same paragraph is what Google's spam policies call ${X(DOORWAY, "doorway abuse")}. For more on what strong plumbing sites do, see ${A("/guides/best-plumbing-websites", "the best plumbing websites")}.</p>
<h3>Catching the calls the site brings</h3>
<p>A good plumbing site produces calls at the worst times: 11 p.m. in a freeze, Saturday morning after a holiday dinner. Every package we sell sends a text back to missed calls, and Growth adds ${A("/marketing/plumbing/ai-answering-service", "AI answering for plumbers")} that takes the address and problem and books or forwards the job. Estimate forms land in the CRM with follow-ups for quotes that go quiet, and every finished job gets a Google review request. Before the first hard freeze, read the ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")}.</p>`,
    tactics: [
      ["Shutoff help on emergency pages", "Burst pipe and leak pages open with where the main shutoff usually is in local homes, then the call button."],
      ["A water heater form that can quote", "Tank or tankless, fuel, size from the label, install location and a photo, so you can price the swap before the visit."],
    ],
    faq: [
      ["How much does a plumber website cost?", `With us it's {{PRICE:website}}, and there's no contract. A plumbing site that covers emergency pages, researched-job pages and your main towns is a bigger build than a one-page template, and our ${A("/guides/plumber-website-cost", "plumber website cost guide")} shows what each option usually includes.`],
      ["Should a plumbing website have a form for emergencies?", `No. Emergency pages should push a call or a text, because a burst pipe can't wait for someone to check a form inbox. Save forms for planned work like water heater, repipe and sewer estimates, where photos and details help you quote.`],
      ["What should a plumber's website say about after-hours service?", `Exactly what happens: whether a person answers at night, whether there's an after-hours rate, and how fast someone calls back if not. Saying "24/7" when calls go to voicemail costs trust and reviews.`],
      ["Why put water shutoff instructions on a plumbing website?", `Because it limits the damage before you arrive, and the homeowner remembers who helped. It also matches what people search at the worst moment, like "how to shut off water to my house".`],
    ],
    dropFaq: [/How much does a plumbing website cost with you/],
  },

  // ------------------------------------------------------------------ ROOFING
  "/marketing/roofing/contractor-websites": {
    title: "Roofing Website Design That Books Inspections",
    description: "Roofing website design mapped to how roofs are bought: leak and storm pages, replacement by material, insurance and warranty pages, inspection forms.",
    lede: `A roof replacement takes weeks to decide and costs more than most home repairs combined. Your site has to carry a homeowner from "there's a stain on my ceiling" to a signed contract. Here's the page plan we use for roofers.`,
    why: `<p>Roofing has the longest buying journey of any home-service trade, and the site has to cover every step of it. Most roofing sites only cover the first: a homepage, a gallery and a form. Below is how we map pages to the journey, then the details that make each page work.</p>
<h3>Which page serves each step of a roof sale?</h3>
<table><thead><tr><th>Where the homeowner is</th><th>What they search</th><th>The page that catches them</th></tr></thead><tbody>
<tr><td>Water coming in</td><td>"roof leak repair near me", "emergency roof tarp"</td><td>Leak repair, with tap-to-call and your emergency tarping policy</td></tr>
<tr><td>After hail or wind</td><td>"hail damage roof inspection", "storm damage roofer"</td><td>Storm damage, explaining what an inspection checks</td></tr>
<tr><td>Weighing repair vs replace</td><td>"how long does a roof last", "repair or replace roof"</td><td>Repair vs replacement, with the signs you look for</td></tr>
<tr><td>Pricing a new roof</td><td>"roof replacement cost", "metal roof vs shingles"</td><td>Replacement pages by material, with what drives the price</td></tr>
<tr><td>Dealing with insurance</td><td>"does insurance cover roof replacement"</td><td>Your claim process page</td></tr>
<tr><td>Choosing who to trust</td><td>"best roofers in [town]", "GAF certified roofer"</td><td>Projects by town, reviews and credentials</td></tr>
<tr><td>After the install</td><td>"roof warranty"</td><td>A warranty page that explains what's covered and by whom</td></tr>
</tbody></table>
<h3>Replacement pages by material</h3>
<p>Write one page per roof type you install: architectural asphalt shingles, standing seam or exposed-fastener metal, tile where it's common in your region, and low-slope systems (TPO, modified bitumen) for flat roofs and commercial work. Each should cover lifespan in your climate, what the tear-off involves, how decking problems are handled and priced, how long the job takes, and photos of that roof type on homes near the reader. Price ranges help if you can stand behind them; otherwise list what moves the price (pitch, layers, square footage, material, decking repairs) and offer the inspection.</p>
<h3>The first screen: two moods</h3>
<p>Most days, the first screen on a phone should sell the inspection: a button to book it, tap-to-call, your Google rating and years in business. When a storm hits your area, it changes: a banner for storm inspections and, if you offer it, emergency tarping, pointing to the storm page. Replacement pages add a financing line if you offer financing, because that's where the buyer sees the big number.</p>
<h3>Proof that separates you from storm chasers</h3>
<p>After a big hail storm, out-of-town crews knock doors and run ads for a few weeks, then leave. Homeowners know this, and they look for proof you'll be around when the warranty matters:</p>
<ul>
<li>Your license where your state issues one, such as California's ${P("roofing", /State roofing/, "C-39")}. Not every state licenses roofers statewide.</li>
<li>Manufacturer status you actually hold, linked to the maker's public finder: ${P("roofing", /GAF/, "GAF Certified or Master Elite")}, ${P("roofing", /Owens Corning/, "Owens Corning Preferred or Platinum Preferred")}, or ${P("roofing", /CertainTeed/, "CertainTeed ShingleMaster")}. Never show a badge you don't have.</li>
<li>A warranty page that separates the manufacturer's material warranty from your workmanship warranty, and says which enhanced warranties your certification lets you offer.</li>
<li>Projects organized by town and roof type, so a homeowner can see a roof like theirs on a street near theirs. If your crews shoot every job in CompanyCam, the gallery stays fresh.</li>
<li>Your Google reviews. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days with our review requests (${A("/results/presidential-roofing", "see the case study")}).</li>
</ul>
<h3>An insurance page that stays inside the rules</h3>
<p>Explain the steps in plain words: the inspection, photos, filing the claim, the adjuster's visit and what happens if the scope is short. Keep it factual. Some states limit what a roofer can say or do in a claim, such as negotiating for the homeowner or covering a deductible, so check your state's rules before you publish, and never promise a claim will be approved.</p>
<h3>An inspection form worth filling in</h3>
<p>Ask for the address (so you can pull aerial measurements before you go), the roof's approximate age, whether there's an active leak, whether an insurance claim is open, and up to three photos of the ceiling stain or damaged area. Mark the leak question so those requests get called first.</p>
<h3>Town pages and follow-up</h3>
<p>A town page belongs on the site when you have real roofs to show there. City pages with swapped names are what Google calls ${X(DOORWAY, "doorway abuse")}, and homeowners can tell. After the inspection, the money is in follow-up: replacement estimates sit for weeks, so the CRM in our Growth package sends reminders until the homeowner decides (see ${A("/guides/roofing-estimate-follow-up", "roofing estimate follow-up")}). Before storm season, read our ${A("/guides/roofing-storm-season-playbook", "roofing storm season playbook")}.</p>`,
    tactics: [
      ["A warranty page that names who covers what", "Material warranty from the maker, workmanship warranty from you, and the enhanced coverage your certification allows, in plain words."],
      ["Leak and photo fields on the inspection form", "Roof age, active leak, open claim and photos, so the urgent requests get called first."],
      ["Badges linked to the maker's finder", "GAF, Owens Corning or CertainTeed status shown with a link to your public listing, so buyers can confirm it."],
    ],
    faq: [
      ["What does a roofing website cost?", `Our roofing sites are {{PRICE:website}}. We keep project galleries and storm pages current for you, month to month. If you're comparing quotes, the ${A("/guides/roofing-website-cost", "roofing website cost guide")} explains why galleries, material pages and town pages change the price.`],
      ["Should a roofing website talk about insurance claims?", `Yes, in plain, factual terms: what an inspection documents, how filing works and what the adjuster does. Rules on what roofers may do in a claim vary by state, so check yours, and don't promise approval or offer to cover deductibles.`],
      ["How should a roofer show GAF or Owens Corning certification on their website?", `Show only the status you hold, name it exactly as the maker does, and link to your listing in the maker's public contractor finder. A badge homeowners can verify builds more trust than a row of logos.`],
      ["Do I need a website if most of my roofing jobs come from referrals?", `Yes. Even referred homeowners look you up before they sign, and they want to see projects, reviews and credentials. A thin site can lose a referral you already earned.`],
    ],
    dropFaq: [/How much does a roofing website cost with you/],
  },

  // ------------------------------------------------------------------ ELECTRICIANS
  "/marketing/electricians/contractor-websites": {
    title: "Electrician Website Design for Service and Upgrade Jobs",
    description: "Website design for electricians: a symptom triage page, deep EV charger, panel and generator pages, your license up front and quote forms with photos.",
    lede: `Electrical visitors are either worried (a burning smell, a breaker that won't reset) or researching (an EV charger, a 200 amp panel, a standby generator). A good electrician site calms the first and educates the second. Here's how we build it.`,
    why: `<p>Electricians sell two kinds of work online. Service calls start with a symptom and a worry. Upgrades start with a project and a lot of questions: can my panel handle a charger, what size generator do I need, do I need a permit. The site has to sort the first quickly and answer the second thoroughly, and it has to look like the safe choice the whole way through.</p>
<h3>A troubleshooting page that sorts urgent from routine</h3>
<p>Homeowners search symptoms, not services. One page that sorts them earns calls and trust, as long as it's written with your own safety guidance:</p>
<table><thead><tr><th>What the homeowner sees</th><th>What the page tells them</th></tr></thead><tbody>
<tr><td>Burning smell, smoke, sparking outlet, hot or buzzing panel</td><td>Shut off power at the main breaker if it's safe to reach, call 911 if there's smoke or fire, then call you</td></tr>
<tr><td>Partial power outage in the house</td><td>Check whether neighbors are out and call the utility; if it's only your house, call you</td></tr>
<tr><td>Breaker that trips again and again</td><td>Don't keep resetting it; book a service call</td></tr>
<tr><td>Flickering or dimming lights</td><td>Book a visit; say whether it's one fixture or the whole house</td></tr>
<tr><td>Outlets not working, GFCI won't reset</td><td>Book a visit</td></tr>
</tbody></table>
<p>The top rows sit next to your tap-to-call button and your after-hours policy. The bottom rows link to booking.</p>
<h3>Upgrade pages that answer the real questions</h3>
<p>Each of these jobs gets its own page, built around the question that stops people from calling:</p>
<ul>
<li><strong>EV charger installation:</strong> Level 2 vs a regular outlet, whether the panel has room (and what a load calculation is), garage vs driveway installs, and the permit.</li>
<li><strong>Panel and service upgrades:</strong> why 100 amp homes upgrade to 200, what the utility's part is in disconnecting and reconnecting service (it varies by utility), and how long the power is off.</li>
<li><strong>Standby generators and home batteries:</strong> sizing, transfer switches, gas or propane hookup, and maintenance. If you're a ${P("electricians", /Generac/, "Generac authorized dealer")} or a ${P("electricians", /Tesla/, "Tesla Certified Installer")} for Powerwall, link to your listing.</li>
<li><strong>Rewiring older homes:</strong> knob-and-tube and aluminum branch wiring, what insurers and home inspectors flag, and how you rewire with less wall damage.</li>
<li><strong>Repairs from a home inspection:</strong> buyers and sellers holding an inspection report with electrical items they need fixed before closing.</li>
<li><strong>Lighting:</strong> recessed lights, fixtures and landscape lighting, the planned work that fills slow weeks.</li>
</ul>
<p>Do commercial work too? Give it its own section. Property managers and business owners want scheduling, documentation and after-hours work, not the homeowner's questions.</p>
<h3>License, permits and insurance where people decide</h3>
<p>For electrical work, the license is the proof. Put your license number on every page, in the header or right under the call button, not only in the footer. Examples are ${P("electricians", /State electrical/, "Texas TDLR")} and California's C-10, and a few states license locally. Some states also require your license number in advertising, so check your board's rules. Then say how you handle permits and inspections, because "do I need a permit for this" is one of the most common questions behind panel and EV searches. Add proof of insurance, ${P("electricians", /NECA/, "NECA membership")} if you have it, and photos of clean panel work.</p>
<h3>Quote forms that do the site visit for you</h3>
<p>The EV charger form should ask for the car or charger model, a photo of the panel with the door open, the rough distance from the panel to the parking spot, and garage or outdoor. The panel upgrade form asks for a photo of the panel label and the meter. The inspection-repair form accepts an upload of the inspector's report and asks for the closing date. With those, you can quote many jobs before driving out, and you'll know which ones need a visit.</p>
<h3>Town pages and the follow-up behind them</h3>
<p>Build town pages where you have real jobs: a service upgrade in a neighborhood of 1950s homes, generator installs in an area that loses power in storms. Pages that swap the city name are what Google's spam policies call ${X(DOORWAY, "doorway abuse")}. Behind the site, every form lands in your CRM, missed calls get a text back, and upgrade quotes get follow-ups on our Growth package (read ${A("/guides/electrical-estimate-follow-up", "electrical estimate follow-up")}). Outages bring generator demand in waves; our ${A("/guides/electrician-storm-outage-playbook", "storm outage playbook")} covers what to change on the site when they hit.</p>`,
    tactics: [
      ["A symptom triage page", "Burning smells and sparking outlets next to the call button; flickering lights and tripping breakers next to booking."],
      ["Inspection-report uploads", "Buyers and sellers upload the home inspector's report and closing date, so you can quote the repairs fast."],
      ["Generator and battery pages tied to your dealer status", "Generac or Tesla Powerwall pages link to your listing in the maker's finder, if you hold one."],
    ],
    faq: [
      ["How much does a website for an electrician cost?", `With us it costs {{PRICE:website}}, and you can cancel any month. Elsewhere, the number of upgrade pages (EV, panels, generators) and quote forms drives most of the price; see our ${A("/guides/electrician-website-cost", "electrician website cost guide")}.`],
      ["Should an electrician put their license number on their website?", `Yes, on every page, near the phone number. Homeowners check it, and some states require the license number in advertising, so confirm your state board's rules.`],
      ["What should an EV charger installation page include?", `It should explain Level 2 charging, whether the panel has room (and what a load calculation is), the permit, and how long the install takes. Add a quote form that asks for a panel photo and the distance to the parking spot.`],
      ["Do I need a website if I have a Google Business Profile?", `For quick service calls, your profile may get the call on its own. For panel upgrades, EV chargers and generators, buyers research first, and the profile can't hold that detail. The website is where those bigger jobs get won.`],
    ],
    dropFaq: [/How much does an electrician website cost with you/],
  },

  // ------------------------------------------------------------------ HANDYMAN
  "/marketing/handyman/contractor-websites": {
    title: "Handyman Website Design That Books Full Visits",
    description: "Handyman website design: a jobs menu people can scan, pages for landlords and realtors, a send-your-list form and scope that fits your state's limits.",
    lede: `Most handyman calls start with one small job. The good ones end as a half-day visit with five. A handyman site should show the whole menu, make it easy to send a list, and stay within what your state lets you do.`,
    why: `<p>A handyman business sells variety and convenience, and a site should make both visible. Someone who searched "TV mounting near me" should see that you also patch drywall, rehang doors and replace caulk, and should be able to send the whole list in one go. That turns a one-hour job into a half day, which is where the money is.</p>
<h3>Start with what your state lets you do</h3>
<p>Before the jobs list, settle the scope. Most states cap the size of job you can take without a contractor license, and the details matter. In California, for example, the ${X("https://www.cslb.ca.gov/Resources/PressReleases/2024/AB2622.FINAL.pdf", "state license board says")} (December 2024) that since January 1, 2025 an unlicensed person can take jobs under $1,000 in total, materials included, only with no employees and no permit needed, and any ad must say the person is not licensed. Many states also reserve electrical, plumbing and gas work beyond simple swaps for licensed trades. Your site should describe your work accurately for your state, because a page promising work you can't legally take is a risk, not a lead. Check your own state board, or ask a lawyer if it's unclear. If you hold a contractor license, show it: it lets you take the bigger jobs.</p>
<h3>The jobs menu</h3>
<p>Group what you do so people can scan it in seconds, with a photo for each group:</p>
<ul>
<li><strong>Walls and doors:</strong> drywall patches, doors that stick or won't latch, trim, weatherstripping.</li>
<li><strong>Mounting and assembly:</strong> TVs, shelves, curtain rods, mirrors, furniture and playsets.</li>
<li><strong>Kitchen and bath:</strong> caulking, grout repair, cabinet hardware, toilet and faucet repairs within your state's limits.</li>
<li><strong>Outside:</strong> fence boards, gutter cleaning, deck boards, screens, pressure washing.</li>
<li><strong>Safety:</strong> grab bars, handrails, smoke detector swaps, childproofing.</li>
</ul>
<p>Then build full pages only for the jobs people search by name in your area, such as TV mounting, drywall repair and furniture assembly. Our list of ${A("/guides/handyman-seo-keywords", "handyman SEO keywords")} shows how to pick them.</p>
<h3>Pages for the customers who call again and again</h3>
<p>Three customer groups bring repeat work, and each wants a page of its own:</p>
<ul>
<li><strong>Landlords and property managers:</strong> turnovers between tenants, quick repairs, photos sent when the job is done, and invoices that name the unit.</li>
<li><strong>Realtors, sellers and buyers:</strong> punch lists from the home inspection report before listing or closing, finished on a deadline.</li>
<li><strong>Older homeowners and their families:</strong> grab bars, handrails, better lighting and small jobs that let people stay in their homes. Adult children often book these from out of town, so say you'll send photos.</li>
</ul>
<p>Older houses bring lead paint into the picture. If you sand or scrape paint in homes built before 1978, being an ${P("handyman", /EPA/, "EPA Lead-Safe Certified Firm")} is worth showing on these pages.</p>
<h3>A "send your list" form instead of a contact form</h3>
<p>The most useful form on a handyman site lets people add several tasks, each with a line of description and a photo. Add a few questions that change the quote: who supplies materials, how high the work is (a step stool or a 24-foot ladder), and whether there are pets at home. A homeowner who lists six tasks has told you how long the visit is before you call back.</p>
<h3>Pricing that sets expectations</h3>
<p>Say how you charge: an hourly rate with a minimum, a trip fee, or half-day and full-day blocks. If you sell blocks, give examples of what usually fits in one ("mount two TVs, hang five shelves and patch the old holes"). Clear terms filter out jobs that don't fit and make the visit easier to book online.</p>
<h3>The first screen, written for a one-person shop</h3>
<p>Many handymen run solo and can't answer while they're on a ladder. So the first screen offers two buttons, call and "send your list", plus your service area and Google rating. Missed calls get a text back in every package we sell, which suits customers who would rather text anyway. If your job software has a booking widget, as Jobber and Housecall Pro do, booking time blocks works better than booking single tasks.</p>
<h3>Service area by drive time</h3>
<p>Handyman margins disappear in traffic, so build area pages for the towns and neighborhoods you want to work in, each with real jobs and reviews from there. Skip the rest; Google's spam policies call city pages that just funnel visitors to one page ${X(DOORWAY, "doorway abuse")}. Your Google Business Profile should list the same areas. For profile tactics, see ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handymen")}.</p>`,
    tactics: [
      ["A send-your-list form", "Several tasks per request, each with a photo, plus materials, ladder height and pets, so you can size the visit before calling back."],
      ["Landlord and realtor pages", "Turnover work and inspection punch lists, each with its own page and its own way to send the list."],
      ["Scope that fits your state", "Job descriptions written to your state's minor-work limit and licensing rules, so the site never promises work you can't take."],
    ],
    faq: [
      ["How much should a handyman website cost?", `Ours costs {{PRICE:website}}. There's no contract, and we update the jobs list whenever you add or drop work. A solo handyman can start smaller, and our ${A("/guides/handyman-website-cost", "handyman website cost guide")} lays out the cheaper routes honestly.`],
      ["Can a handyman website list plumbing and electrical work?", `Only what your state allows without a trade license. Many states limit electrical, plumbing and gas work to licensed contractors, and most cap the job size for unlicensed work, so describe small repairs accurately and check your state's rules.`],
      ["Should a handyman website have pages for landlords and realtors?", `Yes, if you want that work. Landlords want fast turnovers and photos when you're done, and realtors want inspection punch lists finished before closing. Each group searches differently and returns often.`],
      ["Do I need a website if I get handyman jobs from Nextdoor and Facebook?", `Those bring jobs, but you don't control them. A site lets you show your full jobs menu, take lists with photos and appear on Google for the jobs you want most.`],
    ],
    dropFaq: [/How much does a handyman website cost with you/],
  },

  // ------------------------------------------------------------------ GARAGE DOOR
  "/marketing/garage-door-repair/contractor-websites": {
    title: "Garage Door Website Design for Repair and New Doors",
    description: "Garage door website design: problem pages that match how homeowners describe a broken door, spring safety, brand pages and a new-door quote form.",
    lede: `A homeowner with a car stuck in the garage wants to know one thing: is this a real local company I can call now? A homeowner choosing a new door wants styles, prices and photos. Your site needs a clear path for each.`,
    why: `<p>A garage door website serves two very different visitors. The repair visitor heard a bang, now has a door that won't open, and probably has a car stuck inside. The replacement visitor is choosing a new door that changes how the front of the house looks, and is comparing styles, insulation and price. On top of that, garage door searches are crowded with lead-generation listings that look like local companies but aren't, so your site also has to prove you're real.</p>
<h3>Repair pages named the way homeowners describe the problem</h3>
<p>People don't search "torsion spring replacement" until someone tells them that's the problem. Name the pages after the symptom and explain the cause inside:</p>
<table><thead><tr><th>What the homeowner says</th><th>Usual cause</th><th>Page to build</th></tr></thead><tbody>
<tr><td>"Loud bang, now the door won't open"</td><td>Broken torsion spring</td><td>Broken spring repair</td></tr>
<tr><td>"Door is crooked" or "cable is hanging"</td><td>Snapped or slipped cable, door off its track</td><td>Cable and off-track repair</td></tr>
<tr><td>"Opener hums but the door doesn't move"</td><td>Spring, gear or opener problem</td><td>Opener repair</td></tr>
<tr><td>"Door goes down, then back up"</td><td>Safety sensors out of line, or limit settings</td><td>Door won't close</td></tr>
<tr><td>"Remote or keypad stopped working"</td><td>Battery, programming or opener logic board</td><td>Remote and keypad help</td></tr>
<tr><td>"Door is noisy" or "dented panel"</td><td>Worn rollers, hinges, or panel damage</td><td>Tune-up and panel replacement</td></tr>
</tbody></table>
<h3>Say plainly that springs are dangerous</h3>
<p>Torsion springs hold enough tension to injure someone, and homeowners watch videos and try to fix them anyway. A short safety note on the spring and cable pages ("don't try to adjust or remove a torsion spring yourself; leave the door down and call") is honest advice that also explains why the call is worth it. It's the kind of answer AI search tools quote when someone asks whether they can replace a spring themselves.</p>
<h3>The first screen for a car-stuck-inside customer</h3>
<p>On a phone, show your company name, the tap-to-call button, your hours and whether you do same-day or after-hours repairs. Only promise those if you deliver them. If you show a service call fee, show it here. Then real proof right below: a photo of your tech and truck, your Google rating, and the towns you cover. In a cold snap, add a banner about doors frozen to the ground and springs that break in the cold. Our ${A("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")} covers what to change.</p>
<h3>How to look different from fake listings</h3>
<p>Homeowners have learned that some "local garage door companies" online are call centers that send whoever is free. Your site beats that with things a lead-gen site can't fake:</p>
<ul>
<li>Your techs' names and faces, ideally the same names that appear in your Google reviews.</li>
<li>Photos of your own trucks and installs, never stock photos.</li>
<li>Your license where your state requires one, such as California's ${P("garage-door-repair", /State contractor/, "C-61/D-28")}. Many states have no garage door license, so show your business license and insurance instead.</li>
<li>Industry credentials you hold: ${P("garage-door-repair", /IDA Find/, "International Door Association membership")}, an ${P("garage-door-repair", /IDEA/, "IDEA Dealer Accreditation")} certificate (there's no public list, so show the certificate), or a ${P("garage-door-repair", /Clopay/, "Clopay dealer listing")}.</li>
<li>Clear pricing terms: what the service call costs and whether you quote before you start.</li>
</ul>
<h3>New door and brand pages</h3>
<p>Replacement buyers shop by look and by brand. Give them pages for door styles (traditional raised panel, carriage house, modern flush or glass), materials (steel, wood, composite, aluminum and glass), insulation, and openers (belt drive for quiet, chain drive, wall-mounted). Add a page for each door and opener brand you install or service, because people search by brand when the old opener dies. Include only brands you actually carry.</p>
<h3>A new-door quote form that saves a visit</h3>
<p>Ask for the door size (single, often 8 or 9 feet wide, or double, often 16 feet), whether it's insulated now, the style they like, whether they want windows, and a photo of the front of the house. With that you can send two or three options with prices before you measure.</p>
<h3>Follow-up that matches same-day work</h3>
<p>Repair calls are won by whoever answers first, so every missed call gets a text back in all our packages, and Growth adds AI answering. New door quotes take longer: the CRM follows up on quotes that go quiet (see ${A("/guides/garage-door-estimate-follow-up", "garage door estimate follow-up")}). After every job, a Google review request goes out, ideally naming the tech who came.</p>`,
    tactics: [
      ["A spring safety note", "Spring and cable pages tell homeowners not to touch a torsion spring, which is honest advice and a reason to call."],
      ["A new-door quote form", "Door size, insulation, style, windows and a photo of the house, so you can send options before measuring."],
      ["Tech names and faces", "The techs shown on the site are the same ones named in your Google reviews, which a lead-gen listing can't copy."],
    ],
    faq: [
      ["How much is a garage door website?", `It's {{PRICE:website}}. No contract. Repair pages, brand pages and a new-door quote form are what separate a working garage door site from a template, and our ${A("/guides/garage-door-website-cost", "garage door website cost guide")} breaks the options down.`],
      ["How can a garage door company stand out from fake listings online?", `Show what a lead-gen site can't: your techs' names and photos, your own trucks and installs, your license or business license and insurance, and reviews that name your techs. Make your pricing terms clear too.`],
      ["Should a garage door website tell homeowners not to fix springs themselves?", `Yes. Torsion springs hold enough tension to injure someone, and a plain safety note builds trust. It also explains why a professional repair is worth the call.`],
      ["Do I need a website if my Google Business Profile gets garage door calls?", `For urgent repairs, the profile does much of the work. New door buyers compare styles, brands and prices before calling, and the website is where that happens. It's also where you prove you're a real local company.`],
    ],
    dropFaq: [/How much does a garage door website cost/],
  },

  // ------------------------------------------------------------------ PEST CONTROL
  "/marketing/pest-control/contractor-websites": {
    title: "Pest Control Website Design That Sells Service Plans",
    description: "Pest control website design: a page per pest, a seasonal homepage, plans explained, safety answers for kids and pets, WDI inspections and online booking.",
    lede: `Someone who just found droppings in the pantry wants three answers: can you handle it, how soon, and is it safe for my kids and pets. A pest control site that answers those, and then explains your plans, turns one-time calls into recurring customers.`,
    why: `<p>Pest control has a business model no other home-service trade quite matches: the first call is usually about one pest, and the real value is the recurring plan that follows. So a pest control website has two jobs. It gets the first call by answering a specific, often panicked question, and then it sells the plan by explaining it clearly. Here's how we plan the pages.</p>
<h3>A page for each pest, built around the homeowner's worry</h3>
<p>People search by what they found, and each pest brings its own worry:</p>
<ul>
<li><strong>Rodents:</strong> "mice in walls", "rat in attic". Worry: disease, chewed wiring, how they got in. Answer with your inspection, exclusion work (sealing entry points) and how many visits it takes.</li>
<li><strong>Termites:</strong> "termite swarm", "termite inspection". Worry: the cost of damage. Explain which termites are common in your area, inspection, treatment options and any warranty or renewal you offer.</li>
<li><strong>Bed bugs:</strong> "bed bug treatment". Worry: embarrassment and spreading them. Explain how you treat, how to prepare and how discreet you are.</li>
<li><strong>Ants, roaches, spiders:</strong> the everyday calls that most often turn into a quarterly plan.</li>
<li><strong>Stinging insects and mosquitoes:</strong> "wasp nest removal", "mosquito control". Worry: a child or pet getting stung, or ruined summer evenings.</li>
<li><strong>Regional pests:</strong> scorpions in the desert Southwest, fire ants in the South, ticks where Lyme disease is common. Only pests you really treat.</li>
</ul>
<h3>A homepage that follows the pest calendar</h3>
<p>Pest pressure shifts through the year, and the top of the homepage should follow it. The exact timing depends on your region, so set it from your own call history:</p>
<table><thead><tr><th>Season</th><th>What people start searching</th><th>What the banner pushes</th></tr></thead><tbody>
<tr><td>Spring</td><td>Termite swarms, ants coming inside</td><td>Termite inspections, ant treatment, plan sign-ups</td></tr>
<tr><td>Summer</td><td>Mosquitoes, wasps, fleas and ticks</td><td>Mosquito service, nest removal</td></tr>
<tr><td>Fall</td><td>Mice and rats moving indoors, stink bugs</td><td>Rodent exclusion before winter</td></tr>
<tr><td>Winter</td><td>Rodents in attics and walls</td><td>Rodent service and plan renewals</td></tr>
</tbody></table>
<h3>Plans explained so people actually choose one</h3>
<p>Most pest sites hide plans behind "call for a quote". A plan page should say how often you come (monthly, every other month, quarterly), what's included (inside, outside, which pests), what's extra (termites, bed bugs, wildlife), and your re-service policy if pests come back between visits. Show starting prices or what changes the price (home size, pests covered, frequency) if you're comfortable. A clear plan page turns a one-time call into a contract.</p>
<h3>A safety page for families with kids and pets</h3>
<p>"Is it safe for my dog" is behind a lot of hesitation. Answer it honestly: you follow the product label, which sets how long people and pets stay off treated areas; you use baits and targeted treatments where they fit; and you tell customers before you treat. Link to your state license there: the ${P("pest-control", /State pest/, "state licenses pest control businesses and applicators")}, usually through the agriculture department. Add ${P("pest-control", /QualityPro/, "QualityPro accreditation")} or ${P("pest-control", /NPMA/, "NPMA membership")} if you hold them.</p>
<h3>Termite inspections for home sales</h3>
<p>Real estate deals often need a wood-destroying insect (WDI) inspection, and realtors look for a company that can turn reports around fast. The required form and rules vary by state and lender. A dedicated page with your turnaround time and a booking form aimed at agents can bring steady referral work.</p>
<h3>Forms and booking</h3>
<p>A good request form asks for the pest (with an "I'm not sure" option and a photo upload), where it was seen, how long it's been going on, home size, whether there are kids or pets, and one-time or ongoing service. If your software has online booking, add it for inspections and first visits; our guide to ${A("/guides/pest-control-online-booking", "pest control online booking")} covers when that helps. Google also lets you ${X(GBP_LINKS, "add booking links to your Business Profile")}, so a customer can book from the map.</p>
<h3>Commercial accounts</h3>
<p>Restaurants, property managers and warehouses buy differently: scheduled service, documentation for inspections and audits, and someone who answers when there's a problem. Give them their own section instead of mixing them into homeowner pages.</p>
<h3>Town pages and follow-up</h3>
<p>Pests differ by area (subterranean or drywood termites, scorpions, fire ants), so town pages can carry real local detail along with jobs and reviews from there. Copies with the city name swapped are what Google calls ${X(DOORWAY, "doorway abuse")}. Behind the site, missed calls get a text back, quotes that go quiet get follow-ups in our Growth package (see ${A("/guides/pest-control-quote-follow-up", "pest control quote follow-up")}), and plan customers get a Google review request after service.</p>`,
    tactics: [
      ["A homepage on the pest calendar", "Termites and ants in spring, mosquitoes and wasps in summer, rodents in fall and winter, timed to your area."],
      ["A WDI inspection page for realtors", "Turnaround time and a booking form for agents who need wood-destroying insect reports before closing."],
    ],
    faq: [
      ["How much does a pest control website cost?", `It runs {{PRICE:website}}, month to month. Pest pages, a plan page and online booking add work for any builder; our ${A("/guides/pest-control-website-cost", "pest control website cost guide")} compares DIY, freelancer and agency prices.`],
      ["Should a pest control website take bookings online?", `Yes, for inspections and first visits, if your software supports it. Urgent problems like stinging insects near a door are better handled by phone. Our pest control online booking guide covers the trade-offs.`],
      ["What should a pest control website say about pet and child safety?", `Say how you follow product labels, how long people and pets should stay off treated areas, and when you use baits or targeted treatments. Then link your state license. Honest specifics work better than "safe for pets" with nothing behind it.`],
      ["Does a pest control website need a termite inspection page for home sales?", `If you do WDI inspections, yes. Realtors and buyers need them on a deadline, and a page with your turnaround time and a booking form can bring steady repeat referrals.`],
    ],
    dropFaq: [/How much does a pest control website cost/],
  },

  // ------------------------------------------------------------------ LANDSCAPING
  "/marketing/landscaping/contractor-websites": {
    title: "Landscaping Website Design for Routes and Projects",
    description: "Landscaping website design for two businesses in one: maintenance pages that fill routes, project pages that sell patios and plantings, and two quote forms.",
    lede: `Most landscaping companies run two businesses: maintenance that fills routes, and design-build projects that bring big tickets. One gallery and a contact form serves neither. Here's how we plan a landscaping site so each side gets its own path.`,
    why: `<p>A landscaping website has to sell two very different things. Maintenance (mowing, cleanups, fertilizing, snow) is sold on convenience and price, and it's only profitable on tight routes. Design-build work (patios, retaining walls, plantings, lighting, irrigation) is sold on looks and trust, takes weeks to decide and brings your biggest tickets. They need different pages, different proof and different forms.</p>
<h3>The maintenance side: built to fill routes</h3>
<p>Maintenance buyers want to know three things fast: do you service my street, what's included, and what does it roughly cost. Give them:</p>
<ul>
<li>A maintenance page that explains weekly and biweekly service, what a visit includes (mow, edge, trim, blow), and what's extra.</li>
<li>Seasonal service pages for the work your climate brings: spring cleanup and mulch, aeration and overseeding, fertilizer and weed control (with the separate applicator license many states require), leaf removal, and snow removal or holiday lighting if you offer them.</li>
<li>A service area built around your routes. List the towns and neighborhoods where you already have crews, and say so plainly. A customer one street off your route is worth more than one 20 minutes away.</li>
</ul>
<h3>The project side: built to show work</h3>
<p>Design-build buyers want to see a project like theirs. Instead of one slideshow, give each good project its own short page: before and after photos, what was built and with what materials, the town, and how long it took. Group them by type (patios and walkways, retaining walls, outdoor kitchens, plantings, lighting) so a homeowner planning a paver patio can find three of yours in one click. Credentials go on these pages:</p>
<ul>
<li>Hardscape maker status you hold, such as a ${P("landscaping", /Belgard/, "Belgard Authorized Contractor")} listing or Unilock authorization, which comes with a ${P("landscaping", /Unilock/, "workmanship guarantee")} on installs.</li>
<li>${P("landscaping", /Landscape Industry Certified/, "Landscape Industry Certified")} staff through NALP, if you have them.</li>
<li>Your state landscape contractor license where required, such as California's ${P("landscaping", /State landscape/, "C-27")}.</li>
</ul>
<h3>What goes on the homepage changes by season and by region</h3>
<p>Landscaping calendars differ a lot by climate: cool-season lawns in the North are overseeded in fall, warm-season lawns in the South are managed differently, and snow only matters where it falls. Set the homepage banner from your own calendar. Here's a common pattern for a northern company:</p>
<table><thead><tr><th>When</th><th>Homepage banner</th><th>Why then</th></tr></thead><tbody>
<tr><td>Late winter</td><td>Book spring cleanup and sign up for weekly service</td><td>Routes fill before the grass grows</td></tr>
<tr><td>Spring</td><td>Patio and planting projects for this season</td><td>Design buyers want it done by summer</td></tr>
<tr><td>Late summer</td><td>Aeration and overseeding</td><td>The best window for cool-season grass</td></tr>
<tr><td>Fall</td><td>Leaf cleanup, and snow contracts</td><td>Snow customers sign before the first storm</td></tr>
<tr><td>Winter</td><td>Next year's projects: book a design consult</td><td>Crews have time to meet and plan</td></tr>
</tbody></table>
<p>Our ${A("/guides/landscaping-spring-rush-playbook", "landscaping spring rush playbook")} covers getting ready for the busiest weeks.</p>
<h3>Two quote forms, not one</h3>
<p>The maintenance form is short: address, service wanted, how often, and whether there's a locked gate or a dog. Many landscapers price lawn care from the address using aerial measurement, so you may need nothing else. The project form asks more: the type of project, rough size, a budget range, the timeline, whether an HOA needs to approve it, and photos of the yard. The budget question saves you from design consults that were never going to close.</p>
<h3>Town pages that match your routes</h3>
<p>Build area pages only for places you want to work, each with real projects and reviews from there. A dozen pages for towns you don't serve, with the name swapped, is what Google's spam policies call ${X(DOORWAY, "doorway abuse")}, and it brings calls from places your crews can't reach profitably.</p>
<h3>Connecting the site to Jobber, Google and follow-up</h3>
<p>Many landscapers already run on Jobber, which is our official integration: maintenance requests can go straight into it, and Jobber's online request form can sit on the maintenance page. Your Google Business Profile should list the same service areas as the site. Project estimates take time, so the CRM in our Growth package follows up on quotes that go quiet (see ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up")}), and Growth also includes seasonal campaigns to past customers. Every finished job gets a Google review request, and project reviews go back onto the project pages.</p>`,
    tactics: [
      ["A route-based service area", "Area pages and the Google profile list only the towns where your crews already run, so new maintenance customers fill existing routes."],
      ["Two quote forms", "A short one for lawn care and a longer one for projects with budget, timeline, HOA approval and yard photos."],
      ["Credentials on project pages", "Belgard, Unilock or NALP credentials you hold, shown on the hardscape pages where buyers decide."],
    ],
    faq: [
      ["What does a landscaping website cost?", `Our landscaping sites cost {{PRICE:website}}. No contract. Project pages with good photos take the most work in any build, and our ${A("/guides/landscaping-website-cost", "landscaping website cost guide")} shows what to expect from each kind of builder.`],
      ["Should lawn care and landscape design have separate websites?", `No, one site with two clear sections works better. Each side gets its own pages, proof and quote form, and both build the same domain's reputation on Google.`],
      ["How should a landscaping website show its service area?", `List only the towns and neighborhoods where your crews already run routes, on the site and on your Google Business Profile. Add area pages as you build density in new places, each with real local jobs.`],
    ],
    dropFaq: [/How much does a landscaping website cost/],
  },
};
