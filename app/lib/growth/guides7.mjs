// Cost and comparison guides (added 2026-11-25): AI receptionist, missed-call text-back, answering services, Google
// Business Profile management and contractor websites. Topics from the ICP search research (price-curious and comparison
// queries). Vendor prices: read on each vendor's own pricing page on 2026-11-25 (Rosie, Goodcall, Smith.ai, Ruby, Jobber,
// PATLive, Twilio, HighLevel's fee article, Whitespark, NiceJob) unless the text says a third party reported them.
// TableTurnerr prices are never typed here: {{PRICE:<key>}} and {{DEMO}} tokens are filled from app/lib/pricing.ts.
// Re-check dated figures when updating.
// 2026-12-03 upgrade of answering-service-cost from Search Console (Dec 1-3, 2026: 360 impressions, avg position 58.6,
// 0 clicks): answering service cost 90, how much does an answering service cost 43, answering service pricing 31, call
// answering service cost 19, phone answering service cost 11, how much is an answering service 9, what does an answering
// service cost 9, ... to hire an answering service 8, business answering service cost 6, ... per month 5, how much do
// answering services charge 5, ... per call 4, rates 3, pricing comparison 3, average cost 3. Added a glance table, the
// average math, per call vs per minute at 100/200/400 calls and a named-vendor comparison. PATLive's per-plan extra-minute
// rates were re-read on patlive.com/pricing on 2026-12-03; other vendor prices are the dated figures already in this file.
// 2026-12-09: re-read PATLive, Ruby, Smith.ai (receptionists page) and Abby Connect pricing pages; added Abby Connect, a
// note on Ruby's two price sets, and a 100 calls x 5 minutes worked example for emergency trades.
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-11-25";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const ROSIE = (t = "Rosie") => A("https://heyrosie.com/pricing", t);
const GOODCALL = (t = "Goodcall") => A("https://www.goodcall.com/pricing.md", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
// best-ai-receptionist-for-contractors, 2026-12-05 upgrade (Search Console: 21 impressions, avg position 27.0): prices
// re-read on Rosie, Goodcall, Smith.ai (staffed and AI Receptionist), Ruby, Sameday and Jobber pricing pages on
// 2026-12-05; Avoca publishes none. Added Smith.ai AI, Sameday and Avoca, a cost-at-100-calls table (stated assumptions),
// a trade fit table, Invoca's 2026 benchmark and FAQs.
const SMITH_AI = (t = "Smith.ai AI Receptionist") => A("https://smith.ai/pricing/ai-receptionist", t);
const SAMEDAY = (t = "Sameday") => A("https://sameday.ai/pricing", t);
const INVOCA = (t = "Invoca's 2026 home services benchmark report") => A("https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", t);
const JOBBER = (t = "Jobber") => A("https://www.getjobber.com/pricing/", t);
const PATLIVE = (t = "PATLive") => A("https://www.patlive.com/pricing/", t);
const SMITH_REC = (t = "Smith.ai") => A("https://smith.ai/pricing/receptionists", t);
const ABBY = (t = "Abby Connect") => A("https://www.abby.com/pricing/", t);
const TWILIO = (t = "Twilio's US SMS pricing page") => A("https://www.twilio.com/en-us/sms/pricing/us", t);
const HL_FEES = (t = "HighLevel's A2P fee article") => A("https://help.gohighlevel.com/support/solutions/articles/155000005200", t);
const HL_PRICING = (t = "HighLevel's pricing page") => A("https://www.gohighlevel.com/pricing", t);
const WHITESPARK = (t = "Whitespark") => A("https://whitespark.ca/google-my-business-management-service/", t);
const MERCHYNT = (t = "Merchynt's pricing guide") => A("https://merchynt.com/post/google-my-business-management-pricing", t);
const NICEJOB = (t = "NiceJob") => A("https://get.nicejob.com/pricing", t);
const PCE_PLUMBER = (t = "Project Cost Estimator's plumber website guide") => A("https://projectcostestimator.com/blog/plumber-website-cost-2026", t);
const PCE_HVAC = (t = "its HVAC guide") => A("https://projectcostestimator.com/blog/hvac-company-website-cost-2026", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
// contractor-website-cost (2026-12-03): builder, email, domain and care-plan figures reused from guides12.mjs (read
// 2026-11-27) and guidesGsc12.mjs (read 2026-12-03), with the same links.
const W_SQSP = (t = "Squarespace") => A("https://www.squarespace.com/pricing", t);
const W_WIX = (t = "Wix") => A("https://www.wix.com/blog/how-much-is-a-wix-website", t);
const W_GWS = (t = "Google Workspace") => A("https://workspace.google.com/pricing", t);
const W_DNW = (t = "Domain Name Wire") => A("https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/", t);
const W_WEBFX = (t = "WebFX's maintenance pricing guide") => A("https://www.webfx.com/web-development/pricing/website-maintenance", t);
const W_PSI = (t = "PageSpeed Insights") => A("https://pagespeed.web.dev/", t);

export const guides7 = [
  {
    slug: "ai-receptionist-cost",
    path: "/guides/ai-receptionist-cost",
    title: "How Much Does an AI Receptionist Cost? (2026)",
    description: "AI receptionist prices for contractors, checked November 2026: per-minute, per-call and flat plans, hidden costs, and the math at 100, 300 and 600 minutes.",
    h1: "How much does an AI receptionist cost a home-service business?",
    lede: "Most small contractors will pay somewhere between about $50 and $300 a month for an AI receptionist. Where you land depends on how prices are counted, how many minutes you use and what the setup includes. Here are real prices, checked on November 25, 2026, and the math at three call volumes.",
    eyebrow: "AI answering costs", readMinutes: 6, article: { date: DATE },
    ctaTitle: "Hear one answer before you price it.",
    content: `
<div class="callout"><p><strong>Short version:</strong> self-serve AI receptionists we checked on November 25, 2026 ran from $49 to $299 a month. Jobber's add-on was $99 a month on top of a Jobber plan. Live human services cost several times more per minute. Your real bill depends on minutes used, whether spam and transfers count, and who does the setup. Count your minutes before you compare plans.</p></div>
<h2>The three ways AI receptionists are priced</h2>
<table>
<tr><th>Price shape</th><th>How it works</th><th>Example (Nov 25, 2026)</th><th>Watch for</th></tr>
<tr><td>Minutes bundle</td><td>A monthly fee includes a block of minutes. Extra minutes cost more.</td><td>${ROSIE()}: $49 for 250 minutes. Ours: {{PRICE:aiShort}}</td><td>The extra-minute price, and what counts as a minute</td></tr>
<tr><td>Per caller or per call</td><td>You pay for each caller or each call, however long it lasts.</td><td>${GOODCALL()}: $79 for 100 unique callers, then 79¢ each. ${SMITH()}: $300 for 30 calls</td><td>Short calls and wrong numbers cost the same as real jobs</td></tr>
<tr><td>Flat or add-on</td><td>One monthly price, often tied to other software.</td><td>${JOBBER()}: Receptionist add-on $99 a month on top of a Jobber plan</td><td>Fair-use limits, and the subscription you must keep</td></tr>
</table>
<h2>Prices we checked</h2>
<p>All read on each vendor's own pricing page on November 25, 2026. Prices change often, so check again before you buy.</p>
<table>
<tr><th>Vendor</th><th>Plans</th><th>Notes</th></tr>
<tr><td>${ROSIE()}</td><td>$49/mo (250 min), $149 (1,000 min), $299 (2,000 min)</td><td>Books directly into your calendar and transfers calls from the $149 plan. The $49 plan texts a booking link. Extra-minute price not shown.</td></tr>
<tr><td>${GOODCALL()}</td><td>$79/mo (100 unique callers), $129 (500), $299 (2,000)</td><td>Minutes aren't metered. Extra callers cost 79¢, 26¢ or 15¢ depending on plan.</td></tr>
<tr><td>${JOBBER("Jobber Receptionist")}</td><td>$99/mo add-on on Core, Connect or Grow. Included in Plus.</td><td>Answers calls and texts and can book jobs in your Jobber calendar. No minute limit shown. Core was $49/mo.</td></tr>
<tr><td>${SMITH()}</td><td>$300/mo (30 calls), $810 (90), $2,100 (300)</td><td>$11.50 to $8.50 per extra call. The page offers AI-first, hybrid and human-first modes but doesn't say which one these prices are for.</td></tr>
<tr><td>TableTurnerr (us)</td><td>{{PRICE:aiShort}}</td><td>Set up and run by us. Books or texts you the job, and forwards urgent calls to you.</td></tr>
<tr><td>${RUBY()} (human, for scale)</td><td>$250/mo (50 min) to $1,725 (500 min)</td><td>Live receptionists. The page says optional AI is included at no extra cost.</td></tr>
</table>
<p>Two you may see mentioned: Housecall Pro doesn't publish a price for its AI answering. ServiceTitan's AI voice agent was reported by ${A("https://www.usecarly.com/blog/servicetitan-ai-voice-agent/", "a third party")} at about $2.75 a call, and it needs a ServiceTitan subscription.</p>
<h2>What one minute really costs</h2>
<p>Divide the monthly price by the minutes you actually use, not the minutes included.</p>
<ul>
<li><strong>Rosie:</strong> $49 for 250 minutes is about 20¢ a minute if you use them all. $149 for 1,000 is about 15¢.</li>
<li><strong>Ruby (human):</strong> $5.00 a minute on the 50-minute plan, about $3.45 on the 500-minute plan.</li>
<li><strong>${PATLIVE()} (human):</strong> about $1.98 a minute on the 50-minute plan, about $1.52 on the 500-minute plan.</li>
<li><strong>Ours:</strong> minutes past the 150 included are {{PRICE:minute}} each.</li>
</ul>
<p>The catch with bundles: a $149 plan with 1,000 minutes, used for 200 minutes, costs about 75¢ a minute. Buy the plan that fits your calls, not the one with the best headline rate.</p>
<h2>Hidden costs to ask about</h2>
<ul>
<li><strong>Setup.</strong> Self-serve tools are cheap because you write the script, the rules and the answers. Budget an afternoon, then time each week to read transcripts and fix answers.</li>
<li><strong>Spam and robocalls.</strong> Ask whether they count as minutes or callers. If they do, your bill rises with junk calls.</li>
<li><strong>Transfers.</strong> Ask whether the meter keeps running while a call is passed to you.</li>
<li><strong>Phone numbers and forwarding.</strong> Some tools give you a new number to forward to. Extra numbers cost money: ${TWILIO("Twilio lists")} $1.15 a month for a local number, and PATLive $5 a month for each extra number.</li>
<li><strong>Texting.</strong> If the receptionist texts callers, the number needs carrier registration. ${HL_FEES("HighLevel lists")} $22.50 one-time for low-volume registration plus a monthly campaign fee. PATLive lists a one-time $50 texting review fee.</li>
<li><strong>Integrations.</strong> Booking into your job software may need a higher plan or a paid connector. Smith.ai charges $0.50 a call for each extra CRM. Goodcall limits outside tools to 1, 5 or 15 by plan.</li>
</ul>
<h2>Worked example: 100, 300 and 600 minutes a month</h2>
<p>We assumed calls average about three minutes, so 100 minutes is about 33 calls, 300 is about 100 and 600 is about 200. Check your own phone log, because call length changes everything. Each cell is the cheapest listed plan that covers it.</p>
<table>
<tr><th>Option</th><th>100 minutes</th><th>300 minutes</th><th>600 minutes</th></tr>
<tr><td>Rosie</td><td>$49</td><td>$149</td><td>$149</td></tr>
<tr><td>Goodcall (fewer if callers repeat)</td><td>$79</td><td>$79</td><td>$129</td></tr>
<tr><td>Jobber Receptionist</td><td>$99 + Jobber plan</td><td>$99 + Jobber plan</td><td>$99 + Jobber plan</td></tr>
<tr><td>Smith.ai</td><td>$334.50</td><td>$915</td><td>$1,965</td></tr>
<tr><td>PATLive (human)</td><td>$189</td><td>$479</td><td>$938</td></tr>
<tr><td>TableTurnerr (AI answering + CRM)</td><td>{{PRICE:aiAt100}}</td><td>{{PRICE:aiAt300}}</td><td>{{PRICE:aiAt600}}</td></tr>
</table>
<p>How we got the harder ones: Smith.ai at 33 calls is $300 plus 3 extra calls at $11.50. At 100 calls it's the $810 plan plus 10 calls at $10.50. At 200 calls it's $810 plus 110 calls at $10.50, which is still under the $2,100 plan. PATLive at 600 minutes is the $759 plan plus 100 minutes at $1.79. Goodcall at 200 callers is cheaper on the $129 plan than $79 plus 100 extra callers.</p>
<p>Ours is {{PRICE:ai}}. So 100 minutes fits inside what's included, 300 minutes adds 150 extra minutes and 600 adds 450.</p>
<h2>How to decide</h2>
<ol>
<li><strong>Count your minutes.</strong> Take last month's calls that went unanswered or after hours, and multiply by your average call length.</li>
<li><strong>Decide what it must do.</strong> Take a message, book a visit, or pass emergencies to you. Booking and transfers often sit on higher plans.</li>
<li><strong>Ask the three questions:</strong> what an extra minute costs, whether spam counts, and who writes the script.</li>
<li><strong>Call it like a customer.</strong> Try a booking, a price question and an emergency. You can call our demo line at {{DEMO}} to hear ours.</li>
<li><strong>Compare with one job.</strong> Put your numbers in the <a href="/tools/missed-call-calculator">missed call calculator</a>. If one saved job a month covers the bill, it's worth testing.</li>
</ol>
<p>On a tight budget, start with <a href="/guides/missed-call-text-back-cost">missed-call text-back</a> and add voice later. For how the options differ, read <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist vs answering service</a>, <a href="/guides/ai-receptionist-for-contractors">what an AI receptionist gets wrong</a> and our <a href="/guides/best-ai-receptionist-for-contractors">comparison of six options</a>.</p>
<h2>What ours costs</h2>
<p>Our <a href="/services/ai-answering-service">AI answering service</a> is {{PRICE:ai}}. We write the script, connect it to your existing number and set the emergency rules, so you don't build it yourself. That's why it costs more than a self-serve tool. See every plan on the <a href="/pricing">pricing page</a>.</p>`,
    faq: [
      ["How much does an AI receptionist cost per month?", "Self-serve plans we checked on November 25, 2026 ran from $49 to $299 a month. Jobber's add-on was $99 a month plus a Jobber plan. Done-for-you setups cost more because someone else builds and runs it."],
      ["Do AI receptionists charge per minute?", "Many do, through a monthly bundle of minutes with a price for each extra one. Others charge per caller, per call, or a flat fee. Divide the price by the minutes you actually use to compare."],
      ["Is an AI receptionist cheaper than an answering service?", "Usually, by a lot. The live services we checked worked out to about $1.40 to $5 a minute, or $7 to $11.50 a call. Self-serve AI plans were around 15 to 20 cents a minute when fully used."],
      ["Do spam calls count toward AI receptionist minutes?", "It depends on the vendor, and most pricing pages don't say. Ask before you buy, because robocalls can eat a small bundle."],
      ["How many minutes does a small contractor need?", "Multiply the calls it will take by the average call length. Five calls a day at three minutes is about 450 minutes a month."],
      ["Is there a free AI receptionist?", "Some offer free trials. Rosie listed a 7-day trial in November 2026. A free trial is a good time to call it yourself with real questions."],
    ],
  },
  {
    slug: "missed-call-text-back-cost",
    path: "/guides/missed-call-text-back-cost",
    title: "Missed-Call Text-Back Cost: DIY vs Software (2026)",
    description: "What missed-call text-back costs a contractor: DIY, software or done-for-you, plus A2P 10DLC registration and carrier fees, checked November 2026.",
    h1: "What does missed-call text-back cost?",
    lede: "The software is cheap. The bill also includes a phone number, texting registration and a fraction of a cent per text, plus the time it takes to set up properly. Here's each piece, with prices checked on November 25, 2026.",
    eyebrow: "Missed-call costs", readMinutes: 5, article: { date: DATE },
    ctaTitle: "We set it up and register it for you.",
    content: `
<div class="callout"><p><strong>Short version:</strong> standalone text-back apps are listed at about $17 to $79 a month. All-in-one CRMs that include it start higher. On top of that, texting from software needs A2P 10DLC registration, which ${HL_FEES("one platform")} listed at $22.50 one-time plus $1.50 to $10 a month for a small business. Each text adds well under a cent in carrier fees. Done-for-you costs more because setup and registration are handled.</p></div>
<h2>What you're paying for</h2>
<ul>
<li><strong>The software</strong> that notices a missed call and sends the text.</li>
<li><strong>A phone number</strong> it can text from, usually your business line or a number you forward to.</li>
<li><strong>Registration</strong> with US carriers, so your texts aren't blocked.</li>
<li><strong>Per-text fees</strong> from the software and the carriers.</li>
<li><strong>Setup time:</strong> the message, business hours, who it shouldn't text, and where replies go.</li>
</ul>
<h2>Three ways to get it</h2>
<table>
<tr><th></th><th>DIY</th><th>Software</th><th>Done for you</th></tr>
<tr><td>What it is</td><td>A feature in your phone system, or a CRM you configure yourself</td><td>A text-back app or CRM plan you set up</td><td>Someone sets it up, registers it and keeps it running</td></tr>
<tr><td>Price examples (Nov 25, 2026)</td><td>Free if your phone system already has it, plus usage</td><td>Standalone apps about $17 to $79/mo. ${HL_PRICING("HighLevel")} includes it from $97/mo, plus usage</td><td>Onvert about $297/mo all-in, per its own article. Ours: see below</td></tr>
<tr><td>Registration</td><td>You file it</td><td>You file it, usually inside the app</td><td>Filed for you</td></tr>
<tr><td>Your time</td><td>Most</td><td>A few hours to start</td><td>Least</td></tr>
</table>
<p>Standalone app prices come from third-party listings: ${A("https://mcpservers.org/servers/ringback-0xpi-com", "Ringback")} at about $17 a month and ${A("https://www.getapp.com/all-software/a/beepback/", "BeepBack")} at about $79. The Onvert figure is from ${A("https://onvert.com/best-missed-call-text-back-for-contractors", "Onvert's own article")}. HighLevel's price was read on its pricing page.</p>
<h2>A2P 10DLC registration fees</h2>
<p>If you text customers from a normal 10-digit number through software, carriers want the business registered. The fees are set by the registry and carriers and passed on by your software. Here's what ${HL_FEES()} listed on November 25, 2026:</p>
<table>
<tr><th>Fee</th><th>Amount</th></tr>
<tr><td>One-time registration, sole proprietor or low-volume standard</td><td>$22.50</td></tr>
<tr><td>One-time registration, high-volume standard</td><td>$64.00</td></tr>
<tr><td>Each extra campaign under the same brand</td><td>$15.00</td></tr>
<tr><td>Monthly, sole proprietor campaign</td><td>$2.00</td></tr>
<tr><td>Monthly, low-volume mixed campaign</td><td>$1.50</td></tr>
<tr><td>Monthly, standard campaign</td><td>$10.00</td></tr>
</table>
<p>Fees are charged even if an application is rejected, so get the details right the first time. Our <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC guide</a> covers what to have ready.</p>
<h2>Carrier fees per text</h2>
<p>Carriers add a small fee to every text segment. ${TWILIO()} listed these per outbound text on November 25, 2026: AT&amp;T $0.0035, T-Mobile $0.0045, Verizon $0.005, US Cellular $0.005, others $0.0042. Twilio's own charge was $0.0083 per segment, and a local number was $1.15 a month. Other platforms resell these with their own markup.</p>
<p>A segment is about 160 plain characters. Longer texts, emojis and pictures can cost more, so keep the first text short.</p>
<h2>Worked example</h2>
<p>Say you miss 60 calls a month and each one leads to three texts. That's 180 segments. At Twilio's list rates, about 1.3¢ each with carrier fees, that's about $2.40 a month. Add $1.15 for the number and $1.50 to $10 for the campaign. Usage comes to under $15 a month, plus $22.50 once. The software subscription or service fee is the big number, not the texts.</p>
<h2>Why setup matters more than price</h2>
<ul>
<li>Calls must reach the system before your cell voicemail does, or nothing is sent.</li>
<li>Without rules, suppliers, family and spam callers get the text too.</li>
<li>Replies need to land on your phone, or the conversation dies.</li>
<li>Opt-outs such as STOP must be honored right away.</li>
<li>A short delay and a plain message feel less robotic. Copy one from our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</li>
</ul>
<h2>Is it worth it?</h2>
<p>If one saved job a month pays for it, yes. Put your missed calls into the <a href="/tools/missed-call-calculator">missed call calculator</a> to see. Text-back only starts the conversation, though. It won't take job details from people who won't text, which is where an <a href="/guides/ai-receptionist-cost">AI receptionist</a> comes in.</p>
<h2>What ours costs</h2>
<p>Our <a href="/services/missed-call-text-back">missed-call text-back</a> is {{PRICE:textback}}. We write the messages, connect your existing number and handle the carrier registration. See all plans on the <a href="/pricing">pricing page</a>.</p>`,
    faq: [
      ["How much does missed call text back cost?", "Standalone apps were listed at about $17 to $79 a month in November 2026. Add texting registration, about $22.50 once plus a monthly campaign fee, and a fraction of a cent per text."],
      ["Is there a free missed call text back app?", "Some business phone systems include it. You still pay for texts and registration if it sends from software, and you still have to set it up."],
      ["What is the A2P 10DLC registration fee?", "One platform's fee article listed $22.50 one-time for sole-proprietor and low-volume registration in November 2026, plus a monthly campaign fee of $1.50 to $10 for most small businesses."],
      ["Do I pay per text for missed call text back?", "Usually, yes. Carriers add about a third to half a cent per text segment, and the software adds its own charge. For a small shop it's a few dollars a month."],
      ["Is missed call text back worth it for contractors?", "If it saves one job a month, it pays for itself many times over. It works best for people who miss calls while on a job."],
    ],
  },
  {
    slug: "best-ai-receptionist-for-contractors",
    path: "/guides/best-ai-receptionist-for-contractors",
    title: "Best AI Receptionist for Contractors: 8 Compared (2026)",
    description: "Rosie, Goodcall, Smith.ai, Ruby, Sameday, Avoca, Jobber Receptionist and TableTurnerr compared for contractors: Dec 2026 prices, cost at 100 calls, booking.",
    h1: "Best AI receptionist for contractors: eight options compared",
    lede: "The best AI receptionist for a contractor depends on three things: whether you run Jobber or other job software, whether you'll set it up yourself, and how many calls you get. Below are eight options from a $49 self-serve app to a staffed service, with the prices each vendor published on December 5, 2026, what they'd cost at 100 calls a month, and which fits which trade. We sell one of them, so we've marked where that matters.",
    eyebrow: "AI answering compared", readMinutes: 10, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Call our demo, then decide.",
    content: `
<div class="callout"><p><strong>Short version:</strong> for the lowest price and doing it yourself, look at Rosie, Goodcall or Smith.ai's AI Receptionist. If you run on Jobber and want bookings in your Jobber calendar, try Jobber's Receptionist. If you want people on the line, Smith.ai's staffed plans and Ruby cost much more. Bigger shops with steady call volume can look at Sameday or Avoca. If you want it set up and run for you along with text-back and follow-up, that's what we do. <strong>Our bias:</strong> TableTurnerr is on this list, and we earn money when you pick us.</p></div>

<h2>Why contractors are buying AI receptionists</h2>
<p>${INVOCA()}, built on more than 70 million calls, found that only 52% of home service callers reach a person, and that 55% of businesses don't ask the caller to book even when they answer. A contractor on a roof or under a sink can't fix the first number alone. An AI receptionist answers every call, and a good one asks for the job every time.</p>

<h2>Side by side</h2>
<p>From each vendor's own pricing page, read on December 5, 2026. "Not listed" means the pricing page didn't say, not that the feature is missing. Ask them.</p>
<table>
<thead><tr><th></th><th>Price</th><th>What's included</th><th>Books jobs?</th><th>Human backup?</th><th>Jobber or Housecall Pro?</th></tr></thead>
<tbody>
<tr><td>${ROSIE()}</td><td>$49 to $299/mo</td><td>250 to 2,000 minutes a month</td><td>Into your calendar from $149. The $49 plan texts a link.</td><td>Transfers to your team from $149</td><td>Not listed. Zapier connection.</td></tr>
<tr><td>${GOODCALL()}</td><td>$79 to $299/mo</td><td>Not metered by minute. Priced by unique callers (100 to 2,000).</td><td>Not listed. Connects to outside tools by API.</td><td>Transfers mentioned, details not listed</td><td>Not listed</td></tr>
<tr><td>${SMITH_AI("Smith.ai AI Receptionist")}</td><td>$50 to $150/mo</td><td>25 to 75 calls, then $3 a call on the Basic plan</td><td>Not listed on pricing page</td><td>Smith.ai sells staffed plans separately</td><td>Not listed</td></tr>
<tr><td>${SMITH("Smith.ai staffed")}</td><td>$300 to $2,100/mo</td><td>30 to 300 calls, then $11.50 a call on Starter</td><td>Yes, through Calendly, Acuity and similar</td><td>Yes. Plans described as live-staffed 24/7.</td><td>Not listed. HubSpot, Salesforce, Clio, Zapier named.</td></tr>
<tr><td>${RUBY()}</td><td>About $250 to $1,770/mo</td><td>50 to 500 minutes</td><td>Not listed on pricing page</td><td>Yes. It's a human service, with optional AI.</td><td>Not listed</td></tr>
<tr><td>${SAMEDAY()}</td><td>$449 to $789/mo</td><td>500 to 1,000 minutes</td><td>Built for home service booking; ask which software</td><td>Not listed</td><td>Ask</td></tr>
<tr><td>Avoca</td><td>Not published</td><td>Quote only</td><td>Ask</td><td>Ask</td><td>Ask</td></tr>
<tr><td>${JOBBER("Jobber Receptionist")}</td><td>$99/mo add-on plus a Jobber plan</td><td>No limit shown</td><td>Yes, into your Jobber calendar</td><td>Not listed</td><td>Built into Jobber. Not for Housecall Pro.</td></tr>
<tr><td>TableTurnerr (us)</td><td>{{PRICE:aiShort}}</td><td>100 minutes, the CRM, text-back and review requests</td><td>Yes, or texts you the job details</td><td>Urgent calls forwarded to you or your on-call tech. No staffed answering.</td><td>Yes, the CRM connects to both</td></tr>
</tbody>
</table>

<h2>What each would cost at 100 calls a month</h2>
<p>Monthly price is only half the story: what you pay depends on how each one counts. Here's a busy small contractor, 100 calls a month from about 100 different people, averaging 3 minutes (300 minutes). Prices as published on December 5, 2026.</p>
<table>
<thead><tr><th>Option</th><th>Plan that covers it</th><th>About</th></tr></thead>
<tbody>
<tr><td>Goodcall</td><td>Starter (100 unique callers)</td><td>$79, or $129 if you get more than 100 different callers</td></tr>
<tr><td>Rosie</td><td>Scale (1,000 minutes), the first plan that books and transfers</td><td>$149</td></tr>
<tr><td>Smith.ai AI Receptionist</td><td>Pro (75 calls) plus 25 extra calls</td><td>$150 plus overage; ask the per-call rate on Pro</td></tr>
<tr><td>Jobber Receptionist</td><td>Add-on plus a Jobber plan</td><td>$99 plus $29 to $199 for Jobber, if you're not already on it</td></tr>
<tr><td>TableTurnerr</td><td>100 minutes included, extra minutes {{PRICE:minute}}</td><td>{{PRICE:aiAt300}}, CRM included</td></tr>
<tr><td>Sameday</td><td>Launch (500 minutes)</td><td>$449</td></tr>
<tr><td>Ruby</td><td>200-minute plan plus overage, or the 500-minute plan</td><td>About $720 plus overage, up to about $1,725</td></tr>
<tr><td>Smith.ai staffed</td><td>Basic (90 calls) plus overage</td><td>$810 plus overage</td></tr>
</tbody>
</table>
<p>Swap in your own numbers. Short calls favor per-minute plans; long calls favor Goodcall's per-caller pricing; a few big-ticket calls can justify a staffed service. Run the math with your own minutes in <a href="/guides/ai-receptionist-cost">how much an AI receptionist costs</a>.</p>

<h2>Which one fits your trade</h2>
<table>
<thead><tr><th>Your business</th><th>Calls look like</th><th>Usually fits</th></tr></thead>
<tbody>
<tr><td>Plumbing, HVAC, garage doors, electrical</td><td>Urgent repairs at all hours, plus routine bookings</td><td>An AI that sorts emergencies by your rules and gets them to your on-call tech: Jobber Receptionist if you're on Jobber, Sameday or a done-for-you setup otherwise</td></tr>
<tr><td>Roofing, tree service</td><td>Storm surges: dozens of calls in a day</td><td>Anything that takes several calls at once and books inspections; avoid one-call-at-a-time human services on storm days</td></tr>
<tr><td>Remodeling, custom building, decks</td><td>Fewer, high-value calls with long sales cycles</td><td>An AI that qualifies (scope, timeline, budget) and books consultations, or a staffed service like Smith.ai if every caller is worth a person</td></tr>
<tr><td>Handyman, cleaning, pressure washing</td><td>Lots of small quote calls and reschedules</td><td>A low-cost self-serve app like Rosie or Goodcall, or text-back, if you'll keep the script updated</td></tr>
</tbody>
</table>
<p>Trade-specific test scripts: <a href="/guides/best-ai-answering-service-for-plumbers">plumbers</a>, <a href="/guides/best-ai-answering-service-for-hvac">HVAC</a>, <a href="/guides/best-ai-answering-service-for-electricians">electricians</a>, <a href="/guides/best-ai-answering-service-for-garage-door-companies">garage doors</a>, <a href="/guides/best-ai-answering-service-for-roofers">roofers</a>, <a href="/guides/best-ai-answering-service-for-pest-control">pest control</a> and <a href="/guides/best-ai-answering-service-for-remodelers">remodelers</a>.</p>

<h2>Who each one fits</h2>
<h3>Rosie</h3>
<p>Good for a solo owner or small shop that wants a low price and doesn't mind setting it up. Plan on the $149 plan if you want it to book and transfer, since the $49 plan sends a booking link instead. The page didn't show the price of extra minutes.</p>
<h3>Goodcall</h3>
<p>Interesting if your calls run long, because you pay per caller and minutes aren't counted. Repeat callers count once. It's built for people who will connect their own tools, and the pricing page doesn't mention Jobber or Housecall Pro.</p>
<h3>Smith.ai AI Receptionist</h3>
<p>Smith.ai's AI-only plans start at $50 a month for 25 calls and $150 for 75, with extra calls at $3 on the Basic plan. It's cheap to try for a low-volume business. For contractors, ask how it handles urgent calls and whether it can book into your schedule, since the pricing page didn't say.</p>
<h3>Smith.ai staffed plans</h3>
<p>For owners who want trained people available and will pay per call for it. At $300 for 30 calls and $11.50 for each extra, it suits fewer, higher-value calls such as remodels or commercial work.</p>
<h3>Ruby</h3>
<p>Live receptionists who sound like your front desk, priced by the minute: about $250 for 50 minutes up to about $1,725 for 500. Fits businesses where every caller is a big ticket and a person matters more than price.</p>
<h3>Sameday</h3>
<p>An AI built for home service companies, priced for steady volume: $449 a month for 500 minutes and $789 for 1,000. More than most one-truck shops need, and worth a look for multi-truck shops that want a home service vendor.</p>
<h3>Avoca</h3>
<p>An AI for home service companies that doesn't publish prices; you get a quote. Ask about contract length and setup fees before a demo.</p>
<h3>Jobber Receptionist</h3>
<p>The easy choice if you already run on Jobber, because it can book straight into your Jobber calendar. Owner opinions are mixed: on Jobber's community forum, ${A("https://community.getjobber.com/discussions/operations-forum/i-love-the-ai-receptionist-even-though-it-isnt-quite-what-i-really-need-yet-/7720", "one owner calls it far better than voicemail")}, while ${A("https://community.getjobber.com/discussions/operations-forum/ai-receptionist-vs-outsourced-vs-owners/7842", "another found it average")}. You need a Jobber plan; Core was $29 a month billed yearly or $49 month to month.</p>
<h3>TableTurnerr</h3>
<p>For owners who don't want to build or babysit a phone system. Ours is {{PRICE:ai}}. We write the script, set the emergency rules and connect it to your existing number. Leads also get missed-call text-back, follow-up and review requests, and the CRM connects to <a href="/integrations/jobber">Jobber</a> and <a href="/integrations/housecall-pro">Housecall Pro</a>. It costs more than a self-serve tool, and there's no staffed person behind it: urgent calls come to you. Call our demo line at {{DEMO}} to hear it.</p>

<h2>Not on the list</h2>
<p>Housecall Pro sells an AI CSR add-on but doesn't publish the price. Workiz sells Genius AI Answering separately from its plans. ServiceTitan's AI voice agent was reported by ${A("https://www.usecarly.com/blog/servicetitan-ai-voice-agent/", "a third party")} at about $2.75 a call, for ServiceTitan customers. If you use one of those, ask them before adding another tool.</p>

<h2>How to test any of them</h2>
<ol>
<li>Call it five times: a booking, a price question, an emergency, a wrong number and an upset customer.</li>
<li>Call from two phones at once. Both should be answered.</li>
<li>Check where the details land. A message you have to copy by hand will get lost.</li>
<li>Ask what an extra minute or call costs, and whether spam counts.</li>
<li>Ask whether calls are recorded and whether the greeting says so. Some states require everyone on a call to agree.</li>
<li>Read the transcripts every week for the first month.</li>
</ol>
<p>The full checklist is in <a href="/guides/how-to-test-an-ai-answering-service-free">how to test an AI answering service for free</a>. To weigh AI against people, see <a href="/guides/answering-service-cost">answering service costs</a>. More on our setup: <a href="/services/ai-answering-service">AI answering service</a>.</p>`,
    faq: [
      ["What is the best AI receptionist for contractors?", "It depends on what you need. Rosie, Goodcall and Smith.ai's AI Receptionist are cheapest if you set them up yourself. Jobber Receptionist fits Jobber users. Smith.ai's staffed plans and Ruby add people. Sameday and Avoca target bigger home service shops. Done-for-you services cost more and handle setup."],
      ["How much does an AI receptionist cost for a contractor?", "In December 2026, self-serve AI receptionists started at $49 to $79 a month, Jobber's Receptionist was a $99 add-on, home service AI tools like Sameday started at $449, and staffed services ran from $250 to over $2,000. At 100 calls a month, most self-serve tools land between about $79 and $150."],
      ["Can an AI receptionist book estimates into Jobber or ServiceTitan?", "Jobber's own Receptionist books into your Jobber calendar. ServiceTitan and Housecall Pro sell their own AI answering for their customers. Most standalone tools connect through Zapier or an API, or text you the details. Ask for a test booking that lands in your software."],
      ["Will an AI receptionist scare off customers?", "Rarely, if it answers in your name, sounds natural and gets them booked or to you fast. Voicemail loses more callers. For customers who won't talk to an AI, missed-call text-back is a gentler option."],
      ["Does Jobber have an AI receptionist?", "Yes. In December 2026 Jobber listed its Receptionist as a $99 a month add-on. It can book jobs in your Jobber calendar."],
      ["Which AI receptionist works with Housecall Pro?", "Housecall Pro sells its own AI CSR but doesn't publish the price. Rosie, Goodcall, Smith.ai and Ruby didn't list Housecall Pro on their pricing pages, so ask them directly. Our CRM connects to Housecall Pro on its plan that allows integrations."],
      ["Is Smith.ai AI or human?", "Both, sold as separate plans. Its AI Receptionist started at $50 a month for 25 calls in December 2026, and its staffed plans at $300 for 30 calls."],
    ],
  },
  {
    slug: "answering-service-cost",
    path: "/guides/answering-service-cost",
    title: "Answering Service Cost: How Much Per Minute, Call & Month",
    description: "Answering service cost in 2026: live plans run about $190 to $730 a month, or $1.40 to $5 a minute. Per-call rates, hidden fees, and what AI answering costs.",
    h1: "How much does an answering service cost? Prices per month, per minute and per call",
    lede: "An answering service costs most small businesses about $190 to $730 a month for 100 to 200 minutes of calls, or $1.40 to $5 a minute, based on PATLive, Ruby and Smith.ai's own pricing pages (checked November 30, 2026). Per-call services charge about $7 to $11.50 a call, and AI answering costs a fraction of that per minute. TableTurnerr's AI answering is {{PRICE:aiShort}}, so 200 minutes comes to {{PRICE:aiAt200}}. Below: real plans re-checked on November 30, 2026, what you'd pay at your call volume, what a storm week does to the bill, and when a person is worth it.",
    eyebrow: "Answering service costs", readMinutes: 12, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Compare a person with our AI on one call.",
    content: `
<div class="callout"><p><strong>Short version:</strong> the live answering services we checked cost about $1.40 to $5 a minute, or $7 to $11.50 a call. At 200 minutes a month (about 67 three-minute calls) that's $349 to $726. A busy storm month can double the bill because extra minutes cost more than plan minutes. Self-serve AI plans worked out to about 15 to 20 cents a minute when fully used. Ours is {{PRICE:aiAt100}} a month with 100 minutes, then {{PRICE:minute}} a minute, so 200 minutes costs {{PRICE:aiAt200}} with the CRM, missed-call text-back and review requests included, and we set it up for you. Use people for emergencies and big-ticket calls, and AI or text-back for the rest.</p></div>
<h2>Answering service cost at a glance</h2>
<table>
<tr><th>How you're billed</th><th>What it costs</th><th>Example from a pricing page</th><th>Good fit when</th></tr>
<tr><td>Per minute</td><td>About $1.38 to $5 per included minute. Extra minutes $1.49 to $2.99.</td><td>${PATLIVE()}: $349 for 200 minutes, then $1.99 a minute</td><td>Calls are short and steady</td></tr>
<tr><td>Per call</td><td>About $7 to $10 per included call. Extra calls $8.50 to $11.50.</td><td>${SMITH()}: $300 for 30 calls, then $11.50 a call</td><td>Calls run long, like estimates or insurance questions</td></tr>
<tr><td>Monthly plan (what most small businesses pay)</td><td>About $189 to $726 a month for 100 to 200 minutes</td><td>${RUBY()}: $395 for 100 minutes, $720 for 200</td><td>You know your rough monthly volume</td></tr>
<tr><td>AI answering</td><td>About $49 to $299 a month for self-serve plans, about 15 to 20 cents a minute fully used</td><td>${ROSIE()}: $49 for 250 minutes</td><td>Routine booking, after hours and overflow</td></tr>
<tr><td><strong>TableTurnerr AI answering (ours)</strong></td><td>{{PRICE:aiAt100}} a month with 100 minutes, then {{PRICE:minute}} a minute</td><td>200 minutes: {{PRICE:aiAt200}}. 300 minutes: {{PRICE:aiAt300}}. CRM, missed-call text-back and review requests included</td><td>You want it set up and run for you, not another tool to build</td></tr>
</table>
<div class="callout"><p><strong>What TableTurnerr's AI answering costs:</strong> {{PRICE:ai}}. At 200 minutes a month (about 67 three-minute calls) that's {{PRICE:aiAt200}}, against $349 on PATLive's 200-minute plan and $720 on Ruby's. At 300 minutes it's {{PRICE:aiAt300}}, against $479 on PATLive. It answers several calls at once, day and night, books or texts you the job, and forwards urgent calls to you or your on-call tech. There's no contract. Hear it first on our demo line at {{DEMO}}.</p></div>
<p>PATLive's minute rates and per-plan extra-minute rates were re-checked on December 3, 2026. Ruby and Smith.ai were checked on November 30, 2026, and Rosie on November 25, 2026. Pay-as-you-go also exists: PATLive charges $49 a month plus $2.99 a minute, which only makes sense if you need cover a few times a month.</p>
<h2>What is the average cost of an answering service?</h2>
<p>Across the three live services we checked, the average is about <strong>$306 a month at 100 minutes</strong> (about 33 three-minute calls) and about <strong>$598 a month at 200 minutes</strong> (about 67 calls). That's our math from their published plans, not a figure any provider publishes:</p>
<ul>
<li><strong>100 minutes:</strong> PATLive $189 + Ruby $395 + Smith.ai about $335 ($300 plus 3 extra calls at $11.50) = $919. $919 ÷ 3 = <strong>about $306</strong>.</li>
<li><strong>200 minutes:</strong> PATLive $349 + Ruby $720 + Smith.ai about $726 ($300 plus 37 extra calls at $11.50) = $1,795. $1,795 ÷ 3 = <strong>about $598</strong>.</li>
</ul>
<p>The spread matters more than the average. At 100 minutes the cheapest plan was half the price of the most expensive, so get two or three quotes for your own volume.</p>
<h2>Answering service pricing comparison</h2>
<p>From each company's own pricing page, on the dates shown.</p>
<table>
<tr><th>Service</th><th>Type</th><th>Plans</th><th>Extra use</th><th>Notes</th></tr>
<tr><td>${PATLIVE()} (checked December 2026)</td><td>Live, per minute</td><td>$49 pay-as-you-go, $99 (50 min), $189 (100), $349 (200), $479 (300), $759 (500), $1,499 (1,000)</td><td>$2.99 a minute pay-as-you-go, then $2.29 (50-minute plan), $2.09 (100), $1.99 (200), $1.89 (300), $1.79 (500) and $1.69 (1,000)</td><td>Plus government taxes and fees. No contract, 14-day free trial. PATLive estimates 200 minutes at about 80 calls.</td></tr>
<tr><td>${RUBY()} (checked December 2026)</td><td>Live, per minute</td><td>$250 or $255 (50 min), $395 or $405 (100), $720 or $740 (200), $1,725 or $1,770 (500)</td><td>Not listed</td><td>The pricing page showed two price sets with no label explaining the difference, so confirm the figure in your quote. No setup or onboarding fees, per the page.</td></tr>
<tr><td>${SMITH_REC()} (checked December 2026)</td><td>Per call</td><td>$300 (30 calls), $810 (90), $2,100 (300)</td><td>$11.50 a call over 30, $10.50 over 90, $8.50 over 300</td><td>Spam and unsolicited sales calls aren't charged if the forwarded line passes caller ID, per the page. One transfer destination free on Starter, 2 on Basic, 10 on Pro.</td></tr>
<tr><td>${ABBY()} (checked December 2026)</td><td>Live, per minute</td><td>$164 (50 min), $329 (100), $599 (200), $1,380 (500)</td><td>Billed at your plan's per-minute rate. No dollar figure listed.</td><td>Month to month, no setup fee. An AI minute counts as half a minute.</td></tr>
<tr><td>${ROSIE()} (Nov 25, 2026)</td><td>AI, per minute bundle</td><td>$49 (250 min), $149 (1,000), $299 (2,000)</td><td>Not shown</td><td>The $49 plan texts a booking link. Direct booking and transfers start at $149.</td></tr>
<tr><td>${GOODCALL()} (Nov 25, 2026)</td><td>AI, per caller</td><td>$79 (100 unique callers), $129 (500), $299 (2,000)</td><td>79¢, 26¢ or 15¢ per extra caller, by plan</td><td>Minutes aren't metered.</td></tr>
<tr><td>${JOBBER("Jobber Receptionist")} (Nov 25, 2026)</td><td>AI add-on</td><td>$99 a month on top of a Jobber plan</td><td>No minute limit shown</td><td>Only if you already run Jobber.</td></tr>
</table>
<p>AnswerConnect only gives prices through a quote form, so it isn't in the table. For AI options in more depth, see <a href="/guides/ai-receptionist-cost">what an AI receptionist costs</a>.</p>
<h2>How much does an answering service cost per month at your call volume?</h2>
<p>Under 35 calls a month, a live service runs about $189 to $395. Around 65 to 70 calls, about $349 to $726. Past 150 calls, plan on $750 or more. Here's the monthly cost on the cheapest plan that fits, assuming three-minute calls. Per-call services are converted at the same three minutes.</p>
<table>
<tr><th>Calls a month (minutes)</th><th>PATLive</th><th>Ruby</th><th>Smith.ai</th></tr>
<tr><td>About 33 calls (100 min)</td><td>$189</td><td>$395</td><td>About $335 ($300 + 3 extra calls)</td></tr>
<tr><td>About 67 calls (200 min)</td><td>$349</td><td>$720</td><td>About $726 ($300 + 37 extra calls)</td></tr>
<tr><td>About 167 calls (500 min)</td><td>$759</td><td>$1,725</td><td>About $1,619 ($810 + 77 extra calls)</td></tr>
</table>
<div class="cost-bars" role="img" aria-label="Monthly cost at about 200 minutes: Rosie AI $49, PATLive $349, Ruby $720, Smith.ai about $726">
<p class="cost-bars-title">Monthly cost at about 200 minutes of calls</p>
<div class="cost-bar"><span class="cost-bar-label">Rosie (AI)</span><span class="cost-bar-track"><span class="cost-bar-fill is-ai" style="width:7%"></span></span><span class="cost-bar-value">$49</span></div>
<div class="cost-bar"><span class="cost-bar-label">PATLive</span><span class="cost-bar-track"><span class="cost-bar-fill" style="width:48%"></span></span><span class="cost-bar-value">$349</span></div>
<div class="cost-bar"><span class="cost-bar-label">Ruby</span><span class="cost-bar-track"><span class="cost-bar-fill" style="width:99%"></span></span><span class="cost-bar-value">$720</span></div>
<div class="cost-bar"><span class="cost-bar-label">Smith.ai</span><span class="cost-bar-track"><span class="cost-bar-fill" style="width:100%"></span></span><span class="cost-bar-value">~$726</span></div>
<p class="cost-bars-note">Plan prices from each company's pricing page, November 2026. Rosie's $49 plan covers up to 250 minutes and texts a booking link; direct booking starts at $149.</p>
</div>
<h3>How to find your own number</h3>
<ol>
<li>Open your phone carrier's call log or app for the last 30 days.</li>
<li>Count the calls you missed, plus the calls that came in after hours and on weekends. Those are the calls a service would take.</li>
<li>Look at the length of a few typical calls. Booking calls are often short. Insurance or estimate calls run longer.</li>
<li>Multiply calls by average minutes. Then add a cushion for your busy season.</li>
</ol>
<p>Our <a href="/tools/missed-call-calculator">missed call calculator</a> shows what those unanswered calls cost you in jobs, which is the other half of the math.</p>
<h2>Answering service cost per call vs per minute</h2>
<p>Per minute is cheaper when calls are short. Per call is cheaper only when calls run long. Here's the math at three volumes, assuming three-minute calls, on the cheapest way to cover each volume with PATLive's plans (per minute) and Smith.ai's plans (per call). Ruby doesn't list extra-minute rates, so it's left out of this example.</p>
<table>
<tr><th>Calls a month (minutes)</th><th>PATLive, per minute</th><th>Smith.ai, per call</th></tr>
<tr><td>100 calls (300 min)</td><td><strong>$479</strong> (300-minute plan)</td><td><strong>$915</strong> ($810 for 90 calls + 10 × $10.50)</td></tr>
<tr><td>200 calls (600 min)</td><td><strong>$938</strong> ($759 for 500 min + 100 × $1.79)</td><td><strong>$1,965</strong> ($810 + 110 × $10.50)</td></tr>
<tr><td>400 calls (1,200 min)</td><td><strong>$1,837</strong> ($1,499 for 1,000 min + 200 × $1.69)</td><td><strong>$2,950</strong> ($2,100 for 300 calls + 100 × $8.50)</td></tr>
</table>
<p>Per call works out to about $4.60 to $4.80 a call on PATLive at three minutes, against about $7.40 to $9.80 on Smith.ai. So when does per call win? At 200 calls a month, PATLive's bill passes Smith.ai's $1,965 once calls average about 6.4 minutes (1,276 minutes). If most of your calls are quick booking calls, pay by the minute. If they're long insurance or estimate calls, price both.</p>
<p>All of these rates assume you use what you pay for. Use half your plan and the real rate per call doubles. On our AI, minutes past the 150 included are {{PRICE:minute}} each.</p>
<h2>Worked example: 100 emergency calls a month at 5 minutes each</h2>
<p>Emergency plumbing and HVAC calls run longer than a quick booking call. The answerer has to get the address, find out what's leaking or not heating, and reach your on-call tech. Here's what 100 calls a month averaging 5 minutes (500 minutes) costs on the cheapest plan that fits, using prices from each company's own pricing page, checked December 2026.</p>
<table>
<tr><th>Service</th><th>Billed by</th><th>Cheapest way to cover it</th><th>Monthly cost</th><th>Cost per call</th></tr>
<tr><td>${PATLIVE()}</td><td>Minute</td><td>500-minute plan</td><td><strong>$759</strong></td><td>$7.59</td></tr>
<tr><td>${SMITH_REC()}</td><td>Call</td><td>90-call plan ($810) + 10 extra calls × $10.50</td><td><strong>$915</strong></td><td>$9.15</td></tr>
<tr><td>${ABBY()}</td><td>Minute</td><td>500-minute Growth plan</td><td><strong>$1,380</strong></td><td>$13.80</td></tr>
<tr><td>${RUBY()}</td><td>Minute</td><td>500-minute plan</td><td><strong>$1,725 or $1,770</strong></td><td>$17.25 or $17.70</td></tr>
</table>
<p>Two things stand out. First, the per-call plan's bill doesn't move with call length: Smith.ai is $915 for 100 calls whether they last 3 minutes or 8. Second, at 100 calls PATLive stays cheaper until calls average about 5.9 minutes. Past that, the extra minutes at $1.79 push it over $915 ($759 + 87 × $1.79 = about $915).</p>
<p>Now the busy month. Say a cold snap brings 150 calls at 5 minutes (750 minutes):</p>
<ul>
<li><strong>PATLive:</strong> $759 + 250 extra minutes × $1.79 = <strong>$1,206.50</strong>.</li>
<li><strong>Smith.ai:</strong> $810 + 60 extra calls × $10.50 = <strong>$1,440</strong>.</li>
<li><strong>Abby Connect:</strong> its page says extra minutes are billed at the plan's minute rate. Our math: $1,380 ÷ 500 = $2.76 a minute, so $1,380 + 250 × $2.76 = <strong>about $2,070</strong>. Ask Abby to confirm.</li>
<li><strong>Ruby:</strong> doesn't list an extra-minute rate, so ask for it in writing.</li>
</ul>
<p>Your own call length decides which model wins, so time ten real calls before you pick. If most of your calls are emergency dispatch, also check that the service can reach your on-call tech, not just take a message.</p>
<h2>What does a storm week do to the bill?</h2>
<p>Home-service calls come in waves: the first heat wave, a hard freeze, a hail storm. Extra minutes are billed at the overage rate, which is higher than what you pay per minute inside the plan. Two examples if a 200-minute month suddenly becomes 400 minutes:</p>
<ul>
<li><strong>PATLive 200-minute plan:</strong> $349, plus 200 extra minutes at $1.99 = <strong>$747</strong>. More than double the usual bill.</li>
<li><strong>Smith.ai at about 134 calls:</strong> the 90-call plan at $810 plus 44 extra calls at $10.50 = <strong>about $1,272</strong>.</li>
</ul>
<p>Before you sign, ask every provider one question: "What would my bill be in a month with double my normal calls?" Get the answer in writing. A storm month is also when you can least afford to lose a caller, so don't pick a plan that makes you want to turn the service off.</p>
<h2>Is an answering service worth it? The one-job test</h2>
<p>Divide the monthly cost by the profit on one typical job. If one booked job a month covers the service, it's an easy yes for calls you would otherwise miss.</p>
<table>
<tr><th>Your numbers</th><th>Example</th></tr>
<tr><td>Monthly cost of the service</td><td>$349 (PATLive, 200 minutes)</td></tr>
<tr><td>Gross profit on one typical job</td><td>Say $250 on a repair</td></tr>
<tr><td>Jobs a month needed to break even</td><td>$349 ÷ $250 = 1.4 jobs</td></tr>
</table>
<p>The example job profit is made up to show the math. Use your own. The test fails when most of the calls the service takes are spam, suppliers or existing customers asking about an appointment. That's why the call log count above matters.</p>
<h2>What should happen on an emergency call?</h2>
<p>This is where a cheap plan can cost you the most. Whoever answers, a person or AI, should do these five things on every urgent call:</p>
<ol>
<li><strong>Get the basics first:</strong> name, callback number, service address and what's wrong.</li>
<li><strong>Sort it:</strong> emergency now (water pouring in, no heat in a freeze, sparking panel), today, or can be booked.</li>
<li><strong>Safety first on gas or burning smells:</strong> tell the caller to get everyone out and call the gas utility or 911 from outside, then alert you.</li>
<li><strong>Reach a real person fast:</strong> text and call you or your on-call tech with the address and problem, and keep trying the next person if nobody answers.</li>
<li><strong>Write it down where you work:</strong> the call lands in your CRM or job software, not just an email you'll read tomorrow.</li>
</ol>
<p>Ask each provider how they handle step 4 when your on-call tech doesn't pick up. Some only take a message.</p>
<h2>What pushes the bill up</h2>
<ul>
<li><strong>Rounding.</strong> Ask whether calls are billed by the second or rounded up.</li>
<li><strong>What counts.</strong> Ask about spam, wrong numbers, hang-ups, hold time and transfers, and whether the agent's note-writing time after the call counts as minutes.</li>
<li><strong>Overage.</strong> See the storm week math above.</li>
<li><strong>Taxes and fees.</strong> PATLive's page says prices exclude government taxes and fees.</li>
<li><strong>Extras.</strong> Extra numbers, texting, bilingual answering and extra integrations are often separate. Smith.ai's page includes one free transfer destination on its $300 plan and more on bigger plans.</li>
<li><strong>Scripts that go stale.</strong> If the service books the wrong job or quotes old prices, the cost is a lost customer.</li>
</ul>
<h2>Questions to ask before you sign</h2>
<ul>
<li>Is there a contract, a setup fee or a cancellation fee?</li>
<li>Can calls ring my phone first and only go to you when I don't pick up?</li>
<li>Can you book straight into my calendar or job software (Jobber, Housecall Pro, ServiceTitan), or only send me a message?</li>
<li>Do I keep my own business number?</li>
<li>Do you answer in Spanish, and does it cost more?</li>
<li>Can I hear recordings of my calls?</li>
<li>What would my bill be in a month with double my normal calls?</li>
</ul>
<h2>Person or AI?</h2>
<table>
<tr><th>Call type</th><th>Better fit</th></tr>
<tr><td>Flooding, no heat, gas smell, insurance claims</td><td>A person: you, your on-call tech or a live service</td></tr>
<tr><td>Upset or confused callers</td><td>A person</td></tr>
<tr><td>Routine booking, hours, service area</td><td>AI</td></tr>
<tr><td>Nights, weekends and overflow</td><td>AI, with a transfer for emergencies</td></tr>
<tr><td>Calls you miss on the job</td><td><a href="/guides/missed-call-text-back-cost">Text-back</a> or AI</td></tr>
</table>
<p>Many shops mix them: AI answers first and passes real emergencies to a person. See <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI vs answering service</a>, <a href="/guides/ai-receptionist-cost">what an AI receptionist costs</a> and <a href="/guides/best-ai-receptionist-for-contractors">six AI options compared</a>.</p>
<h2>Answering service cost by trade</h2>
<p>Call patterns differ by trade: a plumber gets burst-pipe calls at 2 a.m., a cleaning company mostly gets quote requests in business hours. For what the service itself has to handle in each trade, start with <a href="/guides/answering-service-for-contractors">answering services for contractors</a>. Trade-specific cost guides:</p>
<ul>
<li><a href="/guides/hvac-answering-service-cost">HVAC answering service cost</a></li>
<li><a href="/guides/plumbing-answering-service-cost">Plumbing answering service cost</a></li>
<li><a href="/guides/roofing-answering-service-cost">Roofing answering service cost</a></li>
<li><a href="/guides/electrician-answering-service-cost">Electrician answering service cost</a></li>
<li><a href="/guides/handyman-answering-service-cost">Handyman answering service cost</a></li>
<li><a href="/guides/landscaping-answering-service-cost">Landscaping answering service cost</a></li>
<li><a href="/guides/garage-door-answering-service-cost">Garage door answering service cost</a></li>
<li><a href="/guides/pest-control-answering-service-cost">Pest control answering service cost</a></li>
<li><a href="/guides/cleaning-business-answering-service-cost">Cleaning business answering service cost</a></li>
</ul>
<h2>Our option</h2>
<p>We don't run a staffed answering service. Our <a href="/services/ai-answering-service">AI answering service</a> is {{PRICE:ai}}. It answers in your business name, handles several calls at once, takes the job details and sends urgent calls straight to you or your on-call tech. Call our demo line at {{DEMO}} and judge it against a person yourself. Plans are on the <a href="/pricing">pricing page</a>, month to month. Not sure the phone is your real problem? Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      ["How much does an answering service cost per month?", "Live plans we checked in November 2026 started at $99 for 50 minutes and ran to $1,725 for 500 minutes, or $300 for 30 calls. Pay-as-you-go started at $49 a month plus $2.99 a minute. Most small contractors using 100 to 200 minutes would pay about $190 to $730."],
      ["How much does an answering service cost per minute?", "About $1.40 to $5 a minute on the live plans we checked, depending on the provider and plan size. Per-call services worked out to $7 to $11.50 a call."],
      ["How much does an answering service cost for a small contractor?", "At about 67 three-minute calls a month, the live services we checked cost $349 to $726. Self-serve AI answering for the same volume was $49 to $149, more if someone sets it up and manages it for you."],
      ["Answering service cost per call vs per minute: which is cheaper?", "Per minute, unless your calls run long. At 200 three-minute calls a month, PATLive's per-minute plans came to $938 against $1,965 on Smith.ai's per-call plans. Per call only won once calls averaged about 6.4 minutes. Ask how spam and wrong numbers are billed: Smith.ai's page says it doesn't charge for spam calls that pass caller ID."],
      ["How much do answering services charge per call?", "Smith.ai, which bills per call, charged $300 for 30 calls ($10 each) up to $2,100 for 300 calls ($7 each), with $8.50 to $11.50 for extra calls, in November 2026. Per-minute services work out to about $4.60 to $4.80 a call at three minutes on PATLive."],
      ["Is an AI answering service cheaper than a live one?", "Yes, usually by many times. Self-serve AI plans were around 15 to 20 cents a minute when fully used. A person is still better for emergencies and upset callers."],
      ["Is an answering service worth it for a contractor?", "Divide the monthly cost by the profit on one typical job. If one or two booked jobs a month cover it, and you really are missing calls, it usually pays. Check your call log first so you know how many calls you miss."],
      ["Do answering services charge for spam calls?", "Policies differ. Smith.ai's pricing page, checked December 2026, says it doesn't charge for spam or unsolicited sales calls if the forwarded line passes caller ID. Other pages we read didn't say. Ask before you sign, along with how they round call time and whether note-writing time after a call counts."],
      ["What is the average cost of an answering service?", "Across PATLive, Ruby and Smith.ai in November 2026, the average was about $306 a month for 100 minutes of calls and about $598 a month for 200 minutes. That's our math from their published plans."],
      ["How much does it cost to hire an answering service?", "The monthly plan plus taxes and any extras. Small businesses using 100 to 200 minutes paid about $189 to $726 a month on the plans we checked. Ruby's page says it has no setup fees and PATLive's says there's no contract, but ask every provider about setup, cancellation and contract terms in writing."],
      ["How much does an answering service cost for 100 calls a month?", "It depends on call length. At 100 five-minute calls (500 minutes), the cheapest fitting plans we checked in December 2026 were $759 on PATLive, $915 on Smith.ai (per call), $1,380 on Abby Connect and $1,725 or $1,770 on Ruby. At three-minute calls, PATLive drops to $479 while Smith.ai stays at $915."],
      ["Is a per-call answering service better for emergency plumbing or HVAC calls?", "Only if your calls run long. At 100 calls a month, Smith.ai's $915 beat PATLive's per-minute plans once calls averaged about 5.9 minutes. Time ten real calls first. Spam rules and whether the service can reach your on-call tech matter as much as the rate."],
    ],
  },
  {
    slug: "google-business-profile-management-cost",
    path: "/guides/google-business-profile-management-cost",
    title: "Google Business Profile Management Cost (2026)",
    description: "What Google Business Profile management costs a contractor, what you should get each month, red flags to avoid, and when doing it yourself makes sense.",
    h1: "What does Google Business Profile management cost?",
    lede: "The profile itself is free. Keeping it complete, active and accurate is the part people pay for. Here's what that typically costs, what the money should buy, and how to tell real work from a monthly report.",
    eyebrow: "Google Maps costs", readMinutes: 5, article: { date: DATE },
    ctaTitle: "See what your profile is missing.",
    content: `
<div class="callout"><p><strong>Short version:</strong> most providers charge about $125 to $500 a month per profile, and some add a $300 to $500 setup fee. Software that automates posts costs less. Doing it yourself is free but takes a few hours a month. Whatever you pay, you should get regular photos and posts, review replies, accurate services and categories, and a report on calls, not just views.</p></div>
<h2>What it costs</h2>
<table>
<tr><th>Option</th><th>Typical price</th><th>What you get</th></tr>
<tr><td>Do it yourself</td><td>Free</td><td>Your time. ${MERCHYNT()} estimates 5 to 10 hours a month per profile.</td></tr>
<tr><td>Automation software</td><td>About $99/mo (Merchynt's Paige)</td><td>Scheduled posts and suggestions. You still handle photos, replies and problems.</td></tr>
<tr><td>Freelancer or agency</td><td>About $125 to $400/mo, often with a $300 to $500 setup fee</td><td>Varies widely. Get the list of monthly tasks in writing.</td></tr>
<tr><td>Specialist agency</td><td>${WHITESPARK()}: $499/mo, no setup fee, no contract</td><td>Optimization, weekly posts, review strategy, competitor checks, spam fighting, monthly reports</td></tr>
<tr><td>Full local SEO retainer</td><td>About $1,000 to $3,500/mo for SEO at home-service agencies, per ${HOOK()}</td><td>Profile work plus website pages, content and links</td></tr>
</table>
<p>Whitespark's price was read on its own page on November 25, 2026. Merchynt's ranges come from its guide, which is dated 2024 but describes 2026 rates. Hook Agency's are from its 2026 cost article.</p>
<h2>What you should get each month</h2>
<ul>
<li><strong>Categories checked.</strong> The right primary category for your trade, and secondary ones that fit.</li>
<li><strong>Every service listed</strong> with a plain description.</li>
<li><strong>Real job photos</strong> added regularly.</li>
<li><strong>Posts</strong> about recent jobs, seasonal work and offers, weekly or close to it.</li>
<li><strong>Every review answered</strong> within a day or two, including bad ones.</li>
<li><strong>Hours, service area and Q&amp;A kept accurate,</strong> including holidays.</li>
<li><strong>Edits watched.</strong> Google and the public can suggest changes to your profile. Someone should catch wrong ones.</li>
<li><strong>A report that shows calls, website clicks and direction requests,</strong> plus where you rank across your service area.</li>
</ul>
<h2>Red flags</h2>
<ul>
<li>Stuffing keywords or town names into your business name. It breaks Google's rules and can get the profile <a href="/guides/google-business-profile-suspended">suspended</a>.</li>
<li>Fake addresses or virtual offices to rank in other towns.</li>
<li>Buying reviews, or asking only happy customers.</li>
<li>The agency owns your profile. You should be the owner, with them added as a manager.</li>
<li>Long contracts with no list of monthly work.</li>
<li>Reports that only show views and "impressions", never calls.</li>
</ul>
<h2>Is it worth paying for?</h2>
<p>Your profile is often the first thing a homeowner sees, so a neglected one costs calls. If you have a few hours a month and the discipline to post and reply, do it yourself with our <a href="/guides/how-to-rank-higher-on-google-maps">Google Maps ranking guide</a>. If it keeps slipping down the list, pay someone, but only for a clear list of work.</p>
<p>If you're also comparing bigger SEO packages, read <a href="/blog/contractor-seo-cost">what contractor SEO costs</a>. Service-area businesses should also read <a href="/guides/google-business-profile-service-area">how to set your service area</a>.</p>
<h2>What ours costs</h2>
<p>Our <a href="/services/google-business-profile">Google Business Profile management</a> is {{PRICE:gbp}}. It covers weekly posts, photos, services, Q&amp;A and review replies. You stay the owner of your profile. See every plan on the <a href="/pricing">pricing page</a>.</p>`,
    faq: [
      ["How much does Google Business Profile management cost?", "Most providers charge about $125 to $500 a month per profile, sometimes with a $300 to $500 setup fee. Automation software is cheaper, and doing it yourself is free."],
      ["Is Google Business Profile free?", "Yes. Google doesn't charge for the profile. You pay only if you hire someone to manage it or buy software to help."],
      ["Can I manage my Google Business Profile myself?", "Yes. Plan on a few hours a month for photos, posts, review replies and checking your details. Consistency matters more than any trick."],
      ["What should a Google Business Profile manager do each month?", "Add photos and posts, answer every review, keep services, hours and service area accurate, catch unwanted edits, and report calls and rankings."],
      ["Is Google Business Profile management worth it?", "If your profile is neglected and you don't have the time, usually yes. Pay for a written list of monthly work, not for reports alone."],
    ],
  },
  {
    slug: "contractor-website-cost",
    path: "/guides/contractor-website-cost",
    title: "How Much Does a Contractor Website Cost? 2026 Prices",
    description: "Contractor website cost in 2026: DIY builder, freelancer, agency and monthly website plans compared, with build price, monthly cost and first-year totals.",
    h1: "How much does a contractor website cost? Build, monthly and first-year prices",
    lede: "A contractor website costs about $240 to $445 in the first year if you build it yourself on a builder, about $2,200 to $6,700 with a freelancer, about $3,900 to $8,700 with an agency, or about $1,390 on a $99-a-month website plan with a setup fee. The right pick depends on how many services and towns you cover, who writes the pages and who keeps them updated.",
    eyebrow: "Website costs", readMinutes: 8, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want a site that makes the phone ring?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a DIY builder costs about $12 to $29 a month plus your time. A freelancer or agency build for a plumbing or HVAC company typically runs about $1,800 to $6,500 up front, plus $30 to $180 a month for hosting and tools. Monthly website plans swap the big up-front bill for a fixed monthly fee. Whatever you choose, get a page for each service and main town you want calls from, and get the ownership terms in writing.</p></div>
<h2>How much does a contractor website cost? The quick answer</h2>
<table>
<tr><th>Route</th><th>Build cost</th><th>Monthly cost</th><th>First-year total</th></tr>
<tr><td>DIY builder</td><td>$0 (your evenings)</td><td>About $19 to $36: a $12 to $29 builder plan plus one $7 email seat</td><td>About $240 to $445, with a .com</td></tr>
<tr><td>Freelancer build</td><td>Most plumber sites about $1,800 to $4,500</td><td>About $30 to $180 for hosting and tools</td><td>About $2,160 to $6,660</td></tr>
<tr><td>Agency build</td><td>Most HVAC sites about $3,500 to $6,500</td><td>About $30 to $180 for hosting and tools, or a care plan (WebFX lists $350 a month for WordPress care)</td><td>About $3,860 to $8,660 before any care plan</td></tr>
<tr><td>Monthly website plan</td><td>$199 setup at NiceJob</td><td>$99 at NiceJob, hosting and edits included</td><td>$1,387</td></tr>
</table>
<p>Sources: builder plans from ${W_SQSP()} ($12 a month paid yearly, its cheapest plan) and ${W_WIX()} (Core at $29 a month paid yearly), email from ${W_GWS()} ($7 per user a month on an annual plan), and the .com wholesale price of $10.97 a year from ${W_DNW()}. Build prices from ${PCE_PLUMBER()} ($800 to $8,000+ overall, most $1,800 to $4,500) and ${PCE_HVAC()} ($1,800 to $14,000 overall, most $3,500 to $6,500), which also gives the hosting-and-tools range. ${HOOK()} puts a basic agency template site at $3,000 to $5,000. Care plan from ${W_WEBFX()}. ${NICEJOB()} Sites price read on its own page. Builder and email prices were checked November 27, 2026, the rest November 25, 2026.</p>
<div class="callout"><p><strong>First-year total = build or setup fee + (monthly cost x 12) + domain</strong></p>
<ul>
<li><strong>DIY, low end:</strong> $0 + ($12 + $7) x 12 = $228, + $11 domain = <strong>about $240</strong>.</li>
<li><strong>Freelancer, high end:</strong> $4,500 + $180 x 12 = $4,500 + $2,160 = <strong>$6,660</strong>.</li>
<li><strong>Monthly plan:</strong> $199 + $99 x 12 = $199 + $1,188 = <strong>$1,387</strong>.</li>
</ul>
<p>Over three years the order changes: the monthly plan reaches about $3,760 ($199 + $99 x 36), more than a low-end freelancer build with hosting ($1,800 + $30 x 36 = $2,880). What you're paying for each month is someone else doing the updates.</p></div>
<h2>Contractor website pricing packages: what to compare</h2>
<p>Website companies sell contractors packages, not page counts, so two quotes at the same price can buy very different sites. Line them up on these points:</p>
<table>
<tr><th>In the package?</th><th>What to ask</th></tr>
<tr><td>Pages</td><td>Is there a page for each service and each main town, or five pages total?</td></tr>
<tr><td>Writing</td><td>Do they write the service pages, or do you?</td></tr>
<tr><td>Hosting, security and edits</td><td>Included each month? How many edits, and how fast?</td></tr>
<tr><td>Lead handling</td><td>Does the quote form go into a CRM that texts the lead back, or just to your inbox?</td></tr>
<tr><td>Local SEO basics</td><td>Page titles, service-area pages and a link from your Google Business Profile</td></tr>
<tr><td>Ownership</td><td>Who owns the domain, the content and the design if you cancel?</td></tr>
</table>
<h2>Monthly website plans for contractors</h2>
<p>A monthly website plan bundles the build, hosting and edits into one fee, so there's no $4,000 bill up front. NiceJob Sites was $99 a month plus $199 setup when we checked. The trade-off is that you keep paying for as long as you use it, so the plan has to keep earning its fee: new pages, quick edits, and leads that get followed up. For every line item of a site's monthly bill, see <a href="/guides/website-cost-per-month">what a website costs per month</a>.</p>
<p>Before you sign any monthly plan, ask the provider, us included, who owns the domain and the site if you cancel, and get the answer in writing. Also ask whether there's a contract term, a setup fee and a cancellation fee.</p>
<h2>Website for contractors: build it yourself or hire someone?</h2>
<p>Build it yourself if you're new, mostly booked through referrals, and willing to spend a few evenings writing real service pages. A builder will look fine. What it won't do is write your pages, add town pages each month or follow up on form leads. Hire someone when you want new customers from Google, cover several services or towns, or when your current site hasn't been touched in a year. If you hire, pick the route by who will keep the site current after launch, not by the build price alone: a cheap build nobody updates usually costs more in missed calls than it saved.</p>
<h2>What drives the price</h2>
<ul>
<li><strong>Number of pages.</strong> A page per service, and pages for the towns you serve, add up fast.</li>
<li><strong>Who writes it.</strong> Good copy about your work takes interviews and time. Templates are cheaper and sound like everyone else.</li>
<li><strong>Photos.</strong> Real job photos beat stock, but someone has to collect and prepare them.</li>
<li><strong>Custom design</strong> versus a template.</li>
<li><strong>Forms, booking and tracking</strong> that connect to your CRM or job software.</li>
<li><strong>Moving an old site.</strong> Redirecting old pages so you keep your rankings is extra work, and skipping it is expensive.</li>
</ul>
<h2>What a contractor website needs: the checklist</h2>
<p>Whatever you pay, a website for contractors has one job: turning a homeowner on a phone into a call or a quote request. Check any quote, or your current site, against this list:</p>
<table>
<tr><th>Must have</th><th>Why it matters</th><th>How to check</th></tr>
<tr><td>Click-to-call button</td><td>Most homeowners find you on a phone and want to call, not read</td><td>Open the site on your phone. The number should be tappable at the top of every page.</td></tr>
<tr><td>A page for each service</td><td>Someone searching "water heater replacement" should land on that page, not your homepage</td><td>Count your services, then count the pages</td></tr>
<tr><td>Service-area pages</td><td>Pages for your main towns help you show up when people search a town name</td><td>Your service area is stated plainly, with a page for each main town</td></tr>
<tr><td>Quote form into a CRM</td><td>A form that only emails you gets answered tomorrow. One that lands in a CRM can text the lead back in minutes.</td><td>Fill in your own form and time the reply</td></tr>
<tr><td>Real reviews</td><td>Homeowners check reviews before they call</td><td>Your Google reviews are shown or linked, not made-up quotes</td></tr>
<tr><td>Job photos</td><td>Your trucks, crew and finished work beat stock photos</td><td>Every service page has at least one real photo</td></tr>
<tr><td>Fast on mobile</td><td>A slow page on a weak signal loses the caller to the next result</td><td>Run your homepage through ${W_PSI()}</td></tr>
</table>
<p>Also make sure your business name, phone and service area match your Google Business Profile exactly.</p>
<h2>What to avoid</h2>
<ul>
<li><strong>Unclear ownership.</strong> Ask any provider, us included, who owns the domain and the site if you cancel, and get it in writing before you sign.</li>
<li><strong>"SEO included"</strong> with no list of what that means.</li>
<li><strong>A redesign without redirects.</strong> It can wipe out years of rankings.</li>
<li><strong>Stock photos</strong> of smiling workers who aren't yours.</li>
<li><strong>Long contracts</strong> for a template site.</li>
</ul>
<h2>Do you need one if you have a Google Business Profile?</h2>
<p>It helps. Your profile gets most map calls, but many homeowners check the website before calling. AI search also leans on business websites: a ${A("https://www.brightlocal.com/research/local-ai-visibility-study/", "2026 BrightLocal study")} found business websites were 42% of the sources cited in local AI answers it tracked. Read more in <a href="/guides/how-to-get-recommended-by-chatgpt">how to get recommended by ChatGPT</a>.</p>
<h2>Is a contractor website worth the money?</h2>
<p>Check it with your own numbers: <strong>jobs a year to pay for the site = first-year cost ÷ profit on one typical job</strong>. Say a freelancer site costs $3,000 in year one and you clear $500 on a typical job. $3,000 ÷ $500 = 6 jobs. If the site brings in more than 6 jobs a year that wouldn't have found you anyway, it paid for itself. The $500 is an example, so use your own job profit.</p>
<h2>Contractor website cost by trade</h2>
<p>Trades need different pages and features, from storm-damage pages for roofers to emergency call buttons for plumbers, so we priced them separately:</p>
<ul>
<li><a href="/guides/roofing-website-cost">Roofing website cost</a></li>
<li><a href="/guides/plumber-website-cost">Plumber website cost</a></li>
<li><a href="/guides/hvac-website-cost">HVAC website cost</a></li>
<li><a href="/guides/electrician-website-cost">Electrician website cost</a></li>
<li><a href="/guides/landscaping-website-cost">Landscaping website cost</a></li>
<li><a href="/guides/handyman-website-cost">Handyman website cost</a></li>
<li><a href="/guides/website-cost-per-month">Website cost per month</a>, every line of the running bill</li>
</ul>
<h2>Where we fit</h2>
<p>Our <a href="/services/contractor-websites">contractor websites</a> are {{PRICE:website}}, built around the checklist above. Pair the site with <a href="/services/google-business-profile">Google Business Profile management</a> so the two match. All plans are on the <a href="/pricing">pricing page</a>, month to month. Ask us the same ownership questions you'd ask anyone else.</p>`,
    faq: [
      ["How much does a contractor website cost?", "About $240 to $445 in the first year on a DIY builder, about $2,200 to $6,700 with a freelancer, about $3,900 to $8,700 with an agency, or about $1,390 on a $99-a-month plan with a $199 setup fee. Build figures are from one estimator's 2026 plumber and HVAC guides."],
      ["How much does a contractor website cost per month?", "About $19 to $36 a month for a DIY builder plan and one email seat, about $30 to $180 a month for hosting and tools on a freelancer or agency build, or about $99 a month on a monthly website plan with hosting and edits included."],
      ["What are monthly website plans for contractors?", "A monthly plan bundles the build, hosting and edits into one fee instead of a big up-front bill. NiceJob Sites was $99 a month plus $199 setup when we checked. Ask who owns the domain and site if you cancel, and get it in writing."],
      ["What should contractor website pricing packages include?", "A page for each service and main town, page writing, hosting and edits, a quote form that goes into a CRM, basic local SEO, and written terms on who owns the domain and site if you cancel."],
      ["Is it better to pay monthly or one-time for a website?", "One-time costs less over many years if you can update it yourself. Monthly suits owners who want edits and hosting handled. Either way, ask who owns the domain and site if you cancel."],
      ["How much does website hosting cost for a contractor?", "Hosting and tools usually add about $30 to $180 a month, depending on what's included. Some monthly plans bundle hosting and edits."],
      ["Can I build my own contractor website?", "Yes, with a builder for about $12 to $29 a month. Plan on several evenings, and write a page for each service you want calls for."],
      ["Do I need a website if I have a Google Business Profile?", "It helps. Many homeowners check your site before calling, and AI search tools often cite business websites."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guides7);
