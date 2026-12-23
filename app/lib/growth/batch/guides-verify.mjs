// Google Business Profile verification, second wave (added 2026-12-01): five angles the first cluster (guides17.mjs:
// how-to-verify, video, problems, claim; guidesGsc3.mjs: request ownership, Google Places) doesn't target:
// home-based businesses, verification without a postcard, re-verification after edits, moving or sharing an address,
// and verifying a brand-new business with no website or reviews. Google rules here are the same ones guides17 checked on
// Google's help pages (verify 7107242, video 14271705, guidelines 3038177, edits 3038311). Google decides the methods
// and the outcome: never promise either. Case study facts (Cooling Comfort Inc.) are owner-confirmed and limited to:
// months stuck unverified, one free call, verified 3 days later. TableTurnerr prices only via {{PRICE:<key>}} tokens.
// 2026-12-05 upgrade of verify-new-business-google-business-profile (avg position 52.0 from Search Console): answer-
// first lede, methods table, service-area video shot list and rejection-fix table, 3 FAQs. Facts read 2026-12-05 on
// support.google.com/business answers 7107242, 14271705 and 16058887.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const G_GUIDELINES = (t = "Google's guidelines for representing your business") => A("https://support.google.com/business/answer/3038177", t);
const G_EDITS = (t = "Google's page on edit reviews") => A("https://support.google.com/business/answer/3038311", t);
const G_VIDEO_TIPS = (t = "Google's March 2025 update on video feedback") => A("https://support.google.com/business/answer/16058887", t);
const G_HELP = (t = "Business Profile support") => A("https://support.google.com/business/gethelp", t);
const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;
const OFFER = `<div class="callout"><p><strong>Get verified for free in under 3 days: call ${PHONE}.</strong> We go through your profile and the verification steps with you on one free call. Cooling Comfort, an HVAC company in Inglewood, California, had been stuck unverified for months and was verified 3 days after that call (<a href="/results/cooling-comfort">read the case study</a>). Google makes the final decision, so nobody can promise an outcome, but most stuck profiles have a fixable cause.</p></div>`;

