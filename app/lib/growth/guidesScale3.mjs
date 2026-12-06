// "Growing your company" guides, batch 3 (added 2026-12-06). Audience: owners, GMs and ops/marketing managers of
// home-service companies with 5 to 40 technicians (roughly $1M to $10M a year). Pillar of the cluster:
// /guides/home-service-business-stuck-at-2-million. Siblings linked where useful.
//
// Queries and intent:
// 1. home-service-marketing-budget-by-revenue: "marketing budget for a $3 million hvac company", "how much should a home
//    service company spend on marketing", "marketing budget percentage of revenue plumbing", "marketing spend per truck".
//    Intent: an owner at $1M to $10M setting next year's budget. Gap: page 1 gives one agency's percentage with no
//    bottom-up math, no dollar table by revenue, no per-truck view and no advice on cutting. Our trade-level pages
//    (hvac-marketing-budget, plumbing-marketing-budget) are written for small shops; this one is for multi-truck companies.
// 2. google-business-profile-second-location: "google business profile second location", "service area business multiple
//    locations", "can I have two google business profiles", "expanding home service business to new city google",
//    "google business profile for each office". Intent: a growing shop opening a second office or entering a new metro.
//    Gap: most pages either repeat "one profile per location" or sell fake-address tricks. None gives a decision table for
//    the real situations (staffed office, tech who lives there, warehouse, virtual office) plus a 90-day launch plan.
// 3. google-reviews-from-technicians: "how to get technicians to ask for reviews", "technician review incentive", "tech names
//    in google reviews", "review spiff for technicians", "how to get more google reviews with a large team". Intent: a 10+
//    tech shop where a few techs get reviews and most don't. Gap: pages recommend paying techs per 5-star review and
//    telling customers to mention the tech, without reading Google's policy, which lists both quota requests and asking
//    staff to solicit reviews that identify a staff member as rating manipulation.
//
// Sources read 2026-12-06: hookagency.com/blog/how-much-should-you-spend-on-marketing/ (5% to 7% for most home service
// companies; 5% if established and booked out, 6% to 7% if growing), hookagency.com/blog/hvac-marketing-budget/ (7% to 10%
// for small-to-midsize HVAC), webfx.com/industries/home-repair/home-services/budget/ (10% to 20%), pipelineon.com/blog/
// marketing-spend/ (under $1M 5% to 10%, $1M to $3M 8% to 12%, $3M+ 10% to 15% in competitive metros, defensive operators
// 5% to 7%), (loaded marketing manager cost now cites BLS via the marketing-manager-vs-agency guide;
// Hook figures no longer on that page), servicetitan.com/blog/data-call-booking-rates (2022 booking rates), support.google.com/business/
// answer/3038177 (guidelines: virtual offices, co-working, one profile per location, separate staff, signage, hybrid),
// support.google.com/business/answer/9157481 (20 service areas, about 2 hours' drive, SABs one profile for the area),
// sterlingsky.ca 2-hour-rule article (Colan Nielsen, Dec 29 2025: overlap is the main cause of second-location
// verification failure), support.google.com/contributionpolicy/answer/7400114 (incentives, gating, conflict of interest,
// rating manipulation: no on-premises pressure, no staff quotas, no staff soliciting reviews with specific content or
// content that identifies a staff member).
// The brief asked guide 3 to tell customers to mention the tech by name and to reward named mentions. Google's policy lists
// staff soliciting reviews "including content that identifies a staff member" as rating manipulation, so the page tells
// owners NOT to ask for names, to count names customers give on their own, and to pay for the ask, not for reviews.
// Rules followed: TableTurnerr prices only via {{PRICE:<key>}} tokens; only the two case studies in OWNER-FACTS.md; no
// technician leaderboard, no rank tracking, Google reviews only; budget splits and review math are labeled examples.
const DATE = "2026-12-06";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Budget sources (read 2026-12-06)
const HOOK_PCT = (t = "Hook Agency") => A("https://hookagency.com/blog/how-much-should-you-spend-on-marketing/", t);
const HOOK_HVAC = (t = "its HVAC budget page") => A("https://hookagency.com/blog/hvac-marketing-budget/", t);
const WEBFX = (t = "WebFX") => A("https://www.webfx.com/industries/home-repair/home-services/budget/", t);
const PIPELINE = (t = "Pipeline On") => A("https://pipelineon.com/blog/marketing-spend/", t);
const ST_BOOK = (t = "ServiceTitan's 2022 booking-rate data") => A("https://www.servicetitan.com/blog/data-call-booking-rates", t);

// Google Business Profile sources (read 2026-12-06)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_AREA = (t = "Google's service area help page") => A("https://support.google.com/business/answer/9157481", t);
const STERLING = (t = "Sterling Sky") => A("https://www.sterlingsky.ca/the-google-business-profile-2-hour-rule-is-a-myth-why-your-google-verification-is-actually-failing/", t);

// Review policy (read 2026-12-06)
const POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);

const WHO = `TableTurnerr is a small, owner-run team. When you call (332) 333-1008, you talk to one of the founders, not a sales rep.`;

