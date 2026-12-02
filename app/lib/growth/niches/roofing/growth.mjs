// Roofing niche, cluster "growth" (writer E, added 2026-12-01).
// Get more leads: marketing agencies, ads, lead sellers, budgets, storm marketing, hiring.
// Rules for every niche file: app/lib/growth/niches/PLAYBOOK.md. Check with: node scripts/check-niche.mjs roofing
//
// Problem: "You're paying for marketing and leads that don't turn into roofs."
// Pages: /guides/roofing-marketing-ideas, roofing-marketing-budget, roofing-lead-generation-companies,
// google-local-services-ads-for-roofers, google-ads-for-roofers, facebook-ads-for-roofers,
// storm-damage-roofing-marketing; trade pages /marketing/roofing/maintenance-plans and /marketing/roofing/hiring-pages.
// The agency-choice page is /guides/roofing-marketing-company (guidesGsc9.mjs), updated in the same pass.
//
// Sources read 2026-12-01 (dates of each source noted in the text):
// Google Local Services help: getting started (roofers listed), business screening and verification requirements (US,
// roofing row), Google Verified badge, how leads are charged, ad ranking, reviews and ratings, lead credits; Google
// Ads help: LSA move into Performance Max (roofing in the August 2026 phase); Google Ads policy: local services
// (advanced verification for locksmiths and garage doors only in the US); Google's agency transparency rules.
// Meta: Advertising Standards (special ad categories for US housing ads) and the Marketing API special ad category
// page (15-mile radius, no ZIP targeting, fixed ages, no gender, no lookalikes). Meta's help-center article itself
// did not load; the "housing repairs" example comes from third-party copies of it, and the text says so.
// Lead sellers, from their own pages or their search listings where the site blocked automated reading: Angi help
// center (reused from guides9.mjs, read November 2026), Thumbtack pro page and help center (same), Modernize pro
// pages, Networx pro pages and help center, Porch pro pages and lead credit policy. FTC 2023 HomeAdvisor order.
// Texas Department of Insurance on deductible waivers; FTC Cooling-Off Rule; NOAA Storm Prediction Center storm
// reports; NRCA residential roof maintenance bulletin; SBA Ascent marketing-plan tool; Google job posting docs.
// Reused benchmark figures already verified on the site in November 2026: Hook Agency 2026 cost guide, LocaliQ home
// services search benchmarks (roofing median $228.15 per lead), LocaliQ/WordStream Facebook benchmarks (Sept 2026),
// 99 Calls Q1 2026 LSA report (roofing $65.80 per lead).
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Ads managed only on the Partner package, spend billed separately.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google
const LSA_START = (t = "Google's Local Services Ads help") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const LSA_SCREENING = (t = "Google's screening and verification requirements") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_VERIFIED = (t = "Google's Google Verified badge page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585?hl=en", t);
const LSA_LEADS = (t = "Google's page on charged leads") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews and ratings page") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit rules") => A("https://support.google.com/localservices/answer/15100654", t);
const G_ADS_LOCAL = (t = "Google's local services ad policy") => A("https://support.google.com/adspolicy/answer/13527633?hl=en", t);
const G_TRANSPARENCY = (t = "Google's transparency rules for agencies") => A("https://support.google.com/adspolicy/answer/16489093?hl=en", t);
const G_JOBS = (t = "Google's job posting documentation") => A("https://developers.google.com/search/docs/appearance/structured-data/job-posting", t);
// Meta
const META_STANDARDS = (t = "Meta's Advertising Standards") => A("https://transparency.meta.com/policies/ad-standards/", t);
const META_SAC = (t = "Meta's special ad category documentation") => A("https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category", t);
const META_PRICING = (t = "Meta's ad pricing page") => A("https://www.facebook.com/business/ads/pricing", t);
// Benchmarks
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const LOCALIQ = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const LOCALIQ_FB = (t = "LocaliQ and WordStream's Facebook ad benchmarks") => A("https://localiq.com/blog/facebook-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const SBA_ASCENT = (t = "the SBA's marketing-plan worksheet") => A("https://ascent.sba.gov/13/bc/7879799d4c4d95e818d29fcd417d/strategic-marketing-6-2-marketing-plan-tool.pdf", t);
// Lead sellers
const ANGI_LEADS_FAQ = (t = "Angi's help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const FTC_HA = (t = "the FTC's 2023 order against HomeAdvisor") => A("https://www.ftc.gov/news-events/news/press-releases/2023/01/ftc-order-requires-homeadvisor-pay-72-million-stop-deceptively-marketing-its-leads-home-improvement", t);
const TT_PRO = (t = "Thumbtack's pro page") => A("https://www.thumbtack.com/pro", t);
const TT_REFUND = (t = "Thumbtack's refund policy") => A("https://help.thumbtack.com/article/refund-policy", t);
const MODERNIZE = (t = "Modernize's roofing leads page") => A("https://modernize.com/pros/roofing-leads", t);
const NETWORX = (t = "Networx's contractor pages") => A("https://www.networx.com/contractor-leads", t);
const NETWORX_PPL = (t = "Networx's help center") => A("https://help.networx.com/en/articles/6805058-pay-per-lead", t);
const PORCH = (t = "Porch's pro pages") => A("https://pro.porch.com/pro", t);
const PORCH_CREDIT = (t = "Porch's lead credit policy") => A("https://porch.com/pro/lead-credit-policy", t);
// Storms, insurance, maintenance
const TDI_DEDUCTIBLE = (t = "the Texas Department of Insurance") => A("https://www.tdi.texas.gov/tips/can-a-contractor-waive-my-deductible.html", t);
const FTC_COOLING = (t = "FTC's Cooling-Off Rule") => A("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);
const SPC = (t = "NOAA Storm Prediction Center storm reports") => A("https://www.spc.noaa.gov/climo/reports/", t);
const NRCA_MAINT = (t = "the National Roofing Contractors Association (NRCA)") => A("https://www.nrca.net/roofingguidelines/Library/Detail?id=7Lx3wAGm3rE%3D", t);

/** Guides served at /guides/<slug>. Same shape as every other guide (see app/lib/growth/index.ts, interface Guide). */
export const guides = [
  // ------------------------------------------------------------------------------------------------ marketing ideas
  {
    slug: "roofing-marketing-ideas",
    path: "/guides/roofing-marketing-ideas",
    title: "Roofing Marketing Ideas: What Works, by Cost and Goal",
    description: "Practical roofing marketing ideas grouped by cost and by goal: free fixes, low-cost wins, paid channels, storm prep and repeat work. No gimmicks.",
    h1: "Roofing marketing ideas, sorted by what they cost and what they fix",
    lede: "Most lists of roofing marketing ideas are fifty things with no order. A roofer with a thin calendar doesn't need fifty ideas. You need the three that fix the place where you're losing jobs right now, and you need to know which ones cost money and which ones only cost an hour.",
    eyebrow: "Roofing marketing", readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want us to pick your first three and run them?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the best roofing marketing ideas are mostly free: a complete Google Business Profile, a review request after every final walkthrough, photos of every job by town, a polite follow-up on every estimate and a note to the neighbors around each job. Paid channels (Local Services Ads, Google Ads, Facebook) work once those are in place. Pick ideas by the problem you have: not found, not chosen, not answered, not followed up, or no repeat work.</p></div>

<h2>Start from where you're losing jobs</h2>
<p>A roofing job passes through five gates: the homeowner finds you, picks you over the other names, reaches you, gets an inspection and an estimate, and signs. Marketing ideas only help at the gate where you're leaking. Spend a week counting before you spend a dollar:</p>
<ul>
<li><strong>Not found:</strong> few calls, and when you search "roofer near me" from a customer's street you're not in the top results on the map.</li>
<li><strong>Not chosen:</strong> people find you but hire someone with more, newer reviews and better photos.</li>
<li><strong>Not answered:</strong> calls hit voicemail while you're on a roof, and callers don't leave messages.</li>
<li><strong>Not followed up:</strong> inspections and estimates go out, then go quiet.</li>
<li><strong>No repeat work:</strong> past customers never hear from you again, so every job starts from zero.</li>
</ul>
<p>If you don't know which gate leaks, count for two weeks: calls, missed calls, inspections, estimates sent and signed. Our guide on <a href="/guides/how-to-track-lead-sources">how to track lead sources</a> shows a simple way.</p>

<h2>Free ideas: your time only</h2>
<ol>
<li><strong>Finish your Google Business Profile.</strong> Primary category Roofing contractor, every service you really do (replacement, repair, metal, flat, gutters, inspections), an honest service area, real hours. See <a href="/guides/roofing-google-business-profile">Google Business Profile for roofers</a>.</li>
<li><strong>Ask every customer for a Google review</strong> the day of the final walkthrough, by text with a direct link. Ask everyone, not just the happy ones.</li>
<li><strong>Reply to every review</strong>, good and bad, in a calm sentence or two that names the job.</li>
<li><strong>Photograph every job</strong>: before, during and after, with the town in the file name and caption. Post one a week to your Google profile.</li>
<li><strong>Write a two-line text for missed calls</strong> and send it by hand until it's automated. Copy one from our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</li>
<li><strong>Follow up every estimate</strong> at about day 2, 7, 14 and 30, each with something new: a similar roof you did, a warranty answer, a financing option.</li>
<li><strong>Knock on the neighbors' doors before you start</strong> with a note: dates, noise, your number. It's courtesy, and it's the best-targeted marketing you'll ever do.</li>
<li><strong>Ask for the yard sign</strong> with the owner's OK, and put a QR code on it that opens your reviews.</li>
<li><strong>Say "you don't need a roof yet"</strong> when it's true. Honest inspection reports get shared and remembered.</li>
<li><strong>Get listed where homeowners check you</strong>: your Better Business Bureau profile if you have one, your state license lookup, your manufacturer's contractor locator if you hold a certification.</li>
</ol>

<h2>Low-cost ideas</h2>
<ol>
<li><strong>A real website page for each service and each main town</strong>, written for homeowners, with your own photos and an honest price range. More in <a href="/guides/roofing-seo">roofing SEO</a>.</li>
<li><strong>Review cards or NFC tags</strong> your crew hands over at the walkthrough.</li>
<li><strong>Truck and trailer lettering</strong> with one phone number you'll keep for years.</li>
<li><strong>Missed-call text-back</strong>, so every call you miss gets a text in seconds.</li>
<li><strong>Online inspection booking</strong> that asks for the address, roof age and a photo from the ground.</li>
<li><strong>A one-page inspection report template</strong> with photos, what's urgent, what can wait and a price range. It closes jobs and gets forwarded to spouses.</li>
<li><strong>Thank-you cards with a referral line</strong>, sent a few weeks after the job, once the neighbors have noticed the new roof.</li>
<li><strong>Gutter and pre-winter check reminders</strong> to past customers who agreed to hear from you.</li>
</ol>

<h2>Paid ideas</h2>
<p>These cost real money every month and pay back only when the free side is working. Test one at a time, with a tracked number and a fixed budget.</p>
<table>
<thead><tr><th>Channel</th><th>Best for</th><th>Weak for</th><th>Read first</th></tr></thead>
<tbody>
<tr><td>Google Local Services Ads</td><td>Repair and replacement searches, pay per lead</td><td>Roofers who can't answer during the day</td><td><a href="/guides/google-local-services-ads-for-roofers">LSA for roofers</a></td></tr>
<tr><td>Google search ads</td><td>Specific searches: metal roofs, flat roofs, commercial, a town you're entering</td><td>Small budgets, since roofing clicks are expensive</td><td><a href="/guides/google-ads-for-roofers">Google Ads for roofers</a></td></tr>
<tr><td>Facebook and Instagram ads</td><td>Retargeting people who priced a roof, seasonal and financing offers</td><td>Urgent leaks, where people search Google</td><td><a href="/guides/facebook-ads-for-roofers">Facebook ads for roofers</a></td></tr>
<tr><td>Bought leads</td><td>Filling spare sales capacity quickly</td><td>Building anything you keep</td><td><a href="/guides/roofing-lead-generation-companies">Roofing lead companies</a></td></tr>
<tr><td>Direct mail and door hangers</td><td>The streets around a finished job</td><td>Whole-city blasts</td><td>Check local no-soliciting rules</td></tr>
<tr><td>Canvassing teams</td><td>Neighborhoods after a confirmed storm, where it's allowed</td><td>Places with permit rules you haven't checked</td><td><a href="/guides/roofing-canvassing-apps">Canvassing apps</a></td></tr>
</tbody>
</table>

<h2>Storm-season ideas</h2>
<ul>
<li><strong>Write your storm plan before the storm.</strong> Who answers calls, which past customers you check on first, what the text says, how many inspections a day you can really do.</li>
<li><strong>Check on past customers in the hit area first.</strong> They trust you, and they'll tell neighbors.</li>
<li><strong>Post a calm update on your Google profile</strong>: you're inspecting in these towns, here's how to book.</li>
<li><strong>Never promise insurance will pay</strong>, and don't offer to cover deductibles. The full playbook is in <a href="/guides/storm-damage-roofing-marketing">storm damage roofing marketing</a>.</li>
</ul>

<h2>Repeat and referral ideas</h2>
<p>A roof lasts decades, so repeat revenue has to come from somewhere other than the next roof.</p>
<ul>
<li><strong>A roof maintenance or inspection plan</strong> with gutter cleaning, sold after the job. See <a href="/marketing/roofing/maintenance-plans">roof maintenance plans</a>.</li>
<li><strong>Seasonal texts and emails</strong> to past customers who said yes: gutters in fall, a check after a real storm. See <a href="/marketing/roofing/email-sms-campaigns">email and text campaigns for roofers</a>.</li>
<li><strong>A referral thank-you</strong> to customers whose friends hire you. Never tie a reward to a review.</li>
<li><strong>A win-back message</strong> to old estimates that never signed. Some are ready now. Wording in <a href="/guides/win-back-past-customers">win back past customers</a>.</li>
<li><strong>Warranty registration reminders</strong>, which give you a reason to be in touch that isn't a sales pitch.</li>
</ul>

<h2>Ideas by goal: the first three to try</h2>
<table>
<thead><tr><th>Your problem</th><th>Try these first</th></tr></thead>
<tbody>
<tr><td>Not found on Google</td><td>Complete the Google profile, weekly job photos by town, one page per service and town</td></tr>
<tr><td>Found but not chosen</td><td>Review request after every job, replies to every review, honest price ranges on your site</td></tr>
<tr><td>Calls not answered</td><td>Missed-call text-back, an answering plan for storm weeks, honest hours on Google</td></tr>
<tr><td>Estimates go quiet</td><td>A 30-day follow-up schedule, a same-day inspection report, financing explained up front</td></tr>
<tr><td>Slow months</td><td>Gutter and maintenance offers to past customers, old estimate win-backs, work on commercial relationships</td></tr>
<tr><td>Need volume fast</td><td>Local Services Ads with a fixed budget, neighbors of current jobs, a tested lead source with a spending cap</td></tr>
</tbody>
</table>

<h2>Roofing marketing mistakes that waste money</h2>
<ul>
<li><strong>Buying traffic before fixing answering.</strong> Paid leads that hit voicemail are money set on fire.</li>
<li><strong>Doing ten ideas at once.</strong> You can't tell which one worked. Run three for 60 days, then judge.</li>
<li><strong>Scare tactics after storms.</strong> "Your roof is failing" ads and fake urgency bring complaints, bad reviews and regulators.</li>
<li><strong>Judging by likes and clicks.</strong> Count inspections, estimates and signed roofs.</li>
<li><strong>Keyword-stuffed Google profile names.</strong> They break Google's rules and can get the profile suspended.</li>
<li><strong>Gating reviews</strong> (asking only happy customers). Google's review policy doesn't allow it, and it hides the feedback you need.</li>
</ul>
<p>For the step-by-step version focused on getting customers without buying shared leads, read <a href="/guides/how-to-get-more-roofing-customers">how to get more roofing customers</a>. For timing across the year, see the <a href="/guides/home-service-marketing-calendar">home-service marketing calendar</a>.</p>

<h2>How we can run this for you</h2>
<p>TableTurnerr is a small, owner-run team that sets up and runs the parts roofers don't have time for: the Google profile, review requests to every customer, missed-call text-back, AI answering for storm weeks, estimate follow-up and campaigns to past customers. We sell {{PRICE:plans}}. Google Ads and Local Services Ads are {{PRICE:ads}}. We don't promise rankings or a number of leads; we show you calls, inspections and reviews every month. Our roofing client <a href="/results/presidential-roofing">Presidential Roofing</a> went from 27 to 43 Google reviews in 20 days. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> or see <a href="/marketing/roofing">roofing marketing</a>.</p>
`,
    faq: [
      ["What is the best marketing for a roofing company?", "For most roofers, a complete Google Business Profile, steady Google reviews, fast answers to every call and long follow-up on estimates bring the most signed roofs for the least money. Paid ads work best once those are in place."],
      ["What are cheap roofing marketing ideas?", "Review requests after every job, weekly job photos on your Google profile, yard signs with the owner's OK, notes to the neighbors before you start, and a follow-up schedule for every estimate. They cost time, not money."],
      ["How do roofers get leads without paying for them?", "Work the streets around each job, ask every customer for a review and a referral, follow up old estimates, and keep your Google profile complete and active so you show up on the map."],
      ["Do door hangers work for roofers?", "They work best on the streets right around a finished or active job, where neighbors can see the work. City-wide drops usually don't pay. Check local no-soliciting and permit rules first."],
      ["Should a roofer advertise on Facebook?", "It can work for retargeting people who visited your site, seasonal and financing offers, and staying in front of past customers. It's weak for urgent leaks, where homeowners search Google instead."],
      ["How many marketing ideas should a roofer try at once?", "About three, chosen for the problem you actually have, run for around 60 days with tracking. More than that and you can't tell what worked."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ budget
  {
    slug: "roofing-marketing-budget",
    path: "/guides/roofing-marketing-budget",
    title: "Roofing Marketing Budget: How Much to Spend (2026)",
    description: "How much a roofing company should spend on marketing: percent-of-revenue benchmarks, cost per lead and cost per signed roof math, and a budget by stage.",
    h1: "How much should a roofing company spend on marketing?",
    lede: "Percent-of-revenue rules give you a ceiling, not a plan. Roofing has big tickets, long sales cycles and storm years that wreck averages, so the useful question is what you can afford to pay for one signed roof, and which channels come in under that number.",
    eyebrow: "Roofing marketing budget", readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want help working out your cost per signed roof?",
    content: `
<div class="callout"><p><strong>Short version:</strong> general small-business guidance from the SBA points to 7% to 8% of revenue for businesses under $5 million, and one home-service agency puts the range at 5% to 15%. For a roofer, a better method is to work backwards: decide what you can spend to win one signed roof (a share of the gross profit on an average job), multiply by your lead-to-signed rate, and that's the most you can pay per lead. Fund the channels that come in under that number, and judge them on a rolling 90 days.</p></div>

<h2>What the published benchmarks say</h2>
<p>There's no large, neutral survey of what roofing companies spend on marketing. Here's what we could verify, read December 1, 2026 unless noted. Use it as guardrails.</p>
<table>
<thead><tr><th>Source</th><th>Figure</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${SBA_ASCENT()}</td><td>7% to 8% of revenue for businesses under $5 million; 2% up to 20% when launching something new</td><td>General small-business advice, not roofing</td></tr>
<tr><td>${HOOK()} (2026 guide)</td><td>5% to 15% of revenue for home-service businesses</td><td>An agency's estimate</td></tr>
<tr><td>${LOCALIQ()}</td><td>$228.15 median cost per lead for roofing and gutter search ads (April 2024 to March 2025)</td><td>Search ads only, across many advertisers</td></tr>
<tr><td>${NINETY9()}</td><td>$65.80 per lead for roofing on Google Local Services Ads (January to March 2026)</td><td>One agency's client data</td></tr>
<tr><td>${HOOK()}</td><td>$80 to $160 per Local Services Ads lead for roofing</td><td>An agency's estimate</td></tr>
</tbody>
</table>
<p>The gap between those two lead costs is the whole budgeting story in roofing: the channel you pick changes your cost per lead several times over. That's why a flat percentage alone can't tell you whether your marketing works.</p>

<h2>Work backwards from one signed roof</h2>
<p>Three numbers decide your budget. You already have them in your job records:</p>
<ol>
<li><strong>Gross profit on an average job</strong>: the contract price minus materials, labor, dump fees and permits.</li>
<li><strong>The share of that profit you'll spend to win the job.</strong> There's no standard number. It's your call, and it should be lower if your overhead is high.</li>
<li><strong>Your lead-to-signed rate</strong>: out of every 100 leads, how many become signed contracts.</li>
</ol>
<p>Here's the math with <strong>example figures, not benchmarks</strong>. Put your own numbers in.</p>
<table>
<thead><tr><th>Step</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Average retail replacement</td><td>$14,000 (example)</td></tr>
<tr><td>Gross margin</td><td>30% (example), so $4,200 gross profit</td></tr>
<tr><td>Share you'll spend to win it</td><td>25% (example), so up to $1,050 per signed roof</td></tr>
<tr><td>Leads that book an inspection</td><td>60% (example)</td></tr>
<tr><td>Inspections that sign</td><td>30% (example), so 18 signed roofs per 100 leads</td></tr>
<tr><td>Most you can pay per lead</td><td>$1,050 x 18% = about $189</td></tr>
</tbody>
</table>
<p>With those example numbers, a $65.80 Local Services Ads lead fits easily, while a $228.15 search ad lead (the LocaliQ median) doesn't, unless your close rate is better or the jobs are bigger. That's not a rule about which channel is better. It's how to see which one pencils for <em>your</em> numbers.</p>

<h2>Your close rate changes the budget more than anything</h2>
<p>Same example job, same $1,050 per signed roof, different lead-to-signed rates:</p>
<table>
<thead><tr><th>Leads that end up signed</th><th>Most you can pay per lead</th></tr></thead>
<tbody>
<tr><td>10%</td><td>$105</td></tr>
<tr><td>18%</td><td>$189</td></tr>
<tr><td>25%</td><td>$263</td></tr>
</tbody>
</table>
<p>Answering every call, sending the inspection report the same day and following up for a month all raise that rate. They're the cheapest way to make every marketing dollar go further, which is why we fix them before we add traffic. See <a href="/guides/speed-to-lead-home-services">speed to lead</a>.</p>

<h2>A budget by stage</h2>
<p>These are working ranges from planning budgets with contractors, a rule of thumb rather than survey data.</p>
<table>
<thead><tr><th>Stage</th><th>Share of revenue</th><th>Where the money goes first</th></tr></thead>
<tbody>
<tr><td>New roofer or new market</td><td>10% to 15%</td><td>Google profile and first reviews, a real website, a tested paid channel (often Local Services Ads) to fill the calendar while the free side builds</td></tr>
<tr><td>Growing, adding crews</td><td>7% to 10%</td><td>Paid channels scaled only as far as you can answer and inspect, service and town pages, hiring pages, follow-up automation</td></tr>
<tr><td>Established, mostly referral and repeat</td><td>4% to 7%</td><td>Review flow, past customers, maintenance plans, brand in your core towns, selective ads for specific job types</td></tr>
</tbody>
</table>
<p>For the cross-trade version of these benchmarks, see <a href="/guides/how-much-should-contractors-spend-on-marketing">how much contractors should spend on marketing</a>.</p>

<h2>A worked monthly budget (example)</h2>
<p>An example roofer doing $2 million a year at 7% has $140,000 a year, about $11,700 a month. One way it could split, as an <strong>example only</strong>:</p>
<table>
<thead><tr><th>Line</th><th>Example monthly</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Answering, CRM, follow-up, reviews</td><td>A fixed monthly fee</td><td>Raises the close rate on everything else</td></tr>
<tr><td>Local Services Ads spend</td><td>$3,000</td><td>Pay per lead; capped weekly or daily</td></tr>
<tr><td>Google search ads spend</td><td>$3,000</td><td>Specific job types and towns only</td></tr>
<tr><td>Ad management</td><td>Agency or in-house time</td><td>${HOOK()} lists $500 to $2,500 a month for home-service ad management</td></tr>
<tr><td>Website, pages, photos</td><td>Part of a package or a set monthly amount</td><td>Builds what you keep</td></tr>
<tr><td>Yard signs, door hangers, print</td><td>$500</td><td>Streets around jobs</td></tr>
<tr><td>Reserve for storm weeks</td><td>Whatever is left</td><td>Spend only if you can answer and inspect the extra work</td></tr>
</tbody>
</table>

<h2>What counts as marketing cost</h2>
<p>To get an honest cost per signed roof, add everything that brings in a lead: ad spend, agency and software fees, bought leads, canvasser pay and commissions tied to finding jobs, signs and print, and the time your office spends on it. Leave out production costs. If you only count ad spend, every channel looks cheaper than it is.</p>

<h2>Storm years vs quiet years</h2>
<p>Storm years and quiet years can swing a roofer's revenue a long way. If you set the budget as a percentage of last year's storm revenue, you overspend in the quiet year. Set a base budget from your normal year, keep a reserve you release only when a confirmed storm hits your area and you have the crews to handle it, and keep the base going in quiet years. The roofers who disappear between storms have to rebuild trust every time.</p>

<h2>Retail and insurance work need separate budgets</h2>
<p>A retail replacement and an insurance replacement can be the same roof and still be different businesses. Retail jobs are won on trust, price clarity and financing, and the homeowner decides on their own schedule. Insurance jobs often wait on an adjuster, can stall for weeks and tend to arrive in bursts after storms. Their close rates, sales cycles and even margins differ, so one blended cost per signed roof hides which side your marketing is actually feeding.</p>
<p>Tag every lead as retail, insurance or repair the first time you talk to them, and run the backwards math separately for each. You may find that a channel that looks expensive overall is excellent for retail replacements, or that storm-week ads mostly bring insurance shoppers who collect several inspections. Then move money toward the side with the better return, instead of cutting a whole channel.</p>

<h2>A 15-minute monthly budget check</h2>
<ol>
<li>Total marketing cost last month, every line from the list above.</li>
<li>Leads, inspections, estimates and signed roofs, by source.</li>
<li>Cost per signed roof for the rolling 90 days, by source.</li>
<li>Missed calls and how long leads waited for a first reply.</li>
<li>One decision: which source gets more, which gets less, which gets paused.</li>
</ol>
<p>If you can't fill in step 2 by source, fixing tracking is the best money you'll spend this month.</p>

<h2>Budgeting mistakes roofers make</h2>
<ul>
<li><strong>Judging cost per lead instead of cost per signed roof.</strong> Cheap leads that never sign are expensive.</li>
<li><strong>Looking at one month.</strong> Roofing has inspections, adjusters and scheduling in between. Use a rolling 90 days.</li>
<li><strong>Raising spend when you can't answer.</strong> More leads into voicemail lowers your close rate and your rankings on Local Services Ads.</li>
<li><strong>Mixing retail and insurance jobs.</strong> They have different margins and close rates. Budget for each separately.</li>
<li><strong>No tracking per source.</strong> Give each channel its own number or form so you know what paid. Run yours through the <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> and the <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a>.</li>
</ul>

<h2>How we can help</h2>
<p>We'll look at your last few months of leads and signed jobs with you and show where the money is leaking. We sell {{PRICE:plans}}, so the system part of your budget is a fixed number you can plan around. Google Ads and Local Services Ads are {{PRICE:ads}}, so you always see the exact ad spend. For what agencies charge and how to compare them, see <a href="/guides/home-service-marketing-agency-cost">what a home-service marketing agency costs</a> and <a href="/guides/roofing-marketing-company">how to choose a roofing marketing company</a>. Or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["How much should a roofing company spend on marketing?", "SBA guidance points to 7% to 8% of revenue for small businesses, and home-service agencies quote 5% to 15%. A better method for roofers is to decide what you can spend to win one signed roof, then fund only the channels that come in under that cost."],
      ["What is a good cost per lead for roofing?", "It depends on your close rate and job size. Published figures run from about $65.80 per lead on Local Services Ads (99 Calls, Q1 2026) to a $228.15 median for roofing search ads (LocaliQ). Multiply what you can spend per signed roof by your lead-to-signed rate to find your ceiling."],
      ["How do I calculate cost per signed roof?", "Add every marketing cost for a period (ad spend, fees, bought leads, canvassing pay, print) and divide by the roofs signed from those leads in the same period. Use at least 90 days, because roofing jobs take weeks to close."],
      ["Should a new roofing company spend more on marketing?", "Usually yes, for a while: 10% to 15% of revenue is common as a working range while you build reviews and a Google profile. The share drops as referrals, reviews and repeat work start bringing jobs in."],
      ["Should I spend more on marketing after a hailstorm?", "Only if you can answer the extra calls and inspect within days. Keep a reserve for confirmed storms in your area, and keep your base budget running in quiet years so you don't vanish between storms."],
      ["Do canvassing costs count as marketing?", "Yes, for budgeting. Pay and commissions tied to finding jobs are part of what it costs to win a roof. Leave them out and canvassing looks free next to other channels."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ lead companies
  {
    slug: "roofing-lead-generation-companies",
    path: "/guides/roofing-lead-generation-companies",
    title: "Best Roofing Lead Generation Companies Compared (2026)",
    description: "Roofing lead generation companies compared: Angi, Thumbtack, Modernize, Networx, Porch and Google LSA, shared vs exclusive leads, and how to judge them.",
    h1: "Roofing lead generation companies: who sells what, and how to judge them",
    lede: "You paid for twenty roofing leads last month. Half didn't answer, four wanted a repair you don't do, three had already signed with someone faster, and one was a renter. Before you try the next lead company, it helps to know what each one actually sells and what a lead has to cost to be worth it.",
    eyebrow: "Roofing leads", readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want leads that come to you and nobody else?",
    content: `
<div class="callout"><p><strong>Short version:</strong> roofing lead companies sell either shared leads (the same homeowner sent to several roofers) or exclusive leads (sent to you alone, at a higher price). Angi matches each request with up to five pros, Networx with up to four, Thumbtack and Porch let you set budgets and pick job types, Modernize offers shared and exclusive options, and Google Local Services Ads charge per lead while the homeowner picks one business. None of them publishes a roofing price list you can rely on, so test each one on cost per signed roof, and put part of the budget into a lead flow you own.</p></div>

<h2>What you're actually buying</h2>
<p>"Roofing leads" covers several different products. Know which one is on the table before you compare prices.</p>
<table>
<thead><tr><th>Type</th><th>What it is</th><th>The catch</th></tr></thead>
<tbody>
<tr><td>Shared lead</td><td>A homeowner's request sent to several roofers at once</td><td>You're racing the others. The first good answer usually wins</td></tr>
<tr><td>Exclusive lead</td><td>A request sent to you alone</td><td>Costs more per lead; ask how "exclusive" is defined and for how long</td></tr>
<tr><td>Booked appointment</td><td>Someone else calls the homeowner and sets an inspection</td><td>Quality depends on the caller's script; check no-show rules and credits</td></tr>
<tr><td>Pay per call</td><td>You pay when a call lasts past a set length</td><td>Wrong-service calls still count unless the terms say otherwise</td></tr>
<tr><td>Pay per lead ads (Google LSA)</td><td>Google shows your ad and charges for valid leads</td><td>The homeowner chooses from a short list, so reviews and answering decide it</td></tr>
</tbody>
</table>
<p>The math behind shared vs exclusive is in our guide to <a href="/guides/exclusive-vs-shared-leads">exclusive vs shared leads</a>. This page is about roofing specifically: who sells roofing leads and how to judge them.</p>

<h2>The main roofing lead companies, as of December 2026</h2>
<p>Facts below come from each company's own pages or help center, read December 1, 2026 (Angi and Thumbtack details were read in November 2026). Some sites block automated reading, so a few details come from their own search listings; confirm current terms in writing before you sign. We list no prices that aren't published by the company itself.</p>
<table>
<thead><tr><th>Company</th><th>How it works for pros</th><th>Shared or exclusive</th><th>Pricing</th></tr></thead>
<tbody>
<tr><td>Angi (includes HomeAdvisor)</td><td>Homeowner requests become leads when you and the homeowner both show interest; subscription pros are billed monthly (${ANGI_LEADS_FAQ()})</td><td>Each request matched with no more than five pros</td><td>No public price list; set by task, location and demand</td></tr>
<tr><td>Thumbtack</td><td>Free to join, no membership fee (${TT_PRO()}); you pay when a customer contacts you or replies to you; weekly budget</td><td>Customers can contact several pros</td><td>You set lead prices within Thumbtack's range for the job; refunds requested within 45 days for listed reasons (${TT_REFUND()})</td></tr>
<tr><td>Modernize</td><td>Homeowners request quotes, Modernize confirms their details, then sends the lead to your phone, inbox or CRM (${MODERNIZE()})</td><td>Offers shared and exclusive options; its roofing page focuses on replacement leads</td><td>Custom program; no public roofing price list</td></tr>
<tr><td>Networx</td><td>Homeowners submit a project; prepaid budget that leads are deducted from (${NETWORX_PPL()})</td><td>Matches each buyer with up to four pros, per ${NETWORX()}; exclusive program costs more</td><td>Varies by category; credits for out-of-area leads, disconnected numbers and people not authorized to hire</td></tr>
<tr><td>Porch</td><td>You set your area and project types, then buy leads one at a time, on a monthly budget, or both (${PORCH()})</td><td>Shared marketplace</td><td>Priced by service and project size; credit for unreachable customers only if you met the outreach rules in ${PORCH_CREDIT()}</td></tr>
<tr><td>Google Local Services Ads</td><td>Ad at the top of Google; you pay for valid calls, messages and booking requests</td><td>The homeowner picks one business from a short list</td><td>Auction; recent reports put roofing around $65.80 per lead (${NINETY9()}). See <a href="/guides/google-local-services-ads-for-roofers">LSA for roofers</a></td></tr>
</tbody>
</table>
<p>Some background on the biggest name: in 2023, ${FTC_HA()} required it to pay up to $7.2 million and stop misrepresenting the quality and source of the leads it sold. That's a reason to track every lead to an outcome, from any seller. For a deeper side-by-side on the marketplaces, see <a href="/guides/angi-vs-thumbtack-vs-homeadvisor">Angi vs Thumbtack vs HomeAdvisor</a>.</p>

<h2>Why roofing leads go wrong more than most</h2>
<ul>
<li><strong>Repair vs replacement mix-ups.</strong> A homeowner with a small leak gets sold as a replacement lead, or the reverse. Make the seller filter by job type and ask how they classify.</li>
<li><strong>Insurance shoppers.</strong> After a storm, some homeowners collect several inspections to see who finds the most damage. You pay for each one.</li>
<li><strong>People who can't hire.</strong> Renters and tenants request quotes. Ask whether the seller credits leads from people not authorized to hire (Networx says it does).</li>
<li><strong>Storm surge pricing.</strong> Marketplaces price by demand, so a lead in a hail week can cost more just when every roofer in town is bidding.</li>
<li><strong>Slow response.</strong> Your crew is on a roof and the office is on another call. By the time you call back, a shared lead has three inspections booked.</li>
</ul>

<h2>How to evaluate a roofing lead company</h2>
<p>Ask every seller these questions and get the answers in writing:</p>
<ol>
<li>How many other roofers get the same lead, and is that a maximum or an average?</li>
<li>Where do the leads come from: your own site, ads, partners, other lead sellers?</li>
<li>Can I choose job types (replacement, repair, metal, flat, gutters, commercial) and exact ZIP codes?</li>
<li>What is creditable, how do I request a credit, and how long do I have?</li>
<li>Is there a membership, setup fee, minimum term or auto-renewal?</li>
<li>Can I cap spend per week, and can I pause during a busy stretch without penalty?</li>
<li>Do you also sell leads to roofers outside my area who say they serve it?</li>
</ol>
<p>Then run a clean test:</p>
<ol>
<li>Give the source its own tracked phone number, or tag its leads in your CRM.</li>
<li>Set a fixed test budget and a fixed window, for example 60 days.</li>
<li>Answer every lead within minutes. If you can't, set up <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> first, or the test is measuring your phone, not the leads.</li>
<li>Log each lead's outcome: reached, inspected, estimated, signed, revenue.</li>
<li>Divide total spend by signed roofs. Compare that number to what you can afford per roof (math in <a href="/guides/roofing-marketing-budget">roofing marketing budget</a>).</li>
</ol>
<p>A worked example with <strong>example figures</strong>: you spend $2,000 on 40 shared leads ($50 each). You reach 28, inspect 14 and sign 3. That's about $667 per signed roof in lead cost alone. If one replacement leaves you $4,000 gross profit, it can work. If your typical job is a $900 repair, it doesn't.</p>

<h2>Why owning your lead flow wins over time</h2>
<p>Every lead you buy is rented. When you stop paying, the calls stop. Owned channels build up, and each signed roof makes the next one easier.</p>
<table>
<thead><tr><th></th><th>Bought leads</th><th>Your own lead flow</th></tr></thead>
<tbody>
<tr><td>Who else gets the homeowner</td><td>Often several roofers</td><td>Just you</td></tr>
<tr><td>When you stop paying</td><td>Leads stop the same day</td><td>Reviews, pages and past customers keep working</td></tr>
<tr><td>Where the review lands</td><td>Often on the platform</td><td>On your Google profile, where the next homeowner looks</td></tr>
<tr><td>Price over time</td><td>Set by the seller and demand</td><td>Mostly your time and a fixed system cost</td></tr>
<tr><td>Speed to start</td><td>Days</td><td>Weeks to months</td></tr>
</tbody>
</table>
<p>Your own flow is the Google profile and reviews, a website that converts, fast answers, follow-up on every estimate, past customers and referrals, and the neighbors of every job. The step-by-step version is in <a href="/guides/how-to-get-more-roofing-customers">how to get more roofing customers without shared leads</a>.</p>

<h2>A sensible mix</h2>
<ul>
<li><strong>Starting out:</strong> one tested paid source (often Local Services Ads) with a hard weekly cap, while you build reviews and your Google profile.</li>
<li><strong>Growing:</strong> keep the source with the lowest cost per signed roof, drop the rest, and move savings into pages, reviews and follow-up.</li>
<li><strong>Established:</strong> bought leads only to fill spare sales capacity in slow weeks, if at all.</li>
</ul>

<h2>Mistakes roofers make with lead companies</h2>
<ul>
<li><strong>Judging by cost per lead.</strong> The cheapest lead is often the most expensive roof.</li>
<li><strong>Signing a term before testing.</strong> Start with the smallest commitment the seller allows.</li>
<li><strong>Not filtering job types.</strong> Every repair lead you don't want still costs you.</li>
<li><strong>Calling back tomorrow.</strong> On a shared lead, tomorrow is too late. See <a href="/guides/speed-to-lead-home-services">speed to lead</a>.</li>
<li><strong>Not asking for credits.</strong> Know the credit rules and use them every week.</li>
<li><strong>Racing on price.</strong> Shared-lead homeowners often compare price first. Our guide on <a href="/guides/why-angi-thumbtack-leads-only-want-cheap-prices">why marketplace leads only want cheap prices</a> covers how to sell on value instead.</li>
</ul>

<h2>How we can help</h2>
<p>We don't sell leads. We build the lead flow you keep: your Google profile, review requests to every customer, missed-call text-back and AI answering so no lead waits, and follow-up on every estimate. If you want paid leads, we manage Google Local Services Ads and Google Ads, {{PRICE:ads}}. We sell {{PRICE:plans}}, and we don't promise a number of leads. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> or read <a href="/marketing/roofing">roofing marketing</a>.</p>
`,
    faq: [
      ["What is the best roofing lead generation company?", "There isn't one best for every roofer. Test the options on cost per signed roof in your own market. Google Local Services Ads often compare well because the homeowner picks one business, while shared marketplaces like Angi send each request to several pros."],
      ["Are exclusive roofing leads worth it?", "They cost more per lead but you're not racing other roofers, so the close rate is usually higher. Ask the seller how exclusive is defined, then compare cost per signed roof, not cost per lead."],
      ["How many roofers get the same Angi lead?", "Angi says each homeowner request is matched with no more than five pros. Networx says it matches each buyer with up to four."],
      ["How much do roofing leads cost?", "Most lead companies don't publish roofing prices; they quote by job type, location and demand. For Google Local Services Ads, one agency's Q1 2026 data put roofing at $65.80 per lead. Get any quote in writing."],
      ["Can I get refunds on bad roofing leads?", "Usually only for listed reasons, such as wrong area, disconnected numbers or people who can't hire, and within a set window. Thumbtack takes requests within 45 days; Porch credits unreachable customers only if you met its outreach rules. Read each seller's policy before you buy."],
      ["How do I get roofing leads without buying them?", "Build your own flow: a complete Google profile, reviews after every job, a website that converts, fast answers, long follow-up on estimates, past customers and the neighbors of every job."],
      ["Is HomeAdvisor the same as Angi?", "Yes. Both belong to Angi Inc., and HomeAdvisor's pro product now runs as Angi Leads, so roofers buying from either deal with one network."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ LSA
  {
    slug: "google-local-services-ads-for-roofers",
    path: "/guides/google-local-services-ads-for-roofers",
    title: "Google Local Services Ads for Roofers: Setup and Costs",
    description: "Google Local Services Ads for roofers: the Google Verified badge, screening rules, pay-per-lead costs, lead credits, reviews and the 2026 move into Google Ads.",
    h1: "Google Local Services Ads for roofers: badge, costs, credits and reviews",
    lede: "Local Services Ads sit above everything else on many roofing searches, and you pay per lead instead of per click. That sounds ideal until you're paying for calls you missed, leads for jobs you don't do, and a badge whose name changed twice. Here's how it works for roofers now.",
    eyebrow: "Local Services Ads for roofers", readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want your reviews and answering working for your ads?",
    content: `
<div class="callout"><p><strong>Short version:</strong> roofers are an eligible Local Services Ads category in the US. You pass Google's screening (business and owner checks, business registration, general liability insurance and state licenses where your state requires them, for select advertisers), keep a verified Google Business Profile, and pay per valid lead. The old Google Screened and Google Guaranteed badges have been replaced by one Google Verified badge. What you control: your reviews, how fast you answer, honest hours and the job types you pick. Roofing was in the first group moving into Google Ads as Performance Max campaigns from August 2026.</p></div>

<h2>What Local Services Ads are, and why roofers care</h2>
<p>Local Services Ads (LSA) show a short list of businesses at the top of many local searches, with a star rating, review count and a badge. The homeowner taps to call or message one of them. You don't pay for the view or the tap. You pay when a valid lead comes through. ${LSA_START()} lists roofers among the available US categories (read December 1, 2026).</p>
<p>For a roofer, that matters because roofing search clicks are among the most expensive in home services. ${LOCALIQ()} put the median search ad cost per lead for roofing and gutters at $228.15 (April 2024 to March 2025), while ${NINETY9()} put roofing Local Services Ads leads at $65.80 (January to March 2026). Different products and different datasets, but it's why many roofers try LSA before regular search ads. How the two compare in general is in <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>.</p>

<h2>Google Screened, Google Guaranteed, Google Verified: what changed</h2>
<p>Older articles talk about the green Google Guaranteed badge for home-service companies and Google Screened for professional services. Google has since moved to one badge. Per ${LSA_VERIFIED()}, read December 1, 2026:</p>
<ul>
<li>There is now a single <strong>Google Verified</strong> badge for advertisers who complete Local Services screening and verification. Advertisers who had already passed verification got it automatically.</li>
<li>The money-back guarantee tied to the old Google Guarantee badge is ending. Homeowners could request reimbursement for services booked through Local Services Ads before December 7, 2025, within 30 days of the work being completed.</li>
</ul>
<p>So if a sales rep or an old blog promises you a "Google Guaranteed" badge, that's out of date. You're getting verified, not guaranteed, and homeowners no longer get Google's money-back promise on your work.</p>

<h2>What roofers need to qualify</h2>
<p>From the US roofing row in ${LSA_SCREENING()}, read December 1, 2026. Google marks most checks as applying to "select users", so your dashboard shows which ones apply to you.</p>
<table>
<thead><tr><th>Check</th><th>For roofing</th></tr></thead>
<tbody>
<tr><td>Background checks</td><td>A business check and an owner check (select users). Field workers aren't listed for roofing.</td></tr>
<tr><td>Business registration</td><td>A business check and a business representative check (select users)</td></tr>
<tr><td>Insurance</td><td>General liability insurance (select users). Google lists no coverage minimum for roofing on that page.</td></tr>
<tr><td>Licenses</td><td>State-level business license and owner license, where your state's law requires them</td></tr>
<tr><td>Google Business Profile</td><td>Every advertiser needs a public, verified profile</td></tr>
</tbody>
</table>
<p>Google doesn't charge for the background check. Have your license number, insurance certificate and business registration ready before you start, and make sure the business name and address match across them and your Google profile. If your Google profile itself is the problem, start with <a href="/guides/roofing-google-business-profile">Google Business Profile for roofers</a>.</p>

<h2>What you're charged for</h2>
<p>Per ${LSA_LEADS()}:</p>
<ul>
<li><strong>Answered calls</strong>, and calls you return that reach the customer.</li>
<li><strong>Missed calls and voicemails during business hours</strong> if the caller stays on longer than 20 seconds. That's the trap for roofers: if your listed hours say you answer and you're on a roof, you can pay for calls you never took.</li>
<li><strong>Messages</strong>, which usually cost less than phone leads, though not always.</li>
<li><strong>Booking requests</strong>, in the US and Canada.</li>
<li><strong>Repeat contact is free for 15 days.</strong> Follow-up calls and messages with the same customer within 15 days aren't charged again.</li>
</ul>
<p>Lead prices vary by town, job type, lead type and bid. Published roofing figures: $65.80 per lead from ${NINETY9()} and $80 to $160 from ${HOOK()}. All trades and what moves the price: <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>.</p>

<h2>Credits and disputes</h2>
<p>Per ${LSA_CREDITS()}:</p>
<ul>
<li>Google screens leads at first contact and doesn't charge for ones it judges invalid. Charged leads can be credited automatically later, usually reaching your balance within 30 days.</li>
<li><strong>"Job type not serviced" and "area not serviced" are no longer creditable.</strong> If you leave gutter repair or commercial roofing switched on and you don't do it, you pay for those leads.</li>
<li>Use <strong>Rate this lead</strong> on every bad lead. Google uses it to send better-matched leads.</li>
<li>After your account moves into Google Ads, ${LSA_MIGRATION()} says manual lead disputes are no longer supported. Automatic credits and feedback are what's left.</li>
</ul>

<h2>The 2026 move into Google Ads</h2>
<p>Per ${LSA_MIGRATION()}, read December 1, 2026, Local Services Ads are moving into Google Ads as Performance Max campaigns with pay-per-lead goals. Roofing is in the first group, starting August 2026 for select US advertisers, with service-area businesses without storefronts following in late 2026 and the rest in 2027. You get an email 14 days before your move. What changes:</p>
<ul>
<li>Weekly budgets become daily averages (weekly divided by 7), with monthly spend capped at the daily average times 30.4.</li>
<li>Manual bidding, such as a maximum cost per lead, goes away. One campaign-level target cost per lead replaces per-job-type targets, so to keep separate targets for repair and replacement you'd need separate campaigns.</li>
<li>Your Google Verified badge carries over automatically.</li>
<li>Download your old lead reports before the move, so you keep your history.</li>
</ul>

<h2>Reviews: the lever you control most</h2>
<p>${LSA_RANKING()} lists rating, number of reviews, response time, photos and completed verification as part of profile quality. Since July 2025, ${LSA_REVIEWS()} says the reviews on your ad come from your Google Business Profile, and a business may need up to 5 reviews to go live. So every review you collect after a final walkthrough helps your map ranking and your ads at once. See <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get more Google reviews for roofers</a>. Our client <a href="/results/presidential-roofing">Presidential Roofing</a> went from 27 to 43 Google reviews in 20 days by asking past customers.</p>

<h2>Answering: the other lever</h2>
<p>Google lists responsiveness as part of how likely you are to get a lead, and says missed calls can hurt. For roofers, that means:</p>
<ul>
<li>List only the hours someone actually answers.</li>
<li>Turn on message leads so homeowners can reach you at night and on weekends.</li>
<li>Have a plan for calls while you're on a roof: an office person, an <a href="/marketing/roofing/ai-answering-service">AI answering service for roofers</a>, or at least <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a>.</li>
</ul>

<h2>Is LSA worth it for a roofer?</h2>
<p>Do the math with your numbers. With <strong>example figures</strong>: at $65.80 per lead, if 60% of leads book an inspection and 30% of those sign, you pay about $366 in leads per signed roof. On a replacement, that usually works. If most of your leads turn out to be small repairs, or you can't answer during the day, it may not. Track every lead to an outcome for at least 60 days before you decide. Budget method in <a href="/guides/roofing-marketing-budget">roofing marketing budget</a>.</p>

<h2>Mistakes roofers make with Local Services Ads</h2>
<ul>
<li><strong>Listing hours you don't answer.</strong> Missed calls over 20 seconds in business hours cost you.</li>
<li><strong>Switching on every job type.</strong> Wrong job types aren't creditable anymore.</li>
<li><strong>Ignoring reviews.</strong> A thin, old review count weakens your ad and your map listing together.</li>
<li><strong>Not rating leads.</strong> It's free feedback that steers what you get.</li>
<li><strong>Raising the budget in a storm week you can't handle.</strong> More leads into voicemail lowers your ranking.</li>
<li><strong>Treating LSA as the whole plan.</strong> It's rented. Keep building your Google profile, website and past-customer list. For regular search ads, see <a href="/guides/google-ads-for-roofers">Google Ads for roofers</a>.</li>
</ul>

<h2>How we can run it for you</h2>
<p>You can run Local Services Ads yourself in about an hour a week if you answer every lead and rate the bad ones. If you'd rather hand it off, our Google Ads and Local Services Ads management is {{PRICE:ads}}. On every package we handle the parts that make the ads cheaper: review requests to every customer, missed-call text-back and, from the Growth package, AI answering. We don't promise rankings or lead counts. More in our general <a href="/guides/local-services-ads-for-contractors">Local Services Ads guide for contractors</a>, or get a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["Can roofers use Google Local Services Ads?", "Yes. Roofers are listed among Google's available US Local Services Ads categories. You need to pass Google's screening and verification and have a verified Google Business Profile."],
      ["What happened to the Google Guaranteed badge for roofers?", "Google replaced the Google Guaranteed and Google Screened badges with one Google Verified badge for advertisers who complete screening. The money-back guarantee is ending; it covered services booked before December 7, 2025."],
      ["What do roofers need for Google Local Services Ads?", "For roofing in the US, Google lists business and owner background checks, business registration checks, general liability insurance, and state business and owner licenses where required, mostly for select advertisers, plus a verified Google Business Profile."],
      ["How much do Local Services Ads cost for roofers?", "Google doesn't publish prices. One agency's Q1 2026 data put roofing at $65.80 per lead, and another agency estimates $80 to $160. Price depends on your town, job type, lead type and bid."],
      ["Do I pay for missed calls on Local Services Ads?", "Yes, during your listed business hours if the caller stays on more than 20 seconds. List only the hours you really answer, and use message leads for nights and weekends."],
      ["Can I dispute a bad roofing lead?", "Google credits many invalid leads automatically, usually within 30 days, and you can rate leads. Wrong job type and wrong area leads are no longer creditable, and once your account moves into Google Ads, manual disputes aren't supported."],
      ["Do reviews affect Local Services Ads ranking?", "Yes. Google lists rating and number of reviews as part of profile quality, and the reviews on your ad now come from your Google Business Profile."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ Google Ads
  {
    slug: "google-ads-for-roofers",
    path: "/guides/google-ads-for-roofers",
    title: "Google Ads for Roofers: Roofing PPC That Pays (2026)",
    description: "Google Ads for roofers: campaign structure, keywords and negatives, storm-season budgets, landing pages, call tracking, and where PPC fits vs LSA and SEO.",
    h1: "Google Ads for roofers: how to run roofing PPC without burning the budget",
    lede: "Roofing clicks are some of the most expensive in home services. A loose campaign can spend a month's budget on people looking for roofing jobs, shingle prices and car roof racks. A tight one can bring replacement calls at a cost per signed roof you can live with. The difference is structure, negatives and tracking.",
    eyebrow: "Roofing PPC", readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want your Google Ads judged by signed roofs, not clicks?",
    content: `
<div class="callout"><p><strong>Short version:</strong> run separate campaigns for replacement, repair, and any specialty you really do (metal, flat, commercial), target only people located in your service area, use phrase and exact match keywords with a long negative list, send each campaign to its own phone-first landing page, and count calls and forms that become inspections and signed roofs, not clicks. Start Google Ads after your Google profile, reviews and answering are in shape, and usually after testing Local Services Ads, because a roofing search ad lead has a median cost of $228.15 (LocaliQ).</p></div>

<h2>Where Google Ads fits for a roofer</h2>
<table>
<thead><tr><th>Channel</th><th>How you pay</th><th>Good for</th><th>Speed</th></tr></thead>
<tbody>
<tr><td>Google Business Profile and the map</td><td>Your time or a management fee</td><td>"Roofer near me" and town searches; reviews</td><td>Weeks to months</td></tr>
<tr><td>Local Services Ads</td><td>Per valid lead</td><td>Repair and replacement calls, with your reviews on the ad</td><td>Days, after screening</td></tr>
<tr><td>Google search ads (PPC)</td><td>Per click</td><td>Specific job types, towns you're entering, commercial, storm weeks</td><td>Same day</td></tr>
<tr><td>SEO pages</td><td>Your time or a fee</td><td>Service and town searches that keep paying after you stop</td><td>Months</td></tr>
</tbody>
</table>
<p>Search ads give you control the other channels don't: which words you show for, which towns, which hours, what the ad says and where it sends people. That control is what makes them work for specific jobs. See <a href="/guides/google-local-services-ads-for-roofers">Local Services Ads for roofers</a> and <a href="/guides/roofing-seo">roofing SEO</a> for the other two, and <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a> for the general comparison.</p>

<h2>Why roofing clicks cost so much, and what it means</h2>
<p>${LOCALIQ()} put roofing and gutters at a $228.15 median cost per lead for search ads (April 2024 to March 2025), one of the highest in home services. A replacement is worth thousands, so many roofers bid. You can't outbid everyone, so you win by wasting less: fewer irrelevant searches, fewer far-away clicks, fewer missed calls, and a page that turns more visitors into inspections.</p>
<p>Before you start, roofing isn't one of the categories that need Google's advanced verification for search ads in the US (that's locksmiths and garage door services, per ${G_ADS_LOCAL()}, read December 1, 2026). Google can still ask any advertiser to verify their identity, so set the account up under your own business name.</p>

<h2>Campaign structure that works for roofers</h2>
<ol>
<li><strong>One campaign per job type with its own budget.</strong> Replacement, repair and leaks, and each specialty you really do. Replacement and repair searchers behave differently and are worth different amounts, so they shouldn't share a budget.</li>
<li><strong>Tight ad groups</strong> inside each campaign: "roof replacement", "new roof cost", "metal roof installation". Each ad group's ad should repeat its theme.</li>
<li><strong>A brand campaign</strong> for your company name, cheap and useful when competitors bid on your name.</li>
<li><strong>Location targeting by presence.</strong> Target people in or regularly in your service area, not people "interested in" it. Exclude towns you won't drive to.</li>
<li><strong>An ad schedule that matches answering.</strong> If nobody answers after 7 p.m., lower bids or send calls to a service that does.</li>
<li><strong>A storm campaign that stays paused</strong> until a real storm hits your area, already written and checked, so you're not writing ads in a panic.</li>
</ol>

<h2>Roofing keywords that tend to work</h2>
<table>
<thead><tr><th>Intent</th><th>Example keywords</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Replacement, ready to buy</td><td>roof replacement [town], new roof cost [town], roofing contractor near me</td><td>Highest value; send to a replacement page with financing</td></tr>
<tr><td>Repair and leaks</td><td>roof leak repair, roof repair near me, emergency roof repair</td><td>Urgent; must be answered by a person or AI right away</td></tr>
<tr><td>Specialty</td><td>metal roof installation, flat roof repair, commercial roofing contractor</td><td>Only for work you do well; smaller volume, often cheaper</td></tr>
<tr><td>Storm</td><td>hail damage roof inspection, storm damage roof repair</td><td>Only during real events in your area; no insurance promises in the ad</td></tr>
<tr><td>Brand</td><td>your company name and misspellings</td><td>Protects your name</td></tr>
</tbody>
</table>
<p>Start with phrase and exact match. Broad match can work later, once you have conversion tracking feeding it real outcomes; without that, it tends to wander.</p>

<h2>Negative keywords every roofer needs</h2>
<p>Add these before you launch and check the search terms report weekly:</p>
<ul>
<li><strong>Jobs:</strong> jobs, hiring, salary, career, apprentice, training, school, course, certification.</li>
<li><strong>Do-it-yourself:</strong> diy, how to, video, youtube, tutorial, yourself.</li>
<li><strong>Materials shoppers:</strong> supply, supplier, wholesale, home depot, lowes, shingles for sale, nails, underlayment, tar, sealant, coating.</li>
<li><strong>Wrong kind of roof:</strong> car, roof rack, rv, camper, shed, dog house, toy.</li>
<li><strong>Information only:</strong> definition, meaning, types of, lifespan, pictures.</li>
<li><strong>Work you don't do:</strong> solar, skylight, chimney (if you don't), commercial (if you don't).</li>
</ul>

<h2>Ads and landing pages</h2>
<p>Write ads that say who you are, where you work and what happens next: "Roof replacement in [town]. Licensed and insured. Free inspection, written report the same day." Add call, location (linked to your Google profile) and sitelink assets. Keep every claim true: no "free roof", no "insurance will cover it", no "lowest price" you can't prove.</p>
<p>Send each campaign to its own page, not your home page. A roofing landing page that converts has:</p>
<ul>
<li>The phone number at the top, tappable, and a short inspection form (name, phone, address, what's wrong).</li>
<li>Photos of your real jobs in nearby towns, and recent reviews.</li>
<li>License, insurance and manufacturer certifications you actually hold.</li>
<li>What happens after they call, in three steps, and an honest price range or what changes the price.</li>
<li>Financing, if you offer it, explained plainly.</li>
</ul>
<p>We build these as part of <a href="/marketing/roofing/contractor-websites">websites for roofers</a>.</p>

<h2>Tracking: count signed roofs, not clicks</h2>
<ol>
<li><strong>Track calls with a forwarding number</strong> so you can see which calls came from ads and how long they lasted. See <a href="/services/call-tracking">call tracking</a>.</li>
<li><strong>Count real conversions only:</strong> calls over a set length, completed forms, booked inspections. Not page views.</li>
<li><strong>Mark outcomes in your CRM</strong>: inspected, estimated, signed, revenue. Import those outcomes back into Google Ads if you can, so bidding learns which searches sign.</li>
<li><strong>Review on a rolling 90 days.</strong> Roofing decisions take weeks.</li>
</ol>
<p>How to set up sources without an analyst: <a href="/guides/how-to-track-lead-sources">how to track lead sources</a>.</p>

<h2>Storm-season budget</h2>
<p>When a real hailstorm or windstorm hits your area, search volume jumps and so do bids. Before you raise spend, ask three questions: can we answer every call today, can we inspect within a few days, and is the storm in towns we actually serve? If any answer is no, raising the budget buys leads that go to voicemail or wait a week, which is how roofers end up with reviews about not calling back. Turn on the prepared storm campaign, raise its cap in steps, and pull it back when inspection wait times grow. More in <a href="/guides/storm-damage-roofing-marketing">storm damage roofing marketing</a>.</p>

<h2>How much to start with</h2>
<p>Work backwards from what you can afford per signed roof (method in <a href="/guides/roofing-marketing-budget">roofing marketing budget</a>). With <strong>example figures</strong>: if you want 3 signed roofs from a test, you sign 1 in 6 ad leads, and leads cost about $228, you need roughly $4,100 in ad spend for the test. If that number is uncomfortable, start with one job type in one or two towns, or start with Local Services Ads. Management is extra: ${HOOK()} lists $500 to $2,500 a month for home-service ad management. ${G_TRANSPARENCY()} require agencies to disclose any fee on top of Google's costs.</p>

<h2>Mistakes that waste roofing ad budgets</h2>
<ul>
<li><strong>One campaign for everything.</strong> Repairs eat the replacement budget, or the reverse.</li>
<li><strong>No negatives.</strong> Job seekers and DIY searches drain money fast.</li>
<li><strong>"Presence or interest" location targeting.</strong> You pay for people who live elsewhere.</li>
<li><strong>Sending ads to the home page.</strong> Visitors have to hunt for what they searched for.</li>
<li><strong>Counting clicks or form views as conversions.</strong> Bidding learns to buy the wrong thing.</li>
<li><strong>Ads running when nobody answers.</strong> Expensive clicks into voicemail.</li>
<li><strong>Agency-owned ad accounts.</strong> Your history walks out the door if you leave. Keep the account in your name.</li>
</ul>

<h2>How we can run it for you</h2>
<p>Google Ads and Local Services Ads management is {{PRICE:ads}}. That package also includes a monthly strategy call with the founders and AI answering, so the calls your ads buy get picked up. Every package includes missed-call text-back and review requests, which make paid traffic convert better. We report calls, inspections and signed jobs, not just clicks, and we don't promise rankings or lead counts. Not ready for ads? Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["Do Google Ads work for roofers?", "They can, for specific job types and towns, when the campaign is tightly structured, negatives are in place, calls are answered and you measure signed roofs. They're expensive, so most roofers get the Google profile, reviews and Local Services Ads working first."],
      ["How much do Google Ads cost for roofing?", "LocaliQ's benchmarks put the median cost per lead for roofing and gutter search ads at $228.15 (April 2024 to March 2025). Your cost depends on your towns, keywords, ads, landing pages and close rate. Management fees are on top."],
      ["What are the best keywords for roofing Google Ads?", "Replacement and repair searches with a town or near me, such as roof replacement plus your town, roof leak repair and roofing contractor near me, plus specialty terms for work you really do. Use phrase and exact match to start."],
      ["What negative keywords should roofers use?", "Jobs and training terms, DIY and how-to terms, material and supplier searches, car and RV roofs, and any service you don't offer. Check the search terms report weekly and keep adding."],
      ["Should roofers use Local Services Ads or Google Ads?", "Many start with Local Services Ads because you pay per lead and your reviews show on the ad. Search ads add control over keywords, towns and specialty work. Compare both on cost per signed roof."],
      ["Should I raise my Google Ads budget after a hailstorm?", "Only if you can answer every call and inspect within days in towns you serve. Keep a storm campaign written and paused, turn it on when a real storm hits, and raise the cap in steps."],
      ["Who should own my Google Ads account?", "You should. Keep the account under your business, with your agency added as a user, so your history and data stay with you if you change agencies."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ Facebook ads
  {
    slug: "facebook-ads-for-roofers",
    path: "/guides/facebook-ads-for-roofers",
    title: "Facebook Ads for Roofers: What Works and What Wastes Money",
    description: "Facebook ads for roofers: retargeting, inspection offers, housing special ad category rules, creative, lead forms vs landing pages and speed to lead.",
    h1: "Facebook ads for roofers: what works, the rules, and how to test",
    lede: "Nobody scrolls Facebook planning to buy a roof. That's why so many roofers boost a post, get some likes and a few cold leads, and decide Facebook doesn't work. It works for different jobs than Google does, and roofing ads may come with targeting rules most guides skip.",
    eyebrow: "Facebook ads for roofers", readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want every Facebook lead answered in minutes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Facebook and Instagram ads work for roofers when they reach people who already know you (site visitors, people who priced a roof, past customers) and when they make a clear, honest offer such as a free inspection with a written report or a financing option. They're weak for urgent leaks, where homeowners search Google. Roofing ads may fall under Meta's housing special ad category, which limits targeting (no ZIP codes, a 15-mile minimum radius, no age or gender targeting, no lookalikes). Answer every lead within minutes, because Facebook leads cool fast.</p></div>

<h2>What Facebook is good at for roofers, and what it isn't</h2>
<table>
<thead><tr><th>Works</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Retargeting site visitors</td><td>They looked at your roofing pages and didn't call. A reminder with reviews and an offer brings some back</td></tr>
<tr><td>Estimates that went quiet</td><td>A customer list of open estimates sees your warranty, financing and recent jobs while they decide</td></tr>
<tr><td>Past customers</td><td>Referrals, gutter and maintenance offers, a calm check-in after a real storm</td></tr>
<tr><td>Inspection offers in your towns</td><td>"Free inspection, written report with photos the same day" is concrete and low-risk for the homeowner</td></tr>
<tr><td>Financing and planned replacements</td><td>Homeowners who know their roof is old and are waiting for the money to make sense</td></tr>
</tbody>
</table>
<p><strong>Weak at:</strong> active leaks and storm emergencies. Those homeowners search Google and call. Put that money into your <a href="/guides/google-local-services-ads-for-roofers">Local Services Ads</a> and answering first.</p>
<p>Instagram runs from the same Ads Manager and the same rules. It suits before and after photos and short crew videos well, so most roofers run one campaign across both and let Meta place the ads, then check which placement actually brought inspections. Nextdoor is a separate platform with its own ad tools; it can suit a roofer who works a tight set of neighborhoods.</p>

<h2>The special ad category question</h2>
<p>${META_STANDARDS()} say that any US advertiser running housing ads must identify them as a special ad category and use only the approved targeting options. Third-party copies of Meta's help article list "housing repairs" among the examples of housing ads; Meta's help page didn't load for us to confirm the wording, so check the definition in Ads Manager when you create the campaign (read December 1, 2026). If your roofing ad could count, declare it: ads in these categories can be rejected if the category isn't selected.</p>
<p>Per ${META_SAC()}, campaigns in these categories have these limits:</p>
<ul>
<li>Ages are fixed at 18 to 65+, and you can't pick a gender.</li>
<li>No ZIP code targeting. Locations must cover at least a 15-mile radius in the US.</li>
<li>No lookalike audiences, and no targeting or excluding by behaviors and demographics.</li>
<li>Custom audiences (site visitors, customer lists) are supported, but a customer list has to be eligible for special ad category campaigns.</li>
</ul>
<p>What that means for a roofer: you can't aim an ad at one subdivision or one age group, so the ad itself has to do the filtering. Name the towns and the job in the first line. Lean on retargeting and your own lists, which the rules still allow. And never try to work around the category; it exists to stop housing discrimination.</p>

<h2>Creative that works for roofing</h2>
<ul>
<li><strong>Your real crew and real jobs.</strong> Before and after photos from nearby towns, with the homeowner's permission and no house numbers.</li>
<li><strong>A short owner video:</strong> who you are, how long you've worked locally, what an inspection includes.</li>
<li><strong>Reviews as images</strong>, quoting real Google reviews with the customer's first name.</li>
<li><strong>One offer, one area, one next step.</strong> "Roof inspections in [towns] this month. Written report with photos the same day. Tap to pick a time."</li>
<li><strong>No fear.</strong> No dramatic storm stock photos, no "your roof is failing", no "insurance will pay for a new roof". Those bring complaints and the wrong customers.</li>
</ul>

<h2>Lead forms vs landing pages</h2>
<table>
<thead><tr><th></th><th>Facebook lead form</th><th>Your landing page</th></tr></thead>
<tbody>
<tr><td>Effort for the homeowner</td><td>Low; details are pre-filled</td><td>Higher; they leave Facebook</td></tr>
<tr><td>Lead quality</td><td>Often colder; some people don't remember submitting</td><td>Usually warmer; they saw your reviews and photos</td></tr>
<tr><td>Best for</td><td>Retargeting audiences who already know you</td><td>Cold audiences in your towns</td></tr>
<tr><td>Make it work</td><td>Add a question or two (address, roof age, what's wrong) and a review step to cut junk</td><td>Phone-first page, short form, real photos and reviews</td></tr>
</tbody>
</table>
<p>Either way, the lead has to reach you instantly, not sit in a spreadsheet you download on Friday.</p>

<h2>Speed to lead decides Facebook results</h2>
<p>A Facebook lead filled the form between other things. If you call back tomorrow, they've forgotten you. Text within minutes with your name and a way to pick an inspection time, call soon after, and follow up for a couple of weeks. Texting needs consent and A2P 10DLC registration for your business number. Our <a href="/marketing/roofing/missed-call-text-back">missed-call text-back for roofers</a> and <a href="/marketing/roofing/ai-answering-service">AI answering</a> cover calls; a CRM sends the first text to form leads. See <a href="/guides/speed-to-lead-home-services">speed to lead</a>.</p>

<h2>Budget and a 30-day test</h2>
<p>Meta sells ads by auction; ${META_PRICING()} says cost depends on your objective, bid, ad quality and budget. ${LOCALIQ_FB()}, updated September 2026, put home and home improvement lead campaigns at $42.95 per lead on average. Treat that as context, not a quote.</p>
<ol>
<li>Pick one audience: site visitors and open estimates first.</li>
<li>Pick one offer and write it down with an end date.</li>
<li>Set a fixed budget for 30 days.</li>
<li>Give the campaign its own tracked number or form tag.</li>
<li>Answer every lead within minutes.</li>
<li>At day 30, compare cost per inspection and cost per signed roof with your other sources.</li>
</ol>
<p>For Facebook vs Nextdoor and more contractor ad examples, see <a href="/guides/facebook-and-nextdoor-ads-for-contractors">Facebook and Nextdoor ads for contractors</a>.</p>

<h2>Audiences to build first</h2>
<p>Before any cold ad, build the audiences that already know you. They're the cheapest to convert and the special ad category rules still allow custom audiences:</p>
<ul>
<li><strong>Website visitors</strong> from the last 30 to 90 days, especially people who viewed your replacement, financing or inspection pages. This needs Meta's pixel on your site.</li>
<li><strong>Open estimates</strong>: homeowners you inspected or quoted who haven't signed. Show them recent jobs, reviews and your warranty, not a discount.</li>
<li><strong>Past customers</strong> who agreed to hear from you, for referrals and gutter or maintenance offers. Exclude them from inspection ads so you don't pitch a new roof to someone you just roofed.</li>
<li><strong>Video viewers and page engagers</strong>, if you post your own jobs regularly. They know your name and your trucks.</li>
</ul>
<p>Small lists can be too small to deliver well. If your lists are thin, spend the first month growing them with regular posts of real jobs before you pay to reach strangers.</p>

<h2>Measuring Facebook results properly</h2>
<p>Facebook will report leads and a cost per lead. That's the start, not the answer. Tag every Facebook lead in your CRM, mark what happened to it (reached, inspected, estimated, signed) and look at cost per signed roof after 60 to 90 days. Roofing decisions take weeks, so a campaign that looks expensive in week two can look fine in month three, and the reverse. Keep Facebook calls on their own tracked number so they don't get credited to Google.</p>

<h2>Mistakes roofers make on Facebook</h2>
<ul>
<li><strong>Boosting posts</strong> with no offer and no way to book.</li>
<li><strong>Skipping the special ad category</strong> when the ad could count as housing, then losing the ad or the account.</li>
<li><strong>Prospecting before retargeting.</strong> People who know you are the cheapest to convert.</li>
<li><strong>Storm fear ads.</strong> They attract complaints and insurance shoppers.</li>
<li><strong>Letting lead forms sit.</strong> A day-old lead is mostly gone.</li>
<li><strong>Judging by likes.</strong> Count inspections and signed roofs.</li>
</ul>

<h2>How we can help</h2>
<p>Our paid ads management, {{PRICE:ads}}, covers Google Ads and Local Services Ads; we don't sell Facebook ad management as its own service. What we do set up around Facebook: posting your real jobs and reviews to Facebook and Instagram (from the Starter package), the landing page, an instant text to every new lead, follow-up on open estimates and campaigns to past customers. We sell {{PRICE:plans}}. See <a href="/marketing/roofing/email-sms-campaigns">email and text campaigns for roofers</a> or get a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["Do Facebook ads work for roofers?", "They work for retargeting people who visited your site or got an estimate, for past customers, and for clear inspection or financing offers. They're weak for urgent leaks, where homeowners search Google."],
      ["Are roofing ads a special ad category on Facebook?", "They may be. Meta requires US advertisers running housing ads to declare a special ad category, and third-party copies of Meta's help article list housing repairs as an example. Check the definition in Ads Manager and declare it if your ad could count."],
      ["What targeting can roofers use under the housing category?", "Per Meta's documentation, ages are fixed at 18 to 65+, gender can't be chosen, ZIP codes aren't allowed, locations need at least a 15-mile radius in the US, and lookalikes aren't available. Custom audiences such as site visitors are supported."],
      ["Should roofers use Facebook lead forms?", "They're good for retargeting audiences who know you. For cold audiences, a landing page with real photos and reviews usually brings warmer leads. Either way, text every lead within minutes."],
      ["How much do Facebook ads cost for roofers?", "Meta prices by auction. LocaliQ and WordStream's benchmarks, updated September 2026, put home and home improvement lead campaigns at $42.95 per lead on average. Judge it by cost per signed roof."],
      ["What should a roofing Facebook ad say?", "One offer, one area and one next step, with a real job photo: roof inspections in your towns this month, a written report with photos the same day, tap to pick a time. No fear and no insurance promises."],
    ],
  },

  // ------------------------------------------------------------------------------------------------ storm marketing
  {
    slug: "storm-damage-roofing-marketing",
    path: "/guides/storm-damage-roofing-marketing",
    title: "Storm Damage Roofing Marketing: An Ethical Playbook",
    description: "Storm damage and hail marketing for roofers done right: past customers first, neighborhood work, Google posts, honest insurance talk and state rules.",
    h1: "Storm damage roofing marketing: how to win storm work without acting like a storm chaser",
    lede: "Hail hits your towns on a Tuesday. By Thursday there are out-of-state trucks on every street and homeowners are getting five knocks a day. The roofers who come out ahead aren't the loudest. They're the ones who were ready, called their own customers first, answered every call and never promised what insurance would pay.",
    eyebrow: "Storm marketing for roofers", readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want a storm plan ready before the next hail?",
    content: `
<div class="callout"><p><strong>Short version:</strong> win storm work by preparing before the storm, checking on past customers in the hit area first, working the streets around your existing jobs, posting a calm update on your Google profile, and answering every call. Explain how claims usually work, but never promise insurance will pay, never offer to waive or cover a deductible, and check your state's rules on contracting, door-to-door sales and insurance claims. No scare tactics.</p></div>

<h2>Why storm marketing goes wrong</h2>
<p>After a storm, homeowners are worried, busy and getting pitched hard. That's exactly when bad marketing does the most damage: fear-based ads, promises of a "free roof", deductible deals and pressure to sign at the door. They might win a job this week, but they bring complaints, bad reviews and attention from regulators, and they make homeowners suspicious of every roofer, including you. Your advantage as a local roofer is that you'll still be here next year. Every part of your storm marketing should prove that. How homeowners spot chasers is covered in <a href="/guides/roofing-storm-chasers">roofing storm chasers</a>.</p>

<h2>Before the storm: the prep that does most of the work</h2>
<ul>
<li><strong>A storm inspection page</strong> on your site: your towns, what your inspection includes, what the written report looks like, how claims usually work, and that you're local, licensed and insured.</li>
<li><strong>Your Google Business Profile in order</strong>: services include storm damage inspection and repair, recent photos, recent reviews. See <a href="/guides/roofing-google-business-profile">Google Business Profile for roofers</a>.</li>
<li><strong>Your past-customer list by neighborhood</strong>, with who agreed to receive texts and emails.</li>
<li><strong>Message templates written in calm weather</strong>: the past-customer check-in, the missed-call text, the inspection confirmation.</li>
<li><strong>An answering plan.</strong> Who picks up when calls triple? Office, an answering service, AI answering, or at minimum text-back. Plan the surge in <a href="/guides/roofing-storm-call-volume">roofing storm call volume</a>.</li>
<li><strong>Capacity numbers</strong>: how many inspections a day you can really do, and how far out you'll book. Tell callers the truth.</li>
<li><strong>A paused storm ad campaign</strong>, already written and checked, if you run ads.</li>
</ul>

<h2>The first 72 hours, in order</h2>
<ol>
<li><strong>Confirm where it hit.</strong> ${SPC()} list hail and wind reports by location; they're preliminary, but they tell you which towns to focus on. Your own drive-through tells you more.</li>
<li><strong>Check on past customers in the area first.</strong> A short, calm text or call: "We saw the hail came through [area] yesterday. If you'd like us to look at your roof, here's how to book. No pressure." They trust you, and they're the ones neighbors ask.</li>
<li><strong>Post on your Google profile</strong>: where you're inspecting, how to book, how long the wait is.</li>
<li><strong>Update your website's storm page</strong> with the same information.</li>
<li><strong>Answer every call.</strong> Turn on the answering plan. A caller who reaches voicemail calls the next roofer.</li>
<li><strong>Work the streets around your existing jobs and past customers.</strong> A note or a knock that starts with "we did the Smiths' roof three doors down" is local proof, not a cold pitch.</li>
<li><strong>Turn on paid ads only if you can handle more.</strong> See <a href="/guides/google-ads-for-roofers">Google Ads for roofers</a> and <a href="/guides/google-local-services-ads-for-roofers">Local Services Ads for roofers</a>.</li>
</ol>

<h2>Door-knocking after a storm</h2>
<p>Canvassing still works after a confirmed storm, where it's allowed. Check your city's solicitor permit rules and respect no-soliciting signs. Under the ${FTC_COOLING()}, door-to-door sales of $25 or more generally come with a three-business-day right to cancel, and you must give the notice and cancellation forms; your state may add more. Train canvassers to lead with help (what an inspection is, what you found nearby) and never with fear. For tools that route and log canvassers, see <a href="/guides/roofing-canvassing-apps">roofing canvassing apps</a>.</p>

<h2>What to say and what not to say</h2>
<table>
<thead><tr><th>Say</th><th>Don't say</th></tr></thead>
<tbody>
<tr><td>"We're inspecting roofs in [towns] after Tuesday's hail."</td><td>"Your roof is damaged" (before you've looked)</td></tr>
<tr><td>"We'll give you a written report with photos, whether or not you need work."</td><td>"You'll get a free roof."</td></tr>
<tr><td>"Here's how claims usually work. Your insurer decides what's covered."</td><td>"Insurance will pay for it."</td></tr>
<tr><td>"Your deductible is your responsibility under your policy."</td><td>"We'll cover your deductible" or "we'll work it into the bid."</td></tr>
<tr><td>"We've been roofing in [town] since [year]; here are our reviews."</td><td>"Sign today or you'll lose your claim."</td></tr>
<tr><td>"If you don't need a roof, we'll tell you."</td><td>Any deadline you made up</td></tr>
</tbody>
</table>

<h2>Insurance: explain, never promise</h2>
<ul>
<li><strong>Never promise coverage.</strong> The insurer and the policy decide. You can explain the usual steps: inspection, documentation, the adjuster's visit, the estimate.</li>
<li><strong>Never offer to waive, rebate or cover a deductible.</strong> In Texas, for example, ${TDI_DEDUCTIBLE()} says contractors and roofers may not offer to waive a deductible or promise a rebate for it, under the Insurance Code and the Business and Commerce Code. Other states have their own rules, so check yours.</li>
<li><strong>Know where your role ends.</strong> Many states limit what a contractor may do in a homeowner's claim, such as negotiating it for them. Check your state's rules and your contract wording with a lawyer.</li>
<li><strong>Put it in writing.</strong> A clear contract with no blank spaces, a payment schedule, and the cancellation notice where it applies.</li>
</ul>

<h2>Storm marketing by channel</h2>
<table>
<thead><tr><th>Channel</th><th>What to do after a storm</th><th>What to avoid</th></tr></thead>
<tbody>
<tr><td>Past customers (text and email)</td><td>A calm check-in to those in the hit area who agreed to hear from you</td><td>Texting anyone who didn't opt in</td></tr>
<tr><td>Google Business Profile</td><td>A post with the towns you're inspecting in and how to book; fresh job photos</td><td>Changing your business name or adding towns you don't serve</td></tr>
<tr><td>Website</td><td>An updated storm page with your real process and wait time</td><td>Countdown timers and fake deadlines</td></tr>
<tr><td>Phones</td><td>Every call answered or texted back within minutes</td><td>A full voicemail box</td></tr>
<tr><td>Local Services Ads and Google Ads</td><td>Raise caps in steps, only for towns you serve and only while you can inspect quickly</td><td>Ad copy about insurance paying or deductibles</td></tr>
<tr><td>Facebook</td><td>Your real crew working nearby, an inspection offer for named towns</td><td>Stock storm photos and fear headlines</td></tr>
<tr><td>Door-to-door</td><td>Streets near your jobs, with permits where required and the cancellation notice</td><td>Pressure to sign the same day</td></tr>
</tbody>
</table>
<p>The common thread: tell the truth about who you are, where you work and how long the wait is. Homeowners after a storm are comparing roofers on trust, and every channel either builds it or spends it.</p>

<h2>After the rush: turn storm jobs into a reputation</h2>
<ul>
<li><strong>Ask every storm customer for a Google review</strong> after the final walkthrough. A busy season is the best time to grow your review count; our client <a href="/results/presidential-roofing">Presidential Roofing</a> went from 27 to 43 reviews in 20 days by asking past customers. More in <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get more Google reviews for roofers</a>.</li>
<li><strong>Yard signs</strong> with the owner's OK. A street with three of your signs sells itself.</li>
<li><strong>Follow up on inspections that didn't sign</strong>, especially ones waiting on an adjuster. Many decide weeks later.</li>
<li><strong>Register warranties and send the paperwork</strong>, then add those customers to your gutter and maintenance reminders. See <a href="/marketing/roofing/maintenance-plans">roof maintenance plans</a>.</li>
<li><strong>A referral thank-you</strong> a few weeks after each job.</li>
</ul>

<h2>Storm marketing mistakes</h2>
<ul>
<li><strong>Waiting for the storm to plan.</strong> You'll be writing texts while the phone rings.</li>
<li><strong>Texting people who never agreed to hear from you.</strong> Bought lists break texting rules and look like a chaser.</li>
<li><strong>Booking more inspections than you can do.</strong> A week's wait you didn't mention becomes a one-star review.</li>
<li><strong>Fear-based ads and stock storm photos.</strong> Use your real crew and real local jobs.</li>
<li><strong>Disappearing between storms.</strong> The roofers homeowners trust are the ones they see all year. Plan the quiet months with the <a href="/guides/home-service-marketing-calendar">home-service marketing calendar</a>.</li>
</ul>

<h2>How we can help</h2>
<p>We set up the storm side before you need it: your Google profile and storm posts, the past-customer list with consent, calm message templates, missed-call text-back on every package and AI answering from the Growth package for the call surge, and review requests after every job. Campaigns to past customers run on our <a href="/marketing/roofing/email-sms-campaigns">email and text campaigns for roofers</a>. Ads are {{PRICE:ads}}. We sell {{PRICE:plans}}, and we never write ads that promise insurance outcomes. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["How do roofers market after a hailstorm?", "Check on past customers in the hit area first, post a calm update on your Google profile and website, answer every call, work the streets around your existing jobs, and only raise ad spend if you can inspect within days. No scare tactics."],
      ["Can a roofer promise insurance will pay for a new roof?", "No. The insurer and the policy decide what's covered. You can explain how claims usually work and document the damage, but promising coverage misleads homeowners and can break state rules."],
      ["Can a roofer waive or cover the deductible?", "In many states, no. Texas, for example, prohibits contractors and roofers from offering to waive a deductible or rebate it. Check your own state's rules and never put a deductible offer in an ad."],
      ["Is door-knocking after a storm legal?", "Usually, with conditions. Many towns require solicitor permits, no-soliciting signs should be respected, and the FTC's Cooling-Off Rule generally gives buyers three business days to cancel door-to-door sales of $25 or more. Check your local and state rules."],
      ["How do I find where hail hit?", "NOAA's Storm Prediction Center publishes preliminary hail and wind reports by location. Use them to pick towns, then confirm by driving the area and talking to past customers."],
      ["Can I text homeowners after a storm?", "Past customers who agreed to hear from you, yes, with a calm, helpful message. Texting strangers or bought lists breaks texting rules and makes you look like a storm chaser."],
      ["How do I stand out from storm chasers?", "Show that you're local and permanent: a verified Google profile with recent local reviews, a local address and phone number, photos of jobs in nearby towns, and calm, honest answers about insurance."],
    ],
  },
];

/** slug -> { topics: string[] }. Topics come from architecture.mjs (maps, reviews, crm, calls, booking, repeat, seo, trades). */
export const meta = {
  "roofing-marketing-ideas": { topics: ["trades", "seo", "repeat"] },
  "roofing-marketing-budget": { topics: ["seo", "trades"] },
  "roofing-lead-generation-companies": { topics: ["seo", "trades"] },
  "google-local-services-ads-for-roofers": { topics: ["seo", "maps", "trades"] },
  "google-ads-for-roofers": { topics: ["seo", "trades"] },
  "facebook-ads-for-roofers": { topics: ["seo", "repeat", "trades"] },
  "storm-damage-roofing-marketing": { topics: ["trades", "calls", "repeat"] },
};

/** Trade + service pages served at /marketing/roofing/<service> (interface Combo). trade is always "roofing". */
export const combos = [
  {
    service: "maintenance-plans",
    title: "Roof Maintenance Plans: Repeat Revenue for Roofers",
    description: "Roof maintenance and annual inspection plans for roofing companies: gutter add-ons, billing and reminders set up for you, and a path to the replacement later.",
    h1: "Roof maintenance plans: repeat revenue in a trade where the product lasts decades",
    lede: "You put on a good roof and the customer won't need another for a very long time. Great for them, hard on you: every year starts from zero. A simple maintenance or annual inspection plan keeps you in touch with every roof you've done, brings in steady money between storms, and puts you first in line when the next roof is due.",
    why: `<p>Roofing has a repeat-revenue problem other trades don't. An HVAC company sells a tune-up every year; a roofer sells a roof and then disappears for a long stretch, and by the time that house needs work again, the homeowner has forgotten your name or sold the house. Meanwhile ${NRCA_MAINT()} recommends that homeowners have their roofs inspected at least twice a year, ideally spring and fall, and after severe weather. Most homeowners never do it, because nobody offers it in a way that's easy to say yes to.</p>
<p>A roof maintenance plan turns that advice into a product: one or two inspections a year with a short written report and photos, gutter cleaning or a gutter check, small fixes like sealing a boot or replacing a few shingles at a member rate, and a priority spot after a storm. It works best for customers whose roofs you installed or recently repaired, and for homeowners with older roofs who aren't ready to replace yet. Commercial property managers often want the same thing on a schedule.</p>
<p>The plan feeds the rest of the business. Each visit finds the small problems before they become leaks, which builds the trust that wins the replacement when it's finally due. Members are the first people you check on after hail. Each visit is a natural moment to ask for a Google review or a referral. And the monthly or yearly billing gives you money in the slow months that doesn't depend on the weather.</p>
<p>Be honest about what it isn't: a plan doesn't extend a manufacturer's warranty unless the manufacturer says so, and it isn't insurance. Write down what's included, what costs extra, how renewal works and how to cancel, and follow your state's automatic-renewal rules. Start with the numbers in our <a href="/tools/maintenance-plan-calculator">maintenance plan calculator</a> and the sales side in <a href="/guides/how-to-sell-maintenance-plans">how to sell maintenance plans</a>.</p>
<p>We set up the sign-up page, automatic billing, visit reminders, the member list and the offer messages to past customers. The system runs on the CRM, included from {{PRICE:pkgGrowth}}; designing the plan and selling it with you is part of {{PRICE:pkgPartner}}. We confirm setup and any processing fees in writing first.</p>`,
    tactics: [
      ["One simple plan first", "A yearly or twice-yearly inspection with a photo report, a gutter check or cleaning, and a member rate on small repairs. Add a second level only once people ask for more."],
      ["Offer it at the final walkthrough", "The best moment to sell a plan is when the new roof looks great and the customer trusts you. Send the sign-up link by text the same day, with the first visit timed for next spring or fall."],
      ["Sell it to past customers", "A campaign to customers who agreed to hear from you: the twice-a-year inspection advice, what you check, and a link to join. Past repair customers with older roofs are the best fit."],
      ["Gutters as the hook", "Gutter cleaning or a gutter check is the part homeowners understand right away. Bundle it with the roof inspection so the plan feels useful in a year with no storms."],
      ["Members first after storms", "Promise members a priority inspection after severe weather in their area, and keep that promise. It's the most valuable perk you can offer, and it costs you nothing in a quiet year."],
    ],
    faq: [
      ["What should a roof maintenance plan include?", "Most start with one or two inspections a year and a written report with photos, gutter cleaning or a gutter check, a member rate on small repairs, and priority after storms. Write down what's included and what costs extra."],
      ["How often should a roof be inspected?", "The National Roofing Contractors Association recommends at least twice a year, preferably spring and fall, and again after severe weather. A plan makes that easy for homeowners to actually do."],
      ["Does a maintenance plan extend my roof warranty?", "Not by itself. Only the manufacturer or your own written warranty terms decide that. Some manufacturer warranties have maintenance conditions, so read the terms and say exactly what the plan does and doesn't do."],
      ["Who should I sell a roof maintenance plan to?", "Customers whose roofs you installed or repaired, homeowners with older roofs who aren't ready to replace, and property managers who want inspections on a schedule."],
      ["What does it cost to set up?", "The sign-up page, billing, reminders and member list run on the CRM, included from {{PRICE:pkgGrowth}}. Designing and selling the plan with you is part of {{PRICE:pkgPartner}}. We confirm setup and any processing fees in writing first."],
    ],
  },
  {
    service: "hiring-pages",
    title: "Roofing Recruiting: Hiring Pages for Crews and Reps",
    description: "Roofing recruiting made faster: a hiring page for crews and sales reps, a two-minute application, instant replies and an applicant board before storm season.",
    h1: "Roofing recruiting: hire crews and sales reps before the storm, not after",
    lede: "Hail hits, the phone lights up, and you can't book inspections fast enough because you're two crews and three reps short. Every roofer is hiring the same week. The ones who fill seats are the ones whose job page is already live and who reply to applicants the same day.",
    why: `<p>Roofing hiring is lumpy. Work piles up in storm season and spring, and quiets down in winter, so most roofers hire in a rush, at the same moment as every other roofer in town. Good installers, crew leads and sales reps get several offers. Hiring works like leads: the company that's clear, fast and easy to reach wins, and the one with a vague ad and a voicemail box loses.</p>
<p>A roofing hiring page fixes the slow parts. It says what each role pays (a range, commission structure for reps, or per-square rates for crews if that's how you pay), what a week looks like, how you handle safety and gear, where the work is, and photos of your real crew. The application takes two minutes on a phone, with no resume needed to start. The moment someone applies, they get a text or email with the next step and a link to book a call, and they land on one applicant board so nobody slips through while you're on a roof.</p>
<p>Build it before you need it. A page that's live in the quiet months collects applicants you can call when the work comes, and the same page works for every channel: point your job posts, Facebook, your trucks, a card at the supply house counter and your Google profile at it. With job posting markup, the opening can be eligible to show in Google's job results, per ${G_JOBS()}.</p>
<p>Two things to get right: some states and cities require a pay range in job posts, and whether a rep or crew is an employee or a contractor has legal consequences, so have someone who knows employment law check your roles and your form. Ask only what you need for the job.</p>
<p>We build the page, the application, the instant replies and the applicant board. It runs on the website and CRM, included from {{PRICE:pkgGrowth}}. You interview and decide; we're not a recruiting agency. More on the service at <a href="/services/hiring-pages">hiring pages</a>.</p>`,
    tactics: [
      ["Separate pages for each role", "Installers and crew leads, sales reps, and office or production staff want different things. Each gets its own page with pay, schedule and what success looks like."],
      ["Put the pay on the page", "A real range, how commission works for reps, how crews are paid. Applicants skip posts without it, and some places now require it."],
      ["Two-minute phone application", "Name, phone, role, experience, when they can start, and whether they have their own tools or truck. Everything else can wait for the call."],
      ["Reply the same hour", "An instant text with the next step and a booking link, then a call from you or a crew lead the same day. The roofer who calls first usually gets the interview."],
      ["Recruit year-round, hire in season", "Keep the page live in winter and keep a warm list. When storm season arrives, you're calling people who already applied instead of starting from zero."],
    ],
    faq: [
      ["How do roofing companies find workers fast?", "Have a clear job page live before the busy season, put the pay on it, make the application take two minutes on a phone, and reply to every applicant the same day. Speed wins hires the same way it wins jobs."],
      ["How do I recruit roofing sales reps?", "Be specific about how reps are paid, where leads come from, the training you give and what a good month looks like. Strong reps compare lead flow and commission, so say plainly what you provide."],
      ["Should I post roofing jobs on Indeed or Facebook?", "Yes, but point every post at your own hiring page so all applicants land in one board and get the same instant reply. That way you can see which channel brings people who actually get hired."],
      ["Do I have to list pay in roofing job posts?", "In some states and cities, yes. Even where it isn't required, posts with pay get more serious applicants. Have someone who knows employment law check your posts and forms."],
      ["What does a roofing hiring page cost?", "It runs on the website and CRM, included from {{PRICE:pkgGrowth}}. We confirm what's included before you start."],
    ],
  },
];
