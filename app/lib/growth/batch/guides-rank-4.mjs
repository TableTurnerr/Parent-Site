// "How to rank higher on Google Maps for <trade>" guides, batch 4 (added 2026-12-01): painters, cleaning businesses,
// deck builders, concrete contractors. Each sells the free Google Maps audit (/free-google-maps-audit).
// Only one statistic is used (the 2022 SOCi study, worded as briefed). No TableTurnerr prices typed: {{PRICE:<key>}} only.
// The general pillars live at /blog/how-to-rank-higher-on-google-maps and /blog/how-many-google-reviews-to-rank; these
// pages link to them instead of repeating them.
const DATE = "2026-12-01";

const STAT = `In a <a href="https://www.soci.ai/insights/top-ranking-and-conversion-factors-for-local-search-fb/" rel="noopener">2022 SOCi study of over 300,000 Google listings</a>, businesses in the top 3 on the map earned 126% more search traffic and 93% more calls, website clicks and direction requests than those further down.`;

const GOOGLE = `<a href="https://support.google.com/business/answer/7091" rel="noopener">Google's own help page on local ranking</a>`;

const AUDIT = (t) => `
<h2>Get a free Google Maps audit for your ${t.biz} business</h2>
<p>If you'd rather see the numbers than guess, our <a href="/free-google-maps-audit">free Google Maps audit</a> shows where you stand today. It has three parts:</p>
<ul>
<li><strong>An instant scan you run yourself.</strong> Pick your business, enter up to 3 searches and your area, and in a couple of minutes you see where you rank street by street across your service area, as a heatmap.</li>
<li><strong>The full report.</strong> Your top 5 competitors with their ratings and review counts next to yours, whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you, and a check of your homepage.</li>
<li><strong>A 15-minute call, owner to owner,</strong> where we walk you through the report and what we'd fix first.</li>
</ul>
<p>It's free, there's no credit card, and you keep the report whether you work with us or not. <a href="/free-google-maps-audit#example-report">See an example report</a> first if you like.</p>
<p>${t.scan}</p>`;

const OURS = (t) => `
<h2>What we do for ${t.plural}</h2>
<p>TableTurnerr manages Google Business Profiles for ${t.plural}. You own the profile, we manage it: categories, services, photos, posts and review replies, kept up every month. Profile management costs {{PRICE:gbp}}. Review automation, which texts every customer your Google review link after the job, costs {{PRICE:reviews}}. Local SEO pages for your services and towns cost {{PRICE:seo}}. ${t.ours} See <a href="/marketing/${t.trade}">marketing for ${t.plural}</a> and <a href="/marketing/${t.trade}/google-business-profile">Google Business Profile management for ${t.plural}</a>.</p>`;

const AUDIT_FAQ = (t) => [`What's in the free Google Maps audit?`, `You run an instant scan yourself: pick your business, up to 3 searches (for example "${t.ex}") and your area, and you see where you rank street by street as a heatmap. The full report adds your top 5 competitors with their ratings and review counts, whether AI assistants like ChatGPT and Gemini recommend you, and a homepage check. We walk you through it on a 15-minute call. It's free, no credit card, and the report is yours to keep. <a href="/free-google-maps-audit">Start the audit</a>.`];

