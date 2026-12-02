// Tree service "blueprint" guides, batch C: estimates that go quiet, old estimates, and the winter slow season (added 2026-12-02).
// Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow season), rewritten for
// tree service. What makes tree work different: the tree keeps changing after the estimate (dead trees get more brittle,
// live trees keep growing), insurance rarely pays for a standing tree, neighbors and permits slow decisions down, and the
// winter "slow season" is the best pruning season for many trees, so the problem is demand, not work. Example inputs match
// the free tools' tree-service preset in app/lib/trade-presets.ts ($1,200 average job, 25 calls a week, 40% close rate,
// storm week 3x), all labeled as examples. Sibling pages are linked, not repeated: how-to-follow-up-on-an-estimate (generic
// five-touch schedule), tree-service-marketing-ideas (broad channel list), win-back-past-customers, plus tree-service-a.mjs
// (missed calls, after-hours, storm season, suspended profile) and tree-service-b.mjs (leads without Angi, LSA, budget, ChatGPT).
//
// Queries targeted and intent:
// 1. tree-service-estimate-follow-up: "how to follow up on a tree removal estimate", "tree service estimate follow up text",
//    "customer not responding after tree quote", "tree service close rate", "how to close more tree jobs".
//    Intent: an owner whose removal and trimming quotes go quiet wants a sequence to copy and the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=tree-service.
// 2. revive-old-tree-service-estimates: "old tree service estimates", "unsold tree removal quotes", "tree service lead
//    reactivation", "follow up on old tree quotes". Intent: an owner with 6-24 month old quotes wants to work them at the right
//    time of year without spamming anyone. Magnet: /tools/unsold-estimate-calculator?trade=tree-service.
// 3. tree-service-slow-season-marketing: "tree service slow season", "tree service winter marketing", "what do tree services
//    do in winter", "dormant pruning marketing". Intent: an owner wants a November-April plan that keeps crews working and
//    books spring. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: LawnStarter tree removal price guide (updated October 5, 2026: national average $630, typical
// $385-$1,070; stump removal $175-$516, grinding $158-$450; trimming $315-$700). ArboStar "Where tree service companies
// actually lose money" by Thomas Heathcote (published April 1, 2026, updated October 27, 2026: 61% average estimate-to-job
// conversion from its users' 2025 CRM data; 62.3% small, 65.3% growing, 56.7% large companies; vendor data). Penn State
// Extension "Winter is tree pruning season" (updated November 18, 2024: leaves off shows structure, pests and disease less
// active, winter is arborists' slower season). Wisconsin DNR release (April 3, 2023: don't prune or cut oaks April through
// July; beetles carry oak wilt spores to fresh wounds). University of Maryland Extension emerald ash borer page (updated
// September 4, 2026: tree companies won't climb ash dead more than 6 months; a crane may be needed, raising cost).
// Policygenius "Does homeowners insurance cover tree removal?" (updated May 28, 2024: removal covered when a covered peril
// drops a tree on an insured structure; standard policy up to $1,000 total, $500 per tree; diseased and rotting trees are
// out of pocket). 47 CFR 64.1200 via Cornell LII (no telephone solicitations before 8 a.m. or after 9 p.m. local time).
// General figures from research/roofer-search-problems-2026-12-02.md with their links: ServiceTitan's 16% same-day
// follow-up (as cited by The Valley Marketing Group), Hatch's 163,212 campaigns (as reported by Growigami).
// Left out as unverifiable: Michigan and Minnesota oak wilt pages (403 errors; only Wisconsin's dates are stated), insurer
// pages other than Policygenius (403), a neutral non-vendor tree-service close-rate benchmark, claims that frozen ground
// cuts lawn damage, and any figure for how many homeowners plan tree work in winter.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Tree service sources (read 2026-12-02)
const LS_TREE = (t = "LawnStarter's tree removal price guide") => A("https://www.lawnstarter.com/blog/cost/tree-removal-price", t);
const ARBOSTAR = (t = "ArboStar, a tree service software company") => A("https://arbostar.com/education-hub/where-tree-service-companies-actually-lose-money", t);
const PSU = (t = "Penn State Extension") => A("https://extension.psu.edu/winter-is-tree-pruning-season", t);
const WI_DNR = (t = "the Wisconsin DNR") => A("https://dnr.wisconsin.gov/newsroom/release/71311", t);
const UMD_EAB = (t = "University of Maryland Extension") => A("https://extension.umd.edu/resource/emerald-ash-borer-eab", t);
const PG_TREE = (t = "Policygenius") => A("https://www.policygenius.com/homeowners-insurance/does-homeowners-insurance-cover-tree-removal/", t);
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
    slug: "tree-service-estimate-follow-up",
    path: "/guides/tree-service-estimate-follow-up",
    title: "Tree Service Estimate Follow-Up: 7 Touches That Win Jobs",
    description: "How to follow up on a tree removal or trimming estimate: a 7-touch text and call plan, texts to copy, honest timing reasons, and what a 5-point lift is worth.",
    h1: "How to follow up on a tree service estimate (removals, trimming and stumps)",
    lede: "Follow up on a tree estimate with seven short touches over about two weeks: a text the same day, a call the next day, then texts that show the homeowner what you saw, help them compare bids and offer a real date, ending with a polite \"keep it open or close it out?\" Stop the moment they reply. On 40 estimates a month at a $1,200 example job, every 5 points of close rate is 2 more jobs and $2,400 a month.",
    eyebrow: "Tree service sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your tree estimates followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the same day you leave the estimate, call on day 1, send photos of the tree on day 3, a "how to compare tree bids" text on day 5, a second call on day 7, a real crew date on day 10 and a "keep it open or close it out?" text on day 14. Every touch should answer a question, show the tree or offer a date. Never just "checking in". Stop on any reply. Example: 40 estimates a month at $1,200, closing 45% instead of 40%, is 2 more jobs and $2,400 more a month, about $28,800 a year.</p></div>

