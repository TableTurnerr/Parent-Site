// Answering service cost guides for two more trades (added 2026-12-01, keyword family 1: ANSWERING SERVICE COST).
// Search Console (Aug-Nov 2026, 0 clicks): "answering service cost" 73 and "how much does an answering service cost" 24;
// these pages answer the same question for one trade each.
// 1. tree-service-answering-service-cost: "tree service answering service cost", "answering service for tree service",
//    "how much does an answering service cost" (tree care owner). Intent: price-checking before signing up; the page
//    runs minutes x rate for a quiet month, a normal month and a storm month, against what storm and quote calls are worth.
// 2. remodeling-contractor-answering-service-cost: "remodeling contractor answering service cost", "answering service
//    for remodelers / contractors cost". Intent: same, for a low-volume, long-call, high-ticket trade where per-call
//    pricing and routing current-client calls matter more than storm surges.
// Closest siblings (linked, not repeated): best-ai-answering-service-for-<trade> (test-call scripts, no prices),
// /marketing/<trade>/ai-answering-service (our service page), /guides/answering-service-cost (general pricing).
//
// Sources read 2026-12-01 (December 2026), each linked where used:
// - Vendor pricing pages: PATLive, MAP Communications, Specialty Answering Service, Smith.ai, Ruby, Rosie, Goodcall,
//   Jobber (Receptionist add-on). Ruby and Rosie list no overage rate; MAP mentions after-hours/holiday costs without an
//   amount; Smith.ai doesn't say which of its AI-first/hybrid/human-first modes the plan table covers. All said as such.
// - Job values: LawnStarter tree removal guide (updated Oct 5, 2026), Housecall Pro tree trimming/removal pricing
//   (updated Aug 21, 2026), Fixr bathroom remodel (updated Jan 27, 2026), Fixr kitchen remodel (updated Jan 27, 2026),
//   Fixr kitchen remodel timeline (published Jan 13, 2025).
// - Triple-I (iii.org) on trees falling on houses and removal coverage; Green Mountain Power (a Vermont utility) on
//   limbs touching power lines; EPA RRP (lead-safe) page for pre-1978 homes.
// Left out because they could not be opened or verified: Angi and This Old House tree/kitchen pages (blocked), OSHA's
// line-clearance pages (blocked), ESFI (blocked). No "% of callers" statistics are used anywhere.
// Per-trade minute math is ours: plan picked = cheapest listed plan that covers the example volume.
// TableTurnerr prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the demo phone link.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Vendor pricing pages (read 2026-12-01)
const PATLIVE = (t = "PATLive") => A("https://www.patlive.com/pricing/", t);
const MAP = (t = "MAP Communications") => A("https://www.mapcommunications.com/pricing/", t);
const SAS = (t = "Specialty Answering Service") => A("https://www.specialtyansweringservice.net/pricing/", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
const ROSIE = (t = "Rosie") => A("https://heyrosie.com/pricing", t);
const GOODCALL = (t = "Goodcall") => A("https://www.goodcall.com/pricing.md", t);
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);

// Job values and outside facts (read 2026-12-01)
const LS_TREE = (t) => A("https://www.lawnstarter.com/blog/cost/tree-removal-price", t);
const HCP_TREE = (t) => A("https://www.housecallpro.com/resources/tree-trimming-removal-pricing/", t);
const III_TREE = (t) => A("https://www.iii.org/article/if-a-tree-falls-on-your-house-are-you-covered-2", t);
const GMP_LINES = (t) => A("https://greenmountainpower.com/help/report-downed-power-line/", t);
const FIXR_BATH = (t) => A("https://www.fixr.com/costs/bathroom-remodeling", t);
const FIXR_KITCHEN = (t) => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_KITCHEN_TIME = (t) => A("https://www.fixr.com/articles/how-long-does-a-kitchen-remodel-take", t);
const EPA_RRP = (t) => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);