// ------------------------------------------------------------------ PAINTERS
const painters = {
  slug: "how-to-rank-higher-on-google-maps-for-painters",
  title: "How to Rank Higher on Google Maps as a Painter (2026)",
  description: "A plain plan to move your painting company up on Google Maps: the right category, reviews that mention prep and cleanup, job photos, service pages.",
  h1: "How to rank higher on Google Maps as a painting contractor",
  lede: "Homeowners pick a painter from the three names under the map. Here is how Google chooses those three, what a painting company can actually change, and a 30-day plan to move up before the exterior season.",
  eyebrow: "Google Maps for painters",
  readMinutes: 9,
  ctaTitle: "See where your painting company ranks, street by street",
  content: `
<div class="callout"><p><strong>Short version:</strong> Google ranks painters on the map by relevance (are you clearly a painter who does this job), distance (how close you are to the person searching) and prominence (reviews, photos, mentions). You can't move your shop, but you can set Painter as your primary category, list every painting service, get a steady flow of reviews that mention prep and cleanup, post job photos every week or two, and build a page for each service. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you rank today.</p></div>

<h2>Why the map matters so much for painters</h2>
<p>When a homeowner types "house painters near me", the first thing they see is a map with three painting companies under it. They tap one, look at the photos, read a few reviews and call. If you're fourth, you're often invisible, even if your work is better.</p>
<p>${STAT}</p>
<p>Painting makes this harder than most trades. The barrier to entry is low, so every town has solo painters, handymen who list painting, national franchises and lead sites chasing the same searches. And painting is local: nobody drives an hour for a bedroom repaint. The painter who holds the map for "exterior painting" in your town in April gets the estimates. Everyone else fights over shared leads.</p>

<h2>How Google decides which painters show up</h2>
<p>Google says local results depend mainly on relevance, distance and prominence (${GOOGLE}). Here is what each one means for a painting company.</p>
<table>
<thead><tr><th>Factor</th><th>What Google looks at</th><th>What it means for a painter</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile matches the search</td><td>Painter as primary category, interior, exterior, cabinets and staining listed as services, and a website that says the same</td></tr>
<tr><td>Distance</td><td>How far you are from the searcher, or from the town they typed</td><td>You rank best near your verified address. You can't change it, so win the towns closest to you first</td></tr>
<tr><td>Prominence</td><td>How well known and trusted you are</td><td>How many Google reviews you have and how recent they are, photos, replies, mentions on other sites and links to your website</td></tr>
</tbody>
</table>
<p>No one can guarantee you a spot in the top 3, and anyone who promises one is guessing. What you can do is make the two factors you control, relevance and prominence, clearly stronger than the painters around you.</p>

<h2>Pick the right category and list every painting service</h2>
<p>Your primary category carries the most weight. For a residential painting company it should be <strong>Painter</strong>. Then search Google's category list for other painting categories and add only the ones that match work you really do, for example a commercial painting category if you repaint offices and storefronts. Categories for work you don't do make you less relevant, not more. Our <a href="/guides/google-business-profile-categories">guide to Google Business Profile categories</a> explains how primary and secondary categories work.</p>
<p>Then fill in the Services section. Most painters stop at "Interior painting, Exterior painting". Add each job you want calls for, with a short, plain description:</p>
<ul>
<li>Interior painting: walls, ceilings, trim and doors</li>
<li>Exterior house painting, including siding and trim</li>
<li>Cabinet painting and refinishing</li>
<li>Deck and fence staining</li>
<li>Drywall repair and patching before paint</li>
<li>Commercial and rental property repaints</li>
</ul>

<h2>Set your service area honestly</h2>
<p>Most painters work from home or a small shop that customers never visit. If customers don't come to your address, hide it and set a service area instead. Google lets you list up to 20 areas: use the towns and ZIP codes you actually drive to. A service area doesn't make you rank everywhere in it. You still rank strongest near your address, and the farther towns come from reviews and pages that mention them. See <a href="/guides/google-business-profile-service-area">how service areas work</a> and <a href="/guides/rank-google-maps-without-storefront">how to rank without a storefront</a>.</p>

<h2>Get steady reviews that mention prep, cleanup and the town</h2>
<p>For painters, reviews do two jobs. They help you rank, and they answer the homeowner's real worry: "Will this crew be careful in my house, and will they show up when they said?" A review that says the crew covered every floor, the lines are crisp and the exterior was done in four days sells far better than "Great job!"</p>
<h3>When to ask</h3>
<p>Ask at the final walkthrough, when the tape is pulled, the furniture is back and the homeowner is standing in a freshly painted room. Text the link that day. Waiting until the invoice clears loses most of them. Exterior customers are often happiest the evening the job wraps, when they see the house from the street for the first time.</p>
<h3>What steady means</h3>
<p>A few new reviews every week through the season beats one big push a year. Reply to every review in a sentence or two that names the job ("Thanks, glad the cabinets came out the way you pictured"). Our <a href="/tools/review-response-templates">review response templates</a> help, and <a href="/blog/how-many-google-reviews-to-rank">how many Google reviews you need to rank</a> covers the numbers question.</p>
<p>Never offer a discount for a review, and never screen out unhappy customers before asking. Both break Google's rules. We set this up with <a href="/marketing/painting/review-generation">review automation for painting companies</a>, and <a href="/guides/painting-company-reputation-management">painting company reputation management</a> covers what to do about a bad review.</p>

<h2>Post photos and updates that show how you work</h2>
<p>Painting is visual, and homeowners scroll the photos before they read anything. Upload new photos every week or two in season. What to shoot:</p>
<ul>
<li>Before and after of exteriors, taken from the same spot on the street</li>
<li>Floors covered, furniture wrapped, outlets taped: proof you protect the home</li>
<li>Cabinets before and after, with a close-up of the finish</li>
<li>Your crew and truck, in uniform if you have one</li>
<li>The color and brand in the caption, plus the town ("Kitchen cabinets in a soft white, Lakeville")</li>
</ul>
<p>Use Google posts for the season: a late-winter post about booking exterior work, a fall post about interiors and cabinets. Our guide to <a href="/guides/google-business-profile-photos-and-posts">profile photos and posts</a> has more ideas.</p>

<h2>Build a website page for each service and the towns you serve</h2>
<p>Google reads your website to understand what you do. One "Services" page that lists everything is weak. A page for interior painting, one for exterior, one for cabinets and one for staining, each with your photos, your prep process and the towns you work in, gives Google and homeowners a clear match. Link your Google profile to your main service page. See <a href="/services/local-seo">local SEO</a>, <a href="/services/contractor-websites">contractor websites</a> and the longer <a href="/guides/painting-contractor-seo">painting contractor SEO guide</a>.</p>

<h2>Keep your name and phone number the same everywhere</h2>
<p>Old listings on Yelp, Houzz, Angi, Nextdoor, the BBB and Facebook often carry a previous phone number or a slightly different name. Make them match your Google profile exactly.</p>

<h2>Answer the phone: Google can't see it, but it decides who gets the job</h2>
<p>Painters miss calls all day on ladders and behind sprayers, and a homeowner who reaches voicemail calls the next painter on the map. Answering speed doesn't move your ranking, but it decides whether your ranking pays. A <a href="/marketing/painting/missed-call-text-back">missed-call text-back for painters</a> texts the caller within seconds, and the <a href="/tools/missed-call-calculator">missed call calculator</a> shows what unanswered calls cost you.</p>

<h2>Check your own profile in 15 minutes</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>Painter</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Interior, exterior, cabinets, staining and drywall repair listed, each with a short description</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden if customers don't visit, towns you really serve listed</td></tr>
<tr><td>Newest review</td><td>Your profile on Google Maps, sort by newest</td><td>Within the last two weeks in season</td></tr>
<tr><td>Review replies</td><td>Reviews tab</td><td>Every review answered, the job named</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>New job photos in the last month, including prep shots</td></tr>
<tr><td>Website link</td><td>Edit profile, Contact</td><td>Goes to a working page about painting, not a dead link</td></tr>
<tr><td>Name and phone</td><td>Yelp, Houzz, Angi, Facebook</td><td>Same name and number as Google everywhere</td></tr>
</tbody>
</table>
${AUDIT({ biz: "painting", scan: `For a painting company, scan three searches that match the jobs you want: "house painters near me", "exterior painting" plus your town, and "cabinet painting near me". Painters often find they rank well for interior work near home and drop off for cabinets or in the next town over. That tells you which services and towns need pages and reviews first.` })}

<h2>A 30-day plan for painters</h2>
<ol>
<li><strong>Days 1 to 2:</strong> Run the free audit and write down where you rank for your three searches.</li>
<li><strong>Days 3 to 5:</strong> Set Painter as primary category, add the services you want, fix the service area and hide your home address.</li>
<li><strong>Week 2:</strong> Text a review request to every customer from the last few months, then make asking at the final walkthrough a habit.</li>
<li><strong>Week 2:</strong> Upload 15 to 20 recent job photos, including prep and protection shots, with the town in each caption.</li>
<li><strong>Week 3:</strong> Build or fix your website pages for exterior, interior and cabinets, and point your profile at the main one.</li>
<li><strong>Week 4:</strong> Clean up Yelp, Houzz, Angi and Facebook so name and phone match, and set up a text-back for missed calls.</li>
<li><strong>Day 30:</strong> Run the same three searches again and compare. Keep the reviews and photos going every week.</li>
</ol>
${OURS({ trade: "painting", plural: "painting contractors", ours: `We also set up missed-call text-back so the calls your ranking brings in get answered, even when you're on a ladder.` })}`,
  faq: [
    [`How long does it take to rank higher on Google Maps as a painter?`, `Usually weeks to months, not days. Fixing your category and services can show up within a few weeks, while reviews and website pages build over several months. It depends on how many painters compete near you and how far the searcher is from your address. No one can promise a position.`],
    [`What Google Business Profile category should a painter use?`, `Painter as the primary category for most residential painting companies. Add other painting categories from Google's list only if you really do that work, such as commercial repaints. See our <a href="/guides/google-business-profile-categories">categories guide</a>.`],
    [`Can I rank in towns I don't live in?`, `You'll always rank strongest near your address. You can improve in nearby towns with reviews from customers there, photos captioned with the town, and a website that mentions the towns you serve. Fake addresses break Google's rules and can get the profile suspended.`],
    [`Do photos really help painters rank?`, `Google doesn't publish exactly how much photos count, but they matter to homeowners, who scroll them before calling. Fresh photos also show the profile is active. Shots of floors covered and furniture wrapped answer the biggest worry about hiring a painter.`],
    AUDIT_FAQ({ ex: "house painters near me" }),
  ],
};

