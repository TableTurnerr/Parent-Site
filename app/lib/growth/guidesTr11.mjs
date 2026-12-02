// "Google Business Profile for <trade>" guides, family 3, outdoor-build trades (added 2026-12-01 from Google Search
// Console, modeled on "google business profile for electricians" 46 impressions and "... for plumbers" 25, 0 clicks).
// Queries and intent:
// 1. google-business-profile-for-deck-builders: "google business profile for deck builders", "google my business for
//    deck builders", "deck builder google profile". Intent: a deck builder with a few dozen high-ticket builds a year
//    wants a setup checklist for the profile itself, with winter (planning season) handling, photos that act as a
//    portfolio, and what one profile call is worth at a deck's ticket.
// 2. google-business-profile-for-fence-companies: "google business profile for fence companies", "google my business
//    for fence contractors", "fence company google profile". Intent: a fence contractor with a spring rush, storm repairs
//    and maybe a material yard wants the same checklist, including the yard/storefront question and fence-specific
//    traps.
// These are profile checklists. Ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>; the done-for-you
// service lives in /marketing/<trade>/google-business-profile; review systems in /guides/<trade>-review-management.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines (3038177: name rules and suspension, seasonal hours
// and "temporarily closed" off-season, P.O. boxes and virtual offices, one profile per business, distinct departments,
// phone under direct control), local ranking (7091), service areas (9157481: 20 areas, about 2 hours of driving, remove
// the address if you don't serve customers there, hybrid = address + area), video verification (14271705: what to show,
// 30 seconds, live and unedited, avoid empty land, up to 5 business days), business information (3039617: 750
// characters, no URLs), services (9455399: no prices or phone numbers in custom service names, auto-rejection), posts
// (7342169: updates/offers/events, 6-month archive, phone numbers may be rejected), performance (9918094: calls = taps on
// the call button), booking links (6218037), chat and call history discontinued July 31, 2024 (14919062); Google's
// prohibited and restricted content policy (contributionpolicy 7400114: incentives, selective soliciting, staff asking
// for specific content, conflicts of interest). Search Engine Roundtable, Dec 15, 2025 (Maps Q&A replaced by "Ask").
// CallRail blog on tracking numbers in a Business Profile (primary/additional phone). Fixr cost guides: build a deck
// (updated Jan 11, 2023; flagged as dated in the copy), deck repair (Jan 31, 2025), fence installation (Jan 31, 2025).
// 811beforeyoudig.com (free, fences listed as a project that needs a call).
// Category names checked against PlePer's US Google category list on 2026-12-01: Deck builder, Carport and pergola
// builder, Railing contractor, Sunroom contractor, Carpenter, Fence contractor, Fence supply store, Iron works, Welder.
// No "gate" category was found, so gates are a service. Readers are told to confirm in their own category box.
// Left out (could not verify): how many calls a "typical" profile gets, click-share or ranking statistics, Local
// Services Ads eligibility for either trade, manufacturer installer program rules (Trex, TimberTech, etc.), pool-barrier
// code specifics, Angi/HomeAdvisor/HomeGuide prices (blocked).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google's local ranking help page") => A("https://support.google.com/business/answer/7091", t);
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

