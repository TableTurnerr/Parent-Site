// gbp-suspended page upgrades (2026-12-05). See ./apply.mjs for the format.
//
// What changed: the 8 trade-swapped "Google Business Profile suspended" blueprint guides below had their generic intro,
// generic rule table, generic step-by-step, generic video section, cost block, documents block and closing pitch
// replaced with sections built around each trade's own suspension triggers, a trade-specific pre-appeal checklist or
// evidence table (format varies per page), a suspension vs verification vs restriction triage written for that trade's
// situation, and what to do with calls, leads and review requests while the profile is down.
//   roofer: storm-town listings, virtual offices, storm-lead numbers; fix-and-attach table; storm-surge call plan.
//   pest control: licensed names vs keyword names (license test table); franchise vs independent appeals; swarm season.
//   landscaper: home-based setups list; worked appeal example; winter "temporarily closed" vs suspended triage table.
//   tree service: "24/7 Emergency" in names and hours, stump grinding profiles; pre-appeal checklist table; storm calls.
//   concrete: category choice and city-keyword names; rejected edit vs re-verification vs suspension; fix-to-proof table.
//   deck builder: manufacturer badges in names, deck + fence listings; re-verification after category edits; pipeline.
//   pressure washing: add-on listings (windows, holiday lights, towns) table; checklist; failed video vs suspension.
//   cleaning: home address, renames, franchise duplicates, staff profiles; evidence table; recurring vs new clients.
//
// Sources read 2026-12-05 (Google policy statements on these pages are paraphrased from them):
//   https://support.google.com/business/answer/3038177  (Guidelines for representing your business on Google)
//   https://support.google.com/business/answer/4569145  (Fix suspended or disabled profiles)
//   https://support.google.com/business/answer/13597551 (Appeal Business Profile content and profile restrictions)
//   https://support.google.com/business/answer/7107242  (Verify your business: methods, timing, postcards, re-verification)
//   https://support.google.com/business/answer/14271705 (Video verification requirements)
//   https://support.google.com/business/answer/7249669  (Choose a business category)
// Trade record links in the documents tables were already on these pages (from blueprint/refine.mjs and tradeProof.mjs).

const a = (href, label) => `<a href="${href}" rel="noopener">${label}</a>`;
const RULES = "https://support.google.com/business/answer/3038177";
const SUSP = "https://support.google.com/business/answer/4569145";
const APPEAL = "https://support.google.com/business/answer/13597551";
const TOOL = "https://support.google.com/business/?p=manage_appeals";
const VERIFY = "https://support.google.com/business/answer/7107242";
const VIDEO = "https://support.google.com/business/answer/14271705";
const CATS = "https://support.google.com/business/answer/7249669";
const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const drops = [/verification video/i, /What documents prove/i, /Can TableTurnerr/i];

