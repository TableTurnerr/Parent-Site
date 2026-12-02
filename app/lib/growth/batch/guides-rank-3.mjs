// "How to rank higher on Google Maps for <trade>" guides, batch 3 (2026-12-01): tree service, remodelers,
// pressure washing, holiday lighting. Each sells the free Google Maps audit (/free-google-maps-audit).
// Only owner-confirmed facts (OWNER-FACTS.md). The single allowed statistic is the SOCi 2022 study, worded exactly.
// TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";

const STAT = `In a <a href="https://www.soci.ai/insights/top-ranking-and-conversion-factors-for-local-search-fb/" rel="noopener">2022 SOCi study of over 300,000 Google listings</a>, businesses in the top 3 on the map earned 126% more search traffic and 93% more calls, website clicks and direction requests than those further down.`;

const FACTORS = `<a href="https://support.google.com/business/answer/7091" rel="noopener">Google says local results are based on three things</a>`;

const AUDIT = (t) => `
<h2>Get a free Google Maps audit for your ${t.who} business</h2>
<p>${t.intro}</p>
<p>The audit starts with an instant scan you run yourself in a couple of minutes. Pick your business, enter up to 3 searches and your area, and you see where you rank street by street across your service area, as a heatmap. Then we put together the full report:</p>
<ul>
<li>Your top 5 competitors on the map, with their ratings and review counts next to yours.</li>
<li>Whether ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity recommend you when someone asks them for a ${t.ask}.</li>
<li>A check of your homepage: does it say what you do, where, and make it easy to call?</li>
</ul>
<p>We walk you through it on a 15-minute call, owner to owner. It's free, no credit card, and you keep the report whether or not you ever work with us. <a href="/free-google-maps-audit">Run your free Google Maps audit</a>, or <a href="/free-google-maps-audit#example-report">see an example report</a> first.</p>
<p>Good searches to scan for ${t.plural}:</p>
<ul>
${t.searches.map((s) => `<li>"${s}"</li>`).join("\n")}
</ul>
<p>${t.tip}</p>`;

