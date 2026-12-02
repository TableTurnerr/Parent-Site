// Roofing niche, cluster "trust" (writer B, added 2026-12-01).
// Get chosen: Google reviews, reputation, referrals and beating storm chasers.
// Rules for every niche file: app/lib/growth/niches/PLAYBOOK.md. Check with: node scripts/check-niche.mjs roofing
//
// These pages add roofing-specific depth to the general review guides (/guides/how-to-get-more-google-reviews,
// /guides/how-to-respond-to-negative-google-reviews, /guides/best-review-management-software-for-contractors,
// /guides/contractor-referral-program) and to /guides/roofing-review-management, which covers the overall system.
// Each page here owns one narrower search: the ask itself, templates, negative replies, software, storm chasers,
// photos and referrals.
//
// Sources read 2026-12-01: Google's Maps user-content policy (contributionpolicy/answer/7400114), "Tips to get more
// reviews" (business/answer/3474122), reporting reviews (business/answer/4596773), Business Profile photo specs
// (business/answer/6103862), local ranking (business/answer/7091), Google image SEO docs, the FTC's August 2024 final
// rule on fake reviews, the FTC Cooling-Off Rule consumer page, Tex. Bus. & Com. Code 27.02 (deductible rebates).
// Vendor facts read on vendor sites 2026-12-01: NiceJob pricing ($95 Starter, $135 Pro), NiceJob integrations list
// (CompanyCam and Zapier listed, AccuLynx/JobNimbus not), GatherUp pricing ($99/mo billed annually, 1 location),
// Birdeye pricing (quote-based, per location) and its AccuLynx and JobNimbus integration pages, Podium pricing (talk to
// sales) and Reviews page, Broadly pricing (AI Front Desk $299/mo, 12-month agreement on paid packages), Zapier's
// AccuLynx app (Job Milestone Current Changed trigger), CompanyCam home and photo-capture pages (automatic time and
// location stamps, Before & After Camera). JobNimbus's own site blocked automated reads; its review-request automation
// is described from its how-to article as indexed by search. No AccuLynx-native review feature could be confirmed.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}">${text}</a>`;
const X = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google and government sources
const POLICY = (t = "Google's review policy") => X("https://support.google.com/contributionpolicy/answer/7400114", t);
const TIPS = (t = "Google's own tips on getting reviews") => X("https://support.google.com/business/answer/3474122", t);
const REPLY = (t = "Google's help page on replying to reviews") => X("https://support.google.com/business/answer/3474050", t);
const REPORT = (t = "Google's help page on reporting reviews") => X("https://support.google.com/business/answer/4596773", t);
const RANK = (t = "Google's help page on local ranking") => X("https://support.google.com/business/answer/7091", t);
const GBP_RULES = (t = "Google's guidelines for Business Profiles") => X("https://support.google.com/business/answer/3038177", t);
const PHOTO_SPECS = (t = "Google's photo requirements") => X("https://support.google.com/business/answer/6103862", t);
const IMG_SEO = (t = "Google's image SEO guidance") => X("https://developers.google.com/search/docs/appearance/google-images", t);
const FTC = (t = "the FTC's rule on fake reviews") => X("https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials", t);
const COOLING = (t = "the FTC Cooling-Off Rule") => X("https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help", t);
const TX = (t = "Texas Business and Commerce Code Section 27.02") => X("https://texas.public.law/statutes/tex._bus._&amp;_com._code_section_27.02", t);
const FAA = (t = "the FAA's rules for commercial drone pilots") => X("https://www.faa.gov/uas/commercial_operators", t);

// Vendor pages (read 2026-12-01)
const NICEJOB = (t = "NiceJob's pricing page") => X("https://get.nicejob.com/pricing", t);
const NICEJOB_APPS = (t = "NiceJob's integrations list") => X("https://partners.nicejob.com/integrations", t);
const GATHERUP = (t = "GatherUp's pricing page") => X("https://gatherup.com/pricing/", t);
const BIRDEYE = (t = "Birdeye's pricing page") => X("https://www.birdeye.com/pricing/", t);
const BIRDEYE_ACCULYNX = (t = "AccuLynx integration") => X("https://birdeye.com/integration/acculynx/", t);
const BIRDEYE_JN = (t = "JobNimbus integration") => X("https://birdeye.com/integration/jobnimbus", t);
const PODIUM = (t = "Podium's pricing page") => X("https://www.podium.com/pricing", t);
const PODIUM_REVIEWS = (t = "Podium Reviews") => X("https://www.podium.com/product/reviews", t);
const BROADLY = (t = "Broadly's pricing page") => X("https://broadly.com/pricing", t);
const ZAP_ACCULYNX = (t = "Zapier's AccuLynx connection") => X("https://zapier.com/apps/acculynx/integrations", t);
const COMPANYCAM = (t = "CompanyCam") => X("https://companycam.com/features/photo-and-video-capture", t);

// Shared lines about us (facts from capabilities.ts and pricing.ts only)
const RULES_LINE = "Every request goes to your Google review page only, every customer is asked the same way, and nobody is offered anything for a review.";
const CONNECT = "It connects to roofing software through Zapier or Make, or we work from your customer list, and we handle the texting registration (A2P 10DLC).";
const PROOF = `${A("/results/presidential-roofing", "Presidential Roofing")} in Syracuse, Utah went from 27 to 43 Google reviews in 20 days`;