// ------------------------------------------------------------------ CLEANING BUSINESSES
const cleaning = {
  slug: "how-to-rank-higher-on-google-maps-for-cleaning-businesses",
  title: "How to Rank a Cleaning Business Higher on Google Maps",
  description: "How a house cleaning or maid service ranks higher on Google Maps: the right category, an honest service area, reviews from regulars, and a 30-day plan.",
  h1: "How to rank your cleaning business higher on Google Maps",
  lede: "People hiring a cleaner are letting a stranger into their home, so they pick from the map listings they trust. Here is how Google chooses which cleaning companies show up, and what you can change this month.",
  eyebrow: "Google Maps for cleaning businesses",
  readMinutes: 9,
  ctaTitle: "See where your cleaning business ranks in every neighborhood",
  content: `
<div class="callout"><p><strong>Short version:</strong> Google ranks cleaning companies on the map by relevance, distance and prominence. Set House cleaning service as your primary category, list each type of clean you offer, hide your home address and set a real service area, and get a steady flow of reviews from recurring clients that mention the cleaner and the town. Most cleaning businesses run from home, so the map is won on reviews and trust, not location. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you stand.</p></div>

<h2>Why the map matters for cleaning businesses</h2>
<p>"House cleaning near me" and "maid service near me" are map searches. The homeowner sees three cleaning companies, checks the stars, reads the newest reviews and looks at photos of the team. Hiring a cleaner means handing over a key or a door code, so they lean hard on what other people in their neighborhood say.</p>
<p>${STAT}</p>
<p>For cleaning, one good map ranking pays back for a long time. A homeowner who finds you for a one-time deep clean and moves to a biweekly schedule can be a client for years. You're competing with national franchises, booking apps and other local cleaners, and many of them have thin profiles. A local company with real reviews and real team photos can hold its own.</p>

<h2>How Google ranks cleaning companies</h2>
<p>Google says local results depend mainly on relevance, distance and prominence (${GOOGLE}). For a cleaning business:</p>
<table>
<thead><tr><th>Factor</th><th>What Google looks at</th><th>What it means for a cleaning business</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile matches the search</td><td>House cleaning service as primary category, each clean type listed (recurring, deep, move-out, rental turnover), a website that matches</td></tr>
<tr><td>Distance</td><td>How far you are from the searcher, or the town they typed</td><td>You rank best near your verified address, usually your home. The neighborhoods closest to you are your easiest wins</td></tr>
<tr><td>Prominence</td><td>How well known and trusted you are</td><td>Steady Google reviews, replies, photos and mentions on other sites. For cleaners this is where most of the ranking work happens</td></tr>
</tbody>
</table>
<p>Nobody can guarantee a top 3 spot. Distance is out of your hands. Relevance and prominence are not.</p>

<h2>Pick the right category and list every type of clean</h2>
<p>For a residential cleaning company, the primary category should be <strong>House cleaning service</strong>. If you also clean offices, Google has categories such as Commercial cleaning service and Janitorial service; add them only if that work is a real part of your business. Don't add carpet or window cleaning categories unless you actually sell those as services. Our <a href="/guides/google-business-profile-categories">categories guide</a> explains how primary and secondary categories work.</p>
<p>Then list each clean as its own service with a one-line description of what's included:</p>
<ul>
<li>Recurring cleaning: weekly, biweekly or monthly</li>
<li>Deep cleaning</li>
<li>Move-out and move-in cleaning</li>
<li>Airbnb and vacation rental turnovers</li>
<li>Post-construction cleaning</li>
<li>Office cleaning, if you do it</li>
</ul>
<p>Homeowners search for these separately, and "move out cleaning" in particular is a search many cleaning companies never list.</p>

<h2>Get the address and service area right</h2>
<p>Most cleaning businesses are run from home. If clients don't come to your address, hide it and set a service area of the towns and ZIP codes you clean in (Google allows up to 20). Don't use a mailbox store or a virtual office as your address to look closer to a busy area: Google treats that as a violation and can suspend the profile. If that has already happened, see <a href="/guides/google-business-profile-suspended-service-area">suspended service-area profiles</a>.</p>
<p>A service area doesn't make you rank across all of it. You'll be strongest near home. Reviews from clients in other towns and pages for those towns help you reach further. More on this in <a href="/guides/rank-google-maps-without-storefront">ranking on Google Maps without a storefront</a>.</p>

<h2>Get reviews from your regulars, steadily</h2>
<p>Reviews are the biggest lever a cleaning company has, because they answer the trust question directly. A review that names the cleaner and says she has come every other week for a year without missing a spot tells the next homeowner exactly what they want to know: same person, reliable, careful.</p>
<h3>When to ask</h3>
<ul>
<li><strong>Recurring clients:</strong> after the second or third clean, once the routine is set and they've seen the difference. The first clean is often the hardest and the client is still deciding.</li>
<li><strong>Deep cleans:</strong> the same day, while the kitchen and bathrooms still shine.</li>
<li><strong>Move-out cleans:</strong> after the landlord walkthrough, when the tenant knows the clean passed.</li>
</ul>
<h3>Keep it steady and reply to everyone</h3>
<p>A few new reviews every week beats a burst once a year. Reply to each one briefly and thank the cleaner by name if the client named them. Never mention anything about the client's home in a reply; many cleaning clients care a lot about privacy. Don't offer a free clean for a review, and don't filter out unhappy clients before asking. Both break Google's rules. Our guide on <a href="/guides/how-to-get-more-google-reviews-for-cleaning-businesses">getting more Google reviews for cleaning businesses</a> has the scripts, <a href="/blog/how-many-google-reviews-to-rank">how many reviews you need to rank</a> covers the numbers, and <a href="/marketing/cleaning-services/review-generation">review automation for cleaning companies</a> sends the requests for you.</p>

<h2>Photos and posts that build trust</h2>
<p>Cleaning photos are less about the house and more about the people. Upload new ones every couple of weeks:</p>
<ul>
<li>Your team in uniform, with names if they're comfortable</li>
<li>Your car or van, and your supplies laid out</li>
<li>Before and after of ovens, tubs, grout and baseboards, with the client's permission</li>
<li>Nothing personal in frame: no family photos, mail or house numbers</li>
</ul>
<p>Use Google posts around the cleaning calendar: spring cleaning, summer move season, and deep cleans before Thanksgiving and the holidays. Our <a href="/guides/google-business-profile-photos-and-posts">photos and posts guide</a> has more ideas.</p>

<h2>A website page for each clean, with a checklist</h2>
<p>Google reads your site to confirm what you do and where. A page for recurring cleaning, one for deep cleaning, one for move-out and one for rental turnovers, each with a clear checklist of what's included and the towns you serve, matches searches far better than one "Services" page. The checklist also cuts down the back-and-forth on the phone. See <a href="/services/local-seo">local SEO</a>, <a href="/services/contractor-websites">websites</a> and <a href="/guides/cleaning-business-website-cost">what a cleaning business website costs</a>.</p>

<h2>Keep your details the same everywhere</h2>
<p>Cleaning companies often change names, phone numbers or owners over the years, and old listings stick around on Yelp, Nextdoor, Facebook, Thumbtack, Angi and the BBB. Make every one show the same name and phone number as your Google profile.</p>

<h2>Answer fast: Google can't see it, but clients can</h2>
<p>Cleaning inquiries come in all day while you and your team are on jobs with gloves on, and many come in the evening. A homeowner who gets voicemail tries the next listing. Answering speed doesn't change your ranking, but it decides whether the ranking turns into a client. Many cleaning clients prefer to text anyway: a <a href="/marketing/cleaning-services/missed-call-text-back">missed-call text-back for cleaning companies</a> texts them back within seconds and can start the quote by text.</p>

<h2>Check your own profile in 15 minutes</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>House cleaning service</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Recurring, deep, move-out and rental turnover listed with what's included</td></tr>
<tr><td>Address</td><td>Edit profile, Location</td><td>Home address hidden, real towns listed as the service area</td></tr>
<tr><td>Newest review</td><td>Your profile on Google Maps, sort by newest</td><td>Within the last week or two</td></tr>
<tr><td>Review replies</td><td>Reviews tab</td><td>Every review answered, no client details shared</td></tr>
<tr><td>Team photos</td><td>Photos tab</td><td>Real photos of your cleaners, added in the last month</td></tr>
<tr><td>Website link</td><td>Edit profile, Contact</td><td>Goes to a working page with your cleaning checklist</td></tr>
<tr><td>Name and phone</td><td>Yelp, Nextdoor, Facebook, Thumbtack</td><td>Same name and number as Google</td></tr>
</tbody>
</table>
${AUDIT({ biz: "cleaning", scan: `For a cleaning company, scan "house cleaning near me", "maid service" plus your town, and "move out cleaning" plus your town. Watch the heatmap for the neighborhoods where your best recurring clients live. If you're strong at home and invisible two towns over, that's where reviews and a town page should go first.` })}

<h2>A 30-day plan for cleaning businesses</h2>
<ol>
<li><strong>Days 1 to 2:</strong> Run the free audit and note your rank for your three searches.</li>
<li><strong>Days 3 to 5:</strong> Set House cleaning service as primary, list every clean type, hide your home address and fix the service area.</li>
<li><strong>Week 2:</strong> Ask every recurring client for a review by text, a few each day so the reviews come in steadily.</li>
<li><strong>Week 2:</strong> Upload team photos and before-and-after shots, with permission and nothing personal in frame.</li>
<li><strong>Week 3:</strong> Build or fix a website page for each clean with a checklist, and link your profile to it.</li>
<li><strong>Week 4:</strong> Match your name and phone on Yelp, Nextdoor, Facebook and Thumbtack, and set up a text-back for missed calls.</li>
<li><strong>Day 30:</strong> Rerun the same searches and compare. Keep asking every new recurring client after their second or third clean.</li>
</ol>
${OURS({ trade: "cleaning-services", plural: "cleaning companies", ours: `For cleaning companies we time review requests around recurring cleans, so regulars are asked once the routine is set.` })}`,
  faq: [
    [`How long does it take to rank higher on Google Maps for a cleaning business?`, `Usually weeks to months. Category and service fixes can show within a few weeks; reviews and pages build over months. It depends on how many cleaning companies are near you and how far the searcher is from your address. No one can guarantee a position.`],
    [`Can I rank on Google Maps if I run my cleaning business from home?`, `Yes. Hide your home address, set a service area of the towns you clean in, and build reviews from clients across those towns. You'll rank strongest near home. Never use a mailbox store or virtual office address: Google can suspend the profile for it.`],
    [`What category should a house cleaning company use on Google?`, `House cleaning service as the primary category. Add Commercial cleaning service or Janitorial service only if you really do office or commercial work.`],
    [`Should reviews mention my cleaners by name?`, `Only if the client chooses to. Google's rules don't allow businesses to ask for reviews that identify a staff member or contain specific content, so don't ask clients to name a cleaner or mention particular details. Thank them by their cleaner's name in your request instead. Many clients mention the person on their own, and those reviews show the next homeowner they'll get someone consistent.`],
    AUDIT_FAQ({ ex: "house cleaning near me" }),
  ],
};