export const guidesTr3 = [
  // ------------------------------------------------------------------ TREE SERVICE
  {
    slug: "tree-service-answering-service-cost",
    path: "/guides/tree-service-answering-service-cost",
    title: "Tree Service Answering Service Cost: Storm-Month Math",
    description: "Tree service answering service cost, checked December 2026: live, per-call and AI prices for a quiet month, a busy month and a storm month, vs missed jobs.",
    h1: "Tree service answering service cost: a quiet month, a busy month and a storm month",
    lede: "A tree service answering service costs about $160 to $300 in a quiet month and $1,200 to $2,000 in a storm month on the live services we checked in December 2026. AI tools cost far less. What matters is the storm month, because that's when the phone rings while every saw is running.",
    eyebrow: "Tree service answering costs", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Call our demo line and report a tree on your roof.",
    content: `
<div class="callout"><p><strong>Short version:</strong> on live answering services we checked on December 1, 2026, a quiet tree-service month of about 100 minutes costs roughly $159 to $300, a normal busy month of 300 minutes about $384 to $810, and a storm month of 1,000 minutes about $1,199 to $1,965. Self-serve AI tools ran $79 to $149 at the same volumes. Against that, Housecall Pro puts a single emergency storm removal at $450 to $6,000 or more, so one booked job can cover a month of answering. The real question is whether your calls get answered on the day the wind comes through.</p></div>

<h2>What makes tree service calls different?</h2>
<p>Most tree work is planned. A homeowner walks the yard on a Saturday, decides the oak over the garage has to go, and calls three companies for quotes. Those calls are easy to miss and easy to win back if you call within a few hours.</p>
<p>Then a storm comes through. Wind, ice or a hurricane drops limbs and whole trees across a county in one night. The next morning, dozens of people call at once: a trunk through a roof, a tree on a car, a split maple leaning toward the bedroom, while every crew you have is already cutting. That's the day an answering service earns its money, and also the day a per-minute plan gets expensive.</p>
<p>Three things set tree calls apart from other trades:</p>
<ul>
<li><strong>Storm calls arrive together.</strong> Plumbing emergencies are spread across the year. Tree emergencies cluster in a few days after a weather event, so the question is how many calls can be answered at the same time, not just whether someone picks up.</li>
<li><strong>Calls run long.</strong> The caller describes the tree, what it hit, where it is on the lot, whether a truck can reach it, and often asks about insurance. Four or five minutes is a fair guess; your phone log will show yours.</li>
<li><strong>Some calls aren't yours.</strong> A limb resting on a power line is the utility's job first. A good script sends that caller to the utility instead of booking your crew.</li>
</ul>

<h2>Tree service answering service cost at three call volumes</h2>
<p>Assumptions, so you can swap in your own: a quiet winter month brings 25 calls at about 4 minutes (100 minutes). A normal spring or summer month brings 75 calls at 4 minutes (300 minutes). A storm month brings 200 calls at about 5 minutes (1,000 minutes). Each cell is the cheapest plan listed on the company's own pricing page on December 1, 2026 that covers it.</p>
<table>
<thead><tr><th>Option</th><th>Quiet month (100 min, 25 calls)</th><th>Busy month (300 min, 75 calls)</th><th>Storm month (1,000 min, 200 calls)</th></tr></thead>
<tbody>
<tr><td>${SAS()} (live, per minute)</td><td>$159</td><td>About $384</td><td>$1,199</td></tr>
<tr><td>${MAP()} (live, per minute)</td><td>$179</td><td>About $403</td><td>About $1,289</td></tr>
<tr><td>${PATLIVE()} (live, per minute)</td><td>$189</td><td>$479</td><td>$1,499</td></tr>
<tr><td>${SMITH()} (per call)</td><td>$300</td><td>$810</td><td>About $1,965</td></tr>
<tr><td>${GOODCALL()} (AI, per unique caller)</td><td>$79</td><td>$79</td><td>$129</td></tr>
<tr><td>${ROSIE()} (AI, with calendar booking)</td><td>$149</td><td>$149</td><td>$149, right at its 1,000-minute limit</td></tr>
<tr><td>TableTurnerr (AI, set up for you)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt300}}</td><td>{{PRICE:aiAt1000}}</td></tr>
</tbody>
</table>
<p>How the harder cells work, so you can check them:</p>
<ul>
<li><strong>Specialty, 300 minutes:</strong> the $269 plan (220 minutes) plus 80 minutes at $1.44. At 1,000 minutes its $1,199 plan beats the 500-minute plan plus overage. It bills by the second and charges $0.10 a minute extra when it patches a call through to you. Its page also has weekend and holiday fee rows with no amount shown, so ask before a storm weekend.</li>
<li><strong>MAP, 1,000 minutes:</strong> its biggest listed plan is $649 for 500 minutes, so the other 500 minutes are $1.28 each. MAP's page says after-hours or holiday support can add to the bill but gives no amount.</li>
<li><strong>PATLive:</strong> says nights, weekends and holidays cost nothing extra and it bills only the minutes an agent is live on your call. Taxes and government fees are added.</li>
<li><strong>Smith.ai, 200 calls:</strong> the $810 plan (90 calls) plus 110 calls at $10.50. Spam isn't charged, per its page. The page doesn't say whether the table covers its AI-first, hybrid or human-first mode, so ask.</li>
<li><strong>Goodcall:</strong> counts unique callers per month, not minutes. A storm-week homeowner who calls four times about the same tree counts once. 200 callers fits its $129 plan (500 callers).</li>
<li><strong>Rosie:</strong> the $49 plan only texts a booking link. Booking on your calendar and live transfers start at $149. No overage rate is listed.</li>
</ul>
<p>If you already run Jobber, its AI Receptionist is a $99-a-month add-on on Core, Connect and Grow and is included in Plus, as listed on ${JOBBER()} in December 2026.</p>

<h2>What is one missed tree call worth?</h2>
<p>Prices vary a lot by tree size, access and region, so use your own invoices if you have them. For a starting point:</p>
<table>
<thead><tr><th>Job</th><th>Published price range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Tree removal, typical</td><td>$385 to $1,070, about $630 on average</td><td>${LS_TREE("LawnStarter, updated October 2026")}</td></tr>
<tr><td>Stump grinding</td><td>$158 to $450</td><td>${LS_TREE("LawnStarter")}</td></tr>
<tr><td>Trimming and pruning</td><td>$75 to $1,800</td><td>${HCP_TREE("Housecall Pro (citing Angi's 2026 prices), updated August 2026")}</td></tr>
<tr><td>Emergency or storm-damage removal</td><td>$450 to $6,000+ (standard price with a 2 to 3 times surcharge)</td><td>${HCP_TREE("Housecall Pro")}</td></tr>
</tbody>
</table>
<p>Now the math. Example numbers, not data:</p>
<ul>
<li><strong>Quiet month:</strong> you miss 6 quote calls and would have won 2 of them. Say each is a removal at about $630 plus stump grinding at $250. That's 2 × $880, about $1,760 walking away, against an answering bill of $79 to $300.</li>
<li><strong>Storm month:</strong> say your average storm job is $1,500. You miss 30 calls in the three days after a windstorm, and a third of them would have booked. That's 10 jobs, or $15,000. Even the most expensive storm-month bill in the table is a small slice of that.</li>
</ul>
<p>A storm customer you helped may also call you for the pruning and the next removal; add that if you track repeat work. Run your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>The triage rules a tree service script needs</h2>
<p>Whoever answers, a person or an AI, follows rules you write. Here's a starting set you can edit:</p>
<table>
<thead><tr><th>Caller says</th><th>What happens</th></tr></thead>
<tbody>
<tr><td>A tree came through the roof or a wall</td><td>Asks if everyone is out of the damaged rooms and safe. Forwards live to your on-call number, with a backup if nobody answers.</td></tr>
<tr><td>A limb or tree is touching a power line</td><td>Tells the caller to stay away and call the utility, or 911 if a line is down across a road or a car. Utilities give the same advice: ${GMP_LINES("Green Mountain Power")} says to assume anything touching a line is live, stay at least 50 feet away, and never try to move limbs off a line. Your crew comes after the utility clears it.</td></tr>
<tr><td>A tree is on a car or blocking the driveway</td><td>Urgent, but not dangerous. Takes photos by text and books the first storm slot, by your order of priority.</td></tr>
<tr><td>"Will my insurance pay for this?"</td><td>Doesn't answer coverage questions. Says the insurer decides and that you provide photos and an itemized invoice. ${III_TREE("Triple-I")} says policies usually pay to remove a tree that hits an insured structure, generally up to about $500 to $1,000, and usually not one that fell without hitting anything, though some insurers pay if it blocks a driveway.</td></tr>
<tr><td>A tree is leaning more, cracked, or dropping dead limbs</td><td>Doesn't judge the tree by phone. Takes what the caller sees and books an assessment.</td></tr>
<tr><td>Removal, trimming or stump quote</td><td>Takes the address, number of trees, rough height, distance to the house, gate width for equipment and stump grinding, asks for photos, and books the estimate.</td></tr>
</tbody>
</table>

<h2>Which option fits which tree service?</h2>
<ul>
<li><strong>Owner-climber with one crew, mostly quote work:</strong> you may not need an answering service at all most of the year. A ${A("/marketing/tree-service/missed-call-text-back", "missed-call text-back")} that asks for the address and a photo, plus a callback the same evening, catches most quote calls for little money. Add answering for storm season.</li>
<li><strong>Two to five crews doing storm work:</strong> concurrency matters most. Ask any service how many calls it can take at once and what the fifth caller hears. A per-minute live plan sized for a quiet month will hit overage fast after one storm.</li>
<li><strong>Larger company with an office:</strong> your office answers during the day. Use an answering service for nights, weekends and the overflow after storms, and give it a separate rule for commercial and property-management accounts.</li>
</ul>

<h2>What an answering service can't do for a tree company</h2>
<ul>
<li><strong>Price the job.</strong> Height, lean, what's under the drop zone, whether you need a crane or a bucket truck: none of that can be judged from a phone call. It can share a starting price you approve, or book the visit.</li>
<li><strong>Say whether a tree is safe.</strong> That needs someone on site. A service that guesses is a liability.</li>
<li><strong>Put a crew on site.</strong> It takes the call. Getting there is still your scheduling problem, and it shouldn't promise times you didn't give it.</li>
<li><strong>Book on your calendar</strong> unless it's connected to your calendar or job software. Otherwise you get a message and still have to call back.</li>
</ul>

<h2>Questions to ask before you sign</h2>
<ol>
<li>What would my bill be in a month with 1,000 minutes? Get it in writing.</li>
<li>How many calls can you answer at the same time after a storm?</li>
<li>Can I move up a plan mid-month when a storm hits, and back down after?</li>
<li>Does the meter run while a call is being transferred to my phone?</li>
<li>Can the caller text you photos of the tree, and do those reach me?</li>
</ol>
<p>How this page differs from its closest sibling: our ${A("/guides/best-ai-answering-service-for-tree-service", "best AI answering service for tree service guide")} gives you storm-call test scripts to judge quality; this one is the price math. For pricing across all trades, see ${A("/guides/answering-service-cost", "answering service costs")}. Landscapers face a spring estimate rush rather than storm surges: ${A("/guides/landscaping-answering-service-cost", "landscaping answering service costs")}. And since storm callers pick from the map, the ${A("/guides/how-to-rank-higher-on-google-maps-for-tree-service", "Google Maps ranking guide for tree service")} is the other half of getting those calls.</p>

<h2>Where we fit</h2>
<p>Our ${A("/marketing/tree-service/ai-answering-service", "AI answering for tree services")} is built for the storm-morning problem: it takes several calls at once and picks up when you're already on the phone with another homeowner. It won't put a crew on site any faster, so the triage rules above still matter. For callers who'd rather not talk to an AI, there's a texting version that replies to a missed call, holds the conversation and tries to book a time. It costs {{PRICE:ai}}, and we set it up and run it for you. Call our demo line at {{DEMO}} and tell it a tree just came through your roof, or see all our ${A("/marketing/tree-service", "marketing for tree services")}.</p>`,
    faq: [
      ["How much does an answering service cost for a tree service company?", "On the live services we checked in December 2026, about $159 to $300 for a quiet month of 100 minutes, $384 to $810 for 300 minutes, and $1,199 to $1,965 for a 1,000-minute storm month. Self-serve AI tools ran $79 to $149 at those volumes."],
      ["Why does a storm month cost so much more?", "Because calls pile up and each one runs long. Per-minute and per-call plans bill every extra minute or call at an overage rate. A plan sized for a quiet month can triple or more after one windstorm."],
      ["Should an answering service handle a tree on a power line?", "Only by telling the caller to stay away and call the utility, or 911 if a line is down across a road or a car. It shouldn't book your crew until the utility has cleared the line."],
      ["Can an answering service quote tree removal?", "Not reliably. Price depends on height, lean, what's under the tree and equipment access. It can share a starting price you approve, collect photos and book an estimate."],
      ["Is per-call or per-minute pricing better for tree service?", "If your tree calls run four to five minutes, per-minute plans usually come out cheaper than per-call ones at the same volume. Per-unique-caller AI pricing is cheapest in a storm, when the same people call repeatedly."],
      ["Do small tree companies need an answering service year-round?", "Often not. A one-crew company doing mostly quote work can rely on missed-call text-back and a same-day callback, then add answering for storm season."],
    ],
  },

  // ------------------------------------------------------------------ REMODELING
  {
    slug: "remodeling-contractor-answering-service-cost",
    path: "/guides/remodeling-contractor-answering-service-cost",
    title: "Remodeling Contractor Answering Service Cost (2026 Prices)",
    description: "Remodeling contractor answering service cost, checked December 2026: per-minute vs per-call vs AI for long kitchen and bath inquiry calls, with worked math.",
    h1: "Remodeling contractor answering service cost: what long inquiry calls really cost to answer",
    lede: "For a remodeling contractor, an answering service typically costs $159 to $395 a month at low volume and $777 or more if it also takes your current clients' calls, based on pricing pages checked in December 2026. Remodelers get fewer calls than most trades, but each one is long and worth a lot. That changes which pricing model wins.",
    eyebrow: "Remodeling answering costs", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Ask our demo line for a bathroom ballpark.",
    content: `
<div class="callout"><p><strong>Short version:</strong> remodeling calls are few, long and valuable. At about 17 new-project calls a month (100 minutes), the live services we checked on December 1, 2026 cost $159 to $395. At 50 calls (300 minutes) it's about $384 to $530 on plans with a listed overage rate, and more at Ruby. Per-call pricing gets more competitive the longer your calls run. The biggest saving usually isn't the vendor you pick: it's keeping current clients' "when is the tile coming?" calls off the answering meter.</p></div>

<h2>What remodeling calls are actually like</h2>
<p>A plumber's caller has water on the floor. A remodeler's caller has a kitchen they've hated for six years and a Pinterest board. Nothing is on fire, so the call isn't urgent, but it's long. They want to describe the layout, ask whether a wall can come out, ask if you do permits, and almost always ask for a ballpark.</p>
<p>That gives remodeling a call pattern unlike most trades:</p>
<ul>
<li><strong>Low volume, long calls.</strong> A small shop might get a few dozen new-project calls a month, but each one can run six minutes or more. Your phone log will tell you your real numbers.</li>
<li><strong>Early-stage buyers.</strong> Many callers are planning, not ready. A good intake call finds out the timeline instead of pushing for a visit next week.</li>
<li><strong>Two decision makers.</strong> Couples usually both want to be at the consultation. Booking a time when only one can be there wastes your evening.</li>
<li><strong>Current clients call too.</strong> Mid-project homeowners call about schedules, change orders and deliveries. Subs, suppliers and inspectors call the same number. All of that burns minutes if it goes through the same service.</li>
<li><strong>Few true emergencies.</strong> The usual one is a leak or failure on a job you just finished, like a new shower leaking into the ceiling below.</li>
</ul>

<h2>What is one remodeling inquiry worth?</h2>
<p>Fixr puts the ${FIXR_BATH("average bathroom remodel at $12,000")}, with most between $6,000 and $18,000, and the ${FIXR_KITCHEN("average kitchen remodel at about $27,000")}, with most between $15,000 and $45,000 (both updated January 2026). Your average may be very different, so use your own.</p>
<p>Not every call becomes a job, so work it through. Example numbers, swap in yours:</p>
<table>
<thead><tr><th>Step</th><th>Example</th></tr></thead>
<tbody>
<tr><td>New-project calls a month</td><td>20</td></tr>
<tr><td>Calls missed or sent to voicemail</td><td>6</td></tr>
<tr><td>Share of answered calls that book a consultation</td><td>50%</td></tr>
<tr><td>Share of consultations you sign</td><td>30%</td></tr>
<tr><td>Jobs per call (0.5 × 0.3)</td><td>0.15</td></tr>
<tr><td>Jobs lost from 6 missed calls</td><td>0.9</td></tr>
<tr><td>Revenue lost at a $12,000 bathroom</td><td>About $10,800 a month</td></tr>
</tbody>
</table>
<p>Even if your numbers are half that, the missed calls cost more each month than any plan below. And if you paid for the lead through a lead site or ads, a missed call also throws away the lead fee. Our ${A("/guides/remodeling-leads-cost", "remodeling leads cost guide")} has what each channel charges per lead.</p>
<p>The honest flip side: remodeling callers are rarely in a hurry. A disciplined owner who returns every call within an hour or two may lose very few jobs. Whether that's you is something your call log can tell you. The ${A("/tools/lead-response-calculator", "lead response calculator")} shows what slower callbacks cost.</p>

<h2>Remodeling contractor answering service cost: per minute vs per call</h2>
<p>Assumptions: new-project calls average about 6 minutes. A small shop gets about 17 a month (100 minutes), a busier one about 50 (300 minutes), and a shop that also sends current-client calls through the service about 100 calls (600 minutes). Prices from each company's pricing page on December 1, 2026; each cell is the cheapest plan that covers it.</p>
<table>
<thead><tr><th>Option</th><th>100 min (17 calls)</th><th>300 min (50 calls)</th><th>600 min (100 calls)</th></tr></thead>
<tbody>
<tr><td>${SAS()} (live, per minute)</td><td>$159</td><td>About $384</td><td>About $783</td></tr>
<tr><td>${MAP()} (live, per minute)</td><td>$179</td><td>About $403</td><td>About $777</td></tr>
<tr><td>${PATLIVE()} (live, per minute)</td><td>$189</td><td>$479</td><td>About $938</td></tr>
<tr><td>${RUBY()} (live, per minute)</td><td>$395</td><td>$720 plus unlisted overage, or $1,725 (500 min)</td><td>More than $1,725</td></tr>
<tr><td>${SMITH()} (per call)</td><td>$300</td><td>About $530</td><td>About $915</td></tr>
<tr><td>${ROSIE()} (AI, with calendar booking)</td><td>$149</td><td>$149</td><td>$149</td></tr>
<tr><td>TableTurnerr (AI, set up for you)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt300}}</td><td>{{PRICE:aiAt600}}</td></tr>
</tbody>
</table>
<p>The math behind the cells:</p>
<ul>
<li><strong>Smith.ai, 50 calls:</strong> the $300 plan (30 calls) plus 20 calls at $11.50, which is $530. At 100 calls: the $810 plan (90 calls) plus 10 at $10.50. Spam calls aren't charged, per its page, and there's no setup fee.</li>
<li><strong>Specialty, 600 minutes:</strong> the $649 plan (500 minutes) plus 100 minutes at $1.34. MAP: $649 plus 100 at $1.28. PATLive: $759 plus 100 at $1.79.</li>
<li><strong>Ruby:</strong> lists $395 for 100 minutes, $720 for 200 and $1,725 for 500, with no overage rate on the page, so the 300- and 600-minute cells can't be pinned down without asking. Ruby's page says it charges no setup or onboarding fees.</li>
<li><strong>Rosie:</strong> booking on your calendar starts on its $149 plan (1,000 minutes); its $49 plan only texts a booking link.</li>
</ul>
<p>What this means for long calls: at 6 minutes, a per-minute plan charges about $8 to $12 a call at overage rates of $1.28 to $1.99. Smith.ai charges $10.50 to $11.50 per extra call whatever the length. If your intake calls run 9 or 10 minutes, per-call pricing starts to win. Check the average length in your phone log before you choose.</p>

<h2>The cheapest fix: keep current-client calls off the meter</h2>
<p>Look at the 300-minute and 600-minute columns. The difference is mostly current clients, subs and suppliers. Those callers don't need intake questions; they need your project manager. Options:</p>
<ul>
<li>Give active clients a separate number or the project manager's cell, and send new business to the main line the service answers.</li>
<li>Have the service take a one-line message for anyone who says they're a current client, instead of the full intake script.</li>
<li>Use text for schedule updates, so fewer clients need to call at all.</li>
</ul>
<p>Doing that can move a shop from the 600-minute column to the 300-minute one, which on most live plans is a saving of $350 or more a month.</p>

<h2>What a remodeling intake script should ask</h2>
<p>An answering service is only worth it if the notes it sends let you decide whether to drive out. Give it these questions:</p>
<ol>
<li>Which room or rooms, and what do they want changed: cosmetic, new layout, moving plumbing or walls?</li>
<li>When do they want to start, and is there a date driving it (a sale, a baby, a holiday)?</li>
<li>Do they own the home? Is it a condo or in an HOA that has to approve the work?</li>
<li>Roughly when was the house built? Work that disturbs paint in homes built before 1978 falls under the ${EPA_RRP("EPA's lead-safe (RRP) rule")}, and your crew needs to know before the visit.</li>
<li>Have they set a budget range? Don't push, but ask.</li>
<li>Can everyone who decides be at the consultation?</li>
</ol>
<p>And one rule for ballpark questions: it shares only ranges you approve, or explains that you price after seeing the space. A made-up number on the phone becomes the number the homeowner holds you to.</p>

<h2>What an answering service can't do for a remodeler</h2>
<ul>
<li><strong>Sell the job.</strong> Remodels are won in the consultation and the proposal, over weeks. Fixr says the ${FIXR_KITCHEN_TIME("average kitchen remodel takes 6 to 12 weeks")} to build, not counting planning. The phone call only opens that process.</li>
<li><strong>Answer design or structural questions.</strong> "Can this wall come out?" needs you on site.</li>
<li><strong>Line up both decision makers.</strong> A consultation that suits the caller may not suit their partner. Unless the service can see your calendar, the best it can do is collect a few evenings that work for both, and you still confirm the time yourself.</li>
<li><strong>Follow up.</strong> Most remodeling leads aren't ready on the first call. Someone still has to check back in a month, and an answering service doesn't do that.</li>
</ul>

<h2>Which option fits which remodeling shop?</h2>
<ul>
<li><strong>Owner-run, one or two jobs at a time:</strong> a low-tier live plan or a self-serve AI tool covers 100 minutes cheaply. Or skip it: ${A("/marketing/remodeling/missed-call-text-back", "missed-call text-back")} plus a same-day callback may be all you need.</li>
<li><strong>Design-build firm with a salesperson:</strong> the office covers the day. Use answering for evenings and weekends, when homeowners actually have time to talk about their kitchen, and consider per-call pricing if calls run long.</li>
<li><strong>Larger firm with project managers:</strong> split the lines first, then size the plan for new business only.</li>
</ul>
<p>How this page differs from its closest sibling: our ${A("/guides/best-ai-answering-service-for-remodelers", "best AI answering service for remodelers guide")} gives you test calls to judge how well a service qualifies leads; this one is the cost math. For prices across all trades, see ${A("/guides/answering-service-cost", "answering service costs")}. If calls are landing but leads go cold afterward, that's a CRM problem: see the ${A("/guides/best-crm-for-remodelers", "best CRM for remodelers")}.</p>

<h2>Where we fit</h2>
<p>Our ${A("/marketing/remodeling/ai-answering-service", "AI answering for remodelers")} answers new-project calls, asks intake questions like the ones above, and tries to book the consultation. It picks up even when you're on a call with a current client, so a long kitchen inquiry doesn't go to voicemail. Some homeowners would rather text than talk to an AI, so there's a texting version too. It costs {{PRICE:ai}}, and the follow-up for leads that aren't ready yet runs in the same CRM. Call our demo line at {{DEMO}} and ask it what a bathroom remodel costs, or see all our ${A("/marketing/remodeling", "marketing for remodelers")}.</p>`,
    faq: [
      ["How much does an answering service cost for a remodeling contractor?", "On the services we checked in December 2026, about $159 to $395 a month for 100 minutes of calls and about $384 to $530 for 300 minutes, more at services that charge a higher rate. Self-serve AI tools with calendar booking started around $149 a month."],
      ["Is per-call or per-minute better for remodeling calls?", "Remodeling intake calls run long. At about six minutes, per-minute plans are usually cheaper. If your calls run nine or ten minutes, per-call pricing can come out ahead. Check your call log for the real average."],
      ["Should my answering service give homeowners a ballpark price?", "Only ranges you approve. Otherwise it should explain that you price after seeing the space and offer a consultation. A guessed number tends to become the number the homeowner expects."],
      ["How can a remodeler lower an answering service bill?", "Keep current clients, subs and suppliers off the answering line. Give them a project manager's number or a short message option, and size the plan for new-project calls only."],
      ["Do remodelers really need an answering service?", "Not always. Remodeling callers are rarely in a hurry, so an owner who reliably calls back within an hour or two may lose few jobs. It helps most when you're on job sites all day and calls wait until evening."],
      ["What questions should an answering service ask remodeling leads?", "Which rooms and what changes, the timeline, whether they own the home or need HOA approval, roughly when the house was built, a budget range if they'll share one, and whether all decision makers can attend the consultation."],
    ],
  },
];