/** Guides served at /guides/<slug>. Same shape as every other guide (see app/lib/growth/index.ts, interface Guide). */
export const guides = [
  // ------------------------------------------------------------------ 1. More Google reviews for roofers
  {
    slug: "how-to-get-more-google-reviews-for-roofers",
    path: "/guides/how-to-get-more-google-reviews-for-roofers",
    title: "How to Get More Google Reviews for Roofers (2026 Guide)",
    description: "When roofers should ask for a Google review, what to text after a new roof, repair or insurance job, how to ask past customers, and the rules to follow.",
    h1: "How to get more Google reviews for your roofing company",
    lede: "A homeowner buys a roof maybe twice in their life, so they read your Google reviews closely, and they compare them with the two roofers down the road. The problem is that roofers do fewer, bigger jobs than almost any trade, and the customer won't need you again for twenty years. Here's when to ask, exactly what to say, and how to turn years of past roofs into reviews.",
    eyebrow: "Roofing reviews",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want a Google review request after every roof?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask every homeowner in person at the final walkthrough, then text them your direct Google review link the same day with their before-and-after photos. Ask repair and inspection customers the same day too. Don't wait for the last insurance check. Then text every past customer from the last few years once, with one reminder. Never offer anything for a review and never pick who gets asked.</p></div>

<h2>Why roofers end up with fewer reviews than they deserve</h2>
<p>Most roofing companies with thin Google profiles aren't doing bad work. They just never built the habit of asking, and the trade makes that easy to skip:</p>
<ul>
<li><strong>Few jobs, big tickets.</strong> A plumber might finish twenty jobs a week. A roofing crew might finish three or four. Every roof you don't ask about is a review you won't get another shot at.</li>
<li><strong>No repeat customers.</strong> A new roof lasts decades. There's no annual tune-up visit where you can ask again. If you miss the moment, it's gone.</li>
<li><strong>Insurance jobs drag on.</strong> The roof goes on in two days, but the paperwork can run for weeks. If your habit is to ask when the file closes, the homeowner has stopped thinking about you.</li>
<li><strong>The owner and the crew aren't the same people.</strong> The salesperson who built the relationship is on the next estimate. The crew who did the work doesn't speak to the homeowner much. Nobody thinks asking is their job.</li>
<li><strong>The homeowner can't see the result.</strong> Most people never get on their roof. Unless you show them photos, all they know is that a crew was loud for two days.</li>
</ul>
<p>Meanwhile the homeowner shopping for a roof is doing exactly what you'd do: comparing review counts, how recent the reviews are, and whether anyone from their town mentions you. Google also lists review count and score as part of local ranking (see ${RANK()}), so the roofer with steady, recent reviews tends to win twice. The ranking side is covered in ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps for roofers")}.</p>

<h2>The best moments to ask on a roofing job</h2>
<p>Ask when the homeowner feels the most relief, not when your accounting says the job is closed.</p>
<table>
<thead><tr><th>Job</th><th>When to ask</th><th>Why it works</th></tr></thead>
<tbody>
<tr><td>Full replacement</td><td>At the final walkthrough, once the yard is clean, then a text that evening</td><td>The crew is gone, the magnet sweep is done and the roof looks new. Relief peaks here.</td></tr>
<tr><td>Insurance or storm job</td><td>At the walkthrough, not when the last insurance payment clears</td><td>Payment can come weeks later. Use the final payment as a reminder moment only if they haven't reviewed yet.</td></tr>
<tr><td>Leak repair</td><td>Same day, or after the first real rain with no drip</td><td>"It rained all night and the ceiling stayed dry" is the review you want.</td></tr>
<tr><td>Inspection with no work needed</td><td>Same day, by text</td><td>Telling someone their roof has years left earns trust. Many will say so if you ask.</td></tr>
<tr><td>Gutters, skylights, small add-ons</td><td>Same day</td><td>Small jobs are easy to forget, for you and for them.</td></tr>
<tr><td>Commercial roof</td><td>After sign-off, to the property or facility manager</td><td>One review from a manager carries weight with other managers.</td></tr>
</tbody>
</table>
<p>The broader timing logic is in ${A("/guides/when-to-send-a-review-request", "when to send a review request")}. For roofers the rule is simple: the walkthrough is the moment, the text is the follow-through.</p>

<h2>How to ask so people actually do it</h2>
<ol>
<li><strong>Ask in person first.</strong> At the walkthrough, after you've shown the homeowner the photos and they've said it looks great, say you'd appreciate a Google review and that you'll text them the link. A face-to-face ask makes the text feel expected, not spammy.</li>
<li><strong>Text the direct link the same day.</strong> A link that opens straight to your review box removes every step between "sure" and posting. Get it from your Google Business Profile (choose <em>Ask for reviews</em>) or with our ${A("/tools/google-review-link-generator", "Google review link generator")}. ${TIPS()} confirm you can share a link or QR code.</li>
<li><strong>Attach the before-and-after photos.</strong> This is the single best thing a roofer can add to a review request. It reminds the homeowner what they paid for and gives them something specific to write about. Our guide to ${A("/guides/roofing-before-and-after-photos", "roofing before and after photos")} covers what to shoot.</li>
<li><strong>Send it from a person they know.</strong> "It's Mike from Summit Roofing, I was at your house today" beats a no-reply message from a system.</li>
<li><strong>Send one reminder after three or four days.</strong> Then stop. More than one reminder starts to annoy people. See ${A("/guides/review-request-reminders", "review request reminders")}.</li>
<li><strong>Hand over a review card.</strong> A card with a QR code or NFC chip on the walkthrough sheet works for homeowners who'd rather do it later from the couch. See ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</li>
</ol>

<h2>Three scripts you can use this week</h2>
<h3>At the walkthrough</h3>
<div class="callout"><p>"That's everything: the old roof's off, new underlayment and flashing are in, and we've run the magnet over the yard twice. Here are the photos from up top. If you're happy with how it went, a Google review would really help us. I'll text you the link tonight so it's one tap."</p></div>
<h3>The same-day text</h3>
<div class="callout"><p>"Hi Linda, it's Mike from Summit Roofing. Thanks for trusting us with your new roof on Maple Street. Here are your before-and-after photos. If you have a minute, an honest Google review helps your neighbors find a local roofer: [link]. Thanks!"</p></div>
<h3>An insurance job, at the walkthrough</h3>
<div class="callout"><p>"Hi Tom, it's Mike from Summit Roofing. The new roof is done and the yard is clear. I know the insurance side still has a few steps, and we'll keep helping with that. If you'd like to share how the roof itself went, here's our Google review link: [link]. Thanks for choosing a local crew."</p></div>
<p>More wording, including emails and reminders, is in our ${A("/guides/roofing-review-request-templates", "roofing review request templates")}.</p>

<h3>What homeowners say, and what to say back</h3>
<table>
<thead><tr><th>They say</th><th>You say</th></tr></thead>
<tbody>
<tr><td>"I'll wait until the insurance is done."</td><td>"Totally fair. The review can just be about the roof and the crew. I'll check back once the paperwork's wrapped up." Then send one reminder later.</td></tr>
<tr><td>"I don't really know what you did up there."</td><td>Show the photos. Point out the decking you replaced or the flashing you redid.</td></tr>
<tr><td>"I don't have a Google account."</td><td>Thank them and move on. Never offer to post it for them from your phone.</td></tr>
<tr><td>"Can I just write it on Facebook?"</td><td>"Sure, thank you." You still asked; Google is where most homeowners compare roofers, so lead with Google next time.</td></tr>
</tbody>
</table>

<h2>Turn years of past roofs into reviews</h2>
<p>Because roofs last decades, your past customers are the biggest review source you have, and almost none of them were ever asked. A homeowner whose roof you did three years ago has now been through a few storms with no leaks. That's a better review than one written the day after install.</p>
<ol>
<li>Pull every residential customer from the last three to five years out of your roofing software, invoices or QuickBooks: name, mobile number, street, and the work you did.</li>
<li>Remove anyone who asked not to be contacted. Keep everyone else, including jobs that had a problem you later fixed. Skipping them would be selective asking, which ${POLICY()} doesn't allow.</li>
<li>Text about fifteen a day, newest first, with their name, the job and the year, and your link. "Hi Carol, Mike from Summit Roofing here. We put your roof on back in 2023. Hope it's treated you well through the storms. If you have a minute, an honest Google review would mean a lot: [link]."</li>
<li>Answer every reply yourself. Some will mention a small issue. Fix it, then they often review on their own.</li>
<li>Send one reminder after a few days to people who didn't respond, then close the list.</li>
</ol>
<p>Texting a list from software needs a registered business number (A2P 10DLC), so set that up before you start. The full method is in ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}. This is what moved ${PROOF}: a past-customer campaign with one reminder, plus automatic requests after every new job.</p>

<h2>Make it automatic so storm season doesn't kill it</h2>
<p>The ask always slips when you're busiest, which for roofers is right after a storm, when you could sign a month's worth of roofs in a week. Build it into your process instead of your memory:</p>
<ul>
<li><strong>Put it on the walkthrough checklist,</strong> next to the photos and the nail sweep. Whoever runs the walkthrough owns the ask.</li>
<li><strong>Trigger the text from a job stage you control,</strong> such as "complete" or "walkthrough done" in your roofing software. Avoid "paid in full" as the trigger on insurance work.</li>
<li><strong>Check weekly.</strong> List every roof finished this week and confirm each homeowner was asked. Fifteen minutes on Friday is enough.</li>
<li><strong>Read new reviews to the crew.</strong> Crews that hear their names in reviews clean up better.</li>
</ul>
<p>If your software can't send review texts the way you want, see ${A("/guides/best-review-software-for-roofers", "the best review software for roofers")}.</p>

<h2>Mistakes that cost roofers reviews, or get them removed</h2>
<ul>
<li><strong>Waiting for the final insurance payment.</strong> By then the excitement is gone. Ask at the walkthrough.</li>
<li><strong>Only asking the happy ones.</strong> That's review gating, and Google bans it. See ${A("/guides/is-review-gating-allowed", "is review gating allowed")}.</li>
<li><strong>Offering anything for a review.</strong> No discount, gift card, gutter cleaning or knocked-off deductible. ${POLICY()} bans incentives, and ${FTC()} bans rewards tied to positive reviews. Discounts tied to the deductible can also break state insurance laws. Details in ${A("/guides/ftc-fake-review-rule-contractors", "the FTC fake review rule for contractors")}.</li>
<li><strong>Reviews from your crew, family or sales reps.</strong> Google treats these as conflicts of interest and removes them.</li>
<li><strong>Writing the review for the homeowner.</strong> You can remind them what you did. The words and stars have to be theirs.</li>
<li><strong>Sending a review-site menu.</strong> One Google link. Five choices means no choice.</li>
<li><strong>Never replying.</strong> Reply to every review within a few days, good and bad. See ${A("/guides/roofing-negative-reviews", "how to respond to negative roofing reviews")}.</li>
</ul>

<h2>How we can do it for you</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For roofers, our ${A("/services/review-generation", "review generation service")} sends a Google review request by text and email after every finished job, runs a one-time past-customer campaign with one reminder, and writes replies to your new Google reviews that you can approve first. ${RULES_LINE} ${CONNECT} New clients get free custom NFC review cards for the walkthrough.</p>
<p>${PROOF}. It costs {{PRICE:reviews}}, month to month. For a limited time your first 10 Google reviews are free. See ${A("/marketing/roofing/review-generation", "review generation for roofers")} or the full ${A("/guides/roofing-review-management", "roofing review management system")}.</p>
`,
    faq: [
      ["When should a roofer ask for a Google review?", "At the final walkthrough, in person, once the crew is gone and the yard is clean, then by text the same day with the before-and-after photos and a direct review link. For repairs and inspections, ask the same day."],
      ["Should I wait until the insurance claim is paid to ask?", "No. Insurance paperwork can run for weeks after the roof is on, and by then the homeowner has moved on. Ask at the walkthrough. If they haven't reviewed by the time the file closes, that's a good moment for your one reminder."],
      ["How do I get reviews when roofing customers never come back?", "Ask your past customers. Roofs last decades, so you likely have years of homeowners who were never asked. Text each one once with their name, the year of the job and your link, and send one reminder."],
      ["How many Google reviews does a roofing company need?", "Enough to match or pass the top three roofers in your area, with new ones every month. Homeowners look at how recent reviews are, not just the total. Our free Google review calculator works out a target from your numbers."],
      ["Can I give a discount or gift card for a Google review?", "No. Google's policy bans incentives for reviews, and the FTC's 2024 rule bans rewards tied to positive reviews. On insurance jobs, a discount can also look like rebating the deductible, which some states make illegal."],
      ["Is it okay to text customers asking for a review?", "Yes, if they're your customers and haven't opted out. Texting from business software in the US needs A2P 10DLC registration, so register your number before you send a past-customer campaign."],
      ["Can my crew leave reviews for the company?", "No. Reviews from employees, family or anyone with a stake in the business are conflicts of interest under Google's policy and get removed."],
    ],
  },

  // ------------------------------------------------------------------ 2. Review request templates
  {
    slug: "roofing-review-request-templates",
    path: "/guides/roofing-review-request-templates",
    title: "Roofing Review Request Templates: Texts and Emails",
    description: "Copy-ready review request texts and emails for roofers: after a replacement, repair, inspection or insurance job, plus reminders and past customers.",
    h1: "Roofing review request templates (text and email)",
    lede: "You know you should ask every homeowner for a Google review. What stops most roofers is the blank screen: what do you say after a two-day tear-off, a leak repair, or an insurance job that isn't finished on paper yet? Here are ready-to-send texts and emails for each, written to stay inside Google's rules.",
    eyebrow: "Roofing reviews",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want these sent automatically after every roof?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a good roofing review request names the homeowner, the job and the street, comes from a person they met, includes one direct Google review link, and offers nothing in return. Send the text the same day as the walkthrough, an email the next morning if you have the address, and one reminder three or four days later. Use the same template for every customer.</p></div>

<h2>What every roofing review request needs</h2>
<p>Before the templates, the five things that make a request work, and the two things that make it break the rules.</p>
<table>
<thead><tr><th>Include</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Their first name and your first name</td><td>It reads like a message from a person, not a system.</td></tr>
<tr><td>The job and the street</td><td>"Your new roof on Maple Street" jogs memory and gives them something to write about.</td></tr>
<tr><td>Before-and-after photos (in the text or linked)</td><td>Most homeowners never see their roof. Photos show what they paid for.</td></tr>
<tr><td>One direct Google review link</td><td>Opens straight to the review box. Get yours with our ${A("/tools/google-review-link-generator", "review link generator")}.</td></tr>
<tr><td>The word "honest"</td><td>It tells them you want their real opinion, which is what Google requires anyway.</td></tr>
</tbody>
</table>
<p>Never include: an offer of anything (discount, gift card, raffle entry, free gutter cleaning) or a filter that asks "how did we do?" first and only sends happy customers to Google. ${POLICY()} bans both: no incentives, and no selectively asking for positive reviews. ${FTC()} also bans rewards tied to positive reviews.</p>

<h2>Which template to use when</h2>
<table>
<thead><tr><th>Situation</th><th>Send</th><th>When</th></tr></thead>
<tbody>
<tr><td>Full replacement, retail</td><td>Text 1, then Email 1</td><td>Walkthrough day, email next morning</td></tr>
<tr><td>Insurance or storm job</td><td>Text 2</td><td>Walkthrough day, not when the file closes</td></tr>
<tr><td>Leak or storm repair</td><td>Text 3</td><td>Same day, or after the first rain</td></tr>
<tr><td>Inspection, no work sold</td><td>Text 4</td><td>Same day</td></tr>
<tr><td>Commercial roof</td><td>Email 2</td><td>After sign-off</td></tr>
<tr><td>No review after a few days</td><td>Reminder text or email</td><td>Day 3 or 4, once</td></tr>
<tr><td>Roofs from past years</td><td>Past-customer text</td><td>Any quiet week</td></tr>
</tbody>
</table>

<h2>Text templates</h2>
<p>Keep texts under about 300 characters plus the link. Swap in your names, the street and your link.</p>
<h3>Text 1: after a roof replacement</h3>
<div class="callout"><p>"Hi Linda, it's Mike from Summit Roofing. Thanks for trusting us with your new roof on Maple Street. Your before-and-after photos are attached. If you have a minute, an honest Google review helps your neighbors find a local roofer: [link]. Thank you!"</p></div>
<h3>Text 2: after an insurance or storm replacement</h3>
<div class="callout"><p>"Hi Tom, Mike from Summit Roofing. Your new roof is done and the yard's clear. We'll keep helping with any paperwork left on the claim. If you'd like to share how the roof and the crew did, here's our Google review link: [link]. Thanks for going with a local company."</p></div>
<p>Notice what's missing: no claim amounts, no insurer name, no promise about what insurance will pay. Keep claim details out of review requests and out of public replies.</p>
<h3>Text 3: after a leak repair</h3>
<div class="callout"><p>"Hi Sandra, it's Jake from Summit Roofing. We found the leak at the chimney flashing and sealed it today. Photos of the before and after are attached. Let us know if you see anything after the next rain. If you have a minute, an honest Google review would help us a lot: [link]."</p></div>
<h3>Text 4: after an inspection with no work needed</h3>
<div class="callout"><p>"Hi Dave, Mike from Summit Roofing. Good news from today's inspection: your roof has a few good years left and there's nothing we'd fix right now. Photos are attached for your records. If an honest answer was helpful, a Google review helps other homeowners find us: [link]."</p></div>
<p>Inspection reviews are underrated. A homeowner who was told "you don't need us yet" often writes the most convincing review you'll get.</p>
<h3>Reminder text (day 3 or 4, once)</h3>
<div class="callout"><p>"Hi Linda, Mike from Summit Roofing again. Just a quick nudge in case the link got buried: [link]. No worries if you're busy, and thanks again for choosing us."</p></div>
<h3>Past-customer text</h3>
<div class="callout"><p>"Hi Carol, it's Mike from Summit Roofing. We put your roof on back in 2022, and I hope it's held up well through the storms. We never asked at the time: would you leave an honest Google review? [link]. Thanks either way."</p></div>
<p>For a whole past-customer campaign, see ${A("/guides/ask-past-customers-for-google-reviews", "how to ask past customers for Google reviews")}. Texting a list from software needs a registered number (A2P 10DLC). For other roofing texts (appointment reminders, estimate follow-ups, storm check-ins), see our ${A("/guides/roofing-text-message-templates", "roofing text message templates")}.</p>

<h2>Email templates</h2>
<p>Email works as a second touch the morning after the text, and as the main ask for commercial clients and older homeowners who prefer it.</p>
<h3>Email 1: after a residential roof</h3>
<div class="callout"><p><strong>Subject:</strong> Your new roof on Maple Street (photos inside)<br><br>Hi Linda,<br><br>Thanks again for choosing Summit Roofing. I've attached the before-and-after photos from your roof, along with your warranty details for your records.<br><br>If you have two minutes, we'd be grateful for an honest Google review. It helps other homeowners in town find a local roofer they can trust:<br><br>[Leave a Google review]<br><br>If anything comes up with the roof, call or text me directly at [number].<br><br>Mike Reyes<br>Summit Roofing</p></div>
<h3>Email 2: after a commercial roof</h3>
<div class="callout"><p><strong>Subject:</strong> Roof project at 400 Industrial Way: complete<br><br>Hi Janet,<br><br>The roof at 400 Industrial Way is complete and signed off. Thank you for working with us and for keeping the tenants informed during the install. Closeout documents and photos are attached.<br><br>If you're open to it, an honest Google review from a property manager's point of view would help us a lot: [link].<br><br>Thanks,<br>Mike Reyes, Summit Roofing</p></div>
<h3>Reminder email (once)</h3>
<div class="callout"><p><strong>Subject:</strong> Quick favor?<br><br>Hi Linda, just following up in case my last email got buried. If you have a moment, here's the link to leave an honest Google review: [link]. Either way, thanks for choosing us, and call me if the roof ever needs anything.<br><br>Mike</p></div>

<h2>In-person script and review card wording</h2>
<p>The text works better when it follows an ask in person. At the walkthrough, after you've shown the photos:</p>
<div class="callout"><p>"If you're happy with how it went, a Google review would really help us. I'll text you the link tonight, or you can tap this card with your phone whenever you have a minute."</p></div>
<p>For the card itself, keep it short: "Thanks for choosing Summit Roofing. Tap or scan to leave an honest Google review." No offer, no star graphic that suggests what rating to give. See ${A("/guides/google-review-qr-code-and-nfc-cards", "Google review QR codes and NFC cards")}.</p>

<h2>Rewrite these: non-compliant requests we still see</h2>
<table>
<thead><tr><th>Don't send</th><th>Problem</th><th>Send instead</th></tr></thead>
<tbody>
<tr><td>"Leave us a 5-star review and get $50 off your next gutter cleaning."</td><td>An incentive, and it asks for a rating</td><td>"An honest Google review would help us: [link]."</td></tr>
<tr><td>"Happy with your roof? Click here. Not happy? Click here to tell us first."</td><td>Gating: only happy customers reach Google</td><td>One link for everyone. Ask unhappy customers to call you as a separate, normal service step.</td></tr>
<tr><td>"Review us and we'll cover part of your deductible."</td><td>An incentive, and covering deductibles is illegal in some states</td><td>Never connect reviews to money or the claim.</td></tr>
<tr><td>"Enter our monthly drawing when you leave a review!"</td><td>A raffle entry is still an incentive</td><td>Drop the drawing from review requests entirely.</td></tr>
</tbody>
</table>
<p>The rules in plain English: ${A("/guides/is-review-gating-allowed", "is review gating allowed")} and ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</p>

<h2>Mistakes with roofing review requests</h2>
<ul>
<li><strong>Different templates for different customers.</strong> Sending a warmer request to people you think are happy, and nothing to the rest, drifts into selective asking. One process for everyone.</li>
<li><strong>Waiting weeks.</strong> A request sent three weeks after the roof goes on gets a fraction of the response of one sent the same day.</li>
<li><strong>Generic copy.</strong> "Please review our business" gets ignored. Name the job and the street.</li>
<li><strong>More than one reminder.</strong> One nudge is helpful. Three is pestering, and it gets you blocked.</li>
<li><strong>Insurance details in writing.</strong> Keep the request about the roof and the crew.</li>
<li><strong>Linking to a "review us" page on your website</strong> instead of directly to Google. Every extra click loses people.</li>
</ul>
<p>Need templates for other trades or general use? Our free ${A("/tools/review-request-templates", "review request templates")} tool has more.</p>

<h2>How we can do it for you</h2>
<p>Templates only work if someone sends them after every roof, in storm season too. Our ${A("/services/review-generation", "review generation service")} sends these requests by text and email when a job is marked done, sends one reminder, runs a past-customer campaign and drafts replies to your new Google reviews. ${RULES_LINE} ${CONNECT}</p>
<p>${PROOF}. It costs {{PRICE:reviews}}. See ${A("/marketing/roofing/review-generation", "review generation for roofers")} or our guide on ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</p>
`,
    faq: [
      ["What should a roofer text to ask for a review?", "Use the homeowner's name, your name, the job and street, an honest-review request and one direct Google link. For example: Hi Linda, it's Mike from Summit Roofing. Thanks for trusting us with your new roof on Maple Street. If you have a minute, an honest Google review helps your neighbors find a local roofer: [link]."],
      ["Should I send review requests by text or email?", "Text first, the same day as the walkthrough, because most homeowners read texts quickly. Follow with an email the next morning if you have the address. Commercial clients often prefer email."],
      ["How soon after the roof is finished should I send the request?", "The same day. Ask in person at the walkthrough, then text that evening. Send one reminder three or four days later if they haven't reviewed."],
      ["Can I mention insurance in a review request?", "Keep it general. It's fine to say you'll keep helping with any paperwork, but leave out claim amounts, the insurer's name and any promise about what insurance will pay."],
      ["Can I ask for a 5-star review?", "Don't ask for a specific rating. Ask for an honest review. Asking for five stars pushes the customer and, combined with any reward, breaks Google's policy."],
      ["Is it okay to ask unhappy customers to contact me first?", "You can always invite customers to call you with problems as part of normal service. What you can't do is use that step to decide who gets the Google link. Send the same review request to everyone."],
    ],
  },

  // ------------------------------------------------------------------ 3. Negative reviews
  {
    slug: "roofing-negative-reviews",
    path: "/guides/roofing-negative-reviews",
    title: "Roofing Negative Reviews: How to Respond (With Templates)",
    description: "How roofers should reply to bad Google reviews about leaks, nails in the yard, delays, insurance disputes and storm-chaser mix-ups, plus when to report one.",
    h1: "How to respond to negative reviews as a roofing company",
    lede: "A one-star review on a roofing profile hurts more than in most trades, because the next homeowner is about to spend five figures and is looking for a reason not to trust you. The review itself is only half of it. The other half is your reply, which every future customer reads. Here's how to answer the complaints roofers actually get, and when a review can be removed.",
    eyebrow: "Roofing reviews",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want every Google review answered for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't reply angry. Look up the job, call the homeowner if they're a real customer, and post a short public reply within a day or two: thank them, own what's true, say what you're doing about it, and invite them to call you directly. Never post claim amounts, policy details or private information. Report a review only if it breaks Google's policy (not your customer, off-topic, conflict of interest, harassment). Negative alone is not grounds for removal.</p></div>

<h2>Who your reply is really for</h2>
<p>The reviewer has already made up their mind. Your reply is for the homeowner who finds your profile next month after a hailstorm, sees a one-star review about a leak, and then reads how you handled it. A calm, specific reply that shows you came back and fixed it can do more for you than another five-star review. A defensive one confirms the worst.</p>
<p>Per ${REPLY()}, the reviewer is notified when you reply, and they can still edit their review afterwards. Plenty of roofing complaints turn into updated reviews once the problem is fixed.</p>

<h2>The first hour after a bad review</h2>
<ol>
<li><strong>Don't reply yet.</strong> Read it twice. Wait until you're calm.</li>
<li><strong>Find the job.</strong> Search your roofing software or invoices for the name and street. Check the photos, notes and texts. If you can't find them at all, see the storm-chaser section below.</li>
<li><strong>Call them.</strong> If they're your customer, a phone call from the owner fixes more than any public reply. Ask what happened and what would make it right.</li>
<li><strong>Then reply publicly,</strong> short and factual, within a day or two. If you've already called, say so.</li>
<li><strong>Fix it, then follow up.</strong> Once it's fixed, you may ask once whether they'd consider updating their review. Never make the fix, a refund or a discount depend on changing it. ${TIPS("Google's review tips page")} lists incentives to change or remove a review as prohibited.</li>
</ol>

<h2>The four-part reply</h2>
<table>
<thead><tr><th>Part</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Thank them, by first name</td><td>"Thanks for letting us know, Karen."</td></tr>
<tr><td>Own what's true, briefly</td><td>"You're right that the cleanup didn't meet our standard."</td></tr>
<tr><td>Say what you did or will do</td><td>"Our crew lead came back Tuesday and swept the yard again."</td></tr>
<tr><td>Move it offline</td><td>"If anything else comes up, call me directly at [number]. Mike, owner."</td></tr>
</tbody>
</table>
<p>Keep it under about 80 words. No arguing, no blaming the homeowner, no "per our contract", no names of crew members, and nothing about the claim, the price or the customer's personal details.</p>

<h2>Reply templates for common roofing complaints</h2>
<h3>Leak after a new roof</h3>
<div class="callout"><p>"Karen, I'm sorry to hear about the leak, that's the last thing anyone wants after a new roof. Our service manager has already been out to find the source, and the repair is scheduled for Thursday at no charge under our workmanship warranty. I'll call you after it's done. Mike, owner, Summit Roofing."</p></div>
<p>Only promise warranty coverage if it really applies. If the leak is from something you didn't touch (a skylight, an old chimney), say you're looking into it and explain once you know, ideally by phone.</p>
<h3>Nails in the yard, mess, or damaged landscaping</h3>
<div class="callout"><p>"Tom, thanks for telling us, and I'm sorry. Nails in a driveway is exactly what we work to avoid. We came back Saturday, ran the magnet over the yard and driveway again, and we're covering the tire repair. We've also added a second sweep to every job. Mike, owner."</p></div>
<h3>Delays: weather, materials, or the schedule</h3>
<div class="callout"><p>"Sandra, you're right that your start date moved twice, and we should have kept you better informed. Weather and a late shingle delivery pushed it back, but that's on us to communicate. Your roof is now finished, and we've changed how we update customers when a date moves. Please call me if there's anything else. Mike."</p></div>
<h3>Insurance disputes: denied claim, supplements, or payment delays</h3>
<div class="callout"><p>"Dave, I understand how frustrating the claim process has been. We can't discuss the details here, but we're still working on your file and I'd like to go over where it stands with you by phone. Please call me at [number]. Mike, owner."</p></div>
<p>Homeowners often blame the roofer for what the insurer decided. Don't argue the claim in public, don't criticize the insurer, and never post amounts, policy terms or adjuster names. Never imply you can guarantee what insurance will pay.</p>
<h3>Price, or "they tried to upsell me"</h3>
<div class="callout"><p>"Jim, thanks for the feedback. We recommend what we'd do on our own homes and put every option in writing so homeowners can choose. I'm sorry it felt like pressure. I'd be glad to walk through the estimate with you by phone if that would help. Mike."</p></div>
<h3>A pushy door-knocker or salesperson</h3>
<div class="callout"><p>"Lisa, thank you for telling us. That isn't how we want anyone treated at their door. I've spoken with our team about it. If you're comfortable sharing the date, please call me directly so I can follow up. Mike, owner."</p></div>
<h3>Storm-chaser confusion: the reviewer isn't your customer</h3>
<p>After a big storm, homeowners sometimes review the wrong roofer, especially when several companies with similar names worked the same streets. Check your records carefully first. Then reply politely and factually:</p>
<div class="callout"><p>"Hi Rachel, we're sorry to hear about this experience. We've checked our records and can't find a job or estimate at this address or under this name. It's possible this was a different company working in the area after the storm. If we did work for you, please call me at [number] so we can make it right. Mike, owner."</p></div>
<p>Then report it to Google as a review that isn't based on a real experience with your business. The reply protects you with readers whatever Google decides. Our guide on ${A("/guides/roofing-storm-chasers", "competing with storm chasers")} covers how to make it obvious which company is the local one.</p>

<h2>When to take it offline, and when not to reply at length</h2>
<ul>
<li><strong>Always offline:</strong> anything about money, the claim, the contract, a warranty decision or a safety issue.</li>
<li><strong>Short reply only:</strong> if the reviewer mentions a lawyer or a complaint to a state board, post one neutral line ("We've reached out directly to resolve this") and talk to your attorney before saying more.</li>
<li><strong>Don't threaten.</strong> ${FTC()} prohibits using unfounded legal threats or intimidation to get negative reviews removed.</li>
<li><strong>Don't reply twice</strong> in a back-and-forth. One reply, then the phone.</li>
</ul>

<h2>When a roofing review can be removed</h2>
<p>Google removes reviews that break ${POLICY()}, not reviews you disagree with. ${REPORT()} says not to report a review just because you dislike it. Reviews that usually qualify:</p>
<table>
<thead><tr><th>Type</th><th>Roofing example</th></tr></thead>
<tbody>
<tr><td>Not a real experience with you</td><td>Clearly about another roofer, or no record of the person at all</td></tr>
<tr><td>Conflict of interest</td><td>A competitor or a former employee reviewing you</td></tr>
<tr><td>Off-topic</td><td>A rant about a political sign on a truck, unrelated to any job</td></tr>
<tr><td>Harassment, hate or personal information</td><td>Naming and attacking a crew member, or posting a phone number</td></tr>
<tr><td>Spam or fake engagement</td><td>A burst of one-star reviews from accounts with no history</td></tr>
</tbody>
</table>
<p>To report: open your Business Profile, go to <em>Read reviews</em>, choose <em>Report</em> next to the review and pick the reason. Or use Google's Reviews Management Tool, where you can track the decision. If Google says it doesn't violate policy, you get a one-time appeal through the same tool. The full process is in ${A("/guides/how-to-remove-fake-google-reviews", "how to remove fake Google reviews")}.</p>

<h2>Mistakes roofers make with negative reviews</h2>
<ul>
<li><strong>Arguing the details in public.</strong> Even if you're right, readers see a roofer fighting a homeowner.</li>
<li><strong>Posting claim or contract details.</strong> It breaks the customer's privacy and makes you look worse.</li>
<li><strong>Calling the reviewer a liar</strong> before checking your records.</li>
<li><strong>Offering a refund or discount to remove the review.</strong> Incentives to change or remove reviews are prohibited.</li>
<li><strong>Ignoring it.</strong> An unanswered one-star review reads like nobody's home.</li>
<li><strong>Burying it with fake five-star reviews.</strong> Google and the FTC both treat fake reviews seriously. The honest fix is more real reviews: ask every customer. See ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</li>
</ul>
<p>More general wording is in ${A("/guides/how-to-respond-to-negative-google-reviews", "how to respond to negative Google reviews")} and our ${A("/tools/review-response-templates", "review response templates")} tool.</p>

<h2>How we can do it for you</h2>
<p>We monitor your Google reviews and write a reply to every new one, good and bad, which you can approve before it posts. We cover Google reviews only, not Facebook, Yelp or Angi. On a complaint, we flag it to you the day it lands so you can call the homeowner first. And because the best answer to a bad review is a steady flow of honest ones, our ${A("/services/review-generation", "review generation service")} asks every customer after every job. ${RULES_LINE}</p>
<p>It costs {{PRICE:reviews}}. See ${A("/marketing/roofing/review-generation", "review generation for roofers")} or our ${A("/guides/roofing-review-management", "roofing review management guide")}.</p>
`,
    faq: [
      ["Should a roofing company respond to every negative review?", "Yes. Reply to every review, and to negative ones within a day or two. The reply is for future homeowners reading your profile, and an unanswered complaint looks like nobody cares."],
      ["How do I respond to a review saying my new roof leaks?", "Apologize, say you've sent someone or will send someone to find the source, mention warranty coverage only if it truly applies, and give a direct number. Then fix it and follow up by phone."],
      ["Can I get a negative Google review removed?", "Only if it breaks Google's policy, for example it isn't about a real experience with you, comes from a competitor or ex-employee, is off-topic, or contains harassment or personal information. A negative but genuine review stays."],
      ["What if the review is about a different roofer?", "Check your records first. If there's no job or estimate under that name or address, reply politely that you can't find them and invite them to call, then report the review to Google as not based on a real experience with your business."],
      ["How should I reply to a complaint about an insurance claim?", "Keep it short and private. Say you understand the frustration, that you're still helping, and ask them to call you. Never post claim amounts, policy details or criticism of the insurer."],
      ["Can I offer a refund if they remove the review?", "No. Google prohibits incentives to change or remove reviews. Fix the problem because it's the right thing to do, and you may ask once, with no conditions, whether they'd consider updating it."],
    ],
  },

  // ------------------------------------------------------------------ 4. Review software
  {
    slug: "best-review-software-for-roofers",
    path: "/guides/best-review-software-for-roofers",
    title: "Best Review Software for Roofers (2026 Honest Comparison)",
    description: "Review software for roofing companies compared: what your roofing CRM can do, Birdeye, Podium, NiceJob, GatherUp, Broadly and done-for-you, and who fits which.",
    h1: "The best review software for roofers, compared honestly",
    lede: "Every review platform says it will double your Google reviews. For a roofing company the real question is narrower: will it send a request at the right moment on a job that runs through inspections, adjusters and a two-day install, and will anyone in your office actually run it? Here's how the options compare, checked on each vendor's own site in December 2026.",
    eyebrow: "Roofing reviews",
    readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Rather have reviews handled than buy another tool?",
    content: `
<div class="callout"><p><strong>Short version:</strong> start by checking what your roofing software can already do. JobNimbus can send review requests through its automations, and AccuLynx connects to review tools through integrations and Zapier. If you want a dedicated tool you'll run yourself, NiceJob and GatherUp publish prices around $95 to $99 a month. Birdeye and Podium are bigger platforms with quote-based pricing. If nobody has time to run any of it, a done-for-you service fits better than another login.</p></div>

<h2>What a roofing company actually needs from review software</h2>
<p>Most review tools were built for businesses with lots of quick visits: dentists, car dealers, restaurants. Roofing is different, so judge every option against these:</p>
<ul>
<li><strong>The right trigger.</strong> It should send when the job reaches "complete" or "walkthrough done", not only when the invoice is paid. Insurance jobs can sit unpaid for weeks after the roof is on.</li>
<li><strong>Text first.</strong> Homeowners read texts. Email is a good second touch.</li>
<li><strong>One reminder, then stop.</strong> Built in, so nobody has to remember.</li>
<li><strong>A direct Google link.</strong> One link to your review box, the same for every customer.</li>
<li><strong>No gating.</strong> Some tools offer a "how did we do?" step that only sends happy customers to Google. ${POLICY()} bans selectively asking for positive reviews. If a tool has that feature, turn it off.</li>
<li><strong>Replies.</strong> Someone has to answer every review, including the one about nails in the driveway.</li>
<li><strong>Works with your roofing software,</strong> so finished jobs flow in without retyping.</li>
<li><strong>Someone to run it.</strong> The best tool does nothing if the office manager is buried in storm calls.</li>
</ul>

<h2>The four ways roofers handle reviews</h2>
<table>
<thead><tr><th>Option</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Your roofing CRM's own features</td><td>Teams already living in JobNimbus or AccuLynx</td><td>Setup is on you, and replies usually aren't covered</td></tr>
<tr><td>A focused review tool (NiceJob, GatherUp)</td><td>Small teams with someone to run it weekly</td><td>Another login and bill, plus connecting it to your roofing software</td></tr>
<tr><td>A broad platform (Birdeye, Podium, Broadly)</td><td>Bigger or multi-location companies that want messaging, reviews and more in one place</td><td>Quote-based pricing or contracts, and more features than a small crew uses</td></tr>
<tr><td>Done-for-you service</td><td>Owners who want it handled</td><td>Less hands-on control than running a dashboard yourself</td></tr>
</tbody>
</table>

<h2>The tools, one by one</h2>
<p>All facts below are from each vendor's own website as of December 2026. Features and prices change, so check the current page before you buy.</p>

<h3>Your roofing software (JobNimbus, AccuLynx and others)</h3>
<p><strong>JobNimbus:</strong> its own how-to describes sending review requests with its automation system: you build a message template with your review link and an automation rule that sends it when a job reaches a stage you choose. That's a sensible starting point if you already pay for it, as long as you pick a completion stage rather than "paid". Review tools like Birdeye also list a ${BIRDEYE_JN()}.</p>
<p><strong>AccuLynx:</strong> we couldn't find a built-in Google review request feature documented on AccuLynx's own site. What is documented is ${ZAP_ACCULYNX()}, which includes a trigger when a job's milestone changes, and Birdeye lists an ${BIRDEYE_ACCULYNX()}. So the usual route is AccuLynx plus a review tool, connected through Zapier or a direct integration.</p>
<p>Using a different roofing tool? The same test applies: can it send a text with your Google link when a job reaches a stage you control? Our ${A("/guides/roofing-software-reviews", "roofing software reviews")} and ${A("/guides/best-roofing-software", "best roofing software")} guides compare the production side.</p>

<h3>NiceJob</h3>
<p>A focused review and marketing tool for service businesses. ${NICEJOB()} lists Starter at $95 a month and Pro at $135 a month, with review requests and follow-ups by text and email. ${NICEJOB_APPS()} includes CompanyCam and Zapier, but not AccuLynx or JobNimbus by name, so roofers on those would likely connect through Zapier. <strong>Pick it if</strong> you want a simple, published-price tool and someone in the office will check it weekly.</p>

<h3>GatherUp</h3>
<p>A reputation tool for local businesses. ${GATHERUP()} lists $99 a month billed annually for one location, with SMS and email review requests included (up to 300 SMS and 3,000 email credits per location per month). <strong>Pick it if</strong> you're comfortable with an annual commitment and want a straightforward reputation dashboard.</p>

<h3>Birdeye</h3>
<p>A broad platform covering reviews, messaging, surveys and more. ${BIRDEYE()} shows Starter, Growth and Dominate plans priced per location per month, all quote-based. Its integration pages list both AccuLynx and JobNimbus, which is a real plus for roofers. <strong>Pick it if</strong> you run several locations or want one platform for reviews, surveys and messaging, and have someone to manage it.</p>

<h3>Podium</h3>
<p>A messaging platform with an AI assistant and a reviews product. ${PODIUM_REVIEWS()} focuses on Google review invites by text with automated reminders. ${PODIUM()} doesn't publish prices; you talk to sales. Roofing software isn't named among the integrations we saw on the page. <strong>Pick it if</strong> texting customers from one shared inbox is central to how your office works.</p>

<h3>Broadly</h3>
<p>Sells AI phone and front-desk packages for local service businesses. ${BROADLY()} lists AI Front Desk at $299 a month (billed monthly), which includes asking every customer for a review and answering reviews, with a 12-month agreement on paid packages. <strong>Pick it if</strong> you want AI phone handling and reviews from one vendor and are fine with a yearly agreement.</p>

<h3>Done-for-you (TableTurnerr and similar services)</h3>
<p>Instead of a dashboard, someone sets up and runs requests, reminders, past-customer campaigns and replies for you. <strong>Pick it if</strong> the real problem isn't software but time. <strong>Skip it if</strong> you have an office manager who enjoys running tools and your current software already does the job.</p>

<h2>Side-by-side</h2>
<table>
<thead><tr><th>Option</th><th>Type</th><th>Roofing software connection</th><th>Published price (Dec 2026)</th></tr></thead>
<tbody>
<tr><td>JobNimbus automations</td><td>Built into your CRM</td><td>Native</td><td>Part of your JobNimbus plan</td></tr>
<tr><td>AccuLynx</td><td>Via integrations</td><td>Zapier, Birdeye</td><td>Part of your plan, plus the review tool</td></tr>
<tr><td>NiceJob</td><td>Focused review tool</td><td>Zapier for AccuLynx/JobNimbus</td><td>$95 Starter, $135 Pro per month</td></tr>
<tr><td>GatherUp</td><td>Reputation tool</td><td>Check with vendor</td><td>$99/mo billed annually, 1 location</td></tr>
<tr><td>Birdeye</td><td>Broad platform</td><td>AccuLynx and JobNimbus listed</td><td>Quote-based, per location</td></tr>
<tr><td>Podium</td><td>Messaging + reviews</td><td>Check with vendor</td><td>Quote-based</td></tr>
<tr><td>Broadly</td><td>AI front desk + reviews</td><td>Check with vendor</td><td>$299/mo AI Front Desk, 12-month agreement</td></tr>
<tr><td>TableTurnerr</td><td>Done for you</td><td>Zapier or Make, or your customer list</td><td>{{PRICE:planReviews}}, month to month</td></tr>
</tbody>
</table>
<p>For a wider look across trades, see ${A("/guides/best-review-management-software-for-contractors", "the best review management software for contractors")} and ${A("/guides/best-review-software-for-contractors", "best review software for contractors")}.</p>

<h2>Questions to ask before you sign anything</h2>
<ol>
<li><strong>What triggers the request,</strong> and can I set it to a job stage instead of payment?</li>
<li><strong>Is there a contract,</strong> and how do I cancel?</li>
<li><strong>Is pricing per location,</strong> and what counts as a location?</li>
<li><strong>Who registers my texting number</strong> (A2P 10DLC), and is that included?</li>
<li><strong>Does it have a feedback-first or "filter" step,</strong> and can I turn it off? You'll want it off.</li>
<li><strong>Who writes review replies:</strong> me, AI, or a person on your side?</li>
<li><strong>Can I export my customer list and review data</strong> if I leave?</li>
</ol>

<h2>Mistakes roofers make picking review software</h2>
<ul>
<li><strong>Buying a platform nobody runs.</strong> Most review software fails quietly: it's set up once, then the connection breaks and nobody notices for months.</li>
<li><strong>Triggering on final payment.</strong> On insurance work that can be weeks after the homeowner stopped caring.</li>
<li><strong>Paying for features you won't use.</strong> Surveys, ticketing and multi-location dashboards are great for a franchise, not for a five-person crew.</li>
<li><strong>Turning on gating.</strong> It's a policy violation, whatever the vendor calls it.</li>
<li><strong>Forgetting replies.</strong> Requests get reviews; replies are what the next homeowner reads.</li>
</ul>

<h2>How we can do it for you</h2>
<p>We're a done-for-you option, not a dashboard. We set up and run Google review requests by text and email after every job, one reminder, a past-customer campaign and replies to every new Google review (you can approve them first). ${RULES_LINE} ${CONNECT} We monitor Google reviews only, not Facebook, Yelp or Angi. Our CRM runs on HighLevel, and we don't replace your roofing production software.</p>
<p>${PROOF}. It costs {{PRICE:reviews}}. See ${A("/marketing/roofing/review-generation", "review generation for roofers")} or start with ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</p>
`,
    faq: [
      ["What is the best review software for roofers?", "It depends on your setup. If you use JobNimbus, try its review-request automations first. If you use AccuLynx, pair it with a review tool through Zapier or an integration. NiceJob and GatherUp suit small teams who'll run a tool themselves, Birdeye and Podium suit bigger teams, and a done-for-you service suits owners short on time."],
      ["Does AccuLynx send Google review requests?", "We couldn't find a built-in Google review feature documented on AccuLynx's site as of December 2026. AccuLynx connects to Zapier, including a trigger when a job milestone changes, and Birdeye lists an AccuLynx integration, so most roofers connect a review tool."],
      ["Does JobNimbus send review requests?", "JobNimbus's own how-to describes using its automations to send a review request template when a job reaches a stage you choose. Pick a completion stage, not a payment stage, for insurance jobs."],
      ["How much does review software cost for a roofing company?", "Of the prices published in December 2026, NiceJob started at $95 a month and GatherUp at $99 a month billed annually. Birdeye and Podium were quote-based. Broadly's AI Front Desk was $299 a month on a 12-month agreement."],
      ["Is roofing reputation management software worth it?", "Yes if someone will run it every week and it triggers at job completion. If it would sit unused, a done-for-you service or your existing CRM's automations are a better use of money."],
      ["Can review software send happy customers to Google and unhappy ones to me?", "Some tools offer that, but it's review gating, which Google's policy bans. Send the same Google link to every customer and turn any filter step off."],
    ],
  },

  // ------------------------------------------------------------------ 5. Storm chasers
  {
    slug: "roofing-storm-chasers",
    path: "/guides/roofing-storm-chasers",
    title: "Storm Chasers vs Local Roofers: How to Win the Job",
    description: "How local roofers compete with storm chasers: trust signals they can't fake, how to show them on Google and your site, and honest post-storm messaging.",
    h1: "How local roofers compete with storm chasers (and win)",
    lede: "A hailstorm rolls through and by the next morning there are out-of-town trucks on every street, door hangers on every knob and new roofing ads all over town. Homeowners can't tell who's local and who will be gone in a month. You can, and the job goes to whoever proves it fastest. Here's how to make it obvious that you're the one who'll still be here when the warranty matters.",
    eyebrow: "Roofing trust",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want homeowners to see you're the local roofer?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't try to out-shout storm chasers. Out-prove them. Show years of dated Google reviews from local streets, a real local address and phone number, your license and insurance, a written workmanship warranty, and manufacturer certifications if you hold them. Put that proof on your Google profile, your website and every door hanger. After a storm, contact your past customers first, never use scare tactics, and never promise insurance will pay.</p></div>

<h2>What the homeowner is afraid of</h2>
<p>After a storm the homeowner has a damaged roof, an insurance company asking questions and five strangers offering to help. Their fears are simple: paying a deposit to someone who disappears, a roof that leaks after the crew has left the state, and nobody to call when the warranty matters. They don't need to know the term "storm chaser" to be worried about one.</p>
<p>A storm chaser can match your price, your truck wrap and your pitch. What they can't match is history. Everything below is about making your history visible in the thirty seconds a homeowner spends deciding who to call.</p>

<h2>Trust signals a storm chaser can't fake</h2>
<table>
<thead><tr><th>Signal</th><th>Why a chaser can't match it</th><th>Where to show it</th></tr></thead>
<tbody>
<tr><td>Years of Google reviews, dated, from local streets and towns</td><td>Reviews take years to build and show their dates</td><td>Google profile, website, door hanger ("Read our reviews" plus QR code)</td></tr>
<tr><td>A real local address</td><td>Out-of-town crews work from motels and rented lots</td><td>Google profile (if customers visit), website footer, contracts</td></tr>
<tr><td>A local phone number answered by a person</td><td>Many chasers use a number from wherever they're based</td><td>Everywhere, and answer it during the surge</td></tr>
<tr><td>State license or registration (where your state requires one)</td><td>Licensing takes time and is tied to one state</td><td>Website, estimates, door hangers, with the number</td></tr>
<tr><td>Proof of liability and workers' comp insurance</td><td>A certificate names your company and agent</td><td>Offer it with every estimate</td></tr>
<tr><td>A written workmanship warranty</td><td>A warranty is worth something only if the company is still around</td><td>Estimate, contract, website</td></tr>
<tr><td>Manufacturer certification, if you hold one</td><td>Manufacturers vet and certify contractors, and stronger warranties often require it</td><td>Website, estimate, Google profile description (only if current)</td></tr>
<tr><td>Photos of jobs in town, over years</td><td>New arrivals have no local job photos</td><td>Google profile photos, website project pages</td></tr>
<tr><td>Replies to reviews, including old ones</td><td>Shows someone has been answering for years</td><td>Google profile</td></tr>
</tbody>
</table>
<p>Only claim what's true and current. If your state doesn't license roofers, say what you do have (city registration, insurance, bonding) rather than implying a license. If you aren't certified by a manufacturer, don't use their logo.</p>

<h2>Show it on Google, before they call anyone</h2>
<p>Most homeowners will search "roofer near me" or your company name before calling. Your Google Business Profile is where you win or lose this.</p>
<ul>
<li><strong>Review history.</strong> A steady stream of reviews over years, with recent ones from after this storm, is the clearest local signal there is. If you have old roofs but few reviews, start a past-customer campaign now. See ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</li>
<li><strong>The right address setup.</strong> ${GBP_RULES()} require a real location. If customers don't visit your office, you're a service-area business and you hide your address. Never use a virtual office or a mailbox to look local: it's against the rules and gets roofing profiles suspended.</li>
<li><strong>Photos with local context.</strong> Your crew on jobs around town, your shop, your trucks. Our ${A("/guides/roofing-before-and-after-photos", "roofing before and after photos")} guide covers what to shoot.</li>
<li><strong>Posts after the storm.</strong> A short, calm post: what to check, how to reach you, that you're local. No scare language.</li>
<li><strong>Replies.</strong> Answer every review within a few days. During a surge, it shows you're still here and paying attention.</li>
</ul>
<p>Setting up and maintaining the profile is covered in ${A("/guides/roofing-google-business-profile", "Google Business Profile for roofers")}.</p>

<h2>Show it on your website and at the door</h2>
<p>Your website should have one page or section that answers "can I trust you?" without making anyone dig: your address or service area, years in business, license or registration number, insurance, warranty in plain English, certifications you hold, and your newest Google reviews. Put the owner's name and photo on it. A storm chaser's site rarely has a real person on it.</p>
<p>At the door, leave a hanger that a chaser couldn't print:</p>
<div class="callout"><p>"Summit Roofing, based on [street] in [town] since [year]. Licensed and insured, license #[number]. Read [number] Google reviews from your neighbors: [QR code]. Questions about storm damage? Call or text Mike, the owner, at [local number]. No pressure, no deposit for an inspection."</p></div>
<p>Only print numbers that are true on the day you print them, and update the review count as it grows.</p>

<h2>Honest post-storm messaging</h2>
<p>The fastest way to look like a storm chaser is to act like one. Some rules that keep you on the right side of homeowners, and the law:</p>
<ul>
<li><strong>No scare tactics.</strong> Don't tell people their roof is about to fail unless you've inspected it and it is.</li>
<li><strong>Never promise insurance will pay,</strong> and never say a roof is "free". The insurer decides. You can explain how the process usually works and document the damage.</li>
<li><strong>Never offer to waive, cover or rebate a deductible.</strong> Some states make that illegal. In Texas, for example, ${TX()} makes it an offense for a contractor to waive, absorb or rebate an insured's deductible.</li>
<li><strong>Respect cancellation rights.</strong> ${COOLING()} generally gives buyers three business days to cancel many sales made at their home, and some states add their own rules for storm-damage contracts. Check your state's rules and put the right notice in your contract.</li>
<li><strong>Don't act as the homeowner's adjuster</strong> unless your state allows it. Many states restrict contractors from negotiating claims on a homeowner's behalf. Check your state's rules.</li>
<li><strong>Don't trash-talk out-of-town companies by name.</strong> Show your proof and let homeowners draw their own conclusions.</li>
</ul>
<h3>A post-storm text to past customers</h3>
<div class="callout"><p>"Hi Carol, it's Mike from Summit Roofing. After last night's hail, we're offering free roof checks to past customers this week. If you notice anything (dents on gutters, granules in the downspouts, a drip inside) text me back and we'll get you on the schedule. If your roof looks fine, no need to do anything."</p></div>
<p>Past customers come first: they trust you, they have neighbors, and your warranty may cover them. More storm-season plays are in ${A("/guides/storm-damage-roofing-marketing", "storm damage roofing marketing")}.</p>

<h2>Answer the phone when it counts</h2>
<p>All the proof in the world doesn't help if the homeowner calls and gets voicemail. After a storm, call volume can multiply overnight, and the roofer who answers first often gets the inspection. Set up a text that goes out within seconds of every missed call, and consider help answering during the surge. Homeowners notice which company called back fast.</p>

<h2>Mistakes local roofers make after a storm</h2>
<ul>
<li><strong>Going quiet online</strong> because the crew is busy. That's exactly when homeowners are searching.</li>
<li><strong>Copying chaser tactics:</strong> fake urgency, "free roof" claims, door-knocking scripts that pressure people.</li>
<li><strong>Adding cities to your business name</strong> or opening fake locations to rank in towns you don't have an office in. Google suspends roofing profiles for this.</li>
<li><strong>Forgetting the review ask</strong> in the rush. The storm wave is your biggest chance to add recent local reviews.</li>
<li><strong>Using badges you don't hold</strong> or expired certifications.</li>
</ul>

<h2>How we can help</h2>
<p>We help roofers look and act like the established local company they are: Google review requests to every customer after every job and past-customer campaigns (${A("/services/review-generation", "review generation")}, {{PRICE:reviews}}), Google Business Profile management with job photos and posts ({{PRICE:gbp}}), and a text to every missed call so storm-season callers never hit a dead end. ${RULES_LINE} We don't promise rankings or map positions.</p>
<p>${PROOF}. See everything we do for ${A("/marketing/roofing", "roofing companies")} or ${A("/marketing/roofing/review-generation", "review generation for roofers")}.</p>
`,
    faq: [
      ["How can a local roofer compete with storm chasers?", "Prove you're local and established: years of dated Google reviews from nearby streets, a real local address and phone number, your license and insurance, a written workmanship warranty, and manufacturer certifications if you hold them. Put that proof on Google, your website and your door hangers."],
      ["How can homeowners tell a storm chaser from a local roofer?", "Look at how long the company's Google reviews go back and whether they mention local streets, check for a local address and license number, ask for an insurance certificate and a written warranty, and be wary of anyone promising insurance will pay or offering to cover the deductible."],
      ["Should I use a virtual office to look local in more towns?", "No. Google's guidelines require a real location, and roofing profiles with virtual offices or mailboxes get suspended. If customers don't visit your office, set up as a service-area business and hide your address."],
      ["Can I offer to cover a homeowner's insurance deductible?", "Don't. Some states make it illegal for contractors to waive, absorb or rebate a deductible. Texas is one example. Check your state's rules."],
      ["What should a roofer say in post-storm marketing?", "Keep it calm and factual: who you are, that you're local, what homeowners can check themselves, and how to reach you. Avoid scare tactics, never call a roof free, and never promise what insurance will pay."],
      ["Do Google reviews really help against storm chasers?", "Yes, because review history is the one thing a new arrival can't buy quickly. Reviews show their dates and often mention local streets, which tells homeowners you've been here for years."],
    ],
  },

  // ------------------------------------------------------------------ 6. Before and after photos
  {
    slug: "roofing-before-and-after-photos",
    path: "/guides/roofing-before-and-after-photos",
    title: "Roofing Before and After Photos That Win More Jobs",
    description: "What roofers should photograph before, during and after every job, how to name and post the photos on Google and your site, and how to protect privacy.",
    h1: "Roofing before and after photos: what to shoot and where to post them",
    lede: "Most homeowners never see their own roof. They take your word for what was wrong and what you fixed. Good before-and-after photos change that: they win the estimate, get you reviews, back you up on warranty and insurance questions, and give your Google profile something real to show. Here's a shot list, a simple workflow, and where to post so the photos keep working.",
    eyebrow: "Roofing trust",
    readMinutes: 8,
    article: { date: DATE },
    ctaTitle: "Want your job photos posted for you every week?",
    content: `
<div class="callout"><p><strong>Short version:</strong> shoot the same angles before, during and after every job: a wide shot from the street, close-ups of the damage, the decking after tear-off, flashing and ventilation, and the finished roof and clean yard. Store them by job, name the files by service and town, and post the best set to your Google profile, a project page on your site and social media. Leave out house numbers, faces, license plates and anything private, and get the homeowner's permission.</p></div>

<h2>Why photos matter more in roofing than almost any trade</h2>
<ul>
<li><strong>The customer can't see the work.</strong> A painter's customer sees the walls. A roofer's customer sees a crew on a ladder. Photos are the only proof of the work they paid for.</li>
<li><strong>They win the estimate.</strong> Showing a homeowner photos of their own damage, from up on their own roof, is more convincing than any sales pitch.</li>
<li><strong>They get reviews.</strong> A review request with before-and-after photos attached reminds the homeowner what changed and gives them something specific to write about.</li>
<li><strong>They protect you.</strong> Photos of rotted decking you replaced, or a skylight that was already cracked, settle arguments about warranties, damage and change orders.</li>
<li><strong>They feed your Google profile.</strong> Fresh, real job photos show homeowners you're active and local, which matters in a trade full of out-of-town crews.</li>
</ul>

<h2>The shot list</h2>
<table>
<thead><tr><th>Stage</th><th>Shoot</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Before, from the ground</td><td>Wide shot of the house from the street or yard, same spot you'll use for the after shot</td><td>The hero image for the before-and-after pair</td></tr>
<tr><td>Before, on the roof</td><td>Each slope, close-ups of damage (missing shingles, hail marks, lifted tabs), flashing, vents, gutters</td><td>Shows the homeowner what you found; documents condition</td></tr>
<tr><td>Before, inside (if relevant)</td><td>Ceiling stains, attic light coming through, wet insulation</td><td>The homeowner's own evidence of the problem</td></tr>
<tr><td>During tear-off</td><td>Bare decking, any rot or soft spots, before and after replacement</td><td>Proof of hidden work and change orders</td></tr>
<tr><td>During install</td><td>Underlayment, ice and water shield, drip edge, flashing, ventilation</td><td>Shows the parts nobody sees once shingles are on</td></tr>
<tr><td>After, on the roof</td><td>Each slope, ridge, flashing and vents from the same angles as before</td><td>Matches the before set</td></tr>
<tr><td>After, from the ground</td><td>Same wide shot, same spot, similar light</td><td>Completes the pair for posting</td></tr>
<tr><td>Cleanup</td><td>Clean driveway, yard, magnet sweep, dumpster gone</td><td>Homeowners worry about mess more than shingles</td></tr>
</tbody>
</table>

<h2>How to shoot photos that look good and line up</h2>
<ol>
<li><strong>Mark your spot.</strong> Take the wide before shot from a spot you'll remember (the end of the driveway, the neighbor's mailbox). Stand in the same place for the after.</li>
<li><strong>Shoot horizontal</strong> for website and Google, and add a few vertical ones for social stories.</li>
<li><strong>Mind the light.</strong> Avoid shooting straight into the sun. Overcast days are great for roofs.</li>
<li><strong>Get close for detail, wide for context.</strong> Every close-up of damage should have a wider shot that shows where on the roof it is.</li>
<li><strong>Keep it real.</strong> ${PHOTO_SPECS()} ask for photos that are in focus, well lit, and free of significant alterations or heavy filters. Don't edit damage in or out.</li>
<li><strong>Drones need rules.</strong> Drone photos look great, but using one for business generally falls under ${FAA()}, including a remote pilot certificate. Check before you fly.</li>
</ol>

<h2>A simple photo workflow for a roofing crew</h2>
<p>The hardest part isn't taking photos, it's finding the right ones later. Pick one of these and stick with it:</p>
<ul>
<li><strong>A job photo app.</strong> ${COMPANYCAM()} is the best-known example among roofers: per its own site, photos are automatically time-stamped and saved by location, it has a before-and-after camera that helps you line up the after shot, and it connects to tools like AccuLynx and JobNimbus. Many roofing CRMs also store photos on the job record.</li>
<li><strong>Your roofing software's photo section,</strong> if your crew already uses it on site.</li>
<li><strong>A shared phone album per job,</strong> named by date and street, if you're small and want to start today. Move it to the job record when the job closes.</li>
</ul>
<p>Whatever you use, make one person responsible for picking the best before-and-after pair from each finished job, the same day. That pair goes in the review request text and into your posting queue.</p>

<h2>Naming, captions and where to post</h2>
<p>For your website, name files for what they show, not "IMG_4471.jpg". ${IMG_SEO()} recommends descriptive filenames and alt text. A good pattern is service, material and town, with no street address:</p>
<div class="callout"><p>roof-replacement-architectural-shingles-lehi-ut-after.jpg<br>Alt text: "Finished architectural shingle roof replacement on a two-story home in Lehi, Utah"</p></div>
<table>
<thead><tr><th>Where</th><th>What to post</th><th>Tip</th></tr></thead>
<tbody>
<tr><td>Google Business Profile</td><td>The before-and-after pair plus a crew or detail shot, every week or two</td><td>JPG or PNG, 10 KB to 5 MB, at least 720 by 720 pixels recommended (per ${PHOTO_SPECS("Google")})</td></tr>
<tr><td>Website project page</td><td>The full story: problem, what you found, what you did, results</td><td>One page per notable job or per town, linked from your service pages</td></tr>
<tr><td>Facebook and Instagram</td><td>The pair, a short caption, maybe a time-lapse</td><td>Name the town, not the street</td></tr>
<tr><td>Estimates and proposals</td><td>Two or three similar past jobs</td><td>Show homes like theirs</td></tr>
<tr><td>Review request text</td><td>The customer's own pair</td><td>Increases the chance they leave a review</td></tr>
</tbody>
</table>
<p>One caution: don't bother geotagging photos to boost rankings. ${RANK()} names relevance, distance and prominence, and doesn't mention photo location data. Spend that time posting more real photos instead. More on the ranking side in ${A("/guides/roofing-seo", "roofing SEO")}.</p>

<h2>Use photos to win the estimate</h2>
<p>The photos that sell the job are the ones you take before you've sold it. At the inspection, shoot each slope and every problem, then sit down with the homeowner and walk through them on a tablet or phone, slope by slope. Show the damage next to a photo of a healthy section of the same roof so they can see the difference for themselves. Then show two or three finished jobs on homes like theirs, ideally in their town.</p>
<p>Put the key photos into the written estimate too. When the homeowner compares three quotes at the kitchen table, the one with pictures of their own roof is the one that explains itself. If a problem turns up during tear-off (soft decking, rotted fascia), photograph it before you fix it and send it with the change order the same day, so nobody is surprised by the final invoice.</p>
<p>On insurance jobs, keep your photos factual and complete: what you saw, where, and when. Share them with the homeowner and let the process run. Never stage or exaggerate damage, and never tell the homeowner what the insurer will approve.</p>

<h2>Privacy: what to leave out</h2>
<ul>
<li><strong>House numbers and street signs.</strong> Crop them or angle around them.</li>
<li><strong>License plates</strong> on cars in the driveway.</li>
<li><strong>Faces,</strong> especially children, unless you have clear permission.</li>
<li><strong>Interior shots</strong> that show personal belongings or reveal the layout of the home.</li>
<li><strong>Location data in the file.</strong> Phones store GPS coordinates in photo files. Some platforms strip it on upload, but your own website may not, so remove it before posting images of customers' homes.</li>
<li><strong>Get permission.</strong> Add a line to your contract asking if you may use photos of the work in your marketing, without the address. Most homeowners say yes, and the ones who don't will appreciate being asked.</li>
</ul>

<h2>Mistakes roofers make with job photos</h2>
<ul>
<li><strong>Forgetting the before.</strong> Once the tear-off starts, it's gone. Make the before shots step one of every job.</li>
<li><strong>Mismatched angles,</strong> so the pair doesn't read as before and after.</li>
<li><strong>Stock photos</strong> or another company's work. Homeowners can tell, and it undercuts everything else you say.</li>
<li><strong>Posting the address</strong> or a clear house number.</li>
<li><strong>Taking great photos and never posting them.</strong> Photos on a crew phone do nothing for you.</li>
<li><strong>Reusing the same photo everywhere.</strong> A fresh pair from each job tells homeowners you're busy and local.</li>
</ul>

<h2>How we can do it for you</h2>
<p>Send us your job photos (or connect your photo app) and we post them for you: before-and-after pairs to your Google Business Profile and to Facebook and Instagram on a schedule, plus the customer's own pair in their review request. Social posting is {{PRICE:social}}, and Google profile management costs {{PRICE:gbp}}. Review requests to every customer cost {{PRICE:reviews}}. See ${A("/marketing/roofing/social-media-posting", "social media posting for roofers")} or ${A("/marketing/roofing", "everything we do for roofers")}.</p>
`,
    faq: [
      ["What photos should a roofer take on every job?", "A wide before shot from the street, close-ups of damage on each slope, the bare decking after tear-off, underlayment, flashing and ventilation during install, the finished roof from the same angles, the same wide shot from the street, and the clean yard."],
      ["Where should roofers post before and after photos?", "Your Google Business Profile, a project page on your website, Facebook and Instagram, your estimates, and the customer's own review request text."],
      ["Do before and after photos help get Google reviews?", "They help. Attaching the customer's own photos to the review request reminds them what you fixed and gives them something specific to write about. Still send the same request to every customer."],
      ["What size should photos be for Google Business Profile?", "Google asks for JPG or PNG files between 10 KB and 5 MB, with 720 by 720 pixels recommended and 250 by 250 pixels minimum. Photos should be in focus, well lit and not heavily filtered."],
      ["Should I hide house numbers in roofing photos?", "Yes. Crop or angle around house numbers, street signs and license plates, leave out faces unless you have permission, and remove GPS data from files before posting on your own site."],
      ["Do I need permission to post photos of a customer's roof?", "It's good practice to ask, and simplest to add a line to your contract asking to use photos of the work in marketing without the address. Check your state's rules if you're unsure."],
    ],
  },

  // ------------------------------------------------------------------ 7. Referral program
  {
    slug: "roofing-referral-program",
    path: "/guides/roofing-referral-program",
    title: "Roofing Referral Program: Ideas and Rules for Roofers",
    description: "How to build a roofing referral program: neighbors, realtors and other trades, yard signs, rewards you may and may not offer, and how to track every referral.",
    h1: "How to build a roofing referral program that brings in jobs",
    lede: "Your past roofing customers won't need you again for twenty years, but their neighbors might need you next week. Houses on the same street were often built in the same year and caught the same storm. A good referral program turns every finished roof into the next two estimates, without breaking the rules on rewards and reviews. Here's how to set one up.",
    eyebrow: "Roofing referrals",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want referrals tracked and thanked automatically?",
    content: `
<div class="callout"><p><strong>Short version:</strong> ask for referrals at the final walkthrough and again a few weeks later, put a yard sign up (with permission) and let neighbors know you're working on their street. Build relationships with realtors, home inspectors and other trades. Keep rewards simple and paid when the referred job is done, check your state's rules on insurance jobs, and never tie any reward to a review. Ask "who sent you?" on every lead so you can thank the right person.</p></div>

<h2>Why referrals matter so much in roofing</h2>
<p>Roofing has a built-in problem: no repeat customers. A furnace company can see the same family every fall. You might never be back. That makes the people around each customer worth more than the customer:</p>
<ul>
<li><strong>Neighbors share the roof's age.</strong> Subdivisions were built in the same years, so roofs on the same street wear out around the same time.</li>
<li><strong>Neighbors share the storm.</strong> If one house on the block took hail, so did the others.</li>
<li><strong>Trust transfers.</strong> A homeowner who's nervous about storm chasers will trust the roofer their neighbor used over any ad.</li>
<li><strong>Some people see a lot of roofs.</strong> Realtors, home inspectors and insurance agents meet homeowners with roof questions every week.</li>
</ul>

<h2>Source 1: the customer and the neighbors</h2>
<h3>Ask at the walkthrough</h3>
<div class="callout"><p>"Glad you're happy with it. Most of our work comes from neighbors, and a lot of homes on this street were built the same year as yours. If anyone asks about the roof, here are a few cards. And if you know someone who needs a roof checked, just send them my number."</p></div>
<h3>Ask again a few weeks later</h3>
<p>The first good storm after a new roof is when homeowners notice it most. A short text three to six weeks after the job works well:</p>
<div class="callout"><p>"Hi Linda, it's Mike from Summit Roofing. Hope the new roof did well in last week's rain. If any friends or neighbors need a roof looked at, I'd be glad to help them the same way. They can call or text me here, and tell them to mention your name."</p></div>
<h3>Yard signs and neighbor notes</h3>
<ul>
<li><strong>Yard signs, with permission.</strong> Ask the homeowner first, and check HOA and city rules, which sometimes limit signs. Leave it up for the job and a short time after, as agreed.</li>
<li><strong>A courtesy note to neighbors</strong> before you start: "We're replacing the roof at a home on your street this week. Sorry in advance for the noise. If you'd like your roof checked while we're here, call Mike at [number]." It's polite, and it's the most targeted marketing you'll ever do. Don't name the customer or their address without their permission.</li>
<li><strong>A clean site.</strong> Neighbors watch the crew. A tidy job site with a magnet sweep is a referral source on its own.</li>
</ul>

<h2>Source 2: realtors, home inspectors and insurance agents</h2>
<p>These partners can send more jobs than any single customer, but they work differently:</p>
<table>
<thead><tr><th>Partner</th><th>What they need from you</th><th>How to start</th></tr></thead>
<tbody>
<tr><td>Realtors</td><td>Fast roof inspections and written condition reports before listing or closing, repairs on a deadline</td><td>Offer a quick-turnaround inspection with photos. Be the roofer who answers during a closing crunch.</td></tr>
<tr><td>Home inspectors</td><td>A roofer they can refer buyers to for a second opinion and an honest quote</td><td>Introduce yourself, send examples of your inspection reports, and never inflate scope.</td></tr>
<tr><td>Insurance agents</td><td>A local roofer their clients can trust after a claim</td><td>Build the relationship on service and clear documentation. Never pay or reward an agent for steering claims to you, and check your state's rules.</td></tr>
<tr><td>Property managers</td><td>Reliable repairs, clear invoices, tenant-friendly crews</td><td>Offer a simple repair process and fast response.</td></tr>
</tbody>
</table>
<p>A note on paying partners: realtors and insurance agents are licensed, and their licensing rules may limit what they can accept for referrals. Don't offer cash to a licensed partner without checking their rules and yours. Usually the best "reward" for a professional partner is great service for their clients and sending work back when you can.</p>

<h2>Source 3: other trades</h2>
<p>Gutter installers, siding companies, painters, solar installers, HVAC companies and restoration crews all see roofs that need work. Agree to refer each other honestly, share each other's cards, and keep a list of who sent what. A roofer and a gutter company can fill each other's slow weeks.</p>

<h2>Rewards: what you may and may not offer</h2>
<table>
<thead><tr><th>Reward idea</th><th>Okay?</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>A handwritten thank-you note</td><td>Yes, always</td><td>Nothing. Do this for every referral.</td></tr>
<tr><td>A gift card or local restaurant card when the referred job is complete</td><td>Generally yes</td><td>Keep records, and ask your accountant about tax reporting</td></tr>
<tr><td>A donation to a local cause in the referrer's name</td><td>Generally yes</td><td>Really make the donation</td></tr>
<tr><td>A free gutter cleaning or roof check for the referrer</td><td>Generally yes</td><td>Make it a real service, not a discount on an insurance-paid job</td></tr>
<tr><td>A discount or cash back on a job paid by insurance</td><td>Risky</td><td>Can look like rebating the deductible, which some states ban. In Texas, ${TX("Section 27.02")} makes waiving or rebating a deductible an offense.</td></tr>
<tr><td>Anything in exchange for a Google review</td><td>No</td><td>${POLICY()} bans incentives for reviews, and ${FTC()} bans rewards tied to positive reviews.</td></tr>
<tr><td>Cash to a realtor or insurance agent for steering clients</td><td>Check first</td><td>Their licensing rules and state law may prohibit it</td></tr>
</tbody>
</table>
<h3>Keep referrals and reviews completely separate</h3>
<p>This is where well-meaning roofers get in trouble. "Refer a friend and leave a review to get $100" mixes a legal referral reward with a banned review incentive. Run them as two different asks: a review request to every customer with nothing offered (see ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}), and a referral program where the reward depends only on a referred job being completed. The general rules are in ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews")}.</p>

<h2>Tracking every referral</h2>
<p>Most roofing referral programs fail because nobody knows who sent whom, so nobody gets thanked, so people stop referring. Fix that with three habits:</p>
<ol>
<li><strong>Ask "how did you hear about us?" on every lead,</strong> on the phone and as a field on your web form. Write the referrer's name in the lead record.</li>
<li><strong>Give each partner a simple way to send people:</strong> a card with your number, or a short link to a form with a "who sent you?" field. Only add a friend's contact details with their OK.</li>
<li><strong>Thank them twice:</strong> a quick text when the referral calls, and the reward the day the referred job is finished. Late thank-yous kill programs.</li>
</ol>
<p>Review your referral sources every quarter. You'll usually find a handful of customers, one or two realtors and a trade partner sending most of them. Treat those people well.</p>

<h2>Mistakes roofers make with referral programs</h2>
<ul>
<li><strong>Tying the reward to a review.</strong> Never. Keep referrals and reviews separate.</li>
<li><strong>Complicated rules.</strong> If you can't explain it in one sentence, nobody will remember it.</li>
<li><strong>Paying before the job is done,</strong> or for leads that never become jobs.</li>
<li><strong>Discounts on insurance jobs</strong> that look like covering the deductible.</li>
<li><strong>Forgetting to thank people.</strong> The thank-you is the program.</li>
<li><strong>Putting up signs without asking,</strong> or leaving them up for months.</li>
</ul>
<p>The general version for all trades is in ${A("/guides/contractor-referral-program", "how to set up a contractor referral program")}. For more ways to fill the pipeline, see ${A("/guides/roofing-marketing-ideas", "roofing marketing ideas")} and ${A("/guides/how-to-get-more-roofing-customers", "how to get more roofing customers")}.</p>

<h2>How we can do it for you</h2>
<p>We set up the parts that make referrals stick: a "who sent you?" field on every lead, referral tracking in your CRM, automatic thank-you texts, and seasonal campaigns to past customers asking if neighbors need a roof checked (people you're allowed to contact, with opt-outs). That runs in our CRM on HighLevel, which costs {{PRICE:campaigns}}. On our Partner package we also design referral programs with you. Google review requests are a separate, reward-free process for every customer ({{PRICE:reviews}}). See ${A("/marketing/roofing", "everything we do for roofers")}.</p>
`,
    faq: [
      ["How do I get more referrals as a roofer?", "Ask at the final walkthrough and again a few weeks later, put up a yard sign with permission, leave courtesy notes for neighbors before you start, and build relationships with realtors, home inspectors and other trades. Thank every referrer quickly."],
      ["What is a good reward for a roofing referral?", "A handwritten thank-you plus a gift card, a local donation in their name or a free service like a gutter cleaning, paid when the referred job is complete. Avoid discounts on insurance-paid jobs."],
      ["Can I reward a customer for a referral and a review together?", "No. Keep them separate. Referral rewards are generally fine, but Google and the FTC ban rewards for reviews. Ask every customer for a review with nothing offered, and run referrals as their own program."],
      ["Can I pay realtors or insurance agents for referrals?", "Check first. Realtors and insurance agents are licensed, and their rules or state law may limit what they can accept. The better approach is great service for their clients and sending work back."],
      ["Are roofing referral rewards legal on insurance jobs?", "Be careful. Some states ban contractors from waiving or rebating deductibles, and a discount on an insurance job can look like one. Texas is an example. Check your state's rules."],
      ["How do I track roofing referrals?", "Ask how every lead heard about you, record the referrer's name in your CRM, give partners a card or a short link with a who-sent-you field, and send the thank-you the day the referred job is finished."],
    ],
  },
];

/** slug -> { topics: string[] }. Topics come from architecture.mjs (maps, reviews, crm, calls, booking, repeat, seo, trades). */
export const meta = {
  "how-to-get-more-google-reviews-for-roofers": { topics: ["reviews", "trades"] },
  "roofing-review-request-templates": { topics: ["reviews", "trades"] },
  "roofing-negative-reviews": { topics: ["reviews", "trades"] },
  "best-review-software-for-roofers": { topics: ["reviews", "crm", "trades"] },
  "roofing-storm-chasers": { topics: ["reviews", "maps", "trades"] },
  "roofing-before-and-after-photos": { topics: ["reviews", "maps", "trades"] },
  "roofing-referral-program": { topics: ["repeat", "reviews", "trades"] },
};

/** Trade + service pages served at /marketing/roofing/<service> (interface Combo). trade is always "roofing". */
export const combos = [];