// ------------------------------------------------------------------ DECK BUILDERS
const decks = {
  slug: "how-to-rank-higher-on-google-maps-for-deck-builders",
  title: "How to Rank Higher on Google Maps as a Deck Builder",
  description: "How deck builders move up on Google Maps before spring: the Deck builder category, project photos, reviews that name the material and town, and a 30-day plan.",
  h1: "How to rank higher on Google Maps as a deck builder",
  lede: "Homeowners plan decks in winter and book a builder before spring. The builders on top of the map when they start looking get the design consults. Here is how Google picks them and what you can change now.",
  eyebrow: "Google Maps for deck builders",
  readMinutes: 9,
  ctaTitle: "See where your deck company ranks before the season starts",
  content: `
<div class="callout"><p><strong>Short version:</strong> Google ranks deck builders by relevance, distance and prominence. Use Deck builder as your primary category, list new decks, composite, replacement and repair as separate services, post project photos including framing, and get reviews that mention the material and the town. Do the work in late fall and winter, so you're near the top when homeowners start planning. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you rank.</p></div>

<h2>Why the map matters for deck builders</h2>
<p>A new deck is a big purchase homeowners think about for months. When they search "deck builders near me" or "composite deck installation", the map shows three builders first, with photos right there. For a deck builder, your Google profile is your portfolio, and the homeowner is judging your work before they ever call.</p>
<p>${STAT}</p>
<p>Deck builders also have a timing problem. The season is short, and the planning happens in winter. If your profile is thin in February, the homeowners planning a May build are calling someone else. You're competing with general contractors, handymen and fence companies who list decks too, plus lead sites. A builder with a real Deck builder profile, fresh project photos and reviews that talk about decks has a clear edge on relevance.</p>

<h2>How Google ranks deck builders</h2>
<p>Google says local results depend mainly on relevance, distance and prominence (${GOOGLE}). For deck builders:</p>
<table>
<thead><tr><th>Factor</th><th>What Google looks at</th><th>What it means for a deck builder</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile matches the search</td><td>Deck builder as primary category, each deck service listed, materials named, a website with deck project pages</td></tr>
<tr><td>Distance</td><td>How far you are from the searcher, or the town they typed</td><td>You rank best near your verified address. Deck buyers will look a bit further for the right builder, but distance still counts</td></tr>
<tr><td>Prominence</td><td>How well known and trusted you are</td><td>Reviews and how recent they are, project photos, mentions on Houzz and manufacturer installer lists, links to your site</td></tr>
</tbody>
</table>
<p>No one can guarantee a spot in the top 3. You can make your profile the clearest match for decks in your area.</p>

<h2>Pick the right category and list every deck service</h2>
<p>Your primary category should be <strong>Deck builder</strong>. If you also build fences, add Fence contractor as a secondary category. If you do a lot of general carpentry or additions, look for the closest category Google offers for that work, but only add what you really do. See our <a href="/guides/google-business-profile-categories">categories guide</a>.</p>
<p>Then list services separately, because homeowners search for them separately:</p>
<ul>
<li>New deck construction</li>
<li>Composite deck installation (name the brands you install)</li>
<li>Wood and pressure-treated decks</li>
<li>Deck replacement and resurfacing</li>
<li>Deck repair</li>
<li>Covered decks, pergolas and railings</li>
<li>Deck staining and sealing</li>
</ul>
<p>Deck repair is worth listing even if new builds are your focus. Repair searches come in year-round, including the slow months.</p>

<h2>Set your service area</h2>
<p>Most deck builders work out of a shop or home that customers don't visit. Hide the address and list the towns you build in (Google allows up to 20). The service area tells customers where you work; it doesn't make you rank everywhere in it. Project pages and reviews from the farther towns do that. See <a href="/guides/google-business-profile-service-area">how service areas work</a> and <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</p>

<h2>Get reviews that name the deck and the town</h2>
<p>A review that mentions a composite deck with a pergola, built on schedule, with the permit handled for the homeowner, tells the next homeowner and Google exactly what you do. "Great guys" doesn't.</p>
<h3>When to ask</h3>
<p>Ask at the final walkthrough, the first time the homeowner stands on the finished deck. Text the link that day and ask them to add a photo, since a customer photo of a new deck is strong proof. If the job needed a permit, passing the final inspection is another good moment.</p>
<h3>Don't let winter go quiet</h3>
<p>Builds slow down in winter, so new reviews slow down too. That's exactly when homeowners are planning. Make sure every customer from the season was asked; some will reply weeks later from inside a warm house. Reply to every review and name the project. Never offer anything in exchange for a review and never screen out unhappy customers before asking: both break Google's rules. See <a href="/guides/how-to-get-more-google-reviews-for-deck-builders">getting more Google reviews for deck builders</a>, <a href="/blog/how-many-google-reviews-to-rank">how many reviews you need</a> and <a href="/marketing/deck-builders/review-generation">review automation for deck builders</a>.</p>

<h2>Photos that show the work under the boards</h2>
<p>Every deck builder posts the finished deck. Fewer show what the homeowner will never see, and that's what sets a careful builder apart. Upload new photos every week or two during the season:</p>
<ul>
<li>Footings and posts before framing</li>
<li>Framing with joist tape, hangers and ledger flashing visible</li>
<li>The finished deck from the yard and from the door, in good evening light</li>
<li>Close-ups of railings, stairs, lighting and hidden fasteners</li>
<li>Captions with the material and the town ("Composite deck with aluminum railing, Eden Prairie")</li>
</ul>
<p>Use Google posts for the season: "now booking spring builds" in late winter, progress shots in summer, staining and repair in fall. See our <a href="/guides/google-business-profile-photos-and-posts">photos and posts guide</a>.</p>

<h2>A website with project pages and material pages</h2>
<p>A page per finished project, titled with the material and the town, matches the searches nearby homeowners make and shows them a neighbor trusted you. Add pages for composite decks, wood decks and deck repair, plus an honest page on wood vs. composite. Link your Google profile to your main deck page. See <a href="/services/local-seo">local SEO</a>, <a href="/services/contractor-websites">contractor websites</a> and our <a href="/guides/deck-builder-seo">deck builder SEO guide</a>.</p>

<h2>Keep listings consistent, including installer finders</h2>
<p>Check Houzz, Angi, the BBB, Nextdoor, Facebook and Yelp, and make sure your name and phone match Google exactly. If you're a certified installer for a decking brand, check that the manufacturer's installer finder lists you with the same details. Those listings send homeowners who've already picked the material.</p>

<h2>Answer the call, even with a saw in your hand</h2>
<p>In spring, deck builders are on site all day and the phone rings during cuts. A homeowner ready to book a design consult who reaches voicemail calls the next builder. Google can't see how fast you answer, but it decides who gets the job. An <a href="/marketing/deck-builders/ai-answering-service">AI answering service for deck builders</a> can take the call, ask about size and material and book the consult.</p>

<h2>Check your own profile in 15 minutes</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>Deck builder</td></tr>
<tr><td>Services</td><td>Edit services</td><td>New decks, composite, replacement, repair and staining listed separately</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Address hidden if customers don't visit, real towns listed</td></tr>
<tr><td>Newest review</td><td>Your profile on Google Maps, sort by newest</td><td>From this season, mentioning a deck and a town</td></tr>
<tr><td>Review replies</td><td>Reviews tab</td><td>Every review answered</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Recent projects, including framing shots</td></tr>
<tr><td>Website link</td><td>Edit profile, Contact</td><td>Goes to a deck page with project photos</td></tr>
<tr><td>Name and phone</td><td>Houzz, Angi, installer finder, Facebook</td><td>Same as Google everywhere</td></tr>
</tbody>
</table>
${AUDIT({ biz: "deck", scan: `For a deck builder, scan "deck builders near me", "composite deck installation" plus your town, and "deck repair near me". Run it in late fall or winter so you have time to fix the gaps before homeowners start calling. Many builders find they rank for "deck repair" close to home but barely show for composite builds in the towns where the bigger jobs are.` })}

<h2>A 30-day plan for deck builders</h2>
<ol>
<li><strong>Days 1 to 2:</strong> Run the free audit and write down your rank for your three searches.</li>
<li><strong>Days 3 to 5:</strong> Set Deck builder as primary, list each deck service and the materials you install, and fix the service area.</li>
<li><strong>Week 2:</strong> Text a review request to every customer from this season and last, and ask for a photo of the deck.</li>
<li><strong>Week 2:</strong> Upload 20 or more project photos, framing shots included, with material and town in the captions.</li>
<li><strong>Week 3:</strong> Build project pages for your best three jobs and a composite deck page, and link your profile to the main deck page.</li>
<li><strong>Week 4:</strong> Fix Houzz, Angi and installer-finder listings, post a "now booking" update, and set up call answering for the spring rush.</li>
<li><strong>Day 30:</strong> Rerun the same searches and compare. Keep adding a project and asking for reviews after every build.</li>
</ol>
${OURS({ trade: "deck-builders", plural: "deck builders", ours: `For deck builders we time posts and pages for the winter planning season, so the profile is strong before spring.` })}`,
  faq: [
    [`How long does it take to rank higher on Google Maps as a deck builder?`, `Usually weeks to months. Category and service changes can show within a few weeks, while reviews and project pages build over months. Start in late fall or winter so the work is in place for spring. Competition and the searcher's distance from you matter too, and no one can guarantee a position.`],
    [`What Google category should a deck builder use?`, `Deck builder as the primary category. Add Fence contractor if you build fences too, and only other categories for work you really do.`],
    [`Should I list composite brands on my Google profile?`, `Yes, in your services and photo captions, if you install them. Homeowners search by brand, and naming it makes your profile a better match. If you're a certified installer, say so and check the manufacturer's installer finder lists you.`],
    [`Is deck repair worth listing if we mostly build new decks?`, `Usually, yes. Repair searches come in all year, including winter, keep the phone ringing in slow months, and often turn into replacement jobs.`],
    AUDIT_FAQ({ ex: "deck builders near me" }),
  ],
};

