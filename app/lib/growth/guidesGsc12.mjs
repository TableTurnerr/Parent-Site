// Search Console guides, batch 12 (added 2026-12-03 by the daily growth run).
//
// 1. website-cost-per-month: queries from Search Console, Dec 1-3, 2026 (impressions @ avg position):
//    "how much does a website cost per month" 28 @ 62.2, "how much does it cost for a website per month" 7 @ 68.7,
//    "website cost per month" 6 @ 66.2, "website cost monthly" 4 @ 72.8, "website costs per month" 3 @ 67,
//    "website monthly cost" 2 @ 49.5, "monthly website plans for contractors" 3 @ 4.7, "monthly website plans for
//    roofers" 2 @ 17, "monthly website plans for remodelers" 1 @ 16, "how much does a website cost per year" 4 @ 63.
//    Intent: a small business owner (often a contractor) who wants the real monthly cost of RUNNING a website, not the
//    build price. Sibling pages cover build cost (/guides/how-much-does-a-website-cost, /guides/contractor-website-cost,
//    /guides/roofing-website-cost, /guides/plumber-website-cost) and upkeep (/guides/website-maintenance-cost). This
//    page itemizes the monthly bill with intro vs renewal prices, totals five setups per month and per year, works a
//    DIY-vs-plan break-even with the owner's time, and lists what to check in a monthly website plan contract.
//    Page 1 on 2026-12-03: Elementor (modified Jun 29, 2026), Shopify, HubSpot, SiteGround Academy, tech.co, IONOS.
//    All generic ranges; none covers monthly-plan contracts (who owns the domain, what happens on cancel), owner time,
//    or what a contractor site needs. That's the gap.
//    Sources read 2026-12-03: squarespace.com/pricing; wix.com/blog/how-much-is-a-wix-website (Wix says prices current
//    as of November 2026); wordpress.com/pricing; workspace.google.com/pricing; world.siteground.com/wordpress-hosting.htm;
//    wpengine.com/plans; cloudflare.com/products/registrar; Domain Name Wire (Apr 23, 2026) on the .com wholesale price;
//    letsencrypt.org/about; elfsight.com Google reviews widget pricing; calendly.com/pricing; get.nicejob.com/pricing;
//    WebFX website maintenance pricing (last updated Dec 19, 2025); Hook Agency home-service marketing costs (edited
//    Nov 5, 2026). GoDaddy's website builder and pricing pages refused our fetch (403), so no GoDaddy prices are quoted.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md. OWNER-FACTS (buy the
// site for a one-time fee on cancel) and /services/contractor-websites ("the site and domain stay yours") disagree, so
// this page says nothing specific about what happens to OUR sites on cancel.
const DATE = "2026-12-03";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const SQSP = (t = "Squarespace's pricing page") => A("https://www.squarespace.com/pricing", t);
const WIX = (t = "Wix's own pricing explainer") => A("https://www.wix.com/blog/how-much-is-a-wix-website", t);
const WPCOM = (t = "WordPress.com's pricing page") => A("https://wordpress.com/pricing/", t);
const GWS = (t = "Google Workspace's pricing page") => A("https://workspace.google.com/pricing", t);
const SG = (t = "SiteGround's WordPress hosting page") => A("https://world.siteground.com/wordpress-hosting.htm", t);
const WPE = (t = "WP Engine's plans page") => A("https://wpengine.com/plans/", t);
const CF = (t = "Cloudflare Registrar") => A("https://www.cloudflare.com/products/registrar/", t);
const DNW = (t = "Domain Name Wire") => A("https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/", t);
const LE = (t = "Let's Encrypt") => A("https://letsencrypt.org/about/", t);
const ELF = (t = "Elfsight's Google reviews widget") => A("https://elfsight.com/google-reviews-widget/pricing/", t);
const CAL = (t = "Calendly") => A("https://calendly.com/pricing", t);
const NJ = (t = "NiceJob's pricing page") => A("https://get.nicejob.com/pricing", t);
const WEBFX = (t = "WebFX's maintenance pricing guide") => A("https://www.webfx.com/web-development/pricing/website-maintenance", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const PSI = (t = "PageSpeed Insights") => A("https://pagespeed.web.dev/", t);
const ICANN = (t = "ICANN's lookup tool") => A("https://lookup.icann.org/", t);

export const guidesGsc12 = [
  // ---------------------------------------------------------------- 1. Website cost per month
  {
    slug: "website-cost-per-month",
    path: "/guides/website-cost-per-month",
    title: "How Much Does a Website Cost per Month? 2026 Real Costs",
    description: "Website cost per month in 2026: domain, hosting, builder plans, email, plugins and upkeep, with dated vendor prices, yearly totals and plan contract checks.",
    h1: "How much does a website cost per month? The real bill, line by line",
    lede: "A small business website costs about $20 a month if you do it yourself on a basic builder plan, about $60 to $125 a month once you add email for a team, a reviews widget, booking and some paid help, and about $400 a month with an agency care plan. A monthly website plan that includes the build, like NiceJob's, starts around $100 a month. Below is every line item with the vendor's own price as of December 3, 2026, plus yearly totals and what to check before you sign a monthly plan.",
    eyebrow: "Website costs", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a site that pays its own monthly bill?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the cheapest real setup is a builder plan ($12 to $29 a month paid yearly), a domain (about $11 to $21 a year) and one business email seat ($7 a month): roughly $20 to $40 a month. Add a reviews widget, online booking, more email seats and an hour of help a month, and you're at $60 to $125. An agency care plan like WebFX's is $350 a month before SEO. Watch two traps: prices that assume you pay a year up front, and intro prices that jump at renewal. On a monthly website plan, check who owns the domain and what you keep if you cancel before you sign.</p></div>

<p>This page is about running a website, not building one. If you're pricing the build, read ${A("/guides/how-much-does-a-website-cost", "how much a website costs to build")} or, for trades, ${A("/guides/contractor-website-cost", "what a contractor website costs")}. Every vendor price below was read on the vendor's own page on ${DATE}. Prices change often, so treat them as a snapshot.</p>

<h2>How much does a website cost per month?</h2>
<p>Most small business sites cost <strong>$20 to $125 a month</strong> to run, depending on who does the work. That range covers the builder or hosting plan, the domain, business email and a few paid add-ons. It goes past $350 a month when you pay an agency to look after it, and past $1,000 a month when SEO is part of the deal: ${HOOK} says SEO for a home service business typically runs $1,000 to $3,500 a month.</p>
<p>The formula is simple enough to do on the back of an invoice:</p>
<div class="callout"><p><strong>Monthly cost</strong> = builder or hosting plan + (domain per year &divide; 12) + (email seats &times; price per seat) + paid apps + (hours of help &times; hourly rate) + any marketing work.<br><strong>Yearly cost</strong> = monthly cost &times; 12 + one-time fees (setup, a theme, a buyout).</p></div>

<h2>Website monthly cost, line by line</h2>
<table>
<thead><tr><th>Line item</th><th>Price we found (Dec 3, 2026)</th><th>What to watch</th></tr></thead>
<tbody>
<tr><td>Domain (.com)</td><td>About $11 a year at cost. The .com wholesale price rose to $10.97 a year on November 1, 2026, per ${DNW}, and ${CF()} says it doesn't mark up domain prices. Wix lists .com renewal at $21.35 a year.</td><td>Builders give the first year free, then renew at their own rate. Register it in your own name.</td></tr>
<tr><td>Website builder plan</td><td>Squarespace $12 to $25 a month paid yearly. Wix $17 to $39 paid yearly. WordPress.com $4 to $25 paid yearly.</td><td>Paying month to month costs more. Details in the next section.</td></tr>
<tr><td>Managed WordPress hosting</td><td>SiteGround $3.99 to $10.69 a month for the first year, renewing at $17.99 to $44.99. WP Engine from $28 a month paid yearly or $35 month to month.</td><td>The intro price needs a year paid up front.</td></tr>
<tr><td>Business email</td><td>Google Workspace Business Starter: $7 per user a month on an annual plan (new customers get 10% off for a year), per ${GWS()}.</td><td>Every person with an @yourcompany address is another seat.</td></tr>
<tr><td>SSL certificate</td><td>$0. ${LE()} issues trusted certificates "at zero cost," and builders include one.</td><td>Don't pay extra for a standard certificate.</td></tr>
<tr><td>Plugins, widgets and themes</td><td>Example: ${ELF()} is $6 a month billed yearly for 50,000 views on its Pro plan, shown as 50% off a $12 list price.</td><td>Small subscriptions pile up. List them once a year and cancel the dead ones.</td></tr>
<tr><td>Booking or form tools</td><td>Example: ${CAL()} Standard is $10 per seat a month billed yearly. Many contractors use the booking form in their job software instead.</td><td>Make sure leads land where your team works, not in one person's inbox.</td></tr>
<tr><td>Maintenance and updates</td><td>${WEBFX()} lists $35 to $100 a month for a small business site. Its own WordPress plan is $350 a month, with extra work at $150 an hour.</td><td>Ask what's included: updates, backups, restores and how many content edits a month.</td></tr>
<tr><td>SEO</td><td>$1,000 to $3,500 a month for home service businesses, per ${HOOK()}</td><td>A list of monthly deliverables, not just "SEO included."</td></tr>
</tbody>
</table>

<h2>Website costs per month on Squarespace, Wix and WordPress.com</h2>
<p>Builders bundle hosting, security and the editor into one bill. The headline price usually assumes a year paid up front.</p>
<ul>
<li><strong>Squarespace</strong> (${SQSP()}): Basic $12, Core $17 and Advanced $25 a month paid yearly, or $19, $27 and $36 paying month to month. Annual plans include a free domain for the first year, which then "will renew at our standard rate." Core and Advanced include one free year of Google Workspace email for one account.</li>
<li><strong>Wix</strong> (${WIX()}): Light $17, Core $29, Business $39 and Business Elite $159 a month on yearly subscriptions paid in full, before tax. Wix says Core is the first plan that takes payments. Paid plans include a free domain for a year; .com then renews at $21.35 a year.</li>
<li><strong>WordPress.com</strong> (${WPCOM()}): Personal $4, Premium $8, Business $25 and Commerce $45 a month paid yearly, or $9, $18, $40 and $70 paying monthly. The free first-year domain comes with annual plans, not monthly ones.</li>
<li><strong>GoDaddy</strong>: its pricing page wouldn't load for our check, so we've left its numbers out. If you look at it, read the renewal line, not just the first-year price.</li>
</ul>
<p>Shopify is built for selling products. A contractor booking jobs rarely needs it.</p>

<h2>Managed WordPress hosting cost per month</h2>
<p>WordPress gives you more control and a bigger choice of plugins, and more things to keep updated. Two common hosts:</p>
<ul>
<li><strong>SiteGround</strong> (${SG()}): StartUp $3.99, GrowBig $6.69 and GoGeek $10.69 a month, each "prepaid for 12 months." The renewal prices shown are $17.99, $29.99 and $44.99. That's a jump of more than four times on StartUp.</li>
<li><strong>WP Engine</strong> (${WPE()}): Essential for one site is $28 a month billed annually ($336 up front) or $35 month to month. The page notes first-year coupons are for new customers on Essential plans only.</li>
</ul>
<p>Hosting is only the floor. Someone has to apply updates and fix what breaks: your time or a care plan. Our ${A("/guides/website-maintenance-cost", "website maintenance cost guide")} covers that part in detail.</p>

<h2>Website cost monthly and yearly, by setup</h2>
<p>These are example setups built from the prices above, with two email seats where a team is involved. Domain at about $11 a year unless noted. Your mix will differ, but the gaps between rows are real.</p>
<table>
<thead><tr><th>Setup</th><th>What's in it</th><th>Per month</th><th>Per year</th></tr></thead>
<tbody>
<tr><td>DIY, bare</td><td>Squarespace Basic ($12, paid yearly), 1 Google Workspace seat ($7), domain</td><td>About $20</td><td>About $239</td></tr>
<tr><td>DIY plus extras</td><td>Wix Core ($29), 2 email seats ($14), Elfsight Pro ($6), Calendly Standard ($10), .com renewal at Wix's $21.35</td><td>About $61</td><td>About $729</td></tr>
<tr><td>Managed WordPress</td><td>WP Engine Essential ($28), 2 email seats ($14), domain, Elfsight Pro ($6), 1 hour of freelance help (say $75)</td><td>About $124</td><td>About $1,487</td></tr>
<tr><td>Agency care plan</td><td>WebFX's $350 WordPress plan, WP Engine ($28) in case hosting isn't included, 2 email seats ($14), domain</td><td>About $393</td><td>About $4,715</td></tr>
<tr><td>Agency care plan plus SEO</td><td>The row above plus the low end of Hook Agency's $1,000 to $3,500 SEO range</td><td>About $1,393</td><td>About $16,715</td></tr>
<tr><td>Monthly website plan</td><td>Example: NiceJob Sites ($99 a month plus $199 setup), 2 email seats ($14), domain</td><td>About $114</td><td>About $1,566 in year one, then about $1,367</td></tr>
</tbody>
</table>
<p>The DIY rows leave out your time. The agency rows leave out the build, which ${HOOK} puts at $3,000 to $5,000 for a basic template site. The plan row includes the build.</p>

<h2>How much does a website cost per year? A worked example</h2>
<p>Say you run a two-truck roofing company with two people on email. You're choosing between doing it yourself and a monthly plan. Example numbers, not quotes:</p>
<div class="callout">
<p><strong>DIY on Squarespace Core:</strong> $17 &times; 12 = $204. Email, 2 seats: $14 &times; 12 = $168. Domain: $11. Reviews widget: $6 &times; 12 = $72. Booking: $10 &times; 12 = $120. <strong>Cash: $575 a year</strong> (about $48 a month). Your time, say 3 hours a month at $60 an hour: $2,160. <strong>Real cost: $2,735.</strong></p>
<p><strong>Monthly plan (NiceJob example):</strong> $99 &times; 12 = $1,188, plus $199 setup, plus email $168, plus domain $11. <strong>Cash: $1,566 in year one.</strong> Your time, say half an hour a month at $60: $360. <strong>Real cost: $1,926.</strong></p>
<p><strong>Break-even:</strong> ($1,926 &minus; $575) &divide; ($60 &times; 12) = about 1.9 hours a month. If the DIY site takes you more than about 2 hours a month, the plan costs less once your time counts.</p>
</div>
<p>Run it with your own hourly value. If your evenings are free, DIY wins on cash. If every hour at the desk is an hour not on a roof, it usually doesn't.</p>

<h2>How much does it cost for a website per month? DIY vs freelancer vs agency vs a plan</h2>
<table>
<thead><tr><th>Route</th><th>Upfront</th><th>Monthly</th><th>Who does the work</th><th>Good fit</th></tr></thead>
<tbody>
<tr><td>DIY builder</td><td>$0</td><td>About $20 to $60</td><td>You</td><td>New businesses, tight budgets, owners who like this kind of work</td></tr>
<tr><td>Freelancer build</td><td>A one-time fee</td><td>Hosting plus each edit, or a small retainer</td><td>You, or the freelancer by the hour</td><td>A simple site that rarely changes</td></tr>
<tr><td>Agency</td><td>Often $3,000+</td><td>A care plan (WebFX's is $350), more with SEO</td><td>The agency</td><td>Larger companies with many services and towns</td></tr>
<tr><td>Monthly website plan</td><td>$0 to a setup fee</td><td>One fee (NiceJob's is $99)</td><td>The provider</td><td>Owners who want no big bill and someone else handling changes</td></tr>
</tbody>
</table>
<p>DIY is a fine choice, and plenty of contractors run a good site on Squarespace or Wix. The cost that bites is a site nobody updates.</p>

<h2>Monthly website plans for contractors: what to check before you sign</h2>
<p>A monthly website plan spreads the build over time: no big invoice, one fee for hosting and changes. Some are good deals, some are a lease you can't leave. Get these answers in writing:</p>
<ul>
<li><strong>Who owns the domain?</strong> It should be registered in your name, on your account. Check the registrant with ${ICANN()}. Whoever controls the domain controls your email and your rankings.</li>
<li><strong>What happens to the site if you cancel?</strong> You keep it, you can buy it, or it goes dark. All three exist. Ask the price of a buyout up front.</li>
<li><strong>Who owns the content and photos?</strong> Your job photos and the words about your business should leave with you.</li>
<li><strong>Is there a minimum term?</strong> ${NJ()} says it doesn't lock customers into a contract, for example. Others ask for 12 months or more.</li>
<li><strong>What's included each month?</strong> How many edits, how fast they're done, and what counts as "new work."</li>
<li><strong>Who owns the accounts around the site?</strong> Your Google Business Profile, Google Analytics, Search Console and any call tracking numbers.</li>
<li><strong>Where do form leads go?</strong> Your CRM or job software, or an inbox you don't watch.</li>
<li><strong>Can the price go up?</strong> And with how much notice.</li>
<li><strong>Extra pages:</strong> NiceJob, for example, charges $145 per extra landing page plus $15 a month each. Know the rate for new service and town pages before you need them.</li>
</ul>

<h2>What a contractor site needs, and what it adds to the monthly bill</h2>
<p>A home-service site has a different job than a blog or a shop. These five things decide which setup you need:</p>
<ul>
<li><strong>Click-to-call at the top.</strong> Free on every platform. It just has to be there on a phone screen.</li>
<li><strong>A quote form that lands in your CRM.</strong> A form that only emails one person loses leads. If you run Jobber, see ${A("/guides/jobber-website-integration", "how to put Jobber's request form on your website")}.</li>
<li><strong>Service-area pages.</strong> One page per main town you work in, with real jobs from there. On a plan, check the price of new pages. DIY, budget the hours.</li>
<li><strong>Google reviews shown on the site.</strong> A widget like Elfsight's ($6 a month above), or built into the plan.</li>
<li><strong>Fast mobile load.</strong> Test your site free with ${PSI()}. Heavy themes and a pile of plugins slow phones down.</li>
</ul>
<p>Not sure where your current site stands? Score it with our ${A("/guides/contractor-website-assessment", "25-point contractor website assessment")}, or look at ${A("/guides/best-plumbing-websites", "the best plumbing websites")} for what good looks like in a trade.</p>

<h2>Monthly website plans for roofers and remodelers</h2>
<p>Roofers and remodelers sell big tickets, so homeowners look harder before they call. The plan should cover fresh photos of finished jobs, a page per main service (roof replacement, storm damage; kitchens, baths, additions) and reviews on every page. Roofers need a storm page or banner added the same week a storm hits. Remodelers need room for before-and-after project write-ups, which takes more edits a month than a basic plan includes.</p>

<h2>Where we fit</h2>
<p>We build and run ${A("/services/contractor-websites", "websites for home-service contractors")}, with a page per service, your reviews and job photos, click-to-call and quote forms. It costs {{PRICE:website}}, month to month with no contract. Before you sign with anyone, us included, ask what happens to the site if you cancel and get the answer in writing. Want to see what's holding your site back first? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How much does a website cost per month?", "About $20 a month for a do-it-yourself site on a basic builder plan with one email seat, $60 to $125 a month with a team's email, a reviews widget, booking and some paid help, and around $400 with an agency care plan like WebFX's. Prices are from vendor pages checked December 3, 2026."],
      ["How much does it cost for a website per month for a small business?", "Most small businesses pay $20 to $125 a month to run a site: a builder or hosting plan, a domain at about $11 to $21 a year, Google Workspace email at $7 per user a month on an annual plan, and a few paid add-ons. SEO is extra and often costs $1,000 a month or more."],
      ["How much does a website cost per year?", "About $240 a year for a bare DIY site, $700 to $1,500 with extras or managed WordPress, around $1,400 to $1,600 for a monthly website plan near $99 a month, and $4,700 or more with an agency care plan. Add one-time fees like setup or a build."],
      ["Are monthly website plans for contractors worth it?", "They're worth it when the site would otherwise sit untouched, or when your hours are worth more on jobs than at a desk. In our example, a plan cost less than DIY once the DIY site took more than about 2 hours a month at $60 an hour. Check the contract terms first."],
      ["What happens to my website if I cancel a monthly plan?", "It depends on the contract. Some providers let you keep the site, some let you buy it for a fee, and some take it down. Ask before you sign, get it in writing, and make sure the domain is registered in your name."],
      ["Why did my website bill go up after the first year?", "Most hosting and builder prices shown are intro or yearly-prepaid prices. SiteGround's StartUp plan, for example, is $3.99 a month for a prepaid first year and renews at $17.99. Free first-year domains also renew at the builder's own rate."],
      ["Do I need to pay for an SSL certificate?", "No, not for a standard one. Let's Encrypt issues trusted certificates at no cost, and website builders include one with their plans."],
    ],
  },
];