export const guides = [
  // ---------------------------------------------------------------- TREE SERVICE
  {
    slug: "how-to-rank-higher-on-google-maps-for-tree-service",
    title: "How to Rank Higher on Google Maps for Tree Service (2026)",
    description: "A plain plan to get your tree service into the Google Maps top 3: the right category, reviews that name the job, storm-ready posts and a free map audit.",
    h1: "How to rank higher on Google Maps for a tree service",
    lede: "When a limb comes down on a roof, the homeowner grabs a phone and calls one of the first three tree companies on the map. Here is how to be one of them, before the next storm, not after.",
    eyebrow: "Google Maps for tree service",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "See where your tree service ranks, street by street",
    content: `
<div class="callout"><p><strong>Short version:</strong> Use "Tree service" as your primary category and list every job type as a service. Get a steady stream of Google reviews that mention the tree, the job and the town. Post real photos of removals and cleanups every week. Have storm and emergency wording on your profile and website before storm season. Answer every call, because in a storm week the caller tries the next listing within a minute. Nobody can promise a spot, and distance is out of your control, so <a href="/free-google-maps-audit">start with a free audit</a> to see where you actually stand.</p></div>

<h2>Why the map matters so much for tree work</h2>
<p>Tree service calls come in two kinds. The urgent ones: a tree across the driveway, a split trunk leaning on the garage, a big limb hanging over the kids' swing set. And the planned ones: trimming before winter, a dead pine that has worried the homeowner for a year, a stump that needs grinding before a patio goes in. Both start the same way, on a phone, with "tree removal near me" or "emergency tree removal". The map pack shows up above the regular results, and most people call from it.</p>
<p>${STAT}</p>
<p>That gap gets wider after a storm. Demand spikes overnight, and every company with a chipper gets calls. The ones in the top 3 that morning book weeks of work. The rest hear about it from the neighbors. Out-of-town crews also show up after big storms, and a well-reviewed local profile is your best answer to them: homeowners trust a name their neighbors have reviewed. This guide is the tree service version of our general guide on <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>.</p>

<h2>How Google decides which tree companies show up</h2>
<p>${FACTORS}: relevance, distance and prominence. Here is what each means for you.</p>
<ul>
<li><strong>Relevance:</strong> does your profile clearly match what the person typed? Someone searching "stump grinding" should find stump grinding in your services, your photos, your reviews and on your website. If you only say "tree service", you are a weaker match for the specific searches.</li>
<li><strong>Distance:</strong> how far the searcher is from your business location. You can't change this, and you shouldn't try with a fake address or a virtual office: that is a fast way to get a profile suspended. If you run from a yard outside town, read <a href="/guides/rank-google-maps-without-storefront">how to rank without a storefront</a>.</li>
<li><strong>Prominence:</strong> how well known and trusted you are. Review count, rating and how recent your reviews are, how often your business is mentioned and linked to around the web, and how strong your website is.</li>
</ul>

<h2>The levers that move a tree service up the map</h2>
<h3>1. The right category and a full list of services</h3>
<p>Your primary category should be "Tree service". It is the single biggest relevance signal you have. Add secondary categories only for work you really do. If you have a certified arborist on staff, type "arborist" into the category box and see what Google offers. Don't add categories for work you turn down. Our guide to <a href="/guides/google-business-profile-categories">Google Business Profile categories</a> explains how to pick.</p>
<p>Then list each job as a service: tree removal, tree trimming and pruning, stump grinding, emergency tree removal, storm cleanup, lot or land clearing, cabling and bracing, and plant health care if you offer it.</p>
<h3>2. A service area that matches where you want work</h3>
<p>List the towns and areas you actually want to drive to, where your bucket truck and crane can work and the jobs pay. The service area tells customers where you go. It does not stretch how far Google will show you very much. Ranking in a town 25 minutes away comes mostly from reviews and website pages about jobs in that town. More detail in our guide to the <a href="/guides/google-business-profile-service-area">Google Business Profile service area</a>.</p>
<h3>3. Reviews that describe the job and the town</h3>
<p>Reviews are the lever you can pull every day. What helps most is a steady flow of new ones, not a burst once a year. Ask the same day, right after cleanup, while the yard is raked and the customer is relieved the big oak is down without touching the house. Prompt them to say what you did and where, for example "removing the dead oak over our garage in Maplewood". Never write the review for them and never offer anything in return.</p>
<p>Reply to every review, good and bad. A calm, specific reply to a complaint about a rut in the lawn does more for the next caller than another five-star. Our <a href="/guides/tree-service-review-management">tree service review management guide</a> covers replies, and <a href="/marketing/tree-service/review-generation">review generation for tree companies</a> shows how we automate the asking. If you are wondering how many you need, read <a href="/blog/how-many-google-reviews-to-rank">how many Google reviews it takes to rank</a>.</p>
<h3>4. Photos and posts that show real tree work</h3>
<p>Tree work is dramatic, and that is a gift. Post new photos every week: a crane pick over a house, a climber roped in with full safety gear, a stump ground below grade, a yard raked clean with the chip truck pulling away. Use your own photos, never stock. Before storm season, add a post that says you handle emergency and storm removals and which towns you cover. Our guide to <a href="/guides/google-business-profile-photos-and-posts">photos and posts</a> has a simple schedule.</p>
<h3>5. A website with a page per service and town</h3>
<p>Your profile links to your website, and Google reads it. A single page that says "we do it all" is a weak match. Give tree removal, trimming, stump grinding and emergency storm work their own pages, and add town pages that show real jobs you did there. Put your insurance and any certifications where people can see them, because uninsured crews undercut on price and homeowners know it. See <a href="/guides/tree-service-seo">tree service SEO</a>, our <a href="/services/local-seo">local SEO</a> work and <a href="/services/contractor-websites">websites for contractors</a>.</p>
<h3>6. The same name and phone number everywhere</h3>
<p>Check that your business name and phone number match on Google, your website, Facebook, Yelp, Nextdoor and any directory you are listed on. Old numbers from a previous truck wrap or a partner who left are common in tree service. Don't add keywords to your business name on Google, like "Best Tree Removal Springfield". It breaks Google's rules and can get the profile suspended.</p>
<h3>7. Answer the phone, especially in a storm</h3>
<p>Google can't see whether you pick up. The customer can. A climber 60 feet up a tree can't answer, and after a windstorm the phone rings faster than one person can talk. The caller who reaches voicemail calls the next company on the map. An <a href="/marketing/tree-service/ai-answering-service">AI answering service for tree companies</a> takes several calls at once, or <a href="/marketing/tree-service/missed-call-text-back">missed-call text-back</a> texts the caller back within seconds so you keep the job.</p>
<p>One honest note: no one can guarantee a position on Google Maps, and anyone who promises "top 3 in 30 days" is guessing.</p>

<h2>A 15-minute self-audit for your tree service profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile, Business category</td><td>"Tree service"</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Removal, trimming, stump grinding, emergency and storm work each listed</td></tr>
<tr><td>Service area</td><td>Edit profile, Location and areas</td><td>The towns you want work in, not the whole state</td></tr>
<tr><td>Recent reviews</td><td>Reviews, sorted by newest</td><td>New reviews every month that mention the job and the town</td></tr>
<tr><td>Review replies</td><td>Reviews</td><td>Every review answered, including the unhappy ones</td></tr>
<tr><td>Photos</td><td>Photos, sorted by newest</td><td>Real job photos from the last month, no stock images</td></tr>
<tr><td>Emergency wording</td><td>Profile description and website</td><td>Storm and emergency removal stated clearly, if you offer it</td></tr>
<tr><td>Name and phone</td><td>Google, website footer, Facebook, Yelp</td><td>Identical everywhere, no old numbers</td></tr>
<tr><td>Website pages</td><td>Your site menu</td><td>A separate page for removal, trimming, stump grinding and emergency work</td></tr>
</tbody>
</table>
${AUDIT({
  who: "tree service",
  plural: "tree service companies",
  ask: "tree service near them",
  intro: "The self-audit tells you what is on your profile. It doesn't tell you where you actually show up when a homeowner three towns over searches for tree removal. That is what the free audit is for.",
  searches: ["tree removal near me", "emergency tree removal [your town]", "stump grinding [your town]"],
  tip: "Tip: scan the town where you want more work, not just the one where your yard is. Seeing where you drop off the map is the quickest way to know which town pages and reviews to go after first.",
})}

<h2>Your 30-day plan</h2>
<ol>
<li><strong>Day 1:</strong> Set "Tree service" as your primary category, list every service, tighten the service area and add insurance and emergency wording to your description.</li>
<li><strong>Days 2 to 3:</strong> Check your name and phone number on your website, Facebook, Yelp and directories. Fix old numbers.</li>
<li><strong>Week 1:</strong> Reply to every review you haven't answered. Then send a review request to customers from the last season who were happy with the job.</li>
<li><strong>Every job from now on:</strong> Ask for the review the same day, after cleanup, the same way every time, and leave the words to the customer.</li>
<li><strong>Every week:</strong> Post at least five real photos and one update to your profile.</li>
<li><strong>Weeks 2 to 3:</strong> Build or improve your emergency and storm page and your stump grinding page, then one town page for your best area.</li>
<li><strong>Week 3:</strong> Decide how calls get answered when the crew is up a tree or a storm hits.</li>
<li><strong>Day 30:</strong> Run the audit scan again and compare the heatmap with the first one.</li>
</ol>

<h2>What we do for tree service companies</h2>
<p>TableTurnerr manages your Google Business Profile for you: categories, services, weekly photo posts and storm-season updates, and you stay the owner ({{PRICE:gbp}}). Review automation asks every customer for a Google review after the job ({{PRICE:reviews}}). We also build the service and town pages that help you rank past your own neighborhood. See <a href="/marketing/tree-service">marketing for tree service companies</a> and our <a href="/marketing/tree-service/google-business-profile">Google Business Profile management for tree companies</a>.</p>
`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to a few months. Fixing your category and services can help within weeks. Reviews, photos and website pages build over months. It depends on how strong the other tree companies near you are and how far the searcher is from your location."],
      ["Is the free Google Maps audit really free?", "Yes. You run the heatmap scan yourself in a couple of minutes, then we walk you through the full report on a 15-minute call. No credit card, and you keep the report."],
      ["Should we make a Google profile for each town we serve?", "No. Google allows one profile per real business location. Extra profiles at fake addresses get suspended. Use your service area and build a website page for each town instead."],
      ["How can we show up for emergency tree removal after a storm?", "Have it ready before the storm: emergency tree removal listed as a service, a storm page on your website, and a post on your profile saying which towns you cover. Then make sure calls get answered, because that week the phone rings faster than one person can pick up."],
      ["Does putting \"tree removal\" in our business name help?", "Only if it is your real, registered business name. Adding keywords to your name on Google breaks its rules, and competitors can report it, which can get the profile suspended."],
    ],
  },

  // ---------------------------------------------------------------- REMODELERS
  {
    slug: "how-to-rank-higher-on-google-maps-for-remodelers",
    title: "How to Rank Higher on Google Maps as a Remodeler (2026)",
    description: "How kitchen, bath and home remodelers move up Google Maps: the right category, detailed reviews from every handover, project photos, and a free map audit.",
    h1: "How to rank higher on Google Maps as a remodeler",
    lede: "A homeowner planning a kitchen remodel reads every review on the first few remodelers they find on the map. You finish a few dozen projects a year, so each one has to work twice: once for the client, once for your Google profile.",
    eyebrow: "Google Maps for remodelers",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "See where your remodeling company ranks nearby",
    content: `
<div class="callout"><p><strong>Short version:</strong> Pick the category that matches most of your revenue ("Remodeler", or the narrower kitchen or bathroom category if that is your main work) and list each project type as a service. Turn every handover into a detailed Google review that names the room and the town, and ask past clients too. Post project photos from demo to finish. Give each project type a page on your website. Nobody can guarantee a position and you can't change distance, so <a href="/free-google-maps-audit">run a free audit</a> to see where you stand first.</p></div>

<h2>Why the map matters for remodelers</h2>
<p>Remodeling is not an emergency trade, so it is easy to think Google Maps matters less. It matters in a different way. A homeowner planning a bathroom or kitchen spends weeks researching, and the map is where they build the shortlist. They search "kitchen remodel near me" or "bathroom remodeler" plus their town, open the top few profiles, and read reviews and look at photos for a long time before they call anyone. If you are not in that first group, you are not on the list.</p>
<p>${STAT}</p>
<p>For a remodeler, that difference is not a few more service calls. It is a few more consultations on large projects. You also compete with more than other local remodelers: national bath and shower franchises, design showrooms, and lead-gen sites that sell the same homeowner to several contractors. A strong map listing gets you the call directly, without paying for a shared lead. Our guide to <a href="/guides/remodeling-leads-cost">what remodeling leads cost</a> compares the two. For the general version of this guide, see <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>.</p>

<h2>How Google decides which remodelers show up</h2>
<p>${FACTORS}: relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. "Basement finishing" is a different search from "kitchen remodel". If basements are not in your services, photos, reviews or website, you are a weak match for that search, however good your work is.</li>
<li><strong>Distance:</strong> how far the searcher is from your business location. If you work from home and the wealthier town you want is 20 minutes away, you start at a disadvantage there. You can't fix that with a fake address, but you can earn your way in with reviews and pages about projects in that town. If you have no showroom, read <a href="/guides/rank-google-maps-without-storefront">how to rank without a storefront</a>.</li>
<li><strong>Prominence:</strong> how well known you are. Review count, rating and recency, mentions and links around the web (local news, home shows, supplier sites that list you as an installer), and the strength of your website.</li>
</ul>

<h2>The levers that move a remodeler up the map</h2>
<h3>1. The category that matches your revenue</h3>
<p>Your primary category carries the most weight. "Remodeler" fits most full-service firms. If most of your work is kitchens, or bathrooms, look at the narrower kitchen and bathroom remodeling categories Google offers and pick the one that matches where your money comes from. "General contractor" is a common choice too, but it pulls you toward new construction and commercial searches. Add secondary categories for other work you really do. Our guide to <a href="/guides/google-business-profile-categories">picking categories</a> goes deeper.</p>
<p>Then list services by project: kitchen remodeling, bathroom remodeling, walk-in shower conversion, basement finishing, home additions, whole-home renovation, aging-in-place remodeling, cabinet refacing. If you are design-build, say so in the description.</p>
<h3>2. A service area built around your best jobs</h3>
<p>List the towns where your best projects come from and where you are willing to run a crew for months. Showroom with staffed hours? Show the address. Working from home? Hide it and use a service area. See our guide to the <a href="/guides/google-business-profile-service-area">service area setting</a>.</p>
<h3>3. Detailed reviews from every handover, and from past clients</h3>
<p>You might finish 20 to 50 big projects a year, so every one counts. Ask at the final walkthrough, when the homeowner is standing in the finished kitchen. Ask the same way you ask everyone: a short "would you share how it went on Google?" with your review link. Don't tell them what to mention or write it for them; Google's review rules don't allow steering what customers say, and never offer anything for it. Homeowners who just lived through a remodel tend to bring up the room, the schedule and how the crew treated the house on their own.</p>
<p>Your past clients are a list you already own. A remodeler with ten years of jobs has hundreds of happy homeowners who were never asked. The approach works even with a short list: Cooling Comfort, an HVAC company, got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days from a list of under 100 past customers</a>. Reply to every review, mentioning the project naturally. See <a href="/marketing/remodeling/review-generation">review generation for remodelers</a>, our <a href="/guides/how-to-get-more-google-reviews-for-remodelers">guide to getting more Google reviews as a remodeler</a>, and <a href="/blog/how-many-google-reviews-to-rank">how many reviews it takes to rank</a>.</p>
<h3>4. Photos and posts that show the whole project</h3>
<p>Finished photos alone look like a catalog. Post the story: the dated kitchen before, demo, framing and plumbing rough-in, tile going up, then the finished room from the same angle. One project per post, with the project type and town in the text. Every week or two is plenty. Get the homeowner's permission and never show a house number. Our <a href="/guides/google-business-profile-photos-and-posts">photos and posts guide</a> has more ideas.</p>
<h3>5. A website with project pages, not just a gallery</h3>
<p>A gallery of beautiful photos with no words doesn't rank. Give kitchens, baths, basements and additions their own pages, and turn your best projects into short case pages: the problem, the design, the timeline, the photos and the homeowner's review. An honest budgeting page qualifies buyers before the first call. See our <a href="/services/local-seo">local SEO</a> work, <a href="/services/contractor-websites">websites for contractors</a> and <a href="/guides/remodeling-contractor-website-cost">what a remodeling website costs</a>.</p>
<h3>6. The same name and phone number everywhere</h3>
<p>Your name and phone should match on Google, your website, Houzz, Facebook, the BBB and any supplier dealer list. Remodelers often change names after a partner leaves or a rebrand, and old listings hang around. Fix them.</p>
<h3>7. Answer the phone when they are ready</h3>
<p>Homeowners make remodeling calls in the evening and on weekends, after a long talk at the kitchen table. You are on a jobsite with a saw running, or at your own dinner. Google can't see whether you answer, but the homeowner who reaches voicemail calls the next remodeler on the list. An <a href="/marketing/remodeling/ai-answering-service">AI answering service for remodelers</a> can take the project details and book the consultation, or <a href="/marketing/remodeling/missed-call-text-back">missed-call text-back</a> starts a text conversation right away.</p>
<p>No one can guarantee you a map position. What you can do is make your profile the most complete, most reviewed and most active remodeler near the homeowner.</p>

<h2>A 15-minute self-audit for your remodeling profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile, Business category</td><td>"Remodeler", or the kitchen or bathroom category if that is most of your work</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Each project type listed: kitchens, baths, basements, additions</td></tr>
<tr><td>Address or service area</td><td>Edit profile, Location and areas</td><td>Showroom address with real hours, or hidden address with your best towns</td></tr>
<tr><td>Recent reviews</td><td>Reviews, sorted by newest</td><td>A review from nearly every finished project, naming the room and town</td></tr>
<tr><td>Review replies</td><td>Reviews</td><td>Every review answered, in your own words</td></tr>
<tr><td>Photos</td><td>Photos, sorted by newest</td><td>Before, during and after shots from recent projects</td></tr>
<tr><td>Description</td><td>Edit profile, Description</td><td>What you build, where, and whether you are design-build</td></tr>
<tr><td>Name and phone</td><td>Google, website, Houzz, Facebook</td><td>Identical everywhere, no old names</td></tr>
<tr><td>Website pages</td><td>Your site menu</td><td>A page per project type, plus project case pages</td></tr>
</tbody>
</table>
${AUDIT({
  who: "remodeling",
  plural: "remodelers",
  ask: "kitchen or bathroom remodeler",
  intro: "A self-audit shows what is on your profile. It doesn't show whether a homeowner in the town you want can find you. The free audit does.",
  searches: ["kitchen remodel near me", "bathroom remodeler [your town]", "basement finishing [your town]"],
  tip: "Tip: use the project type you most want more of as one of your searches. The competitor list also shows you who the homeowner is comparing you with, and how many reviews they have.",
})}
<p>More and more homeowners also ask AI assistants for remodeler recommendations while they plan, so the AI check is worth a look.</p>

<h2>Your 30-day plan</h2>
<ol>
<li><strong>Day 1:</strong> Set the primary category that matches your revenue, list every project type as a service, and rewrite the description in plain words.</li>
<li><strong>Days 2 to 3:</strong> Check your name and phone on your website, Houzz, Facebook and supplier lists. Remove or fix old names.</li>
<li><strong>Week 1:</strong> Pull a list of past clients from the last few years and send each a personal review request. Reply to every existing review.</li>
<li><strong>Every handover from now on:</strong> Ask for the review at the final walkthrough, prompting the room, the town and the process.</li>
<li><strong>Every week or two:</strong> Post one project with before, during and after photos.</li>
<li><strong>Weeks 2 to 4:</strong> Build pages for your top two project types and turn your best recent job into a case page.</li>
<li><strong>Week 3:</strong> Set up a way to answer evening and weekend calls.</li>
<li><strong>Day 30:</strong> Run the audit scan again and compare.</li>
</ol>

<h2>What we do for remodelers</h2>
<p>TableTurnerr manages your Google Business Profile, including categories, services and regular project posts, and you stay the owner ({{PRICE:gbp}}). Review automation sends every client a request to your Google review page at handover ({{PRICE:reviews}}). We also build the project-type and town pages that help you rank beyond your own neighborhood. See <a href="/marketing/remodeling">marketing for remodelers</a> and <a href="/marketing/remodeling/google-business-profile">Google Business Profile management for remodelers</a>.</p>
`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to a few months. Category and service fixes can help within weeks. Reviews build more slowly in remodeling because you finish fewer jobs, which is why asking past clients matters. It also depends on how strong the competition is and how far the searcher is from you."],
      ["What does the free Google Maps audit include?", "A heatmap scan you run yourself in a couple of minutes, then a full report with your top 5 competitors' ratings and review counts, whether AI assistants recommend you, and a homepage check. We go through it on a 15-minute call. It's free and you keep the report."],
      ["Should I use Remodeler or General contractor as my category?", "Pick the one that matches most of your revenue. If you mostly do kitchens, baths and basements, Remodeler or a narrower kitchen or bathroom category is usually the better fit. General contractor leans toward new construction and commercial searches."],
      ["Can I rank in a better-off town 20 minutes away?", "Sometimes, but distance works against you there and no one can promise it. Your best chance is reviews from projects in that town and website pages that show the work you did there."],
      ["Is it better to pay for leads or work on the map?", "Paid leads are fast but you share the homeowner with other contractors and pay every time. A strong map listing takes longer to build but brings direct calls. Many remodelers do both while the profile grows."],
    ],
  },

  // ---------------------------------------------------------------- PRESSURE WASHING
  {
    slug: "how-to-rank-higher-on-google-maps-for-pressure-washing",
    title: "How to Rank Higher on Google Maps for Pressure Washing",
    description: "How a pressure washing business climbs Google Maps in a crowded market: right category, a service per surface, before/after photos, reviews and a free audit.",
    h1: "How to rank higher on Google Maps for a pressure washing business",
    lede: "Every spring a new batch of pressure washing trucks hits your town, and most of them set up a Google profile. Here is how to stay above them on the map with the work you already do.",
    eyebrow: "Google Maps for pressure washing",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "See where your pressure washing business ranks",
    content: `
<div class="callout"><p><strong>Short version:</strong> Use "Pressure washing service" as your primary category and list every surface you clean as its own service. Post before/after photos every week in season. Ask for a Google review the same day, while the driveway still looks new, in your own words, without telling them what to write. Give each surface a page on your website. Answer calls even when you are on a ladder. No one can guarantee a position, so <a href="/free-google-maps-audit">start with a free audit</a> to see where you show up.</p></div>

<h2>Why the map matters for pressure washing</h2>
<p>Pressure washing is easy to start, so most towns have plenty of operators and the map is crowded. To a homeowner searching "pressure washing near me" or "house washing" plus their town, every listing looks the same: a truck, a logo, a phone number. They pick from the first few, and they pick the one with the most convincing photos and reviews.</p>
<p>${STAT}</p>
<p>Pressure washing is also seasonal in most of the country. The spring rush, when everyone notices the green on the north side of the house at once, decides a big part of your year. If your profile only wakes up when the phone does, you are ranking for last year. Get it ready in late winter. For the general version of this guide, read <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>.</p>

<h2>How Google decides which pressure washers show up</h2>
<p>${FACTORS}: relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. "Soft wash roof cleaning", "driveway cleaning" and "commercial pressure washing" are different searches. The operator who lists each surface, shows photos of it and has reviews mentioning it matches better than one who just says "pressure washing".</li>
<li><strong>Distance:</strong> how far the searcher is from your business location. Most operators run from home, and that is fine. Hide the address, set a service area, and don't use a fake address or mailbox to look closer to town. See <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</li>
<li><strong>Prominence:</strong> how well known you are: review count, rating and recency, mentions around the web, and your website.</li>
</ul>
<p>In a crowded trade, prominence is where you win. Many of your competitors will never ask for reviews or post a photo.</p>

<h2>The levers that move a pressure washer up the map</h2>
<h3>1. The right category and one service per surface</h3>
<p>Your primary category should be "Pressure washing service". Add secondary categories only for separate work you really do, such as gutter cleaning or window cleaning, using the names Google offers. Our guide to <a href="/guides/google-business-profile-categories">Google Business Profile categories</a> explains how to choose.</p>
<p>Then list each surface as a service: house washing (soft wash), roof cleaning, driveway and concrete cleaning, deck and fence cleaning, paver cleaning and sealing, gutter brightening, rust and stain removal, and commercial or storefront cleaning. In each description, say which method you use. Homeowners don't know soft wash from pressure wash, and explaining it makes you look like the expert.</p>
<h3>2. A service area around your routes</h3>
<p>List the towns where you want work, ideally where your routes already run, so a day of jobs doesn't turn into a day of driving. The service area tells customers where you go; it doesn't stretch your ranking much. Read more in our <a href="/guides/google-business-profile-service-area">service area guide</a>.</p>
<h3>3. Reviews with the surface, the town and a photo</h3>
<p>Ask the same day, while the concrete still looks brand new and the customer is standing on it. Prompt them to say what you cleaned and where, for example "the house and the back patio in Oak Hill", and to add a photo if they like. Never write it for them and never offer a discount for it. Reply to every review.</p>
<p>Your repeat customers are a gift here. A Google account can leave one review per business, but a returning customer can update their review with this year's job, which keeps it recent. See <a href="/marketing/pressure-washing/review-generation">review generation for pressure washing</a>, our <a href="/guides/how-to-get-more-google-reviews-for-pressure-washing">guide to more Google reviews for pressure washing</a>, and <a href="/blog/how-many-google-reviews-to-rank">how many reviews it takes to rank</a>.</p>
<h3>4. Before/after photos every week in season</h3>
<p>Few trades are as visual. Shoot before and after from the same angle. The half-cleaned driveway with a clean stripe down the middle is a classic for a reason. Roof streaks gone, a grey deck back to wood, a stained storefront entry turned clean. Short videos of the surface cleaner going over concrete do well. Post weekly in season, and keep posting in the off-season: gutter work, holiday lighting if you offer it, or a reminder to book spring dates. Never use stock photos; they make you look like a lead-gen listing. See <a href="/guides/google-business-profile-photos-and-posts">photos and posts</a>.</p>
<h3>5. A website with a page per surface</h3>
<p>House washing, roof cleaning, driveways, decks and fences, and commercial work each deserve a page with your photos, the method you use and a starting price or range if you are comfortable with it. Add pages for your main towns. See our <a href="/services/local-seo">local SEO</a> work and <a href="/services/contractor-websites">websites for contractors</a>.</p>
<h3>6. The same name and phone everywhere, and a clean name on Google</h3>
<p>Check that your name and phone match on Google, your site, Facebook, Nextdoor and any directory. In this trade you will see competitors with names like "Best Pressure Washing Springfield" that are not their real business names. Don't copy it: keyword stuffing breaks Google's rules and can get a profile suspended. If a competitor is clearly breaking the rules, you can suggest an edit on their listing or report it to Google. It doesn't always work fast, so put most of your time into your own profile.</p>
<h3>7. Answer calls, even from the ladder</h3>
<p>With a pump running you can't hear the phone, and wet gloves don't answer it. Google can't see whether you pick up, but the homeowner calls the next listing. <a href="/marketing/pressure-washing/missed-call-text-back">Missed-call text-back</a> works well in this trade: the customer can text a photo of the driveway and get a time booked. For heavier call volume, an <a href="/marketing/pressure-washing/ai-answering-service">AI answering service</a> takes several calls at once.</p>
<p>Be wary of anyone who guarantees a map position. No one can. You can be the most complete, best reviewed and most active pressure washer near the searcher.</p>

<h2>A 15-minute self-audit for your pressure washing profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Primary category</td><td>Google Business Profile, Edit profile, Business category</td><td>"Pressure washing service"</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Each surface listed, with the method in the description</td></tr>
<tr><td>Address and service area</td><td>Edit profile, Location and areas</td><td>Home address hidden, towns on your routes listed</td></tr>
<tr><td>Recent reviews</td><td>Reviews, sorted by newest</td><td>New reviews every week in season, naming the surface and town</td></tr>
<tr><td>Review replies</td><td>Reviews</td><td>Every review answered</td></tr>
<tr><td>Photos</td><td>Photos, sorted by newest</td><td>Your own before/after shots from the last few weeks</td></tr>
<tr><td>Business name</td><td>Edit profile, Business name</td><td>Your real name, no added keywords or towns</td></tr>
<tr><td>Name and phone</td><td>Google, website, Facebook, Nextdoor</td><td>Identical everywhere</td></tr>
<tr><td>Website pages</td><td>Your site menu</td><td>A page per surface, plus your main towns</td></tr>
</tbody>
</table>
${AUDIT({
  who: "pressure washing",
  plural: "pressure washing companies",
  ask: "pressure washing company",
  intro: "In a crowded trade it helps to see the map the way a homeowner sees it. The free audit shows exactly where you appear, and who is above you, across your whole area.",
  searches: ["pressure washing near me", "house washing [your town]", "driveway cleaning [your town]"],
  tip: "Tip: if roofs or commercial work are your best money, use \"soft wash roof cleaning\" or \"commercial pressure washing\" as one of your searches. The competitor list shows how many reviews the leaders have, which gives you a target.",
})}

<h2>Your 30-day plan</h2>
<ol>
<li><strong>Day 1:</strong> Set "Pressure washing service" as your primary category, list every surface as a service and explain soft wash in your description.</li>
<li><strong>Days 2 to 3:</strong> Check your name and phone on your website, Facebook, Nextdoor and directories. Remove any keywords from your Google name.</li>
<li><strong>Week 1:</strong> Reply to every review. Ask last season's happy customers to leave or update a review.</li>
<li><strong>Every job from now on:</strong> Ask for the review the same day, the same way every time, and say a photo is welcome. Leave the words to the customer.</li>
<li><strong>Every week:</strong> Post before/after photos and one update.</li>
<li><strong>Weeks 2 to 4:</strong> Build pages for house washing and your best-paying surface, then one town page.</li>
<li><strong>Week 3:</strong> Set up text-back or answering for the calls you miss on the ladder.</li>
<li><strong>Day 30:</strong> Run the audit scan again and compare the heatmap.</li>
</ol>

<h2>What we do for pressure washing companies</h2>
<p>TableTurnerr manages your Google Business Profile, including services per surface and weekly before/after posts, and you stay the owner ({{PRICE:gbp}}). Review automation sends every customer a request to your Google review page after the job ({{PRICE:reviews}}). We also build the surface and town pages that help you rank in more of your area, and can send yearly booking reminders to past customers. See <a href="/marketing/pressure-washing">marketing for pressure washing companies</a> and <a href="/marketing/pressure-washing/google-business-profile">Google Business Profile management for pressure washers</a>.</p>
`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to a few months, depending on how crowded your area is and how far searchers are from you. Start in late winter so the work has time to show before the spring rush."],
      ["Is the free Google Maps audit really free?", "Yes. You run the heatmap scan yourself, then we walk you through the full report on a 15-minute call. No credit card, and the report is yours to keep."],
      ["Do I need a commercial address to rank?", "No. Most pressure washers run from home. Hide your address and set a service area. Using a fake address or mailbox to look closer to town can get your profile suspended."],
      ["Should I list soft washing separately from pressure washing?", "List the surfaces as services and say which method you use for each. That matches how homeowners search and shows you know which method is safe for which surface."],
      ["Competitors put keywords in their Google name. Should I?", "No. It breaks Google's rules and can get your profile suspended. You can suggest an edit on their listing or report it, but your own reviews and photos are the better use of your time."],
    ],
  },

  // ---------------------------------------------------------------- HOLIDAY LIGHTING
  {
    slug: "how-to-rank-higher-on-google-maps-for-holiday-lighting",
    title: "How to Rank Higher on Google Maps for Holiday Lighting",
    description: "Holiday light installers: why your Google profile has to be active and reviewed before the fall booking rush, and the steps and free audit to rank higher.",
    h1: "How to rank higher on Google Maps for a holiday lighting business",
    lede: "Homeowners book Christmas light installs in September and October. Google needs weeks to months to move you up the map. So the work that wins this season happens in summer, and the reviews you collect this December count for next year.",
    eyebrow: "Google Maps for holiday lighting",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "See where you rank for holiday lighting before the season",
    content: `
<div class="callout"><p><strong>Short version:</strong> Holiday lighting is a short, intense season, and map rankings move slowly. Your profile has to be set up, active and freshly reviewed before the fall booking rush, not in December. Use the closest category Google offers for holiday light installation, ask every customer for a review at install and at takedown, post night photos, and keep the profile alive in the off-season. Nobody can promise a position, so <a href="/free-google-maps-audit">run a free audit</a> to see where you stand, ideally by late summer.</p></div>

<h2>Why the map matters, and why timing matters more</h2>
<p>When a homeowner decides this is the year they stop climbing the ladder, they search "christmas light installation near me" or "professional christmas light installers" plus their town. They call a few from the map, and the ones that answer and can give a date get the job. The organized customers do this in September and October. By late November, the good installers are full.</p>
<p>${STAT}</p>
<p>Here is the catch. Google doesn't move a profile up the map overnight. Reviews, photos and website pages build over weeks and months. If you start working on your profile when the phone starts ringing, you are ranking for the people who already booked someone else. The work that wins a season happens in summer. And the reviews you collect in November and December are what put you ahead next fall.</p>
<p>If you are reading this in December, you are not too late for next year. You are right on time to collect reviews from every install while customers are looking at their lit-up houses. For the general version of this guide, see <a href="/blog/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a>.</p>

<h2>How Google decides which installers show up</h2>
<p>${FACTORS}: relevance, distance and prominence.</p>
<ul>
<li><strong>Relevance:</strong> how well your profile matches the search. If your profile says "landscaping" and holiday lighting is buried, you are a weak match for "christmas light installation". It has to be in your categories, services, photos, reviews and website.</li>
<li><strong>Distance:</strong> how far the searcher is from your business location. You can't change it, and a fake address to look closer to the wealthy neighborhood can get you suspended. Most installers run from home or a shop; see <a href="/guides/rank-google-maps-without-storefront">ranking without a storefront</a>.</li>
<li><strong>Prominence:</strong> review count, rating and recency, mentions around the web and your website. Recency is the tricky one in a seasonal trade: a profile whose newest review is ten months old looks quiet to customers.</li>
</ul>

<h2>The levers that move a holiday lighting business up the map</h2>
<h3>1. The right category, and one profile per business</h3>
<p>Type "Christmas" and "lighting" into the category box and pick the closest category Google offers for holiday light installation. If holiday lighting is your whole business, make it the primary category. Our guide to <a href="/guides/google-business-profile-categories">categories</a> explains the trade-offs.</p>
<p>Many installers are landscapers, roofers, window cleaners or <a href="/marketing/pressure-washing">pressure washers</a> the rest of the year. If it is the same business, with the same name and phone number, keep one profile: add holiday lighting as a service and a secondary category. A second profile is only right for a genuinely separate business. Duplicate profiles for the same business break Google's rules.</p>
<p>List each service: residential roofline lighting, tree and shrub wrapping, wreaths and garland, commercial holiday displays, permanent lighting if you offer it, and takedown and storage.</p>
<h3>2. A service area around the neighborhoods that book</h3>
<p>Holiday lighting sells street by street. One lit house on a cul-de-sac brings three neighbors. List the towns and areas where your customers cluster and where you can run efficient install routes. Read our <a href="/guides/google-business-profile-service-area">service area guide</a>.</p>
<h3>3. Reviews at install and takedown</h3>
<p>Your reviews come in a few busy weeks, so build the asking into the job. Ask after the first night the lights are on, when the customer has seen them lit, and again at takedown for anyone who didn't leave one. Ask everyone the same simple way and leave the words to them: don't suggest what to mention, never write it for them and never offer a discount for it. Customers who just saw their house lit up usually describe it on their own. Reply to every review.</p>
<p>Those December and January reviews are what customers and Google see next September. See <a href="/marketing/holiday-lighting/review-generation">review generation for holiday lighting</a>, our <a href="/guides/how-to-get-more-google-reviews-for-holiday-lighting">guide to more Google reviews for holiday lighting</a>, and <a href="/blog/how-many-google-reviews-to-rank">how many reviews it takes to rank</a>.</p>
<h3>4. Night photos in season, and posts all year</h3>
<p>Nothing sells lights like lights. Shoot at dusk: a wide shot of the whole house from the street, a close-up of clean, straight rooflines, wrapped trees, a lit storefront. Show your clips too, because homeowners worry about damage to shingles and gutters. Get permission and avoid showing house numbers.</p>
<p>Then keep the profile alive. A profile with no posts since January looks closed in August. Post through the off-season: a past install in July, permanent lighting jobs if you do them, "booking for this season is open" in late summer, takedown dates in January. And don't mark the business temporarily closed in the off-season; keep your hours and keep answering. See <a href="/guides/google-business-profile-photos-and-posts">photos and posts</a>.</p>
<h3>5. A website that ranks before the season</h3>
<p>A holiday lighting page with your own photos, what is included (design, lights, install, maintenance, takedown, storage), how booking works and when your calendar fills. Separate pages for commercial displays and permanent lighting if you offer them, and pages for your main towns. Build these in summer so they have time to be found. See our <a href="/services/local-seo">local SEO</a> work and <a href="/services/contractor-websites">websites for contractors</a>.</p>
<h3>6. The same name and phone everywhere</h3>
<p>Seasonal businesses often have a holiday brand on a separate phone line. Whatever you choose, keep the name and number on Google, your website, Facebook and Nextdoor identical, and don't add "Christmas Lights" to your Google name unless it is your real business name.</p>
<h3>7. Answer every call in October and November</h3>
<p>In peak season you are on a roof and the phone rings all day. Google can't see whether you pick up, but a homeowner who hits voicemail calls the next installer and books them. An <a href="/marketing/holiday-lighting/ai-answering-service">AI answering service for holiday lighting</a> takes several calls at once and can collect the address and what they want lit. <a href="/marketing/holiday-lighting/missed-call-text-back">Missed-call text-back</a> texts them back within seconds.</p>
<p>No one can guarantee you a spot on the map. You can be the most complete, most reviewed and most active installer near the homeowner when they start looking.</p>

<h2>A 15-minute self-audit for your holiday lighting profile</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Category</td><td>Google Business Profile, Edit profile, Business category</td><td>The closest holiday lighting category Google offers, primary if it is your main business</td></tr>
<tr><td>Services</td><td>Edit services</td><td>Roofline, trees, commercial, permanent lighting and takedown listed</td></tr>
<tr><td>Hours and status</td><td>Edit profile, Hours</td><td>Open with real hours, not marked temporarily closed in the off-season</td></tr>
<tr><td>Recent reviews</td><td>Reviews, sorted by newest</td><td>Reviews from last season naming the install and the town</td></tr>
<tr><td>Review replies</td><td>Reviews</td><td>Every review answered</td></tr>
<tr><td>Photos</td><td>Photos, sorted by newest</td><td>Your own night shots from last season, no stock</td></tr>
<tr><td>Latest post</td><td>Your profile, Updates</td><td>A post within the last month, even in the off-season</td></tr>
<tr><td>Name and phone</td><td>Google, website, Facebook, Nextdoor</td><td>Identical everywhere</td></tr>
<tr><td>Website page</td><td>Your site menu</td><td>A holiday lighting page with photos and booking details, live by late summer</td></tr>
</tbody>
</table>
${AUDIT({
  who: "holiday lighting",
  plural: "holiday light installers",
  ask: "Christmas light installer",
  intro: "The best time to see where you rank is late summer, while there is still time to fix things before the booking rush. The second best time is now, so you know what to work on for next season.",
  searches: ["christmas light installation near me", "holiday lighting company [your town]", "permanent holiday lighting [your town]"],
  tip: "Tip: scan the neighborhoods where your best customers live, not just your home town. The competitor list shows which installers you are up against and how many reviews they have going into the season.",
})}

<h2>Your 30-day plan (start it by August)</h2>
<ol>
<li><strong>Day 1:</strong> Set the closest holiday lighting category, list every service, check your hours and make sure the profile is not marked closed.</li>
<li><strong>Days 2 to 3:</strong> Check your name and phone on your website, Facebook and Nextdoor, especially if you use a separate holiday line.</li>
<li><strong>Week 1:</strong> Reply to every review. Upload your best night photos from last season.</li>
<li><strong>Week 1:</strong> Ask last season's customers who never left a review for one, and tell them booking is open.</li>
<li><strong>Weeks 2 to 3:</strong> Build or refresh your holiday lighting page, then add permanent lighting or commercial pages if you offer them.</li>
<li><strong>Every week:</strong> One post: a past install, an early-booking note, or a permanent lighting job.</li>
<li><strong>Week 4:</strong> Set up answering for the October and November rush.</li>
<li><strong>Day 30:</strong> Run the audit scan again and compare. During the season, ask for a review at every install and takedown.</li>
</ol>

<h2>What we do for holiday lighting businesses</h2>
<p>TableTurnerr manages your Google Business Profile all year, so it is active when the season starts, and you stay the owner ({{PRICE:gbp}}). Review automation asks every customer for a Google review at install and takedown ({{PRICE:reviews}}). We also build the holiday lighting, permanent lighting and town pages that need to be live before homeowners start searching. See <a href="/marketing/holiday-lighting">marketing for holiday lighting businesses</a> and <a href="/marketing/holiday-lighting/google-business-profile">Google Business Profile management for holiday lighting</a>.</p>
`,
    faq: [
      ["How long does it take to rank higher on Google Maps?", "Usually weeks to a few months, depending on competition and how far searchers are from you. That is why holiday lighting work should start in summer: changes made in November mostly pay off next year."],
      ["Is it too late to work on my profile in December?", "Not for next season. December is the best time to collect reviews and night photos from every install. Those are what homeowners and Google see when they start looking next fall."],
      ["Should holiday lighting have its own Google profile?", "Only if it is a genuinely separate business. If it is the same company, name and phone as your landscaping or roofing work, keep one profile and add holiday lighting as a service and secondary category."],
      ["Should I mark my profile closed in the off-season?", "No. Keep it open with real hours, keep posting, and make sure calls get answered or texted back. A profile marked closed looks out of business when homeowners start shopping."],
      ["What does the free Google Maps audit include?", "A heatmap scan you run yourself in a couple of minutes, then a full report with your top 5 competitors' ratings and review counts, whether AI assistants recommend you, and a homepage check. We go through it on a 15-minute call. It's free and you keep the report."],
    ],
  },
].map((g) => ({ ...g, path: `/guides/${g.slug}` }));

export const meta = {
  "how-to-rank-higher-on-google-maps-for-tree-service": { topics: ["maps", "trades"], trade: "tree-service" },
  "how-to-rank-higher-on-google-maps-for-remodelers": { topics: ["maps", "trades"], trade: "remodeling" },
  "how-to-rank-higher-on-google-maps-for-pressure-washing": { topics: ["maps", "trades"], trade: "pressure-washing" },
  "how-to-rank-higher-on-google-maps-for-holiday-lighting": { topics: ["maps", "trades"], trade: "holiday-lighting" },
};
