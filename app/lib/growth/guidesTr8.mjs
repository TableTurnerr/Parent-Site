// "Google Business Profile for <trade>" guides, family 3, outdoor and route trades (added 2026-12-01 from Google Search
// Console: "google business profile for electricians" 46 and "google business profile for plumbers" 25 impressions,
// 0 clicks; these pages answer the same search for three more trades).
// Queries and intent:
// 1. google-business-profile-for-pest-control: "google business profile for pest control", "google my business pest
//    control". Intent: a pest control owner wants a setup checklist for the profile itself (verification, category,
//    services by pest, name and extra-profile rules, photos, reviews, call tracking) and what a profile call is worth
//    when many customers go on a recurring plan.
// 2. google-business-profile-for-landscapers: "google business profile for landscapers", "google business profile for
//    lawn care". Intent: same, for a mowing/maintenance or design-build company with seasons, snow work, routes and
//    HOA/property manager buyers.
// 3. google-business-profile-for-tree-service: "google business profile for tree service". Intent: same, for a tree
//    company whose calls swing between planned removals and storm emergencies, with insurance and credential questions.
// These are profile checklists. Ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>; the done-for-you
// service lives in /marketing/<trade>/google-business-profile. Each page links both and says how it differs.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines (3038177: one profile per business, name rules,
// seasonal hours, hide address, mailboxes ineligible), local ranking (7091), service areas (9157481: up to 20, no radius,
// about 2 hours' drive), video verification (14271705: live, unedited, 30+ seconds, up to 5 business days), business
// information (3039617: 750-character description, no URLs, not promotions or prices), services (9455399: no prices or
// phone numbers in custom service names), posts (7342169: updates/offers/events, archived after 6 months, phone numbers
// may be rejected), performance (9918094: calls = taps on the call button), call history and chat removed July 31, 2024
// (14919062), booking links (6218037, as cited in guidesTr6.mjs the same day); Google's prohibited and restricted content
// policy (7400114); Search Engine Roundtable, Dec 15, 2025 (Maps Q&A replaced by the AI "Ask" button); CallRail's blog on
// tracking numbers on a Business Profile; EPA "How to get certified as a pesticide applicator" (states certify; some
// states require certification for all commercial applicators); Housecall Pro pest control prices (updated May 27, 2026);
// LawnStarter lawn mowing prices (updated Dec 1, 2026); LawnStarter tree removal prices (updated Oct 5, 2026); Housecall
// Pro tree trimming and removal pricing (updated Aug 21, 2026); ISA's Find an Arborist page (treesaregood.org);
// Triple-I (iii.org) on trees falling on houses.
// Category names come from guides18.mjs (checked against PlePer's US list, Nov 2026): Pest control service; Landscaper,
// Landscape designer, Lawn care service, Lawn sprinkler system contractor, Snow removal service; Tree service, Arborist
// service. No termite, mosquito, wildlife, hardscape or stump category is named because none was verified.
// Left out (could not verify): whether pest control needs Google's Advanced Verification (search found it only for
// locksmiths and garage doors), any "typical" number of profile calls, any click-share statistic, Local Services Ads
// eligibility, state-by-state license rules for tree work or irrigation, LawnStarter's yard cleanup price (not re-read).
// Calls per month, booking rates, review rates, retention and project values are labeled assumptions to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);
const AREA = (t = "Google's service-area help") => A("https://support.google.com/business/answer/9157481", t);
const VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const INFO = (t = "Google's business information help") => A("https://support.google.com/business/answer/3039617", t);
const SERVICES = (t = "Google's services help") => A("https://support.google.com/business/answer/9455399", t);
const POSTS = (t = "Google's posts help") => A("https://support.google.com/business/answer/7342169", t);
const PERF = (t = "Google's performance help page") => A("https://support.google.com/business/answer/9918094", t);
const LINKS = (t = "Google's booking links help") => A("https://support.google.com/business/answer/6218037", t);
const CALL_HIST = (t = "Google removed call history from the profile on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const CALLRAIL = (t = "CallRail's guide to tracking numbers on a Business Profile") => A("https://www.callrail.com/blog/call-tracking-google-my-business", t);
const PLEPER = (t = "PlePer's list of Google categories") => A("https://pleper.com/index.php?do=tools&sdo=gmb_categories&go=1&lang=en&country=us", t);

// Trade sources (read 2026-12-01)
const HCP_PEST = (t = "Housecall Pro's pest control price guide (updated May 2026)") => A("https://www.housecallpro.com/resources/pest-control-prices/", t);
const EPA_CERT = (t = "the EPA's certification page") => A("https://www.epa.gov/pesticide-worker-safety/how-get-certified-pesticide-applicator", t);
const LS_MOW = (t = "LawnStarter's mowing price guide (updated December 2026)") => A("https://www.lawnstarter.com/blog/cost/lawn-mowing-price", t);
const LS_TREE = (t = "LawnStarter's tree removal guide (updated October 2026)") => A("https://www.lawnstarter.com/blog/cost/tree-removal-price", t);
const HCP_TREE = (t = "Housecall Pro's tree pricing guide (updated August 2026)") => A("https://www.housecallpro.com/resources/tree-trimming-removal-pricing/", t);
const ISA = (t = "ISA's Find an Arborist directory") => A("https://www.treesaregood.org/findanarborist", t);
const III = (t = "the Insurance Information Institute") => A("https://www.iii.org/article/if-a-tree-falls-on-your-house-are-you-covered-2", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const VERIFY_LINE = `If your profile is stuck unverified, suspended or claimed by someone else, call ${PHONE} and we'll help on a free call: <strong>get verified for free in under 3 days</strong>. Google makes the final decision, so that's all we'll promise.`;

export const guidesTr8 = [
  // ---------------------------------------------------------------- 1. PEST CONTROL
  {
    slug: "google-business-profile-for-pest-control",
    path: "/guides/google-business-profile-for-pest-control",
    title: "Google Business Profile for Pest Control: 2026 Checklist",
    description: "Google Business Profile for pest control: verification, the right category, a service for every pest, one-profile rules, photos, reviews and call tracking.",
    h1: "Google Business Profile for pest control: a checklist for the panic call and the plan customer",
    lede: "A Google Business Profile for pest control works when it looks like one real, licensed company: the name on your truck, \"Pest control service\" as the category, and every pest you treat listed as its own service. Hide your home address, show techs and exclusion work instead of bugs, and ask for reviews once the problem is gone. Below is the checklist, plus the math on what a profile call is worth when callers turn into plan customers.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your pest control profile set up and kept up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> get verified, use the name on your truck and license, pick "Pest control service" as the primary category, add each pest as a service, hide a home address, list only route towns, post photos of techs and sealed entry points (not bugs), ask for reviews once the problem is gone, and track calls. Run one profile, even if a mosquito "brand" shares your trucks.</p></div>

<p>Your Google Business Profile is the free listing that shows on the map for "pest control near me" or "exterminator near me". It has to win two people: one who just saw a mouse run behind the stove and calls the first listing that looks real, and one choosing who will spray around their kids and dog four times a year, for years.</p>
<p>This page covers the profile itself. Once it's complete, our guide to ${A("/guides/how-to-rank-higher-on-google-maps-for-pest-control", "ranking higher on Google Maps for pest control")} covers climbing the map.</p>

<h2>What is a Google profile call worth to a pest control company?</h2>
<p>${HCP_PEST()} puts a one-time residential visit at $100 to $300, a quarterly plan at $120 to $300 a year, termite treatment at $500 to $3,000 or more, and mouse treatment at $150 to $400. Prices vary a lot by region and by pest, so swap in your own numbers below.</p>
<table>
<thead><tr><th>Step</th><th>Example (use your own numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile per month (Performance tab)</td><td>40</td></tr>
<tr><td>Real pest calls (not sales calls or wrong numbers)</td><td>3 in 4, so 30</td></tr>
<tr><td>Share you book</td><td>Half, so 15 customers</td></tr>
<tr><td>One-time jobs</td><td>9 at $200 = $1,800</td></tr>
<tr><td>Callers who sign a quarterly plan</td><td>5 at $250 a year, staying 3 years = $3,750</td></tr>
<tr><td>Termite job</td><td>1 at $1,200</td></tr>
<tr><td>Total value of the month's profile calls</td><td>$6,750, or about $169 a call</td></tr>
<tr><td>If 1 call in 5 goes unanswered</td><td>8 calls x $169 = about $1,350 a month to the next company</td></tr>
</tbody>
</table>
<p>Check the plan line against your books: at 5 years, each sign-up is worth $1,250 at that price. ${PERF("Google counts a call")} only when someone taps the call button, so people who dial by hand aren't in the figure. Try your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: verify the profile, and what to film</h2>
<p>An unverified profile doesn't show on the map. Owners who run from home are often asked to verify by video. ${VIDEO()} asks for one live clip, recorded through the profile on your phone, unedited, with no breaks and at least 30 seconds long, showing:</p>
<ul>
<li><strong>Where you are:</strong> a street sign or landmark near the base address.</li>
<li><strong>That the business is real:</strong> your lettered truck, backpack sprayer, bait stations, uniform.</li>
<li><strong>That you run it:</strong> unlocking the truck's locked chemical box, or an invoice whose name matches the profile.</li>
</ul>
<p>Keep tax and ID numbers and other people's faces out of frame. Google says review can take up to 5 business days. Our ${A("/guides/google-business-profile-video-verification", "video verification guide")} covers what to do when a clip is rejected.</p>

<h2>Which category should a pest control company use?</h2>
<p>"Pest control service" is the primary category. When we checked ${PLEPER()}, we found no separate termite, rodent or mosquito category, so those belong in your services list, not your categories. Google changes the list, so type each one into your category box to confirm it's there.</p>
<p>Don't add Lawn care service because you do mosquito yard sprays, unless that's a real line of business with its own customers. Categories should describe the business you are.</p>

<h2>The services list: one service per pest, in the caller's words</h2>
<p>People rarely search for "integrated pest management". They search for the thing in their kitchen. Add each as its own service with a sentence or two:</p>
<ul>
<li><strong>Insects:</strong> ant control, roach extermination, wasp and hornet nest removal, bed bug treatment, flea treatment, spider control.</li>
<li><strong>Rodents:</strong> mouse and rat removal, rodent exclusion (sealing entry points), attic and crawlspace rodent cleanup if you do it.</li>
<li><strong>Termites:</strong> termite inspection, termite inspection letter for a home sale, termite treatment, bait station systems.</li>
<li><strong>Outdoor:</strong> mosquito and tick yard treatment.</li>
<li><strong>Plans:</strong> quarterly home pest plan, monthly service, commercial service for restaurants, offices and property managers.</li>
</ul>
<p>${SERVICES()} says custom service names can't contain prices or phone numbers, and those get rejected automatically. ${INFO("Google's description rules")} also ask you to describe the business rather than promotions or prices, so a "$49 first service" deal belongs in an offer post.</p>
<p>Then answer the fear: is it safe for kids and pets, do I need to be home, is there a contract? Put honest answers in your descriptions. If your state licenses you, say so: per ${EPA_CERT()}, states certify pesticide applicators, and some require certification for all commercial applicators.</p>

<h2>The pest control suspension traps: names, extra profiles and addresses</h2>
<ul>
<li><strong>Keyword names.</strong> ${GUIDE()} say adding unnecessary information to the name isn't permitted. "Ridgeline Pest Control" is fine. "Ridgeline Pest Control - Exterminator, Termites, Bed Bugs Tulsa" invites a suspension.</li>
<li><strong>A second profile for your "mosquito brand".</strong> Google wants one profile per business. A mosquito or termite name you run from the same trucks, phone and office isn't a separate business, and a second listing for it risks both.</li>
<li><strong>A mailbox in the next town.</strong> Google's guidelines say a rented mailbox where you don't operate isn't eligible for a profile.</li>
<li><strong>A home address on show.</strong> If customers don't come to you, remove it (${AREA("Google's service-area help")}).</li>
<li><strong>"Open 24 hours".</strong> Show real hours; if you do same-day wasp calls, say so in the description.</li>
</ul>

<h2>Service area: draw it around your routes</h2>
<p>Google allows up to 20 service areas, set by town or ZIP code (not as a radius), and the whole area shouldn't stretch past about 2 hours of driving. For pest control the tighter limit is route math. A $250-a-year quarterly plan is four visits at about $62 each. Say a tech and truck cost you $60 an hour: a 40-minute detour each way to one outlying stop is $80, more than the visit brings in, four times a year. List the towns where you already run routes or want more stops, and leave out the far ones.</p>
<p>A plain description example (under Google's 750-character limit, no links allowed):</p>
<p><em>"Ridgeline Pest Control is a family-owned, state-licensed company serving Broken Arrow, Bixby and south Tulsa since 2015. We treat ants, roaches, wasps, mice, rats and termites, and seal the gaps pests use to get in. Quarterly plans include free re-treatments between visits. We tell you what we apply and how long to keep pets off treated areas."</em></p>

<h2>Photos that make people trust a pest company</h2>
<p>A homeowner is letting a stranger into the house to spray chemicals. Photos should show who's coming and what they do:</p>
<ul>
<li><strong>Your techs at work,</strong> in uniform, next to a lettered truck with the same name as the profile.</li>
<li><strong>Exclusion work:</strong> foam and mesh around pipe gaps, new door sweeps, screened vents. This shows what customers pay for better than a dead bug does.</li>
<li><strong>Bait and monitoring stations</strong> installed neatly along a foundation.</li>
<li><strong>A wasp nest removed</strong> from an eave, and the clean eave after.</li>
</ul>
<p>Skip close-ups of infestations at houses someone could recognize: bed bug and roach customers don't want the neighbors to know.</p>

<h2>Posts and the "Ask" box, through the pest year</h2>
<p>Per ${POSTS()}, posts archive after 6 months unless you set dates, and a phone number in one may get it rejected. Follow your local pest calendar: termite swarms in spring (people call them "flying ants"), wasps and mosquitoes in summer, mice moving indoors when nights turn cold.</p>
<p>${QA_MAPS()} that Google replaced the public Q&amp;A list on Maps with an AI "Ask" button that answers from the business's own answers and its reviews. So put the answers to "is it pet safe?" and "is there a contract?" in your description and services.</p>

<h2>How many Google reviews does a pest control company need?</h2>
<p>${RANK()} more reviews and positive ratings can help local ranking. If a national brand's branch tops your map pack, do the math before you get discouraged. Say the top listing has 240 reviews and you have 61 at 4.5 stars:</p>
<ul>
<li><strong>Reviews to pass them:</strong> 240 - 61 + 1 = 180.</li>
<li><strong>To lift your rating to 4.7:</strong> (4.5 x 61 + 5N) / (61 + N) = 4.7 gives N = 41 new five-star reviews.</li>
<li><strong>From new customers:</strong> say 25 a month from every source x 1 in 3 who review when asked = about 8 a month, so 180 / 8 = about 22 months.</li>
<li><strong>The shortcut:</strong> ask 400 plan customers once; if 15% review, that's 60 in a few weeks, and (180 - 60) / 8 = 15 months.</li>
</ul>
<p>Plug your own numbers into the ${A("/tools/google-review-calculator", "Google review calculator")}. Don't ask at the first treatment, while the ants are still marching. Ask at the follow-up or 10 to 14 days later when the kitchen is clear, when you hand over a termite clearance letter, or after a re-treatment fixed a problem. ${POLICY()} bans offering anything for reviews (a free mosquito spray counts), asking only happy customers, and reviews from employees. Word-for-word scripts are in our guide on ${A("/guides/how-to-get-more-google-reviews-for-pest-control", "how to get Google reviews for pest control")}; replying to bad reviews and the bigger system are in ${A("/guides/pest-control-review-management", "pest control review management")}.</p>

<h2>Booking, call buttons and knowing what the profile brings in</h2>
<ul>
<li><strong>Booking link:</strong> ${LINKS()} shows where to add it. Many pest callers just want a time; our ${A("/guides/pest-control-online-booking", "pest control online booking guide")} covers the options.</li>
<li><strong>Performance tab:</strong> calls, website clicks, direction requests and the searches people used.</li>
<li><strong>Who called:</strong> ${CALL_HIST()}, so the profile can't show you missed calls.</li>
<li><strong>Tracking number:</strong> ${CALLRAIL()} describes the usual setup: tracking number as the primary phone, your main number as an additional phone. The ${A("/guides/call-tracking-for-contractors", "call tracking guide for contractors")} walks through it.</li>
</ul>

<h2>Your Google Business Profile for pest control: the checklist</h2>
<table>
<thead><tr><th>Task</th><th>Why it matters</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Verified; name matches truck and license; address hidden</td><td>Avoids suspensions</td><td>20 min</td></tr>
<tr><td>"Pest control service" primary; one service per pest and plan</td><td>Matches real searches</td><td>45 min</td></tr>
<tr><td>Route-town service area; real hours; safety answers in the description</td><td>Fewer calls you can't serve</td><td>30 min</td></tr>
<tr><td>10 photos of techs and exclusion work; first seasonal post</td><td>Shows who's coming</td><td>30 min</td></tr>
<tr><td>Review link to plan customers; write down your gap</td><td>Fastest review boost</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/pest-control/google-business-profile", "Google Business Profile management for pest control companies")} does this checklist every month, with you as the owner of the profile. It costs {{PRICE:gbp}}. ${VERIFY_LINE} If you'd rather do it yourself, everything on this page works without us.</p>
`,
    faq: [
      ["What category should a pest control company use on Google Business Profile?", "Pest control service as the primary category. We found no separate termite, rodent or mosquito category in Google's list, so add those as services instead. Only add other categories, like Lawn care service, if that is a real line of business with its own customers."],
      ["Can I have a separate Google profile for my termite or mosquito brand?", "Usually not. Google wants one profile per business. A brand run from the same trucks, phone and office is the same business, and a second listing can put both at risk of suspension."],
      ["Should a pest control company show its address on Google?", "Not if customers don't come to you. Google says service-area businesses should remove the address and set service areas instead: up to 20 towns or ZIP codes, within about 2 hours of driving from your base."],
      ["When should a pest control company ask for a Google review?", "After the problem is solved, not at the first treatment. Good moments are the follow-up visit, 10 to 14 days later when the pests are gone, handing over a termite clearance letter, or right after a re-treatment fixed a callback."],
      ["Can I offer a free treatment in exchange for a Google review?", "No. Google's review policy bans offering anything for reviews, including discounts and free services, and bans asking only happy customers. Ask every customer and let the rating be what it is."],
      ["How do I know how many calls my Google profile brings in?", "The Performance tab counts taps on the call button but not who called or whether you answered. For that, use a call tracking number as the profile's primary phone and keep your main number as an additional phone."],
    ],
  },

  // ---------------------------------------------------------------- 2. LANDSCAPING / LAWN CARE
  {
    slug: "google-business-profile-for-landscapers",
    path: "/guides/google-business-profile-for-landscapers",
    title: "Google Business Profile for Landscapers & Lawn Care (2026)",
    description: "Google Business Profile for landscapers and lawn care: pick Landscaper or Lawn care service, set seasonal hours, map routes into service areas, earn reviews.",
    h1: "Google Business Profile for landscapers and lawn care companies: the setup checklist",
    lede: "A Google Business Profile for landscapers should say plainly which business you are: a mowing and maintenance company, a design-build company, or both. Pick the primary category that matches most of your revenue, draw the service area around your routes, set hours that survive winter, and fill the photos with before-and-afters. Here's the checklist, and the math on why one lawn call can be worth a whole season.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your landscaping profile run for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> choose "Landscaper" or "Lawn care service" as your primary category based on where most of your money comes from, and add the other plus Landscape designer, Lawn sprinkler system contractor or Snow removal service only if you do that work. List maintenance and project services separately. Set service areas to the towns where your routes are dense. Keep hours up in winter if you plow or quote, and change hours rather than marking the business closed. Shoot before-and-after photos from the same spot. Ask your existing accounts for reviews first: it's the fastest way to close the gap.</p></div>

<p>Landscaping has a problem other trades don't: the same search ("landscaping near me") brings in someone who wants a $58 mow and someone who wants a $20,000 backyard. A Google Business Profile for lawn care that tries to be everything gets calls you don't want and loses the ones you do. Decide what you want the phone to bring, then build the profile around it.</p>
<p>This guide covers setting the profile up. For moving up the map once it's done, see ${A("/guides/how-to-rank-higher-on-google-maps-for-landscapers", "how to rank higher on Google Maps as a landscaper")}.</p>

<h2>What is one profile call worth when customers pay every week?</h2>
<p>${LS_MOW()} puts mowing at $44 to $71 a visit, about $58 on average, and a season of weekly mowing at roughly $1,152 to $1,800 in the Northeast and $1,980 to $3,060 in the Southeast, where the season runs about 45 weeks. Your lot sizes and region will differ, so use your own price and season length. Here's the same spring month for two kinds of company:</p>
<table>
<thead><tr><th>Step</th><th>Maintenance company</th><th>Design-build company</th></tr></thead>
<tbody>
<tr><td>Profile calls in a spring month</td><td>30</td><td>12</td></tr>
<tr><td>Real leads you can serve</td><td>20</td><td>8</td></tr>
<tr><td>What you book</td><td>8 weekly accounts + 2 cleanups</td><td>2 projects</td></tr>
<tr><td>Value (say $58 x 30 weeks per account; $300 a cleanup; $12,000 a project)</td><td>8 x $1,740 + 2 x $300 = $14,520 this season</td><td>2 x $12,000 = $24,000</td></tr>
<tr><td>Value per profile call</td><td>About $484</td><td>$2,000</td></tr>
</tbody>
</table>
<p>Two things fall out of this. First, a lawn caller isn't a $58 call: if the account stays three seasons, it's over $5,000. Second, a full route changes the math. If you can't take more accounts without another crew, the profile's job is to fill the gaps in your best streets and justify a price increase, not to ring all day. Check your own numbers in the ${A("/tools/marketing-roi-calculator", "marketing ROI calculator")}.</p>

<h2>Landscaper or Lawn care service: which primary category?</h2>
<p>The primary category tells Google what you are. These names come from ${PLEPER()}; type each into your category box to confirm before you use it.</p>
<table>
<thead><tr><th>Most of your revenue</th><th>Primary</th><th>Secondary, only if you do it</th></tr></thead>
<tbody>
<tr><td>Weekly mowing, edging, cleanups</td><td>Lawn care service</td><td>Landscaper, Snow removal service</td></tr>
<tr><td>Installs, planting, patios, maintenance mix</td><td>Landscaper</td><td>Lawn care service, Landscape designer</td></tr>
<tr><td>Design and build projects</td><td>Landscaper or Landscape designer</td><td>The other one</td></tr>
<tr><td>Irrigation is a big share</td><td>Landscaper</td><td>Lawn sprinkler system contractor</td></tr>
</tbody>
</table>
<p>Don't switch the primary to Snow removal service every winter and back in spring. Your main business doesn't change in December, so add snow as a secondary and leave the primary alone. We didn't verify categories for hardscaping or tree work, so list patios, retaining walls and small tree trimming as services.</p>

<h2>Seasons: hours, snow and the off-season</h2>
<p>${GUIDE()} say a seasonal business should set its regular hours while it's open and can mark itself temporarily closed in the off-season. That fits a mowing-only outfit in a cold state. It's the wrong move if you plow snow, do winter pruning, or quote spring projects in January, because "temporarily closed" tells searchers not to call. Shorten your hours instead, and say in the description what you do in winter.</p>
<p>Name rules don't change with the season. "Green Acre Lawn &amp; Landscape" is fine. "Green Acre Lawn Care Mowing Snow Plowing Columbus" breaks the rule against unnecessary information in the name and risks a suspension. Run a snow brand that uses the same trucks and phone? It's the same business, so it gets the same profile.</p>

<h2>Service area: draw it around your routes, not your hopes</h2>
<p>${AREA()} allows up to 20 service areas by town or ZIP code (no radius), within about 2 hours of driving. Landscapers should stay much tighter than that. A mowing route makes money on short hops between stops. Say one crew costs you $90 an hour all in: an extra 20 minutes of driving each way to an outlying account is $60 a visit, more than the $58 you charge. Add towns where your stops are already close together, and leave out towns you'd only drive to for a big install. If you do take big projects farther out, say so in the description and a project service, without listing 20 far-off towns.</p>
<p>If you work from home, hide the address. Google says to remove it if customers don't come to you. Our ${A("/guides/google-business-profile-service-area", "service area guide")} covers the hybrid case, like a nursery or yard with a storefront.</p>

<h2>Services: maintenance, projects and the license question</h2>
<p>Homeowners search for the job, and property managers search for the contract. Cover both:</p>
<ul>
<li><strong>Maintenance:</strong> weekly lawn mowing, spring cleanup, fall leaf removal, hedge and shrub trimming, mulch installation, aeration and overseeding.</li>
<li><strong>Projects:</strong> landscape design, sod installation, paver patios, retaining walls, planting beds, landscape lighting, drainage fixes.</li>
<li><strong>Irrigation:</strong> sprinkler repair, spring startup and winterization, new system installs.</li>
<li><strong>Commercial:</strong> HOA and commercial landscape maintenance, and snow plowing or salting contracts. Property managers often ask about insurance and crew size, so mention both in the description.</li>
</ul>
<p>Be careful with "fertilization" and "weed control". Those mean applying pesticides, and per ${EPA_CERT()}, some states require certification for every commercial applicator. List them only if you hold what your state requires. And like every trade, ${SERVICES("Google rejects")} service names with prices or phone numbers in them.</p>
<p>The 750-character description (no links, per ${INFO("Google's rules")}) is where you settle the mow-or-build question. Lead with your main work, then the towns, then what you do in winter.</p>

<h2>Photos: before and after, from the same spot</h2>
<p>Landscaping sells on how the yard looks, so the photos do most of the selling:</p>
<ul>
<li><strong>Before-and-after pairs</strong> shot from the same corner, same height, same time of day.</li>
<li><strong>Fresh stripes and clean edges</strong> on a maintained lawn. That's what a mowing customer is buying.</li>
<li><strong>Projects from above:</strong> a patio or bed layout from a second-story window or ladder shows the design.</li>
<li><strong>Lighting at dusk</strong> if you install it.</li>
<li><strong>Crews and equipment</strong> with your name on the trailer, and commercial sites if you want HOA work.</li>
</ul>
<p>Spread uploads across the year. A profile whose newest photo is from last May looks closed in November.</p>

<h2>Posts that follow the landscaping calendar</h2>
<p>${POSTS()} offers updates, offers and events, archives posts after 6 months unless you set dates, and may reject posts with phone numbers. Landscaping hands you post topics: spring cleanup openings, "now taking new mowing accounts on these streets", aeration and overseeding in fall, leaf removal, and snow contract sign-ups before the first storm. Since ${QA_MAPS()} that Google replaced Maps Q&amp;A with an AI "Ask" button, write answers to "do you need a contract?", "do you mow every week or every other week?" and "do you haul away clippings?" into your description and services.</p>

<h2>Reviews: the gap, and why your route list is the fastest source</h2>
<p>${RANK()} more reviews and positive ratings can help local ranking. Landscapers have a review quirk: you see the same customers every week but start relatively few new ones. Example: the top listing has 95 reviews; you have 22 at 4.8.</p>
<ul>
<li><strong>Reviews to pass them:</strong> 95 - 22 + 1 = 74.</li>
<li><strong>To reach 4.9:</strong> (4.8 x 22 + 5N) / (22 + N) = 4.9 gives N = 22 five-star reviews.</li>
<li><strong>From new customers only:</strong> 15 new accounts and projects a month x 30% who review when asked = about 4.5 a month, so 74 / 4.5 = about 16 months.</li>
<li><strong>Asking your route once:</strong> 120 active accounts x 25% = 30 reviews in a few weeks, cutting the wait to about 10 months.</li>
</ul>
<p>Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}, and see ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for reviews")}. The best moments: the day a cleanup or install is finished and the yard looks its best, and after the third or fourth mow on a new account, once they've seen you're reliable. ${POLICY()} bans paying or discounting for reviews, asking only happy customers, and staff reviews. The detailed scripts live in ${A("/guides/how-to-get-more-google-reviews-for-landscapers", "how to get Google reviews for landscapers")}, and replies to bad reviews in ${A("/guides/landscaping-reputation-management", "landscaping reputation management")}.</p>

<h2>Calls, quote requests and tracking</h2>
<p>Spring is when profile calls pile up while every crew is out mowing. ${PERF("The Performance tab")} counts taps on the call button; it can't tell you who called, because ${CALL_HIST()}. A tracking number set as the primary phone, with your main number as an additional phone (${CALLRAIL("CallRail explains the setup")}), shows which calls came from the profile and which went unanswered. Add a quote-request or booking link (${LINKS("where to add it")}) so people can ask for an estimate without calling. If too many spring calls go to voicemail, our ${A("/guides/landscaping-answering-service-cost", "landscaping answering service cost guide")} compares the options.</p>

<h2>Google Business Profile for landscapers: this week's checklist</h2>
<ol>
<li>Confirm the profile is verified, the name matches your trailer, and a home address is hidden.</li>
<li>Pick the primary category by revenue; add only the secondaries you do.</li>
<li>Rebuild the service area around your densest route towns.</li>
<li>Add 15 or more services split into maintenance, projects, irrigation and commercial.</li>
<li>Set hours you'll keep through winter; write the description.</li>
<li>Upload five before-and-after pairs and one seasonal post.</li>
<li>Text your review link to every active account, then write down your gap.</li>
</ol>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/landscaping/google-business-profile", "Google Business Profile management for landscapers")} handles the checklist above month after month, and you stay the owner of the profile. It costs {{PRICE:gbp}}. ${VERIFY_LINE} If you have the time, you can do all of it yourself with this page.</p>
`,
    faq: [
      ["Should a landscaper use Landscaper or Lawn care service as the Google category?", "Use whichever matches most of your revenue. A mowing and maintenance company should usually pick Lawn care service; a company doing installs, planting and design should pick Landscaper. Add the other as a secondary category if you do that work too."],
      ["Should I mark my lawn care business temporarily closed in winter?", "Only if you truly do nothing in winter. Google lets seasonal businesses mark themselves temporarily closed off-season, but that tells searchers not to call. If you plow snow, prune or quote spring work, shorten your hours instead."],
      ["Should a landscaper add Snow removal service as a category?", "Yes, as a secondary category if you plow or salt. Don't switch your primary category to it each winter; your main business hasn't changed, so keep the primary steady all year."],
      ["How big should a landscaping company's service area be on Google?", "Google allows up to 20 towns or ZIP codes within about 2 hours of driving, but a mowing company should stay much tighter: the towns where your route stops are close together, since driving time eats the margin on each visit."],
      ["How many Google reviews does a lawn care company need?", "Enough to pass the top listing in your map pack: their count minus yours, plus one. Asking every active account once is usually the fastest way to close that gap, then ask each new account after the first few visits."],
      ["Can I list fertilization and weed control on my Google profile?", "Only if you hold what your state requires. Those services involve applying pesticides, and the EPA says some states require certification for all commercial applicators."],
    ],
  },

  // ---------------------------------------------------------------- 3. TREE SERVICE
  {
    slug: "google-business-profile-for-tree-service",
    path: "/guides/google-business-profile-for-tree-service",
    title: "Google Business Profile for Tree Service: Setup Checklist",
    description: "Google Business Profile for tree service: verification, Tree service vs Arborist categories, storm hours, the 24/7 name trap, photos that win trust, reviews.",
    h1: "Google Business Profile for tree service companies: set it up for storm week and the planned removal",
    lede: "A Google Business Profile for tree service has to convince a nervous homeowner that your crew can drop a big tree without touching the house. Use your real name, \"Tree service\" as the primary category, Arborist service only if you have a certified arborist, honest storm hours, and photos of rigging and cleanup. Below is the checklist, plus the math on a normal month versus storm week.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your tree service profile handled for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify with your chipper, bucket truck or climbing gear on camera; keep the name to what's on your truck (no "24/7 Emergency Tree Removal" in it); use "Tree service" as the primary category and add Arborist service only if a certified arborist works for you; list removal, trimming, stump grinding and storm work as separate services; keep the service area to towns you serve year-round, even after a big storm; claim 24-hour hours only if someone answers; post rigging, crane and cleanup photos; answer the insurance questions in your description; and ask for the review on the final walk-through.</p></div>

<p>Tree work has two kinds of callers. The planned one has a dead oak leaning toward the garage and will collect two or three bids, read reviews and check your insurance. The storm one has a limb on the roof and calls whoever answers first. A Google Business Profile for tree service has to work for both. It also has to look nothing like the out-of-town crews who show up after every big storm, because homeowners have learned to be wary of them.</p>
<p>This page is about the profile itself. To climb the map once it's set up, read ${A("/guides/how-to-rank-higher-on-google-maps-for-tree-service", "how to rank higher on Google Maps for tree service")}; for your website and town pages, see ${A("/guides/tree-service-seo", "tree service SEO")}.</p>

<h2>What does a call from your Google profile bring a tree company?</h2>
<p>${LS_TREE()} puts an average tree removal at $630, usually $385 to $1,070, and stump grinding at $158 to $450. ${HCP_TREE()} lists emergency and storm removal at $450 to $6,000 or more, noting many companies charge two to three times their standard rate for emergency calls. Your tree sizes and market will differ, so use your own averages:</p>
<table>
<thead><tr><th>Step</th><th>Normal month</th><th>Storm week</th></tr></thead>
<tbody>
<tr><td>Profile calls</td><td>30</td><td>45</td></tr>
<tr><td>Real jobs</td><td>20</td><td>36</td></tr>
<tr><td>What you book</td><td>40% (they get other bids) = 8 jobs</td><td>As many as your crews can do: say 10</td></tr>
<tr><td>Average ticket (assumption)</td><td>$900, removal plus stump</td><td>$1,800, at emergency rates</td></tr>
<tr><td>Total</td><td>$7,200</td><td>$18,000</td></tr>
<tr><td>Value per profile call</td><td>About $240</td><td>$400</td></tr>
</tbody>
</table>
<p>Storm week is where tree companies lose the most money on the phone. You can't take all 36 jobs, but every call you answer lets you pick the urgent, high-value ones and book the rest for next week. Every call you miss is gone to whoever picked up. If storms swamp your phone, our ${A("/guides/tree-service-answering-service-cost", "tree service answering service cost guide")} prices the backup options. Try your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Verification when your gear is a chipper and a bucket truck</h2>
<p>An unverified profile won't show on the map. Tree companies are good candidates for video verification because the equipment is hard to fake. ${VIDEO()} wants one live, unedited clip of at least 30 seconds, recorded through the profile on your phone:</p>
<ul>
<li><strong>Location:</strong> a street sign or landmark near your yard or home base.</li>
<li><strong>The business is real:</strong> the chipper, bucket truck or crane, saws, climbing gear and helmets, a lettered dump truck.</li>
<li><strong>You run it:</strong> unlocking the truck or equipment trailer, or an invoice or business permit with the profile's name on it.</li>
</ul>
<p>Leave out tax and ID numbers and people's faces. Google says review can take up to 5 business days.</p>

<h2>Tree service vs Arborist service: which category?</h2>
<p>Make "Tree service" your primary category. These names come from ${PLEPER()}; confirm each appears in your category box.</p>
<table>
<thead><tr><th>Category</th><th>When to use it</th></tr></thead>
<tbody>
<tr><td>Tree service</td><td>Primary, for almost every removal and trimming company</td></tr>
<tr><td>Arborist service</td><td>Secondary, if an ISA Certified Arborist or similar works for you and you sell tree health care, assessments or reports</td></tr>
<tr><td>Landscaper</td><td>Secondary, only if landscaping is a real share of your work</td></tr>
<tr><td>Snow removal service</td><td>Secondary, if you plow in winter</td></tr>
</tbody>
</table>
<p>Homeowners do check credentials: ${ISA()} lets the public look up and verify ISA-credentialed professionals. Listing there is voluntary, so if you claim an arborist on the profile, make sure they're listed before a customer goes looking. We found no separate stump grinding or crane category, so list those as services.</p>

<h2>Services: removal, trimming, stumps and storm work</h2>
<p>Write each as its own service, in the words people search:</p>
<ul>
<li><strong>Removal:</strong> tree removal, dead tree removal, hazardous tree removal, removal near the house, crane-assisted removal, lot clearing.</li>
<li><strong>Trimming:</strong> tree trimming and pruning, crown thinning and raising, limbs over the roof, branch clearance from driveways.</li>
<li><strong>Stumps:</strong> stump grinding, full stump removal.</li>
<li><strong>Storm:</strong> emergency storm tree removal, fallen tree on the house, limbs blocking the driveway.</li>
<li><strong>Health:</strong> tree risk assessments, disease and pest diagnosis, cabling and bracing, if you have the credentials.</li>
</ul>
<p>If you don't work near energized power lines, say so in the service description and tell customers to call their utility first. ${SERVICES()} rejects service names with prices or phone numbers.</p>

<h2>Storms: hours, "24/7" and the name trap</h2>
<p>Storm season is when tree companies are most tempted to bend Google's rules:</p>
<ul>
<li><strong>The name.</strong> "Oak Ridge Tree Care" is fine. "Oak Ridge 24/7 Emergency Tree Removal Service Nashville" isn't: ${GUIDE()} say unnecessary information in the name isn't permitted and can lead to suspension.</li>
<li><strong>Hours.</strong> Set "Open 24 hours" only if someone actually answers at 3 a.m. during a storm. If you return storm calls at first light, show normal hours and say so in the description.</li>
<li><strong>Storm towns.</strong> After a big storm it's tempting to add every hard-hit town. ${AREA()} caps you at 20 areas within about 2 hours of driving, and Google's guidelines say a rented mailbox where you don't operate isn't eligible. Keep the profile to where you work all year.</li>
<li><strong>One profile.</strong> A separate "emergency" or "stump grinding" listing using the same trucks and phone is still the same business.</li>
</ul>
<p>If a profile already got suspended over one of these, our ${A("/guides/google-business-profile-suspended-service-area", "guide to suspended service-area profiles")} covers the appeal.</p>

<h2>The insurance questions your profile will get</h2>
<p>Tree customers ask about insurance two ways. First: are you insured if a limb goes through my roof? Put "fully insured" in the description only if it's true, and be ready to send a certificate. Second: will my homeowners insurance pay? Per ${III()}, when a tree hits an insured structure, the policy typically covers removal up to about $500 to $1,000, and debris removal generally isn't covered when the tree falls without hitting anything (some insurers will clear a tree blocking a driveway). You can't promise coverage, but you can say you photograph storm jobs and give an itemized invoice for the claim, if you do.</p>
<p>These belong in the profile because ${QA_MAPS()} that Google replaced Maps Q&amp;A with an AI "Ask" button that answers from your business information and reviews. A sample description (under the 750-character limit, no links per ${INFO("Google's rules")}):</p>
<p><em>"Oak Ridge Tree Care is a local, fully insured tree company serving Franklin, Brentwood and south Nashville since 2012. We remove dead and hazardous trees, trim and prune, grind stumps and handle storm damage, using a crane when a tree is too close to the house to fell. An ISA Certified Arborist does our assessments. Every job ends with a full cleanup. For storm jobs we photograph the damage and give you an itemized invoice for your insurance claim."</em></p>

<h2>Photos: show the rigging, not just the stump</h2>
<p>The homeowner's fear is damage, so show control:</p>
<ul>
<li><strong>Rigging over a roof:</strong> a climber roped in, a limb lowered on a line above the house.</li>
<li><strong>Crane picks</strong> on tight lots, and a short video of one.</li>
<li><strong>Crew in helmets and safety gear.</strong> Skip any photo of someone in a tree without one; careful customers notice.</li>
<li><strong>The yard after:</strong> raked, stump ground, no ruts in the lawn. This is what reviews talk about.</li>
<li><strong>Storm work:</strong> the tree on the house, then the roof clear.</li>
</ul>
<p>${POSTS()} lets you post updates, offers and events; posts archive after 6 months, and phone numbers in posts may be rejected. Good tree posts: pre-storm-season inspections, winter pruning, and "storm crews available" when bad weather is coming.</p>

<h2>Reviews: how many does a tree company need?</h2>
<p>${RANK()} reviews and ratings feed prominence. Tree reviews are mostly about three things: they didn't damage anything, they cleaned up, and the price matched the quote. Example: the top listing has 150 reviews, you have 40 at 4.6.</p>
<ul>
<li><strong>Reviews to pass them:</strong> 150 - 40 + 1 = 111.</li>
<li><strong>To reach 4.8:</strong> (4.6 x 40 + 5N) / (40 + N) = 4.8 gives N = 40 five-star reviews.</li>
<li><strong>How long:</strong> say 30 jobs a month from every source x 30% who review when asked = 9 a month, so 111 / 9 = about 12 months. Asking every past customer once can cut that a lot.</li>
</ul>
<p>Run your own in the ${A("/tools/google-review-calculator", "Google review calculator")}. Ask on the final walk-through, when the customer sees the clean yard and the house untouched, and text the link that evening. For storm jobs, ask once the roof is clear and the invoice is in hand. ${POLICY()} bans offering anything for reviews, asking only happy customers, and staff reviews. Scripts are in ${A("/guides/how-to-get-more-google-reviews-for-tree-service", "how to get Google reviews for tree service")}, and replying to bad ones is in ${A("/guides/tree-service-review-management", "tree service review management")}.</p>

<h2>Tracking storm calls and normal calls</h2>
<p>The Performance tab counts taps on the call button (${PERF("Google's definition")}), but ${CALL_HIST()}, so you can't see who called or what you missed. A tracking number as the primary phone and your main line as an additional phone (${CALLRAIL("CallRail's setup guide")}) shows profile calls by day, which is how you see the storm spike and how many went unanswered. Add an estimate-request link (${LINKS("where to add it")}) for planned removals.</p>

<h2>Your Google Business Profile for tree service: this week's checklist</h2>
<ul>
<li>Verification done; name matches your trucks with no "24/7" or city in it; home address hidden.</li>
<li>"Tree service" primary; Arborist service only with a certified arborist on staff.</li>
<li>Services for removal, trimming, stumps, storm work and tree health.</li>
<li>Service area of towns you serve all year; hours you really keep in a storm.</li>
<li>Description that answers insurance questions; ten rigging, crew and cleanup photos.</li>
<li>Review link texted to the last 3 months of customers; your review gap written down.</li>
</ul>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/tree-service/google-business-profile", "Google Business Profile management for tree service companies")} keeps this checklist done every month, storm seasons included, and the profile stays yours. It costs {{PRICE:gbp}}. ${VERIFY_LINE} You can also do every step here yourself.</p>
`,
    faq: [
      ["What category should a tree service use on Google Business Profile?", "Tree service as the primary category. Add Arborist service as a secondary only if a certified arborist works for you, and Landscaper or Snow removal service only if you really do that work. List stump grinding and crane work as services."],
      ["Can I put 24/7 or Emergency in my tree service's Google name?", "No, unless it's truly part of your real-world business name. Google's guidelines say unnecessary information in the name isn't permitted and can lead to suspension. Set your hours to Open 24 hours only if someone really answers at night."],
      ["Should I add storm-hit towns to my tree service area after a big storm?", "Keep the profile to the towns you serve all year. Google caps service areas at 20 within about 2 hours of driving, and a rented mailbox in a town where you don't operate isn't eligible for a profile."],
      ["Does homeowners insurance pay for tree removal?", "Often partly, if the tree hit an insured structure. The Insurance Information Institute says policies typically cover removal up to about $500 to $1,000 in that case, but generally not debris removal when the tree falls without hitting anything. The customer's policy decides."],
      ["When should a tree company ask for a Google review?", "On the final walk-through, when the customer sees the clean yard and undamaged house, with the review link texted that evening. For storm jobs, ask once the damage is cleared and the invoice is in hand."],
      ["How do I see how many storm calls my Google profile brought in?", "The Performance tab counts taps on the call button but not who called or whether you answered. A call tracking number set as the profile's primary phone shows calls by day, including the ones you missed."],
    ],
  },
];