<p>A tree estimate that goes quiet is rarely a firm no. The homeowner is waiting on a second bid, waiting to talk to the neighbor whose yard the limbs hang over, checking whether the town needs a permit, or hoping insurance will pay. Some are just hoping the tree holds one more year. Whoever stays in touch with something useful usually gets the job.</p>

<p>For a plain schedule that works in any trade, see our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")}. This page is the tree version: the photos, the bid comparisons, the insurance question and the timing reasons that only apply to trees.</p>

<h2>Why do customers stop responding after a tree removal estimate?</h2>
<ul>
<li><strong>They're collecting bids.</strong> Two or three quotes on a removal is normal, and the prices can be far apart.</li>
<li><strong>They can't compare the bids.</strong> One quote includes stump grinding, hauling the wood and raking up; another just says "remove tree". The cheaper one looks better until someone explains what's missing.</li>
<li><strong>They're waiting on insurance.</strong> Often in vain. Per ${PG_TREE()}, insurance usually pays for removal only when a covered event like wind drops the tree on an insured structure, and a standard policy pays up to $1,000 total and $500 per tree. A dead or rotting tree that's still standing is out of pocket.</li>
<li><strong>A neighbor is involved.</strong> The tree is on the line, or the limbs hang over the fence, and the two households haven't talked yet.</li>
<li><strong>They're hoping it holds.</strong> "It's been leaning for years." This is the group that calls in a panic after the next storm, often to whoever answers first.</li>
</ul>
<p>And most companies don't follow up fast. ${SAME_DAY()} cites a ServiceTitan report finding only 16% of contractors follow up on unsold estimates the same day. That's a vendor quoting a vendor, so treat it as a rough picture, but most tree owners will admit follow-up happens when someone remembers.</p>