// ------------------------------------------------------------------ CONCRETE CONTRACTORS
const concrete = {
  slug: "how-to-rank-higher-on-google-maps-for-concrete-contractors",
  title: "How to Rank Higher on Google Maps for Concrete Contractors",
  description: "How concrete contractors rank higher on Google Maps for driveways, patios and repair: the right category, homeowner reviews, project photos and a 30-day plan.",
  h1: "How concrete contractors rank higher on Google Maps",
  lede: "Most concrete companies live on builder referrals and have a thin Google profile. That's why the map is often easier to win in concrete than in other trades. Here is how Google ranks you and what to fix first.",
  eyebrow: "Google Maps for concrete contractors",
  readMinutes: 9,
  ctaTitle: "See how your concrete company shows up for homeowners nearby",
  content: `
<div class="callout"><p><strong>Short version:</strong> Google ranks concrete contractors by relevance, distance and prominence. Use Concrete contractor as your primary category, list driveways, patios, stamped work, steps and repair as separate services, ask every homeowner customer for a Google review, and post project photos that show the base prep, not just the finished slab. Many concrete competitors have few reviews, so steady work here moves you up. Start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you rank.</p></div>

<h2>Why the map matters for concrete contractors</h2>
<p>When a homeowner needs a new driveway or a patio, they search "concrete contractors near me" or "concrete driveway replacement" and look at the three companies on the map. Concrete is permanent and visible from the street, so they want to see your work and read that it held up.</p>
<p>${STAT}</p>
<p>Concrete has an unusual opening. Many concrete companies get most of their work from builders and general contractors, and builders rarely leave Google reviews. So plenty of solid outfits have a profile with a handful of old reviews and no photos. The map also mixes in asphalt paving companies, landscapers who do pavers, and foundation repair firms. A concrete company that fixes its profile and asks every homeowner for a review can stand out quickly, and homeowner jobs usually pay better than builder work.</p>

<h2>How Google ranks concrete contractors</h2>
<p>Google says local results depend mainly on relevance, distance and prominence (${GOOGLE}). For a concrete company:</p>
<table>
<thead><tr><th>Factor</th><th>What Google looks at</th><th>What it means for a concrete contractor</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile matches the search</td><td>Concrete contractor as primary category, each job type listed (driveways, patios, stamped, steps, repair), a website that matches</td></tr>
<tr><td>Distance</td><td>How far you are from the searcher, or the town they typed</td><td>You rank best near your yard or office. Win the towns closest to it first</td></tr>
<tr><td>Prominence</td><td>How well known and trusted you are</td><td>Homeowner reviews and how recent they are, project photos, mentions on other sites, links to your website</td></tr>
</tbody>
</table>
<p>No one can guarantee a top 3 spot, and distance isn't something you can change. Relevance and prominence are where you can pull ahead.</p>

<h2>Pick the right category and list every job type</h2>
<p>Your primary category should be <strong>Concrete contractor</strong>. If you also do block, brick or stone work, Masonry contractor may fit as a secondary category. For pavers or retaining walls, look for the closest category Google offers and add it only if that's real work you sell. Don't pick a paving category if you don't do asphalt. See our <a href="/guides/google-business-profile-categories">categories guide</a>.</p>
<p>Then list each service on its own, because homeowners search for them one by one:</p>
<ul>
<li>Concrete driveways, new and replacement</li>
<li>Concrete patios</li>
<li>Stamped and decorative concrete</li>
<li>Sidewalks, steps and walkways</li>
<li>Garage, shop and shed slabs</li>
<li>Concrete repair and leveling</li>
<li>Retaining walls and pavers, if you do them</li>
</ul>
<p>Stamped patios and driveway replacements are the big homeowner tickets, so make sure those two are listed and described.</p>

<h2>Set your service area around where you actually pour</h2>
<p>Customers rarely visit a concrete company's yard. If they don't, hide the address and list the towns you pour in (Google allows up to 20). Keep it to the area your crews and your ready-mix supplier really cover. The service area tells homeowners where you work; it won't make you rank everywhere in it. Reviews and project pages from those towns do that. See <a href="/guides/google-business-profile-service-area">how service areas work</a> and <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</p>

<h2>Ask every homeowner for a review</h2>
<p>This is the biggest gap in most concrete profiles and the fastest one to close. A review that mentions a new driveway, the old base dug out, the pour on schedule and the street left clean answers the homeowner's two worries: will it crack, and will they leave a mess.</p>
<h3>When to ask</h3>
<p>Not on pour day. The homeowner is happiest when the forms are off, the surface is clean and they've used it: the first time they park on the new driveway or have people over on the new patio. Text the review link then. For stamped work, ask after it's sealed and the color shows.</p>
<h3>Don't forget the builders</h3>
<p>Builders and GCs you work with regularly can leave a Google review too. Ask the ones who are happy with you. Reply to every review and name the job. Never offer a discount for a review and never ask only the happy customers: both break Google's rules. Our guide to <a href="/guides/concrete-contractor-reputation-management">concrete contractor reputation management</a> covers bad reviews, <a href="/blog/how-many-google-reviews-to-rank">how many reviews you need</a> covers the numbers, and <a href="/marketing/concrete-contractors/review-generation">review automation for concrete contractors</a> sends the requests for you.</p>

<h2>Photos that prove the prep</h2>
<p>A flat photo of grey concrete doesn't sell. What sells is showing the steps a cheaper bid skips. Upload new photos every week or two through the pouring season:</p>
<ul>
<li>Old driveway torn out and the base graded and compacted</li>
<li>Forms set, rebar or mesh in place</li>
<li>Your crew on pour day, finishing</li>
<li>Close-ups of stamped patterns, color and broom finish</li>
<li>The finished driveway from the street, with the town in the caption</li>
</ul>
<p>Use posts around your season: driveway and patio bookings in spring, "last pours before the freeze" in fall if you work in a cold climate, and planning for next year in winter. See our <a href="/guides/google-business-profile-photos-and-posts">photos and posts guide</a>.</p>

<h2>A website page for each job type and town</h2>
<p>Google reads your site to confirm what you do. A page each for driveways, patios, stamped concrete and repair, with your photos, a plain explanation of your base prep and curing, and the towns you work in, matches homeowner searches far better than a one-page site. Link your Google profile to the driveway or patio page. See <a href="/services/local-seo">local SEO</a> and <a href="/services/contractor-websites">contractor websites</a>.</p>

<h2>Clean up old listings</h2>
<p>Concrete companies that have been around a while often have listings under an old name or the owner's cell number on Yelp, Angi, HomeAdvisor, the BBB, Nextdoor and Facebook. Make every one match your Google profile's name and phone exactly.</p>

<h2>Answer the phone on pour day</h2>
<p>When the truck is there, nobody's touching a phone. Concrete won't wait, and neither will the homeowner calling about a driveway: they call the next company on the map. Google can't see how fast you answer, but it decides who gets the estimate. An <a href="/marketing/concrete-contractors/ai-answering-service">AI answering service for concrete contractors</a> or a <a href="/marketing/concrete-contractors/missed-call-text-back">missed-call text-back</a> catches those calls.</p>

<h2>Check your own profile in 15 minutes</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile</td><td>Concrete contractor</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Driveways, patios, stamped, steps and repair listed separately</td></tr>
<tr><td>Service area</td><td>Edit profile, Location</td><td>Yard address hidden if customers don't visit, real towns listed</td></tr>
<tr><td>Newest review</td><td>Your profile on Google Maps, sort by newest</td><td>From this season, from a homeowner</td></tr>
<tr><td>Review replies</td><td>Reviews tab</td><td>Every review answered, the job named</td></tr>
<tr><td>Photos</td><td>Photos tab</td><td>Recent jobs, including prep and forms</td></tr>
<tr><td>Website link</td><td>Edit profile, Contact</td><td>Goes to a working driveway or patio page</td></tr>
<tr><td>Name and phone</td><td>Yelp, Angi, HomeAdvisor, Facebook</td><td>Same as Google, no old names or numbers</td></tr>
</tbody>
</table>
${AUDIT({ biz: "concrete", scan: `For a concrete company, scan "concrete contractors near me", "concrete driveway" plus your town, and "stamped concrete patio near me". Look at the competitor list too: if the companies above you have few reviews, a steady month of homeowner reviews can make a visible difference.` })}

<h2>A 30-day plan for concrete contractors</h2>
<ol>
<li><strong>Days 1 to 2:</strong> Run the free audit and write down your rank for your three searches.</li>
<li><strong>Days 3 to 5:</strong> Set Concrete contractor as primary, list each job type, and fix the service area to where you really pour.</li>
<li><strong>Week 2:</strong> Text a review request to every homeowner customer from the last year, and ask two or three builders you work with.</li>
<li><strong>Week 2:</strong> Upload 15 to 20 job photos, including tear-out, base prep and forms, with the town in each caption.</li>
<li><strong>Week 3:</strong> Build or fix pages for driveways, patios and stamped concrete, and link your profile to the main one.</li>
<li><strong>Week 4:</strong> Fix old listings on Yelp, Angi and HomeAdvisor, and set up call answering for pour days.</li>
<li><strong>Day 30:</strong> Rerun the same searches and compare. Keep asking every homeowner once they've used the new slab.</li>
</ol>
${OURS({ trade: "concrete-contractors", plural: "concrete contractors", ours: `For concrete companies we time review requests for after the job is in use, not pour day.` })}`,
  faq: [
    [`How long does it take a concrete contractor to rank higher on Google Maps?`, `Usually weeks to months. Category and service fixes can show within a few weeks; reviews and pages build over months. Because many concrete profiles are thin, steady homeowner reviews can make a visible difference, but it depends on your competition and the searcher's distance from you. No one can guarantee a position.`],
    [`What Google category should a concrete contractor use?`, `Concrete contractor as the primary category. Add Masonry contractor or the closest category for pavers and retaining walls only if you really do that work. Don't add a paving category unless you do asphalt.`],
    [`Most of our work comes from builders. Is Google Maps worth it?`, `Yes, as a second channel. Homeowner driveways and patios usually pay better than builder work and keep crews busy when builder work slows. A stronger profile is how homeowners find you.`],
    [`Can builders and GCs leave us a Google review?`, `Yes. Any real customer can. Ask the builders who are happy with your work, and ask every homeowner after they've used the new driveway or patio.`],
    AUDIT_FAQ({ ex: "concrete contractors near me" }),
  ],
};

export const guides = [painters, cleaning, decks, concrete].map((g) => ({
  ...g,
  path: `/guides/${g.slug}`,
  article: { date: DATE },
}));

export const meta = {
  "how-to-rank-higher-on-google-maps-for-painters": { topics: ["maps", "trades"], trade: "painting" },
  "how-to-rank-higher-on-google-maps-for-cleaning-businesses": { topics: ["maps", "trades"], trade: "cleaning-services" },
  "how-to-rank-higher-on-google-maps-for-deck-builders": { topics: ["maps", "trades"], trade: "deck-builders" },
  "how-to-rank-higher-on-google-maps-for-concrete-contractors": { topics: ["maps", "trades"], trade: "concrete-contractors" },
};
