// Pest control "blueprint" guides, batch C: quotes that go quiet, old quotes, and the winter slow season (added 2026-12-02).
// Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow season), rewritten for
// pest control. Most pest calls are booked on the phone at a set price, so the "quotes" here are the bigger jobs that get
// inspected and priced (termite treatments, rodent exclusion, bed bugs) plus the recurring plan offered after a one-time
// visit. Example inputs match the free tools' pest-control preset in app/lib/trade-presets.ts ($250 first visit, 40 calls
// a week, 50% booked, spring swarm season 2x) and the recurring-plan assumptions used in pest-control-a.mjs (40% sign a
// quarterly plan, $125 a visit, 8 visits over 2 years = $1,000), all labeled as examples. Sibling pages are linked, not
// repeated: how-to-follow-up-on-an-estimate (generic five-touch schedule), pest-control-marketing-ideas (channels),
// win-back-past-customers (finished jobs), plus pest-control-a.mjs and pest-control-b.mjs guides.
//
// Queries targeted and intent:
// 1. pest-control-quote-follow-up: "pest control quote follow up", "termite quote follow up text", "customer didn't sign
//    the pest control plan", "how to close more termite jobs", "pest control sales follow up". Intent: an owner whose
//    termite, rodent and bed bug quotes (and plan offers) go quiet wants a sequence per job type and the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=pest-control.
// 2. revive-old-pest-control-quotes: "old termite quotes", "unsold pest control quotes", "pest control lead reactivation",
//    "one-time pest customers to recurring". Intent: an owner with 6-24 month old quotes and one-time customers who never
//    signed a plan wants to work the list at the right season without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=pest-control.
// 3. pest-control-slow-season-marketing: "pest control slow season", "pest control winter marketing", "what do pest
//    control companies do in winter", "pest control off season ideas". Intent: an owner wants a December-February plan
//    that keeps techs working and fills the spring schedule. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: PCT "2026 State of the Termite Control Market" report, sponsored by BASF (PDF on PCT's CDN,
// February 2026; Readex Research survey, 190 respondents, Nov 14-Dec 8 2025): average typical residential
// post-construction termite treatment $1,100 in 2025; 90% of termite locations offer renewals (re-inspection for an annual
// fee); 18.7% of termite revenue from renewal fees; 87% offer real-estate WDI/WDO inspections; an Indiana owner says that
// after a swarm people sometimes call three or four companies for quotes, and that about half his termite customers add
// recurring general pest control (one company's experience). PestWorld (NPMA) termite swarm page (subterranean swarm
// season late February/early March through June; wood-boring insect damage not covered by homeowners insurance).
// PestWorld "Winter Pest-Proofing Can Keep Rodents Away" (rodents invade an estimated 21 million US homes each winter;
// 24% of homeowners reported mice infestations in winter; cockroaches, ants and spiders also come indoors; page undated).
// Orkin's price guide (undated page, viewed 2026-12-02: termite liquid perimeter $1,700-$2,700, bait systems
// $1,000-$2,300+; bed bugs multiple rooms $1,500-$3,500+; extensive rodent exclusion $1,000+). FieldRoutes slow-season
// blog (May 30, 2025: winter months are the slow season; vendor). 47 CFR 64.1200(c)(1) via Cornell LII (no telephone
// solicitations before 8 a.m. or after 9 p.m. local time).
// Fact-check 2026-12-02: PCT, PestWorld and Orkin figures re-read and confirmed. Cut ServiceTitan's "16% same-day
// follow-up" (The Valley Marketing Group page no longer says it) and Hatch's "163,212 campaigns" (the Growigami page no
// longer says it); also cut unsourced claims about how long colonies take to swarm and how fast swarmers die off.
// Left out as unverifiable: a pest-control quote close rate (none found from a neutral source), the price of a termite
// renewal, quarterly plan prices (sources disagreed widely; the $125 visit stays a labeled example), FieldRoutes' "38% more
// off-season leads" claim (unnamed company), and any pest-specific Local Services Ads figures (covered in pest-control-b).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Pest control sources (read 2026-12-02)
const PCT_TERMITE = (t = "PCT's 2026 State of the Termite Control Market report") => A("https://giecdn.blob.core.windows.net/fileuploads/document/2026/02/03/2026-state-of-the-termite-market-report.pdf", t);
const PESTWORLD_SWARM = (t = "PestWorld, the National Pest Management Association's site") => A("https://www.pestworld.org/news-hub/pest-articles/termite-season-starts-off-with-swarms/", t);
const PESTWORLD_WINTER = (t = "PestWorld") => A("https://www.pestworld.org/news-hub/pest-articles/winter-pest-proofing-can-keep-rodents-and-other-pests-away", t);
const ORKIN = (t = "Orkin's own price guide") => A("https://www.orkin.com/ask-the-orkin-man/prices-for-services", t);
const FIELDROUTES = (t = "FieldRoutes, a pest control software company") => A("https://www.fieldroutes.com/blog/slow-season-pest-control-strategies", t);
const CFR_HOURS = (t = "federal telemarketing rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan and other software through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Quote follow-up
  {
    slug: "pest-control-quote-follow-up",
    path: "/guides/pest-control-quote-follow-up",
    title: "Pest Control Quote Follow-Up: Texts for Termites and Plans",
    description: "How to follow up on pest control quotes: termite, rodent and bed bug sequences, the plan offer after a one-time visit, texts to copy, and the close-rate math.",
    h1: "How to follow up on a pest control quote (termites, rodents, bed bugs and the plan)",
    lede: "Follow up on a pest control quote at the speed of the pest: bed bug quotes within hours, rodent exclusion within a day or two, termite quotes over about two weeks, because termite customers often collect several bids. Each touch should give the customer something (photos, a prep sheet, a date) and stop the moment they reply. On 20 quotes a month at a $1,100 termite job, 10 more points of close rate is about $26,000 a year.",
    eyebrow: "Pest control sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your pest control quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> most pest calls get booked on the phone, but the big jobs get quoted: termite treatments, rodent exclusion, bed bugs, and the recurring plan you offer after a one-time visit. Match the follow-up to the pest. Bed bugs: same day, next day, day 3. Rodent exclusion: photos of the entry points the same day, then two more touches in a week. Termites: six touches over two weeks, because after a swarm people get several quotes. Plans: three texts over three weeks after the first visit. Example: 20 quotes a month at $1,100, closing 50% instead of 40%, is 2 more jobs a month, about $26,400 a year.</p></div>

<p>A pest control quote that goes quiet is rarely a firm no. The homeowner saw swarmers on the windowsill, called three companies and is staring at three numbers for three different treatments. Or they set hardware-store traps and the scratching stopped for a week. Whoever follows up usefully tends to get the job, and often the plan after it.</p>

<p>For a schedule that works for any trade, see our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")}. This page is the pest control version: different pests, different speeds, and a plan offer after almost every job.</p>

<h2>Why do customers go quiet after a pest control quote?</h2>
<ul>
<li><strong>They're comparing bids.</strong> In ${PCT_TERMITE()}, an Indiana owner says that after a swarm, people sometimes call three or four companies for quotes. Those bids rarely describe the same treatment.</li>
<li><strong>The problem got quieter.</strong> The swarmers are gone by the weekend and the traps catch a mouse or two. The colony and the entry points are still there, but the urgency fades.</li>
<li><strong>Price shock.</strong> They expected something like the one-time spray they had years ago, not a full termite treatment or an exclusion job.</li>
<li><strong>Bed bug embarrassment.</strong> Some people don't want to talk about it, so they go silent and try sprays first.</li>
<li><strong>They hired someone else</strong> and don't want to tell you.</li>
</ul>
<p>Plenty of companies send the quote and wait for the phone to ring. Every reason above has a fix that only works if you reach back out: a clearer comparison, photos of what you found, a date on the calendar.</p>

<h2>How much is a better pest control close rate worth?</h2>
<p>Here's the formula. Swap in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = quotes a month × close-rate lift × average quoted job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you write 20 quotes a month for termite, rodent exclusion and bed bug work, and the average quoted job is $1,100, which ${PCT_TERMITE("PCT's 2026 termite market survey")} reports as the average price of a typical residential post-construction termite treatment in 2025. You close 40% today: 8 jobs.</p>
<p>Lift that to 50%: 20 × 0.10 = 2 more jobs a month. 2 × $1,100 = <strong>$2,200 more a month</strong>, or <strong>$26,400 a year</strong>.</p>
<p><strong>Now the plan offer (example assumptions):</strong> at 40 calls a week and 50% booked, you do 20 first visits a week, about 80 a month. If 40% sign a quarterly plan today, that's 32. Follow-up that gets you to 50% is 40, so 8 more plans. At $125 a visit and 8 visits over 2 years, each plan is worth $1,000: 8 × $1,000 = <strong>$8,000 of future revenue from each month of new customers</strong>.</p>
<p>That's revenue, not profit. Use your own margin, plan price and how long customers really stay.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs signed (of 20 quotes)</th><th>Monthly revenue at $1,100</th><th>Change vs 40%</th></tr></thead>
<tbody>
<tr><td>30%</td><td>6</td><td>$6,600</td><td>-$2,200</td></tr>
<tr><td>40%</td><td>8</td><td>$8,800</td><td>-</td></tr>
<tr><td>50%</td><td>10</td><td>$11,000</td><td>+$2,200</td></tr>
<tr><td>60%</td><td>12</td><td>$13,200</td><td>+$4,400</td></tr>
</tbody>
</table>
<p>Don't know your close rate? Count quotes sent and quotes signed over the last 90 days, split by pest. The pest with the lowest number is where to start.</p>

<h2>The pest control quote follow-up sequence, by job type</h2>
<table>
<thead><tr><th>Quote</th><th>How fast they decide</th><th>Touches</th><th>What helps them decide</th></tr></thead>
<tbody>
<tr><td>Termite treatment</td><td>Days to weeks, often with several bids</td><td>6 over 14 days, 2 of them calls</td><td>Inspection photos, the method, the warranty and renewal in writing</td></tr>
<tr><td>Rodent exclusion</td><td>About a week</td><td>3 over 7 days</td><td>Photos of the entry points, what gets sealed, the follow-up visits</td></tr>
<tr><td>Bed bugs</td><td>A few days</td><td>3 over 3 days</td><td>A prep checklist and the earliest date</td></tr>
<tr><td>Quarterly plan after a one-time visit</td><td>Weeks</td><td>3 over 3 weeks</td><td>What the plan covers and what happens if pests come back</td></tr>
</tbody>
</table>
<p>Anything in brackets below is yours to fill in. If something isn't true for your business, take it out.</p>

<h3>Termites, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just emailed your termite quote for [street]. It covers [liquid treatment around the foundation], the [1-year] warranty and the yearly re-inspection. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>

<h3>Termites, day 1: call</h3>
<p>Termite work is expensive and unfamiliar, and people want to hear a voice. If it goes to voicemail: "Hi [first name], [your name] from [Company] about the termite quote on [street]. Happy to explain how the treatment works and what the warranty covers. Call or text me at [number]."</p>

<h3>Termites, day 3: show them what you found</h3>
<blockquote class="callout"><p>Hi [first name], here are the photos from the inspection: the mud tubes on the foundation wall by the garage and the damaged sill plate in the crawl space. That's what the treatment stops. Any questions?</p></blockquote>
<p>Photos do the selling and help the customer explain the job to a spouse. If they're panicking after a swarm, calm them down: a careful decision this week, with the facts in front of them, beats a panic buy tonight.</p>

<h3>Termites, day 5: help them compare bids</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing termite quotes, check what each one treats (the whole foundation or a spot), the method (liquid or bait stations), whether the warranty covers repairs or only re-treatment, and what the yearly renewal costs. Happy to go through ours line by line.</p></blockquote>
<p>Comparing bids by scope is where a fair quote wins against a cheap one. Prices vary a lot by method: ${ORKIN()}, for example, listed (when we checked in December 2026) liquid perimeter treatments at $1,700 to $2,700 and bait systems at $1,000 to $2,300 or more, so a customer holding two "termite quotes" may be holding two different jobs.</p>

<h3>Termites, day 7: second call, then day 14: close it out</h3>
<p>Day 7, call once more and offer options if budget is the issue. Day 14, send the easy no:</p>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your termite quote open or close it out for now? Either is fine. One thing worth knowing either way: homeowners insurance usually doesn't cover termite damage, so a yearly inspection is cheap protection.</p></blockquote>
<p>That last line is true and useful: ${PESTWORLD_SWARM()} says wood-boring insect damage is not covered by homeowners insurance policies. It's a reason to act, not a scare tactic.</p>

<h3>Rodent exclusion: photos the same day</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Here are the gaps we found: the vent by the dryer, the garage door corner and the line where the AC pipe enters the wall. Sealing those is what stops new mice coming in. Traps alone just catch the ones already inside. Want me to hold [Thursday]?</p></blockquote>

<h3>Bed bugs: same day, with the prep sheet</h3>
<blockquote class="callout"><p>Hi [first name], it's [Company]. Here's the prep checklist for the treatment we talked about, so you know exactly what's involved. Our earliest opening is [date]. Want it?</p></blockquote>
<p>Next day, one short check-in. Day 3, the close-out text. Keep it discreet: never write "bed bugs" in a text, since phones show previews on the lock screen.</p>

<h3>The plan offer after a one-time visit</h3>
<blockquote class="callout"><p>Hi [first name], it's [Company]. How are things since our visit on [date]? If [ants] come back, the quarterly plan we mentioned covers re-treatments between visits at no extra charge. Want me to set it up?</p></blockquote>
<p>Send it about a week after the visit, a short check-in at two weeks, and the last one at three weeks. One text is easy to miss in a busy week; three spaced out are not pushy if each one is short and the customer can say no. Still no answer? Try once more just before that pest's season next year.</p>
<p>No answer after the last touch? Tag the reason and move them to a long-term list. Our guide to ${A("/guides/revive-old-pest-control-quotes", "reviving old pest control quotes")} covers when to try again.</p>

<h2>What not to do when following up on a pest quote</h2>
<ul>
<li><strong>No scare tactics.</strong> "Your house could collapse" loses trust. Photos and plain facts work better.</li>
<li><strong>No fake deadlines.</strong> Only mention a price change or a full schedule if it's real.</li>
<li><strong>Stop on any reply.</strong> A question gets a person, not the next scheduled text.</li>
<li><strong>Honor STOP right away,</strong> text during daytime hours, and register your texting number: here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC registration works")}.</li>
<li><strong>Save the review ask for after the job.</strong> Send it to your Google profile only, with no discount for it. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "getting more Google reviews for pest control")} covers timing.</li>
</ul>

