// Plumbing "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in plumbing's own words).
// Each page answers a search a plumbing owner makes when money is slipping away, does the math with example numbers the
// owner can swap for their own (the same examples as the free tools' plumbing preset in app/lib/trade-presets.ts:
// $400 average job, 50 calls a week, 55% close, hard freeze as the busy spell), credits other options, and points to one
// lead magnet.
//
// Queries targeted and intent:
// 1. plumbing-estimate-follow-up: "how to follow up on a plumbing estimate", "plumbing quote follow up text",
//    "customer didn't book water heater replacement", "repipe estimate follow up", "how to close more plumbing jobs".
//    Intent: most plumbing calls are fixed on the spot, but the big quoted jobs (water heaters, repipes, sewer lines,
//    tankless upgrades) stall at "let me think about it". The generic page (/guides/how-to-follow-up-on-an-estimate) is
//    linked, not repeated: this one is about plumbing's quoted jobs, good/better/best options, camera footage and the
//    close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=plumbing.
// 2. revive-old-plumbing-estimates: "old plumbing quotes", "unsold plumbing estimates", "plumbing lead reactivation",
//    "follow up on old water heater quotes". Intent: owner has a pile of 6-24 month old quotes and technician
//    recommendations (aging tank, galvanized pipe, sewer belly) and wants to work them without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=plumbing.
// 3. plumbing-slow-season-marketing: "plumbing slow season", "how to get plumbing jobs when it's slow", "plumbing
//    off season marketing", "slow week plumbing business". Intent: owner wants a plan for the quiet weeks between
//    freezes and summer. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr water heater installation cost page (updated 2026-01-27: about $1,400 average,
// $900-$3,000 range, tankless $1,000-$4,000); WebFX seasonal search trends for home services (published 2026-10-21,
// national search volumes Jan 2023-Dec 2024: frozen pipe repair peaks January, low August; emergency plumber peaks July,
// low April; plumber near me peaks July, low December; water heater repair peaks December, low March); KTVU (2025-11-26,
// Roto-Rooter's figures: 50% spike in service calls the day after Thanksgiving, 21% more over the holiday weekend).
// Fact-check 2026-12-02: the 16% same-day follow-up stat (thevalleymarketinggroup.com) and the Hatch 163,212-campaign
// stat (growigami.com) were cut: both pages were fetched and neither contains the figure.
// Left out as unverifiable: repipe and sewer line national averages (Angi, HomeAdvisor and This Old House pages
// returned 403 to the fetch tool; only search summaries were seen), water heater lifespans (energy.gov pages 404'd),
// any plumbing-specific "normal" close rate (no source found; owners are told to count their own), and a
// "February to May is slow" quote from a Contractor magazine article (page returned 403).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR_WH = (t = "Fixr") => A("https://www.fixr.com/costs/install-water-heater", t);
const WEBFX = (t = "WebFX's seasonal search data") => A("https://webfx.com/blog/home-services/seasonal-search-trends/", t);
const BROWN_FRIDAY = (t = "Roto-Rooter's own figures") => A("https://www.ktvu.com/news/day-after-thanksgiving-is-brown-friday-plumbers-busiest-day-year", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "plumbing-estimate-follow-up",
    path: "/guides/plumbing-estimate-follow-up",
    title: "Plumbing Estimate Follow-Up: Texts That Close Big Jobs",
    description: "How to follow up on a plumbing estimate for water heaters, repipes and sewer lines: a 6-touch text and call plan, texts to copy, and what it is worth.",
    h1: "How to follow up on a plumbing estimate (water heaters, repipes, sewer lines)",
    lede: "Most plumbing calls get fixed on the spot, so the money leaks on the jobs you have to quote: water heaters, repipes, sewer lines and tankless upgrades. Follow up on those with six short touches over about ten days, each one useful, and stop the moment the customer replies. On 20 quotes a month at a $2,500 example ticket, every 10 points of close rate is two more jobs a month.",
    eyebrow: "Plumbing sales", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your plumbing quotes followed up automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text within an hour of leaving the quote, call the next day, send the photo or camera clip on day 2, help them compare quotes on day 4, offer a smaller option or financing on day 7 and send a polite "keep it open or close it out?" text on day 10. If the old tank is actively leaking, squeeze all of that into the same day, because someone else will be in that utility room by tonight. Example: 20 big-job quotes a month at a $2,500 average, moving from 40% to 50% closed is <strong>$5,000 more a month</strong>, about $60,000 a year.</p></div>

<p>A plumber's day is mostly fix-it-now work. The toilet runs, the drain is slow, the disposal hums: you fix it, take payment and leave. Those calls close themselves. The ones that don't are the quoted jobs. The water heater that's 14 years old and weeping at the base. The galvanized supply lines that keep springing pinhole leaks. The sewer line your camera showed full of roots. The homeowner says "let me talk to my wife" or "let me get another price", and the quote sits in your software until it's forgotten.</p>

<p>If you want a short version that works for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the plumbing version: quotes left at the kitchen table, good/better/best options, camera footage, and jobs where the decision can take an hour or a month.</p>

<h2>Why don't customers book after a plumbing quote?</h2>
<ul>
<li><strong>Sticker shock on a job they didn't plan for.</strong> Nobody budgets for a sewer line. The first number they hear feels like a mistake.</li>
<li><strong>They're getting another price.</strong> Common on repipes, sewer replacements and tankless installs. They rarely tell you when the other quote arrives.</li>
<li><strong>The quotes aren't comparable.</strong> One includes the permit, haul-away, expansion tank and code upgrades. The other is a bare number. The bare number looks cheaper until someone explains it.</li>
<li><strong>The problem stopped being urgent.</strong> You cleared the line, so the backup is gone. The root problem is still there, but it's easy to put off.</li>
<li><strong>They hired someone else</strong> and don't want an awkward conversation.</li>
</ul>
<p>Most shops send the quote and wait. Ask around and most owners will admit it: follow-up happens when someone remembers, and in a busy week nobody remembers.</p>

<h2>How much is a better plumbing close rate worth?</h2>
<p>Here's the formula. Use your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = quotes a month × close-rate lift × average quoted job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you get 50 calls a week, the same example our free plumbing tools start with. About 1 in 10 turns into a quote for a bigger job instead of a fix on the spot: 50 × 0.1 = 5 quotes a week, or about <strong>20 a month</strong>. Say your average quoted job is $2,500 (example: a mix of water heaters, a repipe or two and the odd sewer line).</p>
<p>You close 40% today: 8 jobs, $20,000. Lift that to 50%: 20 × 0.10 = 2 more jobs. 2 × $2,500 = <strong>$5,000 more a month</strong>, or <strong>$60,000 a year</strong>.</p>
<p>Mostly water heaters? ${FIXR_WH()} puts the average water heater installation at about $1,400 (range $900 to $3,000, updated January 2026). Then the same two extra jobs are $2,800 a month, or $33,600 a year.</p>
<p>That's revenue, not profit. Multiply by your gross margin on installs to see what you keep.</p></div>

<table>
<thead><tr><th>Close rate on quotes</th><th>Jobs booked (of 20)</th><th>Monthly revenue at $2,500</th><th>Change vs 40%</th></tr></thead>
<tbody>
<tr><td>30%</td><td>6</td><td>$15,000</td><td>-$5,000</td></tr>
<tr><td>40%</td><td>8</td><td>$20,000</td><td>-</td></tr>
<tr><td>50%</td><td>10</td><td>$25,000</td><td>+$5,000</td></tr>
<tr><td>55%</td><td>11</td><td>$27,500</td><td>+$7,500</td></tr>
<tr><td>60%</td><td>12</td><td>$30,000</td><td>+$10,000</td></tr>
</tbody>
</table>
<p>Track two close rates, not one: service calls that turn into paid work, and quotes that turn into booked jobs. They're different numbers, and blending them hides the leak. Pull the last 90 days from your job software: quotes sent, quotes booked, and how many of the unbooked ones got more than one follow-up.</p>

<h2>The 6-touch plumbing estimate follow-up plan</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>The options in writing, in plain words</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (short voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 2</td><td>Text with photo or camera clip</td><td>Proof of what you found</td></tr>
<tr><td>4</td><td>Day 4</td><td>Text</td><td>How to compare plumbing quotes</td></tr>
<tr><td>5</td><td>Day 7</td><td>Call or text</td><td>A smaller option or financing</td></tr>
<tr><td>6</td><td>Day 10</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Fill in the brackets and cut anything that isn't true for your shop.</p>

<h3>Touch 1, day 0: the options in writing</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Here's the water heater quote we talked about: option 1 is a like-for-like 50-gallon tank, option 2 adds the expansion tank and new shutoff, option 3 is tankless. Permit and haul-away are included in all three. Any questions, just reply. Reply STOP to opt out of texts.</p></blockquote>
<p>Two or three options help more than one number. The customer stops asking "yes or no?" and starts asking "which one?"</p>

<h3>Touch 2, day 1: a phone call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the quote for [the repipe / the water heater / the sewer line] on [street]. No pressure. I just want to make sure every line makes sense. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 2: show them what you saw</h3>
<blockquote class="callout"><p>Hi [first name], here's the clip from the camera inspection: the roots come in at about 40 feet, right where the line changes from cast iron to clay. That's the section the quote replaces. Happy to walk you through it.</p></blockquote>
<p>Photos of the corroded tank base, the pinhole in the copper or the camera footage do more than any sales line. They also help the homeowner explain the job to whoever else gets a say.</p>

<h3>Touch 4, day 4: help them compare</h3>
<blockquote class="callout"><p>Hi [first name], if you're comparing quotes, check that each one lists the permit, haul-away of the old unit, any code upgrades, the warranty on parts and labor, and who actually does the work. Happy to go through ours line by line.</p></blockquote>

<h3>Touch 5, day 7: a smaller option or financing</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again. If the number on the sewer line was more than you planned for, there may be a smaller first step, like a spot repair on the worst section, and we offer monthly payments through [lender]. Want me to price that out?</p></blockquote>
<p>Only offer financing you really have, and only offer a smaller fix you'd stand behind. An honest "this buys you a couple of years" earns the bigger job later.</p>

<h3>Touch 6, day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep the quote open or close it out for now? Either is fine, and thanks for having us out.</p></blockquote>
<p>This one often gets the reply the others didn't. Why several touches? One text is easy to miss while someone is at work or waiting on another price. Each touch here gives them something new, a photo, a checklist, a smaller option, so it reads as help, not nagging.</p>
<p>No answer by day 10? Don't delete the quote. Tag the reason if you know it (price, timing, second opinion) and move it to a long-term list. Our guide to ${A("/guides/revive-old-plumbing-estimates", "reviving old plumbing estimates")} covers what to send months later.</p>

<h2>What not to do when following up on a plumbing quote</h2>
<ul>
<li><strong>No scare tactics.</strong> "Your house will flood" pushes people to get a second opinion, from someone else. Show the photo and let it speak.</li>
<li><strong>No fake deadlines.</strong> "Price good until Friday" only if it's true.</li>
<li><strong>Don't call every day.</strong> Two calls in ten days is plenty.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by a person, not the next scheduled text.</li>
<li><strong>Register your texting number.</strong> Texts from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for plumbers and contractors")}.</li>
<li><strong>Save the review ask for after the job.</strong> Once the new heater is running, send them to your Google profile, with no discount in exchange. See ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "how plumbers get more Google reviews")}.</li>
</ul>

