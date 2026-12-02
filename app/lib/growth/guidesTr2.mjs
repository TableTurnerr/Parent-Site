// Answering service cost by trade, family 1 (added 2026-12-01 from Search Console: "answering service cost" 73 and
// "how much does an answering service cost" 24 impressions, 0 clicks). These two pages answer the same question for a
// specific trade, with the trade's own call pattern and job values.
//
// Queries targeted:
// 1. painting-contractor-answering-service-cost: "painting contractor answering service cost", "answering service for
//    painters cost", "how much does an answering service cost" (painting intent). Intent: a painting contractor whose calls
//    are mostly estimate requests wants to know what coverage costs and whether it pays off.
// 2. pressure-washing-answering-service-cost: "pressure washing answering service cost", "answering service for pressure
//    washing business". Intent: an operator who can't hear the phone over the machine wants prices and the break-even math.
//
// Sources read 2026-12-01: pricing pages of PATLive, Specialty Answering Service, MAP Communications, Ruby, Smith.ai,
// Rosie, Goodcall and Jobber; Housecall Pro's 2026 painting price guide (updated November 2026) and its pressure washing
// pricing article (updated October 28, 2026); EPA's Lead Renovation, Repair and Painting (RRP) page; Sherwin-Williams'
// exterior application FAQ (50 F standard latex, 35 F for named low-temperature lines); Portland BES pressure washing
// rules; BLS Occupational Outlook for receptionists (median $18.27/hour, May 2025).
// Not stated because not verified: Rosie's overage rate, Ruby's extra-minute rate, Jobber Receptionist call limits and
// the Jobber Plus plan price, Smith.ai's AI-plan prices. Angi and HomeGuide blocked automated reads, so no figures from them.
// Minute math is ours: each cell is the cheapest listed plan (plus listed overage) that covers the example volume.
// TableTurnerr prices are never typed: {{PRICE:<key>}} and {{DEMO}} tokens are filled from app/lib/pricing.ts.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pricing pages (read 2026-12-01)
const PATLIVE = (t = "PATLive") => A("https://www.patlive.com/pricing/", t);
const SAS = (t = "Specialty Answering Service") => A("https://www.specialtyansweringservice.net/pricing/", t);
const MAP = (t = "MAP Communications") => A("https://www.mapcommunications.com/pricing/", t);
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const ROSIE = (t = "Rosie") => A("https://heyrosie.com/pricing", t);
const GOODCALL = (t = "Goodcall") => A("https://www.goodcall.com/pricing", t);
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);

