// "How to rank higher on Google Maps for <trade>" guides, batch 1 (added 2026-12-01): HVAC, plumbers, electricians,
// roofers. Each page is a trade-specific plan (categories, service area, reviews, photos, website, listings, answering)
// with a 15-minute self-audit table and a 30-day plan, and points to the free Google Maps audit (/free-google-maps-audit).
// Only one statistic is allowed: the SOCi 2022 study, worded exactly as in the brief. Google's ranking factors are
// relevance, distance and prominence (support.google.com/business/answer/7091). Proof used: Cooling Comfort (HVAC) and
// Presidential Roofing only. No rank-tracking feature is claimed; nobody can guarantee a map position.
// TableTurnerr prices only via {{PRICE:<key>}}. Older pillar guides live under /blog/<slug>.
const DATE = "2026-12-01";

const STAT = `In a <a href="https://www.soci.ai/insights/top-ranking-and-conversion-factors-for-local-search-fb/" rel="noopener">2022 SOCi study of over 300,000 Google listings</a>, businesses in the top 3 on the map earned 126% more search traffic and 93% more calls, website clicks and direction requests than those further down.`;
const GOOGLE = `<a href="https://support.google.com/business/answer/7091" rel="noopener">Google says</a>`;

export const guides = [
  // ---------------------------------------------------------------- HVAC
  {
    slug: "how-to-rank-higher-on-google-maps-for-hvac",
    path: "/guides/how-to-rank-higher-on-google-maps-for-hvac",
    title: "How to Rank Higher on Google Maps for HVAC (2026)",
    description: "A plan for HVAC companies to climb the Google map for AC repair and furnace searches: categories, service area, reviews, photos and a 15-minute self-audit.",
    h1: "How to rank higher on Google Maps as an HVAC company",
    lede: "When the AC quits on the first hot weekend, the homeowner taps one of the three companies under the map. Here's how to become one of them for the searches that pay, before the season starts.",
    eyebrow: "Google Maps for HVAC",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to see where your HVAC company shows up on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> set "HVAC contractor" (or the closest fit for your main work) as your primary category, list every service from AC repair to mini-splits, set a realistic service area, and get a steady flow of reviews from tune-up and repair customers, not a burst once a year. Back it up with a website page per service, matching listings and a phone that gets answered during a heat wave. Start with a scan of where you rank today, street by street.</p></div>

<h2>Why the map decides who gets the no-cool call</h2>
<p>HVAC has two kinds of buyer. The emergency caller has a house at 88 degrees and a crying baby. They search "ac repair near me", look at the map, and call the first company with decent reviews that picks up. The replacement shopper is planning a new system and will read reviews for weeks. Both start on the map, and the map is free once you're in it.</p>
<p>${STAT} For an HVAC shop, that gap shows up most in the first heat wave of summer and the first cold snap of fall, when everyone searches at once and the companies in the top 3 fill their boards for the week.</p>

<h2>How Google ranks HVAC companies on the map</h2>
<p>${GOOGLE} local results are based mainly on three things: relevance, distance and prominence. Here's what each means for you.</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. A homeowner searching "heat pump installation" is more likely to see a profile that lists heat pump installation as a service, has photos of heat pump installs and reviews that mention them.</li>
<li><strong>Distance:</strong> how far your business location is from the searcher, or from the town they typed. You can't move this, and it's why you may rank well near your shop and poorly across the county.</li>
<li><strong>Prominence:</strong> how well known you are. Reviews (count, rating, how recent), links and mentions around the web, and your website all feed it.</li>
</ul>
<p>Nobody can guarantee you a spot in the top 3. What you can do is make sure every factor you control is working for you. The general version is in our <a href="/blog/how-to-rank-higher-on-google-maps">contractor guide to ranking on Google Maps</a>; below is the HVAC version.</p>

<h2>The levers, in the order we'd pull them</h2>
<h3>1. Categories and services</h3>
<p>Your primary category carries the most weight. For most shops that's "HVAC contractor". Some companies that mostly do cooling in hot markets use "Air conditioning contractor" instead. Look at the top 3 for "ac repair" in your town: the primary category shows under each business name. Then add secondary categories only for work you really do, such as "Heating contractor", "Air conditioning repair service", "Furnace repair service" or "Air duct cleaning service".</p>
<p>Then fill in the services list. Most HVAC profiles stop at "AC repair" and "heating". Add each job you want calls for, with a short plain description: AC repair, AC replacement, furnace repair, furnace replacement, heat pump installation, ductless mini-split installation, thermostat installation, maintenance plans, indoor air quality. Our <a href="/guides/google-business-profile-categories">guide to Google Business Profile categories</a> explains how to choose.</p>
<h3>2. Service area</h3>
<p>Most HVAC companies don't have customers visit the shop, so you should hide your address and list the cities or ZIP codes you serve. Keep it to where you actually send trucks. A service area does not make you rank in a town 40 minutes away; distance still counts from your real location. How to handle that is in <a href="/guides/rank-google-maps-without-storefront">ranking on Google Maps without a storefront</a>.</p>
<h3>3. Reviews that keep coming</h3>
<p>HVAC review flow tends to be lumpy: lots in July, nothing in April. A steady stream looks better to homeowners and keeps your profile fresh. Ask every customer, right after the visit, by text with a direct link. The best moments in HVAC: when the house starts cooling again after a no-cool call, after a replacement has run for a few days, and after every maintenance-plan visit (your happiest customers, and the ones least often asked). Reply to every review, and mention the job and town in a natural way.</p>
<p>Don't ask only the happy ones, don't offer a discount for a review, and never buy them. Cooling Comfort, an HVAC company in Inglewood, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of under 100 past customers, just by asking properly. More on the setup in our <a href="/guides/hvac-review-management">HVAC review management guide</a> and on our <a href="/marketing/hvac/review-generation">HVAC review generation page</a>.</p>
<h3>4. Photos and posts</h3>
<p>Upload real photos every week or two: a new condenser on its pad, a clean furnace swap in a tidy closet, a mini-split head on a bedroom wall, your techs and trucks in town. Skip stock photos. Post short updates about once a week: "tune-up slots open before the heat", "we install heat pumps in Torrance", a recent job with a photo. Time it ahead of the season, so the profile is busy before the rush, not during it. Ideas in <a href="/guides/google-business-profile-photos-and-posts">photos and posts for your profile</a>.</p>
<h3>5. A website that backs the profile up</h3>
<p>Your profile links to your site. If that site has one page for AC repair, one for furnace repair, one for heat pumps and so on, and names the towns you work in, Google has more to match you on. A single homepage that says "heating and cooling" gives it very little. That's the work behind our <a href="/services/local-seo">local SEO</a> and <a href="/services/contractor-websites">contractor websites</a>.</p>
<h3>6. The same name and phone everywhere</h3>
<p>Your business name and phone number should match on your profile, website, Yelp, Facebook, BBB, Apple Maps, Bing and any manufacturer dealer locator you're on. Old numbers from a previous call tracker or a former partner are a common mess in HVAC. Don't add keywords to your business name on Google ("Smith HVAC Best AC Repair LA"): it breaks Google's rules and can get the profile suspended.</p>
<h3>7. Answer the phone in a heat wave</h3>
<p>Google can't see whether you answer. But the ranking only gets you the call; picking up gets you the job. On a 100-degree day a missed call goes to the next company on the map within a minute. That's what <a href="/marketing/hvac/ai-answering-service">AI answering for HVAC</a> and <a href="/marketing/hvac/missed-call-text-back">missed-call text-back</a> are for.</p>

<h2>A 15-minute self-audit for your HVAC profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Verified profile</td><td>Google Business Profile, from a Google search for your name</td><td>Verified, no "get verified" prompt</td></tr>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>"HVAC contractor" or your main line of work</td></tr>
<tr><td>Secondary categories</td><td>Edit profile, Business category</td><td>Only heating, cooling or duct work you really do</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Every job you want calls for, each with a description</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden, real towns or ZIP codes listed</td></tr>
<tr><td>Recent reviews</td><td>Your profile on Google Maps, sort by newest</td><td>New reviews in each of the last few months, all replied to</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Real installs and techs from the last month</td></tr>
<tr><td>Website</td><td>Your site's menu</td><td>A page per service and towns you serve named</td></tr>
<tr><td>Name and phone</td><td>Yelp, Facebook, BBB, Apple Maps</td><td>Same name and number as Google</td></tr>
</tbody>
</table>
<p>If the first row fails, nothing else matters yet: an unverified profile doesn't show on the map. Cooling Comfort's profile was stuck unverified for months; it was <a href="/results/cooling-comfort">verified 3 days after one free call</a> with us.</p>

<h2>Get a free Google Maps audit for your HVAC company</h2>
<p>The self-audit tells you what's set up. It doesn't tell you where you actually show. Our <a href="/free-google-maps-audit">free Google Maps audit</a> does that.</p>
<ul>
<li><strong>An instant scan you run yourself</strong> in a couple of minutes: pick your business, enter up to 3 searches and your area, and see where you rank street by street across your service area as a heatmap.</li>
<li><strong>The full report:</strong> your top 5 competitors with their ratings and review counts next to yours, whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you, and a check of your homepage.</li>
<li><strong>A 15-minute call, owner to owner,</strong> to walk you through it. Free, no credit card, and you keep the report.</li>
</ul>
<p>For HVAC, scan "ac repair near me", "hvac company near me" and one money search with a town, like "furnace replacement Pasadena" or "heat pump installation" plus your main city. <a href="/free-google-maps-audit#example-report">See an example report</a> first if you like.</p>

<h2>A 30-day plan for HVAC companies</h2>
<ol>
<li><strong>Day 1:</strong> run the free scan for your three searches, so you have a starting picture to compare against.</li>
<li><strong>Days 1 to 3:</strong> fix the primary category, add secondary categories you've earned, and fill the services list with descriptions.</li>
<li><strong>Days 3 to 5:</strong> tighten the service area, check hours (including after-hours emergency hours if you take those calls), and fix your name and phone on the main listings.</li>
<li><strong>Week 2:</strong> text a review request to your past repair, install and maintenance-plan customers, then turn on a request after every job from now on.</li>
<li><strong>Week 2 onward:</strong> upload 5 to 10 real job photos and start one post a week, aimed at the season ahead.</li>
<li><strong>Week 3:</strong> make sure your website has a page for each main service and names your towns.</li>
<li><strong>Week 4:</strong> scan the same searches again, compare, and keep the review and photo habit going.</li>
</ol>

<h2>What we do for HVAC companies</h2>
<p>We manage your Google Business Profile for you ({{PRICE:gbp}}): categories, services, photos, posts and review replies. You own it, we manage it. Our review automation ({{PRICE:reviews}}) sends a request to your Google review page after every job, connected to Jobber, Housecall Pro or your other software. We also build the local SEO pages that back the profile up. See the full <a href="/marketing/hvac">HVAC marketing plan</a>, <a href="/marketing/hvac/google-business-profile">Google Business Profile management for HVAC</a>, and <a href="/guides/how-to-get-more-hvac-customers">how to get more HVAC customers</a>.</p>`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to months, not days. Fixing categories and services can show changes within a few weeks; reviews and website pages build up over months. It depends on how many strong HVAC companies are near you and how far the searcher is from your location. Nobody can promise a position."],
      ["Should my primary category be HVAC contractor or Air conditioning contractor?", "Pick the one that matches the work you most want. Most shops that do both heating and cooling use HVAC contractor. Check what the top 3 in your town use, then add the other as a secondary category if you do that work."],
      ["Why do I rank near my shop but not in the next town?", "Distance is one of Google's three factors and counts from your real business location, even when your address is hidden. Reviews that mention jobs in that town, a page for it on your website and a strong profile help, but you can't fully beat distance."],
      ["Do maintenance-plan customers help my ranking?", "They can, if you ask them for reviews. They're your most frequent visits and usually your happiest customers, so asking after every tune-up gives you a steady flow of recent reviews year round."],
      ["What does the free Google Maps audit include?", "An instant heatmap scan you run yourself for up to 3 searches, then a full report with your top 5 competitors' ratings and review counts, whether AI assistants recommend you and a homepage check, walked through on a 15-minute call. It's free, no credit card, and you keep the report."],
    ],
  },

  // ---------------------------------------------------------------- PLUMBERS
  {
    slug: "how-to-rank-higher-on-google-maps-for-plumbers",
    path: "/guides/how-to-rank-higher-on-google-maps-for-plumbers",
    title: "How to Rank Higher on Google Maps as a Plumber (2026)",
    description: "How plumbers climb the Google map for emergency, drain and water heater searches: categories, services, reviews, fake listings and a 15-minute self-audit.",
    h1: "How to rank higher on Google Maps as a plumber",
    lede: "A homeowner with water on the floor doesn't scroll. They call one of the plumbers under the map. Here's how to get your shop there for the searches that matter, from \"emergency plumber\" to \"water heater replacement\".",
    eyebrow: "Google Maps for plumbers",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to see where your plumbing company shows up on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use "Plumber" as your primary category, list every service (drains, water heaters, sewer, repipes, leaks), set a service area you really cover, and keep reviews coming every week, not in bursts. Keep your hours honest, report fake listings, and answer the phone at night if you say you're open. Then check where you rank across your area, not just from your shop.</p></div>

<h2>Why the map matters more for plumbers than most trades</h2>
<p>Plumbing calls are urgent and short. A burst pipe, a backed-up toilet, no hot water before work: the homeowner searches "emergency plumber" or "plumber near me", looks at the three plumbers under the map, and calls. Few of them scroll down to the website results. If you're not in those three, you often never hear about the job.</p>
<p>${STAT} In plumbing, where so many calls come straight from the map listing, that difference shows up as phone calls, not just clicks.</p>

<h2>How Google ranks plumbers on the map</h2>
<p>${GOOGLE} local results come mainly from three things: relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> does your profile match the search? "Tankless water heater installation" and "sewer line repair" are different searches from "plumber". A profile that lists those services, shows those jobs in photos and has reviews mentioning them matches more of them.</li>
<li><strong>Distance:</strong> how close your business location is to the person searching, or to the town in the search. It's the one factor you can't work on, and it's why a plumber with fewer reviews can outrank you a few miles away.</li>
<li><strong>Prominence:</strong> reviews (how many, how good, how recent), your website, and how often your business is mentioned and linked around the web.</li>
</ul>
<p>No one can guarantee a top 3 spot, and anyone who does is guessing. The general version of this plan is in <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>; this one is for plumbing.</p>

<h2>The levers for a plumbing company</h2>
<h3>1. Category and a full services list</h3>
<p>Your primary category should be "Plumber". Add secondary categories only for work you do often enough to want calls for it, for example "Drainage service" or "Septic system service". Don't add categories just to show up for more searches; it confuses customers and can work against you.</p>
<p>The bigger win is usually the services list. Many plumbing profiles list "plumbing" and stop, and miss the higher-ticket searches. Add each one with a plain description: drain cleaning, hydro jetting, water heater repair, water heater replacement, tankless installation, leak detection, sewer line repair, repiping, toilet repair, garbage disposal replacement, sump pumps, gas line work if you're licensed for it.</p>
<h3>2. Service area and hours</h3>
<p>Most plumbers work at the customer's home, so hide your address and list the towns or ZIP codes you serve. Keep it to where you'll actually drive a truck at 7 a.m. Distance still counts from your real location, so listing far-off towns doesn't put you on their map. See <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</p>
<p>Set hours to what's true. If you take emergency calls 24/7, say so, and then make sure a person or an AI picks up at 2 a.m. A homeowner who calls a "24 hours" listing and gets voicemail calls the next one, and may leave a review about it.</p>
<h3>3. A steady review flow</h3>
<p>Plumbing reviews tend to come in bursts, then dry up for months. A weekly rhythm looks better to homeowners and keeps your profile current. The best time to ask is right after the problem is fixed: the leak has stopped, the drain runs, the hot water is back. Text the request the same day with a direct link to your Google review page. Reply to every review, briefly and specifically.</p>
<p>Never ask only happy customers, offer money off for a review or buy them. If you're wondering how many you need, read <a href="/blog/how-many-google-reviews-to-rank">how many Google reviews you need to rank</a>, and for the full system, our <a href="/guides/plumbing-review-management">plumbing review management guide</a> and <a href="/marketing/plumbing/review-generation">review generation for plumbers</a>.</p>
<h3>4. Photos and posts</h3>
<p>Plumbing photos that work: a new water heater with clean venting and a labeled shutoff, a before and after of a cleared drain, a still from a sewer camera inspection, a tidy repipe in an open wall, your van in front of a local house (no customer address showing). Upload a few every week or two. Post weekly about real jobs and seasonal work: frozen pipe prevention before the first freeze, water heater flushes, sump pump checks before the rainy season. More ideas in <a href="/guides/google-business-profile-photos-and-posts">photos and posts that keep a profile active</a>.</p>
<h3>5. A website with a page per service</h3>
<p>Your profile links to your website. A page for drain cleaning, one for water heaters, one for sewer lines and so on, each naming the towns you serve, gives Google more to match you on. One page that says "we do all plumbing" gives it almost nothing. That's what our <a href="/services/local-seo">local SEO</a> and <a href="/services/contractor-websites">contractor websites</a> cover.</p>
<h3>6. Consistent listings and the fake-listing problem</h3>
<p>Your name and phone number should match on Google, your website, Yelp, Facebook, BBB, Apple Maps and Bing. Emergency plumbing is also one of the categories where lead sellers and fake listings show up on the map. If you see a listing with no real business behind it, use "Suggest an edit" on the listing or Google's business redressal complaint form (step by step: <a href="/guides/report-fake-listings-on-google-maps">how to report fake listings on Google Maps</a>). Don't fight back with tricks of your own, like adding "24 Hour Emergency Plumber" to your business name or using a virtual office: those are the fastest ways to get suspended. If it's already happened, see <a href="/guides/google-business-profile-suspended-plumber">Google Business Profile suspended: a plumber's guide</a>.</p>
<h3>7. Answer the call</h3>
<p>Google can't see whether you pick up. Your customers can. Ranking gets the phone to ring; answering gets the job. When your techs are under a sink and the office is on another line, <a href="/marketing/plumbing/ai-answering-service">AI answering for plumbers</a> or <a href="/marketing/plumbing/missed-call-text-back">missed-call text-back</a> catches the caller before they dial the next plumber.</p>

<h2>A 15-minute self-audit for your plumbing profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>"Plumber"</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Drains, water heaters, sewer, leaks, repipes and more, each with a description</td></tr>
<tr><td>Business name</td><td>Edit profile, Business name</td><td>Your real name only, no added keywords</td></tr>
<tr><td>Hours</td><td>Edit profile, Hours</td><td>True hours; 24/7 only if someone answers 24/7</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden, towns you really cover</td></tr>
<tr><td>Recent reviews</td><td>Your listing on Google Maps, sort by newest</td><td>New reviews most weeks, all replied to</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Real jobs from the last month, no stock images</td></tr>
<tr><td>Website</td><td>Your site's menu</td><td>A page per main service, towns named</td></tr>
<tr><td>Name and phone</td><td>Yelp, Facebook, BBB, Apple Maps</td><td>Same as Google</td></tr>
</tbody>
</table>

<h2>Get a free Google Maps audit for your plumbing company</h2>
<p>The table shows how your profile is set up. It doesn't show where you appear when a homeowner across town searches. Our <a href="/free-google-maps-audit">free Google Maps audit</a> answers that.</p>
<ul>
<li><strong>Run the instant scan yourself</strong> in a couple of minutes: pick your business, choose up to 3 searches and your area, and get a heatmap of where you rank, street by street, across your service area.</li>
<li><strong>Get the full report:</strong> your top 5 competitors, their ratings and review counts next to yours, whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you, and a homepage check.</li>
<li><strong>Talk it through</strong> on a 15-minute call, owner to owner. It's free, there's no credit card, and the report is yours to keep.</li>
</ul>
<p>Good scans for plumbers: "plumber near me", "emergency plumber" and one money search with your town, like "water heater replacement Mesa" or "drain cleaning" plus your city. <a href="/free-google-maps-audit#example-report">See an example report</a>.</p>

<h2>A 30-day plan for plumbers</h2>
<ol>
<li><strong>Day 1:</strong> run the free scan for your three searches and save it as your starting point.</li>
<li><strong>Days 1 to 3:</strong> confirm "Plumber" as primary, trim any categories you don't really serve, and fill in every service with a description.</li>
<li><strong>Days 3 to 5:</strong> fix hours, service area and your business name if it has extra keywords. Match your name and phone on the main listings.</li>
<li><strong>Week 2:</strong> send a review request to recent customers and switch on a request after every job going forward.</li>
<li><strong>Week 2 onward:</strong> upload real job photos and post once a week about a recent job or the season ahead.</li>
<li><strong>Week 3:</strong> check your website has a page for drains, water heaters, sewer and your other main services, with towns named.</li>
<li><strong>Week 4:</strong> run the same scan again, compare, and report any fake listings you found nearby.</li>
</ol>

<h2>What we do for plumbers</h2>
<p>We manage your Google Business Profile ({{PRICE:gbp}}): categories, services, photos, weekly posts and review replies, while you keep ownership. Review automation ({{PRICE:reviews}}) texts every customer a link to your Google review page after the job, and connects to Jobber, Housecall Pro and other job software. We also build the service and town pages that support the map. See the <a href="/marketing/plumbing">plumbing marketing plan</a>, <a href="/marketing/plumbing/google-business-profile">Google Business Profile management for plumbers</a> and <a href="/guides/how-to-get-more-plumbing-customers">how to get more plumbing customers</a>.</p>`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Weeks to months. Category and services fixes can show changes within a few weeks, while reviews and website pages build up over months. How fast depends on how many established plumbers are near you and how far searchers are from your location. No one can guarantee a spot."],
      ["Should I list my plumbing company as open 24 hours?", "Only if someone really answers around the clock. Hours should be true. A 24/7 listing that goes to voicemail loses the job and can earn you a bad review. If you want to take night calls without staff, AI answering or missed-call text-back can cover them."],
      ["Can I add 'emergency plumber' to my business name?", "No. Google's rules say the name must be your real business name. Adding keywords can get your profile suspended. Put emergency service in your services list, your description and your website instead."],
      ["What should I do about fake plumbing listings near me?", "Use Suggest an edit on the listing, or Google's business redressal complaint form if it keeps coming back. Keep your own profile clean, so you're not the one at risk."],
      ["What does the free Google Maps audit include?", "An instant scan you run for up to 3 searches that maps where you rank across your area, then a full report with your top 5 competitors' ratings and review counts, AI assistant recommendations and a homepage check, walked through on a 15-minute call. Free, no credit card, and you keep it."],
    ],
  },

  // ---------------------------------------------------------------- ELECTRICIANS
  {
    slug: "how-to-rank-higher-on-google-maps-for-electricians",
    path: "/guides/how-to-rank-higher-on-google-maps-for-electricians",
    title: "How to Rank Higher on Google Maps as an Electrician (2026)",
    description: "How electricians climb the Google map for panel upgrades, EV chargers and service calls: categories, services, reviews, photos and a 15-minute self-audit.",
    h1: "How to rank higher on Google Maps as an electrician",
    lede: "Homeowners can't judge electrical work, so they pick an electrician from the map by reviews and photos. Here's how to show up for the jobs you want, from a tripping breaker to a panel upgrade.",
    eyebrow: "Google Maps for electricians",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to see where your electrical company shows up on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use "Electrician" as your primary category, list every service separately (panel upgrades, EV chargers, generators, rewiring, lighting), set a service area you actually cover, and ask every customer for a review, including the small service calls. Post real photos of clean panels and installs, keep your name and phone consistent, and answer the phone. Then check where you rank across your area, not just near your shop.</p></div>

<h2>Why the map matters for electricians</h2>
<p>Electrical work is invisible when it's done right and scary when it isn't. A homeowner with a burning smell at an outlet, half the house dark or a new EV in the garage can't check your work themselves. So they search "electrician near me", look at the map, and choose by reviews, photos and who answers. The companies in the top 3 get most of those calls.</p>
<p>${STAT} For an electrician, that's the difference between steady service calls that lead to panel and rewire jobs and a phone that only rings for referrals.</p>

<h2>How Google ranks electricians on the map</h2>
<p>${GOOGLE} local results are based mainly on relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> how closely your profile matches the search. "EV charger installation", "panel upgrade" and "generator installation" are separate searches. A profile that lists each one, shows photos of them and has reviews mentioning them matches better than one that just says "electrical services".</li>
<li><strong>Distance:</strong> how close your business location is to the searcher or the town they name. You can't change it. It's why you show well around your shop and fade at the edge of your area.</li>
<li><strong>Prominence:</strong> how established you look online: review count, rating and recency, your website, and links and mentions from places like your local chamber, suppliers or manufacturer installer lists.</li>
</ul>
<p>No one can promise you a top 3 spot. The general version is our <a href="/blog/how-to-rank-higher-on-google-maps">contractor guide to Google Maps</a>; this is the version for electrical contractors.</p>

<h2>The levers for an electrical contractor</h2>
<h3>1. Category and services</h3>
<p>Your primary category should be "Electrician". Add secondary categories only where they're true and you want the work, such as "Electrical installation service" or "Lighting contractor". If you do mostly commercial work, say so in your description and services, because commercial and residential customers search differently.</p>
<p>Then build out the services list, one item per job with a short description: panel upgrades, breaker and outlet repair, EV charger installation, whole-home generator installation, rewiring, lighting and recessed lights, ceiling fans, surge protection, electrical inspections, hot tub and pool wiring. If Google offers a category closer to a big part of your work (EV chargers, for example), consider it as a secondary. Our <a href="/guides/google-business-profile-categories">guide to profile categories</a> explains how.</p>
<h3>2. Service area</h3>
<p>Most electricians go to the customer, so hide your address and list the towns or ZIP codes you serve. Keep the list to where you'll really drive for a service call, not every town you'd go to for a big job. Distance still counts from your real business location. More in <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</p>
<h3>3. Reviews from small jobs and big ones</h3>
<p>Electricians often ask only after the big jobs and skip the quick service calls. That's a mistake: service calls are frequent, so they're what keeps new reviews coming every week. Ask right after the job on small calls. On panel upgrades and generator installs, ask once the inspection has passed and the power is back on, when the customer knows the job is truly finished. Those customers often write longer reviews that mention the work, which helps the next homeowner researching the same job.</p>
<p>Reply to every review, and keep it calm and specific when a customer complains about price or a return trip. Never ask only the happy ones, never offer anything for a review. Full setup in our <a href="/blog/electrician-review-management">electrician review management guide</a> and on <a href="/marketing/electricians/review-generation">review generation for electricians</a>.</p>
<h3>4. Photos and posts</h3>
<p>Electrical photos homeowners trust: a clean, labeled panel next to the old one it replaced, an EV charger neatly mounted with tidy conduit, a generator and transfer switch, finished recessed lighting in a kitchen, your licensed crew and branded vans. Skip anything showing an open, live panel with no context, and never post photos that show the customer's address. Upload a few every week or two and post weekly: generator readiness before storm season or winter outages, EV charger installs, safety checks for older homes. More in <a href="/guides/google-business-profile-photos-and-posts">photos and posts</a>.</p>
<h3>5. A website that proves you're licensed and local</h3>
<p>Your profile links to your website, and homeowners check it before letting you into the house. Give each main service its own page (panel upgrades, EV chargers, generators, rewiring), name the towns you serve, and show your license number. That gives Google more to match and the homeowner more reason to call. It's what our <a href="/services/local-seo">local SEO</a> and <a href="/services/contractor-websites">contractor websites</a> do.</p>
<h3>6. Consistent listings, no shortcuts</h3>
<p>Your name and phone should match on Google, your website, Yelp, Facebook, BBB, Apple Maps, Bing and any manufacturer installer directory you're on. Don't add keywords to your business name, don't use a virtual office to appear in another city, and don't create a second profile for the same business. Those are common reasons electricians get suspended; if it's happened to you, read <a href="/guides/google-business-profile-suspended-electrician">Google Business Profile suspended: an electrician's guide</a>.</p>
<h3>7. Answer the call</h3>
<p>Google doesn't see whether you answer, but the homeowner with half the house dark does. When you're up a ladder or in a crawlspace, <a href="/marketing/electricians/ai-answering-service">AI answering for electricians</a> or <a href="/marketing/electricians/missed-call-text-back">missed-call text-back</a> catches the caller before they try the next listing.</p>

<h2>A 15-minute self-audit for your electrical profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>"Electrician"</td></tr>
<tr><td>Secondary categories</td><td>Edit profile, Business category</td><td>Only ones that match work you do</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Panels, EV chargers, generators, rewiring, lighting, each described</td></tr>
<tr><td>Description</td><td>Edit profile, Description</td><td>Says residential, commercial or both, and your main towns</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden, towns you really cover</td></tr>
<tr><td>Recent reviews</td><td>Your listing on Google Maps, sort by newest</td><td>New reviews every month, all replied to</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Clean panels and installs from the last month</td></tr>
<tr><td>Website</td><td>Your site's menu and footer</td><td>A page per service, towns named, license number shown</td></tr>
<tr><td>Name and phone</td><td>Yelp, Facebook, BBB, Apple Maps</td><td>Same as Google</td></tr>
</tbody>
</table>

<h2>Get a free Google Maps audit for your electrical company</h2>
<p>Your profile can tick every box above and still be invisible two towns over. Our <a href="/free-google-maps-audit">free Google Maps audit</a> shows you where you really appear.</p>
<ul>
<li><strong>An instant scan you run yourself</strong> in a couple of minutes: pick your business, add up to 3 searches and your area, and get a street-by-street heatmap of your ranking across your service area.</li>
<li><strong>The full report:</strong> your top 5 competitors with their ratings and review counts beside yours, whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you, and a check of your homepage.</li>
<li><strong>A 15-minute call, owner to owner,</strong> to go through it. Free, no credit card, and you keep the report.</li>
</ul>
<p>Good scans for electricians: "electrician near me", "panel upgrade" plus your city, and "EV charger installation" plus a town you want more of. <a href="/free-google-maps-audit#example-report">See an example report</a>.</p>

<h2>A 30-day plan for electricians</h2>
<ol>
<li><strong>Day 1:</strong> run the free scan for your three searches and keep it as your baseline.</li>
<li><strong>Days 1 to 3:</strong> confirm "Electrician" as primary, review secondary categories, and add every service with a description.</li>
<li><strong>Days 3 to 5:</strong> update your description (residential, commercial, towns), tighten the service area, and match your name and phone on the main listings.</li>
<li><strong>Week 2:</strong> send review requests to recent customers, service calls included, and switch on a request after every job.</li>
<li><strong>Week 2 onward:</strong> upload real panel, charger and lighting photos and post once a week.</li>
<li><strong>Week 3:</strong> add website pages for panel upgrades, EV chargers and generators, with your license number and towns.</li>
<li><strong>Week 4:</strong> scan again, compare, and keep the review and photo habit going.</li>
</ol>

<h2>What we do for electricians</h2>
<p>We manage your Google Business Profile ({{PRICE:gbp}}): categories, services, photos, posts and review replies. You own the profile; we manage it. Review automation ({{PRICE:reviews}}) sends every customer a link to your Google review page after the job and connects to Jobber, Housecall Pro and other software. We also build the service and town pages that support your map ranking. See the <a href="/marketing/electricians">electrician marketing plan</a> and <a href="/marketing/electricians/google-business-profile">Google Business Profile management for electricians</a>.</p>`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to months. Category and services fixes can move things within a few weeks; reviews and website pages build up over months. Speed depends on how many established electricians are near you and how far searchers are from your location. Nobody can guarantee a position."],
      ["Do small service calls really help my ranking?", "They help through reviews. Small calls happen far more often than panel upgrades, so asking after each one gives you a steady flow of recent reviews, which matters to homeowners and keeps your profile current."],
      ["Should I have separate profiles for residential and commercial work?", "No, not for the same business at the same location. Google allows one profile per business. Cover both in your services, description and website instead. A second profile for the same business is a common cause of suspension."],
      ["How do I show up for EV charger installation searches?", "Add EV charger installation as a service with a description, post photos of real installs, ask those customers for reviews, and have a page on your website for it. Reviews that mention the job help homeowners researching the same thing."],
      ["What does the free Google Maps audit include?", "An instant scan for up to 3 searches that shows where you rank across your area as a heatmap, then a full report with your top 5 competitors' ratings and review counts, AI assistant recommendations and a homepage check, on a 15-minute call. Free, no credit card, and you keep the report."],
    ],
  },

  // ---------------------------------------------------------------- ROOFERS
  {
    slug: "how-to-rank-higher-on-google-maps-for-roofers",
    path: "/guides/how-to-rank-higher-on-google-maps-for-roofers",
    title: "How to Rank Higher on Google Maps as a Roofer (2026)",
    description: "How roofing contractors climb the Google map for repair, replacement and storm searches, and stay ahead of storm chasers, with a 15-minute self-audit.",
    h1: "How to rank higher on Google Maps as a roofer",
    lede: "After a hailstorm, every homeowner on the street searches \"roofer near me\" and checks the map. Here's how a local roofing company earns a spot there and keeps it after the storm chasers leave.",
    eyebrow: "Google Maps for roofers",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to see where your roofing company shows up on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use "Roofing contractor" as your primary category, list repair, replacement, inspections and each roof type you install, set a service area you really cover, and build a deep, steady review history that names local towns. Post drone shots and before-and-afters, keep listings consistent, and answer the phone the day after a storm. Then check where you rank across your area before storm season.</p></div>

<h2>Why the map matters for roofers</h2>
<p>Roofing buyers come in two moods. After a storm or a ceiling stain, they want someone out this week: they search "roof repair near me" and call from the map. For a full replacement, they research for weeks and compare reviews, photos and how long you've been around. In both cases the map is where they start, and where honest local roofers can stand apart from the crews that arrive after every hailstorm.</p>
<p>${STAT} In roofing, where one replacement can make a month, being in the top 3 for your town the week after a storm is worth more than almost any ad.</p>

<h2>How Google ranks roofers on the map</h2>
<p>${GOOGLE} local results are mainly based on relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. "Metal roof installation", "flat roof repair" and "storm damage roof repair" are different searches. A profile that lists each service, shows that work in photos and has reviews describing it matches more of them.</li>
<li><strong>Distance:</strong> how close your business location is to the homeowner or the town they search. You can't change it, which is why out-of-town crews struggle on the map and why you will too in towns far from your base.</li>
<li><strong>Prominence:</strong> how established you are: review count, rating and recency, your website, and links and mentions from manufacturer contractor directories, local news and community groups.</li>
</ul>
<p>Nobody can promise you a top 3 spot. The general version of this plan is in <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>; here's how it applies to roofing.</p>

<h2>The levers for a roofing company</h2>
<h3>1. Category and services</h3>
<p>Your primary category should be "Roofing contractor". Add secondary categories only for work you do and want calls for, such as "Siding contractor", "Gutter service" or "Skylight contractor". If Google doesn't offer an exact match, pick the closest category Google offers or leave it as a service.</p>
<p>Then list each service with a short description: roof repair, roof replacement, roof inspections, storm and hail damage repair, insurance claim help, shingle roofs, metal roofs, flat roofs, tile roofs if you install them, gutters, emergency tarping. Roofers who list only "roofing" miss the specific searches that bring the biggest jobs. See our <a href="/guides/google-business-profile-categories">guide to profile categories</a>.</p>
<h3>2. Service area</h3>
<p>Hide your address and list the towns or counties you really work in. It's tempting to add every town in the region before storm season, but distance still counts from your real location, and a huge area doesn't put you on distant maps. Never open a fake address in a storm-hit city to appear local: that breaks Google's rules and is how storm-chaser listings get removed. More in <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</p>
<h3>3. A deep, local review history</h3>
<p>Reviews are your strongest weapon against storm chasers. A crew that showed up last month can't fake years of reviews from neighbors naming your crew, the street and the town. Roofs last decades, so you won't get repeat jobs from the same customer, which means each job's review has to count.</p>
<p>Ask after the final walkthrough, once the yard has been cleaned up and the homeowner has seen the finished roof. On insurance jobs, many homeowners are happiest once the claim is settled, so a short reminder then is fine. Ask every customer, never only the happy ones, and never offer anything for a review. Reply to every review, mentioning the job and town naturally. Presidential Roofing in Utah went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a> by asking past customers the right way. Read more in our <a href="/guides/roofing-review-management">roofing review management guide</a> and <a href="/marketing/roofing/review-generation">review generation for roofers</a>.</p>
<h3>4. Photos and posts</h3>
<p>Roofing has the best photos of any trade, and most roofers barely use them. Upload drone shots of finished roofs, before-and-after pairs, tear-off and underlayment progress, flashing details, the crew on site, and your dumpster or trailer with your name on it. Upload a few every week in season. Post weekly: a finished job in a named town, storm inspection availability after bad weather, pre-winter checks in the fall. Keep customer addresses out of frame. More in <a href="/guides/google-business-profile-photos-and-posts">photos and posts</a>.</p>
<h3>5. A website that shows local proof</h3>
<p>Your profile links to your website, and replacement shoppers will read it. Give each main service its own page (repair, replacement, metal, flat, storm damage), name the towns you serve, and show local project photos and your license and insurance details. That gives Google more to match and the homeowner more reason to trust you over the out-of-state crew. It's the work behind our <a href="/services/local-seo">local SEO</a> and <a href="/services/contractor-websites">contractor websites</a>, and the page-by-page version is in our <a href="/guides/roofing-seo">roofing SEO guide</a>.</p>
<h3>6. Consistent listings</h3>
<p>Your name and phone should be the same on Google, your website, Yelp, Facebook, BBB, Apple Maps, Bing and any shingle manufacturer contractor directory you're listed in. Don't add "Best Roofer" or city names to your business name on Google. If you spot listings with no real local business behind them after a storm, use "Suggest an edit" or Google's business redressal complaint form. Our <a href="/guides/report-fake-listings-on-google-maps">guide to reporting fake listings</a> shows what proof to send.</p>
<h3>7. Answer the phone after the storm</h3>
<p>The day after hail, your phone gets more calls than your office can take, and Google can't see how many you miss. Every unanswered call is a homeowner who calls the next roofer, sometimes the storm chaser. <a href="/marketing/roofing/ai-answering-service">AI answering for roofers</a> or <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> books the inspection or holds the caller until you call back.</p>

<h2>A 15-minute self-audit for your roofing profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>"Roofing contractor"</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Repair, replacement, inspections, storm damage and each roof type, described</td></tr>
<tr><td>Business name</td><td>Edit profile, Business name</td><td>Your real name, no city or keywords added</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden, towns you really work in</td></tr>
<tr><td>Recent reviews</td><td>Your listing on Google Maps, sort by newest</td><td>New reviews every month, many naming the job and town, all replied to</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Recent drone and before-and-after shots, no stock images</td></tr>
<tr><td>Website</td><td>Your site's menu</td><td>A page per service, towns named, local project photos</td></tr>
<tr><td>Name and phone</td><td>Yelp, Facebook, BBB, Apple Maps, manufacturer directory</td><td>Same as Google</td></tr>
</tbody>
</table>

<h2>Get a free Google Maps audit for your roofing company</h2>
<p>A tidy profile doesn't tell you whether homeowners in the next town can see you. Our <a href="/free-google-maps-audit">free Google Maps audit</a> does.</p>
<ul>
<li><strong>Run the instant scan yourself</strong> in a couple of minutes: pick your business, enter up to 3 searches and your area, and see where you rank street by street across your service area as a heatmap.</li>
<li><strong>Get the full report:</strong> your top 5 competitors with ratings and review counts next to yours, whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you, and a homepage check.</li>
<li><strong>Go through it on a 15-minute call,</strong> owner to owner. It's free, no credit card, and you keep the report.</li>
</ul>
<p>Good scans for roofers: "roofer near me", "roof repair" plus your main town, and "roof replacement" or "roofing contractor" plus a town you want more jobs in. Run it before storm season so you know where you're weak. <a href="/free-google-maps-audit#example-report">See an example report</a>.</p>

<h2>A 30-day plan for roofers</h2>
<ol>
<li><strong>Day 1:</strong> run the free scan for your three searches and keep it as your starting point.</li>
<li><strong>Days 1 to 3:</strong> confirm "Roofing contractor" as primary, add true secondary categories, and list every service and roof type.</li>
<li><strong>Days 3 to 5:</strong> clean up your business name, tighten the service area, and match your name and phone on the main listings and manufacturer directories.</li>
<li><strong>Week 2:</strong> send review requests to customers from the last year or two, then set up a request after every finished job.</li>
<li><strong>Week 2 onward:</strong> upload drone and before-and-after photos and post weekly about finished jobs in named towns.</li>
<li><strong>Week 3:</strong> add website pages for repair, replacement, storm damage and each roof type, with local project photos.</li>
<li><strong>Week 4:</strong> scan the same searches again, compare, and plan how you'll answer every call the week after the next storm.</li>
</ol>

<h2>What we do for roofing companies</h2>
<p>We manage your Google Business Profile ({{PRICE:gbp}}): categories, services, photos, posts and review replies. You own it, we manage it. Review automation ({{PRICE:reviews}}) sends every customer a link to your Google review page after the job, connected to Jobber, Housecall Pro or your other software. We also build the service and town pages that support your map ranking. See the <a href="/marketing/roofing">roofing marketing plan</a>, <a href="/marketing/roofing/google-business-profile">Google Business Profile management for roofers</a> and <a href="/guides/how-to-get-more-roofing-customers">how to get more roofing customers</a>.</p>`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Weeks to months. Category and services fixes can show changes in a few weeks; reviews and website pages build up over months. It depends on how many established roofers are near you and how far searchers are from your location. Start well before storm season, and be wary of anyone who guarantees a position."],
      ["How do I compete with storm chasers on Google Maps?", "With what they can't fake: years of reviews from local homeowners that name the job and town, real local project photos, a real local business location and a phone that gets answered. Report listings with no real business behind them through Suggest an edit or Google's business redressal complaint form."],
      ["Can I add storm-hit cities to my service area to show up there?", "You can list towns you really serve, but distance still counts from your real business location, so a bigger service area won't put you on distant maps. Opening a fake address in another city breaks Google's rules and can get you suspended."],
      ["When should a roofer ask for a review?", "After the final walkthrough and cleanup, when the homeowner has seen the finished roof. On insurance jobs, a short reminder once the claim is settled is fine. Ask every customer, not just the ones you expect to be happy."],
      ["What does the free Google Maps audit include?", "An instant heatmap scan for up to 3 searches across your service area, then a full report with your top 5 competitors' ratings and review counts, whether AI assistants recommend you and a homepage check, walked through on a 15-minute call. Free, no credit card, and you keep the report."],
    ],
  },
];

export const meta = {
  "how-to-rank-higher-on-google-maps-for-hvac": { topics: ["maps", "trades"], trade: "hvac" },
  "how-to-rank-higher-on-google-maps-for-plumbers": { topics: ["maps", "trades"], trade: "plumbing" },
  "how-to-rank-higher-on-google-maps-for-electricians": { topics: ["maps", "trades"], trade: "electricians" },
  "how-to-rank-higher-on-google-maps-for-roofers": { topics: ["maps", "trades"], trade: "roofing" },
};