// Cost guides and trade sources (read 2026-12-01)
const FIXR_DECK = (t = "Fixr's deck cost guide") => A("https://www.fixr.com/costs/build-deck", t);
const FIXR_DECK_REPAIR = (t = "Fixr's deck repair guide") => A("https://www.fixr.com/costs/deck-repair", t);
const FIXR_FENCE = (t = "Fixr's fence installation cost guide") => A("https://www.fixr.com/costs/fence-installation", t);
const DIG811 = (t = "811") => A("https://811beforeyoudig.com/", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const VERIFY_LINE = `If your profile is stuck unverified, suspended or claimed by someone else, call ${PHONE} and we'll help on a free call. The offer is simple: <strong>get verified for free in under 3 days</strong>. Google makes the final decision, so we won't promise more than that.`;

export const guidesTr11 = [
  // ---------------------------------------------------------------- 1. DECK BUILDERS
  {
    slug: "google-business-profile-for-deck-builders",
    path: "/guides/google-business-profile-for-deck-builders",
    title: "Google Business Profile for Deck Builders: Setup Checklist",
    description: "Google Business Profile for deck builders: verification, the Deck builder category, services by material, framing photos, winter hours and review math.",
    h1: "Google Business Profile for deck builders: a checklist for a business that sells a few big jobs",
    lede: "A Google Business Profile for deck builders has one main job: to work as your portfolio before the homeowner ever calls. Verify it, use \"Deck builder\" as the main category, list new builds, composite, replacement, repair and covers as separate services, and fill it with project photos, including the framing nobody sees later. Keep it active through winter, because that's when next season's decks get planned.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your deck company's profile set up and kept up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> get verified (if Google asks for a video, film at your shop or home base, not a job site), use the name on your trailer, pick "Deck builder" as the primary category, list each kind of build and repair as its own service, hide your address, set towns within a sensible drive, and don't mark yourself closed in winter if you still take design calls. Post project photos every month, from footings to finished boards. Because you only build a few dozen decks a year, every missed call and every review counts more than it does for a high-volume trade.</p></div>

<p>Your Google Business Profile is the free listing that shows on the map when someone searches "deck builders near me" or "composite deck installation". For a deck builder it's often the only place a homeowner sees your work before deciding whether to call. They scroll your photos, read a few reviews and pick a short list of builders to meet. A thin profile doesn't get a bad review. It just doesn't get the call.</p>
<p>This page is the setup checklist for the profile itself. Once it's complete, our guide to ${A("/guides/how-to-rank-higher-on-google-maps-for-deck-builders", "ranking higher on Google Maps as a deck builder")} covers how to climb the map.</p>

<h2>What is one call from your Google profile worth to a deck builder?</h2>
<p>Deck builders get few calls, and each one carries a lot. ${FIXR_DECK()} puts a typical deck at $9,000 to $20,000 (about $14,000 typical), with composite running $28 to $40 a square foot installed. That page was last updated in January 2023, so prices in your area are probably higher today. ${FIXR_DECK_REPAIR()} puts most repair work at $500 to $3,000, about $1,500 on average. Both vary a lot by region, so use your own numbers in the table.</p>
<table>
<thead><tr><th>Step (spring month)</th><th>Example (swap in your numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile (Performance tab, "Calls")</td><td>25</td></tr>
<tr><td>Real project inquiries (not sales pitches, wrong numbers or out-of-area)</td><td>15</td></tr>
<tr><td>Site visits or design consults booked</td><td>10</td></tr>
<tr><td>Close rate on consults</td><td>30%, so 3 new decks</td></tr>
<tr><td>Job value</td><td>3 decks at $14,000 + 2 repairs at $1,500 = $45,000</td></tr>
<tr><td>Value of one profile call</td><td>$45,000 / 25 = $1,800 in sales</td></tr>
<tr><td>If you miss 1 call in 5 while you're on a ladder</td><td>5 calls x $1,800 = $9,000 in sales a month</td></tr>
</tbody>
</table>
<p>That's sales, not profit. Say your gross margin is 35%: those 5 missed calls are still worth about $3,150 a month. ${PERF("Google's performance page")} counts only taps on the call button, so the real call count is likely higher. Try your numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: verify, and what a deck builder should film</h2>
<p>An unverified profile doesn't show on the map. If Google offers video verification, ${VIDEO()} asks for one live clip, recorded on your phone through the profile, at least 30 seconds long, unedited and without breaks. It needs to show:</p>
<ul>
<li><strong>Where you're based:</strong> a street sign or landmark near your shop or home address.</li>
<li><strong>That the business is real:</strong> your miter saw station, a trailer loaded with lumber or composite boards, branded shirts.</li>
<li><strong>That you run it:</strong> you unlocking your lettered truck or shop, or a permit or invoice in the profile's business name.</li>
</ul>
<p>The deck-builder trap: filming a customer's half-built deck. It isn't your business address, and Google says to avoid filming empty land or places without clear markers. Film at your base, keep ID numbers and other people's faces out of frame, and allow up to 5 business days for review. More in our ${A("/guides/google-business-profile-video-verification", "video verification guide")}.</p>

<h2>Which Google categories should a deck builder use?</h2>
<p>Primary: <strong>Deck builder</strong>. Secondary categories only for work you do every season. These names come from ${PLEPER()}; Google changes its list, so type each one into your category box to confirm it shows up.</p>
<table>
<thead><tr><th>If you also...</th><th>Secondary category to consider</th></tr></thead>
<tbody>
<tr><td>Build pergolas, patio covers or carports</td><td>Carport and pergola builder</td></tr>
<tr><td>Install a lot of standalone railing (cable, aluminum, glass)</td><td>Railing contractor</td></tr>
<tr><td>Build screened porches or three-season rooms</td><td>Sunroom contractor</td></tr>
<tr><td>Build fences regularly</td><td>Fence contractor</td></tr>
<tr><td>Do general finish and framing carpentry</td><td>Carpenter</td></tr>
</tbody>
</table>
<p>Don't add a category for work you'd turn down: a deck builder listed as "Carpenter" gets calls to hang doors. Add General contractor only if you hold that license.</p>

<h2>The services list: one line for each kind of deck project</h2>
<p>Homeowners search for the project, not the trade. Add each as a custom service with one or two plain sentences:</p>
<ul>
<li><strong>New builds:</strong> composite decks (name the brands you install), pressure-treated decks, cedar decks, multi-level and second-story decks, decks around above-ground pools.</li>
<li><strong>Replacement:</strong> tear-off and rebuild, new decking and railings on a sound existing frame (say you inspect the framing first, because homeowners ask).</li>
<li><strong>Repair:</strong> rotted boards and joists, loose or failed stairs, wobbly railings, ledger board repair.</li>
<li><strong>Add-ons and care:</strong> pergolas and covers, deck lighting, staining and sealing.</li>
<li><strong>Paperwork:</strong> design, drawings and permit handling. The permit is many buyers' biggest worry, so it earns its own line.</li>
</ul>
<p>${SERVICES()} rejects custom service names with prices or phone numbers. "Free design consultations" goes in the description.</p>

<h2>Name, address, hours and the winter question</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE()} say unnecessary information in the name isn't permitted and can get the profile suspended. "Ridgeline Decks" is fine. "Ridgeline Decks - Composite Deck Builder | Certified Installer" is not. Manufacturer badges belong in photos and your description.</li>
<li><strong>Address:</strong> ${AREA()} says to remove your address if you don't serve customers there. If you have a showroom with real, staffed hours, show it and add your service area too.</li>
<li><strong>One business, one profile:</strong> if your deck and fence work share the same truck, phone and crew, it's one profile with two categories, not two listings.</li>
<li><strong>Hours in winter:</strong> Google's guidelines let seasonal businesses mark themselves temporarily closed in the off-season. Most deck builders shouldn't. If you're answering calls and drawing plans in January, you're open, and January is when spring decks get booked.</li>
</ul>

<h2>Service area and description</h2>
<p>Google allows up to 20 service areas, within about 2 hours of driving from your base. A deck builder can drive farther than a service trade, because one job keeps a crew on site for days. The real limit is your crew's commute and how well you know each town's permit office. List the towns where you'd happily build.</p>
<p>${INFO("The description")} gets 750 characters, no links. An example:</p>
<p><em>"Ridgeline Decks designs and builds custom decks for homeowners in west Denver, Lakewood, Golden and Arvada. We build in composite, cedar and pressure-treated lumber, replace worn-out decks, repair stairs and railings, and add pergolas and lighting. We draw the plans, pull the permits and schedule the inspections, and the same crew stays on your job from footings to final board. Free design consultations in person or by video. Booking spring builds from November."</em></p>

<h2>Photos: your profile is your portfolio</h2>
<p>Show the work that's hidden once the boards go down:</p>
<ul>
<li><strong>Framing shots:</strong> footings, ledger flashing, joist hangers, joist tape. They show a homeowner why your bid is higher than the handyman's.</li>
<li><strong>The finished deck in good light,</strong> taken from the yard and from the back door, the two views the owner will live with.</li>
<li><strong>Detail close-ups:</strong> picture-frame borders, hidden fasteners, stair treads, railing posts.</li>
<li><strong>Before and after:</strong> the gray, splintered deck next to the new one.</li>
<li><strong>Your crew, trailer and truck,</strong> lettered with the profile name.</li>
</ul>
<p>Upload a few after every build. Keep house numbers, plates and faces out of the shot.</p>

<h2>Posts and the "Ask" box through the year</h2>
<p>${POSTS()} offers updates, offers and events; posts older than 6 months are archived unless you set a date range, and one with a phone number may be rejected. A deck builder's calendar writes itself: "booking spring builds" from November to February, project spotlights through the season, staining reminders in late summer.</p>
<p>${QA_MAPS()} that Google is phasing out Q&amp;A on Maps in favor of an AI "Ask" button that answers from the business's own information and its reviews. So put the answers you want given (permits, build time, deposits, materials, warranty) in your description and services.</p>

<h2>Reviews: how many does a deck builder need?</h2>
<p>${RANK("Google says")} more reviews and positive ratings can help local ranking. You're compared with the other deck builders who show up for your searches, so do the math against them. Say the top deck builder near you has 64 reviews and you have 21 at 4.8:</p>
<ul>
<li><strong>To pass them:</strong> 64 - 21 + 1 = 44 reviews.</li>
<li><strong>From builds alone:</strong> say you finish 4 builds a month in season, with half the owners reviewing when you ask in person, is 2 a month: 22 months.</li>
<li><strong>Adding repair and staining customers:</strong> say 10 small jobs a month, 3 in 10 reviewing, adds 3 more. At 5 a month, it's about 9 months.</li>
<li><strong>Why one bad review hurts more here:</strong> one 1-star review drops 21 reviews at 4.8 to about 4.6. Getting back to 4.8 takes 19 five-star reviews: (101.8 + 5N) / (22 + N) = 4.8.</li>
</ul>
<p>Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. The best moments to ask: the walkthrough after final inspection, and a few weeks later when the family has used the deck. ${POLICY()} bans incentives, asking only happy customers, staff asking for specific content in a review, and reviews from employees or family. Ask every client, and let them write what they want. The scripts are in our ${A("/guides/how-to-get-more-google-reviews-for-deck-builders", "guide to getting Google reviews for deck builders")}, and replies and monitoring are in ${A("/guides/deck-builder-review-management", "deck builder review management")}.</p>

<h2>Booking buttons and tracking what the profile brings in</h2>
<ul>
<li><strong>Booking link:</strong> ${LINKS()} shows how to add one. Point it at a page that books a design consult and asks for rough measurements and a photo of the yard.</li>
<li><strong>Call history:</strong> ${CALL_HIST()}, so the Performance tab shows call taps but not who called or whether you picked up.</li>
<li><strong>A tracking number:</strong> ${CALLRAIL()} puts the tracking number as the primary phone and your real number as the additional phone. With a few dozen jobs a year, knowing which ones came from the profile is worth it. See our ${A("/guides/call-tracking-for-contractors", "call tracking guide for contractors")}.</li>
</ul>
<p>If you also build fences, the fence side has different traps (material yards, storm repairs, 811 calls), covered in ${A("/guides/google-business-profile-for-fence-companies", "Google Business Profile for fence companies")}.</p>

<h2>Your deck profile checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; match the name to your trailer; remove the address if no one visits</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>"Deck builder" as primary, 1-3 earned secondaries, 12+ services with descriptions</td><td>45 min</td></tr>
<tr><td>Wednesday</td><td>Towns you'd build in, real hours (not closed for winter), description, consult booking link</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload framing and finished photos from your last 5 builds; write a "booking spring builds" post</td><td>40 min</td></tr>
<tr><td>Friday</td><td>Text your review link to this year's clients; write down your review gap and months to close it</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/deck-builders/google-business-profile", "Google Business Profile management for deck builders")} works through this checklist every month: you own the profile, we manage it. It costs {{PRICE:gbp}}. ${VERIFY_LINE} If you have the time to do it yourself, everything above works without us.</p>
`,
    faq: [
      ["What category should a deck builder use on Google Business Profile?", "\"Deck builder\" as the primary category. Add secondary categories such as Carport and pergola builder, Railing contractor, Sunroom contractor or Fence contractor only if you do that work every season, and list composite builds, replacements, repairs and staining as services."],
      ["Should a deck builder mark the Google profile closed in winter?", "Usually not. Google lets seasonal businesses mark themselves temporarily closed in the off-season, but if you still answer calls, do site visits and draw plans in winter, you're open. Winter is when many homeowners plan spring decks."],
      ["Can I put Trex or composite in my deck company's Google name?", "No, unless it's part of your real, registered business name. Google's guidelines say unnecessary information in the name isn't permitted and can lead to suspension. Put the brands you install in your services, description and photos."],
      ["What should a deck builder film for Google video verification?", "One live, unedited clip of at least 30 seconds recorded through the profile on your phone: a street sign near your shop or home base, your tools or a loaded trailer, and proof you run the business, such as unlocking your lettered truck or a permit in the business name. Don't film a customer's job site."],
      ["How many Google reviews does a deck builder need?", "Enough to pass the top deck builder in your map pack: their count minus yours, plus one. Divide that by the reviews you get each month. Because builds are few, asking repair and staining customers too shortens the wait a lot."],
      ["Should a deck builder hide their address on Google?", "Yes, if customers don't visit you. Google says to remove the address if you don't serve customers there and set up to 20 service areas instead, within about 2 hours of driving. If you have a staffed showroom, show it and add a service area."],
    ],
  },

  // ---------------------------------------------------------------- 2. FENCE COMPANIES
  {
    slug: "google-business-profile-for-fence-companies",
    path: "/guides/google-business-profile-for-fence-companies",
    title: "Google Business Profile for Fence Companies: 2026 Checklist",
    description: "Google Business Profile for fence companies: verification, Fence contractor vs Fence supply store, services by material, yard hours, photos and review math.",
    h1: "Google Business Profile for fence companies: what to set up before the spring rush",
    lede: "A Google Business Profile for fence companies needs to answer three questions fast: do you build the kind of fence I want, do you work in my town, and do your fences look straight? Use \"Fence contractor\" as the main category, list every material and gate as a service, decide whether your yard counts as a storefront, and fill the profile with long, straight fence-line photos. Then ask every customer for a review while they're walking the new fence.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your fence company's profile set up and kept up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile, use the name on your trucks, pick "Fence contractor" as primary, add "Fence supply store" only if the public can buy materials at a staffed yard, list wood, vinyl, chain link, aluminum, gates, repair and removal as separate services, show your address only if customers come to you, and post photos that prove your lines are straight and your gates swing true. Get it done before your busy season starts, which for most fence companies is spring.</p></div>

<p>Your Google Business Profile is the free listing that appears on the map for "fence company near me", "vinyl fence installers" or "fence repair". Many fence buyers get more than one estimate, and the profile helps decide who makes that list. It serves two callers: the homeowner planning a privacy fence for the dog or pool, and the one whose fence blew down last night.</p>
<p>This page is the checklist for the profile itself. Once it's complete, our guide to ${A("/guides/how-to-rank-higher-on-google-maps-for-fence-companies", "ranking higher on Google Maps as a fence company")} covers climbing the map.</p>

<h2>What is a call from your Google profile worth to a fence company?</h2>
<p>${FIXR_FENCE()} puts a typical fence at $3,000 to $7,000, with $4,500 typical for about 200 feet of 4-foot cedar picket with a gate, and installed prices of roughly $12 to $35 a linear foot depending on material. Prices vary by region, and your mix of jobs is what matters, so swap in your numbers.</p>
<table>
<thead><tr><th>Step (spring month)</th><th>Example (swap in your numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile (Performance tab, "Calls")</td><td>40</td></tr>
<tr><td>Real inquiries (not sales calls, wrong numbers or material-only shoppers)</td><td>26</td></tr>
<tr><td>Estimates given</td><td>20</td></tr>
<tr><td>Close rate</td><td>35%, so 7 installs</td></tr>
<tr><td>Job value</td><td>7 installs at $4,500 + 6 repairs at, say, $600 = $35,100</td></tr>
<tr><td>Value of one profile call</td><td>$35,100 / 40 = about $880</td></tr>
<tr><td>If you miss 1 call in 5 while running the auger</td><td>8 calls x $880 = about $7,000 in sales a month</td></tr>
</tbody>
</table>
<p>Those are sales, not profit, and $600 stands in for your own repair ticket. ${PERF("Google's performance page")} counts a call as a tap on the call button, so people who copy the number aren't counted. Run it for a spring month and a winter month to see what the rush is worth, or use the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: verification for a fence company</h2>
<p>If Google offers video verification, ${VIDEO()} asks for one live, unedited clip of at least 30 seconds, recorded through the profile on your phone, showing a street sign or landmark near your address, proof the business is real (your auger, post driver, a trailer stacked with panels or rolls of chain link) and proof you run it (unlocking your lettered truck or yard gate, or an invoice or permit in the profile's name). Keep account and ID numbers and other people's faces out of it. Google says review can take up to 5 business days.</p>
<p>The fence-specific choice comes before you film: are you a storefront or a service-area business? That depends on your yard.</p>

<h2>Is your fence yard a storefront? Address and hours</h2>
<table>
<thead><tr><th>Your setup</th><th>What to show</th><th>Hours to list</th></tr></thead>
<tbody>
<tr><td>You work from home or a storage yard customers never visit</td><td>Remove the address; set service areas</td><td>The hours you answer the phone</td></tr>
<tr><td>A yard or showroom where customers pick samples or buy materials, staffed at set times</td><td>Address plus service areas (a hybrid business)</td><td>The hours the counter is staffed</td></tr>
<tr><td>A rented mailbox or virtual office in a town you want to rank in</td><td>Not allowed</td><td>-</td></tr>
</tbody>
</table>
<p>${AREA()} says to remove the address if you don't serve customers there and to enter both address and service area if you do. ${GUIDE()} say P.O. boxes, remote mailboxes and rented addresses where you don't operate aren't eligible. That last row is how fence companies get suspended: a second "location" in the next county with no one in it.</p>

<h2>Which Google categories should a fence company use?</h2>
<p>Primary: <strong>Fence contractor</strong>. These names come from ${PLEPER()}; confirm each one in your own category box.</p>
<ul>
<li><strong>Fence supply store:</strong> only if the public can walk in and buy materials during posted hours. If you just stock materials for your own crews, skip it.</li>
<li><strong>Iron works</strong> or <strong>Welder:</strong> only if you fabricate ornamental iron, custom gates or repairs in your own shop.</li>
<li><strong>Deck builder:</strong> if decks are a regular part of your season.</li>
<li><strong>Railing contractor:</strong> if you install porch and stair railings, not just fence.</li>
</ul>
<p>We found no "gate" category, so gates, gate repair and openers belong in your services list.</p>

<h2>The services list: by material, by job, by problem</h2>
<p>Fence buyers search by material and by problem, so give each its own custom service with a sentence or two:</p>
<ul>
<li><strong>By material:</strong> cedar privacy fence, pressure-treated wood fence, vinyl privacy fence, chain link (including black vinyl-coated), aluminum and ornamental fence, wrought iron, farm and ranch fence.</li>
<li><strong>By purpose:</strong> pool fencing, dog fencing, privacy fencing, commercial and security fencing.</li>
<li><strong>Gates:</strong> walk gates, double drive gates, gate repair for sagging or dragging gates, gate openers if you install them.</li>
<li><strong>Repair:</strong> storm damage, leaning fence and broken post replacement, replacing panels or pickets.</li>
<li><strong>The rest of the job:</strong> old fence removal and haul-away, fence staining and sealing.</li>
</ul>
<p>${SERVICES()} rejects custom service names with prices or phone numbers. Keep "free estimates" for the description.</p>

<h2>Name rules and the traps fence companies hit</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE("Google's guidelines")} say unnecessary information in the name isn't permitted and can lead to suspension. "Straight Line Fence Co." is fine. "Straight Line Fence Co. - Vinyl, Wood &amp; Chain Link Fence Installers" is not.</li>
<li><strong>One profile:</strong> Google says one profile per business. Separate pages are for departments that really operate as distinct entities, so a supply counter run by the same people on the same phone usually doesn't qualify. When in doubt, use one profile with two categories.</li>
<li><strong>Phone:</strong> Google wants a number under your direct control that connects to your business, not a lead-service line that forwards to whoever bids.</li>
<li><strong>Hours:</strong> if you do storm repairs, say so in the description. List "Open 24 hours" only if someone truly answers at 3 a.m.</li>
</ul>

<h2>Service area and description</h2>
<p>Google allows up to 20 service areas within about 2 hours of driving from your base. For a fence crew the better test is the drive against the job: a long trip for a 200-foot install works, the same trip for a gate repair doesn't. List the towns where you'd take both.</p>
<p>The description gets 750 characters and no links (${INFO("Google's rules")}). An example:</p>
<p><em>"Straight Line Fence Co. installs and repairs residential and commercial fences in Fort Wayne, New Haven, Huntertown and Leo-Cedarville. We build cedar and vinyl privacy fences, chain link, aluminum and pool fencing, plus gates of every size. We call 811 to mark utilities before we dig, help with HOA approval, and haul away your old fence. Storm-damage repairs scheduled quickly. Free on-site estimates, and most installs finish in one to two days."</em></p>
<p>Why mention ${DIG811()}? It's the free call-before-you-dig service, and it lists installing fences as a project that needs it. Homeowners worried about utility lines, property lines or the HOA relax when they see you handle those steps.</p>

<h2>Photos that sell fence jobs</h2>
<ul>
<li><strong>The long-line shot:</strong> stand at a corner post and shoot down the run. A straight top line is the clearest proof of good work.</li>
<li><strong>Slopes:</strong> stepped and racked fences on a grade, which show you can handle a tricky yard.</li>
<li><strong>Gates and hardware:</strong> hinges, latches, a double drive gate hanging level.</li>
<li><strong>Before and after:</strong> the leaning, storm-damaged fence next to the new one.</li>
<li><strong>Materials side by side</strong> for buyers still choosing between cedar and vinyl.</li>
<li><strong>Your trucks and crew,</strong> lettered with the profile name.</li>
</ul>
<p>Upload a few after every install during the season. Keep house numbers, plates, faces and the neighbor's yard out of the shot.</p>

<h2>Posts and the "Ask" box</h2>
<p>${POSTS()} offers updates, offers and events; posts are archived after 6 months unless you set dates, and a phone number in a post might get it rejected. Fence-season ideas: "booking spring installs" in late winter, pool-fence posts before swim season, a storm-repair post after a windstorm, and fall installs with shorter waits. ${QA_MAPS()} that Google is phasing out Q&amp;A on Maps in favor of an AI "Ask" button that answers from your profile and reviews, so make sure your description and services answer the usual questions: property lines, 811, HOA approval, permits, how long an install takes and your warranty.</p>

<h2>Reviews: how many does a fence company need?</h2>
<p>${RANK("Google says")} more reviews and positive ratings can help local ranking. Do the gap math for your own map pack. Say the top fence company near you has 143 reviews and you have 57 at 4.4:</p>
<ul>
<li><strong>To pass them:</strong> 143 - 57 + 1 = 87 reviews.</li>
<li><strong>To lift your rating to 4.7:</strong> (4.4 x 57 + 5N) / (57 + N) = 4.7, so N = 57 new five-star reviews.</li>
<li><strong>How long:</strong> say you finish 20 jobs a month (installs and repairs) and 35% of customers review when asked. That's 7 a month, so 87 / 7 is about 12 to 13 months. In most areas the bulk of those jobs come in spring and summer, so start asking now.</li>
</ul>
<p>Use the ${A("/tools/google-review-calculator", "Google review calculator")} for your numbers. Ask when the customer walks the finished line and the gate latches cleanly, and ask storm-repair customers the day the fence is back up. ${POLICY()} bans discounts or anything else for reviews, asking only the happy customers, and staff asking for specific content. You can remind someone what you built; you can't tell them what to write. Scripts are in our ${A("/guides/how-to-get-more-google-reviews-for-fence-companies", "guide to getting Google reviews for fence companies")}, and replies and monitoring in ${A("/guides/fence-company-review-management", "fence company review management")}.</p>

<h2>Booking and tracking what the profile brings in</h2>
<ul>
<li><strong>Booking link:</strong> ${LINKS()} explains how to add one. Point it at an estimate request that asks for rough footage, material and whether there's a gate.</li>
<li><strong>Performance tab:</strong> calls, website clicks, direction requests (useful if you have a yard) and search terms.</li>
<li><strong>Call history:</strong> ${CALL_HIST()}. For caller-level data, ${CALLRAIL()} uses the tracking number as primary phone and your real number as additional phone.</li>
</ul>
<p>If you also build decks, the deck side plays out differently (fewer, bigger jobs and winter planning), covered in ${A("/guides/google-business-profile-for-deck-builders", "Google Business Profile for deck builders")}.</p>

<h2>Your fence profile checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; decide storefront vs service area; fix the name to match your trucks</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>"Fence contractor" as primary, earned secondaries, 15+ services by material, purpose and repair</td><td>45 min</td></tr>
<tr><td>Wednesday</td><td>Service towns, real hours (yard hours if you have a counter), description, estimate link</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload 10 long-line, gate and before-and-after photos; write a "booking spring installs" post</td><td>30 min</td></tr>
<tr><td>Friday</td><td>Text your review link to this season's customers; write down your review gap</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/fence-companies/google-business-profile", "Google Business Profile management for fence companies")} keeps this checklist done month after month: you own the profile, we manage it. It costs {{PRICE:gbp}}. ${VERIFY_LINE} If you'd rather run it yourself through the season, this page is all you need.</p>
`,
    faq: [
      ["What category should a fence company use on Google Business Profile?", "\"Fence contractor\" as the primary category. Add Fence supply store only if the public can buy materials at a staffed yard, Iron works or Welder only if you fabricate in your own shop, and Deck builder or Railing contractor only if you do that work regularly. Gates go in your services list."],
      ["Should a fence company show its address on Google?", "Only if customers come to you, such as a yard or showroom with staffed hours. Then show the address and add service areas. If you work from home or a storage yard nobody visits, remove the address and set up to 20 service areas within about 2 hours of driving."],
      ["Can a fence company have a separate Google profile for its supply yard?", "Usually not. Google says one profile per business, with separate pages only for departments that really operate as distinct entities. A counter run by the same people on the same phone is normally one profile with two categories."],
      ["Can I list vinyl fence or chain link in my Google business name?", "No, unless it's truly part of your registered name. Google's guidelines say unnecessary information in the name isn't permitted and can lead to suspension. List materials as services instead."],
      ["How many Google reviews does a fence company need?", "Enough to pass the top fence company in your map pack: their count minus yours, plus one. Divide by the reviews you get each month (jobs times the share who review when asked). In most areas fence work, and so most reviews, peaks in spring and summer, so start before the rush."],
      ["What photos should a fence company put on Google?", "Long shots down a straight fence line from a corner post, fences on slopes, gates and hardware close up, before-and-after shots of storm-damaged fences, materials side by side, and your lettered trucks and crew. Keep house numbers and faces out."],
    ],
  },
];
