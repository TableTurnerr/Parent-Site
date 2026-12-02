// Landscaping "blueprint" guides, batch C: quotes that go quiet, old quotes, and the winter slow season (added 2026-12-02).
// Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow season), rewritten for
// landscaping. Landscaping quotes come in three kinds with different clocks: small one-off jobs (cleanups, mulch) that get
// decided in days, maintenance agreements that get decided before the first mow, and design-build projects (patios, walls,
// plantings, lighting) that take weeks. Example inputs match the free tools' landscaping preset in app/lib/trade-presets.ts
// ($1,500 average job, 30 calls a week, 35% close rate, spring rush 2.5x), all labeled as examples. Sibling pages are linked,
// not repeated: how-to-follow-up-on-an-estimate (generic five-touch schedule), landscaping-marketing-ideas (channels ranked by
// cost per booked job), how-to-sell-maintenance-plans, win-back-past-customers, plus landscaping-a.mjs and landscaping-b.mjs.
//
// Queries targeted and intent:
// 1. landscaping-estimate-follow-up: "how to follow up on a landscaping estimate", "landscaping quote follow up text",
//    "customer not responding after landscape design quote", "landscaping close rate", "how to close more landscaping bids".
//    Intent: an owner whose quotes go quiet wants a sequence per job type and the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=landscaping.
// 2. revive-old-landscaping-estimates: "old landscaping quotes", "unsold landscaping estimates", "landscaping lead
//    reactivation", "turn one-time lawn customers into contracts". Intent: an owner with 6-24 month old quotes and one-time
//    cleanup customers wants to work the list at the right season without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=landscaping.
// 3. landscaping-slow-season-marketing: "landscaping slow season", "what do landscapers do in winter", "landscaping winter
//    marketing", "landscaping off season ideas". Intent: an owner wants a November-April plan that keeps cash coming and
//    fills the spring schedule. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: LawnStarter landscaping cost page (updated October 5, 2026: professional landscaping averages
// $1,400-$1,660; landscape design $1,390-$6,850; patios $8-$24 per sq ft; retaining walls $3,500-$9,400; shrub planting
// $25-$230 each; yard cleanup $216-$462). LawnStarter lawn mowing price page (updated December 1, 2026: $58 average per
// visit, $44-$71 typical; mowing seasons about 24 weeks Northeast, 26 Midwest, 34 West/Northwest, 45 Southeast, 46 Southwest).
// NALP's The Edge blog, "Dialing in sales" by Jill Odom (February 20, 2025: a rep closing one bid in eight next to teammates
// closing one in three; Bella Terra Landscapes cut at least 40% of wasted lead time by qualifying on the phone; advice to ask
// quiet leads whether they're still considering partners). SingleOps press release on PRWeb (January 30, 2020: landscaping
// and tree care proposals sent by its users in 2018-2019 accepted 63% of the time on average; vendor platform data;
// corrected from 64% on fact-check 2026-12-02). Houzz "10 Outdoor Remodeling
// Trends to Know for 2026" (June 2, 2026; 2026 U.S. Houzz Outdoor Trends Study, 1,191 users, April 25-May 6 2026: 71% hired
// a pro, up from 65% in 2024; landscape contractors most commonly hired at 26%; plants, shrubs and trees the top upgrade at
// 74%; landscape lighting 80% of lighting upgrades). Jobber Academy "What do landscapers do in the winter?" (updated February
// 2026: 19 winter services; snow removal needs real investment in plows, salters and insurance; most holiday lighting
// customers want lights up by December 1 and down by January 31). 47 CFR 64.1200(c)(1) via Cornell LII (no telephone
// solicitations before 8 a.m. or after 9 p.m. local time). General figures from research/roofer-search-problems-2026-12-02.md
// with their links: ServiceTitan's 16% same-day follow-up (as cited by The Valley Marketing Group), Hatch's 163,212
// campaigns (as reported by Growigami).
// Left out as unverifiable: a neutral, current landscaping close-rate benchmark (only the 2020 SingleOps vendor figure and an
// older trade article; the 2011 article was not used), Angi/HomeAdvisor landscaping averages (pages returned 403), off-season
// revenue figures and vendor holiday-lighting margin claims, and how many homeowners plan outdoor projects in winter.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Landscaping sources (read 2026-12-02)
const LS_COST = (t = "LawnStarter's landscaping cost guide") => A("https://www.lawnstarter.com/blog/cost/landscaping-price/", t);
const LS_MOW = (t = "LawnStarter's mowing price guide") => A("https://lawnstarter.com/blog/cost/lawn-mowing-price", t);
const NALP = (t = "the National Association of Landscape Professionals") => A("https://blog.landscapeprofessionals.org/dialing-in-sales-leveraging-data-to-win-more-bids-and-improve-closing-rates/", t);
const SINGLEOPS = (t = "SingleOps, a landscaping software company") => A("https://www.prweb.com/releases/singleops_report_reveals_green_industry_economic_benchmarks/prweb16869424.htm", t);
const HOUZZ = (t = "the 2026 Houzz Outdoor Trends Study") => A("https://www.houzz.com/magazine/10-outdoor-remodeling-trends-to-know-for-2026-stsetivw-vs~185305660", t);
const JOBBER_WINTER = (t = "Jobber's list of winter landscaping services") => A("https://www.getjobber.com/academy/landscaping/what-do-landscapers-do-in-the-winter/", t);
const CFR_HOURS = (t = "federal telemarketing rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);
// General (from research/roofer-search-problems-2026-12-02.md)
const SAME_DAY = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/ai-follow-up-unsold-estimates-contractors/", t);
const HATCH = (t = "Growigami") => A("https://growigami.com/blog/how-to-follow-up-on-an-estimate", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and other software, QuickBooks included, connects through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "landscaping-estimate-follow-up",
    path: "/guides/landscaping-estimate-follow-up",
    title: "Landscaping Estimate Follow-Up: Texts That Win the Job",
    description: "How to follow up on a landscaping estimate: separate schedules for cleanups, mowing agreements and design-build, texts to copy, and the close-rate math.",
    h1: "How to follow up on a landscaping estimate (cleanups, mowing contracts and design-build)",
    lede: "Follow up on a landscaping estimate at the speed the customer decides: a spring cleanup quote within hours and done in three days, a mowing agreement before your first cut, and a patio or planting design over about three weeks. Every touch should give them something, like photos, a phasing option or a real start date, and stop the moment they reply. On 40 estimates a month at a $1,500 average job, 5 more points of close rate is $3,000 a month.",
    eyebrow: "Landscaping sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your landscaping quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> landscaping quotes are three different sales. Small one-off jobs (cleanups, mulch, aeration) get decided in days, so text the same day, call the next day and send one last text on day 3. Mowing and maintenance agreements get decided before the season starts, so finish your follow-up before your first mow date. Design-build jobs (patios, retaining walls, plantings, lighting) take weeks: seven touches over about three weeks with photos, a phasing option and a real start date. Stop the moment anyone replies. Example: 40 estimates a month at $1,500, closing 40% instead of 35%, is 2 more jobs and $3,000 more a month.</p></div>

<p>A landscaping quote that goes quiet is usually not a no. The homeowner is waiting on a second bid, waiting on the HOA to approve the plan, waiting for a spouse to agree on the patio size, or simply busy. In the spring rush you're busy too, and quotes sit until someone else gets the job.</p>

<p>For a plain schedule that works in any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has five messages. This page is the landscaping version: three kinds of quotes, three clocks, and the questions landscaping customers actually ask.</p>

<h2>Why do customers stop responding after a landscaping estimate?</h2>
<ul>
<li><strong>They're comparing bids.</strong> For a patio or a wall, two or three quotes is normal, and the scopes rarely match. One includes base prep and edge restraint, another doesn't say.</li>
<li><strong>The number was bigger than the picture in their head.</strong> They wanted the whole backyard done and the quote showed what that costs.</li>
<li><strong>They need a yes from someone else:</strong> a spouse, a landlord or the HOA's architecture committee.</li>
<li><strong>Timing.</strong> "Let's do it in the fall" or "after we get back from vacation".</li>
<li><strong>Someone else answered first.</strong> On a $300 cleanup, the first company that confirms a date usually wins.</li>
</ul>
<p>${SAME_DAY()} cites a ServiceTitan report finding that only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, but most owners recognize it: follow-up happens on a rainy day, if at all.</p>

<h2>How fast should you follow up on a landscaping quote?</h2>
<table>
<thead><tr><th>Quote type</th><th>Examples</th><th>How fast they decide</th><th>Follow-up schedule</th></tr></thead>
<tbody>
<tr><td>Small one-off job</td><td>Spring or fall cleanup, mulch, aeration, shrub trimming</td><td>Days</td><td>3 touches: day 0, day 1, day 3</td></tr>
<tr><td>Maintenance agreement</td><td>Weekly mowing, seasonal care, fertilizing</td><td>Before the first mow</td><td>4 touches over 2 weeks, ending before your first cut on their street</td></tr>
<tr><td>Design-build project</td><td>Paver patio, retaining wall, new beds and plantings, lighting, irrigation</td><td>Weeks</td><td>7 touches over about 3 weeks</td></tr>
</tbody>
</table>
<p>The prices behind those quotes vary a lot. ${LS_COST()} (updated October 2026) puts professional landscaping at about $1,400 to $1,660 on average, yard cleanup at $216 to $462, landscape design at $1,390 to $6,850 and retaining walls at $3,500 to $9,400. A maintenance agreement is worth a whole season: ${LS_MOW()} puts the average mow at $58 and the Midwest season at about 26 weeks, so one weekly customer there is about 26 × $58 = $1,508 a year, before renewals.</p>

<h2>How much is a better landscaping close rate worth?</h2>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you send 40 estimates a month, your average job is $1,500 and you close 35% today. That's 14 jobs and $21,000 a month.</p>
<p>Lift that to 40%: 40 × 0.05 = 2 more jobs. 2 × $1,500 = <strong>$3,000 more a month</strong>. Over a nine-month season, March to November, that's <strong>$27,000</strong>.</p>
<p>Now the spring rush. If April brings 2.5 times your normal volume, that's 100 estimates, and the same 5 points is 5 more jobs, or <strong>$7,500 in one month</strong>. That's the month follow-up usually falls apart.</p>
<p>That's revenue, not profit. Multiply by your gross margin, and remember a won mowing agreement keeps paying next season if they renew.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs won (of 40 estimates)</th><th>Monthly revenue at $1,500</th><th>Change vs 35%</th></tr></thead>
<tbody>
<tr><td>25%</td><td>10</td><td>$15,000</td><td>-$6,000</td></tr>
<tr><td>30%</td><td>12</td><td>$18,000</td><td>-$3,000</td></tr>
<tr><td>35%</td><td>14</td><td>$21,000</td><td>-</td></tr>
<tr><td>40%</td><td>16</td><td>$24,000</td><td>+$3,000</td></tr>
<tr><td>45%</td><td>18</td><td>$27,000</td><td>+$6,000</td></tr>
</tbody>
</table>
<p>What's normal? There's no good neutral benchmark. ${SINGLEOPS()} reported in 2020 that proposals sent by landscaping and tree care companies on its platform in 2018 and 2019 were accepted 63% of the time on average. That's old data from one vendor's platform. ${NALP()} describes a sales rep closing one bid in eight while teammates closed one in three: a wide spread inside one company. Count your own: quotes sent and quotes signed over the last 90 days, split by the three types above.</p>

<h2>The landscaping follow-up texts, by job type</h2>
<p>Fill in the brackets. Anything that isn't true for your business comes out.</p>

<h3>Small one-off jobs: three touches in three days</h3>
<blockquote class="callout"><p><strong>Day 0:</strong> Hi [first name], it's [your name] with [Company]. Your quote for the spring cleanup at [street] is in your email: beds cleared, edges cut, debris hauled away. I can do [Thursday] or [Saturday]. Want one of those? Reply STOP to opt out of texts.</p></blockquote>
<blockquote class="callout"><p><strong>Day 1 (call, or this voicemail):</strong> Hi [first name], [your name] from [Company] about the cleanup at [street]. Just checking the quote made sense. Call or text me at [number].</p></blockquote>
<blockquote class="callout"><p><strong>Day 3:</strong> Hi [first name], last note from me on the cleanup. Should I hold a spot for you this week or close it out for now?</p></blockquote>

<h3>Maintenance agreements: finish before the first mow</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. We already mow [two] yards on [street], so our first cut there is the week of [date]. Want me to add you to that route? The agreement covers [weekly mowing, edging and blowing], and you can stop anytime with [notice].</p></blockquote>
<p>Only say you mow on their street if you do. It's the strongest line you have: it tells them you're reliable and close by, and it's how you build tight routes. Send one more text a week later and a "should I keep a spot for you?" text before the first mow date.</p>

<h3>Design-build projects: seven touches over about three weeks</h3>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0</td><td>Text</td><td>Confirms the design and quote arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call</td><td>A person to walk through the plan</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>A similar finished project of yours</td></tr>
<tr><td>4</td><td>Day 6</td><td>Text</td><td>How to compare bids line by line</td></tr>
<tr><td>5</td><td>Day 9</td><td>Call</td><td>A phasing option if budget is the issue</td></tr>
<tr><td>6</td><td>Day 13</td><td>Text</td><td>A real start date</td></tr>
<tr><td>7</td><td>Day 20</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<blockquote class="callout"><p><strong>Touch 3:</strong> Hi [first name], here's a patio we finished in [town] last fall, same pavers and about the same size as yours. Seeing it built usually helps more than the drawing. Any questions on the plan?</p></blockquote>
<blockquote class="callout"><p><strong>Touch 4:</strong> If you're comparing patio bids, check that each one lists the base depth, compaction, edge restraint, drainage and the warranty in writing. Happy to go through ours line by line.</p></blockquote>
<blockquote class="callout"><p><strong>Touch 5 (call or voicemail):</strong> If the full plan is more than you want to spend this year, we can split it: the patio and wall now, plantings and lighting next season. Same design, two smaller checks.</p></blockquote>
<p>Phasing keeps the job, and phase two is a warm quote you already own.</p>
<blockquote class="callout"><p><strong>Touch 6:</strong> Hi [first name], we're scheduling installs for [month]. I have the week of [date] open. Want me to hold it while you decide?</p></blockquote>
<blockquote class="callout"><p><strong>Touch 7:</strong> Hi [first name], I don't want to keep bugging you. Should I keep your backyard plan open or close it out for now? Either answer is fine.</p></blockquote>
<p>NALP's article makes the same point about quiet leads: simply ask whether they're still choosing a company for the project. People find "not this year" easier to send than silence, and some reply "actually, can you start in May?"</p>
<p>Why several touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's replies, not signed jobs, and vendor data. No answer at the end? Tag the reason and move them to a long-term list. Our guide to ${A("/guides/revive-old-landscaping-estimates", "reviving old landscaping estimates")} covers what to send next season.</p>

<h2>What not to do when following up on a landscaping quote</h2>
<ul>
<li><strong>No fake deadlines.</strong> "Spring schedule is filling up" only when it is. If your stone supplier really sent a price increase, you can say so.</li>
<li><strong>Don't trash the other bidder.</strong> Compare scope: base prep, plant sizes, warranty.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away</strong> and text during daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts from software on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Save the review ask for later.</strong> Ask after the job is done and the site is clean, send it to your Google profile only, and never offer a discount for it. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "getting more Google reviews as a landscaper")} covers timing.</li>
</ul>

<h2>How do I make landscaping estimate follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager working the quote list every morning beats software nobody opens.</li>
<li><strong>Your landscaping software.</strong> Jobber, LMN, Aspire and SingleOps all track quotes and jobs, and some have follow-up reminders depending on the plan. If your team lives in one, start there. Our ${A("/guides/best-crm-for-landscapers", "best CRM for landscapers guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The right sequence starts when a quote is marked sent, based on its type, and stops the moment the customer replies. It keeps running in April, when nobody in the office has time.</li>
</ol>
<p>The third option is what we set up for landscapers at TableTurnerr: quotes go out from your job software, the follow-up runs in the CRM, and every reply lands in one inbox. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=landscaping", "landscaping estimate follow-up text generator")} writes the texts and voicemail scripts with your business name in them, ready to copy.</p>
<p>In the spring rush, missed calls cost as much as quiet quotes. Our ${A("/guides/landscaping-spring-rush-playbook", "landscaping spring rush playbook")} covers both.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/landscaping/crm-automation", "CRM follow-up automation for landscaping companies")}: quote sequences by job type that stop on a reply, missed-call text-back and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a landscaping estimate?", "The same day. For small jobs like cleanups, text within an hour and offer two dates, because the first company to confirm usually wins. For design-build quotes, text the same day and call the next day."],
      ["How many times should a landscaper follow up on a quote?", "It depends on the job: about three touches in three days for small one-off work, four touches over two weeks for maintenance agreements, and about seven touches over three weeks for patios, walls and plantings. Stop as soon as the customer replies."],
      ["What should I text a customer who went quiet after a landscape design quote?", "Give them something useful: photos of a similar finished project, a checklist for comparing bids, an offer to phase the work over two seasons, or a real start date. At the end, ask whether to keep the plan open or close it out."],
      ["What is a good close rate for landscaping estimates?", "There's no reliable neutral benchmark. SingleOps, a software company, reported 63% of landscaping and tree care proposals accepted on its platform in 2018-2019, and NALP describes reps inside one company ranging from one bid in eight to one in three. Track your own rate by job type over 90 days."],
      ["How do I handle a customer who says the landscaping quote is too expensive?", "Offer to phase the work: the patio or wall this year, plantings and lighting next season. It keeps the job and gives you a warm quote for phase two. Also check the comparison bid covers the same scope."],
      ["Should I follow up on landscaping quotes by text or phone?", "Both. Texts get read quickly and calls get questions answered. Small jobs mostly need texts; design-build projects deserve at least two calls."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-landscaping-estimates",
    path: "/guides/revive-old-landscaping-estimates",
    title: "Revive Old Landscaping Estimates: What to Send and When",
    description: "How to revive unsold landscaping quotes and one-time cleanup customers: who to contact, seasonal texts, phasing offers, texting consent rules and the math.",
    h1: "How to revive old landscaping estimates (and turn one-time customers into contracts)",
    lede: "Your unsold landscaping quotes from the last two years are the cheapest leads you have: you already walked the yard and the homeowner knows your name. Sort the list, drop anyone who said no or opted out, and contact the rest in small batches with one seasonal reason to talk again. If 5% of 200 book a fresh walk-through and you close 40% of those, that's 4 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote from the last two years, plus every one-time customer who never signed a maintenance agreement. Remove anyone who said no, hired someone else, did it themselves, moved or asked not to be contacted. Sort the rest by why they stalled: timing, budget, HOA approval or no reply. Send each group one message tied to the season (spring install dates, fall planting, a patio before summer), follow up once, then stop. Text only people who agreed to texts. Example: 200 contactable quotes × 5% book a walk-through × 40% close × $1,500 = $6,000, or $14,000 if they're $3,500 projects.</p></div>

<p>Every landscaper has a stack of quotes that never closed: the backyard redesign from two springs ago, the retaining wall the customer "needed to think about", the cleanup customer you never offered a mowing agreement. You already paid to get those leads. The yard hasn't changed, except the beds are more overgrown and the slope is still washing out. Many of those homeowners never hired anyone. Nobody followed up.</p>

<p>This page is for quotes that are months old. For quotes you sent this week, use our ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up texts by job type")} instead.</p>

<h2>Which old landscaping quotes are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next season"</td><td>Wanted to wait for spring or fall</td><td>Yes, first</td><td>The season they named, with real dates</td></tr>
<tr><td>Budget</td><td>The full plan was too much</td><td>Yes</td><td>Phase one only, or a smaller version</td></tr>
<tr><td>Waiting on HOA or a spouse</td><td>Approval never came back</td><td>Yes</td><td>"Did the HOA approve the plan?"</td></tr>
<tr><td>One-time cleanup, no agreement</td><td>Never offered, or offered once</td><td>Yes</td><td>A spot on your route for the season</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still thinking about the backyard?"</td></tr>
<tr><td>Hired someone else or did it themselves</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with quotes from 6 to 12 months ago and work back. Someone who got a quote last spring remembers you. Someone from two years ago may need the street name, the project and a photo of the drawing before it clicks.</p>

<h2>What should I say to revive an old landscaping quote?</h2>
<p>One honest reason to get in touch, one question, an easy way out. Don't promise the old price unless you'll honor it: stone, plant and labor costs move, so offer to re-check the quote instead.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] we drew up a plan for your backyard on [street] and you mentioned waiting until spring. We're setting [April] install dates now. Want me to re-check the quote and hold a week for you? Reply STOP to opt out.</p></blockquote>

<h3>The budget or phasing text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your yard last year, the full plan was more than you wanted to spend. We could do it in two parts: the [patio] this spring and the [plantings and lighting] in the fall. Want me to price phase one on its own? Reply STOP to opt out.</p></blockquote>
<p>An honest smaller option earns trust. The homeowner who gets phase one done well usually calls you for phase two, and tells the neighbors.</p>

<h3>The HOA or approval text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last time we talked, the plan for [street] was waiting on the HOA. Did it get approved? If they asked for changes, I'm happy to adjust the drawing. Reply STOP to opt out.</p></blockquote>

<h3>The "join the route" text for one-time customers</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. We did your [spring cleanup] last year. We'll be mowing [three] other yards on [street] this season, starting the week of [date]. Want me to add yours? Weekly or every other week, and you can stop anytime with [notice]. Reply STOP to opt out.</p></blockquote>
<p>Only name neighbors' yards if you really service that street. This is how scattered one-time jobs turn into a tight, profitable route. Our guide to ${A("/guides/how-to-sell-maintenance-plans", "selling maintenance plans")} covers pricing and terms.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of the yard. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>When is the best time to revive old landscaping quotes?</h2>
<table>
<thead><tr><th>When</th><th>Who to contact</th><th>The reason to reach out</th></tr></thead>
<tbody>
<tr><td>January-February</td><td>"Next spring" quotes, one-time cleanup customers</td><td>Spring install dates and route spots before the rush</td></tr>
<tr><td>March-April</td><td>Budget quotes</td><td>Phase one done before summer</td></tr>
<tr><td>Late summer</td><td>Planting and bed quotes</td><td>Fall planting schedule</td></tr>
<tr><td>Fall</td><td>"Next year" design-build quotes</td><td>Design over winter, build first in spring</td></tr>
</tbody>
</table>
<p>The spring rush is the worst time to start this. Send in late winter, while you still have time to answer every reply the same day.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your quote form or agreement had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or leave a door hanger while you're on the street.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} for what you need and why applications get rejected.</li>
<li><strong>Daytime only.</strong> ${CFR_HOURS("Federal telemarketing rules")} bar solicitation calls before 8am or after 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so someone can answer every reply that day. A revived lead who waits three days goes cold again.</li>
<li><strong>Say who you are,</strong> with your company and their street in the first line.</li>
<li><strong>Honor STOP instantly,</strong> in every list and tool you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving old landscaping quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a walk-through × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold quotes from the last two years. Remove the 100 who said no, hired someone else, did it themselves, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a fresh walk-through: 200 × 0.05 = <strong>10 visits</strong>. You close 40% of those (they already know you): 10 × 0.40 = <strong>4 jobs</strong>.</p>
<p>At a $1,500 average job: 4 × $1,500 = <strong>$6,000</strong>. If these are wall and patio quotes at $3,500, the low end of the retaining wall range in ${LS_COST()}: 4 × $3,500 = <strong>$14,000</strong>.</p>
<p>Plus the route: say 150 one-time customers and 6% sign a weekly agreement. That's 9 customers × $1,508 a season (a Midwest-length 26 weeks × the $58 average mow in ${LS_MOW()}) = <strong>$13,572 a season</strong>, and it can renew.</p></div>

<table>
<thead><tr><th>Share who book a walk-through</th><th>Visits (of 200)</th><th>Jobs at 40% close</th><th>Revenue at $1,500</th><th>Revenue at $3,500</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$2,400</td><td>$5,600</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$6,000</td><td>$14,000</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$9,600</td><td>$22,400</td></tr>
</tbody>
</table>
<p>The cost is a few hours of messages and replies plus texting fees. Your numbers will differ: a list of "next spring" quotes behaves differently from a list of budget no's. Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=landscaping", "unsold landscaping estimate calculator")}.</p>

<h2>How do I keep old quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time a quote stalls: timing, budget, approval, unknown.</li>
<li><strong>Schedule touches</strong> for the season the customer named, not a random date.</li>
<li><strong>Offer an agreement after every one-off job.</strong> Cleanup customers are your best route prospects.</li>
<li><strong>Review it monthly:</strong> how many revived, how many signed, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. So can Jobber or LMN, if someone sets the reminders. What breaks it is the spring rush, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for landscapers at TableTurnerr. For the same idea aimed at finished jobs, see ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the seasonal messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/landscaping/email-sms-campaigns", "text and email campaigns for landscapers")}.</p>`,
    faq: [
      ["Is it worth following up on landscaping quotes from a year ago?", "Often, yes. The yard still needs the work and many homeowners never hired anyone. Start with quotes where the customer said they wanted to wait for a season, and skip anyone who said no or hired someone else."],
      ["When should I contact old landscaping leads?", "Tie it to the season they named: January and February for spring installs and mowing routes, late summer for fall planting, and fall for design work you can build first thing in spring. Avoid starting during the spring rush."],
      ["Is it legal to text old landscaping customers?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or leave a door hanger. This is not legal advice."],
      ["How do I turn one-time cleanup customers into maintenance contracts?", "Offer them a spot on a route you already run, with the start date and simple terms. Customers on streets you already service are the most profitable ones to add."],
      ["Should I honor the price on an old landscaping quote?", "Only if you're willing to. Stone, plant and labor costs change, so offer to re-check the quote rather than promise the old number."],
      ["How many old landscaping quotes come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes booking a walk-through, use your own close rate and average job, then track what happens and adjust."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "landscaping-slow-season-marketing",
    path: "/guides/landscaping-slow-season-marketing",
    title: "Landscaping Slow Season Marketing: A Winter Plan That Pays",
    description: "Landscaping slow season marketing: winter services worth adding, design sales for spring, early agreement renewals, reviews and a month-by-month plan.",
    h1: "Landscaping slow season marketing: what to do from November to April",
    lede: "In the landscaping slow season, sell next season before anyone else does: renew maintenance agreements early, design spring projects while you have time, and ask this year's customers for Google reviews. Add winter services only where they fit your crew and equipment, and keep your Google profile active so you're ready when spring searches start.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring routes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> winter is when you have time for the selling you skip in April. Send maintenance renewals in January, before other companies knock on the door. Offer design consultations for spring projects. Ask every customer from this year for a Google review. Revive quotes where the customer said "next spring". Post on your Google profile weekly. Add snow, lighting or pruning work only where it fits your crew. Example: 400 past customers × 5% book a winter design consult × 35% close × $1,500 = $10,500 of spring work booked before the rush.</p></div>

<p>How slow "slow season" gets depends on where you work. ${LS_MOW()} puts the mowing season at about 24 weeks in the Northeast and 26 in the Midwest, against about 45 in the Southeast and 46 in the Southwest. In the North, mowing stops. In the South, winter is quieter but the trucks still run. Either way, the owner who goes dark in December usually spends March chasing leads while the ones who kept going are already booked.</p>

<h2>What do landscapers do in the winter?</h2>
<p>${JOBBER_WINTER()} has 19 ideas. The ones that fit most landscaping companies:</p>
<table>
<thead><tr><th>Winter work</th><th>Good fit if</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Snow removal</td><td>You're in snow country and can staff call-outs at 3am</td><td>Jobber notes it takes real money for plows, salters and insurance, and some winters barely snow</td></tr>
<tr><td>Holiday lighting</td><td>You have crews, ladders and the stomach for heights</td><td>Jobber says most customers want lights up by December 1 and down by January 31, so it's a short window</td></tr>
<tr><td>Dormant pruning, tree and shrub work</td><td>You have the skills and insurance for it</td><td>Bigger trees belong with a certified arborist</td></tr>
<tr><td>Hardscaping</td><td>Your ground isn't frozen solid</td><td>Weather delays; set expectations in writing</td></tr>
<tr><td>Landscape design</td><td>Always</td><td>Charge for design or credit it to the build, your call</td></tr>
<tr><td>Leaf and gutter cleanup</td><td>Late fall and early winter</td><td>Low ticket, so bundle it with an agreement</td></tr>
</tbody>
</table>
<p>Winter services keep good people on the payroll. But the marketing that pays best in winter isn't a new service. It's aimed at the people who already know you.</p>

<h2>How do landscapers get customers in the off season?</h2>

<h3>1. Renew maintenance agreements early</h3>
<p>Your mowing and maintenance customers are next year's revenue. Send renewals in January, with the start date and any price change stated plainly:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Thanks for a great season. We're setting [2027] routes now and your spot on [street] is yours if you want it. First cut is the week of [date], same service, [new price or same price]. Reply YES to keep it or call me with questions. Reply STOP to opt out.</p></blockquote>
<p>Customers who renew in January aren't shopping in March. Our guide to ${A("/guides/how-to-sell-maintenance-plans", "selling maintenance plans")} covers terms, pricing and what to include.</p>

<h3>2. Sell spring projects in winter</h3>
<p>More homeowners are hiring pros for outdoor projects. In ${HOUZZ()}, 71% of homeowners renovating outdoors hired a professional, up from 65% in 2024, and landscape contractors were the most commonly hired at 26%. Plants, shrubs and trees were the top upgrade (74%), and landscape lighting was 80% of lighting upgrades. That's a survey of Houzz users, but it tells you what to pitch.</p>
<p>Winter is when you have time to walk yards, draw plans and price them carefully. Send past customers an offer of a winter design consult for a spring install, and follow every quote with the ${A("/guides/landscaping-estimate-follow-up", "landscaping estimate follow-up sequence")} so nothing sits until March.</p>

<h3>3. Revive quotes that said "next spring"</h3>
<p>Next spring is about to be this spring. Pull every quote from this year where the customer wanted to wait, plus cleanup customers who never signed an agreement. Our guide to ${A("/guides/revive-old-landscaping-estimates", "reviving old landscaping estimates")} has the texts and the consent rules.</p>

<h3>4. Google reviews</h3>
<p>Winter is review season. Go through every job and route customer from this year and ask the ones who were never asked. Send requests to your Google profile only, with no discount or gift in exchange. Fresh reviews help when spring searches start. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "getting more Google reviews as a landscaper")} has the timing and messages.</p>

<h3>5. Google Business Profile posts and photos</h3>
<p>Post every week: a finished patio from the fall, a lighting job at dusk, a crew pruning, a note that spring routes are open. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}.</p>

<h3>6. Build the website pages you'll need in spring</h3>
<p>New pages take time to show up on Google, so winter is when to build them: one page per service and town you want more of, with photos of jobs you actually did there.</p>

<h2>Month-by-month landscaping slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's customers for Google reviews. Finish fall cleanups. Start weekly Google posts.</td></tr>
<tr><td>December</td><td>Plan and sort</td><td>Sort unsold quotes by reason. Draft renewal messages. Run lighting or snow work if you offer it.</td></tr>
<tr><td>January</td><td>Renewals</td><td>Send maintenance renewals with start dates. Offer design consults to past customers.</td></tr>
<tr><td>February</td><td>Book spring</td><td>Contact "next spring" quotes with real install weeks. Offer route spots to one-time customers. Follow up on every new quote.</td></tr>
<tr><td>March</td><td>Get ready for the rush</td><td>Make sure every call gets answered. Refresh Google photos and hours. Second round to quiet quotes.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Build the projects you booked in winter. Ask for a review after each one.</td></tr>
</tbody>
</table>
<p>In the South and Southwest, shift the plan a month earlier and lean harder on reviews and quote follow-up, since your season barely stops. March is when the rush starts for most; our ${A("/guides/landscaping-spring-rush-playbook", "landscaping spring rush playbook")} picks up from there.</p>

<h2>Is winter landscaping marketing worth it? The math</h2>
<div class="callout"><p><strong>Winter bookings = (past customers × share who book a design consult × close rate × average job) + (agreements kept by renewing early × season value)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 400 past customers and 80 maintenance customers from this season.</p>
<p>Design consults: 5% of 400 book one = 20 consults. Close 35% = 7 projects. 7 × $1,500 = <strong>$10,500</strong> of spring work booked before the rush.</p>
<p>Renewals: say an early renewal keeps 8 of the 80 who would otherwise drift to another company. At a Midwest-length season of 26 weekly mows × $58 (LawnStarter's averages) = $1,508 a season each: 8 × $1,508 = <strong>$12,064</strong>.</p>
<p>Reviews: if 10% of the 400 leave a Google review, that's <strong>40 new reviews</strong> heading into spring.</p>
<p>Total booked: $10,500 + $12,064 = <strong>$22,564</strong>, for a few hours of messages and calls. Swap in your own list size, ticket and season length.</p></div>

<h2>What doesn't work in the landscaping off season?</h2>
<ul>
<li><strong>Going completely dark.</strong> Your Google profile goes stale and the spring rush starts without you.</li>
<li><strong>Buying snow equipment on a hunch.</strong> One snowy winter doesn't make the next one snowy.</li>
<li><strong>Deep discounts on spring work.</strong> They train customers to wait for your sale. A guaranteed install week is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>Winter is the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your landscaping company shows up on Google across your service area and how your reviews compare with the companies ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a landscaper asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter campaigns for landscapers: maintenance renewals, past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/landscaping/email-sms-campaigns", "text and email campaigns for landscapers")}.</p>`,
    faq: [
      ["What do landscapers do in the winter?", "Depending on the region: snow removal, holiday lighting, dormant pruning, hardscaping when the ground allows, and design work for spring. The office renews maintenance agreements, asks for Google reviews and follows up on old quotes."],
      ["How do landscaping companies get customers in the off season?", "Mostly from people who already know them: early maintenance renewals, design consults for past customers, quotes where the customer wanted to wait, and referrals. Weekly Google profile posts and new service pages help spring searches."],
      ["When should landscapers send maintenance renewals?", "January works well for most regions: after the holidays and before other companies start marketing for spring. Include the first service date and any price change stated plainly."],
      ["Should a landscaping company stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so going quiet in December shows up as a slow March. Marketing to your own customer list costs little."],
      ["Is snow removal worth adding to a landscaping business?", "It can keep crews working, but it takes real investment in plows, salters and insurance, and snowfall varies a lot from winter to winter. Price it so a light winter doesn't sink you."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every customer from this year and ask the ones who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
