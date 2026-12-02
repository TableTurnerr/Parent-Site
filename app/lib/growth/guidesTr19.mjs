// "<trade> marketing ideas" guides, family 5 (added 2026-12-01 from Google Search Console keyword work).
// Intent: a small-shop owner wants to know which marketing to do first. Ideas are RANKED BY COST PER BOOKED JOB with the
// math shown, not a list of 50 ideas. Sibling pages are linked, not repeated: /guides/deck-builder-seo covers project
// pages and material pages in depth; /guides/concrete-contractor-reputation-management covers the review system.
//
// 1. concrete-contractor-marketing-ideas: "concrete contractor marketing ideas" (also concrete company marketing,
//    how to get concrete jobs, concrete advertising ideas). Trade key: concrete-contractors.
// 2. deck-builder-marketing-ideas: "deck builder marketing ideas" (also deck company marketing, how to get deck jobs,
//    deck builder advertising). Trade key: deck-builders.
//
// Sources read 2026-12-01: Fixr cost guides (concrete driveway, stamped concrete patio, build a deck; dates of each guide
// noted in the text); LocaliQ home services search ad benchmarks (no concrete or deck category, so the "Construction &
// Contractors (General)" median is used and labelled as such); Google Local Services Ads requirements table (no concrete
// or deck builder category in the US list; "Carpenters" description mentions decking, "Foundations services" covers
// basements); Google Business Profile help (ranking, guidelines, review policy); Angi lead FAQ (charged when both sides
// show interest, matched with no more than five pros); Thumbtack help (you set a price per lead plus a weekly budget);
// Nextdoor free Business Page; Trex Find a TrexPro Builder page; ACI 306R-16 preview (cold weather = air temperature at or
// expected below 40°F during the protection period). Angi, HomeGuide and HomeAdvisor cost pages blocked automated reads,
// so no figures from them are used. No lead prices for Angi or Thumbtack are stated: examples use "say" assumptions.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources (read 2026-12-01)
const FIXR_DRIVE = (t = "Fixr's concrete driveway cost guide") => A("https://www.fixr.com/costs/concrete-driveway-paving", t);
const FIXR_PATIO = (t = "Fixr's stamped concrete patio guide") => A("https://www.fixr.com/costs/lay-stamped-concrete-patio", t);
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);
const LOCALIQ_HS = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const LSA_REQS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const RANK = (t = "Google says local results depend on relevance, distance and prominence") => A("https://support.google.com/business/answer/7091", t);
const GBP_RULES = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const REVIEW_POLICY = (t = "Google's review rules") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const ANGI_FAQ = (t = "Angi's lead FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const TT_PRICES = (t = "Thumbtack's help page on lead prices") => A("https://help.thumbtack.com/article/set-lead-prices", t);
const NEXTDOOR = (t = "Nextdoor's free Business Page") => A("https://business.nextdoor.com/en-us/getting-started/business-page", t);
const TREX_FIND = (t = "Trex's Find a TrexPro Builder page") => A("https://www.trex.com/find-a-builder", t);
const ACI_COLD = (t = "the American Concrete Institute's cold weather guide") => A("https://www.concrete.org/Portals/0/Files/PDF/Previews/306R-16_preview.pdf", t);

export const guidesTr19 = [
  // ---------------------------------------------------------------- 1. CONCRETE CONTRACTORS
  {
    slug: "concrete-contractor-marketing-ideas",
    path: "/guides/concrete-contractor-marketing-ideas",
    title: "Concrete Contractor Marketing Ideas, Ranked by Cost per Job",
    description: "Concrete contractor marketing ideas ranked by cost per booked job: Google profile, reviews, door hangers, referrals, Google Ads and lead sites, with the math.",
    h1: "Concrete contractor marketing ideas, ranked by what each booked job costs",
    lede: "The concrete contractor marketing ideas that cost the least per booked job are a complete Google Business Profile with a steady stream of reviews, answering every estimate call, and yard signs and door hangers around every pour. Google Ads and lead sites can work on driveways and patios, but only once you know your close rate. Below, each idea is ranked with the math, so you can redo it with your own numbers.",
    eyebrow: "Concrete marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your concrete leads really cost?",
    content: `
<div class="callout"><p><strong>Short version:</strong> concrete jobs are big, rare for any one household, and poured in plain view of the neighbors. That makes the cheapest marketing local and visible: your Google profile and reviews, a sign in the yard during the job, door hangers on the street, and referral partners like landscapers and pool builders. Paid ads come after. The real limit for most concrete shops is estimate time and pouring weather, so the ranking counts both.</p></div>

<p>Instead of 30 concrete contractor marketing ideas, here's a short list ranked by what each costs per job that actually gets poured. Start at the top and stop when your crew is booked.</p>

<h2>What is one concrete lead worth?</h2>
<p>${FIXR_DRIVE()} (updated January 2025) puts the national average for a new concrete driveway at $5,184, with most between $3,460 and $6,910. ${FIXR_PATIO()} (also January 2025) puts a 200-square-foot stamped patio at about $3,073 on average. Your market will be different, so use your own average job if you know it.</p>
<p>Say your average job is $5,000 and you win 1 in 3 estimates. Then every estimate call you answer is worth about $1,670 in expected sales. Say your gross margin is 25%: that's about $415 of profit riding on each call. One missed call a week is about $21,700 a year in profit walking to the next contractor on the map. Plug your own numbers into the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>
<p>There's a second cost most owners skip: estimate time. Say each estimate visit takes 1.5 hours with driving, and your time is worth $75 an hour. At a 1-in-3 close rate, you spend about $340 of your own time per booked job before anyone pays you. A cheap lead source that sends tire-kickers still costs you that time.</p>

<h2>Concrete contractor marketing ideas ranked by cost per booked job</h2>
<p>The table uses stated assumptions. Swap in your own, or run them through the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked job (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Google Business Profile + reviews</td><td>Free, 2-4 hours a month</td><td>Weeks to months</td><td>Near $0 in cash; your time only</td><td>Every shop, first</td></tr>
<tr><td>Answering every call / fast text-back</td><td>Free to a monthly tool fee</td><td>Day one</td><td>Saves jobs you already paid to attract</td><td>Crews that pour all day</td></tr>
<tr><td>Yard signs + door hangers around each pour</td><td>Say $60 printing + 2 labor hours per street</td><td>Days to weeks</td><td>Say 1 job per 3 streets: about $330</td><td>Driveways in neighborhoods built the same year</td></tr>
<tr><td>Referral partners</td><td>Your time, a thank-you</td><td>1-3 months</td><td>Low; partners send pre-sold customers</td><td>Patios, pool decks, slabs</td></tr>
<tr><td>Past customers (add-ons, sealing)</td><td>Free to a texting tool</td><td>Days</td><td>Near $0</td><td>Shops with stamped or decorative work</td></tr>
<tr><td>SEO service-and-town pages</td><td>Your time or an agency fee</td><td>3-9 months</td><td>Falls as pages age</td><td>Shops planning to grow for years</td></tr>
<tr><td>Google Ads (search)</td><td>Ad spend + management</td><td>Days</td><td>$165.67 a lead ÷ 25% close = about $663</td><td>Driveways and patios, not small repairs</td></tr>
<tr><td>Lead sites (Angi, Thumbtack)</td><td>Pay per lead</td><td>Days</td><td>Say $50 a lead ÷ 1 in 8 closed = $400, plus 8 estimate visits</td><td>Brand-new shops with no reviews yet</td></tr>
</tbody>
</table>
<p>The Google Ads figure is the median cost per lead for "Construction & Contractors (General)" in ${LOCALIQ_HS()}, campaigns from April 2024 to March 2025. LocaliQ has no concrete category, so treat it as a rough starting point. The lead site numbers are assumptions, not anyone's price list.</p>

<h2>1. Your Google Business Profile and reviews</h2>
<p>When someone types "concrete contractor near me", "driveway replacement" or "stamped concrete patio", the map shows first, and ${RANK()}. You control relevance (the right category, every service listed: driveways, patios, sidewalks, slabs, garage floors, stamped and colored work, removal) and prominence (reviews and photos).</p>
<p>The photos that sell concrete are not just the shiny finished patio. Homeowners worry about cracking and drainage, so show what they'll never see later: compacted base, forms, rebar or wire mesh, and the slope toward the street.</p>
<p><strong>The review gap math.</strong> Say the top contractor in your map pack has 61 reviews and you have 18. You need 61 - 18 + 1 = 44 more to pass them. If you pour 12 jobs a month and 40% of customers leave a review when asked, that's about 5 a month, so roughly 9 months. To lift a 4.3 rating on 18 reviews to 4.6, you need 14 five-star reviews in a row: (4.3 × 18 + 5 × 14) ÷ 32 = 4.61. Run yours in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>
<p>Ask at the right moment. Right after the pour, the customer is staring at wet concrete they can't touch. Ask when the forms are off and they're walking or parking on it for the first time. Ask everyone, and never offer a discount for a review (${REVIEW_POLICY()}). The full system, including replies to "it cracked" reviews, is in ${A("/guides/concrete-contractor-reputation-management", "concrete contractor reputation management")}, and the word-for-word asks are in ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "how to get Google reviews for concrete contractors")}. For the profile setup itself, use the ${A("/guides/google-business-profile-for-concrete-contractors", "Google Business Profile checklist for concrete contractors")}. Keep your real business name: ${GBP_RULES()} don't allow keyword-stuffed names.</p>

<h2>2. Answer every estimate call (or text back in minutes)</h2>
<p>You can't walk off a truck of ready-mix to take a call, and that's when leads get lost. The fixes, cheapest first:</p>
<ul>
<li>A missed-call text that goes out automatically: "Sorry we missed you, we're on a pour. What's the project and the address?"</li>
<li>An answering service or AI answering for overflow. Compare the real costs in ${A("/guides/concrete-contractor-answering-service-cost", "what an answering service costs a concrete contractor")}.</li>
</ul>
<p>Ask three qualifying questions on every call: what's being poured (driveway, patio, slab, repair), rough size, and timing. It cuts wasted estimate trips, which at the numbers above are worth about $112 each.</p>

<h2>3. Yard signs, door hangers and the "same-age street" effect</h2>
<p>Houses on the same street were often built the same year, so their driveways crack and settle around the same time. When you pour one, the neighbors watch the whole job: tear-out, forms, the truck, the finish. That's a live demo.</p>
<ul>
<li>Put a yard sign up the day you form, with the customer's OK, and leave it up a week after.</li>
<li>Drop door hangers on 20-30 houses either side: "We're replacing the driveway at 412 Oak this week. Ask us for a quote while we're on your street."</li>
<li>Letter the truck with your name, phone and "Driveways • Patios • Stamped". Keep it readable at a stoplight.</li>
</ul>
<p>The cost math: say 250 hangers cost $60 to print and a laborer spends 2 hours at $25 an hour. That's about $110 a street. If one street in three turns into a job, you're near $330 per booked job, and those jobs come with a neighbor's recommendation built in.</p>

<h2>4. Referral partners who see concrete work first</h2>
<p>Plenty of concrete jobs start inside someone else's project:</p>
<ul>
<li><strong>Landscapers and hardscapers</strong> who don't pour: patios, walkways, pads for fire pits.</li>
<li><strong>Pool builders</strong>: pool decks and coping surrounds.</li>
<li><strong>Shed, carport and hot tub dealers</strong>: many of their sales need a level pad first.</li>
<li><strong>Realtors and property managers</strong>: trip-hazard sidewalks and failed driveway repairs before a sale.</li>
</ul>
<p>Bring photos and a promise to call their customer back the same day. Pre-sold customers cut your estimate time per job.</p>

<h2>5. Past customers and seasonal campaigns</h2>
<p>Few homeowners need two driveways. But past customers still matter: they add a patio, a walkway, steps, or a pad for a shed. If you do stamped or decorative work that needs resealing, that's repeat work on a schedule. Text your past customers twice a year, and ask each one for a Google review if they haven't left one.</p>
<p>Plan around the weather. In cold states, pouring slows when temperatures drop: ${ACI_COLD()} treats concrete work as cold weather when the air is at or expected below 40°F during the protection period. Use the slow months for reviews and pages, and send a "book your spring pour" message to past customers and old quotes in late winter.</p>

<h2>6. Google Ads, Local Services Ads and SEO</h2>
<p><strong>Local Services Ads:</strong> ${LSA_REQS()} for the US had no concrete contractor category when we checked in December 2026. Its "Foundations services" category is for installing, raising, repairing and waterproofing foundations, basements and crawl spaces, so it only fits if that's work you actually do. Don't plan on Local Services Ads for flatwork.</p>
<p><strong>Google Ads:</strong> search ads work for high-value searches like "driveway replacement [city]" or "stamped concrete patio". At a $5,000 job, the $663 cost per booked job in the table is about 13% of the ticket. On a small sidewalk repair it's a loss. Bid on driveway and patio terms, add negative keywords like "DIY" and "calculator", and send clicks to a page about that exact job.</p>
<p><strong>SEO:</strong> a page for each service and each town where you pour often, with photos from real jobs there. Slow, but no fee per lead. See ${A("/guides/how-to-rank-higher-on-google-maps-for-concrete-contractors", "how to rank higher on Google Maps for concrete contractors")} for the map side.</p>

<h2>7. Nextdoor, Facebook groups and lead sites</h2>
<p>Neighborhood groups are full of "who did your driveway?" threads, and ${NEXTDOOR()} lets neighbors recommend you.</p>
<p>${ANGI_FAQ()} says each request is matched with no more than five pros and you're charged when both you and the homeowner show interest. ${TT_PRICES()} explains that you set the price per lead and a weekly budget. Useful when you're new; the catch is more estimate visits per job.</p>

<h2>A 30/60/90-day plan for a 1-3 crew concrete shop</h2>
<table>
<thead><tr><th>When</th><th>What to do</th><th>Number to track</th></tr></thead>
<tbody>
<tr><td>Days 1-30</td><td>Fix your Google profile (services, service area, 20+ job photos including prep). Turn on missed-call text-back. Text every past customer for a review. Order yard signs and door hangers.</td><td>Calls answered, new reviews</td></tr>
<tr><td>Days 31-60</td><td>Sign and hang every street you pour on. Visit three referral partners. Write pages for your top two services and top town.</td><td>Estimates booked per source</td></tr>
<tr><td>Days 61-90</td><td>If your crew still has open days, test Google Ads on driveway and patio terms with a fixed monthly budget. Keep it only if cost per booked job beats your limit.</td><td>Cost per booked job, close rate</td></tr>
</tbody>
</table>
<p><strong>Break-even check:</strong> say you spend $1,500 a month on ads. At a $5,000 average job and 25% gross margin, each job leaves $1,250, so you need 1.2 extra jobs a month to break even. If you can't trace at least that many, stop and move the money up the list.</p>

<h2>Where we fit</h2>
<p>We help concrete contractors with the top of this list: the Google profile, review requests that go to your Google page after every job, and missed-call text-back so a call during a pour doesn't go to the next contractor. You own your profile; we manage it. Packages start at {{PRICE:from}} with no contract. If you'd rather do it yourself, the steps above work without us. See ${A("/marketing/concrete-contractors", "marketing for concrete contractors")} or call (332) 333-1008 to talk to an owner.</p>`,
    faq: [
      ["What is the best marketing for a concrete contractor?", "A complete Google Business Profile with steady reviews, answering every estimate call, and yard signs plus door hangers around every pour. They cost the least per booked job. Add Google Ads only once you know your close rate and average job."],
      ["How do concrete contractors get more jobs?", "Work the street you're already on with signs and door hangers, ask every customer for a Google review when they first drive or walk on the finished concrete, and build referrals with landscapers, pool builders and shed dealers. Answer or text back every call within minutes."],
      ["Are concrete contractors eligible for Google Local Services Ads?", "Google's US category list had no concrete contractor category when we checked in December 2026. Its Foundations services category is for foundation, basement and crawl space repair and waterproofing, so it only fits if you do that work. Check Google's list for your area before planning around it."],
      ["Is Angi or Thumbtack worth it for concrete work?", "They can help a new shop with no reviews get its first jobs. Angi matches each request with no more than five pros, and Thumbtack charges a per-lead price you set. The hidden cost is estimate visits, so track how many visits each booked job takes."],
      ["How much should a concrete contractor spend on marketing?", "Work backward from profit per job. At a 5,000 dollar average job and 25 percent margin, each job leaves about 1,250 dollars, so 1,500 dollars a month in ads needs just over one extra job to break even. Use your own numbers."],
      ["When should a concrete contractor market?", "Before the busy season. In cold states, use winter to collect reviews, write pages and reach past customers and old quotes, so spring estimates are booked before the first warm week."],
    ],
  },

  // ---------------------------------------------------------------- 2. DECK BUILDERS
  {
    slug: "deck-builder-marketing-ideas",
    path: "/guides/deck-builder-marketing-ideas",
    title: "Deck Builder Marketing Ideas: What Each Booked Deck Costs",
    description: "Deck builder marketing ideas ranked by cost per booked deck: past customers, reviews, partners, job-site signs, Google Ads and lead sites, with the math.",
    h1: "Deck builder marketing ideas: what each booked deck really costs you",
    lede: "For most deck builders, the cheapest booked decks come from past customers, referrals, a Google profile full of finished decks and reviews, and being visible in late winter when homeowners plan. Deck jobs are big enough that paid ads can pay off, but your real limit is design and consult time, so the best marketing sends fewer, better-fit leads. Below, each idea is ranked with math you can redo.",
    eyebrow: "Deck marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your deck leads really cost?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a deck is a big, planned purchase. Homeowners research for weeks, look at photos, check reviews and ask neighbors before they call. So judge deck builder marketing ideas on two costs: money and consult hours per booked deck. Past customers, referral partners, your Google profile and reviews win on both. Google Ads can work on new builds. Shared lead sites usually lose on hours.</p></div>

<p>This is a short list ranked by what each idea costs per deck that gets built. The website side (project and material pages) is covered in ${A("/guides/deck-builder-seo", "SEO for deck builders")}; this page is about where your time and money go first.</p>

<h2>What is one deck lead worth?</h2>
<p>${FIXR_DECK()} (last updated January 2023) puts the average at about $14,000 for a 320-square-foot composite deck with railings, with most projects between $9,000 and $20,000. Prices have moved since then, so use your own average contract if you have it.</p>
<p>Say your average deck is $14,000 and you win 1 in 3 consultations. Each consult call you answer is then worth about $4,670 in expected sales. Say your gross margin is 30%: that's about $1,400 of profit per answered call. Miss two of those calls a month and, over a year, you've handed a competitor about $34,000 in profit. Check your own numbers with the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>
<p>Now the cost most builders don't count: a consult is a site visit, measuring, a design and a written proposal. Say that's 4 hours all in, and your time is worth $75 an hour, so $300 a proposal. At 1 in 3, you spend about $900 of your own time per booked deck. At 1 in 8, it's $2,400. Close rate matters more than lead count.</p>

<h2>Deck builder marketing ideas ranked by cost per booked deck</h2>
<p>Swap these assumptions for yours, or use the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>
<table>
<thead><tr><th>Channel</th><th>Rough cost</th><th>How fast</th><th>Cost per booked deck (assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Past customers (repairs, staining, add-ons, referrals)</td><td>Free to a texting tool</td><td>Days</td><td>Near $0; high close rate</td><td>Any builder with 3+ years of jobs</td></tr>
<tr><td>Google Business Profile + reviews</td><td>Free, 2-4 hours a month</td><td>Weeks to months</td><td>Near $0 in cash</td><td>Every builder, first</td></tr>
<tr><td>Answering every call / fast text-back</td><td>Free to a monthly fee</td><td>Day one</td><td>Saves the $4,000+ calls above</td><td>Owners who are on the tools</td></tr>
<tr><td>Referral partners</td><td>Your time</td><td>1-3 months</td><td>Low; partners pre-sell you</td><td>Builders with a style to show</td></tr>
<tr><td>Job-site sign + door hangers</td><td>Say $80 per build</td><td>Weeks</td><td>Say 1 deck per 5 builds: $400</td><td>Subdivisions with similar backyards</td></tr>
<tr><td>Manufacturer builder locators</td><td>Program requirements vary</td><td>Weeks</td><td>Low; buyer chose the material</td><td>Certified composite installers</td></tr>
<tr><td>Google Ads (search)</td><td>Ad spend + management</td><td>Days</td><td>$165.67 a lead ÷ 20% close = about $828 + 5 consults</td><td>New builds and replacements</td></tr>
<tr><td>Lead sites (Angi, Thumbtack)</td><td>Pay per lead</td><td>Days</td><td>Say $75 a lead ÷ 1 in 10 = $750 + 10 consults (40 hours)</td><td>New builders with no reviews</td></tr>
</tbody>
</table>
<p>Where the Google Ads row comes from: ${LOCALIQ_HS()} don't break out decks, so the $165.67 is their median for the broader "Construction & Contractors (General)" group (campaigns from April 2024 to March 2025). Deck searches in your town could cost more or less. The $75 lead price and 1-in-10 close rate are made-up round numbers to show the math.</p>

<h2>1. Past customers: the cheapest decks you'll ever book</h2>
<p>A deck isn't a one-time relationship. Wood decks need cleaning and restaining. Older decks need board or railing repairs. Happy customers add a pergola, lighting, a privacy screen or stairs to a lower patio.</p>
<ul>
<li>Send a spring message every year: "Time to check the deck. Want us to look at boards, railings and stain before summer?"</li>
<li>Ask every past customer for a Google review if they haven't left one. If you've built 150 decks in five years and a quarter of those owners leave a review, that's about 37 reviews you already earned.</li>
<li>Ask for referrals at the moment they're proudest: the first weekend they host on it.</li>
</ul>

<h2>2. Your Google Business Profile and reviews</h2>
<p>Homeowners search "deck builders near me", "composite deck installation", "deck replacement" and "deck repair near me", and ${RANK()}. List every service you really do: new decks, composite, wood, railings, stairs, covered decks, pergolas, repair, replacement, staining. Add photos of each finished deck: a wide shot with the house, the stairs and railing details, and the framing and footings before the boards go on. Framing photos answer the homeowner's real fear, which is a deck that isn't safe.</p>
<p><strong>The review gap math.</strong> Say the top builder in your map pack has 74 reviews and you have 26. You need 74 - 26 + 1 = 49 more. If you finish 5 decks a month in season and half of those customers leave a review, that's 2.5 a month, or about 20 months. That's too slow, which is why past customers and smaller jobs (repairs, staining) matter: they add review volume without needing more new builds. To raise a 4.4 rating on those 26 reviews to 4.7, you need 26 five-star reviews in a row: (4.4 × 26 + 5 × 26) ÷ 52 = 4.7. Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>
<p>Ask at the final walkthrough, while the customer is standing on the finished deck, and send the link by text the same day. Ask every customer, never pay or discount for reviews (${REVIEW_POLICY()}), and keep your profile name your real business name per ${GBP_RULES()}. For word-for-word scripts, see ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get Google reviews for deck builders")}, and for the profile itself, the ${A("/guides/google-business-profile-for-deck-builders", "Google Business Profile guide for deck builders")}.</p>

<h2>3. Answer the phone in planning season</h2>
<p>Deck calls bunch up. Homeowners plan in late winter, then call in the first warm weeks, right when you're busiest. A homeowner who books a consult with the first builder who answers may stop calling around.</p>
<ul>
<li>Turn on a missed-call text: "Thanks for calling. We're on a build. What are you thinking: new deck, replacement or repair? What's the address?"</li>
<li>Book consults straight from the call or text, with a short list of questions: size, material, height off the ground, HOA, timeline, budget range.</li>
<li>For overflow, compare options in ${A("/guides/deck-builder-answering-service-cost", "what an answering service costs a deck builder")}.</li>
</ul>
<p>Those questions protect your consult hours: a budget that can't fit the deck is better found on the phone than after a four-hour design.</p>

<h2>4. Referral partners and manufacturer locators</h2>
<p>Deck jobs often begin in someone else's conversation. Partners worth a coffee:</p>
<ul>
<li><strong>Landscapers and patio installers</strong> who don't build decks.</li>
<li><strong>Pool and hot tub dealers</strong>: a hot tub needs a deck or pad that can hold it.</li>
<li><strong>Home inspectors and realtors</strong>: failing decks show up in inspections before a sale.</li>
<li><strong>Lumberyards and decking suppliers</strong>: they get asked "who do you recommend?" every day.</li>
</ul>
<p>If you install a composite brand, look at its builder program. ${TREX_FIND()} lets homeowners search for certified builders near them. Those buyers have already picked the material. Each program has its own requirements.</p>

<h2>5. Job-site signs and the backyard audience</h2>
<p>A deck build takes days to weeks, and neighbors notice. In subdivisions with matching backyards, one deck often starts a chain: the neighbor wants the same thing. Put a sign out front for the whole build (with the customer's OK), and leave door hangers on nearby homes: "We're building a composite deck at 18 Maple this month. Ask us what one would look like on your house." Say signs and hangers cost $80 per build and one build in five leads to another deck: about $400 a booked deck, from a customer who has seen your work up close.</p>

<h2>6. Google Ads, Local Services Ads and SEO</h2>
<p><strong>Local Services Ads:</strong> ${LSA_REQS()} for the US had no deck builder category when we checked in December 2026. Its "Carpenters" category description mentions decking, so some builders may be able to sign up under it. Check in the setup whether your services and area show up; Google decides who's eligible.</p>
<p><strong>Google Ads:</strong> deck jobs can carry ad costs. At $828 per booked deck from the table, that's about 6% of a $14,000 job. The catch is consult time: at a 20% close rate you run five consults per deck. Bid on build and replacement terms with your towns, add negative keywords like "DIY", "plans" and "kit", and run ads from late winter through spring, when people plan. Cut spend once your build calendar is full.</p>
<p><strong>SEO:</strong> project pages and material pages work, but they're covered in ${A("/guides/deck-builder-seo", "SEO for deck builders")}. For the map side, see ${A("/guides/how-to-rank-higher-on-google-maps-for-deck-builders", "how to rank higher on Google Maps for deck builders")}.</p>

<h2>7. Nextdoor, Facebook and lead sites</h2>
<p>${NEXTDOOR()} is free, lets neighbors recommend you, and lets you post updates. Post a finished deck from that neighborhood, not a stock photo. Local Facebook groups work the same way: when someone asks "who built your deck?", a past customer tagging you is worth more than any post you write.</p>
<p>On Angi, a homeowner's request goes to up to five pros, and you're charged once you and the homeowner both show interest (see ${ANGI_FAQ()}). On Thumbtack you pick what you'll pay per lead and cap your weekly spend (see ${TT_PRICES()}). They can fill a new builder's calendar. For an established builder, ten consults per deck is 40 hours you could spend building.</p>

<h2>A 30/60/90-day plan for a small deck company</h2>
<p>Start this in late fall or winter if you can, so it's working before planning season.</p>
<table>
<thead><tr><th>When</th><th>What to do</th><th>Number to track</th></tr></thead>
<tbody>
<tr><td>Days 1-30</td><td>Text every past customer: review request plus a spring deck check offer. Fix your Google profile (every service, framing and finished photos). Turn on missed-call text-back and a consult questionnaire.</td><td>New reviews, repair and staining jobs booked</td></tr>
<tr><td>Days 31-60</td><td>Meet four referral partners. Join your decking brand's locator if you qualify. Sign every build and door-hang the street.</td><td>Consults per source, close rate</td></tr>
<tr><td>Days 61-90</td><td>If spring slots are still open, run Google Ads on build and replacement terms with a fixed budget. Stop when the calendar fills.</td><td>Cost per booked deck, consult hours per deck</td></tr>
</tbody>
</table>
<p><strong>Break-even check:</strong> say you spend $2,000 a month on ads. At a $14,000 deck and 30% gross margin, one deck leaves $4,200, so less than half a deck a month pays for the ads. Hours and season are the real limits, so pick channels that send homeowners who already like your style.</p>

<h2>Where we fit</h2>
<p>We set up the cheap end of this list for deck builders: review requests to your Google page after every build, a spring campaign to past customers, missed-call text-back during builds, and Google Business Profile management (you own it, we manage it). Packages start at {{PRICE:from}}, and the version with past-customer campaigns costs {{PRICE:crm}}. If you have the time to do it yourself, everything above works without us. See ${A("/marketing/deck-builders", "marketing for deck builders")} or call (332) 333-1008 to talk to an owner.</p>`,
    faq: [
      ["What is the best marketing for a deck builder?", "Past customers, referrals and a Google Business Profile with photos of finished decks and steady reviews. They cost the least per booked deck and send homeowners who already trust you, which saves consult time."],
      ["How do deck builders get more leads?", "Text past customers every spring about repairs, staining and add-ons, ask every customer for a Google review at the final walkthrough, put a sign out during every build, and be easy to reach in late winter and early spring when homeowners plan."],
      ["Are deck builders eligible for Google Local Services Ads?", "Google's US list had no deck builder category when we checked in December 2026, but its Carpenters category description mentions decking. Check during setup whether your services and area appear; Google decides eligibility."],
      ["Is Angi or Thumbtack worth it for deck builders?", "For a new builder with no reviews, they can fill the calendar. For an established builder, shared leads often mean many consults per booked deck. Count your consult hours, not just the lead price, before deciding."],
      ["How much should a deck builder spend on marketing?", "Work backward from profit per deck. At a 14,000 dollar deck and 30 percent margin, one deck leaves about 4,200 dollars, so a 2,000 dollar monthly ad budget needs less than half a deck to break even. Your real limit is consult time and build capacity."],
      ["When should deck builders advertise?", "Late winter through spring, when homeowners plan and call. Use fall and winter to collect reviews, add finished-deck photos and line up partners, so you're visible before the first warm weeks."],
    ],
  },
];
