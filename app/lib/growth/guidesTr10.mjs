// "Google Business Profile for <trade>" guides, family 3, batch Tr10 (added 2026-12-01 from Google Search Console).
// Queries and intent:
// 1. google-business-profile-for-remodelers: "google business profile for remodelers", "google business profile for
//    contractors", "google my business for remodeling contractors". Intent: a kitchen, bath or whole-home remodeler
//    wants a field-by-field setup checklist for the profile (verification, showroom vs service area, categories,
//    services, photos, reviews, booking, tracking) and what one profile call is worth on a five-figure project.
// 2. google-business-profile-for-concrete-contractors: "google business profile for concrete contractors",
//    "google my business for concrete company". Intent: a flatwork/decorative concrete contractor who mostly works for
//    builders wants a profile that brings homeowner driveway and patio jobs, with the seasonal and pour-day realities.
// These are profile checklists. Ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>; the done-for-you
// service lives in /marketing/<trade>/google-business-profile. Both are linked, not repeated.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines (3038177: name rule and suspension, hybrid
// businesses staffed during stated hours, hide address for service-area businesses, one profile per business, virtual
// office / co-working rules, fewest categories), local ranking (7091), service areas (9157481: up to 20, about 2 hours of
// driving), video verification (14271705), business information (3039617: 750-character description, no URLs, no
// promotions or prices), services (9455399: no prices or phone numbers in custom service names, auto-rejected),
// posts (7342169), performance (9918094: a call = a tap on the call button), local business links (6218037: booking /
// appointment links), call history discontinued July 31, 2024 (14919062); Google's prohibited and restricted content
// policy (contributionpolicy 7400114: conflict of interest incl. contractual relationships, no incentives, no selective
// soliciting, don't request specific content); Search Engine Roundtable, Dec 15, 2025, on Maps Q&A replaced by "Ask";
// CallRail's blog on tracking numbers in a Business Profile (tracking number as primary, main line as additional).
// Category names checked on PlePer's US Google category list on 2026-12-01: Remodeler, Kitchen remodeler, Bathroom
// remodeler, General contractor, Interior designer, Waterproofing service, Concrete contractor, Masonry contractor,
// Paving contractor, Asphalt contractor. No basement, stamped concrete or driveway category exists there, so those are
// services. Job values: Fixr kitchen and bathroom remodeling pages (updated Jan 27, 2026), LawnStarter concrete driveway
// cost guide (updated Dec 27, 2025), Fixr stamped concrete patio page (updated Jan 31, 2025). EPA RRP program page
// (pre-1978 homes, firm certification incl. sole proprietors). ACI concrete flatwork certification program page.
// Left out (could not verify or could not read): HomeGuide, Angi and HomeAdvisor concrete pages (blocked automated
// reads), any "typical calls per profile" figure, any click-share or ranking statistic, Local Services Ads eligibility,
// state-by-state contractor license rules, ready-mix delivery time limits, cure times.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google's own pages (read 2026-12-01)
const GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google's local ranking help page") => A("https://support.google.com/business/answer/7091", t);
const AREA = (t = "Google's service-area help") => A("https://support.google.com/business/answer/9157481", t);
const VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const INFO = (t = "Google's business information rules") => A("https://support.google.com/business/answer/3039617", t);
const SERVICES = (t = "Google's services help") => A("https://support.google.com/business/answer/9455399", t);
const POSTS = (t = "Google's posts help") => A("https://support.google.com/business/answer/7342169", t);
const PERF = (t = "Google's performance help page") => A("https://support.google.com/business/answer/9918094", t);
const LINKS = (t = "Google's local business links help") => A("https://support.google.com/business/answer/6218037", t);
const CALL_HIST = (t = "Google stopped showing call history in the profile on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const CALLRAIL = (t = "CallRail's guide to call tracking on a Business Profile") => A("https://www.callrail.com/blog/call-tracking-google-my-business", t);
const PLEPER = (t = "PlePer's list of Google categories") => A("https://pleper.com/index.php?do=tools&sdo=gmb_categories&go=1&lang=en&country=us", t);

// Cost guides and trade bodies (read 2026-12-01)
const FIXR_KITCHEN = (t = "Fixr's kitchen remodeling cost page") => A("https://www.fixr.com/costs/kitchen-remodeling", t);
const FIXR_BATH = (t = "Fixr's bathroom remodeling cost page") => A("https://www.fixr.com/costs/bathroom-remodeling", t);
const EPA_RRP = (t = "EPA's lead-safe (RRP) rule") => A("https://www.epa.gov/lead/renovation-repair-and-painting-program", t);
const LS_DRIVE = (t = "LawnStarter's concrete driveway cost guide") => A("https://www.lawnstarter.com/blog/cost/concrete-driveway-price", t);
const FIXR_STAMP = (t = "Fixr's stamped concrete patio page") => A("https://www.fixr.com/costs/lay-stamped-concrete-patio", t);
const ACI = (t = "ACI's concrete flatwork certification") => A("https://www.concrete.org/certification/certificationprograms/m/details/pgm/concrete%20flatwork%20finishing%26cert%3Dconcrete%20flatwork%20associate%20and%20advanced%20finisher", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const VERIFY_LINE = `If your profile is stuck unverified, suspended or claimed by someone else, call ${PHONE} and we'll help on a free call: <strong>get verified for free in under 3 days</strong>. Google makes the final decision, so that's all we promise.`;

export const guidesTr10 = [
  // ---------------------------------------------------------------- 1. REMODELERS
  {
    slug: "google-business-profile-for-remodelers",
    path: "/guides/google-business-profile-for-remodelers",
    title: "Google Business Profile for Remodelers: 2026 Setup Checklist",
    description: "Google Business Profile for remodelers: showroom or service area, Remodeler vs Kitchen remodeler, project services, photo sets, reviews and booking links.",
    h1: "Google Business Profile for remodelers: set it up like the portfolio it is",
    lede: "A Google Business Profile for remodelers does two jobs at once: it gets you on the map when someone searches \"kitchen remodel near me\", and it's the first portfolio and reference check a homeowner sees. Get the category, address and services right, then fill it with whole-project photos and detailed reviews. Here's the checklist, and the math on what one profile call is worth.",
    eyebrow: "Google Business Profile", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your remodeling profile set up and kept current for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile under the name on your truck and contracts. Pick "Remodeler" as the primary category, or "Kitchen remodeler" or "Bathroom remodeler" if one room brings in most of your money. Show your showroom address only if it's staffed during the hours you post; otherwise hide it and list your towns. Add every project type as a service, upload photos project by project from demo to finish, ask every finished client for a review, and add a link to book a consultation.</p></div>

<p>Your Google Business Profile is the free listing on Google Maps and in the map box on search. Nobody calls a remodeler from it in a panic. A couple planning a kitchen opens three or four profiles, scrolls every photo, reads the reviews twice and calls one or two companies, often weeks later. It's a sales brochure you don't get to stand next to.</p>
<p>This page covers the profile itself, field by field. Once it's complete, climbing the map is the subject of ${A("/guides/how-to-rank-higher-on-google-maps-for-remodelers", "how to rank higher on Google Maps as a remodeler")}. If you'd rather hand the whole thing off, that's ${A("/marketing/remodeling/google-business-profile", "Google Business Profile management for remodelers")}.</p>

<h2>What is one call from your Google profile worth to a remodeler?</h2>
<p>${FIXR_KITCHEN()} puts a typical kitchen remodel at about $27,000, with most between $15,000 and $45,000. ${FIXR_BATH()} gives $6,000 to $18,000 for a bathroom, with a national average of $12,000. Both vary a lot by region and finish, so put your own numbers in the right-hand column.</p>
<table>
<thead><tr><th>Step</th><th>Example (use yours)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile per month (Performance tab)</td><td>15</td></tr>
<tr><td>Real project inquiries (not vendors, spam or job seekers)</td><td>2 in 3, so 10</td></tr>
<tr><td>In-home consultations booked</td><td>60%, so 6</td></tr>
<tr><td>Projects signed from consultations</td><td>1 in 4, so 1.5 a month</td></tr>
<tr><td>Average project (mix of kitchens and baths)</td><td>Say $20,000, so $30,000 a month</td></tr>
<tr><td>Revenue behind each profile call</td><td>$30,000 / 15 = $2,000</td></tr>
<tr><td>Gross profit behind each call, at a 30% margin</td><td>About $600</td></tr>
</tbody>
</table>
<p>Miss 3 of those 15 calls while a saw is running, and if those callers move on to the next profile, that's about $6,000 of revenue a month going to someone else. ${PERF("Google's performance page")} counts only taps on the call button, so the real count is higher. Redo the math with your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}, and compare it with what you pay for shared leads in our ${A("/guides/remodeling-leads-cost", "remodeling leads cost guide")}.</p>

<h2>Step 1: get verified (what a remodeler should film)</h2>
<p>An unverified profile doesn't show on the map. If Google offers video verification, ${VIDEO()} asks a service-area business to show, in one clip:</p>
<ul>
<li><strong>Where you're based:</strong> a street sign or landmark near your business address.</li>
<li><strong>That the business exists:</strong> your tools and equipment. For a remodeler that's the trailer, tile saw, job boxes, or branded shirts.</li>
<li><strong>That you manage it:</strong> you unlocking your lettered truck, or a permit, invoice or utility bill whose name matches the profile.</li>
</ul>
<p>It must be one live, unedited take of at least 30 seconds, recorded on your phone through the profile, with no tax numbers, IDs or other people's faces. Review can take up to 5 business days. The remodeler snag: the license says "[Owner] Building Group LLC" and the truck says "[Your Name] Kitchen &amp; Bath". Use the name clients see, and film a document that carries it.</p>

<h2>Showroom address or service area?</h2>
<p>${GUIDE()} say a business can show its address and a service area only if the location is staffed and able to receive customers during its stated hours. Service-area businesses should hide the address.</p>
<table>
<thead><tr><th>Your setup</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Showroom or design center with someone there during posted hours</td><td>Show the address, post those hours, add service areas</td></tr>
<tr><td>Showroom open "by appointment" only, often empty</td><td>Hide the address; mention appointments in the description</td></tr>
<tr><td>You run it from home and meet clients at their house</td><td>Hide the address; list the towns you take projects in</td></tr>
<tr><td>A virtual office or a desk at a co-working space</td><td>A mailing address where you don't work isn't eligible. A co-working desk qualifies only with clear signage, your own staff there and customers received during business hours</td></tr>
</tbody>
</table>
<p>${AREA()} allows up to 20 service areas within about 2 hours of driving from your base. For a remodeler the honest limit is where you'll run a crew every day for six weeks, not where you'd drive once for a consultation.</p>

<h2>Which Google Business Profile category should a remodeler use?</h2>
<p>Google asks for the fewest categories that describe your core business. These names are on ${PLEPER()}; confirm each appears when you type it in your own category box.</p>
<table>
<thead><tr><th>Most of your revenue comes from</th><th>Primary</th><th>Secondary, only if true</th></tr></thead>
<tbody>
<tr><td>A mix of kitchens, baths, basements and whole-home work</td><td>Remodeler</td><td>Kitchen remodeler, Bathroom remodeler</td></tr>
<tr><td>Kitchens</td><td>Kitchen remodeler</td><td>Remodeler, Bathroom remodeler</td></tr>
<tr><td>Bathrooms and tub-to-shower conversions</td><td>Bathroom remodeler</td><td>Remodeler</td></tr>
<tr><td>Additions and new construction, plus some remodels</td><td>General contractor</td><td>Remodeler</td></tr>
<tr><td>Design-build with a designer on staff selling design on its own</td><td>Remodeler</td><td>Interior designer</td></tr>
</tbody>
</table>
<p>There's no basement-finishing category on that list, so basements go in your services.</p>

<h2>A services list written the way homeowners search</h2>
<p>Homeowners search by room and by problem. Add each project type as its own service with a sentence about how you do it:</p>
<ul>
<li><strong>Kitchens:</strong> full kitchen remodel, cabinet refacing, countertops and backsplash, opening a wall.</li>
<li><strong>Bathrooms:</strong> bathroom remodel, tub-to-shower conversion, walk-in shower, primary bath expansion.</li>
<li><strong>Whole-home and space:</strong> basement finishing, home additions, whole-house renovation, aging-in-place changes like curbless showers and wider doorways.</li>
<li><strong>Process:</strong> design consultation, 3D design, permits and inspections handled for the client.</li>
</ul>
<p>${SERVICES()} says custom service names with prices or phone numbers are rejected automatically, though you can add a price in a service's details. A price range screens out tire-kickers but can scare off people who'd spend more after meeting you, so test it on one service first.</p>

<h2>Name, hours and one profile per company</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE("Google's guidelines")} don't allow unnecessary information in the name, and it can get the profile suspended. If "Kitchen &amp; Bath" is part of your real, signed name, keep it. Adding "Remodeling Contractor Design Build" to the end isn't.</li>
<li><strong>Divisions:</strong> one profile per business. A separate "bath brand" profile with the same phone, crew and address is a duplicate.</li>
<li><strong>Hours:</strong> post the hours someone answers. If you take consultation calls on weekday evenings or Saturday mornings, list them.</li>
</ul>
<p>Those three, plus a showroom address nobody staffs and a marketer creating profiles in towns where you have no office, are the usual remodeler suspensions. If it's already happened, start with ${A("/guides/google-business-profile-suspended", "our guide to a suspended Google Business Profile")}.</p>

<h2>The description: answer what a remodel shopper worries about</h2>
<p>You get 750 characters, no links, and ${INFO()} ask you to describe the business, not run a promotion. Remodel shoppers worry about budget, schedule, permits and living through the mess, so answer those. If you work on homes built before 1978, ${EPA_RRP()} requires firms that disturb paint to be lead-safe certified, so say so if you are. An example:</p>
<p><em>"[Your Name] Kitchen &amp; Bath has remodeled kitchens and bathrooms in Westfield, Carmel and Zionsville since 2011. We're a licensed, insured design-build remodeler and an EPA lead-safe certified firm. We handle design, permits and inspections, give a fixed written price before work starts, and send weekly updates. Our crews protect floors, seal off dust and clean up daily so you can keep living at home."</em></p>

<h2>Photos and posts that sell a remodel</h2>
<p>Finished-room photos alone look like a catalog, and a careful buyer wonders if they're yours. Upload each project as a set:</p>
<ul>
<li><strong>Before,</strong> from the corner you'll use for the after shot.</li>
<li><strong>Rough-in:</strong> plumbing, wiring and framing before drywall, the work a cheap bid skips.</li>
<li><strong>Install:</strong> cabinets going in, the waterproofing behind the shower tile.</li>
<li><strong>After</strong> from the same corner, plus details like the shower niche.</li>
<li><strong>Dust protection</strong> in a lived-in house: it answers "will my home be a disaster?"</li>
</ul>
<p>Get the homeowner's OK, keep house numbers out, and label any design rendering as one. ${POSTS()} lists updates, offers and events; posts are archived after six months unless you set dates, and a phone number in the text can get one rejected. Post one finished project at a time with the town, and in fall, what's realistic to finish before the holidays.</p>
<p>The public Q&amp;A list is mostly gone: ${QA_MAPS()} that Google replaced it with an AI "Ask" button that answers from the business's own answers and its reviews. Put the answers you want given (permits, timelines, deposits, living at home) in your description and services.</p>

<h2>How many reviews does a remodeling company need?</h2>
<p>${RANK("Google says")} reviews and ratings count toward prominence, one of the three things local results are based on. You finish few projects, so do the math before you plan. Say the top kitchen remodeler near your best clients has 81 reviews and you have 23 at 4.6:</p>
<ul>
<li><strong>Reviews to pass them:</strong> 81 - 23 + 1 = 59.</li>
<li><strong>Five-star reviews to reach 4.8:</strong> (4.6 x 23 + 5N) / (23 + N) = 4.8, so N = 23.</li>
<li><strong>From new projects alone:</strong> 3 projects a month x 70% who review when asked = about 2 a month, so roughly 28 months.</li>
<li><strong>With past clients:</strong> 6 years x 36 projects a year x 1 in 3 who answer a personal request = about 72 reviews. That can close the gap in one campaign.</li>
</ul>
<p>Check yours in the ${A("/tools/google-review-calculator", "Google review calculator")}. Two rules trip up remodelers. ${POLICY()} treats a contractual relationship as a conflict of interest, so your subs, cabinet supplier and partner designer shouldn't review you. It also says not to ask customers for specific content, so ask for an honest review and let them say what mattered. When and how to ask is in ${A("/guides/how-to-get-more-google-reviews-for-remodelers", "how to get Google reviews as a remodeler")}; replies to budget and schedule complaints are in ${A("/guides/remodeling-review-management", "remodeling review management")}.</p>

<h2>Booking link, call button and tracking</h2>
<ul>
<li><strong>Booking:</strong> ${LINKS()} lets you add an appointment link under Edit profile. A "book a design consultation" page is the right fit for a remodeler.</li>
<li><strong>Call history:</strong> ${CALL_HIST()}, so the profile can't tell you who called or whether you picked up.</li>
<li><strong>Tracking number:</strong> ${CALLRAIL()} puts the tracking number in the primary phone field and your main line as an additional phone, so your other listings stay consistent.</li>
<li><strong>Write down the source:</strong> a remodel can sign two months after the first call. Note "Google profile" on the lead the day it comes in, or you'll never know what the profile earned.</li>
</ul>

<h2>Your checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; match the name to your truck and contracts; decide showroom vs hidden address</td></tr>
<tr><td>Tuesday</td><td>Set the primary category by revenue; add 10+ project-type services</td></tr>
<tr><td>Wednesday</td><td>Description, honest hours, service towns, consultation booking link</td></tr>
<tr><td>Thursday</td><td>Upload two full projects as before, rough-in and after sets</td></tr>
<tr><td>Friday</td><td>Send personal review requests to ten past clients; write down your review gap</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our Google Business Profile management for remodelers keeps this checklist done every month: categories, services, project photos, posts and review replies. You own the profile, we manage it, and it costs {{PRICE:gbp}}. ${VERIFY_LINE} One example: Cooling Comfort's profile ${A("/results/cooling-comfort", "was verified 3 days after one free call")}, after months stuck. Everything above also works if you do it yourself.</p>
`,
    faq: [
      ["What category should a remodeler use on Google Business Profile?", "Pick the one that matches most of your revenue: Remodeler for a mix of rooms, Kitchen remodeler or Bathroom remodeler if one room is most of your work, General contractor if additions and new builds lead. Add secondary categories only for work you really sell, and list basements and other project types as services."],
      ["Should a remodeler show the showroom address on Google?", "Only if the showroom is staffed and can receive customers during the hours you post. If it's by appointment only or you work from home, hide the address and list the towns you work in, up to 20 areas within about 2 hours of driving."],
      ["Can I have separate Google profiles for my kitchen and bath brands?", "Not if they share a phone, crew and address. Google allows one profile per business. A second listing for the same company is treated as a duplicate and can lead to trouble for both."],
      ["How many Google reviews does a remodeling contractor need?", "Enough to pass the top remodeler near your best clients: their count minus yours, plus one. At a few projects a month, new jobs alone take years to close a big gap, so ask past clients from the last several years once, personally."],
      ["Can my subcontractors or designer leave a Google review for my company?", "They shouldn't. Google's policy treats current or former employment and contractual relationships as a conflict of interest, and those reviews can be removed. Ask your clients."],
      ["How do I know if my Google profile brings in remodeling jobs?", "The Performance tab shows call button taps, website clicks and searches, but not who called. Put a call tracking number on the profile as the primary phone, keep your main line as an additional phone, and mark the lead source on every inquiry, since contracts sign weeks later."],
    ],
  },

  // ---------------------------------------------------------------- 2. CONCRETE CONTRACTORS
  {
    slug: "google-business-profile-for-concrete-contractors",
    path: "/guides/google-business-profile-for-concrete-contractors",
    title: "Google Business Profile for Concrete Contractors: Checklist",
    description: "Google Business Profile for concrete contractors: the right category, yard address rules, driveway and patio services, prep photos, reviews, pour-day calls.",
    h1: "Google Business Profile for concrete contractors: a pre-season checklist",
    lede: "A Google Business Profile for concrete contractors is how homeowners find you for driveways, patios and steps, work that builders never send your way. Set Concrete contractor as the primary category, hide the yard address unless customers come there, list each pour type as a service, and show the prep in your photos. Here's the full checklist and the math on a profile call.",
    eyebrow: "Google Business Profile", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your concrete company's profile ready before the season?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify under the name on your trucks, choose Concrete contractor as the primary category, add Masonry contractor or a paving category only if you do that work, hide the yard address unless it's staffed and customers visit, and list driveways, patios, stamped work, steps, slabs and repair as separate services. Post photos of base prep, forms and rebar, not just finished grey slabs. Ask homeowners for a review once they've used the new concrete, and put a tracking number on the profile so you can see what it brings in.</p></div>

<p>The Google Business Profile is the free listing that shows in the map when someone searches "concrete contractors near me" or "concrete driveway replacement". If most of your work comes from builders, your profile may have sat untouched since the day you claimed it, because builders already know your number. Homeowners don't. One comparing three concrete profiles has little to go on besides recent photos and reviews, so a profile that has both stands out.</p>
<p>Two more things shape this checklist: in cold climates the season is short, so the profile has to be ready before spring, and the phone rings mid-pour when nobody can touch it. This page is the profile setup. For moving up the map once it's done, see ${A("/guides/how-to-rank-higher-on-google-maps-for-concrete-contractors", "how concrete contractors rank higher on Google Maps")}; to have it run for you, see ${A("/marketing/concrete-contractors/google-business-profile", "Google Business Profile management for concrete contractors")}.</p>

<h2>What is a call from your Google profile worth to a concrete company?</h2>
<p>${LS_DRIVE()} (updated December 2025) puts most concrete driveways at $1,885 to $6,475, or $6 to $16 per square foot. ${FIXR_STAMP()} puts a stamped patio at $2,400 to $5,600. Size, region and finish move these a lot, so use your own averages:</p>
<table>
<thead><tr><th>Step (an in-season month)</th><th>Example (use yours)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile (Performance tab)</td><td>40</td></tr>
<tr><td>Real homeowner jobs (not suppliers, sales calls or "can you do it tomorrow for $500")</td><td>3 in 4, so 30</td></tr>
<tr><td>Estimates you go out on</td><td>70%, so 21</td></tr>
<tr><td>Jobs you win</td><td>40%, so about 8</td></tr>
<tr><td>Job mix</td><td>5 driveways at $4,000 + 3 stamped patios at $3,500 = $30,500</td></tr>
<tr><td>Revenue behind each profile call</td><td>$30,500 / 40 = about $760</td></tr>
<tr><td>Missing 1 call in 4 on pour days</td><td>10 calls x $760 = about $7,600 a month</td></tr>
</tbody>
</table>
<p>In a freeze-climate winter those 40 calls might be 10, which is why the work in this checklist is worth doing in February, not May. ${PERF("Google's performance page")} counts only taps on the call button, so the real number of calls is likely higher. Run your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: verification for a concrete outfit</h2>
<p>If Google offers video verification, ${VIDEO()} wants one live, unedited, continuous clip of at least 30 seconds, recorded on your phone through the profile, showing three things. For a concrete company that looks like:</p>
<ul>
<li><strong>Location:</strong> the street sign at your yard or near your home base.</li>
<li><strong>The business is real:</strong> power trowels, screeds, bull floats, a trailer of form boards, the skid steer.</li>
<li><strong>You run it:</strong> opening the lettered dump truck or form trailer, or holding up a city flatwork permit or supplier invoice in the profile's name.</li>
</ul>
<p>Keep tax numbers, IDs and faces out; review takes up to 5 business days. Watch for old paperwork: the LLC says "[Owner] Construction LLC" but the trucks say "[Your Name] Concrete". Film whatever carries the profile's name.</p>

<h2>Yard address or service area?</h2>
<p>${GUIDE()} say service-area businesses should hide the address, and only show it if the location is staffed and able to receive customers during posted hours. A few concrete companies have a yard where customers stop by to sign or pay; most don't. Don't list your ready-mix supplier's plant, a P.O. box or a virtual office. Google says a virtual office isn't eligible unless it's staffed.</p>
<p>${AREA()} lets you set up to 20 service areas within about 2 hours of driving. For concrete, a better limit is where your crew can be set up before the truck arrives and where your ready-mix supplier delivers. Listing a town tells homeowners where you'll come; it doesn't make you rank there. More on that in our ${A("/guides/google-business-profile-service-area", "service area guide")}.</p>

<h2>Which Google category should a concrete contractor use?</h2>
<p>Primary carries the most weight. These names are on ${PLEPER()}; confirm each appears in your own category box.</p>
<table>
<thead><tr><th>Your work</th><th>Primary</th><th>Add as secondary only if true</th></tr></thead>
<tbody>
<tr><td>Residential flatwork: driveways, patios, walks, slabs</td><td>Concrete contractor</td><td>None needed</td></tr>
<tr><td>Also block walls, brick or stone</td><td>Concrete contractor</td><td>Masonry contractor</td></tr>
<tr><td>Also asphalt driveways and lots</td><td>Concrete contractor</td><td>Paving contractor or Asphalt contractor</td></tr>
<tr><td>Also foundation waterproofing</td><td>Concrete contractor</td><td>Waterproofing service</td></tr>
</tbody>
</table>
<p>Add a paving category only if you actually lay asphalt or pavers; categories describe work you sell, not searches you'd like to catch. There's no stamped concrete or driveway category on that list: those are services.</p>

<h2>Services: list every pour the way people search for it</h2>
<p>Homeowners search by project, by finish, and by problem. Add each as its own service with a line on how you do it:</p>
<ul>
<li><strong>Projects:</strong> concrete driveway replacement, new driveway, driveway extension, patio, sidewalk and walkway, front steps, garage floor, shop or pole barn slab, RV pad, basketball court.</li>
<li><strong>Finishes:</strong> stamped concrete, colored concrete, exposed aggregate, broom finish, sealing.</li>
<li><strong>Problems:</strong> cracked driveway replacement, sunken steps, trip hazards on the sidewalk, and leveling only if you actually do it.</li>
<li><strong>Prep you want credit for:</strong> old concrete tear-out and haul-off, grading and base compaction, rebar or mesh.</li>
</ul>
<p>${SERVICES()} rejects custom service names with prices or phone numbers; a price can go in a service's details. A per-square-foot range filters out tiny jobs, but homeowners compare it with the lowest number they've seen.</p>

<h2>Name, hours and duplicate listings</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE("Google's guidelines")} don't allow unnecessary information in the name, and it can lead to suspension. "[Your Name] Concrete" is fine; "[Your Name] Concrete Driveways Patios Stamped Concrete" isn't.</li>
<li><strong>One profile:</strong> an old listing under your own name, or a second one a lead company made, is a duplicate. Find it and deal with it before you build up the main one.</li>
<li><strong>Hours:</strong> post hours when someone answers the phone, not when the crew starts, and never "Open 24 hours" for a daytime trade. If you shut down for winter, keep answering: people plan spring pours in January.</li>
</ul>

<h2>The description: the questions a homeowner can't see the answers to</h2>
<p>${INFO()}: 750 characters, no links, no promotions. A homeowner can't judge a base or a mix, so tell them what's under the surface. If your finishers hold ${ACI()}, it's worth a line. An example:</p>
<p><em>"[Your Name] Concrete pours driveways, patios, steps and slabs for homeowners in Lakewood, Arvada and Golden. We've finished concrete since 2009, and two of our finishers are ACI certified. Every job starts with tearing out the old concrete, compacting the base and setting rebar. We cut control joints to guide cracking, seal stamped work, and leave your street and lawn clean. Licensed and insured, with written estimates within a week."</em></p>

<h2>Photos that prove the prep</h2>
<p>One finished grey slab looks like every other. Show what the homeowner can't see afterward:</p>
<ul>
<li>The old driveway torn out and the base graded and compacted.</li>
<li>Forms set, rebar or mesh on chairs, control joint layout.</li>
<li>Your crew on pour day: screeding, floating, edging.</li>
<li>Close-ups of the stamp pattern and color, in good light.</li>
<li>The finished job from the street, with the town in the caption.</li>
<li><strong>The same driveway a year later.</strong> It answers the biggest fear: will it crack after the first winter?</li>
</ul>
<p>${POSTS()} lists updates, offers and events, archives posts after six months unless you set dates, and may reject posts with a phone number in the text. Time posts to your season: "booking spring pours" in late winter, stamped patios through summer, "last pours before the freeze" in fall.</p>
<p>Public Q&amp;A is mostly gone too. ${QA_MAPS()} that Google swapped it for an AI "Ask" button that draws on the business's answers and its reviews. So cover thickness, rebar or mesh, when they can drive on it, sealing and cracks in your description and services.</p>

<h2>How many Google reviews does a concrete contractor need?</h2>
<p>${RANK("Google says")} reviews and ratings feed prominence. Builder-heavy companies often have a thin, old review list. Say the top concrete company in your map pack has 47 reviews and you have 14 at 4.3:</p>
<table>
<thead><tr><th>Question</th><th>Math</th></tr></thead>
<tbody>
<tr><td>Reviews to pass them</td><td>47 - 14 + 1 = 34</td></tr>
<tr><td>Five-star reviews to reach 4.7</td><td>(4.3 x 14 + 5N) / (14 + N) = 4.7, so N = 19</td></tr>
<tr><td>Reviews per month</td><td>8 homeowner jobs (from the table above) x 40% who review when asked = about 3</td></tr>
<tr><td>Months to pass them</td><td>34 / 3 = about 11 in-season months, more than one season in a cold climate, unless you also ask last season's homeowners now</td></tr>
</tbody>
</table>
<p>Run yours in the ${A("/tools/google-review-calculator", "Google review calculator")}. Timing matters in this trade: not on pour day, but once the forms are off and they've parked on it or had people over on the patio, and for stamped work after it's sealed. A builder who hired you is a customer and can review the work. ${POLICY()} lists contractual relationships as a possible conflict of interest, though, so skip your supplier, your pump operator and anyone you trade referrals with. Don't offer anything for a review and don't tell people what to write. Scripts are in ${A("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "how to get Google reviews for concrete contractors")}, and handling a "it cracked" review is in ${A("/guides/concrete-contractor-reputation-management", "concrete contractor reputation management")}.</p>

<h2>Pour-day calls and tracking what the profile brings in</h2>
<ul>
<li><strong>Booking link:</strong> ${LINKS()} covers appointment links. If you book estimate visits online, add that page.</li>
<li><strong>Call history:</strong> ${CALL_HIST()}, so you can't see who called from the profile.</li>
<li><strong>Tracking number:</strong> a dedicated number on the profile shows how many calls come from Google in March versus July. ${CALLRAIL("CallRail's setup guide")} has you enter it as the primary phone and keep your main line as an additional phone.</li>
<li><strong>Pour days:</strong> decide now who answers when the truck is backing in: an office person, an answering service, or an automatic text back. What each costs is in ${A("/guides/concrete-contractor-answering-service-cost", "answering service cost for concrete contractors")}.</li>
</ul>

<h2>Your pre-season checklist</h2>
<table>
<thead><tr><th>Week</th><th>Task</th></tr></thead>
<tbody>
<tr><td>Week 1</td><td>Check verification, fix the name to match the trucks, hide the yard address if customers don't visit, set service towns</td></tr>
<tr><td>Week 1</td><td>Primary category Concrete contractor; secondaries only for real work; 12+ services by project, finish and problem</td></tr>
<tr><td>Week 2</td><td>Write the 750-character description; honest hours; booking link; tracking number</td></tr>
<tr><td>Week 2</td><td>Upload 15 to 20 photos including tear-out, base, forms and rebar; one "a year later" shot if you have it</td></tr>
<tr><td>Week 3</td><td>Text a review link to every homeowner from last season; write down your review gap</td></tr>
<tr><td>Week 3</td><td>Post "booking spring pours"; decide who answers on pour days</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>If you'd rather spend February bidding jobs than writing service descriptions, TableTurnerr can take the profile off your plate. We're a small, owner-run marketing company, and for concrete contractors we keep the categories and services right, upload pour photos through the season, time the posts and reply to reviews. You own the profile, we manage it, and it costs {{PRICE:gbp}}. ${VERIFY_LINE} Cooling Comfort's profile, stuck for months, ${A("/results/cooling-comfort", "was verified 3 days after one free call")}. If you have an hour a week, you can do all of this yourself.</p>
`,
    faq: [
      ["What Google category should a concrete contractor use?", "Concrete contractor as the primary category. Add Masonry contractor if you lay block, brick or stone, and Paving contractor or Asphalt contractor only if you really do asphalt. Stamped concrete, driveways and slabs go in your services list, since there's no separate category for them."],
      ["Should a concrete company show its yard address on Google?", "Only if the yard is staffed and customers can come there during the hours you post. Most concrete companies should hide the address and list the towns they pour in. Don't use a supplier's plant, a P.O. box or a virtual office."],
      ["Most of our work comes from builders. Is a Google profile worth the time?", "Yes, as a second source of work. Builders find you through relationships, but homeowners looking for a driveway or patio find you on Google, and those jobs are yours alone instead of shared leads. A complete profile with recent photos and reviews is how you get them."],
      ["When should a concrete contractor ask for a Google review?", "Not on pour day. Ask once the forms are off and the homeowner has used the new driveway or patio, and for stamped or colored work after it's sealed. Never offer anything for a review or tell them what to write."],
      ["Can a builder or general contractor leave us a Google review?", "A builder who hired you is a customer and can review the work. Google's policy treats some contractual relationships as a conflict of interest, so skip suppliers, pump operators and partners you trade referrals with."],
      ["How do I see how many calls my concrete company's Google profile brings in?", "The Performance tab counts taps on the call button, but Google stopped showing call history in July 2024. Put a call tracking number on the profile as the primary phone and keep your main line as an additional phone."],
    ],
  },
];
