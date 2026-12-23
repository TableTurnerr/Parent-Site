// CRM, invoicing, follow-up and lead guides (added 2026-11-24). Topics picked from Google autocomplete: "best crm for
// home service business / plumbers / contractors", "how to keep track of customers", "best invoicing software for
// contractors", "jobber vs housecall pro", "how to follow up on an estimate", "ai receptionist for hvac / plumbers /
// cost", "how to get more customers for my plumbing business".
// Competitor prices: read on the vendor's own pricing page on 2026-11-24 (Jobber, Joist). Re-check when updating.
// 2026-12-05 rebuild of best-crm-for-home-service-business (Search Console: 50 impressions, avg position 36.2, 0 clicks;
// page was 562 words). SERP study that day: top 3 are Jobber, Housecall Pro and ServiceTitan listicles ranking themselves
// first, so the page is now a neutral 8-option comparison with stated criteria, team-size cost table, switching advice and
// trade links. Prices: Jobber and Housecall Pro pricing pages read 2026-12-05; ServiceTitan quote-based 2026-12-05;
// FieldEdge, Service Fusion and Workiz as read 2026-12-01 (see guidesSw1.mjs).
import { PLUMBING_TOOLS } from "./tradeProof.mjs";
import { addTableTurnerr } from "./ttFit.mjs";
const DATE = "2026-11-24";
const A_JCMP = `<a href="https://www.getjobber.com/comparison/jobber-vs-housecall-pro/" rel="noopener">Jobber's comparison page</a>`;
const A_HCMP = `<a href="https://www.housecallpro.com/housecall-pro-vs-jobber/" rel="noopener">Housecall Pro's comparison page</a>`;
const A_HINFO = `<a href="https://www.housecallpro.com/llm-info/" rel="noopener">product info page</a>`;
const JOBBER = `<a href="https://www.getjobber.com/pricing/" rel="noopener">Jobber's pricing page</a>`;
const JOIST = `<a href="https://www.joist.com/pricing/" rel="noopener">Joist's pricing page</a>`;
const HCP = `<a href="https://www.housecallpro.com/pricing/" rel="noopener">Housecall Pro's pricing page</a>`;
// best-crm-for-home-service-business (rebuilt 2026-12-05): vendor links take their own link text.
const L = (href) => (t) => `<a href="${href}" rel="noopener">${t}</a>`;
const JOBBER_P = L("https://www.getjobber.com/pricing/");
const HCP_P = L("https://www.housecallpro.com/pricing/");
const ST_P = L("https://www.servicetitan.com/pricing");
const FE_P = L("https://fieldedge.com/pricing/");
const SF_P = L("https://www.servicefusion.com/pricing");
const WORKIZ_P = L("https://www.workiz.com/pricing/");
const HL_P = L("https://www.gohighlevel.com/pricing");
const A_INT = (href, t) => `<a href="${href}">${t}</a>`;

