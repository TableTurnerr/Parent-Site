// Google review guides (added 2026-11-24). Topics picked from Google autocomplete: "how to get more google reviews
// (for my business / fast / from customers)", "how to ask past clients for reviews", "why are my google reviews not
// showing up", "google review cards nfc / qr code". Policy points checked against Google's help pages that day.
// 2026-12-05 upgrade of google-reviews-not-showing-up (avg position 27.6 from Search Console): reason 12 (profile
// restrictions), a filtered vs removed vs bug vs restriction table, a dated 2025-2026 incident log, a text to send a
// customer whose review vanished, BrightLocal 2026 recency figures and 3 FAQs. Sources read 2026-12-05: Google help
// business/answer/14114287 (review restrictions) and 10313341, Google's April 16, 2026 Maps post, Search Engine
// Roundtable (July 3, 2026 mass removal; November 26, 2026 local pack display bug), Roya (February 11, 2025), BrightLocal.
const DATE = "2026-11-24";
const POLICY = `<a href="https://support.google.com/contributionpolicy/answer/7400114" rel="noopener">Google's review policy</a>`;
const SURVEY = `<a href="https://www.brightlocal.com/research/local-consumer-review-survey/" rel="noopener">BrightLocal's 2026 survey of 1,002 US adults</a>`;
// Read 2026-12-05 for google-reviews-not-showing-up.
const RESTRICT = (t) => `<a href="https://support.google.com/business/answer/14114287" rel="noopener">${t}</a>`;
const G_PROTECT = (t) => `<a href="https://blog.google/products-and-platforms/products/maps/new-ways-were-protecting-businesses-on-maps/" rel="noopener">${t}</a>`;
const SER_VANISH = (t) => `<a href="https://seroundtable.com/google-business-profile-reviews-vanish-41620.html" rel="noopener">${t}</a>`;
const SER_PACK = (t) => `<a href="https://seroundtable.com/google-local-pack-no-reviews-bug-42624.html" rel="noopener">${t}</a>`;
const ROYA = (t) => `<a href="https://www.roya.com/blog/google-business-profile-reviews-disappearing.html" rel="noopener">${t}</a>`;

