// Roofing niche, cluster "found" (writer A, added 2026-12-01).
// Get found: roofing SEO, AEO, websites and Google Business Profile (verification, suspensions).
// Rules for every niche file: app/lib/growth/niches/PLAYBOOK.md. Check with: node scripts/check-niche.mjs roofing
//
// Sources read 2026-12-01 (Google's own help pages unless noted): local ranking 7091 (relevance, distance, prominence;
// links and reviews feed prominence; no paying for rank), guidelines 3038177 (name rules, virtual offices, mailboxes,
// one profile per business, hide address for service-area businesses, ~2 hours driving, phone under the business's
// control, fewest categories), service areas 9157481 (up to 20, no radius), verification 7107242 (Google picks the
// method, reviews take up to 5 business days, re-verification after edits), video verification 14271705 (30+ seconds,
// live, unedited, location + proof of business + proof of management, branded van example, rejection examples),
// suspended profiles 4569145 (appeals tool steps, evidence list, one appeal per decision, additional review, don't create
// a new profile), restrictions 14114287 (fake-engagement restrictions on reviews), posts 7342169 (updates, offers,
// events; archived after 6 months; phone numbers in posts may be rejected), performance 9918094 (searches used to find
// you), Search Console performance report 7576553, Search Central AI features page (no special optimization or schema for
// AI Overviews / AI Mode) and spam policies (doorway abuse: city pages that funnel to one page). Q&A retirement:
// Search Engine Roundtable, December 2025 (Google replacing Q&A on Maps with an AI "Ask" feature). Fake-profile lawsuit:
// Search Engine Journal, June 2023. Google does not publish which categories get stricter verification checks, so the
// verification guide says so. No search volumes are quoted anywhere (none verified).
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const G_RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);
const G_GUIDELINES = (t = "Google's guidelines for representing your business") => A("https://support.google.com/business/answer/3038177", t);
const G_AREA = (t = "Google's service area page") => A("https://support.google.com/business/answer/9157481", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_LOCAL_APPEALS = (t = "additional review request") => A("https://support.google.com/business/contact/local_appeals", t);
const G_RESTRICT = (t = "Google's page on profile restrictions") => A("https://support.google.com/business/answer/14114287", t);
const G_POSTS = (t = "Google's posts help page") => A("https://support.google.com/business/answer/7342169", t);
const G_PERF = (t = "Performance section of your profile") => A("https://support.google.com/business/answer/9918094", t);
const G_SC = (t = "Google Search Console") => A("https://support.google.com/webmasters/answer/7576553", t);
const G_AI = (t = "Google's guidance on AI features") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_SPAM = (t = "Google's spam policies") => A("https://developers.google.com/search/docs/essentials/spam-policies", t);
const SER_QA = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const SEJ_LAWSUIT = (t = "Search Engine Journal's report on the case") => A("https://www.searchenginejournal.com/google-lawsuit-rank-and-rent/489666/", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const AUDIT = (t = "free Google Maps audit") => `<a href="/free-google-maps-audit">${t}</a>`;
const PRES = (t = "Presidential Roofing in Syracuse, Utah went from 27 to 43 Google reviews in 20 days") => `<a href="/results/presidential-roofing">${t}</a>`;
const COOL = (t = "Cooling Comfort") => `<a href="/results/cooling-comfort">${t}</a>`;

/** Trade + service pages served at /marketing/roofing/<service> (interface Combo). trade is always "roofing". */
export const combos = [
  // ------------------------------------------------------------------ LOCAL SEO
  {
    service: "local-seo",
    title: "Roofing SEO Services: Rank for Repair and Replacement",
    description: "Roofing SEO services for roofers: a page per roofing job and town, Google profile work, manufacturer listings and call tracking, done for you month to month.",
    h1: "Roofing SEO services for roofers who want inspections, not reports",
    lede: "A homeowner with a ceiling stain or hail-dented gutters searches, looks at the first few roofers and calls one. If your site and profile don't show up for the jobs and towns you want, that call goes to whoever does, sometimes the crew that rolled into town last week.",
    why: `<p>Roofing searches come in two kinds, and SEO for a roofer has to win both. The urgent kind ("roof leak repair", "emergency roof tarp", "hail damage roof inspection") is mostly decided on the Google map: the homeowner calls one of the three roofers shown and stops looking. The researched kind ("roof replacement [town]", "metal roof installation", "how much does a new roof cost") is decided over weeks, on websites: the homeowner reads pages, compares photos and checks reviews before anyone climbs a ladder. Most roofing websites have one "Services" page that lists everything in a sentence each. That page can't rank for "flat roof repair" and "metal roof installation" at the same time, and it doesn't answer either question well enough to win the call.</p>
<p>${G_RANK()} it ranks local results on relevance, distance and prominence, and that prominence is based partly on "how many websites link to your business and how many reviews you have" (checked December 2026). For a roofer, relevance means a page and a profile service for each job you want. Prominence means reviews from real local customers and links you can actually earn: the contractor locator on your shingle manufacturer's site if you're in its program, your supplier, your state roofing association, the chamber, a local news story about a roof you donated. Bought link packages and directory blasts aren't part of it. Google also says there's no way to pay for a better local ranking, so be wary of anyone who sells one.</p>
<p>Town pages are where roofing SEO usually goes wrong. Agencies publish fifty copies of "Roof Replacement in [City]" with the city name swapped. ${G_SPAM()} list "pages targeted at specific regions or cities that funnel users to one page" as doorway abuse. A town page earns its place when it has something only that town has: roofs you've done there, photos from those streets, reviews from those homeowners, notes on the local permit process or HOA rules. So we only build pages for towns where you have work to show.</p>
<p>Timing matters more in roofing than in most trades. New pages usually take a few months to rank, and storm season doesn't wait. The right time to build your storm damage, inspection and replacement pages is the quiet months before hail season, so they're indexed and trusted when the phones start ringing. Storm pages stay calm and honest: what to look for from the ground, what an inspection includes, how you work with adjusters. Never a promise that insurance will pay, and check your state's rules on contractors and claims before you write about them.</p>
<p>If you'd rather do it yourself, our <a href="/guides/roofing-seo">roofing SEO guide</a> walks through every step and the <a href="/guides/roofing-seo-keywords">roofing keyword guide</a> shows which pages to build first. If you'd rather hand it off, this is what we do: local SEO is {{PRICE:seo}}. For a sense of what agencies charge in general, see <a href="/guides/contractor-seo-cost">contractor SEO costs</a>.</p>`,
    tactics: [
      ["A keyword map for your towns", "We group the searches homeowners in your area really make (repair, replacement, each roof type, storm and insurance, commercial) and assign one page to each group, starting with the jobs you make the most on."],
      ["A page for every roofing job", "Repair, replacement, inspections, storm damage, metal, flat and low-slope, gutters: what the job involves, how long it takes, what changes the price, your photos of that work and reviews that mention it."],
      ["Town pages backed by real jobs", "Pages only for towns where you have roofs to show, with local photos, reviews and permit or HOA notes. No city-swap copies."],
      ["Listings that agree with each other", "Your name, phone and towns made identical on Google, Bing, Apple Maps, Facebook, BBB and any manufacturer contractor locator you qualify for."],
      ["Tracking calls, not just rankings", "A monthly report in plain English: which pages and searches brought calls and inspection requests, and what we're building next."],
    ],
    faq: [
      ["How long does SEO take for a roofing company?", "Fixes to your Google profile and existing pages can show results in weeks. New service and town pages usually take a few months to rank, longer in big metros with many roofers. That's why we start before storm season."],
      ["Can you guarantee we'll be on the first page?", "No. Nobody outside Google controls rankings, and Google says you can't pay for a better local ranking. We commit to the work, show you exactly what we built and report the calls it brings."],
      ["Can you work on our current website?", "Usually, if we can get edit access. If your site is locked inside a platform we can't edit, we'll go through the options on a call, including building pages on a site you own."],
      ["How much do roofing SEO services cost with you?", "Local SEO is {{PRICE:seo}}. Month to month, no long contract."],
      ["How is this different from Google Business Profile management?", "Profile management keeps your map listing complete and active. SEO builds the website pages that rank in the regular results and give the profile something to point to. Most roofers need both, and the profile usually comes first."],
    ],
  },

  // ------------------------------------------------------------------ AEO
  {
    service: "ai-search-optimization",
    title: "AI Search Optimization for Roofing Companies (AEO)",
    description: "AEO for roofers: answer-first pages, matching facts across your listings and steady Google reviews, so ChatGPT and Google's AI answers can find and name you.",
    h1: "AI search optimization for roofing companies",
    lede: "More homeowners now ask ChatGPT or Google's AI Mode \"who's a good roofer in my town?\" and get a short list with reasons, instead of ten blue links. If your company isn't on that list, you don't get the chance to compete.",
    why: `<p>An AI answer works differently from a page of results. The homeowner asks a question ("best roofer for a metal roof near Boise", "is this hail damage worth a claim", "how do I know a roofer isn't a storm chaser") and the assistant reads a handful of sources, names a few companies and explains why it picked them. There's no page two. Roofing questions suit this style of search because they're big, worrying decisions where people want someone to explain things before they pick up the phone.</p>
<p>${G_AI("Google says")} there are no extra requirements and no special schema needed to appear in AI Overviews or AI Mode: the page has to be indexed and eligible to show with a snippet, and Google points site owners back to normal SEO basics, including keeping their Business Profile current (checked December 2026). ChatGPT, Gemini, Perplexity and Copilot each use their own mix of sources and none publishes the full list. What they have in common is that they read the same public facts about your company, so the foundation is the same work that gets you found on Google.</p>
<p>For a roofer, the facts assistants repeat are specific: which towns you serve, which roof types you install, how long you've been in business, your license and insurance, the warranties you offer, certifications you actually hold, whether you offer financing, and whether you help with insurance claims. When your website says one thing, your Google profile another and an old Yelp listing a third (a disconnected phone number, towns you stopped serving), you look less certain than a competitor whose facts line up everywhere. After a storm, short-lived listings from out-of-town crews add to the noise, and consistent, long-standing facts are how an assistant can tell you apart.</p>
<p>The other half is answer-first content. Assistants quote pages that answer a question plainly in the first two sentences: what a roof replacement involves in your area, a realistic price range and what moves it, how long a tear-off takes, what you check on a hail inspection. Reviews matter too, especially ones that describe the job ("replaced our roof after the June hail, handled the adjuster, cleaned every nail"), because they give the assistant something concrete to repeat.</p>
<p>We won't promise you a mention: nobody controls what an AI assistant says, and answers change from one question to the next. What we do is check where you're named today, fix the facts and pages that hold you back, and re-check every month. The full how-to is in our <a href="/guides/aeo-for-roofers">AEO guide for roofers</a>, and the general version is <a href="/blog/how-to-get-recommended-by-chatgpt">how to get recommended by ChatGPT</a>.</p>`,
    tactics: [
      ["An AI visibility check", "We ask ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity who they recommend for roofing in your towns and show you who gets named instead of you."],
      ["Answer-first roofing pages", "Replacement, repair, storm damage and roof-type pages that answer the homeowner's question in the first two sentences, with honest price ranges and what changes them."],
      ["The same facts everywhere", "Name, phone, towns, roof types, years in business and warranties made identical on your site, Google, Bing Places, Apple Business Connect, Facebook, Yelp and manufacturer locators."],
      ["Reviews that describe the roof", "A Google review request after every job, to every customer, so new reviews keep naming the work, the town and how you handled it."],
      ["Crawler access and markup", "Making sure search crawlers aren't blocked, key facts are in plain text rather than images, and any LocalBusiness markup matches what the page says."],
    ],
    faq: [
      ["Can you guarantee ChatGPT will recommend our roofing company?", "No, and be careful with anyone who does. Assistants change their answers from one question to the next. We do the work that makes you an easy, consistent pick and report every month on where you're named."],
      ["Is AEO different from SEO for roofers?", "It's mostly the same foundation: a complete Google profile, clear service pages, consistent listings and steady reviews. AEO adds answer-first writing and a check of what each assistant actually says about you."],
      ["Which AI assistants matter for roofing leads?", "Google's AI Overviews and AI Mode show up inside normal Google searches, so they reach the most homeowners. ChatGPT is the one most people use on its own. We check six assistants because each reads different sources."],
      ["How much does AI search optimization cost with you?", "It's {{PRICE:aeo}}. Month to month."],
      ["How do I see whether AI recommends my roofing company today?", "Ask a few assistants the way a homeowner would, signed out, for each town you serve. Or run our free Google Maps audit: the full report shows whether six assistants recommend you."],
    ],
  },

  // ------------------------------------------------------------------ SOCIAL
  {
    service: "social-media-posting",
    title: "Social Media for Roofers: Managed Posting From Real Jobs",
    description: "Social media for roofers, done for you: drone shots, before-and-afters and reviews from real jobs, posted weekly to your Google profile, Facebook and Instagram.",
    h1: "Social media for roofers, posted for you every week",
    lede: "Before a homeowner lets a roofer on the house, they look you up. A Facebook page last updated two summers ago makes them wonder if you're still in business. Your crew already takes the photos. They just never get posted.",
    why: `<p>Here's the honest version: social media rarely brings roofing jobs on its own. Reviews, your Google profile and answering the phone do more. What social media does is make you look alive and local at the moment a homeowner is checking you out. A replacement shopper who got your name from a neighbor, a family on a street you just roofed, a homeowner comparing three quotes: they all click through to your Facebook or Instagram to see real work and a real crew. A page with recent roofs from nearby streets says "established and busy". An empty page says nothing, and after a storm, nothing looks a lot like a crew that won't be around in a year.</p>
<p>Roofing has the best material of any trade, and most roofers waste it. Drone shots of a finished roof. The same angle before and after. Rotted decking found and replaced during a tear-off. Clean step flashing around a chimney. The dumpster on the driveway instead of the lawn, the magnet sweep at the end of the day, the crew in harnesses. Many crews already shoot every job in CompanyCam or keep photos in AccuLynx, JobNimbus or on their phones. The work is turning those into steady posts with the town and the job in the caption.</p>
<p>The calendar follows the roofing year. In spring, what storm season means for an older roof. After hail or high wind, what homeowners can safely check from the ground and when to call for an inspection, written calmly, with no scare tactics and no promise that insurance will pay. Summer is replacement season: finished roofs, material choices, crew photos. Fall is pre-winter checks and gutters. In cold climates, winter is ice dams and leaks. Local Facebook groups and Nextdoor have their own rules on business posts, so read them before you share, and never spam a neighborhood group after a storm.</p>
<p>Two rules keep posting from backfiring. Get the homeowner's permission before you post their house, keep house numbers and faces out of frame unless they're happy to be shown, and never post a roof as yours if a sub did it without saying so. And keep the same facts everywhere: the towns, services and phone number in your posts should match your Google profile and website, which also helps AI assistants that read those pages.</p>
<p>We do this for roofers: you text us job photos, we write, schedule and post to your Google profile, Facebook and Instagram, and tell you when someone comments or messages. Social posting is {{PRICE:social}}. For what to shoot, see our guide to <a href="/guides/google-business-profile-photos-and-posts">profile photos and posts</a>.</p>`,
    tactics: [
      ["Posts from real roofs", "Drone shots, before-and-after pairs and tear-off details from your jobs, captioned with the town and the work. Never stock photos."],
      ["Your Google profile included", "The same posts go to your Google Business Profile, where homeowners comparing roofers on the map can see recent work."],
      ["A roofing-season calendar", "Storm prep in spring, calm after-storm advice, replacements in summer, pre-winter checks in fall, ice dams where you get them."],
      ["Reviews turned into posts", "Good Google reviews shared as simple graphics, so the proof you earned gets seen twice."],
      ["Permission and privacy first", "Homeowner permission before we show a house, no house numbers or faces without a yes, and nothing posted you haven't seen if you want to approve first."],
    ],
    faq: [
      ["Does social media actually get roofing jobs?", "Rarely on its own. It makes you look established when a homeowner checks you out after a referral, a yard sign or a Google search. Reviews and fast answers bring more work, so we do those too."],
      ["Which platforms do you post to for roofers?", "Your Google Business Profile, Facebook and Instagram. Ask us if you want another one."],
      ["We don't have many photos. Can you still post?", "Yes. We start with reviews, crew and truck photos and seasonal tips, and give your crew lead a simple shot list: wide before, same angle after, one detail, the cleanup."],
      ["Do you reply to comments and messages?", "We tell you when someone comments or messages. From the Growth package up, Facebook and Instagram messages land in one inbox with your calls and texts, and you or your office reply."],
      ["How much does social media management for a roofer cost?", "Social posting is {{PRICE:social}}. Month to month."],
    ],
  },
];

// ====================================================================================== GUIDES

const roofingSeo = {
  slug: "roofing-seo",
  path: "/guides/roofing-seo",
  title: "Roofing SEO: How Roofing Companies Rank on Google (2026)",
  description: "Roofing SEO explained: the Google profile, service and town pages, reviews, links and speed that get roofers found, plus a 90-day plan you can run yourself.",
  h1: "Roofing SEO: how a roofing company gets found on Google",
  lede: "A homeowner with a stain on the ceiling or hail dents on the gutters searches, looks at the first few roofers and calls one. Roofing SEO is the work that makes your company one of those few, for the jobs and towns you actually want.",
  eyebrow: "SEO for roofers",
  readMinutes: 9,
  article: { date: DATE },
  ctaTitle: "Want to see where your roofing company ranks today?",
  content: `
<div class="callout"><p><strong>Short version:</strong> roofing SEO is two jobs. Win the Google map with a complete Business Profile ("Roofing contractor" as primary category, every service listed, a real service area, steady reviews). Win the regular results with a website that has its own page for each roofing job and for the towns where you have real work to show. Add links you can genuinely earn (manufacturer locators, suppliers, associations, local news), keep the site fast on a phone, and build it all before storm season, because new pages take months to rank.</p></div>

<h2>What roofing SEO actually covers</h2>
<p>When a homeowner searches "roof repair near me" or "roof replacement [town]", Google shows up to three places your company can appear: the map pack (driven mostly by your Google Business Profile), the regular results below it (driven mostly by your website), and more and more often an AI answer at the top that names a few businesses. Roofing SEO is the work behind all three.</p>
<p>It helps to know who's searching. Roofing buyers come in two moods. The urgent ones have a leak, missing shingles after wind, or hail damage they just noticed. They call from the map, fast, and rarely compare more than three names. The researchers are planning a replacement. They read websites for weeks, compare photos, look up materials and check how long you've been around. A roofer who only wins one group leaves half the work on the table.</p>

<h2>How Google decides which roofers to show</h2>
<p>${G_RANK()} local results are based mainly on relevance, distance and prominence, and that "there's no way to request or pay for a better local ranking" (checked December 2026). Here's what each means for a roofing company:</p>
<table>
<thead><tr><th>Factor</th><th>What it means</th><th>What you control</th></tr></thead>
<tbody>
<tr><td>Relevance</td><td>How well your profile and pages match the search</td><td>Categories, services, a page per roofing job, photos and reviews that describe the work</td></tr>
<tr><td>Distance</td><td>How far you are from the searcher or the town they typed</td><td>Very little. Your real base sets it, which is why fake local addresses get used and get suspended</td></tr>
<tr><td>Prominence</td><td>How well known you are: Google cites links to your site and your reviews</td><td>Review count and recency, links you earn, mentions in local news and directories</td></tr>
</tbody>
</table>
<p>Everything below is a way to move relevance or prominence. Distance you mostly live with, and that's fine: a strong local roofer beats a distant one in their own towns.</p>

<h2>Step 1: Get your Google Business Profile right</h2>
<p>For most local roofers, the profile brings more calls than the website, so start there. Use "Roofing contractor" as your primary category, list every service you sell with a short description (repair, replacement, inspections, storm damage, each roof type, gutters, emergency tarping), hide your address if customers don't visit you, and set a service area of towns you really cover. Use your real business name with nothing added. Our <a href="/guides/roofing-google-business-profile">Google Business Profile guide for roofers</a> walks through every setting, and <a href="/guides/how-to-rank-higher-on-google-maps-for-roofers">how to rank higher on Google Maps as a roofer</a> covers the map in depth.</p>

<h2>Step 2: Build a page for each roofing job</h2>
<p>A single "Services" page can't rank for "flat roof repair" and "metal roof installation" at once, and it doesn't answer either searcher's questions. Give each job you want more of its own page. For most residential roofers, that means:</p>
<ul>
<li>Roof replacement</li>
<li>Roof repair and leak repair</li>
<li>Roof inspections</li>
<li>Storm, hail and wind damage</li>
<li>Asphalt shingle roofing</li>
<li>Metal roofing</li>
<li>Flat and low-slope roofing, if you do it</li>
<li>Gutters, siding or skylights, if you sell them</li>
<li>Commercial roofing, if you want that work</li>
</ul>
<p>Each page should answer what a homeowner wants to know before calling: signs they need this, what the job involves step by step, how long it takes, what changes the price (pitch, layers to tear off, decking, material), a realistic range if you're comfortable giving one, warranties, financing if you offer it, photos of that exact kind of job and reviews that mention it. End every page with a phone number you can tap and a short inspection form. Which searches each page should target is in our <a href="/guides/roofing-seo-keywords">roofing SEO keywords guide</a>.</p>

<h2>Step 3: Town pages only where you have proof</h2>
<p>Town pages can work, and they're also where most roofing SEO goes wrong. ${G_SPAM()} list "multiple domain names or pages targeted at specific regions or cities that funnel users to one page" as doorway abuse. Fifty pages that say "Best Roof Replacement in [City]" with only the city swapped are exactly that, and they rarely bring a call even when they index.</p>
<p>A town page earns its place when it has something only that town has: roofs you've done there with photos, reviews from homeowners in that town, the neighborhoods and housing you see most (1970s ranches, newer tract homes with 3-tab shingles due for replacement), and practical notes like local permit steps or HOA approval. Start with your home town and the two or three towns where you've done the most work. Add more as the jobs come in.</p>

<h2>Step 4: Reviews, every job, every customer</h2>
<p>Reviews feed prominence directly and they're what replacement shoppers read hardest. Roofs last decades, so you won't get repeat customers to review you twice. Every review has to come from a job you just finished, which means asking every time: after the final walkthrough, by text, with a direct link to your Google review form. Ask every customer, retail and insurance alike, and never offer anything in exchange. ${PRES()} by asking past customers the right way. The full playbook is in <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get more Google reviews for roofers</a>.</p>

<h2>Step 5: Links and mentions a roofer can really get</h2>
<p>Google names links to your website as part of prominence. You don't need hundreds. You need a steady handful from real sources connected to your business:</p>
<ul>
<li><strong>Manufacturer contractor locators.</strong> If you hold a certification with your shingle or metal manufacturer, make sure your listing on their "find a contractor" page is complete and links to your site.</li>
<li><strong>Suppliers and distributors.</strong> Some list their contractor customers or feature projects.</li>
<li><strong>Associations.</strong> Your state roofing contractors association, NRCA if you're a member, the local home builders association and your chamber of commerce.</li>
<li><strong>Local news and community.</strong> A roof donated to a veteran or a nonprofit, a youth team you sponsor, a storm-safety tip the local station quotes.</li>
<li><strong>The usual listings.</strong> BBB, Bing Places, Apple Business Connect, Yelp, Facebook, Nextdoor. These are more about consistent facts than link value, so make sure your name and phone match everywhere.</li>
</ul>
<p>Skip link packages, private blog networks and "500 directory submissions". They cost money and can count against you.</p>

<h2>Step 6: Speed, mobile and the basics</h2>
<p>Most roofing searches happen on a phone, many of them from someone standing in a wet living room. Your site needs to load fast on a cell connection, show a tap-to-call number at the top, and never hide the form behind pop-ups. Roofers have a specific speed problem: huge drone photos uploaded straight from the camera. Resize and compress images before they go on the site. Beyond that, the basics: one clear title per page that names the job and the area ("Metal Roof Installation in Boise | Your Company"), one main heading, your name and phone in text (not only inside an image) and a free ${G_SC()} account so you can see which searches you appear for and which pages Google has indexed. More on what a roofing site needs in <a href="/guides/best-roofing-websites">roofing website design</a>.</p>

<h2>Storm season: SEO has to be ready before the hail</h2>
<p>New pages usually take months to rank. If you build your storm damage and inspection pages the week after a hailstorm, they'll be ready for next year's storm. Do the building in the quiet months. Keep a storm page that explains, calmly, what homeowners can check from the ground, what your inspection includes and how you work with adjusters. Don't promise insurance will cover a roof, don't use scare language, and check your state's rules on contractors and insurance claims before writing about them. And never open a temporary address in a storm-hit city to rank there: it breaks Google's rules and is a common reason roofing profiles get suspended (see <a href="/guides/roofing-google-business-profile-suspended">roofing profile suspensions</a>).</p>

<h2>A 90-day roofing SEO plan</h2>
<ol>
<li><strong>Week 1:</strong> run a ${AUDIT()} for three searches ("roofer near me", "roof repair [home town]", "roof replacement [town you want]") and save it as your baseline. Set up Search Console.</li>
<li><strong>Weeks 1 to 2:</strong> fix the Google profile: category, services, service area, name, photos. Start asking every customer for a review.</li>
<li><strong>Weeks 2 to 3:</strong> make your name and phone identical on Bing, Apple, Facebook, Yelp, BBB and any manufacturer locator.</li>
<li><strong>Weeks 3 to 8:</strong> write your two most profitable service pages first (usually replacement and repair), then storm damage and your main roof types.</li>
<li><strong>Weeks 8 to 12:</strong> add town pages for the two or three towns where you have the most jobs, each with local photos and reviews. Ask your supplier and association about listings.</li>
<li><strong>Day 90:</strong> re-run the audit and compare. Check Search Console for searches you show up for but rank low on: those are your next pages.</li>
</ol>

<h2>Roofing SEO mistakes we see most</h2>
<ul>
<li><strong>Keywords in the Google business name.</strong> "Smith Roofing - Roof Repair Denver" breaks Google's name rule and is a common suspension trigger.</li>
<li><strong>City-swap pages.</strong> Dozens of near-identical town pages with no local proof.</li>
<li><strong>Stock photos.</strong> Homeowners spot them, and they say nothing about your work.</li>
<li><strong>Starting after the storm.</strong> SEO is slow. Build in the off-season.</li>
<li><strong>Paying for guaranteed rankings.</strong> Nobody can guarantee a spot, and Google says you can't pay for one.</li>
<li><strong>Measuring traffic instead of calls.</strong> Track calls and inspection requests by source. Visitors who never call don't pay for anything.</li>
</ul>

<h2>How we can do it for you</h2>
<p>If you'd rather spend your time on roofs, we build and run this for roofing companies: the profile, the service and town pages, listings and a monthly report on calls. Local SEO is {{PRICE:seo}}, month to month. See <a href="/marketing/roofing/local-seo">roofing SEO services</a> for what's included, or start with the ${AUDIT()} to see where you stand. For agency pricing in general, read <a href="/guides/contractor-seo-cost">what contractor SEO costs</a>.</p>`,
  faq: [
    ["What is roofing SEO?", "Roofing SEO is the work that gets a roofing company found on Google: a complete Google Business Profile for the map, a website with a page for each roofing job and real town pages for the regular results, steady reviews, earned links and a fast mobile site."],
    ["How long does SEO take for a roofer?", "Profile fixes can help within weeks. New pages usually take a few months to rank, longer in big metros with many roofers. Start in the off-season so your pages are ready when storm season brings searches."],
    ["Do roofers need a page for every town?", "No. Build town pages only where you have real jobs, photos and reviews to show. Google treats near-identical city pages as doorway abuse, and they rarely bring calls."],
    ["What matters more for roofers, the Google profile or the website?", "For urgent jobs like leaks and storm damage, the profile usually matters more because homeowners call from the map. For replacements, homeowners read your website. You need both, and the profile is the faster fix."],
    ["Can I do roofing SEO myself?", "Yes. The profile, review requests and listings are a few hours of work, and you can write service pages from what you tell homeowners every day. What takes time is keeping it going every month."],
    ["Do manufacturer certifications help roofing SEO?", "A complete listing on your manufacturer's contractor locator gives you a relevant link and a trust signal homeowners recognize. Only claim certifications you actually hold."],
    ["How much does roofing SEO cost?", "Doing it yourself costs time. Agencies vary widely; our guide to contractor SEO cost covers typical ranges. Ours is included in our Complete package, which also covers AI search work."],
  ],
};

const roofingSeoKeywords = {
  slug: "roofing-seo-keywords",
  path: "/guides/roofing-seo-keywords",
  title: "Roofing SEO Keywords: What Roofers Should Target (2026)",
  description: "Roofing SEO keywords grouped by job: repair, replacement, materials, storm and insurance, commercial and towns, the page each needs and how to check volume.",
  h1: "Roofing SEO keywords: the searches worth a page, and where each one goes",
  lede: "Most roofing keyword lists are 300 phrases in a spreadsheet nobody opens again. What you need is shorter: the groups of searches homeowners in your towns really make, and one good page that answers each group.",
  eyebrow: "SEO for roofers",
  readMinutes: 8,
  article: { date: DATE },
  ctaTitle: "Want to know which roofing searches you show up for?",
  content: `
<div class="callout"><p><strong>Short version:</strong> group roofing keywords by what the homeowner wants, not by exact phrase. The main groups are repair and emergency, replacement, roof types and materials, storm and insurance, inspections, commercial, cost and research, and town or "near me" searches. Each group gets one page on your site and a matching service on your Google profile. Check real demand with Google Search Console, your profile's Performance searches and Keyword Planner, and don't trust any tool's volume number as exact.</p></div>

<h2>Think in groups, not single keywords</h2>
<p>"Roof repair", "roof leak repair", "fix leaking roof" and "roofer for a leak" are four phrases and one job. Google understands they mean the same thing, so writing four pages for them just splits your effort and confuses which page should rank. The useful unit is a group of searches with the same intent: the same job, the same worry, the same next step. One strong page per group beats four thin ones.</p>
<p>The other reason to think in groups: in roofing, the job decides the money. A leak repair and a full replacement might come from searches that look similar, but one is worth many times the other. Build pages for the groups you want more of first.</p>

<h2>The keyword groups for a roofing company</h2>
<table>
<thead><tr><th>Group</th><th>Example searches</th><th>What they want</th><th>Page it needs</th></tr></thead>
<tbody>
<tr><td>Repair and emergency</td><td>roof leak repair, emergency roof repair, roof tarp service, missing shingles repair</td><td>Someone out fast to stop damage</td><td>Roof repair page with emergency details and a tap-to-call number</td></tr>
<tr><td>Replacement</td><td>roof replacement, new roof, reroofing, roof replacement [town]</td><td>A trustworthy company for a big, planned job</td><td>Roof replacement page: process, timeline, what changes the price, photos, reviews</td></tr>
<tr><td>Roof types and materials</td><td>metal roof installation, architectural shingles, flat roof repair, TPO roofing, tile roof repair</td><td>A roofer who does their specific kind of roof</td><td>One page per material you install</td></tr>
<tr><td>Storm and insurance</td><td>hail damage roof inspection, wind damage roof repair, storm damage roofer, roof insurance claim help</td><td>To know if there's damage and what happens next</td><td>Storm damage page explaining the inspection and how you work with adjusters</td></tr>
<tr><td>Inspections</td><td>roof inspection, roof inspection for home sale, roof certification</td><td>An honest look before a decision or a sale</td><td>Inspection page (can share with storm if you prefer)</td></tr>
<tr><td>Commercial</td><td>commercial roofing contractor, roof coating, flat roof replacement for business</td><td>A contractor for a building, often a property manager asking</td><td>Commercial page, only if you want that work</td></tr>
<tr><td>Cost and research</td><td>how much does a new roof cost, metal roof vs shingles, how long does a roof last</td><td>Answers before they're ready to call</td><td>Guide-style pages or sections that answer plainly and link to the service page</td></tr>
<tr><td>Brand and certification</td><td>[manufacturer] certified roofer near me</td><td>A contractor in a manufacturer's program</td><td>Mention on your replacement page, only if you hold the certification</td></tr>
<tr><td>Add-on trades</td><td>gutter installation, siding replacement, skylight repair</td><td>Related exterior work</td><td>A page each, only for work you actually sell</td></tr>
</tbody>
</table>

<h2>What "near me" really means</h2>
<p>"Roofer near me" and "roofing company near me" are some of the most common roofing searches, and you can't win them by typing "near me" on your site. Google reads "near me" as "use my location", then looks for roofers close to the searcher with a profile and pages that match. Those searches are decided mostly on the map, by your Google profile, your reviews and how close you are. So the "near me" keyword plan is really: a complete profile, a real service area, reviews and a site that names your towns. Writing "best roofer near me" in your headings does nothing useful and reads badly.</p>

<h2>Town modifiers: which towns get a page</h2>
<p>Searches like "roof replacement Lehi" or "roofers in Plano" are worth targeting, but only where you have something real to say. Give a town its own page when all three are true: you've done a meaningful number of jobs there, you have photos and reviews from there, and it's a town you want more work in. Everywhere else, list the town on your service area page and your Google service area. ${G_SPAM("Google's spam policies")} treat near-identical city pages that funnel to one page as doorway abuse, and storm-season pages for cities you don't really serve fall into the same trap.</p>

<h2>How to check real search volume without guessing</h2>
<p>Keyword tools give confident numbers, and they disagree with each other, often by a lot. Small towns often show "no data" even when people there clearly search for roofers. Use volume to compare groups, not to make promises. These sources are free and tell you what real people searched:</p>
<table>
<thead><tr><th>Source</th><th>What it shows</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>${G_SC()}</td><td>The actual searches your site appeared for, with clicks and average position</td><td>Only shows searches you already appear for</td></tr>
<tr><td>${G_PERF()}</td><td>Searches people used to find your Google profile</td><td>Updated monthly and only for verified profiles</td></tr>
<tr><td>Google Keyword Planner</td><td>Estimated monthly searches and related phrases, by area</td><td>Needs a Google Ads account; accounts with little ad spend usually see ranges, not exact numbers</td></tr>
<tr><td>Google autocomplete and "People also ask"</td><td>How homeowners phrase their questions</td><td>No numbers, but great for headings and FAQs</td></tr>
<tr><td>Your own calls and forms</td><td>The words customers use when they call you</td><td>Write them down for a month; they become page copy</td></tr>
</tbody>
</table>
<p>A practical rule: if the search is for a job you want and a homeowner in your area could make it, it deserves a page or a section, whatever a tool says the volume is. One replacement pays for a lot of writing.</p>

<h2>Where each keyword goes</h2>
<ul>
<li><strong>Page title:</strong> the job and the area, then your name. "Metal Roof Installation in Boise | Your Company".</li>
<li><strong>Main heading:</strong> the same idea in plain words. "Metal roofs installed across the Treasure Valley".</li>
<li><strong>First paragraph:</strong> answer the searcher's question in two sentences: what you do, where, and how to get an inspection.</li>
<li><strong>Subheadings:</strong> the questions people ask ("How long does a metal roof last?", "What does a metal roof cost in Boise?").</li>
<li><strong>Photo descriptions:</strong> describe the photo honestly ("Standing seam metal roof on a ranch home in Meridian").</li>
<li><strong>Internal links:</strong> link from your home page and related pages using the job name, not "click here".</li>
<li><strong>Google profile:</strong> add the same job as a service with a short description, and post photos of it.</li>
</ul>
<p>Write the way homeowners talk. They search "roof leak", not "water intrusion remediation", and "new roof cost", not "reroofing investment".</p>

<h2>Keywords to skip or handle carefully</h2>
<ul>
<li><strong>"Free roof" and "insurance will pay" searches.</strong> Pages promising a free roof through insurance attract the wrong customers and can run into state rules on contractors and claims. Explain the process honestly instead, and check your state's rules.</li>
<li><strong>Towns you don't serve.</strong> Ranking in a city two hours away brings calls you'll turn down or jobs you'll regret.</li>
<li><strong>Competitor names.</strong> Pages built around another roofer's name look shady and rarely rank.</li>
<li><strong>"Cheap roofer".</strong> If you don't compete on price, don't chase the shoppers who do.</li>
</ul>

<h2>Keyword mistakes that cost roofers</h2>
<ul>
<li><strong>Putting keywords in your Google business name.</strong> "ABC Roofing Hail Damage Repair Dallas" breaks Google's name rule and is one of the most common reasons roofing profiles get suspended. See <a href="/guides/roofing-google-business-profile-suspended">roofing profile suspensions</a>.</li>
<li><strong>Stuffing.</strong> Repeating "roofer in Dallas" ten times reads like spam to people and to Google.</li>
<li><strong>A page per synonym.</strong> Four pages for four ways to say "roof repair" compete with each other.</li>
<li><strong>Chasing volume over value.</strong> A search with fewer homeowners behind it but a replacement at the end beats a popular research query.</li>
</ul>

<h2>A one-afternoon keyword plan</h2>
<ol>
<li>List the five jobs you most want more of, with the materials you install.</li>
<li>Write down the three to five towns where you have the most jobs and want more.</li>
<li>Open Search Console and your profile's Performance searches. Note which roofing searches you already show up for.</li>
<li>Match each job to a group in the table above and check you have one page for it. If not, that's your build list, most profitable job first.</li>
<li>Check your Google profile lists each job as a service.</li>
<li>Pick the two strongest towns for town pages and gather photos and reviews from each.</li>
</ol>
<p>Then put the pages to work with the rest of the plan in our <a href="/guides/roofing-seo">roofing SEO guide</a>.</p>

<h2>How we can do it for you</h2>
<p>We build the keyword map for your towns, write the pages and keep adding service-and-town pages every month as part of <a href="/marketing/roofing/local-seo">roofing SEO services</a>, which is {{PRICE:seo}}. Want to know which searches you appear for right now, street by street? Run the ${AUDIT()} with three roofing searches.</p>`,
  faq: [
    ["What are the best SEO keywords for roofers?", "The groups that lead to the jobs you want: roof repair and leak repair, roof replacement, each roof type you install, storm and hail damage, roof inspections, and those same services plus the towns you serve. Build one page per group."],
    ["How do I find roofing keywords for my area?", "Use Google Search Console for searches you already appear for, your Google profile's Performance searches, Keyword Planner for estimates by area, and Google's autocomplete and People also ask for how homeowners phrase questions."],
    ["Should I put \"near me\" on my roofing website?", "No. Google reads near me as a location signal and answers it mostly with the map. Win it with a complete Google profile, a real service area, reviews and a site that names your towns."],
    ["How accurate are search volumes for roofing keywords?", "Not very. Tools disagree, small towns often show no data, and Keyword Planner shows ranges to accounts with little ad spend. Use volume to compare groups, and build pages for valuable jobs even when a tool shows low numbers."],
    ["Can I put keywords in my Google Business Profile name?", "No. Google's guidelines say the name should match your real-world name, without service or location words added. Keyword names are a common reason roofing profiles get suspended."],
    ["How many keywords should one roofing page target?", "One group: the main search and its close variations. A roof repair page can rank for roof repair, roof leak repair and emergency roof repair if it covers all three well."],
  ],
};

const roofingGbp = {
  slug: "roofing-google-business-profile",
  path: "/guides/roofing-google-business-profile",
  title: "Google Business Profile for Roofers: Setup Guide (2026)",
  description: "Google Business Profile for roofers: categories, services, service area, photos, posts and reviews set up right, plus the mistakes that get roofers suspended.",
  h1: "Google Business Profile for roofers: set it up right and keep it safe",
  lede: "For most local roofers, the Google Business Profile (once called Google My Business) brings in more calls than the website. It's also the thing most likely to disappear overnight if it's set up wrong. Here's how to get both parts right.",
  eyebrow: "Google Business Profile",
  readMinutes: 9,
  article: { date: DATE },
  ctaTitle: "Want a second pair of eyes on your roofing profile?",
  content: `
<div class="callout"><p><strong>Short version:</strong> use your real business name with nothing added, "Roofing contractor" as the primary category, and only secondary categories for work you really do. List every roofing service with a short description, hide your address if customers don't visit, and set up to 20 towns or ZIP codes you actually cover. Upload real job photos every month, post weekly, ask every customer for a review and reply to all of them. Never use a virtual office, a second profile per town or a temporary storm-season address: those get roofing profiles suspended.</p></div>

<h2>Why the profile matters more for roofers than most trades</h2>
<p>When a homeowner searches "roofer near me" or "roof repair" in your town, Google shows a map with three businesses on it before any website. For urgent jobs (a leak, wind damage, hail) many homeowners call one of those three and stop looking. For replacements, they click into each profile and compare photos, reviews and how long each company has been around. Either way, the profile is where the decision starts.</p>
<p>It's also where roofing gets watched. After big storms, out-of-town crews and lead sellers create listings in hit areas, and Google's rules are written to stop exactly that. In 2023 Google sued a group it said had created fake Business Profiles and sold the leads (${SEJ_LAWSUIT()}). A real local roofer can trip the same wires with an innocent setup mistake, so getting the setup right protects the profile as well as helping it rank.</p>

<h2>Before you start: what Google expects from a roofing company</h2>
<p>${G_GUIDELINES()} boil down to a few rules that matter most for roofers:</p>
<ul>
<li><strong>A real place you work from.</strong> A rented mailing address where you don't operate "isn't eligible", and P.O. boxes or remote mailboxes "aren't acceptable". A home office or a shop you really run the business from is fine.</li>
<li><strong>One profile per business.</strong> "There should only be one profile per business." A second location only gets its own profile if it's a real, staffed location.</li>
<li><strong>Hide the address if customers don't come to you.</strong> Most roofers are service-area businesses: you go to the customer. Google says service-area businesses "should hide" their address.</li>
<li><strong>A phone you control.</strong> Google says the number must be "under the direct control of the business" and asks for a local number rather than a call center line where possible.</li>
</ul>

<h2>Business name: your real name, nothing else</h2>
<p>Your profile name should match the name on your truck, your license, your invoices and your sign. Google doesn't allow marketing taglines, services, locations or hours to be added to it.</p>
<table>
<thead><tr><th>Not allowed</th><th>Use instead</th></tr></thead>
<tbody>
<tr><td>Summit Roofing - Roof Repair &amp; Replacement Denver</td><td>Summit Roofing</td></tr>
<tr><td>Best Roofer Plano | Hail Damage Experts</td><td>The real registered name</td></tr>
<tr><td>Johnson Roofing 24/7 Emergency</td><td>Johnson Roofing, with hours set in the hours section</td></tr>
</tbody>
</table>
<p>If keywords really are part of your legal and real-world name (on the truck, the sign, the license), that's allowed. If they were added for ranking, take them out before someone reports you.</p>

<h2>Categories</h2>
<p>Use "Roofing contractor" as your primary category. It's the one that matches nearly every roofing search. Google asks you to "choose the fewest number of categories it takes to describe your overall core business", so add secondary categories only for work you sell regularly and want calls for: "Gutter service", "Siding contractor" and "Skylight contractor" are common for roofers. There's no separate category for metal roofing, storm damage or flat roofs, so those go in your services list instead. More in our <a href="/guides/google-business-profile-categories">guide to profile categories</a>.</p>

<h2>Services</h2>
<p>This is where most roofing profiles are thin. List each service as its own item with a one or two sentence description in plain words:</p>
<ul>
<li>Roof replacement</li>
<li>Roof repair and leak repair</li>
<li>Roof inspections</li>
<li>Storm, hail and wind damage repair</li>
<li>Insurance claim help (describe what you actually do, without promising coverage)</li>
<li>Asphalt shingle, metal, flat and low-slope, tile: each one you install</li>
<li>Emergency tarping</li>
<li>Gutters, siding or skylights, if you sell them</li>
</ul>
<p>Write descriptions like you'd explain the job to a homeowner, not as a list of keywords. "Full tear-off and replacement with architectural shingles, new underlayment and flashing. Most homes done in one or two days." beats "roof replacement roofing contractor roofer near me".</p>

<h2>Service area</h2>
<p>Per ${G_AREA()}, you can list up to 20 service areas by city, ZIP code or county, you can't use a radius, and your overall area generally shouldn't stretch beyond about two hours of driving from your base. List the towns you really work in and want more jobs from.</p>
<p>Before storm season, it's tempting to add every town in the region. A bigger area doesn't put you on the map in distant towns, because distance still counts from your real location. And it's never worth opening a temporary office or using a friend's address in a storm-hit city to look local: that's one of the most common reasons roofing profiles get suspended.</p>

<h2>Hours and phone</h2>
<p>Set hours you really answer the phone. If you list "Open 24 hours" for emergencies, someone has to pick up at 2 a.m., or a system that answers and books for you has to. If you use a call tracking number, make sure it rings your business directly. Numbers that forward to a call center or a lead seller break the phone rule.</p>

<h2>Photos</h2>
<p>Roofing has better photos than almost any trade, and they're what replacement shoppers study before they let you on their house. Upload a few every month in season:</p>
<ul>
<li>Drone shots of finished roofs</li>
<li>Before-and-after pairs from the same angle</li>
<li>Tear-off details: rotted decking replaced, new underlayment, ice and water shield, flashing</li>
<li>The crew working safely, and your trucks, trailers and dumpsters with your name on them</li>
<li>Your shop or yard, if you have one</li>
</ul>
<p>Never use stock photos. Ask homeowners before showing their house, and keep house numbers out of frame. Our guide to <a href="/guides/roofing-before-and-after-photos">roofing before-and-after photos</a> has a shot list.</p>

<h2>Posts</h2>
<p>${G_POSTS()} describes three main post types: updates, offers and events. Posts older than six months are archived unless you set a date range, and posts with a phone number in the text may be rejected if Google can't confirm it belongs to the business, so use the call button instead. A weekly post keeps the profile looking active. Good roofing posts: a finished roof in a named town with photos; what homeowners can safely check from the ground after a storm; inspection availability after hail, without scare tactics; fall pre-winter checks; a new review with the job it describes. Don't promise insurance will pay for a roof in a post.</p>

<h2>Q&amp;A is going away</h2>
<p>For years, profiles had a public questions and answers section. ${SER_QA()} that Google is replacing Q&amp;A on Google Maps with an AI "Ask" feature, and rollout has been uneven across categories. The practical takeaway: answers will increasingly come from what's already on your profile, your website and your reviews. So the services list, the description, the photos and review replies are where to put the answers to "Do you do metal roofs?" or "Do you work with insurance?"</p>

<h2>Reviews</h2>
<p>Reviews are your strongest advantage over crews that arrived last month: they can't fake years of reviews from neighbors naming the street and the job. ${G_RANK()} more reviews and positive ratings can help local ranking. Ask every customer after the final walkthrough, by text with your review link, and reply to every review. Never offer anything in exchange or ask only the happy ones: Google can remove reviews and restrict profiles for fake engagement (${G_RESTRICT()}). ${PRES()}. Full detail in <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get more Google reviews for roofers</a>.</p>

<h2>What gets roofing profiles suspended</h2>
<table>
<thead><tr><th>Setup</th><th>Why it's a problem</th></tr></thead>
<tbody>
<tr><td>A virtual office or mailbox address</td><td>Not eligible for a profile</td></tr>
<tr><td>Keywords or towns in the business name</td><td>Breaks the name rule</td></tr>
<tr><td>A profile per town or per service</td><td>One profile per business</td></tr>
<tr><td>A temporary office in a storm-hit area</td><td>Not a real, staffed location you operate from</td></tr>
<tr><td>A public home address</td><td>Service-area businesses should hide it</td></tr>
<tr><td>A number that rings a call center or lead seller</td><td>Phone must be under your direct control</td></tr>
</tbody>
</table>
<p>If yours is already down, see <a href="/guides/roofing-google-business-profile-suspended">roofing Google Business Profile suspended</a>. If it won't verify in the first place, see <a href="/guides/roofing-google-business-profile-verification">roofing profile verification</a>.</p>

<h2>Monthly upkeep for a roofing profile</h2>
<table>
<thead><tr><th>Task</th><th>How often</th></tr></thead>
<tbody>
<tr><td>Post a finished job or seasonal tip</td><td>Weekly</td></tr>
<tr><td>Upload new job photos</td><td>A few a month in season</td></tr>
<tr><td>Reply to every new review</td><td>Within a day or two</td></tr>
<tr><td>Check hours, phone, services and holiday hours</td><td>Monthly</td></tr>
<tr><td>Check for edits Google or the public suggested</td><td>Monthly</td></tr>
<tr><td>Review the searches in Performance</td><td>Monthly</td></tr>
</tbody>
</table>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Making big changes all at once.</strong> Changing name, address, category and phone in one sitting can send the profile back to verification. Make changes one at a time.</li>
<li><strong>Letting a former employee or old agency own the profile.</strong> Make sure the owner role sits with a Google account the business controls.</li>
<li><strong>Going quiet in winter.</strong> A profile with no photos or posts since summer looks less active than the one next to it.</li>
<li><strong>Ignoring bad reviews.</strong> A calm, specific reply often does more for your reputation than the review did harm.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We set up and run Google Business Profiles for roofers: categories, services, weekly posts, photos and review replies, inside Google's rules. It's {{PRICE:gbp}}. See <a href="/marketing/roofing/google-business-profile">Google Business Profile management for roofers</a>, or check where your profile shows up across your towns with a ${AUDIT()}.</p>`,
  faq: [
    ["What category should a roofer use on Google Business Profile?", "Roofing contractor as the primary category. Add secondary categories like Gutter service, Siding contractor or Skylight contractor only if you sell that work regularly. Metal roofing and storm damage go in the services list."],
    ["Should a roofer show their address on Google?", "Not if customers don't visit you. Google says service-area businesses should hide their address and set a service area of up to 20 towns, ZIP codes or counties instead."],
    ["Can I make a profile for each town I work in?", "No. Google allows one profile per business, plus one for each real, staffed location. Cover other towns with your service area."],
    ["Can I add keywords like \"roof repair\" to my business name?", "Only if they're truly part of your real-world name on your truck, sign and license. Adding services or towns to rank is against Google's guidelines and a common suspension trigger."],
    ["How often should a roofing company post on Google?", "Weekly is a good rhythm. Posts older than six months are archived, and recent posts and photos help the profile look active to homeowners comparing roofers."],
    ["What happened to Questions and Answers on my profile?", "Google has been replacing Q&A on Maps with an AI Ask feature that draws on your profile, website and reviews, so put the answers to common questions in your services, description and review replies."],
    ["How do I get my roofing profile into the top 3 on the map?", "Nobody can guarantee it, but the levers are a complete profile, steady reviews, real photos, a website with service pages and consistent listings. Our guide on ranking higher on Google Maps for roofers covers each one."],
  ],
};

const roofingGbpVerification = {
  slug: "roofing-google-business-profile-verification",
  path: "/guides/roofing-google-business-profile-verification",
  title: "Roofing Google Business Profile Verification: Get Approved",
  description: "How roofers get a Google Business Profile verified: what to have ready, a video shot list, why roofing gets a harder look, and fixes for the usual rejections.",
  h1: "How to get a roofing company's Google Business Profile verified",
  lede: "You filled out the profile, recorded the video and Google said no. Or it's been stuck on \"under review\" for weeks while storm season goes by. Roofing verifications fail for a handful of predictable reasons, and most can be fixed on the next try.",
  eyebrow: "Google Business Profile",
  readMinutes: 9,
  article: { date: DATE },
  ctaTitle: "Stuck on verification? Get free help on a call.",
  content: `
<div class="callout"><p><strong>Short version:</strong> before you verify, make the profile match your documents exactly (real name, real base address, hidden if customers don't visit, "Roofing contractor" category). For video verification, record one continuous clip of at least 30 seconds, live from your phone, showing where you are (street signs near your base), that the business is real (branded truck, tools, signs, shirts) and that you run it (unlocking the branded truck, a permit, invoice or utility bill in the business name). Don't edit the profile while it's under review. If it's rejected, record again with everything from the first video plus what was missing.</p></div>

<h2>Why roofing verifications get a harder look</h2>
<p>Google doesn't publish a list of categories that get stricter checks. But roofing has every trait its rules are designed to catch. Most roofers don't have a storefront. Out-of-town crews follow storms and set up shop for a season. Lead sellers create listings in storm-hit cities and resell the calls. In 2023 Google sued a group it said had verified fake profiles and sold the leads (${SEJ_LAWSUIT()}).</p>
<p>What that means for you: your verification has to prove, clearly and on camera, that you're a real roofing company operating from a real place. A thin profile, a mismatched name or a vague video gets rejected even when the business is completely legitimate. The good news is that the fixes are simple once you know what Google is looking for.</p>

<h2>How verification works now</h2>
<p>Per ${G_VERIFY()}, Google decides which verification methods you're offered and you can't change them. The options include phone or text, email, a recorded video, a live video call and a postcard by mail, and you may need more than one. Reviews take up to five business days, rarely longer. Google may ask you to verify again if you've recently changed your business details.</p>
<p>Most roofers we talk to are offered video. It's also the method where preparation makes the biggest difference.</p>

<h2>Get these ready before you start</h2>
<table>
<thead><tr><th>Item</th><th>What it proves</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Street signs or landmarks near your base</td><td>Where the business operates</td><td>Google asks service-area businesses to record street signs or landmarks at the business address, not empty land</td></tr>
<tr><td>A branded truck, trailer or dumpster</td><td>The business exists and is yours</td><td>Google's own example of proof of management is "unlocking a van that has your business branding"</td></tr>
<tr><td>Roofing tools and equipment</td><td>You do the work</td><td>Nail guns, harnesses, ladders, tear-off shovels, a compressor, materials in the trailer</td></tr>
<tr><td>Business cards, yard signs, branded shirts</td><td>The business name in the real world</td><td>Google lists business cards and branded apparel as examples</td></tr>
<tr><td>A permit, invoice or utility bill in the business name</td><td>You're authorized to run it</td><td>Name must match the profile. Don't show bank, tax or ID numbers</td></tr>
<tr><td>Your contractor license, if your state requires one</td><td>A real, licensed roofing business</td><td>Useful for appeals and support requests too</td></tr>
</tbody>
</table>

<h2>Make the profile match your documents first</h2>
<ul>
<li><strong>Name:</strong> exactly what's on your license, truck and invoices. No "Roof Repair Denver" added.</li>
<li><strong>Address:</strong> the place you really run the business from, usually your home or shop. Not a virtual office, a mailbox, or an address in a town you've moved into for storm season.</li>
<li><strong>Address hidden:</strong> if customers don't visit, set a service area and hide the address. You still verify the real address behind the scenes.</li>
<li><strong>Category:</strong> "Roofing contractor" as primary.</li>
<li><strong>Phone:</strong> a local number that rings your business.</li>
<li><strong>Website:</strong> one that shows the same name, phone and towns.</li>
</ul>
<p>Mismatches between the profile and the video or documents are one of the most common reasons roofing verifications fail.</p>

<h2>Video verification shot list for roofers</h2>
<p>${G_VIDEO()} sets the rules: "an unedited, unique, and complete recording with no breaks", at least 30 seconds, captured live and uploaded from a mobile device through your profile. Pre-recorded videos aren't allowed, and the video must not show other people's faces or sensitive numbers. Plan it before you hit record. Here's a sequence that covers everything for a roofer working from home or a shop:</p>
<ol>
<li><strong>Start outside, at the nearest street sign or landmark</strong> to your business address. Say nothing, just film it clearly, then pan toward your property.</li>
<li><strong>Walk to your building or driveway</strong> without stopping. Show the house number or building number if it's visible.</li>
<li><strong>Show the branded truck or trailer</strong> with your business name clearly in frame.</li>
<li><strong>Unlock it with your keys</strong> on camera and open the doors or tailgate.</li>
<li><strong>Show your roofing tools and materials</strong>: nail guns, harnesses, ladders, bundles of shingles, flashing.</li>
<li><strong>Show something with the business name</strong>: business cards, a yard sign, a branded shirt, an invoice or a permit. Cover any account or ID numbers.</li>
<li><strong>If you have a shop or office,</strong> unlock the door and show signage inside.</li>
</ol>
<p>Keep the phone steady and keep going until you've covered everything. If you stop or cut, start over. The full method, with plans for different setups, is in our <a href="/guides/google-business-profile-video-verification">video verification guide</a>.</p>

<h2>New roofer with no branded truck?</h2>
<p>This is where many new roofing companies get stuck. Google's proof of a service-area business includes tools, equipment, business cards and branded apparel, and proof of management can be a business permit, invoice or utility bill that matches the profile name. In our experience, permanent vehicle lettering or a wrap is the clearest single thing you can show. If you don't have that yet, combine several weaker signals in one video: magnet signs on the truck, yard signs, shirts, cards, a stack of invoices in the business name and your full tool setup. And make sure your website and other listings already show the business, so there's something to match against.</p>

<h2>Common rejection reasons and the fix</h2>
<p>Google's examples of rejection reasons include "Business name not visible on storefront", "No nearby area shown" and "Missing proof of authorization to operate the business". Here's how those show up for roofers:</p>
<table>
<thead><tr><th>What happened</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Filmed the truck but not the surroundings</td><td>Start at a street sign near your address and walk to the truck without cutting</td></tr>
<tr><td>Business name never clearly visible</td><td>Get the lettered truck, signs or cards fully in frame and hold for a few seconds</td></tr>
<tr><td>No proof you run it</td><td>Unlock the truck or shop on camera and show a permit, invoice or bill in the business name</td></tr>
<tr><td>Filmed at a job site, not the business address</td><td>Film where the business operates, the address on the profile</td></tr>
<tr><td>Video stopped and restarted, or was edited</td><td>One continuous recording, live through the app</td></tr>
<tr><td>Profile name doesn't match the truck or documents</td><td>Fix the profile name to your real name first, then record</td></tr>
<tr><td>Address is a virtual office or a storm-season rental</td><td>Use the place you really run the business from. A temporary location won't verify</td></tr>
</tbody>
</table>
<p>Google's tip: if a video is rejected, record a new one that includes everything from the first plus whatever was missing. On the profile, select "Review issues" to see what Google flagged.</p>

<h2>Storm season: don't verify a temporary location</h2>
<p>If you travel for storm work, keep one profile for your real home base. Don't create a second profile at a rented office, motel or friend's address in the hit area. It won't pass verification without being a real, staffed location, and if it does slip through, it's at high risk of suspension later, and can drag your main profile into a review. Win storm-area work with your reputation, your website and fast answers instead.</p>

<h2>If you aren't offered video, or it keeps failing</h2>
<p>Use whichever method Google offers. If the "Get verified" button comes back, you can try again or use another method if one appears. Don't keep editing the profile while it's under review, and for postcards, don't change your name, address or category or request a new code while you wait. Our general guides go further: <a href="/guides/how-to-verify-google-business-profile">how to verify a Google Business Profile</a> and <a href="/guides/google-business-profile-verification-problems">verification problems and fixes</a>.</p>

<h2>Mistakes that keep roofers stuck</h2>
<ul>
<li><strong>Creating a new profile after a rejection.</strong> It becomes a duplicate and makes things harder.</li>
<li><strong>Editing during review.</strong> Changes can restart the process.</li>
<li><strong>Rushing the video.</strong> Thirty seconds is the minimum. Take the time to show every item.</li>
<li><strong>Using a lead-gen or agency phone number.</strong> Use a local number that rings you.</li>
<li><strong>Paying someone who promises guaranteed verification.</strong> Only Google decides.</li>
</ul>

<h2>Get free help verifying your roofing profile</h2>
<p>We help home-service businesses get verified, for free: call ${PHONE} and we'll go through your profile, your documents and your video plan with you. ${COOL("Cooling Comfort")}, an HVAC company in Inglewood, was stuck for months and got verified 3 days after one free call with us. Google makes the final decision, so we won't promise an outcome, but we'll make sure your side is right. Once you're live, <a href="/marketing/roofing/google-business-profile">Google Business Profile management for roofers</a> keeps it complete and inside the rules.</p>`,
  faq: [
    ["How do I get my roofing company's Google Business Profile verified?", "Make the profile match your real name, address and documents, then use the method Google offers. For video, record one continuous clip of at least 30 seconds showing street signs near your base, your branded truck, tools and a document in the business name."],
    ["Why does roofing verification get rejected so often?", "Google doesn't publish category lists, but roofing has the traits its rules target: no storefront, storm-season crews and lead sellers. Most rejections come from a video that doesn't show the area, the business name or proof you run it."],
    ["What should a roofer show in a verification video?", "Your location (street signs or landmarks at the business address), proof the business exists (branded truck, tools, cards, shirts) and proof you run it (unlocking the branded truck, or a permit, invoice or utility bill in the business name)."],
    ["How long does Google take to verify a roofing profile?", "Google says reviews take up to five business days, and rarely longer. Editing the profile during review can slow it down."],
    ["Can I verify a profile at a temporary office for storm work?", "No. Google only allows profiles for real places you operate from. Temporary and virtual offices aren't eligible and are a common cause of suspensions later."],
    ["I don't have a branded truck yet. Can I still verify?", "Often, yes. Combine signs, cards, shirts, your tools and an invoice, permit or utility bill in the business name in one continuous video. Permanent lettering on a vehicle is the clearest proof if you can get it."],
    ["Can TableTurnerr verify my roofing profile for me?", "Google makes the decision, but we'll help for free on a call: checking your profile, documents and video plan. Cooling Comfort was verified 3 days after one free call."],
  ],
};

const roofingGbpSuspended = {
  slug: "roofing-google-business-profile-suspended",
  path: "/guides/roofing-google-business-profile-suspended",
  title: "Roofing Google Business Profile Suspended? How to Fix It",
  description: "Why roofing Google Business Profiles get suspended (virtual offices, keyword names, storm-season locations, service areas) and the steps to get reinstated.",
  h1: "Roofing Google Business Profile suspended: why it happened and how to get it back",
  lede: "One morning the calls from Google stop. Your profile is gone from the map, and the dashboard says it's suspended. For roofers, the cause is usually one of a few setup choices, and the way back is to fix that cause first, then appeal once with documents that match.",
  eyebrow: "Google Business Profile",
  readMinutes: 9,
  article: { date: DATE },
  ctaTitle: "Profile suspended? Talk it through with us, free.",
  content: `
<div class="callout"><p><strong>Short version:</strong> open Google's ${G_APPEALS()} to see the reason and the policy. For roofers it's usually a virtual office or mailbox address, keywords or towns in the business name, a temporary storm-season location, extra profiles per town, a public home address or a phone that rings somewhere else. Fix the cause, gather documents whose name and address match the profile (license, registration, utility bill), and submit one appeal. Don't create a new profile. Google decides, and it doesn't publish a timeframe.</p></div>

<h2>First, make sure it's a suspension</h2>
<p>Several different problems look alike from the outside. Check which one you have before you do anything:</p>
<table>
<thead><tr><th>What you see</th><th>What it means</th><th>Where to go</th></tr></thead>
<tbody>
<tr><td>Profile suspended or disabled, gone from Maps</td><td>Google removed it for not following its guidelines</td><td>This guide</td></tr>
<tr><td>"Get verified" or "Verification required"</td><td>Google wants you to verify, often after edits</td><td><a href="/guides/roofing-google-business-profile-verification">roofing profile verification</a></td></tr>
<tr><td>"Edits under review"</td><td>A change is waiting for approval</td><td>Wait, and don't stack more edits</td></tr>
<tr><td>Can't receive new reviews, or a warning about removed reviews</td><td>A fake-engagement restriction (${G_RESTRICT("Google's restrictions page")})</td><td>Stop any review incentives or buying, then appeal</td></tr>
<tr><td>Every profile in your Google account is suspended</td><td>A restriction on the account itself</td><td>Fix the account first, then the profile</td></tr>
</tbody>
</table>
<p>${G_SUSP()} says Google "may suspend or disable Business Profiles that don't follow our guidelines", and while a profile is removed, the public can't see it and owners and managers can't manage it.</p>

<h2>The usual causes for roofers</h2>
<p>These are the rules in ${G_GUIDELINES()} that roofing profiles break most often:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>A suite at a virtual office or a UPS Store box</td><td>A rented mailing address you don't operate from isn't eligible; remote mailboxes aren't acceptable</td><td>Use the address you really run the business from and hide it</td></tr>
<tr><td>"Apex Roofing - Hail Damage &amp; Roof Repair Dallas"</td><td>No services, locations or taglines in the name</td><td>Your real name only, as on your license and truck</td></tr>
<tr><td>A second profile at a rented office or motel in a storm-hit city</td><td>Only real, staffed locations get a profile</td><td>Remove it and serve that area from your main profile</td></tr>
<tr><td>Separate profiles for "Roof Repair" and "Gutters", or one per town</td><td>"There should only be one profile per business"</td><td>One profile, with services and service areas</td></tr>
<tr><td>Your home address showing publicly</td><td>Service-area businesses should hide their address</td><td>Hide the address and set a service area</td></tr>
<tr><td>A tracking number that forwards to a call center or lead seller</td><td>The phone must be under your direct control</td><td>A local number that rings your business</td></tr>
<tr><td>A service area covering half the state</td><td>Generally no more than about 2 hours of driving from your base</td><td>Trim to the towns you really serve, up to 20</td></tr>
</tbody>
</table>

<h2>Storm-season profiles: the roofing-specific trap</h2>
<p>This one catches honest roofers. A big hailstorm hits a city two hours away. You send crews, rent a small office or use a relative's address, and set up a profile so homeowners there can find you. It might even verify. Then, weeks or months later, the profile is suspended, and sometimes Google looks at your main profile too, because both are managed from the same account.</p>
<p>The reason is simple: Google allows profiles for real, staffed places a business operates from, not a temporary base for a season. Out-of-town storm crews are exactly what that rule is aimed at, and Google can't tell your good intentions from theirs. If you work storm areas, keep one profile for your real base and win the storm work with reviews, your website and answering fast. Our guide on <a href="/guides/roofing-storm-chasers">roofing storm chasers</a> covers how homeowners tell the difference.</p>

<h2>How to get reinstated, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account linked to the profile. Select the profile and the decision. Google shows the decision date, the reason, the policy and the status.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Replace a virtual address with your real base and hide it. Remove extra profiles. Swap a forwarding number for a local line. Trim the service area. Google says appeals "can only be submitted once" per decision, so don't spend yours on an unfixed profile.</li>
<li><strong>Gather documents that match.</strong> Google lists official business registration, a business license, tax certificates and utility bills (electricity, phone, water or internet), and says the name and address on each should match the profile.</li>
<li><strong>Write a short, factual note.</strong> What you are, what you fixed, what you attached.</li>
<li><strong>Submit.</strong> Tick the box confirming you're ready and select "Submit appeal". Google emails you its decision. It doesn't publish how long that takes.</li>
<li><strong>If it's denied,</strong> Google may do an ${G_LOCAL_APPEALS()}, but only with evidence you didn't include the first time.</li>
</ol>

<h2>Documents that work for roofers</h2>
<table>
<thead><tr><th>Document</th><th>What it proves</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>State or local contractor license</td><td>A real roofing business at that name</td><td>Some states don't license roofers; use local registration or permits instead</td></tr>
<tr><td>Business registration (LLC or DBA)</td><td>The legal name</td><td>If your DBA differs from the LLC name, include both</td></tr>
<tr><td>Utility bill at the business address</td><td>You operate from that address</td><td>Must show the business name, not only your personal name</td></tr>
<tr><td>Business phone bill</td><td>The number belongs to you</td><td>Same name as the profile</td></tr>
<tr><td>Tax certificate</td><td>A registered business</td><td>Cover numbers you don't need to share</td></tr>
</tbody>
</table>

<h2>A sample appeal note</h2>
<p>"We're a licensed roofing contractor based in Arvada, Colorado, serving homeowners in Jefferson County. We removed 'Hail Damage &amp; Roof Repair Denver' from our business name so it matches our license, removed a second profile we created for a temporary storm office in Colorado Springs, and hid our home address with a service area set. Attached: Colorado business registration, City of Arvada contractor license, and a utility bill in the business name at our address."</p>
<p>Keep it that plain. Don't argue, don't blame competitors, and don't write a long story.</p>

<h2>What not to do while you're suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's page says "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it until Google answers.</li>
<li><strong>Don't change your name to something new.</strong> Your documents have to match what's on the profile.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Nobody outside Google controls the outcome.</li>
<li><strong>Don't report competitors out of frustration.</strong> Fix your own profile first. If a listing nearby really is fake, use Google's normal reporting tools separately.</li>
</ul>

<h2>Keep the phone ringing while you wait</h2>
<p>A suspension can take a while to resolve, and storm season doesn't pause. Make sure your website ranks for your name and main services, your Bing Places, Apple Business Connect, Facebook, Yelp and BBB listings are current, and every call gets answered. A <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> keeps callers from moving on to the next roofer while your Maps traffic is down. Past customers are a good source of work too: a short check-in to people you've roofed for can bring referrals.</p>

<h2>How to stay suspension-proof</h2>
<ol>
<li>Your real name, nothing added.</li>
<li>One profile per business, plus one per real staffed location.</li>
<li>Address hidden if customers don't visit; a service area of towns you really cover.</li>
<li>A local phone that rings your business.</li>
<li>Big changes one at a time, a week or two apart.</li>
<li>No review incentives, no review buying, ask every customer the same way.</li>
<li>A folder with your license, registration and a recent utility bill, ready to upload.</li>
</ol>
<p>More general detail: <a href="/blog/google-business-profile-suspended">Google Business Profile suspended?</a> and <a href="/guides/google-business-profile-suspended-service-area">service-area business suspensions</a>.</p>

<h2>How we can help</h2>
<p>If your roofing profile is suspended or stuck, call ${PHONE} and we'll go through the notice, the fixes and your documents with you on a free call. Google makes the decision on every appeal, so we won't promise an outcome. We'll make sure your side is right. After that, <a href="/marketing/roofing/google-business-profile">Google Business Profile management for roofers</a> keeps it inside the rules, with posts, photos and review replies every week.</p>`,
  faq: [
    ["Why was my roofing company's Google Business Profile suspended?", "Usually because of a virtual office or mailbox address, services or towns added to the name, a temporary storm-season location, more than one profile for the business, a public home address, or a phone that forwards elsewhere. The appeals tool shows the reason Google gave."],
    ["How do I get a suspended roofing profile reinstated?", "Fix the cause first, then open Google's appeals tool, select the profile and decision, upload documents whose name and address match the profile, such as your license, registration and a utility bill, and submit one appeal."],
    ["How long does a Google Business Profile appeal take?", "Google doesn't publish a timeframe. It reviews the appeal and emails you the decision. Keep your other listings current and answer every call while you wait."],
    ["Can I appeal again if Google says no?", "Each decision can be appealed once. If it's denied, Google may do an additional review, but only with new evidence you didn't include the first time."],
    ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. It counts as a duplicate and makes reinstatement harder."],
    ["Can I have a profile in a city where I do storm work?", "Only if you have a real, staffed location there that you operate from. Temporary offices and borrowed addresses for storm season aren't eligible and commonly lead to suspensions."],
    ["Can TableTurnerr get my roofing profile reinstated?", "Only Google can decide that. We'll go through the notice, the fixes and your documents with you on a free call so your appeal is as strong as it can be."],
  ],
};

const aeoForRoofers = {
  slug: "aeo-for-roofers",
  path: "/guides/aeo-for-roofers",
  title: "AEO for Roofers: How to Get Recommended by ChatGPT",
  description: "AEO for roofers: how ChatGPT, Google AI Overviews and AI Mode pick roofing companies to name, and the pages, listings and reviews that make you an easy pick.",
  h1: "AEO for roofers: how to get your roofing company recommended by ChatGPT and Google's AI",
  lede: "A homeowner asks ChatGPT \"who's a reliable roofer in Fort Collins?\" and gets three names with a sentence on each. They call one of the three. Answer engine optimization (AEO) is the work of being one of those names, and for a roofer it's mostly about facts, pages and reviews you already control.",
  eyebrow: "AI search for roofers",
  readMinutes: 8,
  article: { date: DATE },
  ctaTitle: "Want to know if AI assistants recommend your roofing company?",
  content: `
<div class="callout"><p><strong>Short version:</strong> AI assistants recommend roofers they can describe with confidence. Make your core facts (name, phone, towns, roof types, years in business, license, warranties) identical on your website, Google profile and every listing. Write service pages that answer the homeowner's question in the first two sentences. Keep getting Google reviews that describe the job. Make sure search crawlers can read your site. Google says AI Overviews and AI Mode need no special markup beyond normal SEO, and nobody can promise you a mention.</p></div>

<h2>What happens when a homeowner asks AI for a roofer</h2>
<p>A regular Google search gives ten links and a map. An AI answer gives a short list and reasons: "Smith Roofing has been in Fort Collins since 2009, has strong reviews for hail repairs and offers a workmanship warranty." The assistant got those facts from somewhere: your website, your Google profile, review sites, directories, local news. If the facts are thin, inconsistent or missing, it either leaves you out or describes you vaguely while describing a competitor clearly.</p>
<p>Roofing questions suit AI search. They're expensive, stressful and full of unfamiliar words: "Is this hail damage worth a claim?", "Metal or architectural shingles for a house in Colorado?", "How do I tell if a roofer is a storm chaser?", "Who replaces roofs near me and handles insurance?" Each of those is a chance for an assistant to name you, if your pages answer them.</p>

<h2>What Google says about AI Overviews and AI Mode</h2>
<p>${G_AI("Google's guidance")} is clear: "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary", and there's "no special schema.org structured data that you need to add" (checked December 2026). A page needs to be indexed and eligible to show in Search with a snippet. Google's suggestions are SEO basics: let crawlers in, link your pages together, keep important content in text, make structured data match what's visible, and keep your Business Profile current.</p>
<p>ChatGPT, Gemini, Perplexity and Copilot each use their own sources and none publishes the full list. The common thread is the public web: the same pages and listings that help you on Google help you there. That's why AEO for roofers is mostly the same foundation as <a href="/guides/roofing-seo">roofing SEO</a>, with a sharper focus on facts and plain answers.</p>

<h2>The facts assistants need about a roofing company</h2>
<table>
<thead><tr><th>Fact</th><th>Where it should live</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Name, phone, website</td><td>Site, Google profile, every listing</td><td>Mismatches make you look like two businesses, or an uncertain one</td></tr>
<tr><td>Towns you serve</td><td>Service area page, Google service area</td><td>"Roofer in [town]" answers need to know you cover it</td></tr>
<tr><td>Roof types and services</td><td>A page each, Google services list</td><td>"Metal roof installer near me" needs a clear match</td></tr>
<tr><td>Years in business</td><td>About page, Google profile, listings</td><td>A common reason assistants give for recommending a roofer</td></tr>
<tr><td>License and insurance</td><td>Footer or about page, in text</td><td>Homeowners ask about it, and assistants repeat it</td></tr>
<tr><td>Warranties</td><td>Replacement page</td><td>A concrete fact that sets you apart</td></tr>
<tr><td>Certifications you actually hold</td><td>Replacement page, manufacturer locator</td><td>Confirmed on a second, trusted site</td></tr>
<tr><td>Insurance claim process</td><td>Storm damage page</td><td>Answers one of the most common roofing questions</td></tr>
<tr><td>Financing, if offered</td><td>Replacement page</td><td>A frequent follow-up question</td></tr>
</tbody>
</table>

<h2>Step 1: Make your facts match everywhere</h2>
<p>Search your company name and check each listing: your Google profile, Bing Places, Apple Business Connect, Facebook, Yelp, BBB, Nextdoor, Angi, your manufacturer's contractor locator and your state association directory. Fix every old phone number, old address, missing town and outdated description. Delete or merge duplicate listings. Use exactly the same business name everywhere. After storms, short-lived listings from out-of-town crews crowd the web in your area, and long-standing, consistent facts are one of the clearest ways to stand apart.</p>

<h2>Step 2: Write answer-first pages</h2>
<p>Assistants quote pages that answer the question plainly, near the top. Most roofing pages open with "Welcome to Smith Roofing, your trusted partner for all your roofing needs", which answers nothing. Compare:</p>
<table>
<thead><tr><th>Before</th><th>After</th></tr></thead>
<tbody>
<tr><td>"We are a full-service roofing company committed to excellence and customer satisfaction."</td><td>"Smith Roofing replaces asphalt shingle and metal roofs across Fort Collins, Loveland and Windsor. Most replacements take one to two days, and every roof comes with a 10-year workmanship warranty."</td></tr>
</tbody>
</table>
<p>(Use your own real numbers, of course.) Do that on every service page: the first two sentences say what you do, where, and the key fact a homeowner wants. Then use headings that are real questions, each followed by a direct answer: "How much does a roof replacement cost in Fort Collins?", "How long does a metal roof last?", "Do you work with insurance adjusters?" Give honest ranges and explain what moves the price instead of dodging the question.</p>

<h2>Step 3: Answer the questions roofing customers ask AI</h2>
<p>Write a page, or a section of one, for each question you hear on the phone. Common ones:</p>
<ul>
<li>How do I know if my roof has hail damage?</li>
<li>Should I repair or replace my roof?</li>
<li>Metal roof vs shingles: which is better here?</li>
<li>How long does a roof replacement take?</li>
<li>What does a roof inspection include?</li>
<li>How does a roofing insurance claim work?</li>
<li>How do I spot a storm chaser?</li>
<li>What warranty should a new roof come with?</li>
</ul>
<p>On insurance questions, explain the process honestly and never promise a claim will be paid. Rules on what contractors can do in a claim differ by state, so check your state's rules before you write about it.</p>

<h2>Step 4: Reviews that describe the job</h2>
<p>Assistants often summarize what reviewers say. "Great job!" gives them nothing to say. "Replaced our roof after the June hail, worked with our adjuster and cleaned up every nail" gives them a reason to recommend you for hail work. You can't write reviews for customers, and you can't reward them, but you can ask every customer, right after the final walkthrough, and make leaving a review easy. Replies that mention the job and the town help too. See <a href="/guides/how-to-get-more-google-reviews-for-roofers">how to get more Google reviews for roofers</a>.</p>

<h2>Step 5: Get mentioned where assistants look</h2>
<p>Assistants trust facts more when they see them on more than one independent site. For roofers, the realistic places are your manufacturer's contractor locator (if you're in its program), your state roofing association, your chamber of commerce, local news coverage of community work, and supplier project features. Be wary of paid "best roofers in [city]" lists that rank whoever pays: some are harmless, but they're not a shortcut.</p>

<h2>Step 6: Let the crawlers in</h2>
<ul>
<li>Check your robots.txt doesn't block Googlebot, Bingbot, OAI-SearchBot (ChatGPT search) or PerplexityBot. Some security plugins and hosting firewalls block bots by default.</li>
<li>Put your key facts in text. A phone number, license number or service list that only exists inside an image can't be read reliably.</li>
<li>If you add LocalBusiness markup, make it match what the page says. Google says the markup should match visible text.</li>
<li>An llms.txt file is harmless to add, but it's not a ranking switch.</li>
</ul>

<h2>How to check whether AI recommends you</h2>
<p>Ask the way a homeowner would: "Who's a good roofer in [town]?", "Best company for a metal roof near [town]", "Roofer that handles hail damage insurance claims in [town]". Try ChatGPT, Google (look for an AI Overview or use AI Mode), Gemini and Perplexity. Do it signed out or in a private window, for each main town. Answers change between runs, so check a few times and note the pattern, not one result. Write down who gets named and what reasons the assistant gives: those reasons tell you which facts your competitors have that you're missing.</p>

<h2>What not to do</h2>
<ul>
<li><strong>Don't buy reviews or offer rewards for them.</strong> It breaks Google's rules and the FTC's rule on fake reviews.</li>
<li><strong>Don't publish hundreds of AI-written town pages.</strong> Google treats mass-produced pages made to manipulate rankings as scaled content abuse.</li>
<li><strong>Don't claim certifications or awards you don't have.</strong> Assistants repeat what they read, and homeowners check.</li>
<li><strong>Don't pay for "guaranteed ChatGPT placement".</strong> Nobody controls what assistants say.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We run AEO for roofers alongside local SEO: an AI visibility check across ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity, fixing your facts across listings, answer-first pages, and a monthly re-check. It's {{PRICE:aeo}}. See <a href="/marketing/roofing/ai-search-optimization">AI search optimization for roofing companies</a>, or start with the ${AUDIT()}: the full report shows whether six assistants recommend you. For the general version, read <a href="/blog/how-to-get-recommended-by-chatgpt">how to get recommended by ChatGPT</a> and <a href="/guides/aeo-for-home-services">AEO for home services</a>.</p>`,
  faq: [
    ["What is AEO for roofers?", "Answer engine optimization for roofers is the work of getting your roofing company named in AI answers from ChatGPT, Google's AI Overviews and AI Mode, Gemini and Perplexity, by making your facts consistent, your pages answer-first and your reviews detailed."],
    ["How do I get my roofing company recommended by ChatGPT?", "Make your name, phone, towns, services and years in business identical on your site and every listing, write pages that answer homeowner questions in the first two sentences, keep earning detailed Google reviews and make sure crawlers can read your site."],
    ["Do I need special schema or code for Google's AI Overviews?", "No. Google says there are no extra requirements or special schema for AI Overviews or AI Mode. The page needs to be indexed and eligible for a snippet, and normal SEO basics apply."],
    ["Is AEO different from SEO for a roofing company?", "Mostly it's the same foundation. AEO puts more weight on consistent facts across the web, plain answers near the top of each page, and checking what each assistant actually says about you."],
    ["Can anyone guarantee AI assistants will recommend my roofing company?", "No. Answers change from one question to the next and no company controls them. Anyone who guarantees placement is guessing."],
    ["How do I check if AI recommends my roofing company?", "Ask several assistants the way a homeowner would, signed out, for each town you serve, a few times each. Or use our free Google Maps audit, whose full report checks six assistants."],
  ],
};

const roofingWebsiteDesign = {
  slug: "best-roofing-websites",
  path: "/guides/best-roofing-websites",
  title: "Best Roofing Websites: What Gets Roofers More Calls (2026)",
  description: "What the best roofing websites share: phone-first layout, real photos, financing and insurance info, service and town pages, a fast form and reviews.",
  h1: "Best roofing websites: what a roofing website needs to get calls",
  lede: "Plenty of roofing websites look great and still don't make the phone ring. The ones that do are built around two visitors: the homeowner with water coming through the ceiling, and the homeowner spending three weeks deciding who gets a five-figure job.",
  eyebrow: "Websites for roofers",
  readMinutes: 9,
  article: { date: DATE },
  ctaTitle: "Want to know why your roofing site isn't getting calls?",
  content: `
<div class="callout"><p><strong>Short version:</strong> a roofing website that gets calls puts a tap-to-call number and a short inspection form at the top of every page, shows your own project photos (not stock), has a page for each roofing job and for towns where you have real work, explains financing and the insurance process honestly, and shows reviews, license, insurance and warranties where people decide. It loads fast on a phone. Design matters less than all of that.</p></div>

<h2>What a roofing website is for</h2>
<p>Two kinds of homeowners land on your site, and the best roofing websites serve both without making either one hunt.</p>
<ul>
<li><strong>The urgent visitor</strong> has a leak, missing shingles after wind or a tree on the roof. They're on a phone, stressed, and they'll give your site about as long as it takes to find a phone number. If it isn't obvious, they go back to Google and call the next roofer.</li>
<li><strong>The researcher</strong> is planning a replacement. They'll come back several times over weeks, look at projects, read about materials, check reviews, look for signs you'll be around to honor a warranty, and compare you with two or three others.</li>
</ul>
<p>Everything below comes from serving those two people. The urgent one needs speed and a phone number. The researcher needs proof.</p>

<h2>The top of the home page</h2>
<p>The first screen on a phone should answer four things without scrolling: what you do, where, why you, and how to reach you now.</p>
<ul>
<li><strong>A plain headline:</strong> "Roof repair and replacement in Lehi, Orem and Provo." Not "Excellence Above."</li>
<li><strong>A tap-to-call phone number</strong> and a button for an inspection request.</li>
<li><strong>One line of proof:</strong> your Google rating and review count, years in business, or a warranty.</li>
<li><strong>A real photo:</strong> one of your crews on one of your roofs.</li>
</ul>
<p>Keep the phone number in a sticky bar on mobile so it's always one tap away.</p>

<h2>The roofing website checklist</h2>
<table>
<thead><tr><th>Element</th><th>Why it matters</th><th>What good looks like</th></tr></thead>
<tbody>
<tr><td>Tap-to-call number</td><td>Urgent callers won't hunt</td><td>Top of every page, sticky on mobile</td></tr>
<tr><td>Short inspection form</td><td>Some people won't call</td><td>Name, phone, address or town, what's wrong, optional photo</td></tr>
<tr><td>Service pages</td><td>Rank for each job and answer its questions</td><td>Repair, replacement, inspections, storm damage, each roof type</td></tr>
<tr><td>Town pages</td><td>Rank in towns you want</td><td>Only where you have local jobs, photos and reviews</td></tr>
<tr><td>Project gallery</td><td>Researchers want to see your work</td><td>Real before-and-afters, by roof type and town</td></tr>
<tr><td>Reviews</td><td>The strongest proof you have</td><td>Recent Google reviews on service pages, not only a reviews page</td></tr>
<tr><td>License, insurance, warranties</td><td>Separates you from storm chasers</td><td>In text, on service pages and in the footer</td></tr>
<tr><td>Financing</td><td>Makes a big job possible</td><td>Only if you offer it, explained plainly</td></tr>
<tr><td>Insurance claim page</td><td>One of the most common questions</td><td>How you help, honestly, with no promises</td></tr>
<tr><td>Speed</td><td>Slow sites lose phone visitors</td><td>Compressed photos, light pages, fast hosting</td></tr>
</tbody>
</table>

<h2>Pages a roofing website needs</h2>
<ul>
<li><strong>Home:</strong> the four answers above, your main services, proof and a form.</li>
<li><strong>Roof replacement:</strong> your most important page. Process step by step, timeline, materials, what changes the price, warranty, financing, photos and reviews.</li>
<li><strong>Roof repair:</strong> with emergency and tarping details if you offer them.</li>
<li><strong>Storm and hail damage:</strong> what to check from the ground, what your inspection includes, how you work with adjusters.</li>
<li><strong>A page per roof type you install:</strong> shingle, metal, flat and low-slope, tile.</li>
<li><strong>Inspections</strong>, including for home sales if you do them.</li>
<li><strong>Town pages</strong> for your strongest areas.</li>
<li><strong>About:</strong> who owns it, how long you've been around, your crew, license and insurance.</li>
<li><strong>Projects and reviews.</strong></li>
<li><strong>Contact</strong> with your service area listed.</li>
</ul>
<p>Which searches each page should target is in our <a href="/guides/roofing-seo-keywords">roofing SEO keywords guide</a>. What a site like this costs, by route, is in <a href="/guides/roofing-website-cost">how much a roofing website costs</a>.</p>

<h2>Photos: where roofers can win</h2>
<p>Stock photos of smiling families and generic shingles are the fastest way to look like every other roofer, or like a lead-gen site. Your own photos are your edge: drone shots of finished roofs, before-and-after pairs from the same angle, rotted decking you found and replaced, clean flashing, the crew working safely, the trailer and dumpster with your name on them. If your crews already shoot every job in CompanyCam, you have a gallery waiting. Resize photos before uploading: full-size drone images are a common reason roofing sites load slowly. Ask homeowners before showing their house and keep house numbers out of frame. Our <a href="/guides/roofing-before-and-after-photos">before-and-after photo guide</a> has a shot list.</p>

<h2>Financing and insurance information, written carefully</h2>
<p><strong>Financing:</strong> if you offer it through a lender, say so on the replacement page and the home page, with a plain explanation of how to apply and that approval depends on the lender. Don't advertise rates or "zero down" terms you can't guarantee for every customer, and check any rules your lender gives you about how to advertise their program.</p>
<p><strong>Insurance:</strong> homeowners after a storm want to know how a claim works with you. Explain what you do (inspect, document damage with photos, meet the adjuster if the homeowner wants) and what the homeowner does. Never promise insurance will pay for a new roof, never suggest you'll cover or waive a deductible, and check your state's rules on contractors and insurance claims before you publish anything about it. An honest, calm page here earns more trust than any "Free Roof!" banner.</p>

<h2>The quote form: short, fast and answered</h2>
<p>Ask only what you need to call back: name, phone, address or town, what's going on, and an optional photo upload (a photo of the ceiling stain tells you a lot). Every extra field loses people. Then make sure someone responds fast. A homeowner who fills out three roofers' forms usually goes with whoever calls first. An automatic text confirming you got the request, and a <a href="/marketing/roofing/missed-call-text-back">missed-call text-back</a> for calls you can't take from a roof, keep the lead warm until you can call.</p>

<h2>Reviews and credentials where people decide</h2>
<p>Most roofing sites hide reviews on one page nobody visits. Put two or three relevant Google reviews on each service page: hail repair reviews on the storm page, metal roof reviews on the metal page. Show your Google rating near the top. Put your license (if your state requires one), insurance, warranties and any manufacturer certification you actually hold in text on the replacement page and in the footer. Never add badges you don't hold.</p>

<h2>Speed and mobile</h2>
<p>Test your site on your own phone, on cell data, standing in your driveway. If it takes more than a few seconds to show anything, homeowners are leaving. The usual culprits on roofing sites: huge photos, auto-playing video, page builders loaded with plugins, chat widgets and pop-ups stacked on each other. Fix the photos first. Then remove anything that covers the phone number on a small screen.</p>

<h2>What the best roofing websites have in common</h2>
<p>People search "best roofing websites" for ideas. The roofing sites that get calls share traits you can grade yours on in ten minutes:</p>
<table>
<thead><tr><th>Question</th><th>Yes means</th></tr></thead>
<tbody>
<tr><td>Can I call within one tap on a phone?</td><td>Urgent visitors convert</td></tr>
<tr><td>Does the headline name the work and the towns?</td><td>Visitors know they're in the right place</td></tr>
<tr><td>Are all photos from real jobs?</td><td>You look like a real local company</td></tr>
<tr><td>Does each main job have its own page?</td><td>You can rank for each and answer its questions</td></tr>
<tr><td>Are reviews on the service pages?</td><td>Proof is where decisions happen</td></tr>
<tr><td>Are license, insurance and warranty in text?</td><td>Homeowners and AI assistants can find them</td></tr>
<tr><td>Is there an honest storm and insurance page?</td><td>You stand apart from storm chasers</td></tr>
<tr><td>Does the form take under a minute?</td><td>Fewer people quit halfway</td></tr>
</tbody>
</table>

<h2>Roofing website mistakes</h2>
<ul>
<li><strong>One "Services" page for everything.</strong> It can't rank for, or answer, each job.</li>
<li><strong>A phone number only in the footer or inside an image.</strong></li>
<li><strong>Stock photos.</strong> They look like every lead-gen site.</li>
<li><strong>"Free roof" or "insurance pays" claims.</strong> Attract the wrong customers and can break state rules.</li>
<li><strong>City-swap town pages.</strong> Google treats them as doorway pages.</li>
<li><strong>Not owning your domain.</strong> Make sure the domain is registered to your business, not your web designer.</li>
<li><strong>A beautiful site nobody updates.</strong> Last year's "storm season special" banner tells visitors nobody's home.</li>
</ul>

<h2>Build it yourself, hire a freelancer or hand it off</h2>
<table>
<thead><tr><th>Route</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Do-it-yourself builder</td><td>A new roofer on a tight budget who will write the pages</td><td>Your time, and sites that never get past the home page</td></tr>
<tr><td>Freelancer</td><td>A one-time build with a clear plan</td><td>Who updates it, and who owns the domain and logins</td></tr>
<tr><td>Agency or done-for-you service</td><td>Roofers who want the site, pages and updates handled</td><td>Long contracts and sites you can't take with you</td></tr>
</tbody>
</table>
<p>Prices for each route are in <a href="/guides/roofing-website-cost">our roofing website cost guide</a>. If your current site gets visitors but no calls, start with <a href="/guides/why-your-website-isnt-getting-leads">why your website isn't getting leads</a>.</p>

<h2>How we can do it for you</h2>
<p>We build and run roofing websites with everything above: service and town pages, real project galleries, a fast inspection form and reviews where they count, on a domain you own. It's {{PRICE:website}}. See <a href="/marketing/roofing/contractor-websites">roofing websites</a> for what's included, or run a ${AUDIT()}: the full report includes a homepage check.</p>`,
  faq: [
    ["What should a roofing website include?", "A tap-to-call number and short inspection form on every page, your own project photos, a page for each roofing job and your main towns, reviews on service pages, license, insurance and warranty details, honest financing and insurance claim information, and fast mobile loading."],
    ["What makes the best roofing websites?", "They're built for the phone: the work, the towns and the phone number on the first screen, real photos, a page per job, reviews where people decide and a form that takes under a minute. Design polish matters less than those."],
    ["Should a roofing website list prices?", "Ranges and what changes the price help homeowners decide to call. Exact prices need an inspection, and the page can say so."],
    ["Should I mention insurance claims on my roofing website?", "Yes, carefully. Explain how you help with the process, never promise insurance will pay or offer to cover a deductible, and check your state's rules on contractors and claims first."],
    ["How many pages does a roofing website need?", "Enough for each job you want more of plus your strongest towns: often 10 to 20 pages to start, including home, replacement, repair, storm damage, each roof type, inspections, a few town pages, about, projects and contact."],
    ["How much does a roofing website cost?", "It depends on the route, from a do-it-yourself builder to an agency. Our roofing website cost guide breaks down each one. Ours is included in our Starter package with hosting, edits and Google profile management."],
  ],
};

/** Guides served at /guides/<slug>. Same shape as every other guide (see app/lib/growth/index.ts, interface Guide). */
export const guides = [roofingSeo, roofingSeoKeywords, roofingGbp, roofingGbpVerification, roofingGbpSuspended, aeoForRoofers, roofingWebsiteDesign];

/** slug -> { topics: string[] }. Topics come from architecture.mjs (maps, reviews, crm, calls, booking, repeat, seo, trades). */
export const meta = {
  "roofing-seo": { topics: ["seo", "trades"] },
  "roofing-seo-keywords": { topics: ["seo", "trades"] },
  "roofing-google-business-profile": { topics: ["maps", "trades"] },
  "roofing-google-business-profile-verification": { topics: ["maps", "trades"] },
  "roofing-google-business-profile-suspended": { topics: ["maps", "trades"] },
  "aeo-for-roofers": { topics: ["seo", "trades"] },
  "best-roofing-websites": { topics: ["seo", "trades"] },
};