<h2>How much is a better tree service close rate worth?</h2>
<div class="callout"><p><strong>Extra revenue a month = estimates a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you write 40 estimates a month, your average job is $1,200 (a removal plus stump grinding, or a few trees trimmed in one visit) and you close 40% today. That's 16 jobs a month.</p>
<p>Lift that to 45%: 40 × 0.05 = 2 more jobs. 2 × $1,200 = <strong>$2,400 more a month</strong>, or <strong>$28,800 a year</strong>.</p>
<p>For reference, ${LS_TREE()} puts a single tree removal at $630 on average nationally, typically $385 to $1,070, with stump grinding $158 to $450 on top. Use your own average ticket.</p>
<p>That's revenue, not profit. Multiply by your own gross margin to see what you keep.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs sold (out of 40 estimates)</th><th>Monthly revenue at $1,200</th><th>Change vs 40%</th></tr></thead>
<tbody>
<tr><td>35%</td><td>14</td><td>$16,800</td><td>-$2,400</td></tr>
<tr><td>40%</td><td>16</td><td>$19,200</td><td>-</td></tr>
<tr><td>45%</td><td>18</td><td>$21,600</td><td>+$2,400</td></tr>
<tr><td>50%</td><td>20</td><td>$24,000</td><td>+$4,800</td></tr>
<tr><td>55%</td><td>22</td><td>$26,400</td><td>+$7,200</td></tr>
</tbody>
</table>
<p>What's normal? ${ARBOSTAR()}, reports a 61% average estimate-to-job conversion across its users' 2025 data: 62.3% for small companies, 65.3% for growing ones and 56.7% for large ones. That's a vendor's figure, and companies count estimates differently (a quote the customer asked for converts better than one you offered a neighbor), so your own number matters more. Count estimates sent and jobs sold over the last 90 days. If it's well under that, follow-up is the cheapest place to look first.</p>

<h2>The 7-touch tree estimate follow-up sequence</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms it arrived, names what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 3</td><td>Text with photos</td><td>What you saw: deadwood, decay, the limb over the roof</td></tr>
<tr><td>4</td><td>Day 5</td><td>Text</td><td>How to compare tree bids</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>Options if price is the problem</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>A real crew date</td></tr>
<tr><td>7</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in. Anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent the estimate for the [oak] in your [back yard]. It includes removal, stump grinding, hauling the wood and cleanup. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 1: a phone call</h3>
<p>Call. People want to hear who will be running a saw over their house. If it goes to voicemail:</p>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the tree estimate on [street]. No rush. I just want to make sure it all makes sense, especially how we'll get the big limbs down without touching the roof. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 3: show them the tree</h3>
<blockquote class="callout"><p>Hi [first name], here are the photos from my visit: the dead limbs over the garage, the cavity at the base and the crack where the two trunks meet. That's why we recommended [removal / a reduction]. Any questions about it?</p></blockquote>
<p>Photos do more than any sales line, and they help the homeowner explain the job to a spouse or the neighbor.</p>

<h3>Touch 4, day 5: help them compare</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing tree bids, check that each one says whether stump grinding, hauling the wood and cleanup are included, and ask for proof of liability and workers' comp insurance. Happy to walk through ours line by line.</p></blockquote>
<p>Only list what you really carry and include. If the job involves a neighbor, add: "If it helps, I can talk to your neighbor about the limbs over their side."</p>

<h3>Touch 5, day 7: second call</h3>
<p>If price was the sticking point, offer real options instead of a discount: the hazardous limbs now and the rest later, leaving the wood for firewood, or grinding the stump in a later visit. A smaller yes beats a lost job.</p>

<h3>Touch 6, day 10: a real date</h3>
<blockquote class="callout"><p>Hi [first name], we have a crew on [street name or nearby area] on [Tuesday]. I could fit your tree in the same day. Want me to hold it?</p></blockquote>
<p>Only send this if the date is real. Fake "last opening" lines get found out on a street where neighbors talk.</p>

<h3>Touch 7, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your tree estimate open or close it out for now? Either answer is fine, and thanks for having us out.</p></blockquote>
<p>This one often gets the reply the other six didn't. Why seven touches? ${HATCH()} reports data from Hatch, a texting software company, across 163,212 campaigns: the best response rate, about 90%, came from seven messages over seven days. That's response, not sold jobs, and it's a vendor's data, but it points the same way as most owners' experience.</p>
<p>No answer after day 14? Don't delete them. Tag the reason (price, timing, neighbor, insurance) and move them to a long-term list. Our guide to ${A("/guides/revive-old-tree-service-estimates", "reviving old tree service estimates")} covers when and how to reach them again.</p>

