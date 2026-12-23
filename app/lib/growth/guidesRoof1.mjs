// Roofing niche guides, batch 1 (added 2026-12-06). Gaps found in an audit of the 33 roofing pages:
//
// 1. roofing-seo: "roofing seo", "seo for roofers", "roofer seo", "roofing seo company", "local seo for roofers".
//    Tree service, deck builders and painters each had an <trade>-seo guide; roofing, the biggest-ticket trade, did not.
//    Intent: an owner deciding how to rank (and what to pay). Covers the website side in depth (service, material, cost,
//    storm and town pages), and hands the map pack to /guides/how-to-rank-higher-on-google-maps-for-roofers and agency
//    choice to /guides/roofing-marketing-company so the three don't compete.
// 2. roofing-canvassing-follow-up: "roofing canvassing", "roofing door knocking", "door to door roofing sales",
//    "roofing canvassing tips". Intent: a roofer whose reps knock doors and lose the lead after the first conversation.
//    Goes deeper than the "work the block" section of /guides/how-to-get-more-roofing-customers: what to capture, texting
//    permission, a follow-up sequence and the hand-off from rep to office.
// 3. commercial-roofing-marketing: "commercial roofing marketing", "commercial roofing leads", "how to get commercial
//    roofing jobs", "marketing for commercial roofers". The /marketing/roofing FAQ promised commercial help with no page
//    behind it. Intent: a roofer moving into (or growing) commercial work.
//
// Outside sources read on 2026-12-06 (dates noted in the text). Facts we could not confirm from a primary source that
// day (state deductible laws, a Google "commercial roofing" category, city permit pages, TCPA specifics) are left as
// "check your state / city" advice rather than stated as fact. TableTurnerr prices only via {{PRICE:<key>}} tokens.
import { MARKET_ROWS } from "./guidesGsc4.mjs";

