// Handyman "blueprint" guides, batch C (added 2026-12-02, copied from roofing-c.mjs in handymen's own words).
// Each page answers a search a handyman business owner makes when money is slipping away, does the math with example
// numbers the owner can swap for their own (the same examples as the free tools' handyman preset in
// app/lib/trade-presets.ts: $300 average job, 30 calls a week, 50% close, spring rush as the busy spell), credits other
// options, and points to one lead magnet.
//
// Queries targeted and intent:
// 1. handyman-estimate-follow-up: "how to follow up on a handyman quote", "handyman estimate follow up text",
//    "customer not responding after handyman quote", "how to close more handyman jobs", "punch list quote follow up".
//    Intent: most small jobs are priced on the phone or on the spot, but the written quotes (punch lists, pre-listing
//    repair lists, drywall and paint, doors, deck boards) go quiet. The generic page
//    (/guides/how-to-follow-up-on-an-estimate) is linked, not repeated: this one is about handyman quotes (long lists,
//    splitting the list, realtor and landlord deadlines, license limits on bundled quotes) and does the close-rate math.
//    Magnet: /tools/estimate-follow-up-texts?trade=handyman.
// 2. revive-old-handyman-estimates: "old handyman quotes", "handyman lead reactivation", "unsold handyman estimates",
//    "follow up with old handyman customers". Intent: owner has two years of quotes and "while I was there I noticed"
//    notes nobody followed up on and wants to work them without spamming anyone.
//    Magnet: /tools/unsold-estimate-calculator?trade=handyman.
// 3. handyman-slow-season-marketing: "handyman slow season", "handyman business slow in winter", "how to get handyman
//    work in January", "handyman off season ideas". Intent: owner wants a plan for the quiet weeks after the holidays.
//    The existing /blog/handyman-marketing-ideas (general ideas) is linked, not repeated: this one is about timing and
//    what to sell when calls drop. Magnet: free Google Maps audit.
//
// Sources read 2026-12-02: Fixr handyman cost page (updated 2025-01-30: $300 national average, $150-$600 range, about
// $65 an hour, drywall repair $275-$800, door installation $200-$300, TV mount $300-$400); Yelp "Maycember Madness"
// data article (May 2025 vs April 2025: handyman project requests up 200% and peaking in May); CSLB press release
// #24-21 (2024-12-30: California's handyperson exemption rises from $500 to $1,000 on 2025-01-01, total of labor,
// materials and all other costs, no workers hired, no permit needed).
// 47 CFR 64.1200(c)(1) via Cornell LII (fetched 2026-12-02: no telephone solicitation before 8am or after 9pm local time).
// Fact-check 2026-12-02: removed the "16% same-day follow-up" (Valley Marketing Group) and "Hatch 163,212 campaigns / 7
// messages over 7 days" (Growigami) figures; both pages were fetched and no longer contain those numbers.
// Left out as unverifiable: any handyman-specific "normal" close rate on quotes (no source found; owners are told to
// count their own); a dated national handyman search curve by month (WebFX's seasonal data covers HVAC, plumbing,
// electrical and roofing only; no Google Trends figure was fetched), so January-February is described as "quiet for
// many handymen" with a prompt to check their own booking history; a Mr. Handyman franchise page on winter specials
// (returned 403); Angi's handyman price list (returned 403); Housecall Pro's seasonal job ideas page (returned 410).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const FIXR = (t = "Fixr") => A("https://www.fixr.com/costs/handyman", t);
const YELP = (t = "Yelp's 2025 request data") => A("https://www.yelp.com/article/maycember-madness-the-yelp-data-behind-parents-busiest-month", t);
const CSLB = (t = "California's Contractors State License Board") => A("https://www.cslb.ca.gov/Resources/PressReleases/2024/AB2622.FINAL.pdf", t);
const TCPA = (t = "Federal rules") => A("https://www.law.cornell.edu/cfr/text/47/64.1200", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `Jobber connects as an official integration, Housecall Pro connects on its plan that allows integrations, and Workiz, QuickBooks and others connect through Zapier or Make. No software at all? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Estimate follow-up
  {
    slug: "handyman-estimate-follow-up",
    path: "/guides/handyman-estimate-follow-up",
    title: "Handyman Estimate Follow-Up: A 6-Touch Plan With Texts",
    description: "How to follow up on a handyman quote: a 6-touch plan over two weeks, texts to copy, how to split a long list, and what a better close rate is worth.",
    h1: "How to follow up on a handyman quote: the 6-touch plan (with texts to copy)",
    lede: "Follow up on a handyman quote with six short touches over about two weeks: a text the same day, a scheduling question, an offer to split the list, one phone call, a real date and a polite \"keep it open or close it out?\" Stop the moment they reply. On 40 written quotes a month at a $300 average job, every 10 points of close rate is 4 more jobs a month.",
    eyebrow: "Handyman sales", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want your handyman quotes to follow up by themselves?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text the quote the same day with the list of items in plain words. On day 2, ask if they want a spot on the schedule. On day 4, offer to do the most urgent items first if the whole list is more than they planned to spend. Call once on day 7, offer a real date on day 10 and send a "keep it open or close it out?" text on day 14. Stop the moment they reply. Example: 40 written quotes a month at a $300 average job, moving your close rate from 50% to 60% is 4 more jobs, about $1,200 a month or $14,400 a year, before counting the repeat work those customers bring.</p></div>

<p>Most handyman work never needs a written quote. You price the faucet or the TV mount on the phone and show up. The jobs that do get written up are the ones that go quiet: the eleven-item punch list, the pre-listing repairs a realtor sent over, the drywall patch plus paint plus two doors that stick. Those are your bigger tickets, and they're exactly the ones that sit in someone's inbox while they think about it.</p>

<p>If you want the plain version that works for any trade, our ${A("/guides/how-to-follow-up-on-an-estimate", "general guide to following up on an estimate")} has a five-message schedule. This page is the handyman version: long lists, small urgent items mixed with "someday" items, and customers who often have a landlord, a spouse or a closing date in the picture.</p>

<h2>Why do customers stop responding after a handyman quote?</h2>
<ul>
<li><strong>The list added up to more than they expected.</strong> Each item felt small. The total didn't.</li>
<li><strong>Nothing on it is urgent.</strong> A sticky door and a loose railing can wait another month, and then another.</li>
<li><strong>They're comparing.</strong> A neighbor's guy, an app, a nephew with a drill. Most won't tell you.</li>
<li><strong>Someone else has to say yes.</strong> A spouse, a landlord, an HOA, or a realtor waiting on the inspection report.</li>
<li><strong>They forgot.</strong> Handyman jobs are low-stakes for the customer, so they slip down the list.</li>
</ul>
<p>Most owners send the quote and wait, because they're on a ladder somewhere else. Follow-up happens at night, if it happens, and by then the customer has moved on to the next thing on their mind. A short, planned sequence fixes that without you having to remember who's due for a text.</p>

<h2>How much is a better handyman close rate worth?</h2>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Extra revenue a month = written quotes a month × close-rate lift × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> say you send 40 written quotes a month, your average job is $300 and you close 50% today, so 20 jobs. For a sense of scale, ${FIXR()} puts the national average cost of hiring a handyman at $300, with most jobs between $150 and $600.</p>
<p>Lift that to 60%: 40 × 0.10 = 4 more jobs a month. 4 × $300 = <strong>$1,200 more a month</strong>, or <strong>$14,400 a year</strong>.</p>
<p>Written quotes usually run bigger than phone-priced jobs. If yours average $750 (example), the same lift is 4 × $750 = <strong>$3,000 a month</strong>, or <strong>$36,000 a year</strong>.</p>
<p>That's revenue, not profit. Multiply by your own margin to see what lands in your pocket.</p></div>

<table>
<thead><tr><th>Close rate</th><th>Jobs booked (out of 40 quotes)</th><th>Monthly revenue at $300</th><th>Change vs 50%</th></tr></thead>
<tbody>
<tr><td>40%</td><td>16</td><td>$4,800</td><td>-$1,200</td></tr>
<tr><td>50%</td><td>20</td><td>$6,000</td><td>-</td></tr>
<tr><td>60%</td><td>24</td><td>$7,200</td><td>+$1,200</td></tr>
<tr><td>70%</td><td>28</td><td>$8,400</td><td>+$2,400</td></tr>
</tbody>
</table>
<p>We didn't find a trustworthy industry benchmark for handyman quote close rates, so use your own: count quotes sent and quotes booked over the last 90 days. The number also understates the win. A customer who books the punch list often calls you again for the next thing instead of searching.</p>

<h2>The 6-touch handyman quote follow-up plan</h2>
<table>
<thead><tr><th>Touch</th><th>When</th><th>How</th><th>What it gives them</th></tr></thead>
<tbody>
<tr><td>1</td><td>Day 0, same day</td><td>Text</td><td>The list in plain words, easy to edit</td></tr>
<tr><td>2</td><td>Day 2</td><td>Text</td><td>A simple scheduling question</td></tr>
<tr><td>3</td><td>Day 4</td><td>Text</td><td>A smaller first visit if budget is the problem</td></tr>
<tr><td>4</td><td>Day 7</td><td>Call (voicemail if no answer)</td><td>A real person to ask questions</td></tr>
<tr><td>5</td><td>Day 10</td><td>Text</td><td>A real date when you're nearby</td></tr>
<tr><td>6</td><td>Day 14</td><td>Text</td><td>An easy way to say no</td></tr>
</tbody>
</table>
<p>Swap in your own details. Anything in brackets is yours to fill in.</p>

<h3>Touch 1, day 0: the list, in plain words</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. I just sent the quote for [street]: patch and paint the hallway drywall, rehang the two bedroom doors, re-caulk the tub and fix the loose stair rail. Want to add or drop anything? Reply STOP to opt out of texts.</p></blockquote>

<h3>Touch 2, day 2: a scheduling question</h3>
<blockquote class="callout"><p>Hi [first name], [your name] again. Would mornings or afternoons work better for the work on [street]? It's about [half a day].</p></blockquote>
<p>Asking "when" instead of "did you decide" makes it easy to say yes.</p>

<h3>Touch 3, day 4: split the list</h3>
<blockquote class="callout"><p>Hi [first name], if the full list is more than you wanted to take on right now, I can do the stair rail and the tub first, since those are the safety and water items, and leave the rest for later. Want me to send that version?</p></blockquote>
<p>For long handyman lists, this is often the touch that matters. Many customers won't say "too expensive". They just go quiet. A smaller first visit gets you in the door, and people often add items once you're there.</p>

<h3>Touch 4, day 7: one phone call</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company] about the repairs on [street]. Just calling to see if you had any questions on the quote. Call or text me at [number] whenever suits you.</p></blockquote>

<h3>Touch 5, day 10: a real date</h3>
<blockquote class="callout"><p>Hi [first name], I'm working near [neighborhood] on [Thursday] and have the afternoon open. Want me to take care of your list then?</p></blockquote>
<p>Only send this if it's true. Being nearby is a real reason, and it saves you drive time.</p>

<h3>Touch 6, day 14: make it easy to say no</h3>
<blockquote class="callout"><p>Hi [first name], I don't want to keep bugging you. Should I keep your quote open or close it out for now? Either answer is fine.</p></blockquote>
<p>Why stop at six? Handyman quotes are smaller than remodels, and each touch above gives the customer something new: the list, a time, a smaller option, a person, a date, an exit. Past that, you're just repeating yourself. No answer after day 14? Tag the reason and move them to a long-term list. Our guide to ${A("/guides/revive-old-handyman-estimates", "reviving old handyman quotes")} covers what to send months later.</p>

<h2>What about realtor, landlord and property manager quotes?</h2>
<ul>
<li><strong>Pre-listing and inspection repairs</strong> have real deadlines: the listing date or the repair-request deadline. Ask the agent for the date and say it in your follow-up. That's not a sales trick, it's the customer's own clock.</li>
<li><strong>Landlords and property managers</strong> care about photos, a clear invoice and the unit being ready on time. Send before-and-after photos from a past turnover with your follow-up.</li>
<li><strong>Owners who live far away</strong> want to know someone will text them when it's done. Say so.</li>
</ul>

<h2>What not to do when following up on a handyman quote</h2>
<ul>
<li><strong>No fake deadlines</strong> or "price good until Friday" unless it's true.</li>
<li><strong>Don't chase every day.</strong> One call in two weeks is enough for a job this size.</li>
<li><strong>Stop on any reply.</strong> A question gets answered by you, not the next scheduled text.</li>
<li><strong>Honor STOP right away</strong> and text during normal daytime hours.</li>
<li><strong>Register your texting number.</strong> Texts sent from software on a local number need A2P 10DLC registration. Here's ${A("/guides/a2p-10dlc-for-contractors", "how A2P 10DLC works for contractors")}.</li>
<li><strong>Don't bundle past your license.</strong> Growing a list into one big quote can push you over your state's limit for unlicensed work. ${CSLB()} says that since January 1, 2025, an unlicensed handyperson in California can take projects up to $1,000 total, counting labor and materials, only with no hired workers and no permit needed. Check your own state.</li>
<li><strong>Don't ask for a review yet.</strong> Ask after the work is done, send them to your Google profile only, and never offer a discount for it. See ${A("/guides/how-to-get-more-google-reviews-for-handyman", "how to get more Google reviews as a handyman")}.</li>
</ul>

<h2>How do I make handyman quote follow-up automatic?</h2>
<ol>
<li><strong>A person and a list.</strong> A spouse, an office helper or you at 7pm with a spreadsheet works if it happens every day.</li>
<li><strong>Your job software.</strong> Jobber and Housecall Pro both track quotes, and depending on the plan they can send reminders. If you already live in one of them, start there. Our ${A("/guides/best-crm-for-handyman", "best CRM for handymen guide")} compares the options.</li>
<li><strong>A CRM automation.</strong> The sequence starts when a quote is marked sent, texts go out on schedule, and everything stops when the customer replies.</li>
</ol>
<p>The third is what we set up for handymen at TableTurnerr: quotes stay in your job software, follow-up runs in the CRM, and replies land in one inbox you can check between jobs. Want to start today by hand? Our free ${A("/tools/estimate-follow-up-texts?trade=handyman", "handyman quote follow-up text generator")} writes the full sequence with your business name in it, ready to copy into your phone or software.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/handyman/crm-automation", "CRM follow-up automation for handyman businesses")}: quote sequences that stop on a reply, missed-call text-back and a Google review request after every job. The CRM costs {{PRICE:crm}}. ${CONNECT}</p>`,
    faq: [
      ["How soon should a handyman follow up on a quote?", "The same day. Send a short text with the list of items in plain words and ask if they want to add or drop anything. Then space a few more touches over about two weeks."],
      ["How many times should I follow up on a handyman estimate?", "About six touches over two weeks is plenty for most handyman quotes: five texts and one call, each with a reason. Stop as soon as the customer replies."],
      ["What do I text a customer who went quiet after a handyman quote?", "Offer a smaller first visit. Most quiet customers think the full list costs too much. Offer to do the urgent or safety items first and leave the rest for later."],
      ["What is a good close rate for handyman quotes?", "We didn't find a reliable industry benchmark. Track your own: quotes booked divided by quotes sent over the last 90 days, then watch whether follow-up moves it."],
      ["Should a handyman call or text to follow up?", "Mostly text, because you're on jobs all day and customers reply when it suits them. Add one phone call around day 7 for people who want to talk it through."],
      ["Can I combine a long repair list into one quote?", "Check your state's license rules first. In California, for example, an unlicensed handyperson can take projects up to $1,000 total, counting labor and materials, only with no hired workers and no permit needed."],
    ],
  },

  // ---------------------------------------------------------------- 2. Revive old estimates
  {
    slug: "revive-old-handyman-estimates",
    path: "/guides/revive-old-handyman-estimates",
    title: "Revive Old Handyman Estimates: Turn Old Lists Into Jobs",
    description: "How to revive unsold handyman quotes and \"while I was there\" notes from the past 2 years: who to contact, texts to send, consent rules, and what 4% is worth.",
    h1: "How to revive old handyman estimates (and the repairs you noticed)",
    lede: "Your unsold handyman quotes from the last two years are some of the cheapest work you'll find: you've been in the house, and the customer knows your name. Remove anyone who said no or opted out, sort the rest by why they stalled, and send each group one honest reason to book. If 4% of 300 old quotes reply and you book half of those, that's 6 jobs, and a shot at 6 repeat customers.",
    eyebrow: "Unsold quotes", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want us to work your old quote list?",
    content: `
<div class="callout"><p><strong>Short version:</strong> pull every unsold quote from the last two years, plus every "while I was there, I noticed..." note. Remove anyone who said no, hired someone else, moved or asked not to be contacted. Sort the rest: waiting for later, too much at once, waiting on someone else, things you noticed. Send each group one short message with a real reason (spring list, guests coming, a smaller first visit), follow up once, then stop. Text only people who agreed to texts. Example: 300 contactable quotes × 4% who reply and want it × 50% booked × $300 = $1,800, plus the repeat work those customers bring.</p></div>

<p>Every handyman has them: the quote for the deck boards that never got a reply, the landlord who said "after the tenant moves out", the couple who wanted the whole list done "after the holidays". And the notes you made on other jobs, like the soft subfloor by the toilet or the gutter pulling away from the fascia. Those homes still have those problems. Usually nobody followed up.</p>

<p>This page is about quotes that are months old. For quotes you sent this week, use our ${A("/guides/handyman-estimate-follow-up", "6-touch handyman quote follow-up plan")} instead.</p>

<h2>Which old handyman quotes are worth contacting?</h2>
<p>Not all of them. Sort first:</p>
<table>
<thead><tr><th>Group</th><th>Why it stalled</th><th>Contact?</th><th>What to open with</th></tr></thead>
<tbody>
<tr><td>"Later"</td><td>After the holidays, in spring, after a trip</td><td>Yes, first</td><td>The timing they gave you</td></tr>
<tr><td>Too much at once</td><td>The full list was over budget</td><td>Yes</td><td>The top two or three items as a smaller visit</td></tr>
<tr><td>Waiting on someone</td><td>Landlord, HOA, spouse, tenant moving out</td><td>Yes</td><td>"Did that get sorted out?"</td></tr>
<tr><td>Things you noticed</td><td>You flagged it on another job</td><td>Yes</td><td>What you saw, honestly, and whether it's urgent</td></tr>
<tr><td>Never replied</td><td>Unknown</td><td>Once</td><td>"Still need it?"</td></tr>
<tr><td>Hired someone else</td><td>Done</td><td>No</td><td>-</td></tr>
<tr><td>Said no or opted out</td><td>-</td><td>Never</td><td>-</td></tr>
<tr><td>Moved or sold</td><td>New owner</td><td>Not by text</td><td>The new owner never agreed to hear from you</td></tr>
</tbody>
</table>
<p>Start with the newest (6 to 12 months) and work back. Name the street and one item from the list so they remember you.</p>

<h2>What should I text an old handyman customer?</h2>
<p>One honest reason, one question, an easy way out. Don't promise the old price: materials change, so offer to re-check the quote instead.</p>

<h3>The "you said later" text</h3>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. Last [fall] I quoted the repairs on [street], the [deck boards and back door], and you mentioned waiting until [spring]. I'm filling the spring schedule now. Want me to re-check the quote and hold a day? Reply STOP to opt out.</p></blockquote>

<h3>The "smaller first visit" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] from [Company]. When I quoted your list last year, the whole thing was a lot at once. I could knock out the [leaky shutoff and the loose railing] in a couple of hours and leave the rest for later. Want a price on just those? Reply STOP to opt out.</p></blockquote>

<h3>The "I noticed" text</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. When I was at [street] in [month] I noticed [the caulk around the tub was failing]. Small now, but water behind tile gets expensive. Want me to take care of it next time I'm nearby? Reply STOP to opt out.</p></blockquote>
<p>Be honest about urgency. "This can wait a year" earns trust and the next call.</p>

<h3>The "before guests arrive" text (send in October)</h3>
<blockquote class="callout"><p>Hi [first name], [your name] with [Company]. If you want the [guest bath and hallway] done before the holidays, I have a few dates left in [November]. Want one? Reply STOP to opt out.</p></blockquote>

<h3>The one follow-up</h3>
<blockquote class="callout"><p>Hi [first name], no worries if that's already handled. Should I take you off my list?</p></blockquote>
<p>Two messages per person per campaign, then leave them alone until the next season.</p>
<p>One more thing on re-quoting: if prices went up and you're working under your state's small-job limit, check the new total. ${CSLB()} says California's handyperson exemption covers projects up to $1,000 including labor and materials, and only with no hired workers and no permit needed.</p>

<h2>How do I contact old leads without spamming them?</h2>
<p>This is general information, not legal advice.</p>
<ul>
<li><strong>Check consent first.</strong> Marketing texts generally need the person's prior written consent. If your quote form or invoice had a clear line agreeing to texts, you're in better shape. If not, call, email with an unsubscribe link, or leave a door hanger when you're next on their street.</li>
<li><strong>Register your number.</strong> Texts from a CRM or phone system on a local number need A2P 10DLC registration. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")}.</li>
<li><strong>Daytime only.</strong> ${TCPA()} limit telemarketing calls and texts to 8am to 9pm in the recipient's time zone, and some states are stricter.</li>
<li><strong>Small batches.</strong> If you're a one-person shop, send 10 to 20 a day so you can answer every reply at lunch or that evening.</li>
<li><strong>Honor STOP instantly</strong> across every list and tool.</li>
</ul>
<p>Our guide to ${A("/guides/text-messaging-for-contractors", "texting customers as a contractor")} covers the day-to-day side.</p>

<h2>What is reviving old handyman quotes worth?</h2>
<div class="callout"><p><strong>Revenue = contactable quotes × share who reply and want it × your close rate × average job</strong></p>
<p><strong>Worked example (example numbers):</strong> you send 40 written quotes a month and close half, so about 20 a month go unsold: 480 over two years. Remove 180 who said no, hired someone else, moved or opted out: <strong>300 left</strong>.</p>
<p>4% reply and want the work: 300 × 0.04 = <strong>12 conversations</strong>.</p>
<p>You book 50% of those: 12 × 0.50 = <strong>6 jobs</strong>. At a $300 average job: 6 × $300 = <strong>$1,800</strong>.</p>
<p>Then the part that matters more: if each of those 6 customers books 2 more jobs over the next year (example), that's 6 × 2 × $300 = <strong>$3,600 more</strong>. Total: <strong>$5,400</strong> from a list you already had.</p>
<p>For scale, ${FIXR()} puts the national average handyman job at $300.</p></div>

<table>
<thead><tr><th>Share who reply and want it</th><th>Conversations (of 300)</th><th>Jobs at 50%</th><th>First-job revenue at $300</th></tr></thead>
<tbody>
<tr><td>2%</td><td>6</td><td>3</td><td>$900</td></tr>
<tr><td>4%</td><td>12</td><td>6</td><td>$1,800</td></tr>
<tr><td>8%</td><td>24</td><td>12</td><td>$3,600</td></tr>
</tbody>
</table>
<p>The per-job dollars are small, which is the point: this only works if it's cheap to run. A few evenings of texts, not a marketing budget. Run it with your own count and average in our free ${A("/tools/unsold-estimate-calculator?trade=handyman", "unsold handyman quote calculator")}, which also shows what a better close rate on new quotes is worth.</p>

<h2>How do I keep old quotes from piling up again?</h2>
<ol>
<li><strong>Tag the reason</strong> when a quote goes quiet: later, budget, waiting on someone, unknown.</li>
<li><strong>Write down what you notice</strong> on every job, with the date and a photo.</li>
<li><strong>Schedule two touches a year:</strong> late winter for the spring list, and October for "before the holidays".</li>
<li><strong>Review monthly:</strong> how many replied, how many booked, which message worked.</li>
</ol>
<p>Jobber, Housecall Pro or a spreadsheet can hold the list. What breaks it is the spring rush, when nobody has time. That's why we set these campaigns up to run on their own in the CRMs we manage for handymen at TableTurnerr. For the same idea aimed at finished jobs, see ${A("/guides/win-back-past-customers", "winning back past customers")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your old quote list, write the messages, send them in small batches from a registered number and route every reply to one inbox you can check between jobs. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT} See ${A("/marketing/handyman/email-sms-campaigns", "text and email campaigns for handyman businesses")}.</p>`,
    faq: [
      ["Is it worth following up on handyman quotes from a year ago?", "Often, yes. The repairs may still need doing, and some customers never hired anyone. Start with people who said \"later\" or found the full list too expensive, and skip anyone who said no."],
      ["What should I say to an old handyman customer?", "Your name, your company, their street and one item from the list. Then one honest reason to book now, like the spring schedule or a smaller first visit, one question, and an easy way to say no."],
      ["Is it legal to text old handyman leads?", "It depends on consent. Marketing texts generally need prior written consent, and texting from software on a local number needs A2P 10DLC registration. Without consent, call, email with an unsubscribe link or leave a door hanger. This is not legal advice."],
      ["Should I honor the price on an old handyman quote?", "Only if you want to. Material prices change, so offer to re-check the quote. If you work under a state small-job license limit, check the new total stays under it."],
      ["How many old handyman quotes turn into jobs?", "It varies by list. Run the math at 2% and 4% of contactable quotes replying, use your own close rate and average job, then track what actually happens."],
      ["How often should I contact old handyman customers?", "About twice a year, with a real reason each time: late winter for the spring list and October for repairs before the holidays. Two messages per campaign, then stop."],
    ],
  },

  // ---------------------------------------------------------------- 3. Slow season marketing
  {
    slug: "handyman-slow-season-marketing",
    path: "/guides/handyman-slow-season-marketing",
    title: "Handyman Slow Season Marketing: Fill January and February",
    description: "Handyman slow season marketing for the quiet weeks: indoor fix-it visits, past customers, realtor and landlord work, Google reviews and booking spring early.",
    h1: "Handyman slow season marketing: how to fill the quiet weeks",
    lede: "When handyman calls slow down, usually right after the holidays, market to people who already know you: past customers, old quotes and this year's jobs that never left a review. Sell indoor work, line up realtors and property managers before spring listings, and book the spring rush in February instead of waiting for May.",
    eyebrow: "Seasonal marketing", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a slow-season plan that fills your spring?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the quiet weeks are when you have time for the marketing you skip in spring. Offer past customers a winter fix-it visit for their indoor list. Revive old quotes. Ask this year's customers for Google reviews. Reach out to realtors and property managers before spring listings and turnovers. Post on your Google profile every week. Then book spring jobs in February and March, because ${YELP("Yelp's data")} shows handyman project requests jumped 200% from April to May 2025.</p></div>

<p>For a lot of handymen, the quiet stretch comes right after the pre-holiday rush. Guests have gone home, bills have arrived and nobody's thinking about the loose railing. In hot regions there can be a second lull in midsummer. Before you plan anything, find your own pattern: count booked jobs by month for the last two years. Your quiet months are the ones to plan for.</p>

<p>If you want a general list of ideas, our ${A("/blog/handyman-marketing-ideas", "handyman marketing ideas")} covers them. This page is about timing: what to sell and who to call when the phone goes quiet.</p>

<h2>What should a handyman do when work is slow?</h2>

<h3>1. A winter fix-it visit for past customers</h3>
<p>Your customer list is your best slow-season lead source. Most homes have a running list of small indoor jobs nobody gets to. Offer a block of time instead of a single item:</p>
<blockquote class="callout"><p>Hi [first name], it's [your name] with [Company]. January's a good time to knock out the indoor list: sticky doors, drywall dings, caulking, shelves, the things that bugged you over the holidays. I have a few half-day slots open this month. Want one? Reply STOP to opt out.</p></blockquote>
<p>A half-day visit is better for you than a single faucet: one drive, one setup, a bigger ticket.</p>

<h3>2. Sell the indoor work people have time for</h3>
<ul>
<li>Drywall patches and touch-up paint after holiday decorations come down</li>
<li>Caulking, grout and weatherstripping</li>
<li>Doors that stick or won't latch, cabinet hinges, drawer slides</li>
<li>TV mounting, shelving, closet and garage storage</li>
<li>Grab bars and stair railings for older parents who visited over the holidays</li>
</ul>
<p>Stay inside your license. Electrical and plumbing beyond small fixture swaps often need a licensed trade, depending on your state.</p>

<h3>3. Realtors and property managers</h3>
<p>Spring listings start getting prepped in winter. A realtor who needs a punch list done before photos is a steady source of quoted work, and so is a property manager with unit turnovers. Call two or three agents you've worked with, or the agents whose names are on listing signs in your area, and offer a fast turnaround on pre-listing repairs with before-and-after photos. These quotes have real deadlines, which helps them close.</p>
<blockquote class="callout"><p>Hi [agent name], it's [your name] with [Company]. I do pre-listing punch lists and inspection repairs around [area]: doors, drywall, caulk, paint touch-ups, fixtures. Usually within a week, with before-and-after photos you can send your seller. If you have a listing coming up this spring, I'd be glad to help.</p></blockquote>
<p>Send it by email or text only to agents you already know or who gave you their number. One good agent can send several lists a season, and every seller you help is a homeowner who may call you again after they move.</p>

<h3>4. Book the spring rush now</h3>
<p>Your unsold quotes include people who said "let's do it in spring". Our guide to ${A("/guides/revive-old-handyman-estimates", "reviving old handyman quotes")} has the texts and consent rules. For quotes you write this winter, use the ${A("/guides/handyman-estimate-follow-up", "6-touch handyman quote follow-up plan")} so they don't sit until May.</p>

<h3>5. Google reviews</h3>
<p>Go through every job you finished this year and ask the customers who were never asked. Send them to your Google profile only, with no discount or gift in exchange. It can move quickly when you have a list: Cooling Comfort, an HVAC company, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-handyman", "getting more Google reviews as a handyman")} covers the timing and wording.</p>

<h3>6. Google profile posts and website pages</h3>
<p>Post every week: a before-and-after, a shelving job, a quick tip on winter drafts. Add every task you do to your profile's services list, since people search for the job ("TV mounting", "drywall repair"), not the word handyman. And if your website has one page for everything, winter is when to build pages for the tasks and towns you want more of. New pages take time to show up on Google, which is why you build them now.</p>

<h2>Month-by-month handyman slow season plan</h2>
<table>
<thead><tr><th>Month</th><th>Focus</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>November</td><td>Pre-holiday rush</td><td>Answer every call. Ask each finished job for a Google review. Note "after the holidays" requests.</td></tr>
<tr><td>December</td><td>Lists</td><td>Sort old quotes by reason. Thank-you texts with no ask. Plan website pages.</td></tr>
<tr><td>January</td><td>Fix-it visits</td><td>Send the winter fix-it offer to past customers. Call realtors and property managers.</td></tr>
<tr><td>February</td><td>Book spring</td><td>Contact "wait until spring" quotes with real dates. Review requests from winter jobs.</td></tr>
<tr><td>March</td><td>Get ready</td><td>Second round to quiet quotes. Refresh profile photos and hours. Make sure every call gets answered.</td></tr>
<tr><td>April-May</td><td>Run the backlog</td><td>Work the jobs you booked. Every new quote gets the full follow-up plan.</td></tr>
</tbody>
</table>
<p>The spring rush is when missed calls cost the most. Our ${A("/guides/handyman-busy-season-playbook", "handyman busy season playbook")} covers getting ready for it.</p>

<h2>Is slow-season marketing worth it? The math</h2>
<div class="callout"><p><strong>Slow-season revenue = (past customers × share who book a fix-it visit × average visit) + (old quotes revived × close rate × average job) + (referral partners × lists a month × months × average job)</strong></p>
<p><strong>Worked example (example numbers):</strong> you have 400 past customers and 300 contactable old quotes, and your average job is $300.</p>
<p>Fix-it visits: 4% of 400 book = 16 visits × $300 = <strong>$4,800</strong>.</p>
<p>Old quotes: 4% of 300 reply = 12, and you book half: 6 × $300 = <strong>$1,800</strong>.</p>
<p>Realtors and property managers: 2 partners × 1 list a month × 3 months = 6 jobs × $300 = <strong>$1,800</strong>.</p>
<p>Total: $4,800 + $1,800 + $1,800 = <strong>$8,400</strong> over the quiet months. Reviews: if 10% of the 400 leave one, that's <strong>40 new Google reviews</strong> heading into spring.</p>
<p>For scale, ${FIXR()} puts the national average handyman job at $300. Swap in your own list sizes and ticket. Even at half these rates, it's real work for a few evenings of messages.</p></div>

<h2>What doesn't work in the handyman off season?</h2>
<ul>
<li><strong>Going dark.</strong> Your Google profile goes stale, and the spring rush starts without you.</li>
<li><strong>Deep discounts.</strong> They train customers to wait for your sale. A guaranteed spring date is easier to stand behind.</li>
<li><strong>Blasting your whole list at once.</strong> Small batches, consent for texts, and time to answer every reply.</li>
<li><strong>Buying more shared leads to fill the gap.</strong> In a quiet month, the cheapest job is the one from someone who already hired you.</li>
<li><strong>Taking work outside your license</strong> because things are slow. One bad job costs more than a quiet month.</li>
</ul>

<h2>Where do you stand before spring?</h2>
<p>The quiet weeks are also the best time to see how you compare. Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where your handyman business shows up on Google across your service area and how your reviews compare with the businesses ranking above you, so you know what to fix before May. It's what we look at first when a handyman asks TableTurnerr for help.</p>

<h2>Where we fit</h2>
<p>${WHO} We run slow-season campaigns for handymen: past-customer and seasonal messages, old quote follow-up, Google review requests (Google only, no incentives) and Google profile posts. Seasonal and past-customer campaigns cost {{PRICE:campaigns}}. ${CONNECT}</p>`,
    faq: [
      ["When is the slow season for a handyman business?", "For many handymen it's the weeks after the holidays, and in hot regions sometimes midsummer too. Count your own booked jobs by month for the last two years to find your pattern."],
      ["How do handymen get work in winter?", "Mostly from people who already know them: past customers with an indoor to-do list, old quotes, realtors prepping spring listings and property managers with unit turnovers."],
      ["What handyman jobs are popular in winter?", "Indoor work: drywall patches and touch-up paint, caulking and weatherstripping, sticking doors, TV mounting, shelving and storage, and grab bars or railings."],
      ["Should a handyman stop marketing in winter?", "Usually no. Reviews, Google posts and website pages take weeks to pay off, so stopping in January shows up as a slow spring. Marketing to your own customer list costs very little."],
      ["When should handymen start booking spring jobs?", "February and March. Yelp's 2025 data showed handyman project requests up 200% from April to May, so book the people who said \"in spring\" before that rush hits."],
      ["Is winter a good time to ask for Google reviews?", "Yes. You have time to go through every job finished this year. Send requests to your Google profile only, with no discount or gift in exchange."],
    ],
  },
];
