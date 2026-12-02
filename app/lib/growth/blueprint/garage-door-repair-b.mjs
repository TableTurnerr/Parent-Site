// Garage door "blueprint" guides, batch B (added 2026-12-02). Copied from the roofing blueprint (roofing-b.mjs and
// roofing-d.mjs) in the garage door trade's own words: small repair tickets ($350 example from trade-presets), urgent
// calls (broken spring, car stuck inside, door stuck open at night), cold snaps and holiday weeks, the sticker on the
// opener, and Google's Advanced Verification rule for garage door advertisers.
//
// Queries targeted and intent:
// 1. garage-door-leads-without-angi: "garage door leads without Angi", "garage door leads without HomeAdvisor", "is Angi
//    worth it for garage door companies", "how much do garage door leads cost", "best garage door lead sources". Intent:
//    an owner paying for shared leads wants cheaper sources and a way to compare them. Angle: cost per PAYING customer
//    against a small repair ticket. Links (does not repeat) angi-vs-thumbtack-vs-homeadvisor, garage-door-marketing-ideas
//    and exclusive-vs-shared-leads.
// 2. local-services-ads-for-garage-door-companies: "garage door local services ads cost", "garage door LSA cost per
//    lead", "google guaranteed garage door", "google advanced verification garage door", "is LSA worth it garage door".
//    Intent: an owner deciding whether to start or keep Local Services Ads. Setup steps live in
//    local-services-ads-for-contractors and trade-by-trade prices in google-local-services-ads-cost-per-lead; this page
//    is the garage door math (SearchLight 2026 data, ticket ceiling), Advanced Verification and settings.
// 3. garage-door-marketing-budget: "garage door marketing budget", "how much should a garage door company spend on
//    marketing". Intent: an owner wants a number and a way to check it. Angle: work back from jobs and calls, not
//    percentages. General benchmarks live in how-much-should-contractors-spend-on-marketing.
// 4. chatgpt-recommend-garage-door-company: "does chatgpt recommend my garage door company", "AI search for garage door
//    companies", "AEO garage door". Intent: an owner heard homeowners ask ChatGPT for a garage door company and wants to
//    know if they show up, how AI picks names (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-02 (WebFetch unless noted):
// - SearchLight Digital garage door LSA benchmark (searchlightdigital.io/garage-door-google-lsa-cost-per-lead/, dated May
//   2026): 12 US contractors, $123,399 spend, 2,494 leads, Jan 1 to Apr 30 2026; CPL $49 (account median $42, range $18
//   to $81, 25th/75th pct $26/$53); book rate 37.8%; paying rate 25.0%; cost per paying customer $198; average ticket
//   $1,145; closed ROAS 5.78x; monthly CPL Jan $44.52, Feb $44.66, Mar $46.42, Apr $59.33 (one large shop scaled spend).
// - The Valley Marketing Group, garage door Google Ads CPL 2026 (Aug 9, 2026, citing SearchLight, 11 contractors,
//   $661,396 spend, Jan to Apr 2026): blended Google Ads CPL $145. Its non-branded $173 / branded $66 figures are
//   credited to Elevarus with a mismatched source title, so they are NOT used (fact-check 2026-12-02). Enrich Labs garage door guide (updated Dec 1, 2026) repeats the same SearchLight
//   figures, used only to cross-check.
// - LocaliQ 2025 home-services search benchmarks: "Garages" category CPC $5.75, CVR 5.66%, CPL $81.45 (category scope not
//   defined); home-services median $90.92; 3,211 campaigns, April 1, 2024 to March 21, 2025.
// - Google Ads help, Local Services migration (support.google.com/google-ads/answer/17213585): August 2026 first group
//   names plumbing, HVAC, electrical, appliance repair, house cleaning, lawn care, roofing, pest control, moving; garage
//   door is NOT named (late 2026 for service-area businesses without storefronts, 2027 for the rest). Manual disputes end,
//   weekly budgets become daily averages, manual bidding ends, Google Verified carries over.
// - Google "Other restricted businesses" policy (support.google.com/adspolicy/answer/7167922): Advanced Verification
//   required for "Garage door services: United States" (locksmith services: US and Canada).
// - PipelineOn garage door marketing page (Feb 6, 2026): 7 to 8% of gross revenue; $1M company = $70,000 to $80,000;
//   repair tickets $150 to $400, replacements $1,200 to $4,500+; its "$6 to $30" LSA figure noted as conflicting.
// - LeadTruffle Angi guide (Jan 27, 2026, quoting Angi's FAQ): each request matched with no more than five pros; annual
//   subscription leads not eligible for credits; other credits need the lead under 45 days old and a call attempt within
//   24 hours, expire after six months; not winning the job is not a credit reason. No garage door price published.
// - Re-used, not re-fetched (read 2026-12-02 by the roofing batch, links kept): Google Local Services pages on lead
//   charging (7195435: 20-second missed-call rule, 15-day repeat rule), ranking (7527305), reviews (7496631), lead credits
//   (15100654), Google Verified (16498018), Google's Aug 20, 2025 blog post and Search Engine Roundtable on the Oct 20, 2025
//   switch; Google Business Profile local ranking (7091); Google Search Central "AI features and your website"; OpenAI
//   "ChatGPT search" help (9237897); BrightLocal Local Consumer Review Survey 2026 (AI recommendations 6% -> 45%, 82% read
//   AI review summaries).
// Left out as unverifiable: any Angi/HomeAdvisor garage door lead price (only third-party estimates from sites that
// timed out or 403'd), spring replacement prices from HomeAdvisor/Angi/This Old House (all returned 403), whether
// pre-badge ads exist for garage door, the exact LSA license/insurance list for garage door, garage door's migration date.
// All close rates, call counts, budgets and channel costs not tied to a source are labeled example numbers.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google pages
const LSA_LEADS = (t = "Google's page on how Local Services leads are charged") => A("https://support.google.com/localservices/answer/7195435?hl=en", t);
const LSA_RANKING = (t = "Google's ad ranking page") => A("https://support.google.com/localservices/answer/7527305?hl=en", t);
const LSA_REVIEWS = (t = "Google's reviews page for Local Services Ads") => A("https://support.google.com/localservices/answer/7496631?hl=en", t);
const LSA_CREDITS = (t = "Google's lead credit page") => A("https://support.google.com/localservices/answer/15100654", t);
const LSA_VERIFIED = (t = "Google's Verified badge help page") => A("https://support.google.com/localservices/answer/16498018?hl=en", t);
const LSA_MIGRATION = (t = "Google's migration notice") => A("https://support.google.com/google-ads/answer/17213585", t);
const G_RESTRICT = (t = "Google's restricted-businesses policy") => A("https://support.google.com/adspolicy/answer/7167922?hl=en", t);
const G_BLOG = (t = "Google's announcement of August 20, 2025") => A("https://blog.google/products/ads-commerce/google-verified-august-2025/", t);
const SERT = (t = "Search Engine Roundtable") => A("https://www.seroundtable.com/google-verified-local-service-ads-badge-39975.html", t);
const G_RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);

