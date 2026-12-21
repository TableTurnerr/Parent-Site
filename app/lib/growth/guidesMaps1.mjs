// Google Maps spam guides, batch 1 (added 2026-12-06 morning by the daily growth run).
//
// report-fake-listings-on-google-maps: how a home-service owner spots and reports fake or spam competitor listings on
// Google Maps. Gap found in this run's competitor study of "garage door services reputation management" (we're ~7.5):
// page 1 is vendor pages (Marketing 360, EmbedMyReviews, PulseM, InstantPress, theStacc) that say "watch for fakes" but
// never show which Google form fits which problem, what evidence to collect, or what to expect afterwards. On our own site
// the topic was only a sentence or an FAQ on the garage door, plumbing and roofing ranking guides. Distinct from
// /guides/how-to-remove-fake-google-reviews (reviews on your own profile) and /guides/google-business-profile-suspended
// (your own profile): this page is about other listings on the map. Safety brake is on: the run's single new page.
//
// Facts: Google Maps Help "Report a business on Google Maps" (support.google.com/maps/answer/16109801), the Business
// Redressal Complaint form and the Business Profile guidelines (answer/3038177), all read 2026-12-06. Yearly numbers:
// Google's blog of 2025-04-07 (2024 figures, incl. 10,000+ fake locksmith listings), Google's Maps 101 post of
// 2021-02-18 (2020 user-reported removals), and Search Engine Roundtable's 2026-04-17 write-up of Google's 2025 figures.
// The free audit facts (top 5 competitors for your main search) come from app/(marketing)/free-google-maps-audit.
const DATE = "2026-12-06";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const MAPS_REPORT = (t = "Google Maps Help page on reporting a business") => A("https://support.google.com/maps/answer/16109801", t);
const REDRESS = (t = "Business Redressal Complaint form") => A("https://support.google.com/business/contact/business_redressal_form", t);
const GUIDELINES = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const EDIT_INFO = (t = "suggest an edit") => A("https://support.google.com/maps/answer/7084895", t);
const G_2024 = (t = "Google said in April 2025") => A("https://blog.google/products/maps/google-business-profiles-ai-fake-reviews/", t);
const G_2020 = (t = "Google's February 2021 Maps 101 post") => A("https://blog.google/products/maps/google-maps-101-how-we-tackle-fake-and-fraudulent-contributed-content/", t);
const G_2019 = (t = "a June 2019 post") => A("https://blog.google/products/maps/how-we-fight-fake-business-profiles-google-maps/", t);
const SER_2025 = (t = "Search Engine Roundtable reported in April 2026") => A("https://www.seroundtable.com/google-maps-spam-fighting-2025-41176.html", t);

