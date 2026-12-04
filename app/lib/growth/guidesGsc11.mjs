// Search Console guides, batch 11 (added 2026-12-03 from fresh Search Console data).
//
// 1. flat-rate-pricing-for-plumbers. Queries (Search Console, Dec 1-3, 2026, impressions @ avg position):
//    flat rate pricing plumbing 6 @ 22.3, flat rate pricing for plumbing 6 @ 24.3, flat rate plumbing pricing 5 @ 15.4,
//    plumber flat rate pricing 3 @ 11.3, flat rate pricing for plumbers 1 @ 19, hvac flat rate pricing 2 @ 26,
//    flat rate for hvac 2 @ 28.5.
//    Intent: a plumber switching from hourly to flat-rate (upfront) pricing who needs to build a price book.
//    Sibling (do not duplicate): /guides/flat-rate-vs-hourly-pricing (guides10.mjs) compares the two models in general.
//    This page is the build: the margin formula (divide by 1 - margin, not multiply by a markup), loaded hourly cost,
//    four worked plumbing tasks with a profit check, price book fields, vendors with dated prices, the risks, and HVAC.
//    What ranks on 2026-12-03 (Simpro, Workiz, ServiceTitan, Housecall Pro, Jobber, BuildOps, FieldEdge, PM mag) is
//    vendor content: steps and templates, few full worked examples, nothing on margin vs markup or the "what's the
//    hourly?" question.
//    Sources read 2026-12-03: profitrhino.com/pricing/smartprice (Starter $39, Plus $49, Pro $59 per tech per month,
//    "success coaching & implementation required", HVAC light commercial add-on $69/month per company);
//    thenewflatrate.com home ("Pricing starts at $243/month per tech") and /contractor-pricing-plans ("Starting at
//    $99/Month", plans Quick Start to Platinum by team size); servicetitan.com/features/pricebook-pro (no public price,
//    "a few hundred common services", regular updates to costs and sold hours).
//
// 2. direct-mail-for-contractors. Queries: plumber direct mail 6 @ 54.7, handyman direct mail services 2 @ 52.5,
//    home remodeling advertising 2 @ 82.
//    Intent: an owner deciding whether postcards or door hangers are worth it and how to run them.
//    What ranks on 2026-12-03: printer and mail-house pages (ServiceTitan templates, PostcardMania case studies, 4over4,
//    Cactus Mailing, Housecall Pro). None runs break-even math with current postage and a named print price, and none
//    compares mail honestly with the Google profile, reviews and LSA.
//    Sources read 2026-12-03: usps.com/business/every-door-direct-mail.htm (EDDM Retail $0.26 per piece for Marketing
//    Mail Flats up to 3.3 oz, BMEU as low as $0.259, Retail minimum 200 and up to 5,000 pieces a day per ZIP Code,
//    BMEU no volume limit, bundles no higher than 6"); 4over4 EDDM pricing guide (updated Sep 15, 2026: $0.260 retail
//    effective Jul 12, 2026, up from $0.247); 55printing.com EDDM postcards (6.5 x 9, 14 pt gloss, both sides:
//    500 $115.83, 1,000 $144.79, 2,500 $247.29, 5,000 $428.57, postage not included); USPS FAQ on flyers and mailboxes.
//    ANA/DMA Response Rate Report is members-only (ana.net, checked 2026-12-03), so no response-rate benchmark is quoted;
//    the math uses labeled example rates.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md.
const DATE = "2026-12-03";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const RHINO = (t = "Profit Rhino's SmartPrice pricing page") => A("https://profitrhino.com/pricing/smartprice/", t);
const NFR = (t = "The New Flat Rate's pricing page") => A("https://thenewflatrate.com/contractor-pricing-plans", t);
const NFR_HOME = (t = "its homepage") => A("https://www.thenewflatrate.com/", t);
const ST_PB = (t = "ServiceTitan's Pricebook Pro page") => A("https://www.servicetitan.com/features/pricebook-pro", t);
const EDDM = (t = "USPS's Every Door Direct Mail page") => A("https://www.usps.com/business/every-door-direct-mail.htm", t);
const O4 = (t = "4over4's EDDM pricing guide") => A("https://www.4over4.com/guide/eddm-pricing-explained", t);
const P55 = (t = "55printing's EDDM postcard page") => A("https://www.55printing.com/eddm-postcards-printing", t);
const USPS_FLYERS = (t = "USPS's own FAQ") => A("https://faq.usps.com/s/article/Restrictions-for-attaching-flyers-posters-etc-to-a-mailbox", t);
const ANA = (t = "ANA's Response Rate Report") => A("https://www.ana.net/miccontent/show/id/er-2022-11-moc-sep22e3-demand-metric", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guidesGsc11 = [
  // ---------------------------------------------------------------- 1. Flat rate pricing for plumbers
  {
    slug: "flat-rate-pricing-for-plumbers",
    path: "/guides/flat-rate-pricing-for-plumbers",
    title: "Flat Rate Pricing for Plumbers: How to Build a Price Book",
    description: "Build a flat rate plumbing price book: the margin formula, your real hourly cost, 4 worked task prices, vendor costs, the hourly question, and HVAC.",
    h1: "Flat rate pricing for plumbers: how to build a price book that actually makes money",
    lede: "A flat rate plumbing price is one number per task, set before you start: (task hours × your fully loaded hourly cost) ÷ (1 − your target margin), plus parts with your markup. Build it for your 20 most common jobs first, using your own job times, and keep an hourly rate for work that doesn't fit. Below is the math worked out for a water heater swap, a drain clearing, a faucet install and a toilet rebuild.",
    eyebrow: "Pricing", readMinutes: 11, article: { date: DATE },
    ctaTitle: "Your prices are set. Now make sure every quote gets an answer.",
    content: `
<div class="callout"><p><strong>Short version:</strong> a flat rate is built from four numbers: how long the task really takes, what one billable hour costs you with everything in, the profit margin you want, and your parts with markup. Price = (hours × loaded hourly cost) ÷ (1 − target margin) + marked-up parts. Divide by (1 − margin); don't just add a markup, or you'll earn less than you think. Start with 20 tasks, run them on real jobs for a month, then fix the ones that come in slow.</p></div>

<p>This guide is for a plumber who has already decided to quote upfront and now has to build the book. If you're still deciding between the two models, read <a href="/guides/flat-rate-vs-hourly-pricing">flat-rate vs hourly pricing</a> first; it covers the pros and cons. Every dollar figure in the worked examples below is an <strong>example input</strong> chosen to show the math, not a recommended price. Use your own numbers.</p>

<h2>The flat rate plumbing pricing formula</h2>
<div class="callout">
<p><strong>Flat rate price = (task hours × loaded hourly cost) ÷ (1 − target margin) + (parts cost × parts multiplier) + pass-through fees</strong></p>
<ul>
<li><strong>Task hours:</strong> the typical time for the whole call, including drive, setup, cleanup and taking payment.</li>
<li><strong>Loaded hourly cost:</strong> what one billable hour costs you once wages, payroll costs, the truck and all overhead are in.</li>
<li><strong>Target margin:</strong> the profit you want left after all of that, as a share of the labor price.</li>
<li><strong>Parts multiplier:</strong> your markup on parts, usually smaller on expensive items.</li>
<li><strong>Pass-through fees:</strong> permits and disposal fees you collect at cost.</li>
</ul>
</div>
<p>Why divide instead of adding a markup? Because markup and margin are not the same number. Add 30% to a $100 cost and you charge $130, but your margin is only $30 of $130, or 23%. Divide $100 by 0.70 and you charge $142.86, and your margin really is 30%.</p>
<table>
<thead><tr><th>Target margin</th><th>Divide labor cost by</th><th>Same as a markup of</th></tr></thead>
<tbody>
<tr><td>20%</td><td>0.80</td><td>25%</td></tr>
<tr><td>30%</td><td>0.70</td><td>42.9%</td></tr>
<tr><td>40%</td><td>0.60</td><td>66.7%</td></tr>
<tr><td>50%</td><td>0.50</td><td>100%</td></tr>
</tbody>
</table>

<h2>How to find your real hourly cost (the number most plumbers get wrong)</h2>
<p>The loaded hourly cost is the base of every price in the book. If it's low, every price is low. Here is the math with example numbers for a one-truck shop:</p>
<ol>
<li><strong>Tech cost per paid hour.</strong> Say the tech earns $35 an hour, and payroll taxes, workers' comp and benefits add 30%. That's $45.50 per paid hour. If you are the tech, put yourself in at a real wage.</li>
<li><strong>Billable hours.</strong> A full-time year is about 2,080 paid hours, but a lot of that is parts runs, shop time, training, callbacks and slow days. Say 1,350 hours a year are on customer jobs.</li>
<li><strong>Tech cost per billable hour.</strong> $45.50 × 2,080 = $94,640 a year, ÷ 1,350 billable hours = <strong>$70.10</strong>.</li>
<li><strong>Overhead per billable hour.</strong> Add up a year of truck payment, fuel, insurance, shop rent, phones, software, marketing, office help and your own admin time. Say it's $87,000 for this truck. ÷ 1,350 = <strong>$64.44</strong>.</li>
<li><strong>Loaded hourly cost.</strong> $70.10 + $64.44 = $134.54. Call it <strong>$135</strong>.</li>
</ol>
<p>Our <a href="/tools/hourly-rate-calculator">hourly rate calculator</a> does this with your numbers, and the guide to your <a href="/guides/charge-out-rate">charge-out rate</a> explains each line in more detail. The step owners skip most is billable hours. Use what your invoices show, not 40 hours a week.</p>

<h2>How long does each plumbing task take? Use invoices, not your best day</h2>
<ul>
<li>Pull 6 to 12 months of invoices and sort them by task.</li>
<li>Use the typical time for your average tech, not the fastest one. A price built on your best day loses money on everyone else's.</li>
<li>Include the drive in for an average call, setup, protecting floors, cleanup, haul-away, explaining the work and taking payment.</li>
<li>If you've never tracked task time, run hourly for a few weeks and log it, or start from a bought price book's times and check them against your jobs.</li>
</ul>

<h2>Plumber flat rate pricing examples: 4 common tasks worked out</h2>
<p>These use the example loaded cost of $135 an hour, a 30% target margin (divide labor by 0.70), and this example parts markup:</p>
<ul>
<li>Parts under $50: cost × 2</li>
<li>Parts from $50 to $300: cost × 1.6</li>
<li>Parts over $300: cost × 1.35</li>
</ul>
<table>
<thead><tr><th>Task (example)</th><th>Hours</th><th>Labor cost at $135</th><th>Labor price (÷ 0.70)</th><th>Parts: cost → price</th><th>Flat rate (rounded)</th><th>Profit check</th></tr></thead>
<tbody>
<tr><td>Water heater swap, 40-gallon gas, like for like, with haul-away and a $75 permit</td><td>3.5</td><td>$472.50</td><td>$675.00</td><td>Tank $750 → $1,012.50; fittings and venting $90 → $144</td><td>$1,910</td><td>$522.50 (27%)</td></tr>
<tr><td>Main drain clearing from an accessible cleanout</td><td>1.5</td><td>$202.50</td><td>$289.29</td><td>$15 → $30</td><td>$320</td><td>$102.50 (32%)</td></tr>
<tr><td>Kitchen faucet install, customer's faucet, new supply lines</td><td>1.25</td><td>$168.75</td><td>$241.07</td><td>$25 → $50</td><td>$295</td><td>$101.25 (34%)</td></tr>
<tr><td>Toilet rebuild: fill valve, flapper, flush valve, gaskets, bolts, supply line</td><td>1.25</td><td>$168.75</td><td>$241.07</td><td>$60 → $96</td><td>$340</td><td>$111.25 (33%)</td></tr>
</tbody>
</table>
<div class="callout">
<p><strong>How the water heater line adds up:</strong> $675.00 labor + $1,012.50 tank + $144.00 fittings + $75.00 permit = $1,906.50, rounded up to $1,910.</p>
<p><strong>The profit check:</strong> price − labor cost − parts cost − permit. For the water heater: $1,910 − $472.50 − $750 − $90 − $75 = $522.50, which is 27% of the price.</p>
</div>
<p>Two things the check shows. First, the water heater lands under the 30% target, because the tank carries a small markup and makes up most of the price. That's normal for big-ticket parts. Either accept a lower margin on equipment jobs, or price the permit pull and inspection visit as labor time. Second, rounding matters: round up to a clean number, not down.</p>
<p>If you supply the faucet, add it as a part. A $180 faucet × 1.6 = $288, so the price becomes $241.07 + $50 + $288 = $579.07, rounded to $580.</p>

<h2>What goes in a flat rate price book</h2>
<p>One line per task, grouped by category (water heaters, drains, toilets, faucets and fixtures, water lines, gas lines). Each line needs:</p>
<ul>
<li>A short task name and code your techs can find in seconds.</li>
<li>What's included, in plain words the homeowner understands.</li>
<li>What isn't included, such as a corroded shutoff valve, code upgrades or drywall repair.</li>
<li>The hours and parts list behind the price, so you can update it later.</li>
<li>The price, plus common add-ons with their own prices (haul-away, permit, after-hours, new shutoff valve).</li>
<li>The warranty on that task.</li>
</ul>
<p>Start with your 20 most common tasks; your invoices will show how many of your calls they cover. Anything not in the book gets a custom quote or your hourly rate until it shows up often enough to earn a line.</p>

<h2>Good, better, best options for plumbing jobs</h2>
<p>Offering three real options lets the homeowner choose between them instead of saying yes or no to one price. The sibling guide covers the idea; here are plumbing versions built from the same formula:</p>
<table>
<thead><tr><th>Job</th><th>Good</th><th>Better</th><th>Best</th></tr></thead>
<tbody>
<tr><td>Slow main drain</td><td>Clear the line</td><td>Clear it and run a camera, with the video sent to the homeowner</td><td>Clear, camera, and a follow-up maintenance visit</td></tr>
<tr><td>Running toilet</td><td>Rebuild the tank parts</td><td>New standard toilet with a new shutoff valve and supply line</td><td>Higher-end toilet, new shutoff, longer labor warranty</td></tr>
<tr><td>Dripping faucet</td><td>Replace the cartridge</td><td>New mid-grade faucet with new supply lines</td><td>New faucet, supply lines and new shutoff valves under the sink</td></tr>
</tbody>
</table>
<p>Price each tier with the formula. In the drain example, the camera adds about half an hour: 0.5 × $135 ÷ 0.70 = $96.43, so "clear plus camera" is $320 + $96.43 = $416.43, or $415 rounded.</p>

<h2>How to present a flat rate price on site and by text</h2>
<ol>
<li><strong>Show the problem first.</strong> A photo of the corroded tank or the camera video makes the price make sense.</li>
<li><strong>Give the options side by side</strong> with what each includes. Then stop talking and let them read.</li>
<li><strong>Get approval in writing before you start.</strong> A simple <a href="/tools/estimate-template">estimate template</a> works if your software doesn't do it.</li>
<li><strong>Take a deposit on bigger jobs</strong> like water heaters and repipes, especially when you order equipment. See <a href="/guides/contractor-deposits">how much deposit contractors can take</a>.</li>
<li><strong>Make paying easy</strong> the moment the job is done, with a card on site or a link. Our guide to <a href="/guides/text-to-pay-for-contractors">text-to-pay for contractors</a> covers the options.</li>
</ol>
<p>When the homeowner isn't home or wants to think, text the options. Keep it short:</p>
<blockquote><p>"Hi Dana, it's Mike from Example Plumbing. Two options for your kitchen drain: 1) Clear the line, $320. 2) Clear it and camera the line, with the video sent to you, $415. Both include a 30-day warranty. Reply 1 or 2 and we'll get you on the schedule."</p></blockquote>
<p>If there's no reply, follow up the next day and again a few days later. Our <a href="/tools/estimate-follow-up-texts?trade=plumbing">plumbing estimate follow-up texts</a> are ready to copy, and <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a> covers timing. If you run on TableTurnerr, those follow-ups go out by themselves from the CRM, so a quote doesn't sit forgotten.</p>

<h2>Flat rate price book vendors: Profit Rhino, The New Flat Rate, ServiceTitan or your own</h2>
<p>You don't have to build every line from scratch. Prices below were read on vendor pages on ${DATE}; they change, so check before you buy.</p>
<table>
<thead><tr><th>Option</th><th>Price we found</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>Profit Rhino SmartPrice</td><td>$39, $49 or $59 per tech per month (Starter, Plus, Pro), per ${RHINO()}. The page says success coaching and implementation are required but shows no setup price.</td><td>A pre-built flat rate book with quarterly parts updates and a mobile tool for presenting options, per its page. HVAC light commercial add-on: $69 a month per company.</td></tr>
<tr><td>The New Flat Rate</td><td>${NFR()} says "Starting at $99/Month"; ${NFR_HOME()} says pricing starts at $243 a month per tech. Ask for a quote.</td><td>Menu pricing for plumbing, HVAC, electrical and chimney. Plans run from Quick Start (1 to 2 techs) to Platinum (15+). Says it works with 250+ field service platforms, including ServiceTitan and Housecall Pro.</td></tr>
<tr><td>ServiceTitan Pricebook Pro</td><td>No public price. Demo only, per ${ST_PB()}.</td><td>For ServiceTitan users. Adds "a few hundred common services" and regular updates to costs, images, descriptions and sold hours.</td></tr>
<tr><td>Spreadsheet plus your field software</td><td>Free, or already in what you pay for</td><td>Jobber, Housecall Pro and ServiceTitan all keep a list of services with prices. You do the math yourself with the formula above.</td></tr>
</tbody>
</table>
<p>A bought book saves weeks, but its times and prices were built for someone else's costs. Before you use it, put your own loaded hourly cost in and check its task times against your invoices.</p>

<h2>The risks of flat rate pricing, and how to handle them</h2>
<ul>
<li><strong>Underpriced tasks.</strong> Every flat rate is a bet on time. Log actual hours on every job, and once a month reprice any task that runs more than about 25% over its book time.</li>
<li><strong>Callbacks.</strong> On hourly work the customer pays for the second visit. On flat rate, you do. Put a warranty reserve in your overhead, and track callbacks by task so one bad line doesn't hide.</li>
<li><strong>"What's your hourly rate?"</strong> Have a straight answer: "We price by the job, so you know the full cost before we start and it doesn't go up if the job takes longer. This includes parts, labor, cleanup and our warranty." If they still want T&amp;M, quote your hourly rate honestly. Don't hide it.</li>
<li><strong>Surprises inside the wall.</strong> Write exclusions on every line, and agree on the extra price before doing extra work.</li>
<li><strong>Old parts prices.</strong> Review the book at least twice a year, and sooner when supplier invoices jump.</li>
<li><strong>Tech pay.</strong> If techs are on commission or hourly, decide how flat rate jobs count before you switch, not after the first argument.</li>
</ul>

<h2>HVAC flat rate pricing: what changes</h2>
<p>The formula is the same for HVAC flat rate pricing. A few things differ:</p>
<ul>
<li><strong>Diagnose, then price.</strong> Most HVAC shops charge a set diagnostic fee, then give a flat price for the repair once they find the problem.</li>
<li><strong>Repairs price well flat.</strong> Capacitors, contactors, igniters, flame sensors and blower motors are repeatable. Example: a capacitor at 0.75 hours is 0.75 × $135 ÷ 0.70 = $144.64, plus a $25 part × 2 = $50, so $194.64, or $195 rounded.</li>
<li><strong>Refrigerant goes per pound,</strong> as its own line, because the amount varies and the price moves.</li>
<li><strong>Replacements are quoted per job</strong> with good, better and best equipment, not from a fixed book line.</li>
<li><strong>Peak-season and after-hours work</strong> gets a separate add-on, so the base book stays the same all year.</li>
</ul>
<p>Profit Rhino, The New Flat Rate and ServiceTitan all cover HVAC as well as plumbing. For HVAC quotes that go quiet, use the <a href="/tools/estimate-follow-up-texts?trade=hvac">HVAC follow-up texts</a>.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't build price books; that's your call or a vendor's. We handle what happens around the price: every call answered or texted back, quotes followed up, and a Google review request after every finished job. We sell {{PRICE:plans}}. To start on your own, copy our <a href="/tools/estimate-follow-up-texts?trade=plumbing">free plumbing follow-up texts</a>, or call us.</p>
`,
    faq: [
      ["How do you calculate flat rate pricing for plumbing?", "Multiply the typical hours for the task by your fully loaded cost per billable hour, divide by (1 minus your target margin), then add your parts with markup and any permit at cost. Example: 1.5 hours × $135 = $202.50, divided by 0.70 = $289.29, plus $30 in parts = about $320."],
      ["What margin should I use for flat rate plumbing prices?", "Pick the profit you want left after every cost, including your own wage and overhead. The examples here use 30%. Divide by (1 minus the margin) rather than adding a markup: a 30% markup only gives about a 23% margin."],
      ["How much does a flat rate price book cost?", "On December 3, 2026, Profit Rhino SmartPrice listed $39, $49 and $59 per tech per month plus required implementation. The New Flat Rate said plans start at $99 a month on its pricing page and $243 a month per tech on its homepage. ServiceTitan Pricebook Pro has no public price. A spreadsheet and your field software's price list cost nothing extra."],
      ["What do I say when a customer asks for my hourly rate?", "Explain that you price by the job, so they know the full cost before work starts and it doesn't rise if the job runs long, and list what the price includes. If they still prefer time and materials, give your hourly rate honestly."],
      ["How do I set flat rate prices for HVAC?", "Use the same formula: task hours times loaded hourly cost, divided by (1 minus target margin), plus marked-up parts. Most HVAC shops charge a diagnostic fee first, price refrigerant per pound, and quote system replacements per job with good, better and best options."],
      ["Can I build a flat rate price book in a spreadsheet?", "Yes. One row per task with hours, parts cost, labor price, parts price and the final rounded price. Start with your 20 most common jobs, then load the prices into Jobber, Housecall Pro, ServiceTitan or whatever you use to quote."],
    ],
  },

  // ---------------------------------------------------------------- 2. Direct mail for contractors
  {
    slug: "direct-mail-for-contractors",
    path: "/guides/direct-mail-for-contractors",
    title: "Direct Mail for Contractors: EDDM Cost and Break-Even Math",
    description: "Is direct mail worth it for plumbers, handymen and remodelers? 2026 EDDM postage, real print prices, neighbor mailers, tracking, and break-even math to check.",
    h1: "Direct mail for plumbers and contractors: what postcards cost and when they pay",
    lede: "Direct mail can pay for a plumber or contractor, but only with one clear offer, a tracked phone number and someone answering the calls. USPS Every Door Direct Mail retail postage was $0.26 a card when we checked, and 1,000 printed cards from one online printer were $144.79, so a 1,000-card drop costs about $405 before design. Mail the streets around jobs you just finished and your past customers first, and make sure your Google profile backs the card up, because most people look you up before they call.",
    eyebrow: "Marketing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Mail brings the call. Make sure someone answers it.",
    content: `
<div class="callout"><p><strong>Short version:</strong> a postcard campaign is worth it when the math works: pieces × response rate × close rate × average job, times your margin, has to beat the total cost. With 2,500 cards at about $897 all in, a $450 average job, a 50% close rate and a 40% margin (all example inputs), you break even at a response rate of about 0.4%, or 1 call per 250 homes. Mail works best around jobs you just finished and to past customers, with one offer, a call-tracking number and a QR code. It works worst when calls go to voicemail or your Google profile looks empty.</p></div>

<p>Every price below was read on ${DATE} from USPS or the vendor named. Response, close and margin figures are labeled example inputs, because the honest answer to "what response rate will I get?" is "it depends, so measure it."</p>

<h2>Does plumber direct mail work?</h2>
<p>It can, with the right expectations. Nobody needs a plumber, a handyman or a remodel on the day a card arrives, so most cards get looked at and thrown away. Mail works when it does one of three jobs:</p>
<ul>
<li><strong>It reaches the few homes that need you now,</strong> like the street where three houses of the same age all have water heaters about to go.</li>
<li><strong>It reminds past customers you exist,</strong> which is cheaper than finding new ones.</li>
<li><strong>It makes your name familiar</strong> in neighborhoods you want, so when something breaks, they recognize you on Google.</li>
</ul>
<p>That last point is the catch: a lot of people who get your card will search your name before they call. If they find 6 reviews and no photos, the card paid for a competitor's call.</p>

<h2>How much does Every Door Direct Mail cost in 2026?</h2>
<p>Every Door Direct Mail (EDDM) lets you send a card to every address on the mail carrier routes you pick, with no mailing list and no names. According to ${EDDM()}, read on ${DATE}:</p>
<table>
<thead><tr><th></th><th>EDDM Retail</th><th>EDDM BMEU</th></tr></thead>
<tbody>
<tr><td>Postage</td><td>$0.26 per piece</td><td>As low as $0.259 per piece</td></tr>
<tr><td>What qualifies</td><td>USPS Marketing Mail Flats up to 3.3 oz</td><td>USPS Marketing Mail Flats up to 3.3 oz</td></tr>
<tr><td>Minimum</td><td>200 pieces</td><td>Not stated on the page</td></tr>
<tr><td>Maximum</td><td>Up to 5,000 pieces a day per ZIP Code</td><td>No volume limit; several ZIP Codes at once</td></tr>
<tr><td>Who usually runs it</td><td>You: pick routes online, bundle, drop at the post office</td><td>A printer or mail house, at a Business Mail Entry Unit</td></tr>
</tbody>
</table>
<p>Bundles can be no higher than 6 inches, and the piece has to be flat-size; USPS points you to the Mailpiece Size Checker in its EDDM Online Tool. ${O4()} (updated September 15, 2026) says the $0.26 retail rate took effect July 12, 2026, up from $0.247.</p>

<h2>How much does it cost to print EDDM postcards?</h2>
<p>For a named, current price: ${P55()} listed these totals on ${DATE} for 6.5" × 9" cards on 14 pt gloss, full color both sides, before shipping and tax. Postage is not included, so we added it at the $0.26 retail rate:</p>
<table>
<thead><tr><th>Cards</th><th>Printing (55printing)</th><th>Postage at $0.26</th><th>Total</th><th>Per card</th></tr></thead>
<tbody>
<tr><td>500</td><td>$115.83</td><td>$130.00</td><td>$245.83</td><td>$0.49</td></tr>
<tr><td>1,000</td><td>$144.79</td><td>$260.00</td><td>$404.79</td><td>$0.40</td></tr>
<tr><td>2,500</td><td>$247.29</td><td>$650.00</td><td>$897.29</td><td>$0.36</td></tr>
<tr><td>5,000</td><td>$428.57</td><td>$1,300.00</td><td>$1,728.57</td><td>$0.35</td></tr>
</tbody>
</table>
<p>Postage is most of the bill at every size, so going from 1,000 to 5,000 cards only drops the cost per card from $0.40 to $0.35. Add design time (yours, or a designer's fee) and your own hours to bundle and drop. Door hangers you deliver yourself skip postage completely but cost labor.</p>

<h2>Targeted vs saturation mail: which should a contractor send?</h2>
<table>
<thead><tr><th>Type</th><th>Who gets it</th><th>Cost</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Saturation (EDDM)</td><td>Every address on the routes you pick</td><td>Lowest per home (table above)</td><td>Neighborhoods you want to own; neighbor mailers</td></tr>
<tr><td>Targeted (addressed list)</td><td>Homes from a bought list, filtered by things like home age or ownership</td><td>Higher: list cost plus addressed postage plus printing. Get quotes</td><td>Older homes for repipes and water heaters; remodeling</td></tr>
<tr><td>Past customers</td><td>People who already paid you</td><td>Addressed postage on a small list</td><td>Maintenance reminders, referral asks, seasonal checks</td></tr>
<tr><td>Door hangers</td><td>Homes you walk to</td><td>Printing plus your time</td><td>The 20 to 50 homes around a job today</td></tr>
</tbody>
</table>
<p>Start with past customers and neighbor drops. They know you or can see your truck, so they respond better than strangers who have never heard of you. Use saturation mail once those are running.</p>

<h2>Neighbor mailers: mail the street you just worked on</h2>
<p>When you finish a sewer line, a water heater or a remodel, the neighbors saw your truck for a day. Mail or hang a card on the surrounding homes that week: "We just replaced a water heater for one of your neighbors. Same age house? Here's what to check." In the EDDM tool you can pick just the route the job is on (EDDM Retail still needs at least 200 pieces). Don't name the customer or show their house without their OK.</p>
<p>If you hand-deliver, use the door, not the mailbox. Per ${USPS_FLYERS()}, nothing without postage may go in, on or hanging from a mailbox; door slots and doors are fine.</p>

<h2>What to put on a plumbing or handyman postcard</h2>
<ul>
<li><strong>One offer.</strong> A water heater check, $X off a drain clearing, a free remodeling consult. Not a list of every service.</li>
<li><strong>The phone number, big.</strong> Use a call-tracking number used only on this mailing.</li>
<li><strong>What you do and where,</strong> in a few words: "Plumbing repairs and water heaters, Northside and Midtown."</li>
<li><strong>A QR code</strong> to book online, or to your Google reviews so they can check you on the spot. See <a href="/guides/google-review-qr-code-and-nfc-cards">Google review QR codes and NFC cards</a>.</li>
<li><strong>Proof that matches Google.</strong> If you print a star rating or review count, it must match what Google shows that week.</li>
<li><strong>An end date</strong> on the offer, and your license number where your state requires it.</li>
<li><strong>The EDDM indicia and address area,</strong> which EDDM templates from printers already lay out.</li>
</ul>

<h2>How to track direct mail leads</h2>
<p>If you can't tell which calls came from the card, you'll never know if it paid. Do three things:</p>
<ol>
<li><strong>A dedicated tracking number</strong> printed only on this mailing. Every call to it is a mail lead. See <a href="/guides/call-tracking-for-contractors">call tracking for contractors</a>.</li>
<li><strong>A separate link or QR code</strong> for online bookings from the card.</li>
<li><strong>Ask and record "How did you hear about us?"</strong> on every new job, in your CRM. Our guide on <a href="/guides/how-to-track-lead-sources">how to track lead sources</a> shows how to set it up.</li>
</ol>
<p>Calls trickle in for weeks after a drop, so count them for at least 60 days before you judge it.</p>

<h2>Direct mail break-even math for contractors</h2>
<div class="callout">
<p><strong>Revenue = pieces × response rate × close rate × average job</strong></p>
<p><strong>Worth it when: revenue × gross margin &gt; total cost</strong></p>
<p><strong>Break-even response rate = total cost ÷ (pieces × close rate × average job × gross margin)</strong></p>
</div>
<p><strong>Plumber example</strong> (all rates are example inputs): 2,500 cards at $897.29 all in. Say 0.5% of homes call: 12.5 calls. You book half: 6.25 jobs. At a $450 average job that's $2,812.50 in revenue, and at a 40% gross margin, $1,125 in gross profit. That's $227.71 more than the mailing cost. Each call cost $71.78 and each job $143.57.</p>
<p>Break-even: $897.29 ÷ (2,500 × 0.50 × $450 × 0.40) = $897.29 ÷ $225,000 = 0.40%. Fewer than 1 call per 250 homes and the first jobs don't cover the mailing, before counting the customer's next calls.</p>
<p><strong>Remodeler example</strong> (example inputs): same 2,500 cards, a $25,000 average job, a 20% close rate and a 30% margin. Break-even = $897.29 ÷ (2,500 × 0.20 × $25,000 × 0.30) = $897.29 ÷ $3,750,000 = 0.024%. Less than one call pays for it, which is why home remodeling advertising by mail can work, even though remodel decisions take months and one drop is rarely enough.</p>
<p>Where do you get a real response rate? The best-known benchmark is the ${ANA()}, but it's for ANA members only, and the figures repeated on printer blogs don't agree with each other, so we don't quote them. Use your own: run one drop with a tracking number, then put your real rate into the formula.</p>

<h2>Direct mail vs Google profile, reviews and Local Services Ads</h2>
<table>
<thead><tr><th>Channel</th><th>What you pay</th><th>Who sees it</th><th>Good at</th><th>Weak at</th></tr></thead>
<tbody>
<tr><td>Postcards (EDDM)</td><td>About $0.35 to $0.49 a card with printing (table above)</td><td>Every home on the routes, whether they need you or not</td><td>Reaching people before they search; owning a neighborhood</td><td>Most cards land when nobody needs you; slow to measure</td></tr>
<tr><td>Google Business Profile</td><td>Free to own; your time or a manager's</td><td>People searching for a plumber or contractor right now</td><td>The calls with the most intent</td><td>Takes steady work: photos, posts, reviews</td></tr>
<tr><td>Google reviews</td><td>Free to ask for</td><td>Everyone who looks you up, including people holding your card</td><td>Making every other channel convert better</td><td>Needs a habit of asking after every job</td></tr>
<tr><td>Local Services Ads</td><td>Pay per lead</td><td>Searchers, above the regular results</td><td>Paying only for leads</td><td>Cost per lead varies; you need reviews to win clicks</td></tr>
</tbody>
</table>
<p>To compare them fairly, put each channel's spend and leads into the <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a>, and read <a href="/guides/cost-per-lead-for-contractors">cost per lead for contractors</a> for what counts as a lead. Our honest take: if your Google profile isn't verified, has few reviews or loses to the shop down the road, fix that first. It's cheaper, and it's what card recipients will check. A <a href="/free-google-maps-audit">free Google Maps audit</a> shows where you stand. Then add mail around jobs and to past customers.</p>

<h2>Handyman direct mail services: hire one or do it yourself?</h2>
<p>A full-service mail house designs, prints, bundles and drops the cards for you. That saves hours, and for BMEU drops or addressed lists it's usually the practical way. Ask for an itemized quote: printing, postage, design and any list cost. Postage should be close to the USPS rates above, so anything well above printing plus postage is their service fee. Compare that with doing a retail EDDM drop yourself through the USPS online tool. For a handyman or a small plumbing shop doing a few hundred to a few thousand cards, doing it yourself is very doable.</p>

<h2>Mail works when the phone gets answered</h2>
<p>A postcard creates a short window: someone has a leak, finds your card on the fridge and calls once. If it goes to voicemail, most people call the next number. Before you spend on a drop, check what missed calls already cost you with the <a href="/tools/missed-call-calculator">missed call calculator</a>, and set up a missed-call text-back or answering service so every card-driven call gets a reply. TableTurnerr runs both, but any answering setup you trust beats voicemail.</p>

<h2>Where we fit</h2>
<p>${WHO} We don't print or mail postcards. We run the parts that decide whether a card turns into a job: your Google Business Profile, Google review requests after every job, and missed-call text-back or AI answering so calls from a mailing don't hit voicemail. Cooling Comfort, an HVAC company in Inglewood, CA, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> that way. We sell {{PRICE:plans}}.</p>
`,
    faq: [
      ["Does direct mail work for plumbers?", "It can, especially neighbor mailers around recent jobs and reminders to past customers. Run the break-even math first: pieces × response rate × close rate × average job × margin has to beat the total cost. Track it with a dedicated phone number so you know."],
      ["How much does EDDM cost per piece?", "On December 3, 2026, USPS listed EDDM Retail postage at $0.26 per piece and EDDM BMEU at as low as $0.259, for Marketing Mail Flats up to 3.3 oz. Printing is extra: 55printing listed 1,000 6.5 x 9 cards at $144.79, so about $0.40 a card all in."],
      ["What is the minimum for Every Door Direct Mail?", "EDDM Retail needs at least 200 pieces, and you can send up to 5,000 pieces a day per ZIP Code. EDDM BMEU, usually run by a printer or mail house, has no volume limit and can cover several ZIP Codes."],
      ["What response rate should I expect from contractor postcards?", "Use your own number. The best-known benchmark, the ANA Response Rate Report, is for members only, and the figures quoted on printer blogs vary. Run one tracked drop, count calls for 60 days, then use your real rate in the break-even formula."],
      ["Can I put door hangers or flyers in mailboxes?", "No. USPS says nothing without postage can go in, on or hanging from a mailbox. Hang them on the door or use a door slot."],
      ["Is direct mail better than Google Local Services Ads?", "They do different jobs. Mail reaches homes before they need you; LSA and your Google profile reach people searching right now. If your Google profile and reviews are weak, fix those first, because people who get your card will look you up."],
      ["Is direct mail good home remodeling advertising?", "It can be, because one remodel can pay for thousands of cards. Decisions take months, so plan several drops to the same homes, show real project photos, and track calls with a dedicated number."],
    ],
  },
];
