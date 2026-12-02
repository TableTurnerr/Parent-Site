// Deck builder "blueprint" guides, batch B (added 2026-12-02, copied from the roofing blueprint families in
// roofing-b.mjs and roofing-d.mjs and rewritten for deck builders). Trade key: deck-builders. Example inputs match the
// free tools' deck preset (app/lib/trade-presets.ts): $12,000 average deck, 12 calls a week, 30% close, spring rush.
//
// Queries targeted and intent:
// 1. deck-builder-leads-without-angi: "deck builder leads without Angi", "deck leads without HomeAdvisor", "is Angi
//    worth it for deck builders", "how much do deck leads cost", "best deck builder lead sources". Intent: a deck
//    builder paying for shared leads wants cheaper sources and a way to compare them. Angle: cash AND consult hours per
//    signed deck (a deck consult is a site visit, a design and a proposal). Links, does not repeat,
//    deck-builder-marketing-ideas (ranked ideas) and angi-vs-thumbtack-vs-homeadvisor (how lead sites bill).
// 2. local-services-ads-for-deck-builders: "local services ads deck builder", "google guaranteed deck builder",
//    "can deck builders use local services ads", "deck builder LSA cost per lead". Intent: a deck builder deciding
//    whether Local Services Ads are even open to them and whether they pay. Angle: there is no deck category in the US
//    list; Carpenters mentions decking; what that means for job types, costs and disputes.
// 3. deck-builder-marketing-budget: "deck builder marketing budget", "how much should a deck company spend on
//    marketing". Intent: an owner wants a number and a way to check it. Angle: work back from the revenue goal, count
//    consult hours, and time spend to the February-May planning season. General benchmarks live in
//    how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-deck-builder: "does chatgpt recommend my deck company", "AI search for deck builders", "AEO for
//    deck builders". Intent: an owner heard homeowners ask ChatGPT for a deck builder and wants to know if they show up
//    and what to fix.
//
// Sources read 2026-12-02 (WebFetch / WebSearch):
// - Google Local Services Ads category list (support.google.com/localservices/answer/12174778): no deck builder
//   category in the US list; "Carpenters" described as working on "cabinetry, decking, drywalling, shelving and
//   remodeling"; Fencing services, General contractor, Handyman, Landscaping services, Pool contractor also listed.
// - Google Ads migration notice (support.google.com/google-ads/answer/17213585): August 2026 group named (plumbing, HVAC,
//   electrical, appliance repair, house cleaning, lawn care, roofing, pest control, moving); Carpenters not named;
//   broader groups late 2026, remaining categories 2027; manual disputes end, weekly budgets become daily averages,
//   one campaign-level target, Google Verified badge carries over.
// - Google LSA charging, ranking, reviews, credits and Verified badge pages, Google's Aug 20, 2025 blog post and Search
//   Engine Roundtable's Oct 20, 2025 date: as read directly on 2026-12-02 for roofing-b.mjs (same links reused).
// - Angi lead FAQ (intercom.help/angi ... 6221483): matched with no more than five pros; charged once both sides show
//   interest, even if you don't open or respond; fees vary with task, location and demand; no prices published.
// - The Valley Marketing Group, "deck builder Google Ads cost per lead 2026" (Aug 15, 2026): deck LSA $25-$50 a lead,
//   deck Search $30-$70 (their figures, citing Home Service Direct and ServicePro); 888-contractor Feb 2026 dataset
//   average LSA lead ~$53, ~44% booked; deck close rates 20-35%; seasonality Feb-May peak, Sept-Nov second peak,
//   June-Aug dip, Dec-Jan low in cold climates; LSA-only budget $800-$1,500 a month.
// - LocaliQ home services search benchmarks: no deck category; Construction & Contractors (General) CPL $165.67,
//   CPC $5.31, CVR 2.61%; home services median CPL $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Fixr deck cost guide (last updated Jan 11, 2023): about $14,000 for a 320 sq ft composite deck with railings,
//   typical $9,000-$20,000; installed $15-$25/sq ft pressure-treated, $28-$40/sq ft composite.
// - Houzz Pro, "Allocating a marketing budget for builders" (Aug 24, 2020): 12-20% of gross revenue for 1-5 years in
//   business, 6-12% for 5+ years; most small businesses spend 4% (Entrepreneur report, as cited by Houzz).
// - BrightLocal Local Consumer Review Survey 2026 (Feb 11, 2026, 1,002 US adults): 97% read reviews; 45% use ChatGPT or
//   other AI tools for local recommendations, up from 6% in 2025; 82% read AI review summaries.
// - OpenAI help "ChatGPT search" (9237897): search partners, approximate location, multiple ranking factors, "placement
//   is not guaranteed", OAI-SearchBot.
// - From the research file with its link: Lilach Bullock 400-search study (AI Overviews on 88% of local-service
//   searches); Google "AI features and your website" as read for roofing-d.mjs.
// Left out as unverifiable: Remodeling "Cost vs Value" 2025/2026 deck figures (jlconline.com returned 403), any Angi or
//   Thumbtack price for deck leads (none published; $75 is a labeled example), a Deck Specialist magazine 3% budget
//   figure (issuu page had no readable article text), any deck-specific marketing spend survey (none found).
// All close rates, consult counts, hourly values and channel lead counts in the math are labeled examples.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google (read 2026-12-02)
const LSA_CATS = (t = "Google's Local Services Ads category list") => A("https://support.google.com/localservices/answer/12174778?hl=en", t);
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);

