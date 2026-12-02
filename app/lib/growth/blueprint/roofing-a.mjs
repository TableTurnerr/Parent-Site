// Roofing "blueprint" guides, batch 1: phones and storms (added 2026-12-02 from the roofer search-problems research,
// research/roofer-search-problems-2026-12-02.md). Each family is later copied to other trades with that trade's own
// version of the problem (heat waves, freezes, tree storms). Sibling pages are linked, not repeated:
// roofing-answering-service-cost (prices of answering options), best-ai-answering-service-for-roofers (vendor picks),
// missed-call-text-back-vs-ai-receptionist, speed-to-lead-home-services, google-business-profile-photos-and-posts.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-roofers: missed calls roofing, roofers missing calls, roofing answering service,
//    storm calls overflow, roofer missed calls cost. Intent: an owner suspects the phone is leaking jobs and wants a
//    dollar figure, especially for storm weeks, before paying for answering.
// 2. after-hours-calls-for-roofers: after hours roof leak calls, emergency roofing calls answering, roof leak
//    emergency call script, after hours roofing answering service. Intent: an owner tired of waking up to voicemails
//    wants rules for what happens to night and weekend calls, and which answering option handles them.
// 3. roofing-storm-season-playbook: roofing leads after a storm, hail storm roofing leads, how to handle storm calls
//    roofing, storm restoration marketing, storm chasers. Intent: an owner wants a plan for the first 72 hours after
//    hail or wind so the best leads don't go to whoever answers first.
//
// Sources: numbers come only from the research file above (read 2026-12-02), each linked to the page it came from.
// Most missed-call and storm figures are from vendors that sell answering tools; the copy says so and leans on
// "run it with your own numbers". Example inputs are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only;
// prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (from research/roofer-search-problems-2026-12-02.md; re-checked 2026-12-02 by fact-check: storm-spike figure
// is on hiriley.com, not autorev.ai; the 27% CallRail figure is on coreibytes, not onepath; Talkroute's 30-40% is all
// homeowner inquiries after hours/weekends; Quo's range is free to about $2,100/mo; roofpredict's average close rate is 27%.)
const HA_COST = (t = "HomeAdvisor's roof cost page") => A("https://www.homeadvisor.com/cost/roofing/install-a-roof/", t);
const RC_CLAIMS = (t = "Roofing Contractor") => A("https://www.roofingcontractor.com/articles/102271-roof-replacement-costs-jump-as-claims-decline", t);
const COREIBYTES = (t = "a vendor citing CallRail data") => A("https://blog.coreibytes.com/blog/roofing-lead-capture-cost-missed-calls-storm-surge", t);
const XEAL = (t = "another vendor") => A("https://xeal.net/insights/storm-damage-gold-rush-why-contractors-are-losing-50-70-of-their-most-profitable-leads/", t);
const HIRILEY = (t = "one answering vendor") => A("https://www.hiriley.com/blog/roofing-storm-damage-missed-calls/", t);
const TALKROUTE = (t = "Talkroute, a phone vendor") => A("https://talkroute.com/how-many-roofing-leads-are-you-losing-from-missed-calls/", t);
const QUO = (t = "Quo's roundup of roofing answering services") => A("https://www.quo.com/blog/roofing-answering-services/", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://scholarsarchive.byu.edu/facpub/9711", t);
const ROOFPREDICT = (t = "one roofing software vendor") => A("https://roofpredict.com/blog/how-to-dramatically-improve-roofing-estimate-to-close-ratio", t);
const RC_SURVEY = (t = "Roofing Contractor's 2025 homeowner survey") => A("https://www.roofingcontractor.com/articles/100470-homeowners-survey-2025-a-customers-journey", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const COLORADO = (t = "local SEO firms that work with roofers") => A("https://coloradowebimpressions.com/answers/why-isnt-my-roofing-company-showing-up-on-google", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to AccuLynx, JobNimbus and others through Zapier or Make where they offer it. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-roofers",
    path: "/guides/missed-call-cost-for-roofers",
    title: "Missed Calls in Roofing: What Each One Costs (Storm Math)",
    description: "What a missed call costs a roofing company, with a formula you can run on your own numbers, plus why a storm week costs over 20x more than a normal week.",
    h1: "What a missed call costs a roofing company (and what it costs in a storm week)",
    lede: "A missed call costs a roofer the value of that caller's job times the odds they would have signed with you, and storm callers rarely wait for a callback. With example numbers, a normal week of missed calls is worth a few thousand dollars. A storm week can be worth $75,000 or more, because every part of the math gets worse at the same time.",
    eyebrow: "Roofing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to hear every roofing call get answered?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. Run it with your own numbers. With the example numbers below, a normal week loses about $2,800 and a storm week loses about $75,000. The storm number isn't bigger because of one thing; it's bigger because more calls, a higher miss rate, more impatient callers and bigger jobs all multiply together. The fix doesn't have to be expensive, but it has to work when the phone rings five times at once.</p></div>

<p>You probably already know you miss calls. You're on a roof, your office person is on the other line, it's 7 p.m. The question is whether it matters enough to pay for a fix. Most "missed call statistics" online come from companies selling answering services, so this page gives you the formula instead and lets you plug in your own call log.</p>

<h2>How much does a missed call cost a roofer?</h2>
<p>Here's the formula. Every input is something you can look up or estimate from your own phone records and job list:</p>
<ol>
<li><strong>Calls in the period</strong> (a week, a month, a storm week). Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. ${COREIBYTES("One answering vendor citing CallRail data")} puts the normal roofer miss rate around 27%.</li>
<li><strong>Share who never come back.</strong> Some missed callers try again or leave a voicemail you return. Many don't: they call the next roofer on Google.</li>
<li><strong>Share who are new customers with real work.</strong> Take out existing customers, suppliers, sales calls and spam.</li>
<li><strong>Your close rate</strong> on new callers: of the real leads, how many end up signing? Be honest; it's lower than your close rate on estimates, because not every caller gets an inspection.</li>
<li><strong>Your average job</strong> across everything you sign, repairs included.</li>
</ol>
<p>On the average job: ${HA_COST()} puts the national average roof replacement at $9,522, with most people paying $5,868 to $13,215. ${RC_CLAIMS()} reported that residential replacements paid through insurance claims averaged $17,631 in 2025. But most roofers also do a lot of small repairs. If half your signed jobs are $600 repairs and half are $9,500 replacements, your blended average is about $5,050. Use your own blend.</p>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 30 calls a week.<br>
30 calls × 25% missed = 7.5 missed calls<br>
7.5 × 50% who never come back = 3.75 lost callers<br>
3.75 × 60% who are real new customers = 2.25 lost leads<br>
2.25 × 25% close rate = 0.56 lost jobs<br>
0.56 × $5,000 average job = <strong>about $2,800 a week</strong>, or roughly $11,000 over a four-week month.</p></div>
<p>If that looks high, lower the inputs you doubt and run it again. Even if you halve every guess you're unsure of, the answer usually comes out to at least one lost job a month, and one roof job covers a basic phone fix for months.</p>

<h2>Why a storm week costs so much more</h2>
<p>After hail or a big wind event, the call pattern changes completely. ${HIRILEY("One answering vendor")} says a roofer doing 35 calls in a normal week may take 80 to 150 calls in the first 48 hours after a major storm. Vendors put the storm-season miss rate at about 40% (${COREIBYTES("one vendor citing CallRail data")}) to 50% to 70% (${XEAL()}). Those are vendor figures, so check them against your own last storm.</p>
<p>Now run the same formula, changing only what really changes in a storm week:</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Storm week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>30</td><td>120</td><td>Whole neighborhoods call at once</td></tr>
<tr><td>Share missed</td><td>25%</td><td>50%</td><td>One or two people can't answer five lines</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>70%</td><td>Every other roofer in town is also taking calls; the next one answers</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>75%</td><td>Storm calls are mostly homeowners you've never met</td></tr>
<tr><td>Close rate</td><td>25%</td><td>25%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Average job</td><td>$5,000</td><td>$9,522</td><td>Storm work skews toward replacements (HomeAdvisor average; claims jobs often run higher)</td></tr>
<tr><td><strong>Lost revenue</strong></td><td><strong>about $2,800</strong></td><td><strong>about $75,000</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Storm week math:</strong> 120 calls × 50% missed = 60 missed. 60 × 70% gone = 42. 42 × 75% real new customers = 31.5 lost leads. 31.5 × 25% close rate = about 7.9 jobs. 7.9 × $9,522 = <strong>about $75,000</strong> from one week.</p></div>
<p>That's the storm-week multiplier: about 4x the calls, 2x the miss rate, 1.4x the share who don't come back, 1.25x the share who are real leads and 1.9x the job size. Multiply those together and you get roughly 27x a normal week. That's why a storm week can cost more than the rest of the quarter combined, and why answering capacity matters most on exactly the days you have the least of it.</p>
<p>Want this done with your numbers and a roofing preset already filled in? The ${A("/tools/missed-call-calculator?trade=roofing", "missed call calculator for roofers")} does it in a minute.</p>

<h2>Why roofers miss calls (it's not laziness)</h2>
<ul>
<li><strong>The owner is the salesperson.</strong> You're on a roof or in someone's kitchen during an inspection. You can't pick up.</li>
<li><strong>One office line, one person.</strong> When three calls come in at once, two hit voicemail no matter how good your office manager is.</li>
<li><strong>Nights and weekends.</strong> Leaks show up when it rains, and it doesn't only rain 8 to 5. ${TALKROUTE("Talkroute")} estimates 30% to 40% of homeowner inquiries come after business hours or on weekends. Our ${A("/guides/after-hours-calls-for-roofers", "guide to after-hours roof leak calls")} covers what to do with them.</li>
<li><strong>Callers don't leave voicemails.</strong> A homeowner with water in the ceiling wants a person now. A voicemail box tells them to call someone else.</li>
</ul>
<p>Speed matters even when they do leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer, and 23% of firms never responded at all. More on that in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Roofing answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>What it costs</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>Free</td><td>Nothing, except existing customers who know you'll call back</td><td>New callers hang up and call the next roofer</td></tr>
<tr><td>A great office manager</td><td>A salary</td><td>Knows your jobs, your customers and your schedule. Hard to beat in normal weeks.</td><td>One person, one line. Storm weeks, lunch, nights.</td></tr>
<tr><td>Live answering service</td><td>From free or about $15 a month (AI plans) to around $2,100 a month (live human plans), per ${QUO()} (checked December 2026)</td><td>A human voice; can take messages and follow a script</td><td>Per-minute bills jump in storm weeks; many take messages instead of booking inspections into your calendar</td></tr>
<tr><td>Missed-call text-back</td><td>Low</td><td>Catches callers who hang up; many homeowners would rather text anyway</td><td>Only works if they read and answer the text</td></tr>
<tr><td>AI answering</td><td>Monthly fee plus minutes, varies by vendor</td><td>Answers several calls at once, 24/7, books inspections, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your rules set up properly</td></tr>
</tbody>
</table>
<p>Our ${A("/guides/roofing-answering-service-cost", "roofing answering service cost guide")} compares prices for quiet months and storm months in detail. If you're choosing between AI vendors, see ${A("/guides/best-ai-answering-service-for-roofers", "the best AI answering services for roofers")}.</p>
<p>A practical setup for most small roofing companies: your office person answers first, AI picks up anything they can't (a second call, lunch, after 5 p.m.), and anyone who hangs up gets a text within a minute. TableTurnerr sets this up for roofers, and you can hear what the AI side sounds like by calling our demo line at {{DEMO}} and asking about a leak like a homeowner would.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log from your phone provider. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Look up your last storm week separately. That's the number that matters most.</li>
<li>Call back 10 of the missed numbers from a month ago and ask, politely, whether they ended up getting the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull your signed jobs from Jobber, AccuLynx, JobNimbus or your spreadsheet and work out your real average job.</li>
<li>Put the numbers into the formula above. Then decide what the fix is worth.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} For roofers we set up AI answering that takes several calls at once, picks up when you're on another call, books inspections, texts you a summary and forwards real emergencies by your rules, plus ${A("/marketing/roofing/missed-call-text-back", "missed-call text-back for roofers")} for homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a roofing company?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (30 calls a week, 25% missed, half never return, 60% new, 25% close, $5,000 average job) that's about $2,800 a week."],
      ["How many calls do roofers miss?", "Vendor figures put the normal miss rate for roofers around 27% (citing CallRail data) and 40% to 70% during storm surges. Treat those as rough guides from companies that sell answering tools, and check your own phone provider's call log."],
      ["Why does a storm week cost so much more?", "Several things get worse at once: more calls, a higher miss rate, callers who won't wait because other roofers are answering, more of them are new customers, and storm jobs skew toward full replacements. Multiplied together, that can be 20 to 30 times a normal week."],
      ["Do homeowners leave voicemails for roofers?", "Some do, especially existing customers. Many new callers, particularly with an active leak or storm damage, hang up and call the next roofer on Google. A text sent within a minute of the missed call catches some of them."],
      ["Is a roofing answering service worth it?", "Usually, if one saved job a month covers the cost. Live services can get expensive in storm weeks when billed by the minute. AI answering handles several calls at once. A missed-call text-back is the cheapest safety net. Run the missed call math with your numbers first."],
      ["What average job value should I use in the math?", "Your own blended average across everything you sign, repairs included. For reference, HomeAdvisor lists the national average roof replacement at $9,522, and Roofing Contractor reported insurance-claim replacements averaged $17,631 in 2025."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-roofers",
    path: "/guides/after-hours-calls-for-roofers",
    title: "After-Hours Roof Leak Calls: Triage Rules for Roofers",
    description: "After-hours roof leak calls: simple triage rules for who gets woken up, what the caller hears and what you get texted, plus voicemail vs answering vs AI.",
    h1: "After-hours roof leak calls: who answers at 11 p.m., and what to do with them",
    lede: "Most after-hours roofing calls aren't emergencies, but the few that are matter a lot, and the rest are still new jobs. The fix is a short set of rules: an active leak with water coming inside gets forwarded to whoever is on call, and everything else gets answered, booked for an inspection and summarized in a text you read in the morning. Here's how to set that up, and which answering option can actually follow the rules.",
    eyebrow: "Roofing phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a midnight leak call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Water actively coming inside, a hole open to the sky or a tree through the roof: forward to the on-call phone. (2) Everything else (stains, missing shingles, hail checks, estimate requests, insurance questions): answer, get the details, book an inspection, and text the owner a summary. (3) Nobody gets woken up for a quote. Voicemail can't follow those rules. A live answering service can follow some of them, at a per-minute price. Missed-call text-back catches hang-ups. AI answering can follow all three, for several callers at once.</p></div>

<p>If you've ever woken up to six voicemails, two of them from people who already hired someone else, this page is for you. The problem isn't that you need to answer the phone at midnight. It's that right now, nothing decides which calls are worth waking up for, and the rest wait until morning while the homeowner keeps dialing.</p>

<h2>How many roofing calls come after hours?</h2>
<p>Check your own call log first: count calls after 6 p.m. and on weekends over the last three months. ${TALKROUTE()} estimates 30% to 40% of homeowner inquiries come after business hours or on weekends. Leaks show up when it rains, and wind and hail don't keep office hours.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 8 of your 40 weekly calls come in after hours and go to voicemail.<br>
8 calls × 50% who hire someone else before you call back = 4 lost callers<br>
4 × 60% who are real new customers = 2.4 lost leads<br>
2.4 × 25% close rate = 0.6 lost jobs<br>
0.6 × $5,000 average job = <strong>about $3,000 a week</strong> in work going to whoever answered.</p></div>
<p>The full formula, including storm weeks, is in our guide to ${A("/guides/missed-call-cost-for-roofers", "what a missed call costs a roofing company")}.</p>

<h2>Which after-hours roof calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to fit your company, then write it down so your answering service, AI or teenage nephew follows the same rules every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What the owner gets</th></tr></thead>
<tbody>
<tr><td>Water dripping or pouring inside right now, ceiling bulging</td><td>Caller is told to stay safe and keep away from wet light fixtures and outlets; call is forwarded to the on-call phone</td><td>On-call person (owner or crew lead)</td><td>Call forwarded live, plus a text with name, address and what they said</td></tr>
<tr><td>Tree or debris through the roof, roof open to the sky</td><td>Forwarded for a tarp decision; if nobody picks up, booked as first call in the morning</td><td>On-call person</td><td>Live call plus text; flagged urgent</td></tr>
<tr><td>Commercial building with water reaching stock or equipment</td><td>Forwarded</td><td>On-call person</td><td>Live call plus text</td></tr>
<tr><td>Old stain, slow drip into a bucket, missing shingles after wind</td><td>Answered, details taken, inspection booked for the next available slot</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>"Can someone check my roof after the hail?"</td><td>Inspection booked; caller told when to expect you</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Estimate request, insurance question, "how much is a new roof?"</td><td>Answered, booked or a callback time set</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Existing customer about a current job</td><td>Message taken, callback promised</td><td>Nobody (unless it's an active leak on your job)</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>One honest note: emergency tarp jobs often don't pay much on their own. Many roofers take them anyway because the homeowner you showed up for at night is the one who calls you for the replacement.</p>

<h2>What should the caller hear?</h2>
<p>The caller is stressed and maybe standing under a leak. They need three things fast: a real answer, a sense that someone is handling it, and a time. Something like this:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is water coming into the house right now?"</li>
<li><strong>If yes:</strong> "Okay. Please don't go up on the roof, especially in the dark or wind. Move what you can away from the water and keep away from wet light fixtures or outlets. I'm connecting you to our on-call person now."</li>
<li><strong>If no:</strong> "Got it. I can book someone to come look at it. What's the address, and does tomorrow morning or afternoon work better?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time. If water starts coming in before then, call back and say it's an emergency."</li>
</ul>
<p>What not to do: promise a crew in 30 minutes you can't send, quote a price, or say anything about what insurance will cover.</p>

<h2>What should get texted to the owner?</h2>
<p>A summary you can read in 20 seconds over coffee, not a recording you have to listen to:</p>
<div class="callout"><p><strong>Example summary text:</strong> New call 11:42 p.m. Maria, 412 Oak St. Water stain spreading on bedroom ceiling after tonight's storm, no active drip. Roof about 18 years old. Booked inspection 9:30 a.m. tomorrow. Has insurance, hasn't called them yet. Callback number (555) 010-0123.</p></div>
<p>Emergency calls get the same text plus the live forward, so even if you miss the forwarded call, you know exactly who to call back.</p>

<h2>Voicemail vs answering service vs text-back vs AI: which one fits after hours?</h2>
<table>
<thead><tr><th>Option</th><th>Follows triage rules?</th><th>Books inspections?</th><th>Handles a storm night?</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>Most new callers hang up and dial the next roofer</td></tr>
<tr><td>Live answering service</td><td>Partly: agents follow a script and can patch through emergencies</td><td>Often takes a message instead</td><td>Can queue callers; per-minute bills climb</td><td>Cost in busy weeks; prices run from free or about $15 a month for AI plans to around $2,100 a month for live human plans, per ${QUO()} (checked December 2026)</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try to book</td><td>Yes, texts go out to everyone</td><td>Only works if the homeowner answers the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, several calls at once</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many roofers the answer is a mix: AI answering for callers who'll talk to it, and text-back for those who hang up. Older homeowners in particular sometimes won't talk to an AI but will happily text; our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers that, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two directly.</p>
<p>A good live answering service is a fair choice too, especially if your callers expect a human voice and your volume is steady. Ask how they bill in storm weeks and whether they can book into your calendar or only take messages. Prices are compared in our ${A("/guides/roofing-answering-service-cost", "roofing answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start).</li>
<li>Call your own after-hours line three times: once as an active leak, once as a hail check, once as a price shopper.</li>
<li>Check what happened: did the leak get forwarded? Did the hail check get a booked time? Did you get a readable text?</li>
<li>Have your spouse or a friend call too. They'll ask questions you didn't think of.</li>
</ol>
<p>You can try this on ours right now: call our AI receptionist demo line at {{DEMO}}, say water is coming through your ceiling, and see how it handles you. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls to try.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/roofing/ai-answering-service", "AI answering for roofers")} with your triage rules: it answers 24/7, takes several calls at once, books inspections, texts you a summary and forwards emergencies by the rules you choose. Missed-call text-back with a texting AI covers homeowners who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["What counts as a roofing emergency after hours?", "A good rule: water actively coming inside, a roof open to the sky, a tree or debris through the roof, or water reaching stock or equipment in a commercial building. Stains, slow drips into a bucket, missing shingles and estimate requests can usually wait for a booked morning inspection."],
      ["Should a roofer answer the phone at night?", "You don't have to personally. Set rules so real emergencies get forwarded to whoever is on call and everything else gets answered, booked and summarized in a text you read in the morning. The goal is that no caller hits voicemail and you only wake up for real emergencies."],
      ["What should a roofing after-hours line say to a caller with a leak?", "Ask first whether water is coming inside right now. If yes, tell them not to go on the roof, to move belongings away from the water and stay away from wet fixtures and outlets, then connect them to the on-call person. If no, book an inspection and confirm the time by text."],
      ["How many roofing calls come after hours?", "Check your own call log for calls after 6 p.m. and on weekends. One phone vendor estimates 30% to 40% of homeowner inquiries come after business hours or on weekends. Leaks show up when it rains, which is often outside office hours."],
      ["Is an AI receptionist good for after-hours roofing calls?", "It can be, because it answers several calls at once, follows your triage rules, books inspections and texts you a summary. Some callers don't want to talk to an AI, so pair it with missed-call text-back. Test it yourself with a fake leak call before you rely on it."],
      ["Should after-hours staff give prices or talk about insurance?", "No. Whoever answers, human or AI, should book the inspection and take details, not quote prices or say what insurance will cover. That's for you or your estimator after seeing the roof."],
    ],
  },

  // ---------------------------------------------------------------- 3. Storm season playbook
  {
    slug: "roofing-storm-season-playbook",
    path: "/guides/roofing-storm-season-playbook",
    title: "Roofing Storm Season Playbook: First 72 Hours After Hail",
    description: "The first 72 hours after hail or wind for a roofing company: answering every call, booking inspections, follow-up, Google posts, reviews and storm chasers.",
    h1: "Roofing storm season playbook: what to do in the first 72 hours after hail or wind",
    lede: "After a hail or wind storm, the roofer who answers first, books an inspection time on the spot and follows up in writing usually gets the job. The first 72 hours decide most of it. Here's an hour-by-hour plan for the phones, inspections, follow-up, your Google profile and reviews, plus how a local roofer keeps from getting outrun by storm chasers.",
    eyebrow: "Roofing storms", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones storm-ready before the next one",
    content: `
<div class="callout"><p><strong>Short version:</strong> before the storm, make sure every call gets answered (overflow to AI or a service, text-back for hang-ups) and your Google profile is current. In the first 12 hours, answer everything and book inspection times instead of taking messages. Days 1 to 3, text every caller a confirmed time or a waitlist spot, cluster inspections by neighborhood, and post updates on your Google profile. After the work, ask every finished customer for a Google review. Storm chasers win on speed; you win on speed plus being local, reachable and still here next year.</p></div>

<p>You already know what a storm week feels like: the phone doesn't stop, your office person is drowning, and some of the homeowners you couldn't get back to already have a sign from an out-of-town company in their yard. This is a plan you can print and pin up, built around the part most roofers lose: the phones and the follow-up.</p>

<h2>How many calls does a roofer get after a hail storm?</h2>
<p>It depends on the storm and your market, so look at your own last big one. As a rough guide, ${HIRILEY()} says a roofer doing 35 calls in a normal week may take 80 to 150 calls in the first 48 hours after a major storm. Vendors put the storm-season miss rate at about 40% (${COREIBYTES("one vendor citing CallRail data")}) to 50% to 70% (${XEAL()}), and ${TALKROUTE()} estimates 30% to 40% of homeowner inquiries come after business hours or on weekends. All of them sell answering or phone tools, so treat the numbers as a picture of the problem, not a promise.</p>
<p>Two quick calculations tell you where you'll break first:</p>
<div class="callout"><p><strong>Phones (example numbers):</strong> 120 calls in 48 hours, office open 10 hours a day = 20 office hours. That's 6 calls an hour on average, but storm calls bunch up in the evening and early morning. If an intake call takes 6 minutes, one person can handle about 10 an hour while doing nothing else, and the second and third calls ringing at the same moment still go to voicemail.<br><br>
<strong>Inspections (example numbers):</strong> backlog in days = inspection requests ÷ (inspectors × inspections per day). 60 requests ÷ (2 inspectors × 6 a day) = <strong>5 days of backlog</strong>. Homeowners will wait 5 days for a roofer who gave them a confirmed time. They won't wait 5 days for a roofer who never called back.</p></div>
<p>For the dollar side of this, our guide to ${A("/guides/missed-call-cost-for-roofers", "what a missed call costs a roofer in a storm week")} walks through the full math. With example numbers, one storm week of missed calls can be worth around $75,000.</p>

<h2>The 72-hour storm checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Follow-up and inspections</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before storm season</td><td>Set overflow: office first, then AI or an answering service for a second call, lunch and after hours. Turn on missed-call text-back.</td><td>Write a storm intake script and a text template with booking times. Decide who's on call.</td><td>Check your Google profile: right category ("Roofing contractor"), hours, service area, phone, recent photos.</td></tr>
<tr><td>Hours 0 to 12</td><td>Answer every call. Book inspection times on the call; don't take "we'll call you back" messages.</td><td>Forward real emergencies (water inside, roof open) by your rules. Start a list: name, address, damage, booked time.</td><td>Post a Google update: "We're booking hail inspections in [towns] this week. Call or text [number]."</td></tr>
<tr><td>Hours 12 to 24</td><td>Call back every voicemail and hang-up. Text anyone you can't reach.</td><td>Group inspections by neighborhood so each inspector covers more roofs.</td><td>Add real photos of your trucks and crew in the area to your profile.</td></tr>
<tr><td>Hours 24 to 72</td><td>Keep overflow on; volume often stays high for days.</td><td>Text every booked homeowner a reminder the day before. Text everyone on the waitlist an honest timeline.</td><td>Second Google post with an update. Reply to every new review.</td></tr>
<tr><td>Week 2 and after</td><td>Watch for repeat calls from people who got no answer elsewhere.</td><td>Follow up every estimate: text, call, text over the next two weeks.</td><td>Ask every finished customer for a Google review by text the day the job is done.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The biggest leak in a storm week is the message pad. "We'll have someone call you back" sounds fine, but the homeowner keeps dialing, and the next roofer who answers books them. Whoever picks up, person or AI, should end every call with a booked time or a waitlist spot and a text confirming it.</p>
<p>A good office manager is still your best asset here; the goal is to give them backup, not replace them. The setup that works for most small roofing companies: office answers first, AI or a service answers anything they can't, and anyone who hangs up gets a text within a minute. TableTurnerr sets that up for roofers; call our demo line at {{DEMO}} and pretend you just found hail damage to hear how the AI handles it. For night calls specifically, see our ${A("/guides/after-hours-calls-for-roofers", "after-hours roof leak call rules")}.</p>

<h2>Follow-up: where storm jobs are actually won or lost</h2>
<ul>
<li><strong>Same day:</strong> every caller gets a text with their booked time, your name and what to expect.</li>
<li><strong>Day before the inspection:</strong> a reminder text, so you don't drive to an empty house.</li>
<li><strong>After the inspection:</strong> the estimate goes out fast, by text and email, not "I'll get you numbers next week".</li>
<li><strong>After the estimate:</strong> a follow-up sequence over two weeks. Homeowners are often waiting on an adjuster, so check in instead of disappearing.</li>
</ul>
<p>${ROOFPREDICT()} puts the average residential close rate around 27%, with top performers at 38% or more, and much of the gap between average and good is simply whether anyone followed up. Our guide to ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")} has the timing and wording.</p>
<p>Don't promise homeowners anything about insurance. Book the inspection, document the damage, and let them talk to their insurer.</p>

<h2>Your Google profile during a storm</h2>
<p>Homeowners search "roofer near me" and "hail damage roof inspection" right after a storm, and the map pack is where many of them call from. Out-of-town companies sometimes crowd it after big storms, according to ${COLORADO()}. Things that help, and things that can hurt:</p>
<ul>
<li><strong>Do</strong> post short updates (which towns you're in, how to book) and add fresh, real photos. Our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")} covers what works.</li>
<li><strong>Do</strong> keep your hours accurate, and reply to reviews and questions.</li>
<li><strong>Don't</strong> change your business name, address or category in the middle of a storm week. Edits like that can trigger a re-verification or suspension at the worst possible time.</li>
</ul>
<p>If you're not showing up at all in your own towns, that's a bigger fix; start with ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps as a roofer")}.</p>

<h2>Reviews: the storm-season advantage that lasts</h2>
<p>Every roof you finish after a storm is a review you can ask for. ${RC_SURVEY()} found 67% of homeowners call reviews extremely or very important when choosing a roofer, and ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day the job is done, with a direct link to your Google review page. No discounts for reviews and no filtering out unhappy customers: both break Google's rules.</p>
<p>It can move fast: Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. More in our guide to ${A("/guides/how-to-get-more-google-reviews-for-roofers", "getting more Google reviews as a roofer")}.</p>

<h2>How to not get outrun by storm chasers</h2>
<p>Storm chasers are good at one thing: showing up fast and asking for the job. Don't trash-talk them; just beat them on what they can't copy.</p>
<ol>
<li><strong>Be faster on the phone.</strong> They knock doors; you answer the calls. If your phone goes to voicemail, you've handed them the job.</li>
<li><strong>Be visibly local.</strong> Reviews from neighbors that mention their town, photos of your trucks on local streets, and years in the area on your website and Google profile.</li>
<li><strong>Put it in writing.</strong> A clear estimate, your license and insurance details, and your warranty, sent by text and email the same day.</li>
<li><strong>Be reachable after.</strong> Tell homeowners plainly: "We're here next year if anything goes wrong." It's true, and it's the thing out-of-town crews can't say.</li>
</ol>
<p>Before the next storm, run your own numbers through the ${A("/tools/missed-call-calculator?trade=roofing", "missed call calculator for roofers")} to see what one bad storm week could cost.</p>

<h2>Where we fit</h2>
<p>${WHO} For roofers we set up the storm-week side: AI answering that takes several calls at once and books inspections, missed-call text-back, estimate follow-up texts, Google review requests after every job and Google Business Profile management. The CRM with follow-ups and 24/7 AI answering is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["What should a roofer do right after a hail storm?", "Make sure every call gets answered and booked: overflow to AI or an answering service, text-back for hang-ups. Book inspection times on the call, text confirmations, cluster inspections by neighborhood, post an update on your Google profile, and follow up every estimate over the next two weeks."],
      ["How many calls does a roofer get after a storm?", "It varies by storm and market. One answering vendor says a roofer doing 35 calls in a normal week may take 80 to 150 calls in the first 48 hours after a major storm. Check your own call log from your last big storm for a better number."],
      ["How do I compete with storm chasers?", "Answer faster than they knock, book inspection times on the call, and put your estimate, license, insurance and warranty in writing the same day. Show you're local with neighbor reviews, local photos and years in the area. Being reachable next year is something they can't promise."],
      ["Should I post on my Google Business Profile after a storm?", "Yes. Short posts saying which towns you're inspecting in and how to book, plus fresh real photos, keep the profile active. Avoid changing your business name, address or category during a storm week, since edits like that can trigger re-verification."],
      ["When should a roofer ask for reviews after storm work?", "The day the job is finished, by text, with a direct link to your Google review page. Ask every customer the same way. Don't offer discounts for reviews and don't filter out unhappy customers; both go against Google's rules."],
      ["How long will homeowners wait for a roof inspection after a storm?", "Longer than you'd think, if you give them a confirmed time and keep them updated by text. What loses them is silence. Work out your backlog: inspection requests divided by inspectors times inspections per day, and tell people the honest timeline."],
    ],
  },
];
