// "Google Business Profile for <trade>" guides, family 3, batch Tr7 (added 2026-12-01 from Google Search Console:
// "google business profile for electricians" 46 and "google business profile for plumbers" 25 impressions, 0 clicks,
// extended to the other trades on the owner's request: "make sure each keyword is customized for each trade").
//
// Queries targeted:
// 1. google-business-profile-for-roofers: google business profile for roofers, roofing google business profile,
//    google my business for roofers.
// 2. google-business-profile-for-handyman: google business profile for handyman, handyman google business profile,
//    google my business for handyman.
// 3. google-business-profile-for-garage-door-companies: google business profile for garage door companies, garage door
//    google business profile, google my business garage door repair.
// Intent: an owner who wants to set up or fix the profile itself this week (verification, categories, services, service
// area, name, hours, photos, posts, questions, reviews, call/booking buttons, call tracking, suspension traps), with the
// numbers to judge what the profile is worth. NOT the ranking guides (how-to-rank-higher-on-google-maps-for-roofers /
// -garage-door-companies, google-maps-marketing-for-handyman) and NOT the done-for-you pages
// (/marketing/<trade>/google-business-profile): both are linked, not repeated.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines 3038177 (name rules, virtual offices, service-area
// businesses, one profile per business), verification 7107242, video verification 14271705 (30+ seconds, unedited, up to
// 5 business days), service areas 9157481 (up to 20, no radius, ~2 hours' drive), posts 7342169 (archived after six
// months, phone numbers in posts may be rejected), performance 9918094 (Calls = taps on the call button), photos
// 6103862, services 9455399, business info 3039617 (750-character description, name change may mean re-verifying),
// contact info 16750496 (primary plus up to 2 more numbers), booking links 6218037 (up to 10 per category, preferred
// link), local ranking 7091, chat and call history ended July 31 2024 (14919062); Google review policy 7400114 (no
// selective asking, no incentives, no asking for specific content, no conflict-of-interest reviews); Google Ads Advanced
// Verification policy 7167922 (garage door services, US); Search Engine Roundtable Dec 15 2025 on Q&A leaving Maps.
// Category names checked on Dalton Luka's category list (updated 2026-11-25) and guides18.mjs: Roofing contractor,
// Siding contractor, Gutter service, Gutter cleaning service, Handyman/Handywoman/Handyperson, Carpenter, Dry wall
// contractor, Painter, Deck builder, Garage door supplier, Garage builder. "Overhead door contractor" was NOT in that list,
// so it is not named. Job prices: Fixr roof repair (updated 2026-01-21), roof replacement (2026-02-04), handyman
// (2025-01-30), garage door repair (2025-01-31), garage door installation (2025-01-31). California handyperson limit:
// CSLB licensing page (under $1,000 total, no permit, no splitting jobs).
// Left out (could not verify): which US states license roofers, any figure on how many profile calls are spam, any
// Google page saying garage door Business Profiles get extra verification (the Advanced Verification rule found is for
// Google Ads and Local Services only, and is described that way).
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google sources (read 2026-12-01)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const G_AREA = (t = "Google's service area help page") => A("https://support.google.com/business/answer/9157481", t);
const G_POSTS = (t = "Google's help page on posts") => A("https://support.google.com/business/answer/7342169", t);
const G_PERF = (t = "the Performance report") => A("https://support.google.com/business/answer/9918094", t);
const G_PHOTOS = (t = "Google's photo guidelines") => A("https://support.google.com/business/answer/6103862", t);
const G_SERVICES = (t = "Google's services help page") => A("https://support.google.com/business/answer/9455399", t);
const G_INFO = (t = "Google's business information rules") => A("https://support.google.com/business/answer/3039617", t);
const G_PHONE = (t = "Google's contact info page") => A("https://support.google.com/business/answer/16750496", t);
const G_BOOK = (t = "Google's booking links page") => A("https://support.google.com/business/answer/6218037", t);
const G_RANK = (t = "Google's help page on local ranking") => A("https://support.google.com/business/answer/7091", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const CHAT_GONE = (t = "Google turned off chat and call history on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const G_AV = (t = "Google's Advanced Verification policy") => A("https://support.google.com/adspolicy/answer/7167922?hl=en", t);
const CATS = (t = "a current list of Google's categories") => A("https://daltonluka.com/blog/google-my-business-categories", t);

// Job prices (read 2026-12-01)
const FIXR_ROOF_REPAIR = (t) => A("https://www.fixr.com/costs/repair-roof", t);
const FIXR_ROOF_REPLACE = (t) => A("https://www.fixr.com/costs/roof-replacement", t);
const FIXR_HANDY = (t = "Fixr's handyman cost guide") => A("https://www.fixr.com/costs/handyman", t);
const FIXR_GD_REPAIR = (t) => A("https://www.fixr.com/costs/garage-door-repair", t);
const FIXR_GD_INSTALL = (t) => A("https://www.fixr.com/costs/install-garage-door", t);
const CSLB = (t = "California's contractor board") => A("https://cslb.ca.gov/contractors/applicants/Contractors_License/No_Exam_Application/Before_Applying_For_License.aspx", t);

// Shared closing line (OWNER-FACTS.md: GBP lead magnet wording)
const VERIFY_OFFER = `If your profile is stuck unverified, suspended or claimed by someone else, call (332) 333-1008 and we'll help on a free call: get verified for free in under 3 days. Google makes the final decision, and we'll tell you honestly what we see.`;

export const guidesTr7 = [
  // ---------------------------------------------------------------- 1. Roofers
  {
    slug: "google-business-profile-for-roofers",
    path: "/guides/google-business-profile-for-roofers",
    title: "Google Business Profile for Roofers: Storm-Proof Setup Guide",
    description: "Google Business Profile for roofers: verification, the Roofing contractor category, services, storm-season posts, photos, review math and suspension traps.",
    h1: "Google Business Profile for roofers: a setup checklist you can finish this week",
    lede: "A roofer's Google Business Profile needs five things right: verified under your real company name, \"Roofing contractor\" as the primary category, every roof job listed as a service, a hidden address with honest service areas, and a steady run of photos and reviews from real local roofs. Below is the checklist, the storm-season traps that get roofing profiles suspended, and the math to see what one profile call is worth to you.",
    eyebrow: "Roofing", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want a second pair of eyes on your roofing profile?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile with whatever method Google offers, use the name on your trucks and contracts, pick "Roofing contractor" as primary, list repair, replacement, inspections, storm damage and each roof type as services, hide your address and set up to 20 real service areas, post within days of every storm, add drone and tear-off photos every month, and ask every customer for a Google review at the final walkthrough. Then check how many calls the profile sends and what they're worth, using the math below.</p></div>

<p>A Google Business Profile for roofers is the free listing that shows up when a homeowner searches "roofer near me" or "roof leak repair" and sees the map. For most roofing companies it's one of the cheapest sources of inspections they have. This page is the setup itself, as a checklist. How Google decides who ranks is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps for roofers")}, and if you'd rather hand the whole thing off, that's ${A("/marketing/roofing/google-business-profile", "Google Business Profile management for roofing companies")}.</p>

<h2>What is one call from your roofing profile worth?</h2>
<p>Start here, because it tells you how much time this deserves. Open your profile, go to ${G_PERF()} and look at "Calls". Google counts each tap on the call button. Not every tap is a new roof: some are existing customers, suppliers and sales pitches. Here's a worked example with the assumptions spelled out. Swap in your own numbers.</p>
<table>
<thead><tr><th>Step</th><th>Example number</th><th>Your number</th></tr></thead>
<tbody>
<tr><td>Call taps from the profile in a normal month</td><td>40</td><td></td></tr>
<tr><td>Share that are real new leads (assumption)</td><td>50% = 20 leads</td><td></td></tr>
<tr><td>Share you inspect and sell (assumption)</td><td>35% = 7 jobs</td><td></td></tr>
<tr><td>Job mix (assumption)</td><td>5 repairs, 2 replacements</td><td></td></tr>
<tr><td>Revenue at Fixr's national averages</td><td>5 × $1,150 + 2 × $10,000 = $25,750</td><td></td></tr>
<tr><td>Revenue per call tap</td><td>$25,750 ÷ 40 ≈ $644</td><td></td></tr>
</tbody>
</table>
<p>The prices come from Fixr: ${FIXR_ROOF_REPAIR("roof repair averages about $1,150")} (mostly $400 to $1,900, updated January 2026) and ${FIXR_ROOF_REPLACE("a replacement about $10,000")} (mostly $7,500 to $14,000, updated February 2026). Your market and your roofs will differ, so use your own average ticket. The point holds either way: in roofing, two replacements make the month, so a missed call off the profile is expensive. If calls ring out during tear-offs, see ${A("/guides/roofing-answering-service-cost", "what an answering service costs a roofing company")}.</p>

<h2>How do roofers get verified on Google?</h2>
<p>Google picks the method for you: phone or text, email, a live video call, a recorded video, or a postcard (${G_VERIFY()}), and you can't change it. If a recorded video is on offer, Google recommends taking it. Per ${G_VIDEO()}, it must be at least 30 seconds, one unedited take, shot live on your phone, and review can take up to 5 business days. For a roofing company, film in this order:</p>
<ol>
<li>A street sign or landmark near the business address on the profile.</li>
<li>Your branded truck or trailer, then you unlocking it.</li>
<li>Ladders, harnesses, a coil nailer, bundles of shingles: the tools of the trade.</li>
<li>An invoice, business license or utility bill with the same business name as the profile.</li>
</ol>
<p>Keep other people's faces and any tax or bank numbers out of frame. Plan the route before you hit record, because it has to be one continuous take with no cuts.</p>

<h2>Which category and services should a roofing company use?</h2>
<p>Primary category: "Roofing contractor". Add secondary categories only for work you sell every month. The ones we confirmed on ${CATS()} that fit roofers: "Siding contractor", "Gutter service" (installs and repairs) and "Gutter cleaning service". There's no separate Google category for metal roofing, roof repair or storm damage, so those go in Services.</p>
<p>Services are where roofers win the specific searches. Google lets you add custom services with a description and optional price, but names can't include prices or phone numbers (${G_SERVICES()}). A solid roofing list:</p>
<ul>
<li>Roof repair, roof leak repair, emergency tarping</li>
<li>Roof replacement, re-roofing, tear-off</li>
<li>Roof inspections, storm and hail damage inspections, insurance claim help</li>
<li>Asphalt shingle, metal, flat roofs (TPO, modified bitumen), tile if you install it</li>
<li>Skylight repair, flashing and chimney flashing, ventilation, gutters</li>
</ul>
<p>Write one or two plain sentences per service: what it is, roughly how long it takes, whether you handle the insurance paperwork. Homeowners comparing roofers read these.</p>

<h2>Service area, name and hours: where roofing profiles get in trouble</h2>
<p>If customers don't come to your office, remove the address and set service areas instead. Google allows up to 20 cities or ZIP codes, no radius, and the whole area shouldn't stretch past about 2 hours' drive (${G_AREA()}). List the towns where you want roofs, not every town you'd drive to after a hailstorm.</p>
<p>Your business name must match what's on your trucks, website and contracts. ${G_GUIDE()} ban service descriptions, locations and taglines in the name and say extra words can lead to suspension. "Summit Roofing" is fine. "Summit Roofing - Free Roof Inspections Denver" is not.</p>
<p>Hours: only claim 24 hours if someone actually answers at 2 a.m. and can send a tarp crew. Otherwise list your real office hours and add special hours when you staff phones through a storm week.</p>

<h3>The storm-chaser traps</h3>
<p>After a big storm, out-of-town crews flood the map, and these are the shortcuts that put a real local roofer's profile at risk too:</p>
<ul>
<li><strong>A second profile in a storm-hit town.</strong> Google wants one profile per business, and a rented mailbox or unstaffed "office" isn't eligible (${G_GUIDE("the same guidelines")}).</li>
<li><strong>A virtual office or P.O. box as your address.</strong> P.O. boxes and remote mailboxes aren't accepted, and a rented address you don't work from isn't eligible. A service-area business can only list an office that's staffed during business hours.</li>
<li><strong>Renaming mid-season.</strong> Changing your name after verification may mean verifying again (${G_INFO()}), so don't do it in April.</li>
<li><strong>Buying reviews or offering a discount for one.</strong> More below, but it's a fast way to lose reviews you earned.</li>
</ul>
<p>If it's already happened, start with ${A("/guides/google-business-profile-suspended", "what to do when your profile is suspended")}.</p>

<h2>Photos and posts that sell roofs</h2>
<p>Google wants real, in-focus photos with no heavy filters: JPG or PNG, at least 720 pixels for best results, and videos up to 30 seconds (${G_PHOTOS()}). For roofers the photos that do the selling are:</p>
<ul>
<li>Drone or ladder shots of the finished roof, same angle as a "before".</li>
<li>Tear-off photos showing the rotted decking you replaced. That's proof the job was done right underneath.</li>
<li>The crew in harnesses, the dumpster and the magnet sweep. Homeowners worry about nails in the driveway.</li>
<li>Shingle color close-ups. People pick roofs by color, and in some neighborhoods the HOA has to approve it.</li>
</ul>
<p>Posts can be updates, offers with dates, or events, and they're archived after six months unless you set dates (${G_POSTS()}). Posts with a phone number may be rejected, so leave it out. A simple rhythm: one post a week in season, and one within days of any hail or wind event that names the area you're inspecting.</p>

<h2>Questions, description and the call button</h2>
<p>${QA_MAPS()} that Google is removing public Q&amp;A from Maps in favor of an AI "Ask" button. So put the answers into your 750-character description (${G_INFO("no URLs, and Google asks you to focus on the business rather than prices or sales")}) and your services: do you do repairs or only replacements, do you work with insurance adjusters, what warranty you give, which towns you cover.</p>
<p>The call button is the main event. You can add a primary number plus up to two more (${G_PHONE()}). Many shops put a call-tracking number as primary and the main line as an additional number, and tag the website link with UTM codes so profile visits show up in analytics. Chat and Google's call history are gone (${CHAT_GONE()}), so tracking is on you. How to set it up: ${A("/guides/call-tracking-for-contractors", "call tracking for contractors")}. If you book inspections online, add the booking link under Booking (${G_BOOK()}).</p>

<h2>How many reviews does a roofer need to compete?</h2>
<p>${G_RANK()} says more reviews and positive ratings can help local ranking, and homeowners read them before they let a crew on the roof. Do the gap math against the roofer at the top of your map:</p>
<ul>
<li><strong>Reviews to pass them:</strong> their count − yours + 1. They have 180, you have 62: you need 119.</li>
<li><strong>Five-star reviews to move your rating:</strong> 62 reviews at 4.6, target 4.8. Solve (4.6 × 62 + 5N) ÷ (62 + N) ≥ 4.8 and N = 62.</li>
<li><strong>Months to get there:</strong> say you finish 12 roofs a month and 40% of customers review when asked: about 5 a month, or roughly two years for 119.</li>
</ul>
<p>That's why roofers can't rely on new jobs alone: roofs last decades, so there's no repeat visit to ask at. The fastest lever is your past-customer list. Ask at the final walkthrough, once the yard's clean, then once more by text. You can't offer anything for a review, ask only happy customers, or tell people what to write (${G_POLICY()}). Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}, and see ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get Google reviews for roofers")} for word-for-word asks. Replying to every review, good and bad, is covered in ${A("/guides/roofing-review-management", "roofing review management")}.</p>

<h2>Your one-week roofing profile checklist</h2>
<ol>
<li>Day 1: confirm you own and can verify the profile; check the name matches your contracts.</li>
<li>Day 2: primary "Roofing contractor", secondary only if true, full services list with descriptions.</li>
<li>Day 3: hide the address, set service areas, set real hours.</li>
<li>Day 4: upload 15 to 20 real job photos; write the description.</li>
<li>Day 5: set up a tracking number and UTM link; add a booking link if you have one.</li>
<li>Day 6 and 7: text your last 12 months of customers for a review; write your first post.</li>
</ol>

<h2>Where we fit</h2>
<p>You can do everything on this page yourself in a few evenings, and plenty of roofers do. If you'd rather not, we manage roofing profiles (you own it, we manage it) and run Google review requests after every job; Presidential Roofing in Utah went from ${A("/results/presidential-roofing", "27 to 43 Google reviews in 20 days")}. Profile management costs {{PRICE:gbp}}. ${VERIFY_OFFER}</p>
`,
    faq: [
      ["What category should a roofer use on Google Business Profile?", "Use Roofing contractor as the primary category. Add Siding contractor, Gutter service or Gutter cleaning service only if you sell that work regularly. Metal roofing, roof repair and storm damage go in your services list, since Google has no separate categories for them."],
      ["Should a roofing company show its address on Google?", "Only if customers visit a staffed office. Most roofers should remove the address and set up to 20 service areas by city or ZIP code, staying within about 2 hours' drive of the base."],
      ["Can I make a Google Business Profile in a town I'm working in after a storm?", "No. Google allows one profile per business, and a rented mailbox or unstaffed office isn't eligible. Extra storm-town profiles are a common reason roofing listings get suspended."],
      ["Can I put Roofing and my city in my business name?", "Only if that is your real name on your trucks, website and contracts. Google's guidelines ban adding locations, services or taglines to the name, and doing it can get the profile suspended."],
      ["How many Google reviews does a roofer need?", "Enough to pass the roofer at the top of your map: their count minus yours plus one. Divide that by the reviews you get each month to see how long it takes. Asking past customers is the fastest way to close the gap."],
      ["How do I know how many calls my Google profile brings in?", "Open the Performance report in your Business Profile and look at Calls, which counts taps on the call button. For more detail, use a tracking number as the primary phone and tag your website link with UTM codes."],
    ],
  },

  // ---------------------------------------------------------------- 2. Handyman
  {
    slug: "google-business-profile-for-handyman",
    path: "/guides/google-business-profile-for-handyman",
    title: "Google Business Profile for Handyman Businesses: 2026 Guide",
    description: "Google Business Profile for handyman businesses: verify from home, pick the right category, list every small job, set hours, get reviews and avoid suspension.",
    h1: "Google Business Profile for handyman businesses: set it up right in a week",
    lede: "A handyman's Google Business Profile works when it's verified, uses Google's \"Handyman/Handywoman/Handyperson\" category, lists every small job people actually search for, hides your home address and shows the towns you serve. Then real before-and-after photos and a review request after every visit do the rest. Here's the checklist, what a profile call is worth on small tickets, and the traps that cost one-truck handymen their listing.",
    eyebrow: "Handyman", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want someone to check your handyman profile?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify from home with a video if Google asks, use your real business name, pick "Handyman/Handywoman/Handyperson" as primary, list 20 or more specific jobs (TV mounting, drywall patch, door repair, furniture assembly), remove your home address and set service areas, list the hours you answer the phone, post before-and-after photos every week or two, and ask every customer for a Google review before you pack up. Handyman tickets are small, so the profile pays off through volume and repeat customers.</p></div>

<p>Setting up a Google Business Profile for a handyman business is mostly about being specific. People rarely search "handyman" and stop there. They search "TV mounting near me", "drywall repair", "fix sticking door" or "handyman for small jobs", and Google shows the profiles that clearly do that work nearby. This guide is the profile setup itself. For the ranking side, read ${A("/guides/google-maps-marketing-for-handyman", "Google Maps marketing for handymen")}; for a done-for-you option, see ${A("/marketing/handyman/google-business-profile", "Google Business Profile management for handymen")}.</p>

<h2>What is a call from your handyman profile worth?</h2>
<p>Handyman work is the opposite of roofing: lots of small jobs, and the same customers call back with the next item on the list. That changes the math. Open ${G_PERF()} and note "Calls", the number of taps on your call button. Then fill in your own numbers below. The example uses stated assumptions.</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Your number</th></tr></thead>
<tbody>
<tr><td>Call taps from the profile per month</td><td>50</td><td></td></tr>
<tr><td>Real new leads (assumption: 60%)</td><td>30</td><td></td></tr>
<tr><td>Booked (assumption: 60%)</td><td>18 jobs</td><td></td></tr>
<tr><td>First-job revenue at $300 average</td><td>$5,400</td><td></td></tr>
<tr><td>If each new customer books 2 more jobs over the next few years (assumption)</td><td>$16,200 lifetime from one month of calls</td><td></td></tr>
<tr><td>Lifetime value per call tap</td><td>$16,200 ÷ 50 = $324</td><td></td></tr>
</tbody>
</table>
<p>The $300 comes from ${FIXR_HANDY()}: a national average job of about $300, mostly $150 to $600, with $130 the most common minimum charge (updated January 2025). Your mix will differ. If you mostly do $150 punch-list visits, use $150. The lesson for a one-truck handyman: a missed call isn't one small job lost, it's a customer who'd have kept calling you. If you can't pick up on a ladder, compare options in ${A("/guides/handyman-answering-service-cost", "handyman answering service cost")}.</p>

<h2>Can a handyman verify a Google Business Profile from home?</h2>
<p>Yes. Most handymen work from home, and that's fine: you verify at your home address, then hide it. Google chooses the method, which may be phone, text, email, a live video call, a recorded video or a postcard (${G_VERIFY()}). If you get the recorded video, ${G_VIDEO()} asks for at least 30 seconds in one unedited take shot on your phone. For a handyman that means:</p>
<ul>
<li>A street sign near your home so Google can match the location.</li>
<li>Your van or truck (branded if you have it), and you unlocking it.</li>
<li>Your tool bags, drill, stud finder, ladder: proof you do the work.</li>
<li>A business license, invoice or utility bill in the business name.</li>
</ul>
<p>Don't film family members' faces or any ID numbers. More on working from home in ${A("/guides/google-business-profile-home-based-business", "Google Business Profile for a home-based business")}.</p>

<h2>Which category should a handyman pick?</h2>
<p>Google's category is "Handyman/Handywoman/Handyperson". Make it primary. Secondary categories only make sense for work that's a real share of your income. Ones we confirmed on ${CATS()}: "Carpenter", "Dry wall contractor", "Painter", "Deck builder". A handyman who paints two rooms a year shouldn't add "Painter". It pulls you into searches for whole-house repaints you don't want.</p>

<h3>The services list does the heavy lifting</h3>
<p>Google lets you add custom services with a short description and an optional price (${G_SERVICES()}). Write them the way customers search:</p>
<ul>
<li><strong>Mounting and assembly:</strong> TV mounting, shelf and mirror hanging, curtain rods, furniture assembly.</li>
<li><strong>Repairs:</strong> drywall patch and repair, door repair and adjustment, cabinet hinge fixes, caulking and grout, fence board repair.</li>
<li><strong>Small installs:</strong> light fixture swap, ceiling fan, faucet, toilet, garbage disposal, smart doorbell, grab bars.</li>
<li><strong>Bigger visits:</strong> punch lists for home sales, rental turnovers, honey-do lists, small deck repairs.</li>
</ul>
<p>Only list what you can legally do where you work. Licensing rules differ by state. In California, for example, ${CSLB()} says work without a license must total under $1,000 in labor and materials, need no building permit, and use no employees, and a bigger project can't be split into smaller jobs to stay under. If your state draws the line at electrical or plumbing, leave those off. A price in the service's price field is fine if you want to show your minimum; for the description, Google asks you to focus on the business rather than prices or sales (${G_INFO()}).</p>

<h2>Service area, name and hours for a handyman</h2>
<p>Remove your home address and add service areas: up to 20 cities or ZIP codes, no radius, within about 2 hours' drive (${G_AREA()}). For a handyman, 2 hours is far too wide. Most small jobs don't pay for more than 30 or 40 minutes of driving each way, so list the towns where you'd happily take a one-hour job.</p>
<p>Your name is the one on your van and invoices. "Dave's Home Repair" is fine. "Dave's Handyman Services - TV Mounting Boise" adds services and a location, which ${G_GUIDE()} ban and which can lead to suspension.</p>
<p>Hours: list the hours you answer and book, not "24 hours". Handyman work is almost never an emergency, and a customer who calls at 9 p.m. and gets voicemail may simply call the next profile.</p>

<h3>Traps that cost handymen their profile</h3>
<ul>
<li><strong>Two profiles.</strong> One for "handyman", one for "painting" under a different name. Google wants one profile per business (${G_GUIDE("guidelines")}).</li>
<li><strong>Moving house in your busy season.</strong> If the verified address changes, Google says you must verify again (${G_INFO()}), so update it in a slow week rather than mid-spring.</li>
<li><strong>Reviews from family or a helper you pay.</strong> Google bans reviews from people with a conflict of interest, including relatives and current or former employees (${G_POLICY()}).</li>
</ul>

<h2>Photos and posts that get handyman calls</h2>
<p>Use real photos, in focus, no heavy filters (${G_PHOTOS()}). For a handyman, small before-and-afters do the selling, because customers are trying to picture their own problem fixed:</p>
<ul>
<li>A hole in drywall, then the patched and painted wall.</li>
<li>A TV mounted with the wires hidden.</li>
<li>A door that wouldn't latch, now flush, with the new strike plate.</li>
<li>You, your van and your drop cloths. Many customers want to see who's coming into the house before they book.</li>
</ul>
<p>Posts (updates, offers with dates, events) stay up for six months unless you set dates (${G_POSTS()}). Good handyman posts follow the calendar: spring screens and deck boards, summer ceiling fans, fall caulking and weatherstripping, holiday-season shelf and TV installs. One every week or two is plenty. Leave phone numbers out of posts; Google may reject them.</p>

<h2>Answers, description and the call button</h2>
<p>Public Q&amp;A is leaving Google Maps; ${QA_MAPS()} that searchers now get an AI "Ask" button instead. So answer the common handyman questions in your 750-character description and services: Do you take small jobs? Do you have a minimum? Are you insured? Which towns? Do you bring materials? Our ${A("/tools/google-business-description-generator", "business description generator")} gives you a starting draft.</p>
<p>Make the call button reach you. You can list a primary number and up to two more (${G_PHONE()}); if you use a separate tracking number, put it as primary so you can count profile calls, and keep your cell as an additional number. Google's own chat and call history were turned off in 2024 (${CHAT_GONE()}). If you take bookings online, add the link under Booking (${G_BOOK()}).</p>

<h2>How many Google reviews does a handyman need?</h2>
<p>${G_RANK()} says more reviews and positive ratings can help local ranking. The good news for handymen: high job volume makes the gap close fast.</p>
<ul>
<li><strong>Reviews to pass the top handyman on your map:</strong> their count − yours + 1. They have 95, you have 23: 73 reviews.</li>
<li><strong>Raising your rating:</strong> 23 reviews at 4.3, target 4.7. Solve (4.3 × 23 + 5N) ÷ (23 + N) ≥ 4.7 and N = 31 five-star reviews.</li>
<li><strong>Time:</strong> say 60 jobs a month and 30% review when asked: 18 a month, so about 4 months to pass them.</li>
</ul>
<p>Ask in person before you leave, while they're looking at the fixed thing, then send the link by text that evening. Ask every customer the same way; Google bans selectively asking only happy ones and offering anything for a review (${G_POLICY()}). Try your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. Word-for-word scripts are in ${A("/guides/how-to-get-more-google-reviews-for-handyman", "how to get more Google reviews as a handyman")}, and replying to reviews is covered in ${A("/guides/handyman-review-management", "handyman review management")}.</p>

<h2>One-week handyman profile checklist</h2>
<ol>
<li>Confirm you can log in and the profile is verified.</li>
<li>Fix the name; set the primary category; add 20+ services with one-line descriptions.</li>
<li>Remove the home address; add the towns you really serve; set answer-the-phone hours.</li>
<li>Upload 10 before-and-after pairs and a photo of you with your van.</li>
<li>Write the description; add a tracking number or at least note your current call count.</li>
<li>Text your last 50 customers your review link; write one post.</li>
</ol>
<p>Want more ways to find work beyond the map? See ${A("/guides/handyman-marketing-ideas", "handyman marketing ideas")}.</p>

<h2>Where we fit</h2>
<p>Most of this is a weekend's work, and a solo handyman can absolutely do it alone. If you'd rather stay on the tools, we manage handyman profiles (you own it, we manage it), send Google review requests after each job, and text back missed calls so the next job doesn't go to someone else. Profile management costs {{PRICE:gbp}}. ${VERIFY_OFFER}</p>
`,
    faq: [
      ["What Google Business Profile category should a handyman use?", "Use Handyman/Handywoman/Handyperson as the primary category. Add Carpenter, Dry wall contractor, Painter or Deck builder only if that work is a real share of your jobs. List everything else as services."],
      ["Can I use my home address for my handyman Google profile?", "You can verify with it, then remove it from the profile so it isn't shown. Set service areas instead: up to 20 cities or ZIP codes within about 2 hours' drive."],
      ["Do I need a license to list services on my handyman profile?", "It depends on your state. In California, work without a license must total under $1,000 in labor and materials, need no building permit, use no employees and not be split into smaller jobs. Only list work you can legally do where you operate."],
      ["Should a handyman list prices on Google?", "You can add a price to an individual service if you want to show a minimum or a starting price. For the business description, Google asks you to focus on the business rather than prices or sales."],
      ["How many reviews does a handyman need on Google?", "Enough to pass the top handyman in your area: their count minus yours plus one. Because handymen do many small jobs, asking every customer can close that gap in a few months."],
      ["Does Google Business Profile still have Q&A for handymen?", "Public Q&A is being removed from Google Maps in favor of an AI Ask button. Put answers about minimums, insurance, towns and small jobs in your description and services instead."],
    ],
  },

  // ---------------------------------------------------------------- 3. Garage door
  {
    slug: "google-business-profile-for-garage-door-companies",
    path: "/guides/google-business-profile-for-garage-door-companies",
    title: "Google Business Profile for Garage Door Companies: Checklist",
    description: "Google Business Profile for garage door companies: verify, pick the right category, list every repair, avoid lead-gen suspension traps and track calls.",
    h1: "Google Business Profile for garage door companies: a clean-profile checklist",
    lede: "A garage door company's Google Business Profile has to do two jobs: match urgent searches like \"broken garage door spring\" and look unmistakably real in a category crowded with lead-gen listings. That means verifying with real proof, \"Garage door supplier\" as the category in most cases, every repair listed as a service, honest hours, and photos of your own trucks and techs. Here's the checklist and the math on what each profile call is worth.",
    eyebrow: "Garage door", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your garage door profile checked?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify with real proof (a branded truck, a stocked spring rack, an invoice in your name), use the name on your trucks, pick "Garage door supplier" as the primary category unless Google offers a closer match, list springs, cables, openers, off-track doors and new doors as services, hide your address and set honest service areas, only claim 24 hours if someone answers, add photos of your own techs every month, and track the calls. Garage door search results are crowded with lead-gen listings, so a profile that is plainly real and plainly by the rules is your edge.</p></div>

<p>A Google Business Profile for garage door companies is often where most new repair calls start. Homeowners with a car stuck in the garage don't browse; they search, look at the map and call. This page is about the profile itself, as a checklist you can work through this week. How Google ranks garage door listings is in ${A("/guides/how-to-rank-higher-on-google-maps-for-garage-door-companies", "how to rank higher on Google Maps for garage door companies")}, and the done-for-you version is ${A("/marketing/garage-door-repair/google-business-profile", "Google Business Profile management for garage door companies")}.</p>

<h2>What is one profile call worth to a garage door company?</h2>
<p>Garage door repair is mostly urgent, so callers book fast, and some repair visits turn into a new door. Open ${G_PERF()} and look at "Calls", which counts taps on your call button. Then work through this example. The assumptions are labeled; swap in your own.</p>
<table>
<thead><tr><th>Step</th><th>Example</th><th>Your number</th></tr></thead>
<tbody>
<tr><td>Call taps from the profile per month</td><td>120</td><td></td></tr>
<tr><td>Real new customers (assumption: 65%)</td><td>78</td><td></td></tr>
<tr><td>Booked (assumption: 70%, urgent calls book quickly)</td><td>55 repair visits</td><td></td></tr>
<tr><td>Repair revenue at $250 average</td><td>55 × $250 = $13,750</td><td></td></tr>
<tr><td>Visits that become a new door (assumption: 5 of 55) at $993</td><td>$4,965</td><td></td></tr>
<tr><td>Revenue per call tap</td><td>$18,715 ÷ 120 ≈ $156</td><td></td></tr>
</tbody>
</table>
<p>The prices are Fixr's national figures: ${FIXR_GD_REPAIR("garage door repair averages about $250")} (mostly $150 to $350, with torsion springs $200 to $350), and ${FIXR_GD_INSTALL("an installed door about $993")} (mostly $700 to $2,000), both updated January 2025. Your prices will differ; use your own average. Then plug your missed calls into the ${A("/tools/missed-call-calculator", "missed call calculator")}. A homeowner with a snapped spring calls the next listing within a minute, so the profile is only worth what you answer. If you can't answer while under a door, see ${A("/guides/garage-door-answering-service-cost", "garage door answering service cost")}.</p>

<h2>How do garage door companies get verified?</h2>
<p>Google chooses the method: phone, text, email, a live video call, a recorded video or a postcard (${G_VERIFY()}). Be ready to show real proof. A recorded video (rules on ${G_VIDEO()}) has to run 30 seconds or more in a single live, unedited take, and Google can take up to 5 business days to review it. If the first one isn't accepted, Google lists the reasons under "Review issues" in your profile, so fix those and film again. Film:</p>
<ol>
<li>The street sign or a landmark at the address you entered.</li>
<li>Your branded truck, and you unlocking it.</li>
<li>The inside: springs on the rack, cables, rollers, opener boxes, winding bars.</li>
<li>Your business license or an invoice with the same name as the profile.</li>
</ol>
<p>One thing people mix up: ${G_AV()} for garage door services in the US applies to Google Ads and Local Services advertisers. It's a separate process from verifying your Business Profile. Passing one doesn't pass the other.</p>

<h2>Which category and services fit a garage door company?</h2>
<p>We didn't find a "garage door repair" category on ${CATS()} (updated November 2026). "Garage door supplier" is the closest match and is what most repair companies use as primary, even though it says "supplier". Type "garage door" in the category box yourself, since Google adds and renames categories. Only add "Garage builder" if you actually build garages. Skip "Door supplier" and similar store categories unless you run a showroom customers walk into.</p>
<p>The category is broad, so your services do the matching. Google lets you add custom services with a description (${G_SERVICES()}). A good list:</p>
<ul>
<li>Broken spring replacement (torsion and extension), cable replacement, roller replacement</li>
<li>Off-track door repair, bent panel replacement, door won't close or reverses</li>
<li>Opener repair, opener installation, safety sensor alignment, keypad and remote programming</li>
<li>New garage door installation, insulated doors, commercial overhead doors if you do them</li>
<li>Tune-up and safety inspection</li>
</ul>
<p>Name the opener and door brands you install or service in the descriptions. Homeowners often search by the brand on their opener.</p>

<h2>Name, address and hours: the lead-gen traps to stay clear of</h2>
<p>Garage door is full of listings run by lead sellers: a keyword name, an address nobody works at, and calls sold to whoever pays. Google's name and address rules are what take those listings down, and a real company that looks like one can get caught too. Stay clear of:</p>
<ul>
<li><strong>Keywords in the name.</strong> "Precision Overhead" is a name. "24/7 Garage Door Repair Mesa" is a description plus a location, and ${G_GUIDE()} say extra words in the name can lead to suspension.</li>
<li><strong>Virtual offices and mailbox addresses.</strong> A rented mailbox or unstaffed office isn't eligible, and P.O. boxes aren't allowed.</li>
<li><strong>Extra profiles for nearby cities.</strong> One profile per business. Google allows a second profile only for a real second location with its own staff and its own service area (${G_GUIDE("same guidelines")}).</li>
<li><strong>"Open 24 hours" with nobody answering.</strong> If you run nights, staff the phone. If not, list real hours.</li>
<li><strong>Renaming or moving without care.</strong> A name change after verification may mean verifying again (${G_INFO()}).</li>
</ul>
<p>Most garage door companies work at the customer's home, so remove your address and add up to 20 cities or ZIP codes within about 2 hours' drive (${G_AREA()}). If your profile has already been pulled, start with ${A("/guides/google-business-profile-suspended", "how to fix a suspended Google Business Profile")}.</p>

<h2>Photos and posts that beat the fake listings</h2>
<p>Homeowners have learned to skip listings with stock photos. Google wants real, in-focus photos without heavy filters (${G_PHOTOS()}). The ones that work for garage door companies:</p>
<ul>
<li>Your techs, in uniform, working on a real door. A face makes you look like a company, not a call center.</li>
<li>Your trucks with the name visible, and the stocked shelves inside.</li>
<li>Before-and-after of new door installs from the street.</li>
<li>A broken spring next to the new one. It's what the customer is searching about.</li>
</ul>
<p>Posts (updates, dated offers, events) stay live for six months unless you set dates, and Google may reject ones with a phone number (${G_POSTS()}). Useful posts: a finished install in a named neighborhood, an opener upgrade with battery backup, a reminder to test the auto-reverse.</p>

<h2>Questions, description and call buttons</h2>
<p>${QA_MAPS()} that Google is replacing public Q&amp;A on Maps with an AI "Ask" button. So the answers belong in your 750-character description and your services: Do you do same-day spring repair? Do you charge a trip fee? Which opener brands? Commercial doors? Warranty on springs?</p>
<p>Garage door calls are short and urgent, so the number on the profile has to ring a phone someone answers, not a menu. Google allows a primary number plus two more (${G_PHONE()}). If you want to know which calls came from the profile, a dedicated tracking number in the primary slot does it, with your office line kept as a backup number. Google stopped keeping call history for you in 2024 (${CHAT_GONE()}), and the Calls figure only counts taps, not answered calls or booked jobs. Compare taps with the calls your phone system logs; the gap is your missed calls. Setup steps: ${A("/guides/call-tracking-for-contractors", "call tracking for contractors")}. If you take online bookings, add the link under Booking (${G_BOOK()}).</p>

<h2>How many reviews does a garage door company need?</h2>
<p>${G_RANK()} says more reviews and positive ratings can help local ranking. Because repair companies run several calls a day, the leader in a busy metro can carry hundreds of reviews. Look up the top three in your own map pack before you set a goal. The math:</p>
<ul>
<li><strong>Reviews to pass the leader:</strong> their count − yours + 1. They have 640, you have 210: 431.</li>
<li><strong>Raising your rating:</strong> 210 reviews at 4.7, target 4.9. Solve (4.7 × 210 + 5N) ÷ (210 + N) ≥ 4.9 and N = 420. Near the top, every tenth of a star costs a lot of reviews.</li>
<li><strong>Time:</strong> say 2 trucks doing 4 calls a day, 22 days a month: 176 jobs. If 25% review when asked, that's 44 a month, about 10 months to pass 431.</li>
</ul>
<p>Ask while the door is running quietly again and the customer is standing there. Ask every customer; Google bans asking only happy ones, offering anything, and telling people what to write (${G_POLICY()}). Run your numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. Scripts by job type are in ${A("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "how to get Google reviews for garage door companies")}, and protecting your listing from copycats is in ${A("/guides/garage-door-reputation-management", "garage door reputation management")}.</p>

<h2>One-week garage door profile checklist</h2>
<ol>
<li>Check ownership, verification status and that the name matches your trucks.</li>
<li>Set the category; add every repair and install as a service with brands.</li>
<li>Remove the address if customers don't visit; set real service areas and hours.</li>
<li>Upload photos of techs, trucks, installs; write the description.</li>
<li>Set up a tracking number and UTM link; write down this month's Calls figure.</li>
<li>Text your last 90 days of customers your review link; publish one post.</li>
</ol>

<h2>Where we fit</h2>
<p>An organized office manager can do all of this, and if you have one, have them start today. If you don't, we manage garage door profiles (you own it, we manage it), keep them inside Google's rules, and send a Google review request after every job. Profile management costs {{PRICE:gbp}}. ${VERIFY_OFFER}</p>
`,
    faq: [
      ["What Google category should a garage door company use?", "Most garage door repair companies use Garage door supplier as the primary category, because we found no separate garage door repair category. Type garage door in the category box to check what Google offers today, and list each repair as a service."],
      ["Why do garage door Google profiles get suspended?", "Usually for keywords or a city in the business name, a virtual office or mailbox address, extra profiles for nearby cities, or details that don't match real-world proof. Because the category is crowded with lead-gen listings, make sure every detail matches your trucks, invoices and license."],
      ["Is Google's Advanced Verification the same as verifying my Business Profile?", "No. Advanced Verification for garage door services in the US applies to Google Ads and Local Services advertisers. Verifying your Business Profile is a separate process, and passing one doesn't pass the other."],
      ["Can a garage door company list 24-hour service on Google?", "Only if someone actually answers and can send a tech at night. If not, list your real hours and add special hours for holidays or busy weeks."],
      ["How many Google reviews does a garage door company need?", "Enough to pass the top listing near you: their count minus yours plus one. At high job volume, asking every customer can close a gap of a few hundred reviews in under a year."],
      ["How can I track calls from my garage door Google profile?", "The Performance report shows Calls, which counts taps on the call button, not answered calls. Put a dedicated tracking number in the primary phone slot, keep your office line as a backup number, and compare the taps with the calls your phone system logged to see how many you missed."],
    ],
  },
];
