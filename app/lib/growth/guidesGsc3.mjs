// Google Business Profile + review-rule guides written from Search Console queries (added 2026-11-30).
// Queries (impressions) and searcher intent per guide:
// 1. google-places-for-business: "google places for business" 22, "google verify my business" 6, "verify business google" 3,
//    "claim business on google" 2, "google location verification" 2, "verify google maps" 2. People still search the old
//    product name. Intent: what happened to Google Places, what it is now, and how to set up, claim and verify today.
// 2. google-business-profile-suspended-plumber: "fix suspended google maps listing for plumbers" 9, "google business profile
//    suspended" 6, "google business profile disabled" 2, "why was my google business profile suspended" 2, "google business
//    suspended" 2. Intent: a plumber's listing vanished; why, and how to get it back.
// 3. google-business-profile-suspended-electrician: "fix suspended google maps listing for electricians" 8 (+ the same
//    suspended variants). Intent: electrician-specific causes (license name vs DBA, home base, service areas, divisions).
// 4. request-ownership-google-business-profile: follow-up to our AI-search top page /guides/how-to-claim-google-business-profile:
//    "someone else already owns / claimed my profile". Intent: request access, the wait, appeal, owners vs managers.
// 5. how-many-reviews-to-raise-google-rating: "google review calculator" 33, "reviews calculator" 9, "calculateur avis google" 9,
//    "review calculator google" 7, "google reviews calculator" 7, "google star calculator" 6, "google review score calculator" 6,
//    "google star rating calculator" 5, "google 5 star review calculator" 5, "how many google reviews do i need" 5, "how many
//    google reviews do i need to get 5 stars" 2, "total customers reviews" 3. Intent: the math, with worked examples, and a calculator.
// 6. can-you-incentivize-google-reviews: related to our AI-search top page /guides/is-review-gating-allowed. Intent: can I give
//    discounts, gift cards, raffles or staff bonuses for Google reviews, and what's allowed instead.
// Sources read 2026-11-30: Google Business Profile help pages (guidelines 3038177, verify 7107242, add/claim 2911778, request
// ownership 4566671, duplicates and ownership 12756178, owners and managers 3403100, suspended profiles 4569145, fake-engagement
// restrictions 14114287, review scores 4801187, get reviews 3474122), Google's prohibited and restricted content policy 7400114,
// the business-owner-conflict support form, the FTC's Q&A on the Consumer Reviews and Testimonials Rule, Google's 2010 Places
// post, 2012 and 2014 Google posts plus TechCrunch coverage, 9to5Google's November 4, 2021 report, and Search Engine Journal's
// June 19, 2023 report on Google's lawsuit over fake profiles. Google does not publish how it rounds the displayed star rating,
// so guide 5 says so and plans to the exact target. Owner offer (2026-11-30): "Get verified for free in under 3 days", a free
// call; Google makes the final decision. TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google Business Profile help and policy pages (read 2026-11-30)
const G_GUIDELINES = (t = "Google's guidelines for representing your business") => A("https://support.google.com/business/answer/3038177", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_CLAIM = (t = "Google's add-or-claim page") => A("https://support.google.com/business/answer/2911778", t);
const G_OWNERSHIP = (t = "Google's request-ownership page") => A("https://support.google.com/business/answer/4566671", t);
const G_DUPES = (t = "Google's duplicates and ownership page") => A("https://support.google.com/business/answer/12756178", t);
const G_PEOPLE = (t = "Google's owners and managers page") => A("https://support.google.com/business/answer/3403100", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_LOCAL_APPEALS = (t = "additional review request") => A("https://support.google.com/business/contact/local_appeals", t);
const G_CONFLICT = (t = "Google's business owner conflict form") => A("https://support.google.com/business/contact/business_owner_conflict", t);
const G_RESTRICTIONS = (t = "Google's page on profile restrictions") => A("https://support.google.com/business/answer/14114287", t);
const G_SCORES = (t = "Google's help page on review scores") => A("https://support.google.com/business/answer/4801187", t);
const G_GET_REVIEWS = (t = "Google's page on getting reviews") => A("https://support.google.com/business/answer/3474122", t);
const G_POLICY = (t = "Google's prohibited and restricted content policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const G_ACCOUNTS = (t = "Google's account recovery page") => A("https://support.google.com/accounts/troubleshooter/2402620", t);
// History sources
const PLACES_2010 = (t = "Google's April 20, 2010 announcement") => A("https://maps.googleblog.com/2010/04/introducing-google-places.html", t);
const LOCAL_2012 = (t = "Google's May 30, 2012 post") => A("https://maps.googleblog.com/2012/05/localnow-with-dash-of-zagat-and.html", t);
const TC_2012 = (t = "TechCrunch's report") => A("https://techcrunch.com/2012/05/30/google-looks-to-one-up-facebook-with-google-local-a-more-social-google-places-with-a-twist-of-zagat", t);
const GMB_2014 = (t = "Google's June 11, 2014 post") => A("https://canada.googleblog.com/2014/06/helping-businesses-shine-with-google-my.html", t);
const TC_2014 = (t = "TechCrunch") => A("https://techcrunch.com/2014/06/11/google-introduces-google-my-business-a-new-one-stop-shop-to-help-business-get-found-online", t);
const GBP_2021 = (t = "9to5Google reported on November 4, 2021") => A("https://9to5google.com/2021/11/04/google-business-profile/", t);
// FTC and enforcement
const FTC_QA = (t = "the FTC's Q&A on its review rule") => A("https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers", t);
const SEJ_LAWSUIT = (t = "Search Engine Journal's report on the case") => A("https://www.searchenginejournal.com/google-lawsuit-rank-and-rent/489666/", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const CASE = (t = "Cooling Comfort's case study") => `<a href="/results/cooling-comfort">${t}</a>`;

export const guidesGsc3 = [
  // ------------------------------------------------------------------ 1. GOOGLE PLACES FOR BUSINESS
  {
    slug: "google-places-for-business",
    path: "/guides/google-places-for-business",
    title: "Google Places for Business Is Now Google Business Profile",
    description: "Google Places for Business became Google My Business, then Google Business Profile. What it is today and how to set up, claim and verify your business.",
    h1: "Google Places for Business is now Google Business Profile: how to set it up and verify today",
    lede: "Google Places for Business doesn't exist under that name anymore. It became Google My Business in 2014 and was renamed Google Business Profile in 2021. It's still free, and it's still how your business shows up on Google Maps and Search. To get on it today you add or claim your business at business.google.com, then verify it with the method Google offers you.",
    eyebrow: "Google Business Profile", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> "Google Places for Business" is the old name for what Google now calls a Google Business Profile. It's the free listing that puts your business on Google Maps and in local search results. To set it up today, search for your business on Google Maps. If it's there, select "Claim this business". If it isn't, add it at business.google.com/add. Then verify it with whatever method Google shows you. Stuck? Call ${PHONE}. Our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision.</p></div>

<h2>What happened to Google Places for Business?</h2>
<p>Google has renamed its free business listing several times. Plenty of owners, and plenty of old how-to articles, still use the older names. Here's the history, with the source for each step:</p>
<table>
<thead><tr><th>When</th><th>Name</th><th>What changed</th></tr></thead>
<tbody>
<tr><td>Before 2010</td><td>Google Local Business Center</td><td>The original tool businesses used to manage their info on Google Maps.</td></tr>
<tr><td>April 2010</td><td>Google Places</td><td>Per ${PLACES_2010()}, the Local Business Center became Google Places.</td></tr>
<tr><td>May 2012</td><td>Google+ Local, managed in "Google Places for Business"</td><td>Public Place pages moved into Google+ Local (${LOCAL_2012()}). Owners still edited their listing in a dashboard called Google Places for Business, per ${TC_2012()}.</td></tr>
<tr><td>June 2014</td><td>Google My Business</td><td>${GMB_2014()} introduced Google My Business, one place to manage your info across Search, Maps and Google+. ${TC_2014()} covered the launch.</td></tr>
<tr><td>November 2021</td><td>Google Business Profile</td><td>${GBP_2021()} that Google My Business became Google Business Profile, and that small businesses would manage their profile right in Google Search and Maps.</td></tr>
</tbody>
</table>
<p>So if someone tells you to "set up Google Places" or "get on Google My Business", they mean the same thing: your Google Business Profile. Same listing, same map pin, a newer name.</p>

<h2>What is a Google Business Profile, and why does it matter?</h2>
<p>It's the box that shows up when someone searches your business name, and the pin in the map results when someone searches "plumber near me" or "roof repair [town]". It holds your name, phone number, hours, service area, photos, services and Google reviews. For most home-service businesses it's the single biggest source of calls from Google, and it's free.</p>
<p>You don't need a website to have one, and you don't need a storefront. A contractor who works out of a truck can have a profile, set up as a service-area business with the home address hidden. Our <a href="/guides/google-business-profile-service-area">service-area setup guide</a> covers that part.</p>

<h2>How do I verify my business on Google today?</h2>
<p>This is what most people searching "google verify my business" or "verify business google" want to know. Per ${G_CLAIM()} and ${G_VERIFY()}, the steps now look like this:</p>
<ol>
<li><strong>Check if a listing already exists.</strong> Open Google Maps and search your business name and city. A listing often exists already, even if you never made one.</li>
<li><strong>If it's there and unclaimed,</strong> select "Claim this business", then "Manage now". On the Maps app, tap the listing, then About, then "Claim this business".</li>
<li><strong>If nothing's there,</strong> go to business.google.com/add, choose "Add your business to Google" and follow the steps.</li>
<li><strong>If it says someone else manages it,</strong> you'll need to request access instead. See <a href="/guides/request-ownership-google-business-profile">what to do when someone else owns your profile</a>.</li>
<li><strong>Enter your details carefully:</strong> your real business name, a primary category that matches your main work, your address (hidden if customers don't come to you), your service areas, your phone number and your website.</li>
<li><strong>Choose "Get verified"</strong> and use one of the methods Google shows you.</li>
<li><strong>Stop editing while you wait.</strong> Changing your name, address or category during review can send it back to the start.</li>
</ol>
<p>Already have a profile but lost track of it? Google says you must sign in to the Google Account the profile is tied to. Search Google for "my business" while signed in to each account you've used. If you've lost the login, use ${G_ACCOUNTS()}.</p>

<h2>Which verification method will Google give me?</h2>
<p>Google picks it, not you. ${G_VERIFY("Google's verification page")} says the methods "are automatically determined by Google and can't be changed." Here's what you might see:</p>
<table>
<thead><tr><th>Method</th><th>How it works</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Video recording</td><td>You record one continuous video on your phone showing your location, your tools and proof you run the business. Google recommends it when it's available.</td><td>It must be live and unbroken. Plan it first: see our <a href="/guides/google-business-profile-video-verification">video verification shot list</a>.</td></tr>
<tr><td>Live video call</td><td>A Google rep walks you through the same proof on a call.</td><td>Only during your listed hours.</td></tr>
<tr><td>Phone or text</td><td>Google calls or texts a code to your business number.</td><td>Phone menus can't receive the code. Answer yourself.</td></tr>
<tr><td>Email</td><td>Google sends steps to an address shown on screen.</td><td>You need access to that inbox.</td></tr>
<tr><td>Postcard</td><td>A code is mailed to your business address.</td><td>Google says most arrive within 14 days and codes expire after 30. Requesting a new one cancels the old one.</td></tr>
</tbody>
</table>
<p>Google says verification reviews take up to 5 business days, and in rare cases longer. "Google location verification" and "verify Google Maps" are the same process: once your profile is verified, your business can show on Google Maps and Search with your details. The full walkthrough is in <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>.</p>

<h2>Why do people get stuck?</h2>
<p>Most failed verifications come back to the same few problems:</p>
<ul>
<li><strong>The name doesn't match the real business.</strong> ${G_GUIDELINES()} say your name should match your real-world name, as used on your signs and website. Extra words like services, towns or "24/7" aren't allowed.</li>
<li><strong>The address isn't eligible.</strong> Google says P.O. boxes and remote mailboxes aren't acceptable, and a virtual office where you don't work isn't eligible.</li>
<li><strong>The phone runs through a menu,</strong> so the code never reaches a person.</li>
<li><strong>The video is missing something:</strong> a readable street sign, your business name, or proof you run the business.</li>
<li><strong>Too many edits during review.</strong> Each change to a core field can restart the check.</li>
</ul>
<p>Each of these has a fix. Our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> covers what each status means and what to do next.</p>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been trying to verify its profile for months. After one free call with us, where we went through the profile and the verification steps together, the profile was verified 3 days later. Read ${CASE()}. Then, once the profile was live, they got 30 Google reviews in 25 days from fewer than 100 past customers (<a href="/results/cooling-comfort-google-reviews">see that case study</a>).</p>

<h2>Once you're verified: the first hour of setup</h2>
<ol>
<li>Pick the most specific primary category for your main work. Our <a href="/guides/google-business-profile-categories">category guide by trade</a> helps.</li>
<li>List every service you offer, with a short description.</li>
<li>Set honest service areas. Google says they shouldn't go past about 2 hours of driving from your base.</li>
<li>Add real photos of your trucks, team and finished jobs.</li>
<li>Start asking every customer for a Google review after each job.</li>
</ol>
<p>The rest is in our <a href="/guides/google-business-profile-optimization">Google Business Profile optimization checklist</a>.</p>

<h2>What we do: get verified for free in under 3 days</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If you're stuck on verification, or you can't tell whether you even have a profile, call ${PHONE}. Our offer is simple: get verified for free in under 3 days. We go through your profile and the verification steps with you on one free call, at no charge and with no contract. Google makes the final call on every verification, so nobody can promise it. But we can make sure you aren't the thing holding it up.</p>
<p>If you'd like us to manage the profile after that, see <a href="/services/google-business-profile">Google Business Profile management</a>. It costs {{PRICE:gbp}}, and you stay the owner. You can also start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      ["Does Google Places for Business still exist?", "Not under that name. Google Places for Business became Google My Business in June 2014, and Google My Business was renamed Google Business Profile in November 2021. It's the same free listing that shows your business on Google Maps and Search."],
      ["Is a Google Business Profile free?", "Yes. Creating, claiming, verifying and managing a Google Business Profile is free. You only pay if you choose to run Google ads or hire someone to manage it."],
      ["How do I verify my business on Google?", "Find your business on Google Maps and select Claim this business, or add it at business.google.com/add. Then select Get verified and use the method Google offers: a video, a live video call, a phone or text code, email or a postcard."],
      ["Can I choose how Google verifies my business?", "No. Google says verification methods are picked automatically and can't be changed. You can only choose between the options it shows you."],
      ["How long does Google verification take?", "Google says verification reviews take up to 5 business days, and rarely longer. Postcards take longer because of mailing time. Most arrive within 14 days."],
      ["Do I need a storefront to be on Google Maps?", "No. Contractors who visit customers can set up a service-area business, hide their address and list the areas they serve."],
      ["Can TableTurnerr help me verify for free?", "Yes. Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Google makes the final decision."],
    ],
  },

  // ------------------------------------------------------------------ 2. SUSPENDED: PLUMBERS
  {
    slug: "google-business-profile-suspended-plumber",
    path: "/guides/google-business-profile-suspended-plumber",
    title: "Google Business Profile Suspended? A Plumber's Fix Guide",
    description: "Why plumbers' Google Maps listings get suspended or disabled: keyword names, 24/7 in the name, city listings, virtual offices. How to fix it and appeal.",
    h1: "Fix a suspended Google Maps listing for plumbers: why it happened and how to get it back",
    lede: "When a plumber's Google Business Profile is suspended, it's usually for one of five reasons: extra words in the business name (\"24/7 Emergency Plumber [City]\"), a virtual office or mailbox address, more than one listing for the same business, a public home address, or a phone setup that looks like lead generation. Fix the cause first, gather documents that match your profile exactly, then file one appeal in Google's appeals tool.",
    eyebrow: "Google Business Profile", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Listing suspended? Talk it through with us, free.",
    content: `
<div class="callout"><p><strong>Short version:</strong> read the notice in Google's ${G_APPEALS()} to see the reason and policy. Then fix the cause before you appeal. For plumbers that's usually a name with services, towns or "24/7" added, an address you don't really work from, a second listing, or a call-routing number. Upload documents whose name and address match the profile, such as your plumbing license, business registration and a utility bill. Submit once. Don't make a new profile. Google makes the decision, and it doesn't publish a timeframe.</p></div>

<h2>Why was my Google Business Profile suspended?</h2>
<p>${G_SUSP()} says Google "may suspend or disable Business Profiles that don't follow our guidelines." It doesn't give a list of triggers, but the appeals tool shows the reason and the policy for your case. For plumbers, these are the rules from ${G_GUIDELINES()} that we see break most often:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>"Joe's Plumbing - 24/7 Emergency Plumber Dallas"</td><td>Google lists business hours ("Open 24 hours"), service information and location information as things you can't add to a name.</td><td>Use only the name on your license, truck and invoices: "Joe's Plumbing".</td></tr>
<tr><td>A suite at a virtual office or a UPS Store box</td><td>A rented mailing address you don't operate from "isn't eligible." P.O. boxes and remote mailboxes "aren't acceptable."</td><td>Use the address you really work from, usually home or a shop, and hide it if customers don't visit.</td></tr>
<tr><td>Separate listings for "Dallas", "Plano" and "Frisco"</td><td>"There should only be one profile per business," and only one per real location.</td><td>Keep one profile for your base and list the other towns as service areas.</td></tr>
<tr><td>A second listing for "drain cleaning" or "water heaters"</td><td>One business, one profile. A department only qualifies if it runs as a distinct public-facing entity, usually with its own entrance and name.</td><td>List drain cleaning and water heaters as services on your one profile.</td></tr>
<tr><td>Your home address showing publicly</td><td>Service-area businesses "should hide" their address.</td><td>Hide the address and set service areas.</td></tr>
<tr><td>A tracking number that forwards to a call center</td><td>The phone "must be under the direct control of the business," and numbers that redirect people elsewhere aren't allowed.</td><td>Use a local number that rings your business.</td></tr>
</tbody>
</table>

<h2>Why plumbing listings get extra attention</h2>
<p>Plumbing is one of the trades fake listings have targeted. In 2023 Google sued a group it said verified fake Business Profiles, posted fake reviews and sold the leads to real businesses. One example in the case was a fake plumbing listing in Davis, California (${SEJ_LAWSUIT()}). Google's guidelines also say lead generation agents aren't eligible for a profile.</p>
<p>What that means for a real plumber: anything that looks like a lead-gen setup can draw a closer look. That includes a name stuffed with keywords, several listings across a metro, an address that's really a mailbox, or a phone number that rings somewhere else. You may be completely legit and still trip the same wires. The fix is to make your profile look exactly like what you are: one business, one real address, one local phone, one real name.</p>

<h2>Suspended or disabled: what's the difference?</h2>
<p>Google's help page treats "suspended" and "disabled" together: both mean the profile was actioned for not following the guidelines, and both go through the same appeals tool. A removed profile can't be seen by the public or managed by its owners. One thing is different: an <strong>account restriction</strong>. That means your Google account itself broke a policy, so every profile it manages is suspended and you can't claim or create others. Lift the account restriction first, then appeal the profile. If you only see "edits under review" or "Get verified", that isn't a suspension. See our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> instead.</p>

<h2>How to fix a suspended Google Maps listing for plumbers, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile. Select the profile and the decision. It shows the date, reason, policy, whether it can be appealed and its status.</li>
<li><strong>Fix the cause first.</strong> Take everything but your real name out of the business name. Hide your home address. Delete or mark extra city or service listings. Swap any forwarding number for a local line that rings you. Google allows one appeal per decision, so don't spend it on an unfixed profile.</li>
<li><strong>Gather documents that match.</strong> Google lists business registration, a business license, tax certificates and utility bills (electric, phone, water, internet). It says the name and address should match the profile. For a plumber, your state plumbing license is strong proof that you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed plumbing contractor serving homes in Dallas County. We removed '24/7 Emergency Plumber Dallas' from the name to match our license, hid our home address and closed a second listing we made for Plano. Attached: state plumbing license, LLC registration and a phone bill."</li>
<li><strong>Submit and wait.</strong> Tick the box saying all evidence is attached and submit. Google emails you its decision and doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google allows an ${G_LOCAL_APPEALS()} with new evidence you didn't include the first time.</li>
</ol>
<p>Our general guides walk through the appeal screens in more detail: <a href="/guides/google-business-profile-suspended">Google Business Profile suspended?</a> and <a href="/guides/google-business-profile-suspended-service-area">service-area business suspended</a>.</p>

<h2>What not to do while you're suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says it plainly: "Do not create a new Business Profile for the same business." A new profile is a duplicate, and duplicates get hidden.</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave the profile alone until Google answers.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Nobody outside Google controls the decision.</li>
<li><strong>Don't change the name to match what you wish it was.</strong> Changing "Joe's Plumbing" to "Joe's Plumbing & Drain Experts" right before an appeal makes your documents stop matching.</li>
<li><strong>Don't let the phone go quiet.</strong> Keep your website, Bing, Apple Maps and Yelp listings current, and make sure every call gets answered. A missed-call text-back helps while Maps traffic is down.</li>
</ul>

<h2>Plumbing-specific questions we get</h2>
<h3>Can I have "Emergency" or "24 Hour" in my name?</h3>
<p>Only if it's truly your registered, real-world name, the one on your license, truck and website. Google's own examples list business hours like "Open 24 hours" as something you can't add. Set your hours to "Open 24 hours" in the hours section instead.</p>
<h3>I serve three counties. Can I have one listing per county?</h3>
<p>Not unless you have a real, staffed location in each one. One profile for your base, with service areas covering where you work. Google says service areas shouldn't stretch past about 2 hours of driving from your base.</p>
<h3>Can I use a call-tracking number?</h3>
<p>Google says the number must be under the business's direct control and shouldn't send people to a different business or call center. If you track calls, make sure the number rings your business and nobody else's.</p>

<h2>How to keep it from happening again</h2>
<ol>
<li>Use your real name. Nothing extra.</li>
<li>Keep one profile per business, plus one per real staffed location.</li>
<li>Hide your address if customers don't come to you.</li>
<li>Make big changes (name, address, category, phone) one at a time, a week or two apart.</li>
<li>Keep a folder with your license, registration and a recent utility bill, ready to upload.</li>
</ol>

<h2>What we do for plumbers</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is suspended, or stuck in verification, call ${PHONE} and we'll go through the notice, the fixes and your documents with you on a free call. For verification our offer is to get you verified for free in under 3 days: Cooling Comfort Inc. in Inglewood was stuck for months and verified 3 days after one free call (${CASE("case study")}). Google makes the final decision on verifications and appeals, so we won't promise an outcome. We'll make sure your side is right.</p>
<p>After that, our <a href="/marketing/plumbing/google-business-profile">Google Business Profile management for plumbers</a> keeps the profile inside the rules and posts for you every week. It costs {{PRICE:gbp}}. Not sure what's risky on yours? Start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      ["Why was my plumbing company's Google Business Profile suspended?", "Usually because of a name with extra words like services, towns or 24/7, a virtual office or mailbox address, more than one listing for the same business, a home address shown publicly, or a phone number that forwards elsewhere. The appeals tool shows the reason Google gave."],
      ["How do I fix a suspended Google Maps listing as a plumber?", "Fix the cause first, then open Google's Business Profile appeals tool, select the profile and decision, upload documents whose name and address match the profile, such as your plumbing license and a utility bill, and submit."],
      ["What's the difference between a suspended and a disabled Google Business Profile?", "Google treats them together: both mean the profile was actioned for not following its guidelines, and both use the same appeals tool. An account restriction is different. It suspends every profile your Google account manages."],
      ["How long does a Google Business Profile appeal take?", "Google doesn't publish a timeframe. It reviews the appeal and emails you the decision."],
      ["Can I appeal again if Google says no?", "Each decision can be appealed once. If it's denied, Google allows an additional review request, but only with new evidence you didn't send the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. It counts as a duplicate and won't show on Search or Maps."],
      ["Can TableTurnerr get my profile reinstated?", "Nobody but Google can decide that. We'll go through the notice, the fixes and your documents with you on a free call at (332) 333-1008, so your appeal is as strong as it can be."],
    ],
  },

  // ------------------------------------------------------------------ 3. SUSPENDED: ELECTRICIANS
  {
    slug: "google-business-profile-suspended-electrician",
    path: "/guides/google-business-profile-suspended-electrician",
    title: "Google Business Profile Suspended? An Electrician's Guide",
    description: "Why electricians' Google profiles get suspended: license name vs DBA, home addresses, extra service areas, generator or solar listings. How to fix and appeal.",
    h1: "Fix a suspended Google Maps listing for electricians: the electrician-specific causes and the fix",
    lede: "Electricians' Google Business Profiles usually get suspended over a name that doesn't match their license or trade name, a home address shown publicly, a listing for every town they serve, or a separate listing for a generator, solar or EV charger \"division\". Fix the cause, make your documents match the name on the profile, then file one appeal in Google's appeals tool.",
    eyebrow: "Google Business Profile", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Profile suspended? We'll go through it with you, free.",
    content: `
<div class="callout"><p><strong>Short version:</strong> make the profile match how your electrical business really shows up in the world: one name (the one on your truck, website and invoices), one profile, your real base address hidden from customers, and generator, solar or EV work listed as services rather than separate listings. Then appeal once in Google's ${G_APPEALS()} with documents whose name and address match the profile. Google makes the decision and doesn't publish a timeframe.</p></div>

<h2>Why electricians' profiles get suspended</h2>
<p>${G_SUSP()} says profiles that don't follow Google's guidelines can be suspended or disabled, and the appeals tool tells you the reason and policy. Plumbers tend to trip over keyword names and city listings (we cover that in our <a href="/guides/google-business-profile-suspended-plumber">plumber's suspension guide</a>). Electricians have a few problems of their own:</p>
<table>
<thead><tr><th>Electrician situation</th><th>What Google's guidelines say</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>License is under "Smith Electrical Contracting LLC", truck says "Bright Spark Electric"</td><td>Your name should reflect your "real-world name, as used consistently on your storefront, website" and signage. Legal terms like LLC need real-world proof.</td><td>Use the name customers see. Make sure your documents can tie it to the license (see below).</td></tr>
<tr><td>Name like "Bright Spark Electric - Panel Upgrades & EV Chargers"</td><td>Service or product information isn't allowed in the name.</td><td>Move panel upgrades and EV chargers to your services list.</td></tr>
<tr><td>Separate listings for "Bright Spark Generators" or "Bright Spark Solar"</td><td>A department only gets its own profile if it's a public-facing, distinct entity. Google says such departments typically have a separate customer entrance, a different name and a different main category.</td><td>A division that shares your truck, phone and address doesn't qualify. Keep one profile.</td></tr>
<tr><td>Home-based shop with the address showing</td><td>Service-area businesses should hide their address.</td><td>Hide it and list your service areas.</td></tr>
<tr><td>A listing for each metro you serve</td><td>One profile per business, plus one per real location.</td><td>One profile for your base. Google says service areas shouldn't go past about 2 hours of driving.</td></tr>
<tr><td>Each journeyman made a profile under his own name</td><td>Practitioner profiles are for people in a public-facing role who can be reached at the verified location during set hours. Support staff shouldn't create profiles.</td><td>Remove employee profiles that duplicate the company. Send everything to one company profile.</td></tr>
</tbody>
</table>

<h2>License name vs DBA: which name goes on the profile?</h2>
<p>This is the most common electrician mix-up. Your state electrical license might be under your legal company name or even your own name, while customers know you by a trade name. Google's guidelines don't mention DBAs by name. What they ask for is the name you use consistently in the real world: on your signs, website, trucks and stationery. For most electricians, that's the trade name.</p>
<p>The catch comes at appeal time. Google's suspension page says the name and address on your documents should match the profile. If the profile says "Bright Spark Electric" and your license says "Smith Electrical Contracting LLC", help the reviewer connect them:</p>
<ul>
<li>Your fictitious business name or DBA filing showing both names.</li>
<li>Invoices, a business card or a lettered truck photo showing the trade name.</li>
<li>A business utility or phone bill under the trade name at your base address.</li>
<li>Your electrical license, to show you're licensed to do the work.</li>
</ul>
<p>Don't add "LLC" or "Inc." to the profile name unless you use it everywhere else too. Google lists legal terms among the extras you need real-world proof for.</p>

<h2>Generator, solar and EV charger divisions</h2>
<p>Lots of electricians add a generator, solar or EV charging line and want it to show up separately on Maps. Google's department rules are strict. Acceptable examples on Google's page are things like "Walmart Vision Center" and "Sears Auto Center": departments with their own customer entrance, their own name and their own main category. A generator division run from the same truck, phone and home office isn't that.</p>
<p>What works instead:</p>
<ol>
<li>List each line as a service on your one profile, with a short description: "Whole-home standby generator installation and maintenance".</li>
<li>Add a secondary category if Google has one that truly fits the work.</li>
<li>Post photos of generator pads, solar installs and EV chargers you've done.</li>
<li>Give each line its own page on your website, so Google and customers can see the detail.</li>
</ol>
<p>If your solar company really is a separate business, with its own registration, staff, phone and location, it can be eligible for its own profile. Be honest about which one you are. Our <a href="/guides/google-business-profile-categories">category guide by trade</a> helps with categories.</p>

<h2>Home-based electricians and multiple service areas</h2>
<p>Running from home is fine. Google lets you verify with your home address and hide it. What gets home-based electricians in trouble is showing the address publicly, or swapping it for a virtual office or mailbox to look bigger. Google says a rented mailing address you don't work from "isn't eligible", and P.O. boxes "aren't acceptable".</p>
<p>Serving two metros is also fine, from one profile. Google says a service-area business "should have one profile for the central office or location with a designated service area." A second profile is only right for a second real location your team works from. A co-working desk doesn't count unless it has clear signage, receives customers and is staffed during business hours. Setup details are in our <a href="/guides/google-business-profile-service-area">service-area guide</a>.</p>

<h2>How to appeal, step by step</h2>
<ol>
<li><strong>Check for an account restriction first.</strong> If your whole Google account is restricted, every profile it manages is suspended. Lift that first, then appeal the profile.</li>
<li><strong>Open the ${G_APPEALS()}</strong> with the account that owns the profile. Select the profile and the decision to see the reason and policy.</li>
<li><strong>Fix the cause.</strong> Correct the name, hide the address, remove duplicate division or employee listings, trim service areas. You get one appeal per decision.</li>
<li><strong>Upload matching documents.</strong> Google lists registration, a business license, tax certificates and utility bills. Add the DBA filing if your names differ.</li>
<li><strong>Explain in two or three sentences.</strong> "We're a licensed electrical contractor working at customers' homes. We removed 'Panel Upgrades & EV Chargers' from our name, hid our home address and removed a separate 'Bright Spark Generators' listing. Attached: electrical license, DBA filing and a business phone bill."</li>
<li><strong>Submit and wait for the email.</strong> If it's denied, Google allows an ${G_LOCAL_APPEALS()}, but only with new evidence.</li>
</ol>
<p>For screen-by-screen detail, see <a href="/guides/google-business-profile-suspended">Google Business Profile suspended?</a> and <a href="/guides/google-business-profile-suspended-service-area">service-area business suspended</a>.</p>

<h2>What not to do</h2>
<ul>
<li>Don't create a new profile. Google says not to, and duplicates don't show on Search or Maps.</li>
<li>Don't keep editing while the appeal is under review.</li>
<li>Don't rename the profile to your legal name the day before you appeal if customers know you by the trade name. Pick the real-world name and make the documents support it.</li>
<li>Don't pay anyone who promises guaranteed reinstatement or "a contact at Google."</li>
<li>Don't go dark. Keep answering every call and keep your website and other listings current while Maps is down.</li>
</ul>

<h2>What we do for electricians</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Call ${PHONE} and we'll go through your suspension notice, the name question and your documents with you on a free call. If verification is the problem, our offer is to get you verified for free in under 3 days. That's what happened for Cooling Comfort Inc. in Inglewood: stuck for months, verified 3 days after one free call (${CASE("case study")}). Google makes the final decision on verifications and appeals, so we don't promise outcomes.</p>
<p>After that, our <a href="/marketing/electricians/google-business-profile">Google Business Profile management for electricians</a> keeps the profile clean and active. It costs {{PRICE:gbp}}. Or start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see what's risky on your profile.</p>`,
    faq: [
      ["Why was my electrician Google Business Profile suspended?", "Common causes for electricians are a name that doesn't match the trade name customers see, services added to the name, a home address shown publicly, a listing for every town served, and separate listings for generator, solar or EV charger divisions. The appeals tool shows Google's reason."],
      ["Should my Google profile use my license name or my DBA?", "Google asks for the name you use consistently in the real world, on signs, trucks and your website, which is usually the trade name. If it differs from your license, include a DBA filing in your appeal so the reviewer can connect the two."],
      ["Can my generator or solar division have its own Google listing?", "Only if it's truly a distinct public-facing business, typically with its own entrance, name and main category, or a separately run company. A division sharing your truck, phone and address should be listed as services on your one profile."],
      ["Can a home-based electrician have a Google Business Profile?", "Yes. Verify with your home address, hide it from customers and set service areas. A virtual office or mailbox isn't eligible."],
      ["Can I have one profile for each city I serve?", "No, not without a real staffed location in each. Google says service-area businesses should have one profile for their central location with a service area."],
      ["What documents should an electrician send with an appeal?", "Google lists business registration, a business license, tax certificates and utility bills, with a name and address that match the profile. Your electrical license and a DBA filing help if your names differ."],
      ["Can TableTurnerr help?", "Yes. Call (332) 333-1008 for a free call. We'll go through the notice, the fixes and your documents with you. Google makes the final decision."],
    ],
  },

  // ------------------------------------------------------------------ 4. REQUEST OWNERSHIP
  {
    slug: "request-ownership-google-business-profile",
    path: "/guides/request-ownership-google-business-profile",
    title: "Request Ownership of a Google Business Profile: What to Do",
    description: "Someone else already owns or claimed your Google Business Profile? How to request access, the 3-day wait, appealing a denial, and owner vs manager roles.",
    h1: "Someone else owns your Google Business Profile? How to request ownership and get it back",
    lede: "If Google says \"Someone else may manage this Business Profile\", you can request ownership. Select Request access, fill in the form, and the current owner gets 3 days to respond. If they approve, you're in. If they deny it, you can appeal. If they don't answer, you may be able to claim it yourself. Service-area businesses with no shop go through Google support instead.",
    eyebrow: "Google Business Profile", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Locked out of your own profile? Call us, it's free.",
    content: `
<div class="callout"><p><strong>Short version:</strong> first check it isn't you. Search "my business" while signed in to every Google account you've used. If someone else really owns it, ask them to add you, because that's fastest. If they won't, use Request access at business.google.com/add. The owner has 3 days. Denied? Appeal from the denial email. No answer? Look for "Verify" in your confirmation email. Service-area businesses use ${G_CONFLICT("Google's ownership support form")}. Don't create a second profile.</p></div>
<p>This guide picks up where <a href="/guides/how-to-claim-google-business-profile">how to claim your Google Business Profile</a> leaves off: the listing exists, and someone else got there first.</p>

<h2>"Someone else may manage this Business Profile": who is it?</h2>
<p>That message means another Google account has verified the listing. In our experience with home-service businesses, it's usually one of these:</p>
<table>
<thead><tr><th>Who owns it</th><th>How it usually happened</th><th>Fastest route</th></tr></thead>
<tbody>
<tr><td>You, on another account</td><td>An old Gmail, a work email, or one your web designer set up for you</td><td>Sign in to each account and search "my business". Recover lost logins with ${G_ACCOUNTS()}.</td></tr>
<tr><td>A former marketing agency</td><td>They verified it under their account while they worked for you</td><td>Ask in writing to be made primary owner</td></tr>
<tr><td>An ex-employee or office manager</td><td>Verified it with a personal Gmail</td><td>Ask them; if they won't answer, Request access</td></tr>
<tr><td>The previous owner of the business</td><td>You bought the company, and the profile didn't come with it</td><td>Ask the seller to transfer it; otherwise Request access with proof of sale</td></tr>
<tr><td>A partner or family member</td><td>They set it up years ago</td><td>Have them add you from People and access</td></tr>
<tr><td>A stranger or a lead-gen company</td><td>Someone claimed it to capture your calls</td><td>Request access, then use Google support if it's denied</td></tr>
</tbody>
</table>

<h2>Step 1: ask the current owner (it's the fastest way)</h2>
<p>Per ${G_PEOPLE()}, any owner can add you in a minute: Business Profile settings, then People and access, then Add, then your email, then Owner. A short message works best:</p>
<p><em>"Hi [name], I'm moving our Google Business Profile for [business] to an account the company controls. Could you add [email] as an Owner under Business Profile settings, then People and access? Once I've accepted, please make me primary owner. Thanks."</em></p>
<p>One thing to know: per Google, for 7 days after you join a profile you can't remove other owners or managers or become primary owner, and the current owner can't make you primary owner during that week either. Plan for a two-step handover a week apart.</p>

<h2>Step 2: request access through Google</h2>
<p>If asking doesn't work, here's the process from ${G_OWNERSHIP()} for storefront and hybrid businesses:</p>
<ol>
<li>Go to business.google.com/add and enter your business name and address.</li>
<li>Choose your business from the list. You'll see "Someone else may manage this Business Profile".</li>
<li>Select Request access, fill out the form and submit.</li>
<li>Keep the confirmation email. It has the link you'll need later.</li>
</ol>
<p>Submit from the Google account the business will keep for years, ideally one on your company's email, not a personal one you might lose.</p>

<h2>What happens after you request ownership: the timeline</h2>
<table>
<thead><tr><th>When</th><th>What happens</th><th>What you do</th></tr></thead>
<tbody>
<tr><td>Day 0</td><td>You get a confirmation email. The current owner is emailed about your request.</td><td>Nothing. Don't make a new profile.</td></tr>
<tr><td>Days 1 to 3</td><td>The owner has "3 days to respond", per Google.</td><td>Check status by signing in to your Business Profile or from the confirmation email.</td></tr>
<tr><td>Approved</td><td>You get an email and can manage the profile.</td><td>Accept, then plan the primary-owner transfer after the 7-day wait.</td></tr>
<tr><td>Denied</td><td>You get a rejection email.</td><td>Appeal the denial (next section). You can still suggest edits on Maps.</td></tr>
<tr><td>No answer after 3 days</td><td>You may be able to claim it.</td><td>Open the confirmation email, select View request, then Verify. Or sign in and look for a Claim or Verify button. Google says this "isn't always available."</td></tr>
</tbody>
</table>

<h2>What if my ownership request is denied?</h2>
<p>Both ${G_OWNERSHIP("Google's request-ownership page")} and ${G_DUPES()} say you can appeal a denied request. Google doesn't publish a checklist of what it accepts for ownership appeals, so send what proves you run the business at that address and phone number:</p>
<ul>
<li>Business registration or license in the business name.</li>
<li>A utility or phone bill for the business at the listed address, or for the listed phone number.</li>
<li>Your website, showing the same name and phone number.</li>
<li>Proof of sale if you bought the business, or your agency contract if an agency set it up.</li>
</ul>
<p>Be factual and short. "I'm the owner of [business]. The profile was verified by a former agency that no longer responds. Attached: our state license and phone bill showing the listed number." If the appeal path in the email doesn't get you anywhere, ${G_CONFLICT()} has options for "Claim ownership of a business profile" and "I've requested ownership of a business profile but the current owner hasn't responded", with room for a case ID and an attachment.</p>

<h2>Service-area businesses: use support, not the form</h2>
<p>If you don't have a shop or office customers visit, Google's request-ownership page says to contact Google instead of using Request access. Enter "Transfer ownership of listing" as what you need help with, and choose that option when you submit. Have the same proof ready. Most plumbers, electricians, HVAC techs and roofers fall in this group.</p>

<h2>Owner or manager: what's the difference?</h2>
<p>When you get access back, give everyone the right role. From ${G_PEOPLE("Google's owners and managers page")}:</p>
<table>
<thead><tr><th>Role</th><th>What they can do</th><th>Who should have it</th></tr></thead>
<tbody>
<tr><td>Primary owner</td><td>Everything. Only one per profile. Only the primary owner can hand primary ownership to someone else.</td><td>The business owner, on a company-controlled account</td></tr>
<tr><td>Owner</td><td>Full control: add and remove users, edit everything, delete the profile.</td><td>A co-owner or partner</td></tr>
<tr><td>Manager</td><td>Mostly the same as owners (edit info, photos, posts, reviews) but can't add or remove users or remove the profile.</td><td>Your marketing company, office manager or staff</td></tr>
</tbody>
</table>
<p>An agency that's a manager can do all the work, and it can't lock you out. That's how we work with clients: you stay the owner, we're a manager.</p>

<h2>Don't make a second profile</h2>
<p>It's tempting when you're locked out. But Google says "You can have only one Business Profile for each business", and "If a profile is considered a duplicate, it won't show on Google Search or Maps." A new profile also starts with zero reviews, while the old one keeps yours. Getting the old one back is almost always worth the wait. If you've already made a duplicate, see the duplicates section in <a href="/guides/how-to-claim-google-business-profile">our claim guide</a>.</p>

<h2>Once it's yours: lock it down</h2>
<ol>
<li>Make yourself primary owner on an account the company controls.</li>
<li>Add a second owner you trust, like a partner, so one lost login can't lock you out again.</li>
<li>Give agencies and staff manager access, not ownership.</li>
<li>Remove anyone who's left, the week they leave.</li>
<li>Check the name, address, phone and hours for edits the old owner made. Then verify if Google asks. See <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>.</li>
</ol>
<p>If the profile was suspended while someone else had it, start with our <a href="/guides/google-business-profile-suspended">suspension guide</a>.</p>

<h2>What we do: we'll work through it with you, free</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Ownership fights and verification are where owners lose the most time. Call ${PHONE} and we'll go through the request, the support form or the appeal with you on a free call. If verification is the next hurdle, our offer is to get you verified for free in under 3 days, the way Cooling Comfort Inc. was verified 3 days after one free call after months of trying (${CASE("case study")}). Google makes the final decision on ownership and verification.</p>
<p>Want it managed after that? See <a href="/services/google-business-profile">Google Business Profile management</a> ({{PRICE:gbp}}), where you stay the owner, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      ["How do I request ownership of a Google Business Profile?", "Go to business.google.com/add, enter your business name and address, choose your business, select Request access, fill out the form and submit. The current owner is emailed and has 3 days to respond."],
      ["What happens if the current owner doesn't respond?", "After 3 days you may be able to claim the profile: open your confirmation email, select View request, then Verify. Google says this option isn't always available. If it isn't, use Google's business owner conflict support form."],
      ["Can I appeal if my ownership request is denied?", "Yes. Google says you'll get an email and can appeal the denial. Include proof you run the business, like a license, a utility or phone bill and your website."],
      ["How do service-area businesses request ownership?", "Google says service-area businesses with no shop or office should contact Google support instead of using the form, and choose Transfer ownership of listing as the issue."],
      ["What's the difference between an owner and a manager?", "Owners have full control, including adding and removing users and deleting the profile. Managers can do almost everything else, like editing info, posting and replying to reviews, but can't add or remove users."],
      ["Why can't I become primary owner right away?", "Google says that for 7 days after someone becomes an owner or manager, they can't remove other users or take primary ownership. Plan for a second step a week later."],
      ["Should I create a new profile instead?", "No. Google allows one profile per business, and duplicates don't show on Search or Maps. A new profile also starts with no reviews."],
    ],
  },

  // ------------------------------------------------------------------ 5. HOW MANY REVIEWS TO RAISE RATING
  {
    slug: "how-many-reviews-to-raise-google-rating",
    path: "/guides/how-many-reviews-to-raise-google-rating",
    title: "How Many 5-Star Reviews to Raise Your Google Rating (Math)",
    description: "How many 5-star Google reviews you need to go from 4.2 to 4.5 or any target, with the formula, worked examples and a free Google review calculator.",
    h1: "How many 5-star reviews do you need to raise your Google rating?",
    lede: "It depends on how many reviews you have now. Your Google rating is the average of all your ratings, so the more reviews you have, the more new 5-stars it takes to move it. Example: at 4.2 stars with 40 reviews, you need 24 new 5-star reviews in a row to reach 4.5. Use our free Google review calculator for your own numbers.",
    eyebrow: "Google reviews", readMinutes: 7, article: { date: DATE, updated: "2026-12-06" },
    ctaTitle: "Want those 5-star reviews coming in every week?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the number of 5-star reviews you need is (current reviews × (target − current rating)) ÷ (5 − target), rounded up. At 4.2 with 40 reviews, reaching 4.5 takes 24 five-star reviews. At 4.2 with 50 reviews it takes 30. Skip the math with our free <a href="/tools/google-review-calculator">Google review calculator</a>. It also works out how many reviews you need to pass the top competitor and how long that will take.</p></div>

<h2>How Google works out your star rating</h2>
<p>${G_SCORES()} says it plainly: "The review score is the average of all ratings published on Google for that place or business." Add up all the stars and divide by the number of ratings. Three more things from that page and from what you can see on any profile:</p>
<ul>
<li><strong>It's shown to one decimal place,</strong> like 4.6. Google doesn't publish how it rounds, so the 4.2 you see could be a little above or below 4.2 underneath.</li>
<li><strong>Updates aren't instant.</strong> Google says that after a new review, "it may take up to 2 weeks" for the score to update.</li>
<li><strong>Only published ratings count.</strong> If a review is removed, it drops out of the average. If reviews you expected never appear, see <a href="/guides/google-reviews-not-showing-up">why Google reviews aren't showing up</a>.</li>
</ul>

<h2>The formula, in plain words</h2>
<p>Say you have <strong>n</strong> reviews averaging <strong>R</strong> stars, and you want to reach <strong>T</strong>. Each new 5-star review adds 5 to your total stars and 1 to your count. You need:</p>
<p><strong>(R × n + 5 × N) ÷ (n + N) ≥ T</strong>, which works out to <strong>N = n × (T − R) ÷ (5 − T)</strong>, rounded up.</p>
<p>Worked example: 40 reviews at 4.2, aiming for 4.5. That's 40 × 0.3 ÷ 0.5 = 24. Check it: 40 × 4.2 = 168 stars. Add 24 × 5 = 120 stars. That's 288 stars over 64 reviews, which is exactly 4.5. With 23 you'd be at 4.49.</p>

<h2>How many 5-star reviews you need: worked examples</h2>
<p>These assume every new review is 5 stars. Any 4-star or lower review along the way means you need more.</p>
<table>
<thead><tr><th>You have now</th><th>Target</th><th>5-star reviews needed</th></tr></thead>
<tbody>
<tr><td>20 reviews at 4.0</td><td>4.5</td><td>20</td></tr>
<tr><td>25 reviews at 3.8</td><td>4.3</td><td>18</td></tr>
<tr><td>40 reviews at 4.2</td><td>4.5</td><td>24</td></tr>
<tr><td>50 reviews at 4.2</td><td>4.5</td><td>30</td></tr>
<tr><td>100 reviews at 4.4</td><td>4.5</td><td>20</td></tr>
<tr><td>100 reviews at 4.3</td><td>4.6</td><td>75</td></tr>
<tr><td>30 reviews at 4.8</td><td>4.9</td><td>30</td></tr>
<tr><td>60 reviews at 4.5</td><td>4.8</td><td>90</td></tr>
<tr><td>150 reviews at 4.6</td><td>4.8</td><td>150</td></tr>
<tr><td>200 reviews at 4.7</td><td>4.8</td><td>100</td></tr>
</tbody>
</table>
<p>Two patterns jump out. First, the more reviews you already have, the harder the rating is to move, in both directions. Second, each tenth of a star near the top costs far more than one near the middle. Going from 4.0 to 4.5 with 20 reviews takes 20 five-stars. Going from 4.5 to 4.8 with 60 reviews takes 90.</p>

<h2>What about rounding?</h2>
<p>If Google rounds to the nearest tenth, an average of 4.45 might already show as 4.5. In the 40-review example, that would take 19 five-star reviews instead of 24. But Google doesn't publish its rounding rule, and your current "4.2" might really be 4.16 or 4.24. So plan to reach the target exactly, add a few for safety, and treat an early bump as a bonus. That's how our calculator does it too.</p>

<h2>How many 5-star reviews does it take to make up for one bad review?</h2>
<p>To get back to the exact average you had before a 1-star review, you need (R − 1) ÷ (5 − R) five-star reviews, where R is your rating before the bad one:</p>
<table>
<thead><tr><th>Your rating before the 1-star</th><th>5-star reviews to get back to it</th></tr></thead>
<tbody>
<tr><td>4.0</td><td>3</td></tr>
<tr><td>4.5</td><td>7</td></tr>
<tr><td>4.8</td><td>19</td></tr>
<tr><td>4.9</td><td>39</td></tr>
</tbody>
</table>
<p>That's why a steady flow of reviews matters more than any single one. One bad review barely moves a business that gets new 5-stars every week. Replying calmly to the bad one matters too, because the next customer reads your reply: see <a href="/guides/how-to-respond-to-negative-google-reviews">how to respond to negative Google reviews</a>.</p>

<h2>How many Google reviews do I need to get 5 stars?</h2>
<p>If you have even one review below 5 stars, you can't get back to 5.0. Every new 5-star review moves your average closer, but it never gets all the way there. You could get it to display as 5.0 if Google rounded up from 4.95, but you'd need a lot of reviews and nothing below 5.</p>
<p>A perfect 5.0 is also fragile. Here's what one 1-star review does:</p>
<table>
<thead><tr><th>Before</th><th>After one 1-star review</th></tr></thead>
<tbody>
<tr><td>10 reviews at 5.0</td><td>4.64 (shows as about 4.6)</td></tr>
<tr><td>20 reviews at 5.0</td><td>4.81 (about 4.8)</td></tr>
<tr><td>50 reviews at 5.0</td><td>4.92 (about 4.9)</td></tr>
</tbody>
</table>
<p>A strong rating with lots of recent reviews is a better goal than a perfect score with a handful. A 4.7 to 4.9 with plenty of reviews looks more believable to many homeowners than a 5.0 from eight people.</p>

<h2>How many customers do I need to ask?</h2>
<p>Not every customer leaves a review, even when you ask. To turn "I need 24 reviews" into "I need to ask this many customers", divide by the share who usually respond. Our <a href="/tools/google-review-calculator">Google review calculator</a> uses 10% as a cautious starting point if you don't know yours, and lets you put in your own. Asking by text right after the job, with a direct link to your review form, gets far more reviews than not asking at all.</p>
<table>
<thead><tr><th>5-star reviews you need</th><th>Customers to ask if 10% respond</th><th>If 20% respond</th><th>If 30% respond</th></tr></thead>
<tbody>
<tr><td>20</td><td>200</td><td>100</td><td>67</td></tr>
<tr><td>24</td><td>240</td><td>120</td><td>80</td></tr>
<tr><td>50</td><td>500</td><td>250</td><td>167</td></tr>
</tbody>
</table>
<p>Start with the customers you already have. A one-time, polite request to everyone you've worked for in the last year or two is usually the quickest way to close the gap, because those people already know you.</p>
<p>Two real examples from our clients. Cooling Comfort Inc. got 30 Google reviews in 25 days from fewer than 100 past customers (<a href="/results/cooling-comfort-google-reviews">case study</a>). Presidential Roofing went from 27 to 43 Google reviews in 20 days (<a href="/results/presidential-roofing">case study</a>). Your results will depend on your customers and how you ask.</p>

<h2>Is 4.2 a good Google rating?</h2>
<p>A 4.2 is a solid rating: most of your customers were happy. Whether it's <em>good enough</em> depends on who sits next to you in the map pack, because that's the comparison a homeowner makes. If the three plumbers above you show 4.8, 4.9 and 4.7, your 4.2 looks like the risky choice, even though it isn't a bad score.</p>
<ul>
<li><strong>Check your real benchmark.</strong> Search your main service and town on Google Maps and write down the rating and review count of the top three. That's your target, not a number from a blog.</li>
<li><strong>Look at count and recency too.</strong> A 4.2 with 180 reviews and new ones every week reads better than a 4.9 with 9 reviews from 2023.</li>
<li><strong>Know the cost of moving it.</strong> From 4.2 with 40 reviews, reaching 4.5 takes 24 new 5-star reviews in a row; reaching 4.7 takes 67. The worked examples above show why: the more reviews you have, the slower the average moves.</li>
<li><strong>Reply to the low ones.</strong> A calm, specific reply to a 2-star review shows the next customer how you handle problems. See our <a href="/tools/review-response-templates">review response templates</a>.</li>
</ul>
<p>So 4.2 isn't a problem to hide. It's a starting point: keep asking every customer, and the rating moves up as the honest 5-star reviews come in.</p>

<h2>Rating isn't everything: count and freshness matter too</h2>
<p>Customers look at the number of reviews and how recent they are, not just the stars. And for ranking on Google Maps, reviews are one signal among several. If you're also trying to climb the map pack, read <a href="/guides/how-many-google-reviews-to-rank">how many Google reviews you need to rank</a>. It's about matching the businesses above you, not hitting a magic rating.</p>

<h2>How to get the 5-star reviews you need, inside Google's rules</h2>
<ol>
<li><strong>Ask every customer,</strong> not just the happy ones. Asking only happy customers is review gating, and Google doesn't allow it. See <a href="/guides/is-review-gating-allowed">is review gating allowed?</a></li>
<li><strong>Ask the same day,</strong> by text, with your direct review link. Make one with our <a href="/tools/google-review-link-generator">Google review link generator</a>.</li>
<li><strong>Use a short message.</strong> Copy one from our <a href="/tools/review-request-templates">review request templates</a>.</li>
<li><strong>Ask past customers once.</strong> Most businesses have far more happy past customers than reviews.</li>
<li><strong>Never pay or reward anyone for a review.</strong> Google bans it. See <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews?</a></li>
</ol>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our <a href="/services/review-generation">review generation service</a> sends every customer a Google review request by text and email after each job, follows up once, replies to every review, and includes free custom NFC review cards for your team. Every request goes to your Google review page, with no filtering and no incentives. It costs {{PRICE:reviews}}. See <a href="/pricing">pricing</a>, or get a <a href="/free-google-maps-audit">free Google Maps audit</a> to see how your reviews compare with the businesses around you.</p>`,
    faq: [
      ["Is 4.2 a good Google rating?", "Yes, it means most customers were happy. Whether it wins the call depends on the businesses next to you in the map pack: if they show 4.7 to 4.9, a 4.2 looks weaker. From 4.2 with 40 reviews, 24 new 5-star reviews in a row take you to 4.5."],
      ["How many 5-star reviews do I need to go from 4.2 to 4.5?", "It depends on your current count. With 40 reviews you need 24 five-star reviews in a row, with 50 you need 30, and with 100 you need 60. The formula is current reviews × (target − current rating) ÷ (5 − target), rounded up."],
      ["How does Google calculate my star rating?", "Google says the review score is the average of all ratings published on Google for your business. It's shown to one decimal place, and Google says it can take up to 2 weeks to update after a new review."],
      ["Does Google round my rating up?", "Google doesn't publish its rounding rule. Plan to reach your target exactly rather than counting on rounding, and add a few reviews for safety."],
      ["Can I get my Google rating back to 5.0?", "Not exactly, once you have any review below 5 stars. Each new 5-star review moves the average closer to 5.0, but it never quite reaches it."],
      ["How many 5-star reviews cancel out one 1-star review?", "It depends on your rating. To get back to where you were: 3 at 4.0, 7 at 4.5, 19 at 4.8 and 39 at 4.9."],
      ["Is there a Google review calculator?", "Yes. TableTurnerr's free Google review calculator at /tools/google-review-calculator works out how many 5-star reviews you need for a target rating, how many to pass the top competitor, and how long it will take."],
      ["How many customers do I need to ask for reviews?", "Divide the reviews you need by the share of customers who leave one when asked. If you don't know your rate, 10% is a cautious starting point. Asking by text right after the job usually does much better than not asking."],
    ],
  },

  // ------------------------------------------------------------------ 6. CAN YOU INCENTIVIZE GOOGLE REVIEWS
  {
    slug: "can-you-incentivize-google-reviews",
    path: "/guides/can-you-incentivize-google-reviews",
    title: "Can You Incentivize Google Reviews? Gift Cards and Bonuses",
    description: "No: Google bans discounts, gift cards, raffles or free service for reviews. What happens if you do, what the FTC says, staff bonuses and what's allowed.",
    h1: "Can you incentivize Google reviews? Discounts, gift cards, raffles and staff bonuses",
    lede: "No. Google's policy says businesses may not offer incentives, \"such as payment, discounts, free goods and/or services\", in exchange for a review. That includes gift cards, raffles and \"thank you\" discounts, even if you don't ask for 5 stars. What you can do is ask every customer, make it easy with a link, QR code or NFC card, and follow up once.",
    eyebrow: "Review rules", readMinutes: 7, article: { date: DATE },
    ctaTitle: "Get more Google reviews without breaking the rules.",
    content: `
<div class="callout"><p><strong>Short version:</strong> for Google reviews, offer customers nothing in return. ${G_POLICY()} bans payment, discounts, free goods and free services in exchange for posting a review, and treats incentivized reviews as rating manipulation. Google can remove those reviews and restrict your profile. The FTC's rule is looser (it allows some incentives that don't depend on the review being positive), but Google's rule is the one that decides what stays on your profile. Ask everyone, make it easy, and don't pay for it.</p></div>

<h2>Can you incentivize Google reviews at all?</h2>
<p>No. Google's policy says merchants may not "offer incentives – such as payment, discounts, free goods and/or services" in exchange for posting a review, or for changing or removing a negative one. ${G_GET_REVIEWS()} says the same thing: incentives like discounts or free items in exchange for reviews are "strictly prohibited". There's no exception for small rewards, and no exception for rewards you'd give whether the review is good or bad.</p>
<p>Here's how the common ideas stack up against Google's policy:</p>
<table>
<thead><tr><th>Idea</th><th>Allowed on Google?</th><th>Why</th></tr></thead>
<tbody>
<tr><td>$10 off your next service for a review</td><td>No</td><td>A discount in exchange for a review is named in the policy.</td></tr>
<tr><td>$5 gift card for any review, good or bad</td><td>No</td><td>Payment for posting a review is banned, whatever the sentiment.</td></tr>
<tr><td>Monthly raffle for everyone who leaves a review</td><td>No</td><td>A chance to win is still a reward for posting.</td></tr>
<tr><td>Free filter change or drain treatment after the review</td><td>No</td><td>Free goods or services in exchange for a review.</td></tr>
<tr><td>"We donate $5 to charity for each review"</td><td>Not named, but we wouldn't</td><td>Google bans reviews "paid for, directly or in kind". A donation triggered by each review is a reward for posting.</td></tr>
<tr><td>A thank-you gift for every customer, review or not</td><td>Yes</td><td>It isn't tied to a review. Don't mention reviews with it.</td></tr>
<tr><td>Asking every customer for an honest review</td><td>Yes</td><td>That's what Google wants. It even gives you a review link and QR code.</td></tr>
</tbody>
</table>

<h2>What happens if you offer incentives for Google reviews?</h2>
<p>Google says incentivized reviews "are not allowed and will be removed from Maps." It can go further. Per ${G_RESTRICTIONS()}, Google can restrict a profile when it finds fake or incentivized reviews. Examples it lists:</p>
<ul>
<li>Your profile can't receive new reviews or ratings for a set period.</li>
<li>Your existing reviews are unpublished for a set period.</li>
<li>Your profile shows customers a warning that fake reviews were removed.</li>
</ul>
<p>Google says it emails the owner before it applies a restriction, and you can appeal. But think about what that warning does to a plumber or roofer whose phone depends on Maps. Paying for reviews is a small saving with a big downside. Google's policy also says it can act on the accounts involved, from suspending privileges up to termination.</p>

<h2>What does the FTC say about review incentives?</h2>
<p>The FTC's Consumer Reviews and Testimonials Rule took effect in October 2024. Per ${FTC_QA()}, the rule "does not prohibit giving incentives for reviews, as long as there isn't an express or implied requirement that the reviews have to express a particular sentiment." A discount for a 5-star review breaks the rule. A reward for any honest review may not, though the FTC warns that failing to disclose an incentive could still break the FTC Act.</p>
<p>So the FTC is looser than Google. That doesn't help you on Google, because Google's policy decides what stays on your profile. For the full breakdown of the FTC rule, including penalties and insider reviews, see <a href="/guides/ftc-fake-review-rule-contractors">the FTC review rule for contractors</a>. This guide is a plain-English summary, not legal advice.</p>

<h2>Can I pay employees a bonus for getting reviews?</h2>
<p>This is the one owners ask about most, and it needs care. Google's policy doesn't mention bonuses by name. It does list two things merchants can't do with staff: request "that staff solicit a certain number of reviews" and request "that staff solicit reviews that include specific content". Reviews from current or former employees are also out, as a conflict of interest.</p>
<table>
<thead><tr><th>Staff reward</th><th>Our read of Google's policy</th></tr></thead>
<tbody>
<tr><td>Bonus for each review that names the tech</td><td>Avoid. It pushes techs to ask customers to mention them, which is specific content.</td></tr>
<tr><td>"Get 10 reviews this month" target or contest</td><td>Avoid. That's a review quota.</td></tr>
<tr><td>Employees reviewing the company, or getting family to</td><td>Not allowed. Conflict of interest. The FTC also says insider reviews need clear disclosure, and treats a manager asking staff to get reviews from relatives as a red flag.</td></tr>
<tr><td>Bonus for job quality: callbacks, on-time arrival, your own customer survey</td><td>Fine. It rewards the work, not the review.</td></tr>
<tr><td>Praising techs who get named in reviews</td><td>Fine, as long as nobody's told to ask for it.</td></tr>
<tr><td>Making the ask part of every job's close-out (card handed over, text sent)</td><td>Fine. Everyone gets asked, and no count is set.</td></tr>
</tbody>
</table>
<p>The safe principle: reward your team for doing the job well and asking every customer the same way, never for a number of reviews or what's in them.</p>

<h2>What you can do instead (and it works better)</h2>
<p>You don't need incentives. Most happy customers will leave a review if you ask at the right moment and make it a one-tap job.</p>
<ol>
<li><strong>Ask everyone, the same way.</strong> Not just the happy ones. Asking only happy customers is review gating, also banned by Google. See <a href="/guides/is-review-gating-allowed">is review gating allowed?</a></li>
<li><strong>Time it right.</strong> Send the request the day the job is done, while the customer still remembers your tech's name.</li>
<li><strong>Send a direct link.</strong> Google says you can ask customers to visit a Google link or scan a QR code. Make your link with our <a href="/tools/google-review-link-generator">Google review link generator</a>.</li>
<li><strong>Hand over an NFC card or QR code.</strong> A tap card at the end of every job is just a faster way to share the link. No reward, no pressure, and don't stand over the customer while they type. Setup tips are in <a href="/guides/google-review-qr-code-and-nfc-cards">Google review QR codes and NFC cards</a>.</li>
<li><strong>Use a short, honest message.</strong> Copy one from our <a href="/tools/review-request-templates">review request templates</a>.</li>
<li><strong>Follow up once.</strong> One reminder a few days later is fine. More than that annoys people.</li>
<li><strong>Ask past customers.</strong> One polite message to everyone from the last year or two often brings the biggest jump.</li>
</ol>
<p>A message that stays inside the rules:</p>
<p><em>"Hi [Name], thanks for having us out today for your [water heater install]. If you have a minute, an honest Google review helps other homeowners find us: [link]. If anything isn't right, just reply here and we'll fix it. [Your name]"</em></p>
<p>Everyone gets the same message and the same link, so it isn't gating.</p>

<h2>Real results without incentives</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, got 30 Google reviews in 25 days from fewer than 100 past customers, by asking, not paying (<a href="/results/cooling-comfort-google-reviews">case study</a>). Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days the same way (<a href="/results/presidential-roofing">case study</a>). Want to know how many you need? Our <a href="/guides/how-many-reviews-to-raise-google-rating">guide to raising your Google rating</a> has the math.</p>

<h2>What we do</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our <a href="/services/review-generation">review generation service</a> is built to follow Google's rules. Every customer gets the same Google review request by text and email after each job, with one follow-up, no filtering and no incentives. We reply to every review, and new clients get free custom NFC review cards for their team. It costs {{PRICE:reviews}}. See <a href="/pricing">pricing</a>, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      ["Can you incentivize Google reviews?", "No. Google's policy bans offering payment, discounts, free goods or free services in exchange for a review, or for changing or removing one. That applies even if you don't ask for a positive review."],
      ["Can I give a gift card for a Google review?", "No. A gift card in exchange for a review is payment, and Google bans it whether the review is good or bad. Those reviews can be removed and the profile restricted."],
      ["Are review raffles or giveaways allowed on Google?", "No. Entering customers into a prize draw for leaving a review is still a reward for posting, which Google's policy doesn't allow."],
      ["What happens if Google finds incentivized reviews?", "Google removes them and can restrict the profile, for example by blocking new reviews for a set period, unpublishing existing reviews for a set period, or showing customers a warning that fake reviews were removed. Owners are emailed first and can appeal."],
      ["Does the FTC allow review incentives?", "The FTC's rule allows incentives that don't require or imply a positive review, though undisclosed incentives can still break the FTC Act. Google's policy is stricter and bans incentives for Google reviews entirely."],
      ["Can I pay my techs a bonus for reviews?", "Be careful. Google bans asking staff to get a certain number of reviews or reviews with specific content, like their name. Reward job quality and asking every customer instead of review counts."],
      ["Are NFC cards and QR codes allowed?", "Yes. Google says you can ask customers to visit a Google link or scan a QR code. An NFC card just shares the same link. Give it to every customer, with no reward and no pressure."],
    ],
  },
];
