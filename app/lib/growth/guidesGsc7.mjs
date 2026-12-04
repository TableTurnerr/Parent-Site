// Lead-cost and AI-search guides (added 2026-11-30 from Google Search Console queries, last 3 months).
//
// Queries targeted (impressions in Search Console, as of 2026-11-30):
// 1. aeo-for-home-services: aeo for home services 2, remodeling aeo services 5, home services aeo services 1,
//    seo for home service contractors 4, plus the AI-search prompt "best aeo service for contractors" asked by a
//    skeptical owner-operator. Intent: "what is AEO, does my business need it, and what should I pay for?" Different
//    angle from /guides/best-aeo-services-for-contractors (which compares providers) and
//    /guides/how-to-get-recommended-by-chatgpt (the step-by-step checklist).
// 2. remodeling-leads-cost: exclusive bathroom remodeling leads cost 3, remodeling ppc pricing 3, remodeling contractor
//    comparison 8, comparing remodel estimates 4, remodeling company estimate 1. Intent: a remodeler pricing lead
//    channels, and wanting to win when the homeowner compares three estimates.
// 3. why-angi-thumbtack-leads-only-want-cheap-prices: why do leads on angi and thumbtack only care about cheap price 2,
//    home improvement leads reviews 3, find handyman leads 2, handyman leads 2, best plumbing leads 4, emergency
//    plumbing leads 2, find plumbing customers 2. Intent: a handyman or plumber frustrated with price shoppers from lead
//    sites, wanting better leads and less dependence on the platforms.
// 4. cost-per-lead-for-contractors: cost per lead for tradesmen 3, plus related cost questions (what is a good cost
//    per lead, how to calculate it). Intent: benchmarks by trade and channel, and how to work out your own numbers.
//
// Sources read 2026-11-30: LocaliQ home services search benchmarks (updated July 15, 2026; data Apr 2024-Mar 2025,
// medians), LocaliQ 2026 search benchmarks (updated June 1, 2026), 99 Calls LSA Q1 2026 report, Fixr's bathroom
// remodeling leads page ("2026" averages), Service Direct's bathroom lead cost post (Sept 22, 2023), FTC consumer pages
// (home improvement, July 2022; Pass It On home repair scams), Housecall Pro's Thumbtack vs Angi page (Oct 9, 2026),
// OpenAI's ChatGPT search help article, Perplexity's help center, Google's AI features page and AI optimization guide,
// Whitespark's Local Search Ranking Factors (published Nov 6, 2025), BrightLocal's 2026 Local Consumer Review Survey
// (Feb 11, 2026). Read 2026-11-27 for guides9.mjs/guides10.mjs and reused with those dates: Angi opportunities and
// leads FAQ ("no more than five pros"), Thumbtack help pages (no membership fee, pros set lead prices, Fair Shot
// refund), FTC 2023 HomeAdvisor order, LocaliQ/WordStream Facebook benchmarks (updated Sept 23, 2026), Hook Agency,
// AgencyAnalytics and SEJ on PPC management fees, HBR "Short Life of Online Sales Leads" (2011).
// Left out (couldn't verify from an official source): any fixed cap on how many pros a Thumbtack customer contacts,
// Thumbtack or Angi lead price lists, a reliable remodeling-specific Google Ads or LSA benchmark, SEO cost-per-lead
// benchmarks. TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// AI search sources (read 2026-11-30)
const G_AI = (t = "Google's page on AI features") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_AIOPT = (t = "Google's guide to optimizing for generative AI") => A("https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", t);
const G_RANK = (t = "Google's local ranking help page") => A("https://support.google.com/business/answer/7091", t);
const OPENAI = (t = "OpenAI's ChatGPT search help article") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
const PPLX = (t = "Perplexity's help center") => A("https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work", t);
const WHITESPARK = (t = "Whitespark's Local Search Ranking Factors") => A("https://whitespark.ca/local-search-ranking-factors/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 Local Consumer Review Survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);

// Lead cost sources
const LOCALIQ_HS = (t = "LocaliQ's home services search ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const LOCALIQ_2026 = (t = "LocaliQ's 2026 search ad benchmarks") => A("https://localiq.com/blog/search-advertising-benchmarks/", t);
const LOCALIQ_FB = (t = "LocaliQ and WordStream's Facebook ad benchmarks") => A("https://localiq.com/blog/facebook-advertising-benchmarks/", t);
const NINETY9 = (t = "99 Calls' Q1 2026 Local Services Ads report") => A("https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors", t);
const FIXR = (t = "Fixr's page for remodelers") => A("https://www.fixr.com/pros/bathroom-remodeling-leads", t);
const SERVICEDIRECT = (t = "Service Direct") => A("https://blog.servicedirect.com/how-much-do-service-direct-bathroom-remodeling-leads-cost", t);
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const AGENCYANALYTICS = (t = "AgencyAnalytics") => A("https://agencyanalytics.com/blog/ppc-pricing", t);
const SEJ_PPC = (t = "Search Engine Journal") => A("https://www.searchenginejournal.com/how-much-should-ppc-management-cost/539017/", t);
const FTC_HOME = (t = "the FTC's home improvement advice") => A("https://consumer.ftc.gov/home-improvement", t);
const FTC_PASS = (t = "the FTC's home repair guidance") => A("https://consumer.ftc.gov/features/pass-it-on/home-repair-scams", t);
const FTC_HA = (t = "the FTC's 2023 order against HomeAdvisor") => A("https://www.ftc.gov/news-events/news/press-releases/2023/01/ftc-order-requires-homeadvisor-pay-72-million-stop-deceptively-marketing-its-leads-home-improvement", t);
const HBR = (t = "a Harvard Business Review study") => A("https://hbr.org/2011/03/the-short-life-of-online-sales-leads", t);
// Lead marketplaces
const ANGI_FAQ = (t = "Angi's help center") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const HCP_TT = (t = "Housecall Pro's Thumbtack vs Angi comparison") => A("https://www.housecallpro.com/resources/thumbtack-vs-angi/", t);
const TT_PRO = (t = "Thumbtack's pro page") => A("https://www.thumbtack.com/pro", t);
const TT_PRICES = (t = "set their own lead prices") => A("https://help.thumbtack.com/article/set-lead-prices", t);
const TT_FAIRSHOT = (t = "Fair Shot refund") => A("https://help.thumbtack.com/article/refund-policy-thumbtack-numbers", t);
const TT_FORUM = (t = "\"Leads prices are getting too high\"") => A("https://community.thumbtack.com/discussion/520/leads-prices-are-getting-too-high", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const ABOUT = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call ${PHONE}, you talk to an owner.`;

export const guidesGsc7 = [
  // ---------------------------------------------------------------- 1. AEO FOR HOME SERVICES
  {
    slug: "aeo-for-home-services",
    path: "/guides/aeo-for-home-services",
    title: "AEO for Home Services: What It Is and Do You Need It?",
    description: "AEO for home services explained: how ChatGPT, Gemini, Perplexity and Google's AI pick local contractors, what you can do and what a service should deliver.",
    h1: "AEO for home services: what it is, and does your business need it?",
    lede: "AEO (answer engine optimization) means getting your business named when a homeowner asks ChatGPT, Gemini, Perplexity or Google's AI who to hire. For a home-service contractor it's mostly good local SEO done properly, plus checking what the AI tools actually say about you. You probably don't need a separate AEO service. You do need the basics it's built on.",
    eyebrow: "AI search", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what AI tools say about your business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> AEO for home services is the work of getting named in AI answers. Google says optimizing for its AI answers "is optimizing for the search experience, and thus still SEO", and that no special files or schema are needed. So the work is: a complete Google Business Profile, steady recent reviews, the same business facts everywhere, a page for each service and town that answers real questions, mentions on other trusted sites, and a monthly check of what the AI tools say. Be wary of anyone selling AEO as a separate trick or guaranteeing a spot in ChatGPT.</p></div>

<p>If you run a plumbing, HVAC, roofing or remodeling company and someone has pitched you "AEO", here's the honest version: it's real, it's growing, and it's mostly the same work as ranking on Google Maps. The rest is writing your website so a machine can quote it, and checking the answers every month.</p>

<h2>What is AEO for home services?</h2>
<p>A homeowner who types "water heater repair near me" into Google gets ads, a map and a list of links. A homeowner who asks ChatGPT or Google's AI Mode "who's a good plumber in Mesa who can come today?" gets two or three names with a reason for each. AEO is about being one of those names.</p>
<p>It's not a niche habit any more. In ${BRIGHTLOCAL()} (1,002 US adults, published February 11, 2026), 45% of consumers said they'd used ChatGPT or another AI tool for local business recommendations, up from 6% the year before.</p>
<p>You'll also hear GEO (generative engine optimization) and "AI search optimization". For a local contractor they mean the same thing.</p>

<h2>Does my home service business need AEO?</h2>
<p>Need a separate AEO service? Usually no. Need the work AEO depends on? Yes, because it's the same work that gets you calls from Google Maps today. A quick way to decide where you stand:</p>
<table>
<thead><tr><th>If this is you</th><th>What to do first</th></tr></thead>
<tbody>
<tr><td>Your Google Business Profile is unverified, half filled in or has few reviews</td><td>Fix that before anything called AEO. It feeds Google's AI answers directly.</td></tr>
<tr><td>Your website is one page that says "we do it all"</td><td>Build a page for each main service and town. AI tools can't quote what isn't written down.</td></tr>
<tr><td>Your basics are solid and you rank in the map pack</td><td>Now AEO work pays: answer-first pages, wider listings, mentions on other sites, monthly AI checks.</td></tr>
<tr><td>You do big, researched jobs (remodeling, roofing, solar, additions)</td><td>AEO matters more for you. People ask AI tools long questions about cost, process and who to trust before they call anyone.</td></tr>
</tbody>
</table>

<h2>How do ChatGPT, Gemini, Perplexity and Google's AI pick local businesses?</h2>
<p>None of them publish a full recipe. Here's what each one says about itself, checked November 30, 2026:</p>
<table>
<thead><tr><th>AI tool</th><th>What the company says</th><th>What it means for you</th></tr></thead>
<tbody>
<tr><td>Google AI Overviews, AI Mode (Gemini in Search)</td><td>${G_AI()} says there are "no additional requirements" and no special schema needed. It lists keeping your Business Profile information up to date as a best practice. Local results rank on relevance, distance and prominence (${G_RANK()}).</td><td>Your Google Business Profile, reviews and website do the work. Same as Maps.</td></tr>
<tr><td>ChatGPT search</td><td>${OPENAI()} says it may use an approximate location from your IP address, may share location with third-party providers for nearby business listings, ranks results "using multiple factors", and that "placement is not guaranteed." Sites must allow OpenAI's search crawler (OAI-SearchBot) to be included.</td><td>Don't block OpenAI's crawler, and keep your listings on other sites accurate, since ChatGPT draws on more than Google.</td></tr>
<tr><td>Perplexity</td><td>${PPLX()} says it searches the web in real time and adds numbered citations to the sources it used.</td><td>Clear pages with plain facts (services, towns, prices, hours) are what it can cite.</td></tr>
</tbody>
</table>
<p>One more data point. In ${WHITESPARK()} (published November 6, 2025), local search experts ranked the top factors for AI search visibility. The top five: being on curated "best of" lists, a dedicated page for each service, prominence on industry sites, quality mentions in news, blogs, government and association sites, and reviews on trusted third-party sites. That's an expert survey, not proof, but it matches what the AI companies say: they repeat what many trusted sources agree on.</p>

<h2>SEO for home service contractors vs AEO: how much overlaps?</h2>
<table>
<thead><tr><th>Work</th><th>Helps Google Maps and search</th><th>Helps AI answers</th></tr></thead>
<tbody>
<tr><td>Complete, verified Google Business Profile</td><td>Yes</td><td>Yes (Google's AI)</td></tr>
<tr><td>Steady, recent Google reviews that describe the job</td><td>Yes</td><td>Yes</td></tr>
<tr><td>A page per service and main town</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Same name, phone and services on every listing</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Answer-first writing: price ranges, timelines, "what to do until we arrive"</td><td>Helps</td><td>Yes, this is what gets quoted</td></tr>
<tr><td>Not blocking AI search crawlers</td><td>No effect</td><td>Yes</td></tr>
<tr><td>Checking what each AI tool says every month</td><td>No effect</td><td>Yes, it's how you know</td></tr>
</tbody>
</table>
<p>So if you're paying for local SEO already, most AEO work should already be happening. More on the SEO side in ${A("/services/local-seo", "local SEO for contractors")} and ${A("/guides/contractor-seo-cost", "what contractor SEO costs")}.</p>

<h2>Remodeling AEO: why bigger jobs feel it first</h2>
<p>A homeowner with a burst pipe calls the first plumber who answers. A homeowner planning a $40,000 kitchen asks a dozen questions first: what it costs in their town, how long it takes, whether they need a permit, and who does good work. Those questions are exactly what AI Overviews and ChatGPT answer. A remodeler whose site has a real cost page, a process page, project photos with the town named, and reviews that mention the room and the result gives those tools something to repeat. A remodeler whose site says "quality craftsmanship since 1998" gives them nothing. See ${A("/marketing/remodeling", "marketing for remodeling companies")}.</p>

<h2>What can an owner do this month without hiring anyone?</h2>
<ol>
<li><strong>Ask the AI tools yourself.</strong> On ChatGPT, Gemini, Perplexity and Google AI Mode, ask "who's the best [your trade] in [your town]?" and two or three variations. Write down who gets named and the reasons given.</li>
<li><strong>Finish your Google Business Profile.</strong> Right primary category, every service, honest service area, real hours, real job photos. Our ${A("/guides/google-business-profile-optimization", "Google Business Profile optimization guide")} walks through it.</li>
<li><strong>Ask every customer for a Google review.</strong> Reviews that say "replaced our water heater in Gilbert the same day" give AI tools something specific to repeat. Ask everyone the same way, and don't tell them what to write.</li>
<li><strong>Rewrite your top service page answer-first.</strong> Open with one or two plain sentences: what you do, where, how fast and roughly what it costs. Then the detail. Add the questions customers ask on the phone, with short answers.</li>
<li><strong>Make your facts match everywhere.</strong> Same business name, phone, website and services on your site, Google, Bing Places, Apple Business Connect, Yelp, Facebook, Nextdoor and the BBB.</li>
<li><strong>Check you're not blocking AI crawlers.</strong> Ask whoever runs your site to check robots.txt and any "block AI bots" setting at your host.</li>
<li><strong>Get mentioned elsewhere.</strong> Your supplier's or manufacturer's dealer page, the local chamber, a trade association, local news, a sponsorship page.</li>
</ol>
<p>The full checklist is in ${A("/guides/how-to-get-recommended-by-chatgpt", "how to get recommended by ChatGPT")}, and what's changing on Google specifically is in ${A("/guides/google-ask-maps-ai-mode-local-business", "Google Ask Maps and AI Mode for local businesses")}.</p>

<h2>What should an AEO service deliver?</h2>
<p>If you pay someone, you should be able to see the work every month. A fair list:</p>
<ul>
<li><strong>A before picture:</strong> the actual answers from each AI tool for the same set of questions, word for word, before they start.</li>
<li><strong>Monthly changes you can point to:</strong> pages written or rewritten, listings fixed, profile updates, new mentions earned.</li>
<li><strong>The same questions re-asked every month,</strong> with the answers saved, next to your calls and Google profile numbers.</li>
<li><strong>Reviews coming in,</strong> because no amount of page work beats a profile with steady new reviews.</li>
<li><strong>Plain reporting:</strong> who got named, whether you did, and what they'll change next.</li>
</ul>

<h2>Red flags when someone sells you AEO</h2>
<ul>
<li><strong>"Guaranteed #1 in ChatGPT."</strong> OpenAI itself says placement is not guaranteed. Nobody controls the answer.</li>
<li><strong>Schema or an llms.txt file sold as the fix.</strong> Google says you don't need new machine-readable files or special markup to appear in its AI answers (${G_AIOPT()}). Markup is fine housekeeping, not the main event.</li>
<li><strong>A "proprietary AI ranking tool".</strong> Google says no third-party tool has access to its ranking or AI systems.</li>
<li><strong>An "AI visibility score" with no answers behind it.</strong> Ask to see the actual answers.</li>
<li><strong>AEO sold separately from SEO at a big price,</strong> when your Google profile still isn't finished.</li>
<li><strong>Fake reviews or self-written "top 10" lists.</strong> They break Google's rules and can get your profile suspended.</li>
</ul>
<p>To compare providers on price and contract terms, see ${A("/guides/best-aeo-services-for-contractors", "the best AEO services for contractors, compared")}.</p>

<h2>What we do</h2>
<p>${ABOUT} We run AI search work together with local SEO, not as a separate trick. Your free audit includes an AI visibility check: we ask ChatGPT, Claude, Gemini, Grok, Meta AI and Perplexity who they recommend for your trade and town. After that, each month we re-ask the same questions and report who gets named, alongside your calls and rankings. Our ${A("/services/ai-search-optimization", "AI search optimization")} costs {{PRICE:aeo}}, month to month. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or see ${A("/pricing", "all packages")}.</p>
`,
    faq: [
      ["What is AEO for home services?", "AEO (answer engine optimization) is the work of getting a home-service business named when homeowners ask AI tools like ChatGPT, Gemini, Perplexity or Google's AI Mode who to hire. For a contractor it's built on local SEO: a complete Google profile, steady reviews, consistent listings and clear service pages."],
      ["Does my contracting business need AEO?", "You need the basics it's built on, because they also win you Google Maps calls. A separate AEO service only makes sense once your Google profile, reviews and service pages are solid."],
      ["Is AEO different from SEO for home service contractors?", "Mostly not. Google says optimizing for its AI answers is still SEO. AEO adds answer-first writing, not blocking AI crawlers, mentions on other sites and a monthly check of what the AI tools say."],
      ["How does ChatGPT choose which local business to recommend?", "OpenAI says ChatGPT search uses your approximate location, may get nearby business listings from third-party providers, and ranks results using multiple factors. It also says placement is not guaranteed. Accurate listings and a crawlable website help."],
      ["Can anyone guarantee my business shows up in ChatGPT?", "No. OpenAI says placement is not guaranteed, and answers change from one question to the next. Treat any guarantee as a red flag."],
      ["Is AEO worth it for remodelers?", "It matters more for remodelers than for most trades, because homeowners research big projects with long questions about cost, timelines and who to trust. A real cost page, project photos and detailed reviews give AI tools something to repeat."],
    ],
  },

  // ---------------------------------------------------------------- 2. REMODELING LEADS COST
  {
    slug: "remodeling-leads-cost",
    path: "/guides/remodeling-leads-cost",
    title: "Remodeling Leads Cost: Cost Per Lead by Channel (2026)",
    description: "Remodeling lead costs by channel: shared vs exclusive bathroom leads, PPC, Local Services Ads, Facebook and referrals, and how to win the 3-estimate test.",
    h1: "What do remodeling leads cost, and how do you win the estimate comparison?",
    lede: "Remodeling leads cost anywhere from about $40 to over $180 each, depending on the channel. Published 2026 prices put exclusive bathroom remodeling leads at $150 to $180 and shared ones at $80 to $120, while Google search ads for general contractors ran a median of about $166 per lead. The bigger cost is losing the job after you pay for the lead, because most homeowners compare three estimates.",
    eyebrow: "Remodeling leads", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want more remodeling calls that never cost a lead fee?",
    content: `
<div class="callout"><p><strong>Short version:</strong> exclusive bathroom remodeling leads cost about $150 to $180 each and shared ones $80 to $120, according to one lead seller's published 2026 averages. Google search ads for general contractors had a median cost per lead of $165.67, Local Services Ads for general contracting averaged $50.17 in one agency's Q1 2026 data, and Facebook lead ads for home improvement averaged $42.95. Judge every channel by cost per signed job, not cost per lead. And plan to win a three-way comparison: the FTC tells homeowners to get three written estimates.</p></div>

<p>Remodeling is a hard trade to buy leads for. Jobs are big, decisions take weeks, and the homeowner is talking to two other contractors. That makes a $150 lead a fine deal if you close one in five, and a terrible one if you close one in twenty. Here's what each channel costs, then how to win once you're in the running.</p>

<h2>Remodeling cost per lead by channel</h2>
<p>There is no neutral, national dataset for remodeling leads. These are the most specific figures we could find, with who published them and when. Expect your town to be different.</p>
<table>
<thead><tr><th>Channel</th><th>Published cost per lead</th><th>Source and date</th><th>Exclusive?</th></tr></thead>
<tbody>
<tr><td>Shared lead sites (Angi, Thumbtack and shared vendor leads)</td><td>Shared high-intent bathroom leads, 2 to 3 contractors: $80 to $120</td><td>${FIXR()}, listed as 2026 national averages (read November 30, 2026). Angi and Thumbtack don't publish price lists.</td><td>No</td></tr>
<tr><td>Exclusive lead vendors</td><td>Exclusive high-intent bathroom leads: $150 to $180. ${SERVICEDIRECT()} reported a $122 US average for its bathroom remodeling phone leads in a September 2023 post.</td><td>Fixr (2026); Service Direct (2023, older)</td><td>Yes</td></tr>
<tr><td>Google search ads (PPC)</td><td>"Construction &amp; Contractors (General)": $165.67 median cost per lead, $5.31 per click, 2.61% of clicks become leads</td><td>${LOCALIQ_HS()}, data April 2024 to March 2025, updated July 15, 2026</td><td>Yes</td></tr>
<tr><td>Google search ads, wider home improvement</td><td>"Home &amp; Home Improvement": $90.92 average cost per lead, $8.33 per click</td><td>${LOCALIQ_2026()}, updated June 1, 2026</td><td>Yes</td></tr>
<tr><td>Google Local Services Ads</td><td>General contracting: $50.17</td><td>${NINETY9()}, January to March 2026. An agency's own client data.</td><td>Customer picks from a short list</td></tr>
<tr><td>Facebook and Instagram lead ads</td><td>Home and home improvement: $42.95</td><td>${LOCALIQ_FB()}, updated September 23, 2026</td><td>Yes, but colder</td></tr>
<tr><td>SEO and Google Business Profile</td><td>No fair benchmark. Monthly cost divided by calls, falling as reviews and rankings build.</td><td>Your own numbers</td><td>Yes</td></tr>
<tr><td>Referrals and past customers</td><td>The cost of a thank-you, if you give one. Usually the cheapest jobs you'll ever sign.</td><td>Your own numbers</td><td>Yes</td></tr>
</tbody>
</table>
<p>A note on the sellers: Fixr and Service Direct sell leads, and 99 Calls is an agency, so their numbers come from people with something to sell. LocaliQ's figures come from its advertisers' campaigns. Use all of them as a range, then test.</p>

<h2>What exclusive bathroom remodeling leads cost, and when they're worth it</h2>
<p>An exclusive lead goes only to you. A shared one goes to several contractors. Fixr's own listing says its shared bathroom leads go to 2 to 3 contractors. The math that matters is cost per signed job:</p>
<table>
<thead><tr><th>Example (your numbers will differ)</th><th>Shared leads</th><th>Exclusive leads</th></tr></thead>
<tbody>
<tr><td>Price per lead</td><td>$100</td><td>$165</td></tr>
<tr><td>Leads bought</td><td>30</td><td>20</td></tr>
<tr><td>Spend</td><td>$3,000</td><td>$3,300</td></tr>
<tr><td>Close rate (lead to signed job)</td><td>10%</td><td>20%</td></tr>
<tr><td>Signed jobs</td><td>3</td><td>4</td></tr>
<tr><td><strong>Cost per signed job</strong></td><td><strong>$1,000</strong></td><td><strong>$825</strong></td></tr>
</tbody>
</table>
<p>On a $25,000 bathroom with $7,500 of gross profit, both work. The exclusive leads win here only because the close rate doubled. If your close rate on exclusive leads is no better than on shared ones, you're paying more for the same thing. Track 20 or more leads per source before you decide. The ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")} does the math, and ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads")} goes deeper.</p>

<h2>Remodeling PPC pricing: ads plus management</h2>
<p>With Google Ads you pay twice: the clicks, and whoever runs the account. In LocaliQ's data, general contractor clicks were cheap ($5.31) but only 2.61% turned into leads, which is why the cost per lead was high. Remodeling searches are research-heavy, so lots of clicks are people reading, not hiring.</p>
<ul>
<li><strong>Management fees:</strong> ${HOOK()} puts Google Ads management at $500 to $2,500 a month plus ad spend. ${AGENCYANALYTICS()} cites 10% to 20% of ad spend, and ${SEJ_PPC()} 5% to 15% (all read November 2026).</li>
<li><strong>Add the fee into your cost per lead.</strong> $2,000 of clicks plus $750 of management that brings 15 leads is $183 a lead, not $133.</li>
<li><strong>Point ads at what you most want to sell.</strong> "Bathroom remodel [town]" and "kitchen remodel cost [town]", sent to a page about that job with real photos and a price range, not your home page.</li>
</ul>

<h2>Why do homeowners compare three remodeling estimates?</h2>
<p>Because they're told to. ${FTC_PASS()} says to "get three written estimates." ${FTC_HOME()} says not to automatically choose the lowest bidder, and to ask for an explanation if there's a big difference between estimates. It also says a written estimate should include a description of the work, materials, completion date and price.</p>
<p>So "remodeling contractor comparison" isn't a homeowner being difficult. It's them following standard advice. Your job is to be the easiest of the three to say yes to, which is rarely about being the cheapest.</p>

<h2>How a remodeler wins the comparison</h2>
<ol>
<li><strong>Answer first.</strong> In ${HBR()} (March 2011, 2,241 US companies), firms that contacted a web lead within an hour were nearly 7 times as likely to have a real conversation with a decision maker as those that waited longer. Many remodelers take days. If you can't pick up on a job site, ${A("/services/missed-call-text-back", "missed-call text-back")} replies in seconds.</li>
<li><strong>Send the clearest estimate.</strong> Cover everything the FTC tells homeowners to look for: scope, materials (brands and models where you can), start and finish dates, price, payment schedule and what's not included. When one estimate is detailed and the other two are a single number, the detailed one looks safer. Our free ${A("/tools/estimate-template", "estimate template")} is a starting point.</li>
<li><strong>Explain your price before they ask.</strong> If you're higher, say why in one line per item: permits pulled, licensed trades, waterproofing method, cleanup, warranty. The FTC literally tells them to ask about big differences, so answer it on paper.</li>
<li><strong>Show recent reviews and project photos.</strong> In ${BRIGHTLOCAL()}, 47% of consumers said they won't use a business with fewer than 20 reviews, 68% only use businesses rated four stars or more, and 74% look for reviews from the last three months. Send your Google review link and a few photos of similar jobs with the estimate.</li>
<li><strong>Follow up on a schedule.</strong> Most remodeling estimates go quiet because the homeowner is busy, not because they said no. Three short messages over two weeks, stopping when they reply. Copy the wording in ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Make deciding easy.</strong> A clear next step ("sign here, pay the deposit, we start the week of the 12th") beats "let me know". See ${A("/guides/contractor-deposits", "how contractors take deposits")}.</li>
</ol>

<h2>The cheapest remodeling leads are the ones you own</h2>
<p>Every paid lead stops when the money stops. A Google profile with steady reviews, a website with real project pages and a list of past customers keep producing. Remodeling customers also refer friends and come back for the next room. Ask every finished client for a Google review and a referral, and keep in touch after the job. See ${A("/guides/contractor-referral-program", "how to run a contractor referral program")}, ${A("/guides/remodeling-contractor-website-cost", "what a remodeling website costs")} and ${A("/guides/best-crm-for-remodelers", "the best CRM for remodelers")} for tracking estimates.</p>

<h2>What we do</h2>
<p>${ABOUT} We don't sell leads. We build the channels you keep: your ${A("/services/google-business-profile", "Google Business Profile")}, Google review requests after every job, a website with a page for each service and town, missed-call text-back and estimate follow-up. See ${A("/marketing/remodeling", "marketing for remodeling companies")}, get a ${A("/free-google-maps-audit", "free Google Maps audit")}, or compare ${A("/pricing", "our packages")}: {{PRICE:plans}}.</p>
`,
    faq: [
      ["How much do exclusive bathroom remodeling leads cost?", "One lead seller, Fixr, lists exclusive high-intent bathroom leads at $150 to $180 each and shared ones at $80 to $120 as 2026 national averages. Prices vary by town and project size."],
      ["What does Google Ads cost for a remodeling company?", "LocaliQ's data (April 2024 to March 2025) put general contractor search ads at a median of $5.31 per click and $165.67 per lead. Add management fees, which commonly run $500 to $2,500 a month or a percentage of ad spend."],
      ["Are exclusive remodeling leads worth the higher price?", "Only if your close rate on them is high enough to lower your cost per signed job. Track at least 20 leads from each source and compare cost per signed job."],
      ["Why do homeowners get three estimates for a remodel?", "Consumer advice tells them to. The FTC's home repair guidance says to get three written estimates and not to automatically choose the lowest bidder."],
      ["How can a remodeler win against cheaper estimates?", "Reply first, send the most detailed written estimate, explain any price difference line by line, show recent reviews and similar project photos, and follow up on a schedule."],
      ["What should a remodeling estimate include?", "The FTC says a written estimate should describe the work, materials, completion date and price. Add the payment schedule, what's excluded and your warranty."],
    ],
  },

  // ---------------------------------------------------------------- 3. WHY ANGI / THUMBTACK LEADS SHOP PRICE
  {
    slug: "why-angi-thumbtack-leads-only-want-cheap-prices",
    path: "/guides/why-angi-thumbtack-leads-only-want-cheap-prices",
    title: "Why Angi and Thumbtack Leads Only Care About Cheap Price",
    description: "Why leads on Angi and Thumbtack shop on price, how many pros each request reaches, how to qualify and win the good ones, and how to build your own lead flow.",
    h1: "Why do leads on Angi and Thumbtack only care about cheap price?",
    lede: "Because the homeowner is talking to several pros at once and knows none of them. Angi matches each request with up to five pros, and Thumbtack customers can contact several. When the profiles look alike, price is the easiest thing to compare. You can win the good ones with speed and a better first reply, but the real fix is building your own lead flow from Google, reviews and referrals.",
    eyebrow: "Lead sources", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want calls from people who already chose you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> shared-lead customers shop on price because they're comparing strangers. Angi says each request goes to no more than five pros. Thumbtack lets customers contact several pros and doesn't publish a limit. Win more of them by replying within minutes, asking two qualifying questions, leading with what makes you safe to hire instead of a number, and dropping job types that never pay. Then build the leads nobody else gets: a strong Google Business Profile, steady Google reviews, a real website and a referral habit.</p></div>

<p>Handymen, plumbers and remodelers say the same thing about lead sites: "Everyone just wants the cheapest guy." It's not your imagination, and it's not that the platforms are full of bad customers. It's how the setup works.</p>

<h2>Why do Angi and Thumbtack leads shop on price?</h2>
<ol>
<li><strong>The same request goes to several pros.</strong> ${ANGI_FAQ()} says each homeowner request is matched with no more than five pros (read November 2026). On Thumbtack, customers choose which pros to contact and can contact several. ${HCP_TT()} (October 2026) notes Thumbtack says it limits competition but doesn't publish a number.</li>
<li><strong>The customer doesn't know any of you.</strong> A referral arrives already trusting you. A lead-site customer sees three to five similar profiles. When everything else looks the same, price is the one thing they can compare in ten seconds.</li>
<li><strong>The people using lead sites chose to shop around.</strong> Someone who wanted to call one trusted pro would have asked a neighbor or picked a name from Google Maps. Filling in one form to hear from several pros is a choice to compare.</li>
<li><strong>Pros reply with a number first.</strong> When the first three replies are prices, the customer learns this is a price contest. The fourth pro, who asked a good question instead, often stands out.</li>
<li><strong>They're told to compare.</strong> ${FTC_PASS()} tells homeowners to get three written estimates. But ${FTC_HOME()} also says not to automatically choose the lowest bidder. Plenty of lead-site customers will pay more for someone who looks safer.</li>
</ol>

<h2>How the big lead sites compare for price shoppers</h2>
<table>
<thead><tr><th></th><th>Angi Leads (includes HomeAdvisor)</th><th>Thumbtack</th></tr></thead>
<tbody>
<tr><td>How many pros per request</td><td>No more than five, per Angi's help center</td><td>Customer chooses; Thumbtack doesn't publish a cap</td></tr>
<tr><td>Who sets the lead price</td><td>Angi, by task, location and demand</td><td>Pros ${TT_PRICES()} within Thumbtack's range</td></tr>
<tr><td>Joining</td><td>Through sales, no public price list</td><td>${TT_PRO()} says no charge to join and no membership fee</td></tr>
<tr><td>Money back</td><td>Lead credits "in some cases"</td><td>A ${TT_FAIRSHOT()} if the customer answers no pro within 72 hours and you replied within 4 business hours</td></tr>
</tbody>
</table>
<p>Thumbtack and Angi details as read on their help pages in November 2026. Full breakdown in ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor")}.</p>

<h2>What contractors say in reviews of home improvement lead services</h2>
<p>If you've searched "home improvement leads reviews", the complaints you'll find repeat. Paying for people who never answer. Lead prices that feel too high for small jobs (Thumbtack's own community forum has a thread titled ${TT_FORUM()}). Competing with four other pros on speed. And disputes over lead quality: in 2023, ${FTC_HA()} required it to pay up to $7.2 million and barred false claims about its leads. Plenty of pros still book profitable work on these sites. The ones who do treat it as a numbers game they track closely, not a steady source they rely on.</p>

<h2>How to qualify lead-site customers and win the good ones</h2>
<ol>
<li><strong>Reply within minutes.</strong> ${HBR()} (2011) found firms that contacted a web lead within an hour were nearly 7 times as likely to reach a decision maker as those that waited longer. On a shared lead, the first good reply often wins. Check your own numbers with the ${A("/tools/lead-response-calculator", "lead response calculator")}.</li>
<li><strong>Ask two qualifying questions before quoting.</strong> "When do you need it done?" and "Is this for a home you own?" A customer who answers is a real lead. One who only asks "how much?" may be collecting numbers.</li>
<li><strong>Lead with why you're safe, then the price.</strong> License number, insurance, how fast you can come, a recent review that mentions the same job, and a clear price or range. Example: "Hi Dana, I can be there Thursday morning. Licensed and insured, 4.9 stars on Google from 60+ reviews. Most garbage disposal swaps like yours run $250 to $350 installed. Want me to hold Thursday?"</li>
<li><strong>Turn off the job types that never book.</strong> If small, one-off tasks keep losing to the cheapest bid, stop paying for them. Keep the categories where you close well.</li>
<li><strong>Track every lead to an outcome.</strong> Contacted, quoted, booked, revenue. After 20 leads in a category, divide spend by booked jobs. The ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")} does it for you.</li>
<li><strong>Move the relationship off the platform after the job.</strong> Ask every customer for a Google review and save them in your own customer list, so their next job and their referrals come straight to you.</li>
</ol>

<h2>Best plumbing leads: emergency calls vs price shoppers</h2>
<p>Emergency plumbing customers behave differently. Someone with water on the floor cares about who can come now, not who's $30 cheaper. They also rarely fill in a lead form. They search Google and call. That's why the best plumbing leads usually come from the Google map pack and Local Services Ads, not lead marketplaces:</p>
<ul>
<li><strong>Local Services Ads:</strong> plumbing leads averaged $56.90 in ${NINETY9()} (January to March 2026), and the customer picks you from a short list.</li>
<li><strong>Google search ads:</strong> plumbing had a median $129.02 per lead in ${LOCALIQ_HS()} (April 2024 to March 2025). Worth it for water heaters and repipes, not drain calls.</li>
<li><strong>Your Google Business Profile:</strong> no fee per call. It needs reviews, the right categories and someone answering 24/7 if you list emergency hours.</li>
</ul>
<p>To find plumbing customers without lead fees, start with ${A("/guides/how-to-get-more-plumbing-customers", "how to get more plumbing customers")} and ${A("/marketing/plumbing", "plumbing marketing")}.</p>

<h2>Handyman leads: how to find good ones</h2>
<p>Handyman work is where price shopping hurts most, because jobs are small and a lead fee can eat a big share of the ticket. In LocaliQ's data, handyman search ads cost a median of $54.05 per lead, with 13.45% of clicks becoming leads, one of the better rates in home services. Still, the cheapest handyman leads usually come from repeat customers, neighbors and a Google profile packed with reviews. See ${A("/guides/handyman-marketing-ideas", "handyman marketing ideas")} and ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handymen")}.</p>

<h2>How to build your own lead flow so you need them less</h2>
<table>
<thead><tr><th>Channel</th><th>Why the customer is less price-driven</th><th>What it takes</th></tr></thead>
<tbody>
<tr><td>Google Business Profile</td><td>They called you after seeing your reviews and photos</td><td>Complete profile, real photos, every service listed</td></tr>
<tr><td>Google reviews</td><td>${BRIGHTLOCAL()} found 97% of consumers read reviews for local businesses</td><td>Ask every customer, every job, the same way</td></tr>
<tr><td>Your website</td><td>They chose you from your own page, not a list of five</td><td>A page per service and town, a clear phone number and a booking form</td></tr>
<tr><td>Referrals and repeat customers</td><td>They arrive already trusting you</td><td>Stay in touch, make referring easy</td></tr>
<tr><td>Answering every call</td><td>Speed wins before price comes up</td><td>${A("/services/missed-call-text-back", "Missed-call text-back")} or AI answering</td></tr>
</tbody>
</table>
<p>Keep using the lead sites while this builds. Then cut back as more of your calls come from people who found you first. The math is in ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads")}, and referral ideas in ${A("/guides/contractor-referral-program", "how to run a contractor referral program")}.</p>

<h2>What we do</h2>
<p>${ABOUT} We don't sell leads. We build the ones you keep: a Google review request after every job (to Google only, every customer the same way), your ${A("/services/google-business-profile", "Google Business Profile")}, a website, and missed-call text-back so a missed caller hears from you in seconds. Our ${A("/services/review-generation", "review service")} costs {{PRICE:reviews}}. See ${A("/marketing/handyman", "handyman marketing")}, get a ${A("/free-google-maps-audit", "free Google Maps audit")}, or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["Why do leads on Angi and Thumbtack only care about cheap price?", "Because each request reaches several pros the customer doesn't know. Angi matches requests with up to five pros, and Thumbtack customers can contact several. When profiles look alike, price is the easiest thing to compare."],
      ["How many pros get the same Angi lead?", "Angi's help center says each homeowner request is matched with no more than five pros."],
      ["How many pros does a Thumbtack customer contact?", "The customer chooses who to contact and can reach several pros. Thumbtack says it limits competition but doesn't publish a specific number."],
      ["How do I win Thumbtack or Angi leads without being the cheapest?", "Reply within minutes, ask when they need the work and whether they own the home, then lead with your license, insurance, availability and a recent review before giving a clear price or range."],
      ["Where do the best plumbing leads come from?", "For emergency plumbing, from Google: the map pack, Local Services Ads and calls from your Google Business Profile. Urgent customers search and call, and they care more about speed than a small price difference."],
      ["How do I get handyman leads without lead sites?", "Build a Google Business Profile with steady reviews, ask every customer for referrals and repeat work, and give your main jobs their own pages on your website."],
    ],
  },

  // ---------------------------------------------------------------- 4. COST PER LEAD FOR CONTRACTORS
  {
    slug: "cost-per-lead-for-contractors",
    path: "/guides/cost-per-lead-for-contractors",
    title: "Cost Per Lead for Contractors: Benchmarks by Trade (2026)",
    description: "Cost per lead for contractors and tradesmen by trade and channel, with dated sources, how to work out your CPL and cost per booked job, and a good CPL.",
    h1: "Cost per lead for contractors: benchmarks by trade, and how to work out yours",
    lede: "Cost per lead for contractors usually runs from about $25 to $230, depending on the trade and the channel. Recent data puts Google Local Services Ads between $25 and $76 for most trades, Google search ads between $47 and $228, and Facebook lead ads for home improvement around $43. A good cost per lead isn't a fixed number: it's one that keeps your cost per booked job well under the profit on the job.",
    eyebrow: "Lead costs", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want to know what your leads really cost?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per lead (CPL) = everything you spent on a channel ÷ the leads it brought. Cost per booked job = the same spend ÷ jobs booked. Recent benchmarks: Local Services Ads $25.20 (landscaping) to $76.45 (HVAC) per lead in Q1 2026; Google search ads $46.99 (cleaning) to $228.15 (roofing) median; Facebook lead ads $42.95 for home improvement. A good CPL is one where cost per booked job stays under about a third of your gross profit per job. Work out yours with the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")} and check the payback with the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p></div>

<p>"What's a normal cost per lead?" is the wrong first question, because a $150 lead can be cheap for a roofer and ruinous for a drain-cleaning company. But you do need a yardstick. Here are the most reliable figures we could find for tradesmen, then how to work out and judge your own.</p>

<h2>Cost per lead by trade: Local Services Ads vs Google search ads</h2>
<p>Two sources, two different products. ${NINETY9()} covers Google Local Services Ads (pay per lead) from 3,367 leads and $176,892 of spend, January to March 2026. ${LOCALIQ_HS()} covers regular Google search ads (pay per click), median figures from April 2024 to March 2025, updated July 15, 2026.</p>
<table>
<thead><tr><th>Trade</th><th>Local Services Ads cost per lead (Q1 2026)</th><th>Google search ads cost per lead (median)</th><th>Search ads: clicks that become leads</th></tr></thead>
<tbody>
<tr><td>HVAC</td><td>$76.45</td><td>$127.74 (AC); $129.02 (heating)</td><td>6.56%; 7.48%</td></tr>
<tr><td>Plumbing</td><td>$56.90</td><td>$129.02</td><td>7.63%</td></tr>
<tr><td>Roofing</td><td>$65.80</td><td>$228.15 (roofing &amp; gutters)</td><td>3.70%</td></tr>
<tr><td>Electrical</td><td>$35.70</td><td>$93.69</td><td>9.08%</td></tr>
<tr><td>General contracting / remodeling</td><td>$50.17</td><td>$165.67</td><td>2.61%</td></tr>
<tr><td>Painting</td><td>$30.46</td><td>$138.38</td><td>10.80%</td></tr>
<tr><td>Landscaping</td><td>$25.20</td><td>$117.92</td><td>6.42%</td></tr>
<tr><td>Handyman</td><td>Not given</td><td>$54.05</td><td>13.45%</td></tr>
<tr><td>Cleaning</td><td>$34.01 (commercial)</td><td>$46.99</td><td>17.65%</td></tr>
<tr><td>Pressure washing</td><td>$26.33</td><td>Not given</td><td>Not given</td></tr>
<tr><td>Damage restoration</td><td>$194.00</td><td>Not given</td><td>Not given</td></tr>
</tbody>
</table>
<p>About these sources: 99 Calls is an agency reporting its own clients' campaigns. LocaliQ reports its advertisers' campaigns and labels medians as averages. Neither is a census of every contractor, and your town may run higher or lower. All read November 30, 2026.</p>

<h2>Cost per lead by channel</h2>
<table>
<thead><tr><th>Channel</th><th>Typical cost per lead</th><th>Source</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Google Local Services Ads</td><td>About $25 to $76 for most trades</td><td>99 Calls, Q1 2026</td><td>You pay for answered calls and some missed calls in business hours</td></tr>
<tr><td>Google search ads</td><td>$90.92 average for home and home improvement; $47 to $228 by trade</td><td>${LOCALIQ_2026()} (updated June 1, 2026); LocaliQ home services data</td><td>Management fees on top</td></tr>
<tr><td>Facebook and Instagram lead ads</td><td>$42.95 for home and home improvement</td><td>${LOCALIQ_FB()}, updated September 23, 2026</td><td>Colder leads, lower close rates</td></tr>
<tr><td>Shared lead sites (Angi, Thumbtack)</td><td>No public price lists; set by demand or by you within a range</td><td>${ANGI_FAQ()}; Thumbtack help pages</td><td>Up to five pros on each Angi request</td></tr>
<tr><td>Exclusive lead vendors</td><td>Example: $150 to $180 for exclusive bathroom remodeling leads</td><td>${FIXR("Fixr")}, 2026 averages</td><td>What counts as "exclusive" and as a lead</td></tr>
<tr><td>Google Business Profile, reviews, SEO</td><td>No fee per lead; monthly cost ÷ calls, falling over time</td><td>Your own numbers</td><td>Takes months to build</td></tr>
<tr><td>Referrals and repeat customers</td><td>Near zero</td><td>Your own numbers</td><td>Only grows if you ask and stay in touch</td></tr>
<tr><td>Postcards and door hangers</td><td>Postage plus printing ÷ calls; see <a href="/guides/direct-mail-for-contractors">direct mail for contractors</a></td><td>Your own numbers</td><td>Needs a tracking number to measure</td></tr>
</tbody>
</table>
<p>For more detail on single channels, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead")}, ${A("/guides/facebook-and-nextdoor-ads-for-contractors", "Facebook and Nextdoor ads for contractors")} and ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor")}.</p>

<h2>How do you calculate cost per lead?</h2>
<ol>
<li><strong>Add up everything you spent on one channel for the month.</strong> Ad spend, lead fees, management fees, and the tools that only exist for that channel. Leaving out the agency fee is the most common mistake.</li>
<li><strong>Count the real leads from that channel.</strong> A real lead is a potential customer who asked about work you do, in your area. Spam, sales calls and wrong numbers don't count. Give each channel its own tracked number with ${A("/services/call-tracking", "call tracking")} so you know which is which.</li>
<li><strong>Divide:</strong> cost per lead = total spend ÷ real leads.</li>
<li><strong>Then do the one that matters:</strong> cost per booked job = total spend ÷ booked jobs. Or, the same thing: cost per lead ÷ booking rate.</li>
</ol>

<h2>Worked example: one plumbing company's month</h2>
<p>Example numbers, not a benchmark. Swap in yours.</p>
<table>
<thead><tr><th>Channel</th><th>Spend</th><th>Leads</th><th>Cost per lead</th><th>Booked jobs</th><th>Cost per booked job</th><th>Average ticket</th><th>Revenue</th></tr></thead>
<tbody>
<tr><td>Local Services Ads</td><td>$1,500</td><td>25</td><td>$60</td><td>12</td><td>$125</td><td>$450</td><td>$5,400</td></tr>
<tr><td>Google search ads (incl. $500 management)</td><td>$1,800</td><td>15</td><td>$120</td><td>6</td><td>$300</td><td>$1,500</td><td>$9,000</td></tr>
<tr><td>Thumbtack</td><td>$600</td><td>15</td><td>$40</td><td>3</td><td>$200</td><td>$300</td><td>$900</td></tr>
<tr><td>Google profile and reviews</td><td>$500</td><td>25</td><td>$20</td><td>15</td><td>$33</td><td>$400</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$4,400</strong></td><td><strong>80</strong></td><td><strong>$55</strong></td><td><strong>36</strong></td><td><strong>$122</strong></td><td></td><td><strong>$21,300</strong></td></tr>
</tbody>
</table>
<p>What this shows:</p>
<ul>
<li><strong>The cheapest lead wasn't the cheapest job.</strong> Thumbtack leads cost $40, a third of the search ad leads, but only 3 of 15 booked (20%), so each job cost $200 on a $300 ticket. That channel is losing money.</li>
<li><strong>The priciest lead was fine.</strong> Search ads cost $120 a lead, but they brought water heaters and repipes with a $1,500 average ticket. $300 to win a $1,500 job works.</li>
<li><strong>The owned channel won.</strong> The Google profile booked 15 of 25 leads (60%) at $33 a job, because those callers had already read the reviews.</li>
<li><strong>Overall:</strong> $21,300 of revenue from $4,400 of spend is about $4.84 back for every $1, and 36 of 80 leads booked (45%).</li>
</ul>

<h2>What is a good cost per lead for a contractor?</h2>
<p>Work backwards from the job, not forwards from a benchmark:</p>
<ol>
<li>Find your gross profit per job (ticket minus parts, labor and fees).</li>
<li>Decide the most you'll pay to win one job. Many owners cap it at about a third of gross profit.</li>
<li>Multiply by your booking rate. That's the most you can pay per lead.</li>
</ol>
<table>
<thead><tr><th>Job (example)</th><th>Average ticket</th><th>Gross profit</th><th>Max cost per job (a third)</th><th>Booking rate</th><th>Max cost per lead</th></tr></thead>
<tbody>
<tr><td>Drain cleaning</td><td>$250</td><td>$150</td><td>$50</td><td>50%</td><td>$25</td></tr>
<tr><td>Handyman visit</td><td>$300</td><td>$180</td><td>$60</td><td>50%</td><td>$30</td></tr>
<tr><td>Water heater replacement</td><td>$2,400</td><td>$900</td><td>$300</td><td>40%</td><td>$120</td></tr>
<tr><td>Exterior house painting</td><td>$5,000</td><td>$1,800</td><td>$600</td><td>25%</td><td>$150</td></tr>
<tr><td>AC system replacement</td><td>$9,000</td><td>$3,000</td><td>$1,000</td><td>30%</td><td>$300</td></tr>
<tr><td>Roof replacement</td><td>$15,000</td><td>$4,500</td><td>$1,500</td><td>20%</td><td>$300</td></tr>
</tbody>
</table>
<p>Compare the last column with the benchmarks above. A $129 search-ad lead is affordable for water heaters and AC systems, and impossible for a $250 drain call. That's why repair-heavy shops lean on their Google profile, Local Services Ads and repeat customers, and point paid search at big-ticket work. If you don't know your booking rate yet, track 20 leads per channel first.</p>

<h2>How to lower your cost per booked job</h2>
<ul>
<li><strong>Answer every call.</strong> A missed call from a paid channel is money spent for nothing. ${A("/services/ai-answering-service", "AI answering")} or ${A("/services/missed-call-text-back", "missed-call text-back")} catches the ones you can't pick up. See what missed calls cost with the ${A("/tools/missed-call-calculator", "missed call calculator")}.</li>
<li><strong>Reply fast to forms and messages.</strong> See ${A("/guides/speed-to-lead-home-services", "speed to lead for home services")}.</li>
<li><strong>Get more recent Google reviews.</strong> In ${BRIGHTLOCAL()}, 68% of consumers said they only use businesses rated four stars or more. Better reviews raise your booking rate on every channel.</li>
<li><strong>Follow up on every estimate.</strong> See ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</li>
<li><strong>Cut channels that lose money</strong> after 20 leads, and move the budget to the ones that book.</li>
<li><strong>Track sources properly.</strong> See ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}, and set your total budget with ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}.</li>
</ul>