export const guidesMaps1 = [
  {
    slug: "report-fake-listings-on-google-maps",
    path: "/guides/report-fake-listings-on-google-maps",
    title: "How to Report Fake Listings on Google Maps (Contractor's Guide)",
    description: "Fake or keyword-stuffed competitor listings taking your calls? Which Google form to use for each problem, what proof to collect, and what happens next.",
    h1: "How to report fake and spam listings on Google Maps",
    lede: "To report a fake business on Google Maps, open the listing, tap Suggest an edit, choose Place is closed or not here, then Offensive, harmful, or misleading. If the name, phone number or website looks like fraud, or you've found several fake listings, use Google's Business Redressal Complaint form instead, with screenshots and the Maps link for each one. Google doesn't promise action and won't send you updates, so collect proof first, report each problem through the right route, and check back in a couple of weeks.",
    eyebrow: "Google Maps spam", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want to see who's really beating you on the map?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a listing with no real business behind it (made-up address, a lead seller's phone number, a copy of someone else's name) can be reported as fake. A real business with keywords stuffed into its name can be fixed with a suggested edit. Fraud with names, phones or websites, or a batch of fakes, goes on the Business Redressal Complaint form. Screenshot everything first. And clean up your own profile before you report anyone: a report invites Google to look at the whole map, you included.</p></div>

<p>Fake listings are a real cost for home-service owners. When a homeowner with a broken spring, a burst pipe or a lockout taps a fake listing, the call goes to a lead seller or a scammer instead of a local company. Google fights this at huge scale, but its own numbers show how much gets through and how much it relies on reports from people like you.</p>

<h2>How big is the fake listing problem?</h2>
<ul>
<li>${G_2024()} that it removed or blocked <strong>more than 12 million fake Business Profiles in 2024</strong>, and that it took down over 10,000 listings run by one group that impersonated real locksmiths.</li>
<li>${SER_2025()} that Google removed <strong>over 13 million fake Business Profiles in 2025</strong>, the same order of size as the year before.</li>
<li>In ${G_2020()}, Google said that in 2020 it took down <strong>more than 300,000 Business Profiles reported by Google Maps users</strong>. Reports from real people still get fakes removed.</li>
</ul>
<p>Urgent trades are the favorite targets, because the homeowner calls the first listing that looks right: locksmiths, garage door repair, emergency plumbing, water damage, and roofing after a storm. If you're in one of these, checking your map is worth ten minutes a month. Our ${A("/guides/garage-door-reputation-management", "garage door reputation guide")} shows how this plays out in one trade.</p>

<h2>Fake, spam or just annoying? Check before you report</h2>
<p>Not every listing that outranks you breaks the rules. Report only what you can show breaks ${GUIDELINES()}. Reporting real competitors because you dislike them wastes your time and Google's, and it doesn't move you up.</p>
<table>
<thead><tr><th>What you see</th><th>Is it against the rules?</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Business name with keywords or a town added, like "Best 24/7 Garage Door Repair Springfield" when the truck says "Smith Doors"</td><td>Yes. The name must match the real-world name; Google lists service info and location info as not allowed</td><td>Suggest an edit with the real name; add proof (their website, truck or invoice)</td></tr>
<tr><td>Address at a mailbox store, a PO box or an empty lot</td><td>Yes. PO boxes, remote mailboxes and virtual offices aren't eligible</td><td>Report as fake (Place is closed or not here) or use the redressal form</td></tr>
<tr><td>Ten listings with different names, same phone number or same website</td><td>Likely. One business gets one profile per location</td><td>Business Redressal Complaint form, all of them at once</td></tr>
<tr><td>A listing that copies your name, logo or photos with someone else's number</td><td>Yes: misleading name and phone</td><td>Business Redressal Complaint form; warn customers on your own profile and website</td></tr>
<tr><td>A lead-generation company listed as if it were a local contractor</td><td>Google says lead generation agents aren't eligible for a Business Profile</td><td>Report as fake or use the redressal form, with what happened when you called</td></tr>
<tr><td>A real competitor with more reviews, or one that serves your town from 40 minutes away</td><td>No</td><td>Nothing to report. Beat them with reviews, photos and a better profile</td></tr>
<tr><td>A competitor's reviews look bought</td><td>Maybe. That's a review problem, not a listing problem</td><td>Report business conduct (see below)</td></tr>
</tbody>
</table>

<h2>The five-minute check for a suspicious listing</h2>
<ol>
<li><strong>Look up the address</strong> on Google Maps and in Street View. A mailbox store, a house that doesn't match, or a field is a red flag. (Service-area businesses are allowed to hide their address, so a hidden address alone proves nothing.)</li>
<li><strong>Visit the website.</strong> Does it show the same business name as the listing? Lead-seller sites often have no real name at all, or the same site sits behind several listings.</li>
<li><strong>Search the phone number.</strong> If it shows up on many listings with different names, note them all.</li>
<li><strong>Read the reviews.</strong> Many reviews posted within days of each other, with no job details, are worth a screenshot.</li>
<li><strong>Check the business name</strong> against their website, trucks and invoices. A name that only exists on Google is the classic keyword stuffing sign.</li>
</ol>

<div class="rfl-flow" role="img" aria-label="Six steps to report a fake listing on Google Maps. 1, Spot: a listing looks wrong. 2, Check: address, website, phone, reviews and name. 3, Save proof: screenshots and the Google Maps link. 4, Pick the route: suggest an edit, report as fake, the redressal form, or report business conduct. 5, Wait about two weeks: Google sends no updates. 6, Recheck: if it's still there, send the redressal form with more proof. Your own profile should be clean before you start.">
<p class="rfl-title">From "that looks fake" to a report Google can act on</p>
<ol class="rfl-steps">
<li class="rfl-step"><span class="rfl-num">1</span><span class="rfl-name">Spot</span><span class="rfl-what">A listing looks wrong</span></li>
<li class="rfl-step"><span class="rfl-num">2</span><span class="rfl-name">Check</span><span class="rfl-what">Address, website, phone, reviews, name</span></li>
<li class="rfl-step"><span class="rfl-num">3</span><span class="rfl-name">Save proof</span><span class="rfl-what">Screenshots + the google.com/maps link</span></li>
<li class="rfl-step"><span class="rfl-num">4</span><span class="rfl-name">Pick the route</span><span class="rfl-what">Edit, report as fake, redressal form or conduct</span></li>
<li class="rfl-step"><span class="rfl-num">5</span><span class="rfl-name">Wait</span><span class="rfl-what">About two weeks; no status updates</span></li>
<li class="rfl-step rfl-last"><span class="rfl-num">6</span><span class="rfl-name">Recheck</span><span class="rfl-what">Still there? Redressal form with more proof</span></li>
</ol>
<p class="rfl-note">Before step 1: make sure your own profile follows the same rules.</p>
</div>

<h2>Which Google report to use for each problem</h2>
<p>Google has several routes, and each one only handles certain problems. Picking the wrong one is the most common reason nothing happens. The routes below come from the ${MAPS_REPORT()} and the redressal form itself (both read December 6, 2026).</p>
<table>
<thead><tr><th>Problem</th><th>Route</th><th>Steps</th></tr></thead>
<tbody>
<tr><td>Wrong name, phone, hours or keywords in a real business's name</td><td>Suggest an edit</td><td>Open the listing, tap ${EDIT_INFO("Suggest an edit")}, then change the name or other details</td></tr>
<tr><td>Listing for a business that doesn't exist where it says</td><td>Report as misleading</td><td>Suggest an edit, then <em>Place is closed or not here</em>, then <em>Offensive, harmful, or misleading</em>, then Submit</td></tr>
<tr><td>Name, phone or website that looks like fraud (copycats, hijacked numbers, lead sellers), or several fakes at once</td><td>${REDRESS()}</td><td>Your name, email, the business being harmed, the Maps link for each listing, what's wrong (title, address, phone, website, or "this business doesn't exist") and your explanation. Upload a spreadsheet for 10 or more</td></tr>
<tr><td>A business paying for reviews or offering discounts for them</td><td>Report business conduct</td><td>In the Google Maps app: Suggest an edit on the listing, then <em>Report business conduct</em> at the bottom</td></tr>
<tr><td>A single fake or abusive review on your own profile</td><td>Review report</td><td>See ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}</td></tr>
</tbody>
</table>
<p>The redressal form is clear about its limits: it's only for fraud involving a business's name, phone number or website, not for simple corrections. Google says it can't guarantee any action and won't update you on the status.</p>

<h2>What proof to collect before you report</h2>
<ul>
<li>A screenshot of the full listing: name, address or service area, phone, website, categories and hours, with the date visible.</li>
<li>The Maps link for each listing. The redressal form asks for links that start with <em>https://www.google.com/maps</em>. Use the Share button on the listing, then open the link in a browser to get the full address.</li>
<li>Street View of the address, if it's a mailbox store, a residence that doesn't match, or an empty lot.</li>
<li>The real business name from their website, truck or invoice, for keyword stuffing.</li>
<li>For copycats of your business: your own Business Profile link, your website and a photo of your branded truck or invoice.</li>
<li>Notes from customers who called the fake listing thinking it was you: the date, what they were told, and what they were charged. Leave out their names and numbers.</li>
</ul>

<h2>How to write the redressal complaint</h2>
<p>The form asks you to explain why each listing is misleading and to quote the exact content. Keep it short and factual. Google reviews the complaint against its guidelines, so name the rule:</p>
<div class="callout"><p><strong>Example:</strong> "These 6 listings share the phone number (555) 010-0199 and the website example-door-help.com but use 6 different business names. The addresses are a UPS Store and five homes in Street View with no business sign. Google's guidelines don't allow mailboxes at remote locations or more than one profile per business. Callers who reached this number told us they were quoted one price and charged far more. Screenshots attached."</p></div>
<p>No threats, no guesses about who's behind it, no claims you can't show. One clear complaint with proof beats five angry ones.</p>

<h2>What happens after you report</h2>
<ul>
<li><strong>No status updates.</strong> The redressal form says so plainly. Check the listing yourself after about two weeks.</li>
<li><strong>Edits can be rejected.</strong> A suggested edit can be turned down or quietly changed back. If it keeps coming back, move up to the redressal form with more proof.</li>
<li><strong>Your report fills a gap.</strong> Google's own systems catch most fakes: in ${G_2019()}, Google said its internal systems made more than 85 percent of fake profile removals the year before. Reports cover the ones those systems miss.</li>
<li><strong>Don't spam the forms.</strong> One complete report per problem. Sending the same complaint every day doesn't help.</li>
</ul>

<h2>Clean up your own profile first</h2>
<p>When you report a listing, you're asking Google to look closely at that part of the map, and your profile is on it. Before you report, check yours against the same ${GUIDELINES("guidelines")}:</p>
<ul>
<li>Your business name on Google matches your trucks, invoices and website, with no added keywords or towns.</li>
<li>If customers don't come to you, your address is hidden and you list a service area instead (Google says no farther than about 2 hours' drive).</li>
<li>No virtual office or mailbox store as your address.</li>
<li>One profile per business location, not one per town or per service.</li>
<li>No reviews you paid for, swapped or wrote yourself.</li>
</ul>
<p>If any of these is off, fix it first. If your profile is already suspended, read ${A("/guides/google-business-profile-suspended", "what to do if your Business Profile is suspended")}. To see what's legitimately moving your ranking, read ${A("/guides/how-to-rank-higher-on-google-maps", "how to rank higher on Google Maps")}.</p>

