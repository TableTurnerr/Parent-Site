// Website cost guides by trade (added 2026-11-27): plumber, HVAC, electrician, roofing, landscaping/lawn care.
// Topic: "how much does a website cost for a <trade>" queries. Each guide gives the four-route price answer first,
// then trade-specific pages, buyer behavior, price drivers and what to skip. No shared paragraphs between guides.
// Sources checked 2026-11-27: Wix (its own premium-plans article, "current as of November 2026"), Squarespace (its
// published USD pricing file), Durable and Hostinger pricing pages, NiceJob pricing, Project Cost Estimator's per-trade
// cost pages, HireBestFreelance's Fiverr pricing guide, Hook Agency, BrightLocal, IRS, EPA, CSLB, Insurance Journal,
// colorado.public.law. GoDaddy's builder pages refused automated fetches, so no GoDaddy price is quoted.
// TableTurnerr prices are never typed here: {{PRICE:<key>}} tokens are filled from app/lib/pricing.ts.
// 2026-12-03 upgrade of the roofing, plumber, HVAC and electrician pages (landscaping untouched). Search Console:
// "roofing website cost" 5 @ 26, "how much does a roofing website cost" 5 @ 23, "plumber website cost" 3 @ 44, while
// the generic "how much does a website cost" sits near 60. Added per page: a first-year-total table with the formula, a
// worked example using that trade's example numbers from app/lib/trade-presets.ts (labeled as examples), trade pages
// (roofing storm/insurance, before-and-after gallery, financing; plumbing emergency click-to-call and drain/water heater
// town pages; HVAC seasonal calendar and maintenance-plan signup; electrical panel/EV/generator pages), questions to ask
// any provider (domain and site ownership; nothing is said about what happens to OUR sites on cancel), more FAQs.
// Re-read 2026-12-03: Squarespace pricing (now Basic $12 / Core $17 / Advanced $25 yearly, $19-$36 monthly, so the old
// $19/$29/$49 figures were replaced on these four pages), Project Cost Estimator's roofer, plumber, HVAC and electrician
// pages (all "Updated July 2026") and its electrician blog (June 16, 2026), CFPB Regulation Z 12 CFR 1026.24(d). Google
// Workspace ($7 seat) and Domain Name Wire (.com wholesale $10.97) are reused from guidesGsc12/guides12, read there
// 2026-12-03. Wix's premium-plans article was truncated on refetch; Wix figures stay as checked November 2026.
const DATE = "2026-11-27";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const WIX = (t = "Wix") => A("https://www.wix.com/blog/wix-premium-plans", t);
const SQSP = (t = "Squarespace") => A("https://www.squarespace.com/pricing", t);
const DURABLE = (t = "Durable") => A("https://durable.com/pricing", t);
const HOSTINGER = (t = "Hostinger") => A("https://www.hostinger.com/website-builder", t);
const NICEJOB = (t = "NiceJob") => A("https://get.nicejob.com/pricing", t);
const FIVERR_GUIDE = (t = "a 2026 Fiverr pricing guide from HireBestFreelance") => A("https://hirebestfreelance.com/fiverr-web-developers-pricing/", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 local AI visibility study") => A("https://www.brightlocal.com/research/local-ai-visibility-study/", t);
const PCE_PLUMBER = (t = "Project Cost Estimator's plumber page") => A("https://projectcostestimator.com/cost/industry/plumber", t);
const PCE_HVAC = (t = "Project Cost Estimator's HVAC page") => A("https://projectcostestimator.com/cost/industry/hvac", t);
const PCE_ELEC = (t = "Project Cost Estimator's electrician page") => A("https://projectcostestimator.com/cost/industry/electrician", t);
const PCE_ELEC_BLOG = (t = "its electrician cost breakdown") => A("https://projectcostestimator.com/blog/electrician-website-cost-2026", t);
const PCE_ROOF = (t = "Project Cost Estimator's roofer page") => A("https://projectcostestimator.com/cost/industry/roofer", t);
const PCE_LAND = (t = "Project Cost Estimator's landscaper page") => A("https://projectcostestimator.com/cost/industry/landscaper", t);
const EPA_LEAK = (t = "EPA WaterSense") => A("https://www.epa.gov/watersense/fix-leak-week", t);
const EPA_OUTDOOR = (t = "EPA WaterSense") => A("https://www.epa.gov/watersense/outdoors", t);
const EPA_REFRIG = (t = "EPA's May 2026 fact sheet") => A("https://www.epa.gov/system/files/documents/2026-05/fact-sheet-san-12166-technology-transitions-frm.pdf", t);
const IRS_25C = (t = "the IRS") => A("https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit", t);
const IRS_30C = (t = "the IRS") => A("https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit", t);
const CSLB = (t = "California's contractor board") => A("https://www.cslb.ca.gov/Resources/IndustryBulletins/Online_Marketplace_Fast_Facts.pdf", t);
const TX_DEDUCTIBLE = (t = "Insurance Journal") => A("https://www.insurancejournal.com/news/southcentral/2019/08/08/535216.htm", t);
const CO_DEDUCTIBLE = (t = "Colorado statute 6-22-105") => A("https://colorado.public.law/statutes/crs_6-22-105", t);
// Added 2026-12-03 for the trade-page upgrade (read on the linked pages that day):
const READ = "December 3, 2026";
const GWS = (t = "Google Workspace") => A("https://workspace.google.com/pricing", t);
const DNW = (t = "Domain Name Wire") => A("https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/", t);
const REGZ = (t = "the CFPB's Regulation Z advertising rule") => A("https://www.consumerfinance.gov/rules-policy/regulations/1026/24/", t);

export const guides13 = [
  {
    slug: "plumber-website-cost",
    path: "/guides/plumber-website-cost",
    title: "How Much Does a Plumber Website Cost? (2026 Price Guide)",
    description: "Plumber website cost in 2026: $12/mo DIY to $17,400 agency builds, first-year totals, and the emergency, drain and water heater pages a plumber needs.",
    h1: "How much does a plumber website cost?",
    lede: "A plumber website costs about $12 to $49 a month on a builder you run yourself, about $2,200 to $7,250 from an experienced freelancer, or $5,800 to $17,400 from an agency. What you should pay depends on whether you want a page that looks fine or a site that gets the 11 p.m. burst-pipe call.",
    eyebrow: "Website costs", readMinutes: 9, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want a plumbing site that brings in calls, not just visits?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a builder plan costs about $12 to $49 a month paid yearly. A marketplace freelancer charges roughly $150 to $750 for a basic site. A full plumbing site with service-area pages runs about $2,200 to $7,250 from an experienced freelancer and $5,800 to $17,400 from an agency, per ${PCE_PLUMBER()} (updated July 2026, re-read ${READ}). Counting hosting and upkeep, year one lands around $240 to $680 if you do it yourself, $2,560 to $9,050 with a freelancer, or about $1,390 on a done-for-you plan like NiceJob's. Ours is {{PRICE:website}}.</p></div>
<h2>Plumber website cost by route, with first-year totals</h2>
<table>
<thead><tr><th>Route</th><th>Up front</th><th>Monthly after launch</th><th>First-year total</th><th>What's usually missing for a plumber</th></tr></thead>
<tbody>
<tr><td>DIY or AI builder</td><td>$0 (your time)</td><td>About $12 to $49 plan, plus email and domain</td><td>About $240 to $680</td><td>Service-area pages, a review engine, anyone to follow up on form leads</td></tr>
<tr><td>Marketplace freelancer</td><td>About $150 to $750</td><td>Hosting, about $25 in our example</td><td>About $450 to $1,050</td><td>Edits and SEO, all extra or not offered</td></tr>
<tr><td>Experienced freelancer</td><td>About $2,200 to $7,250</td><td>About $30 to $150</td><td>About $2,560 to $9,050</td><td>Ongoing work after launch</td></tr>
<tr><td>Agency</td><td>About $5,800 to $17,400</td><td>About $30 to $150, often a retainer on top</td><td>About $6,160 to $19,200</td><td>Monthly fees for anything new</td></tr>
<tr><td>Done-for-you monthly</td><td>$0 to a setup fee</td><td>From about $99</td><td>About $1,387 at NiceJob's prices</td><td>Varies a lot: ask what growth work is actually included</td></tr>
</tbody>
</table>
<div class="callout"><p><strong>First-year total = up-front build + (monthly cost x 12).</strong> The builder row adds one ${GWS()} email seat ($7 x 12 = $84) and a .com renewal of about $11 (the $10.97 wholesale price reported by ${DNW()}): $12 x 12 + $95 = $239, and $49 x 12 + $95 = $683. The freelancer row is $2,200 + ($30 x 12) = $2,560 up to $7,250 + ($150 x 12) = $9,050. NiceJob is $99 x 12 + $199 setup = $1,387.</p></div>
<p>Where the numbers come from: ${SQSP()} lists Basic at $12, Core at $17 and Advanced at $25 a month paid yearly, or $19 to $36 paying month to month (read ${READ}). ${WIX()} lists Light $17, Core $29 and Business $39 a month on yearly plans, and ${DURABLE()} lists Launch $25 and Grow $49 (both checked November 2026). ${HOSTINGER()} advertises plans from $1.99 a month, but only on a 48-month prepay. Marketplace figures are the example Fiverr WordPress packages ($150, $350, $750) in ${FIVERR_GUIDE()}. Freelancer, agency, running-cost and call-tracking figures are from ${PCE_PLUMBER()}, which puts a standard plumbing build at about $4,700 and the build time at 3 to 8 weeks. The $99 example is ${NICEJOB()}'s managed Sites product, which also charges $199 to set up. For the line-by-line monthly bill, see <a href="/guides/website-cost-per-month">what a website costs per month</a>.</p>
<h2>Is a plumber website worth the cost? Example math</h2>
<div class="callout"><p><strong>Example only.</strong> These are the plumbing starting numbers in our free calculators, not averages we claim: a $400 average job, about 50 calls a week, and 55% of answered calls booking.</p>
<ul>
<li>Say the site's call button and form bring in 3 extra calls a week. That's 156 a year.</li>
<li>At 55%, about 85 of them book (156 x 0.55 = 85.8).</li>
<li>85 x $400 = <strong>$34,000</strong> in jobs.</li>
<li>Year one of a standard $4,700 freelancer build plus $30 to $150 a month is $5,060 to $6,500, or 13 to 17 average jobs in revenue.</li>
<li>In profit terms: if you keep, say, $150 of a $400 job after labor and parts, you need about 34 to 44 extra jobs a year to cover it, less than one a week.</li>
</ul></div>
<p>Swap in your own numbers. The cost side is easy to see; the call side is where cheap sites lose. In a hard freeze, our calculator's example volume runs 2.5 times normal, so 50 calls a week becomes about 125. A site that gets found that week, with a number that someone answers, is the one that pays back. Our <a href="/free-google-maps-audit?trade=plumbing">free Google Maps audit for plumbers</a> shows your rating, review count and how much people nearby spend on plumbing each month, so you can size this with your market instead of ours.</p>
<h2>How people actually pick a plumber</h2>
<p>Plumbing has two kinds of buyers, and your site has to serve both.</p>
<p>The first has water on the floor. They search "emergency plumber near me" on a phone, often at night or on a weekend, tap the first result that looks real, and call. They don't read. They need a phone number at the top of the screen, proof you're open now, and a few reviews in view. Whoever answers first usually gets the job.</p>
<p>The second is planning: a water heater on its last legs, a slow main line, a remodel that needs repiping. They read two or three sites, compare reviews, and fill out a form or call during business hours. They want to see that you do that exact job, in their town, and what happens after they reach out.</p>
<p>A cheap template usually serves neither well. It has one "Services" page with a bulleted list, so it can't rank for "water heater replacement" in your town, and the phone number hides in a menu.</p>
<h2>Emergency click-to-call: the part of the site that pays first</h2>
<p>Most emergency plumbing visits happen on a phone, so build for the thumb:</p>
<ul>
<li><strong>A call button that stays on screen</strong> as the visitor scrolls, set up as a real tap-to-call link, not a number inside an image.</li>
<li><strong>The same number everywhere:</strong> header, footer, Google Business Profile and every directory. Mismatched numbers lose calls and confuse search engines.</li>
<li><strong>Hours that tell the truth.</strong> "24/7" only if someone really picks up at 2 a.m. A "24/7" badge that rolls to voicemail costs you the call and the review.</li>
<li><strong>A short emergency checklist</strong> on the page (where the main shutoff usually is, when to turn off the water heater). It's useful, it keeps people on your page, and it's the kind of answer AI search tools quote.</li>
<li><strong>A fast page.</strong> Skip sliders and autoplay video that stall on a weak signal in a wet basement.</li>
</ul>
<h2>Service-area pages for drain and water heater work</h2>
<p>Project Cost Estimator calls service-area pages the main price lever for plumbing sites and suggests 10 to 15 location pages. They're also where most of your planned work comes from. Two kinds pull their weight:</p>
<ul>
<li><strong>Drain and sewer pages by town.</strong> Clogs are frequent, fast jobs; sewer work is the big ticket that follows a camera inspection. A page for "drain cleaning in [town]" can mention the neighborhoods you work in, older housing stock with clay or cast-iron lines if that's true locally, and real job photos from that area.</li>
<li><strong>Water heater pages by town,</strong> with tank and tankless covered separately. This is the classic planned purchase people research. Say whether your city needs a permit for a replacement and that you pull it, how long a swap takes, and what you haul away.</li>
</ul>
<p>Each page has to be written about that town, not the same text with the name swapped. That writing is what you're paying for when a freelancer quotes more for "local SEO."</p>
<h2>Other pages a plumbing site needs</h2>
<ul>
<li><strong>Leak detection.</strong> ${EPA_LEAK()} says household leaks can waste more than 9,300 gallons a year in the average home, and 9% of homes have leaks wasting 50 gallons or more a day. Its Fix a Leak Week runs every March, a natural time to promote this page.</li>
<li><strong>Repiping and fixture installs</strong> if you do them.</li>
<li><strong>Your license, insurance and reviews</strong> where a nervous homeowner can see them without scrolling.</li>
<li><strong>A short form:</strong> name, phone, address, what's wrong, and an optional photo.</li>
</ul>
<h2>What pushes a plumbing site's price up</h2>
<ul>
<li><strong>The number of service-area pages,</strong> since each one takes real writing.</li>
<li><strong>Booking and dispatch hookups</strong> to tools like ServiceTitan or Housecall Pro.</li>
<li><strong>Call tracking,</strong> about $30 to $50 a month extra if you run ads, so you know which calls the site produced.</li>
<li><strong>Real job photos and copy about your work,</strong> which take interviews and a photo hunt.</li>
<li><strong>Moving an old site</strong> without losing rankings. Skipping the redirects is the expensive version.</li>
</ul>
<h2>Questions to ask any plumbing web designer</h2>
<ul>
<li>Is the domain registered in my name, and who owns the site, the text and the photos?</li>
<li>What happens to the site if I stop paying, and is there a contract term or a cancellation fee?</li>
<li>How fast do you make a change, say a new holiday-hours banner, and is it included?</li>
<li>How many town pages are in the price, and who writes them?</li>
<li>Where do form leads go after hours, and does anyone reply to them?</li>
</ul>
<p>Ask every provider these, including us. Get the answers in writing before you sign.</p>
<h2>What to skip</h2>
<ul>
<li>An online store for parts. Homeowners don't buy flappers from their plumber's website.</li>
<li>A chat bubble nobody watches after 5 p.m. A missed chat feels worse than no chat.</li>
<li>Blog posts of generic tips copied from everywhere. Ten pages about your actual services beat fifty about "how to plunge a toilet."</li>
</ul>
<h2>Who should just buy the cheap option</h2>
<p>A builder at about $20 a month, or a $300 freelancer site, is the right call for some plumbers: a brand-new license, one truck, and work that comes from a contractor you sub for or from word of mouth. If you have no budget for monthly marketing, a clean one-page site with your number, license and reviews is far better than nothing.</p>
<p>The catch: a website has one job, getting you more customers. For that it has to show up in Google and in AI answers, and that takes monthly work (new pages, reviews, fixes) that compounds over a year or two. AI tools lean heavily on business sites: in ${BRIGHTLOCAL()}, business websites made up 42% of the sources cited in local AI answers. A site nobody touches after launch slowly drops out of both.</p>
<h2>What ours includes, by plan</h2>
<ul>
<li><strong>Get More Jobs:</strong> {{PRICE:website}}. That also covers review requests, AI review replies, missed-call text-back and NFC review cards.</li>
<li><strong>Growth:</strong> {{PRICE:crm}}. This is the one that matters most for night calls: the AI answers 24/7, takes several calls at once, and forwards true emergencies to your on-call plumber by your rules. Every website form lead gets an instant text, estimates get reminders, and past customers get seasonal campaigns, all in one inbox. More on our <a href="/marketing/plumbing/ai-answering-service">AI answering for plumbers</a>.</li>
<li><strong>Growth Partner:</strong> {{PRICE:pricePartner}}, so you get new drain, water heater and town pages every month, picked from what people in your area search.</li>
</ul>
<p>See everything we do for <a href="/marketing/plumbing">plumbing companies</a>, how we build <a href="/marketing/plumbing/contractor-websites">plumbing websites</a>, or compare all plans on the <a href="/pricing">pricing page</a>. For the wider picture, read the <a href="/guides/contractor-website-cost">contractor website cost guide</a> and <a href="/guides/how-much-does-a-website-cost">how much a website costs in general</a>. Pricing the phones too? See <a href="/guides/plumbing-answering-service-cost">plumbing answering service cost</a>. Running heating and cooling as well? See <a href="/guides/hvac-website-cost">HVAC website cost</a>.</p>`,
    faq: [
      ["How much does a plumber website cost in 2026?", "About $12 to $49 a month with a builder, $150 to $750 for a basic marketplace freelancer site, about $2,200 to $7,250 for a full freelancer build, or about $5,800 to $17,400 from an agency. Hosting and tools add about $30 to $150 a month to one-time builds."],
      ["What does a plumbing website cost in the first year?", "About $240 to $680 if you run a builder yourself, about $2,560 to $9,050 for an experienced freelancer build plus hosting and upkeep, or about $1,387 on a done-for-you plan at NiceJob's $99 a month plus $199 setup."],
      ["How much does a plumbing website cost per month?", "About $12 to $49 for a builder plan, about $30 to $150 for hosting, tools and upkeep on a one-time build, or about $99 and up for a done-for-you plan that bundles the site, hosting and edits."],
      ["Is a plumber website worth the cost?", "Usually, if it brings in calls. With example numbers of a $400 job and 55% of calls booking, 3 extra calls a week is about $34,000 a year in jobs, against roughly $5,000 to $6,500 for a standard freelancer build in year one."],
      ["Does a plumbing website need a 24/7 emergency page?", "Only if someone actually answers around the clock. If you do, keep a tap-to-call button on screen on every page, because night callers call the first business that looks open."],
      ["How many pages should a plumber website have?", "Plan on a page for each main service (drains, water heaters, leaks, sewer, repiping) plus one for each town you want calls from. Project Cost Estimator suggests 10 to 15 location pages for local search."],
      ["Is a $300 plumber website worth it?", "It can be for a new one-truck shop that gets most work by referral. It won't come with service-area pages, SEO or anyone to update it, so it rarely brings in new search calls on its own."],
      ["Should a plumber put prices on the website?", "Many plumbers list a service call or trip fee and give ranges for common jobs like water heater replacement. Full price lists are risky because every house is different."],
      ["Can my plumbing website connect to Jobber or Housecall Pro?", "Yes. With us, Jobber is an official integration, Housecall Pro connects on its plan that allows integrations, and other software connects through Zapier or Make."],
    ],
  },
  {
    slug: "hvac-website-cost",
    path: "/guides/hvac-website-cost",
    title: "How Much Does an HVAC Website Cost? (2026 Price Guide)",
    description: "HVAC website cost in 2026: $12/mo DIY to $23,200 agency builds, first-year totals, maintenance-plan signup, seasonal pages, financing and what to skip.",
    h1: "How much does an HVAC website cost?",
    lede: "An HVAC website costs about $12 to $49 a month on a builder you run yourself, about $2,900 to $9,450 from an experienced freelancer, or $7,250 to $23,200 from an agency. HVAC sites cost more than most trade sites because they sell two things at once: urgent repairs and big replacement systems.",
    eyebrow: "Website costs", readMinutes: 9, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want an HVAC site that's ready before the first heat wave?",
    content: `
<div class="callout"><p><strong>Short version:</strong> builder plans cost about $12 to $49 a month on yearly billing. Freelancers charge from about $150 to $750 for a basic marketplace site up to about $2,900 to $9,450 for a full HVAC build, and agencies quote about $7,250 to $23,200, per ${PCE_HVAC()} (updated July 2026, re-read ${READ}). With hosting and upkeep, year one is about $240 to $680 if you do it yourself, $3,380 to $11,850 with a freelancer, or about $1,390 on a done-for-you plan like NiceJob's. Ours is {{PRICE:website}}.</p></div>
<h2>HVAC website cost at a glance, with first-year totals</h2>
<table>
<thead><tr><th>Route</th><th>Up front</th><th>Monthly after launch</th><th>First-year total</th><th>Fits an HVAC company that...</th></tr></thead>
<tbody>
<tr><td>AI builder (Wix, Squarespace, Durable)</td><td>$0</td><td>About $12 to $49, plus email and domain</td><td>About $240 to $680</td><td>Is brand new and will write and update its own pages</td></tr>
<tr><td>Marketplace freelancer</td><td>About $150 to $750</td><td>Hosting, about $25 in our example</td><td>About $450 to $1,050</td><td>Needs something live this week on a tiny budget</td></tr>
<tr><td>Experienced freelancer</td><td>About $2,900 to $9,450</td><td>About $40 to $200 for hosting, tools and upkeep</td><td>About $3,380 to $11,850</td><td>Has a clear plan and someone in-house to keep it current</td></tr>
<tr><td>Agency</td><td>About $7,250 to $23,200</td><td>About $40 to $200, usually a retainer on top</td><td>About $7,730 to $25,600</td><td>Runs several trucks, many towns and paid ads</td></tr>
<tr><td>Done-for-you monthly</td><td>Usually a small setup fee or none</td><td>About $99 and up</td><td>About $1,387 at NiceJob's prices</td><td>Wants edits, seasonal changes and growth work handled</td></tr>
</tbody>
</table>
<div class="callout"><p><strong>How the first-year column works:</strong> up-front cost + (monthly cost x 12). For the builder, that's the plan plus one ${GWS()} seat at $84 a year and a .com at about $11 (the wholesale price ${DNW()} reported is $10.97): $239 to $683. For an experienced freelancer, $2,900 + ($40 x 12) = $3,380 up to $9,450 + ($200 x 12) = $11,850. For NiceJob, $99 x 12 + $199 setup = $1,387.</p></div>
<p>Sources: ${SQSP()} (Basic $12, Core $17, Advanced $25 a month paid yearly; $19 to $36 month to month; read ${READ}), ${WIX()} (Light $17, Core $29, Business $39 a month, yearly) and ${DURABLE()} (Launch $25, Grow $49), both checked November 2026. Marketplace prices are the example Fiverr packages in ${FIVERR_GUIDE()}. Build, running-cost and timeline figures (4 to 9 weeks) are from ${PCE_HVAC()}. The $99 example is ${NICEJOB()} Sites, plus a $199 setup fee. Every line of the monthly bill is broken out in <a href="/guides/website-cost-per-month">website cost per month</a>.</p>
<h2>Is an HVAC website worth it? Example math</h2>
<div class="callout"><p><strong>Example only.</strong> These are the HVAC starting numbers in our free calculators, not averages we claim: a $450 average job, about 60 calls a week, and half of answered calls booking.</p>
<ul>
<li>Say the site brings in 3 extra calls a week: 156 a year.</li>
<li>Half of them book: 78 jobs.</li>
<li>78 x $450 = <strong>$35,100</strong> in work, before any system replacements or plan sign-ups.</li>
<li>Year one of a standard $6,150 freelancer build plus $40 to $200 a month is $6,630 to $8,550, or 15 to 19 average jobs in revenue.</li>
</ul></div>
<p>One replacement sold through the site changes this math a lot, and so does a page that sells maintenance plans in the slow months. The other side: in a heat wave, our calculator's example volume runs 2.5 times normal, so 60 calls a week becomes 150. A site that books repairs online and points no-cool emergencies to a phone someone answers is the one that keeps that week's work. To size it with your own market, run our <a href="/free-google-maps-audit?trade=hvac">free Google Maps audit for HVAC companies</a>; it shows your rating and reviews next to how much people nearby spend on heating and cooling each month.</p>
<h2>Your site works two seasons a year</h2>
<p>HVAC demand comes in waves. The first real heat wave floods phones with "AC not cooling" calls, and the first cold snap does the same for furnaces and heat pumps. Between them, the shoulder seasons are when tune-ups, replacements and maintenance-plan sales happen. Repair buyers decide in minutes and call whoever answers. Replacement buyers take days, collect two or three quotes, and care about financing, warranties and reviews from neighbors who had the same system installed.</p>
<h3>Seasonal pages and banners, month by month</h3>
<table>
<thead><tr><th>When</th><th>What the site should push</th></tr></thead>
<tbody>
<tr><td>Early spring</td><td>AC tune-ups and plan renewals, before the first hot week</td></tr>
<tr><td>Summer</td><td>Same-day AC repair, with the call button and online booking up front</td></tr>
<tr><td>Early fall</td><td>Furnace and heat pump tune-ups, plus replacement quotes while installers have room</td></tr>
<tr><td>Winter</td><td>No-heat repair and emergency service, if you run after-hours calls</td></tr>
</tbody>
</table>
<p>Adjust for your climate. The point is that a site you can't change without paying a developer stays stuck on last season's message. Ask any provider how fast a banner swap happens and whether it costs extra.</p>
<h2>The maintenance plan signup page</h2>
<p>Plans smooth out the slow months, and a page that explains them sells them while you sleep. A good one has:</p>
<ul>
<li><strong>What's in the plan</strong> in plain words: how many visits a year, what each visit covers, the repair discount and priority scheduling.</li>
<li><strong>The price</strong> and how it bills (monthly or yearly).</li>
<li><strong>Renewal and cancellation terms</strong> stated plainly. Several states have automatic-renewal laws, so check yours before you set up auto-billing.</li>
<li><strong>An online signup form</strong> that works on a phone, so a homeowner can join right after a tune-up visit.</li>
</ul>
<p>Project Cost Estimator says membership and billing for maintenance plans adds about $500 to $1,500 to an HVAC build. To check what a plan program is worth before paying for that, try our <a href="/tools/maintenance-plan-calculator?trade=hvac">maintenance plan calculator</a>.</p>
<h2>Other pages an HVAC site needs</h2>
<ul>
<li><strong>AC repair and heating repair</strong> as separate pages, since people search them separately.</li>
<li><strong>Heat pumps,</strong> including ductless mini-splits if you install them.</li>
<li><strong>System replacement,</strong> with what a typical install includes and how long it takes.</li>
<li><strong>Financing,</strong> because a new system is a big, often unplanned bill. Careful with the wording: under ${REGZ()}, an ad that names a monthly payment or a number of payments also has to show the down payment, the repayment terms and the APR. "Financing available" alone doesn't trigger that.</li>
<li><strong>Town pages</strong> for the areas you want more work in.</li>
<li><strong>Indoor air quality</strong> only if you really sell it.</li>
</ul>
<h2>HVAC content that went stale in 2026</h2>
<ul>
<li><strong>The federal heat pump and AC tax credit.</strong> According to ${IRS_25C()}, the Energy Efficient Home Improvement Credit covers property placed in service from 2023 through 2025. A "get up to $2,000 back" banner on a 2026 install page is wrong.</li>
<li><strong>The refrigerant deadline.</strong> Plenty of sites told customers that older R-410A systems couldn't be installed after January 1, 2026. ${EPA_REFRIG()} says the agency removed that installation date on May 21, 2026, so systems made or imported before 2025 can be installed until supply runs out.</li>
</ul>
<p>Wrong information costs trust, and AI search tools quote what's on your site. In ${BRIGHTLOCAL()}, business websites made up 42% of the sources cited in local AI answers.</p>
<h2>What makes an HVAC site cost more</h2>
<ul>
<li><strong>Maintenance-plan billing and financing integration,</strong> the biggest price factors for HVAC builds.</li>
<li><strong>Seasonal offer pages</strong> built for each season's push.</li>
<li><strong>Dispatch hookups</strong> such as ServiceTitan; the booking platform itself often runs $100 to $300 a month on its own.</li>
<li><strong>Install photography</strong> of your own crews and equipment, and the number of town pages.</li>
</ul>
<h3>Three years of cost, not just launch day</h3>
<p>Take the standard $6,150 HVAC build plus $40 to $200 a month for hosting, tools and upkeep. Over three years that's about $7,590 to $13,350, before anyone writes a new page. A $29-a-month Wix Core plan over the same three years is about $1,044, plus your evenings. Ask every vendor for the three-year total, and ask who owns the domain and the site if you leave. Those two answers tell you more than the launch price.</p>
<h2>What to skip</h2>
<ul>
<li>A home-made load or sizing calculator. Homeowners can't use it well, and a bad answer starts an argument.</li>
<li>A separate page for every model number you carry. One page per system type is plenty.</li>
<li>Countdown timers on fake "sales." They read as pushy and go stale.</li>
<li>Paying for custom design before you have the basic pages above. A plain site with a working plan signup and a current seasonal banner beats a beautiful one stuck on last summer.</li>
</ul>
<p>To be fair to the cheap routes: if you're a one-tech shop that lives on builder referrals and warranty work, a $20-a-month builder site with your number, license and reviews is enough for now. Spend more when you want new customers from search, because that takes steady monthly work on pages and reviews that pays off over the long run.</p>
<h2>What ours includes, by plan</h2>
<ul>
<li><strong>Get More Jobs:</strong> {{PRICE:website}}. Review requests, AI review replies, missed-call text-back and NFC review cards come with it, and seasonal banner changes are part of the edits.</li>
<li><strong>Growth:</strong> {{PRICE:crm}}. Past customers get tune-up reminders before each season, quotes for new systems get follow-ups, and form leads get an instant text. During a heat wave the AI answers several calls at once, books repairs, and sends no-heat or no-cool emergencies to your on-call tech by your rules.</li>
<li><strong>Growth Partner:</strong> {{PRICE:pricePartner}}, aimed at the system types and towns where you want more installs.</li>
</ul>
<p>See everything we do for <a href="/marketing/hvac">HVAC companies</a>, how we build <a href="/marketing/hvac/contractor-websites">HVAC websites</a> and how <a href="/marketing/hvac/ai-answering-service">AI answering works for HVAC</a>. All packages are on the <a href="/pricing">pricing page</a>. For the wider picture, read the <a href="/guides/contractor-website-cost">contractor website cost guide</a> and <a href="/guides/how-much-does-a-website-cost">how much a website costs</a>. Related: <a href="/guides/hvac-heat-wave-playbook">the HVAC heat wave playbook</a>, <a href="/guides/plumber-website-cost">plumber website cost</a> and <a href="/guides/electrician-website-cost">electrician website cost</a>.</p>`,
    faq: [
      ["How much does an HVAC website cost?", "About $12 to $49 a month with a builder, $150 to $750 for a basic marketplace site, about $2,900 to $9,450 from an experienced freelancer, or about $7,250 to $23,200 from an agency. One-time builds add about $40 to $200 a month for hosting, tools and upkeep."],
      ["What does an HVAC company website cost in the first year?", "About $240 to $680 on a builder you run yourself, about $3,380 to $11,850 for an experienced freelancer build plus hosting and upkeep, or about $1,387 on a done-for-you plan at NiceJob's $99 a month plus $199 setup."],
      ["How much does an HVAC website cost per month?", "About $12 to $49 for a builder plan, about $40 to $200 for hosting, tools and upkeep on a one-time build, plus $100 to $300 if you add a dispatch or booking platform. Done-for-you plans start around $99."],
      ["Is an HVAC website worth it?", "Usually. With example numbers of a $450 job and half of calls booking, 3 extra calls a week is about $35,100 a year in work, against roughly $6,600 to $8,600 for a standard freelancer build in year one."],
      ["Why do HVAC websites cost more than other trade sites?", "They usually need maintenance-plan sign-ups, financing, seasonal offer pages and dispatch hookups. Project Cost Estimator says plan membership and billing alone adds about $500 to $1,500."],
      ["Does an HVAC website need a maintenance plan page?", "Yes, if you sell plans. A page that explains the visits, discounts, price and renewal terms, with a sign-up form, sells plans in the slow months."],
      ["Should my HVAC website still mention the federal tax credit?", "Not as a current offer. The IRS says the Energy Efficient Home Improvement Credit covers property placed in service from 2023 through 2025, so update any page promising it on new installs."],
      ["Can I still install R-410A systems in 2026?", "EPA removed the January 1, 2026 installation date in May 2026, so systems made or imported before 2025 can be installed until supply runs out. Check that your website doesn't still say otherwise."],
      ["How often should an HVAC website change?", "At least twice a year, before cooling season and before heating season, so the banner, offers and booking prompts match what people need right now."],
    ],
  },
  {
    slug: "electrician-website-cost",
    path: "/guides/electrician-website-cost",
    title: "How Much Does an Electrician Website Cost? 2026 Prices",
    description: "Electrician website cost in 2026: $12/mo DIY to $18,850 agency builds, first-year totals, and what panel, EV charger and generator pages add to the bill.",
    h1: "How much does an electrician website cost?",
    lede: "An electrician website costs about $12 to $49 a month on a builder you run yourself, about $2,200 to $8,000 from an experienced freelancer (most small shops pay $2,800 to $5,500), or $5,800 to $18,850 from an agency. Electricians sell trust before they sell wiring, and that changes which pages are worth paying for.",
    eyebrow: "Website costs", readMinutes: 9, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want an electrical site that wins panel and EV jobs?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a DIY or AI builder runs about $12 to $49 a month billed yearly. A marketplace freelancer charges about $150 to $750 for a basic site. A full electrician build from an experienced freelancer is about $2,200 to $8,000, and agencies quote about $5,800 to $18,850, per ${PCE_ELEC()} (updated July 2026, re-read ${READ}); ${PCE_ELEC_BLOG()} puts most solo and small shops at $2,800 to $5,500. With hosting and upkeep, year one is about $240 to $680 DIY, $2,560 to $9,800 with a freelancer, or about $1,390 on a done-for-you plan like NiceJob's. Ours is {{PRICE:website}}.</p></div>
<h2>Electrician website cost by route, with first-year totals</h2>
<table>
<thead><tr><th>Route</th><th>Up front</th><th>Monthly after launch</th><th>First-year total</th><th>Honest take</th></tr></thead>
<tbody>
<tr><td>DIY or AI builder</td><td>$0</td><td>About $12 to $49, plus email and domain</td><td>About $240 to $680</td><td>Fine for a new license holder. You write the panel, EV and generator pages yourself.</td></tr>
<tr><td>Marketplace freelancer</td><td>About $150 to $750</td><td>Hosting, about $25 in our example</td><td>About $450 to $1,050</td><td>Gets you online. Expect a template, few pages and no SEO.</td></tr>
<tr><td>Experienced freelancer</td><td>About $2,200 to $8,000</td><td>About $30 to $150</td><td>About $2,560 to $9,800</td><td>Good work if you have someone to update it afterward.</td></tr>
<tr><td>Agency</td><td>About $5,800 to $18,850</td><td>About $30 to $150, often a retainer on top</td><td>About $6,160 to $20,650</td><td>Worth it for multi-crew shops with a commercial side.</td></tr>
<tr><td>Done-for-you monthly</td><td>$0 to a setup fee</td><td>From about $99</td><td>About $1,387 at NiceJob's prices</td><td>Edits and hosting handled. Ask exactly what "growth" means.</td></tr>
</tbody>
</table>
<div class="callout"><p><strong>The math behind the last column:</strong> up-front cost + (monthly cost x 12). Builder: plan x 12, plus one ${GWS()} seat ($84 a year) and a .com renewal of about $11 (the $10.97 wholesale price per ${DNW()}), which comes to $239 to $683. Experienced freelancer: $2,200 + ($30 x 12) = $2,560, up to $8,000 + ($150 x 12) = $9,800. NiceJob: $99 x 12 + $199 setup = $1,387.</p></div>
<p>Also checked: ${SQSP()} (Basic $12, Core $17, Advanced $25 a month paid yearly, or $19 to $36 month to month, read ${READ}); ${WIX()} (Light $17, Core $29, Business $39 yearly) and ${DURABLE()} (Launch $25, Grow $49), both November 2026; the example Fiverr packages in ${FIVERR_GUIDE()}; ${NICEJOB()} for the $99 managed-site example (plus $199 setup). Project Cost Estimator gives a 3 to 8 week build time. The full monthly bill, line by line, is in <a href="/guides/website-cost-per-month">website cost per month</a>.</p>
<h2>Is an electrician website worth the cost? Example math</h2>
<div class="callout"><p><strong>Example only.</strong> These are the electrical starting numbers in our free calculators, not averages we claim: a $350 average job, about 40 calls a week, and half of answered calls booking.</p>
<ul>
<li>Say the site brings in 2 extra calls a week: 104 a year.</li>
<li>Half of them book: 52 jobs.</li>
<li>52 x $350 = <strong>$18,200</strong> in work.</li>
<li>Year one of a standard $5,100 freelancer build plus $30 to $150 a month is $5,460 to $6,900, or 16 to 20 average service calls in revenue.</li>
<li>Or one to three panel upgrades: Project Cost Estimator's electrician breakdown uses $3,000 to $7,000 for a panel job and $1,500 to $3,500 for an EV charger install.</li>
</ul></div>
<p>That last line is why panel and EV pages earn their cost: a single project lead from search covers a big share of the build. The flip side is storm season. Our calculator's example outage week runs at twice normal volume, so 40 calls becomes about 80, and the site needs to tell people clearly when to call you and when to call the utility. To size this against your own area, run our <a href="/free-google-maps-audit?trade=electrical">free Google Maps audit for electricians</a>; it shows your rating and reviews next to how much people nearby spend on electrical work each month.</p>
<h2>How homeowners hire an electrician</h2>
<p>Electrical work splits into fixes and projects. Fixes are a dead outlet, a breaker that keeps tripping, half the house without power. Those callers want someone today and will call whoever looks available and licensed.</p>
<p>Projects are bigger and slower: a panel upgrade, an EV charger in the garage, a standby generator, rewiring an older home before a sale. Here the homeowner is spending real money on something that can start a fire if it's done wrong. They check your license, read reviews that mention the same kind of job, and often get two or three quotes. Your site is where that checking happens, so it has to answer "are they legit?" in about five seconds.</p>
<h2>Put your license number where people can see it</h2>
<p>In some states it's not optional. ${CSLB()} says Business and Professions Code 7030.5 requires a license number in all forms of advertising for work that needs a contractor's license, and its definition of advertising includes electronic transmission. It also notes that a contractor who advertises electrical work without a C-10 electrical license can be disciplined. Rules differ by state, so check yours, but putting the number in the footer of every page is cheap and builds trust everywhere.</p>
<h2>Panel, EV charger and generator pages</h2>
<p>These three are the project pages that pay for an electrical site. Each should answer the questions a homeowner asks before calling:</p>
<ul>
<li><strong>Panel upgrades:</strong> signs a panel needs replacing, common service sizes you install, whether you handle the permit and the utility disconnect, how long the power is off, and a price range rather than a fixed price.</li>
<li><strong>EV charger installation:</strong> Level 2 versus a regular outlet, whether the panel has room or needs an upgrade first, permit and inspection, and typical install time. Show photos of real garage installs.</li>
<li><strong>Standby generators:</strong> whole-home versus essential-circuit setups, the transfer switch, fuel type, permits, and the maintenance visits after install. If outages are common where you work, link this page from your storm or outage content.</li>
</ul>
<p>Add a whole-home surge protection page if you install it. Each of these pages ranks for its own searches, separate from "electrician near me," which is why it's worth paying for even on a small build.</p>
<h2>What each electrician page adds to the price</h2>
<table>
<thead><tr><th>Page or feature</th><th>Freelancer price</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Panel upgrade page</td><td>$300 to $700 ($700 to $1,600 from an agency)</td><td>A high-ticket job people research before calling</td></tr>
<tr><td>EV charger installation page</td><td>$400 to $900</td><td>Its own search, separate from "electrician near me"</td></tr>
<tr><td>Service-area page, per town</td><td>$150 to $300 ($400 to $700 agency)</td><td>The main way to show up in nearby towns</td></tr>
<tr><td>Emergency call capture (24/7 banner, click-to-call)</td><td>$400 to $900</td><td>Only worth it if you take after-hours calls</td></tr>
<tr><td>Separate commercial section</td><td>$800 to $2,200</td><td>Only if you bid commercial work</td></tr>
<tr><td>Financing widget</td><td>$300 to $1,000</td><td>Helps on panels and generators</td></tr>
<tr><td>Booking tied to field-service software</td><td>$500 to $1,500</td><td>Lets people book service calls without phoning</td></tr>
</tbody>
</table>
<p>Prices from Project Cost Estimator's electrician page and its 2026 breakdown. It gives no separate price for a generator page; expect it to cost about what a panel page does, since the work is the same kind of writing. Displaying your license takes an hour or two, so there's no reason to skip it.</p>
<h3>Worked example: a two-truck residential shop</h3>
<p>Say you want a starter build (about $2,200), a panel upgrade page ($300 to $700), an EV charger page ($400 to $900) and pages for five nearby towns ($750 to $1,500 at $150 to $300 each). That's about $3,650 to $5,300 up front, inside the $2,800 to $5,500 most small shops pay. Skip the commercial section and financing widget for now and you've left out $1,100 to $3,200 you may never need.</p>
<h2>EV charger pages need a 2026 update</h2>
<p>Many electrician sites still promise "30% back on your EV charger." Per ${IRS_30C()}, the home charger credit (30% of the cost, up to $1,000 per item) applies to property placed in service from January 1, 2023 to June 30, 2026. If your EV page still leads with the credit, it's now wrong. Lead with what still matters: charger level, panel capacity, permit and install time. This is the kind of fix a site that nobody maintains never gets.</p>
<h2>Before you hire anyone to build it</h2>
<p>Ask any web designer or monthly provider, including us: is the domain registered in your name, who owns the site and its content, what happens to it if you stop paying, how long the contract runs, and how quickly a change gets made. Get the answers in writing.</p>
<h2>What to skip</h2>
<ul>
<li><strong>A smart-home page</strong> unless you actually sell and install that work.</li>
<li><strong>A commercial section</strong> if 95% of your jobs are residential. It costs up to $2,200 and pulls in bid requests you don't want.</li>
<li><strong>Stock photos of glowing light bulbs.</strong> One photo of a clean panel you installed beats ten of them.</li>
<li><strong>A price list for panel upgrades.</strong> Service size, permits and utility work vary too much. Give a range and a fast quote instead.</li>
</ul>
<p>When is the cheap route right? If you're licensed, working mostly as a sub for general contractors, and not looking for homeowner calls yet, a $20-a-month builder page with your license number and a phone button does the job. Once you want panel and EV work from search, the site needs steady monthly effort: new pages, reviews, fixes like the one above. That is what makes the phone ring over the long run.</p>
<h2>What ours includes, by plan</h2>
<ul>
<li><strong>Get More Jobs:</strong> {{PRICE:website}}. Your license number goes on every page, and you also get review requests, AI review replies, missed-call text-back and NFC review cards.</li>
<li><strong>Growth:</strong> {{PRICE:crm}}. Panel and EV quotes get estimate reminders so they don't go cold, and every website form gets an instant text. The 24/7 AI answering follows your rules: for example, callers who report burning smells or sparks are told to leave the house and call 911, and real emergencies go to your on-call electrician.</li>
<li><strong>Growth Partner:</strong> {{PRICE:pricePartner}}, such as a panel upgrade page for each town you want those jobs in.</li>
</ul>
<p>See everything we do for <a href="/marketing/electricians">electrical contractors</a>, our <a href="/marketing/electricians/contractor-websites">websites for electricians</a> and <a href="/marketing/electricians/ai-answering-service">AI answering for electricians</a>, or compare packages on the <a href="/pricing">pricing page</a>. More reading: the <a href="/guides/contractor-website-cost">contractor website cost guide</a>, <a href="/guides/how-much-does-a-website-cost">how much a website costs</a>, the <a href="/guides/electrician-storm-outage-playbook">electrician storm outage playbook</a> and the <a href="/guides/hvac-website-cost">HVAC website cost guide</a>.</p>`,
    faq: [
      ["How much does an electrician website cost?", "About $12 to $49 a month with a builder, $150 to $750 for a basic freelancer site, about $2,200 to $8,000 for a full freelancer build, or about $5,800 to $18,850 from an agency. Most small electrical shops land around $2,800 to $5,500 for a one-time build."],
      ["What does an electrician website cost in the first year?", "About $240 to $680 on a builder you run yourself, about $2,560 to $9,800 for an experienced freelancer build plus hosting and upkeep, or about $1,387 on a done-for-you plan at NiceJob's $99 a month plus $199 setup."],
      ["What does an electrician website cost per month after it's built?", "About $30 to $150 a month for hosting, tools and upkeep on a one-time build. Done-for-you plans fold that into one monthly fee, from about $99."],
      ["Is an electrician website worth the cost?", "Usually, if it has project pages. With example numbers of a $350 service call and half of calls booking, 2 extra calls a week is about $18,200 a year, and one or two panel upgrades can cover a standard build on their own."],
      ["Do electricians have to show their license number on their website?", "In some states, yes. California's contractor board says the license number must appear in all forms of advertising for licensed work, including electronic. Check your state board, and show it either way."],
      ["Is an EV charger page worth it for an electrician?", "Yes, if you install chargers. It ranks for its own searches and costs about $400 to $900 to add on a freelancer build, according to Project Cost Estimator."],
      ["Can I still advertise the EV charger tax credit?", "Not for new installs. The IRS lists the home charger credit for property placed in service from January 1, 2023 to June 30, 2026."],
      ["Should an electrician website have a commercial section?", "Only if you want commercial bids. A separate section adds about $800 to $2,200 to a build, so skip it if your work is almost all residential."],
    ],
  },
  {
    slug: "roofing-website-cost",
    path: "/guides/roofing-website-cost",
    title: "How Much Does a Roofing Website Cost? (2026 Price Guide)",
    description: "Roofing website cost in 2026: $12/mo DIY to $21,750 agency builds, first-year totals, and the storm, insurance, gallery and financing pages roofers need.",
    h1: "How much does a roofing website cost?",
    lede: "A roofing website costs about $12 to $49 a month on a builder you run yourself, about $2,900 to $8,700 from an experienced freelancer, or $7,250 to $21,750 from an agency. A roof is one of the biggest checks a homeowner writes, so roofing sites have to do more convincing than most. Here's what that costs, route by route, and what it's worth.",
    eyebrow: "Website costs", readMinutes: 9, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want a roofing site that's ready when the next storm hits?",
    content: `
<div class="callout"><p><strong>Short version:</strong> expect about $12 to $49 a month for a website builder on yearly billing, $150 to $750 for a basic marketplace freelancer site, about $2,900 to $8,700 for a full roofing build from an experienced freelancer, and about $7,250 to $21,750 from an agency, per ${PCE_ROOF()} (updated July 2026, re-read ${READ}). Its typical roofing site, with a quote form, gallery and storm-damage page, is about $5,800. With hosting and upkeep, year one is about $240 to $680 DIY, $3,320 to $10,860 with a freelancer, or about $1,390 on a done-for-you plan like NiceJob's. Ours is {{PRICE:website}}.</p></div>
<h2>Roofing website cost by route, with first-year totals</h2>
<table>
<thead><tr><th>Route</th><th>Up front</th><th>Monthly after launch</th><th>First-year total</th><th>Biggest gap for a roofer</th></tr></thead>
<tbody>
<tr><td>DIY or AI builder</td><td>$0 (your time)</td><td>About $12 to $49, plus email and domain</td><td>About $240 to $680</td><td>Gallery and storm pages are on you to build and keep current</td></tr>
<tr><td>Marketplace freelancer</td><td>About $150 to $750</td><td>Hosting, about $25 in our example</td><td>About $450 to $1,050</td><td>No town pages, no insurance content, no one after launch</td></tr>
<tr><td>Experienced freelancer</td><td>About $2,900 to $8,700</td><td>About $35 to $180</td><td>About $3,320 to $10,860</td><td>Ongoing pages and reviews aren't in the price</td></tr>
<tr><td>Agency</td><td>About $7,250 to $21,750</td><td>About $35 to $180, often a retainer on top</td><td>About $7,670 to $23,910</td><td>Long contracts and add-on fees</td></tr>
<tr><td>Done-for-you monthly</td><td>$0 to a setup fee</td><td>From about $99</td><td>About $1,387 at NiceJob's prices</td><td>Check what's included beyond hosting</td></tr>
</tbody>
</table>
<div class="callout"><p><strong>First-year total = up-front build + (monthly cost x 12).</strong> The builder row adds one ${GWS()} email seat ($84 a year) and a .com renewal of about $11 (the $10.97 wholesale price per ${DNW()}): $239 to $683. The freelancer row is $2,900 + ($35 x 12) = $3,320 up to $8,700 + ($180 x 12) = $10,860. NiceJob is $99 x 12 + $199 setup = $1,387. Running ads to the site? Add Project Cost Estimator's $30 to $100 a month for call tracking and lead tools.</p></div>
<p>Where the numbers come from: ${SQSP()} lists Basic $12, Core $17 and Advanced $25 a month paid yearly, or $19 to $36 month to month (read ${READ}); ${WIX()} lists Light $17, Core $29 and Business $39 a month yearly, and ${DURABLE()} lists $25 and $49 plans (both checked November 2026). Marketplace packages are the examples in ${FIVERR_GUIDE()}. Freelancer, agency, running-cost and timeline figures (3 to 9 weeks) are from ${PCE_ROOF()}. ${NICEJOB()} is the $99 managed-site example, with a $199 setup fee. For a second opinion, ${HOOK()} says basic template builds for home service companies start around $3,000 to $5,000. The monthly side is broken out line by line in <a href="/guides/website-cost-per-month">website cost per month</a>.</p>
<h2>Is a roofing website worth the cost? Example math</h2>
<div class="callout"><p><strong>Example only.</strong> These are the roofing starting numbers in our free calculators, not averages we claim: a $9,500 average roof, about 35 calls a week, and 30% of estimates closing.</p>
<ul>
<li>Say the website produces 2 extra inspection requests a month: 24 a year.</li>
<li>At a 30% close rate, that's about 7 roofs (24 x 0.30 = 7.2).</li>
<li>7 x $9,500 = <strong>$66,500</strong> in sold work.</li>
<li>Year one of the $5,800 standard freelancer build plus $35 to $180 a month is $6,220 to $7,960. One roof covers that in revenue.</li>
<li>In profit terms: if you keep, say, $2,000 per roof after materials and labor, you need about 3 to 4 extra roofs a year to cover it.</li>
</ul></div>
<p>Roofing is the trade where a website pays back fastest, because the ticket is so large. It's also where the cost of a bad week is highest. Our calculator's storm-week example runs at three times normal volume, so 35 calls becomes about 105. If the site can't book inspections and nobody calls back the overflow, those leads go to the next roofer on the map. To size it with your own market, run our <a href="/free-google-maps-audit?trade=roofing">free Google Maps audit for roofers</a>; it shows your rating and reviews next to how much people nearby spend on roofing each month.</p>
<h2>How homeowners choose a roofer</h2>
<p>Roofing leads arrive two ways. After a hail or wind storm, a whole neighborhood searches at once: "roof storm damage," "roof inspection," "roofer near me." They want an inspection fast and help with the insurance claim. The rest of the year, buyers are replacing an old roof on their own schedule. They take weeks, collect three bids, look at photos of finished roofs that look like theirs, and read reviews closely.</p>
<p>Both groups have the same fear: picking a roofer who takes the deposit and disappears, or a storm chaser who's gone by spring. Your site's job is to prove you're local, insured and still answering the phone after the work is done.</p>
<h2>Storm damage and insurance claim pages</h2>
<p>This is the page that earns its cost in a single week. What it should cover:</p>
<ul>
<li><strong>What your inspection includes</strong> and how fast you can get there after a storm.</li>
<li><strong>How you document damage:</strong> photos of the roof, gutters and soft metals, so the homeowner has something to show their insurer.</li>
<li><strong>The claim steps in order:</strong> inspection, filing with the insurer, the adjuster visit, approval, then the work. Say which steps you help with and which belong to the homeowner.</li>
<li><strong>An inspection request form with photo upload,</strong> so you can triage leaks before you drive out.</li>
<li><strong>A storm banner you can switch on</strong> the same day, without waiting on a developer.</li>
</ul>
<p>Write it carefully. "We'll cover your deductible" is a common roofing ad line, and in some states it's illegal. ${TX_DEDUCTIBLE()} reported that Texas made it illegal for contractors to offer to waive a deductible or promise a rebate for it, with fines up to $2,000 and up to six months in jail. ${CO_DEDUCTIBLE()} bars roofing contractors from advertising or promising to pay, waive or rebate a deductible, and from acting as a public adjuster. Other states have their own rules. A cheap site built from a template may copy exactly this kind of claim, so have someone who knows your state review the page. For the busy weeks themselves, see the <a href="/guides/roofing-storm-season-playbook">roofing storm season playbook</a>.</p>
<h2>Before-and-after galleries that sell roofs</h2>
<ul>
<li><strong>Sort by roof type:</strong> asphalt shingle, metal, tile, flat or low-slope. A homeowner with a metal roof wants to see metal roofs.</li>
<li><strong>Shoot before and after from the same angle,</strong> so the change is obvious at a glance on a phone.</li>
<li><strong>Caption every project</strong> with the town, the material and how long it took. That's what makes a gallery useful to a buyer and readable by search engines.</li>
<li><strong>Put matching reviews next to the photos.</strong> One of our clients, Presidential Roofing in Utah, went from 27 to 43 Google reviews in 20 days once review requests went out after every job. Fresh reviews beside the project they describe do more selling than design.</li>
<li><strong>Keep image files small</strong> so the gallery loads outside a damaged house on one bar of signal.</li>
</ul>
<p>Project Cost Estimator prices a bigger gallery at about $300 to $800 extra on a freelancer build.</p>
<h2>A financing page that stays legal</h2>
<p>Few people pay for a roof in cash, so a financing page helps close replacement jobs. Name your lender partner, explain how applying works and how long approval takes. Be careful with numbers: under ${REGZ()}, an ad that states a monthly payment, the number of payments or a finance charge also has to show the down payment, the repayment terms and the APR. "Financing available" or a link to your lender's application doesn't trigger that. Project Cost Estimator puts financing plus an instant-estimate embed at about $500 to $1,500 extra.</p>
<h2>Other pages a roofing site needs</h2>
<ul>
<li><strong>Roof replacement and roof repair</strong> as separate pages.</li>
<li><strong>Warranty and manufacturer certifications,</strong> but only ones you really hold.</li>
<li><strong>Town pages</strong> for the areas you actually work in.</li>
<li><strong>Gutters, siding or skylights</strong> if you do them.</li>
</ul>
<h2>Questions to ask any roofing web designer</h2>
<p>Whoever you hire, including us, ask: is the domain registered in your name, who owns the site, the photos and the text, what happens to the site if you stop paying, how long the contract runs, and how fast a storm banner goes up. Get the answers in writing before you sign.</p>
<h2>What to skip</h2>
<ul>
<li><strong>Autoplay drone video</strong> on the home page. It looks great on office Wi-Fi and stalls on a phone outside a damaged house.</li>
<li><strong>A satellite measurement tool</strong> if you only do a few roofs a month. Calling back fast does the same job for free.</li>
<li><strong>Pages for storm towns you don't serve.</strong> They attract calls you'll turn down and look like storm chasing.</li>
<li><strong>Fake urgency</strong> like "only 2 inspection slots left."</li>
</ul>
<p>A budget route makes sense for some roofers: a new company doing mostly repairs for a few builders, or an owner who gets plenty of work from referrals, can live with a $20-a-month builder site for a while. If you want replacement jobs from search, though, remember what a website is for: more customers. That takes SEO and showing up in AI answers, which means new pages and reviews every month, and it pays off over the long run.</p>
<h2>What ours includes, by plan</h2>
<ul>
<li><strong>Get More Jobs:</strong> {{PRICE:website}}. Review requests (what Presidential Roofing used), AI review replies, missed-call text-back and NFC review cards are included.</li>
<li><strong>Growth:</strong> {{PRICE:crm}}. When a storm hits, the AI picks up several calls at once and books inspections. Bids get estimate reminders, and every website form lead gets an instant text so you're the first roofer to reply.</li>
<li><strong>Growth Partner:</strong> {{PRICE:pricePartner}}, such as metal roofing or storm-repair pages for the towns you want.</li>
</ul>
<p>See everything we do for <a href="/marketing/roofing">roofing companies</a>, how we build <a href="/marketing/roofing/contractor-websites">roofing websites</a> and <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a>, or check every package on the <a href="/pricing">pricing page</a>. Also useful: the <a href="/guides/contractor-website-cost">contractor website cost guide</a>, <a href="/guides/how-much-does-a-website-cost">how much a website costs</a>, <a href="/guides/roofing-answering-service-cost">roofing answering service cost</a> and the <a href="/results/presidential-roofing">Presidential Roofing results</a>.</p>`,
    faq: [
      ["How much does a roofing website cost?", "About $12 to $49 a month with a builder, $150 to $750 for a basic marketplace site, about $2,900 to $8,700 from an experienced freelancer, or about $7,250 to $21,750 from an agency. A typical freelancer roofing site with a quote form, gallery and storm page is about $5,800."],
      ["What does a roofing website cost in the first year?", "About $240 to $680 on a builder you run yourself, about $3,320 to $10,860 for an experienced freelancer build plus hosting and upkeep, or about $1,387 on a done-for-you plan at NiceJob's $99 a month plus $199 setup."],
      ["How much does a roofing website cost per month?", "About $12 to $49 for a builder plan, about $35 to $180 for hosting, tools and upkeep on a one-time build, plus $30 to $100 for call tracking if you run ads. Done-for-you plans start around $99."],
      ["Is a roofing website worth the cost?", "For most roofers, yes. At an example $9,500 roof, one extra sold job covers the first year of a standard $5,800 freelancer build, and 2 extra inspection requests a month at a 30% close rate is about 7 roofs a year."],
      ["What pages should a roofing company website have?", "Replacement, repair, storm damage and insurance claims, a before-and-after gallery sorted by roof type, financing, an inspection form with photo upload, and a page for each town you serve."],
      ["Can a roofing website say we'll pay your deductible?", "Not everywhere. Texas and Colorado both prohibit contractors from offering to waive or rebate a homeowner's insurance deductible, so check your state's rules before using that line."],
      ["How long does it take to build a roofing website?", "Project Cost Estimator puts a freelancer build at about 3 to 9 weeks, with content and revisions taking longer than the build itself. Builder sites can go live in a day or two."],
      ["Do roofing websites need an instant estimate tool?", "Not always. Financing plus an estimate tool adds about $500 to $1,500 to a build, so it fits high-volume roofers better than small crews who can call back quickly."],
      ["How do I get more reviews on my roofing website?", "Ask every customer right after the job, with a direct link. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days doing exactly that with us."],
    ],
  },
  {
    slug: "landscaping-website-cost",
    path: "/guides/landscaping-website-cost",
    title: "How Much Does a Landscaping Website Cost? 2026 Prices",
    description: "Landscaping website cost in 2026: $17 to $49 a month on a builder, $150 to $8,000 from a freelancer, $5,800+ from an agency. Lawn care sites and must-haves.",
    h1: "How much does a landscaping website cost?",
    lede: "A landscaping website costs about $17 to $49 a month on an AI builder, $150 to $750 for a basic marketplace freelancer site, about $2,200 to $8,000 from an experienced freelancer, or about $5,800 to $18,850 from an agency, based on prices checked in November 2026. A lawn care company and a design-build landscaper need different websites, even if they share a truck. Here's what each costs and what belongs on it.",
    eyebrow: "Website costs", readMinutes: 8, article: { date: DATE, updated: "2026-11-30" },
    ctaTitle: "Want a landscaping site that fills your spring schedule?",
    content: `
<div class="callout"><p><strong>Short version:</strong> AI website builders cost about $17 to $49 a month on yearly plans. A marketplace freelancer charges about $150 to $750 for a basic site, and an experienced freelancer about $2,200 to $8,000 for a full landscaping site. Agencies quote about $5,800 to $18,850. With a done-for-you plan you pay monthly instead; ours is {{PRICE:website}}.</p></div>
<h2>Landscaping website cost, four ways</h2>
<table>
<thead><tr><th>Route</th><th>What it costs</th><th>Works best for</th></tr></thead>
<tbody>
<tr><td>AI builder</td><td>About $17 to $49/mo, yearly billing</td><td>A solo mowing route that's mostly full from referrals</td></tr>
<tr><td>Marketplace freelancer</td><td>About $150 to $750 one-time</td><td>Getting a basic page live before spring</td></tr>
<tr><td>Experienced freelancer</td><td>About $2,200 to $8,000 one-time, plus $30 to $150/mo to run</td><td>A design-build firm that needs a strong portfolio</td></tr>
<tr><td>Agency</td><td>About $5,800 to $18,850 one-time</td><td>Multi-crew companies in several cities</td></tr>
<tr><td>Done-for-you monthly</td><td>About $99/mo and up</td><td>Owners who are on a mower, not a laptop, from March to November</td></tr>
</tbody>
</table>
<p>Prices checked November 2026: ${WIX()} (from $17 a month yearly), ${SQSP()} (from $19 a month yearly), ${DURABLE()} ($25 and $49 plans), example Fiverr packages from ${FIVERR_GUIDE()}, build and running costs from ${PCE_LAND()}, and ${NICEJOB()}'s $99-a-month managed site (plus $199 setup).</p>
<h2>Two businesses under one name</h2>
<p>Lawn care and landscaping look alike from the street but sell very differently.</p>
<table>
<thead><tr><th></th><th>Recurring lawn care</th><th>Design-build landscaping</th></tr></thead>
<tbody>
<tr><td>Typical sale</td><td>Weekly or biweekly visits all season</td><td>One project: a patio, planting plan, lighting</td></tr>
<tr><td>How they decide</td><td>Price, reliability, whether you serve their street</td><td>Photos of past work, reviews, a design consult</td></tr>
<tr><td>What the site must do</td><td>Take a sign-up with address and lot size</td><td>Show a portfolio and book a consult</td></tr>
<tr><td>Busiest time online</td><td>Early spring, when people want mowing started</td><td>Late winter and spring planning</td></tr>
</tbody>
</table>
<p>Lawn care searches are also very local. People type "lawn mowing service" plus their suburb, or just "near me," and they rarely want someone from across the metro. A page that names the neighborhoods you already mow, with a photo of a crew on one of those streets, does more than a long list of every city in the county.</p>
<p>If you do both, build both paths into one site rather than two half-sites. The lawn care visitor should reach a sign-up in one tap, and the patio visitor should land in the gallery.</p>
<h2>Pages a landscaping or lawn care site needs</h2>
<ul>
<li><strong>A recurring service sign-up</strong> that asks for address, rough lot size and preferred day. It lets you quote from the office and keeps routes tight.</li>
<li><strong>Seasonal service pages:</strong> spring cleanup, aeration and overseeding, leaf cleanup, and snow removal if you plow in winter.</li>
<li><strong>Fertilization or weed-control programs,</strong> listed as plans with what each visit includes.</li>
<li><strong>Before-and-after galleries</strong> for design-build work, sorted by project type (patios, retaining walls, planting, lighting).</li>
<li><strong>Irrigation start-up, repair and winterization</strong> if you do it. ${EPA_OUTDOOR()} says residential outdoor water use is nearly 8 billion gallons a day, mostly landscape irrigation, and that the average household uses more water outdoors than for showering and laundry combined. Smart controller and drip upgrade pages speak to homeowners watching their water bills.</li>
<li><strong>A service-area map,</strong> kept tight. Lawn care profits come from route density, so say clearly which neighborhoods you cover.</li>
</ul>
<h2>How much does a landscaping website cost per month?</h2>
<p>The build is only part of it. Per month, expect about $17 to $49 for a builder plan, or $30 to $150 to run a freelancer- or agency-built site (hosting, updates and small fixes, per ${PCE_LAND()}). A done-for-you plan rolls design, hosting and edits into one monthly fee: ${NICEJOB()} listed $99 a month plus $199 setup, and ours is {{PRICE:planStarter}}, with review requests and missed-call text-back included. Add a domain and email at your domain on any route.</p>
<h2>Do you need a website for a lawn care business, or is a Facebook page enough?</h2>
<p>A Facebook page alone leaves out the people searching Google for "lawn mowing near me" or "spring cleanup in [town]." Your Google Business Profile catches many of those searches, but a simple website with your services, service area and a sign-up form gives Google and AI assistants something to point to, and gives the customer somewhere to sign up at 9pm. A solo operator with a full route can get by on a Google profile and a basic page. Once you want another crew, a real site starts paying for itself. See <a href="/guides/landscaping-reputation-management">landscaping reputation management</a> for the review side, which matters as much as the site.</p>
<h2>The spring rush is when sites earn their keep</h2>
<p>Most landscaping companies get a year's worth of estimate requests in a few weeks. Every unanswered form in March is a customer who signs with the next company and stays with them all season, maybe for years. That's why the site's job doesn't end at "looks good." Forms need an instant reply, and the seasonal banner should change from "Book spring cleanup" to "Aeration slots open" to "Leaf cleanup" without waiting for a developer.</p>
<h2>What makes a landscaping site cost more</h2>
<ul>
<li><strong>A filterable portfolio:</strong> about $300 to $900 extra, according to Project Cost Estimator.</li>
<li><strong>A recurring-billing flow</strong> for maintenance plans: about $400 to $1,200 extra.</li>
<li><strong>Covering both design-build and maintenance</strong> on one site.</li>
<li><strong>Gallery size and photo prep.</strong></li>
<li><strong>The number of town and neighborhood pages.</strong></li>
</ul>
<h3>Worked example: one company, both kinds of work</h3>
<p>A company that mows 120 lawns and builds a dozen patios a year needs both paths. Starting from Project Cost Estimator's typical landscaping build of about $5,050 (gallery, quote form, service pages), add a filterable portfolio ($300 to $900) and a recurring-billing sign-up ($400 to $1,200). You're at roughly $5,750 to $7,150 up front, plus $30 to $150 a month to run it. A pure lawn care route with no design work can skip the portfolio and often the custom build entirely: a clear sign-up form and seasonal pages do most of the selling.</p>
<h2>What to skip</h2>
<ul>
<li>A plant encyclopedia. Nobody hires a landscaper from a page about hostas.</li>
<li>An online store for mulch or plants, unless you run a yard that sells retail.</li>
<li>Uploading full-size camera photos. A gallery of 8 MB images will crawl on a phone.</li>
<li>Two separate websites for lawn care and landscaping. You split your reviews and rankings in half.</li>
</ul>
<p>The low-cost route is fine for some: a solo operator with a full route and a waiting list doesn't need more leads yet, and a $20-a-month builder page with a phone number and a few photos is plenty. If you want to add crews, though, the site has to bring in new customers, which takes SEO and showing up in AI answers. That's steady monthly work, and it pays off season after season.</p>
<h2>What ours includes, by plan</h2>
<ul>
<li><strong>Get More Jobs:</strong> {{PRICE:website}}, with seasonal banner changes as part of edits. Review requests, AI review replies, missed-call text-back and NFC review cards come with it.</li>
<li><strong>Growth:</strong> {{PRICE:crm}}. Spring sign-ups get an instant text, estimates get reminders, and past customers hear about aeration or leaf cleanup at the right time of year. The AI answering handles calls while your crews are on mowers.</li>
<li><strong>Growth Partner:</strong> {{PRICE:pricePartner}}, such as a lawn care page for each neighborhood on your route.</li>
</ul>
<p>See our <a href="/marketing/landscaping/contractor-websites">landscaping websites</a> and <a href="/marketing/landscaping/ai-answering-service">AI answering for landscapers</a>, or compare packages on the <a href="/pricing">pricing page</a>. For more detail, read the <a href="/guides/contractor-website-cost">contractor website cost guide</a>, <a href="/guides/how-much-does-a-website-cost">how much a website costs</a>, and the <a href="/guides/roofing-website-cost">roofing website cost guide</a>.</p>`,
    faq: [
      ["How much does a landscaping website cost?", "About $17 to $49 a month with an AI builder, $150 to $750 for a basic marketplace site, about $2,200 to $8,000 from an experienced freelancer, or about $5,800 to $18,850 from an agency."],
      ["How much does a lawn care website cost?", "The same routes apply, but lawn care sites can usually be simpler: a recurring sign-up form, seasonal service pages and a clear service area. A builder or done-for-you plan often fits better than an expensive custom build."],
      ["Should lawn care and landscaping be on one website?", "Usually yes. Two sites split your reviews and rankings. Give each service its own path on one site instead."],
      ["What should a landscaping portfolio include?", "Before-and-after photos sorted by project type, such as patios, walls, planting and lighting, with the town named. Compress the images so the gallery loads fast on a phone."],
      ["Can customers sign up for weekly mowing on my website?", "Yes. A sign-up form that asks for address, lot size and preferred day lets you quote without driving out. Recurring billing flows add about $400 to $1,200 to a freelancer build."],
      ["When should a landscaping website be updated?", "Before each season. Change the banner and offers for spring cleanup, summer maintenance, fall aeration and leaf cleanup, and winter work if you plow."],
      ["How much does a landscaping website cost per month?", "About $17 to $49 a month on a builder plan, or about $30 to $150 a month to run a custom-built site. Done-for-you plans that include design, hosting and edits started around $99 a month in our November 2026 checks."],
      ["Do I need a website for my lawn care business?", "Not on day one if your route is full from referrals, but a Google Business Profile plus a simple site with services, service area and a sign-up form brings in customers who search Google, and gives AI assistants something to cite."],
    ],
  },
];