// Cost, benchmark and survey sources (read 2026-12-02)
const ANGI_FAQ = (t = "Angi's lead FAQ") => A("https://intercom.help/angi/en/articles/6221483-opportunities-and-leads-frequently-asked-questions", t);
const VMG = (t = "The Valley Marketing Group") => A("https://thevalleymarketinggroup.com/blog/deck-builder-google-ads-cost-per-lead-2026/", t);
const LOCALIQ = (t = "LocaliQ's home services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);
const HOUZZ = (t = "Houzz Pro") => A("https://pro.houzz.com/pro-learn/blog/allocating-a-marketing-budget-for-builders", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Deck builder leads without Angi
  {
    slug: "deck-builder-leads-without-angi",
    path: "/guides/deck-builder-leads-without-angi",
    title: "Deck Builder Leads Without Angi: Cost per Signed Deck",
    description: "How to get deck builder leads without Angi or HomeAdvisor: compare Google, referrals, partners and job-site signs by cash and consult hours per signed deck.",
    h1: "Deck builder leads without Angi or HomeAdvisor: count the cash and the consult hours per signed deck",
    lede: "You can get deck leads without Angi or HomeAdvisor from your Google Maps listing, past customers, referral partners like landscapers and hot tub dealers, signs on your builds and Google ads. Judge each source on two numbers: the cash it takes to sign one deck, and how many consults you run to get there, because every consult is a site visit, a design and a proposal. Here's that math with example numbers you can swap for your own.",
    eyebrow: "Deck builder leads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what your deck leads really cost per signed deck?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per signed deck = cost per lead ÷ the share of leads that sign, plus the consults it took. With example numbers, a $75 shared lead that signs 8% of the time costs about $938 in cash and five consults per deck, roughly $2,438 all-in once your time counts. A referral or past-customer deck comes in under $1,000 all-in. The safe way off lead sites is to keep one paid source running while referrals, partners and your Google profile take over.</p></div>

<p>If you're searching for deck builder leads without Angi or HomeAdvisor, you've probably driven out to measure a backyard, spent an evening on a design, and then heard the homeowner "went with someone cheaper" who also got the lead. This page doesn't repeat how the lead sites bill (that's in our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or rank every marketing idea (see ${A("/guides/deck-builder-marketing-ideas", "deck builder marketing ideas ranked by cost per booked deck")}). It gives you one way to compare every source, so you know what to replace a lead site with.</p>

<h2>How much does a deck lead from Angi really cost?</h2>
<p>Angi doesn't publish prices. ${ANGI_FAQ()} says fees vary with the "task, homeowner location, and demand for the work", that a homeowner's request is matched with no more than five pros, and that you're charged once you and the homeowner both show interest, even if you never open or answer the lead. So the invoice price is only the start. The real cost depends on how many of those shared leads become a consult, and how many consults become a signed deck.</p>
<p>Deck jobs make shared leads more expensive than they look, for one reason: the consult. A painter can quote a room from photos. You usually can't price a deck without seeing the grade, the house wall, the door height and where the footings go.</p>

<h2>How do you work out cost per signed deck?</h2>
<div class="callout"><p><strong>The formula:</strong> cost per signed deck = (cost per lead ÷ share of leads that sign) + (consults per signed deck × what a consult costs you).</p>
<p><strong>Worked example (example numbers):</strong> say you pay $75 a lead. Of 100 leads, 40 become consults (40%) and you sign 8 of those (20% of consults). That's 8 decks from 100 leads, an 8% lead-to-signed rate. Cash: $7,500 ÷ 8 = <strong>$938 per signed deck</strong>. Consults: 40 ÷ 8 = 5 per deck. Say a consult takes 4 hours all in (drive, measure, design, proposal) and your time is worth $75 an hour: $300 a consult, so 5 × $300 = $1,500. All-in: $938 + $1,500 = <strong>$2,438 per signed deck</strong>, about 20% of a $12,000 deck.</p></div>
<p>Most deck builders track the cash and forget the hours. In spring, the hours are the part you're short of.</p>

<h2>Deck lead sources compared by cost per signed deck</h2>
<p>Cost-per-lead figures are from the sources named. Close rates and consult counts are <strong>example numbers</strong> to show the math, with consults at $300 each as above. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Example lead-to-signed rate</th><th>Cash per signed deck</th><th>Example consults per deck</th><th>All-in per deck</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>Not published; $75 as an example</td><td>8%</td><td>$75 ÷ 0.08 = $938</td><td>5</td><td>$2,438</td></tr>
<tr><td>Google Local Services Ads (only if Google accepts you, see below)</td><td>$25 to $50 (${VMG()}'s figure for deck builders, 2026); $50 used</td><td>20%</td><td>$50 ÷ 0.20 = $250</td><td>3</td><td>$1,150</td></tr>
<tr><td>Google Search ads</td><td>$165.67, the "Construction & Contractors (General)" median in ${LOCALIQ()}</td><td>15%</td><td>$165.67 ÷ 0.15 = $1,104</td><td>4</td><td>$2,304</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $1,000 a month ÷ 10 calls = $100</td><td>25%</td><td>$100 ÷ 0.25 = $400</td><td>3</td><td>$1,300</td></tr>
<tr><td>Referral partners and past customers</td><td>Your thank-you. Example: $250 per signed deck</td><td>Paid only when signed</td><td>$250</td><td>2</td><td>$850</td></tr>
<tr><td>Job-site sign and door hangers</td><td>Example: $80 per build, one new deck per 5 builds</td><td>n/a</td><td>$80 × 5 = $400</td><td>2</td><td>$1,000</td></tr>
</tbody>
</table>
<p>Honest notes on that table. LocaliQ's benchmarks have no deck category, so the Search ads row uses the broader contractor median from 3,211 campaigns between April 2024 and March 2025; The Valley Marketing Group puts deck Search leads lower, at $30 to $70. Their deck numbers are an agency's figures, not Google's. And Google has no deck builder category in Local Services Ads at all; our ${A("/guides/local-services-ads-for-deck-builders", "Local Services Ads guide for deck builders")} explains the Carpenters route and its catches.</p>
<p>Want the same comparison with your own numbers? Our ${A("/tools/cost-per-lead-calculator?trade=deck-builders", "cost per lead calculator, preloaded for deck builders")} starts from a $12,000 deck and a 30% close rate, and you can change both.</p>

<h2>Why referrals, partners and past customers win for deck builders</h2>
<p>They win on cash and on hours. A homeowner who stood on their neighbor's deck, or was sent by their landscaper, already likes your work and usually has a budget that fits. That's why they need fewer consults per signed deck.</p>
<ul>
<li><strong>Past customers:</strong> wood decks need cleaning and restaining, older decks need boards and railings replaced, and happy customers add stairs, lighting, a pergola or a privacy wall. A spring text to your past-customer list costs almost nothing.</li>
<li><strong>Referral partners:</strong> landscapers and patio installers who don't build decks, pool and hot tub dealers, home inspectors and realtors, and the lumberyard counter. A thank-you for a signed referral is common; check your state's rules first.</li>
<li><strong>The build itself:</strong> a deck takes days to weeks and the whole street sees it. A sign out front (with the owner's OK) and door hangers on nearby houses turn one build into the next consult.</li>
<li><strong>Google Maps:</strong> homeowners searching "deck builders near me" see three businesses in the map pack first. Photos of finished decks and framing, and how many recent Google reviews you have, decide a lot of who's there. Checklist: ${A("/guides/how-to-rank-higher-on-google-maps-for-deck-builders", "how to rank higher on Google Maps for deck builders")}.</li>
</ul>
<p>Reviews are the part you can move fastest: ${A("/results/presidential-roofing", "Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days")} working with us. Deck-specific scripts are in ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get more Google reviews for deck builders")}.</p>

<h2>How do you cut consult hours on any lead source?</h2>
<p>You can't control what a lead site charges, but you can control how many dead-end consults you run. Ask before you drive out:</p>
<ol>
<li>New deck, replacement or repair?</li>
<li>Rough size, and wood or composite?</li>
<li>A budget range. Give them yours: ${FIXR_DECK()} (last updated January 2023) put a 320-square-foot composite deck with railings at about $14,000, with most projects between $9,000 and $20,000. Your local prices may be higher now.</li>
<li>When they want it built, and whether there's an HOA or permit to deal with.</li>
<li>Two photos of the backyard by text.</li>
</ol>
<p>A homeowner hoping for a $4,000 composite deck is better found on a five-minute call than after a four-hour design. Then follow up on every proposal you do send; our sibling guide on ${A("/guides/deck-estimate-follow-up", "deck estimate follow-up")} has the texts.</p>

<h2>What about exclusive deck leads or booked consultations?</h2>
<p>Some sellers offer exclusive leads or set appointments. They cost more per lead, so work it backward before you sign:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = (the most you'll pay all-in per signed deck − consult cost per deck) × the share of those leads that sign.</p>
<p><strong>Example numbers:</strong> you'll pay up to $1,500 all-in per signed deck. A seller's leads sign 15% of the time and need 3 consults per deck ($900). ($1,500 − $900) × 0.15 = <strong>$90 a lead</strong>. Check: $90 ÷ 0.15 = $600 cash + $900 consults = $1,500.</p></div>
<p>Ask in writing how leads are generated, whether anyone else gets the same homeowner, how refunds work, and whether there's a minimum spend. Run one test month and do the division before you commit to more.</p>

<h2>Where should a deck builder start if they quit Angi?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while you're setting posts. See ${A("/guides/missed-call-cost-for-deck-builders", "what missed calls cost a deck builder")}.</li>
<li><strong>Qualify on the phone</strong> with the five questions above, so your consults go to real budgets.</li>
<li><strong>Get your Google profile and reviews in shape</strong> before late winter, when homeowners start planning.</li>
<li><strong>Line up three or four referral partners</strong> and text your past customers every spring.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before: keep it until your all-in cost per signed deck from other sources is lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every build, missed-call text-back while you're on a job, proposal follow-ups and spring campaigns to past customers. Review requests are {{PRICE:reviews}}. If you'd rather keep doing this yourself, everything on this page works without us.</p>
`,
    faq: [
      ["How can a deck builder get leads without Angi or HomeAdvisor?", "The main alternatives are past customers, referral partners such as landscapers and hot tub dealers, signs and door hangers on your builds, your Google Maps listing and website, and Google ads. Compare them by cash and consult hours per signed deck, not cost per lead."],
      ["How do I calculate cost per signed deck?", "Divide your cost per lead by the share of leads that sign, then add the consults it took times what a consult costs you. Example: a 75 dollar lead that signs 8% of the time is about 938 dollars in cash, plus 5 consults at 300 dollars each, about 2,438 dollars all-in."],
      ["How much do deck leads cost on Angi?", "Angi doesn't publish prices. Its lead FAQ says fees vary with the task, the homeowner's location and demand, a request goes to no more than five pros, and you're charged once both sides show interest. Ask for current terms in writing."],
      ["Why do shared leads cost deck builders more than other trades?", "Because most decks need a site visit, measurements, a design and a written proposal before you can price them. When a lead is shared with several builders, you run more of those consults per signed deck, and that time is a real cost."],
      ["What is the cheapest source of deck leads?", "Usually past customers, referral partners and decks you build where neighbors can see them, because nobody else gets those leads and the homeowner already trusts your work. Your Google Maps listing is next once it has photos and steady reviews."],
      ["Should I stop buying shared deck leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews and referral partners, then cut it when your all-in cost per signed deck from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for deck builders
  {
    slug: "local-services-ads-for-deck-builders",
    path: "/guides/local-services-ads-for-deck-builders",
    title: "Local Services Ads for Deck Builders: Category and Cost",
    description: "Can deck builders run Google Local Services Ads? There's no deck category, but Carpenters covers decking. What leads cost, the catches and the math per deck.",
    h1: "Google Local Services Ads for deck builders: which category, what leads cost, and when they pay",
    lede: "Google has no deck builder category in Local Services Ads in the US, but its Carpenters category lists decking, so some deck builders get in that way. You pay per lead (a call, message or booking), not per click; one agency puts deck leads at $25 to $50, and Google publishes no prices. It pays when you answer fast, switch off the carpentry work you don't do, and your cost per signed deck comes in under your limit.",
    eyebrow: "Deck builder ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your deck company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> there's no deck category, so most deck builders apply under Carpenters, which Google describes as cabinetry, decking, drywall, shelving and remodeling. That means calls for work you don't do unless you switch those job types off, and Google no longer credits "job type not serviced" leads. You pay for valid leads, including missed calls over 20 seconds during your business hours. Google replaced Google Guaranteed with a Google Verified badge in October 2025, and your Google reviews affect where you show.</p></div>

<p>This is the deck builder version. For sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across trades, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>Is there a Local Services Ads category for deck builders?</h2>
<p>No. When we checked ${LSA_CATS()} in December 2026, the US home services list had no deck builder or patio category. The closest fits:</p>
<ul>
<li><strong>Carpenters:</strong> Google's description is a provider who "works on cabinetry, decking, drywalling, shelving and remodeling". This is where most deck builders land.</li>
<li><strong>Fencing services</strong>, if you also build fences.</li>
<li><strong>General contractor</strong> or <strong>Handyman</strong>, if that honestly describes your business. Both pull in a wide mix of jobs.</li>
<li><strong>Landscaping services</strong> or <strong>Pool contractor</strong>, only if you really do that work.</li>
</ul>
<p>Google decides who's eligible and runs its own screening, which can include license and insurance checks depending on your state. Don't sign up for a category to get in front of deck buyers if you don't do the rest of that category's work: you'll pay for those calls.</p>

<h2>How do Google Local Services Ads charge deck builders?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls can cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> The same number or email again within 15 days isn't charged again.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>The missed-call rule hits deck builders hard in spring. You're on a ladder setting a ledger board, the phone rings, the homeowner waits 25 seconds and hangs up: that's a paid lead you never spoke to, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show. Our guide on ${A("/guides/missed-call-cost-for-deck-builders", "what missed calls cost deck builders")} does that math.</p>

<h2>What does a deck lead cost on Local Services Ads?</h2>
<p>Google doesn't publish prices. Here's what we could find, with dates:</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>${VMG()} (August 2026)</td><td>$25 to $50 for deck builders</td><td>An agency's figure, citing other agencies' data; it doesn't say which category those builders were listed under</td></tr>
<tr><td>Same article, 888-contractor dataset (February 2026)</td><td>About $53 on average, with about 44% of leads booking</td><td>All home services, not decks</td></tr>
<tr><td>For comparison: Google Search ads, ${LOCALIQ("LocaliQ")}</td><td>$165.67 for "Construction & Contractors (General)"</td><td>No deck category; campaigns from April 2024 to March 2025; not Local Services Ads</td></tr>
</tbody>
</table>
<p>Under the Carpenters category, expect some calls for cabinets, shelving and drywall unless those job types are off. Those count toward your spend.</p>

<h2>Is it worth it? Do the math per signed deck</h2>
<div class="callout"><p><strong>The formula:</strong> cost per signed deck = monthly spend ÷ decks signed from those leads.</p>
<p><strong>Worked example (example numbers):</strong> say you spend $1,500 in a month at $50 a lead: 30 leads. Eight are spam, wrong numbers or small carpentry jobs you don't want. Of the 22 deck inquiries, 10 become consults, and you sign 3 (a 30% close rate). $1,500 ÷ 3 = <strong>$500 per signed deck</strong>, about 4% of a $12,000 deck. Add your consult time: 10 consults at 4 hours is 40 hours for 3 decks.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per signed deck × your lead-to-signed rate. Here that rate is 3 ÷ 30 = 10%. If you'll pay $800 per deck, your ceiling is $80 a lead.</p></div>
<p>To compare this with shared leads, referrals and job-site signs on the same math, including consult hours, see ${A("/guides/deck-builder-leads-without-angi", "deck builder leads without Angi")}.</p>

<h2>Settings that keep deck lead costs down</h2>
<ul>
<li><strong>Job types:</strong> go through every job type under your category and switch off anything that isn't deck work you want. This matters more for deck builders than most trades, because the Carpenters category is broad.</li>
<li><strong>Service area:</strong> only the towns you'll drive to for a consult. A lead 80 minutes away that you turn down is still paid, and Google no longer credits "area not serviced".</li>
<li><strong>Hours:</strong> list only hours someone answers. If homeowners call after work and nobody picks up then, leave those hours off and let message leads cover them instead of paying for missed calls.</li>
<li><strong>Budget by season:</strong> The Valley Marketing Group sees deck searches peak February through May, a second peak September through November, and a dip June through August once the spring backlog fills calendars. Raise the budget ahead of the planning season and cut it when you're booked out.</li>
<li><strong>Mark every lead:</strong> note whether it became a consult and whether it signed. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" one Google Verified badge would replace Google Guaranteed, Google Screened and License Verified by Google. ${SERT()} reported the switch as effective October 20, 2025. ${LSA_VERIFIED()} adds that advertisers who already met the checks got the badge automatically, that the money-back guarantee ended (homeowners could only claim for services booked before December 7, 2025), and that ranking isn't affected by the change. If your truck, yard signs or proposals still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for deck builder Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says your reviews are managed through your Google Business Profile, and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} also lists response time, photos and completed checks next to your bid. So every Google review helps twice: in the map pack and in your ads. Deck customers rarely think to leave one; a text with your review link while they're enjoying the finished deck works far better than asking at the last invoice. Scripts: ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get more Google reviews for deck builders")}.</p>

<h2>Can you dispute bad deck leads?</h2>
<p>Less than you used to. Google reassesses charged leads over time and may credit low-quality ones automatically, usually within 30 days. But ${LSA_CREDITS()} says Google no longer credits "job type not serviced" or "geo not serviced" leads, so a cabinet call under the Carpenters category is yours to pay for if that job type is on.</p>
<p>${LSA_MIGRATION()} says Local Services Ads are moving into Google Ads. The first group, from August 2026, names trades like roofing, HVAC and plumbing; Carpenters isn't named. Broader groups follow in late 2026, and any categories not moved in 2026 go in 2027. After your account moves, manual lead disputes end, weekly budgets become daily averages, and one target cost per lead applies to the whole campaign. Your Google Verified badge carries over.</p>

<h2>When are Local Services Ads worth it for a deck builder, and when not?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Google accepts you in a category that fits your real work</td><td>The only way in is a category you mostly don't do</td></tr>
<tr><td>Calls get answered, even when you're on a build</td><td>Most daytime calls go to voicemail</td></tr>
<tr><td>Your Google rating and review count are close to the builders around you</td><td>You have a handful of reviews and they have dozens</td></tr>
<tr><td>Your cost per signed deck is under your ceiling after 60 to 90 days</td><td>You can't tell which decks came from the ads</td></tr>
</tbody>
</table>
<p>If Local Services Ads aren't open to you, Google Search ads on build and replacement terms are the usual alternative; the trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}. Before you spend on either, get a ${A("/free-google-maps-audit", "free Google Maps audit")} to see how your reviews and profile stack up against the builders who'd show next to you.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. On every package we work on what these ads rank on: Google reviews after every build, a managed Google Business Profile, and calls that get answered, with ${A("/services/ai-answering-service", "AI answering")} that picks up when you're on a build or another call.</p>
`,
    faq: [
      ["Can deck builders use Google Local Services Ads?", "There's no deck builder category in the US list. Google's Carpenters category description includes decking, so many deck builders apply there. Fencing services or General contractor can fit if you do that work too. Google decides eligibility."],
      ["How much do Local Services Ads cost for deck builders?", "Google doesn't publish prices. One agency put deck builder leads at about 25 to 50 dollars in 2026, and its wider home-services dataset averaged about 53 dollars a lead. Prices vary by town, job type and season."],
      ["Will I get cabinet and drywall calls under the Carpenters category?", "You can, because Google describes Carpenters as cabinetry, decking, drywall, shelving and remodeling. Switch off every job type you don't want. Google no longer credits leads for job types you didn't want to serve."],
      ["Do I pay for missed calls with Local Services Ads?", "Sometimes. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and missed calls can also hurt your ranking."],
      ["Is Google Guaranteed still available for deck builders?", "No. Google replaced Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge in October 2025, and ended the money-back guarantee for services booked from December 7, 2025."],
      ["When should a deck builder run Local Services Ads?", "Raise the budget ahead of the late winter and spring planning season, when one agency sees deck searches peak from February through May, and lower it once your build calendar is full."],
    ],
  },

  // ---------------------------------------------------------------- 3. Deck builder marketing budget
  {
    slug: "deck-builder-marketing-budget",
    path: "/guides/deck-builder-marketing-budget",
    title: "Deck Builder Marketing Budget: How Much to Spend (Math)",
    description: "How much a deck builder should spend on marketing: work back from your revenue goal to decks, consults, leads and a budget per channel. A worked example.",
    h1: "How much should a deck builder spend on marketing?",
    lede: "Published guidance runs from about 4% of revenue (what most small businesses spend) to 12% to 20% for a builder in its first five years. A better answer comes from working backward: revenue goal ÷ average deck = decks, decks ÷ close rate = consults, consults ÷ the share of leads that reach a consult = leads, and leads × cost per lead for each channel = your budget. Here it is worked through for a deck company with a $1.08 million goal.",
    eyebrow: "Deck builder budget", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a deck marketing budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use a percentage of revenue as a sanity check, not a target. In the example below, $1.08 million at $12,000 a deck needs 90 decks, 300 consults and 600 leads, and a channel mix that costs about $47,000, or 4.4% of revenue. Raising your close rate from 30% to 35% cuts 60 paid leads and 43 consults a year: about $5,900 in marketing and, at an example 4 hours a consult, 172 hours of your time. Spend most of your ad money in the February to May planning season.</p></div>

<p>A percentage tells you whether you're in a normal range. It doesn't tell you whether the money turns into decks, or whether you'll have the hours to run the consults it creates. General benchmarks across trades are in ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}, and the ideas themselves are ranked in ${A("/guides/deck-builder-marketing-ideas", "deck builder marketing ideas")}. This page builds the deck number from the job up.</p>

<h2>What percentage of revenue should a deck builder spend on marketing?</h2>
<p>We couldn't find a survey of what deck builders actually spend. The closest guidance: ${HOUZZ()} (2020) cites industry experts recommending 12 to 20% of gross revenue for builders in their first five years and 6 to 12% after that, and an Entrepreneur report that most small businesses spend about 4%. Treat these as guardrails.</p>
<table>
<thead><tr><th>Yearly revenue</th><th>4%</th><th>8%</th><th>12%</th></tr></thead>
<tbody>
<tr><td>$500,000</td><td>$20,000 ($1,667/mo)</td><td>$40,000 ($3,333/mo)</td><td>$60,000 ($5,000/mo)</td></tr>
<tr><td>$1,000,000</td><td>$40,000 ($3,333/mo)</td><td>$80,000 ($6,667/mo)</td><td>$120,000 ($10,000/mo)</td></tr>
<tr><td>$2,000,000</td><td>$80,000 ($6,667/mo)</td><td>$160,000 ($13,333/mo)</td><td>$240,000 ($20,000/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a deck company?</h2>
<p>Count everything you pay to get a homeowner to call, text or fill in a form:</p>
<ul>
<li>Ad spend (Google Search, Local Services Ads if you qualify, social) and any management fees.</li>
<li>Lead sites and their memberships.</li>
<li>Website, hosting, and the tools that answer, text and follow up.</li>
<li>Job-site signs, door hangers, truck lettering and mailers.</li>
<li>Home and garden show booths, and any fees for a decking brand's builder program.</li>
<li>Referral thank-yous.</li>
</ul>
<p>Design time and renderings usually sit under sales, not marketing. Decide once and keep it the same every year so you can compare.</p>

<h2>How to build a deck marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal</strong> from new work, leaving out decks already signed.</li>
<li><strong>Average deck.</strong> ${FIXR_DECK()} (last updated January 2023) put a 320-square-foot composite deck with railings at about $14,000, with most between $9,000 and $20,000. Use your own average contract.</li>
<li><strong>Close rate on consults.</strong> ${VMG()}, an agency, says a deck contractor might close 20 to 35% of leads; measure yours on consults. Referrals usually close higher, shared leads lower.</li>
<li><strong>Lead-to-consult rate:</strong> the share of leads you actually go out and measure.</li>
<li><strong>Cost per lead by channel,</strong> from your invoices or the published figures below.</li>
</ol>

<h2>Worked example: a $1.08 million deck goal</h2>
<p>All numbers here are <strong>example numbers</strong>, matching the defaults in our free tools for deck builders. Swap in yours.</p>
<div class="callout"><p><strong>Decks needed:</strong> $1,080,000 ÷ $12,000 average deck = <strong>90 decks</strong>.</p>
<p><strong>Consults needed:</strong> 90 ÷ 30% close rate = <strong>300 consults</strong>.</p>
<p><strong>Leads needed:</strong> 300 ÷ 50% of leads that reach a consult = <strong>600 leads</strong>.</p>
<p><strong>Referral and past-customer leads:</strong> say 30% = 180 leads. That leaves <strong>420 leads</strong> to buy or earn, which at the same rates become 63 of your 90 decks.</p></div>
<table>
<thead><tr><th>Channel</th><th>Leads</th><th>Cost per lead</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website ($1,500/mo)</td><td>180</td><td>$100</td><td>$18,000</td></tr>
<tr><td>Local Services Ads under Carpenters, if Google accepts you</td><td>120</td><td>$50 (top of one agency's $25 to $50 deck range)</td><td>$6,000</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$165.67 (${LOCALIQ("LocaliQ")} general contractor median)</td><td>$9,940</td></tr>
<tr><td>Job-site signs and door hangers ($80 × 90 builds)</td><td>60</td><td>$120</td><td>$7,200</td></tr>
<tr><td>Follow-up, texting and CRM tools</td><td>(makes the rest close)</td><td>n/a</td><td>$6,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>420</strong></td><td></td><td><strong>$47,140 (4.4% of $1.08M)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per deck:</strong> $47,140 ÷ 63 decks = <strong>about $748 per signed deck</strong>, about 6% of a $12,000 deck. If $748 is more than you'll pay, change the mix or the close rate, not just the total. Referral thank-yous aren't in the table; if you pay them, add them (27 referral decks × a $250 example thank-you = $6,750). Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any single channel.</p>
<p>The decks drive the total, not the revenue. If your average deck is $20,000, the same 90 decks is $1.8 million and the same $47,140 is 2.6% of revenue. A builder who also does a lot of $3,000 repairs and resurfacing needs far more jobs for the same revenue, so the percentage climbs.</p>

<h2>Why close rate matters more than budget for deck builders</h2>
<p>Same example, one change: close 35% of consults instead of 30%.</p>
<ul>
<li>Consults needed: 90 ÷ 0.35 = 257 (down from 300), so <strong>43 fewer consults</strong>. At an example 4 hours each, that's 172 hours back in your spring.</li>
<li>Leads needed: 257 ÷ 0.50 = 514 (down from 600).</li>
<li>Leads to buy or earn after 30% referrals (154): 360 (down from 420), so <strong>60 fewer</strong>.</li>
<li>At the blended paid cost above ($41,140 ÷ 420 leads = about $98 a lead), that's <strong>about $5,900 a year</strong> you don't have to spend.</li>
</ul>
<p>Most of that gap is usually follow-up on proposals. Many homeowners compare more than one deck quote and take their time on a purchase this size. Our guide on ${A("/guides/deck-estimate-follow-up", "following up on deck estimates")} covers the texts that move that number.</p>

<h2>How should a deck builder's budget change through the year?</h2>
<p>${VMG("One deck-focused agency")} sees search volume peak February through May, a second peak September through November, a dip in new leads June through August while spring backlogs fill calendars, and little activity December through January in cold climates. Split your budget in two:</p>
<ul>
<li><strong>Always on:</strong> Google profile, reviews, website, follow-up and past-customer texts. These build slowly. Stop them for a winter and spring starts from behind.</li>
<li><strong>Flexible:</strong> ad spend. Start it in late winter before the planning rush, push hardest February through May, and cut it once you're booked out. Our ${A("/guides/deck-builder-busy-season-playbook", "deck builder busy season playbook")} and ${A("/guides/deck-builder-slow-season-marketing", "slow season guide")} cover both ends.</li>
</ul>

<h2>Signs your deck marketing budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> gaps in your build calendar in May and June, you can't name where last month's signed decks came from, or one source brings almost everything.</li>
<li><strong>Too high:</strong> you're running more consults than you can design, calls go unanswered, proposals go out with no follow-up, or your cost per signed deck keeps rising while the deck count stays flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to shared leads while your Google reviews and past-customer list sit untouched.</li>
</ul>

<h2>Deck builder marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New (under 2 years, few reviews)</td><td>More on paid leads plus heavy review collection on every build</td><td>Paid sources fill the calendar while the free ones build</td></tr>
<tr><td>Established, a full portfolio and 50+ Google reviews</td><td>More on Google Maps, project photos, referral partners and past customers; ads to fill gaps</td><td>Sources nobody else is sold get cheaper per deck over time</td></tr>
<tr><td>Expanding into new towns</td><td>Town pages on your website, ads aimed at the new area, signs on the first builds there</td><td>You have no word of mouth there yet</td></tr>
</tbody>
</table>
<p>This is from planning with contractors, not survey data. Whatever stage you're at, track every lead's source from day one: ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}.</p>
`,
    faq: [
      ["How much should a deck builder spend on marketing?", "Published guidance runs from about 4% of revenue, what most small businesses spend, to 12% to 20% for a builder in its first five years. Build the real number from your goal: decks needed, consults needed, leads needed, then cost per lead by channel."],
      ["How do I calculate how many deck leads I need?", "Divide your revenue goal by your average deck to get decks, divide decks by your close rate to get consults, then divide consults by the share of leads you go out to measure. Example: 90 decks at a 30% close rate and 50% consult rate is 600 leads."],
      ["What is a good cost per signed deck?", "It depends on your average deck and margin. Decide the most you'll pay per deck first, then check each channel: cost per lead divided by the share of leads that sign, plus the consult hours it took. In our example the blend came to about 748 dollars a deck."],
      ["When should deck builders spend the most on ads?", "Ahead of and during the planning season. One deck-focused agency sees searches peak February through May, with a second peak September through November. Keep reviews, your Google profile and follow-up running all year."],
      ["Is it better to raise my budget or my close rate?", "Usually close rate first. In our example, going from 30% to 35% cut 60 paid leads and 43 consults a year, about 5,900 dollars in marketing and, at 4 hours a consult, 172 hours. Consistent proposal follow-up is the usual fix."],
      ["Should design time count as marketing spend?", "Most builders count design time and renderings as a sales cost, not marketing. Either way is fine as long as you decide once and keep it the same every year, so you can compare."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend deck builder
  {
    slug: "chatgpt-recommend-deck-builder",
    path: "/guides/chatgpt-recommend-deck-builder",
    title: "Does ChatGPT Recommend Your Deck Company? How to Check",
    description: "Find out if ChatGPT names your deck building company: how AI assistants pick local deck builders, a 5-prompt test you can run today, and what to fix first.",
    h1: "Does ChatGPT recommend your deck company? How AI picks deck builders, and a 5-prompt test",
    lede: "Ask ChatGPT for the best deck builder in your town and it will usually name a handful of companies. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the builders it names tend to have strong reviews, the same details everywhere, clear pages for each kind of deck, and mentions on other sites. Run the 5 prompts below today to see where you stand.",
    eyebrow: "AI search for deck builders",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your deck company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used ChatGPT or other AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each deck you build, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a deck builder?</h2>
<p>Here's what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>When it uses outside search providers, ChatGPT usually rewrites the question into one or more targeted searches.</li>
<li>It may use your approximate location for local results, and third-party providers can supply nearby business listings.</li>
<li>It ranks results using "multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>A website is eligible to be included if it lets OpenAI's search crawler, OAI-SearchBot, in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements for AI Overviews or AI Mode beyond being indexed and eligible to show in Search, and it lists checking that your Business Profile information is up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>In practice, AI assistants mostly repeat what the web already says about you. Anyone who promises you a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test for deck builders (15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off) and make sure it searches the web. Run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best deck builders in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"Who installs composite decks near [town]?"</strong> The material question. AI tends to name builders whose pages and reviews clearly mention composite work.</li>
<li><strong>"My deck has soft boards and a wobbly railing. Who repairs or replaces decks in [town]?"</strong> The repair and safety version, which many builders' websites never mention.</li>
<li><strong>"Is [your company] a good deck builder? What do reviews say?"</strong> Checks whether the AI knows you and summarizes your reviews fairly.</li>
<li><strong>"Compare [your company] and [the builder you lose to most] for a new deck in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only in prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong towns, "wood decks only" when you build composite</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint about a delayed start</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a "best of" list you're not on</td></tr>
</tbody>
</table>

<h2>What is an AI recommendation worth to a deck builder?</h2>
<div class="callout"><p><strong>Example (example numbers):</strong> start asking every new caller "how did you find us?" Say 3 calls a month start with an AI answer, and you sign 30% of them at a $12,000 average deck: 3 × 0.30 × $12,000 = <strong>$10,800 a month</strong> in signed work. Over a February-to-May planning season that's about $43,200. Flip it: if a competitor is named in your place, that's what goes to them. Use your own count, close rate and average deck.</p></div>

<h2>Why isn't ChatGPT recommending my deck company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add a page per service</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or towns across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp, Houzz and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers outdoor services")</td><td>Website doesn't say what you build, where</td><td>One page each for composite decks, wood decks, deck replacement, repair, railings and stairs, covered decks and pergolas, with your towns</td></tr>
<tr><td>Competitor named from a "best deck builders in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where homeowners look: chamber of commerce, BBB, your decking brand's builder finder, home show exhibitor lists</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers, or services live only in photo galleries</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; write services and towns in plain text next to the photos</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Primary category "Deck builder", every service listed, photos of finished decks and of framing and footings, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-deck-builders", "Google Business Profile for deck builders")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that mention the job ("composite deck with stairs to the patio, finished in eight days, cleaned up every screw") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "how to get more Google reviews for deck builders")}.</li>
<li><strong>Clear service and project pages.</strong> A gallery alone tells an AI very little. Each project page should say what was built, the material, and the town. Our ${A("/guides/deck-builder-seo", "SEO guide for deck builders")} covers project and material pages.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> A decking brand's builder finder if you qualify, local association memberships, a home show, a community sponsorship that gets written up.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about decks?</h2>
<p>They ask the questions that come before the call, and the AI answers with whatever pages explain it best, sometimes with a builder's name attached. Each is worth a plain-words page on your site, written for your town:</p>
<ul>
<li>How much does a deck cost in [town]? Give a real range and what moves it. For reference, ${FIXR_DECK()} (last updated January 2023) listed about $15 to $25 a square foot installed for pressure-treated wood and $28 to $40 for composite; say what you see locally today.</li>
<li>Composite or wood: which lasts longer, and what upkeep does each need?</li>
<li>Do I need a permit for a deck in [town], and who pulls it?</li>
<li>Should I repair or replace my deck? What are the warning signs?</li>
<li>Can my deck hold a hot tub?</li>
<li>How far ahead do I need to book a deck builder for summer?</li>
</ul>
<p>That last one works in your favor: the honest answer, "call in late winter, spring fills fast", is exactly what gets homeowners to call you early.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a link, phone number or map listing for each builder named, and a homeowner reading one after work calls right then. If that call goes to voicemail, they tap the next name. Our guide to ${A("/guides/after-hours-calls-for-deck-builders", "after-hours calls for deck builders")} covers how to catch them.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New pages have to be crawled and indexed first, and reviews build over months. Run the same 5 prompts once a month, write down the results, and judge by the trend. If you start in the fall, you have the winter to get ready before planning season.</p>

<h2>Where we fit</h2>
<p>${WHO} Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local deck builders?", "Yes, when it searches the web it often names a few local builders. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my deck company?", "Open ChatGPT in a private window with web search on and ask: who are the best deck builders in your town, who installs composite decks nearby, who repairs a wobbly deck, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my deck company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website that's mostly photos without text, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations for deck builders?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews. Recent reviews that mention the material, the town and the result give AI tools better material."],
      ["Is AI search optimization different from SEO for deck builders?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements to appear in AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
