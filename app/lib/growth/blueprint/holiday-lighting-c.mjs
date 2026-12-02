// Holiday lighting "blueprint" guides, batch C: quotes that go quiet, old quotes, and the long off season (added 2026-12-02).
// Copied from the roofing families in roofing-c.mjs (estimate follow-up, revive old estimates, slow season), rewritten for
// holiday lighting. The trade is different in three ways that change the advice: the selling window is a few weeks and the
// install calendar is the real deadline (so the follow-up runs over days, not weeks); a won customer usually comes back
// every year (so a quote is worth more than one install); and the off season is about ten months long, not three.
// Example inputs match the free tools' holiday-lighting preset in app/lib/trade-presets.ts ($1,500 average job, 25 calls a
// week, 40% close rate, October rush 3x), all labeled as examples. The $1,500 is shown next to Fixr's $450 national average
// so owners with smaller residential jobs know to swap in their own ticket.
// Sibling pages are linked, not repeated: how-to-follow-up-on-an-estimate (generic five-touch schedule),
// holiday-lighting-marketing-ideas, holiday-lighting-marketing-budget, holiday-lighting-october-rush-playbook,
// win-back-past-customers, how-to-get-more-google-reviews-for-holiday-lighting, holiday-lighting-software-reviews.
//
// Queries targeted and intent:
// 1. holiday-lighting-estimate-follow-up: "how to follow up on a christmas light quote", "holiday lighting estimate follow
//    up", "customer not responding after christmas light estimate", "christmas light business close rate", "how to book
//    more christmas light installs". Intent: an owner in the fall rush whose quotes go quiet wants a short sequence to copy
//    and the close-rate math. Magnet: /tools/estimate-follow-up-texts?trade=holiday-lighting.
// 2. revive-old-holiday-lighting-estimates: "old christmas light quotes", "unsold holiday lighting estimates", "follow up
//    on last year's christmas light quotes", "holiday lighting lead reactivation". Intent: an owner with last season's
//    unanswered quotes wants to know who to contact, when (August-September, December, January takedown) and what to say.
//    Magnet: /tools/unsold-estimate-calculator?trade=holiday-lighting.
// 3. holiday-lighting-off-season-marketing: "christmas light business off season", "what do christmas light installers do
//    the rest of the year", "holiday lighting off season ideas", "christmas light business marketing in summer". Intent: an
//    owner wants a January-September plan that keeps customers, adds year-round work and fills next fall early.
//    Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr, "How much does it cost to install Christmas lights?" (updated January 31, 2025: national
// average $450, typical $250-$650; removal $125-$350 or $0.50-$0.65 per linear foot, most companies include removal;
// 10-20% package discount for installing before the post-Thanksgiving busy season; book many months ahead). Fixr, outdoor
// lighting cost (updated January 31, 2025: national average $3,000, typical $2,000-$4,000). Jobber Academy, "How to start a
// Christmas light business" by Seth Richtsmeier (last updated October 24, 2024: season about two months long; Dave Moerman of
// Revive Services quoted on a $495 minimum and an average holiday lights job of about $1,000; a recurring business model;
// discount for returning clients once lights are paid off; start marketing late October). QuoteIQ holiday lighting software
// page (vendor, updated November 2, 2026: selling starts late summer and early fall, installs usually begin in October,
// busiest weeks run up to Thanksgiving, takedowns run through January, suggests early quotes and rebooking in August and
// September, automated estimate follow-up emails on its Pro plan). 47 CFR 64.1200(c)(1) via Cornell LII (no telephone
// solicitations before 8 a.m. or after 9 p.m. local time).
// Fact-check 2026-12-02: cut the "16% same-day follow-up" (ServiceTitan via The Valley Marketing Group) and the Hatch
// "163,212 campaigns / 90% response" (via Growigami) figures; both linked pages loaded but neither contains the number.
// Left out as unverifiable: any holiday lighting close-rate or renewal-rate benchmark (none found on pages fetched; renewal
// rates below are labeled example inputs), HomeAdvisor's and Angi's lighting cost pages (403), the "lights up by December 1,
// down by January 31" line another guide attributes to Jobber (not on the Jobber page fetched), HomeGuide's permanent
// lighting prices (403), and any permanent lighting price or brand figures.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR = (t = "Fixr") => A("https://www.fixr.com/costs/holiday-lights-installation", t);
const FIXR_OUTDOOR = (t = "Fixr") => A("https://www.fixr.com/costs/outdoor-lighting", t);
const JOBBER = (t = "Jobber Academy") => A("https://www.getjobber.com/academy/holiday-lighting/how-to-start-christmas-light-business/", t);
const QUOTEIQ = (t = "QuoteIQ") => A("https://myquoteiq.com/industries/holiday-lighting-software/", t);
const CFR = (t = "Federal rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and ServiceTitan, Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "holiday-lighting-estimate-follow-up",
    path: "/guides/holiday-lighting-estimate-follow-up",
    title: "Holiday Lighting Estimate Follow-Up: 6 Touches in 9 Days",
    description: "How to follow up on a Christmas light quote before your install calendar fills: a 6-touch text and call plan, texts to copy, and the close-rate math.",
    h1: "How to follow up on a holiday lighting quote (before your calendar fills)",
    lede: "Follow up on a Christmas light quote fast: a text the same day, a call the next day, then short texts with photos, a smaller option and a real install date, and a polite close-out by day 9. In the fall rush your calendar is the deadline, so a two-week drip is too slow. On 60 quotes a month at a $1,500 example job, every 5 points of close rate is 3 more installs.",
    eyebrow: "Holiday lighting sales", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want your lighting quotes followed up while you're on a ladder?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text within an hour of sending the quote, call on day 1, send photos of a similar house on day 2, offer a smaller package on day 4, offer a real install date on day 6 and send a "keep it open or close it out?" text on day 9. Stop the moment they reply. Holiday lighting is different from most trades: once your install dates are gone, the quote is dead until next year, so the follow-up has to happen in days. Example: on 60 quotes in a busy month, moving from 40% to 45% close is 3 more installs, $4,500 at a $1,500 example job, and most of those customers can rebook next fall.</p></div>

<p>A Christmas light quote that goes quiet usually isn't a no. The homeowner is comparing your price to two others from a neighborhood group, asking a spouse, wondering if takedown is included, or standing in a hardware store aisle thinking "maybe we just do it ourselves this year." Whoever answers that question first, politely, tends to get the install.</p>

<p>If you want the version that works for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the holiday lighting version: a shorter window, a hard deadline and a customer who can come back every year.</p>

<h2>Why do customers go quiet after a Christmas light quote?</h2>
<ul>
<li><strong>They're collecting quotes.</strong> Two or three prices is normal, and nobody tells you when the others come in.</li>
<li><strong>Sticker shock against DIY.</strong> They know what a box of lights costs. They forget the ladder, the roofline clips, the timer, the January takedown and the storage.</li>
<li><strong>They can't tell what's included.</strong> Is takedown in the price? Do they own the lights or lease them? Who fixes a dead strand in December? A quote that doesn't say invites "let me think about it."</li>
<li><strong>Timing.</strong> "Let's wait until after Halloween" or "after the first paycheck in November."</li>
<li><strong>They picked someone else</strong> and feel awkward telling you.</li>
</ul>
<p>And plenty of companies never follow up at all. In October, when you're quoting by day and hanging lights by night, it's easy to see why. That leaves room for the company that does.</p>

<h2>How much is a better close rate worth for a holiday lighting company?</h2>
<p>The formula, with room for your own numbers:</p>
<div class="callout"><p><strong>Extra revenue = quotes sent × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> in your busiest month you send 60 quotes. Your average job is $1,500 and you close 40%, so 24 installs. These match the example numbers in our free tools.</p>
<p>Lift that to 45%: 60 × 0.05 = <strong>3 more installs</strong>. 3 × $1,500 = <strong>$4,500 more this season</strong>.</p>
<p>Now the part other trades don't get: a holiday lighting customer can come back every year. If 60% of them rebook next fall (an example rate, use your own), those 3 installs bring about 1.8 jobs next year, another <strong>$2,700</strong>, before counting a third season.</p>
<p>That's revenue, not profit. Multiply by your gross margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Installs (out of 60 quotes)</th><th>Revenue at $1,500</th><th>Change vs 40%</th></tr></thead>
<tbody>
<tr><td>30%</td><td>18</td><td>$27,000</td><td>-$9,000</td></tr>
<tr><td>35%</td><td>21</td><td>$31,500</td><td>-$4,500</td></tr>
<tr><td>40%</td><td>24</td><td>$36,000</td><td>-</td></tr>
<tr><td>45%</td><td>27</td><td>$40,500</td><td>+$4,500</td></tr>
<tr><td>50%</td><td>30</td><td>$45,000</td><td>+$9,000</td></tr>
</tbody>
</table>
<p>Is $1,500 your number? Maybe not. ${FIXR()} puts the national average for a professional install at $450, with most homeowners paying $250 to $650 (updated January 2025). In ${JOBBER()} (2024), Dave Moerman of Revive Services says his minimum is $495 and his average holiday lights job is around $1,000. Bigger homes, trees, commercial buildings and leased-light packages push the average up. Swap in your own ticket and the table still tells you the same thing: a few more yeses a month adds up fast.</p>

<h2>The 6-touch holiday lighting quote follow-up sequence</h2>
<p>A remodeler or roofer can run a follow-up over two weeks or more. You often can't: by the time day 14 arrives, the dates you quoted may be gone. So this sequence is tighter: six touches in nine days, each one giving the customer something new to answer, and all of it finished while you still have install dates to offer.</p>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, within an hour</td><td>Text</td><td>Confirms the quote arrived and what's included</td></tr>
<tr><td>2</td><td>Day 1</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>3</td><td>Day 2</td><td>Text with photos</td><td>What a house like theirs looks like lit</td></tr>
<tr><td>4</td><td>Day 4</td><td>Text</td><td>A smaller option if budget is the issue</td></tr>
<tr><td>5</td><td>Day 6</td><td>Text</td><td>A real install date</td></tr>
<tr><td>6</td><td>Day 9</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Anything in brackets is yours to fill in, and anything that isn't true for your business comes out.</p>

<h3>Touch 1, day 0: did it arrive?</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent your quote for lights on [street]: roofline and the two front trees, installed, maintained through the season, taken down in January. Did it come through OK? Reply STOP to opt out of texts.</p></blockquote>
<p>Naming takedown and maintenance in the first text answers the two questions people are too polite to ask.</p>

<h3>Touch 2, day 1: a quick call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the lights on [street]. No pressure, just checking whether you'd like warm white or multicolor, and whether you want to own the lights or have us supply them each year. Call or text me at [number].</p></blockquote>

<h3>Touch 3, day 2: show them</h3>
<blockquote class="callout"><p>Hi [first name], here are two houses we did last year with a roofline like yours. Yours would look like the first one, plus the trees. Questions?</p></blockquote>
<p>A photo of a lit house sells more than any line you can write. If you make design mockups on a photo of their house, send that instead.</p>

<h3>Touch 4, day 4: a smaller option</h3>
<blockquote class="callout"><p>Hi [first name], if the full package is more than you wanted to spend this year, we can do just the front roofline for [price]. You can always add trees next year. Want me to send that version?</p></blockquote>
<p>A smaller first-year install is still a customer you can rebook and grow next fall.</p>

<h3>Touch 5, day 6: a real date</h3>
<blockquote class="callout"><p>Hi [first name], I have installs open on [Tuesday, Nov 10] and [Saturday, Nov 14] in your area. Want me to hold one?</p></blockquote>
<p>Only send dates you actually have. Neighbors compare notes, and a fake "last slot" gets found out.</p>

<h3>Touch 6, day 9: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your lighting quote open or close it out for this year? Either is fine, and thanks for asking us.</p></blockquote>
<p>This one often gets the reply the others didn't. Some people answer "we're doing it ourselves this year", which is worth knowing: put them on your list for a January takedown offer and next fall's early-bird text. Our guide to ${A("/guides/revive-old-holiday-lighting-estimates", "reviving old holiday lighting quotes")} covers what to send and when.</p>

<h2>What not to do when following up on a lighting quote</h2>
<ul>
<li><strong>No fake deadlines.</strong> Real ones are fine. If you offer a lower price for installing before the post-Thanksgiving rush, say so: ${FIXR("Fixr")} notes some companies give a 10 to 20% package discount for early installs.</li>
<li><strong>Don't discount on touch 2.</strong> Offer a smaller package before you cut the price of the big one.</li>
<li><strong>Don't text at night.</strong> You'll be finishing installs after dark. Schedule the texts for daytime anyway.</li>
<li><strong>Stop on any reply.</strong> A question gets a person, not the next scheduled text. A no ends it.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Save the review ask for later.</strong> Ask once the lights are on and working, or at takedown. Send it to your Google profile only, never for a discount. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-holiday-lighting", "getting more Google reviews for a holiday lighting company")} covers timing.</li>
</ul>

<h2>How do I automate follow-up on Christmas light quotes?</h2>
<p>Three honest options:</p>
<ol>
<li><strong>A person and a list.</strong> A spouse, partner or part-time office helper working the quote list every morning in October beats software nobody opens.</li>
<li><strong>Your job software.</strong> Jobber, Housecall Pro and lighting-focused tools like QuoteIQ handle quotes and scheduling, and some send follow-ups: ${QUOTEIQ()} says it sends automated follow-up emails a few days after a quote on its Pro plan. If your crew already lives in one of these, start there. Our ${A("/guides/holiday-lighting-software-reviews", "holiday lighting software reviews")} compare them.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, the call reminder lands on whoever's in the truck, and everything stops when the customer replies.</li>
</ol>
<p>The third one is what we set up at TableTurnerr: the quote goes out from your job software, the follow-up runs in the CRM, and replies land in one inbox so nothing gets lost during the rush. If quotes are getting lost because the calls never got answered in the first place, see the ${A("/guides/holiday-lighting-october-rush-playbook", "holiday lighting October rush playbook")}.</p>
<p>Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=holiday-lighting", "holiday lighting quote follow-up text generator")} writes a full sequence of texts and voicemail scripts with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/holiday-lighting/crm-automation", "CRM follow-up automation for holiday lighting companies")}: quote sequences that stop on a reply, missed-call text-back during the rush and a Google review request after every install. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should I follow up on a Christmas light quote?", "Within an hour. Send a short text confirming the quote arrived and what it includes, then call the next day. In the fall rush, finish the whole sequence in about 9 days, because your install dates fill up."],
      ["How many times should I follow up on a holiday lighting quote?", "About six touches over 9 days works: five texts and one call, each one useful. Stop as soon as the customer replies, and move quiet ones to a list for next season instead of deleting them."],
      ["What should I text a customer who went quiet after a lighting quote?", "Give them something: photos of a similar house you lit, a smaller package such as roofline only, an answer to whether takedown is included, or a real install date. On the last touch, ask whether to keep the quote open or close it out."],
      ["What is a good close rate for Christmas light quotes?", "We didn't find a reliable industry benchmark. Our free tools use 40% as an example. Track your own: quotes accepted divided by quotes sent this season, and compare it to last season."],
      ["Should I offer a discount to close a holiday lighting quote?", "Offer a smaller package first. If you give a real early-install price, say so plainly; Fixr notes some companies offer 10 to 20% off for installing before the post-Thanksgiving rush. Don't invent deadlines."],
      ["What if the customer says they'll hang the lights themselves?", "Thank them and ask if you can check in later. Many DIY customers are glad to hear about a January takedown service, and some come back next fall after a season on the ladder."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-holiday-lighting-estimates",
    path: "/guides/revive-old-holiday-lighting-estimates",
    title: "Revive Old Holiday Lighting Quotes: Who to Text and When",
    description: "How to revive last season's unsold Christmas light quotes: who to contact, the best months to send, texts to copy, consent rules, and what 5% is worth.",
    h1: "How to revive old holiday lighting quotes (and when to send)",
    lede: "Last season's unsold Christmas light quotes are the cheapest leads you have: you already measured the house and the homeowner already knows your name. Sort out anyone who said no, then contact the rest at the right moment, usually August or September before the rush, with one honest reason to talk. If 5% of 200 old quotes ask for a fresh price and you close 40% of those, that's 4 installs that can come back every year.",
    eyebrow: "Unsold quotes", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list before next season?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold lighting quote from the last two seasons. Remove anyone who said no, chose another company, moved or asked not to be contacted. Sort the rest by why they went quiet: "next year", price, "you were booked up" or "we did it ourselves." Send each group one short message at the right time of year, follow up once, then stop. Text only people who agreed to texts; call, email or mail the rest. Example: 200 contactable quotes × 5% who want a fresh price × 40% close × $1,500 = $6,000 this season, and those customers can rebook every fall.</p></div>

<p>Every holiday lighting company ends the season with a list of quotes that never closed. Some of those people said "next year" and meant it. Some called on December 10th when you were already full. Some hung the lights themselves and swore never again. Nobody called them back, because by January you were taking lights down and by February you were done thinking about Christmas.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/holiday-lighting-estimate-follow-up", "6-touch holiday lighting quote follow-up")} instead.</p>

<h2>When should I follow up on last year's Christmas light quotes?</h2>
<p>Timing matters more in this trade than almost any other. Send a "want lights this year?" text in April and it gets ignored. Send it in late August and it lands just as people start thinking about it. ${QUOTEIQ()}, a software vendor that sells to lighting companies, describes the season the same way: selling starts in late summer and early fall, installs usually begin in October, the busiest weeks run up to Thanksgiving and takedowns run through January. It suggests early quotes and rebooking in August and September.</p>
<table>
<thead><tr><th>When</th><th>Who to contact</th><th>Why then</th></tr></thead>
<tbody>
<tr><td>Mid-August to September</td><td>"Next year", price and "you were booked up" groups</td><td>Before the rush: you have open dates and they haven't hired anyone yet</td></tr>
<tr><td>Early October</td><td>Anyone who didn't answer the first round</td><td>One follow-up while dates are still open</td></tr>
<tr><td>Early December</td><td>This season's quiet quotes, only if you still have install capacity</td><td>Late deciders who just got the party invite list together</td></tr>
<tr><td>Late December to January</td><td>"We did it ourselves" group</td><td>Takedown-only offer, and a name to remember next fall</td></tr>
</tbody>
</table>
<p>Reading this in December? Your best move is to tag every quiet quote from this season with a reason now, while you remember why it went quiet, and put the August list on your calendar.</p>

<h2>Which old holiday lighting quotes are worth contacting?</h2>
<table>
<thead><tr><th>Group</th><th>Why it went quiet</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Next year"</td><td>Timing, budget that month, new house</td><td>Yes, first</td><td>"You mentioned next year. It's next year."</td></tr>
<tr><td>You were booked up</td><td>Called too late</td><td>Yes, first</td><td>First pick of dates before you open the calendar</td></tr>
<tr><td>Price was the problem</td><td>Budget</td><td>Yes</td><td>A smaller package or a leased-light option</td></tr>
<tr><td>Did it themselves</td><td>DIY</td><td>Yes, carefully</td><td>Takedown in January, a full install next fall</td></tr>
<tr><td>Never replied at all</td><td>Unknown</td><td>Once</td><td>"Still want lights this year?"</td></tr>
<tr><td>Chose another company</td><td>Done for now</td><td>Not this year</td><td>-</td></tr>
<tr><td>Said no, opted out or asked not to be contacted</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with last season's quotes and work back. People remember who quoted their lights a year ago. Two years ago, name the street and what you quoted before it clicks.</p>

<h2>What should I text an old Christmas light lead?</h2>
<p>Three rules: one honest reason to get in touch, one question, an easy way out. Don't promise last year's price unless you'll honor it. Offer to re-check the quote instead.</p>

<h3>The "next year" text (late August or September)</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last fall we quoted lights for your house on [street] and you said maybe next year. We're opening the install calendar now. Want me to re-check the quote and hold an early date? Reply STOP to opt out.</p></blockquote>

<h3>The "we were booked up" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. Last December you called after we were already full, and I'm sorry we couldn't get to you. I'm giving you first pick of install dates before we open the calendar to everyone. Interested? Reply STOP to opt out.</p></blockquote>

<h3>The price text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When we quoted your lights last year, the full package was more than you wanted to spend. We can start with just the front roofline for [price], lights supplied and taken down in January. Want me to send that version? Reply STOP to opt out.</p></blockquote>
<p>If you offer early-install pricing, this is the place for it. ${FIXR()} notes some companies give a 10 to 20% package discount for installing before the post-Thanksgiving busy season. Only offer what you'll stand behind.</p>

<h3>The DIY takedown text (late December or January)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. If you hung your own lights this year and don't feel like getting back on the ladder, we do takedowns in January. Want a price? Reply STOP to opt out.</p></blockquote>
<p>Takedown-only is a small job, but it gets you on the roof, lets you see the house and puts your name in their phone for next fall. ${FIXR("Fixr")} puts standalone removal at $125 to $350, or about $0.50 to $0.65 per linear foot (updated January 2025), though most companies bundle it with the install.</p>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if you've got your lights sorted. Should I take you off my list for this year?</p></blockquote>
<p>Two messages per person per round, then leave them alone until the next round. Prefer calling? The same lines work as a 30-second call: who you are, the street, the reason, one question.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice. Texting rules change, and fines for getting them wrong are real.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your quote form had a clear line agreeing to texts, you're in better shape. If not, call (do-not-call rules apply), email with an unsubscribe link, or mail a postcard.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")}.</li>
<li><strong>Daytime only.</strong> ${CFR()} bar telephone solicitations before 8am or after 9pm in the recipient's local time, and some states are stricter.</li>
<li><strong>Small batches.</strong> Send 20 to 40 a day so every reply gets answered the same day. In September that's easy. In November it isn't, which is one more reason to work the list early.</li>
<li><strong>Say who you are</strong> in the first line: your name, company and their street.</li>
<li><strong>Honor STOP instantly,</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving old holiday lighting quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who want a fresh price × your close rate on those × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 280 unsold quotes from the last two seasons. Remove the 80 who said no, chose someone else, moved or opted out: <strong>200 left</strong>.</p>
<p>5% ask for a fresh price: 200 × 0.05 = <strong>10 re-quotes</strong>.</p>
<p>You close 40% of those (the example rate in our free tools): 10 × 0.40 = <strong>4 installs</strong>.</p>
<p>At a $1,500 example job: 4 × $1,500 = <strong>$6,000</strong> this season.</p>
<p>And if those 4 stay with you for three seasons (an example, not a promise): 4 × $1,500 × 3 = <strong>$18,000</strong> from one round of texts.</p></div>

<table>
<thead><tr><th>Share who want a fresh price</th><th>Re-quotes (of 200)</th><th>Installs at 40% close</th><th>This season at $1,500</th><th>Over 3 seasons</th></tr></thead>
<tbody>
<tr><td>2%</td><td>4</td><td>1.6</td><td>$2,400</td><td>$7,200</td></tr>
<tr><td>5%</td><td>10</td><td>4</td><td>$6,000</td><td>$18,000</td></tr>
<tr><td>8%</td><td>16</td><td>6.4</td><td>$9,600</td><td>$28,800</td></tr>
</tbody>
</table>
<p>Your ticket may be lower: ${FIXR()} puts the national average install at $450 (updated January 2025). Run it with your own count, close rate and job size in our free ${A("/tools/unsold-estimate-calculator?trade=holiday-lighting", "unsold holiday lighting quote calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I keep lighting quotes from dying every January?</h2>
<ol>
<li><strong>Tag the reason</strong> each time a quote goes quiet: next year, price, booked up, DIY, unknown.</li>
<li><strong>Put the August round on the calendar now,</strong> with the list already sorted.</li>
<li><strong>Keep this year's customers separate.</strong> Rebooking last season's customers is its own campaign. Our guide to ${A("/guides/win-back-past-customers", "winning back past customers")} covers it.</li>
<li><strong>Review it after the season:</strong> how many came back, which text got replies, how many dates you filled before November.</li>
</ol>
<p>A careful spouse or office helper with a spreadsheet can run this. So can most job software, if someone sets up the reminders. What breaks it is that nobody thinks about Christmas lights in August. That's why we set these rounds up to send on their own in the CRMs we manage at TableTurnerr, with the list imported from your job software or a spreadsheet. For more ways to fill the calendar, see our ${A("/guides/holiday-lighting-marketing-ideas", "holiday lighting marketing ideas")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number at the right time of year and make sure every reply gets answered. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/holiday-lighting", "marketing for holiday lighting companies")}.</p>`,
    faq: [
      ["Is it worth following up on Christmas light quotes from last year?", "Usually, yes. Many people who said \"next year\" or called after you were booked up never hired anyone. Start with those groups, and skip anyone who said no or chose another company."],
      ["When is the best time to contact old holiday lighting leads?", "Late August through September, before the rush, when you have open dates and they haven't hired anyone. One follow-up in early October. DIY customers can get a takedown offer in late December or January."],
      ["Is it legal to text old Christmas light leads?", "It depends on consent. Marketing texts generally need the person's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or mail a postcard. This is not legal advice."],
      ["Should I honor last year's price on a holiday lighting quote?", "Only if you're willing to. Light, clip and labor costs change, so offer to re-check the quote rather than promising the old number."],
      ["What should I say to someone who hung their own lights?", "Offer a January takedown, then ask if you can check in next fall. It's a small job that gets your name in their phone, and many DIY customers are tired of the ladder by then."],
      ["How many old lighting quotes come back?", "It varies by list. Run the math at 2% and 5% of contactable quotes asking for a fresh price, use your own close rate and job size, then track what actually happens and adjust."],
    ],
  },

  // ---------------------------------------------------------------- 3. Off-season marketing
  {
    slug: "holiday-lighting-off-season-marketing",
    path: "/guides/holiday-lighting-off-season-marketing",
    title: "Holiday Lighting Off-Season Marketing: February to September",
    description: "What a Christmas light company should do in the off season: rebook at takedown, get reviews, add year-round lighting work and open the fall calendar early.",
    h1: "Holiday lighting off-season marketing: what to do from February to September",
    lede: "In the holiday lighting off season, market to the people who already know you: rebook this year's customers at takedown, ask them for Google reviews, offer year-round lighting work, keep your Google profile active and open next fall's calendar in August. The selling window is only a few weeks, so most of next season is won or lost before October.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want next fall's calendar half full before October?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the off season is where holiday lighting companies make next season. Ask for next year's booking at takedown. Ask every customer for a Google review in January and February. Offer landscape or permanent lighting if you're set up for it. Post this season's photos on your Google profile through the year. Build website pages in spring so they show up by fall. Send an early-booking round to past customers and old quotes in August and September. Example: with 120 customers at a $1,500 example job, every 10 points of rebooking is $18,000 of next season locked in.</p></div>

<p>${JOBBER()} puts it plainly: the holiday light season is only about two months long. That leaves ten months, and plenty of owners spend them running another business. Lights are often the winter work for landscapers, pressure washers, gutter and window cleaners. That's fine. But a few hours a month on the lighting side, at the right moments, decides how full next November is.</p>

<p>The work that pays best in the off season costs little, because it's aimed at people who already know you.</p>

<h2>What do Christmas light companies do in the off season?</h2>

<h3>1. Rebook at takedown</h3>
<p>Takedown is an easy sales visit to waste. The customer just had a season of lights they didn't have to hang. Ask then, not in October when three competitors are also texting them. In the same Jobber article, Dave Moerman of Revive Services calls lights "a recurring business model," and the article suggests offering returning clients a discount once their lights are paid off.</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Your lights are down and stored. Thanks for having us this year! Want me to hold the same install week for next fall? Returning customers get [your offer]. Reply STOP to opt out.</p></blockquote>
<p>Whatever you offer, write the "yes" down with a date. A list of "probably" in January is worth much less than a calendar of holds.</p>

<h3>2. Google reviews in January and February</h3>
<p>Ask every customer from this season who wasn't already asked, while the display is still fresh in their mind. Send them to your Google profile only, with no discount or gift for the review. Recent reviews help when people start searching again next fall. Cooling Comfort, an HVAC client of ours in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. A small list is enough if you ask everyone on it. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-holiday-lighting", "getting more Google reviews for a holiday lighting company")} has the timing and the messages.</p>

<h3>3. Year-round lighting work</h3>
<p>You already have ladders, lifts, crews who work at height and customers who trust you on their roof. Depending on your skills, licensing and market:</p>
<ul>
<li><strong>Landscape and outdoor lighting.</strong> ${FIXR_OUTDOOR()} puts the national average for outdoor lighting at $3,000, with most projects at $2,000 to $4,000 (updated January 2025). That's a bigger ticket than most holiday installs.</li>
<li><strong>Permanent trim lighting.</strong> Customers who are tired of the install-and-takedown cycle may ask. Learn the products before you sell them.</li>
<li><strong>Event and patio lighting:</strong> string lights for backyards, weddings, graduation parties and summer events.</li>
<li><strong>Other holidays:</strong> Halloween, July 4th or game-day displays for commercial clients.</li>
</ul>
<p>Check your state's licensing rules before doing any wiring. Low-voltage and line-voltage work aren't treated the same everywhere.</p>

<h3>4. Keep your Google profile active</h3>
<p>Post your best lit-house photos through the year, plus any summer lighting jobs. An active profile with fresh photos looks like a company that's open, not one that disappears in January. Here's ${A("/guides/google-business-profile-photos-and-posts", "what to post on your Google Business Profile")}, and our guide on ${A("/guides/how-to-rank-higher-on-google-maps-for-holiday-lighting", "ranking higher on Google Maps as a holiday lighting company")} covers the rest.</p>

<h3>5. Build website pages in spring</h3>
<p>New pages take time to show up on Google. A page for "Christmas light installation in [town]" built in October is late. Build it in March or April: one page per town you want more of, a commercial lighting page, a page on takedown and storage, with photos of houses you lit there.</p>

<h3>6. Open the fall calendar in August</h3>
<p>Send an early-booking round to past customers who didn't rebook at takedown, plus old quotes. ${QUOTEIQ()}, a vendor that sells to lighting companies, suggests early quotes and rebooking in August and September. If you offer early-install pricing, ${FIXR()} notes some companies give a 10 to 20% discount for installing before the post-Thanksgiving busy season. Our guide to ${A("/guides/revive-old-holiday-lighting-estimates", "reviving old holiday lighting quotes")} has the texts and consent rules.</p>

<h2>Month-by-month holiday lighting off-season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>January</td><td>Takedown and rebook</td><td>Ask for next year's booking at every takedown. Tag every quiet quote with a reason. Thank-you texts with no ask.</td></tr>
<tr><td>February</td><td>Reviews</td><td>Ask every customer from this season for a Google review. Count lights to repair or replace. Note which towns booked best.</td></tr>
<tr><td>March-April</td><td>Website and profile</td><td>Build town and commercial pages. Post lit-house photos. Pitch outdoor or patio lighting to past customers.</td></tr>
<tr><td>May-July</td><td>Year-round work</td><td>Landscape, patio and event lighting. Monthly Google profile posts. Order lights, clips and spare bulbs for the fall.</td></tr>
<tr><td>August</td><td>Early booking</td><td>Send past customers who haven't rebooked a hold-your-date text. First round to "next year" and "booked up" quotes.</td></tr>
<tr><td>September</td><td>Fill the calendar</td><td>Second round to old quotes. Get phones covered for the rush. Commercial proposals out.</td></tr>
</tbody>
</table>
<p>Jobber's advice for a new lighting business is to start marketing in late October. By then, the customers you already know should mostly be booked, so October marketing fills the gaps instead of the whole calendar.</p>

<h2>Is off-season marketing worth it for a lighting company? The math</h2>
<div class="callout"><p><strong>Next season locked in = customers this year × rebooking rate × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you did 120 installs this season at a $1,500 example job, $180,000 in all.</p>
<p>Rebooking: if asking at takedown moves your rebooking rate from 60% to 70% (example rates, use your own), that's 120 × 0.10 = <strong>12 more returning customers</strong>, 12 × $1,500 = <strong>$18,000</strong> of next season booked before you spend anything on ads.</p>
<p>Year-round lighting: if 5% of those 120 buy outdoor lighting at Fixr's $3,000 national average, that's 6 × $3,000 = <strong>$18,000</strong> of summer work.</p>
<p>Reviews: if a third of the 120 leave a Google review, that's <strong>40 new reviews</strong> heading into fall.</p>
<p>Swap in your own customer count, job size and rates. Even at half, it's a lot of work for a few hours of texts and calls, because the people on these lists already know you.</p></div>

<table>
<thead><tr><th>Rebooking rate</th><th>Returning customers (of 120)</th><th>Next season at $1,500</th></tr></thead>
<tbody>
<tr><td>50%</td><td>60</td><td>$90,000</td></tr>
<tr><td>60%</td><td>72</td><td>$108,000</td></tr>
<tr><td>70%</td><td>84</td><td>$126,000</td></tr>
<tr><td>80%</td><td>96</td><td>$144,000</td></tr>
</tbody>
</table>
<p>Not sure what your rebooking rate is? Count how many of last year's customers you installed again this year. That one number tells you how much of your marketing budget has to go to new customers. Our ${A("/guides/holiday-lighting-marketing-budget", "holiday lighting marketing budget guide")} works through the rest.</p>

<h2>What doesn't work in the holiday lighting off season?</h2>
<ul>
<li><strong>Going dark until October.</strong> Your Google profile goes stale and the customers you had get texted by someone else first.</li>
<li><strong>Christmas ads in spring.</strong> Nobody is shopping for holiday lights in April. Save ad money for late summer and fall.</li>
<li><strong>Deep discounts for everyone.</strong> A real returning-customer offer or early-install price is easier to stand behind than a blanket sale that trains people to wait.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts and someone ready to answer every reply.</li>
</ul>
<p>Looking for more channels? Our ${A("/guides/holiday-lighting-marketing-ideas", "holiday lighting marketing ideas")} rank them by cost.</p>

<h2>Where do you stand before booking season?</h2>
<p>Summer is also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your lighting company shows up on Google across your service area and how your reviews stack up against the companies ranking above you, so you know what to fix before the phones get busy in the fall. It's what we look at first when a lighting company asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run the off-season work for holiday lighting companies: rebooking and early-booking texts, old quote rounds, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["What do Christmas light installers do the rest of the year?", "Many run another trade, such as landscaping, pressure washing or gutter cleaning. On the lighting side, the off season is for rebooking customers, collecting Google reviews, year-round lighting jobs like landscape or patio lighting, and opening next fall's calendar early."],
      ["When should a holiday lighting company start marketing for next season?", "At takedown in January, by asking customers to hold next year's date. Then send an early-booking round to past customers and old quotes in August and September, before the October rush."],
      ["How do I get Christmas light customers to come back every year?", "Ask at takedown, while they're happy, and write down a held week. Offer a real returning-customer benefit, and follow up in August with anyone who said maybe."],
      ["Should I advertise Christmas lights in the spring?", "Usually not. People don't shop for holiday lights in spring. Use that time for reviews, website pages and year-round lighting work, and save ad money for late summer and fall."],
      ["Is landscape lighting a good add-on for a holiday lighting company?", "It can be if you have the skills and any license your state requires for wiring. Fixr puts the national average for outdoor lighting at $3,000 (updated January 2025), and your holiday customers already trust you on their property."],
      ["Is January a good time to ask for Google reviews?", "Yes. The display is fresh in the customer's mind and you have time to ask everyone. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