<h2>What not to say when following up on a tree estimate</h2>
<ul>
<li><strong>No scare tactics.</strong> "That tree could fall on your kids" pushes people away. Show the photo and say plainly what you saw.</li>
<li><strong>Honest timing reasons are fine.</strong> If it's a dead ash, ${UMD_EAB()} notes that tree companies won't climb ash that's been dead more than six months, and a crane may be needed, which raises the cost. That's a real reason not to wait, and you can say so.</li>
<li><strong>Don't promise insurance will pay.</strong> Tell them to ask their agent.</li>
<li><strong>Stop on any reply,</strong> honor STOP right away and text in daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Save the review ask for later.</strong> Ask after the job, once the yard is raked, and only for your Google profile. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "getting more Google reviews for a tree service")} covers timing.</li>
</ul>

<h2>How do I make tree estimate follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager working the open-estimate list every morning beats software nobody opens.</li>
<li><strong>Your tree software.</strong> ArboStar, SingleOps, Arborgold and Jobber all help track estimates and jobs, and some have reminders depending on the plan. If your team already uses one daily, start there. Our ${A("/guides/best-crm-for-tree-service", "best CRM for tree service guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when an estimate is marked sent, texts go out on schedule, call reminders land on the right person and everything stops when the customer replies.</li>
</ol>
<p>The third is what we set up at TableTurnerr: the estimate goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox. Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=tree-service", "tree service estimate follow-up text generator")} writes the full sequence with your business name in it, ready to copy.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/tree-service/crm-automation", "CRM follow-up automation for tree service companies")}: estimate sequences that stop on a reply, missed-call text-back and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a tree removal estimate?", "Send a short text within an hour of leaving the estimate to confirm it arrived, then call the next day. After that, space touches out over about two weeks and stop as soon as the customer replies."],
      ["How many times should a tree service follow up on an estimate?", "About seven touches over two weeks is reasonable: five texts and two calls, each one useful, such as photos of the tree, a bid comparison checklist or a real crew date. Move quiet estimates to a long-term list instead of deleting them."],
      ["What is a good close rate for tree service estimates?", "ArboStar, a tree service software company, reports a 61% average estimate-to-job conversion across its users' 2025 data. That's a vendor figure and companies count estimates differently, so track your own: jobs sold divided by estimates sent over the last 90 days."],
      ["Will homeowners insurance pay for the tree removal I quoted?", "Usually only if a covered event like wind dropped the tree on an insured structure. Policygenius says a standard policy pays up to $1,000 total and $500 per tree, and dead or rotting trees are out of pocket. Tell the customer to confirm with their agent."],
      ["What should I text a customer who went quiet after a tree estimate?", "Give them something: photos of what you saw, a checklist for comparing bids (stump grinding, hauling, cleanup, insurance), a smaller first phase or a real crew date. On day 14, ask whether to keep the estimate open or close it out."],
      ["Is it OK to tell a customer the price will go up if they wait?", "Only if it's true. A dead ash that becomes too brittle to climb and needs a crane is a real reason. An invented deadline is not, and customers talk."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-tree-service-estimates",
    path: "/guides/revive-old-tree-service-estimates",
    title: "Revive Old Tree Service Estimates: Who to Text and When",
    description: "How to revive unsold tree removal and trimming estimates from 6-24 months ago: who to contact, honest reasons to reach out, consent rules and the math.",
    h1: "How to revive old tree service estimates (without spamming anyone)",
    lede: "Your unsold tree estimates from the last 6 to 24 months are cheap leads: you already walked the yard, and the tree is still there, often in worse shape. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason, like dormant pruning season or a storm. If 5% of 200 book a fresh look and you close 40% of those, that's 4 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want us to work your old tree estimate list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold estimate from the last two years. Remove anyone who said no, hired someone else, sold the house or asked not to be contacted. Sort the rest by why they went quiet: price, timing, a neighbor, insurance or "wait and see". Send each group one short message with a real reason to talk again, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable estimates × 5% who book a fresh look × 40% close × $1,200 = $4,800, mostly in your slowest weeks.</p></div>

<p>Every tree company has a stack of estimates that never turned into jobs. You already paid for them once: the ad, the drive, the walk around the yard. And trees, unlike most things you quote, keep changing. The limb you flagged is longer, the dead tree is drier, the hedge row has grown into the gutter. Many of those homeowners never hired anyone. Nobody called back.</p>

<p>This page is for estimates that are months old. For estimates you sent this week, use the ${A("/guides/tree-service-estimate-follow-up", "7-touch tree service estimate follow-up")} instead.</p>

<h2>Which old tree estimates are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wait and see"</td><td>Leaning, dead or declining tree they hoped would hold</td><td>Yes, first</td><td>"How's the tree looking?" plus an offer to recheck it</td></tr>
<tr><td>Timing</td><td>Wanted it after the leaves drop, or before spring</td><td>Yes</td><td>Dormant pruning season, real dates</td></tr>
<tr><td>Price</td><td>Budget</td><td>Yes</td><td>A first phase: hazardous limbs now, the rest later</td></tr>
<tr><td>Neighbor</td><td>Shared tree or overhanging limbs, never sorted out</td><td>Yes</td><td>An offer to talk to the neighbor or split the quote</td></tr>
<tr><td>Insurance</td><td>Hoped a claim would pay</td><td>Yes, carefully</td><td>"Did that get sorted out?"</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still need it done?"</td></tr>
<tr><td>Hired someone else</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the "wait and see" group. Those trees are the ones most likely to have gotten worse, and the homeowner already knows it. Work from the newest estimates back: someone you quoted last spring remembers you; someone from two years ago needs you to name the street and the tree before it clicks.</p>

<h2>What should I say to revive an old tree estimate?</h2>
<p>One honest reason to get in touch, one question and an easy way out. Don't promise the old price: offer to come back and re-quote, since the tree has changed too.</p>

<h3>The "how's the tree?" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we looked at the [dead maple] by your [driveway] on [street]. How's it looking? Happy to stop by and recheck it at no charge. Reply STOP to opt out.</p></blockquote>
<p>For a dead ash, there's a real, non-scary reason to say it plainly: ${UMD_EAB()} notes that tree companies won't climb ash that has been dead more than six months, and a crane may be needed, which raises the cost of removal. Tell the homeowner that, and let them decide.</p>

<h3>The dormant season text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted your trimming last year, you wanted to wait until the leaves were down. That's now, and winter is a good time to prune most trees. We have dates in [January]. Want me to re-check the quote and hold one? Reply STOP to opt out.</p></blockquote>
<p>That's not a sales line. ${PSU()} calls winter an ideal time to prune many landscape trees: with the leaves off you can see the structure, and pests and disease are less active. If you work in oak wilt country, there's a second reason: ${WI_DNR()} says not to prune or cut oaks from April through July, because beetles carry oak wilt spores to fresh wounds. Check your own state's guidance and use the dates it gives.</p>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we quoted the trees on [street], budget was the sticking point. We could split it: take the dead limbs over the house now and do the rest later in the year. Want me to price that? Reply STOP to opt out.</p></blockquote>

<h3>The insurance text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last year you were checking whether insurance would cover the tree on [street]. Did that get sorted out? Happy to take another look either way. Reply STOP to opt out.</p></blockquote>
<p>Many of these estimates stalled on a misunderstanding. Per ${PG_TREE()}, insurance usually pays for removal only when a covered event like wind drops the tree onto an insured structure, a standard policy caps it at $1,000 total and $500 per tree, and a diseased or rotting tree is out of pocket. Explain that in general terms, tell them to confirm with their agent, and don't promise what insurance will pay.</p>

<h3>The after-a-storm text (only if there was one)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. After last week's wind in [area], I thought of the [leaning pine] we looked at on [street]. Want us to come check it? No charge for the look. Reply STOP to opt out.</p></blockquote>
<p>Send this only after real weather, and only to estimates in the area it hit. Our ${A("/guides/tree-service-storm-season-playbook", "tree service storm season playbook")} covers the phones and scheduling side of storm weeks.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of the tree. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. The same lines work as a 30-second phone call.</p>

<h2>How do I contact old tree leads without spamming them?</h2>
<p>This is general information, not legal advice.</p>
<ul>
<li><strong>Check consent.</strong> Marketing texts generally need the person's prior written consent. If your estimate form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")}.</li>
<li><strong>Daytime only.</strong> Under ${CFR_HOURS()}, telephone solicitations can't go out before 8 a.m. or after 9 p.m. local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so every reply gets answered the same day. A revived lead who waits two days goes cold again.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old tree estimates worth?</h2>
<div class="callout"><p><strong>Revenue = contactable estimates × share who book a fresh look × your close rate × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 280 unsold estimates from the last two years. Remove the 80 who said no, hired someone else, sold or opted out: <strong>200 left</strong>.</p>
<p>5% book a fresh look: 200 × 0.05 = <strong>10 visits</strong>.</p>
<p>You close 40% of those: 10 × 0.40 = <strong>4 jobs</strong>.</p>
<p>At a $1,200 example job: 4 × $1,200 = <strong>$4,800</strong>.</p>
<p>The cost: a few hours of messages and calls, plus texting fees.</p></div>

<table>
<thead><tr><th>Share who book a fresh look</th><th>Visits (of 200)</th><th>Jobs at 40% close</th><th>Revenue at $1,200</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$1,920</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$4,800</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$7,680</td></tr>
</tbody>
</table>
<p>$4,800 won't change your year on its own. The bigger prize is when the work lands. Revived pruning jobs fill January and February, when crews and equipment would otherwise sit, and each one is a customer who may call you, not a stranger, for the next storm. Run your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=tree-service", "unsold tree service estimate calculator")}.</p>

<h2>How do I stop old estimates piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> every time an estimate goes quiet: price, timing, neighbor, insurance, wait and see.</li>
<li><strong>Schedule touches</strong> at about 90 days, at the start of dormant season and on the anniversary of the visit.</li>
<li><strong>Keep a storm list</strong> by area, for after real weather.</li>
<li><strong>Review monthly:</strong> how many revived, how many sold, which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this. What breaks it is storm weeks, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage at TableTurnerr, with the list imported from your job software or a spreadsheet. For finished jobs instead of unsold ones, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old estimate list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See our ${A("/services/email-sms-campaigns", "text and email campaigns")}.</p>`,
    faq: [
      ["Is it worth following up on tree estimates from a year ago?", "Often, yes. The tree is still there, usually bigger or in worse shape, and many homeowners never hired anyone. Start with the \"wait and see\" and timing groups, and skip anyone who said no or hired someone else."],
      ["Is it legal to text old tree service leads?", "It depends on consent. Marketing texts generally need prior written consent, texting from software on a local number needs A2P 10DLC registration, and federal rules bar solicitations before 8 a.m. or after 9 p.m. local time. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old tree estimate?", "Only if you want to. The tree has changed since you quoted it, so offer to come back and re-quote rather than promising the old number."],
      ["When is the best time to contact old tree trimming estimates?", "Late fall and winter work well for many trees: Penn State Extension calls winter an ideal pruning time for many landscape trees. In oak wilt areas, the Wisconsin DNR says not to prune or cut oaks April through July, so winter is the window for oaks."],
      ["What do I say to a homeowner who was waiting on insurance for a tree?", "Ask whether it got sorted out and offer another look. In general, Policygenius says insurance pays for removal only when a covered event drops the tree on an insured structure, up to $1,000 total and $500 per tree, and dead or rotting trees are out of pocket. Tell them to confirm with their agent."],
      ["How many old tree estimates come back?", "It varies by list. Run the math at 2% and 5% of contactable estimates booking a fresh look with your own close rate and average job, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "tree-service-slow-season-marketing",
    path: "/guides/tree-service-slow-season-marketing",
    title: "Tree Service Slow Season Marketing: A Winter Game Plan",
    description: "Tree service slow season marketing: sell dormant pruning to past customers, book oak and ash work early, get reviews and fill spring, month by month.",
    h1: "Tree service slow season marketing: how to fill winter and book spring",
    lede: "For a tree service, the slow season is a demand problem, not a work problem: winter is a good time to prune many trees, but homeowners don't think about their trees until a storm or until spring. Fill it by selling dormant pruning to past customers, reviving old estimates, getting Google reviews and keeping your profile active, so spring calls go to you.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that keeps your crews busy?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't wait for the next storm. Tell past customers why winter is a good time to prune, offer real January and February dates, and revive estimates from people who wanted to wait. In oak wilt areas, book oak work before spring. Ask this year's customers for Google reviews, post on your Google profile every week and build the website pages you never had time for. What you do in December is what pays off when the spring calls start.</p></div>

<p>Most tree owners know the pattern. Storm weeks bury you in calls, then the phone goes quiet for weeks in winter. Crews and trucks still cost money. The odd thing is that winter is good tree work: ${PSU()} calls it an ideal time to prune many landscape trees, because with the leaves off you can see the structure, and pests and disease are less active. The same page notes winter is arborists' slower season. The work is there. The calls aren't, because homeowners don't think about trees until something falls.</p>

<p>So the winter job is to put the idea in front of the people who already know you.</p>

<h2>What should a tree service do in the slow season?</h2>

<h3>1. Sell dormant pruning to past customers</h3>
<p>Your customer list is your best winter lead source. One useful message, not a blast:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. With the leaves down, winter is a good time to prune most trees: we can see every branch, and pests are less active. We have dates in [January] for past customers. Want us to take a look at yours? Reply STOP to opt out.</p></blockquote>
<p>Start with customers whose trees you trimmed two or three years ago, customers who had a removal and have other large trees, and anyone who asked about a tree you didn't quote. Add one line asking them to pass your name to a neighbor: trees cross property lines, and the house next door often has the same problem.</p>

<h3>2. Book oak and ash work while it's cold</h3>
<p>Two real, regional reasons to get on the schedule now:</p>
<ul>
<li><strong>Oaks in oak wilt areas.</strong> ${WI_DNR()} says not to prune or cut oaks from April through July, because sap-feeding beetles carry oak wilt spores to fresh wounds. If your state has oak wilt, winter is the window. Use your own state's dates.</li>
<li><strong>Dead ash.</strong> Where emerald ash borer has moved through, ${UMD_EAB()} notes tree companies won't climb ash dead more than six months, and a crane may be needed, which raises the cost. Homeowners who've been putting off a dead ash should hear that plainly, without scare tactics.</li>
</ul>
<p>Don't stretch either one beyond your area. A homeowner in a state without oak wilt who gets an oak wilt text stops trusting your texts.</p>

<h3>3. Revive old estimates and book spring</h3>
<p>Last year's "let's wait until the leaves are down" estimates are ready now. Our guide to ${A("/guides/revive-old-tree-service-estimates", "reviving old tree service estimates")} has the texts and the consent rules. For estimates you write this winter, run the ${A("/guides/tree-service-estimate-follow-up", "7-touch tree estimate follow-up")} so they don't sit until March.</p>

<h3>4. Google reviews</h3>
<p>Winter is review season. Go through every job you finished this year and ask the customers who never got a request. Send them to your Google profile only, with no discount or gift in exchange. Cooling Comfort, an HVAC company we work with, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "getting more Google reviews for a tree service")} has the timing and messages.</p>

<h3>5. Google profile posts and photos</h3>
<p>Post weekly: a winter pruning job with before-and-after photos, a crane removal, a crew shot, a short note on dormant pruning. An active profile with fresh photos looks like a company that's open and working when the first spring storm hits. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}.</p>

<h3>6. Fix the website while it's quiet</h3>
<p>If your site has one services page and a list of 20 towns, build real pages for the services and towns you want more of: tree removal, trimming, stump grinding and storm cleanup, each with photos of jobs you did there. New pages take time to show up on Google, which is why winter is when to build them.</p>

<h2>Month-by-month tree service slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Reviews and thank-yous</td><td>Ask this year's customers for Google reviews. Start weekly Google profile posts. Sort unsold estimates by reason.</td></tr>
<tr><td>December</td><td>Past customers</td><td>Send the dormant pruning message with real January dates. Plan website pages.</td></tr>
<tr><td>January</td><td>Fill the schedule</td><td>Revive "wait until winter" estimates. Push oak work in oak wilt areas and dead ash removals. Follow up on every new estimate.</td></tr>
<tr><td>February</td><td>Referrals and storm checks</td><td>Check past customers' trees after winter storms. Ask happy customers for referrals. Keep review requests going.</td></tr>
<tr><td>March</td><td>Storm prep</td><td>Make sure every call gets answered before spring storms. Refresh profile photos and hours. Finish oak work before April where it applies.</td></tr>
<tr><td>April</td><td>Run the backlog</td><td>Work the jobs you booked in winter. Ask for a review after each one. Every new estimate gets the full follow-up.</td></tr>
</tbody>
</table>
<p>In warm regions, or where hurricane season is your busy spell, shift the plan to your own quiet months.</p>

<h2>Is winter tree service marketing worth it? The math</h2>
<div class="callout"><p><strong>Winter revenue = (past customers × share who book pruning × average pruning job) + (open estimates × share who book × average job)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 500 past customers and 160 unsold estimates from this year.</p>
<p>Past customers: 4% book dormant pruning = 20 jobs. At a $500 example pruning ticket (${A("https://www.lawnstarter.com/blog/cost/tree-removal-price", "LawnStarter")} puts trimming at $315 to $700): 20 × $500 = <strong>$10,000</strong>.</p>
<p>Unsold estimates: 5% book = 8 jobs. At a $1,200 example job: 8 × $1,200 = <strong>$9,600</strong>.</p>
<p>Total: <strong>$19,600</strong> of work in your slowest months. And if 10% of the 500 leave a Google review, that's <strong>50 new reviews</strong> before spring.</p>
<p>Swap in your own list size and tickets. Even at half these rates it's real work for a few hours of messages, because everyone on these lists already knows you.</p></div>

<h2>What doesn't work in the tree service off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale and the first spring storm calls go to whoever looks active.</li>
<li><strong>Fear marketing.</strong> "Your tree could kill someone" mailers get ignored or resented. Specific, local reasons (dormant season, oak wilt dates, dead ash) work better and are true.</li>
<li><strong>Deep discounts.</strong> They teach customers to wait for your sale. Real January dates are an easier benefit to stand behind.</li>
<li><strong>Buying shared leads to fill the gap.</strong> Winter leads from lead sites still go to several companies at once. Our guide to ${A("/guides/tree-service-leads-without-angi", "getting tree service leads without Angi")} covers cheaper options.</li>
</ul>
<p>For a broader list of channels, see our ${A("/guides/tree-service-marketing-ideas", "tree service marketing ideas")}.</p>

<h2>Where do you stand before spring?</h2>
<p>Winter is the best time to check how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your tree company shows up on Google across your service area and how your reviews stack up against the companies ranking above you, so you know what to fix before the storms start.</p>

<h2>Where we fit</h2>
<p>${WHO} We run winter campaigns for tree services: past-customer and seasonal messages, old estimate follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do tree services do in the slow season?", "Dormant pruning, dead tree removals and storm cleanup keep crews working, while the office works past customers, unsold estimates and Google reviews, and books spring work early."],
      ["Is winter a good time to prune trees?", "For many trees, yes. Penn State Extension calls winter an ideal pruning time for many landscape trees, because the structure is easy to see with the leaves off and pests and disease are less active. It notes maple, birch, beech and elm may bleed sap when pruned in winter, which doesn't harm the tree."],
      ["How do tree services get leads in winter?", "Mostly from people who already know them: past customers, referrals and unsold estimates. Add a dormant pruning offer, storm checks after real winter weather and weekly Google profile posts."],
      ["Why should oaks be pruned in winter?", "In oak wilt areas, beetles carry the disease to fresh wounds in spring and summer. The Wisconsin DNR says not to prune or cut oaks from April through July. Check your own state's guidance and dates."],
      ["Should a tree service stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so going quiet in December shows up as fewer calls in spring. Marketing to your own customer and estimate list costs little."],
      ["Do scary tree safety ads work in the off season?", "They tend to backfire. Specific, true reasons, like dormant pruning season, local oak wilt dates or a dead ash getting too brittle to climb, earn more trust than general fear."],
    ],
  },
];
