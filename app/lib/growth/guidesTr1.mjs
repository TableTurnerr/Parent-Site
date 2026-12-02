// Answering service cost guides for three outdoor-build trades (added 2026-12-01 from Google Search Console:
// "answering service cost" 73 impressions and "how much does an answering service cost" 24, 0 clicks). Owner ask:
// first principles, customized for each trade.
//
// Queries targeted:
// 1. fence-company-answering-service-cost: fence company answering service cost, answering service for fence company
//    price. Intent: a fence owner pricing phone coverage for the spring estimate rush.
// 2. deck-builder-answering-service-cost: deck builder answering service cost. Intent: a deck builder with few, long,
//    high-value calls deciding whether paying per minute or per call makes sense.
// 3. concrete-contractor-answering-service-cost: concrete contractor answering service cost. Intent: a flatwork
//    contractor whose calls are many and short (small jobs, rain reschedules, GC bid requests) pricing coverage.
//
// Sources read 2026-12-01: pricing pages of PATLive, MAP Communications, Ruby, Smith.ai, Rosie and Jobber (prices in the
// tables are as listed that day); Fixr cost guides for fence installation (updated Jan 31, 2025), deck building
// (updated Jan 11, 2023), deck repair (Jan 31, 2025), concrete driveway paving (Jan 31, 2025) and concrete driveway
// repair (Jan 31, 2025); 811beforeyoudig.com (free service, fences listed as a common project).
// Not used because they couldn't be read or verified: Angi, HomeAdvisor and HomeGuide cost guides (blocked), the
// Remodeling Cost vs Value report (blocked), Goodcall pricing (not re-checked), Ruby overage rates (not listed).
// Per-trade call volumes, minutes per call, miss rates and close rates are labeled assumptions for the owner to replace.
// Plan math: cheapest listed plan (or plan + listed overage) that covers the example volume.
// TableTurnerr facts from OWNER-FACTS.md only; our prices only via {{PRICE:<key>}} tokens, demo line via {{DEMO}}.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pricing pages (read 2026-12-01)
const PATLIVE = (t = "PATLive") => A("https://www.patlive.com/pricing/", t);
const MAP = (t = "MAP Communications") => A("https://www.mapcommunications.com/pricing/", t);
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const ROSIE = (t = "Rosie") => A("https://heyrosie.com/pricing", t);
const JOBBER = (t = "Jobber Receptionist") => A("https://www.getjobber.com/pricing/", t);

// Job-value sources (read 2026-12-01)
const FIXR_FENCE = (t) => A("https://www.fixr.com/costs/fence-installation", t);
const FIXR_DECK = (t) => A("https://www.fixr.com/costs/build-deck", t);
const FIXR_DECK_REPAIR = (t) => A("https://www.fixr.com/costs/deck-repair", t);
const FIXR_DRIVEWAY = (t) => A("https://www.fixr.com/costs/concrete-driveway-paving", t);
const FIXR_DRIVEWAY_REPAIR = (t) => A("https://fixr.com/costs/patch-concrete-driveway", t);
const DIG811 = (t) => A("https://811beforeyoudig.com/", t);

