// Trade review-management guides (added 2026-11-30 from Google Search Console queries). Model page:
// /guides/electrician-review-management, which earned 67 impressions for "electrician review management" plus variants.
// Each guide below is written for one trade (its jobs, when to ask, what homeowners worry about, seasons, the software
// that trade usually runs), compares DIY vs review software vs done-for-you, gives a weekly routine and covers replies.
//
// Queries targeted (impressions in Search Console, as of 2026-11-30):
// 1. hvac-review-management: hvac review management 19, hvac review automation 16, hvac review software 12,
//    hvac review management platform 6, hvac customer review management tools/software 6+4, local hvac review
//    management system 5, hvac google review system 5, hvac online review management tool 5, automate reviews for hvac
//    companies 3, google review service for hvac 6, best hvac review management software 4; plus "hvac software
//    reviews" 27 / "hvac service software reviews" 17 (people looking for reviews OF HVAC software: short clarifying
//    section that sends them to /guides/servicetitan-vs-housecall-pro-vs-jobber).
//    Intent: an HVAC owner wants a system or tool that gets Google reviews automatically and wants to know which.
// 2. plumbing-review-management: plumber review management 15, plumber review management platform 9, best plumbing
//    review management software 8, plumbing review software 7, plumbing review management platform 7, plumbing review
//    management 7, review management service for plumbing 6, local plumbing business review platform 6, plumbing google
//    review system 4, plumbing customer review management tools 4, best review software for plumbers 2, plumbing
//    reputation management tools 2. Intent: a plumber comparing platforms/services for getting and handling reviews.
// 3. roofing-review-management: roofing review management 6, review management for roofing companies 4, review
//    management for roofers 4, roofing services google review management tool 3, online reputation management for
//    roofers 2. Intent: a roofer with few, big jobs and long (often insurance) job cycles wants more reviews per roof.
// 4. tree-service-review-management: review management service for tree service 5, review management for tree service 4,
//    google review service for tree service 4, local tree service business review platform 4, tree service company
//    reputation management (solutions) 4+3, online reviews management for tree service 3, tree service online
//    reputation management service 2. Intent: a tree company owner looking for a service or system for reviews.
// 5. pest-control-review-management: google review monitoring for pest control 4, google review service for pest
//    control 4, review management for pest control company 2, local pest control business review service 2.
//    Intent: a pest control owner with recurring customers wants a service that asks, monitors and replies.
// 6. garage-door-reputation-management: garage door services online reputation management 4, reputation management
//    for garage doors services 2. Intent: a garage door owner in a category full of fake listings wants to protect
//    and build a trusted Google presence.
//
// Sources read 2026-11-30: Google help pages on replying to reviews (business/answer/3474050), reporting reviews
// (business/answer/4596773), notifications (business/answer/7198436), reporting places on Maps (maps/answer/3094088),
// Advanced Verification (adspolicy/answer/7167922), Local Services screening (localservices/answer/12174778), Google's
// April 2025 Maps trust post, CBS News (March 19, 2025) on Google's fake-listing lawsuit, and The Star's June 2019
// summary of the Wall Street Journal's fake-listings investigation. Vendor features/prices (Jobber, Housecall Pro,
// ServiceTitan, NiceJob, GatherUp, Birdeye, Podium, pulseM) come from guides11.mjs, read on vendor sites 2026-11-27,
// and are dated as such in the copy. TableTurnerr prices only via {{PRICE:<key>}} tokens.
// 2026-12-05 upgrade of plumbing-review-management (avg position 23.4 from Search Console): replies to water-damage and
// insurance reviews, a reviews-per-100-jobs worked example with stated assumptions, BrightLocal 2026 benchmarks, Google's
// staff quota and staff-name rules (policy 7400114, re-read 2026-12-05), tech bonus guidance, 3 FAQs. Same day for
// garage-door-reputation-management (avg position 11.7): replies to "upsell" spring and opener complaints and to reviews
// meant for a similar-named company. Sources: BrightLocal Local Consumer Review Survey 2026 (published Feb 11, 2026).
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google sources (read 2026-11-30)
const POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const RANK = (t = "Google's own help page on local ranking") => A("https://support.google.com/business/answer/7091", t);
const REPLY = (t = "Google's help page on replying to reviews") => A("https://support.google.com/business/answer/3474050", t);
const REPORT = (t = "report it to Google") => A("https://support.google.com/business/answer/4596773", t);
const NOTIFY = (t = "Google's notification settings") => A("https://support.google.com/business/answer/7198436", t);
const MAPS_REPORT = (t = "report the listing on Google Maps") => A("https://support.google.com/maps/answer/3094088", t);
const ADV_VERIFY = (t = "Advanced Verification") => A("https://support.google.com/adspolicy/answer/7167922", t);
const LSA_SCREEN = (t = "Local Services screening rules") => A("https://support.google.com/localservices/answer/12174778", t);
const G_TRUST = (t = "Google reported") => A("https://blog.google/products/maps/google-business-profiles-ai-fake-reviews/", t);
const CBS = (t = "CBS News") => A("https://www.cbsnews.com/news/google-maps-fake-listings-lawsuit-scams/", t);
const BL_SURVEY = (t = "BrightLocal's 2026 consumer review survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const WSJ = (t = "a 2019 Wall Street Journal investigation") => A("https://www.thestar.com.my/tech/tech-news/2019/06/21/google-maps-allegedly-hosts-11-million-fake-businesses-on-its-platform-report", t);

// Vendor pages (features/prices read 2026-11-27, see guides11.mjs)
const JOBBER_REVIEWS = (t = "Jobber's Reviews page") => A("https://www.getjobber.com/features/reviews/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const ST_REP = (t = "ServiceTitan's Reputation page") => A("https://www.servicetitan.com/features/pro/marketing/reputation", t);
const NICEJOB = (t = "NiceJob") => A("https://get.nicejob.com/pricing", t);
const GATHERUP = (t = "GatherUp") => A("https://gatherup.com/pricing/", t);
const BIRDEYE = (t = "Birdeye") => A("https://www.birdeye.com/pricing/", t);
const PODIUM = (t = "Podium") => A("https://www.podium.com/pricing", t);
const PULSEM = (t = "pulseM") => A("https://pulsem.me/", t);

// Shared closing pieces (facts from OWNER-FACTS.md only)
const OURS = `Our done-for-you review management sends a Google review request after every job by text and email, writes a reply to every new Google review, texts back missed calls, sends a plain-English monthly report and comes with free custom NFC review cards. It costs {{PRICE:reviews}}. Every request goes to your Google review page, to every customer the same way. No gating, no fake reviews, no incentives.`;
const CONNECT = `We connect to ${A("/integrations/jobber", "Jobber")} as an official integration, to ${A("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to ${A("/integrations/servicetitan", "ServiceTitan")}, ${A("/integrations/workiz", "Workiz")} and others through Zapier or Make. No job software? We import your customer list.`;

export const guidesGsc1 = [
  // ---------------------------------------------------------------- 1. HVAC
  {
    slug: "hvac-review-management",
    path: "/guides/hvac-review-management",
    title: "HVAC Review Management: Software, Automation and Replies",
    description: "How HVAC companies get Google reviews on autopilot: when to ask per job, review automation in ServiceTitan or Housecall Pro, replies and a weekly routine.",
    h1: "HVAC review management: how to automate Google reviews",
    lede: "HVAC review management is a system that asks every customer for a Google review when the job closes, replies to every review, and watches for new ones. The simplest version runs from the software you already dispatch with: the request goes out automatically when the tech marks the job complete. Here's how to set it up, when to ask for each kind of HVAC job, and whether you need review software or a done-for-you service.",
    eyebrow: "HVAC reviews", readMinutes: 12, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your HVAC reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> trigger a text with your direct Google review link when each job is marked complete, thank the customer by the tech's name, send one reminder, ask your past customers once, and reply to every review within a few days. Ask maintenance-plan members once a year, not every tune-up. Do it the same way for every customer: no gating, no rewards.</p></div>

<p>An HVAC review management system has three jobs: <strong>ask</strong> (every customer, right after the work), <strong>reply</strong> (to every review, good or bad) and <strong>watch</strong> (know the day a new review lands). Most HVAC companies only fail at the first one, and they fail at it in July, when they're busiest and need reviews most.</p>

<h2>Why does an HVAC company need a review system?</h2>
<p>A homeowner with no AC on a 100-degree day calls whoever looks safest on Google Maps. They worry about three things: being told they need a whole new system when a part would do, a price that grows once the tech is in the house, and nobody showing up. Reviews are how they check you. A review that says "Carlos found a bad capacitor, fixed it in 40 minutes and didn't try to sell us a new unit" answers all three.</p>
<p>Reviews also affect where you show on the map. ${RANK()} says review count and score are part of how Google ranks local businesses, along with relevance and distance. More on that in ${A("/guides/how-many-google-reviews-to-rank", "how many Google reviews you need to rank")}.</p>

<h2>When to ask, by type of HVAC job</h2>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What the customer is relieved about</th></tr></thead>
<tbody>
<tr><td>No-cool or no-heat repair</td><td>Same day, as soon as the job is closed</td><td>The house is comfortable again</td></tr>
<tr><td>System replacement (AC, furnace, heat pump)</td><td>The day after install, once they've had a night on the new system</td><td>It runs quietly and the crew cleaned up</td></tr>
<tr><td>Ductless mini-split install</td><td>After the walkthrough of the remote and settings</td><td>The room that was always hot is fixed</td></tr>
<tr><td>Tune-up on a maintenance plan</td><td>Once a year per member, after a visit where the tech found or fixed something</td><td>No surprise breakdown</td></tr>
<tr><td>Duct cleaning or indoor air quality</td><td>Same day</td><td>A clean, tidy job</td></tr>
<tr><td>Commercial rooftop unit</td><td>After sign-off, to the person you dealt with</td><td>Work done around business hours</td></tr>
</tbody>
</table>
<p>Text beats email for most homeowners. Use your direct "write a review" link (in your Google Business Profile choose <em>Ask for reviews</em>, or use our ${A("/tools/google-review-link-generator", "Google review link generator")}). Keep it short and personal:</p>
<div class="callout"><p>"Hi Linda, thanks for having Carlos out today. Glad the AC is cooling again. If you have a minute, a Google review helps other homeowners find an HVAC company they can trust: [link]. – Mike, Desert Air"</p></div>
<p>More wording in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>Two-visit repairs: wait for the second visit</h2>
<p>A lot of HVAC repairs take two trips: the tech diagnoses a bad compressor, blower motor or control board, orders the part, and comes back days later. If your software sends the review request when the first visit closes, it lands while the customer is still sweating and waiting for a part. That's the review that says "still no AC after three days".</p>
<ul>
<li><strong>Don't close the first visit as "complete".</strong> Use a status like "part on order" so no request fires.</li>
<li><strong>Send the request after the return visit,</strong> when the system is running again.</li>
<li><strong>Tell the customer about the wait up front</strong>, with a date if the supplier gives one. A review that mentions the wait kindly ("they kept us updated on the part") helps you more than one that doesn't mention it.</li>
</ul>

<h2>Replacement jobs: name the installer, not just the salesperson</h2>
<p>On system replacements, the customer usually meets two sets of people: the comfort advisor who sold the job and the crew who installed it. Your request should come after the install and name the install lead, because the install is what they just lived through. If your comfort advisor earns reviews too, that's fine, but don't send a request after a sales visit where nothing was bought. There's no job to review yet.</p>
<p>Replacement customers write the most useful reviews you'll get, because they just spent thousands and want to tell other people it went well. Reviews that mention "no pressure", "explained the options" and "cleaned up after the install" do more selling than any ad. Our guide to ${A("/guides/how-to-get-more-hvac-customers", "getting more HVAC customers")} covers what happens before the sale.</p>

<h2>HVAC review automation: using the software you already have</h2>
<p>To automate reviews for an HVAC company, tie the request to the moment a job is marked complete or the invoice is paid. Most HVAC shops already run ServiceTitan, Housecall Pro, FieldEdge or Jobber, and the big three have review tools of their own (as listed on their sites on November 27, 2026):</p>
<ul>
<li><strong>ServiceTitan:</strong> ${ST_REP()} sends requests after a completed job and ties each review to the customer, job and tech. It's part of Marketing Pro, which is quote-based. See ${A("/guides/servicetitan-review-requests", "ServiceTitan review requests")}.</li>
<li><strong>Housecall Pro:</strong> ${HCP()} lists review management on all plans. See ${A("/guides/housecall-pro-google-reviews", "Google reviews with Housecall Pro")}.</li>
<li><strong>Jobber:</strong> ${JOBBER_REVIEWS()} describes requests after a visit, job or paid invoice. Reviews is an add-on. See ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}.</li>
</ul>
<p>Whatever you use, check three settings: the request goes by text, it links straight to Google, and it goes out the same day, not in a weekly batch.</p>

<h2>Peak season is when HVAC review systems break</h2>
<p>The first heat wave and the first cold snap bring the most jobs and the most happy customers. They're also the weeks when the office is buried, techs skip the "mark complete" step in the app and nobody sends anything. That's why automation matters more in HVAC than in most trades: it keeps asking while you're running 14-hour days.</p>
<ul>
<li><strong>Make "close the job in the app" part of leaving the house.</strong> No closed job, no review request.</li>
<li><strong>Use the shoulder seasons.</strong> Spring AC tune-ups and fall furnace checks are calm visits with time to talk. If you run ${A("/services/maintenance-plans", "maintenance plans")}, those visits are steady review chances all year, but cap it at one ask per member per year.</li>
<li><strong>Ask past customers when it's slow.</strong> One polite text to everyone from the last year or two. Our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season guide")} has more ideas for quiet months.</li>
</ul>

<h2>HVAC review software vs done-for-you vs doing it yourself</h2>
<table>
<thead><tr><th>Option</th><th>What it costs</th><th>Your time each week</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>DIY: texting the link by hand</td><td>Free</td><td>1 to 3 hours, and it stops in peak season</td><td>New shops with a handful of jobs a week</td></tr>
<tr><td>Built into your job software</td><td>Included or an add-on, depending on plan</td><td>15 to 30 minutes for replies</td><td>Shops whose software already sends requests and whose reviews are growing</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} and ${GATHERUP()} listed prices from about $95 to $99 a month; ${BIRDEYE()}, ${PODIUM()} and ${PULSEM()} were quote-based (checked November 27, 2026)</td><td>30 to 60 minutes: someone has to run it</td><td>Shops with an office person who will log in every week</td></tr>
<tr><td>Done-for-you review management</td><td>A monthly fee</td><td>Close to none</td><td>Owners who know they should ask but never get to it</td></tr>
</tbody>
</table>

<h2>What is the best HVAC review management software?</h2>
<p>For most HVAC companies, the best review management software is the review feature inside the software you already pay for, set up properly. Add a standalone platform only if you need something it can't do, like surveys or monitoring many sites. If the real problem is that nobody has time to run any of it, a ${A("/services/review-generation", "done-for-you review service")} fits better than another login. Our ${A("/guides/best-review-management-software-for-contractors", "comparison of 14 review tools")} goes through each option, and ${A("/guides/review-management-cost", "what review management costs")} adds up the fees, contracts and your time.</p>

<h2>How to reply to HVAC reviews</h2>
<p>Reply to every review. Per ${REPLY()}, the reviewer is notified when you reply, Google checks each reply against its policies, and the reviewer can still update their review afterwards.</p>
<ul>
<li><strong>Good reviews:</strong> thank them by name and mention the job. "Glad the new heat pump is keeping the upstairs warm, Tom."</li>
<li><strong>"They tried to upsell me":</strong> stay calm, explain briefly what the tech found and that repair was an option, and offer to talk offline. Don't share prices or private details.</li>
<li><strong>"Nobody showed up":</strong> apologize, own it if it's true, and say what changed. The next customer reads your reply more than the complaint.</li>
<li><strong>Fake or wrong business:</strong> you can ${REPORT()} if it breaks Google's rules. Google won't remove a review just because it's negative.</li>
</ul>
<p>Ready-made wording is in our ${A("/tools/review-response-templates", "review response templates")} and ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")}.</p>

<h2>Looking for reviews of HVAC software instead?</h2>
<p>Lots of people search "HVAC software reviews" or "HVAC service software reviews". That's a different question: which job software (ServiceTitan, Housecall Pro, Jobber and others) is worth buying, not how to get Google reviews from customers. We compare those three on price, size of shop and setup in ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}, and on which CRM suits HVAC in ${A("/guides/best-crm-for-hvac", "the best CRM for HVAC")}.</p>

<h2>A 15-minute weekly HVAC review routine</h2>
<ol>
<li>Pull the list of jobs closed this week and check each one got a request. Chase techs who didn't close jobs in the app.</li>
<li>Send the one reminder to anyone who hasn't reviewed after three days.</li>
<li>Reply to every new review, good or bad.</li>
<li>Write down your review count and your newest review date next to the top three HVAC companies near you.</li>
<li>Read the best new review out at the Monday meeting. Techs ask more when they hear their name.</li>
</ol>
<p>Want to know how many you need? The ${A("/tools/google-review-calculator", "Google review calculator")} works it out.</p>

<h2>Stay inside the rules</h2>
<p>${POLICY()} bans asking only happy customers (review gating), offering discounts or gifts for reviews, and posting reviews for yourself. The FTC also has a rule on fake reviews: see ${A("/guides/ftc-fake-review-rule-contractors", "what the FTC fake review rule means for contractors")}. A "free filter change for a 5-star review" breaks both.</p>

<h2>What we do for HVAC companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} ${CONNECT}</p>
<p>Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers. See ${A("/marketing/hvac/review-generation", "review generation for HVAC companies")}, get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how your reviews compare with nearby shops, or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is HVAC review management?", "It's a system for asking every HVAC customer for a Google review after the job, replying to every review, and watching for new ones. The best setups send the request automatically when the tech marks the job complete."],
      ["How do I automate reviews for my HVAC company?", "Turn on the review requests in your job software (ServiceTitan, Housecall Pro or Jobber all have them, depending on plan) so a text with your Google review link goes out when a job is marked complete. Add one reminder, and make sure techs close every job in the app."],
      ["What is the best HVAC review management software?", "For most shops it's the review feature in the job software you already use, set up properly. Standalone tools like NiceJob, GatherUp, Birdeye or Podium add features but need someone to run them. If time is the problem, a done-for-you service fits better."],
      ["When should an HVAC company ask for a review?", "Same day for repairs, the day after for a new system install, and once a year for maintenance-plan members. Ask when the customer is comfortable again and still remembers the tech's name."],
      ["Can I give a discount for a Google review?", "No. Google's policy bans incentives for reviews, and the FTC has rules against buying reviews too. Ask everyone the same way and offer nothing in return."],
      ["Are \"HVAC software reviews\" the same as HVAC review software?", "No. HVAC software reviews are opinions about job software like ServiceTitan or Housecall Pro. HVAC review software is a tool that gets Google reviews from your customers. We compare the job software in our ServiceTitan vs Housecall Pro vs Jobber guide."],
      ["When should I ask for a review if the repair needs a part ordered?", "After the return visit, once the system is running. Mark the first visit as \"part on order\" instead of complete so your software doesn't send the request while the customer is still waiting."],
      ["How much does HVAC review management cost?", "Doing it yourself is free but takes hours each week. Self-serve review tools published prices from about $95 to $124 a month in November 2026, and some platforms are quote-based. Our review management cost guide breaks down setup fees, contracts and cost per review."],
    ],
  },

  // ---------------------------------------------------------------- 2. Plumbing
  {
    slug: "plumbing-review-management",
    path: "/guides/plumbing-review-management",
    title: "Plumbing Review Management: Software, Timing and Replies",
    description: "Plumbing review management: when to ask after 2am emergencies, review software compared, 2026 Google rules, and replies to price and water-damage complaints.",
    h1: "Plumbing review management: a Google review system for plumbers",
    lede: "Plumber review management means asking every customer for a Google review soon after the fix, replying to every review, and knowing when a new one comes in. For most plumbers, the best review platform is Google itself, fed by automatic text requests from the job software you already use. Plumbing adds problems other trades don't have: 2am emergencies, tenants who aren't the ones paying, home warranty jobs and price-shock reviews. Here's how to handle each one.",
    eyebrow: "Plumbing reviews", readMinutes: 15, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your plumbing reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> send a text with your direct Google review link within an hour or two of closing each job, thank the customer by the plumber's name, send one reminder, ask past customers once, and reply to every review. Emergencies are your best review moments: the customer is never happier than when the water stops.</p></div>

<p>A plumbing review management system does three things: it <strong>asks</strong> every customer right after the job, it <strong>replies</strong> to every review, and it <strong>watches</strong> for new ones so a bad review never sits unanswered for weeks. Whether you do that by hand, with review software or with a review management service, the steps are the same.</p>

<h2>Why reviews matter so much for plumbers</h2>
<p>Most plumbing calls start with stress: water on the floor, a backed-up toilet, no hot water before work. The homeowner doesn't know plumbers, so they pick from the Google Maps results in a few minutes. What they're scared of: a price that changes once you're in the house, a mess left behind, and being sold a repipe when a valve would do. Reviews that say "came within the hour, showed me the camera footage, quoted before starting, cleaned up" answer every one of those worries.</p>
<p>Reviews also help you rank. ${RANK()} lists review count and score among the things that affect local results.</p>

<h2>When to ask, by type of plumbing job</h2>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What good reviews mention</th></tr></thead>
<tbody>
<tr><td>Emergency leak or burst pipe</td><td>Within an hour of the fix, once the water is back on</td><td>How fast you came, how calm the plumber was</td></tr>
<tr><td>Drain or toilet clog</td><td>Same day, right after the job closes</td><td>Fixed first time, no mess</td></tr>
<tr><td>Water heater replacement</td><td>Next morning, after their first hot shower</td><td>Upfront price, haul-away of the old tank</td></tr>
<tr><td>Sewer line camera and repair</td><td>After the yard is backfilled and any inspection is passed</td><td>Showing the footage, explaining options</td></tr>
<tr><td>Repipe or remodel rough-in</td><td>At the final walkthrough</td><td>Drywall patched, crew respectful of the home</td></tr>
<tr><td>Fixtures, faucets, disposals</td><td>Same day</td><td>Quick, tidy, fair price</td></tr>
</tbody>
</table>
<p>A message that works:</p>
<div class="callout"><p>"Hi Dan, thanks for having Rosa out to clear the main line today. If you have a minute, a quick Google review helps neighbors find a plumber they can trust: [link]. Thanks! – Joe, Northside Plumbing"</p></div>
<p>Get your direct link from your Google Business Profile (<em>Ask for reviews</em>) or our ${A("/tools/google-review-link-generator", "review link generator")}. More messages in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<div class="prr-clock" role="img" aria-label="Plumbing review request clock. Daytime repair closed before 7pm: send the text right away. Emergency call closed between 9pm and 8am: hold the text and send it around 8 or 9am the same morning. Water heater install: send the next morning after the first hot shower. Sewer or repipe job: send at the final walkthrough, after backfill or inspection. Rental property: ask the person who was there when the work was done.">
<p class="prr-title">The plumbing review request clock</p>
<div class="prr-rows">
<div class="prr-row"><span class="prr-job">Daytime repair, closed before 7pm</span><span class="prr-send prr-now">Send now</span></div>
<div class="prr-row"><span class="prr-job">Emergency call closed 9pm to 8am</span><span class="prr-send prr-hold">Hold, send 8 to 9am</span></div>
<div class="prr-row"><span class="prr-job">Water heater install</span><span class="prr-send prr-hold">Next morning</span></div>
<div class="prr-row"><span class="prr-job">Sewer line or repipe</span><span class="prr-send prr-late">Final walkthrough</span></div>
<div class="prr-row"><span class="prr-job">Rental property</span><span class="prr-send prr-who">Ask whoever was there</span></div>
</div>
<p class="prr-note">Our rule of thumb, not a Google rule. The point: the text should land when the customer is calm, awake and still remembers the plumber's name.</p>
</div>

<h2>After-hours emergencies: when not to send the request</h2>
<p>Automatic requests fire when the job closes. For a plumber, that can be 2:40am, right after a burst pipe. A text at that hour wakes a family that just went back to bed, and it reads like a machine sent it. Hold after-hours requests and send them between 8 and 9am. Most job software lets you set a sending window or a delay; if yours doesn't, a done-for-you service or a CRM can queue them.</p>
<p>The morning text is also a better ask. By then the customer has slept, the floor is dry and they're telling friends about the plumber who came at 2am. That's the review you want.</p>
<p>One more thing about after-hours jobs: the emergency fee is what shows up in reviews. If you charge one, say so on the phone before you dispatch, and again before the work starts. A customer who heard the fee twice rarely writes "they charged me $250 just to show up". Our ${A("/guides/after-hours-calls-for-plumbers", "after-hours calls guide for plumbers")} covers the phone side.</p>

<h2>Rentals, landlords and property managers: who do you ask?</h2>
<p>A big share of plumbing work happens in rentals, where the person who let you in isn't the person who pays. Ask the person who actually saw the work. ${POLICY()} says reviews should reflect a real experience, and the tenant whose kitchen sink you fixed had one. The landlord who only saw the invoice had a different one.</p>
<ul>
<li><strong>Tenant was home:</strong> send the request to the tenant, if you have their number and they agreed to texts.</li>
<li><strong>Landlord met you or paid on site:</strong> ask the landlord.</li>
<li><strong>Property manager with many units:</strong> ask once a year per manager, after a job where you saved them a headache. Not after every work order. A manager who gets 40 review texts a year stops reading them.</li>
</ul>

<h2>Home warranty jobs: ask them too</h2>
<p>If you take home warranty dispatches, those customers didn't pick you, and the warranty company decides what's covered. Some plumbers skip these customers to avoid unhappy reviews. Don't. Choosing who to ask based on how happy you think they are is ${A("/guides/is-review-gating-allowed", "review gating")}, which Google's policy bans. Ask every customer the same way.</p>
<p>What you can control is the reply. When a warranty customer complains that a repair "wasn't covered", explain briefly that coverage is the warranty company's decision, say what you did on site, and offer to talk. Don't blame the customer and don't discuss their contract in public.</p>

<h2>Is Google the only review platform a local plumbing business needs?</h2>
<p>For calls, mostly yes. When someone searches "plumber near me", Google Maps results come first, and the stars and review count sit right next to your name. Yelp, Angi and Facebook have their own audiences, but if you can only build one, build Google. That's why we send every review request to Google.</p>

<h2>Plumbing review software: what you already have</h2>
<p>Most plumbing shops run ServiceTitan, Housecall Pro or Jobber, and each has review requests (as listed on their sites on November 27, 2026):</p>
<ul>
<li><strong>ServiceTitan</strong>: ${ST_REP()} is part of Marketing Pro, quote-based, and links each review to the job and tech. Our ${A("/guides/servicetitan-review-requests", "ServiceTitan review guide")} covers setup.</li>
<li><strong>Housecall Pro</strong>: ${HCP()} lists review management on all plans. See ${A("/guides/housecall-pro-google-reviews", "Housecall Pro Google reviews")}.</li>
<li><strong>Jobber</strong>: ${JOBBER_REVIEWS()} sends requests after a visit, job or paid invoice; Reviews is an add-on. See ${A("/guides/jobber-google-reviews", "Jobber Google reviews")}.</li>
</ul>
<p>Set the trigger to "job complete", not "invoice paid" if your invoices go out days later. A water heater customer who gets a review request a week after the install has already forgotten the plumber's name.</p>

<h2>Plumbing review management platform vs service vs DIY</h2>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Who does the work</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>DIY (text the link yourself)</td><td>Free</td><td>You, after every job</td><td>Solo plumbers with a few jobs a day who never forget</td></tr>
<tr><td>Job software's built-in requests</td><td>Included or add-on, by plan</td><td>Automatic asks; you reply</td><td>Shops already on ServiceTitan, Housecall Pro or Jobber</td></tr>
<tr><td>Review management platform</td><td>${NICEJOB()} and ${GATHERUP()} listed from about $95 to $99 a month; ${BIRDEYE()} and ${PODIUM()} were quote-based (checked November 27, 2026)</td><td>Your office runs it</td><td>Bigger shops with a dispatcher or office manager</td></tr>
<tr><td>Review management service for plumbing</td><td>Monthly fee</td><td>The service asks, follows up and replies</td><td>Owners still on the tools who don't have time</td></tr>
</tbody>
</table>

<h2>What's the best plumbing review management software?</h2>
<p>The best review software for plumbers is the one that actually sends a request after every job. For most shops that's the built-in feature in their job software. Plumbing reputation management tools like Birdeye or Podium add messaging, dashboards and more sites, which helps a multi-truck shop with someone to run it. Our ${A("/guides/best-review-management-software-for-contractors", "list of 14 review tools")} compares them on price and fit.</p>

<h2>7 questions to ask before you pick a plumbing review platform</h2>
<p>Most review platform pages for plumbers list features. These are the questions that decide whether the thing works in a plumbing shop:</p>
<ol>
<li><strong>Does it fire from "job complete" in my job software?</strong> If someone has to upload a list every Friday, it will stop in the first freeze.</li>
<li><strong>Can it hold texts overnight?</strong> Emergency jobs close at all hours. Ask how it handles a job closed at 2am.</li>
<li><strong>Does the link open my Google review box directly?</strong> Every extra tap loses people.</li>
<li><strong>Does it ask every customer the same way?</strong> A "how did we do?" screen that only sends 5-star answers to Google is gating. Walk away.</li>
<li><strong>Who writes the replies?</strong> Software drafts them; someone still has to read and post. Know who that is.</li>
<li><strong>What's the contract and setup fee?</strong> Some platforms are month to month; some want 12 months and a setup fee. Our ${A("/guides/review-management-cost", "review management cost guide")} lists what each one publishes.</li>
<li><strong>Is it priced per location or per user?</strong> A plumber with two shops or a second truck yard can pay twice.</li>
</ol>

<h2>The "$400 to unclog a toilet" review: replying to price complaints</h2>
<p>Price is the most common complaint in plumbing reviews, because the customer can't see the work inside the wall or the drain. You can't argue numbers in public, but you can show you were upfront:</p>
<div class="callout"><p>"Thanks for the feedback, Mark. We quote a flat price before we start any work, so you know the cost before you say yes. In your case the clog was in the main line, not the toilet, which is why we ran the camera. I'd be glad to go over the invoice with you: call me directly at the shop. – Joe, owner"</p></div>
<p>Flat-rate pricing makes these replies easy because there's a quote to point to. If you're still billing by the hour, our ${A("/guides/flat-rate-pricing-for-plumbers", "flat-rate pricing guide for plumbers")} shows how to build a price book.</p>

<h2>Water damage and insurance reviews: reply without making it worse</h2>
<p>Plumbing is one of the few trades where a review can land in the middle of an insurance claim. "The leak ruined our floor and they won't pay" is a different kind of complaint from a price gripe, and the public reply is not the place to settle it.</p>
<ul>
<li><strong>Don't discuss fault or coverage in public.</strong> Whether a leak was there before you arrived, or whether a policy covers it, is for the customer, their insurer and you to sort out privately.</li>
<li><strong>Don't share details of the job or the claim.</strong> No addresses, no amounts, no "our tech's notes say".</li>
<li><strong>Show you're taking it seriously.</strong> Say you've seen it, that you want to look into it, and how to reach you directly.</li>
<li><strong>Keep your own records.</strong> Before-and-after photos and notes on what you found are what help you later, not a public argument.</li>
</ul>
<div class="callout"><p>"Hi Laura, I'm sorry about the damage to your kitchen. That's stressful, and I want to look into it properly. I'd rather not go through the details here, so please call me directly at the shop and I'll make sure we sort out the next steps together. – Joe, owner"</p></div>
<p>If the customer is upset about something their insurer or home warranty company decided, say plainly that coverage is their decision, not yours, and offer to send them what they need from you, such as photos or an invoice.</p>

<h2>How many reviews should a plumbing company expect? A worked example</h2>
<p>There's no official benchmark, so here's the math with assumptions you can swap for your own. Say you finish <strong>100 jobs a month</strong> and ask every customer by text.</p>
<table>
<thead><tr><th>Share of asked customers who leave a review</th><th>New reviews a month</th><th>Over a year</th></tr></thead>
<tbody>
<tr><td>1 in 10 (a generic email, no reminder)</td><td>10</td><td>120</td></tr>
<tr><td>1 in 5 (a personal text, one reminder)</td><td>20</td><td>240</td></tr>
<tr><td>1 in 4 (a personal text at the right moment, one reminder, a review card on site)</td><td>25</td><td>300</td></tr>
</tbody>
</table>
<p>Those rates are our planning assumptions, not a promise. For context, in ${BL_SURVEY()} 78% of people said a business had asked them for a review, and 83% of those said they left one. Real rates are lower than people report, but the lesson holds: most plumbers short on reviews simply aren't asking every customer.</p>
<p>Why the monthly number matters more than the total: the same survey found 74% of people only consider reviews from the last 3 months, and 47% won't use a business with fewer than 20 reviews. A shop with 400 reviews and nothing since spring looks worse than one with 120 and three this week. To set a target against the plumbers near you, see ${A("/guides/how-many-google-reviews-to-rank", "how many Google reviews you need to rank")}.</p>

<h2>Plumbing seasons and review timing</h2>
<ul>
<li><strong>Winter freezes:</strong> frozen and burst pipes bring a wave of grateful customers. Make sure requests go out even when the office is swamped.</li>
<li><strong>Holidays:</strong> full houses mean clogged drains. Same rule: close the job, send the request.</li>
<li><strong>Slow months:</strong> send one polite text to past customers who were never asked. Here's ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for reviews")}.</li>
</ul>

<h2>How to reply to plumbing reviews</h2>
<p>Reply to every review. ${REPLY()} explains that the reviewer is notified when you reply and can update their review afterwards.</p>
<ul>
<li><strong>Thank good reviews and name the job:</strong> "Glad the new water heater is keeping up with the whole family, Priya."</li>
<li><strong>Price complaints:</strong> say you quote before starting, offer to go over the invoice by phone, and leave the numbers out of the public reply.</li>
<li><strong>"They made a mess":</strong> apologize and offer to come back. A plumber who fixes it in public earns trust.</li>
<li><strong>Not your customer:</strong> if a review is fake or meant for another plumber, ${REPORT()}. A negative review alone won't be removed.</li>
</ul>
<p>See our ${A("/tools/review-response-templates", "review response templates")} and ${A("/guides/how-to-respond-to-negative-google-reviews", "guide to replying to negative reviews")}.</p>

<h2>A 15-minute weekly plumbing review routine</h2>
<ol>
<li>Check every job closed this week got a request, including after-hours calls.</li>
<li>Send one reminder to anyone who hasn't reviewed after three days.</li>
<li>Reply to every new review.</li>
<li>Note your review count and newest review date against the top three plumbers near you.</li>
<li>Tell each plumber when a review names them. It's the cheapest motivation you have.</li>
</ol>

<h2>Stay inside Google's rules</h2>
<p>${POLICY()} bans review gating (asking only happy customers), offering anything in return, and reviewing yourself. Read ${A("/guides/is-review-gating-allowed", "is review gating allowed?")} before you set up any "rate us first" screen. Two more lines in the same policy catch plumbing shops that reward their techs:</p>
<ul>
<li><strong>No review quotas.</strong> Google lists asking staff to get "a certain number of reviews" as rating manipulation. "Every plumber needs ten reviews this month" is a quota.</li>
<li><strong>Don't ask customers to name the plumber.</strong> The policy also lists asking staff to get reviews with specific content, including content that identifies a staff member. Thanking the customer by the plumber's name in your text is fine; "please mention Rosa in your review" is not.</li>
</ul>
<p>Want to reward techs who earn great reviews? Reward the work instead: callbacks, on-time arrival or your own customer survey, and a shout-out when a customer praises someone on their own. More in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews?")}.</p>

<h2>What we do for plumbers</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} ${CONNECT}</p>
<p>See ${A("/marketing/plumbing/review-generation", "review generation for plumbers")}, get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how your reviews stack up, or see ${A("/pricing", "our packages")}.</p>
`,
    faq: [
      ["What is plumber review management?", "It's how a plumbing company asks every customer for a Google review after the job, replies to every review, and keeps track of new ones. It can be done by hand, with review software, or by a review management service."],
      ["What is the best review software for plumbers?", "For most plumbers it's the review feature in the job software they already use, such as ServiceTitan, Housecall Pro or Jobber. Standalone platforms like NiceJob, GatherUp, Birdeye or Podium add features but need someone to run them."],
      ["When should a plumber ask for a review?", "Within an hour or two of the fix for emergencies and clogs, the next morning for a water heater, and at the final walkthrough for bigger jobs like sewer lines or repipes."],
      ["Which review platform matters most for a local plumbing business?", "Google. Its Maps results show first for \"plumber near me\" searches, with your stars next to your name. Build Google reviews first."],
      ["Should I pay a review management service?", "If your software already sends requests and your reviews keep growing, you may not need one. A service makes sense when requests, reminders and replies aren't getting done because you're busy on jobs."],
      ["Can I ask only happy customers for reviews?", "No. That's review gating, which Google's policy bans. Ask every customer the same way."],
      ["Should I send a review request right after a 2am emergency call?", "No. Hold it and send it between 8 and 9am. The customer is rested, the problem is fixed, and a text at 2am wakes the family and reads like a machine sent it."],
      ["Who should I ask for a review on a rental property job?", "The person who saw the work. If the tenant was home, ask the tenant; if the landlord met you, ask the landlord. For property managers with many units, ask about once a year, not after every work order."],
      ["Should I skip home warranty customers when asking for reviews?", "No. Choosing who to ask based on how happy you think they'll be is review gating, which Google bans. Ask everyone the same way and reply calmly to any coverage complaints."],
      ["Can I pay my plumbers a bonus for Google reviews?", "It's risky. Google's policy bans asking staff to get a certain number of reviews and asking for reviews that name a staff member, and a per-review bonus pushes techs toward both. Reward job quality instead, like callbacks and on-time arrival."],
      ["How many Google reviews does a plumber need?", "At least 20 to start: in BrightLocal's 2026 survey, 47% of people won't use a business with fewer. After that, keep new reviews coming every month, because 74% only consider reviews from the last 3 months. Check the top three plumbers near you to set your target."],
      ["How should a plumber reply to a review about water damage or insurance?", "Briefly and privately. Say you're sorry and want to look into it, give your direct number, and don't discuss fault, coverage or job details in public. Keep your photos and notes for the private conversation."],
    ],
  },

  // ---------------------------------------------------------------- 3. Roofing
  {
    slug: "roofing-review-management",
    path: "/guides/roofing-review-management",
    title: "Roofing Review Management: More Google Reviews per Roof",
    description: "Review management for roofing companies: when to ask on long and insurance jobs, storm-season timing, replying to reviews, and software vs done-for-you.",
    h1: "Roofing review management: how roofers get more Google reviews",
    lede: "Review management for roofers comes down to asking at the right moment: at the final walkthrough, when the yard is clean and the new roof is up, not weeks later when the insurance money finally clears. Then reply to every review and keep asking past customers. Roofers do fewer, bigger jobs than most trades, so every missed request costs more. Here's the system.",
    eyebrow: "Roofing reviews", readMinutes: 11, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your roofing reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask every customer for a Google review at the final walkthrough, with before-and-after photos in hand. Don't wait for the last insurance payment. Ask repair and inspection customers the same day. Text your past customers once. Reply to every review, and never discuss claim details in public.</p></div>

<p>Roofing review management is the work of getting a Google review from every finished roof, answering every review, and watching your profile so nothing sits unanswered. It's harder for roofers than for most trades because the job can stretch over weeks or months, and there's no obvious "job closed" moment to trigger the ask.</p>

<h2>Why reviews matter more for roofing companies</h2>
<p>A new roof is one of the biggest checks a homeowner writes. After a storm, their phone fills with door-knockers and flyers, and they've heard about storm chasers who take a deposit and vanish. So they check Google: how long you've been around, whether reviews come from their own town, and whether you answer complaints. A review that says "they handled the adjuster, finished in two days, and ran a magnet over the yard for nails" is worth more than any yard sign.</p>
<p>Reviews also affect your Google Maps ranking. ${RANK()} names review count and score as part of local ranking.</p>

<h2>Long jobs and insurance claims: when should a roofer ask?</h2>
<p>A storm job can run from inspection to adjuster meeting, approval, build, extra paperwork and final payment. If you wait for the very last step, the homeowner has stopped thinking about you. Ask at the moment they're most relieved: when the crew has left, the yard is clean and the roof looks new.</p>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What to mention</th></tr></thead>
<tbody>
<tr><td>Full replacement (retail)</td><td>At or right after the final walkthrough</td><td>The crew, the cleanup, the finished look</td></tr>
<tr><td>Storm or insurance claim job</td><td>At the walkthrough, not when the final insurance payment arrives</td><td>Help with the claim process, communication</td></tr>
<tr><td>Leak repair</td><td>Same day, or after the first rain with no leak</td><td>Found the real source, fair price</td></tr>
<tr><td>Free inspection, no work needed</td><td>Same day</td><td>An honest answer, no pressure</td></tr>
<tr><td>Gutters or skylights</td><td>Same day</td><td>Tidy, quick job</td></tr>
<tr><td>Commercial roof</td><td>After sign-off, to the property or facility manager</td><td>Schedule kept, tenants undisturbed</td></tr>
</tbody>
</table>
<p>That inspection line matters. Telling a homeowner "your roof has years left" earns trust, and they'll often say so in a review if you ask.</p>

<h2>How many reviews can a roofing company expect? A worked example</h2>
<p>Roofers finish fewer jobs than most trades, so the small jobs matter more than they look. Here's the math with assumptions you can swap for your own: 12 full roofs and 20 repairs, inspections and gutter jobs a month, with 1 in 4 asked customers leaving a review.</p>
<table>
<thead><tr><th>Who you ask</th><th>Requests a month</th><th>Reviews a month</th><th>Reviews a year</th></tr></thead>
<tbody>
<tr><td>Full replacements only</td><td>12</td><td>3</td><td>36</td></tr>
<tr><td>Replacements plus repairs and inspections</td><td>32</td><td>8</td><td>96</td></tr>
<tr><td>Same, but storm-season requests slip for two months</td><td>32, then 0 for 2 months</td><td>8, then 0</td><td>80</td></tr>
</tbody>
</table>
<p>The rates are planning assumptions, not a promise. The lesson: most of a roofer's reviews can come from the small jobs, and the months you're busiest are the ones where requests stop. Asking every repair and inspection customer the same day more than doubles the flow in this example.</p>
<div class="callout"><p>"Hi Karen, thanks for trusting us with your new roof. Here are your before-and-after photos. If you're happy with how it turned out, a Google review would mean a lot to our crew and help your neighbors find a local roofer: [link]. – Dave, Summit Roofing"</p></div>
<p>Grab your link from your Google Business Profile (<em>Ask for reviews</em>) or our ${A("/tools/google-review-link-generator", "Google review link generator")}.</p>

<h2>Storm season: keep up with the wave</h2>
<p>After hail or a windstorm, a roofing company can sign more jobs in a month than in the rest of the year. That's the biggest review chance you'll get, and the time it's most likely to slip. A few habits help:</p>
<ul>
<li><strong>Make the review ask part of the walkthrough checklist,</strong> next to the nail sweep and the photos.</li>
<li><strong>Ask neighbors you roofed on the same street.</strong> Reviews that mention the neighborhood help the next homeowner who got the same storm.</li>
<li><strong>Ask past customers in the quiet months.</strong> One polite text to everyone from the last couple of years. Here's ${A("/guides/ask-past-customers-for-google-reviews", "a 7-day plan")}.</li>
</ul>

<h2>Roofing software and review requests</h2>
<p>Many roofers run production software like AccuLynx, JobNimbus or Roofr. These are built around measurements, estimates and crews, so check whether yours sends Google review requests and what triggers them. If the only trigger is "paid in full", that's often too late on insurance jobs. In that case, use a trigger you control (job stage set to "complete"), connect a review tool, or have someone send requests from a list after each walkthrough. Our ${A("/guides/best-crm-for-roofers", "best CRM for roofers")} guide explains how these fit together.</p>

<h2>DIY vs review software vs done-for-you for roofers</h2>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Works for roofers when</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>DIY: project manager texts the link</td><td>Free</td><td>You do a few roofs a week and the PM never forgets</td><td>It stops the minute storm season hits</td></tr>
<tr><td>Review feature in your roofing software</td><td>Depends on plan</td><td>It can trigger on job completion</td><td>Triggers tied to final payment</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} and ${GATHERUP()} listed from about $95 to $99 a month; ${BIRDEYE()} and ${PODIUM()} were quote-based (checked November 27, 2026)</td><td>Someone in the office will run it every week</td><td>Another login and another monthly bill</td></tr>
<tr><td>Done-for-you review management</td><td>Monthly fee</td><td>You want requests, reminders and replies off your plate</td><td>Less hands-on control than a dashboard</td></tr>
</tbody>
</table>
<p>For a wider look at tools, see ${A("/guides/best-review-management-software-for-contractors", "the best review management software for contractors")}. For setup fees, annual contracts and cost per review, see ${A("/guides/review-management-cost", "what review management costs")}.</p>

<h2>Online reputation management for roofers: replying to reviews</h2>
<p>Reply to every review. ${REPLY()} notes the reviewer is notified of your reply and can still edit their review.</p>
<ul>
<li><strong>Good reviews:</strong> thank them and name the job. "Glad the new roof came through last week's storm without a drip, Mark."</li>
<li><strong>Insurance frustration:</strong> homeowners often blame the roofer for adjuster delays. Reply calmly, say you'll keep helping, and never discuss claim amounts, policy details or the insurance company in public.</li>
<li><strong>Nails, damage or cleanup complaints:</strong> apologize and offer to come back that week. Then do it.</li>
<li><strong>Storm-chaser mix-ups:</strong> sometimes a review is meant for another company. If it isn't your customer, ${REPORT()}. Negative alone isn't grounds for removal.</li>
</ul>
<p>Need wording? Use our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>A 15-minute weekly roofing review routine</h2>
<ol>
<li>List every roof finished this week and confirm each homeowner got a request with photos.</li>
<li>Send one reminder after three or four days.</li>
<li>Reply to every new review.</li>
<li>Check your review count and newest review date against the top three roofers in your area.</li>
<li>Share new reviews with the crew. The crew that hears its name in reviews cleans up better.</li>
</ol>

<h2>Stay inside the rules</h2>
<p>${POLICY()} bans review gating, rewards for reviews and self-reviews. Don't knock a few hundred dollars off a deductible or invoice in exchange for a review: it breaks Google's rules and can look bad on an insurance job. The ${A("/guides/ftc-fake-review-rule-contractors", "FTC fake review rule")} applies too.</p>

<h2>What we do for roofers</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} ${CONNECT}</p>
<p>Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")} with our help. See ${A("/marketing/roofing/review-generation", "review generation for roofing companies")}, ${A("/guides/how-to-get-more-roofing-customers", "how to get more roofing customers")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["When should a roofer ask for a Google review?", "At or right after the final walkthrough, when the crew is gone, the yard is clean and the homeowner can see the new roof. For repairs and inspections, ask the same day."],
      ["Should I wait until the insurance claim is fully paid?", "No. Insurance jobs can drag on for weeks after the roof is on. By then the homeowner has moved on. Ask at the walkthrough, when they're most relieved."],
      ["What is the best review management tool for roofing companies?", "Start with what your roofing software can do, as long as it can trigger on job completion. If it can't, or nobody has time to run it, a standalone review tool or a done-for-you service fills the gap."],
      ["How do I handle a bad review about an insurance claim?", "Reply calmly, show you're still helping, and offer to talk by phone. Never post claim amounts, policy details or blame the insurer in public."],
      ["How many Google reviews does a roofing company need?", "Enough to match or beat the top three roofers near you, with new ones coming in every month. Recent reviews matter, not just the total."],
      ["Can I offer a discount for a review?", "No. Google bans incentives for reviews, and the FTC has rules against buying reviews. Ask every customer the same way."],
      ["How much does review management cost for a roofing company?", "From $0 if your project manager texts the link, to about $95 to $124 a month for self-serve review tools with published prices (checked November 27, 2026), with Birdeye and Podium quote-based. Ask about setup fees and annual contracts, and compare cost per review."],
      ["Should roofers ask repair and inspection customers for reviews?", "Yes. Roofers finish fewer full replacements than most trades finish jobs, so repairs, inspections and gutter jobs can bring in more than half of your reviews. Ask them the same day."],
    ],
  },

  // ---------------------------------------------------------------- 4. Tree service
  {
    slug: "tree-service-review-management",
    path: "/guides/tree-service-review-management",
    title: "Tree Service Review Management: Get More Google Reviews",
    description: "Review management for tree service companies: when to ask after removals, trimming and storm work, photo tricks, replies, and DIY vs a done-for-you service.",
    h1: "Tree service review management: getting more Google reviews",
    lede: "Review management for a tree service means asking every customer for a Google review once the cleanup is done and the yard looks better than before, replying to every review, and keeping an eye on new ones. Tree work is loud, risky and often done while the homeowner is away, so send before-and-after photos with the request. Here's when to ask for each job, how storm work changes things, and which option fits your company.",
    eyebrow: "Tree service reviews", readMinutes: 10, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your tree service reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text a direct Google review link the evening the job is finished, with a before-and-after photo, send one reminder, ask past customers once, and reply to every review. For emergency storm work, ask a day later, once the stress has passed. Ask everyone the same way and offer nothing in return.</p></div>

<p>Online reviews management for a tree service has three parts: <strong>ask</strong> every customer after the job, <strong>reply</strong> to every review, and <strong>watch</strong> your Google profile so you see new reviews quickly. Tree service reputation management is mostly just doing those three things every week, without gaps in the busy months.</p>

<h2>Why reviews matter so much for tree companies</h2>
<p>Hiring a tree service feels risky. A homeowner pictures a limb through the roof, a crushed fence, ruts in the lawn and a crew with no insurance. Many have also heard of "guys with a chainsaw" who undercut on price and leave a mess. Before they call, they read your reviews looking for words like "insured", "careful", "cleaned up" and "certified arborist". A review that says "dropped a 70-foot oak between the house and the garage without touching either, and left the yard spotless" sells your next big removal.</p>
<p>Reviews also affect where you show up on the map. ${RANK()} lists review count and score among local ranking factors. If you have an ISA Certified Arborist on the crew, say so on your profile and website, and reviews will often repeat it.</p>

<h2>When to ask, by type of tree job</h2>
<table>
<thead><tr><th>Job</th><th>When to send the request</th><th>What to send with it</th></tr></thead>
<tbody>
<tr><td>Tree removal</td><td>The evening the job and cleanup are done</td><td>A before-and-after photo of the spot</td></tr>
<tr><td>Trimming and pruning</td><td>Same day</td><td>A photo of the shaped tree and clear roofline</td></tr>
<tr><td>Stump grinding</td><td>Same day, after the grindings are raked or hauled</td><td>The flat, clean patch of ground</td></tr>
<tr><td>Emergency storm removal</td><td>The next day, once the tree is off the house and the customer has calmed down</td><td>A photo of the cleared roof or driveway</td></tr>
<tr><td>Land or lot clearing</td><td>After final walk of the site</td><td>Wide shot of the cleared area</td></tr>
<tr><td>Tree health care (spraying, cabling)</td><td>After a follow-up visit shows results</td><td>A note on how the tree is doing</td></tr>
</tbody>
</table>
<p>Photos matter more in tree work than almost any trade, because the homeowner often isn't home during the job. Sending the photo with the request reminds them what you did and gives them something to write about.</p>
<div class="callout"><p>"Hi Greg, the crew finished the maple removal today. Here's a before and after. If you're happy with the job, a Google review helps other homeowners find a careful tree company: [link]. Thanks! – Ana, Ridgeline Tree Care"</p></div>
<p>Your direct link is under <em>Ask for reviews</em> in your Google Business Profile, or use our ${A("/tools/google-review-link-generator", "review link generator")}.</p>

<h2>Storm season and the yearly tree calendar</h2>
<ul>
<li><strong>Storms:</strong> emergency calls flood in, crews work long days, and nobody sends review requests. Those are some of your most grateful customers. Build the request into how you close each job so it still happens.</li>
<li><strong>Winter:</strong> many tree companies prune in the dormant season. It's calmer, so it's a good time to ask past customers who were never asked. Here's ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers")}.</li>
<li><strong>Spring and summer:</strong> estimates pile up. Customers who were quoted weeks before the job may need a reminder of who you are, which is another reason to send the photo.</li>
</ul>

<h2>What a storm does to your review count: a worked example</h2>
<p>Tree companies get their most grateful customers in the weeks they're least likely to ask. Here's the math with assumptions you can swap: 40 jobs in a normal month, 90 in a storm month, and 1 in 5 asked customers leaving a review.</p>
<table>
<thead><tr><th></th><th>Normal month (40 jobs)</th><th>Storm month (90 jobs)</th></tr></thead>
<tbody>
<tr><td>Every customer gets a request with a photo</td><td>8 reviews</td><td>18 reviews</td></tr>
<tr><td>Requests only when someone remembers (half the jobs)</td><td>4 reviews</td><td>Often 0 to 4: nobody remembers in a storm</td></tr>
</tbody>
</table>
<p>These rates are planning assumptions, not results. The point is the storm column: it's the month you could add the most reviews, and the month a hand-sent system falls apart. A request that goes out automatically when the job is closed, or a set time each evening to send them, keeps it going.</p>

<h2>Tree service software and review requests</h2>
<p>Tree companies commonly run ArboStar, SingleOps or Jobber. Check whether yours can send a Google review request when a job is marked complete, and whether it goes by text. ${JOBBER_REVIEWS()} describes requests after a visit, job or paid invoice (Reviews was listed as an add-on when checked on November 27, 2026). For other systems, ask their support. Our ${A("/guides/best-crm-for-tree-service", "best CRM for tree service")} guide explains how job software and a marketing CRM fit together.</p>

<h2>Review management service vs software vs DIY for tree companies</h2>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Your time</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>DIY: crew lead or owner texts the link</td><td>Free</td><td>A few minutes per job, if remembered</td><td>Small crews with steady, slower weeks</td></tr>
<tr><td>Built into your job software</td><td>Depends on plan</td><td>Replies only</td><td>Companies whose software sends requests on completion</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} and ${GATHERUP()} listed from about $95 to $99 a month (checked November 27, 2026)</td><td>Someone has to run it weekly</td><td>Companies with an office manager</td></tr>
<tr><td>Done-for-you review management service</td><td>Monthly fee</td><td>Almost none</td><td>Owners who are in the bucket truck all day</td></tr>
</tbody>
</table>
<p>For a full list of tools and prices, see ${A("/guides/best-review-management-software-for-contractors", "review management software for contractors")}, and for setup fees, contracts and cost per review, ${A("/guides/review-management-cost", "what review management costs")}.</p>

<h2>Is Google the right review platform for a local tree service?</h2>
<p>For calls, yes. When someone searches "tree removal near me" or "tree service near me", the Google Maps results come first, with your stars right beside your name. Facebook groups and neighborhood apps help with word of mouth, but Google is where most people compare companies before they call. That's why we send every review request to Google.</p>

<h2>Replying to tree service reviews</h2>
<p>Reply to every review, within a few days. ${REPLY()} notes the reviewer gets notified, and they can update the review after reading your reply.</p>
<ul>
<li><strong>Good reviews:</strong> thank them and mention the job. "Thanks, Sue. That cottonwood was leaning hard toward the shed, glad it's gone safely."</li>
<li><strong>Damage complaints:</strong> say you're sorry, that you're insured and will make it right, and take the details offline. Don't argue about who cracked the walkway in public.</li>
<li><strong>Price complaints:</strong> explain that removal price depends on size, access and risk, and offer to talk it through.</li>
<li><strong>Not a customer:</strong> if a review is fake or about another company, ${REPORT()}. A bad review won't be removed just for being negative.</li>
</ul>
<p>Our ${A("/tools/review-response-templates", "review response templates")} give you starting points.</p>

<h2>A 15-minute weekly routine for tree companies</h2>
<ol>
<li>Check every job finished this week got a request with a photo.</li>
<li>Send one reminder after three days to anyone who hasn't reviewed.</li>
<li>Reply to every new review.</li>
<li>Compare your review count and newest review date with the top three tree services near you.</li>
<li>Show the crew any review that names them or praises their cleanup.</li>
</ol>

<h2>Stay inside Google's rules</h2>
<p>${POLICY()} bans asking only happy customers, offering free stump grinding or discounts for reviews, and posting your own. Ask every customer the same way.</p>

<h2>What we do for tree service companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} ${CONNECT}</p>
<p>See ${A("/marketing/tree-service", "marketing for tree service companies")} and our ${A("/services/review-generation", "review generation service")}, read ${A("/guides/tree-service-seo", "tree service SEO")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see where you stand.</p>
`,
    faq: [
      ["When should a tree service ask for a Google review?", "The evening the job and cleanup are finished, with a before-and-after photo. For emergency storm work, wait until the next day, when the customer has calmed down."],
      ["What does a review management service for tree service do?", "It sends a Google review request after every job, follows up once, replies to every review and keeps an eye on new ones, so you don't have to do it between jobs."],
      ["Which review platform matters most for a local tree service?", "Google. People searching \"tree service near me\" see the Google Maps results first, with your stars next to your name."],
      ["Why send photos with the review request?", "Many homeowners aren't home while you work. A before-and-after photo reminds them what you did and gives them something to write about."],
      ["How should I reply to a review about property damage?", "Apologize, say you'll make it right, and take the details to a phone call. Don't argue in public. The next customer is reading how you handle it."],
      ["Can I offer free stump grinding for a review?", "No. Google bans incentives for reviews. Ask every customer the same way and offer nothing in return."],
      ["How much does review management cost for a tree service?", "From $0 if the crew lead texts the link, to about $95 to $124 a month for self-serve review tools with published prices (checked November 27, 2026). Done-for-you services charge a monthly fee. Ask about setup fees and contracts, and compare cost per review."],
      ["Why do tree companies lose reviews during storm season?", "Crews work long days and nobody sends requests, even though storm customers are often the most grateful. Send requests automatically when a job is closed, or at a set time every evening."],
    ],
  },

  // ---------------------------------------------------------------- 5. Pest control
  {
    slug: "pest-control-review-management",
    path: "/guides/pest-control-review-management",
    title: "Pest Control Review Management: Google Reviews That Grow",
    description: "Review management for pest control companies: when to ask recurring customers, Google review monitoring, privacy in replies, and DIY vs a review service.",
    h1: "Pest control review management: asking, monitoring and replying",
    lede: "Review management for a pest control company means asking each customer for a Google review once the treatment has worked, not at the first spray, then asking recurring customers again no more than about once a year. Turn on Google's review notifications so you see every new review, and reply without naming the pest. Here's how to set it up and whether a Google review service is worth it.",
    eyebrow: "Pest control reviews", readMinutes: 10, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your pest control reviews handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask after the visit where the problem is clearly solved (often the second service), cap requests to one per customer per year on recurring plans, ask one-time jobs the day the follow-up confirms success, turn on review notifications in your Google Business Profile, and reply to every review without mentioning bed bugs, rodents or roaches by name.</p></div>

<p>A pest control review system has three parts: <strong>ask</strong> at the right visit, <strong>monitor</strong> Google so you see every new review, and <strong>reply</strong> to all of them. Pest control has an advantage most trades don't: recurring service plans mean you see the same customers again and again, so you get many chances to ask. The trick is choosing the right one.</p>

<h2>Why reviews matter for pest control companies</h2>
<p>People call a pest company when something is wrong in their home, and they often feel embarrassed about it. They want someone discreet, safe around kids and pets, and effective the first time. Reviews that say "the ants were gone in a week, the tech explained what he used and that it was safe for our dog" are exactly what the next customer looks for. ${RANK()} also counts reviews in local ranking, so more steady reviews help you show up for "pest control near me".</p>

<h2>Recurring plans: how often should you ask?</h2>
<p>Asking at every quarterly or monthly visit annoys people and makes your requests easy to ignore. A simple rule:</p>
<table>
<thead><tr><th>Customer type</th><th>When to ask</th><th>How often</th></tr></thead>
<tbody>
<tr><td>New quarterly or monthly plan</td><td>After the second visit, once activity has clearly dropped</td><td>Then no more than once a year</td></tr>
<tr><td>One-time treatment (ants, wasps, roaches)</td><td>After the follow-up visit or call confirms it worked</td><td>Once</td></tr>
<tr><td>Termite treatment</td><td>After the treatment is finished and the paperwork is explained</td><td>Once, then at renewal if they never reviewed</td></tr>
<tr><td>Rodent exclusion</td><td>After the last trap check shows no activity</td><td>Once</td></tr>
<tr><td>Bed bugs</td><td>After the follow-up inspection, with a gentle, optional ask</td><td>Once</td></tr>
<tr><td>Mosquito or seasonal service</td><td>Mid-season, after a visit where the yard is clearly better</td><td>Once a season</td></tr>
</tbody>
</table>
<p>Most routing software can flag a visit or tag a customer. Use that so a request goes out on the second service, not every service.</p>

<h2>How many reviews can a recurring route bring in? A worked example</h2>
<p>A recurring customer base is a steady review source if you spread the asks across the year. Assumptions you can swap: 400 customers on recurring plans, 30 new one-time jobs a month, each recurring customer asked once a year (about 33 a month), and 1 in 5 asked customers leaving a review.</p>
<table>
<thead><tr><th>Approach</th><th>Requests a month</th><th>Reviews a month</th><th>What customers feel</th></tr></thead>
<tbody>
<tr><td>One-time jobs only</td><td>30</td><td>6</td><td>Fine</td></tr>
<tr><td>One-time jobs plus recurring customers once a year</td><td>63</td><td>About 12</td><td>Fine: one ask a year</td></tr>
<tr><td>Ask at every recurring visit</td><td>Hundreds</td><td>A spike, then requests get ignored</td><td>Annoyed, and less likely to review</td></tr>
</tbody>
</table>
<p>The rates are assumptions, not results. Spreading the asks gives you new reviews every month, and recent reviews are what the next customer looks at first.</p>
<div class="callout"><p>"Hi Maria, it's Jake from Shield Pest. Glad the ants have settled down since the last visit. If you have a minute, a Google review helps neighbors find a pest company they can trust: [link]. Thanks! – Jake"</p></div>
<p>Find your direct link under <em>Ask for reviews</em> in your Google Business Profile, or use our ${A("/tools/google-review-link-generator", "review link generator")}.</p>

<h2>Respect privacy</h2>
<p>Some customers will happily review an ant treatment but won't want the world to know they had bed bugs or mice. Keep requests for those jobs low-key and optional, and never mention the pest or the address in your reply. "Thanks for trusting us, glad everything's back to normal" is enough.</p>

<h2>Google review monitoring for pest control</h2>
<p>Monitoring means you know about a new review the day it's posted, not three weeks later. You don't need paid software for the basics: in your Business Profile, open the notifications settings and turn on <em>Customer activity</em>, which per ${NOTIFY()} alerts you when customers leave new reviews or add photos. Then set a time each week to reply. Paid tools add dashboards and other review sites, which help companies with several branches.</p>

<h2>Pest control seasons and review timing</h2>
<ul>
<li><strong>Spring:</strong> ants and termite swarms bring new customers. Ask them after their second visit.</li>
<li><strong>Summer:</strong> mosquitoes, wasps and stinging insects. Fast, visible wins, so ask soon after.</li>
<li><strong>Fall and winter:</strong> rodents move indoors. Ask after the trap checks are clean. Slower months are also a good time to ask long-time plan customers who never reviewed. Here's ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers")}.</li>
</ul>

<h2>Pest control software and review requests</h2>
<p>Many pest control companies run FieldRoutes, PestPac or GorillaDesk, and smaller ones often use Jobber. Check whether yours can send a Google review request by text and whether you can choose which visit triggers it. If it can only send after every visit, turn it off and trigger it another way, or recurring customers will get asked every month. Our ${A("/guides/best-crm-for-pest-control", "best CRM for pest control")} guide explains how these tools fit with a marketing CRM.</p>

<h2>DIY vs review software vs a Google review service for pest control</h2>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Handles the "which visit" problem?</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>DIY: techs text the link</td><td>Free</td><td>Only if techs remember who was already asked</td><td>One- or two-truck operations</td></tr>
<tr><td>Routing software's built-in requests</td><td>Depends on plan</td><td>Sometimes. Check the trigger settings</td><td>Companies whose software lets them pick the visit</td></tr>
<tr><td>Standalone review software</td><td>${NICEJOB()} and ${GATHERUP()} listed from about $95 to $99 a month; ${BIRDEYE()} and ${PODIUM()} were quote-based (checked November 27, 2026)</td><td>Usually, with setup</td><td>Companies with an office manager to run it</td></tr>
<tr><td>Done-for-you review service</td><td>Monthly fee</td><td>Yes, the service sets the rule for you</td><td>Owners who want it handled</td></tr>
</tbody>
</table>
<p>More options in ${A("/guides/best-review-management-software-for-contractors", "the best review management software for contractors")}. For setup fees, per-location pricing and cost per review, see ${A("/guides/review-management-cost", "what review management costs")}.</p>

<h2>How to reply to pest control reviews</h2>
<p>Reply to every review. ${REPLY()} says the reviewer is notified and can still update their review after you reply.</p>
<ul>
<li><strong>Good reviews:</strong> thank them and mention the service, not the pest if it's a sensitive one. "Thanks, Ken. Glad the quarterly plan is keeping things quiet."</li>
<li><strong>"They came back":</strong> pests returning is the most common complaint. Explain that some problems take more than one visit, and offer a free re-service if your plan includes one.</li>
<li><strong>Safety worries:</strong> say what you do to keep kids and pets safe and offer to go over the products by phone.</li>
<li><strong>Fake or wrong company:</strong> ${REPORT()} if it breaks Google's rules. Negative reviews aren't removed for being negative.</li>
</ul>
<p>See our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>A 15-minute weekly routine for pest control</h2>
<ol>
<li>Check which customers hit their second visit this week, and make sure each got one request.</li>
<li>Send one reminder after three days.</li>
<li>Reply to every new review flagged by your notifications.</li>
<li>Compare your review count and newest review date with the top three pest companies near you.</li>
<li>Share reviews that name a tech at the morning route meeting.</li>
</ol>

<h2>Stay inside Google's rules</h2>
<p>${POLICY()} bans review gating, discounts or free services for reviews, and self-reviews. A "free month for a 5-star review" breaks it. Ask everyone the same way.</p>

<h2>What we do for pest control companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} ${CONNECT}</p>
<p>See ${A("/marketing/pest-control/review-generation", "review generation for pest control")}, ${A("/marketing/pest-control/missed-call-text-back", "missed-call text-back for pest control")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")}. Prices are on our ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["When should a pest control company ask for a review?", "After the visit where the problem is clearly solved, which is often the second service on a new plan. For one-time jobs, ask once the follow-up confirms it worked."],
      ["How often should I ask recurring customers for reviews?", "No more than about once a year. Asking at every visit annoys customers and makes your requests easy to ignore."],
      ["How do I monitor Google reviews for my pest control company?", "Turn on Customer activity notifications in your Google Business Profile settings, which alert you to new reviews and photos. Then set a weekly time to reply. Paid tools add dashboards for several locations."],
      ["What does a Google review service for pest control do?", "It sends review requests at the right visit, follows up once, replies to every review and watches for new ones, so your techs and office don't have to."],
      ["Should I mention bed bugs or mice in my reply?", "No. Keep replies general so you don't reveal what the customer was dealing with. Thank them and say you're glad things are back to normal."],
      ["Can I give a free month of service for a review?", "No. Google's policy bans incentives for reviews. Ask every customer the same way."],
      ["How much does review management cost for a pest control company?", "From $0 if techs text the link, to about $95 to $124 a month for self-serve review tools with published prices (checked November 27, 2026), with per-location pricing on some. Done-for-you services charge a monthly fee. Compare cost per review, not price per month."],
      ["How many reviews can a pest control company get from recurring customers?", "Asking each recurring customer once a year spreads requests across every month. With 400 recurring customers that's about 33 asks a month on top of one-time jobs; at 1 in 5, about 6 or 7 extra reviews a month (a planning assumption, not a promise)."],
    ],
  },

  // ---------------------------------------------------------------- 6. Garage door
  {
    slug: "garage-door-reputation-management",
    path: "/guides/garage-door-reputation-management",
    title: "Garage Door Reputation Management: Reviews & Fake Listings",
    description: "Online reputation management for garage door services: real Google reviews, replies, copycat listings, what it costs and a 10-minute self-check.",
    h1: "Garage door reputation management: online reviews, replies and fake listings",
    lede: "Reputation management for garage door services means building a Google profile homeowners can trust: a steady stream of real reviews from every job, replies to all of them, accurate details and an eye out for anyone using your name. It matters more in garage doors than most trades, because the category has a long history of fake and hijacked Google Maps listings. Here's what's going on and how real reviews help you win the call.",
    eyebrow: "Garage door reputation", readMinutes: 12, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want your garage door reputation handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask every customer for a Google review before the tech leaves the driveway, using your direct review link so it lands on your real profile. Reply to every review, keep your name, phone and hours identical everywhere, search your own business name each month for copycats, and report fake listings to Google. Never fight spam with spam.</p></div>

<p>Online reputation management for a garage door company comes down to four jobs: <strong>get real reviews</strong> from every job, <strong>reply</strong> to all of them, <strong>keep your profile accurate</strong>, and <strong>watch for fakes</strong> that use your name or steal your calls. The first two build trust. The last two protect it.</p>

<h2>A 10-minute garage door reputation check</h2>
<p>Before you buy software or hire anyone, look at your business the way a homeowner with a stuck door does. Open Google Maps on your phone, search "garage door repair" plus your town, then search your own business name. Score yourself:</p>
<table>
<thead><tr><th>Check</th><th>Good sign</th><th>Warning sign</th></tr></thead>
<tbody>
<tr><td>Newest review</td><td>This week or last</td><td>Older than a month. Homeowners read that as "slow" or "closed".</td></tr>
<tr><td>Review count vs the top 3 near you</td><td>Within reach of the third one</td><td>Less than half of the third one</td></tr>
<tr><td>What reviews mention</td><td>Tech names, the job, "price matched the quote"</td><td>Only "great service", or nothing about price</td></tr>
<tr><td>Owner replies</td><td>Every review, including the bad ones</td><td>No replies, or the same copy-pasted line</td></tr>
<tr><td>Searching your own name</td><td>Only your listing shows</td><td>A second listing with a similar name, your photos or your reviews</td></tr>
<tr><td>Name, phone and hours</td><td>The same on Google, your website, trucks and invoices</td><td>An old number or a different name anywhere</td></tr>
<tr><td>Photos</td><td>Branded trucks, uniforms, finished doors in local neighborhoods</td><td>Stock photos or none at all</td></tr>
</tbody>
</table>
<p>Two or more warning signs is normal for a busy shop. Fix the copycat and name problems first, because they cost you calls today, then build the review flow below. Want an outside view? Our ${A("/free-google-maps-audit", "free Google Maps audit")} compares you with the companies that show up above you.</p>

<h2>Why garage door companies have a fake-listing problem</h2>
<p>Garage door repair is an urgent job. A broken spring traps the car, the homeowner needs someone today, and they call whoever looks right on Google Maps. That urgency makes the trade a target for scammers.</p>
<ul>
<li>${WSJ()} estimated about 11 million fake business listings on Google Maps. Its lead example was a Virginia homeowner whose garage door repairman had hijacked a real company's name on Maps and listed his own number.</li>
<li>In March 2025, ${CBS()} reported that Google sued a network it said created and sold fake Maps profiles for urgent services, and removed more than 10,000 of them. Calls were rerouted to the scammers, who then charged far more than quoted.</li>
<li>${G_TRUST()} that it removed or blocked more than 12 million fake Business Profiles in 2024.</li>
<li>Google requires ${ADV_VERIFY()} for garage door services in the United States before they can run Google Ads or Local Services Ads, and its ${LSA_SCREEN()} say garage door providers get an extra level of screening.</li>
</ul>
<p>For an honest garage door company, that means two things. Homeowners are wary, so they look harder at reviews. And you may be competing on the map with listings that aren't real businesses at all.</p>

<h2>How real reviews help you win against fake listings</h2>
<p>Fake listings can copy a name and a logo. What they struggle to fake is years of real customers describing real jobs. Wary homeowners look for:</p>
<ul>
<li><strong>A steady history:</strong> reviews every month going back years, not 40 five-stars in one week.</li>
<li><strong>Tech names and details:</strong> "Marcus replaced both torsion springs, showed me the old ones, and the price matched the quote."</li>
<li><strong>Owner replies:</strong> a real person answering every review, including the bad ones.</li>
<li><strong>Real photos:</strong> branded trucks, uniforms and finished doors in local neighborhoods.</li>
<li><strong>Price honesty:</strong> since price gouging is the scam homeowners fear most, reviews that say "price was what they quoted on the phone" are gold.</li>
</ul>
<p>Reviews also help your ranking. ${RANK()} lists review count and score as part of local ranking.</p>

<h2>When to ask, by type of garage door job</h2>
<table>
<thead><tr><th>Job</th><th>When to ask</th><th>What good reviews mention</th></tr></thead>
<tbody>
<tr><td>Broken spring</td><td>Before the tech leaves the driveway</td><td>Speed, the quoted price held</td></tr>
<tr><td>Opener repair or replacement</td><td>After the tech sets up the remotes and app with the customer</td><td>Walkthrough, quiet new opener</td></tr>
<tr><td>Door off track or cable snapped</td><td>Same visit</td><td>Safety, calm explanation</td></tr>
<tr><td>New garage door install</td><td>After the install and final walkthrough</td><td>How the door looks, cleanup, haul-away</td></tr>
<tr><td>Tune-up or safety check</td><td>Same day</td><td>Honest advice, no hard sell</td></tr>
<tr><td>Commercial overhead door</td><td>After sign-off, to the facility contact</td><td>Downtime kept short</td></tr>
</tbody>
</table>
<p>Most garage door jobs are done in one visit, so the best moment is right there in the driveway, while the customer is opening and closing the door with a smile. The tech can hand over a review card or the customer gets a text before the truck leaves.</p>
<div class="callout"><p>"Hi Tom, thanks for having Marcus out to replace your spring today. If you have a minute, a Google review helps other homeowners find a real, local garage door company: [link]. – Steve, Valley Door Co."</p></div>

<h2>Make sure reviews land on your real profile</h2>
<p>If a customer searches your name later to leave a review, they might tap a copycat listing with a similar name. Avoid that by always sending your direct review link (under <em>Ask for reviews</em> in your Business Profile, or from our ${A("/tools/google-review-link-generator", "review link generator")}), or by using a review card or QR code. See ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Protect your listing from copycats</h2>
<ol>
<li><strong>Keep your details identical everywhere:</strong> the same business name, phone and website on Google, your trucks, invoices and website.</li>
<li><strong>Search your own business name every month</strong> on Google Maps. Look for listings using your name, photos or reviews.</li>
<li><strong>Report fakes:</strong> you can ${MAPS_REPORT()} as fake or spam. Keep screenshots and the listing link. Report only listings you know are fake, not real competitors you dislike. Copycats and fraud with a name, phone or website go on Google's Business Redressal Complaint form; our <a href="/guides/report-fake-listings-on-google-maps">guide to reporting fake listings on Google Maps</a> shows which route fits which problem and what proof to send.</li>
<li><strong>Never fight spam with spam.</strong> Adding keywords to your business name or making a second listing breaks Google's rules and can get your real profile suspended. If that's already happened, read ${A("/guides/google-business-profile-suspended", "what to do if your profile is suspended")}.</li>
<li><strong>Watch for fake reviews on your own profile</strong> and report any that break the rules. Our ${A("/guides/how-to-remove-fake-google-reviews", "guide to removing fake Google reviews")} walks through it.</li>
</ol>

<h2>When a copycat uses your name or your reviews</h2>
<p>A homeowner leaves a one-star review saying your tech never showed, and you have no record of them. A listing with almost your name appears a mile away. Here's the order to work in:</p>
<ol>
<li><strong>Collect proof first.</strong> Screenshot the copycat listing, its phone number, its address and the link. Call the number and note how they answer. Save any invoice or text a confused customer sends you.</li>
<li><strong>Report the listing.</strong> On Google Maps, open the listing and ${MAPS_REPORT("suggest an edit or report it as fake or spam")}. Do it from your own Google account and stick to facts you can show.</li>
<li><strong>Report reviews that aren't your customers.</strong> If a review describes a job you didn't do, ${REPORT()} as off-topic or conflict of interest, and reply calmly with your real phone number so the next reader knows who you are.</li>
<li><strong>Tell your customers how to find you.</strong> Put your exact Google profile link on invoices, review cards and your website, so people stop landing on the copycat.</li>
<li><strong>Escalate if it keeps happening.</strong> If a listing keeps coming back, or someone has taken over your own profile, use the ${A("https://support.google.com/business/gethelp", "Business Profile help center")} to contact Google support with your proof.</li>
</ol>
<p>What not to do: don't post fake reviews on the copycat, don't add "Garage Door Repair" to your business name to outrank it, and don't create a second listing "just in case". Each of those breaks Google's rules and puts your real profile at risk.</p>

<h2>Garage door software and review requests</h2>
<p>Garage door companies commonly run Housecall Pro, ServiceTitan or Workiz. Volume is high and jobs are fast, so the request should fire automatically when the tech closes the job. ${HCP()} listed review management on all plans, and ${ST_REP()} was part of the quote-based Marketing Pro (both as listed on November 27, 2026). For Workiz, see ${A("/guides/workiz-google-reviews", "Workiz Google reviews")}. Our ${A("/guides/best-crm-for-garage-door-companies", "best CRM for garage door companies")} guide covers the wider setup.</p>

<h2>DIY vs reputation software vs done-for-you</h2>
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Covers</th><th>Fits</th></tr></thead>
<tbody>
<tr><td>DIY</td><td>Free</td><td>Asking and replying, if you keep it up</td><td>Owner-operators with one truck</td></tr>
<tr><td>Job software's built-in requests</td><td>Included or add-on, by plan</td><td>Automatic asks; you reply and watch for fakes</td><td>Shops already on Housecall Pro, ServiceTitan or Workiz</td></tr>
<tr><td>Reputation management software</td><td>${NICEJOB()} and ${GATHERUP()} listed from about $95 to $99 a month; ${BIRDEYE()} and ${PODIUM()} were quote-based (checked November 27, 2026)</td><td>Requests, dashboards, more sites</td><td>Multi-truck shops with an office manager</td></tr>
<tr><td>Done-for-you</td><td>Monthly fee</td><td>Requests, follow-ups, replies</td><td>Owners who'd rather be on jobs</td></tr>
</tbody>
</table>

<h2>What garage door reputation management costs</h2>
<p>There are four ways to pay for it. Figures below were read on each vendor's own pricing page on November 27, 2026.</p>
<table>
<thead><tr><th>Option</th><th>What you pay</th><th>Your time each week</th></tr></thead>
<tbody>
<tr><td>Do it yourself</td><td>Free</td><td>1 to 3 hours, if you keep it up</td></tr>
<tr><td>Review tools inside your job software</td><td>Included or an add-on, depending on your plan</td><td>About an hour for replies and copycat checks</td></tr>
<tr><td>Self-serve review software</td><td>About $95 to $124 a month for the tools that publish prices; ${BIRDEYE()}, ${PODIUM()} and ${PULSEM()} were quote-based</td><td>30 to 60 minutes for replies</td></tr>
<tr><td>Done-for-you review management</td><td>Ours is {{PRICE:reviews}}</td><td>A few minutes to read the monthly report</td></tr>
</tbody>
</table>
<p>Judge it by cost per review, not monthly price. A garage door shop doing 80 jobs a month that turns 1 in 4 into a Google review gets about 20 reviews a month. The full breakdown, with setup fees and annual contracts, is in ${A("/guides/review-management-cost", "what review management costs")}.</p>

<h2>Replying to garage door reviews</h2>
<p>Reply to every review. ${REPLY()} says the reviewer is notified and can update their review afterwards.</p>
<ul>
<li><strong>Good reviews:</strong> thank them and name the tech and job. "Thanks, Janet. Glad Marcus got the door running before your morning commute."</li>
<li><strong>"The price went up":</strong> explain briefly how you quote (for example, by phone, then confirmed on site before work starts) and offer to go through the invoice by phone.</li>
<li><strong>"You never came" from someone not in your records:</strong> they may have called a fake listing using a similar name. Say politely that you can't find their job, give your real phone number, and ${REPORT()} if it's not your customer.</li>
<li><strong>"They tried to upsell me":</strong> a common garage door complaint, often about replacing both springs when one broke, or a new opener instead of a repair. Explain the reason in one plain sentence, show it was the customer's choice, and offer to talk. Never argue in public.</li>
<li><strong>A review clearly meant for another company:</strong> if it names a tech, a truck or a price you don't recognize, reply that you think they may be describing a different company with a similar name, give your exact business name and number, and report it as off-topic. Readers comparing you will see you handled it calmly.</li>
</ul>
<div class="callout"><p>"Thanks for the honest feedback, Greg. When one torsion spring breaks, the other is usually the same age and close behind, so we offer to replace both and save you a second visit. That's always your choice, and we're happy to replace just the broken one. If anything felt pushy, I want to hear about it: please call me at the shop. – Steve, owner"</p></div>
<p>More wording in our ${A("/tools/review-response-templates", "review response templates")}.</p>

<h2>A 15-minute weekly reputation routine</h2>
<ol>
<li>Check every job closed this week got a review request.</li>
<li>Send one reminder after two or three days.</li>
<li>Reply to every new review.</li>
<li>Once a month, search your business name on Google Maps and report any copycats.</li>
<li>Compare your review count and newest review date with the top three garage door companies near you.</li>
</ol>

<h2>Stay inside the rules</h2>
<p>${POLICY()} bans review gating, incentives and self-reviews. In a category Google watches closely, breaking these rules is riskier than ever.</p>

<h2>What we do for garage door companies</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call, you talk to an owner. ${OURS} We also manage Google Business Profiles in our Starter package and up. ${CONNECT}</p>
<p>See ${A("/marketing/garage-door-repair/review-generation", "review generation for garage door companies")} and ${A("/marketing/garage-door-repair/google-business-profile", "Google Business Profile management for garage door companies")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see who you're up against on the map.</p>
`,
    faq: [
      ["What is reputation management for garage door services?", "It's getting real Google reviews from every job, replying to all of them, keeping your Google profile accurate and watching for fake listings that use your name. In garage doors, the last part matters more than in most trades."],
      ["Why are there so many fake garage door listings on Google Maps?", "Garage door repair is urgent, so scammers target it with fake or hijacked listings that reroute calls. A 2019 Wall Street Journal investigation led with a garage door example, and Google requires extra verification for garage door services that advertise with it."],
      ["How do real reviews help against fake listings?", "Fake listings can copy a name, but not years of real customers naming your techs and describing fair prices. Wary homeowners look for a steady review history and owner replies."],
      ["How do I report a fake garage door listing?", "Open the listing, tap Suggest an edit, choose Place is closed or not here, then Offensive, harmful, or misleading. If it copies your name or uses a fraudulent phone number or website, or you've found several, use Google's Business Redressal Complaint form with screenshots and the Maps link for each listing. Google won't send status updates, so check back in about two weeks."],
      ["When should a garage door company ask for a review?", "Before the tech leaves the driveway, while the customer is testing the fixed door. Use your direct review link so the review lands on your real profile."],
      ["Should I add keywords to my business name to compete?", "No. Google's guidelines require your real business name, and keyword-stuffed names can get your profile suspended."],
      ["How much does reputation management cost for a garage door company?", "Doing it yourself is free but takes 1 to 3 hours a week. Self-serve review software that publishes prices listed about $95 to $124 a month in November 2026, and some platforms are quote-based. Done-for-you services charge a monthly fee and do the asking and replying for you."],
      ["How should a garage door company reply to an \"upsell\" complaint?", "Calmly and briefly. Explain the reason for the recommendation in one plain sentence, such as replacing both springs because they wear out together, make clear it was the customer's choice, and invite them to call you. Don't argue the details in public."],
      ["What do I do if a fake listing is stealing my reviews or calls?", "Screenshot the listing, its number and link, report it on Google Maps as fake or spam, report any reviews from people who weren't your customers, and put your exact Google profile link on invoices and review cards so customers land on the real you."],
    ],
  },
];