export const guides5 = [
  {
    slug: "best-crm-for-home-service-business",
    path: "/guides/best-crm-for-home-service-business",
    title: "Best CRM for Home Service Businesses: 8 Compared (2026)",
    description: "8 CRMs for home service businesses compared without a vendor ranking itself first: Jobber, Housecall Pro, ServiceTitan, Workiz and more, with real prices.",
    h1: "Best CRM for home service businesses: 8 options compared",
    lede: "The best CRM for a home service business is the one that fixes your biggest leak: Jobber or Housecall Pro if jobs and invoices are the mess, ServiceTitan or FieldEdge for a large dispatch team, and a marketing CRM if leads and callbacks are slipping. Below are eight options side by side, plus our own (marked), with the prices each vendor publishes and who each one actually fits.",
    eyebrow: "CRM for home services", readMinutes: 9, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Not sure what you need? We'll tell you honestly.",
    content: `
<div class="callout"><p><strong>Short version:</strong> for a solo owner or small crew, start with Jobber or Housecall Pro. For a bigger HVAC, plumbing or electrical shop with dispatchers, look at ServiceTitan or FieldEdge. If you want unlimited users at a flat price, Service Fusion. If your real problem is missed calls, cold estimates and no reviews, add a marketing CRM on top of whatever runs your jobs. Under about 10 customers a month, a spreadsheet is fine. <strong>Our bias:</strong> we sell a done-for-you marketing CRM, so our row is marked. For small to mid-size shops whose problem is leads, not scheduling, it's our pick; it isn't job software and doesn't replace it.</p></div>

<h2>The best CRMs for home service businesses at a glance</h2>
<p>Most "best CRM" lists you'll find are written by one of the vendors, and that vendor comes first. This one isn't. Prices were read on each vendor's own pricing page on the date shown. "Quote-based" means the page shows no price.</p>
<table>
<thead><tr><th>Software</th><th>Kind</th><th>Best for</th><th>Published price</th></tr></thead>
<tbody>
<tr><td>${JOBBER_P("Jobber")}</td><td>Field service software</td><td>Solo owners and small crews who want simple quotes, scheduling and invoices</td><td>Core $29/mo billed yearly or $49 month to month, 1 user (Dec 5, 2026)</td></tr>
<tr><td>${HCP_P("Housecall Pro")}</td><td>Field service software</td><td>Small residential teams that want online booking and a team plan with several users</td><td>Basic $59/mo yearly or $79 monthly with 1 user; Essentials $149 or $189 with 5 users (Dec 5, 2026)</td></tr>
<tr><td>${ST_P("ServiceTitan")}</td><td>Field service software</td><td>Larger HVAC, plumbing and electrical shops with dispatchers and a call center</td><td>Quote-based (Dec 5, 2026)</td></tr>
<tr><td>${FE_P("FieldEdge")}</td><td>Field service software</td><td>Multi-truck HVAC, plumbing and electrical shops that want something short of ServiceTitan</td><td>Quote-based; tiers by number of mobile licenses (Dec 1, 2026)</td></tr>
<tr><td>${SF_P("Service Fusion")}</td><td>Field service software</td><td>Growing shops adding office staff, since every plan has unlimited users</td><td>Starter $259/mo month to month, about 15% less paid yearly (Dec 1, 2026)</td></tr>
<tr><td>${WORKIZ_P("Workiz")}</td><td>Field service software with phones built in</td><td>Garage door, locksmith, appliance and other call-heavy repair shops</td><td>Request pricing; phone and AI tools sold separately (Dec 1, 2026)</td></tr>
<tr><td>HubSpot or Pipedrive</td><td>General sales CRM</td><td>Commercial contractors with long bids and several salespeople</td><td>HubSpot offers free CRM tools; paid plans by seat</td></tr>
<tr><td>HighLevel (GoHighLevel)</td><td>Marketing CRM</td><td>Catching every lead, if you or someone on staff will set it up and run it</td><td>${HL_P("Self-serve plans")}</td></tr>
<tr><td><strong>TableTurnerr (us)</strong>: HighLevel set up and run for you</td><td>Done-for-you marketing CRM</td><td><strong>Our pick for small to mid-size shops</strong> losing jobs to missed calls, cold quotes and thin reviews. Connects to your job software</td><td>{{PRICE:crm}}. New businesses can start on the <a href="/signup">free trial</a> and the Get More Jobs plan ({{PRICE:from}})</td></tr>
</tbody>
</table>

<h2>How we judged them</h2>
<p>We don't have a favorite job app, and we don't earn anything from any of the vendors above. We looked at five things that matter to a home service owner, not a software buyer:</p>
<ol>
<li><strong>Fit by team size.</strong> A one-truck owner and a 20-tech shop need different tools.</li>
<li><strong>Price you'll actually pay</strong> with your real number of users, not the headline plan.</li>
<li><strong>What it does after the job:</strong> review requests, follow-up, repeat work.</li>
<li><strong>Contract terms:</strong> monthly or yearly, and how hard it is to leave.</li>
<li><strong>Whether it will get set up.</strong> Most CRMs fail because nobody finishes the setup.</li>
</ol>

<h2>Each option, and who it fits</h2>
<h3>1. Jobber: best for solo owners and small crews</h3>
<p>Quotes, scheduling, invoicing, payments and a client list, with a phone app crews can learn in a day. ${JOBBER_P("Jobber's pricing page")} listed Core at $29 a month billed yearly or $49 month to month, Connect at $99 or $139 and Grow at $149 or $199, each with one user included, on December 5, 2026. Watch for: automatic quote follow-ups and QuickBooks sync start at Connect, and two-way texting at Grow, so price the plan with the features you need. Our deeper look: ${A_INT("/guides/jobber-reviews", "Jobber reviews")}.</p>
<h3>2. Housecall Pro: best for small residential teams that book online</h3>
<p>Scheduling, online booking, estimates, invoices and payments, with plans that include more users as you go up. ${HCP_P("Housecall Pro's pricing page")} listed Basic at $59 a month yearly or $79 monthly with one user, Essentials at $149 or $189 with five users, and Max at $299 or $329 with eight users, plus $35 a month per extra user, on December 5, 2026. For a crew of four or five, the user count often matters more than the plan name. Compare it head to head in ${A_INT("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}.</p>
<h3>3. ServiceTitan: best for larger HVAC, plumbing and electrical shops</h3>
<p>Built for shops with dispatchers, a call center, pricebooks and memberships. ${ST_P("ServiceTitan's pricing page")} shows no prices; you get a quote after a demo. It's more system than most small shops need, and the setup takes real time. If you're under about five trucks, read ${A_INT("/guides/servicetitan-alternatives-for-small-hvac", "ServiceTitan alternatives for small shops")} first.</p>
<h3>4. FieldEdge: best for multi-truck trade shops short of ServiceTitan</h3>
<p>Aimed at HVAC, plumbing and electrical. ${FE_P("FieldEdge's pricing page")} listed three tiers by number of mobile app licenses and no prices, with fine print about annual memberships, as of December 1, 2026. Read the renewal terms before you sign.</p>
<h3>5. Service Fusion: best for adding office staff without per-user fees</h3>
<p>${SF_P("Service Fusion's pricing page")} says every plan has unlimited users, with flat monthly prices (Starter $259, Plus $399 and Pro $649 month to month in December 2026, about 15% less paid yearly). It costs more than Jobber for one person, and less once you have several people in the office.</p>
<h3>6. Workiz: best for call-heavy repair trades</h3>
<p>Workiz leans into phones: calls, call tracking and AI answering tools that sit next to scheduling and invoicing. ${WORKIZ_P("Workiz's pricing page")} asked you to request pricing and listed its phone and AI tools as sold separately, as of December 1, 2026. Fits garage door, locksmith and appliance repair shops where the phone is the business.</p>
<h3>7. HubSpot or Pipedrive: best for commercial bids with long sales cycles</h3>
<p>General sales CRMs are good at pipelines, email and several salespeople working long deals. They know nothing about crews, routes or invoices. Use one only if you sell big commercial contracts, and connect it to your job software.</p>
<h3>8. A marketing CRM (HighLevel): best when leads are the leak</h3>
<p>A marketing CRM answers a different question: did everyone who called hear back, did every estimate get a follow-up, did every finished job get a review request? HighLevel does that with missed-call text-back, two-way texting, automatic follow-up, review requests and one inbox for calls, texts, email and social messages. It's powerful, and it takes work to set up. That's the part we do: ${A_INT("/services/crm-automation", "our done-for-you CRM")} is HighLevel set up and run for you, connected to the job software you keep. It's not job software, and it doesn't replace Jobber or Housecall Pro.</p>

<h2>Which problem do you have?</h2>
<ul>
<li><strong>Double-booked crews, lost addresses, late invoices:</strong> field service software.</li>
<li><strong>Missed calls, estimates nobody follows up, no reviews:</strong> marketing CRM.</li>
<li><strong>Both:</strong> keep the field service software you like and connect a marketing CRM to it. The job stays in one and the follow-up runs in the other.</li>
<li><strong>Commercial bids with a long sales cycle:</strong> a general sales CRM.</li>
</ul>
<p>The difference between the two is spelled out in ${A_INT("/guides/crm-vs-field-service-software", "field service software vs CRM")}.</p>

<h2>What it really costs, by team size</h2>
<p>Headline prices are for one user. Here's how the published numbers above play out, month to month (December 2026). Quote-based tools aren't included.</p>
<table>
<thead><tr><th>Your team</th><th>Jobber</th><th>Housecall Pro</th><th>Service Fusion</th></tr></thead>
<tbody>
<tr><td>Just you</td><td>$49 (Core)</td><td>$79 (Basic)</td><td>$259 (Starter)</td></tr>
<tr><td>You plus 3 or 4 people</td><td>Ask: plans include 1 user and more users cost extra</td><td>$189 (Essentials, 5 users)</td><td>$259 (unlimited users)</td></tr>
<tr><td>8 people</td><td>Ask for a team quote</td><td>$329 (Max, 8 users)</td><td>$259 to $649, by features</td></tr>
</tbody>
</table>
<p>Paying yearly cuts each of these. Add the cost of anything you'll bolt on: texting, AI answering, review tools, payments processing.</p>

<h2>Seven things to check before you buy</h2>
<ol>
<li><strong>Calls and texts in one place.</strong> Can you see every conversation with a customer on one screen?</li>
<li><strong>Automatic follow-up.</strong> Does an estimate that goes quiet get chased without anyone remembering? See ${A_INT("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Missed-call text-back.</strong> Does a missed caller hear from you right away?</li>
<li><strong>Review requests.</strong> Do they go out after every job, to every customer, to Google?</li>
<li><strong>Import and export.</strong> Can you bring your customers in, and take them out again if you leave?</li>
<li><strong>A phone app you'd use in the truck.</strong> If it's slow on site, nobody will use it.</li>
<li><strong>Who sets it up.</strong> Ask who builds the automations, and how long it takes.</li>
</ol>

<h2>Switching CRMs later: what to keep</h2>
<p>Most owners switch at least once. Make it painless from day one: keep customer names, phone numbers, emails, addresses and job history in fields the software can export to a spreadsheet, and avoid storing anything only in free-text notes. Before you sign a yearly plan, ask how you get your data out and whether the export includes job history and photos. Moving is mostly a weekend of cleanup if the export is good, and weeks of retyping if it isn't.</p>

<h2>When you don't need a CRM yet</h2>
<p>If you do a handful of jobs a month and reply to everyone the same day, keep a spreadsheet. Here's ${A_INT("/guides/how-to-keep-track-of-customers", "a simple one that works")}. Move up when you notice one of these: you forgot to call someone back, two people called the same lead, or you can't say how many estimates are still open.</p>

<h2>The best CRM for your trade</h2>
<p>Every trade leans on different features: HVAC needs maintenance agreements, cleaning needs recurring schedules, garage doors need fast dispatch. Trade-by-trade picks: ${A_INT("/guides/best-crm-for-hvac", "HVAC")}, ${A_INT("/guides/best-crm-for-plumbers", "plumbers")}, ${A_INT("/guides/best-crm-for-electricians", "electricians")}, ${A_INT("/guides/best-crm-for-roofers", "roofers")}, ${A_INT("/guides/best-crm-for-cleaning-business", "cleaning")}, ${A_INT("/guides/best-crm-for-garage-door-companies", "garage doors")}, ${A_INT("/guides/best-crm-for-handyman", "handymen")} and ${A_INT("/guides/best-crm-by-trade", "every other trade")}.</p>

<h2>Our take</h2>
<p>We run a marketing CRM for our clients, so we're biased. If scheduling is what's killing you, buy field service software first, and Jobber or Housecall Pro is where most small shops land. If leads are leaking, our ${A_INT("/services/crm-automation", "done-for-you CRM and follow-up")} is {{PRICE:crm}}, and it connects to ${A_INT("/integrations/jobber", "Jobber")} directly, to ${A_INT("/integrations/housecall-pro", "Housecall Pro")} on its plan that allows integrations, and to most other job software through Zapier or Make.</p>`,
    faq: [
      ["What is the best CRM for a small home service business?", "For most small shops, field service software such as Jobber or Housecall Pro, because it runs quotes, scheduling and invoices. If missed calls, estimate follow-up and reviews are the problem, add a marketing CRM connected to it."],
      ["What CRM do most contractors use?", "Small residential contractors most often run Jobber or Housecall Pro. Larger HVAC, plumbing and electrical shops often use ServiceTitan or FieldEdge. Commercial contractors with long bids sometimes add a sales CRM such as HubSpot."],
      ["Is Jobber or Housecall Pro better for a home service business?", "Jobber is often simpler for a solo owner, and its Core plan was cheaper in December 2026. Housecall Pro's team plans include more users, which can make it cheaper for a crew of four or five. Price both with your real number of users."],
      ["Is there a free CRM for home service businesses?", "HubSpot offers free CRM tools, but they don't schedule crews or send invoices. For job management, most field service tools charge from the first user, often with a free trial. A spreadsheet works fine until you have more leads than you can remember."],
      ["Do I need field service software or a CRM?", "Field service software runs the jobs you already have. A marketing CRM gets you more of them by answering, following up and asking for reviews. Fix the bigger leak first, and connect the other later."],
      ["Is Jobber a CRM?", "Jobber includes a client manager along with scheduling, quoting and invoicing, so it covers the basics of a CRM. Automatic quote follow-ups and two-way texting depend on the plan."],
      ["How much does a CRM cost for contractors?", "In December 2026, Jobber's one-user plans listed from $29 a month billed yearly to $199 a month, Housecall Pro's from $59 to $329 a month by plan and users, and Service Fusion's from $259 a month with unlimited users. ServiceTitan and FieldEdge were quote-based."],
    ],
  },

  {
    slug: "best-crm-for-plumbers",
    path: "/guides/best-crm-for-plumbers",
    title: "Best CRM for Plumbers: What a Small Shop Really Needs",
    description: "What a small plumbing business needs from a CRM, which type fits a solo plumber, a small crew or a growing shop, and the features worth paying for.",
    h1: "Best CRM for plumbers: what a small shop really needs",
    lede: "A plumbing CRM has to survive one test: it's 4 pm, you're under a sink and the phone rings. Here's what to look for, by the size of your shop.",
    eyebrow: "CRM for plumbers", readMinutes: 5, article: { date: "2026-12-04" },
    ctaTitle: "Want us to set up your follow-up?",
    content: `
<div class="callout"><p><strong>Short version:</strong> solo plumbers need call capture and simple invoicing. Shops with a few trucks need scheduling and dispatch. Every size needs automatic follow-up on estimates and a review request after each job. Buy for the problem you have today.</p></div>
<h2>What makes plumbing different</h2>
<ul>
<li><strong>Half your calls can't wait.</strong> A homeowner with water on the floor calls the next plumber if you don't answer.</li>
<li><strong>Small jobs lead to big ones.</strong> Today's drain cleaning is next year's water heater, if they remember your name.</li>
<li><strong>Estimates go quiet.</strong> Repipes and water heaters get compared. Whoever follows up is still in the running.</li>
</ul>
<h2>Best fit by shop size</h2>
<table>
<tr><th>Your shop</th><th>What you need</th><th>What to look at</th></tr>
<tr><td>Just you</td><td>Missed-call text-back, customer list, invoices from your phone</td><td>A simple invoicing app plus a follow-up tool, or an entry field-service plan</td></tr>
<tr><td>2 to 5 trucks</td><td>Scheduling, dispatch, quotes, card payments, job history, a price book</td><td>Housecall Pro, Jobber, Workiz or Service Fusion</td></tr>
<tr><td>Growing past that</td><td>Call booking, memberships, reporting by technician</td><td>ServiceTitan, FieldEdge or the upper plans of the tools above</td></tr>
<tr><td>Any size, leads leaking</td><td>One inbox, estimate follow-up, reviews, win-back texts</td><td>A marketing CRM connected to your job software</td></tr>
</table>
<h2>Software made for plumbing</h2>
<p>We looked each one up on the maker's own plumbing and pricing pages in December 2026. Plans and prices change often, so check before you buy.</p>
<table>
<tr><th>Software</th><th>What it does for a plumbing shop</th><th>Fits</th><th>Starting price</th></tr>
${PLUMBING_TOOLS.map((t) => `<tr><td><a href="${t.url}" rel="noopener">${t.name}</a></td><td>${t.does}</td><td>${t.fits}</td><td>${t.priceUrl ? `<a href="${t.priceUrl}" rel="noopener">${t.price}</a>` : t.price}</td></tr>`).join("\n")}
</table>
<p>Three plumbing features are worth asking every vendor about. <strong>A flat-rate price book</strong>, so every tech quotes a water heater or a drain the same way: ServiceTitan, Housecall Pro and FieldEdge build one in, and The New Flat Rate sits on top of other software. <strong>Memberships or service agreements</strong>, which turn one-off calls into yearly flushes and inspections: ServiceTitan, Housecall Pro, Workiz and FieldEdge list them. <strong>Equipment history</strong>, so you know the heater's age before you arrive: Housecall Pro and ServiceTitan list it on the customer record. Several now offer AI call answering too (Housecall Pro, Jobber Receptionist, Workiz Genius AI Answering), so check what your plan includes before paying for answering twice.</p>
<h2>The features that pay for themselves</h2>
<h3>Missed-call text-back</h3>
<p>You can't answer with both hands in a wall. A text goes out right away: "Sorry we missed you, what's going on?" The caller has a reason to wait. Put your numbers into the free <a href="/tools/missed-call-calculator">missed call calculator</a> to see what it's worth to you.</p>
<h3>Estimate follow-up</h3>
<p>Three short messages over two weeks, sent automatically, stopping as soon as they answer. Copy ours from <a href="/guides/how-to-follow-up-on-an-estimate">how to follow up on an estimate</a>.</p>
<h3>Customer and house history</h3>
<p>Water heater age, shut-off location, last visit. When you call to say the heater is twelve years old, it isn't a sales call. It's useful.</p>
<h3>Review requests</h3>
<p>Plumbers get picked off Google Maps. Every finished job should trigger a request. See <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a>.</p>
<h3>Reminders that bring people back</h3>
<p>Water heater flush, sump pump test before the rainy season, outdoor taps before the first freeze. Customers won't remember. Your CRM will.</p>
<h2>What you can skip</h2>
<ul>
<li>Lead scoring and sales forecasts</li>
<li>Anything that needs a laptop in the truck</li>
<li>A 30-page setup you'll never finish</li>
</ul>
<h2>How to switch without losing a week</h2>
<ol>
<li>Export your customers from wherever they are now, even if it's your phone.</li>
<li>Clean up duplicates and add mobile numbers.</li>
<li>Turn on one automation first. We suggest missed-call text-back.</li>
<li>Run it for two weeks, then add estimate follow-up.</li>
<li>Then review requests. Three automations cover most of the benefit.</li>
</ol>
<h2>Have it built for you</h2>
<p>We set up and run <a href="/services/crm-automation">CRM and follow-up automation</a> for plumbers and connect it to the job software you use. It's part of our <a href="/marketing/plumbing">plumbing marketing plan</a>. For how it compares with Jobber and others, read <a href="/guides/best-crm-for-home-service-business">how to choose a home service CRM</a>, or see <a href="/guides/best-crm-by-trade">the best CRM for other trades</a>.</p>`,
    faq: [
      ["What CRM do most plumbers use?", "Small shops commonly use field-service software such as Jobber, Housecall Pro or Workiz, and larger ones often use ServiceTitan. Some add a marketing CRM for missed calls, follow-up and reviews."],
      ["Does a solo plumber need a CRM?", "Not a big one. A customer list, quick invoicing and missed-call text-back cover most of it. Add estimate follow-up when quotes start slipping."],
      ["Can a CRM answer my phone?", "Some can. An AI receptionist can answer, take the details and book a visit, and missed-call text-back covers the rest."],
      ["Can I move my customers from my phone into a CRM?", "Yes. Contacts can be exported and imported. We do it for our clients."],
    ],
  },

  {
    slug: "how-to-keep-track-of-customers",
    path: "/guides/how-to-keep-track-of-customers",
    title: "How to Keep Track of Customers: Spreadsheet to CRM",
    description: "A simple system for tracking customers in a service business: the spreadsheet columns to use, a 10-minute weekly routine, and when to move to a CRM.",
    h1: "How to keep track of customers in a service business",
    lede: "You don't need software to start. You need one list, the right columns and ten minutes a week. Here's the setup, and the signs you've outgrown it.",
    eyebrow: "Customer tracking", readMinutes: 3, article: { date: DATE },
    ctaTitle: "Outgrown the spreadsheet?",
    content: `
<div class="callout"><p><strong>Short version:</strong> keep one list with a row per customer and a column for the next step and its date. Sort by that date every Monday and do what's due. When you start missing dates or two people need the list at once, move to a CRM.</p></div>
<h2>The spreadsheet that works</h2>
<p>Open Excel or Google Sheets and make these columns:</p>
<table>
<tr><th>Column</th><th>Why it's there</th></tr>
<tr><td>Name, mobile, email, address</td><td>You can't text a landline or review-request a blank</td></tr>
<tr><td>Where they came from</td><td>Google, referral, yard sign. Tells you what's working</td></tr>
<tr><td>Job and date</td><td>What you did and when</td></tr>
<tr><td>Amount and paid (yes/no)</td><td>Catches unpaid invoices</td></tr>
<tr><td>Status</td><td>New lead, estimate sent, booked, done, lost</td></tr>
<tr><td><strong>Next step</strong></td><td>Call back, send quote, ask for review, offer tune-up</td></tr>
<tr><td><strong>Next step date</strong></td><td>The column that makes it work</td></tr>
<tr><td>Review asked (date)</td><td>So everyone gets asked, once</td></tr>
</table>
<p>The two bold columns matter most. A list without a next step is an address book.</p>
<h2>Ten minutes every Monday</h2>
<ol>
<li>Sort by next step date.</li>
<li>Do everything that's due or late.</li>
<li>Filter for "estimate sent" and follow up on anything older than two days.</li>
<li>Filter for finished jobs with no review request, and send them.</li>
<li>Filter for unpaid, and send a reminder.</li>
</ol>
<h2>What to write down after every call</h2>
<p>One line, right away: what they want, what you promised and when. "Wants fence quote, 120 ft, dog, call Thursday." You'll thank yourself on Thursday.</p>
<h2>Five signs you've outgrown it</h2>
<ul>
<li>You forgot to call someone back this month.</li>
<li>Two people edit the list and it's never right.</li>
<li>Conversations are split between your texts, email and Facebook.</li>
<li>You don't know how many estimates are open.</li>
<li>You stopped updating it because you're too busy, which is when you need it most.</li>
</ul>
<h2>What changes with a CRM</h2>
<p>The next step happens by itself. A lead comes in and gets a text. An estimate goes quiet and gets a follow-up. A job closes and the review request goes out. Last year's customers hear from you before the season starts. You look at a screen that tells you who needs a real person.</p>
<p>Two kinds are worth looking at. We compare them in <a href="/guides/best-crm-for-home-service-business">how to choose a CRM for a home service business</a>, and <a href="/guides/best-crm-for-plumbers">for plumbers</a> in particular.</p>
<h2>Moving from a spreadsheet</h2>
<p>If you used the columns above, it's an import. Save the sheet as a CSV, match the columns and you're done. We <a href="/services/crm-automation">import your customers and build the follow-ups for you</a> if you'd rather not.</p>`,
    faq: [
      ["What is the best way to keep track of customers?", "One list with a next step and a date for every customer, checked weekly. A spreadsheet is fine to start. A CRM does it automatically once you're busier."],
      ["How do I keep track of customers in Excel?", "Use one row per customer with contact details, job, amount, paid, status, next step and next step date. Sort by next step date each week."],
      ["When should I switch from a spreadsheet to a CRM?", "When callbacks get missed, more than one person needs the list, or you can't say how many estimates are open."],
      ["How do I keep track of customer payments?", "Add amount and paid columns and filter for unpaid every week, or use invoicing software that marks invoices paid automatically."],
    ],
  },

  {
    slug: "jobber-vs-housecall-pro",
    path: "/guides/jobber-vs-housecall-pro",
    title: "Jobber vs Housecall Pro (2026): Which Is Cheaper and Better?",
    description: "Jobber vs Housecall Pro, from a team that sells neither: price for 1 user or a crew, routing, add-ons, reporting, who each fits, a two-week trial plan and the gaps.",
    h1: "Jobber vs Housecall Pro: which one fits your business?",
    lede: "For one person, Jobber is cheaper: its entry plan listed at $49 a month against Housecall Pro's $79 (monthly list prices, November 2026). For a crew, price both with your real team size, because Housecall Pro's $189 plan includes 5 users and Jobber's listed prices are for one. Both do scheduling, quotes, invoices and payments well, so the better one is the one your crew actually uses. We sell neither.",
    eyebrow: "Software comparison", readMinutes: 7, article: { date: "2026-12-04" },
    ctaTitle: "Using one of these? We connect to both.",
    content: `
<div class="callout"><p><strong>Short version:</strong> they cover the same basics, so don't pick from a feature list. Trial both on real jobs for a week each and pick the one your crew uses without complaining. Check that texting, quote follow-up and QuickBooks sync are in the plan you're pricing.</p></div>
<h2>Side by side</h2>
<table>
<tr><th></th><th>Jobber</th><th>Housecall Pro</th></tr>
<tr><td>List price, paid monthly</td><td>1 user: Core $49, Connect $139, Grow $199</td><td>Basic $79 (1 user), Essentials $189 (5 users), Max $329 (8 users)</td></tr>
<tr><td>List price, paid yearly</td><td>1 user: $29, $99, $149 a month</td><td>$59, $149, $299 a month</td></tr>
<tr><td>Free trial</td><td>14 days, no card needed</td><td>14 days, no card needed</td></tr>
<tr><td>Scheduling, quotes, invoices, payments</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Quote follow-up</td><td>Automatic from Connect</td><td>Pipeline add-on with automated follow-ups</td></tr>
<tr><td>Two-way texting</td><td>From Grow</td><td>Ask which plan</td></tr>
<tr><td>QuickBooks Online sync</td><td>From Connect</td><td>From Essentials</td></tr>
<tr><td>AI call answering</td><td>Receptionist add-on, $99/mo</td><td>CSR AI add-on, ask for the price</td></tr>
<tr><td>Phone app offline</td><td>Check in the trial</td><td>Offline viewing listed on every plan</td></tr>
</table>
<p>Read on November 24, 2026 from ${JOBBER} and ${HCP}. Jobber's team plans cost more. Housecall Pro lists $35 a month for each extra user. Both were running Black Friday sales that week, so compare the price after the promotion ends. Some visitors to Housecall Pro's page are asked a few questions before it shows prices.</p>
<h2>How to choose in two weeks</h2>
<ol>
<li><strong>Write down your three worst admin problems.</strong> Late invoices? Double bookings? Quotes nobody chases?</li>
<li><strong>Trial one for a week on real jobs.</strong> Quote, schedule, finish and invoice at least five.</li>
<li><strong>Trial the other the next week.</strong> Same jobs, same people.</li>
<li><strong>Ask the least techy person on the crew.</strong> If they can close out a job on their phone, it will stick.</li>
<li><strong>Price it with your real team size</strong> and the add-ons you need.</li>
</ol>
<h2>Questions to ask both sales teams</h2>
<ul>
<li>What's the price in month 13, with my number of users?</li>
<li>Which plan includes two-way texting, quote follow-up and QuickBooks?</li>
<li>Can I export all my customers and job history if I leave?</li>
<li>What are the card processing rates on my plan?</li>
</ul>
<h2>Which should you pick? A quick decision table</h2>
<table>
<thead><tr><th>If this is you</th><th>Lean toward</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Solo, price matters most</td><td>Jobber</td><td>Lowest listed entry plan ($49 a month, or $29 paid yearly)</td></tr>
<tr><td>Crew of 3 to 5</td><td>Price both</td><td>Housecall Pro's Essentials includes 5 users; Jobber's listed plan prices are for one user, so add your team before comparing</td></tr>
<tr><td>Lots of daily stops that need routing</td><td>Jobber, then test it</td><td>Jobber's comparison page (Oct 2026) lists routing as built in and says Housecall Pro needs a third-party tool. That's the vendor's own claim: check it in the trial</td></tr>
<tr><td>Recurring service plans (tune-ups, maintenance)</td><td>Housecall Pro, then check the add-on</td><td>Housecall Pro markets service plans, but its own info page says Service Plans and Pipeline are paid add-ons on some plans</td></tr>
<tr><td>You want to see which marketing brings jobs</td><td>Jobber</td><td>Jobber has a lead source report (leads and first-invoice value by channel); its AI custom report builder is on the Plus plan only</td></tr>
<tr><td>You'll mostly live in QuickBooks</td><td>Either</td><td>Jobber syncs QuickBooks Online from Connect; Housecall Pro lists QuickBooks Online and Desktop</td></tr>
</tbody>
</table>

<h2>What each company says about the other</h2>
<p>Both publish a comparison page, and both are sales pages, so read them as claims to test, not facts.</p>
<ul>
<li><strong>${A_JCMP}</strong> (last updated October 2026) says Jobber publishes fixed prices for every industry while Housecall Pro's pricing varies by industry, lists routing as built into Jobber but needing a third-party tool on Housecall Pro, and lists phone, chat, email and live training as Jobber support options.</li>
<li><strong>${A_HCMP}</strong> leads with built-in pipeline management, recurring service plans, an integrated phone system and 24/7 call handling. Its own ${A_HINFO} (updated September 10, 2026) says Pipeline, Service Plans and the Sales Proposal Tool are paid add-ons depending on the plan, and that extra users are available on the MAX plan.</li>
</ul>
<p>The fair reading: the core of both (schedule, quote, invoice, get paid) is close. The differences that cost money are the add-ons, the per-user maths and whether your crew likes the phone app.</p>

<h2>Reporting: which shows you more?</h2>
<p>For a growing shop, the report that matters is "which marketing brought paid jobs". Jobber's lead source report tracks leads and revenue from each marketing channel, and every exportable Jobber report can be emailed to you as a CSV. Neither tool knows what you spent on ads, so you add that yourself. Our <a href="/guides/jobber-marketing-reports">Jobber reporting guide</a> shows how to get those numbers into Google Sheets and Looker Studio and which five to track. Whichever you pick, make your team set a lead source on every new customer from day one; it's the field most shops leave blank.</p>

<h2>What neither one does for you</h2>
<p>Both are built to run jobs you've already won. Neither is your marketing team. Getting found on Google Maps, replying to reviews, working your past customers and rebuilding a website that doesn't convert are still on you, whichever you choose.</p>
<p>That's the part we do. We connect to <a href="/integrations/jobber">Jobber</a> and <a href="/integrations/housecall-pro">Housecall Pro</a>, so finished jobs trigger review requests and follow-ups. Guides for doing it yourself: <a href="/guides/jobber-google-reviews">reviews from Jobber</a> and <a href="/guides/housecall-pro-google-reviews">reviews from Housecall Pro</a>. Still deciding what type of tool you need? Start with <a href="/guides/best-crm-for-home-service-business">how to choose a CRM</a>.</p>`,
    faq: [
      ["Is Jobber or Housecall Pro better?", "They cover the same basics. The better one is the one your crew uses easily at the price of the plan that has the features you need. Trial both on real jobs."],
      ["Which is cheaper, Jobber or Housecall Pro?", "It depends on team size, plan and add-ons. In November 2026 Jobber listed one-user plans at $49, $139 and $199 paid monthly. Housecall Pro listed $79 for 1 user, $189 for 5 users and $329 for 8 users. For one person Jobber's entry plan was cheaper. For a team, compare the plans that have the features you need."],
      ["Does Jobber or Housecall Pro have built-in routing?", "Jobber's own comparison page (October 2026) lists route optimization as built in and says Housecall Pro needs a third-party integration for it. That's a vendor claim; test routing with your real stops during the free trial."],
      ["Which has better reporting, Jobber or Housecall Pro?", "Jobber has a lead source report that shows leads and first-invoice revenue by marketing channel, and its AI custom report builder is on the Plus plan. Neither knows your ad spend, so cost per job needs a spreadsheet or dashboard you build."],
      ["Housecall Pro vs Jobber: should I switch from Housecall Pro?", "Only if something specific is costing you jobs or hours, such as routing, a missing report or the price at your team size. Run the two-week test above with your real jobs before you move. If you do switch, export customers and job history first and ask Jobber what it will import for you."],
      ["Can I switch from Jobber to Housecall Pro?", "Yes. Export your customers first and ask the new vendor what they'll import for you, especially job history."],
      ["Does TableTurnerr work with both?", "Yes. We connect to both, so review requests and follow-ups go out when a job is done."],
    ],
  },

  {
    slug: "best-invoicing-software-for-contractors",
    path: "/guides/best-invoicing-software-for-contractors",
    title: "Best Invoicing Software for Contractors: How to Choose",
    description: "How contractors should pick invoicing software: a simple app, accounting software or field-service software, plus how to get paid faster with any of them.",
    h1: "Best invoicing software for contractors: how to choose",
    lede: "The best invoicing software is the one that sends the invoice before you leave the driveway. Here are the three types, who each one suits, and six habits that get you paid faster whichever you use.",
    eyebrow: "Invoicing", readMinutes: 4, article: { date: DATE },
    ctaTitle: "Want every paid invoice to bring you a review?",
    content: `
<div class="callout"><p><strong>Short version:</strong> solo and paid on the spot: a simple estimate-and-invoice app. Books matter most: accounting software. Several jobs a day with a crew: field-service software. Whatever you pick, send the invoice on site, take cards and let it send the reminders.</p></div>
<h2>The three types</h2>
<table>
<tr><th>Type</th><th>Best for</th><th>Examples</th><th>Watch for</th></tr>
<tr><td>Invoice app</td><td>Solo contractors who need estimates and invoices from a phone</td><td>Joist, Square Invoices</td><td>Monthly document limits, card fees</td></tr>
<tr><td>Accounting software</td><td>Anyone who wants clean books and easy taxes</td><td>QuickBooks Online</td><td>Not built for scheduling or dispatch</td></tr>
<tr><td>Field-service software</td><td>Crews running several jobs a day</td><td>Jobber, Housecall Pro, Workiz</td><td>Costs more per user; check QuickBooks sync</td></tr>
</table>
<h2>What it costs</h2>
<p>Examples from the vendors' own pages on November 24, 2026:</p>
<ul>
<li><strong>Joist:</strong> ${JOIST} listed Basics at $10, Pro at $17, Elite at $32 and a new Run plan with scheduling at $100 a month billed monthly (December 4, 2026). Basics is limited to 5 documents a month, and the free plan is gone. Card payments through Joist cost 3.49% + 49¢; US bank transfers 1%, capped at $15. Full breakdown in our <a href="/guides/joist-reviews">Joist review</a>.</li>
<li><strong>Jobber:</strong> ${JOBBER} listed one-user plans at $49, $139 and $199 a month before annual discounts. Invoices and online payments are in all three. Automatic invoice follow-ups and QuickBooks sync start at the $139 plan.</li>
<li><strong>Square Invoices:</strong> a free plan, then $49 and $149 a month per location. Cards cost 3.3% + 30¢ online on the free plan, so compare fees as well as plan prices.</li>
<li><strong>QuickBooks Online:</strong> a free plan limited to 2 invoices a month, then list prices from $38 to $340 a month.</li>
</ul>
<p>Prices and promotions change, so check before you buy.</p>
<h2>Card fees cost more than the software</h2>
<p>A $10 or $49 plan is the small number. The card fee on every payment is the big one. Take a contractor billing $15,000 a month:</p>
<table>
<tr><th>How customers pay</th><th>Example rate</th><th>Fees on $15,000 a month</th></tr>
<tr><td>Card online through Joist</td><td>3.49% + 49¢ (Joist, Dec 2026)</td><td>About $525, plus 49¢ per payment</td></tr>
<tr><td>Card online on Square's free invoice plan</td><td>3.3% + 30¢ (Square, Nov 2026)</td><td>About $495, plus 30¢ per payment</td></tr>
<tr><td>Bank transfer through Joist</td><td>1%, capped at $15 a payment</td><td>$15 or less per payment</td></tr>
</table>
<p>Three ways to keep more of it: offer bank transfer on every invoice and ask for it on large deposits, compare the processor's rate as well as the plan price, and check your state's rules before you pass card fees on to customers.</p>
<h2>What to look for</h2>
<ol>
<li>Turn an approved estimate into an invoice in one tap.</li>
<li>Deposits and progress payments for bigger jobs.</li>
<li>Pay by card or bank transfer from a link in a text.</li>
<li>Automatic reminders for unpaid invoices.</li>
<li>Photos and signatures attached to the job.</li>
<li>Sync with your accounting software.</li>
<li>A trigger when an invoice is paid, so a thank-you and review request can go out.</li>
</ol>
<h2>What to put on a contractor invoice</h2>
<p>Your business name, license number if your state requires it, and contact details. The customer's name and job address. Invoice number and date. Labor and materials as separate lines. Tax, deposit paid and balance due. Due date and how to pay. Warranty terms. Short and specific invoices get fewer questions, and fewer questions means faster payment.</p>
<h2>Six habits that get you paid faster</h2>
<ol>
<li><strong>Take a deposit</strong> on any job with materials, within your state's limits.</li>
<li><strong>Invoice on site,</strong> before you pull away.</li>
<li><strong>Text it.</strong> Emails sit unread.</li>
<li><strong>Put the due date in words:</strong> "due today" or "due Friday, June 5," not "net 30."</li>
<li><strong>Automate reminders</strong> at 1, 7 and 14 days late.</li>
<li><strong>Call at day 21.</strong> A real person, friendly, with the total in front of you.</li>
</ol>
<h3>A reminder text you can copy</h3>
<blockquote class="callout"><p>Hi Karen, quick reminder that the invoice for your deck repair ($640) was due Friday. You can pay here: [link]. Any questions, just reply. Thanks! Tom, Ridge Decks</p></blockquote>
<h2>The step most contractors miss</h2>
<p>A paid invoice means a customer who's happy enough to pay. That's the moment to ask for a review and to set the reminder for next year's service. We don't replace your accounting software. We connect to it, including <a href="/integrations/quickbooks">QuickBooks</a> and <a href="/integrations/jobber">Jobber</a>, so a finished job starts a <a href="/guides/how-to-get-more-google-reviews">review request</a> and a <a href="/services/crm-automation">follow-up</a> automatically.</p>`,
    faq: [
      ["What is the best invoicing software for a small contractor?", "For a solo contractor, a simple app such as Joist or Square Invoices is usually enough. With a crew and several jobs a day, field-service software such as Jobber or Housecall Pro fits better. For clean books, use QuickBooks or sync with it."],
      ["Is there free invoicing software for contractors?", "Square Invoices has a free plan, and QuickBooks has one limited to 2 invoices a month (November 2026). Joist no longer has a free plan. Check card fees, since that's where the cost is."],
      ["How do I invoice as a contractor?", "List your business details, the customer and job address, invoice number, date, labor, materials, tax, deposit, balance, due date and how to pay. Send it the day the job is done."],
      ["How do I get customers to pay faster?", "Take deposits, invoice on site, text a payment link and let the software send reminders."],
    ],
  },

  {
    slug: "how-to-follow-up-on-an-estimate",
    path: "/guides/how-to-follow-up-on-an-estimate",
    title: "How to Follow Up on an Estimate (Texts You Can Copy)",
    description: "When and how to follow up on an estimate without being pushy: a five-touch schedule, text and email templates, and when to let the lead go.",
    h1: "How to follow up on an estimate without being pushy",
    lede: "You drove out, measured and wrote it up. Then nothing. Most owners send one estimate and wait. Here's a five-message schedule that keeps you in the running, with texts you can copy.",
    eyebrow: "Estimate follow-up", readMinutes: 3, article: { date: DATE },
    ctaTitle: "Want this to run by itself?",
    content: `
<div class="callout"><p><strong>Short version:</strong> follow up the same day, then around days 2, 5, 10 and 30. Make each message useful: confirm they got it, answer the common question, offer a date, then close the file politely. Stop as soon as they reply.</p></div>
<h2>Why estimates go quiet</h2>
<p>Usually it isn't a no. They're waiting on another quote, talking to a spouse, unsure about one line or just busy. A short message at the right time answers the question they didn't ask.</p>
<h2>The five-message schedule</h2>
<h3>1. Same day: did it arrive?</h3>
<blockquote class="callout"><p>Hi Jen, it's Carlos from Brightside Electric. I just sent the estimate for the panel upgrade. Can you confirm it came through? Happy to go over any line.</p></blockquote>
<h3>2. Day 2: answer the usual question</h3>
<blockquote class="callout"><p>Hi Jen, most people ask about the permit. It's included, and we handle the inspection. Anything else I can clear up?</p></blockquote>
<h3>3. Day 5: offer a date</h3>
<blockquote class="callout"><p>Hi Jen, I'm booking the week of the 14th and have Tuesday or Thursday open. Want me to hold one for you?</p></blockquote>
<p>Only say this if it's true.</p>
<h3>4. Day 10: make it easy to say no</h3>
<blockquote class="callout"><p>Hi Jen, no hard feelings if you went another way or the timing changed. Should I keep the estimate open or close it out?</p></blockquote>
<p>A message that makes it easy to say no often gets the reply.</p>
<h3>5. Day 30: one last check</h3>
<blockquote class="callout"><p>Hi Jen, still thinking about the panel? The estimate is good until the 30th. If not, no worries, and thanks for having me out.</p></blockquote>
<h2>The email version</h2>
<p><strong>Subject:</strong> Your panel upgrade estimate</p>
<blockquote class="callout"><p>Hi Jen,</p><p>Following up on the estimate I sent Tuesday. It covers the 200-amp panel, permit, inspection and cleanup, with a 2-year warranty on our work.</p><p>If price is the question, I can show you which parts could wait. If timing is, I have openings the week of the 14th.</p><p>Reply here or call me at [number].</p><p>Carlos</p></blockquote>
<h2>Rules that keep it friendly</h2>
<ul>
<li>Stop the minute they answer, whatever the answer.</li>
<li>One question per message.</li>
<li>No "just checking in." Give them something each time.</li>
<li>Never invent a deadline.</li>
<li>Text during the day, and honor opt-outs.</li>
<li>Call once on bigger jobs. Some people only decide on the phone.</li>
</ul>
<h2>Know your numbers</h2>
<p>Track three things each month: estimates sent, estimates won and how many got at least three follow-ups. If only a few got three, that's your cheapest growth. You already paid for those leads. See what a few extra wins are worth in our <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a>.</p>
<h2>Make it automatic</h2>
<p>You won't remember message four on a Thursday in July. A CRM will. Set the schedule to start when an estimate is sent and stop on a reply. Our <a href="/services/crm-automation">CRM and follow-up automation</a> does this for you, along with appointment reminders. If you're choosing software yourself, see <a href="/guides/best-crm-for-home-service-business">how to choose a CRM</a>.</p>`,
    faq: [
      ["How long should I wait to follow up on an estimate?", "Confirm it arrived the same day, then follow up around day 2, 5, 10 and 30. Stop when they reply."],
      ["How do you professionally follow up on an estimate?", "Use their name, mention the job, give something useful such as an answer or an open date, and ask one clear question."],
      ["How many times should I follow up on a quote?", "Around five messages over a month is reasonable, as long as each is useful and you stop when they answer."],
      ["Is it better to text or call after an estimate?", "Text for quick checks and dates. Call once for bigger jobs, where people often have a question they won't type."],
    ],
  },

  {
    slug: "ai-receptionist-for-contractors",
    path: "/guides/ai-receptionist-for-contractors",
    title: "AI Receptionist for Contractors (2026): Cost, Pros & Cons",
    description: "What an AI receptionist does for plumbers, HVAC and other contractors, what it costs, where it goes wrong and how it compares with text-back.",
    h1: "AI receptionist for contractors: what it does, costs and gets wrong",
    lede: "An AI receptionist picks up when you can't, asks what's wrong, and books or passes on the job. Here's what it costs, where it helps, where it doesn't, and how to test one before your customers do.",
    eyebrow: "AI answering", readMinutes: 3, article: { date: DATE },
    ctaTitle: "Want to hear one answer your calls?",
    content: `
<div class="callout"><p><strong>Short version:</strong> an AI receptionist makes sense if you miss calls after hours or on the job and new callers don't leave voicemail. Expect tens to a few hundred dollars a month depending on minutes and setup. Keep a human route for emergencies, tell callers it's an assistant, and test it yourself first.</p></div>
<h2>What it does</h2>
<ul>
<li>Answers when you don't, day or night</li>
<li>Asks for name, address, problem and how urgent it is</li>
<li>Answers simple questions such as hours, service area and whether you do that kind of work</li>
<li>Books a time, or sends you the details by text</li>
<li>Forwards real emergencies to you or your on-call tech</li>
</ul>
<h2>What it costs</h2>
<p>Pricing comes in three shapes: a flat monthly fee, a fee with a block of minutes, or per call. Two examples from vendors' own pages on November 24, 2026: ${JOBBER} lists its Receptionist add-on at $99 a month, and ${JOIST} lists one starting at $49 a month.</p>
<p>When you compare, ask:</p>
<ol>
<li>How many minutes are included, and what does an extra one cost?</li>
<li>Do spam calls and hang-ups count?</li>
<li>Is setup included, or do I write the script?</li>
<li>Does it book into the calendar I use?</li>
</ol>
<h2>AI receptionist, text-back or a live service?</h2>
<table>
<tr><th></th><th>Missed-call text-back</th><th>AI receptionist</th><th>Live answering</th></tr>
<tr><td>How it helps</td><td>Texts the caller right away</td><td>Talks and takes the details</td><td>A person answers</td></tr>
<tr><td>Cost</td><td>Lowest</td><td>Middle</td><td>Usually highest</td></tr>
<tr><td>Best for</td><td>Daytime misses on the job</td><td>After hours and overflow</td><td>Complex or emotional calls</td></tr>
<tr><td>Weak spot</td><td>Landlines, people who won't text</td><td>Accents, noise, odd requests</td><td>Cost, scripts</td></tr>
</table>
<p>Many shops start with text-back and add AI for nights and weekends.</p>
<h2>Where it goes wrong</h2>
<ul>
<li><strong>Quoting prices.</strong> Don't let it. Have it offer a visit or a callback.</li>
<li><strong>Emergencies.</strong> Gas smell, sparks, active flooding. Set rules so these go to a person at once, and tell callers to contact emergency services when they're in danger.</li>
<li><strong>Pretending to be human.</strong> Say it's an assistant. Callers mind less than you'd think, and some states have rules about it.</li>
<li><strong>Recording.</strong> Call recording laws vary by state. Check before you turn it on.</li>
<li><strong>Nobody reads the messages.</strong> A taken message that isn't returned is a missed call with extra steps.</li>
</ul>
<h2>Test it like a customer</h2>
<p>Before it goes live, call it five times: a simple booking, a price question, an emergency, a wrong number and someone upset. Fix what sounds off. Then check the transcripts weekly for the first month.</p>
<h2>Is it worth it for you?</h2>
<p>Count the calls you missed last month and how many left no voicemail. Put them in the free <a href="/tools/missed-call-calculator">missed call calculator</a>. If one or two saved jobs a month cover the cost, try it.</p>
<h2>How we do it</h2>
<p>Our <a href="/services/missed-call-text-back">missed-call text-back and AI answering</a> is {{PRICE:ai}}. It runs on your existing number, and you can hear it on our demo line, {{DEMO}}. Leads go into your <a href="/services/crm-automation">CRM with follow-up</a>, so nobody has to copy anything.</p>`,
    faq: [
      ["How much does an AI receptionist cost per month?", "Entry plans we checked in November 2026 were $49 to $99 a month as add-ons to contractor software. Cost rises with minutes, setup and integrations."],
      ["Can an AI receptionist book appointments?", "Many can, if they connect to your calendar or job software. Otherwise they take the details and text you."],
      ["Will customers hang up on an AI receptionist?", "Some will. Tell callers it's an assistant, keep it short and offer a way to reach a person, especially for emergencies."],
      ["Is an AI receptionist good for plumbers and HVAC?", "It's useful for after-hours and overflow calls, with rules that forward true emergencies to the on-call tech."],
    ],
  },

  {
    slug: "how-to-get-more-plumbing-customers",
    path: "/guides/how-to-get-more-plumbing-customers",
    title: "How to Get More Plumbing Customers Without Buying Leads",
    description: "How to get more customers for your plumbing business without paying for shared leads: past customers, Google Maps, reviews, answered calls and follow-up.",
    h1: "How to get more plumbing customers without buying leads",
    lede: "Shared leads go to several plumbers at once, and the fastest or cheapest wins. Here's how to get calls that only come to you, in the order that pays back soonest.",
    eyebrow: "Plumbing leads", readMinutes: 3, article: { date: DATE },
    ctaTitle: "Want to see where you stand on Google Maps?",
    content: `
<div class="callout"><p><strong>Short version:</strong> first work the customers you already have. Then stop losing calls. Then win on Google Maps with a complete profile and steady reviews. Then build pages for each service and town. Buy leads only to fill gaps.</p></div>
<h2>Week 1: the customers you already have</h2>
<p>Your past customers trust you and cost nothing to reach.</p>
<ul>
<li><strong>Ask them for reviews.</strong> Text 15 a day. <a href="/guides/ask-past-customers-for-google-reviews">Here's the plan and the messages.</a></li>
<li><strong>Remind them.</strong> Water heater flush, sump pump test, outdoor taps before the freeze. Make sure you have permission before sending promotional texts.</li>
<li><strong>Reopen old estimates.</strong> Anything from the last 90 days that went quiet gets a short message. <a href="/guides/how-to-follow-up-on-an-estimate">Copy these.</a></li>
</ul>
<h2>Week 2: stop losing the calls you get</h2>
<p>More leads don't help if they go to voicemail. Turn on missed-call text-back, check how many calls you miss with the <a href="/tools/missed-call-calculator">missed call calculator</a>, and decide who answers at night. An <a href="/guides/ai-receptionist-for-contractors">AI receptionist</a> is one option.</p>
<h2>Weeks 3 and 4: Google Maps</h2>
<p>"Plumber near me" is decided on the map. The basics:</p>
<ol>
<li>Primary category set to Plumber, with the right secondary categories.</li>
<li>Every service listed: drain cleaning, water heaters, leak detection, repipes, sewer.</li>
<li>Real service areas and real hours, including emergency hours if you answer.</li>
<li>Photos from actual jobs, added every week.</li>
<li>Reviews coming in every week, all answered.</li>
</ol>
<p>The full list is in <a href="/guides/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>.</p>
<h2>Month 2: pages that match what people search</h2>
<p>One page that says "we do plumbing" can't rank for everything. Make a page for each money service and each main town, and answer the questions people ask: what it costs, how long it takes, what to do until you arrive. These pages also help when someone asks <a href="/guides/how-to-get-recommended-by-chatgpt">ChatGPT or Google's AI</a> who to call.</p>
<h2>Month 3 and on: referrals that run themselves</h2>
<ul>
<li>Meet property managers, realtors, remodelers and restoration companies. One good one sends work for years.</li>
<li>Leave a card and a sticker on the water heater at every job.</li>
<li>Reward referrals if you like. Just keep rewards away from reviews.</li>
</ul>
<h2>Where paid leads fit</h2>
<table>
<tr><th>Source</th><th>Who else gets it</th><th>Use it when</th></tr>
<tr><td>Your profile, website and past customers</td><td>Nobody</td><td>Always</td></tr>
<tr><td>Google Local Services Ads</td><td>Shown next to other plumbers</td><td>You answer fast and have reviews</td></tr>
<tr><td>Google Ads</td><td>Shown next to other ads</td><td>Your page and phones are ready</td></tr>
<tr><td>Shared lead sites</td><td>Often several plumbers</td><td>To fill an empty week</td></tr>
</table>
<p>We manage Google Ads and Local Services Ads only on {{PRICE:topFull}}. If you're weighing them up, read <a href="/guides/local-services-ads-vs-google-ads">Local Services Ads vs Google Ads</a>.</p>
<h2>Track one number</h2>
<p>Ask every caller how they found you and write it down. After 60 days you'll know which of these to do more of. Here's <a href="/guides/how-to-keep-track-of-customers">a simple way to track it</a>.</p>
<h2>Want help?</h2>
<p>Start with the <a href="/free-google-maps-audit">free Google Maps audit</a>. It shows how you compare with the top plumbers near you and what to fix first. Our full <a href="/marketing/plumbing">plumbing marketing plan</a> covers the rest.</p>`,
    faq: [
      ["How can I get more customers for my plumbing business?", "Work past customers first with review requests, reminders and old estimates. Then answer or text back every call, complete your Google Business Profile, collect reviews weekly and build pages for each service and town."],
      ["How do plumbers get leads for free?", "From Google Business Profile, reviews, past customers, referrals and their own website. They cost time instead of a fee per lead."],
      ["Are shared lead sites worth it for plumbers?", "They can fill a slow week, but you often compete with several plumbers for the same job. Build sources that only call you."],
      ["How long does plumbing marketing take to work?", "Past-customer outreach can bring work in days. Google Maps usually takes a few months, and new pages can take longer."],
    ],
  },
];

// TableTurnerr row and fit-by-size table on the comparison pages (see ttFit.mjs).
addTableTurnerr(guides5);