// Cost and benchmark sources
const SL_LSA = (t = "SearchLight Digital's garage door Local Services Ads benchmark") => A("https://searchlightdigital.io/garage-door-google-lsa-cost-per-lead/", t);
const VALLEY = (t = "SearchLight data reported by The Valley Marketing Group (August 2026)") => A("https://thevalleymarketinggroup.com/blog/garage-door-repair-google-ads-cost-per-lead-2026/", t);
const LOCALIQ = (t = "LocaliQ's 2025 home-services search benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const PIPELINE = (t = "PipelineOn") => A("https://pipelineon.com/blog/garage-door-marketing/", t);
const LEADTRUFFLE = (t = "a 2026 guide to Angi leads that quotes Angi's FAQ") => A("https://www.leadtruffle.co/blog/complete-guide-angi-leads-home-service-contractors-2026", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guides = [
  // ---------------------------------------------------------------- 1. Garage door leads without Angi
  {
    slug: "garage-door-leads-without-angi",
    path: "/guides/garage-door-leads-without-angi",
    title: "Garage Door Leads Without Angi: Cost per Paying Customer",
    description: "How to get garage door leads without Angi or HomeAdvisor: compare LSA, Google ads, Maps, referrals and builders by cost per paying customer, with the math.",
    h1: "Garage door leads without Angi or HomeAdvisor: judge every source by cost per paying customer",
    lede: "You can get garage door leads without Angi or HomeAdvisor from Google Local Services Ads, your Google Maps listing, Google Search ads, past customers, and builders, realtors and property managers. On a $350 repair, the price of a lead matters less than how often it turns into a paying customer. Divide one by the other and you get your cost per paying customer, the number to compare every source on.",
    eyebrow: "Garage door leads", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want to see what each garage door lead source really costs you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> cost per paying customer = cost per lead ÷ the share of leads that pay. In SearchLight Digital's 2026 garage door data, Local Services leads averaged $49 and 25% became paying customers: about $196 each. A shared lead at an example $50 that pays 10% of the time costs $500, more than a $350 spring job brings in. Past customers, the sticker on the opener and your Google Maps listing are usually the cheapest per job, but they take months to build, so keep one measured paid source running while you do.</p></div>

<p>If you're looking for garage door leads without HomeAdvisor or Angi, you've probably lived this: a "spring broke, car stuck inside" lead lands, you call back in five minutes, and the homeowner says another company is already on the way. This page doesn't repeat how the lead sites bill you (see our ${A("/guides/angi-vs-thumbtack-vs-homeadvisor", "Angi vs Thumbtack vs HomeAdvisor comparison")}) or list every marketing tactic (see ${A("/guides/garage-door-marketing-ideas", "garage door marketing ideas ranked by cost")}). It gives you one number to compare every source on.</p>

<h2>How do you work out the cost of a paying garage door customer?</h2>
<p>Cost per lead is what shows on the invoice. It's the wrong number to judge by, because a lead sent to five companies pays far less often than a homeowner who called you directly. Use this instead:</p>
<div class="callout"><p><strong>The formula:</strong> cost per paying customer = cost per lead ÷ share of leads that become paying jobs.</p>
<p><strong>Worked example (example numbers):</strong> say you pay $50 a lead. Of 100 leads, you reach and book 30. Some cancel because another company got there first, some balk at the spring price, a few decide to try extension springs themselves. 10 pay. That's a 10% lead-to-paying rate. $50 ÷ 0.10 = <strong>$500 per paying customer</strong>. On a $350 repair (the example ticket our free tools use for garage door companies), you've spent more than the job brought in before parts or the tech's time.</p></div>
<p>Garage door work makes this sharper than most trades, because the ticket is small and the job is usually urgent. An urgent caller doesn't wait for a callback; they book whoever answers. If you don't track where your paying jobs come from yet, start now: ask every caller how they found you and note it next to their name.</p>

<h2>Is Angi or HomeAdvisor worth it for garage door companies?</h2>
<p>Sometimes, for a new company with no reviews and an empty schedule. Angi doesn't publish lead prices. Its FAQ, as quoted in ${LEADTRUFFLE()}, says it matches each project request with no more than five pros. That doesn't mean five companies call every time, but on a broken spring the first one to call usually wins.</p>
<p>Read the credit rules before you sign up. Per the same guide, leads bought on an annual subscription aren't eligible for credits. On other accounts the lead must be under 45 days old, you must have tried calling within 24 hours, and credits go toward future leads and expire after six months. Losing the job to another company is not a reason for a credit.</p>
<p>Where shared leads still make sense: you're new, you can call back within minutes every time, and a share of those customers come back later for a new door or opener. Treat it as a bridge, not the plan.</p>

<h2>Garage door lead sources compared by cost per paying customer</h2>
<p>The Local Services figures are from SearchLight's tracked accounts. Everything marked "example" is there to show the math. Plug in your own.</p>
<table>
<thead><tr><th>Source</th><th>Cost per lead</th><th>Share that pays</th><th>Cost per paying customer</th><th>Who else gets the lead</th></tr></thead>
<tbody>
<tr><td>Angi / HomeAdvisor (shared)</td><td>Not published. Example: $50</td><td>Example: 10%</td><td>$50 ÷ 0.10 = $500</td><td>Up to four other pros</td></tr>
<tr><td>Google Local Services Ads</td><td>$49 average, Jan to Apr 2026 (${SL_LSA("SearchLight Digital")})</td><td>25% (same data)</td><td>$49 ÷ 0.25 = about $196 (SearchLight reports $198)</td><td>Not shared, though the homeowner may call more than one ad</td></tr>
<tr><td>Google Ads (blended)</td><td>$145 (${VALLEY("SearchLight data, via The Valley Marketing Group")})</td><td>Example: 25%</td><td>$145 ÷ 0.25 = $580</td><td>Nobody, but they may click two or three ads</td></tr>
<tr><td>Google Maps listing and website</td><td>Your monthly cost ÷ calls. Example: $1,000 ÷ 60 calls = $16.67</td><td>Example: 50%</td><td>$16.67 ÷ 0.50 = $33</td><td>Nobody</td></tr>
<tr><td>Past customers and the opener sticker</td><td>Example: $500 a year in stickers and texts ÷ 100 calls = $5</td><td>Example: 70%</td><td>$5 ÷ 0.70 = about $7</td><td>Nobody</td></tr>
<tr><td>Builders, realtors, property managers</td><td>Example: $40 lunch or gift per referred job</td><td>Paid only when booked</td><td>$40</td><td>Usually nobody</td></tr>
</tbody>
</table>
<p>Two honest notes. SearchLight's $49 is an average across 12 contractors; the middle account paid $42 and the range ran from $18 to $81, and its average paying customer spent $1,145, so those shops sell plenty of doors and openers, not just springs. And search ads for this trade vary by source: ${LOCALIQ()} put its "Garages" category at $81.45 a lead (April 2024 to March 2025), but it doesn't define what that category covers.</p>
<p>Want this with your own numbers, side by side? Our ${A("/tools/cost-per-lead-calculator?trade=garage-door-repair", "cost per lead calculator, preloaded for garage door companies")} does the division for you.</p>

<h2>Why past customers and the opener sticker usually win per job</h2>
<p>A garage door company has something most trades don't: a label with your phone number on the opener motor or the door track, right where the homeowner looks when something goes wrong. That, plus a list of everyone you've already served, is the cheapest lead source you'll ever have.</p>
<ul>
<li><strong>Label every opener and door you touch.</strong> When the next cable snaps, your number is the one on the motor, not the one at the top of Google.</li>
<li><strong>Text past customers before the cold.</strong> A short fall message offering a tune-up and safety check (springs, rollers, the auto-reverse test) books work in the weeks before springs start breaking.</li>
<li><strong>Ask builders, realtors and property managers.</strong> A realtor with a closing next week and a door that won't open needs someone who answers. One reliable relationship can send a steady trickle of jobs nobody else gets.</li>
<li><strong>Google Maps.</strong> "Garage door repair near me" shows three businesses in the map pack near the top of the page, usually just under the ads. Your category, service area, photos and especially your Google reviews decide who's there. The checklist is in ${A("/guides/how-to-rank-higher-on-google-maps-for-garage-door-companies", "how to rank higher on Google Maps for garage door companies")}.</li>
</ul>
<p>Reviews are the part you can move fastest. Cooling Comfort, an HVAC company in Inglewood, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers, with the review requests we set up for them. Same idea works on a garage door customer list.</p>

<h2>What about exclusive garage door leads or pay-per-call?</h2>
<p>Some sellers offer exclusive leads or pay-per-call at a higher price. The same formula tells you whether they're worth it. Work it backward:</p>
<div class="callout"><p><strong>Break-even price per lead</strong> = the most you'll pay for a paying customer × the share of those leads that pay.</p>
<p><strong>Example numbers:</strong> if you'll pay up to $120 to win a $350 repair customer and a seller's calls pay 30% of the time, you can pay up to $120 × 0.30 = <strong>$36 a call</strong>. At $60 a call, you'd need half of them to pay to break even.</p></div>
<p>Before you sign, ask in writing: where the calls come from, whether the same homeowner is sold to anyone else, what counts as a bad call (wrong area, a commercial dock door you don't service, a gate opener), how refunds work, and whether there's a minimum spend. Then run a test month and do the division. Our ${A("/guides/exclusive-vs-shared-leads", "exclusive vs shared leads guide")} goes deeper.</p>

<h2>Where should a garage door company start if it quits Angi?</h2>
<ol>
<li><strong>Answer every call.</strong> Every source above is wasted if calls go to voicemail while a tech is winding a torsion spring. A homeowner with a car stuck inside calls the next number.</li>
<li><strong>Get your Google profile and reviews in shape.</strong> This feeds both Google Maps and Local Services Ads.</li>
<li><strong>Turn on one paid source you can measure.</strong> For most garage door companies that's Local Services Ads, because you pay per lead, not per click. Our ${A("/guides/local-services-ads-for-garage-door-companies", "Local Services Ads guide for garage door companies")} covers cost and when it pays.</li>
<li><strong>Label doors and text past customers.</strong> Cheap, and it compounds.</li>
<li><strong>Cut the lead site when the numbers say so,</strong> not before. Keep it until your cost per paying customer from other sources is clearly lower.</li>
</ol>

<h2>Where we fit</h2>
<p>${WHO} We build the sources nobody else is sold: a managed Google Business Profile, Google review requests after every job, missed-call text-back and past-customer campaigns. Review requests are {{PRICE:reviews}}. If you want paid ads run for you, Google Ads and Local Services Ads are {{PRICE:ads}}. Not sure where you stand on Google Maps? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How can a garage door company get leads without Angi or HomeAdvisor?", "The main alternatives are Google Local Services Ads, Google Search ads, your Google Maps listing and website, past customers and opener stickers, and referrals from builders, realtors and property managers. Compare them by cost per paying customer, not cost per lead."],
      ["How do I calculate cost per paying customer?", "Divide your cost per lead by the share of leads that become paying jobs. Example: $50 per lead with 10 paying jobs per 100 leads is $50 divided by 0.10, which is $500 per paying customer."],
      ["How much do garage door leads cost on Angi?", "Angi doesn't publish prices, and its FAQ says each request is matched with no more than five pros. Ask for current pricing, membership terms and credit rules in writing before you sign up."],
      ["How much do Google Local Services Ads cost for garage door companies?", "SearchLight Digital's data from 12 garage door contractors, January to April 2026, put the average at $49 a lead, with a median account at $42 and a range of $18 to $81. About 25% of leads became paying customers."],
      ["What is the cheapest source of garage door leads?", "Usually past customers, the sticker with your number on the opener, referrals and your own Google Maps listing, because nobody else gets those calls. They take months to build, so keep one measured paid source running meanwhile."],
      ["Should I stop buying shared leads right away?", "Not until you can replace them. Keep the lead site while you build your Google profile, reviews and past-customer list, then cut it when your cost per paying customer from other sources is clearly lower."],
    ],
  },

  // ---------------------------------------------------------------- 2. Local Services Ads for garage door companies
  {
    slug: "local-services-ads-for-garage-door-companies",
    path: "/guides/local-services-ads-for-garage-door-companies",
    title: "Local Services Ads for Garage Door Companies: Worth It?",
    description: "Google Local Services Ads for garage door companies: 2026 cost per lead, Advanced Verification, missed-call charges, reviews and the math for when LSA pays.",
    h1: "Google Local Services Ads for garage door companies: what leads cost and when they pay",
    lede: "Google Local Services Ads charge garage door companies per lead, not per click. SearchLight Digital's data from 12 garage door contractors (January to April 2026) put the average at $49 a lead, with 25% of leads becoming paying customers. Whether that pays depends on your ticket: on repair-only work at $350 it's tight, and when some of those customers also buy a door or opener it usually works.",
    eyebrow: "Garage door ads", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know if Local Services Ads will pay for your garage door company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> you pay for valid leads, including missed calls over 20 seconds during your business hours. Garage door leads averaged $49 in SearchLight's 2026 sample, against $145 a lead blended across Google Ads in a separate SearchLight sample. Garage door services is one of only two categories (locksmiths are the other) where Google requires Advanced Verification before ads run in the US. Your Google rating and review count affect where you show. Set your job types, area and hours carefully, because Google no longer credits leads for work or towns you don't serve.</p></div>

<p>This is the garage door version. For the full sign-up and screening steps, see ${A("/guides/local-services-ads-for-contractors", "Local Services Ads for contractors")}. For prices across every trade, see ${A("/guides/google-local-services-ads-cost-per-lead", "Local Services Ads cost per lead by trade")}.</p>

<h2>How do Google Local Services Ads charge garage door companies?</h2>
<p>From ${LSA_LEADS()}:</p>
<ul>
<li><strong>You pay for valid leads:</strong> answered calls, messages, voicemails and booking requests.</li>
<li><strong>Missed calls cost money.</strong> A missed call during your business hours is charged if the caller stays on the line more than 20 seconds.</li>
<li><strong>Repeat contacts are free for 15 days.</strong> Follow-up calls or messages from the same number or email aren't charged again while there's been contact within the last 15 days.</li>
<li><strong>Prices vary</strong> by location, job type, lead type and bidding.</li>
</ul>
<p>That missed-call rule bites garage door companies hard. Your tech is on a ladder with winding bars in a torsion spring, the phone rings, the homeowner with a car stuck inside waits 25 seconds and hangs up. You paid for that lead, and ${LSA_RANKING("Google's ranking page")} says missed calls can also hurt where you show.</p>

<h2>What does a garage door Local Services Ads lead cost in 2026?</h2>
<p>Google doesn't publish prices. The best garage door data we found is ${SL_LSA()}: 12 US contractors, $123,399 in spend and 2,494 leads from January 1 to April 30, 2026.</p>
<table>
<thead><tr><th>Month (2026)</th><th>Cost per lead</th><th>Leads</th><th>Booked</th></tr></thead>
<tbody>
<tr><td>January</td><td>$44.52</td><td>611</td><td>228</td></tr>
<tr><td>February</td><td>$44.66</td><td>512</td><td>176</td></tr>
<tr><td>March</td><td>$46.42</td><td>620</td><td>259</td></tr>
<tr><td>April</td><td>$59.33</td><td>751</td><td>280</td></tr>
</tbody>
</table>
<p>Across the four months: $49 average, a middle account at $42, a range of $18 to $81, a 38% book rate, 25% of leads paying, $198 per paying customer and a $1,145 average ticket. SearchLight puts the April jump mostly down to one large contractor raising its budget about 75% in a month, which pushed it into pricier leads. Keep in mind one account held about 54% of the spend.</p>
<p>For comparison, ${VALLEY()} puts blended Google Ads for garage door companies at $145 a lead (11 contractors, $661,396 in spend, January to April 2026). One agency, ${PIPELINE()} (February 2026), quotes $6 to $30 for garage door Local Services leads; SearchLight's tracked accounts paid more, so plan on their numbers until you have your own.</p>

<h2>Is it worth it? Do the math per paying customer</h2>
<div class="callout"><p><strong>The formula:</strong> cost per paying customer = cost per lead ÷ share of leads that pay.</p>
<p><strong>Worked example (example budget, SearchLight rates):</strong> say you spend $2,000 in a month at $49 a lead: about 40 leads ($2,000 ÷ $49 = 40.8). At a 38% book rate you book 15; at a 25% paying rate, 10 pay. $2,000 ÷ 10 = <strong>$200 per paying customer</strong>. If all ten are $350 repairs, that's $3,500 in work for $2,000 in ads. If they match SearchLight's $1,145 average ticket, it's $11,450.</p>
<p><strong>Your ceiling:</strong> the most you can pay per lead = the most you'll pay per paying customer × your paying rate. If you'll spend up to $105 to win a $350 repair (30%) and 25% of leads pay, your ceiling is <strong>$26 a lead</strong>, about half the 2026 average. At a $1,145 ticket and the same 30%, it's $343 × 0.25 = <strong>$86</strong>.</p></div>
<p>That's the honest picture for this trade: Local Services Ads pay when a meaningful share of those first calls turn into doors, openers and repeat customers. Track it. To compare Local Services Ads with shared leads, referrals and your Maps listing on the same math, see ${A("/guides/garage-door-leads-without-angi", "garage door leads without Angi or HomeAdvisor")}.</p>

<h2>Why do garage door companies need Advanced Verification?</h2>
<p>${G_RESTRICT()} lists "Garage door services: United States" under the categories where Advanced Verification is required before ads run. The only other category on that list is locksmith services (US and Canada). Google checks your business registration and professional licenses where they apply, expects complete, accurate answers to its questions, and can ask for a recorded video interview.</p>
<p>What to do about it:</p>
<ul>
<li><strong>Start early.</strong> Don't plan to switch ads on the week a cold snap hits.</li>
<li><strong>Match everything.</strong> The business name on your license, insurance, Google Business Profile and website should be the same. Mismatches slow verification down.</li>
<li><strong>Keep documents current.</strong> An expired insurance certificate can pause ads at the worst moment.</li>
</ul>

<h2>Settings that keep garage door lead costs down</h2>
<ul>
<li><strong>Service area:</strong> list the towns you actually drive to. Google no longer credits "area not serviced" leads, so a call 70 minutes out is one you pay for.</li>
<li><strong>Job types:</strong> switch off what you don't do. If you don't service commercial overhead doors or gate openers, don't pay for those calls.</li>
<li><strong>Hours:</strong> only list 24/7 if someone (or something) really answers at 2 a.m. Outside your hours, turn on message leads so a homeowner with a door stuck open at night can still reach you.</li>
<li><strong>Budget by season:</strong> raise it before cold snaps and holiday weeks, when springs break and people are hosting, and watch your cost per lead when a big competitor raises its budget, as happened in SearchLight's April data.</li>
<li><strong>Mark every lead:</strong> booked or not, paid or not. Without that, you can't do the math above.</li>
</ul>

<h2>What happened to Google Guaranteed? The Google Verified badge</h2>
<p>${G_BLOG()} said that "starting in October" Google would replace Google Guaranteed, Google Screened and License Verified by Google with one Google Verified badge. ${SERT()} reported the switch as effective October 20, 2025. ${LSA_VERIFIED()} says existing advertisers who met the checks got the badge automatically, the money-back guarantee ended (claims only for services booked before December 7, 2025), and ranking isn't affected. If your truck, website or invoices still say "Google Guaranteed", update them.</p>

<h2>Do reviews matter for garage door Local Services Ads?</h2>
<p>Yes. ${LSA_REVIEWS()} says reviews come from your Google Business Profile and that star rating and number of reviews affect how you rank. ${LSA_RANKING()} also counts response time, photos and completed checks, next to your bid. So every Google review helps twice: in the map pack and in your ads. A text with your direct review link the same afternoon, while the door is quiet and working again, gets far more replies than asking at the door. See ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "how to get more Google reviews for garage door companies")}.</p>

<h2>Can you dispute bad garage door leads?</h2>
<p>Less than you used to. ${LSA_CREDITS()} says Google's models reassess charged leads over time and may credit low-quality ones automatically, usually within 30 days. It also says it no longer credits "job type not serviced" or "geo not serviced" leads. And ${LSA_MIGRATION()} says that as accounts move into Google Ads, manual disputes end, weekly budgets become daily averages and there's one target cost per lead per campaign. It names plumbing, HVAC, roofing and others in the August 2026 group but doesn't list garage door, so watch your account for a notice.</p>

<h2>When are Local Services Ads worth it for a garage door company?</h2>
<table>
<thead><tr><th>Worth it when</th><th>Probably not yet when</th></tr></thead>
<tbody>
<tr><td>Calls get answered within a few rings, even mid-install</td><td>Most daytime calls go to voicemail</td></tr>
<tr><td>Your rating and review count are close to the companies around you</td><td>You have a handful of reviews and they have hundreds</td></tr>
<tr><td>Some first-time customers buy doors, openers or come back</td><td>You only want $150 tune-ups</td></tr>
<tr><td>Your cost per paying customer is under your ceiling after 60 to 90 days</td><td>You can't tell which jobs came from the ads</td></tr>
</tbody>
</table>
<p>If they're working, many companies add Google Search ads for the searches Local Services Ads don't cover. The trade-offs are in ${A("/blog/local-services-ads-vs-google-ads", "Local Services Ads vs Google Ads")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Google Ads and Local Services Ads are {{PRICE:ads}}. Our packages also work on what these ads rank on: Google reviews after every job, a managed Google Business Profile, and calls that get answered, with ${A("/services/ai-answering-service", "AI answering")} that picks up when your techs can't. Want to see how your reviews and profile compare to the garage door companies you'd be bidding against? Start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How much do Google Local Services Ads cost for garage door companies?", "Google doesn't publish prices. SearchLight Digital's data from 12 garage door contractors, January to April 2026, averaged $49 a lead, rising from about $45 in the first quarter to $59 in April. The middle account paid $42."],
      ["Do garage door companies need Advanced Verification for Google ads?", "Yes. Google's restricted-businesses policy lists garage door services in the United States as a category where Advanced Verification is required before ads can run. Locksmiths are on the same list."],
      ["Do I pay for missed calls with Local Services Ads?", "In some cases. Google charges for a missed call during your business hours if the caller stays on the line more than 20 seconds, and missed calls can also hurt your ranking."],
      ["Is Google Guaranteed still available for garage door companies?", "No. Google replaced Google Guaranteed and its other badges with one Google Verified badge starting October 2025 and ended the money-back guarantee for services booked from December 7, 2025."],
      ["Are Local Services Ads worth it on small repair tickets?", "They can be tight. At $49 a lead and 25% of leads paying, a paying customer costs about $200. That works when some customers buy doors or openers or come back, and less well on repair-only work at around $350."],
      ["Do Google reviews affect Local Services Ads ranking?", "Yes. Google says star rating and number of reviews affect how you rank, and the reviews come from your Google Business Profile. Response time, photos and completed checks count too."],
    ],
  },

  // ---------------------------------------------------------------- 3. Garage door marketing budget
  {
    slug: "garage-door-marketing-budget",
    path: "/guides/garage-door-marketing-budget",
    title: "Garage Door Marketing Budget: How Much to Spend, Worked Out",
    description: "How much a garage door company should spend on marketing: work back from your revenue goal to jobs, calls and a budget per channel, with a worked example.",
    h1: "How much should a garage door company spend on marketing?",
    lede: "One garage door marketing agency recommends 7 to 8% of gross revenue. A better answer comes from working backward: revenue goal ÷ average job = jobs, jobs ÷ the share of calls you book = calls, and calls × what each channel costs per call = your budget. Here's that worked through for a $500,000 goal, and why the answer swings with how many doors you sell.",
    eyebrow: "Garage door budget", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Want a garage door budget built from your own numbers?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use 7 to 8% of revenue as a sanity check, not a target. Build the real number from the jobs you need: in the example below, $500,000 at a $350 average job is 1,429 jobs and about 2,600 calls a year, and a channel mix that costs about $54,400, or 10.9% of revenue. Sell enough doors and openers to lift the average job, and the same budget drops to a few percent. Booking 65% of calls instead of 55% saves about $7,600 a year at that mix. Fix answering before you raise the budget.</p></div>

<p>A percentage tells you whether you're in the normal range. It doesn't tell you whether the money will turn into jobs. For benchmarks across trades, see ${A("/guides/how-much-should-contractors-spend-on-marketing", "how much contractors should spend on marketing")}. This page is the garage door version, built from the call up.</p>

<h2>What percentage of revenue do garage door companies spend on marketing?</h2>
<p>${PIPELINE()}, a marketing agency, recommends 7 to 8% of gross revenue, or $70,000 to $80,000 for a $1 million company (February 2026). We found no independent survey of what garage door companies actually spend, so treat that as a guardrail, not a rule.</p>
<table>
<thead><tr><th>Yearly revenue</th><th>7%</th><th>8%</th><th>10%</th></tr></thead>
<tbody>
<tr><td>$400,000</td><td>$28,000 ($2,333/mo)</td><td>$32,000 ($2,667/mo)</td><td>$40,000 ($3,333/mo)</td></tr>
<tr><td>$750,000</td><td>$52,500 ($4,375/mo)</td><td>$60,000 ($5,000/mo)</td><td>$75,000 ($6,250/mo)</td></tr>
<tr><td>$1,500,000</td><td>$105,000 ($8,750/mo)</td><td>$120,000 ($10,000/mo)</td><td>$150,000 ($12,500/mo)</td></tr>
</tbody>
</table>

<h2>What counts as marketing spend for a garage door company?</h2>
<p>Budgets go wrong when half the costs sit somewhere else in the books. Count everything you pay to make a homeowner call, text or book:</p>
<ul>
<li>Ad spend (Local Services Ads, Google Search, social) and any agency fees.</li>
<li>Shared leads, pay-per-call and lead-site memberships.</li>
<li>Website, hosting, and the tools that answer, text back and follow up.</li>
<li>Truck wraps, yard signs, door hangers and the stickers you put on every opener.</li>
<li>Thank-yous to the builders, realtors and property managers who send you work.</li>
</ul>
<p>Pick what counts once and keep it the same every year, so you can compare.</p>

<h2>How to build a garage door marketing budget from your revenue goal</h2>
<ol>
<li><strong>Revenue goal</strong> from new calls (leave out work already booked and service agreements).</li>
<li><strong>Average job.</strong> PipelineOn puts repair tickets at $150 to $400 and replacements at $1,200 to $4,500 and up. ${SL_LSA("SearchLight's 2026 garage door data")} showed a $1,145 average ticket for customers from Local Services Ads. Use your own.</li>
<li><strong>Share of calls you book and complete.</strong> Garage door is mostly call-and-go, not estimates, so this is your key rate.</li>
<li><strong>Share from past customers and referrals:</strong> calls you don't pay for per lead.</li>
<li><strong>Cost per call by channel</strong> from your invoices, or the published figures below.</li>
</ol>

<h2>Worked example: a $500,000 garage door goal</h2>
<p>All numbers here are <strong>example numbers</strong> (the $350 job and 55% booking rate are the ones our free tools use for garage door companies). Swap in yours.</p>
<div class="callout"><p><strong>Jobs needed:</strong> $500,000 ÷ $350 average job = <strong>1,429 jobs</strong>.</p>
<p><strong>Calls needed:</strong> 1,429 ÷ 55% booked = <strong>2,598 calls</strong> a year, about 50 a week.</p>
<p><strong>Calls you don't buy:</strong> say 30% come from past customers, opener stickers and referrals = 779. That leaves <strong>1,819 calls</strong> to buy or earn.</p></div>
<table>
<thead><tr><th>Channel</th><th>Calls</th><th>Cost per call</th><th>Yearly cost</th></tr></thead>
<tbody>
<tr><td>Google Maps listing, reviews and website ($1,200/mo)</td><td>900</td><td>$16</td><td>$14,400</td></tr>
<tr><td>Google Local Services Ads</td><td>500</td><td>$49 (SearchLight 2026 average)</td><td>$24,500</td></tr>
<tr><td>Google Search ads</td><td>60</td><td>$145 (${VALLEY("SearchLight blended figure, via The Valley Marketing Group")})</td><td>$8,700</td></tr>
<tr><td>Truck, yard signs and door hangers near jobs</td><td>359</td><td>$5.57</td><td>$2,000</td></tr>
<tr><td>Answering, text-back and CRM tools</td><td>(makes the rest book)</td><td>n/a</td><td>$4,800</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1,819</strong></td><td></td><td><strong>$54,400 (10.9% of $500,000)</strong></td></tr>
</tbody>
</table>
<p><strong>Check it per job:</strong> the 1,819 bought calls book 1,000 jobs (1,819 × 0.55). $54,400 ÷ 1,000 = <strong>$54.40 per booked job</strong>, about 16% of a $350 repair. Our ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")} runs this check for any channel.</p>
<p>Notice what drives the total: the number of jobs, not revenue. If your average job is closer to SearchLight's $1,145 because you sell doors and openers, 1,429 jobs is about $1.64 million, and the same $54,400 is about 3.3% of revenue. A repair-only shop lands above the 7 to 8% guideline; a shop that sells new doors lands well under it. That's why a flat percentage misleads.</p>

<h2>What should a small garage door company spend on marketing?</h2>
<p>Start from the calls you already get. Say you're a two- or three-truck shop taking 40 calls a week (the example our free tools use for garage door companies):</p>
<div class="callout"><p><strong>Example numbers:</strong> 40 calls × 52 weeks = 2,080 calls. At 55% booked, that's 1,144 jobs × $350 = <strong>$400,400 a year</strong>.</p>
<p><strong>At the 7 to 8% guideline:</strong> $28,028 to $32,032 a year, or about $2,336 to $2,669 a month.</p>
<p><strong>Per call:</strong> if 30% of calls (624) come from past customers and referrals, the other 1,456 calls can cost $28,028 ÷ 1,456 = <strong>$19.25</strong> to $32,032 ÷ 1,456 = <strong>$22.00</strong> each.</p></div>
<p>That's less than half of SearchLight's $49 Local Services average. So a repair-heavy shop can't buy most of its calls from ads at that budget. The bulk has to come from the cheap side: your Google Maps listing, reviews, opener stickers and past customers, with Local Services Ads topping up the slow weeks. If you sell doors and openers, the same calls are worth far more and the ads get easier to justify.</p>

<h2>Why answering matters more than budget</h2>
<p>Same example, one change: book 65% of calls instead of 55%.</p>
<ul>
<li>Calls needed: 1,429 ÷ 0.65 = 2,198 (down from 2,598).</li>
<li>Calls to buy or earn after 30% repeat and referral (659): 1,539, down from 1,819, so <strong>280 fewer</strong>.</li>
<li>At the blended channel cost above ($49,600 ÷ 1,819 calls = about $27.27 a call), that's <strong>about $7,600 a year</strong> you don't have to spend.</li>
</ul>
<p>In garage door work, most of that gap is calls that never got answered. A homeowner with a door stuck open at 9 p.m. calls the next number, not your voicemail. See ${A("/guides/missed-call-cost-for-garage-door-companies", "what missed calls cost a garage door company")} and ${A("/guides/after-hours-calls-for-garage-door-companies", "how to handle after-hours garage door calls")}.</p>

<h2>How should a garage door budget change through the year?</h2>
<ul>
<li><strong>Always on:</strong> your Google profile, reviews, website and answering. These build slowly and lose ground when you stop.</li>
<li><strong>Flexible:</strong> ad spend. Raise it ahead of cold snaps, when springs break, and before holiday weeks, when people are hosting and notice the door; lower it when the schedule is full. The plan for those weeks is in our ${A("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")}.</li>
</ul>
<p>Don't split the yearly number evenly by month. A garage door company in a cold-winter market might spend a large share of its ad budget in a few weeks.</p>

<h2>Signs your garage door budget is too low, or too high</h2>
<ul>
<li><strong>Too low:</strong> techs have gaps on normal weekdays, you can't name where last month's jobs came from, or one source brings almost everything.</li>
<li><strong>Too high:</strong> calls come in but go unanswered, or your cost per booked job keeps climbing while jobs stay flat.</li>
<li><strong>Wrong mix:</strong> most of the money goes to leads other companies also get, while your reviews and past-customer list sit untouched.</li>
</ul>

<h2>Garage door marketing budget by stage (our rule of thumb)</h2>
<table>
<thead><tr><th>Your company</th><th>Where the money goes</th><th>Why</th></tr></thead>
<tbody>
<tr><td>New, few reviews</td><td>More on Local Services Ads, plus heavy review collection</td><td>Paid calls fill the schedule while the free ones build</td></tr>
<tr><td>Established, 50+ Google reviews</td><td>Google Maps, website, past-customer texts; ads to fill gaps</td><td>Calls nobody else gets are cheaper per job over time</td></tr>
<tr><td>Adding new doors and openers</td><td>Pages and photos for door styles, follow-up on door quotes</td><td>Bigger tickets make every channel pay</td></tr>
</tbody>
</table>
<p>This is from planning with contractors, not survey data. To compare channels on cost per paying customer, see ${A("/guides/garage-door-leads-without-angi", "garage door leads without Angi")}.</p>

<h2>Where we fit</h2>
<p>${WHO} Our prices are published: {{PRICE:plans}}, with no contract. That covers the always-on side: Google profile, reviews, website, follow-up and answering. Google Ads and Local Services Ads are {{PRICE:ads}}. Compare on the ${A("/pricing", "pricing page")}, or see ${A("/marketing/garage-door-repair", "what we do for garage door companies")}.</p>
`,
    faq: [
      ["How much should a garage door company spend on marketing?", "One garage door marketing agency recommends 7 to 8% of gross revenue. Build the real number by working back from your goal: jobs needed, calls needed, then cost per call by channel."],
      ["How do I calculate how many calls I need?", "Divide your revenue goal by your average job to get jobs, then divide jobs by the share of calls you book. Example: $500,000 at a $350 average job is 1,429 jobs, and at 55% booked that's about 2,600 calls a year."],
      ["Why is my marketing percentage higher than the benchmark?", "Usually a small average ticket. A repair-only shop needs many more jobs for the same revenue than one that sells doors and openers, so the same spend is a bigger share of revenue."],
      ["What is a good cost per booked garage door job?", "It depends on your average job and margin. Decide the most you'll pay to win a customer, then check each channel. In our example the blended cost was about $54 per booked job on a $350 repair."],
      ["Is it better to raise my budget or answer more calls?", "Usually answer more calls first. In the example, booking 65% of calls instead of 55% cut the calls to buy by 280, about $7,600 a year at that channel mix."],
      ["Should garage door companies spend more in winter?", "In cold markets, often yes on flexible ad spend, because broken springs spike in cold snaps. Keep reviews, your Google profile and answering running all year."],
    ],
  },

  // ---------------------------------------------------------------- 4. ChatGPT recommend garage door company
  {
    slug: "chatgpt-recommend-garage-door-company",
    path: "/guides/chatgpt-recommend-garage-door-company",
    title: "Does ChatGPT Recommend Your Garage Door Company? Test It",
    description: "Find out if ChatGPT names your garage door company: how AI assistants pick local garage door pros, a 5-prompt self-test, and what to fix first.",
    h1: "Does ChatGPT recommend your garage door company? How AI picks, and a 5-prompt test",
    lede: "Ask ChatGPT who to call for a broken garage door spring in your town and it will usually name a few companies, not ten links. Nobody outside OpenAI knows exactly how it picks, but it searches the web and local listings, so the companies it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below to see where you stand.",
    eyebrow: "AI search for garage door companies",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your garage door company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. Run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service, and other sites that mention you. Trust matters in this trade: Google makes garage door advertisers pass extra verification, and homeowners worry about being overcharged, so clear, consistent, well-reviewed listings are worth the effort.</p></div>

<h2>How does ChatGPT pick a garage door company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into searches it sends to them.</li>
<li>It may use your approximate location and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results using multiple factors, and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible for Search, and lists keeping your Business Profile current as a best practice. In plain words: AI assistants mostly repeat what the web already says about you. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private window (logged out, or with memory off) and make sure it searches the web. Then run the same prompts in Gemini and Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best garage door repair companies in [town]?"</strong> The core test.</li>
<li><strong>"My garage door spring just broke and my car is stuck inside. Who can come today in [town]?"</strong> The urgent version. AI tends to favor companies that clearly say same-day or emergency service.</li>
<li><strong>"Who installs new insulated garage doors and openers in [town]?"</strong> The bigger-ticket question.</li>
<li><strong>"Is [your company] a good garage door company? What do reviews say?"</strong> Checks whether the AI knows you and summarizes your reviews fairly.</li>
<li><strong>"Compare [your company] and [the company you lose to most] for a spring replacement in [town]."</strong> Shows what the AI thinks they do better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only when you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns, hours and services match today</td><td>Old number, wrong town, "no emergency service" when you offer it</td></tr>
<tr><td>Review summary fair?</td><td>Matches recent reviews</td><td>Repeats one old pricing complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a garage door company?</h2>
<div class="callout"><p><strong>Example numbers:</strong> start asking every caller "how did you find us?" Say 4 calls a month start with an AI answer, you book 55% of calls, and the average job is $350. 4 × 0.55 × $350 = <strong>$770 a month, $9,240 a year</strong>, before any of those customers buys a new door. If a competitor is named in your place, that's what goes to them. Use your own count and ticket.</p></div>

<h2>Why isn't ChatGPT recommending my garage door company?</h2>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers garage door services")</td><td>Website doesn't say what you do, where</td><td>One page each for spring replacement, opener repair and installs, off-track doors and cables, new doors, commercial doors, with your towns</td></tr>
<tr><td>Competitor named from a "best garage door companies in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed with your chamber, BBB, door manufacturers' dealer locators, local news and sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your profile is missing entirely</td><td>Suspended or never verified</td><td>See ${A("/guides/google-business-profile-suspended-garage-door-company", "Google profile suspended: garage door company")}</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> The right primary category, every service listed, real photos of your trucks and installs, service areas set, hours current. Checklist: ${A("/guides/google-business-profile-for-garage-door-companies", "Google Business Profile for garage door companies")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Reviews that name the job ("replaced both torsion springs the same afternoon in Mesa") give the AI better material than "great service". ${G_RANK()} says more reviews and positive ratings can help local ranking too. How: ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "how to get more Google reviews for garage door companies")}.</li>
<li><strong>Clear service pages.</strong> Plain answers to homeowner questions, with your name and town. If your site can't do this, see ${A("/guides/garage-door-website-cost", "what a garage door website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Manufacturer dealer listings, local associations, a sponsorship that gets written up.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business.</p>

<h2>What do homeowners ask AI about garage doors?</h2>
<p>They ask the questions that come before the call, and AI answers with whatever pages explain it best. Each is worth a plain page on your site, written for your town:</p>
<ul>
<li>How much does it cost to replace a garage door spring in [town]? (Give your real range and what moves it: torsion or extension, one spring or both.)</li>
<li>Is it safe to open my garage door with a broken spring? (The honest answer protects people and shows you know the work.)</li>
<li>Repair or replace my garage door?</li>
<li>Why won't my garage door close all the way, or why does it reverse?</li>
<li>How do I get my car out with a broken spring or the power out?</li>
<li>How do I avoid getting overcharged for garage door repair? (Show upfront pricing, your license where your state requires one, and your local address.)</li>
</ul>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you, and garage door calls are urgent. If the call goes to voicemail while a tech is mid-install, they tap the next name. Being recommended only pays if the call gets answered or texted back within minutes. See ${A("/guides/missed-call-cost-for-garage-door-companies", "what missed calls cost a garage door company")}.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once approved; new pages must be crawled and indexed; reviews build over months. Run the same 5 prompts monthly, write down the results, and judge the trend.</p>

<h2>Where we fit</h2>
<p>${WHO} Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local garage door companies?", "Yes, when it searches the web it often names a few local companies. OpenAI says ChatGPT search works with other search providers, can use your approximate location, ranks results using multiple factors, and that placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my garage door company?", "Open ChatGPT in a private window with web search on and ask who the best garage door companies in your town are, who can fix a broken spring today, who installs new doors, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my garage door company?", "Usually because there's little about you online: few reviews, an incomplete or suspended Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's help page describes no paid placement for businesses in ChatGPT search and says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews, and Google says more reviews and positive ratings can help local ranking."],
      ["Is AI search optimization different from SEO for garage door companies?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. The difference is writing pages that answer homeowners' questions directly, like spring costs and whether a door is safe to open."],
    ],
  },
];