<h2>Don't fight spam with spam</h2>
<p>It's tempting to copy what works for the fake listings: stuff "24/7 Emergency" into your name, open a second profile, buy a batch of reviews. Those are the same things Google removes millions of profiles for, and the real business has far more to lose than a spammer who can open a new listing tomorrow. What fakes can't copy is years of real reviews that name your techs and your towns, real job photos, and a phone that gets answered. That's where your effort pays.</p>

<h2>If someone copies your business</h2>
<ol>
<li>Report the copycat through the ${REDRESS("redressal form")}, choosing title, phone or website as the misleading content, with your own profile link as proof.</li>
<li>Post an update on your Business Profile and a note on your website with your one real phone number.</li>
<li>Always send customers your direct Google review link, so reviews land on your real profile and not the copy. Our ${A("/tools/google-review-link-generator", "review link generator")} makes it.</li>
<li>When a reviewer describes a job you have no record of, reply politely that you can't find their job, give your real number, and mention they may have called another listing.</li>
</ol>

<h2>Where TableTurnerr fits</h2>
<p>We're a small, owner-run marketing company for home-service businesses. We don't remove listings (only Google can), and we won't promise a report works. What we can do is show you the map clearly. Our ${A("/free-google-maps-audit", "free Google Maps audit")} lists the top 5 businesses Google shows for your main search, with their ratings and review counts next to yours, so you can see whether you're losing to real competitors or to listings that shouldn't be there. We go through it with you on a 15-minute call, owner to owner.</p>
<p>If you'd rather not deal with it yourself, we manage Google Business Profiles for home-service companies: you own it, we manage it. Real Google reviews from your customers are part of that; see ${A("/services/google-business-profile", "our Google Business Profile service")} and ${A("/services/review-generation", "how our review service works")}. Call (332) 333-1008 to talk to an owner.</p>
`,
    faq: [
      ["How do I report a fake business on Google Maps?", "Open the listing, tap Suggest an edit, choose Place is closed or not here, then Offensive, harmful, or misleading, and submit. For fraud involving the business name, phone number or website, or for several fake listings at once, use Google's Business Redressal Complaint form with the Maps link for each listing and screenshots."],
      ["What is the Google Business Redressal Complaint form?", "It's Google's form for reporting misleading information or fraud on Google Maps related to a business's name, phone number or website. It asks for your name and email, the business being harmed, each listing's Maps link, what's misleading, and a detailed explanation. You can upload a spreadsheet for 10 or more listings. Google says it can't guarantee action and won't send status updates."],
      ["How do I report a competitor for keyword stuffing their business name?", "Open their listing, tap Suggest an edit and change the name to their real-world name, the one on their website, trucks or invoices. Google's guidelines don't allow service or location information in a business name. If the edit is rejected or reverses, use the redressal form with proof of the real name."],
      ["How long does Google take to remove a fake listing?", "Google doesn't publish a time and the redressal form says you won't get updates. Check the listing yourself after about two weeks. If it's still there, send the redressal form with more proof rather than resubmitting the same report."],
      ["Can I get in trouble for reporting a competitor?", "Not for an honest report backed by proof. Reporting real businesses you simply compete with wastes your time. Before reporting, make sure your own profile follows the same rules, since a report brings attention to that part of the map."],
      ["Is a service-area business without an address a fake listing?", "No. Google tells service-area businesses to hide their address and list a service area instead. A hidden address alone isn't a sign of spam; a fake street address, a mailbox store or a virtual office is."],
      ["Someone made a Google listing with my business name. What do I do?", "Report it through the Business Redressal Complaint form, choosing the name, phone or website as the misleading content, and include your own profile link and proof. Post your real phone number on your profile and website, and always send customers your direct review link so reviews land on your real profile."],
    ],
  },
];