const DATE = "2026-12-06";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google
const RANK = (t = "Google's local ranking help page") => A("https://support.google.com/business/answer/7091", t);
const SERVICE_AREA = (t = "Google's service area rules") => A("https://support.google.com/business/answer/9157481?hl=en", t);
const SPAM = (t = "Google's spam policies") => A("https://developers.google.com/search/docs/essentials/spam-policies", t);
const CATEGORIES = (t = "Google's help page on categories") => A("https://support.google.com/business/answer/3038177", t);
const REVIEW_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
// Other
const WEBFX = (t = "a 2026 WebFX study") => A("https://www.webfx.com/blog/home-services/home-services-marketing-benchmarks/", t);
const FTC_COOLING = (t = "the FTC's Cooling-Off Rule") => A("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);
const FTC_REVIEWS = (t = "the FTC's rule on fake reviews") => A("https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials", t);

const OWNER_RUN = "TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner.";

export const guidesRoof1 = [
  // ------------------------------------------------------------------ 1. ROOFING SEO
  {
    slug: "roofing-seo",
    path: "/guides/roofing-seo",
    title: "Roofing SEO: How Roofers Rank, and What SEO Should Cost",
    description: "Roofing SEO step by step: the pages a roofer needs (repair, replacement, metal, storm, cost), town pages that don't backfire, proof, timelines and agency costs.",
    h1: "Roofing SEO: how roofing companies rank on Google, and what it should cost",
    lede: "Roofing SEO is two jobs. The first is getting into the Google map results for repair and leak searches in your towns. The second is ranking your website for the research-heavy searches a roof replacement starts with: cost, materials, storm damage and whether you can be trusted. This guide covers the pages that win those searches, how to handle towns and storms without breaking Google's rules, what agencies charge and how long it takes.",
    eyebrow: "Roofing marketing", readMinutes: 13, article: { date: DATE },
    ctaTitle: "See where your roofing company ranks in each town you serve",
    content: `
<div class="callout"><p><strong>Short version:</strong> good roofing SEO is a complete Google Business Profile plus a website with a real page for each job you want (repair, replacement, inspections, storm damage, metal, flat roofs, gutters), an honest cost page, project pages from real jobs in the towns you serve, and a steady flow of Google reviews. Home-service SEO commonly runs $1,000 to $3,500 a month at an agency. Skip anyone who promises #1 rankings, builds a page for every town a storm hit, or wants a year-long contract with no way out.</p></div>

<h2>What roofing SEO covers</h2>
<p>Roofing searches split cleanly in two. Repair and leak searches are urgent and local, and they're mostly won on the Google map. Replacement searches are slow and research-heavy: the homeowner reads about cost, materials and warranties for weeks before calling anyone, and those searches are mostly won by your website. A roofing SEO plan has to cover both.</p>
<table>
<thead><tr><th>What people search</th><th>Examples</th><th>What wins it</th></tr></thead>
<tbody>
<tr><td>Urgent repair</td><td>roof leak repair, roofer near me, emergency roof tarp</td><td>A strong Google profile, a repair page, and a phone that gets answered</td></tr>
<tr><td>Replacement</td><td>roof replacement [town], new roof, reroof</td><td>A replacement page that explains the process, timeline and what's included</td></tr>
<tr><td>Cost</td><td>how much does a new roof cost, roof replacement cost per square</td><td>A cost page with the factors that move the price and the ranges you really charge</td></tr>
<tr><td>Material</td><td>metal roof installation, flat roof repair, TPO roofing, tile roof repair</td><td>A page for each roof type you install, with photos of your own jobs</td></tr>
<tr><td>Storm and insurance</td><td>hail damage roof inspection, storm damage roof repair, roof insurance claim</td><td>A storm page that's live all year and explains what an inspection includes</td></tr>
<tr><td>Trust</td><td>[your name] reviews, best roofer in [town], roofing company near me</td><td>Recent Google reviews, project pages, license, insurance and certifications you hold</td></tr>
<tr><td>Town</td><td>roofer [town], roof repair [town]</td><td>Honest service areas plus project pages from real jobs in that town</td></tr>
</tbody>
</table>

<h2>The map pack: where repair calls come from</h2>
<p>The map pack is the box of three businesses above the plain results. It shows up on nearly every local home-service search: 98 of 100 keywords in ${WEBFX()}. ${RANK()} says those results are ranked on relevance, distance and prominence. For a roofer, relevance means "Roofing contractor" as your primary category and every service you offer listed on the profile. Prominence means more recent reviews than the roofers around you, real project photos and mentions on local sites. Distance you can't change.</p>
<p>We cover the map side step by step in <a href="/guides/how-to-rank-higher-on-google-maps-for-roofers">how to rank higher on Google Maps as a roofer</a>, and the profile setup in <a href="/guides/google-business-profile-for-roofers">Google Business Profile for roofers</a>. The rest of this guide is about the website, which is where replacement work is decided.</p>

<h2>The pages a roofing website needs</h2>
<p>A single "Roofing Services" page can't rank for repair, replacement, metal and storm damage at once, and it can't answer any of those questions well. Each job you want should have its own page that answers what that homeowner is wondering:</p>
<ul>
<li><strong>Roof repair:</strong> the common problems you fix (leaks, missing shingles, flashing, vents, skylights), how fast you can usually come out, and when a repair stops making sense.</li>
<li><strong>Roof replacement:</strong> the steps from inspection to final walkthrough, how long a typical job takes, what's included (tear-off, underlayment, flashing, ventilation, cleanup, magnet sweep for nails) and what isn't.</li>
<li><strong>Roof inspections:</strong> what you check, what the homeowner gets afterwards (photos, a written report) and what it costs, even if the answer is "free".</li>
<li><strong>Storm and hail damage:</strong> what damage looks like, what an inspection involves, and how you work alongside the homeowner's insurance adjuster. Keep it factual and never promise a claim outcome.</li>
<li><strong>One page per roof type you install:</strong> asphalt shingle, metal, flat or low-slope (TPO, EPDM, modified bitumen), tile or slate. Lifespan, what affects price, pros and cons, and photos of your own installs.</li>
<li><strong>Gutters, siding or skylights,</strong> only if you do them regularly.</li>
<li><strong>Commercial roofing,</strong> if you want it. It's a different buyer: see <a href="/guides/commercial-roofing-marketing">commercial roofing marketing</a>.</li>
<li><strong>Financing and warranty,</strong> if you offer them. Spell out the workmanship warranty you give and any manufacturer warranty you can register because you're certified.</li>
</ul>
<p>Every one of those pages should end in the same place: a short inspection request form and a tap-to-call button, not a link to a contact page.</p>

<h2>Why a cost page ranks and sells</h2>
<p>"How much does a new roof cost" is one of the most searched roofing questions, and most roofers won't answer it. That's the opening. You don't need to publish a fixed price. Explain what moves it, and give the ranges you actually charge in your area:</p>
<ul>
<li>Roof size, in squares (100 square feet each)</li>
<li>Pitch and how hard the roof is to walk</li>
<li>How many layers come off, and whether decking needs replacing</li>
<li>Material and product line</li>
<li>Ventilation, flashing, chimneys, skylights and other details</li>
<li>Access, dumpster placement and permits in your city</li>
</ul>
<p>A homeowner who reads that page and still calls already understands why your quote is what it is. That makes the inspection easier and weeds out the people only shopping for the lowest number.</p>

<h2>Storm and insurance pages, done carefully</h2>
<p>After hail or high wind, searches for inspections jump overnight, and the roofers with a storm page already ranking get the calls. A page written the morning after won't rank in time, so keep one live all year and update it with real local examples after each storm. Our <a href="/guides/roofing-storm-season-playbook">roofing storm season playbook</a> covers the first 72 hours.</p>
<p>Insurance content is where roofers get in trouble. Explain how the process usually goes, what you document during an inspection and when you'll meet the adjuster. Don't promise approvals, "free roofs" or that you'll cover a deductible: offers like that are illegal in a number of states and can amount to insurance fraud, so check your state's rules before you write anything about deductibles. Clear, careful pages also set you apart from out-of-town storm chasers, which is the comparison homeowners are making.</p>

<h2>Town pages: how many should a roofer have?</h2>
<p>On your Google Business Profile, ${SERVICE_AREA()} allow up to 20 service areas, set by city, ZIP code or similar area, and say the whole area shouldn't be more than about 2 hours' drive from where you're based. Pick the towns you want work in.</p>
<p>On your website, the trap is the "roofer in [town]" page copied 40 times with the town name swapped. ${SPAM()} treat city pages built only to funnel visitors to one place as doorway abuse. A better pattern for roofers is the project page: one page per real job, with the town and neighborhood, the roof type, before-and-after photos, what you found and how long it took. A handful of those in a town says more than any town page can, and they give you something new to publish every week. Ask the homeowner before you name their street or show their house.</p>
<p>Storm towns are the special case. When a storm hits a town 90 minutes away, don't spin up a page and a fake address there to rank. Google suspends profiles at virtual or temporary offices, and homeowners can tell. Add the town to your service area if it's within reach, post about the work you're doing there, and let the project pages follow the jobs.</p>

<h2>Proof that helps you rank and close</h2>
<p>Roofing is a trust purchase, and the same proof that convinces a homeowner also makes your pages more useful than a competitor's:</p>
<ul>
<li><strong>Google reviews, recent and detailed.</strong> Roofs last decades, so almost every review has to come from a job you just finished. Ask every customer after the final walkthrough. ${REVIEW_POLICY()} doesn't allow asking only happy customers or offering anything in exchange, and ${FTC_REVIEWS()} adds federal penalties for buying reviews. More in <a href="/guides/roofing-review-management">roofing review management</a>.</li>
<li><strong>Your own photos.</strong> If your crews already shoot every job in CompanyCam, AccuLynx, JobNimbus or Roofr, those photos are your gallery. Stock images prove nothing.</li>
<li><strong>License, insurance and certifications you actually hold,</strong> on the service pages where people decide, not only on the About page.</li>
<li><strong>Local mentions:</strong> your listing in a manufacturer's contractor finder if you're certified, your chamber of commerce, suppliers you buy from, local news after a storm, teams and events you sponsor.</li>
</ul>

<h2>AI search: will ChatGPT recommend your roofing company?</h2>
<p>More homeowners now ask ChatGPT, Gemini or Google's AI answers for a roofer. The same work feeds both: clear service pages, a cost page, consistent business details everywhere and plenty of recent reviews. We show how to test it in <a href="/guides/chatgpt-recommend-roofing-company">does ChatGPT recommend your roofing company?</a></p>

<h2>How much does roofing SEO cost?</h2>
<p>We couldn't find a published price survey just for roofers, so here's what the broader market charges, from sources checked on November 30, 2026:</p>
<table>
<thead><tr><th>Source</th><th>What it says</th><th>Type of source</th></tr></thead>
<tbody>${MARKET_ROWS}
</tbody>
</table>
<p>Roofing is one of the more competitive local niches, because a single replacement is worth so much, so expect the higher end in big metros and storm-prone markets. A few hundred dollars a month buys basic profile upkeep. A real roofing SEO plan, with new pages, project pages, reviews and reporting on calls, sits in the $1,000 to $3,500 range. For how to judge an agency, see <a href="/guides/roofing-marketing-company">how to choose a roofing marketing company</a>, and for budgeting, <a href="/guides/roofing-marketing-budget">how much a roofing company should spend on marketing</a>.</p>

<h2>How long does roofing SEO take?</h2>
<table>
<thead><tr><th>Work</th><th>When you usually see it</th></tr></thead>
<tbody>
<tr><td>Fixing your Google profile (category, services, photos, hours)</td><td>Weeks</td></tr>
<tr><td>Answering or texting back every call</td><td>Right away: you stop losing callers you already have</td></tr>
<tr><td>New service, material and cost pages ranking</td><td>A few months</td></tr>
<tr><td>Project pages and wider town reach</td><td>Several months, building as you add jobs</td></tr>
<tr><td>Reviews</td><td>They add up for as long as you keep asking</td></tr>
</tbody>
</table>
<p>That's why timing matters: pages you start in winter are what rank in spring storm season.</p>

<h2>Red flags when you hire a roofing SEO company</h2>
<ul>
<li><strong>"Guaranteed #1 on Google."</strong> Nobody controls the rankings, and the searcher's location alone changes who shows first.</li>
<li><strong>Keywords stuffed into your business name</strong> ("Smith Roofing Roof Repair Hail Damage [City]"). It breaks Google's profile rules and can get the listing suspended.</li>
<li><strong>Fake addresses or a profile in every storm town.</strong> Same risk, bigger fall.</li>
<li><strong>Dozens of copy-paste town pages</strong> in the first month.</li>
<li><strong>Reports full of rankings and traffic but never calls, inspections or signed roofs.</strong></li>
<li><strong>A 12-month contract with no exit,</strong> or an agency that owns your website or Google profile instead of you.</li>
<li><strong>Buying reviews, or asking only happy customers.</strong></li>
</ul>

<h2>Roofing SEO you can do yourself this month</h2>
<ol>
<li>Check your Google Business Profile: your real business name only, "Roofing contractor" as the primary category, every service listed, accurate hours.</li>
<li>Set your service areas to the towns you want, up to 20.</li>
<li>Upload 10 real photos: crew, trucks, a tear-off, a finished ridge line, a clean driveway.</li>
<li>Split your services page into separate repair, replacement, inspection and storm damage pages.</li>
<li>Write a cost page with the factors above and your real ranges.</li>
<li>Text every customer from the past year a direct link to leave a Google review, once, the same way for everyone. See <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get Google reviews for roofers</a>.</li>
<li>Turn on a missed-call text-back before storm season, so the calls your SEO brings in don't go to voicemail.</li>
</ol>

<h2>How we do roofing SEO</h2>
<p>${OWNER_RUN} For roofers we manage your Google Business Profile (you own it, we manage it), build service, material, storm and project pages for the towns you want, ask every customer for a Google review and text back every missed call. Our local SEO is {{PRICE:seo}}, and the two smaller plans are month to month. We've done the review side for a roofer before: <a href="/results/presidential-roofing">Presidential Roofing went from 27 to 43 Google reviews in 20 days</a>.</p>
<p>Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see our <a href="/marketing/roofing">roofing marketing plan</a> and <a href="/services/local-seo">local SEO service</a>. For the website side, read <a href="/guides/roofing-website-cost">what a roofing website costs</a>.</p>
`,
    faq: [
      ["What is roofing SEO?", "Roofing SEO is the work that gets a roofing company found on Google: in the map results for repair and leak searches in its towns, and in the regular results for research searches like roof replacement cost, metal roofing and hail damage inspections. It covers your Google Business Profile, a page for each service and roof type, project pages, reviews and local mentions."],
      ["How much does SEO cost for a roofing company?", "No survey covers roofers alone. Across home services, Hook Agency's 2026 guide puts SEO at $1,000 to $3,500 a month, and WebFX's October 2026 guide puts retainers at $1,000 to $5,000. Roofing sits toward the higher end in competitive and storm-prone markets. Ours is listed on our pricing page, month to month."],
      ["How long does roofing SEO take to work?", "Profile fixes, photos and answering every call can help within weeks. New service and cost pages usually take a few months to rank, and project pages and reviews keep building for as long as you add them."],
      ["Should a roofer have a page for every city?", "No. Build pages only where you have real substance: jobs, photos and reviews from that town. Project pages for real jobs work better than town pages with the name swapped, which Google treats as doorway pages."],
      ["What keywords should a roofing company target?", "Start with the jobs you want most: roof replacement, roof repair, roof leak repair, roof inspection, hail or storm damage, and each roof type you install, with \"near me\" and your towns. Add a cost page for \"how much does a new roof cost\" and your own name plus \"reviews\"."],
      ["Do roofers need a separate page for storm damage?", "Yes, and keep it live all year. Storm searches jump overnight after hail or wind, and a page written the day after won't rank in time. Keep it factual and don't promise claim outcomes."],
      ["Is roofing SEO better than buying leads?", "They do different jobs. Shared leads bring calls right away but are sold to several roofers at once. SEO takes months to build, but the calls it brings come to you alone and keep coming. Many roofers run both, then cut the leads that cost the most per signed roof."],
    ],
  },

  // ------------------------------------------------------------------ 2. ROOFING CANVASSING FOLLOW-UP
  {
    slug: "roofing-canvassing-follow-up",
    path: "/guides/roofing-canvassing-follow-up",
    title: "Roofing Canvassing: Turn Door Knocks Into Signed Roofs",
    description: "Roofing canvassing that closes: the rules to check first, what to capture at the door, getting permission to text, a follow-up sequence and reviews to show neighbors.",
    h1: "Roofing canvassing follow-up: how to turn door knocks into signed roofs",
    lede: "Door knocking still works for roofers, especially after a storm and around a job you just finished. Where most canvassing falls apart is the next day: the homeowner said \"maybe, after the adjuster comes\", the rep wrote the number on a notepad, and nobody followed up. This guide covers the rules to check before you knock, what to capture at the door, how to get permission to text, a follow-up sequence that matches how roof decisions get made, and how to make your reviews do some of the selling.",
    eyebrow: "Roofing marketing", readMinutes: 11, article: { date: DATE },
    ctaTitle: "See how your roofing company looks to the neighbors you knock",
    content: `
<div class="callout"><p><strong>Short version:</strong> check your city's solicitor rules and give the federal cancellation notice on any sale signed at the door. At every good conversation, capture the name, address, phone, what's wrong with the roof, where the insurance claim stands and whether they agreed to texts. Put it in the company CRM the same day, not on the rep's phone. Then follow up on the homeowner's timeline (inspection, adjuster, decision) for weeks, not days. Knock the blocks around every finished roof, and show neighbors your recent Google reviews.</p></div>

<h2>Why most door-knock leads die after the first conversation</h2>
<p>A good knock ends with a soft yes: "come back after the adjuster", "let me talk it over at home", "maybe in the spring". None of those are no. They're a decision that takes weeks, and roof decisions usually do. The roofer who signs the job is often not the one who knocked first. It's the one who was still in touch when the homeowner was ready.</p>
<p>The usual failures are simple: the lead lives in one rep's phone or notebook, nobody owns the follow-up, the office doesn't know the adjuster meeting is Thursday, and the rep who knocked quits in July and takes 200 half-warm homeowners with them. Fixing that is a process problem, not a sales-script problem.</p>

<h2>Before you knock: the rules to check</h2>
<ul>
<li><strong>Your city's solicitor rules.</strong> Many cities and towns require a permit or registration for door-to-door sales, set hours when you can knock, and honor "no soliciting" signs. Some HOAs ban it outright. Call the city clerk in each town you plan to work before the crew shows up, especially in storm towns you haven't worked before.</li>
<li><strong>The federal 3-day cancellation notice.</strong> ${FTC_COOLING()} (FTC page updated September 2025) gives buyers until midnight of the third business day to cancel most sales of $25 or more made at their home, and requires the seller to tell them about that right and hand over two copies of a cancellation form with a dated contract or receipt. There are exceptions, including some emergency repairs and repairs the homeowner asked you to come out for, so have your contract reviewed. Many states add their own home-solicitation rules on top.</li>
<li><strong>Insurance promises.</strong> Don't promise a homeowner the claim will be approved, that the roof will be "free", or that you'll cover the deductible. Deductible offers are illegal in a number of states and can amount to insurance fraud. Check your state's rules before anyone says a word about money at the door.</li>
<li><strong>Your reputation in the neighborhood.</strong> After a storm, homeowners are already wary of out-of-town crews. A branded shirt, a truck with your name, a leave-behind with your local address and a phone that gets answered all separate you from the storm chasers they've been warned about.</li>
</ul>

<h2>What to capture at the door</h2>
<p>Every conversation that isn't a hard no should produce a lead record with enough detail that anyone in your office could pick it up. Keep it to what you'll actually use:</p>
<table>
<thead><tr><th>Field</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Name, address, phone</td><td>The basics. Confirm the spelling and read the number back.</td></tr>
<tr><td>Permission to text (yes or no)</td><td>Asked out loud and recorded, with the date. See the next section.</td></tr>
<tr><td>What's going on with the roof</td><td>Leak, missing shingles, hail marks, age, "just curious". It decides what you send next.</td></tr>
<tr><td>Insurance status</td><td>No claim, claim filed, adjuster scheduled (date), approved, denied. Roof jobs move on this timeline.</td></tr>
<tr><td>Who decides</td><td>A spouse, a landlord, an out-of-town owner. Follow up with the person who signs.</td></tr>
<tr><td>Next step and date</td><td>"Inspection Tuesday 4pm" or "call after adjuster on the 14th". No next step means no follow-up.</td></tr>
<tr><td>Photos</td><td>If you inspect on the spot, attach the photos to the lead. They're the best follow-up you have.</td></tr>
<tr><td>Rep and source</td><td>Who knocked, which neighborhood, which storm. You can't work out cost per signed roof without it.</td></tr>
</tbody>
</table>
<p>Canvassing apps like SalesRabbit or Spotio, and roofing software like AccuLynx, JobNimbus or Roofr, can capture this on a map. What matters is that it ends up in one company system the same day, with an owner and a next step, not that you use a particular app.</p>

<h2>Getting permission to text</h2>
<p>Homeowners answer texts far more readily than calls from numbers they don't know, so permission to text is worth asking for at every door. Ask it plainly ("Is it OK if we text you to set up the inspection and follow up after?") and record the answer with the date.</p>
<p>There's a difference between texting someone about an inspection they booked and adding them to promotional texts. For marketing messages, get clear written permission, keep a record of it, and send from a properly registered business number: carriers now require business texting to be registered, which we explain in <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC for contractors</a>. Every text should name your company and honor "STOP". Texting laws vary by state, so ask your attorney to check your consent wording once and then use it everywhere.</p>

<h2>A follow-up sequence that matches how roofs get sold</h2>
<p>Most roof decisions follow the same steps: inspection, insurance (sometimes), then a decision, often with someone else in the house weighing in. Space your follow-up to match, and stop the moment they reply or sign. Here's a sequence to adapt for a homeowner who agreed to texts:</p>
<table>
<thead><tr><th>When</th><th>What to send</th></tr></thead>
<tbody>
<tr><td>Same day as the knock</td><td>"Hi [Name], it's [Rep] from [Company], we met at your door today. Here's my number for when you're ready for the inspection. Photos of the roofs we did on [Street] are here: [link]."</td></tr>
<tr><td>Day before the inspection</td><td>A reminder with the time and who's coming.</td></tr>
<tr><td>Same day as the inspection</td><td>The photos you took and what you found, in plain words. Say whether it's a repair, a replacement or "nothing to worry about yet".</td></tr>
<tr><td>Day after the adjuster visits</td><td>"How did the adjuster meeting go? Happy to go over their report with you."</td></tr>
<tr><td>3 to 5 days after the estimate</td><td>A check-in that answers the usual question: timeline, material choice or financing.</td></tr>
<tr><td>2 weeks later</td><td>Recent reviews from their neighborhood, or a finished roof nearby.</td></tr>
<tr><td>30 days later, then quarterly</td><td>A short "still here if you need us" note. Many replacements happen a season later.</td></tr>
<tr><td>After the next storm</td><td>"We're inspecting roofs in [Area] after this week's hail. Want us to take a look at yours?"</td></tr>
</tbody>
</table>
<p>For more wording, see our <a href="/guides/roofing-estimate-follow-up">roofing estimate follow-up texts</a> and <a href="/guides/revive-old-roofing-estimates">how to revive old roofing estimates</a>. The point is that nobody has to remember: the CRM sends each one on schedule and pauses when the homeowner answers.</p>

<h2>Let your reviews knock with you</h2>
<p>The homeowner at the door is wondering one thing: are you a real local company? Show them, don't tell them:</p>
<ul>
<li><strong>Recent Google reviews from nearby streets,</strong> pulled up on the rep's phone, and a QR code on the leave-behind that opens your Google reviews.</li>
<li><strong>A review request after every finished roof.</strong> The more recent reviews you have, the easier the next door gets. Ask every customer, the same way, without offering anything in exchange. See <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get Google reviews for roofers</a>.</li>
<li><strong>Photos of a roof on the same street,</strong> with the homeowner's permission.</li>
</ul>

<h2>Work the block around every finished roof</h2>
<p>The easiest doors to knock are the ones next to a job you just finished. The neighbors watched the dumpster arrive and the crew clean up, and their roof is usually the same age and took the same weather. Before the job, leave a short note at the five or ten houses on each side ("We're replacing the roof at [address] next Tuesday; sorry for the noise, and here's who to call if you'd like yours checked"). After the job, ask the homeowner if you can put a yard sign out for a couple of weeks, and knock the same houses again.</p>
<p>It's lower pressure than cold knocking, and the conversation starts with proof. We explain why this tends to be one of the cheapest roofing lead sources in <a href="/guides/roofing-leads-without-angi">roofing leads without Angi or HomeAdvisor</a>.</p>

<h2>The hand-off: rep, office, project manager</h2>
<ul>
<li><strong>The rep owns the relationship</strong> until the contract is signed, and gets credit for the job however long it takes.</li>
<li><strong>The office owns the schedule:</strong> inspections, adjuster dates and the follow-up texts. If a rep leaves, the leads stay.</li>
<li><strong>The project manager owns the job</strong> from signing to final walkthrough, and the review request goes out when they mark it done.</li>
<li><strong>The owner looks at one number each month:</strong> signed roofs per neighborhood and per rep, against what the canvassing cost.</li>
</ul>

<h2>Where we fit</h2>
<p>${OWNER_RUN} We don't knock doors. We set up and run what happens after the knock: a CRM where every door-knock lead lands with a next step, the follow-up texts on the homeowner's timeline, review requests after every finished roof, and a missed-call text-back so the homeowner who calls the number on your door hanger never hits voicemail. The CRM with automations is {{PRICE:crm}}, and the two smaller plans are month to month. See <a href="/marketing/roofing/crm-automation">CRM and automations for roofers</a> and our <a href="/marketing/roofing">roofing marketing plan</a>.</p>
`,
    faq: [
      ["Does door knocking still work for roofers?", "Yes, especially after a storm and around jobs you just finished. What usually fails is the follow-up: most homeowners need weeks to decide, and the lead is lost if it lives only in one rep's phone."],
      ["Do roofers need a permit to go door to door?", "Often, yes. Many cities and towns require a solicitor permit or registration, limit the hours you can knock and honor no-soliciting signs, and some HOAs ban it. Check with the city clerk in each town before your crew knocks there."],
      ["Do homeowners have 3 days to cancel a roofing contract signed at the door?", "Under the FTC's Cooling-Off Rule, buyers generally have until midnight of the third business day to cancel sales of $25 or more made at their home, and the seller must give them a cancellation form. There are exceptions, and many states add their own rules, so have your contract reviewed."],
      ["Can I text homeowners I met while canvassing?", "Ask at the door and record the answer. Texts about an inspection they booked are different from promotional texts. For marketing messages, get clear written permission, keep a record, send from a registered business number and honor STOP. Have an attorney check your consent wording."],
      ["How long should a roofer follow up after a door knock?", "Longer than most do. Follow the homeowner's timeline: inspection, adjuster, estimate, then decision. A short check-in a month later and after the next storm catches the many homeowners who replace a season later. Stop as soon as they reply or say no."],
      ["What's the best way to get leads from a finished roofing job?", "Leave notes at the neighboring houses before the job, ask for a yard sign and a Google review after it, and knock the same houses again once the roof is done. The neighbors have seen your crew and usually have a roof the same age."],
    ],
  },

  // ------------------------------------------------------------------ 3. COMMERCIAL ROOFING MARKETING
  {
    slug: "commercial-roofing-marketing",
    path: "/guides/commercial-roofing-marketing",
    title: "Commercial Roofing Marketing: How to Win Property Managers",
    description: "Commercial roofing marketing: who buys, the pages and proof property managers check, getting on bid and vendor lists, maintenance programs and long follow-up.",
    h1: "Commercial roofing marketing: how to get on bid lists and win property managers",
    lede: "Commercial roofing isn't residential roofing with bigger roofs. The buyer is a property manager, facility manager or building owner who manages risk, budgets a year ahead and often needs three bids. They want a vendor who answers a leak call at night, shows up with insurance paperwork and sends a written report. This guide covers who buys, what they check before they call, how to get on bid and vendor lists, why maintenance programs are the best lead source, and how to follow up across a sales cycle that can run for months.",
    eyebrow: "Roofing marketing", readMinutes: 11, article: { date: DATE },
    ctaTitle: "See how your roofing company shows up for commercial searches",
    content: `
<div class="callout"><p><strong>Short version:</strong> commercial buyers want proof that you're safe, insured and organized. Give them commercial pages for each roof system you install, case pages with the building type and size, a clear leak-response promise and a maintenance program. Get on property managers' vendor lists and public bid lists. Then follow up for months, timed to their budget cycle, because the inspection you do this spring is the replacement you bid next year.</p></div>

<h2>Who buys commercial roofing, and what they care about</h2>
<table>
<thead><tr><th>Buyer</th><th>What they care about</th><th>How they usually find roofers</th></tr></thead>
<tbody>
<tr><td>Property managers (retail, office, apartments)</td><td>Fast leak response, clear reports for owners, staying in budget, insurance paperwork on file</td><td>Their approved vendor list, referrals from other managers, Google when a leak can't wait</td></tr>
<tr><td>Facility managers (warehouses, plants, hospitals)</td><td>No disruption to operations, safety on site, long-term planning</td><td>Existing vendors, bids, contractors their peers recommend</td></tr>
<tr><td>Building owners and investors</td><td>Cost over the life of the roof, warranties, resale value</td><td>Their property manager, referrals, Google</td></tr>
<tr><td>HOA and condo boards</td><td>Fair bids, communication with residents, staying on schedule</td><td>Management company, referrals, Google reviews</td></tr>
<tr><td>General contractors</td><td>Schedule, price, prequalification paperwork</td><td>Their sub list and prequalification</td></tr>
<tr><td>Schools, churches, cities</td><td>Process, compliance, documentation</td><td>Public bids and procurement portals</td></tr>
</tbody>
</table>
<p>Most commercial work comes through relationships and lists, not a single search. But almost every one of these buyers will look you up before they pick up the phone, so your website and Google profile still decide whether you make the shortlist.</p>

<h2>Why residential marketing doesn't carry over</h2>
<ul>
<li><strong>Longer cycles.</strong> A replacement may be budgeted a year ahead and bid against two or three roofers.</li>
<li><strong>More than one decision-maker.</strong> The manager who calls you isn't usually the one who approves the spend. They need something to forward: a report, photos and a clear scope.</li>
<li><strong>Repair and maintenance come first.</strong> The leak call and the inspection are how you earn the right to bid the replacement.</li>
<li><strong>Paperwork is part of the sale.</strong> Certificates of insurance, safety programs, licenses and warranties are checked before price.</li>
</ul>

<h2>The pages a commercial roofer needs</h2>
<p>Commercial searches are specific: "commercial roofing contractor [city]", "flat roof repair", "TPO roof installation", "commercial roof leak repair", "roof coating contractor", "commercial roof inspection". Each roof system you install deserves its own page, written for a manager rather than a homeowner:</p>
<ul>
<li><strong>A page per system:</strong> TPO, EPDM, PVC, modified bitumen, built-up, standing seam metal, coatings. Where each makes sense, expected life, what affects cost and the warranties you can offer.</li>
<li><strong>Leak repair and emergency response:</strong> how fast you usually respond, whether someone answers at night and on weekends, and what you do on the first visit (temporary repair, photos, a written scope).</li>
<li><strong>Inspections and maintenance programs:</strong> what you check, how often, and what the owner gets afterwards.</li>
<li><strong>Case pages from real jobs:</strong> building type, roof size, system, what you found, how you worked around tenants or operations, and photos. A manager wants to see a building like theirs.</li>
<li><strong>A "for property managers" page:</strong> how to add you as a vendor, the paperwork you can send that day, and how you report back.</li>
</ul>
<p>Keep the residential and commercial sides clearly separate on your site, so a homeowner doesn't land on TPO specs and a facility manager doesn't land on shingle colors. For the full site picture, see <a href="/guides/roofing-seo">roofing SEO</a>.</p>

<h2>Your Google Business Profile still matters</h2>
<p>When a manager has water coming through a ceiling tile at 9pm, they search. ${CATEGORIES()} says to pick as few categories as possible and keep them as specific as possible. "Roofing contractor" stays the primary category for most roofers. Check Google's category search for the closest match to your commercial work, and if there isn't one, list each commercial service (flat roof repair, TPO installation, coatings, roof maintenance programs) in the services section with a short description. Add photos of commercial jobs, not just houses, and keep your hours honest: if you answer leak calls at night, say so; if you don't, don't list 24 hours.</p>
<p>Ask commercial clients for Google reviews too. Property managers review vendors like anyone else, and a review that says "responded within two hours to a leak over our tenant's server room" is exactly what the next manager is looking for. Ask every client the same way, and never offer anything in exchange. See <a href="/guides/roofing-review-management">roofing review management</a>.</p>

<h2>The proof property managers check before price</h2>
<ul>
<li><strong>Certificates of insurance,</strong> ready to send the day they ask, with the coverage their management company requires.</li>
<li><strong>A written safety program</strong> and how your crews work around tenants and the public.</li>
<li><strong>Licenses</strong> for each state and city you work in.</li>
<li><strong>Manufacturer certifications you actually hold,</strong> and the warranties they let you offer.</li>
<li><strong>References</strong> from other managers, with permission to share.</li>
<li><strong>A sample inspection report,</strong> so they can see what they'd be forwarding to the owner.</li>
</ul>
<p>Put a short version of all of this on your "for property managers" page. Managers who can check your paperwork before they call are more likely to call.</p>

<h2>Getting on bid and vendor lists</h2>
<ul>
<li><strong>Property management companies.</strong> Most keep an approved vendor list, and many manage it through a vendor portal or a compliance service that checks your insurance and licenses. Ask each management company in your area how to get added, then keep your paperwork current so you don't drop off.</li>
<li><strong>Public bids.</strong> Cities, counties, school districts and universities post roofing bids on their procurement pages. Register as a vendor with the ones in your area and set alerts for roofing.</li>
<li><strong>General contractors.</strong> Ask commercial GCs in your market for their subcontractor prequalification, and fill it out before they need you.</li>
<li><strong>Local associations.</strong> Property management and building owner associations in your area are where managers meet vendors in person.</li>
</ul>

<h2>Maintenance programs: the best commercial lead source</h2>
<p>A maintenance program (an inspection once or twice a year, with a report and a list of small repairs) gives a manager a reason to say yes to you without a big decision. It also puts you on the roof before anyone else when it's time to replace. Price it simply, write up what each visit includes, and send a clear report with photos every time. The repairs you find become work, and the replacement you flag two years out becomes the bid you're already positioned to win.</p>

<h2>Follow up for months, timed to their budget</h2>
<p>Commercial roof decisions often wait for next year's budget. Ask every manager when their budget is set, and put a reminder in the CRM to send your report and a replacement estimate before then. Between now and then:</p>
<ul>
<li>After every inspection: the report, photos and what needs doing this year versus next.</li>
<li>After every bid: a check-in a week later, then monthly until they decide.</li>
<li>Before budget season: "Here's the updated estimate for [building] for next year's budget."</li>
<li>After a storm: a note offering to check their roofs before tenants report leaks.</li>
<li>A short email a few times a year to managers who agreed to hear from you, with a recent case page.</li>
</ul>
<p>A CRM keeps every building, manager, report and bid in one place, so the follow-up happens even when your estimator is on a roof. See <a href="/marketing/roofing/crm-automation">CRM and automations for roofers</a>.</p>

<h2>Answer the leak call, every time</h2>
<p>For a manager, the vendor who answers at 9pm becomes the vendor they call first next time. If you can't staff the phone at night, an <a href="/marketing/roofing/ai-answering-service">AI answering service for roofers</a> can take the details, tell the caller what happens next and text your on-call person, and a <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> catches anyone who hangs up.</p>

<h2>Where we fit</h2>
<p>${OWNER_RUN} For roofers doing commercial work we build commercial service and case pages, manage your Google Business Profile, ask every client for a Google review, run the CRM and follow-up timed to each manager's budget, and answer or text back every call. We offer {{PRICE:plans}}. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> or see our <a href="/marketing/roofing">roofing marketing plan</a>.</p>
`,
    faq: [
      ["How do roofers get commercial roofing jobs?", "Mostly through relationships and lists: property managers' approved vendor lists, public bids, general contractors' subcontractor lists and referrals. Inspections and maintenance programs are the usual way in, because they put you on the roof before the replacement is bid. Your website and Google profile decide whether you make the shortlist."],
      ["What do property managers look for in a roofing contractor?", "Fast response to leaks, certificates of insurance and licenses ready to send, a safety program, clear written reports they can forward to the owner, references from other managers, and reasonable bids that stay on budget."],
      ["Should a commercial roofer have a separate website?", "Not usually. Separate sections work: commercial pages for each roof system, maintenance programs and leak response, plus case pages, kept clearly apart from the residential pages. A separate site only makes sense if commercial is a different brand."],
      ["Do Google reviews matter for commercial roofing?", "Yes. Managers look you up before calling, especially for urgent leaks. Ask every commercial client for a review the same way you ask homeowners, and never offer anything in exchange."],
      ["What's the best lead source for commercial roofers?", "Maintenance programs. A yearly or twice-yearly inspection with a written report is an easy yes for a manager, turns into repair work, and positions you to bid the replacement when it's due."],
      ["How long is the sales cycle for commercial roofing?", "Often months, and replacements are frequently budgeted a year ahead. Ask when the budget is set and send an updated estimate before then. Repairs and leak calls move much faster."],
    ],
  },
];