export const guidesScale3 = [
  // ---------------------------------------------------------------- 1. Marketing budget by revenue
  {
    slug: "home-service-marketing-budget-by-revenue",
    path: "/guides/home-service-marketing-budget-by-revenue",
    title: "Home Service Marketing Budget by Revenue: $1.5M to $10M",
    description: "How much a $1.5M to $10M home service company should spend on marketing: % of revenue ranges in dollars, a bottom-up build, spend per truck and how to cut.",
    h1: "Marketing budget for a home service company doing $1.5M to $10M",
    lede: "Most published advice puts a home service marketing budget somewhere between 5% and 20% of revenue, which for a $3 million HVAC or plumbing company means roughly $150,000 to $600,000 a year. That range is too wide to plan with. The better way is to start from the published ranges as a sanity check, then build the number from the bottom up: how many new customers you need, how many calls that takes at your booking rate, and what a booked job costs in each channel.",
    eyebrow: "Growing your company", readMinutes: 11, article: { date: DATE },
    ctaTitle: "Want a marketing team that answers to your numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Use 5% to 7% of revenue if you're established and mostly want to hold your ground, 7% to 10% if you're adding trucks, and only go past 10% with tracking good enough to prove cost per booked job. Then check that number against a bottom-up build: revenue goal, new customers needed, booked jobs, calls, and cost per booked job by channel. If the two numbers disagree, the bottom-up one wins, and it usually tells you to fix booking rate before you buy more calls.</p></div>

<h2>What the published ranges say (and why they disagree)</h2>
<p>Here is what the sources that rank for this question say, checked December 2026:</p>
<ul>
<li>${HOOK_PCT()} recommends 5% to 7% of revenue for most home service companies: about 5% if you're established and booked out, 6% to 7% if you're growing. ${HOOK_HVAC("Its HVAC budget page")} puts small-to-midsize HVAC companies at 7% to 10%.</li>
<li>${PIPELINE()} breaks it out by size: 8% to 12% for $1M to $3M operators, 10% to 15% for $3M+ companies in competitive metros, and 5% to 7% for defensive operators with strong referral bases.</li>
<li>${WEBFX()} says 10% to 20% of revenue.</li>
</ul>
<p>All three are marketing agencies, and agencies are paid out of this budget. Treat the numbers as directional. They also hide three things that matter more than the percentage:</p>
<ul>
<li><strong>Gross margin.</strong> A percentage of revenue ignores what you keep. Some operators budget as a share of gross profit instead. At 7% of revenue, a shop with a 50% gross margin is spending 14% of its gross profit on marketing. A shop at 40% gross margin spending the same 7% is spending 17.5% of gross profit. Same percentage, very different pain.</li>
<li><strong>Your repeat base.</strong> A company with 2,500 active maintenance members gets a big share of its work without paying for a new lead. It can grow at 5%. A company with no membership program has to buy most of its growth.</li>
<li><strong>Your booking rate.</strong> ${ST_BOOK()} showed plumbing averaging 43% and HVAC 38% in June, with shops of 25+ techs at 59% and shops under 5 techs at 24%. If your CSRs book 45% of good calls and a competitor books 70%, they need far fewer calls to fill the same board. Budget percentages assume you convert at an average rate. See our guide to <a href="/guides/call-booking-rate">call booking rate</a>.</li>
</ul>

<h2>Published ranges in dollars by revenue</h2>
<table>
<thead><tr><th>Annual revenue</th><th>5% (hold ground)</th><th>7% (steady growth)</th><th>10% (aggressive)</th><th>Monthly at 7%</th></tr></thead>
<tbody>
<tr><td>$1.5M</td><td>$75,000</td><td>$105,000</td><td>$150,000</td><td>$8,750</td></tr>
<tr><td>$3M</td><td>$150,000</td><td>$210,000</td><td>$300,000</td><td>$17,500</td></tr>
<tr><td>$6M</td><td>$300,000</td><td>$420,000</td><td>$600,000</td><td>$35,000</td></tr>
<tr><td>$10M</td><td>$500,000</td><td>$700,000</td><td>$1,000,000</td><td>$58,333</td></tr>
</tbody>
</table>
<p>These figures include everything: ad spend, agency fees or marketing staff, software you buy for marketing, truck wraps and print. If your agency fee sits on a different line in your P&amp;L, add it back before you compare.</p>

<h2>Build the budget from the bottom up</h2>
<p>Here is the math, with a worked example. Swap in your own numbers.</p>
<h3>Step 1: Revenue goal to new customers</h3>
<p>Say you did $3M this year and want $3.6M. About 60% of your revenue ($1.8M) came from existing customers, members and referrals, and you expect that base to bring $1.95M next year. That leaves $1.65M from new customers. If a new customer is worth about $1,100 in their first year (a mix of repair calls and some replacements), you need 1,500 new customers, or 125 a month.</p>
<h3>Step 2: New customers to booked jobs</h3>
<p>Not every booked job runs. If about 90% of booked jobs actually happen (the rest cancel or no-show), you need about 139 booked new-customer jobs a month.</p>
<p>If part of the goal is replacements, add a close-rate step. Want 120 more system replacements next year and your comfort advisors close 40% of in-home estimates? You need 300 replacement estimates run.</p>
<h3>Step 3: Booked jobs to calls</h3>
<p>At a 60% booking rate on good new-customer calls, 139 booked jobs takes about 232 calls a month. At 70%, it takes about 199. That 10-point lift in booking rate does the work of 33 extra calls a month, every month, without a dollar of new ad spend.</p>
<h3>Step 4: Calls to dollars by channel</h3>
<p>Now price the booked jobs by where they come from. The cost per booked job below is an assumption for the example, not a benchmark. Pull your real numbers from call tracking and your field software (see <a href="/guides/how-to-track-lead-sources">how to track lead sources</a>).</p>
<table>
<thead><tr><th>Channel</th><th>Booked jobs a month</th><th>Assumed cost per booked job</th><th>Monthly cost</th></tr></thead>
<tbody>
<tr><td>Google Ads</td><td>50</td><td>$160</td><td>$8,000</td></tr>
<tr><td>Local Services Ads</td><td>35</td><td>$110</td><td>$3,850</td></tr>
<tr><td>SEO and Google profile (organic)</td><td>40</td><td>About $63 (fixed $2,500 a month of content and profile work)</td><td>$2,500</td></tr>
<tr><td>Reviews, referrals and repeat programs</td><td>14</td><td>$50</td><td>$700</td></tr>
<tr><td>Management (agency or staff)</td><td></td><td></td><td>$3,500</td></tr>
<tr><td><strong>Total</strong></td><td><strong>139</strong></td><td></td><td><strong>$18,550</strong></td></tr>
</tbody>
</table>
<p>That's about $222,600 a year, or 6.2% of the $3.6M goal. It lands inside the published range, but now you know why, and you know which lever to pull. For what a lead costs before booking, see <a href="/guides/cost-per-lead-for-contractors">cost per lead for contractors</a> and <a href="/guides/google-local-services-ads-cost-per-lead">Local Services Ads cost per lead</a>.</p>

<h2>A sample channel split at four sizes</h2>
<p>This is an example of how a split might look, not a benchmark. It assumes 8% of revenue at $1.5M, 7% at $3M and 6% at $6M and $10M, because larger companies usually have a bigger repeat base. Your split should come from your own cost per booked job.</p>
<table>
<thead><tr><th>Monthly line</th><th>$1.5M ($10,000/mo)</th><th>$3M ($17,500/mo)</th><th>$6M ($30,000/mo)</th><th>$10M ($50,000/mo)</th></tr></thead>
<tbody>
<tr><td>Google Ads</td><td>$3,000</td><td>$5,250</td><td>$9,000</td><td>$15,000</td></tr>
<tr><td>Local Services Ads</td><td>$2,000</td><td>$2,625</td><td>$4,000</td><td>$6,000</td></tr>
<tr><td>SEO and content</td><td>$1,200</td><td>$2,100</td><td>$3,500</td><td>$5,000</td></tr>
<tr><td>Google profile and reviews</td><td>$500</td><td>$875</td><td>$1,000</td><td>$1,500</td></tr>
<tr><td>Repeat and membership marketing</td><td>$800</td><td>$1,750</td><td>$3,500</td><td>$6,000</td></tr>
<tr><td>Brand, trucks and other</td><td>$500</td><td>$1,400</td><td>$3,000</td><td>$6,500</td></tr>
<tr><td>Agency or staff cost</td><td>$2,000</td><td>$3,500</td><td>$6,000</td><td>$10,000</td></tr>
</tbody>
</table>
<p>Two patterns are worth noticing. The repeat and membership line grows faster than the rest, because a big customer list is the cheapest source of work you own. And the staff line jumps between $3M and $6M, which is usually where an owner stops running marketing personally. Whether that should be a hire or an agency is its own question, covered in <a href="/guides/marketing-manager-vs-agency-home-services">marketing manager vs agency</a>.</p>

<h2>Marketing spend per truck</h2>
<p>Operators often think in trucks, not percentages. The math is the same: revenue per truck times your budget percentage.</p>
<table>
<thead><tr><th>Revenue per truck</th><th>At 5%</th><th>At 7%</th><th>At 10%</th></tr></thead>
<tbody>
<tr><td>$150,000</td><td>$625/mo</td><td>$875/mo</td><td>$1,250/mo</td></tr>
<tr><td>$200,000</td><td>$833/mo</td><td>$1,167/mo</td><td>$1,667/mo</td></tr>
<tr><td>$250,000</td><td>$1,042/mo</td><td>$1,458/mo</td><td>$2,083/mo</td></tr>
</tbody>
</table>
<p>A new truck is different. It has no repeat base yet, so you buy most of its work up front. Example: a truck running 3 jobs a day for 22 days is 66 jobs a month. If dispatch can hand it half of those from overflow and repeat customers, you need about 33 new booked jobs. At $140 a booked job, that truck needs about $4,600 a month in marketing for its first few months, far above the steady-state number. Plan for it before the truck shows up, not after the tech is sitting in the shop.</p>

<h2>Seasonality: front-load paid, keep SEO steady</h2>
<ul>
<li><strong>Raise paid spend before the peak, not in the middle of it.</strong> Push Google Ads and LSA budgets up in the weeks before your busy season starts. Once the board is full and calls are rolling over, extra paid spend buys calls you can't run.</li>
<li><strong>Use the shoulder months for your own list.</strong> Tune-up and maintenance campaigns, past-customer win-back and unsold-estimate follow-up cost very little and fill the slow weeks. See <a href="/guides/win-back-past-customers">win back past customers</a> and <a href="/guides/how-to-sell-maintenance-plans">how to sell maintenance plans</a>.</li>
<li><strong>Keep SEO and review work flat all year.</strong> Organic results take months to build and are slow to come back if you stop. Turning them off in winter to save $2,000 a month costs you next summer.</li>
<li><strong>Fix peak-season answering first.</strong> A missed call in July costs the same ad dollar as a booked one. Read <a href="/guides/call-overflow-home-services">how to handle call overflow</a> before you raise the summer budget.</li>
</ul>

<h2>How to cut without killing the pipeline</h2>
<p>When cash is tight, cut in this order:</p>
<ol>
<li><strong>Spend with no booked jobs attached.</strong> Keywords, zip codes and campaigns that produced calls but no booked jobs in 90 days. You need call tracking to see this.</li>
<li><strong>Brand and vanity spend.</strong> Billboards, sponsorships and radio you can't tie to calls. Keep the truck wraps.</li>
<li><strong>Paid spend in hours you can't answer.</strong> If nobody books calls at 9pm, stop paying for 9pm clicks, or put coverage on those hours.</li>
<li><strong>Trim, don't stop, Google Ads and LSA.</strong> Lower daily budgets keep the account history and are easy to raise again.</li>
</ol>
<p>Don't cut: review requests, Google profile work, SEO, and marketing to your own customer list. They are the cheapest booked jobs you have, and they are the slowest to rebuild.</p>

<h2>What to do this month</h2>
<ul>
<li>Pull last year's revenue split: new customers vs existing customers, members and referrals.</li>
<li>Get your real booking rate on good calls and your cost per booked job by channel for the last 90 days.</li>
<li>Run the four-step build above with your numbers, then compare it with 5%, 7% and 10% of your goal.</li>
<li>Write a monthly calendar that raises paid spend before peak and keeps SEO and reviews flat.</li>
<li>Decide who owns the number: you, a hire or an agency. Then ask for a monthly report in booked jobs, not clicks. Our guide on <a href="/guides/is-my-marketing-agency-working">whether your marketing agency is working</a> lists what that report should show.</li>
</ul>
<p>If growth has stalled even with a healthy budget, the issue may not be marketing at all. Read <a href="/guides/home-service-business-stuck-at-2-million">why home service companies get stuck at $2 million</a>.</p>

<h2>Where TableTurnerr fits</h2>
<p>If you want the management line run by a team instead of a hire, it's {{PRICE:topFull}}, with ad spend billed separately. That covers Google Ads, LSA and Meta ads, SEO and AI search, your Google profile, reviews, the CRM, your website, weekly audits of ads, calls and follow-ups, and 3 strategy calls a month with the founders. For comparison, agency retainers for contractors run from a few hundred dollars to over $10,000 a month (see <a href="/guides/home-service-marketing-agency-cost">what a marketing agency costs</a>), and a full-time marketing manager runs roughly $9,400 to $19,900 a month once benefits and payroll costs are added, using BLS pay data (see <a href="/guides/marketing-manager-vs-agency-home-services">marketing manager vs agency</a>). A strong in-house marketer can be the better fit at $6M and up, especially one who manages vendors well. ${WHO} See <a href="/pricing">all packages</a>. For trade-level budgets written for smaller shops, see the <a href="/guides/hvac-marketing-budget">HVAC marketing budget</a> and <a href="/guides/plumbing-marketing-budget">plumbing marketing budget</a> guides.</p>`,
    faq: [
      ["How much should a $3 million HVAC company spend on marketing?", "Published agency advice ranges from about 5% to 10% of revenue for most companies, which is $150,000 to $300,000 a year at $3M. WebFX goes as high as 20%. Build the number from your new-customer goal, booking rate and cost per booked job, then check it against that range."],
      ["What percentage of revenue should a plumbing company spend on marketing?", "Hook Agency recommends 5% to 7% for most home service companies, 5% if established and booked out and 6% to 7% if growing. Pipeline On puts $1M to $3M operators at 8% to 12%. Your margin, repeat base and booking rate decide where you land."],
      ["Should the agency fee count toward the marketing budget?", "Yes. Agency fees, marketing staff, ad spend, marketing software, wraps and print all belong in the same number, or your percentage will look lower than it is."],
      ["How much should I spend on marketing per truck?", "Multiply revenue per truck by your budget percentage. At $200,000 a truck and 7%, that's about $1,167 a month. A brand-new truck needs more for its first few months, because it has no repeat customers yet."],
      ["What should I cut first if I need to lower my marketing budget?", "Cut spend that produced calls but no booked jobs in the last 90 days, then brand spend you can't track, then paid ads in hours nobody answers. Keep review requests, Google profile work, SEO and marketing to your own customers."],
    ],
  },

  // ---------------------------------------------------------------- 2. Google Business Profile second location
  {
    slug: "google-business-profile-second-location",
    path: "/guides/google-business-profile-second-location",
    title: "Google Business Profile for a Second Location: The Rules",
    description: "When a home service company can have a second Google Business Profile, what counts as a real location, how to launch it without suspension, and a 90-day plan.",
    h1: "Google Business Profile for a second location: when you can have one, and how to launch it",
    lede: "You can have a second Google Business Profile only for a real second location: an office or shop with its own staff working there during business hours, signage, and its own service area. A tech who lives in the new town, a storage unit or a virtual office doesn't qualify. For towns you serve without an office, the answer is service-and-town pages on your website, not more profiles.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Opening a second location? Get the profile right the first time.",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google allows one profile per location, and for service businesses only where each location has separate staff. A service-area business gets one profile for the whole area it serves, up to 20 service areas, within about 2 hours' drive of its base. Virtual offices aren't eligible. Give the second office its own local phone number, a service area that doesn't overlap the first one, its own page on your website, and its own reviews from jobs dispatched from there.</p></div>

<h2>What Google's rules actually say</h2>
<p>These come straight from ${G_GUIDE()} and ${G_AREA()}, checked December 2026:</p>
<ul>
<li><strong>One profile per location.</strong> Google says not to create more than one page for each location, in one account or several. For service businesses with separate staff at each location, you're allowed one profile for each location.</li>
<li><strong>Service-area businesses get one profile for the area.</strong> If you go to customers and don't serve them at your address, you should have one profile for the central office with a service area, and remove the address from public view.</li>
<li><strong>Up to 20 service areas</strong>, and the overall area shouldn't extend beyond about 2 hours of driving time from where the business is based.</li>
<li><strong>No virtual offices.</strong> A mailing address you rent but don't work from isn't eligible. A co-working space only counts if your office there has clear signage and is staffed by your own people during business hours.</li>
<li><strong>Hybrid businesses</strong> (customers can come to you, and you also go to them) can show the address and a service area, but the location has to be staffed and able to receive customers during the stated hours.</li>
<li><strong>Signage.</strong> If you show your address, you're expected to keep permanent signage with your business name there.</li>
</ul>
<p>On the 2-hour guidance, ${STERLING()} argues that Google doesn't enforce a minimum distance between two locations. What causes trouble is overlap: two of your profiles claiming the same towns. In their experience, that's a leading reason second-location verification fails or the new profile gets suspended.</p>

<h2>Does your new location qualify?</h2>
<table>
<thead><tr><th>Your situation</th><th>Separate profile?</th><th>What to do instead</th></tr></thead>
<tbody>
<tr><td>Real office or shop, staff working there during business hours, signage, local dispatch</td><td>Yes</td><td>Launch it with the steps below</td></tr>
<tr><td>Showroom or counter where customers walk in, plus service calls</td><td>Yes, as a hybrid</td><td>Show the address and set a service area</td></tr>
<tr><td>One tech lives in the new town and drives from home</td><td>No</td><td>Cover the town from your main profile if it's in range, and build service-and-town pages</td></tr>
<tr><td>Warehouse, parts yard or storage unit nobody staffs during the day</td><td>No</td><td>Treat it as part of your main location</td></tr>
<tr><td>Co-working desk</td><td>Only with clear signage and your staff there during business hours</td><td>Usually wait until you have a real office</td></tr>
<tr><td>Virtual office, mailbox store or PO box</td><td>Never</td><td>Service-and-town pages and ads targeting that area</td></tr>
</tbody>
</table>
<p>If you aren't sure, ask: could a customer walk in at 10am on a Tuesday and find your people working there? If not, it isn't a location to Google.</p>

<h2>How to launch the second profile</h2>
<h3>1. Get the location real first</h3>
<p>Lease signed, permanent sign up with your business name, staff working from the office during posted hours, and trucks dispatched from there. Verification often uses video now, and you'll need to show the sign, the office and proof you operate there. Don't create the profile until all of this is true.</p>
<h3>2. Give it its own local phone number</h3>
<p>Use a local number for the new office. It can ring your central CSR team or dispatch, as long as it's the number for that location. Put the same number on the location's page on your website. Using your main number on both profiles makes them look like duplicates.</p>
<h3>3. Split the service areas so they don't overlap</h3>
<p>Draw the line before you set anything up. Give each office the towns, zip codes or counties it actually dispatches to, up to 20 each. If both offices sometimes serve a town in between, give it to the one that sends the most trucks there. Then remove that town from the other profile.</p>
<h3>4. Verify the right way</h3>
<p>Expect video verification. Film the sign, the street, the inside of the office, a branded truck and some proof of business at that address. Our guide on <a href="/guides/how-to-verify-google-business-profile">how to verify a Google Business Profile</a> walks through what Google looks for.</p>
<h3>5. Match the business name and categories</h3>
<p>Use your real business name, the same as on the sign. Don't add the city or "near me" unless that's on the sign and your paperwork. Use the same primary category as your main profile if the office does the same work.</p>
<h3>6. Link it to its own location page</h3>
<p>Point the profile's website link to a page for that office (for example, yoursite.com/locations/boise), not your home page. That page should show the office address, local number, hours, the towns it serves, photos of the team and trucks there, and reviews from customers in that area.</p>
<h3>7. Build reviews from that office's jobs</h3>
<p>Send review requests for jobs dispatched from the new office to the new profile's review link. In ServiceTitan, Housecall Pro or Jobber, that usually means setting the review link by business unit or location. The new profile starts at zero, and that's fine. Review velocity from real local jobs is what builds it.</p>

<h2>What changes on your main profile</h2>
<p>Opening a second office changes the first profile too. Do these the same week the new one goes live:</p>
<ul>
<li><strong>Remove the new office's towns</strong> from the main profile's service area, so the two never overlap.</li>
<li><strong>Keep the main profile's details as they are.</strong> Same name, same number, same address. Changing several details at once can trigger a fresh verification.</li>
<li><strong>Update your website's location page for the main office</strong> so it lists only the towns that office serves, and link the two location pages to each other.</li>
<li><strong>Route calls by area.</strong> If a customer from the new office's area calls the main number, your CSRs should book the job under the new location in your field software, so the review request and reporting follow the right office.</li>
<li><strong>Split your reporting.</strong> Track calls, booked jobs and reviews per location from day one. Otherwise you won't know whether the new office is paying for itself.</li>
</ul>

<h2>What not to do</h2>
<ul>
<li><strong>Don't copy or move reviews</strong> from your main profile, and don't ask past customers in the old area to review the new office.</li>
<li><strong>Don't stuff keywords into the name</strong>, like "Smith HVAC Boise Furnace Repair." It breaks Google's naming rules and is a common reason for suspension.</li>
<li><strong>Don't use a fake address</strong>, a virtual office or a tech's house to look local in a new city.</li>
<li><strong>Don't overlap service areas</strong> between your profiles.</li>
<li><strong>Don't create the profile months before the office opens.</strong></li>
</ul>
<p>If a profile does get suspended, read <a href="/guides/google-business-profile-suspended">what to do when your Google Business Profile is suspended</a> before you file anything.</p>

<h2>Towns you serve without an office</h2>
<p>Most growing shops serve far more towns than they have offices. For those, the tool is your website, not more profiles. Build a page for each service in each town that matters (for example, "furnace repair in Meridian"), with real jobs, photos and reviews from that town. Set your main profile's service area to include those towns. Our guides to <a href="/guides/google-business-profile-service-area">Google Business Profile service areas</a> and <a href="/guides/how-to-rank-higher-on-google-maps">ranking higher on Google Maps</a> cover how far a single profile can reach.</p>

<h2>Worked example at three sizes</h2>
<ul>
<li><strong>6 techs, one office, adding a town 40 minutes away:</strong> no second profile. Add the town to your service area and publish three service-and-town pages.</li>
<li><strong>15 techs, opening a staffed office 90 minutes away with 4 techs and a dispatcher:</strong> second profile, new local number, split the service areas by county, launch the location page the week the sign goes up.</li>
<li><strong>30 techs across two metros, thinking about a third:</strong> one profile per staffed office, one location page per profile, review requests routed by business unit, and service-and-town pages for every town between the offices.</li>
</ul>

<h2>90-day launch checklist</h2>
<p><strong>Days 1 to 30</strong></p>
<ul>
<li>Lease signed, sign installed, staff working there during posted hours.</li>
<li>Local phone number set up and routed.</li>
<li>Service areas split on paper, then updated on the main profile.</li>
<li>Location page live on your website with the new address and number.</li>
<li>Profile created and verification submitted, with video ready.</li>
</ul>
<p><strong>Days 31 to 60</strong></p>
<ul>
<li>Photos of the office, team and trucks added. Hours, services and categories filled in.</li>
<li>Review requests from that office's jobs pointed at the new profile.</li>
<li>Address and number listed the same way on the main directories and your field software.</li>
<li>Google Ads and LSA targeting adjusted for the new area.</li>
</ul>
<p><strong>Days 61 to 90</strong></p>
<ul>
<li>Check calls and direction requests in the profile's performance report.</li>
<li>Publish service-and-town pages for the towns the new office serves.</li>
<li>Reply to every review on both profiles.</li>
<li>Confirm no town appears in both profiles' service areas.</li>
</ul>
<p>Adding a location is one of the moves that gets companies past a plateau, but only if the phones, dispatch and reviews follow. See <a href="/guides/home-service-business-stuck-at-2-million">why home service companies get stuck at $2 million</a>.</p>

<h2>Where TableTurnerr fits</h2>
<p>We manage Google Business Profiles (you own the profile, we manage it) and write service-and-town pages. Google profile management and service-and-town pages cost {{PRICE:seo}}. Running profiles for more than one location is priced on a call: call us or book a call for custom pricing. When Cooling Comfort's profile was stuck unverified for months, it was <a href="/results/cooling-comfort-google-reviews">verified 3 days after one free call</a> with us. Google makes the final call on every verification, so we can't promise the same timeline. Want to know where your current profile stands first? Get a <a href="/free-google-maps-audit">free Google Maps audit</a>. ${WHO}</p>`,
    faq: [
      ["Can I have two Google Business Profiles for one business?", "Only if you have two real locations. Google allows one profile per location, and service businesses get one profile per location only when each has separate staff. A service-area business with one office gets one profile for its whole area."],
      ["Can I make a Google Business Profile for a city where I have no office?", "No. A virtual office or rented mailing address isn't eligible, and a tech's home isn't a business location. Add the city to your service area if it's within about 2 hours' drive, and build service-and-town pages on your website."],
      ["How many service areas can a Google Business Profile have?", "Up to 20, according to Google's service area help page, and the overall area shouldn't be more than about 2 hours of driving time from where you're based."],
      ["Why did my second location fail verification?", "Common reasons are a location that isn't clearly staffed or signed, a phone number or name that duplicates the first profile, and service areas that overlap with your other profile. Fix those before trying again."],
      ["Should my second location use the same phone number?", "Give it its own local number, even if calls route to the same CSR team. Two profiles sharing one number look like duplicates to Google."],
      ["Can I move reviews from my main profile to the new location?", "No. Reviews stay on the profile they were left on. Build the new profile's reviews from jobs dispatched from that office."],
    ],
  },

  // ---------------------------------------------------------------- 3. Google reviews from technicians
  {
    slug: "google-reviews-from-technicians",
    path: "/guides/google-reviews-from-technicians",
    title: "How to Get Technicians to Ask for Google Reviews",
    description: "Why a few techs get all the reviews, a job-close script, automation, tracking reviews per tech, incentives that follow Google's rules, and worked math.",
    h1: "How to get your technicians to ask for Google reviews (without breaking Google's rules)",
    lede: "To get more Google reviews from a large team, make the review ask part of how every job closes: the tech mentions it at payment, and your field software sends the request the moment the job is marked complete. Then pay techs for doing the ask, not for star ratings or review counts. Google's policy bans incentives to customers, review gating, and asking staff to hit review quotas or get reviews that name them.",
    eyebrow: "Growing your company", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want every job to end with a review request?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Most of the difference between techs is whether the request goes out at all. Fix that with a 15-second ask at payment and an automatic text sent when the job is marked complete on site. Track two numbers per tech: requests sent as a share of completed jobs, and reviews where customers named them on their own. Reward the first. Never reward 5-star reviews, never give customers anything for a review, and don't tell techs to get customers to mention their name.</p></div>

<h2>Why reviews vary so much by tech</h2>
<p>In a 15-tech shop it's common for two or three techs to collect most of the reviews. Some of that is personality. Most of it is process:</p>
<ul>
<li><strong>The request never goes out.</strong> Techs who close jobs at the end of the day, or forget to close them, trigger the review text at 9pm or not at all.</li>
<li><strong>The ask is missing at the door.</strong> A text from an unknown number gets ignored. The same text after the tech said "you'll get a link from us" gets opened. See <a href="/guides/why-customers-ignore-review-request-texts">why customers ignore review request texts</a>.</li>
<li><strong>Job mix.</strong> A tech running maintenance visits has more happy, low-stress customers than one running no-heat calls at midnight. Compare techs within the same job type.</li>
<li><strong>Techs skip customers they think will be unhappy.</strong> That's review gating, and it's banned. More on that below.</li>
</ul>

<h2>Make the ask part of the job close</h2>
<p>The best moment is right after payment, when the work is done and the customer has just said yes to the invoice. Keep it short and give the customer a real out:</p>
<p><em>"You're all set. In a few minutes you'll get a text from us with a link to Google. If we did a good job today, a quick review really helps a local company like ours. No pressure either way."</em></p>
<p>Two rules for techs. Don't stand over the customer while they write it: Google's policy says merchants shouldn't pressure customers to leave reviews on the spot. And don't ask them to mention your name, for the reason below.</p>

<h2>Train it on ride-alongs, not in a memo</h2>
<p>Techs copy what they see. When a new tech rides with a senior tech for their first weeks, make sure the senior tech is one with a high ask rate, and that the door ask happens on every ride-along job. Add the ask to your job-close checklist next to collecting payment and walking the customer through the work. Then check it the way you check anything else: if a new tech's ask rate is low after 30 days, ride with them for a morning and listen at the door. Most of the time the fix is simple, like completing the job in the truck an hour later instead of at the customer's kitchen table.</p>

<h2>Automate the request when the job is marked complete</h2>
<p>The script works only if the text actually lands within minutes. Set your field software to send the review request when the job status changes to complete, and require techs to complete jobs on site, at payment. ServiceTitan, Housecall Pro and Jobber can all trigger on job status. Our guide on <a href="/guides/servicetitan-review-requests">ServiceTitan review requests</a> covers the setup and common misfires. Send a follow-up email or a second text a couple of days later to anyone who didn't respond.</p>
<p>Make sure the request goes to every customer whose job was completed. The decision of who gets it should never belong to the tech.</p>

<h2>About tech names in reviews</h2>
<p>A lot of review advice says to tell customers "mention my name in the review." Read ${POLICY()} before you train that. Under rating manipulation, Google lists merchants asking staff to solicit a certain number of reviews, and asking staff to solicit reviews with specific content, including content that identifies a staff member. That makes "please mention Mike" a script to drop.</p>
<p>The good news: customers name techs on their own all the time, especially when the tech introduced himself, explained the problem and cleaned up. Those unprompted mentions are a real signal of who's doing the job well, and you can count them.</p>

<h2>Track reviews per tech with a simple weekly tally</h2>
<p>You don't need special software. A shared spreadsheet and 15 minutes on Monday do the job:</p>
<ul>
<li><strong>Column 1: completed jobs per tech</strong> last week, from your field software.</li>
<li><strong>Column 2: review requests sent per tech</strong>, from the same report or your review tool.</li>
<li><strong>Column 3: ask rate</strong> = requests sent divided by completed jobs. This is the number you control and coach.</li>
<li><strong>Column 4: reviews that named the tech</strong>, counted by reading each new Google review.</li>
<li><strong>Column 5: notes</strong> for any review below 4 stars, and who's handling it.</li>
</ul>
<p>Match reviews that don't name a tech to jobs by customer name and date only if it's easy. Don't spend hours on it. The ask rate tells you most of what you need.</p>

<h2>Incentives that work, and ones that get you in trouble</h2>
<p>${POLICY("Google's review policy")} bans offering customers payment, discounts, or free goods or services for a review, bans selectively asking only happy customers, and bans pressuring them. Paying techs per 5-star review is common in the trades, but it pushes exactly the behavior the policy targets.</p>
<table>
<thead><tr><th>Incentive idea</th><th>Risk</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Bonus for a high ask rate (request sent on 95%+ of completed jobs, measured in your field software)</td><td>Low</td><td>Rewards the process, not the review or the rating</td></tr>
<tr><td>Team-wide monthly bonus when the whole shop hits its ask-rate target</td><td>Low</td><td>Builds the habit without pitting techs against each other</td></tr>
<tr><td>Reading reviews that name a tech out loud at the team meeting</td><td>Low</td><td>Recognition for unprompted praise, no ask involved</td></tr>
<tr><td>Cash or prize for each review that names the tech</td><td>Medium</td><td>Pushes techs to ask customers to name them, which Google lists as manipulation</td></tr>
<tr><td>Spiff for every review collected</td><td>Medium to high</td><td>Works like a quota, which Google's policy lists</td></tr>
<tr><td>Spiff only for 5-star reviews</td><td>High</td><td>Invites pressure on customers and skipping unhappy ones</td></tr>
<tr><td>Tech decides who gets the request</td><td>Not allowed</td><td>Selective asking is review gating</td></tr>
<tr><td>Discount, gift card or prize drawing for customers who review</td><td>Not allowed</td><td>Incentives to customers are banned</td></tr>
<tr><td>Techs, family or friends writing reviews</td><td>Not allowed</td><td>Conflict of interest and fake engagement</td></tr>
</tbody>
</table>

<h2>A 10-minute team meeting routine</h2>
<ol>
<li>Read two or three of the week's best reviews aloud, especially ones that name a tech.</li>
<li>Show the ask rate for the shop and for each tech. Thank the people at the top.</li>
<li>Have the tech with the best ask rate share what they say at the door.</li>
<li>Handle anything negative one on one, after the meeting, never in front of the team.</li>
</ol>

<h2>When a bad review names a tech</h2>
<ul>
<li><strong>Don't argue in public and don't name the tech in your reply.</strong> Reply calmly, say you're looking into it, and give a direct number.</li>
<li><strong>Call the customer the same day.</strong> Find out what happened before deciding anything.</li>
<li><strong>Talk to the tech privately.</strong> Get their side, check job notes and photos, and coach if needed.</li>
<li><strong>Fix it if you can.</strong> If the customer updates their review on their own after you make it right, good. Never offer anything in exchange for changing or removing it.</li>
</ul>

<h2>Replying to reviews that name a tech</h2>
<p>Thank the customer and the tech by first name, using the name the customer used. Don't add last names or details the customer didn't mention. Keep it short and specific: "Thanks, Linda. Glad Marcus got your heat back on before the cold snap." Then tell the tech. Being thanked publicly does more for the habit than most bonuses.</p>

<h2>Worked example at 8, 20 and 35 techs</h2>
<p>Assumptions: each tech completes 12 jobs a week (about 4.33 weeks a month). Before: techs remember to send the request on 40% of jobs, and 8% of customers who get it leave a review. After: automation plus the door ask sends a request on 95% of jobs, and 12% respond. These are assumptions for the example, not results. Your real numbers will be lower if many jobs are repeat customers who've already reviewed you.</p>
<table>
<thead><tr><th>Techs</th><th>Jobs a month</th><th>Reviews a month before (40% x 8%)</th><th>Reviews a month after (95% x 12%)</th></tr></thead>
<tbody>
<tr><td>8</td><td>416</td><td>13</td><td>47</td></tr>
<tr><td>20</td><td>1,039</td><td>33</td><td>118</td></tr>
<tr><td>35</td><td>1,819</td><td>58</td><td>207</td></tr>
</tbody>
</table>
<p>Most of the gain comes from the ask rate, which is a process number you control, not from talking customers into anything. If a competitor has 5x your reviews, this is usually the gap.</p>

<h2>Don't forget past customers</h2>
<p>Your customer list is a one-time boost on top of the weekly flow. Presidential Roofing went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a> by asking past customers. Our guide on <a href="/guides/ask-past-customers-for-google-reviews">asking past customers for Google reviews</a> has the messages.</p>

<h2>What to do this week</h2>
<ul>
<li>Check that your field software sends the review request when the job is marked complete, and that the link goes to your Google review page.</li>
<li>Tell techs to complete jobs on site, at payment.</li>
<li>Train the 15-second door script. Remove "mention my name" from any script you use.</li>
<li>Start the weekly spreadsheet: completed jobs, requests sent, ask rate, named mentions.</li>
<li>Move any per-review or 5-star spiff to an ask-rate bonus.</li>
</ul>
<p>Reviews are one piece of getting a growing shop moving again. The bigger picture is in <a href="/guides/home-service-business-stuck-at-2-million">why home service companies get stuck at $2 million</a>.</p>

<h2>Where TableTurnerr fits</h2>
<p>We send a Google review request after every job by text and email, write AI replies to every review, and give new clients free custom NFC review cards that each tech can hand over at the door: a tap opens your Google review page on the customer's phone. Every request goes to Google only, to every customer, with no gating. It starts from {{PRICE:reviews}}. We connect to Jobber as an official integration, Housecall Pro on its plan that allows integrations, and ServiceTitan through Zapier or Make. We don't offer a technician leaderboard, so the weekly tally above stays yours. See <a href="/services/review-generation">review generation</a>. ${WHO}</p>`,
    faq: [
      ["Can I pay technicians for Google reviews?", "You can reward techs for doing the ask, such as a bonus for sending the request on nearly every completed job. Paying per review or only for 5-star reviews works like a quota and invites pressure, and Google's policy lists staff review quotas as rating manipulation."],
      ["Should techs ask customers to mention their name in the review?", "No. Google's policy lists asking staff to solicit reviews with content that identifies a staff member as rating manipulation. Count the names customers give on their own instead."],
      ["How do I track Google reviews per technician?", "Use a weekly spreadsheet: completed jobs and review requests sent per tech from your field software, the ask rate, and a count of new reviews that name each tech. The ask rate is the number to coach."],
      ["Can I give customers a discount for leaving a review?", "No. Google's review policy bans offering customers payment, discounts, or free goods or services for a review."],
      ["When should a technician ask for a review?", "Right after payment, when the job is done. The tech mentions that a text with a Google link is coming, and the field software sends it when the job is marked complete on site."],
    ],
  },
];
