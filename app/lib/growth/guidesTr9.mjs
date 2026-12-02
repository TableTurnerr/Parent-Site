// "Google Business Profile for <trade>" guides, family 3, batch Tr9 (added 2026-12-01 from Google Search Console, 0 clicks).
// Queries and intent:
// 1. google-business-profile-for-painters: "google business profile for painters", "google my business for painters",
//    "painting company google business profile". Intent: a painting contractor whose calls are almost all estimate
//    requests wants a setup checklist for the profile itself and what an estimate call from it is worth.
// 2. google-business-profile-for-cleaning-businesses: "google business profile for cleaning business", "google business
//    profile for house cleaning", "maid service google business profile". Intent: a residential (sometimes commercial)
//    cleaning company wants the profile set up to win recurring clients, with the home-office and job-seeker traps.
// 3. google-business-profile-for-pressure-washing: "google business profile for pressure washing", "pressure washing
//    google my business". Intent: a seasonal, often one-truck operator in a crowded market wants the profile checklist,
//    the roof and runoff trust points, and the off-season question.
// These are profile checklists. Ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>; the done-for-you
// service lives in /marketing/<trade>/google-business-profile. Both are linked, not repeated.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines (3038177: name, one profile per business, virtual
// offices and P.O. boxes, seasonal "temporarily closed", phone numbers under the business's control), local ranking (7091),
// service areas (9157481: up to 20, about 2 hours' drive, remove the address), video verification (14271705), business
// information (3039617: 750-character description, no URLs, focus on the business not promotions or prices), services
// (9455399: no prices or phone numbers in custom service names, auto-rejection), posts (7342169), performance (9918094:
// a call = a tap on the call button), booking links (6218037: third-party booking links can appear and can be hidden),
// call and chat history discontinued July 31, 2024 (14919062); Google's prohibited and restricted content policy
// (contributionpolicy 7400114); Search Engine Roundtable, Dec 15, 2025, on Maps Q&A being replaced by "Ask"; CallRail's
// blog on tracking numbers on a Business Profile (tracking number as primary, main line as additional).
// Trade facts: Housecall Pro 2026 painting price guide (updated November 2026), Housecall Pro house cleaning prices
// (updated Oct 27, 2026), Housecall Pro pressure washing pricing guide (updated Oct 28, 2026), EPA Lead Renovation, Repair
// and Painting program page (pre-1978 homes, certified firms incl. sole proprietors), Sherwin-Williams exterior
// application FAQ (50 F normal latex recommendation; 35 F for named low-temperature lines), ARMA algae discoloration page
// (no power washer on shingles; diluted bleach, gentle rinse), Portland Environmental Services pressure washing rules.
// Category names ("Painter", "Dry wall contractor", "House cleaning service", "Commercial cleaning service", "Janitorial
// service", "Carpet cleaning service", "Window cleaning service", "Gutter cleaning service", "Pressure washing service")
// come from guides18.mjs and the existing combos-gbp / how-to-rank guides; readers are told to confirm in the category box.
// No roof cleaning, soft wash, holiday lighting, maid or cabinet category is named because none was verified.
// Left out (could not verify): how many calls a "typical" profile gets, any click-share or ranking statistic, Local
// Services Ads eligibility for these trades, Google's rounding rule for the displayed star rating, any bonding or
// background-check legal requirement for cleaners.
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
const CALL_HIST = (t = "Google switched off call history in the profile on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const CALLRAIL = (t = "CallRail's write-up on tracking numbers in a Business Profile") => A("https://www.callrail.com/blog/call-tracking-google-my-business", t);

// Trade sources (read 2026-12-01)
const HCP_PAINT = (t = "Housecall Pro's 2026 painting price guide") => A("https://www.housecallpro.com/resources/painting-price-guide/", t);
const HCP_CLEAN = (t = "Housecall Pro's house cleaning price guide") => A("https://www.housecallpro.com/resources/house-cleaning-prices/", t);
const HCP_PW = (t = "Housecall Pro's pressure washing pricing guide") => A("https://housecallpro.com/resources/how-to-price-pressure-washing-jobs", t);
const EPA_RRP = (t = "EPA's Renovation, Repair and Painting rule") => A("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program", t);
const SW_TEMP = (t = "Sherwin-Williams' exterior application FAQ") => A("https://www.sherwin-williams.com/painting-contractors/rags/resources/faqs/exterior-product-application-faqs", t);
const ARMA = (t = "the Asphalt Roofing Manufacturers Association") => A("https://www.asphaltroofing.org/algae-discoloration/", t);
const PDX_PW = (t = "Portland's pressure washing rules") => A("https://www.portland.gov/bes/preventing-pollution/prevent-pollution/pressure-washing-rules", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const VERIFY_LINE = `If your profile is stuck unverified, suspended or claimed by someone else, call ${PHONE} and we'll help on a free call. The offer is simple: <strong>get verified for free in under 3 days</strong>. Google makes the final decision, so we won't promise more than that.`;

export const guidesTr9 = [
  // ---------------------------------------------------------------- 1. PAINTERS
  {
    slug: "google-business-profile-for-painters",
    path: "/guides/google-business-profile-for-painters",
    title: "Google Business Profile for Painters: Setup Checklist 2026",
    description: "Google Business Profile for painters: verification, the Painter category, services from cabinets to exteriors, before-and-after photos and estimate math.",
    h1: "Google Business Profile for painters: a checklist that turns profile views into booked estimates",
    lede: "A Google Business Profile for painters has one job: get a homeowner who is comparing three painters to book your estimate first. That takes \"Painter\" as the primary category, every kind of job listed as a service, before-and-after photos taken from the same spot, and reviews that talk about prep and cleanup. Here's the checklist, and the math on what each estimate call is worth.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your painting profile set up and kept up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile, use the name on your trucks and yard signs, pick "Painter" as the primary category, list interior, exterior, cabinets, staining and drywall repair as separate services, hide your home address, post same-angle before-and-after photos every month, book estimates straight from the profile, and ask every customer for a Google review at the final walkthrough. If you work on homes built before 1978 and you're EPA lead-safe certified, say so.</p></div>

<p>Painting is a shopping trade. Nobody calls a painter in a panic. A homeowner searches "house painters near me" or "interior painter", opens three or four profiles, and books whoever looks careful and answers first. Your Google Business Profile is where that comparison happens, often before they see your website.</p>
<p>This page is the setup checklist for the profile itself. Once it's right, climbing higher in the map is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-painters", "how to rank higher on Google Maps for painters")}.</p>

<h2>What is one call from your Google profile worth to a painter?</h2>
<p>Painting calls are estimate requests, so the value runs through your close rate. ${HCP_PAINT()} puts a single room at $400 to $1,200, a whole-home interior at $3,000 to $8,000, a full exterior repaint at $2,500 to $10,000 or more, and cabinet painting at $3,000 to $10,000. Your market and mix will be different, so say your average job is $3,500 and swap in your own number below.</p>
<table>
<thead><tr><th>Step</th><th>Example (use your numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile per month (Performance tab, "Calls")</td><td>20</td></tr>
<tr><td>Real estimate requests (not sales calls or job seekers)</td><td>3 in 4, so 15</td></tr>
<tr><td>Estimates you actually go out on</td><td>12 (the rest are too far or too small)</td></tr>
<tr><td>Close rate</td><td>1 in 3, so 4 jobs</td></tr>
<tr><td>Revenue at a $3,500 average job</td><td>$14,000</td></tr>
<tr><td>Value of one profile call</td><td>$14,000 / 20 = $700</td></tr>
<tr><td>If 1 call in 4 rings while you're on a ladder and never gets called back</td><td>5 calls x $700 = $3,500 a month, a whole job</td></tr>
</tbody>
</table>
<p>${PERF("Google counts a call")} as a tap on the call button, so people who copy your number off the profile aren't in that figure. And a finished exterior on a busy street brings neighbors, which the table leaves out. Redo it with your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: verify the profile (what painters should film)</h2>
<p>An unverified profile won't show in the map. If Google offers you video verification, ${VIDEO()} asks for one live, unedited clip of at least 30 seconds, recorded on your phone through the profile, showing three things:</p>
<ul>
<li><strong>Where you're based:</strong> a street sign or landmark near the address on the profile.</li>
<li><strong>That the business is real:</strong> ladders on the truck rack, a sprayer, drop cloths, paint in the trailer, a shirt with your logo.</li>
<li><strong>That you run it:</strong> unlocking your lettered truck or trailer, or an invoice or business permit with the same name as the profile.</li>
</ul>
<p>Keep tax numbers and other people's faces out of frame. Google says review can take up to 5 business days. More detail is in our ${A("/guides/google-business-profile-video-verification", "video verification guide")}.</p>

<h2>Which Google category should a painter use?</h2>
<p>For nearly every residential and light commercial painting company, the primary category is "Painter". Add a secondary only for work you sell every month. Google changes its list, so type each name into your category box and confirm it shows up.</p>
<table>
<thead><tr><th>Your company</th><th>Primary</th><th>Secondary to consider</th></tr></thead>
<tbody>
<tr><td>Residential repaints, interior and exterior</td><td>Painter</td><td>Usually none</td></tr>
<tr><td>Painter who does a lot of drywall patching and texture</td><td>Painter</td><td>Dry wall contractor</td></tr>
<tr><td>Painter who washes houses before painting and sells washing on its own</td><td>Painter</td><td>Pressure washing service</td></tr>
<tr><td>Cabinet refinishing or deck staining specialist</td><td>Painter</td><td>None verified: list these as services</td></tr>
</tbody>
</table>

<h2>How should painters write the services list?</h2>
<p>Homeowners search by the job, not by trade words. Add each one as its own service with a sentence or two in plain English:</p>
<ul>
<li><strong>Interior:</strong> interior house painting, single-room painting, ceilings, trim and doors, accent walls, popcorn ceiling removal if you do it.</li>
<li><strong>Exterior:</strong> exterior house painting, siding and trim, front doors, shutters, stucco painting, exterior wood repair before painting.</li>
<li><strong>Cabinets and specialty:</strong> kitchen cabinet painting, deck and fence staining, wallpaper removal, drywall repair, color consultation.</li>
<li><strong>Commercial and property work:</strong> office repaints, apartment turnover painting for property managers, HOA repaint projects.</li>
<li><strong>Lead-safe painting:</strong> ${EPA_RRP()} covers paid work that disturbs paint in homes, childcare facilities and preschools built before 1978, and it applies to every firm, even a one-person shop. If you're a certified firm, list it as a service and in your description. Owners of older homes look for it.</li>
</ul>
<p>${SERVICES()} says to keep prices and phone numbers out of custom service names, and ones that break the rules are rejected automatically. "Free estimates" belongs in a post or on your website, not in a service name.</p>

<h2>Name, address, hours and service area: the painter's version</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE()} say adding unnecessary information to your name isn't permitted and can lead to suspension. "Ridgeline Painting" is fine. "Ridgeline Painting - Interior Exterior Cabinet Painters Boise" is the classic painter mistake, and it's the one competitors report.</li>
<li><strong>Address:</strong> customers don't come to you, so remove the address and set service areas.</li>
<li><strong>Hours:</strong> painting has no emergencies, so don't claim 24 hours. List the hours someone answers estimate calls, plus Saturday if you'll do weekend walkthroughs, when couples can both be home.</li>
<li><strong>Service area:</strong> ${AREA()} allows up to 20 areas within about 2 hours of driving. A painter's real limit is how far you'll drive a crew every morning for a week. List those towns.</li>
</ul>

<h2>The description: 750 characters that answer the questions homeowners ask</h2>
<p>${INFO()} caps it at 750 characters, with no links, and asks you to describe the business rather than promotions or prices. Use it to answer what homeowners worry about: who will be in my house, how will you protect my floors, and will you clean up. An example:</p>
<p><em>"Ridgeline Painting is a family-owned painting company serving Boise, Meridian and Eagle since 2016. We paint interiors, exteriors and kitchen cabinets, and stain decks and fences. We cover floors and furniture, fill and sand before we paint, and clean up every day. We're an EPA Lead-Safe Certified Firm for homes built before 1978, licensed and insured, and we can help with HOA color approvals."</em></p>
<p>Only write what's true for you. To draft one, try the ${A("/tools/google-business-description-generator", "Google business description generator")}.</p>

<h2>Photos that sell a paint job</h2>
<p>Painting sells on photos, and homeowners judge you on your photos before your price. What works:</p>
<ul>
<li><strong>Same-angle before and after:</strong> stand in the same spot, same time of day. A faded, peeling exterior next to the finished house does more than any sentence.</li>
<li><strong>Prep shots:</strong> furniture wrapped, floors covered, windows masked, caulk lines done. These answer the "will they be careful" question.</li>
<li><strong>Cabinet doors on drying racks</strong> and close-ups of a smooth sprayed finish.</li>
<li><strong>Crisp lines:</strong> ceiling-to-wall edges, trim against a dark accent wall.</li>
<li><strong>Your crew and lettered truck.</strong></li>
</ul>
<p>Post only your own work, and keep house numbers and customers' faces out unless they've said yes.</p>

<h2>Posts, booking and the "Ask" box</h2>
<p>${POSTS()} offers updates, offers and events; posts older than 6 months are archived unless you set a date range, and a phone number in the text can get a post rejected. Painting has a calendar: ${SW_TEMP()} gives 50 F as the normal recommendation for latex (about 35 F for some low-temperature lines), so cold climates have an exterior season. Post about booking spring exteriors in late winter, interiors and cabinets when it's cold, and a finished project every couple of weeks in season.</p>
<p>Add a booking link for estimates. ${LINKS()} shows where it goes (Edit profile, then Booking). The public Q&amp;A list is mostly gone: ${QA_MAPS()} that Google replaced it with an AI "Ask" button that answers from your profile and your reviews. So put the answers to "do you move furniture", "what paint do you use" and "are you insured" into your description and services.</p>

<h2>How many Google reviews does a painter need?</h2>
<p>${RANK("Google says")} review count and rating are part of prominence, one of the three things that decide local ranking. Painters do fewer, bigger jobs than most trades, so the gap takes longer to close. Say the top painter in your map pack has 86 reviews and you have 31 at 4.7 stars:</p>
<ul>
<li><strong>Reviews to pass them:</strong> 86 - 31 + 1 = 56.</li>
<li><strong>To reach 4.8 stars:</strong> (4.7 x 31 + 5N) / (31 + N) = 4.8, so N = 16 new five-star reviews.</li>
<li><strong>How long at your job count:</strong> 10 jobs a month, and 1 in 2 customers reviews when you ask in person at the walkthrough, is 5 a month. 56 / 5 = about 11 months.</li>
<li><strong>The shortcut:</strong> text your last three years of customers. If you have 120 and 1 in 5 leaves a review, that's 24, and the gap drops to 32, about 6 more months.</li>
</ul>
<p>Check your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. The best moment is the final walkthrough, when the homeowner says "it looks great". Ask the same way you ask everyone and leave the words to them. ${POLICY()} bans paying or discounting for reviews, asking only the happy customers, and reviews from your own crew. Scripts and texts are in our ${A("/guides/how-to-get-more-google-reviews-for-painters", "guide to getting Google reviews for painters")}, and replying to the bad ones is in ${A("/guides/painting-company-reputation-management", "reputation management for painting companies")}.</p>

<h2>How do you know what the profile brings in?</h2>
<p>The Performance tab shows calls, website clicks and the searches people used; if "cabinet painting" never shows up, that service needs work. It can't tell you who called, because ${CALL_HIST()}. ${CALLRAIL()} describes the usual fix: a tracking number as the primary phone, your main line as an additional phone. Our ${A("/guides/call-tracking-for-contractors", "call tracking guide for contractors")} walks through it.</p>

<h2>Your checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; clean the name; remove the home address</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>"Painter" as primary, honest secondaries, 12+ services with descriptions</td><td>40 min</td></tr>
<tr><td>Wednesday</td><td>Service towns, hours, 750-character description, estimate booking link</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload 10 before-and-after pairs and prep shots; write a seasonal post</td><td>40 min</td></tr>
<tr><td>Friday</td><td>Text your review link to past customers; write down your review gap</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/painting/google-business-profile", "Google Business Profile management for painters")} runs this checklist for you every month: you own the profile, we manage it, and it costs {{PRICE:gbp}}. ${VERIFY_LINE} If you'd rather do it yourself, everything on this page works without us.</p>
`,
    faq: [
      ["What Google Business Profile category should a painter use?", "Painter, as the primary category, for almost every residential and light commercial painting company. Add Dry wall contractor or Pressure washing service only if you sell that work regularly, and list cabinets, staining and wallpaper removal as services."],
      ["Should a painting company show its address on Google?", "Not if customers don't come to you. Google says service-area businesses should remove the address and set service areas instead, up to 20 areas within about 2 hours of driving. A rented mailbox or virtual office isn't eligible as an address."],
      ["Can I put Interior and Exterior Painting in my business name on Google?", "Only if that's your real, registered name that customers see on your trucks and paperwork. Google's guidelines say adding unnecessary information to the name isn't permitted and can lead to suspension. Put those words in your services and description instead."],
      ["Should painters mention EPA lead-safe certification on Google?", "Yes, if you have it. EPA's Renovation, Repair and Painting rule covers paid work that disturbs paint in homes built before 1978, and it applies to every firm, even sole proprietors. Owners of older homes look for it, so list it in your services and description."],
      ["How many Google reviews does a painter need?", "Enough to pass the top painter in your map pack: their count minus yours, plus one. Painters do fewer jobs than most trades, so divide the gap by your monthly reviews (jobs times the share who review when asked) and add a one-time ask to past customers to close it faster."],
      ["What photos should a painter post on Google Business Profile?", "Same-angle before-and-after pairs, prep shots that show floors and furniture covered, cabinet doors on drying racks, close-ups of clean lines, and your crew and lettered truck. Only post your own work."],
    ],
  },

  // ---------------------------------------------------------------- 2. CLEANING BUSINESSES
  {
    slug: "google-business-profile-for-cleaning-businesses",
    path: "/guides/google-business-profile-for-cleaning-businesses",
    title: "Google Business Profile for Cleaning Business: 2026 Guide",
    description: "Google Business Profile for a cleaning business: categories, each clean type as a service, home-office rules, trust lines and what a regular client is worth.",
    h1: "Google Business Profile for a cleaning business: set it up to win clients who stay",
    lede: "A Google Business Profile for a cleaning business should be built around one fact: the first clean is the audition, and the money is in the client who books every other week for years. Use \"House cleaning service\" as the primary category, list each type of clean as a service, keep your home address off the profile, and say plainly who comes into the house. Here's the checklist and the recurring-client math.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your cleaning company's profile managed for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify, keep the name exactly as customers know it, use "House cleaning service" as the primary category (or "Commercial cleaning service" if offices are most of your work), list recurring, deep, move-out and rental turnover cleans as separate services, remove your home address, write a description that says who your cleaners are and how you vet them, add an online booking link, and ask for a review after the first clean, not months later.</p></div>

<p>Cleaning is different from most home services in two ways. First, people are letting a stranger into their home, often while they're at work, so trust decides the call more than price. Second, a good client books again and again. A cleaning company's profile isn't trying to win one job; it's trying to win a household for years. Searches look like "house cleaning near me", "maid service", "deep cleaning service", "move out cleaning" and "Airbnb cleaning", and the profile has to look right for each.</p>
<p>This page is the setup checklist for the profile itself. Climbing the map once it's set up is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-cleaning-businesses", "how to rank higher on Google Maps for cleaning businesses")}.</p>

<h2>What is a call from your profile worth to a cleaning business?</h2>
<p>${HCP_CLEAN()} (updated October 2026) puts a standard clean at $140 to $220 a visit and a move-in or move-out clean at $220 to $400. Your prices will differ. Say your biweekly clean is $170. At 26 visits a year, one recurring client is worth $4,420 a year. That's why a missed call costs a cleaning company more than it looks.</p>
<table>
<thead><tr><th>Step</th><th>Example (use your numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile per month (Performance tab)</td><td>25</td></tr>
<tr><td>Real customers (cleaning companies get lots of job-seeker calls)</td><td>18</td></tr>
<tr><td>Book a first clean</td><td>10</td></tr>
<tr><td>Stay on as biweekly clients</td><td>5, worth 5 x $4,420 = $22,100 in their first year</td></tr>
<tr><td>One-time deep or move-out cleans (say $280 each)</td><td>5 x $280 = $1,400</td></tr>
<tr><td>First-year value of one profile call</td><td>$23,500 / 25 = $940</td></tr>
<tr><td>If 1 call in 5 goes to voicemail while you're cleaning</td><td>5 calls x $940 = $4,700 of first-year value, every month</td></tr>
</tbody>
</table>
<p>The big assumption is how long regulars stay. If yours average six months, halve the recurring row. Either way, run it with your real numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}. And notice row two: if job seekers are clogging the line, add a "Careers" note to your website and say "for job applications, please visit our website" in your greeting, so customer calls get through.</p>

<h2>Verification and the home-office problem</h2>
<p>Most cleaning companies run from a home office or a small storage unit, and that's where trouble starts. ${GUIDE()} say a rented mailing address where you don't actually work isn't eligible, P.O. boxes and remote mailboxes aren't acceptable, and service-area businesses can't list a "virtual" office unless it's staffed during business hours. Use your real base, then remove the address from public view so only your service area shows. Our guide to a ${A("/guides/google-business-profile-home-based-business", "home-based Google Business Profile")} covers the details.</p>
<p>If Google asks for video verification, ${VIDEO()} wants one live, unedited clip of at least 30 seconds, recorded through the profile on your phone: a street sign or landmark near your base, your supply caddies, vacuums and branded shirts, and you unlocking a car with your magnet or logo, or an invoice that matches the profile name. Keep other people's faces out of it, including your cleaners'. Google says review can take up to 5 business days.</p>

<h2>Which category should a cleaning business choose?</h2>
<p>The primary category should match the work you want most. Confirm each name appears in your category box before you rely on it.</p>
<table>
<thead><tr><th>Your company</th><th>Primary</th><th>Secondary, only if it's real work</th></tr></thead>
<tbody>
<tr><td>Residential recurring and deep cleaning</td><td>House cleaning service</td><td>None, or Carpet cleaning service if you own the machines and sell it</td></tr>
<tr><td>Homes plus some offices</td><td>House cleaning service</td><td>Commercial cleaning service or Janitorial service</td></tr>
<tr><td>Mostly offices, clinics and buildings</td><td>Commercial cleaning service or Janitorial service</td><td>House cleaning service, only if you still do homes</td></tr>
<tr><td>Cleaning company that also does windows</td><td>House cleaning service</td><td>Window cleaning service</td></tr>
</tbody>
</table>
<p>The decider is different for each row. For homes it's usually whoever lives there. For offices it's an office manager or property manager comparing bids, who cares about insurance certificates, after-hours access and consistency more than a sparkling photo.</p>

<h2>The services list: one entry per type of clean</h2>
<ul>
<li><strong>Recurring cleaning:</strong> weekly, biweekly and monthly house cleaning, with what's included on a standard visit.</li>
<li><strong>Deep cleaning:</strong> baseboards, inside cabinets, behind appliances, detail work in kitchens and bathrooms.</li>
<li><strong>Move-in and move-out cleaning:</strong> empty-home cleans for renters, sellers, landlords and realtors.</li>
<li><strong>Vacation rental turnover:</strong> cleaning between guests, linen changes, restocking, if you can handle same-day turns.</li>
<li><strong>Post-construction cleaning:</strong> dust and debris after a remodel.</li>
<li><strong>Add-ons:</strong> inside the oven, inside the fridge, interior windows, laundry.</li>
<li><strong>Office cleaning:</strong> if you do it, with evening or weekend service.</li>
</ul>
<p>${SERVICES()} says to leave prices and phone numbers out of custom service names, and names that break the rules are rejected automatically. Write "Biweekly house cleaning", not "Biweekly cleaning from $150".</p>

<h2>Name, hours and service area</h2>
<ul>
<li><strong>Name:</strong> Google's guidelines say unnecessary words in the name aren't allowed and can lead to suspension. "Bright Nest Cleaning" is fine. "Bright Nest Cleaning - Maid Service, Deep Cleaning, Move Out Cleaning" invites a suspension.</li>
<li><strong>One profile:</strong> the guidelines allow one profile per business. A "commercial division" with the same phone and owner doesn't get its own listing.</li>
<li><strong>Hours:</strong> list the hours your office answers and books. There are no cleaning emergencies, so skip "Open 24 hours".</li>
<li><strong>Service area:</strong> ${AREA()} allows up to 20 areas within about 2 hours of driving. For cleaning, list only towns on a normal route: a biweekly client 50 minutes away costs you that drive 26 times a year.</li>
</ul>

<h2>The description: answer the trust questions first</h2>
<p>${INFO()} allows 750 characters, no links, and asks you to describe the business rather than promotions or prices. Clients worry about who is coming into the house, whether it will be the same person each time, and what happens if something breaks. Answer those. An example:</p>
<p><em>"Bright Nest Cleaning is a locally owned house cleaning company serving Plano, Frisco and Allen since 2019. We offer weekly, biweekly and monthly cleaning, deep cleans, move-in and move-out cleaning, and vacation rental turnovers. Our cleaners are our own employees, background-checked and trained by us, and we send the same team to recurring clients whenever we can. We're insured, we bring our own supplies, and we'll come back to fix anything we missed."</em></p>
<p>Only claim what's true. Draft yours with the ${A("/tools/google-business-description-generator", "Google business description generator")}.</p>

<h2>Photos and booking</h2>
<p>Clean rooms all look alike in photos, so show the things that prove effort and trust:</p>
<ul>
<li><strong>Before and after of the hard stuff:</strong> shower glass with hard-water spots, the inside of an oven, a stovetop, grout, baseboards.</li>
<li><strong>Your team in uniform,</strong> with each person's OK. Clients like seeing who will come.</li>
<li><strong>Your supply caddy and equipment,</strong> to show you bring your own.</li>
<li><strong>Move-out results:</strong> an empty, spotless kitchen is what landlords and realtors want to see.</li>
</ul>
<p>Never show a client's mail, family photos or house number. Online booking works well in cleaning, because many companies price a standard clean by bedrooms and bathrooms. If your software has a booking form, add it under Edit profile, then Booking. ${LINKS()} also says third-party booking buttons can appear on their own; you can switch off any you didn't add.</p>
<p>${POSTS()} lets you post updates, offers and events, which are archived after 6 months unless you set dates. Post around the cleaning calendar: spring deep cleans, move-out season when leases turn over, and the weeks before the holidays when people host family.</p>

<h2>How many Google reviews does a cleaning business need?</h2>
<p>Cleaning companies have a review problem other trades don't: a happy biweekly client sees you 26 times a year and never thinks to leave a review. ${RANK("Google says")} review count and rating feed prominence, one of the three ranking factors. You don't always have to pass number one. Say the map pack shows companies with 240, 130 and 95 reviews, and you have 60 at 4.8:</p>
<ul>
<li><strong>To pass the third company:</strong> 95 - 60 + 1 = 36 reviews.</li>
<li><strong>One-time ask to your regulars:</strong> 70 active clients, and 1 in 3 reviews when asked = about 23.</li>
<li><strong>Ongoing:</strong> 12 new clients a month asked after the first clean, 1 in 3 reviews = 4 a month. (36 - 23) / 4 = about 3 more months.</li>
<li><strong>To pass the leader:</strong> 240 - 60 + 1 = 181. At the same pace, that's more than three years. Worth knowing before you spend money chasing it.</li>
</ul>
<p>One bad review hurts a small count. Say a client gives you one star over a broken vase: (4.8 x 60 + 1) / 61 = about 4.74. Getting back to 4.8 takes (289 + 5N) / (61 + N) = 4.8, so N = 19 five-star reviews. Run your own in the ${A("/tools/google-review-calculator", "Google review calculator")}.</p>
<p>Ask after the first clean (that's when clients notice the difference most) and after any deep or move-out clean. ${POLICY()} bans discounts or free add-ons for reviews, asking only happy clients, and reviews from your own cleaners. The full system, including replies to damage and no-show complaints, is in our ${A("/guides/cleaning-business-review-management", "cleaning business review management guide")}.</p>

<h2>Track what the profile brings in</h2>
<p>The Performance tab shows calls, website clicks, bookings and searches, but not who called: ${CALL_HIST()}. ${CALLRAIL()} covers the fix: a tracking number as the primary phone, your main line as an additional one. Count texts and web forms too; many cleaning clients would rather not call.</p>

<h2>Your checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Confirm verification; fix the address (no mailbox, hidden from public); clean the name</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>Primary category, honest secondaries, every type of clean as a service</td><td>40 min</td></tr>
<tr><td>Wednesday</td><td>Route-based service towns, office hours, trust-first description, booking link</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload before-and-after photos and a team photo; write a seasonal post</td><td>30 min</td></tr>
<tr><td>Friday</td><td>Send your review link to every active client; write down the gap to the third company</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/cleaning-services/google-business-profile", "Google Business Profile management for cleaning companies")} keeps this checklist done every month: you own the profile, we manage it, and it costs {{PRICE:gbp}}. ${VERIFY_LINE} If you have the time, you can do all of the above yourself.</p>
`,
    faq: [
      ["What category should a cleaning business use on Google Business Profile?", "House cleaning service for most residential companies. If offices are most of your work, use Commercial cleaning service or Janitorial service as the primary instead. Add other categories, like Window cleaning service, only for work you really sell."],
      ["Can I use my home address for my cleaning business on Google?", "You can verify with your real home base, then remove the address from public view and set a service area. Google's guidelines say virtual offices, P.O. boxes and remote mailboxes aren't eligible, so don't rent a mailbox to look like a storefront."],
      ["Should a cleaning company have separate Google profiles for residential and commercial?", "No, not if they share the same business, owner and phone. Google's guidelines say there should be one profile per business. Use categories and services to cover both kinds of work."],
      ["What should a cleaning business put in its Google description?", "Answer the trust questions: who your cleaners are (employees or contractors), whether they're background-checked, whether recurring clients get the same team, that you're insured and bring supplies, and the towns you serve. You get 750 characters and no links."],
      ["When should a cleaning company ask for a Google review?", "After the first clean, when the difference is most obvious, and after deep or move-out cleans. For long-time regulars, a one-time ask works well, since they rarely think to review on their own. Never offer a discount or free add-on for a review."],
      ["How do cleaning companies stop job seekers from filling up their phone?", "Add a careers page to your website and mention it in your phone greeting, so applicants go there and customer calls get through. Google's profile doesn't separate those calls, so check how many of your profile calls are really customers."],
    ],
  },

  // ---------------------------------------------------------------- 3. PRESSURE WASHING
  {
    slug: "google-business-profile-for-pressure-washing",
    path: "/guides/google-business-profile-for-pressure-washing",
    title: "Google Business Profile for Pressure Washing: Setup Guide",
    description: "Google Business Profile for pressure washing: the right category, every surface as a service, roof soft wash, off-season hours, photos and review gap math.",
    h1: "Google Business Profile for pressure washing: the setup checklist for a crowded, seasonal market",
    lede: "A Google Business Profile for pressure washing has to stand out in a map full of new operators. Use \"Pressure washing service\" as the primary category, list every surface you clean as its own service, show half-done before-and-after shots, explain how you clean roofs without high pressure, and keep the profile open in the off-season if you still book work. Here's the checklist, with the math on what a spring call is worth.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your pressure washing profile managed for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify, use your real name with no surfaces or cities stuffed in, pick "Pressure washing service" as the primary category, add window or gutter cleaning only if you sell them, list house washing, driveways, roofs, decks, fences and commercial work as separate services, say you soft wash roofs, post split before-and-after photos all season, keep honest hours through winter, and ask for a review the same day while the concrete still looks new.</p></div>

<p>Pressure washing is easy to start, so most maps are crowded with one-truck operators who all look the same. Homeowners search "pressure washing near me", "power washing", "house washing", "soft wash" or "driveway cleaning", scroll photos, and message or call two or three. Many jobs can be quoted from a photo or a satellite view, so answering fast with a number often wins the job. The profile's job is to make you the one they contact, then make the quote feel safe to accept.</p>
<p>This page covers setting up the profile itself. Once it's done, climbing the map is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-pressure-washing", "how to rank higher on Google Maps for pressure washing")}.</p>

<h2>What is a call from your profile worth in pressure washing?</h2>
<p>Tickets are smaller than in most trades, but volume is high and many customers come back every year. ${HCP_PW()} lists driveway and concrete cleaning at $150 to $400, exterior house soft washing at $250 to $597, roof washing at $450 to $700 and deck cleaning at $100 to $250. Your area will differ, so say your average ticket is $350 (a house wash plus driveway often lands there) and use your own.</p>
<table>
<thead><tr><th>Step</th><th>Busy spring month</th><th>Slow winter month</th></tr></thead>
<tbody>
<tr><td>Calls from the profile (Performance tab)</td><td>40</td><td>8</td></tr>
<tr><td>Real quote requests</td><td>30</td><td>6</td></tr>
<tr><td>Booked (2 in 3)</td><td>20 jobs</td><td>4 jobs</td></tr>
<tr><td>Revenue at $350 a job</td><td>$7,000</td><td>$1,400</td></tr>
<tr><td>Value of one profile call</td><td>$175</td><td>$175</td></tr>
<tr><td>Missing 1 call in 4 while the machine is running</td><td>10 calls x $175 = $1,750</td><td>2 calls x $175 = $350</td></tr>
</tbody>
</table>
<p>The table leaves out repeat work: a customer who books every spring pays that ticket again each year. And one commercial call is worth more: the same Housecall Pro guide lists monthly commercial contracts at $100 to $600 a month, which is $1,200 to $7,200 a year from a single storefront or property manager. Run your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}. If you can't hear the phone over the engine, a text-back or an answering service matters more for you than for almost any trade.</p>

<h2>Verification for a one-truck operator</h2>
<p>Verification can be harder for a brand-new pressure washing business, because there's often no shop to show: just a person, a trailer and a phone number. If you're offered video verification, ${VIDEO()} asks for one live, unedited clip of at least 30 seconds, recorded through the profile on your phone, showing:</p>
<ul>
<li><strong>Your location:</strong> a street sign or landmark near your base address.</li>
<li><strong>The business:</strong> the trailer with the pressure washer, hose reels, surface cleaner and chemical tanks.</li>
<li><strong>That you run it:</strong> unlocking the lettered trailer or truck, or an invoice or business license with the profile's name.</li>
</ul>
<p>A magnet sign with the profile's name helps. Google says review can take up to 5 business days; keep tax numbers and faces out of the shot.</p>

<h2>Which category should a pressure washing company use?</h2>
<p>"Pressure washing service" is the primary for most operators. Add a secondary only for work you sell on its own. Check each name in your category box first.</p>
<table>
<thead><tr><th>Your business</th><th>Primary</th><th>Secondary to consider</th></tr></thead>
<tbody>
<tr><td>Houses, driveways, decks, roofs</td><td>Pressure washing service</td><td>Usually none</td></tr>
<tr><td>Washing plus window cleaning</td><td>Pressure washing service</td><td>Window cleaning service</td></tr>
<tr><td>Washing plus gutter cleaning</td><td>Pressure washing service</td><td>Gutter cleaning service</td></tr>
<tr><td>Roof cleaning or soft wash specialist</td><td>Pressure washing service</td><td>None verified: list roof soft washing as a service</td></tr>
</tbody>
</table>
<p>Hang holiday lights in winter? List it as a service rather than guessing at a category.</p>

<h2>Services: one per surface, with the method</h2>
<p>People search by the surface and the problem: "black streaks on roof", "green siding", "oil stain driveway". Give each its own service with a line on how you do it:</p>
<ul>
<li><strong>House washing:</strong> soft wash for vinyl, stucco and painted siding, mildew and algae removal.</li>
<li><strong>Roof cleaning:</strong> low-pressure soft wash for black streaks and algae. ${ARMA()} says not to use a power washer or brush on asphalt shingles and recommends a diluted bleach solution rinsed off gently. Saying you clean roofs that way answers the homeowner's biggest fear.</li>
<li><strong>Concrete:</strong> driveways, sidewalks, patios, pool decks, oil and rust stain treatment.</li>
<li><strong>Wood and fences:</strong> deck cleaning and brightening, fence washing, prep for staining.</li>
<li><strong>Pavers:</strong> paver cleaning, and sanding and sealing if you do it.</li>
<li><strong>Commercial:</strong> storefronts, sidewalks, drive-throughs, dumpster pads, parking garages, fleet washing, graffiti removal.</li>
</ul>
<p>${SERVICES()} asks you to avoid prices and phone numbers in custom service names, and ones that break policy are rejected automatically. "Driveway cleaning" works; "Driveway cleaning $99" doesn't.</p>

<h2>Name, hours and the off-season question</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE()} say unnecessary information in the name isn't permitted and can lead to suspension. "Clearwater Exterior Cleaning" is fine. "Clearwater Pressure Washing Soft Wash Roof Cleaning Tampa" is the name you see all over crowded maps, and it's the one that gets reported.</li>
<li><strong>One profile:</strong> one profile per business, so a "window cleaning" brand on the same phone and trailer doesn't get its own listing.</li>
<li><strong>Address:</strong> remove it and set service areas. ${AREA()} allows up to 20 areas within about 2 hours of driving; stop where a $200 driveway is no longer worth the drive.</li>
<li><strong>Hours in winter:</strong> the guidelines let seasonal businesses mark themselves temporarily closed in the off-season. Only do that if you truly take no calls. If you still answer, quote and book spring work in January, keep your normal hours, because a "closed" profile tells callers to try someone else.</li>
</ul>

<h2>The description: method, insurance and runoff</h2>
<p>${INFO()} allows 750 characters, no links, and asks you to describe the business rather than promotions or prices. Homeowners fear damage: stripped paint, etched concrete, ruined shingles, dead plants. Property managers also ask about wash water. Many cities restrict where it can go; ${PDX_PW()}, for example, ban wash water from the storm drains. If you follow your local rules, say so. An example:</p>
<p><em>"Clearwater Exterior Cleaning is an owner-operated pressure washing company serving Tampa, Brandon and Riverview since 2021. We soft wash houses and roofs with low pressure, and pressure clean driveways, patios, pool decks, pavers, decks and fences. We pre-wet and rinse plants, keep wash water out of storm drains, and carry liability insurance. We also clean storefronts, sidewalks and dumpster pads for local businesses."</em></p>
<p>Only include what's true for you.</p>

<h2>Photos that win pressure washing jobs</h2>
<p>This trade has the most dramatic photos in home services. Use them:</p>
<ul>
<li><strong>The half-done stripe:</strong> a driveway or patio with one clean lane through the dirt. One photo, no explanation needed.</li>
<li><strong>Roof before and after</strong> from the street, the angle the homeowner sees.</li>
<li><strong>Siding close-ups</strong> of green algae, then clean.</li>
<li><strong>Short videos</strong> of a surface cleaner going over concrete.</li>
<li><strong>Your rig,</strong> lettered with the profile's name.</li>
</ul>
<p>Keep house numbers, license plates and customers' faces out. More ideas are in our guide to ${A("/guides/google-business-profile-photos-and-posts", "Google Business Profile photos and posts")}.</p>
<p>${POSTS()} offers updates, offers and events; posts are archived after 6 months unless you set dates, and a phone number in the text can get one rejected. Post around your season: the spring kick-off, pollen season, before summer parties, before holiday guests arrive, and every few weeks a finished job with the town name. ${QA_MAPS()} that the public Q&amp;A list is being replaced by an AI "Ask" button that answers from your profile and reviews, so put "do you soft wash roofs" and "are you insured" answers into your services and description.</p>

<h2>How many Google reviews does a pressure washing company need?</h2>
<p>${RANK("Google says")} review count and rating are part of prominence. In a crowded map, the leader often has many more reviews than you. Say they have 150 and you have 22 at 5.0:</p>
<ul>
<li><strong>Reviews to pass them:</strong> 150 - 22 + 1 = 129.</li>
<li><strong>How long:</strong> 60 jobs a month in season, and 1 in 4 customers reviews when asked, is 15 a month. 129 / 15 = about 9 months. If your season is 7 months, that's most of two seasons, unless you also text last year's customers.</li>
<li><strong>Why a perfect 5.0 isn't safe:</strong> at 22 reviews, one 1-star takes you to (110 + 1) / 23 = about 4.83. At 150 reviews, the same 1-star leaves you at about 4.97.</li>
<li><strong>Raising a lower rating:</strong> at 4.6 with 40 reviews, reaching 4.8 takes (4.6 x 40 + 5N) / (40 + N) = 4.8, so N = 40 five-star reviews.</li>
</ul>
<p>Check yours in the ${A("/tools/google-review-calculator", "Google review calculator")}. Ask on the spot when the customer walks out to see the driveway, while it still looks new, and ask the same way you ask everyone, without suggesting what to write. ${POLICY()} bans discounts for reviews and asking only happy customers. Swapping reviews with other operators in a Facebook group isn't a real customer experience either, so skip it. Scripts are in our ${A("/guides/how-to-get-more-google-reviews-for-pressure-washing", "guide to getting Google reviews for pressure washing")}, and handling damage complaints is in ${A("/guides/pressure-washing-review-management", "pressure washing review management")}.</p>

<h2>Track what the profile brings in</h2>
<p>In the Performance tab, watch whether "roof cleaning" and "house washing" searches show up, not just "pressure washing". It won't show who called: ${CALL_HIST()}. ${CALLRAIL()} recommends a tracking number as the primary phone and your main line as an additional one. Count the texted photo quotes too.</p>

<h2>Your checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; strip extra words from the name; remove the address</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>"Pressure washing service" as primary; every surface as a service with the method</td><td>40 min</td></tr>
<tr><td>Wednesday</td><td>Service towns, honest year-round hours, description with roof and runoff lines</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload 10 half-done and before-and-after shots plus one short video; write a seasonal post</td><td>30 min</td></tr>
<tr><td>Friday</td><td>Text last season's customers your review link; write down your gap</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/marketing/pressure-washing/google-business-profile", "Google Business Profile management for pressure washing companies")} handles this checklist every month: you own the profile, we manage it, and it costs {{PRICE:gbp}}. ${VERIFY_LINE} Plenty of operators do all of this themselves in an evening, and this page is enough to start.</p>
`,
    faq: [
      ["What category should a pressure washing business use on Google?", "Pressure washing service, as the primary category, for most operators. Add Window cleaning service or Gutter cleaning service only if you sell that work on its own. List roof soft washing, decks, pavers and commercial work as services."],
      ["Should I put soft wash or roof cleaning in my Google business name?", "Only if it's your real, registered name that customers see on your trailer and invoices. Google's guidelines say unnecessary information in the name isn't permitted and can lead to suspension. Put those words in your services and description."],
      ["Should a pressure washing company mark its Google profile closed in winter?", "Only if you truly take no calls. Google lets seasonal businesses mark themselves temporarily closed, but if you still answer and book spring work in the off-season, keep normal hours so callers don't move on to someone else."],
      ["How should pressure washers describe roof cleaning on Google?", "Say how you do it. The Asphalt Roofing Manufacturers Association says not to use a power washer or brush on asphalt shingles and recommends a diluted bleach solution rinsed off gently, so describe your low-pressure soft wash method in the service description."],
      ["How many Google reviews does a pressure washing company need?", "Enough to pass the leader in your map pack: their count minus yours, plus one. Divide that by the reviews you get each month in season. A perfect 5.0 on a small count isn't safe, since a single bad review moves it a lot."],
      ["What photos work best on a pressure washing Google profile?", "Half-done shots with one clean stripe through a dirty driveway, roof and siding before-and-afters from the street, short videos of a surface cleaner, and your lettered rig. Keep house numbers and license plates out."],
    ],
  },
];
