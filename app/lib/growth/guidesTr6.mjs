// "Google Business Profile for <trade>" guides, family 3 (added 2026-12-01 from Google Search Console, all 0 clicks).
// Queries and intent:
// 1. google-business-profile-for-electricians: "google business profile for electricians" 46 impressions. Intent: an
//    electrical contractor wants a setup and optimization checklist for the profile itself (verification, categories,
//    services, name/hours rules, photos, reviews, call tracking) and what the profile's calls are worth.
// 2. google-business-profile-for-plumbers: "google business profile for plumbers" 25. Intent: same, for a plumbing shop
//    whose work is mostly emergencies, with the 24/7 and fake-listing traps plumbers hit.
// 3. google-business-profile-for-hvac-companies: "google business profile for hvac", "google my business for hvac".
//    Intent: same, for an HVAC company with seasonal spikes, maintenance plans and replacement shoppers.
// These are profile checklists. Ranking lives in /guides/how-to-rank-higher-on-google-maps-for-<trade>; the done-for-you
// service lives in /marketing/<trade>/google-business-profile; suspensions in /guides/google-business-profile-suspended-*.
//
// Sources read 2026-12-01: Google Business Profile help: guidelines (3038177), local ranking (7091), service areas
// (9157481), video verification (14271705), business information incl. 750-character description (3039617), services
// (9455399), posts (7342169), performance and insights (9918094), local business links / booking (6218037), chat and call
// history discontinued July 31, 2024 (14919062); Google's prohibited and restricted content policy (7400114); Search
// Engine Roundtable, Dec 15, 2025, on Maps Q&A being replaced by the "Ask" feature; CallRail's blog on tracking numbers in
// a Business Profile; Fixr cost guides (electrician, updated 2025-01-31; emergency plumbing, 2026-10-31; gas water heater,
// 2026-01-30; AC repair, 2026-01-29; AC installation, 2026-01-28); EPA Section 608 technician certification page.
// 9to5Google (Nov 4, 2021) on the Google My Business rename, as already cited in guidesGsc3.mjs.
// Category names come from guides18.mjs (checked against PlePer's US list, Nov 2026); readers are told to confirm in the
// category box. No generator, EV charger, water heater or sewer category is named because none was verified.
// Left out (could not verify): how many calls a "typical" profile gets, any click-share or ranking statistic, Local
// Services Ads eligibility, specific manufacturer dealer programs.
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
const CALL_HIST = (t = "Google turned off call history in the profile on July 31, 2024") => A("https://support.google.com/business/answer/14919062", t);
const POLICY = (t = "Google's review content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const CALLRAIL = (t = "CallRail's guide to tracking numbers on a Business Profile") => A("https://www.callrail.com/blog/call-tracking-google-my-business", t);
const PLEPER = (t = "PlePer's list of Google categories") => A("https://pleper.com/index.php?do=tools&sdo=gmb_categories&go=1&lang=en&country=us", t);
const GMB_RENAME = (t = "renamed in November 2021") => A("https://9to5google.com/2021/11/04/google-business-profile/", t);

// Cost guides (read 2026-12-01)
const FIXR_ELEC = (t = "Fixr's electrician cost guide") => A("https://www.fixr.com/costs/electrician", t);
const FIXR_PLUMB = (t = "Fixr's emergency plumbing cost guide") => A("https://www.fixr.com/articles/emergency-plumbing-costs-an-in-depth-guide-to-repairs-and-insurance", t);
const FIXR_WH = (t = "Fixr's gas water heater guide") => A("https://www.fixr.com/costs/gas-water-heater", t);
const FIXR_ACR = (t = "Fixr's AC repair cost guide") => A("https://www.fixr.com/costs/air-conditioner-repair", t);
const FIXR_ACI = (t = "Fixr's AC installation guide") => A("https://www.fixr.com/costs/air-conditioner-installation", t);
const EPA608 = (t = "EPA Section 608 certification") => A("https://www.epa.gov/section608/section-608-technician-certification-0", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const VERIFY_LINE = `If your profile is stuck unverified, suspended or claimed by someone else, call ${PHONE} and we'll help on a free call: <strong>get verified for free in under 3 days</strong>. Google makes the final decision, so we won't promise more than that.`;

export const guidesTr6 = [
  // ---------------------------------------------------------------- 1. ELECTRICIANS
  {
    slug: "google-business-profile-for-electricians",
    path: "/guides/google-business-profile-for-electricians",
    title: "Google Business Profile for Electricians: 2026 Setup Guide",
    description: "Google Business Profile for electricians: verification, the right categories, services from panel upgrades to EV chargers, photos, reviews and call tracking.",
    h1: "Google Business Profile for electricians: a setup checklist you can finish this week",
    lede: "A Google Business Profile for electricians works best when it looks like exactly what you are: one licensed shop, under the name on your truck, with \"Electrician\" as the main category and every job you want listed as a service. Hide your address if customers don't come to you, show real panel and EV charger photos, and ask every customer for a review. Here's the checklist, plus the math on what those profile calls are worth.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want an electrician's profile set up and kept up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> verify the profile (video verification is common for home-based shops), use your real trade name, pick "Electrician" as the primary category, list panel upgrades, EV chargers, generators and troubleshooting as separate services, hide your address, set the towns you really pull permits in, post real photos of finished work, ask every customer for a Google review, and put a tracking number on the profile so you know what it brings in.</p></div>

<p>Your Google Business Profile is the free listing that shows in the map when someone searches "electrician near me". It has to serve two callers: the one with half the house dark and a breaker that won't reset, who calls the first decent profile, and the one planning a panel upgrade or EV charger, who reads reviews for a week first.</p>
<p>This page sets up the profile itself. To climb the map once it's complete, see our guide to ${A("/guides/how-to-rank-higher-on-google-maps-for-electricians", "ranking higher on Google Maps for electricians")} covers that next step.</p>

<h2>What is a call from your Google profile worth to an electrician?</h2>
<p>${FIXR_ELEC()} (last updated January 2025) puts a typical electrician visit at $176 to $327 and an electrical panel replacement at $1,325 to $2,466. Prices vary a lot by city and job, so use your own average ticket in the table below.</p>
<table>
<thead><tr><th>Step</th><th>Example (swap in your numbers)</th></tr></thead>
<tbody>
<tr><td>Calls from the profile per month (Performance tab, "Calls")</td><td>30</td></tr>
<tr><td>Share that are real jobs (not sales calls or wrong numbers)</td><td>2 in 3, so 20</td></tr>
<tr><td>Share you book</td><td>60%, so 12 jobs</td></tr>
<tr><td>Job mix and value</td><td>10 service calls at $250 + 2 panel-size jobs at $1,800 = $6,100</td></tr>
<tr><td>Value of one profile call</td><td>$6,100 / 30 = about $203</td></tr>
<tr><td>If you miss 1 call in 5</td><td>6 calls x $203 = about $1,220 a month walking to the next electrician</td></tr>
</tbody>
</table>
<p>Two notes. ${PERF("Google's performance page")} counts a call as a tap on the profile's call button, so people who copy your number and dial it aren't in that figure; your real number is probably higher. And realtors and property managers who find you this way send repeat work, which this table leaves out. Run your own numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}.</p>

<h2>Step 1: get verified, and what to film for video verification</h2>
<p>An unverified profile doesn't show on the map, so nothing else matters until this is done. Most electricians who work from home get offered video verification. ${VIDEO()} asks a service-area business to show three things in one live clip:</p>
<ul>
<li><strong>Where you are:</strong> a street sign or landmark near your base address.</li>
<li><strong>That the business is real:</strong> your tools, equipment or branded shirts.</li>
<li><strong>That you run it:</strong> you unlocking your lettered van, or an invoice, permit or utility bill whose name matches the profile.</li>
</ul>
<p>The video has to be recorded live on your phone through the profile, unedited, with no breaks, and at least 30 seconds long. Keep tax and ID numbers and other people's faces out of frame. Google says review can take up to 5 business days.</p>
<p>The electrician-specific trap: your license may be under "Smith Electrical Contracting LLC" while your truck says "Bright Spark Electric". Whatever name is on the profile is the name your van, invoice and documents need to show in the video. Pick the name customers actually see and make the paperwork back it up.</p>

<h2>Which Google category should an electrician use?</h2>
<p>The primary category matters most. For almost every residential and light commercial shop it's "Electrician". Add secondary categories only for work you do every month. These names come from ${PLEPER()}; Google changes them, so confirm each one appears when you type it in your category box.</p>
<table>
<thead><tr><th>Your shop</th><th>Primary category</th><th>Secondary categories to consider</th></tr></thead>
<tbody>
<tr><td>Residential service and repair</td><td>Electrician</td><td>Electrical installation service</td></tr>
<tr><td>Lots of lighting work (recessed, landscape, holiday)</td><td>Electrician</td><td>Lighting contractor</td></tr>
<tr><td>Electrician who also installs solar</td><td>Electrician (or Solar energy system service if solar is most of your revenue)</td><td>The other one</td></tr></tbody>
</table>
<p>We didn't verify separate categories for generators, EV chargers or panel upgrades, so those belong in your services list. Don't add "General contractor" to catch remodel searches unless you're licensed and doing that work.</p>

<h2>The services list: write it the way homeowners describe the problem</h2>
<p>Homeowners rarely search "service entrance upgrade". They search "breaker keeps tripping" or "need 200 amp panel". Add each job as its own service, with one or two plain sentences:</p>
<ul>
<li><strong>Troubleshooting and repair:</strong> breaker keeps tripping, outlets or lights not working, partial power loss, flickering lights, burning smell from an outlet, storm damage.</li>
<li><strong>Upgrades:</strong> panel upgrade or replacement, 100 to 200 amp service upgrade, rewiring older homes, replacing outdated panels, GFCI and AFCI protection.</li>
<li><strong>Installs:</strong> EV charger installation, whole-home and portable generator hookups, recessed and under-cabinet lighting, ceiling fans, dedicated circuits for hot tubs, shops and kitchens.</li>
<li><strong>Safety and paperwork:</strong> electrical inspections for home sales, smoke and CO detector installation, code corrections after a home inspection.</li>
</ul>
<p>${SERVICES()} says custom service names can't include prices or phone numbers, and breaking that gets them rejected automatically. Put "free estimates" in the description, not in a service name.</p>

<h2>Name, address and hours: where electricians get into trouble</h2>
<ul>
<li><strong>Name:</strong> ${GUIDE()} say unnecessary information in the name isn't permitted and can lead to suspension. "Bright Spark Electric" is fine. "Bright Spark Electric - Panel Upgrades and EV Chargers Austin" is not.</li>
<li><strong>Address:</strong> if customers don't come to you, remove it from the profile. ${AREA("Google's service-area help")} says to do exactly that and list service areas instead.</li>
<li><strong>One profile:</strong> a generator or solar "division" that shares your truck, phone and address doesn't get its own listing.</li>
<li><strong>Hours:</strong> set "Open 24 hours" only if someone really answers at 2 a.m. If you take emergencies after hours by callback, list your normal hours and say so in the description.</li>
</ul>
<p>If one of these already got you flagged, the fix and the appeal steps are in ${A("/guides/google-business-profile-suspended-electrician", "our guide to a suspended electrician profile")}.</p>

<h2>Service area and description</h2>
<p>${AREA()} allows up to 20 service areas, and the whole area shouldn't stretch past about 2 hours of driving from your base. For an electrician the better limit is tighter: the towns where you pull permits and would send a truck for a $250 service call. A town you'd only visit for a full rewire fills your phone with calls you'll decline.</p>
<p>The description gets 750 characters and no links (${INFO("Google's rules")}). A plain example:</p>
<p><em>"Bright Spark Electric is a licensed electrical contractor serving homeowners in north Austin, Round Rock and Pflugerville since 2014. We handle breaker and outlet problems, panel and service upgrades, EV charger installation, generator hookups and lighting. Every job is done by a licensed electrician, permitted where required, and we clean up before we leave. Upfront pricing before work starts. Same-day service calls when we have openings."</em></p>

<h2>Photos that sell electrical work</h2>
<p>Electrical work hides behind walls, so your photos have to show the part customers can't judge on their own:</p>
<ul>
<li><strong>Panels with the cover off:</strong> neat, dressed wiring and a typed, labeled directory. Next to an old crowded panel, it explains why you cost more than the cheapest bid.</li>
<li><strong>EV chargers in place:</strong> the charger on the garage wall, the conduit run, the car plugged in.</li>
<li><strong>Lighting at dusk:</strong> recessed lights, under-cabinet strips or landscape lights turned on.</li>
<li><strong>Generator pads and transfer switches,</strong> with the install tidy and labeled.</li>
<li><strong>Your crew and your trucks,</strong> lettered with the same name as the profile.</li>
</ul>
<p>Add a few every month. Keep house numbers, license plates and customers' faces out of the shot.</p>

<h2>Posts and the "Ask" box</h2>
<p>${POSTS()} lists three post types: updates, offers and events. Posts older than 6 months are archived unless you set a date range, and a post with a phone number in it can be rejected if Google can't tie that number to your business. Post ideas that fit electrical work: generator hookups before storm season, EV charger installs when a new model is selling in your area, extra circuits before holiday lights go up, and a short story from a recent panel upgrade.</p>
<p>The public Q&amp;A list is mostly gone. ${QA_MAPS()} that Google replaced it with an AI "Ask" button that builds answers from the business's own answers and relevant reviews. So make sure the facts you'd want repeated (licensed, permits pulled, free estimates or not, EV charger brands you install) are written down on the profile, in your description and services, not just said on the phone.</p>

<h2>Reviews: how many does an electrician need?</h2>
<p>${RANK("Google says")} more reviews and positive ratings can help local ranking, and homeowners letting a stranger into their panel read them closely. Do the gap math instead of guessing. Say the top electrician in your map pack has 112 reviews and you have 38 at 4.6 stars:</p>
<ul>
<li><strong>Reviews to pass them:</strong> 112 - 38 + 1 = 75.</li>
<li><strong>To lift your rating to 4.8:</strong> (4.6 x 38 + 5N) / (38 + N) = 4.8, so N = 38 new five-star reviews.</li>
<li><strong>How long:</strong> if you finish 50 jobs a month and 1 in 4 customers leaves a review when asked, that's about 12 a month, so 75 / 12 = roughly 6 months.</li>
</ul>
<p>Run your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. The best moments to ask: when the lights come back on, the day the inspection passes, and the morning after the EV charges overnight for the first time. ${POLICY()} bans offering discounts or anything else for reviews, asking only the happy customers, and reviews from employees. The full asking system, with scripts, is in our ${A("/guides/how-to-get-more-google-reviews-for-electricians", "guide to getting Google reviews for electricians")}.</p>

<h2>Booking, call buttons and tracking what the profile brings in</h2>
<ul>
<li><strong>Booking:</strong> ${LINKS()} shows how to add a booking link under Edit profile. If your field software has an online booking page for estimates, put it there.</li>
<li><strong>Call history:</strong> ${CALL_HIST()}, so the Performance tab can count calls but can't tell you who called or whether you answered.</li>
<li><strong>A tracking number:</strong> ${CALLRAIL()} describes the usual setup: the tracking number as the primary phone and your real number as an additional phone, so your listings stay consistent. Our ${A("/guides/call-tracking-for-contractors", "call tracking guide for contractors")} walks through it.</li>
</ul>

<h2>Your checklist for this week</h2>
<table>
<thead><tr><th>Day</th><th>Task</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>Check verification; fix the name to match your truck; hide the address</td><td>20 min</td></tr>
<tr><td>Tuesday</td><td>Primary category "Electrician", secondaries you've earned, 15+ services with descriptions</td><td>45 min</td></tr>
<tr><td>Wednesday</td><td>Service area by town, honest hours, 750-character description, booking link</td><td>30 min</td></tr>
<tr><td>Thursday</td><td>Upload 10 real job photos and write your first post</td><td>30 min</td></tr>
<tr><td>Friday</td><td>Text a review link to last month's customers; write down your review gap</td><td>30 min</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and our ${A("/marketing/electricians/google-business-profile", "Google Business Profile management for electricians")} does this checklist for you every month: you own the profile, we manage it. It costs {{PRICE:gbp}}. ${VERIFY_LINE} If you'd rather do it yourself, everything above works without us.</p>
`,
    faq: [
      ["What category should an electrician use on Google Business Profile?", "\"Electrician\" as the primary category for almost every residential or light commercial shop. Add secondary categories like Electrical installation service or Lighting contractor only if you do that work often, and list panel upgrades, EV chargers and generators as services."],
      ["Should an electrician show their address on Google?", "Not if customers don't come to you. Google says that if you don't serve customers at your address, you should remove it and set service areas instead, up to 20 areas within about 2 hours of driving from the base."],
      ["Can I put Emergency or 24 Hour in my electrical company's Google name?", "No, unless it's truly your registered, real-world name. Google's guidelines say unnecessary information in the name isn't allowed and can lead to suspension. Set your hours to Open 24 hours only if someone really answers at night."],
      ["What should an electrician show in a Google video verification?", "One live, unedited clip of at least 30 seconds, recorded on your phone through the profile: a street sign or landmark near your base, your tools or branded gear, and proof you run the business, such as unlocking your lettered van or an invoice that matches the profile name."],
      ["How many Google reviews does an electrician need?", "Enough to pass the top company in your map pack: their review count minus yours, plus one. Divide that by the reviews you get each month (jobs times the share who review when asked) to see how many months it will take."],
      ["How do I know how many calls my Google profile brings in?", "The Performance tab shows taps on the call button, but not who called or whether you answered. For that, put a call tracking number on the profile as the primary phone and keep your real number as an additional phone."],
    ],
  },

  // ---------------------------------------------------------------- 2. PLUMBERS
  {
    slug: "google-business-profile-for-plumbers",
    path: "/guides/google-business-profile-for-plumbers",
    title: "Google Business Profile for Plumbers: A Setup Checklist",
    description: "Google Business Profile for plumbers: verify, pick the right categories, list drain and water heater services, avoid the 24/7 name trap and track your calls.",
    h1: "Google Business Profile for plumbers: set it up for the 11 p.m. emergency and the planned job",
    lede: "For a plumber, a Google Business Profile has one main job: be the listing a homeowner with water on the floor trusts enough to call, then answer. That means \"Plumber\" as the primary category, drain, sewer and water heater work listed as services, your real name with nothing added, honest hours, and a steady stream of reviews. Here's the checklist, with the math on what each profile call is worth.",
    eyebrow: "Google Business Profile", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want your plumbing profile managed for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> get verified, keep the name exactly as it's registered (no "24/7" or city names), use "Plumber" as the primary category, add drainage, gas or septic categories only if you do that work, list every job as a service, hide your address, set a service area you can reach fast, set hours you can actually answer, post photos of clean installs, and ask every customer for a review the same day.</p></div>

<p>A Google Business Profile for plumbers isn't a brochure. Most plumbing calls start with a problem that can't wait: a backed-up sewer line, a water heater leaking into the garage, a pipe that burst in a cold snap. The homeowner searches "emergency plumber" or "plumber near me", looks at three listings on the map, and calls the one with good reviews that looks open. Planned work (repiping, water heater replacement, a remodel rough-in) also starts on the map, just with more reading first.</p>
<p>This guide is the setup checklist. Climbing the map once the profile is right is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-plumbers", "how to rank higher on Google Maps for plumbers")}.</p>

<h2>What does one call from your profile earn a plumber?</h2>
<p>${FIXR_PLUMB()} puts a typical emergency visit at $215 to $655, averaging $377, and ${FIXR_WH()} puts gas water heater replacement around $1,900 on average. Your prices will differ, so plug in your own.</p>
<table>
<thead><tr><th>Step</th><th>Example (use your numbers)</th></tr></thead>
<tbody>
<tr><td>Profile calls per month (Performance tab)</td><td>45</td></tr>
<tr><td>Real job requests</td><td>3 in 4, so about 34</td></tr>
<tr><td>Booked</td><td>65%, so about 22 jobs</td></tr>
<tr><td>Value</td><td>20 repairs at $350 + 2 water heaters at $1,900 = $10,800</td></tr>
<tr><td>Value per profile call</td><td>$10,800 / 45 = $240</td></tr>
<tr><td>Calls you miss after 6 p.m. (say 8 a month)</td><td>8 x $240 = $1,920 a month</td></tr>
</tbody>
</table>
<p>Plumbing calls don't wait for a callback. A homeowner with a flooding basement will dial the next listing within a minute. That's why the "missed after hours" row is often the biggest number on the page. If you want to see what covering those calls costs, our ${A("/guides/plumbing-answering-service-cost", "plumbing answering service cost guide")} does the minutes-times-rate math.</p>

<h2>How do plumbers get verified on Google?</h2>
<p>Most plumbers run a service-area business from a home or a small shop, and Google often offers video verification. ${VIDEO()} asks for one continuous, unedited clip of at least 30 seconds, recorded live through the profile on your phone, showing:</p>
<ol>
<li>A street sign or landmark at your base address. Not an empty lot.</li>
<li>Your equipment: the van with its shelving, a drain machine, a camera rig, branded shirts.</li>
<li>Proof you run it: unlocking the lettered van, or an invoice, permit or utility bill matching the profile name.</li>
</ol>
<p>Google says the review can take up to 5 business days. Plan the clip before you hit record: walk from the street sign to the van in one take. Don't film customers or anything showing tax or ID numbers.</p>

<h2>The right categories for a plumbing company</h2>
<p>Primary category: "Plumber". It completes the sentence "this business is a...". Then add only what you do regularly. These names were checked against ${PLEPER()}; type each in your category box to confirm it's still there.</p>
<table>
<thead><tr><th>If you also do...</th><th>Secondary category</th><th>Only if...</th></tr></thead>
<tbody>
<tr><td>Drain cleaning, hydro jetting, sewer lines</td><td>Drainage service</td><td>It's a real part of your weekly work</td></tr>
<tr><td>Gas lines, gas appliance hookups</td><td>Gas installation service</td><td>You're licensed for gas work where you operate</td></tr>
<tr><td>Septic pumping or repair</td><td>Septic system service</td><td>You own the truck and do it yourself</td></tr>
<tr><td>Drying and restoration after leaks</td><td>Water damage restoration service</td><td>You actually dry out and restore, not just fix the leak</td></tr>
</tbody>
</table>
<p>Water heaters, repiping, slab leaks and sewer camera inspections go in the services list. We didn't verify categories for them.</p>

<h2>Services plumbers should list (and how to describe them)</h2>
<p>Write each service the way a panicked homeowner would say it, then add a sentence about how you handle it:</p>
<ul>
<li><strong>Emergencies:</strong> burst pipe repair, leak detection, sewer backup, no hot water, overflowing toilet, main water line break.</li>
<li><strong>Drains and sewer:</strong> drain cleaning, main line clearing, hydro jetting, sewer camera inspection, sewer line repair and replacement.</li>
<li><strong>Water heaters:</strong> tank water heater repair and replacement, tankless installation, water heater flush.</li>
<li><strong>Fixtures and lines:</strong> toilet, faucet and garbage disposal repair and install, repiping, slab leak repair, sump pumps, water softeners, backflow testing.</li>
</ul>
<p>Example description for "Sewer camera inspection": "We run a camera through your main line and show you the video on the spot, so you see the root, break or belly before we quote a fix." ${SERVICES()} says custom service names can't include prices or phone numbers.</p>

<h2>The traps that get plumbing profiles suspended</h2>
<p>Plumbing is one of the trades fake lead-gen listings go after: in 2023 Google sued a group over fake profiles, and one example was a fake plumbing listing (<a href="https://www.searchenginejournal.com/google-lawsuit-rank-and-rent/489666/" rel="noopener">Search Engine Journal's report</a>). Anything that looks like a lead-gen setup can draw a closer look. Four habits cause most of the trouble:</p>
<ul>
<li><strong>"24/7" or a city in the name.</strong> ${GUIDE()} list hours and location details among the things you can't add to a business name. "Joe's Plumbing" stays "Joe's Plumbing".</li>
<li><strong>One listing per town or per service.</strong> One business gets one profile. Other towns go in the service area; drain cleaning goes in services.</li>
<li><strong>A mailbox or virtual office as the address.</strong> Use where you really work from, and hide it.</li>
<li><strong>A phone that rings a call center somewhere else.</strong> Google says the number must be under the business's direct control.</li>
</ul>
<p>Already suspended? Don't make a new profile. Follow ${A("/guides/google-business-profile-suspended-plumber", "our plumber's suspension fix guide")} instead.</p>

<h2>Hours, emergencies and service area</h2>
<p>Google lets you list "Open 24 hours". For a plumber, that's a promise. If a homeowner calls at 1 a.m. and gets voicemail, the next thing you'll see is a one-star review saying "says 24 hours, nobody answered". Pick one honest setup:</p>
<ul>
<li><strong>You or an on-call tech really answers all night:</strong> list 24 hours.</li>
<li><strong>A live answering service or AI takes the call and books or dispatches:</strong> 24 hours is fair if someone handles the emergency.</li>
<li><strong>You call back in the morning:</strong> list normal hours and add "after-hours emergency callbacks" to your description.</li>
</ul>
<p>Use special hours for holidays, so the profile doesn't say "open" on Christmas morning unless you are.</p>
<p>For the service area, ${AREA()} allows up to 20 areas within about 2 hours of driving. Emergency work argues for a tighter circle: if you can't get to a town in about an hour, a burst-pipe caller there will be unhappy before you arrive. Our guide to ${A("/guides/google-business-profile-service-area", "setting up a service area")} has the steps.</p>

<h2>Description, photos and posts</h2>
<p>The description has 750 characters and no links (${INFO("Google's business information help")}). Say who you serve, your license, what you do most, how fast you respond and how you price. If writing it is the hard part, our ${A("/tools/google-business-description-generator", "Google business description generator")} gives you a first draft to edit.</p>
<p>Photos that work for plumbers:</p>
<ul>
<li>A new water heater with clean venting, expansion tank and labeled shutoffs.</li>
<li>A still from a sewer camera showing the root intrusion, next to the cleared line.</li>
<li>Copper or PEX repipes, neatly strapped, before the drywall goes back.</li>
<li>Under-sink work with the cabinet cleaned out afterward.</li>
<li>Your van and techs in uniform. One gross "before" shot is plenty.</li>
</ul>
<p>${POSTS()} lets you share updates, offers and events; posts are archived after 6 months unless they have a date range. Plumbing post ideas follow the weather: protecting pipes before the first freeze, sump pump checks before spring rain, water heater flushes in fall, and what to do in the first five minutes of a leak (where the main shutoff is).</p>
<p>Public Q&amp;A has been replaced. ${QA_MAPS()} that an AI "Ask" button now answers from the business's own answers and relevant reviews, so spell out your service fee policy, licensing and emergency coverage in your description and services where it can find them.</p>

<h2>Reviews: the gap you need to close</h2>
<p>Plumbing reviews tend to talk about the same things: how fast you showed up, whether the price matched the quote, whether you explained the problem, and whether you left the bathroom clean. Ask for the review right after the water is back on or the drain is flowing, while relief is fresh.</p>
<p>The gap math, with example numbers: the top plumber in your map pack has 141 reviews; you have 64 at 4.3.</p>
<ul>
<li><strong>Reviews to pass them:</strong> 141 - 64 + 1 = 78.</li>
<li><strong>To reach 4.6:</strong> (4.3 x 64 + 5N) / (64 + N) = 4.6, so N = 48 new five-star reviews.</li>
<li><strong>Timeline:</strong> 80 jobs a month x 1 in 5 who review when asked = 16 a month, so 78 / 16 = about 5 months.</li>
</ul>
<p>Try your own numbers in the ${A("/tools/google-review-calculator", "Google review calculator")}. Stay inside ${POLICY()}: no discounts or gifts for reviews, no asking only the happy ones, no reviews from staff. Scripts and timing are in ${A("/guides/how-to-get-more-google-reviews-for-plumbers", "how to get more Google reviews for plumbers")}. Property managers and landlords are worth asking too: they call you over and over, and their reviews speak to the repeat work homeowners can't see.</p>

<h2>Booking links and knowing which calls came from Google</h2>
<p>Add a booking link for non-emergency work (water heater quotes, fixture installs) under Edit profile, as ${LINKS("Google's booking links help")} describes. Emergencies should still go to the phone.</p>
<p>The Performance tab shows calls, website clicks, directions and search terms (${PERF("Google's performance help")}). ${CALL_HIST()}, so you can't see which calls you missed there. ${CALLRAIL()} recommends the tracking number as the primary phone and your real number as an additional one, so a forwarding number won't cost you consistency. Add a text-back for any call that rings out, so the after-hours caller gets an answer even when you can't pick up.</p>

<h2>A week-one checklist for plumbers</h2>
<table>
<thead><tr><th>Task</th><th>Done when</th></tr></thead>
<tbody>
<tr><td>Verification</td><td>No "Get verified" prompt on the profile</td></tr>
<tr><td>Name</td><td>Matches your license and van, nothing added</td></tr>
<tr><td>Categories</td><td>Plumber + only the secondaries you do weekly</td></tr>
<tr><td>Services</td><td>Emergency, drain, water heater and fixture jobs, each described</td></tr>
<tr><td>Hours</td><td>Match who really answers at night; holidays set</td></tr>
<tr><td>Service area</td><td>Towns you can reach in about an hour</td></tr>
<tr><td>Photos and post</td><td>10 real photos, one post with a date range</td></tr>
<tr><td>Reviews</td><td>Review link texted to last month's customers; gap written down</td></tr>
</tbody>
</table>

<h2>Where we fit</h2>
<p>TableTurnerr is an owner-run marketing company that works with plumbers and other home-service shops. Our ${A("/marketing/plumbing/google-business-profile", "Google Business Profile management for plumbers")} handles the categories, services, weekly posts, photos and review replies; you keep ownership of the profile. It costs {{PRICE:gbp}}. ${VERIFY_LINE} Plenty of solo plumbers do all of this themselves in an evening a month, and that works fine.</p>
`,
    faq: [
      ["What category should a plumber use on Google Business Profile?", "\"Plumber\" as the primary category. Add Drainage service, Gas installation service, Septic system service or Water damage restoration service only if you really do that work regularly. Water heaters and repiping go in your services list."],
      ["Can a plumber put 24/7 in their Google business name?", "No, unless it's truly part of your registered name. Google's guidelines don't allow hours or locations in the name, and it's a common reason plumbing profiles get suspended. Set your hours to Open 24 hours instead, but only if someone really answers."],
      ["Can I have a Google profile for each town I serve?", "No. One business gets one profile, plus one for each real, staffed location. List the other towns as service areas, up to 20, within about 2 hours of driving."],
      ["Should a plumber list Open 24 hours on Google?", "Only if a person, an answering service or an AI really takes the call and handles the emergency at night. If you call back in the morning, list normal hours and mention after-hours callbacks in your description."],
      ["What photos should plumbers add to Google Business Profile?", "Clean water heater installs, sewer camera stills next to the cleared line, neat repipes before drywall, tidy under-sink work, and your van and techs. Add a few every month and skip anything that shows customers' faces or house numbers."],
      ["How many Google reviews does a plumber need?", "Count the reviews of the top plumber in your map pack, subtract yours and add one. Divide that by the reviews you get a month to see how long it will take at your job volume."],
      ["Can I use a call tracking number on my plumbing profile?", "Yes, if it rings your business. The common setup is the tracking number as the primary phone and your real number as an additional phone. Google's guidelines say the number must be under your direct control."],
    ],
  },

  // ---------------------------------------------------------------- 3. HVAC
  {
    slug: "google-business-profile-for-hvac-companies",
    path: "/guides/google-business-profile-for-hvac-companies",
    title: "Google Business Profile for HVAC Companies: 2026 Checklist",
    description: "Google Business Profile for HVAC (Google My Business): categories, services, seasonal posts and hours, photos, reviews from tune-ups and call tracking.",
    h1: "Google Business Profile for HVAC companies (the old Google My Business): setup and a seasonal plan",
    lede: "An HVAC company's Google Business Profile has to win two buyers: the homeowner with no AC on a 100-degree day, and the one comparing companies for a new system. Use \"HVAC contractor\" as the primary category, list repair, replacement and maintenance as separate services, prepare the profile before each season instead of during it, and turn maintenance visits into a steady flow of reviews.",
    eyebrow: "Google Business Profile", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your HVAC profile ready before the next rush?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google My Business is now called Google Business Profile, and the setup is the same idea. Verify, use your real name, pick "HVAC contractor" (or "Air conditioning contractor" in cooling-heavy markets) as primary, add heating, AC repair, furnace or duct categories you've earned, list every job as a service, hide your address, set peak-season and holiday hours honestly, post ahead of each season, and ask every repair, install and tune-up customer for a review.</p></div>

<p>If you're searching for "Google My Business for HVAC", you're in the right place: Google ${GMB_RENAME()} and it became Google Business Profile. It's the listing that shows on the map when someone types "ac repair near me" or "furnace not working". What makes HVAC different from other trades is timing. Your calls arrive in waves (the first heat wave, the first cold snap), and a profile that gets attention only during the rush is always a step behind.</p>
<p>This page is the profile setup. Moving up the map afterward is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-hvac", "how to rank higher on Google Maps for HVAC")}.</p>

<h2>What is a profile call worth to an HVAC company?</h2>
<p>HVAC has the widest ticket range of the home trades. ${FIXR_ACR()} gives AC repair as $250 to $700, averaging $375, and ${FIXR_ACI()} puts central AC installation at $5,000 to $12,000, with about $6,000 on average. Your market and equipment mix will differ, so use your own numbers.</p>
<table>
<thead><tr><th>Step</th><th>Summer month example</th><th>Spring month example</th></tr></thead>
<tbody>
<tr><td>Profile calls (Performance tab)</td><td>80</td><td>25</td></tr>
<tr><td>Real service requests (about 3 in 4)</td><td>60</td><td>19</td></tr>
<tr><td>Booked (60%)</td><td>36</td><td>11</td></tr>
<tr><td>Repairs at $375</td><td>33 = $12,375</td><td>10 = $3,750</td></tr>
<tr><td>Replacements at $6,000</td><td>3 = $18,000</td><td>1 = $6,000</td></tr>
<tr><td>Value per profile call</td><td>$30,375 / 80 = about $380</td><td>$9,750 / 25 = $390</td></tr>
</tbody>
</table>
<p>Then add lifetime value. A repair customer who joins your maintenance plan pays every year and is first in line when the system dies. Say your plan is $200 a year and members stay five years: that's $1,000 on top of the first ticket, before any replacement. Work out your own figure with the ${A("/tools/maintenance-plan-calculator", "maintenance plan calculator")}, and see what a missed call costs at your numbers in the ${A("/tools/missed-call-calculator", "missed call calculator")}. In July, when you can't answer every call, the missed-call row is usually the expensive one.</p>

<h2>Verification for HVAC shops</h2>
<p>Most HVAC companies don't have customers visit, so Google treats them as service-area businesses and often asks for video verification. ${VIDEO()} wants one live, unedited clip, at least 30 seconds, recorded through the profile on a phone. For an HVAC shop that usually means: start at the street sign by your base, walk to the lettered truck, open it to show gauges, recovery machine and stocked parts, and finish with an invoice or utility bill that matches the profile name. Review can take up to 5 business days.</p>
<p>Do this in the off-season if you can. Trying to film a clean take between no-cool calls in July is how verification drags on for weeks.</p>

<h2>Which categories should an HVAC company pick?</h2>
<p>HVAC has more real category options than most trades, which makes it easy to overdo. Names below are from ${PLEPER()}; type each into your category box to confirm before you rely on it.</p>
<table>
<thead><tr><th>Category</th><th>Use it as</th><th>Fits when</th></tr></thead>
<tbody>
<tr><td>HVAC contractor</td><td>Primary for most shops</td><td>You do both heating and cooling</td></tr>
<tr><td>Air conditioning contractor</td><td>Primary in hot markets, or secondary</td><td>Cooling is most of your revenue</td></tr>
<tr><td>Heating contractor</td><td>Secondary</td><td>You service furnaces, heat pumps or boilers</td></tr>
<tr><td>Air conditioning repair service</td><td>Secondary</td><td>Repair is a big share of your calls</td></tr>
<tr><td>Furnace repair service</td><td>Secondary</td><td>You're in a real heating market</td></tr>
<tr><td>Air duct cleaning service</td><td>Secondary</td><td>You own the equipment and do it often</td></tr>
</tbody>
</table>
<p>Two to four secondaries is plenty for most shops. Look at the primary category of the top three for "ac repair" in your town; it shows under each name on the map.</p>

<h2>Services: split repair, replacement and maintenance</h2>
<p>An HVAC service list that just says "heating and cooling" gives Google and customers nothing to match. Split it the way people search:</p>
<ul>
<li><strong>Cooling:</strong> AC repair, AC not cooling, AC replacement, heat pump installation, ductless mini-split installation, refrigerant leak repair.</li>
<li><strong>Heating:</strong> furnace repair, furnace replacement, heat pump repair, boiler service (if you do it), no-heat emergency service.</li>
<li><strong>Maintenance:</strong> spring AC tune-up, fall furnace tune-up, maintenance plan, filter and coil cleaning.</li>
<li><strong>Air and controls:</strong> smart thermostat installation, indoor air quality, humidifiers and dehumidifiers, duct repair and sealing.</li>
</ul>
<p>Write a line for each, such as "We size new systems with a load calculation, not by matching the old unit." Custom service names can't include prices or phone numbers, per ${SERVICES()}.</p>

<h2>Name, description and credentials</h2>
<p>${GUIDE()} say unnecessary words in the business name aren't permitted and can lead to suspension. "Comfort Pro Heating and Air" is fine if that's the name on your trucks. "Comfort Pro - AC Repair Phoenix Same Day" is not. One company also gets one profile: a separate listing for your duct cleaning line, or for each city, is the kind of thing that gets flagged.</p>
<p>Your 750-character description (no links, per ${INFO("Google's rules")}) is where credentials go. Replacement shoppers check them. Mention your state license, that your techs hold ${EPA608()} (EPA requires it for technicians who service equipment that could release refrigerants), any brand you're a factory-authorized dealer for, financing if you offer it, and whether you sell maintenance plans.</p>

<h2>Hours across the seasons</h2>
<ul>
<li><strong>Regular hours:</strong> what your phones are answered, not when the office is staffed.</li>
<li><strong>Extended summer or winter hours:</strong> if you add Saturday service in July, update the hours then, and change them back after.</li>
<li><strong>Holidays:</strong> set special hours. A no-heat call on Thanksgiving to a profile that says "open" and a phone that rings out costs you the job and invites a bad review.</li>
<li><strong>24 hours:</strong> only if someone really handles the call at night, whether that's an on-call tech, a live service or an AI that books the morning slot.</li>
</ul>
<p>Service area: ${AREA()} allows up to 20 areas, within about 2 hours of driving from your base. Hide your address if customers don't visit.</p>

<h2>Photos and posts, a season ahead</h2>
<p>Photos that sell HVAC work:</p>
<ul>
<li>A new condenser level on its pad, with the line set neatly covered.</li>
<li>A furnace swap in a clean closet, with the old unit's rust in the "before".</li>
<li>Mini-split heads on bedroom walls, with tidy line hide on the outside.</li>
<li>A tech in shoe covers with gauges on, and your trucks in recognizable local spots.</li>
</ul>
<p>${POSTS()} covers updates, offers and events; posts are archived after 6 months unless you set a date range. Time them before demand, not during it:</p>
<table>
<thead><tr><th>Month</th><th>Post</th></tr></thead>
<tbody>
<tr><td>March to April</td><td>AC tune-up openings before the heat; maintenance plan sign-ups</td></tr>
<tr><td>May to June</td><td>Signs your AC won't make it through summer; a recent replacement</td></tr>
<tr><td>July to August</td><td>What to check before calling (breaker, filter, thermostat); same-week openings if you have them</td></tr>
<tr><td>September to October</td><td>Furnace tune-ups before the first cold night; heat pump installs</td></tr>
<tr><td>November to February</td><td>No-heat tips, holiday hours, planning a spring replacement</td></tr>
</tbody>
</table>
<p>Slow months are when the profile work gets done; our ${A("/guides/hvac-slow-season-marketing", "HVAC slow season marketing guide")} has more for that stretch. As for Q&amp;A: ${QA_MAPS()} that Google replaced the public list with an AI "Ask" button that answers from the business's own answers and relevant reviews, so write your maintenance plan details, brands and service hours into the profile where it can draw on them.</p>

<h2>Reviews: why maintenance customers are your best source</h2>
<p>${RANK("Google says")} more reviews and positive ratings can help local ranking. In bigger metros the top HVAC companies can have hundreds of reviews, so do the math before you set a goal. Example: the top company has 260 reviews at 4.7; you have 90 at 4.5.</p>
<ul>
<li><strong>Reviews to pass them:</strong> 260 - 90 + 1 = 171.</li>
<li><strong>To reach 4.7:</strong> (4.5 x 90 + 5N) / (90 + N) = 4.7, so N = 60 new five-star reviews.</li>
<li><strong>Timeline:</strong> 120 jobs a month (repairs, installs and tune-ups) x 1 in 5 who review = 24 a month, so 171 / 24 = about 7 months.</li>
</ul>
<p>Check yours in the ${A("/tools/google-review-calculator", "Google review calculator")}. Tune-up customers are the ones most shops forget to ask, and they're happy, unhurried and seen twice a year. Ask them too, along with no-cool customers the moment cold air comes out, and replacement customers a few days after the new system has run. ${POLICY()} bans incentives, asking only happy customers, and staff reviews. For the whole system, including replies to angry reviews in July, see ${A("/guides/hvac-review-management", "HVAC review management")}.</p>

<h2>Booking buttons and tracking</h2>
<p>Tune-ups and replacement estimates are perfect for a booking link: ${LINKS()} explains how to add one under Edit profile. Keep no-cool and no-heat calls going to the phone.</p>
<p>The Performance tab shows calls, website clicks, directions and search terms (${PERF("Google's performance help")}), but ${CALL_HIST()}. To know which calls came from the profile and which you missed, ${CALLRAIL()} describes the usual setup: tracking number as primary phone, your main number as an additional phone.</p>

<h2>A one-week checklist for HVAC owners</h2>
<ol>
<li>Confirm you're verified; if not, film the video in one take.</li>
<li>Fix the name to match your trucks; hide your address.</li>
<li>Set the primary category and two to four secondaries.</li>
<li>Write 15 or more services across cooling, heating, maintenance and air quality.</li>
<li>Write the description with license, EPA 608 and plan details.</li>
<li>Set real hours, next season's hours and holiday hours.</li>
<li>Upload 10 job photos and schedule the next season's first post.</li>
<li>Text past tune-up and repair customers your review link, and write down your gap.</li>
</ol>

<h2>Where we fit</h2>
<p>We're TableTurnerr, a small marketing team for home-service companies where callers talk to an owner. Our ${A("/marketing/hvac/google-business-profile", "Google Business Profile management for HVAC companies")} covers categories, services, seasonal posts, photos and review replies; you own the profile, we manage it. It costs {{PRICE:gbp}}. ${VERIFY_LINE} Cooling Comfort, an HVAC company in Inglewood, California, was ${A("/results/cooling-comfort", "verified 3 days after one free call")} after months stuck, then got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from fewer than 100 past customers.</p>
`,
    faq: [
      ["Is Google My Business the same as Google Business Profile?", "Yes. Google renamed Google My Business to Google Business Profile in November 2021. Setup advice for HVAC companies is the same under either name."],
      ["What is the best Google category for an HVAC company?", "\"HVAC contractor\" for most shops that do heating and cooling. In hot markets where cooling is most of the revenue, some use \"Air conditioning contractor\". Add secondaries like Heating contractor, Furnace repair service or Air duct cleaning service only for work you do often."],
      ["When should an HVAC company post on Google Business Profile?", "Before each season, not during it: AC tune-up posts in early spring, replacement posts in late spring, furnace tune-up posts in early fall, and no-heat tips and holiday hours in winter. Posts are archived after 6 months unless you set a date range."],
      ["Should an HVAC company list 24-hour service on Google?", "Only if someone really handles the call at night: an on-call tech, a live answering service, or an AI that books the next slot. Otherwise list the hours your phones are answered and set special hours for holidays."],
      ["How do HVAC companies get more Google reviews?", "Ask every customer the same way: no-cool customers when the air turns cold, replacement customers a few days after install, and maintenance plan customers after every tune-up. Never offer discounts for reviews or ask only happy customers."],
      ["What should an HVAC company put in its Google description?", "Who you serve and where, your license, that your techs hold EPA Section 608 certification, brands you're authorized for, financing and maintenance plans. You get 750 characters and can't include links."],
    ],
  },
];