<h2>How do I make pest control quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> An office manager working open quotes every morning beats software nobody opens.</li>
<li><strong>Your pest control software.</strong> PestPac, FieldRoutes, GorillaDesk and Jobber track quotes and routes well, and some have reminders depending on the plan. Our ${A("/guides/best-crm-for-pest-control", "best CRM for pest control guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on the schedule for that pest, call reminders land on the right person, and it all stops when the customer replies.</li>
</ol>
<p>The third is what we set up at TableTurnerr: quotes stay in your job software, the follow-up runs in the CRM, and replies land in one inbox. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=pest-control", "pest control quote follow-up text generator")} writes a full sequence with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/pest-control/crm-automation", "CRM follow-up automation for pest control companies")}: quote sequences by pest that stop on a reply, plan offers after first visits, missed-call text-back and a Google review request after every job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How fast should I follow up on a pest control quote?", "Match the pest. Bed bug and rodent quotes the same day, because people want the problem gone. Termite quotes get a text within an hour, a call the next day, and touches over about two weeks, since customers often collect several bids."],
      ["How many times should I follow up on a termite quote?", "About six touches over two weeks works for most companies: four texts and two calls, each with something useful like inspection photos or a way to compare bids. Stop as soon as they reply."],
      ["What should I text a customer who didn't sign the quarterly plan?", "About a week after the first visit, ask how things are and explain what the plan covers if pests come back. Check in again at two and three weeks, then once more before that pest's season next year."],
      ["What is a good close rate for pest control quotes?", "We didn't find a neutral industry figure. Track your own by pest: quotes signed divided by quotes sent over the last 90 days. Termite quotes are usually where follow-up makes the biggest difference."],
      ["Should I tell customers termite damage isn't covered by insurance?", "Yes, it's useful and true. PestWorld, the National Pest Management Association's site, says wood-boring insect damage is not covered by homeowners insurance policies. Say it plainly, without scare tactics."],
      ["Can pest control software send quote follow-ups?", "Some can, depending on the product and plan. PestPac, FieldRoutes, GorillaDesk and Jobber all track quotes. A CRM automation adds sequences by pest that stop when the customer replies."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old quotes
  {
    slug: "revive-old-pest-control-quotes",
    path: "/guides/revive-old-pest-control-quotes",
    title: "Revive Old Pest Control Quotes: Who to Text and When",
    description: "How to revive old pest control quotes and one-time customers: who to contact, timing texts to swarm and rodent season, consent rules, and what 5% is worth.",
    h1: "How to revive old pest control quotes (and one-time customers who never signed a plan)",
    lede: "Old termite and rodent quotes come back best when you contact them just before that pest's season: termite quotes in February before swarms start, rodent quotes in early fall before mice move in. Drop anyone who said no or opted out, send one honest reason to talk, follow up once, then stop. If 5% of 200 old quotes book a new inspection and you close half, that's 5 jobs.",
    eyebrow: "Unsold quotes", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote from the last two years, plus every one-time customer who never signed a plan. Remove anyone who said no, chose another company, moved or asked not to be contacted. Sort the rest by pest and time each group to its season: termite quotes before swarm season, rodent quotes before fall, ant and stinging-insect customers before spring and summer. Send one useful message, follow up once, then leave them alone. Text only people who agreed to texts; call, email or mail the rest. Example: 200 old quotes × 5% who book a new inspection × 50% close × $1,100 = $5,500, before any plans they add.</p></div>

<p>Every pest control company has a pile of quotes that never closed: the termite job after last spring's swarm, the exclusion work a customer passed on because traps seemed cheaper, the plan the tech offered at the door. You already paid for those leads. The house still has the same foundation, the same gaps by the dryer vent and, often, the same pests waiting for the season to turn.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/pest-control-quote-follow-up", "pest control quote follow-up sequence")} instead.</p>

<h2>Which old pest control quotes are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>When to contact</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>Termite quote, "wanted to wait" or price</td><td>February, before swarms</td><td>Yes, first</td><td>Swarm season, a re-inspection, payment options if you have them</td></tr>
<tr><td>Rodent exclusion quote, chose traps instead</td><td>September or October</td><td>Yes</td><td>Mice moving indoors as it cools</td></tr>
<tr><td>One-time customer, never signed a plan</td><td>Before their pest's season</td><td>Yes</td><td>"Ants back yet?" plus what the plan covers</td></tr>
<tr><td>Lapsed termite renewal</td><td>Before the anniversary or swarm season</td><td>Yes</td><td>The yearly re-inspection</td></tr>
<tr><td>Bed bug quote that went quiet</td><td>Within a few weeks only</td><td>Once, discreetly</td><td>"Is everything OK?"</td></tr>
<tr><td>Never replied at all</td><td>Any time</td><td>Once</td><td>"Still need help?"</td></tr>
<tr><td>Chose another company</td><td>-</td><td>No</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved or sold the house</td><td>-</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Why the timing matters: ${PESTWORLD_SWARM()} says subterranean termite swarm season usually starts in late February to early March and runs through June, and ${PESTWORLD_WINTER("PestWorld")} estimates rodents invade about 21 million US homes each winter. A message that lands a few weeks before the pest does gets read as helpful. The same message in the wrong month reads as spam.</p>

<h2>What should I say to revive an old pest control quote?</h2>
<p>One honest reason to get in touch, one question, an easy way out. Don't promise the old price unless you'll honor it. Offer a fresh inspection instead, since a lot can change in a year.</p>

<h3>The termite text, before swarm season</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we inspected [street] for termites and you wanted to hold off. Swarm season usually starts around [March] here, so now's a good time for a free re-check before it does. Want me to set one up? Reply STOP to opt out.</p></blockquote>
<p>Offer a re-check only if you really do them free. If budget was the problem, mention a smaller option or payment plan only if you offer one.</p>

<h3>The rodent text, before fall</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we were at [street] last year, we found a few gaps where mice were getting in. As it cools off, that's when they head indoors. Want us to seal those up before they do? Reply STOP to opt out.</p></blockquote>

<h3>The plan text, for one-time customers</h3>
<blockquote class="callout"><p>Hi [first name], it's [Company]. We treated [ants] at your place last [May]. They tend to come back about this time of year. Our quarterly plan covers re-treatments between visits at no extra charge. Want the details? Reply STOP to opt out.</p></blockquote>
<p>This group is often bigger and warmer than your old quotes: they already paid you once and liked the result.</p>

<h3>The lapsed renewal text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Your yearly termite re-inspection for [street] lapsed in [month]. Want us to come take a look and get your coverage back in place? Reply STOP to opt out.</p></blockquote>
<p>Renewals matter more than many owners think. In ${PCT_TERMITE()}, 90% of locations that do termite work offer renewals (a re-inspection for an annual fee), and renewal fees made up 18.7% of their termite revenue. Only promise reinstated coverage if your warranty terms allow it.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if it's handled. Should I take you off my list?</p></blockquote>
<p>Two messages per person per season, then stop. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old pest control leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change and the fines are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need prior written consent. If your service agreement or booking form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from software on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")}.</li>
<li><strong>Daytime only.</strong> Under ${CFR_HOURS()}, telephone solicitations aren't allowed before 8 a.m. or after 9 p.m. in the recipient's local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so you can answer every reply the same day. In February your office has time. In May it won't.</li>
<li><strong>Say who you are</strong> and name the street in the first line.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old pest control quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a new inspection × close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 280 unsold termite and exclusion quotes from the last two years. Remove the 80 who said no, chose someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a new inspection: 200 × 0.05 = <strong>10 inspections</strong>. You close half (they already know you): 10 × 0.50 = <strong>5 jobs</strong>. At $1,100, the average residential termite treatment in ${PCT_TERMITE("PCT's survey")} for 2025: 5 × $1,100 = <strong>$5,500</strong>.</p>
<p>Plans on top: if 2 of those 5 add a quarterly plan at $125 a visit for 8 visits (example), that's 2 × $1,000 = <strong>$2,000</strong> more over two years. In the same PCT report, one Indiana owner says about half his termite customers add general pest control, so 2 of 5 isn't a stretch, but it's one company's experience.</p>
<p><strong>One-time customers (example):</strong> 300 from last season who never signed a plan. 5% sign this spring = 15 plans × $1,000 = <strong>$15,000</strong> over two years.</p></div>

<table>
<thead><tr><th>Share who book a new inspection</th><th>Inspections (of 200)</th><th>Jobs at 50% close</th><th>Revenue at $1,100</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>2</td><td>$2,200</td></tr>
<tr><td>5%</td><td>10</td><td>5</td><td>$5,500</td></tr>
<tr><td>8%</td><td>16</td><td>8</td><td>$8,800</td></tr>
</tbody>
</table>
<p>Your list will behave differently from the example. Run your own count, ticket and close rate in our free ${A("/tools/unsold-estimate-calculator?trade=pest-control", "unsold pest control quote calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I keep old quotes from piling up again?</h2>
<ol>
<li><strong>Tag every quote</strong> with the pest and why it went quiet: price, timing, chose traps or a spray, unknown.</li>
<li><strong>Schedule touches by season:</strong> termite quotes in February, rodent quotes in September, ant and wasp customers in early spring.</li>
<li><strong>Treat renewals as a list,</strong> with a reminder before each anniversary.</li>
<li><strong>Review it monthly:</strong> revived, signed, and which message got replies.</li>
</ol>
<p>A careful office manager with a spreadsheet can run this, and most pest software can hold the reminders if someone sets them up. What breaks it is swarm season, when nobody has time. That's why we set these campaigns to run on their own in the CRMs we manage at TableTurnerr. For finished jobs and cancelled plans, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}, and for the busy months themselves, the ${A("/guides/pest-control-spring-rush-playbook", "pest control spring rush playbook")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote and one-time customer lists, write messages for each pest's season, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/pest-control/email-sms-campaigns", "text and email campaigns for pest control companies")}.</p>`,
    faq: [
      ["When is the best time to follow up on an old termite quote?", "Just before swarm season. PestWorld says subterranean termite swarm season usually starts in late February to early March, so February is a good month to offer a re-inspection."],
      ["Is it legal to text old pest control leads?", "It depends on consent. Marketing texts generally need prior written consent, texting from software needs A2P 10DLC registration, and federal rules bar solicitations before 8 a.m. or after 9 p.m. local time. Without consent, call, email or mail instead. This is not legal advice."],
      ["How do I turn one-time pest customers into recurring plans?", "Contact them shortly before their pest's season, mention what you treated, and explain what the plan covers if pests come back. Follow up once, then stop until next season."],
      ["Should I honor the price on an old pest control quote?", "Only if you're willing to. A lot can change in a year, so offer a fresh inspection and an updated quote instead of promising the old number."],
      ["Are lapsed termite renewals worth chasing?", "Usually. In PCT's 2026 termite market report, renewal fees made up 18.7% of termite revenue for companies doing termite work. Contact lapsed customers before their anniversary or swarm season."],
      ["How many old pest control quotes come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes booking a new inspection, with your own close rate and ticket, then track what actually happens."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "pest-control-slow-season-marketing",
    path: "/guides/pest-control-slow-season-marketing",
    title: "Pest Control Slow Season Marketing: A Winter Game Plan",
    description: "Pest control slow season marketing: winter rodent work, plan offers to one-time customers, termite renewals, reviews and booking swarm season, month by month.",
    h1: "Pest control slow season marketing: what to do from December to February",
    lede: "In the pest control slow season, sell what winter brings (rodents moving indoors), work the people who already know you (one-time customers, old quotes, lapsed renewals) and get ready for swarm season. Winter is when you have time to ask for reviews, post on Google and build the pages that bring in spring calls.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a winter plan that fills your spring routes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> winter isn't empty for pest control, it's different. Rodents move indoors, so offer rodent inspections and exclusion to past customers. Offer quarterly plans to last year's one-time customers. Work lapsed termite renewals and old termite quotes before swarm season. Ask every customer from this year for a Google review, post on your Google profile weekly and visit real estate agents. Don't go dark: what you do in January is what fills your routes in March.</p></div>

<p>Most pest control owners know the curve. Spring swarms and summer wasps fill the board, then the phone slows down after the holidays. ${FIELDROUTES()} describes winter as the slow season, and in cold regions the quiet weeks are real. In warmer states, winter is usually just slower, and swarm calls can start earlier.</p>

<p>The good news: winter has its own pests, and the cheapest work you can do is aimed at people who already know you. If you want a broader list of channels ranked by what they cost and return, our ${A("/guides/pest-control-marketing-ideas", "pest control marketing ideas guide")} covers that. This page is about the slow months.</p>

<h2>What do pest control companies do in winter?</h2>

<h3>1. Rodent work, because winter brings it</h3>
<p>${PESTWORLD_WINTER()} estimates rodents invade about 21 million US homes each winter, and says 24% of homeowners report mice infestations specifically in winter. That's your winter service line. Send past customers a short, useful message:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Mice start looking for a warm way in about now. We're doing quick rodent checks for past customers this month: we look for gaps around vents, pipes and garage doors and tell you what needs sealing. Want one? Reply STOP to opt out.</p></blockquote>
<p>Exclusion jobs are bigger than a spray and fit well in quiet weeks. ${ORKIN()} listed extensive exclusion work at $1,000 or more when we checked in December 2026. ${PESTWORLD_WINTER("The same PestWorld page")} lists cockroaches, ants and spiders among the pests that come indoors in winter, so interior work for those fits here too.</p>

<h3>2. Turn last year's one-time customers into plans</h3>
<p>Every spring caller who paid for one visit and never signed a plan is a winter lead. Contact them before their pest's season, not in the middle of it. Our guide to ${A("/guides/revive-old-pest-control-quotes", "reviving old pest control quotes and one-time customers")} has the texts, the timing and the consent rules.</p>

<h3>3. Get ready for swarm season</h3>
<p>${PESTWORLD_SWARM()} says subterranean termite swarm season usually starts in late February to early March and lasts through June. So January and February are for:</p>
<ul>
<li><strong>Lapsed termite renewals.</strong> In ${PCT_TERMITE()}, 90% of locations that do termite work offer renewals and renewal fees made up 18.7% of their termite revenue. Call the ones that lapsed this year.</li>
<li><strong>Old termite quotes.</strong> Offer a re-inspection before swarms start.</li>
<li><strong>Your phones.</strong> Decide now who answers when swarm calls double. Our ${A("/guides/pest-control-spring-rush-playbook", "spring rush playbook")} covers it.</li>
</ul>

<h3>4. Real estate agents and property managers</h3>
<p>${PCT_TERMITE("PCT's termite market report")} says 87% of termite locations offer wood-destroying insect inspections for real estate sales, and an Indiana owner says those inspections bring in termite work where he usually isn't competing with other companies. Winter is when you have time to visit agents, drop off a one-page sheet on how fast you turn around inspection reports, and ask property managers about their rental turnovers.</p>

<h3>5. Google reviews</h3>
<p>Go through every customer you served this year and ask the ones who were never asked. Send them to your Google profile only, with no discount or gift in exchange. A short list goes further than you'd think: Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "getting more Google reviews for pest control")} has the timing and the messages.</p>

<h3>6. Google profile posts and website pages</h3>
<p>Post weekly: a rodent exclusion before-and-after, a crew photo, a short note on what swarmers look like. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}. If your website has one "areas we serve" page listing 20 towns, build real pages for the services and towns you want more of, such as termite treatment or mice removal in a specific town. New pages take weeks to show up, which is exactly why winter is the time to build them.</p>

<h2>Month-by-month pest control slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Rodents and reviews</td><td>Rodent check message to past customers. Review requests for this year's customers. Start weekly Google posts.</td></tr>
<tr><td>December</td><td>Lists</td><td>Sort old quotes and one-time customers by pest. Thank-you texts with no ask. Plan website pages.</td></tr>
<tr><td>January</td><td>Renewals and agents</td><td>Call lapsed termite renewals. Visit real estate agents and property managers. Keep exclusion jobs moving.</td></tr>
<tr><td>February</td><td>Pre-swarm</td><td>Termite re-inspection offers to old quotes. Plan offers to last year's ant customers. Set up after-hours answering.</td></tr>
<tr><td>March</td><td>Swarm season starts</td><td>Answer every call. Follow up on every termite quote. Ask for a review after each job.</td></tr>
<tr><td>April</td><td>Run the board</td><td>Turn spring one-time calls into plans at the first visit. Second round to quiet quotes.</td></tr>
</tbody>
</table>
<p>In warm regions, shift this a month earlier, since swarms and ants may start sooner.</p>

<h2>Is winter pest control marketing worth it? The math</h2>
<div class="callout"><p><strong>Winter revenue = rodent jobs from past customers + plans from one-time customers + termite jobs from old quotes</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 500 past customers, 300 of them one-time customers from this year, and 60 unsold termite quotes.</p>
<p>Rodent checks: 3% of 500 book one = 15 visits. 60% need treatment at a $250 first visit (example): 9 × $250 = <strong>$2,250</strong>, plus any exclusion jobs those visits turn up.</p>
<p>Plans: 5% of 300 one-time customers sign a quarterly plan at $125 a visit for 8 visits (example) = 15 × $1,000 = <strong>$15,000</strong> over two years.</p>
<p>Termite quotes: 5% of 60 = 3 jobs × $1,100 (PCT's 2025 average residential treatment) = <strong>$3,300</strong>.</p>
<p>Reviews: if 10% of the 500 leave a Google review, that's <strong>50 reviews</strong> heading into spring.</p>
<p>Total: about $20,550 of work booked, much of it recurring, for a few hours a week of messages and calls. Swap in your own list sizes and prices. Even at half these rates it beats an empty January.</p></div>

<h2>What doesn't work in the pest control off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale and swarm season starts without you.</li>
<li><strong>Laying off the techs you'll need in March.</strong> Good techs are hard to replace. Use quiet weeks for exclusion work, training and vehicle upkeep instead.</li>
<li><strong>Deep discounts on plans.</strong> They train customers to wait for your sale. A real benefit, like locking in a spring start date, is easier to stand behind.</li>
<li><strong>Side businesses that swamp you in spring.</strong> Extra winter work is fine until it competes with swarm calls.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer replies.</li>
</ul>
<p>Run HVAC too, or know someone who does? Our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season guide")} applies the same idea to spring and fall.</p>

<h2>Where do you stand before swarm season?</h2>
<p>Winter is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your pest control company shows up on Google across your service area and how your reviews stack up against the companies ranking above you, so you know what to fix before the phones get busy. It's the first thing we look at when a pest control owner asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the winter campaigns for pest control companies: rodent and seasonal messages, plan offers to one-time customers, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do pest control companies do in the slow season?", "Rodent inspections and exclusion work, interior treatments, training and vehicle upkeep, while the office works one-time customers, lapsed renewals, old termite quotes and Google reviews."],
      ["When is the slow season for pest control?", "Usually winter, roughly December through February, depending on your region. In warm states it's shorter, and termite swarms can start earlier."],
      ["How do pest control companies get customers in winter?", "Mostly from people who already know them: past customers, one-time customers offered a plan, old quotes and referrals from real estate agents. PestWorld estimates rodents invade about 21 million US homes each winter, so rodent work is the natural winter offer."],
      ["Should a pest control company stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so stopping in December shows up as a slow March. Marketing to your own customer list costs little."],
      ["When should pest control companies prepare for termite season?", "January and February. PestWorld says subterranean swarm season usually starts in late February to early March, so call lapsed renewals and old termite quotes before then and decide who answers the phones."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every customer from this year and ask the ones who were never asked. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