// Job values and trade facts (read 2026-12-01)
const HCP_PAINT = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const HCP_PW = (t = "Housecall Pro's pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const EPA_RRP = (t = "EPA's lead-safe (RRP) rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);
const SW_TEMP = (t = "Sherwin-Williams") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const PDX_PW = (t = "Portland's pressure washing rules") => A("https://www.portland.gov/bes/preventing-pollution/prevent-pollution/pressure-washing-rules", t);
const BLS_RECEP = (t = "the Bureau of Labor Statistics") => A("https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm", t);

export const guidesTr2 = [
  // ------------------------------------------------------------------ PAINTING
  {
    slug: "painting-contractor-answering-service-cost",
    path: "/guides/painting-contractor-answering-service-cost",
    title: "Painting Contractor Answering Service Cost: 2026 Prices",
    description: "What a painting contractor answering service costs in 2026: live per-minute, per-call and AI prices, winter vs spring math, and missed estimate value.",
    h1: "Painting contractor answering service cost: real prices and the estimate-call math",
    lede: "A painting contractor answering service costs about $160 to $400 a month for a quiet winter month on the live services we checked in December 2026, and roughly $380 to $810 in a busy spring, more on premium services. Self-serve AI tools cost $49 to $299. Whether it's worth it comes down to one number: what a single missed estimate call is worth to you.",
    eyebrow: "Painting answering costs", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Ask our demo line to book an exterior estimate.",
    content: `
<div class="callout"><p><strong>Short version:</strong> painting calls are almost all estimate requests, so you're paying for someone to get the scope and book the walkthrough, not to triage emergencies. On the live services we checked on December 1, 2026, 100 minutes a month (about 25 calls) cost $159 to $395, and a 300-minute spring rush cost $384 to $479 on the per-minute services and $810 on a per-call plan (more on Ruby). Self-serve AI receptionists ran $49 to $299 a month. In our worked example (a $4,000 average job, one in three estimates closed, a 35% margin), each missed call is worth about $233 in gross profit, so catching two a month covers the lower-cost live plans.</p></div>

<p>A painting contractor's phone rings at the worst time: you're on a ladder, spraying trim, or halfway through a walkthrough with a homeowner. Most of those callers aren't in a hurry the way a flooded basement is. But many of them are calling three painters, and the first one who books a time to look at the house usually gets the job. When you price a painting contractor answering service, that's the real cost question: not "how much is an answering service," but "how many repaints am I losing to whoever picks up?"</p>
<p>This page does the math for a painting company. If you've already decided on AI and want to compare tools, our ${A("/guides/best-ai-answering-service-for-painters", "guide to AI answering for painters")} covers that; this one is about the dollars on both sides.</p>

<h2>How much does an answering service cost for a painting contractor?</h2>
<p>There are four ways answering services charge, and painting call patterns favor some over others:</p>
<ul>
<li><strong>Live, per minute.</strong> A person answers, and you pay for minutes on the call. Painting calls run a bit long because of scope questions, so watch the minutes.</li>
<li><strong>Live, per call.</strong> Every call costs the same, long or short. Good for long scope calls, bad for quick ones.</li>
<li><strong>AI receptionist.</strong> Software answers, asks your questions and books or texts you. Cents per minute instead of dollars, but you or someone has to write the script.</li>
<li><strong>Missed-call text-back or voicemail.</strong> The cheapest. Text-back sends the caller a text within seconds. Voicemail is free but most shoppers won't leave one.</li>
</ul>
<p>Prices below were read on each company's own pricing page on December 1, 2026. They change, so check before you sign.</p>
<table>
<thead><tr><th>Service</th><th>How it charges</th><th>Plans listed</th><th>What matters for a painter</th></tr></thead>
<tbody>
<tr><td>${SAS()}</td><td>Live, per minute</td><td>$159 (100 min), $269 (220), $649 (500); extra minutes $1.44 to $1.34</td><td>Billed by the second. Transferring a call to you ("patching") is $0.10 a minute extra.</td></tr>
<tr><td>${MAP()}</td><td>Live, per minute</td><td>$179 (125 min), $339 (250), $649 (500); extra $1.30 or $1.28</td><td>The page warns after-hours or holiday support can add to the bill and custom scripts cost extra, without amounts.</td></tr>
<tr><td>${PATLIVE()}</td><td>Live, per minute</td><td>$189 (100 min), $349 (200), $479 (300), $759 (500); extra $2.09 down to $1.79</td><td>Bills only time live on the call, not note-taking. No night or weekend fees, per the page.</td></tr>
<tr><td>${RUBY()}</td><td>Live, per minute</td><td>$250 (50 min), $395 (100), $720 (200), $1,725 (500)</td><td>The highest per-minute prices in this table. Extra-minute rate not listed.</td></tr>
<tr><td>${SMITH()}</td><td>Live, per call</td><td>$300 (30 calls), $810 (90), $2,100 (300); extra calls $11.50 to $8.50</td><td>A ten-minute scope call costs the same as a one-minute one. Spam isn't charged, per the page.</td></tr>
<tr><td>${ROSIE()}</td><td>AI, minute bundle</td><td>$49 (250 min), $149 (1,000), $299 (2,000)</td><td>Calendar booking and call transfers start on the $149 plan. Overage rate not listed.</td></tr>
<tr><td>TableTurnerr AI (us)</td><td>AI, set up and tuned for you</td><td>{{PRICE:aiShort}}</td><td>Asks your scope questions and books the walkthrough.</td></tr>
</tbody>
</table>

<h2>What are painting calls actually like?</h2>
<p>Before you price minutes, know who's calling:</p>
<ul>
<li><strong>Estimate requests, most of the volume.</strong> Interior or exterior, how many rooms, ceilings and trim or walls only, cabinets, how much peeling or rotted wood. A good call takes three to five minutes.</li>
<li><strong>Questions only a painter gets.</strong> "Are you lead-safe certified?" matters: under ${EPA_RRP()}, anyone paid to do work that disturbs paint in a home built before 1978 needs EPA certification, even a one-person company. Others: "Our HOA has to approve the color first," "We're listing the house in three weeks," "Can you do it while we're away?"</li>
<li><strong>Scheduling the walkthrough.</strong> Couples often want both people at the estimate, which pushes walkthroughs to evenings and Saturdays. These calls go back and forth.</li>
<li><strong>Current customers.</strong> "When's the crew coming?" Short, but they eat minutes.</li>
<li><strong>Property managers and realtors.</strong> Unit turnovers and pre-listing touch-ups. Fewer calls, but repeat work.</li>
<li><strong>Almost no true emergencies.</strong> You rarely need a 2 a.m. escalation rule.</li>
</ul>
<p>Then there's the season. ${SW_TEMP()} gives 50°F as the normal recommendation for latex paint, with some of its exterior lines (Duration, SuperPaint and a few others) rated down to 35°F. So in most of the country, exterior requests pile up in spring, when your crews are busiest, and fade to interior work in winter. One plan size rarely fits all year.</p>

<h2>Painting contractor answering service cost at three call volumes</h2>
<p>Assumptions, so you can swap in your own: the service only takes the calls you miss, and painting calls average about four minutes. Winter is 25 missed calls (100 minutes), a normal spring or fall month is 50 (200 minutes), and the spring rush is 75 (300 minutes). Each cell is the cheapest listed plan that covers it, plus listed overage.</p>
<table>
<thead><tr><th>Option</th><th>Winter (25 calls, 100 min)</th><th>Spring or fall (50 calls, 200 min)</th><th>Spring rush (75 calls, 300 min)</th></tr></thead>
<tbody>
<tr><td>Specialty Answering Service</td><td>$159</td><td>$269</td><td>$384</td></tr>
<tr><td>MAP Communications</td><td>$179</td><td>$277</td><td>$403</td></tr>
<tr><td>PATLive</td><td>$189</td><td>$349</td><td>$479</td></tr>
<tr><td>Ruby</td><td>$395</td><td>$720</td><td>$720 plus 100 extra minutes (rate not listed)</td></tr>
<tr><td>Smith.ai (per call)</td><td>$300</td><td>$530</td><td>$810</td></tr>
<tr><td>Rosie (with booking)</td><td>$149</td><td>$149</td><td>$149</td></tr>
<tr><td>AI answering, set up for you (ours)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt200}}</td><td>{{PRICE:aiAt300}}</td></tr>
</tbody>
</table>
<p>How the in-between cells work: MAP at 200 minutes is its $179 plan plus 75 minutes at $1.30. At 300 minutes it's the $339 plan plus 50 at $1.28. Specialty at 300 is the $269 plan plus 80 minutes at $1.44. Smith.ai at 50 calls is $300 plus 20 calls at $11.50; at 75 calls the $810 plan is cheaper than paying overage. Live figures leave out taxes and any extra fees a service lists without amounts.</p>
<p>The honest read: in winter, a low-cost live plan or a self-serve AI tool is cheapest. In spring, per-minute and per-call plans both climb.</p>

<h2>What does a missed estimate call cost a painter?</h2>
<p>Painting jobs are big enough that the math is lopsided. ${HCP_PAINT()} (aggregated from Angi, HomeAdvisor and Thumbtack data) lists a 10-by-12 bedroom at $400 to $800, a whole-home interior of 1,500 to 2,000 square feet at $3,000 to $8,000, a full exterior repaint at $2,500 to $10,000 or more, and cabinet painting at $3,000 to $10,000. Prices vary a lot by region and by how much prep a house needs, so use your own average.</p>
<p>Here's the chain, with example numbers you should replace:</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Running total</th></tr></thead>
<tbody>
<tr><td>Calls you miss in a spring month</td><td>12</td><td>12 calls</td></tr>
<tr><td>Share who call the next painter instead of waiting for you</td><td>Half</td><td>6 lost estimates</td></tr>
<tr><td>Your close rate on estimates</td><td>1 in 3</td><td>2 lost jobs</td></tr>
<tr><td>Your average job</td><td>$4,000</td><td>$8,000 in revenue</td></tr>
<tr><td>Your gross margin after labor and paint</td><td>35%</td><td>$2,800 in gross profit</td></tr>
</tbody>
</table>
<p>Per missed call, that's about $233 in gross profit (half of them gone, times one in three closing, times $1,400 of profit on a $4,000 job). So a $403 spring plan pays for itself if it saves two estimate calls a month. A $149 AI tool needs to save one. Our ${A("/tools/missed-call-calculator", "missed call calculator")} runs the same chain with your numbers.</p>
<p>Two honest adjustments. Painting is planned work, so more callers are likely to wait for a callback than with a burst pipe or a dead AC; if you reliably call back within an hour, use less than half. But property managers and realtors have deadlines, and their account is worth many jobs, not one.</p>

<h2>Voicemail, text-back, AI, live service or a hire: which fits your shop?</h2>
<table>
<thead><tr><th>Your shop</th><th>What usually fits</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo painter, mostly interior and referrals</td><td>A good voicemail greeting plus missed-call text-back</td><td>Low call volume and loyal referrals. A text within seconds keeps the shopper from dialing the next name.</td></tr>
<tr><td>1 to 3 crews, owner does every estimate</td><td>AI answering or a low-cost live per-minute plan, sized for spring</td><td>You're on job sites all day. Something has to get the scope and book the walkthrough on your calendar.</td></tr>
<tr><td>4+ crews, commercial or property-manager work</td><td>An office person, with AI or a live service for overflow and evenings</td><td>Enough volume to justify a person. The service covers lunch, sick days and the spring flood.</td></tr>
</tbody>
</table>
<p>Hiring is the comparison most owners skip. ${BLS_RECEP()} lists the median receptionist wage at $18.27 an hour (May 2025). A 20-hour-a-week part-timer at that rate is about $1,580 a month before payroll taxes, and still misses calls at 7 p.m. when homeowners are home and calling. A person sells the walkthrough better; a service is cheaper for the hours you'd otherwise send to voicemail.</p>

<h2>What can't an answering service do for a painter?</h2>
<ul>
<li><strong>Price the job.</strong> Painting is priced after a walkthrough. A service can share a minimum charge or a set price for something simple, but only if you give it one.</li>
<li><strong>Book on your calendar unless it's connected.</strong> Many live services take a message. Booking a real walkthrough slot needs calendar access or an integration with your job software.</li>
<li><strong>Answer color or prep questions.</strong> "Will one coat cover this red?" is your call.</li>
<li><strong>Follow up on the quote.</strong> A $6,000 exterior quote usually needs a few nudges. That's a CRM job, not an answering service job.</li>
</ul>

<h2>Questions to ask before you sign</h2>
<ol>
<li><strong>What does April cost?</strong> Ask the overage rate and whether you can move up a plan mid-month.</li>
<li><strong>Can it book walkthroughs into my calendar,</strong> or does it only take messages?</li>
<li><strong>Will it ask my scope questions?</strong> Interior or exterior, rooms, year built, HOA approval, timeline. Ask to see the script.</li>
<li><strong>Am I charged for paint-supplier sales calls and robocalls?</strong> Some services don't charge for spam; others bill every minute.</li>
</ol>
<p>For the general picture across trades, see ${A("/guides/answering-service-cost", "what an answering service costs")}. Once the phone is covered, the next lever is more calls: our ${A("/guides/house-painting-leads", "guide to house painting leads")} and ${A("/guides/painting-contractor-marketing-ideas", "painting contractor marketing ideas")} cover that, and ${A("/guides/how-to-get-more-google-reviews-for-painters", "getting more Google reviews as a painter")} helps the calls you do get turn into booked walkthroughs.</p>

<h2>Where we fit</h2>
<p>We set up and run ${A("/marketing/painting/ai-answering-service", "AI answering for painting contractors")}: it takes several calls at once, picks up when you're already on the phone with another homeowner, asks your scope questions and books the walkthrough or texts you the details. For customers who would rather not talk to an AI, ${A("/marketing/painting/missed-call-text-back", "missed-call text-back")} texts them, holds the conversation and tries to book a time. It costs {{PRICE:ai}}. It runs inside the same CRM we use for quote follow-ups and Google review requests. Call our demo line at {{DEMO}} and ask it for an exterior estimate. More about how we work with painters is on our ${A("/marketing/painting", "painting contractor marketing page")}.</p>
`,
    faq: [
      ["How much does an answering service cost for a painting contractor?", "On the live services we checked in December 2026, about $159 to $395 a month for 100 minutes, and $384 to $810 for a 300-minute spring month on most of them. Self-serve AI receptionists cost $49 to $299 a month. Your bill depends on how many calls you miss and how long your scope questions take."],
      ["Is per-minute or per-call pricing better for painters?", "Per-call pricing suits long estimate calls, but it gets expensive once you pass the included calls, and short calls cost as much as long ones. Per-minute plans are usually cheaper for a painting company's mix. Check your call log for average length first."],
      ["Do painters need a 24/7 answering service?", "Rarely for emergencies. Painting has very few urgent calls. What matters is evenings and weekends, when homeowners are home and calling, and the spring rush, when you're on job sites all day."],
      ["Can an answering service give painting estimates?", "Not real ones. Most painting jobs are priced after a walkthrough. A service can collect the scope, share a minimum charge you set, and book the estimate visit."],
      ["How do I know if an answering service will pay for itself?", "Multiply missed calls by the share who hire someone else, your close rate and your profit per job. In our example (half hire someone else, one in three estimates closes, $1,400 profit on a $4,000 job), each missed call is worth about $233, so catching two a month covers a lower-cost per-minute live plan."],
      ["Should I hire a receptionist instead?", "If you have several crews and steady commercial work, maybe. A part-timer at the median receptionist wage costs about $1,580 a month for 20 hours a week before taxes, and still misses evening calls. Many shops use a person by day and a service for overflow."],
    ],
  },

  // ------------------------------------------------------------------ PRESSURE WASHING
  {
    slug: "pressure-washing-answering-service-cost",
    path: "/guides/pressure-washing-answering-service-cost",
    title: "Pressure Washing Answering Service Cost: 2026 Price Math",
    description: "Pressure washing answering service cost in 2026: live, per-call and AI prices for an off month, spring and a rush, plus what a missed wash call is worth.",
    h1: "Pressure washing answering service cost: what you'd pay and when it's worth it",
    lede: "For a pressure washing company, an answering service runs about $160 to $340 for a slow month of around 100 minutes, and about $380 to $920 in a spring month of 300 minutes on the services we checked in December 2026. AI tools start under $100 a month. Because the jobs are smaller and the calls shorter than most trades, the cheapest options are often the right ones.",
    eyebrow: "Pressure washing answering costs", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Call our demo line and ask for a house wash quote.",
    content: `
<div class="callout"><p><strong>Short version:</strong> pressure washing calls are short (address, surfaces, size, when) and bunch up in spring and after rainy weeks. On the pricing pages we read on December 1, 2026, a slow 100-minute month cost $159 to $335 on live services, a 300-minute spring month $384 to $915, and a 600-minute rush $777 to $1,965. AI tools with fixed monthly prices cost $49 to $299. A booked house wash is worth a few hundred dollars plus the repeat visits, so for many solo operators, fast text-back and a quote form beat a pricey live service.</p></div>

<p>Here's the problem every pressure washer knows: the machine is loud, you're wearing ear protection, your gloves are wet, and the phone in your truck is ringing. You can't answer it, and you won't hear it. The person on the other end found you on Google, wants a price for their house and driveway, and has two more numbers to try. A pressure washing answering service exists to catch that call. The question is whether it costs less than the jobs it catches.</p>
<p>This page is about price and payback. For a feature-by-feature look at AI tools, see our ${A("/guides/best-ai-answering-service-for-pressure-washing", "guide to AI answering for pressure washing")}.</p>

<h2>How much does a pressure washing answering service cost?</h2>
<p>All prices were read on each company's own pricing page on December 1, 2026. Here's how each type charges, and how it lines up with a pressure washing phone:</p>
<ul>
<li><strong>Live, per minute:</strong> ${SAS()} lists $159 for 100 minutes, billed by the second. ${MAP()} lists $179 for 125 minutes. ${PATLIVE()} lists $189 for 100 minutes and says it doesn't charge extra for nights or weekends. Short quote calls suit this model.</li>
<li><strong>Live, per call:</strong> ${SMITH()} lists $300 for 30 calls, $810 for 90 and $2,100 for 300, with extra calls at $11.50 to $8.50. A one-minute "do you do driveways?" call costs as much as a long one, which works against a short-call trade.</li>
<li><strong>AI, flat monthly:</strong> ${GOODCALL()} charges by unique caller, not minutes: $79 for 100 callers, $129 for 500, $299 for 2,000. ${ROSIE()} sells minute bundles: $49 for 250 minutes, or $149 for 1,000 with calendar booking and transfers.</li>
<li><strong>AI inside your job software:</strong> ${JOBBER()} lists its Receptionist as a $99-a-month add-on on its Core, Connect and Grow plans, included in Plus. Worth a look if you already run Jobber; check whether call limits apply.</li>
<li><strong>Missed-call text-back:</strong> often bundled in a CRM rather than sold alone. It texts the caller within seconds of a missed call, and pressure washing customers are often happy to text photos of the house anyway.</li>
</ul>

<h2>Why pressure washing calls are different</h2>
<p>A few things make this trade's phone unlike a painter's or a plumber's:</p>
<ul>
<li><strong>Short calls, simple questions.</strong> What's the address? House, driveway, deck, fence, roof, gutters? One story or two? Vinyl, stucco, brick or wood? Green mildew or oil stains? Most calls are done in two to four minutes.</li>
<li><strong>Price shoppers decide fast.</strong> A $300 house wash isn't a big decision. People often book the first company that answers with a price or a date.</li>
<li><strong>Weather moves the calendar.</strong> A rainy week means rescheduling every job on it, and a burst of "are we still on for Thursday?" calls. Then the first sunny weekend brings a pile of new requests.</li>
<li><strong>Seasonal triggers.</strong> Spring pollen and winter mildew, getting the house ready to sell, holiday guests, and HOA letters about green siding all send people to Google at the same time of year.</li>
<li><strong>Commercial accounts ask other questions.</strong> Storefronts, drive-thrus, dumpster pads and apartment complexes want recurring service, proof of insurance, and sometimes how you handle wash water. Many cities restrict it: ${PDX_PW()}, for example, prohibit wash water from reaching the storm system.</li>
<li><strong>Almost nothing is an emergency.</strong> You don't need on-call escalation rules. You need fast answers and a booked date.</li>
</ul>

<h2>Pressure washing answering service cost in an off month, a spring month and a rain-week rush</h2>
<p>Assumptions to swap for your own: the service takes only calls you miss, and they average three minutes. An off month is 33 calls (about 100 minutes), a spring month 100 calls (300 minutes), and a rush month, with a rainy week of rescheduling plus spring demand, 200 calls (600 minutes). Each cell is the cheapest listed plan that covers it, plus listed overage.</p>
<table>
<thead><tr><th>Option</th><th>Off month (33 calls, 100 min)</th><th>Spring (100 calls, 300 min)</th><th>Rush (200 calls, 600 min)</th></tr></thead>
<tbody>
<tr><td>Specialty Answering Service</td><td>$159</td><td>$384</td><td>$783</td></tr>
<tr><td>MAP Communications</td><td>$179</td><td>$403</td><td>$777</td></tr>
<tr><td>PATLive</td><td>$189</td><td>$479</td><td>$938</td></tr>
<tr><td>Smith.ai (per call)</td><td>$335</td><td>$915</td><td>$1,965</td></tr>
<tr><td>Goodcall (per unique caller)</td><td>$79</td><td>$79</td><td>$129</td></tr>
<tr><td>Rosie (with booking)</td><td>$149</td><td>$149</td><td>$149</td></tr>
<tr><td>Jobber Receptionist</td><td colspan="3">$99 a month on top of your Jobber plan</td></tr>
<tr><td>AI answering, set up for you (ours)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt300}}</td><td>{{PRICE:aiAt600}}</td></tr>
</tbody>
</table>
<p>The math behind the harder cells: Specialty at 300 minutes is its $269 plan plus 80 minutes at $1.44; at 600 it's the $649 plan plus 100 at $1.34. MAP at 600 is $649 plus 100 at $1.28. PATLive at 600 is $759 plus 100 at $1.79. Smith.ai at 33 calls is $300 plus 3 calls at $11.50; at 100 calls it's $810 plus 10 at $10.50; at 200 it's $810 plus 110 at $10.50, still under the $2,100 plan. Goodcall counts each phone number once a month, so a customer who calls three times about a rained-out job counts once. Live figures exclude taxes and fees listed without amounts.</p>
<p>What jumps out: per-call pricing is a poor match for this trade's short calls, and per-minute live plans double between an off month and spring. The flat-priced AI tools barely move, which is why they suit seasonal work, as long as you're willing to set them up and keep the answers current.</p>

<h2>What is a missed pressure washing call worth?</h2>
<p>${HCP_PW()} (updated October 2026) lists these middle-50% ranges from prices pros entered in its price book over the year to September 2026: driveway or concrete $150 to $400 and an exterior house soft wash $250 to $597. Its summary table, which mixes its own data with third-party estimates, puts gutter cleaning at $150 to $299 and roof washing at $450 to $700. Your prices depend on your market, so use your own average ticket.</p>
<p>The first job is only part of it. Pressure washing customers come back: the house gets green again, the driveway gets stained again. Here's an example to redo with your numbers:</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Running total</th></tr></thead>
<tbody>
<tr><td>Calls missed in a spring month</td><td>20</td><td>20 calls</td></tr>
<tr><td>Share who book the next company instead of waiting</td><td>60%</td><td>12 lost callers</td></tr>
<tr><td>Share of callers who'd have booked you</td><td>70%</td><td>About 8 lost jobs</td></tr>
<tr><td>Average ticket (say a house wash plus a driveway)</td><td>$400</td><td>$3,200 in first-visit revenue</td></tr>
<tr><td>Customers who'd rebook yearly</td><td>Half, for 3 more years</td><td>4 × 3 × $400 = $4,800 more</td></tr>
</tbody>
</table>
<p>That's about $8,000 of revenue over four years walking away from one spring month's missed calls, in this example. Per missed call, the first visit alone is worth about $168 in revenue (60% × 70% × $400). On first-visit revenue alone, a $384 spring plan needs to catch about three calls a month to pay for itself: fewer if you count repeat visits, more if you count profit instead of revenue. A $79 AI plan needs to catch one.</p>
<p>Commercial work changes the math again. Say a drive-thru wants a $150 visit every month: that one call is $1,800 a year for as long as you keep the account. Those callers rarely leave voicemails; their manager just tries the next number. Our ${A("/tools/missed-call-calculator", "missed call calculator")} works it through with your numbers.</p>

<h2>Do you need an answering service, or just faster texting?</h2>
<p>Honestly, many pressure washers don't need a live answering service at all. Your customers want a price and a date, and a lot of them are fine doing that by text. Here's how the options line up:</p>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Good at</th><th>Weak at</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Free</td><td>Nothing, for price shoppers</td><td>Most shoppers hang up and call the next listing</td></tr>
<tr><td>Missed-call text-back</td><td>Low; often part of a CRM</td><td>Getting photos and the address while you finish the job</td><td>Landline callers can't get the text; it can't price on its own unless an AI is running the conversation</td></tr>
<tr><td>Quote form or online booking on your site</td><td>Low</td><td>People who'd rather not call at all</td><td>Doesn't catch the person who already dialed</td></tr>
<tr><td>AI receptionist</td><td>$49 to $299 for self-serve tools</td><td>Answering every call, quoting simple jobs from price rules you set, booking</td><td>Setup and upkeep; some customers hang up on AI</td></tr>
<tr><td>Live answering service</td><td>$159 to $938 on per-minute plans in our examples; up to $1,965 per call</td><td>Older customers, commercial managers, unusual requests</td><td>Price swings with the season; most take messages rather than book</td></tr>
</tbody>
</table>
<p>A rough rule by size: a solo operator usually does well with text-back plus an online quote form. Two or three rigs running at once, or a growing commercial route, is where AI answering or a live overflow plan starts to make sense, because there's nobody free to pick up. If you're torn between the two styles, our ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs AI receptionist comparison")} goes deeper.</p>

<h2>What an answering service won't do for a pressure washer</h2>
<ul>
<li><strong>Quote without your price rules.</strong> Give it a price per square foot of concrete, a house-wash range by stories, a minimum charge. Without those, it can only take a message.</li>
<li><strong>Judge the surface.</strong> Whether a roof or old cedar needs a soft wash instead of high pressure is your call after seeing it, not the answering service's.</li>
<li><strong>Look at photos.</strong> A live agent on a phone line can't see the stains. Texting tools can collect photos for you to review.</li>
<li><strong>Reschedule a rained-out week on its own,</strong> unless it's connected to your calendar or job software. Ask before you sign.</li>
</ul>
<p>Whatever you choose, give it five questions to ask every caller: address, which surfaces, size or stories, what's on them (mildew, oil, rust, gum), and when they need it done, plus a request to text photos. That alone turns a message into a quote you can send from the truck.</p>
<p>For the cross-trade picture, see ${A("/guides/answering-service-cost", "what answering services cost in general")}. If your phone is quiet rather than overloaded, start with ${A("/guides/pressure-washing-marketing-ideas", "pressure washing marketing ideas")} and ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "getting more Google reviews for a pressure washing company")}.</p>

<h2>Where we fit</h2>
<p>If you'd rather not set up an AI tool yourself, we set up ${A("/marketing/pressure-washing/ai-answering-service", "AI answering for pressure washing companies")} that picks up while your machine is running, handles several callers at once during a rain-week rush, asks your five questions and books the job or texts you a summary. For customers who'd rather text, ${A("/marketing/pressure-washing/missed-call-text-back", "missed-call text-back")} runs the conversation by text and tries to book. It costs {{PRICE:ai}}. Google review requests after each wash go out from the same CRM. If text-back and a quote form are all you need right now, that's a fine place to start. Call our demo line at {{DEMO}} and ask for a house wash price, or see our ${A("/marketing/pressure-washing", "pressure washing marketing page")}.</p>
`,
    faq: [
      ["How much does an answering service cost for a pressure washing business?", "On the pricing pages we read in December 2026, live services cost about $159 to $335 for a slow 100-minute month and $384 to $915 for a 300-minute spring month. AI tools with flat monthly prices ran $49 to $299."],
      ["Is a live answering service worth it for pressure washing?", "Sometimes. If you run several rigs or a commercial route and miss many calls, yes. A solo operator often does as well with missed-call text-back and an online quote form, because many customers are happy to text photos and get a price."],
      ["Can an answering service quote pressure washing jobs?", "Only from price rules you give it, such as a driveway price per square foot or a house-wash range by stories. Anything that depends on the surface or the stains should come back to you with photos."],
      ["Why is per-call pricing a poor fit for pressure washing?", "Pressure washing calls are short. On a per-call plan, a one-minute question costs as much as a long one, so the bill climbs quickly in spring. Per-minute or flat-priced AI plans usually cost less for this trade."],
      ["What should my answering service ask pressure washing callers?", "The address, which surfaces (house, driveway, deck, roof), the size or number of stories, what's on them, and when they need it done. Ask callers to text photos so you can quote from the truck."],
      ["How do I figure out if it pays for itself?", "Multiply missed calls by the share who book someone else, the share who'd have booked you, and your average ticket, then add repeat visits. In our example (60% book someone else, 70% would have booked you, a $400 ticket), each missed call is worth about $168 in first-visit revenue, so a spring per-minute plan needs to catch about three calls a month."],
    ],
  },
];