export const guideUpgrades = {
  // ---------------------------------------------------------------- ROOFER
  "google-business-profile-suspended-roofer": {
    lede: `Roofing profiles get suspended most often for storm-season shortcuts: a second listing in a hail town, a virtual office address, a name like "Hail Damage Roof Repair Denver", or a storm-lead company's phone number on the profile. Here's how to tell a suspension from a verification hold, what to fix and attach before you appeal, and how to keep roof calls coming while Google reviews it.`,
    intro: `<div class="callout"><p><strong>Short version for roofers:</strong> most roofing suspensions trace back to what happened after the last big storm: a listing opened in a town where you have no staffed office, a suite at a virtual office, or a name rewritten for storm searches. Open ${a(TOOL, "Google's appeals tool")} to see the policy Google cited, undo the storm-season shortcuts, and file one appeal with your license and registration in the exact profile name. If the tool shows no decision and your dashboard says "Get verified", you aren't suspended, you're unverified, and the fix is different. Meanwhile, answer every call: a homeowner who can't find you after hail calls the next roofer on the list.</p></div>`,
    replace: [
      {
        h2: /^Why was my roofing company's Google profile suspended/,
        html: `<h2>Did storm work get my roofing company's Google profile suspended?</h2>
<p>Often, yes. ${a(SUSP, "Google's suspension help page")} only says it may suspend or disable profiles that break its guidelines, and the appeals tool names the policy for yours. But for roofers the cause usually starts with a storm. Here's how the common storm-season moves line up with ${a(RULES, "Google's guidelines for representing your business")}.</p>
<h3>You opened a listing in the town the hail hit</h3>
<p>A listing in the storm town gets calls fast, which is why crews do it. Google allows a profile for each real location, but a roofer without a storefront gets one service-area profile, and any address you show publicly needs a permanent sign with your business name on it. A hotel room, a trailer rented for the season or a friend's garage doesn't qualify. Add the storm town to the service areas on your main profile instead, keeping the whole area within roughly 2 hours of driving from your base, which is the limit Google sets for most businesses.</p>
<h3>You used a virtual office or a UPS Store box to look local</h3>
<p>Google treats a rented mailing address you don't work from as a virtual office, and those aren't eligible. P.O. boxes and remote mailboxes aren't accepted either. A co-working desk only counts with clear signage and your own staff there during business hours. If you run the company from home or a shop, use that address and hide it.</p>
<h3>You renamed the profile for storm searches</h3>
<p>"Summit Roofing - Hail &amp; Wind Damage Experts Denver" adds services, a city and a tagline, all of which Google keeps out of business names. The name should match your license, trucks and yard signs. A GAF or Owens Corning credential belongs in your description and photos, not the name: Google lets a business use another brand's name only when it's an authorized seller fully dedicated to that brand, and a roofer who installs several manufacturers' shingles isn't.</p>
<h3>A storm-lead company put its number on the profile</h3>
<p>Some canvassing and lead outfits ask for manager access and swap in their own call-routing line. Google wants a number that reaches your location and that your business directly controls. Put your own line back and remove any manager on the profile you don't recognize.</p>`,
      },
      {
        h2: /^How to fix a suspended roofing profile/,
        html: `<h2>What should a roofer fix and attach before appealing?</h2>
<p>${a(APPEAL, "Google's appeals page")} says an appeal can be submitted once and asks you not to send several for the same issue. So fix everything first, then attach proof whose name and address match the profile exactly:</p>
<table>
<thead><tr><th>What you found</th><th>Fix it like this</th><th>Attach</th></tr></thead>
<tbody>
<tr><td>A second listing for a storm town</td><td>Remove it; add the town as a service area on the main profile</td><td>Nothing extra. Say what you removed in the note.</td></tr>
<tr><td>"Hail Damage", "Free Inspections" or a city in the name</td><td>Change it back to the registered name</td><td>LLC registration or state roofing license in that name</td></tr>
<tr><td>A virtual office, suite or mailbox address</td><td>Switch to the address you really work from; hide it if homeowners don't visit</td><td>Utility bill or lease at that address</td></tr>
<tr><td>A lead company's tracking number</td><td>Put your own local line back</td><td>Phone bill in the business name</td></tr>
<tr><td>A service area covering half the state</td><td>Trim it to towns your crews actually roof</td><td>Nothing. Mention it.</td></tr>
</tbody>
</table>
<p><strong>A note that works:</strong> "We're a licensed roofer based in Aurora serving Denver-area homeowners. After the June hail we opened a second listing for Parker; it's removed and Parker is now a service area. We also changed our name back to Summit Roofing, the name on our license and trucks. Attached: LLC registration, state roofing license, phone bill." Google says decisions can take up to 5 business days and arrive by email. A denial isn't the end: you can ask for another review if you have new evidence.</p>
<p>The screens are walked through in ${a("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${a("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>`,
      },
      {
        h2: /^Stuck unverified: what a roofer's verification video needs/,
        html: `<h2>Suspended, unverified or restricted: which one is your roofing profile?</h2>
<p>Roofers often call a profile "suspended" when it's really stuck in verification, and the fixes point in opposite directions. Check before you do anything:</p>
<table>
<thead><tr><th>What you see</th><th>What it is</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>The appeals tool lists a decision with a date, reason and policy</td><td>A suspension. Google's help page covers suspended and disabled profiles together, through the same appeals process.</td><td>Fix the cause, then appeal once</td></tr>
<tr><td>A "Get verified" button or a video or postcard request, and nothing in the appeals tool</td><td>Verification, not a penalty</td><td>Finish the method Google offers. ${a(VERIFY, "Google's verification page")} says reviews take up to 5 business days.</td></tr>
<tr><td>Google asks you to verify again right after you edited the name, category or service areas post-storm</td><td>Re-verification triggered by the edit</td><td>Verify, and hold off on more edits until it clears</td></tr>
<tr><td>Every profile under your Google account went down at once, and you can't claim or create others</td><td>An account restriction</td><td>Appeal on your My accounts page first, then the profile</td></tr>
</tbody>
</table>
<h3>If Google asks a roofer for a video</h3>
<p>Film at your base, not on a customer's roof: ${a(VIDEO, "Google's video rules")} ask you to show where the business operates, and a customer's house isn't it. One live, unedited take of 30 seconds or more: a street sign near your shop or home, then the equipment (ladders, a dump trailer, shingle bundles, nail guns, tear-off shovels), then you unlocking a truck with your logo. No ID or bank numbers, and no faces of crew or homeowners. Our ${a("/guides/google-business-profile-video-verification", "video verification shot list")} covers filming, and ${a("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>`,
      },
      {
        h2: /^What does every week offline cost a roofer/,
        html: `<h2>A storm hits while you're suspended: how do you keep getting roof calls?</h2>
<p>Google says the public can't open a removed profile. After hail, homeowners search, can't find you, and call whoever shows up.</p>
<div class="callout"><p><strong>Example (made-up numbers, swap in yours):</strong> your profile brought 12 calls a month (your performance report shows the real figure). Half are real roof leads and 1 in 4 of those sign at $9,500. A dark month costs 12 × 50% × 25% × $9,500 = about <strong>$14,250 in signed work</strong>. A storm month can bring several times the normal calls, so the real loss can be several times that.</p></div>
<ul>
<li><strong>Make your number findable without Maps.</strong> Your website should come up for your own company name with the phone at the top. Check your Bing Places and Apple Business Connect listings too.</li>
<li><strong>Answer every call in the surge.</strong> With three crews on roofs, calls go to voicemail and homeowners keep dialing down the list. ${a("/marketing/roofing/missed-call-text-back", "Missed-call text-back for roofers")} or an answering service holds the lead until you call back.</li>
<li><strong>Lean on yard signs.</strong> Neighbors of a roof you're replacing usually had the same storm. Make sure the sign shows a phone number, not just a logo.</li>
<li><strong>Pause Google review requests.</strong> A review link to a profile the public can't open goes nowhere. Keep a list of finished roofs and ask once you're back; that's when a push like ${a("/results/presidential-roofing", "Presidential Roofing's")} works (a Utah roofer that went from 27 to 43 Google reviews in 20 days).</li>
<li><strong>Don't open a replacement profile.</strong> Google's suspension page tells you not to create a new profile for the same business, and a duplicate gives the reviewer a fresh reason to say no.</li>
</ul>
<p>More on storm-season call handling in the ${a("/guides/roofing-storm-season-playbook", "roofing storm season playbook")} and ${a("/guides/missed-call-cost-for-roofers", "what a missed call costs a roofer")}.</p>`,
      },
      {
        h2: /^Documents that prove you're a real roofer/,
        html: `<h2>Which roofing records carry the most weight with a reviewer?</h2>
<p>Google's own list is short: business registration, a business license, tax certificates and utility bills, with the name and address matching the profile. Roofing has more public records than most trades to back that up, because manufacturers and some states publish lookups a reviewer can check without calling you:</p>
<table>
<thead><tr><th>Record</th><th>Why it helps a roofer's appeal</th><th>Anyone can check it?</th></tr></thead>
<tbody>
<tr><td>${a("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/", "State roofing license where one exists (California's C-39)")}</td><td>Ties your business name to a state record. Not every state licenses roofers statewide, so a city or county license may be what you have.</td><td>Yes</td></tr>
<tr><td>${a("https://www.gaf.com/en-us/roofing-contractors", "GAF contractor finder (Certified, Master Elite)")}</td><td>GAF lists credentialed roofers by zip code, with the company name it approved.</td><td>Yes</td></tr>
<tr><td>${a("https://www.owenscorning.com/en-us/roofing/contractors", "Owens Corning Roofing Contractor Network")}</td><td>Preferred and Platinum Preferred contractors show up in its zip-code finder.</td><td>Yes</td></tr>
<tr><td>${a("https://www.certainteed.com/find-a-pro", "CertainTeed Find a Pro (ShingleMaster)")}</td><td>A public profile showing the credential and the year it was earned.</td><td>Yes</td></tr>
<tr><td>${a("https://nrca.net/Members", "NRCA member directory")}</td><td>National Roofing Contractors Association membership.</td><td>Yes</td></tr>
</tbody>
</table>
<p>One catch: a manufacturer listing only helps if it shows the same business name as the profile. If GAF lists "Summit Roofing &amp; Exteriors LLC" and Google shows "Summit Roofing", explain the difference in one line of your note so the reviewer doesn't stop there.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company that works with roofers and other home-service businesses. If your profile is suspended, call ${PHONE} and you'll talk it through with an owner. If it's stuck unverified, our offer is simple: Get verified for free in under 3 days, on one free call. ${a("/results/cooling-comfort", "Cooling Comfort")}, an HVAC company stuck unverified for months, was verified 3 days after that call. Google decides every verification and appeal, so no one can promise you the outcome. Once you're live, ${a("/marketing/roofing/google-business-profile", "Google Business Profile management for roofers")} keeps your name, address and service areas inside the rules through storm season. It costs {{PRICE:gbp}}, and you stay the owner. See ${a("/services/google-business-profile", "how we manage profiles")} and the rest of our ${a("/marketing/roofing", "roofing marketing")}.</p>`,
      },
    ],
    drop: [/^Why roofing profiles get a closer look/],
    faq: [
      ["Can a roofer keep a Google listing in a storm town after the work is done?", "Only if you keep a real, staffed location there with a permanent sign. Otherwise remove the listing and add the town as a service area on your main profile, within about 2 hours' drive of your base."],
      ["How long does a roofing profile appeal take?", "Google says appeal reviews can take up to 5 business days, and it emails you the decision. You get one appeal per decision, so fix the name, address and duplicate listings before you submit."],
      ["Should a roofer keep sending Google review requests while suspended?", "No, pause them until the profile is back. The public can't open a suspended profile, so a review link has nowhere to go. Keep a list of finished jobs and ask after reinstatement."],
      ["Can TableTurnerr help with a suspended roofing profile?", "Yes, call (332) 333-1008 and talk to an owner about what Google flagged. For a profile stuck in verification, our offer is to get you verified for free in under 3 days. Google makes the final call on every appeal and verification."],
    ],
    dropFaq: [...drops, /listing in every town they serve/i],
    updated: "2026-12-05",
    addMinutes: 1,
  },

  // ---------------------------------------------------------------- PEST CONTROL
  "google-business-profile-suspended-pest-control-company": {
    lede: `Pest control profiles get suspended for things the trade does every day: a name that reads like a search ("Termite & Bed Bug Exterminator Near Me"), separate listings for a termite or mosquito brand, a "branch" at a technician's house, or a service area as wide as your longest route. If "Termite & Pest Control" is your real licensed name, it can stay. Here's how to work out what Google flagged, who should appeal, and how to keep spring calls coming.`,
    intro: `<div class="callout"><p><strong>Short version for pest control:</strong> start with your state pest control license. If the words in your profile name are on it, the name is probably not the problem; if you added them for Google, take them off. Next, look for duplicates: termite, mosquito or wildlife listings, or a branch that's really a tech's home, all folded into one profile. Then appeal once from ${a(TOOL, "Google's appeals tool")} with your license record attached. Franchise locations may need the franchisor to act. If the tool lists no decision at all, you're dealing with verification, not a suspension.</p></div>`,
    replace: [
      {
        h2: /^Why was my pest control company's Google profile suspended/,
        html: `<h2>Is "Termite &amp; Pest Control" in my name the reason I got suspended?</h2>
<p>Only if it isn't your real name. ${a(RULES, "Google's guidelines")} ask for the name you use in the real world, on your trucks, uniforms and paperwork, and they rule out added service words, locations and taglines. Plenty of pest companies have "Termite" or "Exterminating" in their legal name, and that's allowed. The test is your license:</p>
<table>
<thead><tr><th>Name on the profile</th><th>Name on the state license</th><th>Verdict</th></tr></thead>
<tbody>
<tr><td>Coastal Termite &amp; Pest Control</td><td>Coastal Termite &amp; Pest Control, Inc.</td><td>Fine. Keep the license handy for the appeal.</td></tr>
<tr><td>Coastal Pest - Termite, Bed Bug &amp; Mosquito Control Tampa</td><td>Coastal Pest Solutions LLC</td><td>Services and a city were added. Change it to "Coastal Pest Solutions".</td></tr>
<tr><td>Exterminator Near Me Tampa</td><td>Coastal Pest Solutions LLC</td><td>That's a search phrase, not a name. Change it back.</td></tr>
</tbody>
</table>
<p>Adding "Inc." or "LLC" is optional, and Google says legal terms need real-world proof if you include them, so most companies leave them off.</p>
<h3>Other things that get pest control profiles flagged</h3>
<ul>
<li><strong>A listing per service line.</strong> A termite division, a mosquito brand and a wildlife-removal name run by the same techs, office and phone are one business to Google. Separate pages are for public-facing departments that run as distinct entities, each with its own name and category.</li>
<li><strong>"Branches" at a tech's house.</strong> A real branch with staff and trucks dispatched from it can have its own profile. A route tech's home in the next county can't, and Google's guidelines also say support staff shouldn't create their own profiles.</li>
<li><strong>A route-wide service area.</strong> Quarterly routes stretch far. Google's guideline is about 2 hours of driving from your base for most businesses, though it allows that some can justify more.</li>
<li><strong>A lead-gen or call-center number</strong> instead of a line your business directly controls.</li>
</ul>`,
      },
      {
        h2: /^How to fix a suspended pest control profile/,
        html: `<h2>Franchise or independent: who fixes and appeals a pest control profile?</h2>
<p>Pest control has more franchise and branch operations than most trades, and that changes who has to act.</p>
<h3>If you're a franchisee</h3>
<p>Many franchise systems create and manage location profiles centrally, so ask your franchisor before you touch anything. The appeal has to come from the Google account linked to the profile. The brand name itself is rarely the issue: Google allows another brand's name for authorized sellers fully dedicated to it, which describes a franchisee. The usual problem is a duplicate, one profile the franchisor made and one you made in your first year. Get one removed instead of appealing both.</p>
<h3>If you're independent</h3>
<ol>
<li>Open the appeals tool signed in as the owner and write down the policy it cites.</li>
<li>Compare the profile name, letter for letter, with your state pest control business license.</li>
<li>Remove termite, mosquito and wildlife listings and add that work as services on the main profile.</li>
<li>Set the address to where your trucks and products are actually kept, and hide it if customers don't come there.</li>
<li>Attach the license record plus one more document (registration or a utility bill) with the same name and address, write a few factual sentences on what you changed, and submit once.</li>
</ol>
<p>${a(APPEAL, "Google's appeals page")} says decisions can take up to 5 business days and come by email. If it's denied, you can ask for another review with new evidence.</p>`,
      },
      {
        h2: /^Stuck unverified: what a pest control verification video needs/,
        html: `<h2>Suspended or still unverified: how can a pest control owner tell?</h2>
<p>Three checks, in this order:</p>
<ol>
<li><strong>The appeals tool.</strong> A decision for your profile with a policy and a status such as "Eligible for appeal" means a suspension. ${a(SUSP, "Google's help page")} handles suspended and disabled profiles in the same process. If nothing is listed, go to step 2.</li>
<li><strong>The profile dashboard.</strong> A "Get verified" button or a request for a video or code means Google hasn't finished verifying you. That's not a penalty, and ${a(VERIFY, "Google says")} verification reviews take up to 5 business days.</li>
<li><strong>All your locations at once.</strong> If every branch profile under your account went down together, that points to an account restriction. Lift it from your My accounts page before appealing any single profile.</li>
</ol>
<h3>What a pest control verification video should show</h3>
<p>${a(VIDEO, "Google's video rules")} want one live, unedited take of at least 30 seconds showing where you operate, the tools you use and proof you run the business. For pest control: a street sign near your base, then the truck with its locked product box, a backpack sprayer, a duster, bait stations and traps, and you unlocking the branded truck. Keep customer addresses, account numbers and other people's faces out of frame.</p>`,
      },
      {
        h2: /^What does every week offline cost a pest control company/,
        html: `<h2>Suspended in swarm season: what happens to your pest control calls?</h2>
<p>Your quarterly customers already have your number. The calls you lose are new ones: termite swarmers at a window in spring (timing varies by species and region), ants in a kitchen, a bed bug panic after a trip. Those people search, and when your profile won't open they call the next company.</p>
<div class="callout"><p><strong>Example (made-up numbers, use yours):</strong> 20 calls a month from the profile, 60% real new customers, half of those book: 6 new customers. At $250 a first visit that's $1,500. Count the plans that follow (say 40% sign a $1,000 two-year quarterly plan) and each new customer is worth about $650, so a dark month costs <strong>about $3,900</strong>. In spring, when calls climb, it's more.</p></div>
<ul>
<li><strong>Ask service-plan customers for referrals now.</strong> They're the people most likely to recommend you while Maps can't.</li>
<li><strong>Answer new-customer calls.</strong> A tech in a crawlspace can't pick up. ${a("/marketing/pest-control/missed-call-text-back", "Missed-call text-back for pest control")} keeps the caller until someone calls back.</li>
<li><strong>Give each main pest its own page on your website</strong> with your phone number, so someone searching "termite inspection" plus your town can still find you outside the map.</li>
<li><strong>Pause Google review requests</strong> until the profile is back, and keep a list of happy customers to ask then.</li>
</ul>
<p>More in the ${a("/guides/pest-control-spring-rush-playbook", "pest control spring rush playbook")} and ${a("/guides/missed-call-cost-for-pest-control-companies", "what missed calls cost a pest control company")}.</p>`,
      },
      {
        h2: /^Documents that prove you're a real pest control company/,
        html: `<h2>Which pest control records should go with the appeal?</h2>
<p>Start with Google's list: business registration, a business license, a tax certificate or a utility bill, each with the profile's exact name and address. Then add a state record. Pest control is regulated by the state, usually through the agriculture department, and many states publish a license search a reviewer can check in a minute.</p>
<table>
<thead><tr><th>Record</th><th>What it adds</th><th>Public lookup?</th></tr></thead>
<tbody>
<tr><td>${a("https://aessearch.fdacs.gov/companysearchr.asp", "State pest control business and applicator license (Florida FDACS, California SPCB)")}</td><td>Links your business name to a state license to treat homes</td><td>In many states</td></tr>
<tr><td>${a("https://www.qualitypro.org/find-a-pro/", "QualityPro accreditation")}</td><td>An industry accreditation with its own public finder</td><td>Yes</td></tr>
<tr><td>${a("https://www.pestworld.org/find-a-pest-control-professional/", "NPMA Find a Pest Control Professional")}</td><td>National Pest Management Association membership, listed on its consumer site</td><td>Yes</td></tr>
</tbody>
</table>
<p>Rebranded? If your license still carries an older name, attach the amendment or new registration too, so the reviewer doesn't see two names and stop.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run team doing marketing for pest control companies and other home-service businesses. Suspended profile? Call ${PHONE}; an owner picks up and goes through what Google flagged with you. Stuck unverified? Our offer: Get verified for free in under 3 days, on one free call. Google has the final say on every appeal and verification, so treat anyone promising reinstatement with suspicion. After that, ${a("/marketing/pest-control/google-business-profile", "Google Business Profile management for pest control")} keeps one clean profile per real location, with services and service areas set up the way Google expects. It costs {{PRICE:gbp}}, and the profile stays yours. More on ${a("/services/google-business-profile", "profile management")} and ${a("/marketing/pest-control", "pest control marketing")}.</p>`,
      },
    ],
    faq: [
      ["Can my pest control company have a Google profile for each branch office?", "Yes, if each branch is a real, staffed location your trucks run from. A tech's home or a mailbox doesn't count. Every branch profile should use the same business name."],
      ["Do I have to take 'Termite' out of my Google business name?", "Only if it isn't part of your licensed business name. If you added it for search, Google's guidelines say it has to come off; list termite inspection and treatment as services and in your description instead."],
      ["Who appeals a suspended pest control franchise profile?", "Whoever manages the profile in Google, which in many franchise systems is the franchisor. Ask them before you appeal, and don't create a second profile for your location."],
      ["Can TableTurnerr help my suspended pest control profile?", "Call (332) 333-1008 and an owner will go through what Google flagged. If the profile is stuck in verification instead, our offer is to get you verified for free in under 3 days. Google decides the outcome."],
    ],
    dropFaq: [...drops, /Exterminator or Bed Bugs/i],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- LANDSCAPER
  "google-business-profile-suspended-landscaper": {
    lede: `Landscaping profiles get suspended for setups that are normal in the trade: a home address with trailers out back showing on Maps, separate listings for lawn care, hardscaping and snow removal, a P.O. box, or a name like "Lawn Care & Landscaping Plano". This guide covers what to fix, a worked appeal, how a winter closure differs from a suspension, and how to keep spring calls coming.`,
    intro: `<div class="callout"><p><strong>Short version for landscapers:</strong> if your profile went dark, check ${a(TOOL, "Google's appeals tool")} before anything else. A decision listed there means a suspension. No decision plus a "Get verified" prompt means verification. A "temporarily closed" label you set yourself in November is neither. For a real suspension, the usual landscaping fixes are hiding a home address, folding a snow or hardscape listing into one profile, and trimming the name to what's on your truck doors. Appeal once with matching documents, and try to have it done by winter's end: a profile that's down in March costs you the busiest booking weeks of the year.</p></div>`,
    replace: [
      {
        h2: /^Why was my landscaping company's Google profile suspended/,
        html: `<h2>What gets a home-based landscaping company suspended?</h2>
<p>Most landscapers run from home or a yard with trailers and a skid steer parked out back. ${a(RULES, "Google's guidelines")} are clear about that setup, and most suspensions come from one of these:</p>
<ul>
<li><strong>Your home address is public.</strong> If customers don't come to you, Google expects a service-area business to hide the address. Showing one also means Google expects a permanent sign with your business name there, which most houses don't have.</li>
<li><strong>Snow removal got its own listing.</strong> Same owner, same trucks, same phone, different season. Google wants one profile per business; plowing goes on the main profile as a service.</li>
<li><strong>A second name for hardscaping or irrigation.</strong> If "Green Leaf Hardscapes" shares your crew, phone and address, it reads as a duplicate. If it truly is a separate company, it needs its own real base, not your garage.</li>
<li><strong>A P.O. box or mailbox-store address.</strong> Google doesn't accept either. Use the place you actually work from and hide it.</li>
<li><strong>"Lawn Care &amp; Landscaping Plano" as the name.</strong> Services and cities stay out of business names. Use what's on your registration and trucks.</li>
<li><strong>A service area drawn around the whole metro.</strong> Google's guideline for most businesses is about 2 hours of driving from base, and mowing routes rarely need anything close to that.</li>
</ul>
<p>One exception: if customers really do come to your yard during posted hours, say to buy mulch or stone, you can show the address, as long as your business name is on a permanent sign there.</p>`,
      },
      {
        h2: /^How to fix a suspended landscaping profile/,
        html: `<h2>Worked example: a landscaping appeal from suspension to submit</h2>
<p>Here's how it plays out for a made-up company, Green Leaf Landscaping, suspended in late February.</p>
<ol>
<li><strong>The decision.</strong> The appeals tool cites Google's rules on representing a business. Green Leaf finds three problems: a public home address, a second profile called "Green Leaf Snow Removal" and the name "Green Leaf Lawn Care &amp; Landscaping Plano".</li>
<li><strong>The fixes, before appealing.</strong> Address hidden; service areas set to the towns the routes cover. The snow profile removed and "snow removal" added as a service. Name changed to "Green Leaf Landscaping", matching the LLC and truck doors.</li>
<li><strong>The evidence.</strong> LLC registration and a utility bill at the home address, both in that exact name. ${a(APPEAL, "Google's appeals page")} asks for documents whose name and address match the profile.</li>
<li><strong>The note.</strong> "We're a residential landscaping company run from the owner's home in Plano, serving Plano, Allen and Frisco. We hid our home address, deleted a separate snow-removal listing, and changed our name to match our LLC. Attached: registration and utility bill."</li>
<li><strong>Submit, then wait.</strong> One appeal only. Google says decisions can take up to 5 business days and come by email. No edits in the meantime and no new profile.</li>
</ol>
<p>Denied? Google allows another review when you have new evidence, such as a city business license or a state landscape contractor license where your state issues one (see the records list below).</p>`,
      },
      {
        h2: /^Stuck unverified: what a landscaper's verification video needs/,
        html: `<h2>Closed for winter, unverified or suspended: what's actually wrong?</h2>
<table>
<thead><tr><th>What you or customers see</th><th>What it means</th><th>Your move</th></tr></thead>
<tbody>
<tr><td>"Temporarily closed" on the profile, and you set it in November</td><td>Your own off-season status, which Google's guidelines allow for seasonal businesses</td><td>Restore regular hours when you reopen. Nothing to appeal.</td></tr>
<tr><td>Customers can't open the profile, and the appeals tool lists a decision</td><td>Suspended or disabled. ${a(SUSP, "Google's help page")} handles both through one appeals process.</td><td>Fix the cause, then appeal once</td></tr>
<tr><td>"Get verified" or a video request, with nothing in the appeals tool</td><td>Not verified yet, or asked to verify again after you changed the name, address or category</td><td>Finish the method Google offers. ${a(VERIFY, "Reviews take up to 5 business days")}.</td></tr>
<tr><td>Every profile in your Google account down at once</td><td>An account restriction</td><td>Appeal from your My accounts page first</td></tr>
</tbody>
</table>
<h3>Filming a verification video in January</h3>
<p>${a(VIDEO, "Google's video rules")} ask for one live take of 30 seconds or more showing where you operate, the tools you use and proof you run the business. Winter makes it easy if you plan: a street sign near your home or yard, then the garage or trailer with mowers, a trimmer rack, the skid steer or plow blade, then you unlocking a truck with your name on the door. Keep other people's faces and any ID or bank numbers out of it.</p>`,
      },
      {
        h2: /^What does every week offline cost a landscaper/,
        html: `<h2>Spring calls with your profile down: how do landscapers keep booking?</h2>
<div class="callout"><p><strong>Example (made-up numbers, use yours):</strong> 20 calls a month in spring from the profile, 60% real leads, 35% of those hire you at a $1,500 average job: 20 × 60% × 35% × $1,500 = <strong>$6,300 a month</strong>. The same suspension in December costs far less, which is why the timing of the fix matters.</p></div>
<ul>
<li><strong>Text last year's customers before the first mow.</strong> They don't need Google to find you. Book spring cleanups and fill mowing routes from that list first.</li>
<li><strong>Catch the spring flood of calls.</strong> Crews on mowers don't hear phones. ${a("/marketing/landscaping/missed-call-text-back", "Missed-call text-back for landscapers")} answers by text so an estimate request doesn't go to the next company.</li>
<li><strong>Keep your website and other maps current.</strong> Phone, services and towns on the site; check Bing Places and Apple Business Connect.</li>
<li><strong>Hold Google review requests</strong> until the profile is back. Keep a list of fall cleanups and installs to ask then.</li>
</ul>
<p>The ${a("/guides/landscaping-spring-rush-playbook", "landscaping spring rush playbook")} and ${a("/guides/missed-call-cost-for-landscapers", "what missed calls cost a landscaper")} go further.</p>`,
      },
      {
        h2: /^Documents that prove you're a real landscaping company/,
        html: `<h2>What proves to Google that a landscaping company is real?</h2>
<p>Google's appeals page lists registration, a business license, tax certificates and utility bills, matching the profile's name and address. Landscaping adds a few records a reviewer can check on their own:</p>
<ul>
<li>${a("https://www.landscapeprofessionals.org/LP/LP/Certification/landscape-certified-professionals.aspx", "Landscape Industry Certified")}: someone on your team passed one of NALP's exams, such as hardscape, irrigation, softscape or lawn care.</li>
<li>${a("https://www.landscapeprofessionals.org/LP/LP/About/Directory/Smart_Maps/Landscape-Professional-Directory.aspx", "NALP's Find a Landscape Professional")}: a public membership listing.</li>
<li>${a("https://www.belgard.com/find-contractor/", "Belgard Authorized Contractor")}: for hardscape installers, listed in Belgard's zip-code finder.</li>
<li>${a("https://unilock.com/find-contractor/", "Unilock Authorized Contractor")}: there's no public list, so attach the approval or certificate.</li>
<li>${a("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/", "A state landscape contractor license")} where your state requires one (California's is the C-27). Applying pesticide or fertilizer is usually a separate applicator license.</li>
</ul>
<p>Skip photos of finished yards as proof. They show work, not who owns the business, and anyone can download them.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for landscapers and other home-service businesses. If Google suspended your profile, call ${PHONE} and walk through the decision with an owner. If it's stuck in verification, the offer is: Get verified for free in under 3 days, on one free call. We can't promise what Google decides; nobody honestly can. Once the profile is back, ${a("/marketing/landscaping/google-business-profile", "Google Business Profile management for landscapers")} handles off-season hours, snow services and service areas without tripping the rules. It costs {{PRICE:gbp}} and you remain the owner. See ${a("/services/google-business-profile", "Google Business Profile management")} and ${a("/marketing/landscaping", "landscaping marketing")} for the rest.</p>`,
      },
    ],
    faq: [
      ["Is marking my landscaping profile temporarily closed for winter the same as a suspension?", "No. Temporarily closed is a status you set, and Google's guidelines allow it for the off-season. A suspension is Google's decision and shows up in the appeals tool. Restore your hours when you reopen."],
      ["Can I show my landscape yard's address on Google?", "Only if customers come there during your posted hours and your business name is on a permanent sign. If customers never visit, hide the address and set service areas instead."],
      ["Should I make a new landscaping profile if my appeal is denied?", "No. Google's suspension page says not to create a new profile for the same business. Ask for another review with new evidence, such as a city business license or contractor license in the profile's name."],
      ["Can TableTurnerr help get my landscaping profile back?", "Call (332) 333-1008 to go over the suspension with an owner. If your profile is stuck unverified, we offer to get you verified for free in under 3 days on one call. Google makes the decision."],
    ],
    dropFaq: [...drops, /close my landscaping Google profile in winter/i],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- TREE SERVICE
  "google-business-profile-suspended-tree-service": {
    lede: `Tree service profiles get suspended for names like "Tree Removal, Stump Grinding & 24/7 Emergency", a separate profile for stump grinding or firewood, a listing in every storm-hit town, or a lead seller's phone number. The category also gets extra scrutiny because of fake listings. Here's what to fix, a pre-appeal checklist, how to tell a suspension from a verification hold, and how to keep storm calls coming meanwhile.`,
    intro: `<div class="callout"><p><strong>Short version for tree services:</strong> "24/7 Emergency" can go in your hours and description only if someone really answers at 3 a.m., and never in the name. A stump grinding or firewood side line run by the same crew is one profile with those as services. Fix those, attach a record a reviewer can check, such as TCIA accreditation or a state tree expert license where your state has one, and appeal once through ${a(TOOL, "Google's appeals tool")}. If the tool lists no decision, the problem is verification instead.</p></div>`,
    replace: [
      {
        h2: /^Why was my tree service's Google profile suspended/,
        html: `<h2>Can "24/7 Emergency" or "Stump Grinding" in the name get a tree service suspended?</h2>
<p>Yes, both are common causes. Here's why, rule by rule, from ${a(RULES, "Google's guidelines")}.</p>
<h3>"24/7 Emergency" in the name</h3>
<p>Google lists hours and marketing taglines among things that don't belong in a business name. "Oak Ridge Tree Service - 24/7 Emergency Tree Removal Houston" adds both, plus a service and a city. The name is "Oak Ridge Tree Service".</p>
<h3>"Open 24 hours" in the hours</h3>
<p>Google asks for your regular customer-facing hours. If a person or answering service really picks up at night and you'll send a crew for a tree on a house, 24 hours can be accurate. If nights go to voicemail, list your real hours and say in the description that you take storm emergency calls.</p>
<h3>A second profile for stump grinding or firewood</h3>
<p>Same owner, same yard, same phone: one business, and Google wants one profile per business. Add stump grinding, land clearing and firewood as services on the main profile and remove the extra listing.</p>
<h3>A listing in each storm-hit town</h3>
<p>Without a staffed location and a permanent sign in that town, it isn't eligible. Add the town as a service area, keeping your total area within roughly 2 hours of driving from your base unless your business really justifies more.</p>
<h3>A lead seller's number</h3>
<p>Google wants a phone number that reaches your location and that your business directly controls. A number owned by a lead company that sells your calls to whoever pays isn't that.</p>`,
      },
      {
        h2: /^How to fix a suspended tree service profile/,
        html: `<h2>Pre-appeal checklist for a tree service</h2>
<table>
<thead><tr><th>Check</th><th>Where to look</th><th>Done when</th></tr></thead>
<tbody>
<tr><td>Name</td><td>Profile vs. state registration and truck doors</td><td>They match word for word, with no services, towns or "24/7"</td></tr>
<tr><td>Duplicates</td><td>Search Maps for your phone number and company name</td><td>One profile left; stump grinding and firewood listings removed</td></tr>
<tr><td>Address</td><td>Profile info</td><td>Hidden, unless customers come to your yard during posted hours and it's signed</td></tr>
<tr><td>Hours</td><td>Profile hours</td><td>They match when someone really answers</td></tr>
<tr><td>Phone</td><td>Profile phone</td><td>A local line you control</td></tr>
<tr><td>Service area</td><td>Profile service areas</td><td>Only towns your crews really work</td></tr>
<tr><td>Evidence</td><td>Your files</td><td>Registration plus a business license, tax certificate or utility bill, all in the profile's exact name and address</td></tr>
</tbody>
</table>
<p>Then submit one appeal. ${a(APPEAL, "Google's appeals page")} says it can be submitted once per decision and reviews can take up to 5 business days. If it's denied, you can ask for another review with new evidence. The Virginia company above had its appeal rejected three times, which is the best argument for sending everything the first time.</p>`,
      },
      {
        h2: /^Stuck unverified: what a tree service verification video needs/,
        html: `<h2>After a storm, my tree profile vanished: suspended, disabled or unverified?</h2>
<p>Storms bring edits (new hours, new service areas, a new phone line), and edits can trigger checks. Sort it out like this:</p>
<ul>
<li><strong>A decision in the appeals tool</strong> (date, reason, policy) means suspended or disabled. ${a(SUSP, "Google's help page")} covers both together and uses the same appeals process.</li>
<li><strong>A "Get verified" prompt</strong> with nothing in the appeals tool means Google wants to verify you, often again. ${a(VERIFY, "Google's verification page")} says a re-verification request is likely because business details were recently updated.</li>
<li><strong>Everything on your Google account suspended at once</strong> means an account restriction. Clear it from My accounts first.</li>
</ul>
<h3>If verification asks for a video</h3>
<p>Shoot it at your yard or home base in one live take of at least 30 seconds: a street sign or landmark nearby, then the equipment (chipper, stump grinder, saws, climbing gear, a bucket truck if you run one), then you unlocking a branded truck. Don't film a customer's property or your climbers' faces. ${a(VIDEO, "Google's video page")} lists the rest.</p>`,
      },
      {
        h2: /^What does every week offline cost a tree company/,
        html: `<h2>How does a tree company keep storm calls while the profile is down?</h2>
<div class="callout"><p><strong>Example (made-up numbers, use yours):</strong> 20 calls a month from the profile, 60% real jobs, 40% of those hire you at a $1,200 average: 20 × 60% × 40% × $1,200 = <strong>about $5,760 a month</strong>. If the profile goes dark right before a windstorm, the loss is far bigger.</p></div>
<p>After a storm, a homeowner with a limb on the roof calls the first company that picks up. Without your profile, you need other ways to be that company:</p>
<ul>
<li><strong>Answer at night if you advertise emergencies.</strong> An ${a("/marketing/tree-service/ai-answering-service", "AI answering service for tree companies")} can take several calls at once while your crew is up a tree.</li>
<li><strong>Call your direct referrers.</strong> Insurance agents, property managers and HOAs you've worked with send storm work without searching.</li>
<li><strong>Hang door tags on the street.</strong> Neighbors of a job you're on often have the same storm damage.</li>
<li><strong>Keep the website and other maps current.</strong> Phone number, a storm damage page, and up-to-date Bing Places and Apple Business Connect listings.</li>
<li><strong>Pause Google review requests</strong> until you're back.</li>
<li><strong>Don't buy calls from an unknown lead-gen listing.</strong> It may be the same kind of listing that put the category under a microscope.</li>
</ul>
<p>See the ${a("/guides/tree-service-storm-season-playbook", "tree service storm season playbook")} and ${a("/guides/missed-call-cost-for-tree-service-companies", "missed-call costs for tree companies")}.</p>`,
      },
      {
        h2: /^Documents that prove you're a real tree service/,
        html: `<h2>Which tree care credentials help an appeal, and whose name are they in?</h2>
<p>Google's list comes first: registration, a business license, a tax certificate or a utility bill in the profile's exact name and address. Tree care credentials add proof a reviewer can check, but read whose name they're in:</p>
<table>
<thead><tr><th>Record</th><th>In whose name</th><th>How to use it</th></tr></thead>
<tbody>
<tr><td>${a("https://www.treesaregood.org/findanarborist", "ISA Certified Arborist")}</td><td>The person, not the company</td><td>Supporting proof, with a line saying the arborist works for you</td></tr>
<tr><td>${a("https://www.tcia.org/TCIA/Directories/FindQualifiedTreeCare.aspx", "TCIA Accreditation")}</td><td>The company</td><td>The strongest company-level record: a third party checked safety, training and customer practices</td></tr>
<tr><td>${a("https://www.tcia.org/TCIA/Directories/TreeCareCompanyDirectory.aspx", "TCIA member directory")}</td><td>The company</td><td>Shows Tree Care Industry Association membership</td></tr>
<tr><td>${a("https://dnr.maryland.gov/forests/Pages/licensed-tree-experts.aspx", "State tree expert license (Maryland, New Jersey)")}</td><td>Varies by state</td><td>Use it where your state issues one; elsewhere, check with your city</td></tr>
</tbody>
</table>
<p>Not useful: photos of removals. They show work, not who owns the business.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company working with tree services and other home-service businesses. For a suspended profile, call ${PHONE} and an owner will look at the decision with you. For a profile stuck unverified, our offer is: Get verified for free in under 3 days, on a single free call. ${a("/results/cooling-comfort", "Cooling Comfort")} in Inglewood had been stuck for months and was verified 3 days after that call. Google still decides every case. Once you're live, ${a("/marketing/tree-service/google-business-profile", "Google Business Profile management for tree services")} keeps hours, services and storm-season edits inside the rules. It costs {{PRICE:gbp}}, and the profile stays in your name. More on ${a("/services/google-business-profile", "profile management")} and ${a("/marketing/tree-service", "tree service marketing")}.</p>`,
      },
    ],
    faq: [
      ["Can my tree service list Open 24 hours on Google?", "Only if someone really answers around the clock and you'll respond. Google asks for your regular customer-facing hours, so if nights go to voicemail, list real hours and mention storm emergency calls in your description."],
      ["Can I have a separate Google profile for my stump grinding business?", "Not if it shares your owner, yard, phone and crew. That's one business to Google. Add stump grinding as a service on your main tree service profile."],
      ["Should I make a new tree service profile after a denied appeal?", "No. Google's suspension page says not to create a new profile for the same business. Request another review with new evidence, such as TCIA accreditation or a license in the profile's exact name."],
      ["Can TableTurnerr help with my tree service's suspended profile?", "Call (332) 333-1008 to go through it with an owner. For a profile stuck in verification, we offer to get you verified for free in under 3 days. Google makes the final decision."],
    ],
    dropFaq: drops,
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- CONCRETE CONTRACTOR
  "google-business-profile-suspended-concrete-contractor": {
    lede: `Concrete contractor profiles get suspended for a public home or yard address, a name built from services and towns ("Stamped Concrete Driveways Boise"), a second listing for a decorative brand, or categories that list every pour instead of what the business is. Here's how to choose the category, fix the name, tell a rejected edit from a suspension, and keep pour-season leads coming.`,
    intro: `<div class="callout"><p><strong>Short version for concrete contractors:</strong> first work out what you're actually dealing with. A suspension shows up as a decision in ${a(TOOL, "Google's appeals tool")}. A request to verify again right after you changed your name or category isn't a suspension; Google says category edits can trigger it. A rejected edit is a third thing. For a real suspension, cut the name back to what's on your license and trucks, choose one primary category that says what the business is, merge any stamped or decorative brand listing, and appeal once with documents in the exact profile name.</p></div>`,
    replace: [
      {
        h2: /^Why was my concrete company's Google profile suspended/,
        html: `<h2>Which category and name keep a concrete contractor out of trouble?</h2>
<h3>Category: what the business is, not every pour you do</h3>
<p>${a(CATS, "Google's category help")} says to pick a primary category that best describes the business and add a few more only for distinct departments or services. ${a(RULES, "Its guidelines")} add: as few as possible, as specific as possible, never as keywords, and each should finish the sentence "This business IS a". For most flatwork companies that means one concrete contractor category as the primary. Driveways, patios, sidewalks and foundations go in your services list, not in five extra categories. If pavers or retaining walls are a real line of work, one related additional category can fit. You can't make up a category; if the exact one isn't offered, Google says choose a more general one.</p>
<p>Change categories carefully. Google says adding or editing a category may bring a request to verify the business again.</p>
<h3>Names with a city or a service in them</h3>
<table>
<thead><tr><th>Name on the profile</th><th>OK?</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Ridgeline Concrete</td><td>Yes</td><td>Matches the license, trucks and invoices</td></tr>
<tr><td>Boise Concrete Co.</td><td>Yes, if that's really the registered name on your trucks</td><td>Google wants the real-world name. Keep the registration ready, because a city in the name draws a closer look.</td></tr>
<tr><td>Ridgeline Concrete - Stamped Driveways &amp; Patios Boise</td><td>No</td><td>Services and a location added to the name</td></tr>
<tr><td>Ridgeline Concrete | Belgard Authorized</td><td>No</td><td>Another brand's name is only allowed for authorized sellers fully dedicated to that brand. Put the badge in photos and the description.</td></tr>
</tbody>
</table>
<h3>Two names, one crew</h3>
<p>"Ridgeline Concrete" and "Ridgeline Decorative Concrete" run from the same home, phone and crew are one business. A contractor without a storefront gets one service-area profile, so merge them and list stamped and decorative work as services.</p>`,
      },
      {
        h2: /^How to fix a suspended concrete profile/,
        html: `<h2>Rejected edit, re-verification or suspension: what happened after you changed your concrete profile?</h2>
<p>Concrete owners often edit the profile in spring (a new name on the trucks, a new category, a yard address) and then something goes wrong. These are different problems with different fixes:</p>
<table>
<thead><tr><th>What happened</th><th>What it is</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Your change to the name, category, address, phone or website didn't stick, but the profile is still public</td><td>A rejected edit. Outside the UK and EEA, ${a(APPEAL, "Google's appeals page")} says to contact Google about rejected edits rather than use the appeals tool.</td><td>Make sure the edit matches your real-world name and documents, then contact Business Profile support</td></tr>
<tr><td>Google asks you to verify again after the edit</td><td>Re-verification. ${a(VERIFY, "Google's verification page")} says it usually follows recent changes to business details.</td><td>Complete the method offered and stop editing until it clears</td></tr>
<tr><td>Customers can't find the profile, and the appeals tool lists a decision</td><td>A suspension. ${a(SUSP, "Google's help page")} treats suspended and disabled profiles together.</td><td>Fix the cause, then file one appeal</td></tr>
<tr><td>Every profile on your Google account went down at once</td><td>An account restriction</td><td>Appeal on your My accounts page first, then the profile</td></tr>
</tbody>
</table>
<p>Getting this wrong costs weeks. An appeal doesn't verify a profile, and making a new profile turns one problem into a duplicate-listing problem.</p>`,
      },
      {
        h2: /^Stuck unverified: what a concrete contractor's video needs/,
        html: `<h2>What should a concrete contractor attach to the appeal?</h2>
<p>Google says an appeal can be submitted once per decision, so make the first one complete. Pair each fix with its proof, all showing the profile's exact name and address:</p>
<table>
<thead><tr><th>What you fixed</th><th>Proof to attach</th></tr></thead>
<tbody>
<tr><td>Name changed back to the licensed name</td><td>${a("https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "State contractor license")} (California's C-8; Maryland's MHIC covers patios and driveways) or the LLC registration</td></tr>
<tr><td>Address moved from a P.O. box or virtual office to your real base</td><td>A utility bill or lease at that address in the business name</td></tr>
<tr><td>Decorative-brand listing merged</td><td>Nothing extra. Say so in the note.</td></tr>
<tr><td>Phone switched back to your own line</td><td>A phone bill in the business name</td></tr>
</tbody>
</table>
<p>Trade records a reviewer can check add weight: an ${a("https://www.concrete.org/certification/verifyacertification.aspx", "ACI Concrete Flatwork Finisher certification")} (held by a named crew member), ${a("https://www.cmha.org/directories/hardscape-contractors/", "CMHA installer certification")} for pavers and walls, or a ${a("https://www.belgard.com/find-contractor/", "Belgard authorized contractor listing")}. Google says decisions can take up to 5 business days, and a denied request can get another review with new evidence.</p>
<h3>If Google asks for a verification video instead</h3>
<p>Shoot at your yard or home in one live take of 30 seconds or longer, as ${a(VIDEO, "Google's video rules")} require: a nearby street sign, then forms and stakes, a power screed or bull float, a mixer or trailer, and you unlocking a truck with your name on it. No faces, no ID or account numbers.</p>`,
      },
      {
        h2: /^What does every week offline cost a concrete contractor/,
        html: `<h2>Pour season and a dark profile: how do concrete contractors keep leads coming?</h2>
<div class="callout"><p><strong>Example (made-up numbers, use yours):</strong> 8 calls a month from the profile, 70% real new jobs, 30% of those sign at $4,500: 8 × 70% × 30% × $4,500 = <strong>about $7,560 a month</strong>. If calls double in pour season, so does the loss.</p></div>
<p>Driveway and patio jobs are planned, and homeowners usually collect a few estimates. Losing the profile means you miss that first round of calls. Ways to stay in it:</p>
<ul>
<li><strong>Follow up every open estimate</strong> from the last few months. Those homeowners already know you; the ${a("/guides/concrete-estimate-follow-up", "concrete estimate follow-up guide")} has the timing.</li>
<li><strong>Ask the contractors you sub for.</strong> General contractors, landscapers and pool builders can send work without anyone searching.</li>
<li><strong>Catch calls during a pour.</strong> Concrete won't wait, so the phone rings out at the busiest hours. ${a("/marketing/concrete-contractors/missed-call-text-back", "Missed-call text-back for concrete contractors")} replies by text so the lead doesn't move on.</li>
<li><strong>Keep the website and other maps current</strong> with photos of your own jobs, your towns and your phone number.</li>
<li><strong>Pause Google review requests</strong> until you're reinstated, and keep the list of finished jobs.</li>
</ul>
<p>More on the math in ${a("/guides/missed-call-cost-for-concrete-contractors", "what missed calls cost a concrete contractor")}.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small marketing company, run by its owners, that works with concrete contractors and other home-service businesses. If your profile's suspended, call ${PHONE} and an owner will go through the decision and your category and name with you. If it's stuck in verification, our offer is: Get verified for free in under 3 days, on one free call. Google decides every appeal and verification, so we won't promise a result. After you're back, ${a("/marketing/concrete-contractors/google-business-profile", "Google Business Profile management for concrete contractors")} keeps the category, name and services set the way Google expects. It costs {{PRICE:gbp}}, and you own the profile. Read more on ${a("/services/google-business-profile", "profile management")} and ${a("/marketing/concrete-contractors", "marketing for concrete contractors")}.</p>`,
      },
    ],
    drop: [/^Documents that prove you're a real concrete contractor/],
    insert: [
      {
        after: /^What should a concrete contractor attach to the appeal/,
        html: `<h2>How should a concrete contractor word the appeal?</h2>
<p>Short and specific. Name the business, where it runs from, what was wrong and what you changed, and be explicit about categories, since that's where concrete profiles tend to drift.</p>
<div class="callout"><p><strong>Example note:</strong> "Ridgeline Concrete is a flatwork contractor run from the owner's home and equipment yard in Meridian, serving Boise, Meridian and Nampa. We removed 'Stamped Driveways &amp; Patios Boise' from our name to match our state contractor registration, cut our categories back to one primary and one for pavers, and removed a separate listing for Ridgeline Decorative Concrete, which is the same crew and phone. Attached: state contractor registration and a utility bill at our address."</p></div>
<p>If you attach an ACI or CMHA certification, add one line naming the crew member who holds it, so the reviewer knows why a person's name is on it. Leave out job photos and reviews; they show your work, not who owns the business.</p>`,
      },
    ],
    faq: [
      ["What Google category should a concrete contractor use?", "Pick one primary category that says what the business is, usually a concrete contractor category, and add another only for a real separate line of work like pavers. List driveways, patios and foundations as services instead of categories."],
      ["Why does Google want me to verify again after I changed my concrete company's category?", "Google says adding or editing a category may trigger a new verification request. That isn't a suspension. Finish the verification and avoid more edits until it's done."],
      ["Is a rejected edit the same as a suspension?", "No. With a rejected edit, your profile stays public but the change doesn't go through. With a suspension, the public can't open the profile and the appeals tool lists a decision."],
      ["Can TableTurnerr help with a suspended concrete profile?", "Call (332) 333-1008 and an owner will go over the decision with you. If you're stuck in verification, our offer is to get you verified for free in under 3 days. The decision is Google's."],
    ],
    dropFaq: drops,
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- DECK BUILDER
  "google-business-profile-suspended-deck-builder": {
    lede: `Deck builder profiles get suspended for a home address showing on Maps, a name with a manufacturer badge or a town in it ("Composite Decks & Pergolas Boise", "TrexPro Platinum"), or a second listing for fences or pergolas run by the same crew. Here's what to fix, how to tell a suspension from a re-verification request, and how to keep spring deck projects moving while you wait.`,
    intro: `<div class="callout"><p><strong>Short version for deck builders:</strong> check ${a(TOOL, "Google's appeals tool")} first. A decision there means a suspension; a fresh verification request after you edited your profile is something else. For a suspension, strip manufacturer badges and towns out of the name, merge any fence or pergola listing that shares your crew and phone, hide your home address, and appeal once with your license or registration in the profile's exact name. Try to have it fixed by late winter, when many homeowners start lining up spring builds.</p></div>`,
    replace: [
      {
        h2: /^Why was my deck company's Google profile suspended/,
        html: `<h2>Can I put TrexPro, "Composite Decks" or my town in my deck company's Google name?</h2>
<p>No to all three, unless one of them really is your registered name. ${a(RULES, "Google's guidelines")} want the name you use in the real world and keep out service words, locations, taglines and other companies' brands.</p>
<ul>
<li><strong>"Ridgeline Decks - TrexPro Platinum".</strong> Google lets a business use another brand's name only if it's an authorized seller fully dedicated to that brand. A builder who also installs TimberTech or pressure-treated wood isn't. Show the TrexPro badge in photos and your description, where it helps without risk.</li>
<li><strong>"Composite Decks &amp; Pergolas Boise".</strong> Services plus a city. The name is "Ridgeline Decks".</li>
<li><strong>"Best Deck Builder Boise".</strong> That's a search phrase, not a business.</li>
<li><strong>"Ridgeline Decks &amp; Fence".</strong> Fine if that's what's on your registration and trucks. If "&amp; Fence" was added for Google, take it off.</li>
</ul>
<h3>The other common deck builder triggers</h3>
<p>A home address showing on a business customers never visit (Google expects service-area businesses to hide it), a P.O. box or virtual office address (not accepted), and a service area that reaches past about 2 hours of driving from your base.</p>`,
      },
      {
        h2: /^How to fix a suspended deck builder profile/,
        html: `<h2>Decks and fences, decks and pergolas: one Google profile or two?</h2>
<p>One, in almost every case. Google allows a business without a storefront one service-area profile. A fence or pergola "division" that shares your crew, phone and home base is the same business with more services, and two profiles there is the duplicate pattern Google suspends.</p>
<p>Two profiles only make sense when they really are two businesses: separate registrations, separate phones, separate crews, each with its own real base. Even then, expect a closer look and keep the paperwork for each ready.</p>
<h3>Fixing it, in order</h3>
<ol>
<li>Read the decision and policy in the appeals tool, signed in as the owner.</li>
<li>Remove the extra fence or pergola listing, and add fences, pergolas, railings and covers as services on the main profile.</li>
<li>Set the name to match your license and truck doors.</li>
<li>Hide the home address and set service areas to the towns you build in.</li>
<li>Attach the license or registration plus a utility or phone bill in that exact name, write three or four factual sentences on what you changed, and submit once. ${a(APPEAL, "Google's appeals page")} says decisions can take up to 5 business days and come by email.</li>
</ol>`,
      },
      {
        h2: /^Stuck unverified: what a deck builder's verification video needs/,
        html: `<h2>How do I know if my deck profile is suspended or just needs verifying again?</h2>
<p>A common deck builder story: in the slow season you switch the primary category from a general contractor category to a deck category, add "&amp; Fence" to match new truck wraps, and a week later Google wants you to verify again. That isn't a suspension. ${a(CATS, "Google's category page")} says category edits may trigger a new verification, and ${a(VERIFY, "its verification page")} ties re-verification to recent changes. Complete the method offered and stop editing until it clears.</p>
<p>It's a suspension if the appeals tool lists a decision with a policy and the public can't open your profile. ${a(SUSP, "Google's help page")} puts suspended and disabled profiles through the same appeals process. If every profile on your account went down at once, it's an account restriction: appeal on your My accounts page first.</p>
<h3>A deck builder's verification video</h3>
<p>In winter, film at the shop or home base in one live take of 30 seconds or more: a street sign, then the miter saw, a stack of composite boards or lumber, your fastening tools, the trailer, and you unlocking the branded truck. No faces and no ID numbers. Don't film a customer's backyard; ${a(VIDEO, "Google's video rules")} want where your business operates.</p>`,
      },
      {
        h2: /^What does a week offline cost a deck builder/,
        html: `<h2>What should a deck builder do with spring leads while the profile is down?</h2>
<div class="callout"><p><strong>Example (made-up numbers, swap in yours):</strong> 8 calls a month from the profile, 60% real deck projects, 30% of those sign at $12,000: 8 × 60% × 30% × $12,000 = <strong>about $17,300 a month</strong>. A suspension in February or March can take a big bite out of the season's bookings.</p></div>
<p>Deck jobs are big and slow to decide, so your existing pipeline matters more than this week's calls:</p>
<ul>
<li><strong>Work your open estimates.</strong> Homeowners who got a price from you in fall are deciding now. The ${a("/guides/deck-estimate-follow-up", "deck estimate follow-up guide")} covers when and how to check in.</li>
<li><strong>Ask past customers for referrals.</strong> Their neighbors look at that deck all summer.</li>
<li><strong>Check the manufacturer finders.</strong> If Trex or TimberTech lists you, make sure the phone number there is current; some homeowners start there.</li>
<li><strong>Answer on build days.</strong> ${a("/marketing/deck-builders/missed-call-text-back", "Missed-call text-back for deck builders")} keeps a caller talking while your hands are full.</li>
<li><strong>Pause Google review requests</strong> until you're reinstated.</li>
</ul>
<p>See ${a("/guides/missed-call-cost-for-deck-builders", "what missed calls cost a deck builder")} for the full math.</p>`,
      },
      {
        h2: /^Documents that prove you're a real deck builder/,
        html: `<h2>Which records prove a deck builder is real to a Google reviewer?</h2>
<p>Google names business registration, a business license, tax certificates and utility bills, each matching the profile's name and address. These deck-specific records back them up, and most can be checked in a couple of minutes:</p>
<table>
<thead><tr><th>Record</th><th>What a reviewer learns</th><th>Public?</th></tr></thead>
<tbody>
<tr><td>${a("https://labor.maryland.gov/license/mhic/mhicwhatishi.shtml", "State contractor or home improvement license (Maryland's MHIC covers decks)")}</td><td>The state licenses your business by that name, where a license is required</td><td>Yes</td></tr>
<tr><td>${a("https://nadra.org/membership/directory/builders", "NADRA member directory")}</td><td>North American Deck and Railing Association membership</td><td>Yes</td></tr>
<tr><td>${a("https://www.trex.com/find-a-builder/", "TrexPro (Find a Builder)")}</td><td>Trex accepted you into its contractor program and lists your tier</td><td>Yes</td></tr>
<tr><td>${a("https://locator.timbertech.com/pro/", "TimberTech Find a Contractor")}</td><td>TimberTech lists you with a badge for experience with its products</td><td>Yes</td></tr>
</tbody>
</table>
<p>A building permit pulled in your business name is worth keeping too: ${a(VIDEO, "Google's video verification page")} lists a permit among the documents you can show.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is an owner-run marketing company for deck builders and other home-service businesses. Suspended? Call ${PHONE} and an owner will read through Google's decision with you. Stuck unverified? Our offer: Get verified for free in under 3 days, on one free call. ${a("/results/cooling-comfort", "Cooling Comfort")}, an Inglewood HVAC company, waited months unverified and was verified 3 days after that call. Every outcome is Google's call, not ours. Once you're live, ${a("/marketing/deck-builders/google-business-profile", "Google Business Profile management for deck builders")} keeps one clean profile with decks, railings and pergolas listed as services. It costs {{PRICE:gbp}}, and you keep ownership. More on ${a("/services/google-business-profile", "profile management")} and ${a("/marketing/deck-builders", "deck builder marketing")}.</p>`,
      },
    ],
    faq: [
      ["Can I put TrexPro in my Google business name?", "No, unless you sell only Trex as an authorized dealer. Google allows another brand's name only for authorized sellers fully dedicated to that brand. Show the TrexPro badge in photos and your description instead."],
      ["Why is Google asking my deck company to verify again?", "Usually because you changed something. Google says category edits and other recent changes can trigger re-verification. It's not a suspension; complete the method offered and pause further edits."],
      ["When is the worst time for a deck builder's profile to be suspended?", "Late winter and spring, when many homeowners plan and sign deck builds. If you're suspended in the off-season, fix and appeal right away so you're back before then."],
      ["Can TableTurnerr help me get a suspended deck profile back?", "Call (332) 333-1008 and an owner will go through it with you. For a profile stuck unverified, our offer is to get you verified for free in under 3 days. Google decides."],
    ],
    insert: [
      {
        after: /^Decks and fences, decks and pergolas/,
        html: `<h2>What should a deck builder leave out of the appeal note?</h2>
<ul>
<li><strong>Project photos as proof.</strong> A finished composite deck shows your work, not who owns the business. Attach documents with your name and address instead.</li>
<li><strong>Complaints about competitors.</strong> If a keyword-name competitor outranks you, that's a separate matter (Google Maps lets anyone suggest an edit to a listing). It doesn't help your own appeal.</li>
<li><strong>Fixes you haven't made yet.</strong> "We'll update the name" reads as a profile that still breaks the rules. Make every change first, then leave the profile alone until you hear back.</li>
<li><strong>A second appeal before the first is decided.</strong> ${a(APPEAL, "Google asks")} you not to send multiple appeals for the same issue before getting a decision.</li>
</ul>
<p>What to put in: three or four sentences on what the business is, where it builds, what was wrong and what you changed, plus your license or registration and a bill in the profile's exact name.</p>`,
      },
    ],
    dropFaq: [...drops, /Composite Decks or my town/i],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PRESSURE WASHING
  "google-business-profile-suspended-pressure-washing-business": {
    lede: `Pressure washing profiles get suspended when the business outgrows its first-week setup: a home address left public, a name like "Soft Wash & Roof Cleaning Tampa", and extra listings for window cleaning, holiday lights or the next town over. Here's how to decide where each service belongs, what to check before you appeal, and how to keep spring wash calls coming.`,
    intro: `<div class="callout"><p><strong>Short version for pressure washers:</strong> count your profiles. If window cleaning, holiday lights, roof cleaning or a second town each got a listing from the same truck and phone, that's the usual problem: fold them into one profile as services and service areas. Hide your home address, use the name on your registration and trailer wrap, and appeal once from ${a(TOOL, "Google's appeals tool")}. No decision listed there? Then it's verification, and the fix is a better video, not an appeal.</p></div>`,
    replace: [
      {
        h2: /^Why was my pressure washing company's Google profile suspended/,
        html: `<h2>Did my holiday lights or window cleaning listing get my pressure washing profile suspended?</h2>
<p>It's one of the most likely reasons. ${a(RULES, "Google's guidelines")} call for one profile per business, and a business without a storefront gets one service-area profile. Add-on services that share your truck, phone and home base all belong on that one profile:</p>
<table>
<thead><tr><th>The extra listing</th><th>Where it belongs</th></tr></thead>
<tbody>
<tr><td>"Pro Wash Window Cleaning"</td><td>Window cleaning as a service on Pro Wash</td></tr>
<tr><td>"Pro Wash Holiday Lighting" for November and December</td><td>Holiday light installation as a service; mention the season in your description</td></tr>
<tr><td>"Pro Wash Roof Cleaning" or a separate soft-wash brand</td><td>Roof cleaning and soft washing as services</td></tr>
<tr><td>"Pro Wash Clearwater" for the next town</td><td>Clearwater in your service areas, keeping the total within about 2 hours of driving from base</td></tr>
<tr><td>"Pro Wash Commercial" for storefronts and fleet washing</td><td>Commercial washing as a service. Separate pages are only for public-facing departments that operate as distinct entities with their own name and category.</td></tr>
</tbody>
</table>
<h3>The other usual suspects</h3>
<ul>
<li><strong>A home address showing publicly.</strong> Hide it if customers don't come to you.</li>
<li><strong>"Pro Wash - Soft Wash &amp; Roof Cleaning Tampa" as the name.</strong> Services and a city don't belong in a business name.</li>
<li><strong>A P.O. box or UPS Store address</strong> to look established. Google doesn't accept those.</li>
</ul>`,
      },
      {
        h2: /^How to fix a suspended pressure washing profile/,
        html: `<h2>Pre-appeal checklist for a home-based pressure washing business</h2>
<p>${a(APPEAL, "Google gives you one appeal per decision")}, so run this list before you click submit:</p>
<ul>
<li><strong>One profile.</strong> Search Maps for your phone number. Any second listing (windows, lights, another town) is removed or merged.</li>
<li><strong>Name.</strong> Matches your city or state registration and the trailer wrap, word for word.</li>
<li><strong>Address.</strong> Your home or shop, hidden. No P.O. box, no mailbox store.</li>
<li><strong>Hours.</strong> Off-season, Google allows marking the profile temporarily closed or using your seasonal hours as regular hours. Either works; just don't leave summer hours up if nobody answers in January.</li>
<li><strong>Phone.</strong> A local line you control, not a lead company's number.</li>
<li><strong>Documents.</strong> Registration or a business license plus a utility or phone bill, all in the profile's name and at the profile's address.</li>
<li><strong>The note.</strong> Three sentences: what you are, what you changed, what's attached.</li>
</ul>
<p>Then submit and leave the profile alone. Google says decisions can take up to 5 business days. If it's denied, you can ask for another review with new evidence.</p>`,
      },
      {
        h2: /^Stuck unverified: what a pressure washer's verification video needs/,
        html: `<h2>Suspended, or did my pressure washing video just fail?</h2>
<h3>Signs it's a suspension</h3>
<p>The appeals tool lists a decision with a reason and policy, and customers can't open your profile. ${a(SUSP, "Google's help page")} handles suspended and disabled profiles the same way. If every profile in your account went down together, that's an account restriction, which you clear from My accounts first.</p>
<h3>Signs it's verification</h3>
<p>You see "Get verified", a video request, or a message that your video wasn't accepted, and nothing in the appeals tool. ${a(VIDEO, "Google says")} it shares the reasons a video was rejected: tap Review issues, then record again with everything from the first video plus what was missing. ${a(VERIFY, "Verification reviews")} take up to 5 business days.</p>
<h3>What a pressure washer's video should include</h3>
<p>One live, unedited take of at least 30 seconds: a street sign near your base, the trailer rig (pump and engine, hose reels, surface cleaner, the soft-wash tank), and you unlocking a truck or trailer with your business name on it. No neighbors' faces, no ID or bank numbers.</p>`,
      },
      {
        h2: /^What does every month offline cost a pressure washing company/,
        html: `<h2>How do you keep spring wash calls coming while you're suspended?</h2>
<div class="callout"><p><strong>Example (made-up numbers, swap in yours):</strong> 20 calls a month from the profile, 70% real new customers, half of those book at $350: 20 × 70% × 50% × $350 = <strong>about $2,450 a month</strong>, and about twice that in a busy spring month. Each of those customers could also have rebooked next year.</p></div>
<ul>
<li><strong>Text last year's customers to pre-book</strong> their annual house wash or driveway clean. They don't need Google to find you.</li>
<li><strong>Catch calls while the machine is running.</strong> You won't hear the phone over an engine. ${a("/marketing/pressure-washing/missed-call-text-back", "Missed-call text-back for pressure washers")} replies by text right away.</li>
<li><strong>Door-hang the street</strong> when you do a driveway. Neighbors see the before and after.</li>
<li><strong>Keep the website and other maps current</strong> with your number, services and towns, including Bing Places and Apple Business Connect.</li>
<li><strong>Pause Google review requests</strong> until the profile is back.</li>
</ul>
<p>The ${a("/guides/pressure-washing-spring-rush-playbook", "pressure washing spring rush playbook")} and ${a("/guides/missed-call-cost-for-pressure-washing-businesses", "missed-call costs for pressure washers")} cover the rest.</p>`,
      },
      {
        h2: /^Documents that prove you're a real pressure washing company/,
        html: `<h2>What proves a pressure washing company is real when there's no trade license?</h2>
<p>Pressure washing usually isn't a state-licensed trade (check your state and city), so most of your proof is general paperwork: a business registration or city business license, a tax certificate, and a utility or phone bill, all matching the profile's name and address exactly. Two industry records help on top:</p>
<ul>
<li>${a("https://www.pwna.org/find-a-contractor", "PWNA contractor directory and certifications")}: Power Washers of North America lists members and certified contractors. Membership and certification are different, so say which you have.</li>
<li>${a("https://www.uamcc.org/business-directory/wpbdp_category/contractors-by-state/?l=p&wpbdp_sort=-field-1", "UAMCC certification")}: the United Association of Mobile Contract Cleaners tests specialties such as roof cleaning and wash water control and lists certified companies by state.</li>
</ul>
<p>Your trailer wrap helps in a verification video, but it isn't a document. For an appeal, stick to records with your name and address printed on them.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small team of owners doing marketing for pressure washing companies and other home-service businesses. If your profile was suspended, call ${PHONE} and an owner will help you sort out which listings and settings caused it. If it's stuck unverified, our offer is: Get verified for free in under 3 days, on one free call. Google makes the final decision on every case, so we don't promise outcomes. Once you're back, ${a("/marketing/pressure-washing/google-business-profile", "Google Business Profile management for pressure washers")} keeps every add-on service and seasonal change on one profile, inside the rules. It costs {{PRICE:gbp}}, and you stay the owner. More on ${a("/services/google-business-profile", "how profile management works")} and ${a("/marketing/pressure-washing", "pressure washing marketing")}.</p>`,
      },
    ],
    insert: [
      {
        after: /^Pre-appeal checklist for a home-based pressure washing business/,
        html: `<h2>Example appeal note for a pressure washing company</h2>
<div class="callout"><p><strong>Example:</strong> "Pro Wash is a residential and commercial pressure washing company run from the owner's home in Brandon, serving Brandon, Riverview and Valrico. We had made separate listings for window cleaning and holiday lighting; both are removed and those services are now on this profile. We hid our home address and changed the name from 'Pro Wash - Soft Wash &amp; Roof Cleaning Tampa' to Pro Wash, the name on our county business tax receipt. Attached: business tax receipt and electric bill."</p></div>
<p>Notice what it leaves out: job photos, reviews and how many years you've been washing. The reviewer is checking two things, that the business is real and that the profile now follows the rules, and the documents answer the first one. If you bought the business or the trailer from someone else and the paperwork is still in their name, fix that before you appeal, or explain it in one sentence.</p>`,
      },
    ],
    faq: [
      ["Can I have a separate Google profile for holiday light installation?", "Not if it runs from the same base, truck and phone as your pressure washing. Google wants one profile per business. Add holiday lighting as a service and mention the season in your description."],
      ["Should I mark my pressure washing profile temporarily closed in winter?", "Only if you truly stop working and answering. Google allows temporarily closed in the off-season, or seasonal hours as your regular hours. If you still take bookings, keep real hours up."],
      ["Does a failed verification video mean my profile is suspended?", "No. A rejected video is a verification issue, and Google tells you why it failed. Tap Review issues and record a new video. A suspension shows up as a decision in the appeals tool."],
      ["Can a pressure washing business keep its Google profile with a P.O. box?", "No. Google doesn't accept P.O. boxes or remote mailboxes as a business address. Use the home or shop you work from and hide it, since customers don't come to you."],
      ["Can TableTurnerr help with a suspended pressure washing profile?", "Call (332) 333-1008 and an owner will go through it with you. If you're stuck in verification, we offer to get you verified for free in under 3 days. Google makes the call."],
    ],
    dropFaq: drops,
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- CLEANING BUSINESS
  "google-business-profile-suspended-cleaning-business": {
    lede: `Cleaning business profiles get suspended for a home address showing on Maps, a rename that doesn't match the paperwork, a franchise location listed twice, or extra listings for commercial cleaning and Airbnb turnovers. Here's how to spot which one hit you, what to attach to the appeal, and how to keep new bookings coming while your recurring clients carry you.`,
    intro: `<div class="callout"><p><strong>Short version for cleaning businesses:</strong> if you renamed recently, say from "Maria's Cleaning" to a brand name, check whether Google simply wants you to verify again; that's not a suspension. If ${a(TOOL, "Google's appeals tool")} shows a decision, the usual cleaning fixes are hiding your home address, removing a second listing for commercial or Airbnb work, getting rid of a duplicate a franchisor or a former team member made, and matching the name to your registration. Then appeal once with documents in that exact name.</p></div>`,
    replace: [
      {
        h2: /^Why was my cleaning business's Google profile suspended/,
        html: `<h2>Why do cleaning businesses get suspended for a home address or a new name?</h2>
<p>These five situations cover most cleaning suspensions, each tied to a rule in ${a(RULES, "Google's guidelines")}.</p>
<h3>Your kitchen-table address is public</h3>
<p>Clients never come to you, so Google expects the address hidden and service areas set. A visible home address with no business sign also runs into Google's rule that a business showing its address keeps permanent signage there.</p>
<h3>You renamed the business</h3>
<p>Owner-operators often start as "Maria's Cleaning" and rebrand to "Sparkle Maids". If the profile changes before the paperwork does, the name no longer matches anything a reviewer can check. Update the registration or file the assumed-name (DBA) paperwork first, then the profile, and expect a verification request: ${a(VERIFY, "Google's verification page")} links re-verification to recent changes in business details.</p>
<h3>A franchise location shows up twice</h3>
<p>Franchisors often create location profiles, and new franchisees sometimes make their own. Google wants one profile per location. An authorized franchisee fully dedicated to the brand can use the brand name, so the brand isn't the problem; the duplicate is. Work with the franchisor to remove one.</p>
<h3>Separate listings for commercial, Airbnb or move-out cleaning</h3>
<p>Same owner, same phone, same supplies: one business. List the work as services on one profile.</p>
<h3>A cleaner on your team made their own profile</h3>
<p>Google's guidelines say support staff shouldn't create their own profiles. A team member's listing that uses your business name competes with yours as a duplicate, so ask them to remove it.</p>`,
      },
      {
        h2: /^How to fix a suspended cleaning profile/,
        html: `<h2>Before you appeal: a cleaning company's evidence table</h2>
<table>
<thead><tr><th>What Google likely flagged</th><th>Fix before appealing</th><th>Evidence that matches</th></tr></thead>
<tbody>
<tr><td>Public home address</td><td>Hide it; set service areas to towns your teams drive to</td><td>Utility bill at that address in the business name</td></tr>
<tr><td>Name changed to a new brand</td><td>Profile name matches the registration or DBA</td><td>Registration or DBA filing showing the new name</td></tr>
<tr><td>Duplicate franchise listing</td><td>One profile for your location, agreed with the franchisor</td><td>Confirmation from the franchisor naming your location (supporting proof; it isn't on Google's list)</td></tr>
<tr><td>Separate commercial or Airbnb listing</td><td>Removed; work added as services</td><td>None. Mention it in the note.</td></tr>
<tr><td>Booking-platform or call-center phone</td><td>Your own local number</td><td>Phone bill in the business name</td></tr>
</tbody>
</table>
<p>Write a short, factual note about what you changed and submit once. ${a(APPEAL, "Google says")} reviews can take up to 5 business days, and if it's denied you can request another review with new evidence.</p>`,
      },
      {
        h2: /^Stuck unverified: what a cleaning company's verification video needs/,
        html: `<h2>Renamed, re-verifying or suspended: how can a cleaning business tell?</h2>
<ol>
<li><strong>Open the appeals tool.</strong> A decision with a date, reason and policy means suspended. ${a(SUSP, "Google's help page")} handles suspended and disabled profiles in the same process.</li>
<li><strong>No decision, but a "Get verified" button or a video request?</strong> That's verification, often triggered by your rename.</li>
<li><strong>Waiting on a postcard?</strong> Google says not to edit your name, address or category until the code arrives. Most arrive within 14 days and expire after 30.</li>
<li><strong>Every profile in your account down at once?</strong> That's an account restriction. Appeal from My accounts first.</li>
</ol>
<h3>Filming a cleaning company's verification video</h3>
<p>Supplies count as equipment. In one live take of 30 seconds or more, show a street sign near home, then your supply shelf or closet, a commercial vacuum, caddies and mop buckets, and you opening a car with your logo or magnets. Don't film inside a client's home, and keep teammates' faces out, as ${a(VIDEO, "Google's video rules")} ask.</p>`,
      },
      {
        h2: /^What does every month offline cost a cleaning business/,
        html: `<h2>Recurring clients, new bookings and a suspended profile: what's at risk?</h2>
<p>Your weekly and biweekly clients already text you, and they won't notice. The loss is new clients: move-outs, one-time deep cleans, and the people who'd have turned into recurring accounts.</p>
<div class="callout"><p><strong>Example (made-up numbers, swap in yours):</strong> 15 calls a month from the profile, 60% new clients, half of those book: 4.5 new clients. If two-thirds are one-time cleans at $200 and one-third go biweekly at $150 a visit ($3,900 over 26 visits): 3 × $200 + 1.5 × $3,900 = <strong>$6,450 in first-year revenue</strong> lost for each month offline.</p></div>
<ul>
<li><strong>Ask recurring clients for referrals now.</strong> They're your best source while Maps can't send anyone.</li>
<li><strong>Call realtors and property managers</strong> who send move-out and turnover cleans.</li>
<li><strong>Reply fast, by text if you can.</strong> People booking a one-time clean often contact more than one company. ${a("/marketing/cleaning-services/missed-call-text-back", "Missed-call text-back for cleaning businesses")} answers while you're mid-job.</li>
<li><strong>Keep the website current</strong> with your number and a quote or booking form, and check Bing Places and Apple Business Connect.</li>
<li><strong>Pause Google review requests</strong> and save the names for after reinstatement.</li>
</ul>
<p>See ${a("/guides/missed-call-cost-for-cleaning-businesses", "what missed calls cost a cleaning business")} and the ${a("/guides/cleaning-marketing-budget", "cleaning marketing budget guide")} for where to spend in the meantime.</p>`,
      },
      {
        h2: /^Documents that prove you're a real cleaning company/,
        html: `<h2>Which records prove a cleaning company is real?</h2>
<p>House cleaning generally isn't a state-licensed trade, so most proof is the general paperwork Google lists: business registration or a city business license, a tax certificate, and a utility or phone bill, each matching the profile's name and address. Industry records can add a little weight:</p>
<table>
<thead><tr><th>Record</th><th>Who it names</th><th>Public?</th></tr></thead>
<tbody>
<tr><td>${a("https://arcsidirectory.issa.com/", "ISSA Residential member directory (formerly ARCSI)")}</td><td>The company</td><td>Yes</td></tr>
<tr><td>${a("https://www.issa.com/residential-cleaning/issa-residential-education-training-certification/", "ISSA Residential Professional House Cleaning certification")}</td><td>The cleaner who passed the exam</td><td>No; attach the certificate</td></tr>
<tr><td>${a("https://www.iicrc.org/page/IICRCGlobalLocator", "IICRC House Cleaning Technician")}</td><td>Certified firms and technicians</td><td>Yes, in the IICRC locator</td></tr>
</tbody>
</table>
<p>Bonding and insurance certificates matter to clients but aren't on Google's list. Lead with the documents Google names.</p>`,
      },
      {
        h2: /^Where we fit/,
        html: `<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for cleaning businesses and other home-service companies. If your profile was suspended, call ${PHONE} and an owner will help you figure out which listing, name or address caused it. If it's stuck unverified, our offer is: Get verified for free in under 3 days, on one free call. ${a("/results/cooling-comfort", "Cooling Comfort")}, an HVAC company unverified for months, was verified 3 days after that call. Google decides every case. Once you're back, ${a("/marketing/cleaning-services/google-business-profile", "Google Business Profile management for cleaning businesses")} keeps one profile with residential, commercial and move-out work as services and your home address hidden. It costs {{PRICE:gbp}}, and the profile is yours. More on ${a("/services/google-business-profile", "profile management")} and ${a("/marketing/cleaning-services", "cleaning business marketing")}.</p>`,
      },
    ],
    insert: [
      {
        after: /^Before you appeal: a cleaning company's evidence table/,
        html: `<h2>What should a cleaning business write in its appeal?</h2>
<p>Keep it to what a reviewer needs: who you are, what was wrong, what you changed, and what's attached. Skip how long you've been cleaning or how many five-star reviews you have. The form asks why the profile should be reinstated, and the documents do most of the work.</p>
<div class="callout"><p><strong>Example note:</strong> "Sparkle Maids is a residential cleaning company run from the owner's home in Mesa, serving Mesa, Gilbert and Chandler. We renamed from Maria's Cleaning in August and have now registered the new trade name with the state. We hid our home address, removed a second listing we'd made for commercial cleaning, and changed the phone to our own business line. Attached: trade name registration and a utility bill at our address in the business name."</p></div>
<p>If a franchisor or a former team member removed a duplicate listing for you, say so and give the date, so the reviewer doesn't go looking for a profile that's already gone.</p>`,
      },
    ],
    faq: [
      ["Will renaming my cleaning business on Google get it suspended?", "Not by itself, if the new name is your real name on your paperwork. Update the registration or DBA first, then the profile, and expect Google to ask you to verify again."],
      ["My franchisor and I both made a Google profile for my location. What now?", "Keep one. Google wants one profile per location, so agree with your franchisor which stays and have the other removed instead of appealing both."],
      ["Can my cleaners have their own Google profiles?", "Not for your business. Google's guidelines say support staff shouldn't create their own profiles, and a team member's listing using your name acts as a duplicate."],
      ["Can TableTurnerr help with a suspended cleaning profile?", "Call (332) 333-1008 and an owner will go through it with you. If the profile is stuck in verification, we offer to get you verified for free in under 3 days. Google makes the decision."],
    ],
    dropFaq: drops,
    updated: "2026-12-05",
    addMinutes: 0,
  },
};

export const comboUpgrades = {};