<h2>How do I make plumbing quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> A dispatcher or office manager who works the open-quote list every morning beats software nobody opens.</li>
<li><strong>Your job software.</strong> ServiceTitan, Housecall Pro and Jobber all track estimates, and some have follow-up features depending on the plan. If your team lives in one, start there. Our ${A("/guides/best-crm-for-plumbers", "best CRM for plumbers guide")} compares them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, call reminders land on the right person, and everything stops when the customer replies.</li>
</ol>
<p>The third one is what we set up for plumbing shops at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox. Want to start by hand today? Our free ${A("/tools/estimate-follow-up-texts?trade=plumbing", "plumbing estimate follow-up text generator")} writes a full sequence with your business name in it, ready to paste into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/plumbing/crm-automation", "CRM follow-up automation for plumbing companies")}: quote sequences that stop on a reply, missed-call text-back and a Google review request after every finished job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a plumbing estimate?", "Within an hour, with a short text that puts the options in writing, then a call the next day. If the old water heater is actively leaking, follow up the same day, because the customer will book someone that day."],
      ["How many times should a plumber follow up on a quote?", "About six touches over ten days works for most quoted jobs: four texts and two calls, each one useful. Stop as soon as the customer replies, and move quiet quotes to a long-term list instead of deleting them."],
      ["What should I text a customer who didn't book a water heater replacement?", "Give them something useful: the options in plain words, a photo of the old tank, a checklist for comparing quotes (permit, haul-away, code upgrades, warranty), or a smaller option. On day 10, ask whether to keep the quote open or close it out."],
      ["Should plumbers give good, better, best options?", "Usually, yes. Two or three honest options turn a yes-or-no decision into a which-one decision. Only offer options you'd stand behind."],
      ["What is a good close rate for plumbing estimates?", "Track your own rather than chasing an industry figure: quotes booked divided by quotes sent over the last 90 days, kept separate from your service-call close rate."],
      ["Can I automate plumbing estimate follow-up?", "Yes. Some job software has follow-up features depending on the plan, and a CRM can start a text and call sequence when a quote is marked sent and stop it when the customer replies."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-plumbing-estimates",
    path: "/guides/revive-old-plumbing-estimates",
    title: "Revive Old Plumbing Estimates: Who to Text, What to Say",
    description: "Revive unsold plumbing quotes and tech recommendations from 6-24 months ago: who to contact, texts to copy, consent rules and what a 5% response is worth.",
    h1: "How to revive old plumbing estimates (and the repairs your techs recommended)",
    lede: "Your unsold plumbing quotes and the recommendations your techs wrote on old invoices are the cheapest leads you have: you've been in the house and the customer knows your name. Sort the list, drop anyone who said no or opted out, then contact the rest in small batches with one honest reason to talk. If 5% of 200 book a visit and you close half, that's 5 jobs.",
    eyebrow: "Unsold estimates", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote from the last two years, plus every invoice where a tech noted something like "water heater near end of life" or "galvanized supply, recommend repipe". Remove anyone who said no, hired someone else, moved or asked not to be contacted. Sort the rest by why they waited: price, timing or "it's working for now". Send each group one short message with a real reason to talk, follow up once, then stop. Text only people who agreed to texts. Example: 200 contactable × 5% book a visit × 50% close × $2,500 = <strong>$12,500</strong>.</p></div>

<p>Every plumbing shop has two piles of money it never collected. The first is the quotes: water heaters, repipes, sewer lines, softeners, a bathroom rough-in, all priced and never booked. The second is quieter: the notes on finished tickets. The tech cleared the drain and wrote "roots at 40 ft, recommend replacement". He fixed the leak and wrote "pressure at 110 psi, PRV failing". The customer paid for the small fix, and nobody ever followed up on the big one.</p>

<p>Those people already let you in their house. Many of them never chose anyone else. Nobody called back.</p>

<p>This page is about quotes that are months old. For quotes you left this week, use our ${A("/guides/plumbing-estimate-follow-up", "6-touch plumbing estimate follow-up plan")} instead.</p>

<h2>Which old plumbing estimates are worth contacting?</h2>
<p>Not all of them. Sort before you send anything:</p>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Wanted to wait"</td><td>After the holidays, tax time, a bonus</td><td>Yes, first</td><td>The timing they gave you</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>Financing (if you offer it) or a smaller first step</td></tr>
<tr><td>"It's working for now"</td><td>You patched it or cleared the line</td><td>Yes</td><td>A check-up: is it still holding?</td></tr>
<tr><td>Tech recommendation, never quoted</td><td>Customer only paid for the small fix</td><td>Yes</td><td>"Our tech noted..." and a free look</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Hired another plumber</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved or sold the house</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest (6 to 12 months) and work back. A customer from last spring remembers you. One from two years ago needs you to name the street and the problem before it clicks.</p>

<h2>What should I say to revive an old plumbing quote?</h2>
<p>Three rules: one honest reason to get in touch, one question, and an easy way out. Don't promise the old price unless you'll honor it. Parts and labor move, so offer to re-check the quote instead.</p>

<h3>The "you wanted to wait" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [spring] we quoted a new water heater for your place on [street] and you wanted to wait until [after the holidays]. Want me to re-check the price and find you a day? Reply STOP to opt out.</p></blockquote>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When we quoted the repipe last year, budget was the sticking point. We now offer monthly payments through [lender], and I can also price doing the worst section first. Want me to send both? Reply STOP to opt out.</p></blockquote>
<p>Only mention financing you really offer, and only a partial job you'd stand behind.</p>

<h3>The "is it still holding?" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we cleared your main line in [month], the camera showed roots coming in at the clay section. Has it backed up again since? If it has, I can come take another look before it gets worse. Reply STOP to opt out.</p></blockquote>
<p>Ask, don't warn. A customer who hasn't had a backup in a year will ignore a scary text and reply to an honest question.</p>

<h3>The tech recommendation text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When [tech name] fixed the leak in [month], he noted your water pressure was running high, which is hard on fixtures and the water heater. Want us to check it next time we're nearby? No charge for the look. Reply STOP to opt out.</p></blockquote>
<p>Only offer a free look if you mean it, and only send this when the note really says so.</p>

<h3>The before-the-freeze text (cold climates)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. Last winter we talked about the exposed pipes in your crawlspace on [street]. With freezes coming, want us to insulate them before the first cold night? Reply STOP to opt out.</p></blockquote>
<p>Send this in the fall, not the night of the freeze. Our ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")} covers what happens when the phones light up.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've already taken care of it. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until next season. Prefer to call? Use the same lines as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old plumbing leads without spamming them?</h2>
<p>General information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your work order or booking form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for plumbers and other contractors")}.</li>
<li><strong>Daytime only.</strong> Federal rules limit telemarketing calls and texts to 8am to 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> 20 to 40 a day, so someone can answer every reply the same day. A revived lead who waits two days goes cold again.</li>
<li><strong>Say who you are</strong> in the first line: name, company, street.</li>
<li><strong>Honor STOP instantly,</strong> in every tool and list you use.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving 5% of old plumbing quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who book a visit × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 300 unsold quotes and tech recommendations from the last two years. Remove the 100 who said no, hired someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% book a visit: 200 × 0.05 = <strong>10 visits</strong>.</p>
<p>You close 50% of those (example; they already know you): 10 × 0.50 = <strong>5 jobs</strong>.</p>
<p>At a $2,500 average quoted job (example): 5 × $2,500 = <strong>$12,500</strong>. If they're mostly water heaters at the roughly $1,400 average ${FIXR_WH("Fixr")} reports: 5 × $1,400 = <strong>$7,000</strong>.</p>
<p>The cost: a few hours of messages and replies, plus texting fees. And every visit is a chance at the service work you find while you're there.</p></div>

<table>
<thead><tr><th>Share who book a visit</th><th>Visits (of 200)</th><th>Jobs at 50% close</th><th>Revenue at $2,500</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>2</td><td>$5,000</td></tr>
<tr><td>5%</td><td>10</td><td>5</td><td>$12,500</td></tr>
<tr><td>8%</td><td>16</td><td>8</td><td>$20,000</td></tr>
</tbody>
</table>
<p>Your list will behave differently from anyone else's. A pile of "wanted to wait" water heater quotes revives better than a pile of "never replied". Run it with your own count and ticket in our free ${A("/tools/unsold-estimate-calculator?trade=plumbing", "unsold plumbing estimate calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I stop old quotes from piling up again?</h2>
<ol>
<li><strong>Make recommendations a field, not a note.</strong> If your techs write "recommend replacement" in free text, nobody can pull a list later. A simple yes/no field with the item fixes that.</li>
<li><strong>Tag the reason</strong> every time a quote goes quiet: price, timing, working for now, unknown.</li>
<li><strong>Schedule touches</strong> at about 90 days, before freeze season, and on the anniversary of the visit.</li>
<li><strong>Review it monthly:</strong> how many revived, how many booked, which message got replies.</li>
</ol>
<p>An office manager with a spreadsheet can run this, and so can most job software if someone sets up the reminders. What breaks it is the busy week, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for plumbers at TableTurnerr. For the same idea aimed at past customers with no open quote, see our guide to ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/plumbing/email-sms-campaigns", "text and email campaigns for plumbing companies")}.</p>`,
    faq: [
      ["Is it worth following up on plumbing quotes from a year ago?", "Often, yes. The old water heater, the galvanized pipe or the root-filled sewer line is still there, only older, and many customers never hired anyone. Start with quotes tagged \"wanted to wait\" or \"price\" and skip anyone who said no."],
      ["Should I follow up on repairs my techs recommended but never quoted?", "Yes, if the note is real. A short text that names the tech, the visit and what he noticed, with an offer to take another look, is useful to the customer and often turns into a booked job."],
      ["Is it legal to text old plumbing customers?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor the price on an old plumbing estimate?", "Only if you're willing to. Parts and labor change, so offer to re-check the quote instead of promising the old number."],
      ["How many old plumbing quotes come back?", "It depends on the list. Run the math at 2% and 5% of contactable quotes booking a visit, use your own close rate and ticket, then track what happens and adjust."],
      ["How do I stop plumbing quotes from going cold in the first place?", "Follow up on every new quote with a short sequence over about ten days, tag the reason when one goes quiet, and schedule a touch at 90 days and before your busy season."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "plumbing-slow-season-marketing",
    path: "/guides/plumbing-slow-season-marketing",
    title: "Plumbing Slow Season Marketing: Fill the Quiet Weeks",
    description: "Plumbing slow season marketing: find your real slow months, then fill them with maintenance plans, past customers, old quotes and Google reviews.",
    h1: "Plumbing slow season marketing: how to fill the quiet weeks",
    lede: "Plumbing has no single slow season: freezes, holidays and summer each bring rushes, and the quiet weeks fall in between, often in spring. Find your own slow months in last year's jobs, then market to the people who already know you: maintenance plans, past customers, old quotes and Google reviews. Keep the phones answered, because the next rush starts overnight.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a plan for your quiet weeks?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull two years of jobs from your software and find the weeks your calls drop. Then, in those weeks, sell maintenance plans and water heater flushes to past customers, work old quotes and tech recommendations, ask every customer from the busy months for a Google review, post on your Google profile weekly and build pages for the jobs you want more of. Don't cut the answering line: plumbing rushes start with one cold night. Example: if calls drop from 50 to 35 a week, at a 55% close and $400 average that's <strong>$3,300 a week</strong> you need to replace.</p></div>

<p>Roofers and landscapers have an obvious off season. Plumbers don't. Pipes freeze in January, drains back up after Thanksgiving, and summer brings its own wave. The slow weeks are the ones in between, and they're different for a shop in Minneapolis and a shop in Phoenix.</p>

<h2>When is the slow season for plumbers?</h2>
<p>National search data gives a rough picture. ${WEBFX()} (published October 2026, based on US search volumes from 2023 and 2024) found:</p>
<table>
<thead><tr><th>Search</th><th>Peak month</th><th>Lowest month</th></tr></thead>
<tbody>
<tr><td>Frozen pipe repair</td><td>January</td><td>August</td></tr>
<tr><td>Emergency plumber</td><td>July</td><td>April</td></tr>
<tr><td>Plumber near me</td><td>July</td><td>December</td></tr>
<tr><td>Water heater repair</td><td>December</td><td>March</td></tr>
</tbody>
</table>
<p>Add the holidays: according to ${BROWN_FRIDAY()}, reported by KTVU in 2025, the day after Thanksgiving brings a 50% spike in service calls and the holiday weekend about 21% more than usual. Put that together and the searches point to a likely lull from about March to May, after the freezes and before summer. Warm-climate shops may find winter is their quiet time instead.</p>
<p>Don't guess. Pull calls and jobs by week for the last two years from Jobber, Housecall Pro, ServiceTitan or your phone bill. The weeks that dip both years are your slow season.</p>

<h2>How big is the hole to fill?</h2>
<div class="callout"><p><strong>Revenue lost a week = (normal calls - slow-week calls) × close rate × average job</strong></p>
<p><strong>Worked example (example numbers, the same ones our free plumbing tools start with):</strong> you normally get 50 calls a week, book 55% of them, and your average job is $400. In the slow weeks you get 35 calls.</p>
<p>15 fewer calls × 0.55 × $400 = <strong>$3,300 a week</strong>. Over a 10-week lull that's <strong>$33,000</strong>.</p>
<p>That's the number your slow-season plan is trying to win back. You don't need to replace all of it to keep your techs busy.</p></div>

<h2>What should a plumbing company do when it's slow?</h2>

<h3>1. Sell maintenance plans</h3>
<p>A maintenance plan turns slow weeks into scheduled work: annual water heater flushes, a whole-house check, drain treatment, priority booking when the freeze hits. Members call you first instead of searching. Our guide on ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")} covers pricing and how to pitch it without sounding like a gym membership.</p>

<h3>2. Past-customer campaigns</h3>
<p>Send one useful message to customers from the last two years:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. We have openings in [month] for water heater flushes and whole-house plumbing checks. Catching a leak or a worn valve now beats a call at midnight later. Want a time? Reply STOP to opt out.</p></blockquote>
<p>Every check is a chance to spot the aging tank, the high water pressure or the corroded shutoff, and to quote it honestly.</p>

<h3>3. Work old quotes and tech recommendations</h3>
<p>The quiet weeks are when someone finally has time to go through last year's unsold water heater, repipe and sewer quotes. Our guide to ${A("/guides/revive-old-plumbing-estimates", "reviving old plumbing estimates")} has the texts and the consent rules. And follow up every new quote with the ${A("/guides/plumbing-estimate-follow-up", "6-touch plumbing estimate follow-up plan")}, so slow-week quotes don't sit.</p>

<h3>4. Google reviews from the busy months</h3>
<p>The customers you rescued during the last freeze or the Thanksgiving backup are the happiest ones you'll ever have, and most were never asked for a review because nobody had time. Ask them now, send them to your Google profile only, with no discount or gift in exchange. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "getting more Google reviews as a plumber")} has the timing and the messages.</p>

<h3>5. Google profile posts and photos</h3>
<p>Post every week: a water heater swap, a before-and-after under a sink, a short tip about outdoor faucets before winter. A profile with fresh photos looks like a shop that's open and working.</p>

<h3>6. Build pages for the jobs you want more of</h3>
<p>If your website has one "services" page, the slow weeks are when to write real pages for water heater replacement, sewer camera inspections, repiping and each town you serve. New pages take weeks to show up on Google, which is why you build them before you need them.</p>

<h2>A slow-season plan for a spring lull</h2>
<table>
<thead><tr><th>When</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>March</td><td>Reviews</td><td>Ask everyone from the winter rush for a Google review. Start weekly Google posts.</td></tr>
<tr><td>April</td><td>Past customers</td><td>Send the flush and plumbing-check message. Pitch maintenance plans on every visit.</td></tr>
<tr><td>May</td><td>Old quotes</td><td>Work last year's unsold quotes and tech recommendations in small batches. Write two new service pages.</td></tr>
<tr><td>June to August</td><td>Summer calls</td><td>Answer everything. Follow up every quote. Ask for a review after each job.</td></tr>
<tr><td>September to October</td><td>Freeze prep</td><td>Send the pipe-insulation and outdoor-faucet message. Check after-hours answering before the first cold night.</td></tr>
<tr><td>November</td><td>Holiday rush</td><td>Staff up for the Thanksgiving weekend. Keep the review asks going.</td></tr>
</tbody>
</table>
<p>Warm-climate shop with a quiet winter? Shift the table so the first three rows land in your slow months.</p>

<h2>Is slow-season plumbing marketing worth it? The math</h2>
<div class="callout"><p><strong>Worked example (example numbers):</strong> you have 600 past customers and 120 unsold quotes from the last year.</p>
<p>Flushes and checks: 4% of 600 book = 24 visits × $150 (example) = <strong>$3,600</strong>.</p>
<p>Water heaters found on those visits: say 1 in 4 needs replacing, so 6 quotes, and you close half: 3 × $1,400, the average installation ${FIXR_WH("Fixr")} reports = <strong>$4,200</strong>.</p>
<p>Maintenance plans: 5% of 600 sign up = 30 members × $180 a year (example) = <strong>$5,400 a year</strong>, coming back every year they renew.</p>
<p>Old quotes: 5% of 120 book a visit = 6 visits, and you close half = 3 jobs × $2,500 (example) = <strong>$7,500</strong>.</p>
<p>Total: $3,600 + $4,200 + $5,400 + $7,500 = <strong>$20,700</strong>, close to two-thirds of the $33,000 lull from the example above, for a few hours of messages and calls a week. The maintenance plans keep paying in the years after.</p></div>

<h2>What doesn't work in the plumbing slow season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale, and the next rush starts without you.</li>
<li><strong>Cutting the answering line to save money.</strong> A freeze or a burst pipe doesn't wait for your busy season to start. See ${A("/guides/plumbing-freeze-playbook", "the plumbing freeze playbook")}.</li>
<li><strong>Deep discounts.</strong> They train customers to wait. A maintenance plan with priority booking is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and someone ready to answer every reply.</li>
</ul>

<h2>Where do you stand on Google before the next rush?</h2>
<p>The quiet weeks are also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your plumbing company shows up on Google across your service area and how your reviews stack up against the plumbers ranking above you, so you know what to fix before the phones get busy. It's what we look at first when a plumber asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the slow-season campaigns for plumbers: past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["When is the slow season for plumbers?", "It depends on your area. National search data from WebFX shows emergency plumber searches lowest in April and water heater repair lowest in March, which points to a spring lull for many shops, between the freezes and summer. Check two years of your own jobs by week to find yours."],
      ["How do plumbers get work when it's slow?", "Mostly from people who already know them: maintenance plan visits, water heater flushes for past customers, old quotes and tech recommendations, and referrals. Add weekly Google profile posts and Google review requests."],
      ["Should a plumbing company stop marketing in the slow season?", "Usually no. Reviews, Google posts and new website pages take weeks to pay off, and plumbing rushes start overnight with a freeze or a holiday. Marketing to your own customer list costs little."],
      ["What is the busiest day of the year for plumbers?", "Roto-Rooter says the day after Thanksgiving, with a 50% spike in service calls in its own figures, reported by KTVU in 2025."],
      ["Are maintenance plans worth it for plumbers?", "They can be. They turn slow weeks into scheduled visits, give you a reason to see the customer every year and put you first in line when something breaks. Price them so the visits pay for themselves."],
      ["Is the slow season a good time to ask for Google reviews?", "Yes. Go back to everyone you helped during the last rush who was never asked. Send them to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