export const guides4 = [
  {
    slug: "how-to-get-more-google-reviews",
    path: "/guides/how-to-get-more-google-reviews",
    title: "How to Get More Google Reviews for Your Business (2026)",
    description: "Nine ways home-service businesses get more Google reviews: who to ask first, what to text, when to send it, and the Google rules that get reviews removed.",
    h1: "How to get more Google reviews for your business",
    lede: "The fastest way to get more Google reviews is to text the customers you already have. Here's the order we do it in for home-service businesses, the exact messages, and the rules that keep your reviews from being removed.",
    eyebrow: "Google reviews", readMinutes: 5, article: { date: DATE },
    ctaTitle: "Want us to run your reviews for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> copy your direct Google review link, text it to every customer from the last year or two, send one reminder, then send the same request automatically after every new job. Ask everyone, never offer a reward, and reply to every review.</p></div>
<h2>Why reviews decide who gets the call</h2>
<p>A homeowner looking at three plumbers on Google Maps compares two things before they call: how many reviews each one has and how recent they are. In ${SURVEY}, 47% said they won't use a business with fewer than 20 reviews, and 74% said they only care about reviews from the last three months.</p>
<p>So you need two things: enough reviews to look established, and new ones coming in every month. A burst two years ago doesn't do it.</p>
<h2>1. Get your direct review link</h2>
<p>Open your Google Business Profile, choose <em>Ask for reviews</em> and copy the link. It opens the review box directly. Never send people to your website or tell them to "find us on Google." Every extra tap loses some of them.</p>
<h2>2. Text your past customers first</h2>
<p>This is where the quick reviews are. You already have their numbers in your CRM, your invoicing software or your phone, and most of them were never asked.</p>
<p>In our experience, 15 texts to recent past customers can bring in around 5 to 7 reviews when the work was good. Some lists do better and some do worse. It depends on how good the job was, how recently you did it and whether the customer remembers you. Our client <a href="/results/presidential-roofing">Presidential Roofing went from 27 to 43 reviews in 20 days</a>, with a past-customer campaign and a request after every new job.</p>
<p>We wrote a full walkthrough with the messages and a day-by-day plan: <a href="/guides/ask-past-customers-for-google-reviews">how to ask past customers for Google reviews</a>.</p>
<h2>3. Ask after every job, the same day</h2>
<p>Once the past customers are done, the steady flow comes from new jobs. Send the request the day the job is finished, while the customer is still happy about the working furnace or the clean gutters.</p>
<blockquote class="callout"><p>Hi Sarah, it's Dave from Northside Plumbing. Thanks for having us out today. If you have a minute, a Google review really helps a small company like ours: [link]</p></blockquote>
<p>Short, from a real person, one link. More versions are in our free <a href="/tools/review-request-templates">review request templates</a>.</p>
<h2>4. Make it automatic</h2>
<p>If it depends on someone remembering, it stops in the first busy week. Set the request to go out by itself when a job is marked complete or an invoice is paid. Here's how in <a href="/guides/jobber-google-reviews">Jobber</a>, <a href="/guides/housecall-pro-google-reviews">Housecall Pro</a>, <a href="/guides/servicetitan-review-requests">ServiceTitan</a> and <a href="/guides/workiz-google-reviews">Workiz</a>.</p>
<h2>5. Send one reminder</h2>
<p>Many people mean to do it and forget. One friendly nudge a few days later is fine. More than one starts to annoy them.</p>
<h2>6. Add a photo of you or your crew</h2>
<p>A text from a number people don't recognize gets ignored. One with a picture of the person who fixed their AC doesn't look like spam. That's how our own review requests go out.</p>
<h2>7. Hand over a review card</h2>
<p>A card with a QR code or an NFC chip puts the review page one tap away while you're packing up. Hand it over, say thanks, and leave it at that. See <a href="/guides/google-review-qr-code-and-nfc-cards">Google review QR codes and NFC cards</a>.</p>
<h2>8. Reply to every review</h2>
<p>In the same survey, 89% of people expect owners to respond, and half said generic copy-paste replies put them off. Two sentences that mention the job is enough. For a bad review, stay calm, say what you'll do about it and take it offline. The reply is for the next customer, not the angry one.</p>
<h2>9. Put the link everywhere customers look</h2>
<p>Put the review link in your email signature, on invoices and on the thank-you page of your website. None of these bring many on their own, but they run forever.</p>
<h2>What gets your reviews removed</h2>
<p>${POLICY} has become stricter. These all break it:</p>
<ul>
<li><strong>Rewards.</strong> Discounts, gift cards, raffle entries or free service in exchange for a review, or for changing one.</li>
<li><strong>Only asking happy customers.</strong> It's called review gating. Ask everyone the same way.</li>
<li><strong>Review quotas for staff.</strong> Google lists asking staff to collect a certain number of reviews as prohibited.</li>
<li><strong>Scripting the review.</strong> That includes having staff ask customers to mention them by name. Ask for an honest review and leave the words to the customer.</li>
<li><strong>Pressure on the spot.</strong> Don't require or push anyone to write it while you're there.</li>
<li><strong>Reviews from your own people.</strong> Google treats current and former employment as a conflict of interest.</li>
</ul>
<p>If your reviews are already disappearing, read <a href="/guides/google-reviews-not-showing-up">why Google reviews don't show up</a>.</p>
<h2>How many reviews do you need?</h2>
<p>Enough to match the three businesses at the top of Google Maps in your town. Our free <a href="/tools/google-review-calculator">Google review calculator</a> works out your number and how long it will take. There's more in <a href="/guides/how-many-google-reviews-to-rank">how many reviews you need to rank</a>.</p>
<h2>Doing it yourself or having it done</h2>
<p>Everything above is free to do yourself. The hard part is keeping it up for a year. If you'd rather not, our <a href="/services/review-generation">review generation service</a> texts past customers, asks after every job and replies to every review, from {{PRICE:from}} with no contract.</p>`,
    faq: [
      ["How can I get Google reviews fast?", "Text your direct Google review link to every customer from the last year or two, then send one reminder a few days later. Past customers are the quickest source because you already have their numbers and most were never asked."],
      ["How do I get more Google reviews for free?", "Copy your review link from Google Business Profile and text or email it yourself to every customer. It costs nothing but time. Software only saves you from having to remember."],
      ["Is it OK to ask customers for Google reviews?", "Yes. Google allows you to ask for honest reviews. You can't offer anything in return, ask only the customers you expect to be happy, or tell them what to write."],
      ["Can I buy Google reviews?", "No. Paid reviews break Google's policy, are removed when found, and can get your profile restricted."],
      ["What is the best way to ask for a Google review?", "A short text the same day as the job, from a real person, with a direct review link. Email works as a backup."],
    ],
  },

  {
    slug: "ask-past-customers-for-google-reviews",
    path: "/guides/ask-past-customers-for-google-reviews",
    title: "How to Ask Past Customers for Google Reviews (Templates)",
    description: "Copy-ready Google review request templates for texting and emailing past customers, plus a 7-day plan, how to handle replies and the rules to follow.",
    h1: "How to ask past customers for Google reviews (with text and email templates)",
    lede: "To ask past customers for a Google review, text each one a short, personal message with their name, the job you did and your direct review link, about 15 a day, then send one reminder three days later. Below are copy-ready text and email templates and a 7-day plan, message by message.",
    eyebrow: "Past-customer reviews", readMinutes: 7, article: { date: DATE, updated: "2026-11-30" },
    ctaTitle: "Want us to run this campaign for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> export your customers from the last 12 to 24 months, text them in small batches of about 15 a day with your direct review link, use their name and the job you did, send one reminder after three days, and reply to everyone.</p></div>
<h2>Why past customers work so well</h2>
<p>A new customer has to be won first. A past customer already knows you. They let you into their house, the problem got fixed and they paid. Nobody asked, so they never wrote about it.</p>
<p>In ${SURVEY}, 78% said a business had asked them for a review in the past year and 65% wrote one after being asked. That's what people say in a survey, so expect less from a list of older customers.</p>
<h2>What to expect from 15 texts</h2>
<p>When the work was good, we've found 15 texts to recent past customers can bring in around 5 to 7 reviews. It isn't a promise. What changes the number:</p>
<table>
<tr><th>Helps</th><th>Hurts</th></tr>
<tr><td>Job was in the last few months</td><td>Job was three years ago</td></tr>
<tr><td>Text names the actual job</td><td>Generic "valued customer" message</td></tr>
<tr><td>Comes from the owner or tech they met</td><td>Comes from an unknown number with no name</td></tr>
<tr><td>Direct link to the review box</td><td>Link to your home page</td></tr>
<tr><td>You did good work and cleaned up</td><td>They had a problem nobody fixed</td></tr>
</table>
<p>Do it a few weeks in a row and a list of a few hundred past customers can change how your profile looks next to the competition. <a href="/results/presidential-roofing">Here's a roofer who went from 27 to 43 reviews in 20 days.</a></p>
<h2>Step 1: pull the list</h2>
<p>Export customers from the last 12 to 24 months out of your CRM, field-service app or invoicing software. If there's no software, go through your phone and your paid invoices. You need a first name, a mobile number and what you did for them. Not sure where to keep it? See <a href="/guides/how-to-keep-track-of-customers">how to keep track of customers</a>.</p>
<p>Start with the most recent and work backwards. Keep everyone on the list, including the jobs that had a hiccup. Leaving out people you think are unhappy is review gating, which Google doesn't allow.</p>
<h2>Step 2: check the texting rules</h2>
<p>US texting rules care about consent, and having someone's number isn't always the same as permission to text them. Before you send:</p>
<ul>
<li>Text customers who gave you their number in the course of doing business with you, and leave out anyone who has asked you not to.</li>
<li>Say who you are, keep it about the job you did, and don't add a promotion.</li>
<li>Make it easy to opt out, and stop right away if someone does.</li>
<li>If you send through software, your business number needs to be registered with the carriers (called 10DLC), or messages get blocked.</li>
</ul>
<p>Rules differ by state and keep changing, so check with your texting provider or a lawyer if you're unsure. Email is the safer choice for anyone you have doubts about.</p>
<h2>Step 3: send the first message</h2>
<blockquote class="callout"><p>Hi Mark, it's Luis from Summit Roofing. We replaced the shingles on your garage back in August. I'm trying to get more reviews on Google so people can find us. Would you mind leaving an honest one? It takes a minute: [link]. Reply STOP and I won't text again.</p></blockquote>
<p>Why it works: their name, your name, the actual job, one honest reason and one link. Send about 15 a day. Small batches let you answer every reply yourself and keep new reviews coming in over several weeks.</p>
<h2>Step 4: handle the replies</h2>
<ul>
<li><strong>"Sure, will do!"</strong> Say thanks. Nothing else.</li>
<li><strong>"How do I do it?"</strong> "Tap the link, pick the stars, write a line about the job. Needs a Google account. Thank you!"</li>
<li><strong>"Actually, it's leaking again."</strong> This is the best text you'll get all week. Call them today and fix it. You keep the customer and find a problem before it's public.</li>
<li><strong>No answer.</strong> One reminder after three days, then leave them alone.</li>
</ul>
<h2>Step 5: the reminder</h2>
<blockquote class="callout"><p>Hi Mark, Luis again. No pressure at all. If you get a minute, here's that review link: [link]. Either way, thanks for hiring us.</p></blockquote>
<h2>Google review request templates you can copy</h2>
<p>Swap in the customer's first name, your name, the job and your direct review link. Keep it to one link and no offer of any kind.</p>
<h3>Text: past customer from a few months ago</h3>
<blockquote class="callout"><p>Hi [Name], it's [Your name] from [Company]. We [job] at your place in [month]. Hope it's still working great. Would you mind leaving us an honest Google review? It really helps a small business: [link]. Reply STOP to opt out.</p></blockquote>
<h3>Text: job finished today</h3>
<blockquote class="callout"><p>Hi [Name], thanks for having us out today, it's [Your name] from [Company]. If you have a minute, an honest Google review helps other people in [town] find us: [link]</p></blockquote>
<h3>Text: a job that had a problem you fixed</h3>
<blockquote class="callout"><p>Hi [Name], it's [Your name] from [Company]. Thanks for your patience while we sorted out the [issue]. If you're happy with how it turned out, we'd be grateful for an honest Google review: [link]</p></blockquote>
<p>Send this one to the customer too. Asking everyone the same way, including people who had a bumpy job, keeps you on the right side of <a href="/guides/is-review-gating-allowed">Google's rule against review gating</a>.</p>
<h3>Email: Google review request</h3>
<blockquote class="callout"><p><strong>Subject:</strong> Quick favor from [Company]?<br>Hi [Name],<br>Thanks again for choosing us for your [job] in [month]. We're a small local company and most of our new customers find us on Google. If you have a minute, would you leave an honest review about your experience? Here's the direct link: [link]<br>Thank you,<br>[Your name], [Company], [phone]</p></blockquote>
<p>Email works best for customers without a mobile number on file, or anyone you're not sure you have permission to text. More versions by trade are in our free <a href="/tools/review-request-templates">review request templates</a> and <a href="/tools/contractor-text-templates">contractor text templates</a>. To make the link, use the <a href="/tools/google-review-link-generator">Google review link generator</a>.</p>
<h2>What not to put in a review request</h2>
<ul>
<li><strong>Any reward.</strong> No discount, raffle or gift card, even "for an honest review". See <a href="/guides/can-you-incentivize-google-reviews">can you incentivize Google reviews</a>.</li>
<li><strong>"Leave us 5 stars."</strong> Ask for an honest review, not a rating.</li>
<li><strong>A "were you happy?" question first.</strong> Sending only the yes-answers to Google is review gating.</li>
<li><strong>Words for them to use</strong>, such as a tech's name or a phrase to include.</li>
</ul>
<h2>The 7-day plan</h2>
<ol>
<li><strong>Day 1:</strong> export the list, copy your review link, write your message.</li>
<li><strong>Day 2:</strong> text the 15 most recent customers.</li>
<li><strong>Day 3:</strong> text 15 more. Reply to every review that came in.</li>
<li><strong>Day 4:</strong> text 15 more.</li>
<li><strong>Day 5:</strong> remind the day 2 group. Text 15 more.</li>
<li><strong>Day 6:</strong> remind the day 3 group.</li>
<li><strong>Day 7:</strong> count the new reviews, then set up a request after every new job so you never have to catch up again.</li>
</ol>
<h2>Three mistakes that cost you reviews</h2>
<ol>
<li><strong>Offering something.</strong> "$10 off for a review" breaks ${POLICY}.</li>
<li><strong>Blasting the whole list in one go.</strong> You can't answer 400 replies, and spammy-looking sends get filtered by the carriers.</li>
<li><strong>Stopping after the list is done.</strong> Homeowners look at recent reviews. Keep asking after every job. See <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a>.</li>
</ol>
<h2>Or we do it for you</h2>
<p>We import your customers, write the messages with a photo of you or your crew, send them in batches, reply to every review and keep it going after each job. It's the core of our <a href="/services/review-generation">review generation service</a>, from {{PRICE:from}}.</p>`,
    faq: [
      ["How do you politely ask a past customer for a review?", "Use their name, remind them of the job, say why it helps and give one direct link. For example: Hi Mark, it's Luis from Summit Roofing. We replaced the shingles on your garage in August. Would you mind leaving an honest Google review? It takes a minute: [link]."],
      ["How far back should I go?", "Start with the last 12 months and work back to about two years. Older customers are less likely to remember the details."],
      ["Is it legal to text past customers for reviews?", "It depends on consent and your state. Text people who gave you their number while doing business with you, identify yourself, skip promotions and honor opt-outs. Ask your texting provider or a lawyer if you're unsure."],
      ["Should I text or email past customers?", "Text usually gets a faster response from home-service customers. Use email for anyone without a mobile number or whose permission to be texted is unclear."],
      ["How many reviews can I expect?", "From about 15 recent past customers, we've found around 5 to 7 reviews is possible when the work was good. Older lists and generic messages bring in fewer."],
      ["What is a good Google review request text template?", "Hi [Name], it's [Your name] from [Company]. We [job] at your place in [month]. Would you mind leaving an honest Google review? It really helps a small business: [link]. Reply STOP to opt out. Keep it personal, name the job, and include one direct link."],
      ["What should a Google review request email say?", "Use a short subject like Quick favor from [Company]?, thank them for the specific job, say that most new customers find you on Google, and give one direct review link. Sign it with a real name and phone number."],
      ["Can I ask for a review if I don't have a customer's mobile number?", "Yes. Email them the same request with your direct review link, or print the link as a QR code on the next invoice or a review card."],
    ],
  },

  {
    slug: "google-reviews-not-showing-up",
    path: "/guides/google-reviews-not-showing-up",
    title: "Google Reviews Not Showing Up? 12 Causes and Owner Fixes",
    description: "Google reviews not showing up on your business profile? 12 causes, how to tell a filter from a bug or a restriction, recent Google glitches and what to fix.",
    h1: "Google reviews not showing up on your business profile? 12 causes and fixes for owners",
    lede: "Google reviews usually don't show up for one of two reasons: Google is still checking them (it says that can take a few days), or it removed them for breaking its review policy, which it says it won't undo. Less often it's a Google bug or a restriction on your profile. This guide is for business owners: how to tell which one hit you, and what you can actually fix.",
    eyebrow: "Missing reviews", readMinutes: 13, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want us to look at your profile?",
    content: `
<div class="callout"><p><strong>Short version:</strong> wait a few days first. If the review still isn't there, check that the customer reviewed the right profile, then look at how you ask for reviews: rewards, asking only happy customers, staff quotas and sudden bursts of reviews are the usual reasons Google removes them. If you think a genuine review was removed by mistake, contact Google Business Profile support. Removed-for-policy reviews don't come back, so the real fix is a steady, rule-following way to ask.</p></div>
<p><strong>Not the business owner?</strong> If you're a customer and the review you wrote isn't showing, read <a href="/guides/why-is-my-google-review-not-showing">why is my Google review not showing</a>. If you just can't see a business's reviews on your phone or computer, see <a href="/guides/cant-see-google-reviews">can't see Google reviews</a>. The rest of this page is for owners whose own profile is missing reviews.</p>
<h2>Why are my Google reviews not showing up? The quick answer</h2>
<p>When reviews for your business aren't showing on Google, it's almost always one of three things:</p>
<ul>
<li><strong>Still being checked.</strong> Google screens every review before it goes live, and says this might take a few days. New reviews from a busy week can trickle in.</li>
<li><strong>Removed or filtered.</strong> Google's policy checks or spam filter took it down. Rewards, reviews from staff or family, asking only happy customers and sudden bursts of reviews are the usual triggers.</li>
<li><strong>Not on your profile at all.</strong> The customer reviewed a duplicate listing, an old address or a similarly named company, or Google has switched reviews off for your profile or category for now.</li>
</ul>
<p>The table below helps you work out which one you're dealing with.</p>
<div class="review-check" role="img" aria-label="A 60-second check for a missing Google review. Question 1: is it less than 5 days old? If yes, it is probably still being checked, so wait. Question 2: can the customer see it in their own Google Maps contributions? If yes but nobody else can, it is held or filtered. Question 3: does their screenshot show your business name? If not, it went to another profile, so send your review link. Otherwise it was removed: check how you ask, and contact support only if you think a real review was removed by mistake.">
<p class="review-check-title">The 60-second check for a missing review</p>
<ol class="review-check-steps">
<li><span class="review-check-q">Is it less than 5 days old?</span><span class="review-check-a is-wait">Yes: still being checked. Wait.</span></li>
<li><span class="review-check-q">Can the customer see it in their own Google Maps contributions?</span><span class="review-check-a is-wait">Yes, but nobody else can: held or filtered. Give it a few more days.</span></li>
<li><span class="review-check-q">Does their screenshot show your exact business name?</span><span class="review-check-a is-fix">No: it went to another profile. Send your review link.</span></li>
<li><span class="review-check-q">None of the above?</span><span class="review-check-a is-stop">It was removed. Check how you ask (reasons 7 to 12). Contact support only if a real review was removed by mistake.</span></li>
</ol>
</div>
<h2>First: which problem do you have?</h2>
<p>"Not showing up" means different things. Find your situation, then jump to the reasons that fit.</p>
<table>
<tr><th>What you see</th><th>Most likely cause</th><th>Start with</th></tr>
<tr><td>One customer says they posted, but you can't see it</td><td>Still being checked, posted on the wrong profile, or filtered</td><td>Reasons 1, 3 and 6</td></tr>
<tr><td>Your review count dropped overnight</td><td>Google removed reviews for a policy reason or as suspected spam</td><td>Reasons 7 to 12</td></tr>
<tr><td>A batch of new reviews never appeared</td><td>Too many requests sent at once, or the requests broke a rule</td><td>Reasons 9 and 10</td></tr>
<tr><td>No reviews show on your profile at all</td><td>Reviews switched off for now, a merge, or a recent reinstatement</td><td>Reasons 2, 4 and 5</td></tr>
<tr><td>Reviews show in the app but your stars or count don't show in Search</td><td>A display or caching difference between Maps and Search</td><td><a href="/guides/google-review-stars-not-showing">Google review stars not showing</a></td></tr>
<tr><td>A bad review you think is fake is still there</td><td>It doesn't break policy in Google's eyes, or your report is still pending</td><td><a href="#what-about-fake-or-unfair-bad-reviews">Fake or unfair reviews</a></td></tr>
</table>
<h2>Why a customer's Google review isn't showing up on your profile yet</h2>
<p>Google's help page <a href="https://support.google.com/business/answer/10313341" rel="noopener">About missing or delayed reviews</a> lists these reasons. None of them means you did something wrong.</p>
<ol>
<li><strong>It's still being checked.</strong> Google checks every review against its policy before it shows. Google says this might take a few days.</li>
<li><strong>Two profiles were merged.</strong> After a merge, Google says it might take a few days for reviews from both profiles to show on Search and Maps.</li>
<li><strong>The customer's phone or app is out of date.</strong> Google says people on older phones or software can have trouble posting. Ask them to update Google Maps and try again.</li>
<li><strong>Google switched reviews off for now.</strong> Google says it may temporarily turn off reviews for certain profiles or whole business categories, to protect business owners. You can't change this; it lifts on Google's side.</li>
<li><strong>Your profile was just reinstated.</strong> Google says reviews are sometimes removed after a profile comes back from a suspension, and to contact support if that happens. If your profile is suspended right now, fix that first: <a href="/guides/google-business-profile-suspended">how to fix a suspended Google Business Profile</a>.</li>
<li><strong>The customer reviewed the wrong profile.</strong> This one isn't on Google's list, but we see it often: an old listing from a previous address, a duplicate someone created, or a similarly named company nearby. Ask the customer for a screenshot of the review with the business name showing. If it's a duplicate of yours, sorting that out is a Business Profile job: see <a href="/services/google-business-profile">Google Business Profile management</a>.</li>
</ol>
<h2>Why Google removed reviews you already had</h2>
<p>These come from <a href="https://support.google.com/contributionpolicy/answer/7400114" rel="noopener">Google's prohibited and restricted content policy</a>. Google says reviews removed for breaking policy won't be restored, so these are the ones to prevent.</p>
<ol start="7">
<li><strong>Something was offered for it.</strong> A discount, a free service, a gift card or a raffle entry in exchange for a review. Google removes reviews posted because of an incentive.</li>
<li><strong>The reviewer is too close to you.</strong> Google treats reviews from current or former employees, contractors, family and competitors as a conflict of interest and removes them. Your brother-in-law's five stars won't last.</li>
<li><strong>The asking was steered.</strong> Google doesn't allow asking only happy customers (often called review gating), discouraging bad reviews, giving staff a review quota, or asking people to include specific content such as a tech's name. Many "happy? leave a review; unhappy? tell us first" tools work exactly like that.</li>
<li><strong>Too many reviews arrived too fast.</strong> Google's policy lists unusual volumes or patterns of reviews as manipulation. Texting your whole customer list on one afternoon can look like that to a filter, even if every review is real.</li>
<li><strong>The spam filter made a mistake.</strong> <a href="https://support.google.com/business/answer/4596773" rel="noopener">Google says</a> its automated spam detection may occasionally remove real reviews. This is the one case where contacting support can help.</li>
<li><strong>Google put a restriction on your profile.</strong> When Google sees suspicious review activity on a profile, ${RESTRICT("its help page on review restrictions")} says it can block new reviews for a set time, unpublish existing reviews and show a warning on your profile that fake reviews were removed. Google says it emails the owner first, and you can appeal. If you got that email, read it before you do anything else.</li>
</ol>
<h2>Filtered, removed, a Google bug or a restriction? How to tell</h2>
<p>These four look the same from your side (reviews you expected aren't there), but the fix is different for each.</p>
<table>
<thead><tr><th>What it is</th><th>What you'll notice</th><th>Comes back?</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Held or filtered</td><td>The customer can see their review in their own contributions; nobody else can</td><td>Sometimes, after Google's check</td><td>Wait 3 to 5 days, then check how you ask</td></tr>
<tr><td>Removed for policy</td><td>Gone for everyone, including the reviewer, often several at once</td><td>No, Google says it won't restore them</td><td>Fix how you ask, then keep asking every customer</td></tr>
<tr><td>A Google bug</td><td>Many businesses report the same problem on the same day; counts drop or show wrong</td><td>Usually, once Google fixes it</td><td>Check the Help Community, wait, and don't ask customers to repost</td></tr>
<tr><td>A restriction on your profile</td><td>An email from Google, a warning banner on your profile, no new reviews posting at all</td><td>New reviews resume when the restriction ends; you can appeal</td><td>Read Google's email, appeal if you think it's wrong, stop any risky asking</td></tr>
</tbody>
</table>
<h2>Recent Google review problems, 2025 to 2026</h2>
<p>Sometimes it really isn't you. These are the reported cases we track, newest first. If your problem started on one of these dates, wait before you change anything.</p>
<table>
<thead><tr><th>When</th><th>What happened</th><th>Source</th></tr></thead>
<tbody>
<tr><td>November 26, 2026</td><td>Some local pack results showed "No reviews" or no stars for businesses whose full listing still showed them (one example: 83 reviews at 4.7). No statement from Google at the time of the report.</td><td>${SER_PACK("Search Engine Roundtable")}</td></tr>
<tr><td>July 3, 2026</td><td>Owners reported reviews vanishing in bulk, tied to review blocks. One business went from about 4,651 reviews to 63 in about a day. Google said it would restore reviews that were removed by mistake, and later called the issue resolved.</td><td>${SER_VANISH("Search Engine Roundtable")}</td></tr>
<tr><td>April 16, 2026</td><td>Google said that when a profile gets a spike of spam reviews, Maps now removes them, pauses new reviews for a while, alerts the owner and shows customers a banner. It also said it blocked or removed more than 292 million policy-breaking reviews in 2025.</td><td>${G_PROTECT("Google")}</td></tr>
<tr><td>February 2025</td><td>A bug cut the review counts shown on some profiles.</td><td>${ROYA("Roya")}</td></tr>
</tbody>
</table>
<p>A pause after a spam attack is meant to protect you, but it also stops real customers from posting. If your profile has a pause banner, hold off on review requests until it lifts, so customers don't hit a wall.</p>
<h2>Are your reviews missing for everyone, or only for you?</h2>
<p>Before you contact anyone, check what other people see. Open your profile in a private browser window, signed out, and on a phone that isn't yours. Then compare:</p>
<ul>
<li><strong>Missing for you, visible to others:</strong> usually a signed-in or cached view. Check again tomorrow.</li>
<li><strong>Visible to the customer who wrote it, missing for everyone else:</strong> it's still being checked or it was filtered. Give it three to five days.</li>
<li><strong>Missing for everyone, including the reviewer:</strong> it was removed, or it was posted on another listing.</li>
<li><strong>Lots of businesses reporting missing reviews on the same day:</strong> it's on Google's side. Look in the <a href="https://support.google.com/business/community" rel="noopener">Google Business Profile Help Community</a> for other owners reporting the same thing, and wait rather than asking customers to post again.</li>
</ul>
<h2>What to do, step by step</h2>
<ol>
<li><strong>Wait three to five days.</strong> Don't ask the customer to post again and again. Repeat posts from one account can look like spam.</li>
<li><strong>Ask the customer to check their own Google Maps.</strong> In the Maps app they can open their profile, then their contributions, and see the review. If they can see it and you can't, it's being held or was filtered.</li>
<li><strong>Confirm the business name in their screenshot.</strong> If it's the wrong profile, send them your correct review link (in your Business Profile, choose <em>Ask for reviews</em>).</li>
<li><strong>Look honestly at how you ask.</strong> Stop any reward, any happy-customers-only filter and any staff quota. These cost you more reviews than they ever bring in.</li>
<li><strong>Contact Google Business Profile support</strong> through the <a href="https://support.google.com/business/gethelp" rel="noopener">Business Profile help contact page</a> if you believe genuine reviews were removed. Have ready: your profile link, the reviewer's name as it appears on Google, the date they posted, a screenshot, and any earlier case ID. Expect to wait, and keep a note of each case.</li>
</ol>
<h2>What to text a customer whose review vanished</h2>
<p>Customers notice when their review disappears, and some think you deleted it. A short, honest text keeps the relationship and doesn't pressure them to post again:</p>
<div class="callout"><p>"Hi Dana, thanks again for the review you left us. Google sometimes holds or removes reviews while it checks them, and yours isn't showing right now. That's on Google's side, not something we did. No need to do anything. We really appreciated you taking the time. – Rick"</p></div>
<p>Don't ask them to post it again the same day, and don't send a reworded version for them to paste. Repeat posts and scripted wording are both things Google's filters look for. If it still isn't there after a week and they offer to try again, send your direct review link once.</p>
<h2>How to keep it from happening again</h2>
<p>The businesses that rarely lose reviews all ask the same boring way:</p>
<ul>
<li><strong>Ask every customer</strong>, with the same neutral message and the same link. No screening for happy ones.</li>
<li><strong>Ask as jobs finish</strong>, a few a day, not hundreds in one go. A steady flow also keeps your newest review recent, which customers notice: in ${SURVEY}, 74% said they only consider reviews from the last 3 months.</li>
<li><strong>Let people post from their own phone</strong>, at home, in their own words. Don't hand them your tablet in the driveway.</li>
<li><strong>Never reward a review</strong>, and don't run review contests between techs.</li>
<li><strong>Reply to every review</strong>, good and bad, within a few days.</li>
</ul>
<p>If you want copy-ready texts and timing by job type, see <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a> and <a href="/guides/ask-past-customers-for-google-reviews">how to ask past customers for reviews</a> without sending them all at once.</p>
<h2>What about fake or unfair bad reviews?</h2>
<p>You can <a href="https://support.google.com/business/answer/4596773" rel="noopener">report a review</a> only if it breaks Google's policy: spam, a conflict of interest, off-topic content, harassment and so on. Disagreeing with it isn't enough. Google says checking a report typically takes several days, and you can appeal once if it's turned down. While you wait, post a short, calm reply that a future customer would respect. The fastest way to soften one bad review is several good, recent ones above it.</p>
<h2>When to get help</h2>
<p>If reviews keep vanishing, or your profile has been suspended, unverified or merged and you're not sure what's left, a second pair of eyes saves weeks. Our <a href="/free-google-maps-audit">free Google Maps audit</a> shows how your profile and reviews compare with the businesses winning calls in your area. If you'd rather hand it off, our <a href="/services/review-generation">review generation service</a> sends a request after every finished job, to Google only, the same way to every customer. Packages start at {{PRICE:from}} with no contract: <a href="/pricing">see pricing</a>.</p>`,
    faq: [
      ["Why are my Google reviews not showing up?", "Usually one of two things: Google is still checking a new review (it says that can take a few days), or it removed the review for breaking its review policy. Less often, the whole profile is suspended, merged with a duplicate, or you're looking at a different listing. The 60-second check on this page tells you which."],
      ["How do I get my Google reviews to show up again?", "If a review is still being checked, wait a few days. If Google removed it for a policy reason, Google says it won't put it back, so the fix is getting new reviews the right way: ask every customer the same way, right after the job, with no incentives and no filter. If your whole profile lost its reviews, check whether it was suspended or merged, and fix that first."],
      ["How long does it take for a Google review to show up?", "Often it's quick, but Google says its policy checks might take a few days. If it still isn't there after about five days, it was probably filtered or posted on another profile."],
      ["Why are my Google reviews disappearing?", "Usually because Google removed them for breaking its policy, such as incentives, reviews from employees or family, asking only happy customers, or an unusual burst of reviews, or because its spam filter caught real reviews by mistake."],
      ["Can I get a removed Google review back?", "Google says reviews removed for policy violations won't be restored. If you believe the spam filter removed a genuine review by mistake, contact Google Business Profile support with the reviewer's name, the date and a screenshot."],
      ["Why can a customer see their review but I can't?", "It's probably still being checked or has been filtered. Wait a few days. If it still doesn't show for anyone else, contact support."],
      ["Why can't I see any reviews on my Google Business Profile?", "Google says it may temporarily turn off reviews for some profiles or business categories, and reviews can take a few days to show after a profile merge or reinstatement. If none of those apply, contact Business Profile support."],
      ["Can sending too many review requests at once get reviews removed?", "It can. Google's policy lists unusual volumes or patterns of reviews as manipulation. Sending requests as jobs finish, a few a day, is safer than texting your whole list in one afternoon."],
      ["Does Google remove reviews if I offer a discount?", "Yes. Google doesn't allow payments, discounts or free services in exchange for a review, and removes reviews posted because of one."],
      ["Why are my Google reviews not showing up for my customers?", "Check your profile signed out, in a private window, on another phone. If the reviews are missing for everyone, they were removed or posted on another listing. If only some people can't see them, it's usually a display or caching difference that clears on its own."],
      ["Why did my Google review count drop overnight?", "Either Google removed reviews it decided broke its policy, your profile got a restriction after suspicious activity, or a Google bug hit many businesses at once. In July 2026, for example, owners reported mass review losses that Google said it would restore. Check whether other owners report the same thing before you change anything."],
      ["How do I appeal a Google review restriction?", "Google says it emails the owner when it restricts reviews on a profile, and that you can appeal. Follow the link in that email or go through Business Profile support, and explain how you ask for reviews. Stop anything risky, like incentives or asking only happy customers, before you appeal."],
      ["What should I tell a customer whose Google review disappeared?", "Thank them, explain that Google sometimes holds or removes reviews while it checks them, and tell them there's nothing they need to do. Don't ask them to repost right away or give them wording to paste."],
      ["I left a review for a business and it isn't showing. Is this page for me?", "This page is for business owners. If you're the customer who wrote the review, our guide on why your Google review is not showing covers the reviewer's side: your account, policy filters and how to check your own contributions."],
    ],
  },

  {
    slug: "google-review-qr-code-and-nfc-cards",
    path: "/guides/google-review-qr-code-and-nfc-cards",
    title: "Google Review QR Codes and NFC Cards: How to Set Them Up",
    description: "How to make a free Google review QR code, when a tap-to-review NFC card is worth it, what to print on it, and how crews should hand it over.",
    h1: "Google review QR codes and NFC cards: how to set them up",
    lede: "A card your crew hands over can put a customer on your Google review page in one tap. Here's how to make one for free, when the tap version is worth it, and how to use it without breaking Google's rules.",
    eyebrow: "Review cards", readMinutes: 3, article: { date: DATE },
    ctaTitle: "Want custom review cards with your logo, free?",
    content: `
<div class="callout"><p><strong>Short version:</strong> Google gives you a review link and QR code for free in your Business Profile. Print the QR code on a card (our free <a href="/tools/google-review-link-generator">review link and QR code generator</a> makes a ready-to-print review card), or put the same link on an NFC card customers tap with their phone. Hand it over after the job and follow up by text.</p></div>
<h2>How to make a free Google review QR code</h2>
<ol>
<li>Sign in to the Google account that manages your Business Profile.</li>
<li>Search your business name on Google and choose <em>Ask for reviews</em>.</li>
<li>Copy the link, or download the QR code Google shows you.</li>
<li>Test it on an iPhone and an Android phone before you print anything.</li>
</ol>
<p>You don't need to pay a QR generator. If one gives you a "dynamic" code, remember that it stops working if you stop paying.</p>
<h2>QR code or NFC card?</h2>
<table>
<tr><th></th><th>QR code</th><th>NFC card</th></tr>
<tr><td>How it works</td><td>Customer opens the camera and scans</td><td>Customer taps the card with their phone</td></tr>
<tr><td>Cost</td><td>Free to make, plus printing</td><td>Costs more per card</td></tr>
<tr><td>Phones</td><td>Any phone with a camera</td><td>Most newer phones; NFC may need to be on</td></tr>
<tr><td>Best for</td><td>Invoices, door hangers, stickers, trucks</td><td>Crews who hand it over in person</td></tr>
</table>
<p>The best cards have both: tap if it works, scan if it doesn't.</p>
<h2>What to put on the card</h2>
<ul>
<li>Your logo and phone number. It's also a business card.</li>
<li>One line: "How did we do? Tap or scan to leave a Google review."</li>
<li>The QR code, large enough to scan at arm's length.</li>
</ul>
<p>Leave off five gold stars, "leave us 5 stars" and any reward. Ask for a review, not a rating.</p>
<h2>How your crew should hand it over</h2>
<p>At the end of the job, after the walkthrough: "Here's our card. If you get a chance, a Google review helps us out." Then go. Don't wait while they write it, don't hand them your phone, and don't ask them to mention anyone by name. Google's policy covers pressure, staff quotas and scripted content. See <a href="/guides/how-to-get-more-google-reviews">what gets reviews removed</a>.</p>
<h2>A card alone isn't enough</h2>
<p>Cards end up in kitchen drawers. Pair the card with a text the same day, so the link is also on their phone. Hand cards to every customer, not only the happy ones: a sudden run of reviews from hand-picked customers is the kind of pattern that gets reviews held or removed (more in <a href="/guides/google-reviews-not-showing-up">Google reviews not showing up</a>). Then go back to the people you never asked: <a href="/guides/ask-past-customers-for-google-reviews">how to ask past customers for reviews</a>.</p>
<h2>Get custom cards free</h2>
<p>Every new TableTurnerr client gets custom NFC review cards with their logo, designed and shipped free. Packages start at {{PRICE:from}}, with no contract. <a href="/pricing">See the cards and prices</a>.</p>`,
    faq: [
      ["Is a Google review QR code free?", "Yes. Google gives you a review link and QR code in your Business Profile at no cost. You only pay for printing."],
      ["Do NFC review cards work on iPhones?", "Yes on newer iPhones, and on most newer Android phones with NFC switched on. Print a QR code on the card as a backup."],
      ["Are Google review cards against Google's policy?", "No. Asking for honest reviews with a link or QR code is allowed. Rewards, pressure and asking for a specific rating are not."],
      ["Can I put a review QR code on my invoices?", "Yes. Invoices, door hangers and follow-up emails are all good places for it."],
    ],
  },
];