export const guides = [
  // ------------------------------------------------------------------ HOME-BASED BUSINESS
  {
    slug: "google-business-profile-home-based-business",
    path: "/guides/google-business-profile-home-based-business",
    title: "Verify a Home-Based Business on Google Business Profile",
    description: "Run your trade from home? How to verify your Google Business Profile with a home address, what stays private, and how to handle apartments, rentals and family.",
    h1: "How to verify a home-based business on Google Business Profile",
    lede: "Most plumbers, electricians, HVAC techs and handymen run the business from home and the truck. Google allows that. You verify with your home address, hide it from the public and list the towns you serve. Here's what Google sees, what customers see and how to get through verification without a storefront.",
    eyebrow: "Google Business Profile", readMinutes: 7, article: { date: DATE },
    ctaTitle: "Working from home and stuck on verification? Call us.",
    content: `
<div class="callout"><p><strong>Short version:</strong> yes, you can verify a Google Business Profile for a business you run from home. Enter your real home address, choose that you serve customers at their location, hide the address and add your service areas. Google uses the address to verify you but doesn't show it on Maps if it's hidden. Don't use a P.O. box, a mailbox store or a friend's shop address: Google's guidelines don't allow them, and they're a common reason verification fails.</p></div>
<h2>Can you verify a business you run from home?</h2>
<p>Yes. ${G_GUIDELINES()} make a profile available to businesses that meet customers in person, either at the business or at the customer's location. A roofer who drives to jobs from his house qualifies. So does a house cleaner, a pest control tech or a garage door installer who keeps parts in the garage. What Google doesn't allow is an address you don't actually work from: P.O. boxes, remote mailboxes and virtual offices aren't eligible.</p>
<p>Google calls you a service-area business. You still give Google your home address, because that's where the business is based. You just tell Google not to show it. Our <a href="/guides/google-business-profile-service-area">service-area setup guide</a> covers how to pick the towns you list.</p>
<h2>What stays private and what customers see</h2>
<p>The biggest worry we hear from home-based owners is "I don't want my house on Google Maps." With the address hidden, it isn't. Here's who sees what:</p>
<table>
<thead><tr><th>Detail</th><th>Who sees it</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Home address</td><td>Google only, if you hide it</td><td>Used to verify you and to place your service area. Not shown on Maps or Search.</td></tr>
<tr><td>Verification video</td><td>Google's reviewers</td><td>Home-based businesses can show street signs and landmarks in the immediate neighborhood, per ${G_VIDEO()}. You can delete it after you're verified.</td></tr>
<tr><td>Postcard (if offered)</td><td>Whoever gets your mail</td><td>Goes to the address on the profile, so it lands in your home mailbox.</td></tr>
<tr><td>Service areas</td><td>Public</td><td>Shown as towns or ZIP codes, not as a pin on your street.</td></tr>
<tr><td>Business name, phone, hours</td><td>Public</td><td>Use your real business name and a number that rings you or your team.</td></tr>
</tbody>
</table>
<h2>Step by step: verifying from home</h2>
<ol>
<li><strong>Search Google Maps for your business first.</strong> If a listing already exists, claim it instead of creating a new one. See <a href="/guides/how-to-claim-google-business-profile">how to claim your Google Business Profile</a>.</li>
<li><strong>Enter your real business name.</strong> The name on your truck, invoices and license. No town or service words added.</li>
<li><strong>Choose the primary category</strong> for your main work, such as "Plumber" or "Electrician." Our <a href="/guides/google-business-profile-categories">category guide</a> lists them by trade.</li>
<li><strong>Enter your home address in full,</strong> including any unit or apartment number, then choose that you serve customers at their location.</li>
<li><strong>Hide the address</strong> and add the towns or ZIP codes you actually drive to. Google's guidelines say service areas shouldn't reach beyond about 2 hours of driving from your base.</li>
<li><strong>Add a phone number that rings a person.</strong> Google says phone menu systems can't receive the verification code.</li>
<li><strong>Select Get verified</strong> and use one of the methods Google shows you: video recording, live video call, phone or text, email or postcard. Google decides which ones you get.</li>
<li><strong>Stop editing</strong> the name, address and category while Google reviews it. Google says reviews take up to 5 business days.</li>
</ol>
<h2>Apartments, rentals and shared homes</h2>
<p>Home-based doesn't always mean a house with a driveway. A few situations come up a lot:</p>
<ul>
<li><strong>Apartment or condo.</strong> Use the full address with the unit number. If a postcard is offered, make sure your name or business name is on the mailbox so the carrier delivers it.</li>
<li><strong>Renting.</strong> Google doesn't ask whether you own the home. It's the address you work from that counts.</li>
<li><strong>Family in the house.</strong> If you record a verification video, Google says not to show other people's faces. Film when the driveway is clear.</li>
<li><strong>Truck parked on the street.</strong> That's fine. Film the street sign, your house number and then the truck. The point is to connect you, the address and the business.</li>
<li><strong>Tools in a storage unit.</strong> The address on the profile should still be where you run the business from. Show the tools you carry on the truck rather than a unit across town.</li>
</ul>
<h2>What the verification video looks like from a driveway</h2>
<p>If Google offers video, it wants three things: where you are, the tools you use and proof you run the business. From home, that's usually the corner street sign, a walk to your house number, unlocking the work truck, a pan across the gear and a permit or invoice in your business name with account numbers covered. It has to be one live, unbroken take in the Business Profile app. Our <a href="/guides/google-business-profile-video-verification">video verification guide</a> has the full shot-by-shot plan for a home-based contractor.</p>
<h2>Mistakes home-based owners make</h2>
<ul>
<li><strong>Using a mailbox store or P.O. box</strong> to keep the home address private. Hiding the address already does that, and Google doesn't accept these addresses.</li>
<li><strong>Borrowing a friend's shop address</strong> to look bigger. If you don't work there, it isn't your address, and the video won't match.</li>
<li><strong>Leaving the address visible</strong> because the setup screen was confusing. If customers don't come to your house, hide it.</li>
<li><strong>Adding the city to the business name</strong> to rank in town. Google treats that as extra information in the name, and it can cause trouble later.</li>
<li><strong>Starting a second profile</strong> because the first one stalled. Duplicates make verification harder. Fix the first one.</li>
</ul>
<p>If you've already hit a wall, our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> walks through each status Google shows and what it means.</p>
<h2>Want someone to look at it with you?</h2>
${OFFER}
<p>Everything above you can do yourself. The full method-by-method walkthrough is in <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>. If you'd like the profile managed after it's verified, with photos, posts and review replies handled each month, see our <a href="/services/google-business-profile">Google Business Profile management</a>. It costs {{PRICE:gbp}}, and you stay the owner of your profile.</p>`,
    faq: [
      [`Can I use my home address for my Google Business Profile?`, `Yes. If you run the business from home, use your home address and hide it. Google uses it to verify you and set your service area, but doesn't show it on Maps or Search when it's hidden.`],
      [`Will my home address show up on Google Maps?`, `Not if you hide it. Service-area businesses that don't serve customers at their address should hide it. Customers see your service areas, not your street.`],
      [`Can I use a P.O. box or UPS store box instead?`, `No. Google's guidelines say P.O. boxes and remote mailboxes aren't acceptable addresses. Hiding your home address is the allowed way to keep it private.`],
      [`I live in an apartment. Can I still verify?`, `Yes. Use the full address with the unit number. If Google offers a postcard, make sure your name or business name is on the mailbox so it gets delivered.`],
      [`Who sees my verification video?`, `Google's reviewers. Google lets home-based businesses show street signs and landmarks in the immediate neighborhood, and you can delete the video after you're verified.`],
      [`Can TableTurnerr help me verify from home?`, `Yes, on a free call. Call (332) 333-1008 and we'll go through your profile and the verification steps with you. Google makes the final decision.`],
    ],
  },

  // ------------------------------------------------------------------ WITHOUT A POSTCARD
  {
    slug: "google-business-profile-verification-without-postcard",
    path: "/guides/google-business-profile-verification-without-postcard",
    title: "Verify Google Business Without a Postcard: Video, Phone, Email",
    description: "Often, yes: Google may offer a video, phone or text code, or email instead of mail. How long each method takes, a video shot list for trades, and fixes.",
    h1: "Google Business Profile verification without a postcard: what you can and can't control",
    lede: "Plenty of contractors search for a way to skip the postcard, because two weeks of waiting on the mail is two weeks off Google Maps. The honest answer: Google decides which methods you see. But you can control a few things that affect the options, and you can make a postcard far less likely to fail.",
    eyebrow: "Google Business Profile", readMinutes: 10, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Only offered a postcard? We'll go through it with you.",
    content: `
<div class="callout"><p><strong>Short version:</strong> you can't pick your verification method. ${G_VERIFY("Google's verification page")} says the methods are chosen automatically based on things like your business type, public information about the business, region and hours. Many service-area contractors are offered a video, a phone or text code or email instead of mail. If a postcard is your only option, get the profile right first, request it once, don't edit anything while you wait and enter the code within 30 days.</p></div>
<h2>Can you verify without a postcard?</h2>
<p>Often, yes, but it's Google's call. Today Google uses five methods: video recording, a live video call, a phone or text code, email and a postcard. Some businesses with a website already verified in Google Search Console get instant verification. Google shows you the methods it will accept for your business, and you can only choose among those. There's no setting, form or paid service that switches the postcard off.</p>
<p>Be careful with anyone who says they can "skip verification" for a fee. Google doesn't charge for verification, and nobody outside Google can change the methods you're offered.</p>
<h2>Why some businesses only see a postcard</h2>
<p>Google doesn't publish the rules behind the choice. It names the inputs: your business type, public information about the business, your region and your business hours. You can't change your region, but the rest is partly in your hands:</p>
<ul>
<li><strong>Your details match everywhere.</strong> The same business name, phone number and website on your profile, your truck, your invoices and your site. A profile that matches the public record gives Google less to doubt.</li>
<li><strong>Your hours are real.</strong> The live video call option runs during the business hours you list. If you put odd hours on the profile, that option may not line up with when you can actually take the call.</li>
<li><strong>Your phone rings a person.</strong> Google says phone menu systems can't receive the code. If the code can't reach you, the phone option doesn't help you even when it's offered.</li>
<li><strong>Your website is verified in Search Console,</strong> if you have one. Google lists instant verification for some businesses that have done this. Most small contractors won't get it, but it costs nothing to set up.</li>
</ul>
<h2>The alternatives to a postcard, and what to have ready</h2>
<table>
<thead><tr><th>Method</th><th>What you need ready</th><th>Good fit for</th></tr></thead>
<tbody>
<tr><td>Video recording</td><td>The Business Profile app on your phone, a readable street sign nearby, your tools and a permit or invoice in the business name</td><td>Home-based and truck-based contractors. Google recommends it when you're eligible.</td></tr>
<tr><td>Live video call</td><td>The same proof, live with a Google rep, during your listed hours</td><td>Owners who can step outside to the truck at a set time</td></tr>
<tr><td>Phone or text</td><td>A number with no phone menu, answered by you, not forwarded or picked up by an answering service</td><td>Anyone with a direct business line</td></tr>
<tr><td>Email</td><td>Access to one of the addresses shown on the verification screen</td><td>Owners whose business email Google already knows</td></tr>
</tbody>
</table>
<h2>How long each verification method takes</h2>
<p>From ${G_VERIFY()} and ${G_VIDEO()}, checked December 2026. Where Google gives no time, the table says so.</p>
<table>
<thead><tr><th>Method</th><th>What Google says about timing</th><th>What slows it down</th></tr></thead>
<tbody>
<tr><td>Video recording</td><td>Reviews take up to 5 business days, rarely longer</td><td>A rejected video. You record a new one and the review starts again.</td></tr>
<tr><td>Live video call</td><td>Only available within the business hours on your profile. No separate review time given.</td><td>Hours on the profile that don't match when you can actually take the call</td></tr>
<tr><td>Phone or text</td><td>No time given. You answer the call or open the text and enter the code.</td><td>A phone menu (IVR) system, which Google says won't get the code</td></tr>
<tr><td>Email</td><td>No time given</td><td>No access to the address Google shows on the verification screen</td></tr>
<tr><td>Postcard</td><td>Most codes arrive within 14 days. Codes expire after 30 days.</td><td>Editing the name, address or category, or requesting a new code. Either makes the mailed code useless.</td></tr>
<tr><td>Instant (Search Console or bulk)</td><td>Instant for the businesses that qualify</td><td>Most small contractors won't be offered it</td></tr>
</tbody>
</table>
<p>Whatever the method, Google says verification reviews can take up to 5 business days after you submit. Don't edit core details during that time.</p>
<h2>Video verification shot list for HVAC, plumbing, roofing and electrical businesses</h2>
<p>For a trade run from home or a truck, video is often the fastest way past the postcard. ${G_VIDEO("Google's video recording rules")} (checked December 2026) ask for three things: where you are, that the business exists, and that you manage it. The video must be at least 30 seconds, one unedited take with no breaks, recorded live and uploaded from your phone through your Business Profile. Pre-recorded clips aren't allowed. Film in this order:</p>
<ol>
<li><strong>Location (about 10 seconds).</strong> Start on a street sign or landmark near the address on your profile. Home-based businesses can use signs and landmarks in the immediate neighborhood. Google says to avoid empty land or spots with no clear markers.</li>
<li><strong>Walk to your base.</strong> Keep recording as you walk to your house number, shop or yard. Don't stop the video to reposition. A break means starting over.</li>
<li><strong>Proof you manage the business.</strong> Unlock your lettered van or truck, or open the shop or storage you control. Google gives unlocking a branded van as an example of accessing business-only assets.</li>
<li><strong>Tools and equipment.</strong> Pan slowly across the gear you work with (see the table below), plus any shirt, hat or jacket with your business name.</li>
<li><strong>A document in the business name.</strong> Hold up a permit, invoice or utility bill whose name matches your profile. Cover bank, tax and ID numbers: Google says not to show them.</li>
<li><strong>Finish on the business name</strong> if you can, such as the truck door lettering, then stop recording.</li>
</ol>
<table>
<thead><tr><th>Trade</th><th>Equipment to show</th><th>Good management proof</th></tr></thead>
<tbody>
<tr><td>HVAC</td><td>Refrigerant gauges, vacuum pump, recovery machine, a stocked parts bin, filters or a condenser on the trailer</td><td>Unlocking the lettered van, a mechanical permit or an invoice in the business name</td></tr>
<tr><td>Plumbing</td><td>Drain machine, pipe press or crimp tools, a camera inspection unit, pipe and fittings on the van racks</td><td>Unlocking the van, a plumbing permit or a customer invoice with the customer's details covered</td></tr>
<tr><td>Roofing</td><td>Ladders on the truck rack, nail guns, a harness and safety gear, shingle bundles or a dump trailer</td><td>Unlocking the truck or trailer, a roofing permit or a supplier invoice in the business name</td></tr>
<tr><td>Electrical</td><td>Meters and testers, wire spools, conduit bender, breakers and panel parts in the van</td><td>Unlocking the van, an electrical permit or an invoice in the business name</td></tr>
</tbody>
</table>
<p>Google also says not to show other people's faces or private information, so film when family, customers and crew are out of the shot. If the video is rejected, Google shows the reasons under "Review issues." Record a new one that includes everything from the first video plus whatever was missing. For a shop, yard or unmarked truck, our <a href="/guides/google-business-profile-video-verification">video verification guide</a> has more setups.</p>
<h2>If the postcard is your only option</h2>
<p>A postcard isn't a bad method. It fails mostly because of what owners do while they wait. Per ${G_VERIFY()}, most cards arrive within 14 days and codes expire after 30 days. Here's how to give it the best chance:</p>
<ol>
<li><strong>Fix the profile first.</strong> Real business name, correct primary category, full address with any unit number. Changing the name, address or category after you request the card makes the code useless.</li>
<li><strong>Make sure mail reaches you.</strong> Home-based? Put your name or business name on the mailbox. Sharing a building? Tell whoever sorts the mail to watch for a card from Google.</li>
<li><strong>Request the card once.</strong> Google says asking for a new code cancels the one already in the mail and can make the process take longer.</li>
<li><strong>Leave the core fields alone for the full wait.</strong> Posts and photos can wait too. Better to do nothing than to reset the clock.</li>
<li><strong>Enter the code as soon as it arrives,</strong> in the account that owns the profile. Don't share the code with anyone.</li>
<li><strong>No card after 14 days?</strong> Check under Get verified to see whether Google now offers another method before requesting another card.</li>
<li><strong>Still stuck?</strong> Contact ${G_HELP()} with your business name, address, account email and the date you requested the card.</li>
</ol>
<h2>What doesn't work</h2>
<ul>
<li><strong>Creating a second profile</strong> in the hope of getting a different method. Duplicates make verification harder and can get both profiles in trouble.</li>
<li><strong>Using a different address</strong> where mail is easier, like a mailbox store. Google's guidelines don't accept remote mailboxes.</li>
<li><strong>Requesting card after card.</strong> Each new request cancels the last code.</li>
<li><strong>Editing during the wait</strong> to "help" the review. Edits to core details can send the profile back for another look.</li>
</ul>
<h2>Troubleshooting: when verification without a postcard stalls</h2>
<p>Based on ${G_VERIFY()} and ${G_VIDEO()}, checked December 2026.</p>
<table>
<thead><tr><th>What you see</th><th>What it means</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>No video option</td><td>Google picks the methods for each business and doesn't say why video is missing. Online-only businesses aren't eligible at all.</td><td>Open Get verified in the Business Profile on your phone, since video is recorded and uploaded from a mobile device. If it's still not there, use another method Google shows.</td></tr>
<tr><td>"Review issues" on your video</td><td>The video wasn't accepted. Google lists the reasons.</td><td>Read them, then record a new video with everything from the first one plus what was missing.</td></tr>
<tr><td>"Get verified" button is back</td><td>Google couldn't completely verify the business</td><td>Try again. If Google now shows other methods, try those.</td></tr>
<tr><td>You've tried every method shown and still aren't verified</td><td>Google says some methods, including postcard and live video, aren't available to every business</td><td>Contact ${G_HELP()} with your business name, address and account email. Don't create a second profile.</td></tr>
<tr><td>Code expired or the postcard never came</td><td>Most cards arrive within 14 days, and codes expire after 30 days</td><td>Check the address and unit number. Look under Get verified for another method before asking for a new card, since a new request cancels the old code.</td></tr>
<tr><td>Asked to verify again after editing the name, address or category</td><td>Google says a request for more information is likely because business details were recently updated</td><td>Re-verify with the method shown, then leave those fields alone. See our <a href="/guides/google-business-profile-reverification">re-verification guide</a>.</td></tr>
</tbody>
</table>
<p>The same habits show up in most stuck profiles. Our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> covers what each status Google shows actually means.</p>
<h2>A practical note for busy seasons</h2>
<p>If you're an HVAC company heading into summer or a roofer heading into storm season, a two-week wait hurts. Start verification in your slower weeks if you can. And when Google does offer a phone code, make sure the call isn't picked up by your answering service, call forwarding or voicemail. Answer it yourself, enter the code, then switch everything back on.</p>
<h2>Want a second set of eyes?</h2>
${OFFER}
<p>For every method in detail, read <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>. If you want the profile looked after once it's live, our <a href="/services/google-business-profile">Google Business Profile management</a> handles photos, posts and review replies each month for {{PRICE:gbp}}. You can also start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>`,
    faq: [
      [`Can I verify my Google Business Profile without a postcard?`, `Often, but Google decides. It shows you the methods it will accept, such as a video recording, a live video call, a phone or text code, email or a postcard, and you can only choose among those.`],
      [`Why is Google only offering me a postcard?`, `Google says it picks methods based on your business type, public information about the business, your region and your hours. It doesn't publish the exact rules. Make sure your details match everywhere and your phone rings a person.`],
      [`How long does the Google postcard take?`, `Google says most postcards arrive within 14 days, and the code expires after 30 days. Don't request a new one early: that cancels the code already in the mail.`],
      [`Can I pay someone to skip Google verification?`, `No. Google doesn't charge for verification, and nobody outside Google can change the methods you're offered. Be wary of anyone who says otherwise.`],
      [`What if my postcard never arrives?`, `Wait the full 14 days, check the address and unit number, then look under Get verified for another method before requesting a new card. If nothing works, contact Business Profile support.`],
      [`How long is Google's video verification, and what should a contractor film?`, `At least 30 seconds, in one unedited take recorded live on your phone through your Business Profile. Show a street sign near your base, your tools and equipment, and proof you run the business, such as unlocking your lettered van or a permit or invoice in the business name.`],
      [`How long does video verification take to approve?`, `Google says reviews take up to 5 business days, and rarely longer. If the video is rejected, you'll see "Review issues" with the reasons, and you can record a new one.`],
      [`Why don't I see a video verification option?`, `Google decides which methods each business gets and doesn't publish why video is missing. Check on your phone in the Business Profile, since videos are recorded there. If it still isn't offered, use another method Google shows you.`],
    ],
  },

  // ------------------------------------------------------------------ RE-VERIFICATION AFTER EDITS
  {
    slug: "google-business-profile-reverification",
    path: "/guides/google-business-profile-reverification",
    title: "Google Business Profile Re-Verification: What Triggers It",
    description: "Already verified and Google wants you to verify again? Which profile edits tend to trigger re-verification, how to make big changes safely, and what to do next.",
    h1: "Google Business Profile re-verification: which edits trigger it and how to get through it",
    lede: "You were verified. Then you changed the business name, moved, added a trade or swapped the phone number, and now Google wants you to verify again. That's normal. Here's which changes tend to trigger it, how to plan a change so you only go through it once, and what to do while you wait.",
    eyebrow: "Google Business Profile", readMinutes: 7, article: { date: DATE },
    ctaTitle: "Google asking you to verify again? Get a free call.",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google can ask a verified business to verify again, and ${G_VERIFY("Google's verification page")} says those requests usually follow recent changes to your business details. The business name, address and primary category are the changes most tied to it. Plan big changes so you make them all in one sitting, have proof ready that matches the new details, re-verify with the method Google shows you, and then leave those fields alone.</p></div>
<h2>Why Google asks a verified business to verify again</h2>
<p>Verification confirms that a real business operates under that name, at that place, doing that kind of work. When one of those facts changes, Google may want to check again before it shows the new version on Maps. It's not a penalty and it's not a suspension. It's the same check you did the first time, asked again.</p>
<p>Google doesn't publish a full list of the edits that trigger it, and it doesn't always say why it's asking. So treat the table below as a guide to the risk, not Google's rulebook.</p>
<h2>How to tell Google wants you to verify again</h2>
<p>Google rarely sends a plain "please re-verify" note. These are the signs ${G_VERIFY("Google's verification page")} describes:</p>
<ul>
<li><strong>The "Get verified" button is back</strong> on a profile that used to be verified.</li>
<li><strong>Google asks for more information</strong> after you changed your business details.</li>
<li><strong>Your edits sit as pending</strong> and don't show on Maps. That alone is usually an edit review, not a verification request, but it often comes first.</li>
</ul>
<p>If you see the first or second, use Get verified. If you only see the third, give it time and don't stack more edits on top.</p>
<h2>Which edits tend to trigger re-verification</h2>
<table>
<thead><tr><th>Change</th><th>Likelihood</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Business name</td><td>High</td><td>Only change it if your real-world name changed. Have a license, permit or invoice in the new name ready.</td></tr>
<tr><td>Address or move</td><td>High</td><td>Update the existing profile instead of creating a new one. Have proof of the new location ready.</td></tr>
<tr><td>Primary category</td><td>Moderate to high</td><td>Change it only if your main line of work changed. Add other trades as secondary categories.</td></tr>
<tr><td>Phone number</td><td>Possible</td><td>Make sure the new number rings a person and has no phone menu in case Google sends a code.</td></tr>
<tr><td>Service areas</td><td>Usually reviewed as an edit</td><td>Make one clean change, inside about 2 hours of driving from your base.</td></tr>
<tr><td>Website, hours, description</td><td>Usually reviewed as an edit</td><td>Edits normally clear in about 10 minutes but can take up to 30 days, per ${G_EDITS()}.</td></tr>
<tr><td>Photos, posts, review replies</td><td>Not core details</td><td>Keep doing these. They're not what Google verifies.</td></tr>
</tbody>
</table>
<h2>How to make a big change without getting stuck</h2>
<ol>
<li><strong>Decide everything first.</strong> If you're renaming the company and moving to a new shop in the same month, make both changes together, not two weeks apart. Each separate change can send the profile back for another look.</li>
<li><strong>Check the new details against ${G_GUIDELINES("Google's guidelines")}.</strong> A real-world name with no added keywords, an address you actually work from and the most specific category for your main work.</li>
<li><strong>Get your real-world proof in line.</strong> Truck lettering, business cards, invoices and your website should show the new name before you change the profile. If Google offers a video, those are what you'll film.</li>
<li><strong>Make the edits in one sitting.</strong> Name, address, category and phone together.</li>
<li><strong>Re-verify with the method Google shows you.</strong> Video, live video call, phone or text, email or postcard. Google decides which ones you get.</li>
<li><strong>Stop editing core fields</strong> until it clears. Google says reviews take up to 5 business days, rarely longer.</li>
<li><strong>Carry on with posts, photos and review replies.</strong> Those don't change what Google is checking.</li>
</ol>
<h2>Renaming or rebranding your company</h2>
<p>A real rename is fine: you bought the business, you formed an LLC under a new name, or "Mike's Heating" became "Mike's Heating and Air" on the trucks and the paperwork. Change the profile when the real world has changed, not before. The rename that causes trouble is the fake one: adding a town or a service to the name on Google only, such as "Mike's Heating Best AC Repair Phoenix." Google counts that as extra information in the name. It often triggers a review and can lead to a suspension. Our <a href="/guides/google-business-profile-mistakes">profile mistakes guide</a> covers this one in more detail.</p>
<h2>Adding a trade or changing your main category</h2>
<p>An HVAC company that starts doing plumbing doesn't need a new primary category. Keep "HVAC contractor" as primary and add "Plumber" as a secondary category. Only change the primary when most of your work has really shifted, such as a handyman who now does mostly decks. Our <a href="/guides/google-business-profile-categories">category guide</a> lists the real Google category names by trade.</p>
<h2>Changing your phone number or adding an answering service</h2>
<p>Lots of owners change the profile number when they get a new business line, a call tracking number or an answering service. The risk isn't the change itself. It's that the code call can't reach you. Google says phone menu systems can't receive the code, and a call that goes to voicemail, forwarding or an answering service won't help you either. If Google offers a phone or text code, turn off the menu or forwarding for a few minutes and answer the call yourself. Then switch it back.</p>
<h2>What happens while you re-verify</h2>
<p>Your changes may not show publicly until Google finishes its review, and some management tools may be limited until you're verified again. Your reviews don't disappear because of a verification request. If the profile shows as suspended rather than asking for verification, that's a different problem with a different fix: read our <a href="/blog/google-business-profile-suspended">suspension guide</a>. If you're stuck in a loop where every fix brings another request, the <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> covers that state.</p>
<h2>Need help with a rename or a move?</h2>
${OFFER}
<p>The full walkthrough of every method is in <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>. If a listing for your business exists in someone else's account, see <a href="/guides/request-ownership-google-business-profile">how to request ownership</a>. And if you'd rather have someone keep the profile clean month to month, our <a href="/services/google-business-profile">Google Business Profile management</a> costs {{PRICE:gbp}}. You stay the owner.</p>`,
    faq: [
      [`Why is Google asking me to verify my business again?`, `Google says re-verification requests usually follow recent changes to your business details. The name, address and primary category are the edits most tied to it. Google doesn't always give a reason.`],
      [`Will changing my business name make me re-verify?`, `It may. Only change the name when your real-world name has changed, and have a license, permit or invoice in the new name ready before you edit the profile.`],
      [`Does changing my phone number trigger re-verification?`, `It can. Make sure the new number rings a person with no phone menu, forwarding or answering service in the way, in case Google sends a code.`],
      [`Do I lose my reviews if I have to re-verify?`, `A verification request doesn't delete your reviews. Update the existing profile rather than creating a new one, so the reviews stay attached to your business.`],
      [`Can I keep posting while I wait to re-verify?`, `Yes. Posts, photos and review replies aren't the details Google verifies. Just leave the name, address and category alone until the review clears.`],
    ],
  },

  // ------------------------------------------------------------------ MOVED OR SHARED ADDRESS
  {
    slug: "google-business-profile-change-address",
    path: "/guides/google-business-profile-change-address",
    title: "Google Business Profile After a Move or Shared Address",
    description: "Moved your contracting business or share an address with another company? How to update your Google Business Profile, keep your reviews and get verified again.",
    h1: "Changing your address on Google Business Profile: moving, sharing a space and verifying again",
    lede: "Contractors move more than most businesses. You outgrow the garage, rent a yard, move house or share a shop with another trade. Each one changes what Google needs to verify. Here's how to update the profile without losing your reviews, and when two businesses at one address can each have a profile.",
    eyebrow: "Google Business Profile", readMinutes: 7, article: { date: DATE },
    ctaTitle: "Moving the business? Get your profile through verification.",
    content: `
<div class="callout"><p><strong>Short version:</strong> when you move, update the address on your existing profile. Don't create a new one, or you start over with no reviews. Expect Google to ask you to verify again, and have proof of the new location ready. Two businesses at one address can each have a profile only if they're genuinely separate businesses. One company with two trades gets one profile with secondary categories.</p></div>
<h2>Moving: update the profile you have</h2>
<p>Your reviews, photos and history belong to your existing profile. If you create a new profile at the new address, you start from zero, and you end up with two profiles for one business, which ${G_GUIDELINES()} don't allow. So edit the address on the profile you already have.</p>
<p>An address is one of the core details Google verifies, so a move is one of the changes most likely to bring a re-verification request. That's normal. Plan for it.</p>
<h2>Step by step: moving your contracting business</h2>
<ol>
<li><strong>Wait until you're really operating from the new place.</strong> Tools there, truck parked there, mail arriving there. Google verifies where you work, not where you plan to work.</li>
<li><strong>Update your real-world details first.</strong> The new address on invoices, your website and your license records, where those apply.</li>
<li><strong>Decide whether customers come to you.</strong> If they don't, keep the address hidden. If you now have a shop customers visit during set hours, you can show it.</li>
<li><strong>Edit the address on your existing profile</strong> and check your service areas. Google's guidelines say they shouldn't reach beyond about 2 hours of driving from your base, so a long move usually means new service areas too.</li>
<li><strong>Make any other big changes at the same time,</strong> such as a new phone number or a new name, so you go through one review, not three.</li>
<li><strong>Re-verify with the method Google shows you.</strong> For a video, film the new street sign, the new building or house number, your tools and a document with the business name.</li>
<li><strong>Leave the core fields alone</strong> until it clears. Google says reviews take up to 5 business days.</li>
</ol>
<p>The details of each method are in <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>. Before you change anything else, skim the <a href="/guides/google-business-profile-mistakes">profile mistakes contractors make</a>.</p>
<h2>Moving from home to a shop, or back again</h2>
<p>Many trades change type when they move. A garage door company that opens a showroom, or a landscaper who rents a yard and lets customers pick up mulch, may now serve customers at the address. Google's storefront rules expect a permanent sign with your business name and staff there during the hours you list. If you can't meet that, stay a service-area business and keep the address hidden.</p>
<p>Going the other way, from a shop back to home, means hiding the address again and checking that your service areas are centered on the new base. If you're unsure which type you are, our <a href="/guides/google-business-profile-service-area">service-area guide</a> walks through it.</p>
<h2>Sharing an address with another business</h2>
<p>Shared spaces are common in the trades: a roofer and a gutter company splitting a yard, an electrician renting a bay in a friend's shop, a husband's plumbing company and a wife's cleaning business both run from home. Here's how Google's rules apply:</p>
<table>
<thead><tr><th>Situation</th><th>Separate profile?</th><th>What to know</th></tr></thead>
<tbody>
<tr><td>Two separate companies at one yard or building</td><td>Yes, each can have one</td><td>Each must be a real, separate business with its own name, phone and work. Show your own trucks and tools in any video.</td></tr>
<tr><td>Two family businesses run from one home</td><td>Yes, each can have one</td><td>Each should have its own name, phone and paperwork. Hide the address on both if customers don't visit.</td></tr>
<tr><td>One company doing two trades, like HVAC and plumbing</td><td>No, one profile</td><td>Pick a primary category and add the other trade as a secondary category.</td></tr>
<tr><td>Two brand names for the same crew</td><td>No</td><td>Google treats this as one business. A second profile risks a suspension for both.</td></tr>
<tr><td>A virtual office or desk you don't work from</td><td>No</td><td>Google says a virtual office you don't operate from isn't eligible.</td></tr>
</tbody>
</table>
<h2>Proving it's your business at a shared address</h2>
<p>When two businesses share a space, the verification proof has to point clearly at yours. If Google offers a video, film your own lettered truck, the bay or area you use, your own tools and a permit or invoice in your business name. Don't film the other company's sign as if it were yours. If the shop has a shared sign, show your name on it if it's there, then lean on your truck and paperwork. Our <a href="/guides/google-business-profile-video-verification">video verification guide</a> has a plan for a shop or yard.</p>
<h2>Time the move around your busy season</h2>
<p>A re-verification can take days, and longer if something needs fixing. If you're an HVAC company, don't change the address in the first heat wave of summer. If you're a roofer, avoid the weeks after a big storm, and if you hang holiday lights, avoid October and November. Make the move on Google in your slower weeks, once you're operating from the new place. Until then, keep the old details accurate rather than half-updating them. And keep your phone answered the whole time: a homeowner who finds your profile mid-move still expects someone to pick up.</p>
<h2>An old profile or someone else's listing at your address</h2>
<p>Two things often turn up after a move. First, your old address may still appear on Google from an old listing you forgot about. If you control it, update it rather than letting two profiles exist. If you don't, read <a href="/guides/request-ownership-google-business-profile">how to request ownership of a Google Business Profile</a>. Second, a previous tenant's listing may still sit at your new address. That doesn't stop you verifying, but you can use Suggest an edit on Google Maps to report it as closed or moved if it's out of date.</p>
<h2>Want help getting through it?</h2>
${OFFER}
<p>Once you're settled at the new address, our <a href="/services/google-business-profile">Google Business Profile management</a> keeps your categories, service areas and photos current. It costs {{PRICE:gbp}}, and the profile stays in your name. If verification stalls, our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> explains each status Google shows.</p>`,
    faq: [
      [`How do I change my address on Google Business Profile?`, `Edit the address on your existing profile rather than creating a new one, so your reviews stay. Expect Google to ask you to verify again, and have proof of the new location ready.`],
      [`Will I lose my Google reviews if I move?`, `Not if you update the existing profile. Reviews stay with the profile. Creating a new profile at the new address means starting with none.`],
      [`Can two businesses have a Google Business Profile at the same address?`, `Yes, if they're genuinely separate businesses with their own names, phone numbers and work. One company with two trades should have one profile with secondary categories.`],
      [`Do I need to re-verify after moving?`, `Often, yes. The address is one of the core details Google verifies. Make all your changes at once and use the method Google shows you.`],
      [`I moved to another city. What about my service areas?`, `Update them. Google's guidelines say service areas shouldn't reach beyond about 2 hours of driving from your base, so a long move usually means new areas.`],
    ],
  },

  // ------------------------------------------------------------------ NEW BUSINESS, NO WEBSITE
  {
    slug: "verify-new-business-google-business-profile",
    path: "/guides/verify-new-business-google-business-profile",
    title: "Verify a New Business on Google: No Website Needed (2026)",
    description: "How to verify a brand-new business on Google Business Profile with no website or reviews: the methods Google assigns, a video shot list and rejection fixes.",
    h1: "How to verify a brand-new business on Google, with no website or reviews yet",
    lede: "You can verify a brand-new business on Google Business Profile with no website and no reviews: create the profile under your final business name, then complete whichever method Google assigns you (video, live video call, phone or text, email or postcard). You can't pick the method. A new business has little public information behind it, so your own proof, like a license, a lettered truck or a first invoice, matters more. Here's what to set up first, a video shot list and what to do if Google says no.",
    eyebrow: "Google Business Profile", readMinutes: 10, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Just starting out? Get your profile verified with us, free.",
    content: `
<div class="callout"><p><strong>Short version:</strong> you can verify a brand-new business with no website and no reviews. Google needs a real business name, a real place you work from and proof that you serve customers in person. Pick your final name before you start, use a phone number and Google Account the business will keep, and have a license, permit or invoice in the business name ready. Then verify with the method Google offers you.</p></div>
<h2>Do you need a website or reviews to verify?</h2>
<p>No. The website field on a Google Business Profile is optional, and reviews come after you're verified, not before. Plenty of new plumbers, painters and pressure washing companies get verified on day one with nothing more than a name, a truck and a phone.</p>
<p>What a new business lacks is history. ${G_VERIFY("Google's verification page")} says the methods it offers depend partly on public information about your business. A company that started last month has very little of that, so it helps to make the information you do have consistent and to have your own proof ready.</p>
<h2>What to gather before you verify</h2>
<table>
<thead><tr><th>Item</th><th>Why it helps</th><th>New contractor example</th></tr></thead>
<tbody>
<tr><td>Final business name</td><td>Changing the name later can trigger re-verification</td><td>The name on your license or DBA, with nothing added</td></tr>
<tr><td>License, permit or registration</td><td>Proof you run the business, useful in a video</td><td>State contractor license, city business license or LLC paperwork</td></tr>
<tr><td>Something with the name on it</td><td>Shows the business is real on camera</td><td>Truck lettering, a door magnet, business cards or a logo shirt</td></tr>
<tr><td>A first invoice or estimate</td><td>Shows you serve customers in person</td><td>An invoice in the business name, with the customer's details covered</td></tr>
<tr><td>A business phone number</td><td>Needed for phone or text codes and for customers</td><td>A number that rings you directly, with no phone menu</td></tr>
<tr><td>A Google Account the business owns</td><td>Keeps control of the profile with you</td><td>An email you'll keep, not a former employer's or a helper's</td></tr>
</tbody>
</table>
<h2>Step by step for a new business</h2>
<ol>
<li><strong>Lock in your name.</strong> Use the name on your license or DBA. Don't add your town or trade to it on Google. ${G_GUIDELINES()} don't allow extra information in the name.</li>
<li><strong>Search Google Maps for your name and phone number.</strong> A listing may already exist, especially if you bought the business or reused an old number. If one does, claim it. See <a href="/guides/how-to-claim-google-business-profile">how to claim a Google Business Profile</a>.</li>
<li><strong>Create the profile at business.google.com</strong> with the account the business will keep.</li>
<li><strong>Choose your primary category,</strong> such as "Painter," "House cleaning service" or "Pressure washing service." If you're unsure, see our <a href="/guides/google-business-profile-categories">category guide</a>.</li>
<li><strong>Enter the address you work from.</strong> If that's home and customers don't visit, hide it and add your service areas. Our <a href="/guides/google-business-profile-service-area">service-area guide</a> explains how to set that up.</li>
<li><strong>Add your phone.</strong> Skip the website if you don't have one yet. You can add it later.</li>
<li><strong>Select Get verified</strong> and use one of the methods Google shows: video recording, live video call, phone or text, email or postcard.</li>
<li><strong>Leave the name, address and category alone</strong> until Google confirms. It says reviews take up to 5 business days.</li>
</ol>
<h2>The verification methods Google may give you</h2>
<p>${G_VERIFY()} says you can't choose your method. Google assigns it based on things like your business type, public information, region and business hours, and it recommends video recording when you're eligible. Here's what each one means for a new business (as listed on Google's help pages, read December 5, 2026):</p>
<table>
<thead><tr><th>Method</th><th>What happens</th><th>Tip for a new business</th></tr></thead>
<tbody>
<tr><td>Video recording</td><td>You record a short video in the Business Profile app and upload it. Google reviews it.</td><td>Use the shot list below. It's often the best way to prove a business with no history.</td></tr>
<tr><td>Live video call</td><td>You show the same things to a Google support agent on a call.</td><td>Only offered during your business hours, so set hours you can actually be on the call.</td></tr>
<tr><td>Phone or text</td><td>Google sends a code to your business number.</td><td>Answer it yourself. A code that goes to voicemail is wasted.</td></tr>
<tr><td>Email</td><td>Google sends a code to an email address.</td><td>Use an inbox the business keeps.</td></tr>
<tr><td>Postcard</td><td>A 5-digit code mailed to your address.</td><td>Google says most arrive within 14 days and codes expire after 30 days. Don't request a new one while you wait.</td></tr>
<tr><td>Instant</td><td>Already verified through Google Search Console, or bulk verification.</td><td>Rare for a brand-new business with no website.</td></tr>
</tbody>
</table>
<p>Postcard verification isn't offered to every business, so don't count on it. While Google reviews your verification, which it says can take up to 5 business days, don't change the business name, address or category.</p>

<h2>Video shot list for a new service-area business</h2>
<p>${G_VIDEO()} says the video must be at least 30 seconds long, one continuous take with no editing, recorded live and uploaded from a mobile device. For a business that goes to customers (no storefront), Google wants to see three things: where you are, what you do and that you run it.</p>
<ol>
<li><strong>Where you are:</strong> start at a street sign or a local landmark near the address you entered, then walk to your base without cutting.</li>
<li><strong>What you do:</strong> show your tools and equipment. Branded equipment is best: a lettered truck, a trailer, logo shirts or business cards in the name on your profile.</li>
<li><strong>That you run it:</strong> show proof of management, such as unlocking your branded vehicle, a permit or license, an invoice in the business name or a utility bill for the address.</li>
</ol>
<p>Never show bank account numbers, tax ID numbers, ID card numbers or other people's faces. Cover them with your thumb or keep them out of the frame. Practice the route once with the camera off, then record in one go.</p>

<h2>Google said no? Common fixes</h2>
<p>Since March 2025, ${G_VIDEO_TIPS()} says Google emails personalized insights when a video submission needs adjustments. Read that email first. These are the fixes that usually apply to a new business:</p>
<table>
<thead><tr><th>What went wrong</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>The video didn't show where you are</td><td>Start at a readable street sign or landmark near your address and walk there in one take.</td></tr>
<tr><td>Nothing tied the business name to you</td><td>Show the name on your truck, card, shirt or paperwork, matching the profile name exactly.</td></tr>
<tr><td>No proof of management</td><td>Unlock your vehicle or work area on camera, or show a license, permit, invoice or utility bill.</td></tr>
<tr><td>The video was cut or edited</td><td>Record again in one continuous take, live in the app, at least 30 seconds.</td></tr>
<tr><td>The name has extra words in it</td><td>Use the name on your license or DBA only. Remove the town or trade you added.</td></tr>
<tr><td>You changed details while waiting</td><td>Change nothing until Google answers, then fix one thing at a time.</td></tr>
</tbody>
</table>
<p>If the same problem repeats, our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> goes deeper, and you can contact ${G_HELP()} with your proof.</p>

<h2>Left a company, or bought one?</h2>
<p>Two common starts for a new contractor need extra care:</p>
<ul>
<li><strong>You left the company you worked for.</strong> Its profile, reviews and phone number belong to that company. Start your own profile under your own name and number. Don't list your old employer's reviews or photos as yours, and don't reuse a phone number that's still on their listing.</li>
<li><strong>You bought an existing business.</strong> Don't start a new profile. Claim the existing one so the reviews come with it. If the seller still controls it, ask them to add you as an owner, or use the steps in <a href="/guides/request-ownership-google-business-profile">how to request ownership of a Google Business Profile</a>. If you rename the business after buying it, expect Google to ask you to verify again.</li>
</ul>
<h2>If Google offers a video</h2>
<p>For a new business, the video is often the easiest way to show you're real, because you're proving it with what you already have: the street, your tools, a lettered truck or business cards, and paperwork such as a first invoice with any account or ID numbers covered. Use the shot list above, record it in one live, unbroken take, and never show bank, tax or ID numbers. Our <a href="/guides/google-business-profile-video-verification">video verification guide</a> goes deeper.</p>
<h2>Mistakes new owners make</h2>
<ul>
<li><strong>Creating the profile before the name is final,</strong> then renaming it a month later and landing back in review.</li>
<li><strong>Using a personal phone with voicemail on.</strong> If Google sends a code by call and it goes to voicemail, it's wasted. Answer it yourself.</li>
<li><strong>Using an address you don't work from,</strong> like a mailbox store, to look established. Google doesn't accept remote mailboxes.</li>
<li><strong>Letting a nephew or a freelancer set it up in their account.</strong> Use the business's own Google Account and add helpers as managers later.</li>
<li><strong>Making a second profile when the first one stalls.</strong> Fix the first one instead. Our <a href="/guides/google-business-profile-verification-problems">verification problems guide</a> shows how.</li>
</ul>
<h2>After you're verified: first reviews, photos and a website</h2>
<p>A verified profile with zero reviews is a start, not a finish. Homeowners compare stars before they call. Ask your first customers for a Google review right after each job. Our guide on <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a> covers the timing and the wording, and the <a href="/tools/google-review-link-generator">review link generator</a> gives you a direct link to send. Add real photos of your truck, your crew and finished jobs. A website can come later, when you're ready: see <a href="/guides/contractor-website-cost">what a contractor website costs</a>.</p>
<h2>Want to get it right the first time?</h2>
${OFFER}
<p>The method-by-method walkthrough is in <a href="/guides/how-to-verify-google-business-profile">how to verify your Google Business Profile</a>. If you'd like us to set up and look after the profile from day one, see our <a href="/services/google-business-profile">Google Business Profile management</a>. It costs {{PRICE:gbp}}, and you own the profile.</p>`,
    faq: [
      [`Can I verify my business on Google without a website?`, `Yes. The website field is optional. Google needs a real business name, a real place you work from and proof you serve customers in person. You can add a website later.`],
      [`Do I need reviews before I can verify?`, `No. Reviews come after you're verified. Ask your first customers for a Google review right after each job once the profile is live.`],
      [`How do I verify a brand-new business with no history?`, `Use your final business name, a phone that rings you directly and an account the business will keep. Have a license, permit or first invoice in the business name ready, then use the method Google offers you.`],
      [`Can I verify before I have a lettered truck?`, `Yes. If Google offers a video, show business cards, a logo shirt and paperwork in the business name instead. Phone, text, email and postcard methods don't need lettering at all.`],
      [`Should I wait to set up the profile until my name is final?`, `Yes. Changing the business name after you verify can send the profile back through verification. Decide the name first.`],
      [`Can I choose how Google verifies my business?`, `No. Google assigns the method based on your business type, public information, region and business hours. It may offer video recording, a live video call, phone or text, email, a postcard or instant verification.`],
      [`How long does it take to verify a new Google Business Profile?`, `Google says it can take up to 5 business days to review your verification. A postcard code usually arrives within 14 days and expires after 30 days. Don't edit your name, address or category while you wait.`],
      [`Can I verify a home-based business on Google?`, `Yes. Enter the address you work from, hide it if customers don't visit, and add your service areas. In a video, show a nearby street sign, your tools or branded vehicle, and proof you run the business.`],
    ],
  },
];

export const meta = {
  "google-business-profile-home-based-business": { topics: ["maps"] },
  "google-business-profile-verification-without-postcard": { topics: ["maps"] },
  "google-business-profile-reverification": { topics: ["maps"] },
  "google-business-profile-change-address": { topics: ["maps"] },
  "verify-new-business-google-business-profile": { topics: ["maps"] },
};
