// Handyman "blueprint" guides, batch A: phones, the spring and pre-holiday rushes, and Google profiles (added
// 2026-12-02). Handyman version of roofing-a.mjs (missed calls, after hours, busy season) and roofing-d.mjs (suspended
// profile). The handyman problem is different from roofing: small tickets, few true emergencies, a solo owner who is on
// a ladder when the phone rings, evening calls from people booking after work, and customers who come back with the next
// list. So the math leans on the repeat customer and on capacity, not on one giant storm job. Sibling pages are linked,
// not repeated: handyman-answering-service-cost (answering prices), best-ai-answering-service-for-handyman (vendor
// picks), google-business-profile-for-handyman (setup), google-business-profile-suspended-service-area and
// /blog/google-business-profile-suspended (general appeal screens), /blog/handyman-marketing-ideas.
//
// Queries targeted and intent:
// 1. missed-call-cost-for-handyman-businesses: handyman missed calls, handyman answering service worth it, cost of
//    missed calls handyman, handyman can't answer phone on jobs. Intent: a solo or small handyman owner suspects the
//    phone is leaking jobs while they work and wants a dollar figure before paying for answering.
// 2. after-hours-calls-for-handyman-businesses: handyman after hours calls, handyman evening calls, handyman emergency
//    call rules, should a handyman answer the phone at night. Intent: an owner whose evenings are eaten by "do you do
//    this?" calls wants rules for what gets answered, booked or referred, and which option handles it.
// 3. handyman-busy-season-playbook: handyman busy season, handyman spring rush, handyman before Thanksgiving, how to
//    handle too many handyman calls, handyman waitlist. Intent: an owner booked out in spring or before the holidays
//    wants a plan for the phones, the schedule and the overflow so the rush turns into more than a few frantic weeks.
// 4. google-business-profile-suspended-handyman: handyman google business profile suspended, handyman google listing
//    suspended, handyman verification video, home-based handyman google profile. Intent: a handyman's profile vanished
//    or is stuck unverified; why, and how to get it back without making things worse.
//
// Sources read 2026-12-02 (WebFetch/WebSearch): Housecall Pro "How to price handyman jobs" (updated 2026-11-25, data
// for 12 months to Sept 2026: $50-$150/hr, minimum fee $125-$200, trip fee $30-$80, job price table); Invoca Home
// Services Lead Conversion Benchmarks Report 2026 (July 2026: a person answered 52% of calls, 65% excluding calls of
// 15 seconds or less); Plumber magazine column (2026-09-09, by an AI voice vendor, citing CallRail's 2025 benchmark:
// home services missed 14% of calls; up to 85% of unanswered callers won't call back); ServiceTitan "Call trends in the
// trades" (ServiceTitan customer sample May 2025 - July 2026: 10.7% to 12.1% of calls outside normal business hours);
// (Handyman Connection franchise article on pre-holiday demand dropped at fact-check 2026-12-02: 403 on re-fetch); CSLB industry bulletin on AB 2622 (California minor-work
// exemption raised from $500 to $1,000 on 2025-01-01, work can't need a permit, exemption doesn't cover advertising as a
// contractor); Google Business Profile guidelines (3038177), suspended profiles (4569145), video verification (14271705).
// From research/roofer-search-problems-2026-12-02.md with its links: HBR/HubSpot speed-to-lead study, BrightLocal 2026
// (97% read reviews).
// Left out as unverifiable: Angi/HomeAdvisor/Thumbtack handyman cost pages (403 or empty on fetch), a vendor's
// "30-60% call jump in peak months" (page returned 403, so the trade-presets 1.5x spring multiplier is used and labeled as
// an example), any national figure for how often a handyman customer rebooks (written as a labeled example), any claim
// that Google treats the handyman category as high risk (no source said so), postcard timing figures (not re-read).
// Example inputs match app/lib/trade-presets.ts (handyman: $300 job, 30 calls a week, 50% close, spring rush 1.5x) and
// are labeled as examples. TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens;
// {{DEMO}} = AI receptionist demo line.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-12-02)
const HCP = (t = "Housecall Pro's handyman pricing guide (updated November 2026)") => A("https://www.housecallpro.com/resources/how-to-price-handyman-jobs/", t);
const INVOCA = (t = "Invoca's 2026 home services benchmark report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const PLUMBERMAG = (t = "a September 2026 trade-magazine column by an AI voice vendor, citing CallRail's 2025 benchmark") => A("https://www.plumbermag.com/online_exclusives/2026/09/is-your-approach-to-after-hours-calls-hurting-business", t);
const ST_CALLS = (t = "ServiceTitan's call data from its own customers (May 2025 to July 2026)") => A("https://www.servicetitan.com/guides/call-trends-in-the-trades", t);
const CSLB = (t = "California's contractor board") => A("https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf", t);
const HBR = (t = "a 2011 Harvard Business Review study of 2,241 firms") => A("https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
// Google Business Profile help (read 2026-12-02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const CONNECT = `We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to Workiz, QuickBooks and others through Zapier or Make. No software? We import your customer list.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Missed call cost
  {
    slug: "missed-call-cost-for-handyman-businesses",
    path: "/guides/missed-call-cost-for-handyman-businesses",
    title: "Handyman Missed Calls: What Each One Really Costs You",
    description: "What a missed call costs a handyman business, with a formula for your own call log, why the repeat customer matters more than the job, and the spring math.",
    h1: "What a missed call costs a handyman business (it's not the $300 job)",
    lede: "A missed call costs a handyman the job that caller would have booked times the odds they'd have booked you, and most callers don't wait. On one small job that's not much, which is why it's easy to ignore. The real cost is the customer who would have called you for the next few things on their list, and over a couple of years that can add up to thousands of dollars of work for every month of missed calls.",
    eyebrow: "Handyman phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want every call answered while you're on a job?",
    content: `
<div class="callout"><p><strong>Short version:</strong> missed calls cost = calls × share you miss × share who never come back × share who are new customers × your close rate × your average job. With example numbers (30 calls a week, a $300 average job) that's about $340 a week from one-off jobs. That looks small until you count what a good handyman customer is worth over a couple of years, and the spring rush, when you're on jobs all day and miss more. Run it with your own call log before you pay for anything.</p></div>

<p>Most handyman businesses are one or two people. When you're halfway through hanging a door or up a ladder with a drill, you don't answer. That's normal. The question is whether the calls you let ring are worth paying to catch. This page gives you the formula so you can answer that with your own phone records, not with an answering company's sales stats.</p>

<h2>How much does a missed call cost a handyman?</h2>
<p>Every input is something you can pull from your phone bill and your job list:</p>
<ol>
<li><strong>Calls in the period.</strong> Your phone provider's call log shows it.</li>
<li><strong>Share you miss.</strong> Calls that rang out or went to voicemail. Industry numbers swing a lot depending on who counts: ${INVOCA()} found a person answered only 52% of calls to home services businesses (65% if you leave out calls of 15 seconds or less), while ${PLUMBERMAG()} says home services missed 14% of calls. Your own log beats both.</li>
<li><strong>Share who never come back.</strong> The same column says up to 85% of callers who don't get an answer won't call back. Treat that as a vendor figure; check yours by calling a few old missed numbers.</li>
<li><strong>Share who are new customers with real work.</strong> Take out existing customers, suppliers, spam and "do you do roofs?" calls you'd turn down anyway.</li>
<li><strong>Your close rate</strong> on real new callers: of the ones who want work you do, how many book?</li>
<li><strong>Your average job</strong> across everything you invoice. ${HCP()} lists most handymen at $50 to $150 an hour with a minimum service fee of $125 to $200, TV mounting at $120 to $250, and drywall repair up to 4×4 feet at $337 to $863. Use your own average.</li>
</ol>

<h2>A normal week: the math with example numbers</h2>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say you get 30 calls a week.<br>
30 calls × 25% missed = 7.5 missed calls<br>
7.5 × 50% who never come back = 3.75 lost callers<br>
3.75 × 60% who are real new customers = 2.25 lost leads<br>
2.25 × 50% close rate = about 1.1 lost jobs<br>
1.1 × $300 average job = <strong>about $340 a week</strong>, or roughly $1,350 over a four-week month.</p></div>
<p>If that's where the math stopped, plenty of handymen would shrug, and that's fair. But it doesn't stop there.</p>

<h2>The number that matters: what a handyman customer is worth</h2>
<p>Handyman work repeats. The person who called about a sticking door has a list: the bathroom fan, the loose railing, the shelves in the garage. If they like you, they call you for all of it, and they tell their neighbor.</p>
<div class="callout"><p><strong>Customer value (example numbers):</strong> say a good customer books you for 3 jobs over the next two years at $300 each. That's $900 per customer, before referrals.<br>
1.1 lost jobs a week × 4 weeks = about 4.5 lost customers a month<br>
4.5 × $900 = <strong>about $4,050 of work over the next two years</strong> walking away each month (that includes the $1,350 of first jobs above, so don't add the two).</p></div>
<p>Count your own: pull last year's customers from Jobber, Housecall Pro or your invoices and see how many booked you more than once. That's your real number.</p>

<h2>Why the spring rush costs more than the extra calls</h2>
<p>In the spring rush (and the weeks before Thanksgiving) you get more calls, but you're also booked solid, so you miss a bigger share of them. Callers with a list of spring jobs call the next handyman on Google instead of waiting.</p>
<table>
<thead><tr><th>Input (example numbers)</th><th>Normal week</th><th>Spring rush week</th><th>Why it changes</th></tr></thead>
<tbody>
<tr><td>Calls</td><td>30</td><td>45</td><td>About 1.5x, the example multiplier our calculator uses for handymen</td></tr>
<tr><td>Share missed</td><td>25%</td><td>35%</td><td>You're on jobs all day, back to back</td></tr>
<tr><td>Share who never come back</td><td>50%</td><td>60%</td><td>Everyone's fixing up at once; the next handyman answers</td></tr>
<tr><td>Share who are real new customers</td><td>60%</td><td>60%</td><td>Left the same to stay conservative</td></tr>
<tr><td>Close rate</td><td>50%</td><td>50%</td><td>Left the same</td></tr>
<tr><td>Average job</td><td>$300</td><td>$300</td><td>Left the same, though spring lists often run bigger</td></tr>
<tr><td><strong>Lost revenue from one-off jobs</strong></td><td><strong>about $340</strong></td><td><strong>about $850</strong></td><td></td></tr>
</tbody>
</table>
<div class="callout"><p><strong>Spring week math:</strong> 45 calls × 35% missed = 15.75. × 60% gone = 9.45. × 60% real new customers = 5.67 lost leads. × 50% close = about 2.8 jobs. 2.8 × $300 = <strong>about $850</strong> in one week, about 2.5x a normal week, before you count what those customers would have booked later.</p></div>
<p>Want this run with your numbers and the handyman example already filled in? The ${A("/tools/missed-call-calculator?trade=handyman", "missed call calculator for handyman businesses")} does it in a minute.</p>

<h2>Why handymen miss calls (it's not that you don't care)</h2>
<ul>
<li><strong>You are the business.</strong> The person doing the work is the person who'd answer. There's no office.</li>
<li><strong>Your hands are full.</strong> Mud on the knife, a door on its hinges, a customer standing next to you. Picking up mid-job looks bad to the person paying you.</li>
<li><strong>Calls bunch up.</strong> People call on their lunch break and right after work, the same hours you're finishing a job or driving to the next.</li>
<li><strong>Lots of calls are questions.</strong> "Do you do drywall? Do you hang TVs on brick? What's your minimum?" They're quick to answer, but only if someone answers.</li>
</ul>
<p>Speed matters even when they leave a message. ${HBR()} found firms that reached a lead within an hour were about 7 times as likely to qualify it as firms that waited longer. More in our ${A("/guides/speed-to-lead-home-services", "speed to lead guide")}.</p>

<h2>Handyman answering service or something else? Your options</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Where it breaks</th></tr></thead>
<tbody>
<tr><td>Voicemail and calling back at night</td><td>Free; existing customers will wait for you</td><td>New callers with a list call the next handyman</td></tr>
<tr><td>A spouse or part-time helper on the phone</td><td>Knows you, your prices and your schedule</td><td>Has a life too; lunch, school pickup, evenings</td></tr>
<tr><td>Live answering service</td><td>A human voice that takes messages</td><td>Per-minute bills; many take a message instead of booking; often can't answer "do you do this?"</td></tr>
<tr><td>Missed-call text-back</td><td>Cheap safety net; lots of homeowners would rather text a photo of the problem anyway</td><td>Only works if they read and answer the text</td></tr>
<tr><td>AI answering</td><td>Answers while you work, knows your job list and minimum, books into your calendar, texts you a summary</td><td>Some callers don't want to talk to an AI; it needs your list of jobs you do and don't do</td></tr>
</tbody>
</table>
<p>Prices for each option, sized for a one- or two-person business, are in our ${A("/guides/handyman-answering-service-cost", "handyman answering service cost guide")}. If you're comparing AI vendors, see ${A("/guides/best-ai-answering-service-for-handyman", "the best AI answering services for handymen")}.</p>
<p>A setup that fits most handymen: you answer when you can, AI picks up when you can't, and anyone who hangs up gets a text right away asking for a photo of the job. TableTurnerr sets this up for handyman businesses. You can hear the AI side by calling our demo line at {{DEMO}} and asking whether they can mount a TV over a fireplace.</p>

<h2>How to measure your own missed calls this week</h2>
<ol>
<li>Pull last month's call log. Count calls that rang out, went to voicemail or lasted under 10 seconds.</li>
<li>Look at April or the two weeks before Thanksgiving separately. That's where the leak is biggest.</li>
<li>Call back 10 missed numbers from a month ago and ask, politely, whether they got the work done. You'll learn your "never came back" rate fast.</li>
<li>Pull your invoices and work out your real average job and how many customers booked you twice or more.</li>
<li>Put the numbers into the formula. Then decide what fixing it is worth to you.</li>
</ol>
<p>Callers who reach you are only half of it; the other half is the quote you sent and never chased. Our ${A("/guides/handyman-estimate-follow-up", "handyman estimate follow-up guide")} covers that part.</p>

<h2>Where we fit</h2>
<p>${WHO} For handyman businesses we set up AI answering that picks up while you're on a job, answers "do you do this?" from your list, books visits and texts you a summary, plus ${A("/marketing/handyman/missed-call-text-back", "missed-call text-back for handymen")} for customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["How much does a missed call cost a handyman?", "Multiply calls by the share you miss, the share who never call back, the share who are real new customers, your close rate and your average job. With example numbers (30 calls a week, 25% missed, half never return, 60% new, 50% close, $300 average job) that's about $340 a week from one-off jobs."],
      ["Why does a missed call cost more than one small job?", "Handyman customers come back with the next item on their list and refer neighbors. If a good customer books you three times over two years at $300 a job, each one you lose is worth about $900, so a month of missed calls can cost thousands in future work."],
      ["How many calls do home service businesses miss?", "It depends on who counts. Invoca's 2026 report found a person answered only 52% of calls to home services businesses, while a column citing CallRail's 2025 benchmark says 14% were missed. Check your own phone provider's call log."],
      ["Do handyman customers leave voicemails?", "Existing customers often do. Many new callers don't; they call the next handyman on Google. A text sent within a minute of the missed call, asking for a photo of the job, catches some of them."],
      ["Is a handyman answering service worth it?", "Run the math first. If one or two saved customers a month cover the cost, yes. A missed-call text-back is the cheapest safety net, AI answering can handle questions and book visits while you work, and live services can get pricey on per-minute billing."],
      ["What average job should a handyman use in the math?", "Your own average across all invoices. For reference, Housecall Pro's November 2026 pricing guide lists most handymen at $50 to $150 an hour with a $125 to $200 minimum service fee."],
    ],
  },

  // ---------------------------------------------------------------- 2. After-hours calls
  {
    slug: "after-hours-calls-for-handyman-businesses",
    path: "/guides/after-hours-calls-for-handyman-businesses",
    title: "After-Hours Handyman Calls: Rules for Evenings and Weekends",
    description: "After-hours handyman calls: which few are urgent, which are people booking after work, what callers hear, what gets texted to you and which option fits.",
    h1: "After-hours handyman calls: what to do with the 7 p.m. \"do you do this?\" call",
    lede: "Very few handyman calls after hours are emergencies. Most are people who got home, looked at their list and finally had time to call. Those are new jobs, not interruptions. The fix is a short set of rules: the rare urgent call gets a safety answer and a referral or a forward, and everyone else gets answered, booked and summarized in a text you read in the morning.",
    eyebrow: "Handyman phones", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Hear how an AI handles a 9 p.m. handyman call",
    content: `
<div class="callout"><p><strong>Short version:</strong> write down three rules. (1) Real urgent calls (water leaking right now, an outside door that won't lock, a broken window after a storm or break-in) get safety advice and either a forward to you or a referral, depending on whether you take that work. (2) Gas smells and sparking outlets get "leave and call the gas company or 911" or "call an electrician", never a handyman visit. (3) Everything else is someone booking after work: answer, ask for photos, book a visit and text you a summary. Voicemail can't follow those rules. AI answering and a texting AI can.</p></div>

<p>If your evenings go to returning calls from the truck or the couch, this is for you. You don't need to answer at 9 p.m. personally. You need something that decides which calls matter tonight, which ones book for next week, and which ones you'd never take anyway.</p>

<h2>How many handyman calls come after hours?</h2>
<p>Check your own call log first: count calls after 5 p.m. and on weekends over the last three months. For a benchmark, ${ST_CALLS()} shows 10.7% to 12.1% of calls to trades businesses come in outside normal business hours. That's a sample of mostly larger shops with offices. For a one-person handyman business, the bigger number is calls that come in while you're working and get returned at night, by which time many have booked someone else.</p>
<div class="callout"><p><strong>Worked example (example numbers, swap in yours):</strong> say 6 of your 30 weekly calls come in evenings and weekends and go to voicemail.<br>
6 calls × 50% who book someone else before you call back = 3 lost callers<br>
3 × 60% who are real new customers = 1.8 lost leads<br>
1.8 × 50% close rate = 0.9 lost jobs<br>
0.9 × $300 average job = <strong>about $270 a week</strong>, or roughly $1,080 a month, before counting the repeat work those customers would have brought.</p></div>
<p>The full formula, including the spring rush and what a repeat customer is worth, is in our guide to ${A("/guides/missed-call-cost-for-handyman-businesses", "what a missed call costs a handyman business")}.</p>

<h2>Which after-hours handyman calls are real emergencies?</h2>
<p>Here's a starting rule set. Change it to match the work you do, then write it down so whoever answers, human or AI, follows it every time.</p>
<table>
<thead><tr><th>What the caller says</th><th>What happens</th><th>Who gets woken up</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>Water leaking right now (supply line, toilet, under a sink)</td><td>Caller is told to shut off the valve at the fixture or the main. If you do that repair, forwarded; if not, given your plumber referral</td><td>You, only if you take that work and are on call</td><td>Text with name, address and what happened</td></tr>
<tr><td>Outside door won't lock or latch, broken window after a storm or break-in</td><td>Forwarded if you offer securing or board-up; otherwise booked as first visit in the morning</td><td>You, if you offer it</td><td>Live call plus text, flagged urgent</td></tr>
<tr><td>Smells gas</td><td>Told to leave the house and call the gas company or 911 from outside. No booking.</td><td>Nobody</td><td>Morning text so you know</td></tr>
<tr><td>Sparking outlet, burning smell, breaker keeps tripping</td><td>Told to turn off the breaker if it's safe and call a licensed electrician</td><td>Nobody</td><td>Morning text</td></tr>
<tr><td>"I have a list of things" or a single job (TV mount, faucet, drywall patch, shelves)</td><td>Answered, asked for photos by text, visit booked</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>"What's your minimum?" or "Do you do this?"</td><td>Answered from your job list and published minimum; booked if it fits</td><td>Nobody</td><td>Morning text summary</td></tr>
<tr><td>Work you don't do (roofs, panels, big remodels)</td><td>Polite no, plus your referral if you have one</td><td>Nobody</td><td>Weekly list, not a nightly ping</td></tr>
<tr><td>Existing customer about a current job</td><td>Message taken, callback promised</td><td>Nobody</td><td>Morning text summary</td></tr>
</tbody>
</table>
<p>The honest truth for most handymen: very few after-hours calls need you tonight. The rest need someone to answer politely and put them on the calendar before they call the next name on Google.</p>

<h2>What should an after-hours caller hear?</h2>
<p>They're usually not panicked. They're tired, they finally have time, and they want to know whether you'll do it and when. Something like:</p>
<ul>
<li><strong>Greeting:</strong> "Thanks for calling [Company], this is the after-hours line. Is anything leaking or unsafe right now, or are you looking to book some work?"</li>
<li><strong>If urgent:</strong> "Okay. If water's coming out, turn the valve under the fixture or the main shutoff. I'm connecting you to [Name] now." (Or the referral, if you don't take that work.)</li>
<li><strong>If booking:</strong> "Great, what do you need done? If you text a photo to this number, [Name] can see it before he comes out. Does Tuesday morning or Thursday afternoon work?"</li>
<li><strong>Before hanging up:</strong> "You'll get a text confirming the time and what we talked about."</li>
</ul>
<p>What not to do: quote a price for a job nobody has seen (stating your minimum or trip charge is fine if you publish it), promise a time you can't keep, or book work you don't do.</p>

<h2>What should get texted to the owner?</h2>
<div class="callout"><p><strong>Example summary text:</strong> New call 8:14 p.m. Dana, 27 Birch Ln. Wants a 65" TV mounted over the fireplace (brick), plus two closet doors that won't close. Sent photos. Booked Thursday 1 p.m. Asked about minimum, told $[your minimum]. Callback (555) 010-0147.</p></div>
<p>Twenty seconds over coffee, not five voicemails to listen to on the drive.</p>

<h2>Voicemail vs answering service vs text-back vs AI after hours</h2>
<table>
<thead><tr><th>Option</th><th>Follows your rules?</th><th>Books visits?</th><th>Answers "do you do this?"</th><th>Weak spot</th></tr></thead>
<tbody>
<tr><td>Voicemail</td><td>No</td><td>No</td><td>No</td><td>New callers hang up and call the next handyman</td></tr>
<tr><td>Live answering service</td><td>Partly, from a script</td><td>Often takes a message instead</td><td>Only if your list is in the script</td><td>Per-minute cost for calls that are mostly questions</td></tr>
<tr><td>Missed-call text-back</td><td>No, but it starts a conversation</td><td>A texting AI can try</td><td>A texting AI can</td><td>Only works if they answer the text</td></tr>
<tr><td>AI answering</td><td>Yes, if you set the rules</td><td>Yes, into your calendar</td><td>Yes, from your job list</td><td>Some callers don't want to talk to an AI</td></tr>
</tbody>
</table>
<p>For many handymen the answer is a mix. Some customers, often older homeowners, won't talk to an AI but will happily text a photo. Our page on ${A("/guides/text-back-for-customers-who-wont-talk-to-ai", "text-back for customers who won't talk to AI")} covers them, and ${A("/guides/missed-call-text-back-vs-ai-receptionist", "missed-call text-back vs an AI receptionist")} compares the two.</p>
<p>A spouse or helper who takes evening calls is a fair choice too, if they want to. Prices for paid options are in our ${A("/guides/handyman-answering-service-cost", "handyman answering service cost guide")}.</p>

<h2>How to test it before you trust it</h2>
<ol>
<li>Write your rules (the table above is a start) and your list of jobs you do and don't do.</li>
<li>Call your own line after hours three times: once with a leak, once with a TV mount, once asking about a roof you'd never touch.</li>
<li>Check: did the leak get the valve advice? Did the TV mount get a booked time? Did the roof get a polite no? Did you get a readable text?</li>
<li>Have a friend call too. They'll ask things you didn't think of.</li>
</ol>
<p>Try ours now: call our AI receptionist demo line at {{DEMO}} at any hour, say you have a list of five small jobs, and see how it handles you. Then run your own numbers through the ${A("/tools/missed-call-calculator?trade=handyman", "missed call calculator for handymen")}. Our guide on ${A("/guides/how-to-test-an-ai-answering-service-free", "how to test an AI answering service for free")} has more test calls.</p>

<h2>Where we fit</h2>
<p>${WHO} We set up ${A("/marketing/handyman/ai-answering-service", "AI answering for handyman businesses")} with your rules and your job list: it answers 24/7, takes several calls at once, books visits, asks for photos, texts you a summary and forwards the rare urgent call by the rules you choose. Missed-call text-back with a texting AI covers customers who'd rather text. AI answering costs {{PRICE:ai}}. ${CONNECT}</p>
`,
    faq: [
      ["Does a handyman need to answer calls after hours?", "Not personally. Most after-hours calls are people booking work after their own workday. Set rules so the rare urgent call gets safety advice and a forward or referral, and everyone else gets answered, booked and summarized in a text you read in the morning."],
      ["What counts as a handyman emergency at night?", "A good rule: water leaking right now (after the caller shuts the valve), an outside door that won't lock, or a broken window after a storm or break-in, if you offer securing. Gas smells go to the gas company or 911, and sparking outlets go to a licensed electrician."],
      ["How many calls come in after hours for trades businesses?", "ServiceTitan's data from its own customers (May 2025 to July 2026) shows 10.7% to 12.1% of calls come outside normal business hours. A one-person handyman business also misses calls that come in while working, so check your own call log."],
      ["Should an after-hours line give handyman prices?", "Not for jobs nobody has seen. Stating your published minimum or trip charge is fine. Whoever answers should book the visit, ask for photos and take details, and leave the quote to you."],
      ["Is an AI receptionist good for after-hours handyman calls?", "It can be, because it can answer \"do you do this?\" from your job list, book visits, ask for photos and text you a summary. Some customers won't talk to an AI, so pair it with missed-call text-back. Test it with your own calls first."],
      ["What should I do with calls for work I don't do?", "Have whoever answers say no politely and give your referral if you have one. Put those on a weekly list instead of a nightly text, and add the work you don't do to your website and Google profile so fewer of those calls come in."],
    ],
  },

  // ---------------------------------------------------------------- 3. Busy season playbook
  {
    slug: "handyman-busy-season-playbook",
    path: "/guides/handyman-busy-season-playbook",
    title: "Handyman Busy Season Playbook: Spring and Pre-Holiday Rush",
    description: "A handyman busy season plan for the spring rush and the weeks before the holidays: answer every call, book lists, set cutoffs, waitlist into January.",
    h1: "Handyman busy season playbook: getting through the spring rush and the pre-holiday crunch",
    lede: "A handyman has two rushes: spring, when winter's list comes due, and the weeks before Thanksgiving and Christmas, when people want the house fixed before guests arrive. You can't add hours to the week, so the plan is to answer every call, fill each visit with more of the customer's list, set a clear holiday cutoff and book the overflow into your slow weeks instead of losing it.",
    eyebrow: "Handyman seasons", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Get your phones ready before the next rush",
    content: `
<div class="callout"><p><strong>Short version:</strong> before the rush, set up answering for calls you can't take and decide your holiday cutoff date. During it, book on the call, ask for photos and the whole list, group visits by neighborhood and quote bundled visits. Tell people the truth about your wait. Anyone you can't fit before the holiday gets a firm January or February date, which fills your slowest weeks. After every job, ask for a Google review by text the same day.</p></div>

<p>You already know what April and mid-November feel like. Your phone doesn't stop while you're working, you return calls at night, and the customers you didn't get back to have booked someone else. The work isn't the problem: you're good at it. The problem is that a one- or two-person business only has so many hours, and the calls come when you have the fewest of them.</p>

<h2>When is handyman busy season?</h2>
<p>Look at your own invoices by month first. For most handymen it's two spells:</p>
<ul>
<li><strong>Spring.</strong> Winter wear shows up, people open the windows and see the list: screens, doors that stick, caulk, fence boards, deck repairs, outdoor fixtures.</li>
<li><strong>The weeks before the holidays.</strong> Guests are coming, so the jobs that waited all year suddenly have a deadline. Think guest bathrooms, grab bars, loose railings, light fixtures, TV mounting, furniture assembly.</li>
</ul>
<p>The pre-holiday rush is different from spring: it has a hard deadline. A spring customer will wait two weeks. A customer who wants the guest room done before Thanksgiving won't wait until after it.</p>

<h2>How many jobs can you actually fit? The capacity math</h2>
<div class="callout"><p><strong>Capacity (example numbers, swap in yours):</strong> 40 hours of work time a week ÷ 2.5 hours per visit, drive time included = <strong>16 visits a week</strong>.<br><br>
<strong>Demand in a rush week:</strong> 30 normal calls × 1.5 = 45 calls. 45 × 60% who are real job requests = 27 requests. In a rush most people want to book if you can give them a time; say 3 in 4 would: 27 × 75% = about 20 jobs.<br>
20 jobs − 16 visits = <strong>about 4 more jobs than you can do, every week</strong>.<br><br>
<strong>Over 3 pre-holiday weeks:</strong> 4 × 3 = 12 people you can't fit before the holiday. If 40% of them take a firm January date instead: 12 × 40% = about 4.8 jobs × $300 average job = <strong>about $1,440 of January work</strong> you'd otherwise lose, plus whatever else is on those customers' lists.</p></div>
<p>The 1.5x multiplier, the 75% and the job numbers are examples; use your own. In a normal week the same math gives 30 × 60% × 75% = 13.5 jobs, under your 16 visits, which is why only the rush feels impossible. The point is that the overflow isn't lost if you catch it, answer it and give it a date. It just moves to the weeks you'd normally be scrambling for work. Our ${A("/guides/handyman-slow-season-marketing", "handyman slow season guide")} picks up from there.</p>

<h2>The handyman rush checklist</h2>
<table>
<thead><tr><th>When</th><th>Phones</th><th>Schedule and jobs</th><th>Google and reviews</th></tr></thead>
<tbody>
<tr><td>Before the rush (February, mid-October)</td><td>Set up answering for calls you can't take: AI or a helper, plus missed-call text-back.</td><td>Pick your holiday cutoff date. Write down your minimum, trip charge and the jobs you don't do. Stock common parts.</td><td>Update your Google profile hours, services and photos. Post "Booking spring jobs now" or "Last day to book before Thanksgiving: [date]".</td></tr>
<tr><td>First weeks of the rush</td><td>Book on the call. Ask for photos and the whole list by text.</td><td>Group visits by neighborhood. Quote multi-item visits so each trip covers more.</td><td>Reply to every review and question.</td></tr>
<tr><td>Peak weeks</td><td>Tell callers your real wait. Offer the waitlist or a January date.</td><td>Text reminders the day before. Refer out work that isn't yours.</td><td>Ask every finished customer for a Google review by text that day.</td></tr>
<tr><td>Right after</td><td>Text everyone on the waitlist their date.</td><td>Follow up every quote you sent and didn't hear back on.</td><td>Post photos of finished jobs.</td></tr>
</tbody>
</table>

<h2>Phones: answer everything, book on the call</h2>
<p>The rush is when you can least afford to answer and most need to. "I'll call you back tonight" loses the customers who keep dialing. Whoever answers, you, a helper or AI, should end every call with a booked time, a waitlist spot or a polite no, and a text confirming it. For the dollar side, see ${A("/guides/missed-call-cost-for-handyman-businesses", "what a missed call costs a handyman")}; for evening calls, our ${A("/guides/after-hours-calls-for-handyman-businesses", "after-hours handyman call rules")}.</p>
<p>Before the next rush, put your own numbers through the ${A("/tools/missed-call-calculator?trade=handyman", "missed call calculator for handymen")} to see what one busy month of unanswered calls costs. You can also call our AI demo line at {{DEMO}} and ask it to book a handyman for a list of five jobs to hear how it sounds.</p>

<h2>Fill each visit, don't just fill the calendar</h2>
<p>In a rush, drive time is what kills you. Three ways to get more out of every trip:</p>
<ul>
<li><strong>Ask for the whole list.</strong> "Anything else while I'm there?" on the booking call turns one faucet swap into a half-day visit.</li>
<li><strong>Quote bundled visits.</strong> A half-day or full-day rate for a list is easier for the customer to say yes to than five separate prices, and you're not driving between them.</li>
<li><strong>Cluster by area.</strong> Put Tuesday in one part of town and Thursday in another. Tell callers which day you're in their neighborhood.</li>
</ul>
<p>For reference, ${HCP()} puts most handymen at $50 to $150 an hour with a minimum service fee of $125 to $200. Many handymen raise their minimum or quote half-day blocks during the rush. That's your call; just be upfront about it on the phone and your website.</p>

<h2>The holiday cutoff and the waitlist</h2>
<ol>
<li><strong>Pick a cutoff:</strong> "Last day to book work before Thanksgiving: November [date]." Put it on your Google profile, website and voicemail.</li>
<li><strong>Be honest on the phone:</strong> "I can't get to it before the holiday. I can do January 8th, and I'll text you to confirm." Most people take a firm date over a maybe.</li>
<li><strong>Text the waitlist:</strong> the first week of January, every waitlisted customer gets their date. Anyone who doesn't answer gets one more text a week later.</li>
<li><strong>Chase your open quotes:</strong> big jobs you quoted in the rush and never heard back on are January work too. Our ${A("/guides/handyman-estimate-follow-up", "handyman estimate follow-up guide")} has the timing and wording.</li>
</ol>

<h2>Reviews: the rush is when you collect them</h2>
<p>Every rush job is a review you can ask for, and you'll do more jobs in these weeks than any others. ${BRIGHTLOCAL()} found 97% of consumers read local reviews. Ask every customer the same way, by text, the day the job's done, with a direct link to your Google review page. No discounts for reviews and no skipping the unhappy ones. Our guide to ${A("/guides/how-to-get-more-google-reviews-for-handyman", "getting more Google reviews as a handyman")} has the wording.</p>
<p>It can move fast: Presidential Roofing in Utah, a different trade with the same Google rules, went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}.</p>

<h2>What not to do in the rush</h2>
<ul>
<li><strong>Don't say yes to everything.</strong> A job you'll do badly or late costs you more than a referral.</li>
<li><strong>Don't change your Google business name or address</strong> in the middle of a rush; edits like that can trigger re-verification.</li>
<li><strong>Don't go silent.</strong> A customer who hears "late January" will often wait. A customer who hears nothing won't.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} For handyman businesses we set up the rush side: AI answering that books visits while you work, missed-call text-back, waitlist and quote follow-up texts, Google review requests after every job and Google Business Profile management. The CRM is {{PRICE:crm}}. ${CONNECT}</p>
`,
    faq: [
      ["When is handyman busy season?", "For most handymen it's spring, when winter wear and outdoor jobs come due, and the weeks before Thanksgiving and Christmas, when people want the house ready for guests. Check your own invoices by month to see your real peaks."],
      ["How do I handle too many handyman calls in the spring?", "Make sure every call gets answered (AI, a helper or text-back), book on the call, ask for photos and the whole list, cluster visits by neighborhood and give people an honest wait or a firm later date instead of a callback promise."],
      ["Should a handyman set a holiday booking cutoff?", "Yes. Pick the last day you'll book work before Thanksgiving or Christmas, post it on your Google profile and website, and offer everyone after that a firm January date. It turns overflow into work for your slow weeks."],
      ["Should I raise my handyman prices in busy season?", "That's your call. Many handymen raise their minimum or quote half-day blocks during a rush. Housecall Pro's November 2026 guide puts most handymen at $50 to $150 an hour with a $125 to $200 minimum. Be upfront about it before you book."],
      ["How many visits can a solo handyman do in a week?", "Divide your work hours by your average visit length including drive time. With example numbers, 40 hours divided by 2.5 hours a visit is 16 visits a week. Fewer, fuller visits usually beat more short ones in a rush."],
      ["When should a handyman ask for reviews?", "The day the job is finished, by text, with a direct link to your Google review page. Ask every customer the same way, don't offer discounts for reviews and don't skip customers who might be unhappy; both go against Google's rules."],
    ],
  },

  // ---------------------------------------------------------------- 4. GBP suspended: handyman
  {
    slug: "google-business-profile-suspended-handyman",
    path: "/guides/google-business-profile-suspended-handyman",
    title: "Handyman Google Business Profile Suspended? How to Fix It",
    description: "Why handyman Google profiles get suspended or stuck unverified: home addresses, job-list names, extra listings, no license to show. Fix it and appeal once.",
    h1: "Handyman Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Handyman profiles usually get suspended for something fixable: a home address showing on a business customers never visit, a name stuffed with your job list, a second listing for painting or for the next town, or a P.O. box address. Fix the cause first, gather documents that match the profile exactly, then file one appeal. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once. If you're <em>stuck unverified</em>, it's usually the video: one live, unedited take of at least 30 seconds showing where you're based, your tools and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<p>For a lot of handymen, the Google profile is the business. It's where neighbors find you, where your reviews live and where most new calls start. When it disappears, the phone goes quiet fast. Here's what usually causes it and how to fix it without making it worse.</p>

<h2>Why was my handyman business suspended on Google?</h2>
<p>${G_SUSP()} says Google may suspend or disable profiles that don't follow its guidelines, and the appeals tool tells you the reason for yours. These are the rules in ${G_GUIDE()} that handymen trip over most:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing to the public</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Hide the address and set service areas. Customers don't need your house on a map.</td></tr>
<tr><td>"Dave's Handyman - TV Mounting, Drywall, Painting &amp; Repairs Austin"</td><td>"Including unnecessary information in your business name isn't permitted": services, places and taglines don't belong in the name.</td><td>Use only the name on your registration, truck and invoices: "Dave's Handyman".</td></tr>
<tr><td>A second listing for "Dave's Painting" or for the next town over, run from the same truck</td><td>"There should only be one profile per business."</td><td>Keep one profile. Add painting as a service and the next town as a service area.</td></tr>
<tr><td>A UPS Store box or a virtual office address</td><td>Google says P.O. boxes and remote mailboxes "aren't acceptable," and a rented address you don't work from isn't eligible.</td><td>Use where you really work from, usually home, and hide it.</td></tr>
<tr><td>A lead-service or call-center number</td><td>"The phone number must be under the direct control of the business."</td><td>Use a number that rings you.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says some larger areas may be approved.</td><td>Trim to the towns you really drive to.</td></tr>
</tbody>
</table>

<h2>Why handyman profiles get tripped up</h2>
<p>Three things about handyman businesses make these mistakes easy to make:</p>
<ul>
<li><strong>You work from home.</strong> When you set up the profile, Google asked for an address and you gave your house. If it's showing publicly, that's the first thing to fix.</li>
<li><strong>You do a lot of things.</strong> It's tempting to put the job list in the name, or make separate listings for painting, drywall and assembly. Google wants one business with many services, so list each job as a service instead.</li>
<li><strong>You may not have a contractor license to show.</strong> Many states don't license handymen for small jobs. In California, for example, ${CSLB()} raised the limit for unlicensed minor work from $500 to $1,000 on January 1, 2025, as long as the job doesn't need a permit and you don't hire anyone to help. Ads for that work must say you're not licensed, and the exemption doesn't apply if you advertise yourself as licensed or as a contractor. So don't call yourself a "contractor" on your profile if your state says you can't, and plan to prove the business with other documents.</li>
</ul>
<p>Choose the handyman category as your primary category and add your trades as services. Our ${A("/guides/google-business-profile-for-handyman", "Google Business Profile guide for handymen")} walks through the setup.</p>

<h2>How to fix a suspended handyman profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra listings. Swap any forwarding number for one that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists business registration, licenses, tax certificates and utility bills, with the name and address matching the profile. No contractor license? A city business license, your state or county business registration, a DBA filing or a utility bill in the business name all count as the kinds of documents Google lists.</li>
<li><strong>Write a short, factual note.</strong> Example: "Dave's Handyman is a one-person handyman business run from my home in Round Rock, serving north Austin. I removed services and the city from the business name, hid my home address, and deleted a second listing I made for painting. Attached: county DBA filing and an electric bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision.</li>
<li><strong>If it's denied,</strong> Google says you may be able to request one additional review with evidence you didn't send the first time.</li>
</ol>
<p><strong>Account restriction?</strong> That's different. Google says a restricted account has every profile it manages suspended. Appeal the restriction from your account page first, then the profile. The general screens are in ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>

<h2>Stuck unverified: what a handyman's verification video needs</h2>
<p>Many handymen get offered a video recording. ${G_VIDEO()} sets the rules:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. Pre-recorded videos aren't allowed.</li>
<li><strong>Where you're based.</strong> Street signs or landmarks at your business address. Working from home? Google says you can record landmarks and signs in your immediate neighborhood. Avoid empty land.</li>
<li><strong>Your tools.</strong> The professional tools and equipment you use: drill and driver kit, ladder, stud finder, tile saw, tool bags, a trailer. Branded shirts count too.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets, like unlocking a truck with your business name on it, or a business permit, invoice or utility bill that matches your profile name.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, private information or other people's faces.</li>
</ul>
<p>Google says review usually takes up to 5 business days. If it comes back not successful, record a new one with everything from the first plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} has a script, and ${A("/guides/google-business-profile-home-based-business", "Google Business Profile for home-based businesses")} covers the home-address questions.</p>

<h2>What does every week offline cost a handyman?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 12 calls a month before it went dark (check the calls figure in your profile's performance report). If 60% are real new jobs and half of those book at a $300 average: 12 × 60% × 50% × $300 = about <strong>$1,080 a month</strong>, roughly $250 a week. Then add the repeat work: if a good customer books you 3 times over two years, those 3.6 lost customers a month are worth about $3,240. Use your own numbers.</p></div>
<p>While you wait: keep your website, Bing and Apple Maps listings current, make sure every call gets answered or texted back, and text past customers that you're still taking work.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your ads.</strong> If your filing says "Dave's Handyman", so does the profile.</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. After one free consultation call with us, it was verified 3 days later (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a handyman faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your handyman profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll help you get your side right. After that, ${A("/marketing/handyman/google-business-profile", "Google Business Profile management for handymen")} keeps the profile inside the rules and posts for you. It costs {{PRICE:gbp}}, and you stay the owner.</p>
`,
    faq: [
      ["Why was my handyman Google Business Profile suspended?", "Common handyman causes are a home address showing publicly, services or a city in the business name, a second listing for painting or another town, a P.O. box or virtual office address, or a phone number that doesn't ring the business. The appeals tool shows the reason Google gave."],
      ["Can a handyman use a home address on Google?", "Yes, as the business address, but hidden from the public. Google says service-area businesses should hide their address from customers and set service areas instead. For a verification video from home, Google says you can film landmarks and signs in your neighborhood."],
      ["Can I list TV mounting, drywall and painting in my handyman business name?", "No. Google's guidelines don't allow unnecessary information like services or locations in the business name. Use the name on your registration, truck and invoices, and add each job as a service on the profile."],
      ["What documents can a handyman without a contractor license use to appeal?", "Google lists business registration, licenses, tax certificates and utility bills, with the name and address matching the profile. A city business license, a state or county registration or DBA filing, or a utility bill in the business name are the kinds of documents it describes."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once. If it's denied, you may be able to request one additional review, so include evidence you didn't send the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the one you have."],
      ["Can TableTurnerr get my handyman profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },
];