<h2>What we do</h2>
<p>${ABOUT} We build the channels with the lowest cost per booked job: your Google Business Profile, a Google review request after every job, a website with a page per service and town, missed-call text-back and AI answering. Google Ads and Local Services Ads management is {{PRICE:ads}}. Run your numbers in the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")} and the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}, then get a ${A("/free-google-maps-audit", "free Google Maps audit")} or see ${A("/pricing", "pricing")}.</p>
`,
    faq: [
      ["What is the average cost per lead for contractors?", "It depends on the trade and channel. Recent data put Google Local Services Ads at about $25 to $76 per lead for most trades (Q1 2026), Google search ads at $47 to $228 median by trade, and Facebook lead ads for home improvement at $42.95."],
      ["How do you calculate cost per lead?", "Add up everything spent on one channel, including ad spend and management fees, and divide by the number of real leads it brought. Then divide the same spend by booked jobs to get cost per booked job."],
      ["What is a good cost per lead for tradesmen?", "One where your cost per booked job stays well under your profit per job. A common cap is a third of gross profit per job, multiplied by your booking rate. For a water heater with $900 profit and a 40% booking rate, that's about $120 per lead."],
      ["Is cost per lead or cost per booked job more important?", "Cost per booked job. A cheap lead that rarely books can cost more per job than an expensive lead that books often."],
      ["Which channel has the lowest cost per lead for contractors?", "Referrals, repeat customers and calls from your own Google Business Profile, since there's no fee per lead. Among paid channels, Local Services Ads often come in lower per lead than regular Google search ads."],
      ["How many leads do I need before judging a channel?", "At least 20 leads per channel, tracked to booked jobs. Fewer than that and one good or bad week can mislead you."],
    ],
  },
];