export const guidesTr1 = [
  // ------------------------------------------------------------------ FENCE COMPANIES
  {
    slug: "fence-company-answering-service-cost",
    path: "/guides/fence-company-answering-service-cost",
    title: "Fence Company Answering Service Cost: Real Prices (2026)",
    description: "What a fence company answering service costs in 2026: live, per-call and AI prices at winter, spring and peak-season call volumes, vs a $4,500 fence job.",
    h1: "Fence company answering service cost: what you'd pay in January vs May",
    lede: "A fence company answering service costs anywhere from about $49 a month for a self-serve AI tool to $1,900 or more for a live service in your busiest month. Where you land depends on the billing model and on your season. Below are prices listed on each company's pricing page on December 1, 2026, run through three fence-company months.",
    eyebrow: "Fence answering costs",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to hear AI answering before your spring rush?",
    content: `
<div class="callout"><p><strong>Short version:</strong> at about 3 minutes a call, live answering services cost $179 to $395 for a slow 100-minute winter month and $777 to $1,965 or more for a 600-minute spring peak, based on prices listed on their pricing pages on December 1, 2026. Self-serve AI tools ran $49 to $149 a month at the same volumes. Fixr puts the average fence install at about $4,500, so one estimate call that would have closed usually covers a month of any option. The real question is how many of your callers try the next company on the map.</p></div>

<p>Fence work has a phone pattern most trades don't. It's almost all estimate requests, almost all in a few months, and it's the months when you're least able to answer because you're setting posts. A good answering setup for a fence company is built around that spring wave, not around 2 a.m. emergencies.</p>

<h2>How much does a fence company answering service cost?</h2>
<p>There are five ways to cover the phone. Each bills differently, and the billing model matters more than the sticker price.</p>
<table>
<tr><th>Option</th><th>How it bills</th><th>Example listed price (Dec 1, 2026)</th><th>Good fit for a fence company when</th></tr>
<tr><td>Live call center</td><td>Monthly minute bundle, then a per-minute overage</td><td>${PATLIVE()}: $189 for 100 minutes, $349 for 200, $479 for 300; ${MAP()}: $179 for 125 minutes</td><td>You want a person on every call and your calls are short</td></tr>
<tr><td>Virtual receptionist</td><td>Smaller minute bundles at a higher rate</td><td>${RUBY()}: $395 for 100 minutes, $720 for 200</td><td>Callers are often commercial clients who expect a polished front desk</td></tr>
<tr><td>Per-call service</td><td>Monthly call bundle, then a per-call charge</td><td>${SMITH()}: $300 for 30 calls, then $11.50 a call; $810 for 90 calls</td><td>Calls run long, which fence calls usually don't</td></tr>
<tr><td>Self-serve AI</td><td>Flat plan with a big minute allowance</td><td>${ROSIE()}: $49 (250 minutes, books by texting a link), $149 (1,000 minutes, books on your calendar); ${JOBBER()}: $99 a month added to a Jobber plan (included on Jobber's Plus plan)</td><td>You'll write and test the script yourself</td></tr>
<tr><td>Missed-call text-back</td><td>Monthly fee, texts every missed caller</td><td>Varies by provider; see ${A("/guides/missed-call-text-back-cost", "what text-back costs")}</td><td>Your buyers are happy to text a photo of the old fence and the yard</td></tr>
</table>
<p>Voicemail is free, and for a one-truck shop in January it may be enough. In May it's where estimate requests go to wait while the homeowner calls the next three names.</p>
<p>Fine print that changes the bill: PATLive says it bills only the time an agent is live on the call, with no night, weekend or holiday fees, and offers a 14-day trial. MAP lists 24/7 coverage in every plan, and says custom scripts and workflows cost extra, without giving amounts. Smith.ai says spam calls aren't charged if your forwarded line passes caller ID. Ruby doesn't list its overage rate, so ask before you sign.</p>

<h2>What are fence company calls actually like?</h2>
<p>Look at a week of your own call log and you'll likely see the same handful of calls:</p>
<ul>
<li><strong>New fence quotes.</strong> "How much for vinyl privacy, about 150 feet?" The caller wants a per-foot price. You need material, height, rough footage, number of gates, slope, and whether an HOA has to approve it.</li>
<li><strong>Repairs.</strong> Leaning posts, a sagging gate, a few boards down. Small tickets, but a photo by text tells you if it's worth the drive.</li>
<li><strong>Storm and car damage.</strong> Rare, but urgent to the caller if a dog can get out or a pool is open.</li>
<li><strong>Property line and digging questions.</strong> "Where does my fence have to go?" and "Do I need to call someone before you dig?" ${DIG811("811, the free before-you-dig service")}, lists installing fences as a common project to call about a few business days ahead.</li>
<li><strong>Existing customers.</strong> "When is my install?" These spike when material is late or rain pushes the schedule. They aren't new money, but an unanswered one turns into a bad review.</li>
<li><strong>Work you don't do.</strong> Farm fence, commercial security gates, a 20-foot repair two counties away. Each one still takes a minute to turn down.</li>
</ul>
<p>Two things set fence apart. First, the calls tend to be short: the caller gives a few details and wants a visit. This page assumes about 3 minutes a call; your phone bill shows your real average. Second, the season is lopsided. Calls build in late winter as people plan, peak through spring and early summer, and drop off after that in most of the country. Check your own phone records to see where your peak lands.</p>

<h2>What would it cost at your call volume?</h2>
<p>Example volumes for a one- or two-crew fence company, at about 3 minutes a call. Replace them with your own numbers from your phone bill.</p>
<table>
<tr><th>Option</th><th>Winter: 100 min (about 33 calls)</th><th>Spring: 300 min (100 calls)</th><th>Peak: 600 min (200 calls)</th></tr>
<tr><td>${MAP()}</td><td>$179</td><td>$403</td><td>$777</td></tr>
<tr><td>${PATLIVE()}</td><td>$189</td><td>$479</td><td>$938</td></tr>
<tr><td>${RUBY()}</td><td>$395</td><td>$1,725 (500-minute plan)</td><td>$1,725 plus overage (rate not listed)</td></tr>
<tr><td>${SMITH()}</td><td>$334.50</td><td>$915</td><td>$1,965</td></tr>
<tr><td>${ROSIE()}</td><td>$49 or $149</td><td>$149</td><td>$149</td></tr>
<tr><td>TableTurnerr (us, package total)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt300}}</td><td>{{PRICE:aiAt600}}</td></tr>
</table>
<p>How we got the harder numbers: MAP at 300 minutes is its $339 plan plus 50 minutes at $1.28. At 600 it's the $649 plan plus 100 minutes at $1.28. PATLive at 600 minutes is the $759 plan plus 100 minutes at $1.79, cheaper than its $1,499 plan. Smith.ai at 33 calls is $300 plus 3 calls at $11.50. At 100 calls it's $810 plus 10 calls at $10.50, and at 200 calls it's $810 plus 110 calls at $10.50. Ruby lists no overage rate, so we used the next plan up where 200 minutes isn't enough.</p>
<p>Notice the peak column. A live service that costs less than $200 in January can cost close to $1,000 in May. Month-to-month plans let you move up for the season and back down after, so ask whether yours does.</p>

<h2>What is a missed fence call worth?</h2>
<p>${FIXR_FENCE("Fixr's fence installation guide")} puts the national average at about $4,500, typically $3,000 to $7,000, with the most common project being about 200 feet of 4-foot cedar picket with a gate (updated January 31, 2025). It puts most repairs at $200 to $850. Your own average may be very different, so use it.</p>
<p>The worked example, with every assumption stated:</p>
<ol>
<li>Spring month: 100 calls. Say you miss 15 of them while on installs.</li>
<li>Say half of those 15 were new-fence quotes: about 7.</li>
<li>Say you'd close 1 in 3 estimates you get to run: about 2 fences.</li>
<li>2 fences × $4,500 = about $9,000 of work at stake that month.</li>
</ol>
<p>Some of those people would have called back or left a message, so not all of it is lost. That's why break-even is the better test. Say you keep 30% of a $4,500 job after materials and labor, about $1,350. Divide the monthly cost by that: a $479 live plan needs about one-third of a fence a month to pay for itself. Even the $1,965 peak-month bill needs about 1.5 fences. If you mostly do $400 repairs, the math is tighter, and a cheaper option makes more sense. The ${A("/tools/missed-call-calculator", "missed call calculator")} runs this with your numbers.</p>

<h2>Which option fits which size of fence company?</h2>
<ul>
<li><strong>Owner-operator, one crew.</strong> Start cheap. Missed-call text-back or a $49 to $149 self-serve AI tool covers the spring rush for less than one repair ticket. Many fence buyers are fine texting a photo and their address.</li>
<li><strong>Two to four crews, owner still selling.</strong> This is where a missed estimate call costs the most, because you're the one measuring yards. Pick something that books estimates straight onto your calendar by area, not just takes messages.</li>
<li><strong>Five-plus crews with an office.</strong> Your office answers most calls. You need overflow and after-hours cover on spring Saturdays and evenings, and a live or AI service on top of the office is cheaper than a seasonal hire.</li>
</ul>

<h2>What an answering service can't do for a fence company</h2>
<ul>
<li><strong>Quote the job.</strong> A per-foot number on the phone becomes a fight when the yard has a slope, rock or a long gate run. Give the service a range to share, or have it book the estimate.</li>
<li><strong>Settle HOA or property-line questions.</strong> It should note them and pass them to you, never guess.</li>
<li><strong>Book on your calendar unless it's connected.</strong> Most live services take messages. Rosie books directly only on its $149 plan and up. Jobber Receptionist works inside Jobber. Everything else needs an integration.</li>
<li><strong>Sell.</strong> It gets the visit. You still win the job at the kitchen table, and with a fast written quote.</li>
</ul>
<p>Already leaning toward AI and want a test-call script? ${A("/guides/best-ai-answering-service-for-fence-companies", "Our guide to the best AI answering service for fence companies")} covers how to test one; this page is about the money. For the broader comparison across all trades, see ${A("/guides/answering-service-cost", "answering service costs in general")}. Deck builders get fewer, longer calls, which flips some of this math: see ${A("/guides/deck-builder-answering-service-cost", "deck builder answering service costs")}.</p>

<h2>What to ask before you sign</h2>
<ol>
<li>Can I change plans month to month, so I pay more in spring and less in winter?</li>
<li>How are short calls billed? Rounding a 1-minute "when's my install?" call up to 2 adds up.</li>
<li>Can it ask my estimate questions (material, height, footage, gates, HOA) and text the caller for photos?</li>
<li>Can it book estimates on my calendar, grouped by area?</li>
<li>What do the overage, after-hours and holiday charges come to in my busiest month?</li>
</ol>

<h2>Where we fit</h2>
<p>We set up and run AI answering for fence companies, in your company's name, for {{PRICE:ai}}. It takes several calls at once on a busy spring Saturday and picks up when you're already on another call, asking the estimate questions you choose. Customers who don't want to talk to an AI can get the texting version instead, ${A("/marketing/fence-companies/missed-call-text-back", "missed-call text-back for fence companies")}, which holds the conversation by text and tries to book a time. See the ${A("/marketing/fence-companies/ai-answering-service", "AI answering plan for fence companies")} or the rest of our ${A("/marketing/fence-companies", "fence company marketing")}, or call our demo line at {{DEMO}} to hear how it answers.</p>`,
    faq: [
      ["How much does an answering service cost for a fence company?", "Based on prices listed on vendors' pricing pages on December 1, 2026, live services cost about $179 to $395 for 100 minutes a month and $777 to $1,965 or more for 600 minutes. Self-serve AI tools ran $49 to $149 a month at those volumes."],
      ["Is an answering service worth it for a fence company?", "Usually yes in spring if you miss estimate calls. Fixr puts the average fence install near $4,500, so one extra closed job a month covers most options. If you mostly do small repairs, start with text-back or a cheap AI tool."],
      ["Should an answering service quote my price per foot?", "Only if you give it a range and the wording. Most fence owners have it explain that price depends on material, footage, gates and the yard, then book the estimate, so nobody gets a number that changes on site."],
      ["Do fence companies need a 24/7 answering service?", "Rarely for emergencies. Fence-down calls with a loose pet or an open pool are the main urgent ones. Evening and weekend cover usually matters more, because homeowners often plan a new fence outside work hours. Your call log will show when yours call."],
      ["Is per-minute or per-call pricing cheaper for fence calls?", "Per-minute is usually cheaper when calls are short, and most fence calls are quick estimate requests. On the plans we checked, per-call only catches up at around 5 to 6 minutes a call. Per-call plans make more sense when calls run long, like design conversations."],
      ["Can I pay less in the off-season?", "Many services are month to month, so you can move to a smaller plan in winter. Ask before you sign, and check whether changing plans has a fee. PATLive's page says it has no change fees."],
    ],
  },

  // ------------------------------------------------------------------ DECK BUILDERS
  {
    slug: "deck-builder-answering-service-cost",
    path: "/guides/deck-builder-answering-service-cost",
    title: "Deck Builder Answering Service Cost: Prices and Math (2026)",
    description: "Deck builder answering service cost in 2026: per-minute, per-call and AI prices for long design calls, plus the math on a $14,000 composite deck lead.",
    h1: "Deck builder answering service cost: paying for few calls that are worth a lot",
    lede: "For a deck builder, a live answering service costs about $179 to $395 a month for 25 calls and $403 to $1,725 for 75 calls, or $49 to $149 on a self-serve AI tool, based on pricing pages read December 1, 2026. Deck calls are fewer and longer than most trades, and each one can be a five-figure project, which changes which billing model wins.",
    eyebrow: "Deck answering costs",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to hear AI answering before deck season starts?",
    content: `
<div class="callout"><p><strong>Short version:</strong> at about 4 minutes a call, a live answering service runs about $179 to $395 for 25 calls a month and $403 to $1,725 for 75 calls, based on prices listed on vendors' pricing pages on December 1, 2026. If your deck calls run long, per-call pricing gets closer to per-minute pricing than it does for most trades. Fixr's deck guide puts the average build around $14,000, so a deck builder's question isn't the monthly bill. It's whether a homeowner who's ready to spend that much reaches you or someone else first.</p></div>

<p>A plumber might get 300 short calls a month. A deck builder might get 50, and a fair share of them are people who've been looking at photos for weeks and want to talk it through. That's good news and bad news for an answering service. Good, because the volume is low. Bad, because many of those calls run long, and a script can't design a deck.</p>

<h2>How much does a deck builder answering service cost?</h2>
<p>Four billing models, with prices as listed on each company's pricing page on December 1, 2026:</p>
<ul>
<li><strong>Per minute, live.</strong> ${PATLIVE()} lists $189 for 100 minutes, $349 for 200 and $479 for 300. ${MAP()} lists $179 for 125 minutes, then $1.30 a minute. ${RUBY()} lists $395 for 100 minutes and $720 for 200 (no overage rate listed).</li>
<li><strong>Per call, live.</strong> ${SMITH()} lists $300 for 30 calls, then $11.50 a call, or $810 for 90 calls, then $10.50.</li>
<li><strong>AI, self-serve.</strong> ${ROSIE()} lists $49 for 250 minutes (it books by texting a link) and $149 for 1,000 minutes (books on your calendar, transfers calls). ${JOBBER()} is $99 a month on top of a Jobber plan, or included on Jobber's Plus plan.</li>
<li><strong>Missed-call text-back.</strong> A text goes to every caller you miss, and the conversation continues there. Good for the homeowner who'd rather send photos of the old deck than talk.</li>
</ul>

<h2>Why long deck calls change the math</h2>
<p>Here's the part most answering-service comparisons skip. Per-minute services charge for every minute. Per-call services charge the same for a 1-minute call and a 9-minute one. Run a single call through both:</p>
<table>
<tr><th>Call length</th><th>PATLive overage on the 200-minute plan ($1.99/min)</th><th>Smith.ai extra call on the 90-call plan</th></tr>
<tr><td>2 minutes ("are you still building in October?")</td><td>$3.98</td><td>$10.50</td></tr>
<tr><td>4 minutes (size, material, stairs, address)</td><td>$7.96</td><td>$10.50</td></tr>
<tr><td>6 minutes (a couple walking through their ideas)</td><td>$11.94</td><td>$10.50</td></tr>
</table>
<p>At around 5 to 6 minutes a call, per-call pricing catches up. If your callers love to talk through railings and lighting, check your average call length on your phone bill before you assume per-minute is cheaper. If most of your calls are quick "when do you start?" check-ins, per-minute wins easily.</p>

<h2>What a deck builder's calls sound like</h2>
<ul>
<li><strong>New build inquiries.</strong> Size (or "big enough for a table and a grill"), height off the ground, wood or composite, stairs, railings, and whether an old deck has to come out first. These are the calls worth real money.</li>
<li><strong>Repair and resurfacing.</strong> Soft boards, wobbly railings, stairs pulling away. ${FIXR_DECK_REPAIR("Fixr's deck repair guide")} puts the average around $1,500, typically $500 to $3,000, with resurfacing a 300 sq ft deck the most common job (updated January 31, 2025).</li>
<li><strong>Permit and HOA questions.</strong> "Do I need a permit?" "Will my HOA approve this color?" The answer depends on the town and the HOA, so the service should take the question and leave the answer to you.</li>
<li><strong>Active clients.</strong> Material arrival, inspection dates, weather delays. These calls can outnumber new leads in the middle of a busy season.</li>
<li><strong>Evening and weekend calls.</strong> A deck is often a two-person decision, so some calls come after dinner or on a Saturday, once the couple has talked it over. That's when you're not at a desk. Your call log will show how many of yours come in then.</li>
</ul>
<p>Deck season starts before the weather does. Homeowners plan in late winter and early spring so the deck is ready by summer, and builders often fill their calendar weeks ahead. A call you miss in March can be a project you'd have built in June.</p>

<h2>What would it cost at your call volume?</h2>
<p>Example volumes at about 4 minutes a call. Swap in your own calls and minutes.</p>
<table>
<tr><th>Option</th><th>Winter: 100 min (25 calls)</th><th>Spring: 200 min (50 calls)</th><th>Peak: 300 min (75 calls)</th></tr>
<tr><td>${MAP()}</td><td>$179</td><td>$276.50</td><td>$403</td></tr>
<tr><td>${PATLIVE()}</td><td>$189</td><td>$349</td><td>$479</td></tr>
<tr><td>${RUBY()}</td><td>$395</td><td>$720</td><td>$1,725 (500-minute plan)</td></tr>
<tr><td>${SMITH()}</td><td>$300</td><td>$530</td><td>$810</td></tr>
<tr><td>${ROSIE()}</td><td>$49 or $149</td><td>$49 or $149</td><td>$149</td></tr>
<tr><td>TableTurnerr (us, package total)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt200}}</td><td>{{PRICE:aiAt300}}</td></tr>
</table>
<p>The math: MAP at 200 minutes is $179 plus 75 minutes at $1.30. At 300 it's the $339 plan plus 50 minutes at $1.28. Smith.ai at 50 calls is $300 plus 20 calls at $11.50. At 75 calls, $300 plus 45 extra calls would be $817.50, so the $810 plan for 90 calls is cheaper. Rosie's $49 plan covers 250 minutes; above that we used the $149 plan, because its overage rate isn't on the page. Ruby lists no overage rate, so we used the next plan up.</p>

<h2>What is a missed deck call worth?</h2>
<p>${FIXR_DECK("Fixr's deck building guide")} puts the national average at about $14,000, typically $9,000 to $20,000, with a 320 sq ft composite deck with railings as the most common project. It lists pressure-treated wood at $15 to $25 per sq ft installed and composite at $28 to $40. That page was last updated in January 2023, so check it against what you actually charge.</p>
<p>The worked example, with assumptions you should replace:</p>
<ol>
<li>Spring month: 50 calls. Say you miss 8.</li>
<li>Say half are new-build inquiries: 4.</li>
<li>Say you sign 1 in 4 design consultations: 1 deck.</li>
<li>1 deck × $14,000 = $14,000 of work at stake from one month of missed calls.</li>
</ol>
<p>Now break-even. Say you keep 25% of a $14,000 deck, $3,500. The most expensive spring option in the table, Ruby at $720, is about a fifth of one deck's profit. PATLive's $349 is a tenth. Put plainly: at these assumptions, the profit from one signed deck covers about ten months of PATLive's 200-minute plan. The ${A("/tools/missed-call-calculator", "missed call calculator")} does this with your own close rate.</p>
<p>The flip side: if your calendar is already full until August and you're turning work away, more answered calls don't make you more money. A friendly voicemail that says when you're booking for may be the honest answer.</p>

<h2>Which option fits which deck builder?</h2>
<ul>
<li><strong>Solo builder, booked months out.</strong> Text-back or a $49 self-serve AI tool is enough. You need to capture names and photos for next season, not a call center.</li>
<li><strong>One to three crews, owner does the selling.</strong> You lose the most here, because the person who should take the call is on a ladder. Pick something that books design consultations on your calendar and gathers size, material and photos first, so the visit starts halfway done.</li>
<li><strong>Larger builder with an office or a salesperson.</strong> Cover evenings, Saturdays and overflow, and route active-client calls away from the sales line so leads don't sit behind "is the composite in yet?"</li>
</ul>

<h2>What an answering service can't do for a deck builder</h2>
<ul>
<li><strong>Design or price the deck.</strong> Size, height, footing count and railing style all move the price. A number on the phone sets an expectation you'll have to walk back.</li>
<li><strong>Tell callers whether they need a permit.</strong> That's your local knowledge. It should say you'll go over it at the consultation.</li>
<li><strong>Follow up on the quote.</strong> Most deck jobs are won or lost after the estimate. That's a different system: see ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Set the consultation by itself.</strong> A live service usually takes a message, and booking needs a calendar connection: Rosie from its $149 plan, Jobber Receptionist inside Jobber. For a deck lead that's often fine. A same-evening callback to someone planning a $14,000 project still works if the details were taken well.</li>
</ul>
<p>Our ${A("/guides/best-ai-answering-service-for-deck-builders", "guide to the best AI answering service for deck builders")} is about choosing and testing an AI; this page is the cost side. Fence companies have a similar season with shorter calls and smaller tickets: compare ${A("/guides/fence-company-answering-service-cost", "fence company answering service costs")}.</p>

<h2>What to ask before you sign</h2>
<ol>
<li>What's the average call length on my account going to be billed as, and how are partial minutes rounded?</li>
<li>Can it collect deck size, height, material, stairs and photos, in my words?</li>
<li>Can it tell a new lead from an active client and route them differently?</li>
<li>Does it cover evenings and Saturdays without a surcharge?</li>
<li>On a long design call, will the agent rush the caller to save minutes, or can I set how long it stays on?</li>
</ol>

<h2>Where we fit</h2>
<p>We run AI answering for deck builders in your business name, for {{PRICE:ai}}. It picks up when you're on a job or already on the phone, takes several calls at once, evenings and weekends included, and asks the consultation questions you choose. For homeowners who'd rather not talk to an AI, ${A("/marketing/deck-builders/missed-call-text-back", "missed-call text-back for deck builders")} keeps the conversation going by text and tries to book a time. See the ${A("/marketing/deck-builders/ai-answering-service", "AI answering plan for deck builders")} and our ${A("/marketing/deck-builders", "deck builder marketing")}, or call our demo line at {{DEMO}} to hear how it sounds.</p>`,
    faq: [
      ["How much does an answering service cost for a deck builder?", "Based on pricing pages read December 1, 2026, live services cost about $179 to $395 for 100 minutes (about 25 deck calls) and $403 to $1,725 for 300 minutes. Self-serve AI tools ran $49 to $149 a month at those volumes."],
      ["Is per-call or per-minute pricing better for deck builders?", "It depends on your call length. On the plans we checked, per-minute is cheaper for calls under about 5 minutes and per-call catches up around 5 to 6 minutes. Check your average call length on your phone bill."],
      ["Is an answering service worth it for a deck builder?", "If you miss new-build calls while you're on site, usually yes. Fixr puts the average deck near $14,000, so one extra signed deck a year can cover months of service. If you're booked out and turning work away, it may not pay."],
      ["Can an answering service tell customers if they need a deck permit?", "It shouldn't. Permit rules depend on the town and sometimes the HOA. A good setup notes the question and says you'll go over it at the consultation."],
      ["When do deck builders get the most calls?", "Many get a wave in late winter and spring as homeowners plan for summer, and some calls come in evenings and weekends when a couple decides together. Check your own phone records for your peak."],
      ["Can an answering service book deck consultations on my calendar?", "Some can. Rosie books directly on its $149 plan and up, and Jobber Receptionist works inside Jobber. Most live services take a message unless they're connected to your calendar."],
    ],
  },

  // ------------------------------------------------------------------ CONCRETE CONTRACTORS
  {
    slug: "concrete-contractor-answering-service-cost",
    path: "/guides/concrete-contractor-answering-service-cost",
    title: "Concrete Contractor Answering Service Cost (2026 Prices)",
    description: "Concrete contractor answering service cost in 2026: live, per-call and AI prices for many short calls, rain-day reschedules and GC bids, vs a $5,184 driveway.",
    h1: "Concrete contractor answering service cost: priced for many short calls",
    lede: "A concrete contractor answering service costs about $276 to $810 a month for 80 short calls on a live service, and over $1,000 once a busy shop reaches 400 calls, based on pricing pages read December 1, 2026. Self-serve AI tools ran $49 to $299. When calls are short and many, as they often are in concrete, per-minute pricing beats per-call by a wide margin.",
    eyebrow: "Concrete answering costs",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to hear AI answering before your next pour day?",
    content: `
<div class="callout"><p><strong>Short version:</strong> concrete calls tend to be quick (this page assumes about 2.5 minutes) and there are a lot of them: small-job inquiries, rain-day reschedules, contractors asking for bids. At 200 minutes (about 80 calls) a month, live services listed on their pricing pages on December 1, 2026 cost $276.50 to $810. At 1,000 minutes they cost $1,289 to $2,950. Per-call plans cost the most for short calls. Fixr puts the average concrete driveway around $5,184, so the bigger risk is the driveway call that rings out while you're mid-pour.</p></div>

<p>Concrete has a problem other trades don't. Once the truck shows up, nobody on the crew can stop to answer a phone, sometimes for hours. And the jobs are scheduled around weather, so one rainy forecast can mean a dozen customers calling to ask if tomorrow's still on, all while new leads are trying to get through.</p>

<h2>How much does a concrete contractor answering service cost?</h2>
<p>Prices as listed on each company's pricing page on December 1, 2026:</p>
<table>
<tr><th>Option</th><th>Listed price</th><th>What it means for concrete</th></tr>
<tr><td>${MAP()} (live, per minute)</td><td>$179 for 125 min, $339 for 250, $649 for 500; $1.28 to $1.30 a minute over</td><td>Cheapest live per-minute rate we found for high volume. 24/7 coverage is in every plan; custom scripts and workflows cost extra (amounts not listed).</td></tr>
<tr><td>${PATLIVE()} (live, per minute)</td><td>$349 for 200 min, $759 for 500, $1,499 for 1,000</td><td>Says it bills only live agent time and has no night, weekend or holiday fees.</td></tr>
<tr><td>${RUBY()} (virtual receptionist)</td><td>$720 for 200 min, $1,725 for 500</td><td>Polished, but no overage rate listed. Costly at concrete volumes.</td></tr>
<tr><td>${SMITH()} (live, per call)</td><td>$810 for 90 calls, $2,100 for 300; $8.50 to $11.50 per extra call</td><td>Short reschedule calls cost as much as a full bid request.</td></tr>
<tr><td>${ROSIE()} (AI, self-serve)</td><td>$49 for 250 min, $149 for 1,000, $299 for 2,000</td><td>Direct booking and transfers start at $149. You write the script.</td></tr>
<tr><td>${JOBBER()} (AI add-on)</td><td>$99 a month plus a Jobber plan (included on Jobber's Plus plan)</td><td>Only if you already run on Jobber.</td></tr>
</table>
<p>Missed-call text-back is the other option worth knowing: every caller you miss gets a text within seconds and can reply with the size of the slab and a photo of the cracked driveway. And voicemail is free, though a homeowner who wants a patio before a graduation party tends to keep dialing until someone answers.</p>

<h2>What concrete calls are actually like</h2>
<ul>
<li><strong>Driveways, patios, sidewalks, garage slabs.</strong> The core new work. The caller usually knows rough size and whether old concrete has to come out. Plain broom finish or stamped and colored changes the price a lot.</li>
<li><strong>Small jobs.</strong> A 4-by-4 pad for an AC unit, a single step, a few sidewalk squares. Some contractors want these, many have a minimum. The service needs to know your minimum or it'll book a site visit you lose money on.</li>
<li><strong>Repairs.</strong> Cracks, sunken slabs, spalling. ${FIXR_DRIVEWAY_REPAIR("Fixr's driveway repair guide")} puts the average around $1,250, typically $1,000 to $1,500 (updated January 31, 2025).</li>
<li><strong>Weather reschedules.</strong> Rain, freezing nights or extreme heat move pours. Those calls are from customers who've already paid a deposit, and they deserve a quick, clear answer.</li>
<li><strong>Builders and general contractors.</strong> "Can you bid this foundation or flatwork package?" They often want to send plans by email and need a date. Miss a few and they may stop calling.</li>
<li><strong>Commercial and property managers.</strong> Trip hazards on a walkway, a damaged parking stop, an HOA sidewalk repair. Less glamorous, often steady repeat work.</li>
</ul>
<p>In cold-weather regions, pouring slows or stops for part of the winter, and calls drop with it. In warm regions the phone stays busy longer. Either way, spring is when the backlog of "we've been meaning to redo the driveway" calls lands.</p>

<h2>What would it cost at your call volume?</h2>
<p>Three example shops at about 2.5 minutes a call. Replace the volumes with yours.</p>
<table>
<tr><th>Option</th><th>Small crew: 200 min (80 calls)</th><th>Busy season: 600 min (240 calls)</th><th>Multi-crew: 1,000 min (400 calls)</th></tr>
<tr><td>${MAP()}</td><td>$276.50</td><td>$777</td><td>$1,289</td></tr>
<tr><td>${PATLIVE()}</td><td>$349</td><td>$938</td><td>$1,499</td></tr>
<tr><td>${RUBY()}</td><td>$720</td><td>$1,725 plus overage (rate not listed)</td><td>$1,725 plus overage (rate not listed)</td></tr>
<tr><td>${SMITH()}</td><td>$810</td><td>$2,100</td><td>$2,950</td></tr>
<tr><td>${ROSIE()}</td><td>$49 or $149</td><td>$149</td><td>$149 (at its 1,000-minute cap) or $299</td></tr>
<tr><td>TableTurnerr (us, package total)</td><td>{{PRICE:aiAt200}}</td><td>{{PRICE:aiAt600}}</td><td>{{PRICE:aiAt1000}}</td></tr>
</table>
<p>The math: MAP at 200 minutes is $179 plus 75 minutes at $1.30; at 600 it's $649 plus 100 minutes at $1.28; at 1,000 it's $649 plus 500 minutes at $1.28. PATLive at 600 is $759 plus 100 minutes at $1.79. Smith.ai at 80 calls: $300 plus 50 calls at $11.50 is $875, so the $810 plan wins. At 240 calls, $810 plus 150 calls at $10.50 is $2,385, so the $2,100 plan wins. At 400 calls it's $2,100 plus 100 calls at $8.50.</p>
<p>See how per-call pricing runs away from per-minute as calls get shorter and more frequent? For concrete, that's the most important line in the table.</p>

<h2>What is a missed concrete call worth?</h2>
<p>${FIXR_DRIVEWAY("Fixr's concrete driveway guide")} puts the national average at about $5,184, typically $3,460 to $6,910, with a 24-by-24-foot broom-finish driveway as the most common project and most new driveways at $6 to $20 per sq ft depending on finish (updated January 31, 2025). Your mix of driveways, patios and small pads sets your real number.</p>
<p>Here's a small-crew example. Every number except Fixr's is an assumption to swap for your own:</p>
<ol>
<li>Small crew, 80 calls a month. Say you miss 12 during pours.</li>
<li>Say a third of the 80 are reschedules, suppliers and existing customers, and the missed calls split the same way: 8 of the 12 are new work.</li>
<li>Say you'd close 1 in 3 of those you get to bid: about 2.7 jobs. Call it 2.</li>
<li>2 jobs × $5,184 = about $10,400 of work at stake.</li>
</ol>
<p>Break-even: say you keep 25% of a $5,184 driveway, about $1,300. MAP's $276.50 is about a fifth of one driveway's profit, PATLive's $349 about a quarter, and Smith.ai's $810 more than half. If most of your missed calls are $300 pads below your minimum, the value drops fast, so be honest about your mix. Plug your own numbers into the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Which option fits which concrete contractor?</h2>
<ul>
<li><strong>Owner-operator with a small crew.</strong> Missed-call text-back or a self-serve AI tool, with your minimum job size in the script. You'll catch the driveway leads and politely filter the tiny ones.</li>
<li><strong>Two to four crews.</strong> Volume makes per-minute live service or AI the sensible choice. Make sure it separates three kinds of callers: new homeowners, existing customers asking about the pour date, and contractors asking for bids.</li>
<li><strong>Larger shop with commercial work and an office.</strong> Your office handles the day. Use a service for overflow during morning pours, early starts before the office opens, and storm or rain days when everyone calls at once.</li>
</ul>

<h2>What an answering service can't do for a concrete contractor</h2>
<ul>
<li><strong>Price the job.</strong> Tear-out, base prep, thickness, rebar or mesh, access for the truck and finish all move the number. It can share a per-square-foot range only if you give it one.</li>
<li><strong>Read plans.</strong> A builder's plan set needs you. The service can take the email address, the bid date and the scope, and get it to you the same day.</li>
<li><strong>Decide a weather call.</strong> It can tell customers what you've decided, if you update it. It shouldn't guess whether tomorrow's pour is on.</li>
<li><strong>Work around your pour schedule unless it can see it.</strong> A message-taking service doesn't know which mornings are already taken by a pour. Rosie can book from its $149 plan and Jobber Receptionist works inside Jobber; otherwise, have it collect the details and promise a callback.</li>
</ul>
<p>If you've settled on AI and want to test one, our ${A("/guides/best-ai-answering-service-for-concrete-contractors", "guide to the best AI answering service for concrete contractors")} has the test-call checklist; this page sticks to cost. Text-back pricing on its own is covered in ${A("/guides/missed-call-text-back-cost", "what missed-call text-back costs")}, and the all-trades comparison is in ${A("/guides/answering-service-cost", "answering service costs in general")}. Deck builders have the opposite problem, few long calls: see ${A("/guides/deck-builder-answering-service-cost", "deck builder answering service costs")}.</p>

<h2>What to ask before you sign</h2>
<ol>
<li>How do you bill a 40-second "is tomorrow still on?" call?</li>
<li>Can it state my minimum job size and my service area?</li>
<li>Can it tell a homeowner from a GC and route bid requests to me fast?</li>
<li>Can I update it with a weather message for one day?</li>
<li>What will my busiest month cost, including overage and any after-hours charges?</li>
</ol>

<h2>Where we fit</h2>
<p>We set up and run AI answering for concrete contractors, in your company's name, for {{PRICE:ai}}. It answers while your crew is mid-pour, takes several calls at once when a rain forecast sets the phone off, and picks up when you're already on another call. For callers who won't talk to an AI, ${A("/marketing/concrete-contractors/missed-call-text-back", "missed-call text-back for concrete contractors")} holds the conversation by text and tries to book a time. See the ${A("/marketing/concrete-contractors/ai-answering-service", "AI answering plan for concrete contractors")} and our ${A("/marketing/concrete-contractors", "concrete contractor marketing")}, or call our demo line at {{DEMO}} to hear it take a call.</p>`,
    faq: [
      ["How much does an answering service cost for a concrete contractor?", "Based on pricing pages read December 1, 2026, live services cost about $276.50 to $810 for 200 minutes (about 80 short calls) and $1,289 to $2,950 for 1,000 minutes. Self-serve AI tools ran $49 to $299 a month."],
      ["Is per-call or per-minute pricing better for concrete contractors?", "Per-minute, in most cases. When calls are short and frequent, as many concrete calls are, paying a flat $8.50 to $11.50 per call for a 40-second reschedule adds up fast. Per-call plans suit trades with long calls."],
      ["Can an answering service tell callers my minimum job size?", "Yes, if you give it the wording. That saves you driving out to price a single step or a small pad you wouldn't take."],
      ["How should an answering service handle rain-day reschedules?", "It should give the message you set for that day and take any questions for you. It shouldn't decide whether a pour is on. Ask whether you can update the message yourself each morning."],
      ["Is an answering service worth it for a concrete company?", "If you miss driveway and patio calls during pours, usually yes. Fixr puts the average concrete driveway around $5,184, so one extra job a month covers most options. If most missed calls are tiny jobs, start cheaper."],
      ["Can an answering service handle bid requests from general contractors?", "It can take the scope, the bid date and where to send plans, and get them to you quickly. It can't read plans or price the work."],
    ],
  },
];
