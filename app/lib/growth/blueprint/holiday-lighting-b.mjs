// Holiday lighting "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint families
// (roofing-b.mjs: roofing-leads-without-angi, roofing-marketing-budget; roofing-d.mjs: roofing-marketing-ideas,
// chatgpt-recommend-roofing-company), rewritten for Christmas and holiday light installers: a short season, a fixed
// install window, lights that are leased or stored, and customers who rebook every year.
//
// Queries targeted and intent:
// 1. holiday-lighting-leads-without-angi: "christmas light installation leads", "holiday lighting leads without Angi",
//    "is Thumbtack worth it for christmas light installers", "how to get christmas light customers". Intent: an installer
//    paying for shared leads wants cheaper sources. Angle: cost per booked install against what a customer who rebooks
//    is worth over several seasons; Local Services Ads has no holiday lighting category.
// 2. holiday-lighting-marketing-ideas: "christmas light business marketing ideas", "how to market a holiday lighting
//    business", "christmas light installation advertising". Intent: an owner wants ideas that book installs, ranked.
//    Angle: ranked by cost per booked install, built on the trade's own assets (lit houses, takedown visits, rebooking).
// 3. holiday-lighting-marketing-budget: "holiday lighting marketing budget", "how much to spend on marketing christmas
//    light business". Intent: a number and a way to check it. Angle: work back from the season goal, subtract
//    rebooking customers, and spend inside a ten-week window. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-holiday-lighting-company: "does chatgpt recommend christmas light installers", "AI search holiday
//    lighting company". Intent: an owner wants to know if AI assistants name them and what to fix. 5-prompt self-test.
//
// Sources read 2026-12-02 (WebFetch): Fixr Christmas light installation cost page (updated Jan 31, 2025: $250-$650 typical,
// $450 average for a 1,500 sq ft home, $2-$5 per linear foot, $3.50-$6 on high roofs, removal $125-$350 and usually
// included, permanent lighting about $3,000-$3,500); Jobber Academy "How to start a Christmas light business" (Oct 24,
// 2024, modified Oct 2025: Revive Services minimum $495 and average about $1,000, ~150 ft of lights per house, start
// marketing late October or when it turns cold, lawn signs, referrals, repeat-client discounts, commercial accounts);
// Google Local Services Ads category list (support.google.com/localservices/answer/6224841: no holiday or lighting
// category); Google Business Profile guidelines (answer/3038177: seasonal hours, "temporarily closed" off-season, name
// rules, hide home address); Angi pro FAQ (a request is matched with no more than five pros; fees vary by task,
// location and demand); LocaliQ home-services search benchmarks (median CPL $90.92, landscaping $117.92, electricians
// $93.69, 3,211 campaigns April 2024 to March 2025, no holiday lighting line); BrightLocal Local Consumer Review Survey
// (Feb 11, 2026: 97% read reviews, AI for local recommendations 45% vs 6%, 82% read AI review summaries); OpenAI
// "ChatGPT search" help page. Reused with links from roofing-d.mjs (read 2026-12-01/02): Google's AI features page,
// local ranking page and review policy.
// Left out as unverifiable: any holiday-lighting lead price on Angi, Thumbtack or Yelp (not published; written as
// labeled examples), any industry rebooking rate, any survey of what holiday lighting companies spend on marketing,
// any search-ad CPL specific to holiday lighting, door hanger and sign printing prices (written as "say" examples).
// HomeAdvisor and Angi cost pages and Thumbtack's lead price page returned 403 or empty.
// Example inputs match app/lib/trade-presets.ts: $1,500 average install, 25 calls a week, 40% close, October rush x3.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Trade sources (read 2026-12-02)
const FIXR = (t = "Fixr's Christmas light installation cost page") => A("https://www.fixr.com/costs/christmas-light-installation", t);
const JOBBER = (t = "Jobber Academy's guide to starting a Christmas light business") => A("https://www.getjobber.com/academy/holiday-lighting/how-to-start-christmas-light-business/", t);
const LSA_CATS = (t = "Google's list of Local Services Ads categories") => A("https://support.google.com/localservices/answer/6224841?hl=en", t);
const ANGI_FAQ = (t = "Angi's pro FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
// Google and AI sources
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Holiday lighting leads without Angi
  {
    slug: "holiday-lighting-leads-without-angi",
    path: "/guides/holiday-lighting-leads-without-angi",
    title: "Holiday Lighting Leads Without Angi or Thumbtack: The Math",
    description: "Where Christmas light installers get leads without Angi or Thumbtack: past customers, referrals, lit-house signs, Google and ads, ranked by cost per install.",
    h1: "Holiday lighting leads without Angi or Thumbtack: judge every source by cost per booked install",
    lede: "You can fill a holiday lighting calendar without Angi or Thumbtack from last year's customers, referrals, signs on houses you've lit, your Google Maps listing and Google search ads. Compare them by cost per booked install, not cost per lead. Then remember what makes this trade different: a customer who rebooks every year is worth several seasons, so the first booking is the only one you pay to win.",
    eyebrow: "Holiday lighting leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what each lead source really costs you per install?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per booked install = cost per lead ÷ the share of those leads that book. With example numbers, a $40 shared lead that books 10% of the time costs $400 an install, while a lead from your own Google listing can cost under $200. Google Local Services Ads has no holiday lighting category, so it isn't the usual escape route here. The cheapest installs come from people who have seen your work: last year's customers, their neighbors, and anyone who drove past a house you lit.</p></div>

<p>If you install Christmas lights and buy leads from Angi or Thumbtack, you know the pattern: a request comes in during October, you call within minutes, and the homeowner already has three quotes and wants the lowest one. This page doesn't explain how the lead sites bill (see our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}). It gives you one number to compare every source on, and one more number most installers forget.</p>

<h2>How do you work out cost per booked install?</h2>
<p>The invoice shows cost per lead. That's the wrong number to judge by, because a homeowner who was sent to five installers books far less often than one who called you directly.</p>
<div class="callout"><p><strong>The formula:</strong> cost per booked install = cost per lead ÷ (share of leads that get a quote × share of quotes that book).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $40 a lead. Of 100 leads, 50 take a quote (50%), and 10 of those book (20% of quotes). That's 10 installs from 100 leads, a 10% lead-to-booked rate. $40 ÷ 0.10 = <strong>$400 per booked install</strong>. On an example $1,500 install, that's 27% of the first season's ticket gone before lights, clips or labor.</p></div>
<p>For a sense of real prices: ${FIXR()} (updated January 2025) puts a typical professional residential install at $250 to $650, $450 on average for a 1,500 sq ft home, and $2 to $5 per linear foot. ${JOBBER()} quotes one installer whose minimum job is $495 and whose average is about $1,000. Use your own average job in the math, not ours.</p>

<h2>Why the first booking is the only one you pay for</h2>
<p>Many holiday lighting companies lease the lights, store them, and take them down in January. A happy customer often just says "same again" next fall. That changes the math:</p>
<div class="callout"><p><strong>What a customer is worth:</strong> average install × the number of seasons they stay.</p>
<p><strong>Example numbers:</strong> if 70% of customers rebook each year, the average customer stays about 1 ÷ (1 − 0.70) = 3.3 seasons. At $1,500 an install, that's about <strong>$5,000</strong>. A $400 cost per booked install is 8% of that, not 27%.</p></div>
<p>So a shared lead can be fine for a new company with an empty list. The real question is whether those customers stay. Shared-lead customers who chose you on price may leave next year for whoever is $100 cheaper. Track rebooking by source and you'll know.</p>

<h2>Is Angi or Thumbtack worth it for Christmas light installers?</h2>
<p>Sometimes, early on. ${ANGI_FAQ()} says a homeowner's request is matched with no more than five pros, and that lead fees vary by task, location and demand. Neither site publishes a holiday lighting price, so ask for current terms in writing and run your own test.</p>
<p>Where shared leads make sense: you're in your first or second season, you can call back within five minutes every time in October, and you treat the sites as a bridge while you build a list of customers who rebook.</p>

<h2>What about Google Local Services Ads for holiday lighting?</h2>
<p>For most trades, Local Services Ads is the first alternative to Angi. ${LSA_CATS("Google's list of Local Services Ads categories")} (read December 2026) includes window cleaning, landscaping, electricians and roofers, but no holiday lighting or Christmas light category. If you also run a window cleaning or landscaping business, those ads bring leads for that work, not light installs. Don't list services you don't do to get around it.</p>
<p>That leaves Google search ads as the main pay-per-click option. ${LOCALIQ()} has no holiday lighting line; its median across all home services was $90.92 a lead (landscaping $117.92, electricians $93.69), from 3,211 campaigns between April 2024 and March 2025. Treat that as a rough guide only.</p>

<h2>Holiday lighting lead sources compared by cost per booked install</h2>
<p>The cost figures are from the sources named or marked as <strong>example numbers</strong>. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-booked rate</th><th>Cost per booked install</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / Thumbtack (shared)</td><td>Not published. Example: $40</td><td>10%</td><td>$40 ÷ 0.10 = $400</td><td>Up to four other pros on Angi</td></tr>
<tr><td>Google search ads</td><td>No holiday line; $90.92 home-services median (LocaliQ)</td><td>25%</td><td>$90.92 ÷ 0.25 = $364</td><td>Nobody, but they may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your yearly cost ÷ calls. Example: $6,000 ÷ 80 calls = $75</td><td>40%</td><td>$75 ÷ 0.40 = $188</td><td>Nobody</td></tr>
<tr><td>Signs on houses you've lit</td><td>Say $20 a sign</td><td>1 sign in 8 books a neighbor</td><td>$20 × 8 = $160</td><td>Nobody</td></tr>
<tr><td>Door hangers on streets you light</td><td>Say 1,000 hangers for $300; 0.5% call = 5 calls</td><td>40% of calls</td><td>$300 ÷ 2 installs = $150, plus your time</td><td>Nobody</td></tr>
<tr><td>Referrals</td><td>Example: a $50 credit per booked referral</td><td>Paid only when booked</td><td>$50</td><td>Nobody</td></tr>
<tr><td>Last year's customers</td><td>A few texts</td><td>Example: 65% rebook</td><td>Close to $0</td><td>Nobody, if you ask first</td></tr>
</tbody>
</table>
<p>Want this side by side with your own numbers? The ${A("/tools/cost-per-lead-calculator?trade=holiday-lighting", "cost per lead calculator, preloaded for holiday lighting")} does the division.</p>

<h2>Why your own lit houses beat any lead site</h2>
<p>Your product advertises itself every night from dusk until bedtime. Neighbors stop and look, and some of them knock on your customer's door to ask who did it. Use that:</p>
<ul>
<li><strong>A small sign in the yard</strong> with the customer's OK ("Lights by [your company]" and a phone number big enough to read from a car). ${JOBBER("Jobber Academy")} suggests a small discount for customers who allow one.</li>
<li><strong>Door hangers on the same street</strong> the week you install, while the lights are new.</li>
<li><strong>A referral credit</strong> toward next year's install when a neighbor books. Keep it the same for everyone. (A reward for a Google <em>review</em> is different: ${G_POLICY("Google doesn't allow it")}.)</li>
<li><strong>Photos at night</strong> on your Google profile and website. A homeowner comparing installers wants to see finished houses, not a clip-art snowflake.</li>
</ul>
<p>Your Google listing is where most of those neighbors end up, so its reviews matter. Ask right after install, when the lights look their best. Timing and scripts are in ${A("/guides/how-to-get-more-google-reviews-for-holiday-lighting", "how to get more Google reviews for holiday lighting")}, and the map side is in ${A("/guides/how-to-rank-higher-on-google-maps-for-holiday-lighting", "how to rank higher on Google Maps for holiday lighting")}.</p>

<h2>What about exclusive leads?</h2>
<p>Some sellers promise exclusive holiday lighting leads. The same formula tells you what to pay:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay per new customer × the share of those leads that book.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $300 per new customer and a seller's leads book 20% of the time, you can pay up to $300 × 0.20 = <strong>$60 a lead</strong>.</p></div>
<p>Ask in writing how the leads are generated, whether anyone else gets the same homeowner, and what counts as a bad lead. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} covers the trade-off.</p>

<h2>Where should an installer start if they quit lead sites?</h2>
<ol>
<li><strong>Text last year's customers in late summer</strong> to lock in their install date before anyone else calls them.</li>
<li><strong>Answer every call in October.</strong> Every source above is wasted if calls go to voicemail while you're on a ladder. See ${A("/guides/missed-call-cost-for-holiday-lighting-companies", "what a missed call costs a holiday lighting company")}.</li>
<li><strong>Follow up on every quote.</strong> Moving quote-to-booked from 20% to 25% cuts the cost per install of every source by a fifth.</li>
<li><strong>Put signs and hangers around every install,</strong> and ask for Google reviews the night the lights go on.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We handle the sources you own instead of renting: a managed Google Business Profile, Google review requests after every install, missed-call text-back, quote follow-ups and texts to last year's customers. Review requests are {{PRICE:reviews}}. If you use Jobber for scheduling, keep it; we connect to it directly, and most other job apps connect through Zapier or Make. See ${A("/marketing/holiday-lighting", "marketing for holiday lighting companies")}.</p>
`,
    faq: [
      ["How can a Christmas light installer get leads without Angi or Thumbtack?", "Start with last year's customers, referrals, signs and door hangers around houses you've lit, your Google Maps listing and website, and Google search ads. Compare them by cost per booked install, not cost per lead."],
      ["How do I calculate cost per booked install?", "Divide your cost per lead by the share of leads that book. Example: $40 a lead with 10 installs per 100 leads is $40 divided by 0.10, which is $400 per booked install."],
      ["Does Google Local Services Ads work for holiday lighting?", "Google's Local Services Ads category list has no holiday lighting or Christmas light category. Google search ads are the main pay-per-click option, and Google Maps is the main free one."],
      ["How much do holiday lighting leads cost on Angi?", "Angi doesn't publish a price. Its pro FAQ says fees vary by task, location and demand, and a request goes to no more than five pros. Get current terms in writing and test for one season."],
      ["Why does rebooking matter when comparing lead sources?", "Because a customer who rebooks every year is worth several seasons. Example: at a 70% rebook rate a customer stays about 3.3 seasons, so a $1,500 install is worth about $5,000. Track rebooking by lead source."],
      ["What is the cheapest source of holiday lighting customers?", "Usually last year's customers and the neighbors of houses you've lit, through signs, door hangers and referrals. Nobody else gets those leads, and they've already seen your work."],
    ],
  },

  // ---------------------------------------------------------------- 2. Holiday lighting marketing ideas
  {
    slug: "holiday-lighting-marketing-ideas",
    path: "/guides/holiday-lighting-marketing-ideas",
    title: "Holiday Lighting Marketing Ideas Ranked by Cost per Install",
    description: "Christmas light business marketing ideas ranked by what each install costs: rebooking texts, takedown visits, lit-house signs, reviews, ads, lead sites.",
    h1: "Holiday lighting marketing ideas, ranked by what each booked install costs you",
    lede: "The holiday lighting marketing ideas that cost least per booked install use what you already have: last year's customers, the takedown visit, signs and door hangers around houses you've lit, and a Google profile with fresh reviews and night photos. Answering every call in October comes right alongside them. Search ads and shared lead sites cost the most per install, so add them last.",
    eyebrow: "Holiday lighting marketing",
    readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want to see where your holiday lighting calls are leaking?",
    content: `
<div class="callout"><p><strong>Short version:</strong> judge every idea by cost per <em>booked</em> install, and remember that most of your season can be booked before an ad runs. Order of work: rebook last year's customers in late summer, sign next year at takedown, answer every October call, put signs and hangers around every install, ask for Google reviews the night the lights go on, pitch commercial accounts early, then pay for search ads, then lead sites.</p></div>

<h2>What is one booked install worth?</h2>
<p>Every idea below gets measured against this number. ${FIXR()} (January 2025) puts a typical residential install at $250 to $650, $450 on average for a 1,500 sq ft home, with high roofs at $3.50 to $6 a linear foot. ${JOBBER()} quotes an installer with a $495 minimum and an average job around $1,000. In the examples here we use <strong>$1,500</strong> as an example average install. Use yours.</p>
<p>Then multiply by the seasons a customer stays. If 70% of customers rebook (an example rate; track your own), the average customer stays about 3.3 seasons, so a $1,500 install is worth about $5,000. That's why the cheapest ideas are the ones that keep customers, not the ones that find strangers.</p>

<h2>Which holiday lighting marketing ideas cost least per install?</h2>
<p>All rates below are <strong>examples</strong>. Track your own for a season and redo the table.</p>
<table>
<thead><tr><th>Idea</th><th>Rough cost</th><th>Cost per booked install (example)</th><th>When</th></tr></thead>
<tbody>
<tr><td>Early-bird rebooking text to last year's customers</td><td>A few texts</td><td>Close to $0; 100 customers × 65% rebook = 65 installs</td><td>August</td></tr>
<tr><td>Sign next year at takedown</td><td>Five minutes at the door</td><td>$0, plus maybe a small early-sign discount</td><td>January</td></tr>
<tr><td>Answering every call in the rush</td><td>Your time, text-back or AI answering</td><td>Saves installs you already paid to attract</td><td>September to November</td></tr>
<tr><td>Yard sign on lit houses</td><td>Say $20 a sign</td><td>1 in 8 books a neighbor: $160</td><td>Install week</td></tr>
<tr><td>Referral credit toward next year</td><td>Say $50 per booked referral</td><td>$50</td><td>All season</td></tr>
<tr><td>Google profile, night photos, reviews</td><td>Free, an hour a week</td><td>Your time only</td><td>Year-round, heavy in fall</td></tr>
<tr><td>Door hangers on streets you light</td><td>Say $300 per 1,000</td><td>0.5% call, 40% book: $150</td><td>Install week</td></tr>
<tr><td>Commercial and HOA proposals</td><td>A site visit and a proposal</td><td>Low per dollar of work; bigger tickets</td><td>Summer</td></tr>
<tr><td>Google search ads</td><td>Pay per click</td><td>$90.92 home-services median (${LOCALIQ("LocaliQ")}); at 25% booked: $364</td><td>Late September to calendar full</td></tr>
<tr><td>Shared lead sites</td><td>Pay per lead</td><td>Example $40 at 10%: $400</td><td>Only to fill gaps</td></tr>
</tbody>
</table>
<p>Lead sites and paid sources get their own comparison in ${A("/guides/holiday-lighting-leads-without-angi", "holiday lighting leads without Angi or Thumbtack")}.</p>

<h2>How do you get last year's customers to rebook?</h2>
<p>This is the biggest lever in the trade, and most installers just wait for the phone. Three touches cover it:</p>
<ul>
<li><strong>At takedown in January:</strong> "Thanks for a great season. Want us to hold the same design and a November date for next year? You can change or cancel any time before October." A signed spot in January is a booked install with no marketing cost.</li>
<li><strong>Early-bird text in August:</strong> "Your lights are stored and ready. Reply YES to keep your install date, or tell us if you want to add the trees out front this year."</li>
<li><strong>A reminder in late September</strong> to anyone who hasn't answered, before other installers start knocking.</li>
</ul>
<div class="callout"><p><strong>Worked example (example numbers):</strong> 100 customers last season. Without asking, say 50 call back on their own. With the three touches, say 65 rebook. That's 15 extra installs × $1,500 = <strong>$22,500</strong> for a few texts, and 15 fewer slots to fill with ads.</p></div>
<p>${JOBBER("Jobber Academy")} also suggests a returning-customer discount. Whether you need one depends on your market; try the texts first.</p>

<h2>Does answering the phone really count as marketing?</h2>
<p>In October it does. Using the example numbers our free tools start with, say you get 25 calls a week, and three times that in the rush: 75. If 20% go unanswered while you're on a ladder, that's 15 a week. If 40% would have booked a $1,500 install: 15 × 0.40 × $1,500 = <strong>$9,000 a week</strong> going to whoever answered. Put your own numbers in the sibling guide on ${A("/guides/missed-call-cost-for-holiday-lighting-companies", "what a missed call costs a holiday lighting company")}, and plan the rush with the ${A("/guides/holiday-lighting-october-rush-playbook", "October rush playbook")}.</p>

<h2>Signs, door hangers and neighbors</h2>
<p>A lit house is a billboard that works every evening for six weeks. Ask each customer if you can leave a small sign up, and put door hangers on the street the week you install. Write your phone number large, and say "Holiday light installation, removal and storage" so neighbors know you handle the whole job. If a neighbor asks your crew who did it, the answer should be a card, not a shrug.</p>
<p>Neighborhood apps work the same way: one post with a night photo of a finished house in that neighborhood can do more than a paid ad, and costs nothing to try. Paid options are covered in ${A("/guides/facebook-and-nextdoor-ads-for-contractors", "Facebook and Nextdoor ads for contractors")}.</p>

<h2>How many Google reviews does a holiday lighting company need?</h2>
<p>${G_RANK("Google says")} local results are mainly based on relevance, distance and how well known a business is, and that more reviews and positive ratings can help. A simple target: pass the review count of the third installer in the map results for your town. Ask the night the lights go on, while the customer is standing in the yard looking at them, and send your direct Google review link by text. Never pay or discount for a review: that breaks ${G_POLICY()}.</p>
<p>Reviews can move fast. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days with the review requests we set up (${A("/results/presidential-roofing", "see the case study")}). The full playbook is in ${A("/guides/how-to-get-more-google-reviews-for-holiday-lighting", "how to get more Google reviews for holiday lighting")}.</p>
<p>One profile setting matters for a seasonal business. ${G_GUIDE()} let you mark a seasonal business "temporarily closed" in the off-season. If you take bookings in summer, think twice: a homeowner searching in August sees "closed". Keep hours you actually answer and say your install season in the description.</p>

<h2>Should a holiday lighting company go after commercial work?</h2>
<p>Yes, if you have the crew and equipment. Offices, shopping centers, restaurants and HOA entrances buy bigger displays, and ${JOBBER("Jobber Academy")} lists commercial and municipal contracts as a way to grow. Some set their budgets well before fall, so ask each property manager when theirs is set and pitch before then. One commercial account that renews every year can anchor a crew's schedule.</p>

<h2>What should a holiday lighting company do before next season?</h2>
<ol>
<li><strong>Takedown month:</strong> offer every customer next year's spot. Ask for a Google review if you missed it at install.</li>
<li><strong>Summer:</strong> fix your Google profile (category, service area, night photos, season in the description). Write a page for each service: residential install, roofline, trees, commercial, removal and storage. Send commercial proposals.</li>
<li><strong>August to October:</strong> rebooking texts, then signs and hangers on every install, then search ads only once calls are answered and quotes followed up.</li>
</ol>
<p>Not sure where you stand on Google right now? A ${A("/free-google-maps-audit", "free Google Maps audit")} shows where you appear in your towns and how your reviews compare with the installers above you.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. We set up the parts that slip when crews are on ladders: missed-call text-back with a texting AI that tries to book, AI answering that takes several calls at once, quote follow-ups, rebooking texts to last year's customers, Google review requests (Google only, no gating) and your Google profile. Plans start at {{PRICE:from}}. See ${A("/marketing/holiday-lighting", "marketing for holiday lighting companies")}.</p>
`,
    faq: [
      ["What is the cheapest holiday lighting marketing that works?", "Rebooking last year's customers. A text in August and an offer at January takedown cost almost nothing and can fill a large part of the calendar before any ad runs. Signs and door hangers around houses you've lit come next."],
      ["When should a Christmas light business start marketing?", "Rebooking starts at takedown in January and again in late summer. Commercial proposals go out in summer. Jobber Academy suggests starting general marketing by late October or when the weather turns cold; earlier is better if your calendar fills fast."],
      ["Do yard signs work for holiday lighting companies?", "Yes, with the customer's OK. A lit house draws attention every evening, and a small sign with a large phone number tells neighbors who did it. Track calls that mention the sign to see your own numbers."],
      ["Should a holiday lighting company mark its Google profile closed in the off-season?", "Google's guidelines allow a seasonal business to mark itself temporarily closed off-season. If you take bookings in summer, keeping hours you actually answer and stating your season in the description is usually better."],
      ["Are Google ads worth it for Christmas light installers?", "They can be, once calls are answered and quotes followed up. LocaliQ has no holiday lighting figure; its home-services median was $90.92 a lead. Run them from late September and turn them off when the calendar is full."],
      ["How do I get more referrals for my Christmas light business?", "Offer a credit toward next year's install when a referred neighbor books, keep it the same for everyone, and mention it at install and in your thank-you text. Signs on lit houses make referrals easier."],
    ],
  },

  // ---------------------------------------------------------------- 3. Holiday lighting marketing budget
  {
    slug: "holiday-lighting-marketing-budget",
    path: "/guides/holiday-lighting-marketing-budget",
    title: "Holiday Lighting Marketing Budget: How Much to Spend",
    description: "How much a Christmas light business should spend on marketing: work back from your season goal, subtract customers who rebook, and spend in a 10-week window.",
    h1: "How much should a holiday lighting company spend on marketing?",
    lede: "Build the budget from your season goal, not a percentage: revenue goal ÷ average install = installs, minus customers who rebook = new customers, ÷ close rate = quotes, ÷ quote rate = leads, × cost per lead = budget. In the worked example below, a $150,000 season needs 65 new customers and about $15,250 in marketing, roughly $235 per new customer. Raising rebooking is the cheapest way to shrink that number.",
    eyebrow: "Holiday lighting budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a holiday lighting budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> holiday lighting is different from year-round trades in three ways. Returning customers are a big share of revenue and cost almost nothing to win back. You have a fixed number of install days, so a lead you can't schedule is wasted money. And almost all the ad money goes out between late summer and the day your calendar fills. In the example, raising the close rate from 40% to 50% cuts the leads to buy by 35, and raising rebooking from 70% to 85% cuts them by 20.</p></div>

<p>We found no survey of what holiday lighting companies actually spend on marketing, so any percentage you read is a guess. General benchmarks across contractors are in ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page builds the number from your installs up.</p>

<h2>What does a percentage mean in dollars for a seasonal business?</h2>
<p>If you do want a sanity check, here's what common percentages mean per season. Because you earn most revenue in a few months, think per season, not per month.</p>
<table>
<thead><tr><th>Season revenue</th><th>5%</th><th>8%</th><th>12%</th></tr></thead>
<tbody>
<tr><td>$80,000</td><td>$4,000</td><td>$6,400</td><td>$9,600</td></tr>
<tr><td>$150,000</td><td>$7,500</td><td>$12,000</td><td>$18,000</td></tr>
<tr><td>$300,000</td><td>$15,000</td><td>$24,000</td><td>$36,000</td></tr>
</tbody>
</table>
<p>A company where most customers rebook can sit at the low end. A first-year company with no list may spend much more for a season or two.</p>

<h2>What counts as marketing spend for a Christmas light business?</h2>
<ul>
<li>Search ad spend and any management fees, and shared lead sites.</li>
<li>Website, hosting, and the tools that answer calls, text back and follow up on quotes.</li>
<li>Yard signs, door hangers, truck graphics and mailers.</li>
<li>Referral credits and early-bird or returning-customer discounts.</li>
</ul>
<p>Lights, clips and storage are cost of goods, not marketing, even though they're what customers see. Pick a rule and keep it the same every season so you can compare.</p>

<h2>How to build a holiday lighting budget from your season goal</h2>
<ol>
<li><strong>Season revenue goal.</strong></li>
<li><strong>Average install.</strong> ${FIXR()} (January 2025) gives $250 to $650 for a typical home and $450 on average for 1,500 sq ft; ${JOBBER()} quotes one installer averaging about $1,000. Larger homes, trees and commercial work push yours up.</li>
<li><strong>Rebook rate:</strong> the share of last season's customers who book again.</li>
<li><strong>Close rate on quotes,</strong> and the share of leads that get a quote.</li>
<li><strong>Cost per lead by channel,</strong> from last season's invoices.</li>
</ol>

<h2>Worked example: a $150,000 holiday lighting season</h2>
<p>All numbers here are <strong>example numbers</strong>, matching the defaults in our free tools. Swap in yours.</p>
<div class="callout"><p><strong>Installs needed:</strong> $150,000 ÷ $1,500 average install = <strong>100 installs</strong>.</p>
<p><strong>Returning customers:</strong> 50 customers last season × 70% rebook = 35. <strong>New customers needed: 65.</strong></p>
<p><strong>Quotes needed:</strong> 65 ÷ 40% close rate = <strong>163 quotes</strong>.</p>
<p><strong>Leads needed:</strong> 163 ÷ 70% of leads that get a quote = <strong>233 leads</strong>.</p>
<p><strong>Referrals and neighbors:</strong> say 25% come in free = 58. That leaves <strong>175 leads</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Season cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website ($500 a month, all year)</td><td>70</td><td>$86</td><td>$6,000</td></tr>
<tr><td>Google search ads, late September to calendar full</td><td>50</td><td>$90 (near the ${LOCALIQ("LocaliQ")} home-services median of $90.92; no holiday line)</td><td>$4,500</td></tr>
<tr><td>Shared lead sites, to fill gaps</td><td>30</td><td>$45 (example; not published)</td><td>$1,350</td></tr>
<tr><td>Signs and door hangers around installs</td><td>25</td><td>$40</td><td>$1,000</td></tr>
<tr><td>Answering, text-back and quote follow-up tools</td><td>(makes the rest book)</td><td>n/a</td><td>$2,400</td></tr>
<tr><td><strong>Total</strong></td><td><strong>175</strong></td><td></td><td><strong>$15,250 (10.2% of $150,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per customer:</strong> $15,250 ÷ 65 new customers = <strong>about $235 per new customer</strong>. That's 15.6% of a first $1,500 install, but if a customer stays about 3.3 seasons (what a 70% rebook rate works out to), it's under 5% of the roughly $5,000 they're worth. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs the same check for any channel.</p>

<h2>Why rebooking and close rate matter more than budget</h2>
<p>Same example, two changes, one at a time:</p>
<ul>
<li><strong>Close 50% of quotes instead of 40%:</strong> 130 quotes, 186 leads, about 46 from referrals, so 140 to buy or earn instead of 175: <strong>35 fewer</strong>. At the blended paid cost above ($12,850 ÷ 175 = about $73 a lead), that's about $2,600 a season.</li>
<li><strong>Rebook 85% of last year's customers instead of 70%:</strong> 42 returning, 58 new, 145 quotes, 207 leads, 52 from referrals, so 155 to buy: <strong>20 fewer</strong>, about $1,500 a season. And those extra returning customers keep paying next year too.</li>
</ul>
<p>Both are mostly follow-up. Quotes go quiet when nobody checks in, so see the ${A("/guides/holiday-lighting-estimate-follow-up", "holiday lighting estimate follow-up guide")}. Rebooking slips when nobody asks at takedown. And any quote from last season that never booked is a lead you already paid for: ${A("/guides/revive-old-holiday-lighting-estimates", "how to revive old holiday lighting estimates")}.</p>

<h2>When should a holiday lighting company spend its budget?</h2>
<p>Split it in two. <strong>Always-on</strong> (Google profile, reviews, website, answering and follow-up) runs all year, because a profile that goes quiet for nine months starts the season behind. <strong>Flexible</strong> (ads, lead sites, hangers) runs only while you have install days to sell.</p>
<table>
<thead><tr><th>Months</th><th>What to spend on</th><th>Share of flexible spend (example)</th></tr></thead>
<tbody>
<tr><td>July and August</td><td>Rebooking texts, commercial and HOA proposals</td><td>10%</td></tr>
<tr><td>September</td><td>Search ads on, hangers near last year's installs</td><td>25%</td></tr>
<tr><td>October</td><td>Peak ads and lead sites while slots remain</td><td>40%</td></tr>
<tr><td>November, until full</td><td>Ads for the remaining dates, then off</td><td>25%</td></tr>
<tr><td>December to June</td><td>No ads: reviews, takedown rebooking, ${A("/guides/holiday-lighting-off-season-marketing", "off-season marketing")}</td><td>0%</td></tr>
</tbody>
</table>
<p>The rule that saves the most money: when your last install date is sold, stop the ads that day. Switch your text-back message to a waitlist for cancellations and next year.</p>

<h2>How does install capacity cap a holiday lighting budget?</h2>
<p>A roofer or plumber can usually take one more job next week. You can't add days to the season. Work out your ceiling before you set a budget:</p>
<div class="callout"><p><strong>Capacity</strong> = crews × installs per crew per day × install days in the season.</p>
<p><strong>Example numbers:</strong> 1 crew × 3 installs a day × 35 install days = <strong>105 installs</strong>. The $150,000 goal above (100 installs) is already at that ceiling. Spending more to book 130 installs only works if you add a crew, and the extra leads would otherwise go to a waitlist or to a competitor.</p></div>
<p>So the budget question is often "how many crews can I staff?" first and "how much should I spend?" second. Remember that every install comes back in January as a takedown, which uses crew days too.</p>

<h2>What should a first-season holiday lighting company spend?</h2>
<p>With no customer list, nobody rebooks, so every install has to be bought or earned. Same method, example numbers:</p>
<ul>
<li>Goal $60,000 ÷ $1,500 = 40 installs, all new.</li>
<li>40 ÷ 40% close = 100 quotes; 100 ÷ 70% quoted = 143 leads.</li>
<li>Say only 10% come from referrals (14), so 129 to buy or earn.</li>
<li>At about $73 a lead plus $2,400 in tools: <strong>about $11,900</strong>, near 20% of revenue, or about $297 per new customer.</li>
</ul>
<p>That looks high, and in year one it is. But if 70% of those 40 customers rebook, next season starts with 28 installs already on the calendar. That's why the first season's spend is better judged against what the customers are worth over several years, and why asking for next year's booking at every takedown matters so much.</p>

<h2>Signs your budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> crews have open install days in November, or nearly every new customer comes from one source.</li>
<li><strong>Too high:</strong> calls go unanswered in October, quotes go out with no follow-up, or ads keep running after the calendar is full.</li>
<li><strong>Wrong mix:</strong> money goes to shared leads while last year's customers never got a rebooking text.</li>
</ul>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. Depending on the package, that covers the always-on side: Google profile, reviews, website, quote follow-up, rebooking texts and answering. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a holiday lighting company spend on marketing?", "Build it from your season goal: installs needed, minus customers who rebook, divided by your close rate and quote rate, times cost per lead. In a $150,000 example with 70% rebooking, that came to about $15,250, or $235 per new customer."],
      ["Is there a standard marketing percentage for Christmas light businesses?", "We found no survey of what holiday lighting companies spend. Percentages are only a sanity check. A company where most customers rebook can spend less; a first-year company with no list usually spends more."],
      ["When should a Christmas light business spend its marketing budget?", "Keep your Google profile, reviews and follow-up running all year. Spend ad money from late summer until your last install date is sold, then stop the ads that day."],
      ["How do I calculate how many holiday lighting leads I need?", "Divide your revenue goal by your average install, subtract returning customers, divide by your close rate, then divide by the share of leads that get a quote. Example: 65 new customers at 40% close and 70% quoted is about 233 leads."],
      ["Is it better to raise my budget or my rebook rate?", "Usually rebooking and close rate first. In the example, going from 70% to 85% rebooking cut leads to buy by 20, and going from 40% to 50% close rate cut them by 35, before spending an extra dollar."],
      ["Should I keep running ads after my calendar is full?", "No. A lead you can't schedule is wasted money. Turn ads off when the last date is sold and switch your text-back message to a cancellation waitlist and next-year bookings."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend holiday lighting company
  {
    slug: "chatgpt-recommend-holiday-lighting-company",
    path: "/guides/chatgpt-recommend-holiday-lighting-company",
    title: "Does ChatGPT Recommend Your Holiday Lighting Company?",
    description: "Check whether ChatGPT names your Christmas light installation company: how AI assistants pick local installers, a 5-prompt self-test, and what to fix first.",
    h1: "Does ChatGPT recommend your holiday lighting company? How AI picks installers, and a 5-prompt test",
    lede: "Ask ChatGPT who installs Christmas lights in your town and it usually names a few companies. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the installers it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand before next season.",
    eyebrow: "AI search for holiday lighting",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your holiday lighting company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ${BRIGHTLOCAL()} (February 2026) found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews with night photos, the same name, phone and towns everywhere, a page for each service, and other sites that mention you. Do it before September, because new pages take time to be found.</p></div>

<h2>How does ChatGPT pick a Christmas light installer?</h2>
<p>From ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search sometimes partners with other search providers and usually rewrites the question into searches it sends to them.</li>
<li>It may use your approximate location for local results, and uses trusted third-party providers for nearby business listings.</li>
<li>It ranks results using multiple factors meant to find relevant, reliable information, and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you: your website, your listings, your reviews and other sites that mention you. Anyone promising a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or with memory off) with web search on. Run the same prompts in Gemini and Google's AI Mode. Swap in your town and company.</p>
<ol>
<li><strong>"Who are the best Christmas light installation companies in [town]?"</strong> The core test.</li>
<li><strong>"Who can put up Christmas lights on a two-story house in [town] and take them down in January?"</strong> Tests whether the AI knows you handle height, removal and storage.</li>
<li><strong>"Which companies in [town] do holiday lighting for businesses or HOAs?"</strong> The commercial version.</li>
<li><strong>"Is [your company] good for holiday lights? What do reviews say?"</strong> Checks whether the summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the installer you lose to most] for Christmas light installation in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each twice and score them:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Only when you typed your own name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, "closed", or no mention of removal</td></tr>
<tr><td>Review summary fair?</td><td>Matches recent reviews</td><td>Repeats one old complaint about a late install</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to an installer?</h2>
<div class="callout"><p><strong>Example numbers:</strong> ask every new caller how they found you. Say 4 calls a month in October and November start with an AI answer. At a 40% close rate and a $1,500 average install: 4 × 0.40 × $1,500 = <strong>$2,400 a month</strong>, or $4,800 over the two months. If those customers rebook, each one keeps paying for several seasons. If a competitor is named in your place, that's what goes to them.</p></div>

<h2>Why isn't ChatGPT recommending my holiday lighting company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Few reviews, thin Google profile, one-page website</td><td>Complete your profile, build reviews, add service pages</td></tr>
<tr><td>Shown as closed or out of date</td><td>Profile marked closed off-season, or old hours</td><td>Keep hours you actually answer; state your season in the description</td></tr>
<tr><td>Described vaguely</td><td>Website doesn't say what you install or where</td><td>One page each for residential, roofline and trees, commercial, removal and storage, permanent lighting if you offer it, with your towns</td></tr>
<tr><td>Competitor named from a "best of" list</td><td>They're mentioned elsewhere and you aren't</td><td>Chamber of commerce, local news features on lit houses, community event sponsorships</td></tr>
<tr><td>Your site never cited</td><td>Crawlers blocked, or services shown only in images</td><td>Allow Googlebot and OAI-SearchBot; put services and towns in plain text</td></tr>
</tbody>
</table>
<p>A note on the "closed" problem, which hits this trade more than most. ${G_GUIDE()} allow a seasonal business to mark itself temporarily closed in the off-season. If you take bookings in summer, being shown as closed in August is a bad look in an AI answer or a map listing.</p>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right category, every service, night photos of real installs, service areas set, hours current. Map basics: ${A("/guides/how-to-rank-higher-on-google-maps-for-holiday-lighting", "how to rank higher on Google Maps for holiday lighting")}.</li>
<li><strong>Reviews, every season.</strong> ${BRIGHTLOCAL("BrightLocal")} found 82% of consumers read AI-generated review summaries. Reviews that mention the job ("roofline and two trees, up before Thanksgiving, took them down in January") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-holiday-lighting", "how to get more Google reviews for holiday lighting")}.</li>
<li><strong>Service pages that answer questions.</strong> A homeowner's question, answered plainly, with your name and town.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns on Google, Bing, Apple Maps, Yelp, Facebook and your site.</li>
<li><strong>Mentions elsewhere.</strong> Local press, sponsorships and associations: the "other sites say so" signals.</li>
</ol>
<p>For the same steps for any business, see our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")}, and ${A("/guides/aeo-for-home-services", "AEO for home services")} for how answer engines read a site.</p>

<h2>What do homeowners ask AI about holiday lights?</h2>
<p>They ask the questions before the call. Each is worth a plain-words page on your site:</p>
<ul>
<li>How much does Christmas light installation cost in [town]? (Give a real range and what moves it. For reference, ${FIXR("Fixr")} lists $2 to $5 per linear foot nationally, more on high roofs.)</li>
<li>Do I buy the lights or rent them? Is takedown and storage included?</li>
<li>When should I book, and when do installs start?</li>
<li>Will clips damage my gutters or shingles?</li>
<li>What happens if a strand goes out before my party?</li>
<li>Permanent lights vs seasonal installation: which is better?</li>
</ul>

<h2>What should a holiday lighting website say so AI can quote it?</h2>
<p>AI tools pull short, specific answers. A page that says "we offer quality holiday lighting" gives them nothing to repeat. Put these in plain text, not inside images:</p>
<ul>
<li><strong>Your season:</strong> when bookings open, when installs start, and when takedown happens.</li>
<li><strong>What's included:</strong> lights supplied or customer-owned, design, install, mid-season service calls, removal and storage.</li>
<li><strong>Where you work:</strong> the towns and neighborhoods you serve, by name.</li>
<li><strong>A price range</strong> and what moves it: roofline length, height, trees and bushes, commercial size.</li>
<li><strong>Photos with captions</strong> naming the town and what was lit ("two-story roofline and front trees, [town]").</li>
<li><strong>A booking deadline,</strong> if your calendar usually fills, so people asking in November know whether you still have dates.</li>
</ul>
<p>If your current site can't do this easily, see ${A("/guides/contractor-website-cost", "what a contractor website costs")}.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you, and in October they'll tap the next name if you don't answer. Being recommended only pays if the call is answered or texted back within minutes. See ${A("/guides/after-hours-calls-for-holiday-lighting-companies", "after-hours calls for holiday lighting companies")}.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Profile edits show once Google approves them; new pages have to be crawled and indexed; reviews build over a season. Run the 5 prompts once a month from summer on and judge by the trend.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and AI visibility before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local Christmas light installers?", "Yes, when it searches the web it often names a few local installers. OpenAI says ChatGPT search works with other search providers, can use your approximate location, ranks results using multiple factors, and that placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my holiday lighting company?", "In a private window with web search on, ask who the best Christmas light installers in your town are, who handles two-story homes and takedown, who does commercial lighting, whether your company is good, and how you compare with a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why does AI show my holiday lighting company as closed?", "Often because the Google profile is marked temporarily closed for the off-season or has old hours. Google allows that for seasonal businesses, but if you take bookings year-round, keep hours you actually answer and state your season in the description."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's ChatGPT search help page says placement is not guaranteed and doesn't describe any way for a business to pay for a spot. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews, and Google says more reviews and positive ratings can help local ranking."],
      ["When should a holiday lighting company work on AI search?", "In the off-season. New pages and reviews take time to be found, so changes made in summer have a better chance of showing up by the September to November booking rush."],
    ],
  },
];
