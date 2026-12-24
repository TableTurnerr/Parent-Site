// Six guides written from Google Search Console queries (added 2026-11-30). Each line: slug, the queries it
// targets (impressions), and what the searcher wants.
//
// 1. handyman-marketing-company: handyman marketing 24, marketing handyman 13, handyman marketing company 8,
//    handyman marketing agency near me 7, handyman email marketing services 6, best handyman marketing agency 5,
//    handyman marketing firm 4, handyman seo service 4, handyman seo pricing 3, handyman advertising 3,
//    handyman business marketing (services) 2+2. Intent: a handyman owner deciding whether to hire a marketing
//    company and how to pick one without getting stuck in a bad contract.
// 2. google-maps-marketing-for-handyman: google maps marketing for handyman businesses 15, handyman google review
//    strategy 4, how to get more google reviews for handyman business 3, local seo for handyman 2. Intent: a
//    step-by-step plan to show up on Google Maps and collect reviews.
// 3. answering-service-for-contractors: answering service for roofers 9, roofing contractor ai answering service 7,
//    ai answering service for contractors 7, answering service for contractors 4, contractor answering service 3,
//    ai answering service for hvac 3, can ai answer maintenance calls 3, answering service pricing for contractors 2,
//    call screening service for contractors 2, best hvac ai answering service 1, what are the best ai answering
//    services for a handyman business 1. Intent: compare voicemail, live answering, AI and text-back, and prices.
//    2026-12-03 upgrade: Search Console Dec 1-3 showed answering service for contractors 39 @46.5, answering service
//    for roofers 23 @51, garage door answering service 28 @32, answering service for plumbers 11 @40.6, contractor
//    answering service 6 @60, answering service for roofing contractors 6 @3.5, best answering service for contractors
//    2 @20, contractor phone answering service 2. Added a plain best-service answer up top, a by-trade table linking
//    each trade's page, and FAQs for roofers, plumbers and garage door. No new outside figures.
// 4. charge-out-rate: calculate charge out rate 7, charge out rate calculator 6, handyman hourly rate calculator 4,
//    contractor hourly rate calculator 4, how much deposit can a contractor ask for 2. Intent: the formula and a
//    worked example; the calculator itself lives at /tools/hourly-rate-calculator.
// 5. jobber-automations: jobber automation 6, jobber to looker studio 5, jobber crm integration 4, jobber website
//    integration 4, jobber google sheets integration 4, jobber integration(s) 3+2, jobber google local services 2,
//    jobber automations 1+1. Intent: what Jobber automates itself and what needs Zapier, Make or another tool.
// 6. best-plumbing-websites: increase calls for plumbing and drain services 7, best plumbing website(s) 6+4,
//    plumber online visibility 5, which website companies can separate emergency plumbing calls from scheduled
//    installation estimates 4, plumber websites 3, websites for plumbers 2. Intent: what a plumbing website that
//    gets calls has, as a checklist. No real competitor sites are named or linked.
//    2026-12-05 upgrade (avg position 19.2 from Search Console): page 1 (Jobber, ServiceTitan, Wix, Housecall Pro, Angi)
//    lists example sites without stating criteria, so added a weighted 100-point scorecard, a small-shop page plan,
//    new title/lede and 3 FAQs. Only outside link added: PageSpeed Insights.
//
// Sources read 2026-11-30: getjobber.com pricing, automations, reviews and Local Services Ads pages; Jobber help
// center on review requests and request-form embeds; Make's Jobber page; Zapier's Jobber + Google Sheets page;
// Google Business Profile help (service areas, posts, reviews); Google's Q&A API changelog; Search Engine Roundtable
// on Maps Q&A (Dec 15, 2025); web.dev Core Web Vitals; IRS Topic 751 and self-employment tax page; CSLB down payment
// page; Hook Agency's 2026 cost article (updated Nov 5, 2026); Ahrefs SEO pricing survey. Answering-service prices
// (PATLive, Ruby, Smith.ai) are the figures re-checked on 2026-11-30 for /guides/answering-service-cost.
// TableTurnerr prices only via {{PRICE:<key>}} tokens; {{DEMO}} renders the AI demo line.
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Outside sources
const HOOK = (t = "Hook Agency") => A("https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/", t);
const AHREFS = (t = "Ahrefs' survey of SEO providers") => A("https://ahrefs.com/blog/seo-pricing/", t);
const ADS_TRANSPARENCY = (t = "Google's rules for agencies that run Google Ads") => A("https://support.google.com/adspolicy/answer/16489093?hl=en", t);
const GBP_ROLES = (t = "Google's owner and manager roles") => A("https://support.google.com/business/answer/3403100?hl=en", t);
const REVIEW_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
const GBP_RULES = (t = "Google Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);
const SERVICE_AREA = (t = "Google's service area help page") => A("https://support.google.com/business/answer/9157481", t);
const POSTS = (t = "Google's posts help page") => A("https://support.google.com/business/answer/7342169", t);
const SERVICES = (t = "Google's services help page") => A("https://support.google.com/business/answer/9455399?hl=en", t);
const REVIEW_LINK = (t = "a review link or QR code") => A("https://support.google.com/business/answer/3474050?hl=en", t);
const QA_API = (t = "Google shut down the Q&amp;A API on November 3, 2025") => A("https://developers.google.com/my-business/content/qanda/change-log", t);
const QA_MAPS = (t = "Search Engine Roundtable reported in December 2025") => A("https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html", t);
const PATLIVE = (t = "PATLive") => A("https://www.patlive.com/pricing/", t);
const RUBY = (t = "Ruby") => A("https://www.ruby.com/pricing/", t);
const SMITH = (t = "Smith.ai") => A("https://smith.ai/pricing", t);
const IRS_751 = (t = "IRS Topic 751") => A("https://www.irs.gov/taxtopics/tc751", t);
const IRS_SE = (t = "15.3% self-employment tax") => A("https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes", t);
const CSLB = (t = "California's contractors board") => A("https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Home_Improvement_Contracts/What_Is_A_Contract.aspx", t);
const J_PRICING = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const J_AUTO = (t = "Jobber's automations page") => A("https://www.getjobber.com/features/automations/", t);
const J_REVIEWS = (t = "Jobber Reviews") => A("https://getjobber.com/features/marketing-tools/reviews/", t);
const J_REVIEWS_HELP = (t = "Jobber's help center") => A("https://help.getjobber.com/es/articles/reviews-marketing-tools/", t);
const J_LSA = (t = "Jobber's Local Services Ads page") => A("https://getjobber.com/integrations/google-local-services-ads/", t);
const J_EMBED = (t = "Jobber's help article on request forms") => A("https://help.getjobber.com/hc/en-us/articles/360026249434", t);
const J_ZAP_SHEETS = (t = "Zapier's Jobber + Google Sheets page") => A("https://zapier.com/apps/jobber/integrations/google-sheets", t);
const J_MAKE = (t = "Make's Jobber page") => A("https://www.make.com/en/integrations/jobber", t);
const VITALS = (t = "Google's Core Web Vitals") => A("https://web.dev/articles/vitals", t);
const PSI = (t = "PageSpeed Insights") => A("https://pagespeed.web.dev/", t);

export const guidesGsc5 = [
  // 1 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "handyman-marketing-company",
    path: "/guides/handyman-marketing-company",
    title: "Handyman Marketing Company: How to Choose One (2026)",
    description: "How to pick a handyman marketing company or agency: what it should do, what handyman SEO and ads cost, contract red flags, questions to ask and when to DIY.",
    h1: "How to choose a handyman marketing company",
    lede: "A good handyman marketing company gets your phone ringing from Google: a complete Google Business Profile, steady reviews, a website with a page for each job, and every call answered. One 2026 agency price guide puts home-service SEO at $1,000 to $3,500 a month and a full retainer at $2,500 to $10,000. Before you sign, make sure you own your accounts and can leave without a penalty.",
    eyebrow: "Handyman marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to see what we'd fix first for your handyman business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> hire a handyman marketing company only if it will work on the four things that bring handyman jobs: your Google Business Profile, Google reviews, a website with job and town pages, and answering every call. Ask for prices and contract terms in writing, make sure your Google profile, ads account and domain are in your name, and avoid long contracts with auto-renewal. If you have a few hours a week, you can do much of it yourself.</p></div>

<h2>What should a handyman marketing company actually do?</h2>
<p>Handyman marketing is different from marketing a roofer or a remodeler. Jobs are small, frequent and local, and most customers find you on the Google map when something breaks. So the work that pays off is the work that makes you show up on that map, look trusted when people compare you, and catch the call when they ring. A good handyman marketing agency should cover:</p>
<ul>
<li><strong>Your Google Business Profile.</strong> The right category (Handyman/Handywoman/Handyperson), every job listed as a service, real photos, an accurate service area and regular posts. This is where "handyman near me" searches are won. See our <a href="/guides/google-maps-marketing-for-handyman">Google Maps plan for handymen</a>.</li>
<li><strong>Google reviews.</strong> A request after every job, by text, with replies to every review. Reviews decide who gets the call when three handymen sit side by side on the map.</li>
<li><strong>A website with a page per job and per main town.</strong> TV mounting, drywall repair, door repair and so on, written the way customers search. Our guide to <a href="/guides/handyman-seo-keywords">handyman SEO keywords</a> shows which phrases belong where.</li>
<li><strong>Answering every call.</strong> You're on a ladder all day. Missed-call text-back or AI answering stops the caller from trying the next name.</li>
<li><strong>Staying in touch with past customers.</strong> Handyman customers always have another list. An email or text twice a year brings repeat work without paying for a new lead.</li>
</ul>
<p>Paid ads (Google Ads or Local Services Ads) can come later, once the profile and reviews are strong enough that clicks turn into calls.</p>

<h2>How much does a handyman marketing company cost?</h2>
<p>We couldn't find reliable published prices just for handyman marketing, so these are ranges for home-service businesses in general. They come from firms that sell these services, so treat them as market quotes, not neutral averages. All were read in November 2026.</p>
<table>
<thead><tr><th>Service</th><th>Typical range</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Full-service marketing retainer</td><td>$2,500 to $10,000 a month</td><td>${HOOK()}, updated Nov 5, 2026</td></tr>
<tr><td>SEO for a home-service business</td><td>$1,000 to $3,500 a month</td><td>${HOOK()}</td></tr>
<tr><td>SEO, all industries: most common retainer</td><td>$501 to $1,000 a month</td><td>${AHREFS()}</td></tr>
<tr><td>Google Ads management</td><td>$500 to $2,500 a month, plus ad spend</td><td>${HOOK()}</td></tr>
<tr><td>Google Ads spend</td><td>About $1,000 a month at the low end, $5,000+ in competitive markets</td><td>${HOOK()}</td></tr>
<tr><td>Social media management</td><td>$500 to $2,000 a month</td><td>${HOOK()}</td></tr>
</tbody>
</table>
<p>For a solo handyman or a small crew, a $5,000 retainer rarely pays back: you'd need a lot of $200 jobs to cover it. Handyman SEO pricing at the bottom of these ranges, or a fixed package, fits most handyman businesses better. To check the maths for your own numbers, use our <a href="/tools/marketing-roi-calculator">marketing ROI calculator</a>. More detail on agency pricing models is in <a href="/guides/home-service-marketing-agency-cost">what a home-service marketing agency costs</a>.</p>

<h2>Red flags in a handyman marketing agency contract</h2>
<table>
<thead><tr><th>Red flag</th><th>Why it matters</th><th>What to ask for instead</th></tr></thead>
<tbody>
<tr><td>12-month or longer contract with auto-renewal</td><td>You keep paying even if the phone doesn't ring</td><td>Month to month, or a short first term with written cancellation steps</td></tr>
<tr><td>They "own" your Google Business Profile</td><td>If you leave, you can lose access to your listing and reviews</td><td>You as owner, the agency as manager</td></tr>
<tr><td>The website and domain are in their name</td><td>Leaving means starting again with a new site</td><td>Domain in your name, and a written buy-out price for the site</td></tr>
<tr><td>Ad spend and management fee lumped together</td><td>You can't see what Google actually charged</td><td>Separate lines on every invoice, and your Google Ads customer ID</td></tr>
<tr><td>Guaranteed first place on Google</td><td>Nobody controls Google's ranking</td><td>Clear monthly work and how calls are counted</td></tr>
<tr><td>Fake or bought reviews, or only asking happy customers</td><td>Breaks Google's rules and can get reviews removed</td><td>A request to every customer, nothing offered in return</td></tr>
<tr><td>Keywords stuffed into your business name</td><td>Can get your profile suspended</td><td>Your real business name only</td></tr>
</tbody>
</table>
<p>Two of these are backed by Google's own rules. ${GBP_ROLES()} let a manager work on your profile without being able to remove you, so there's no reason for an agency to be the owner. And ${ADS_TRANSPARENCY()} require them to disclose management fees in writing and give you your account ID on request. On reviews, ${REVIEW_POLICY()} bans paid reviews and selectively asking only happy customers.</p>

<h2>Questions to ask before you hire a handyman marketing firm</h2>
<ol>
<li>What exactly will you do each month, and what will I see in the report?</li>
<li>How do you count results: calls, booked jobs, reviews, or just "impressions"?</li>
<li>Who owns my Google Business Profile, website, domain and ads account?</li>
<li>What's the contract length, and how do I cancel? Is there a setup fee?</li>
<li>If I leave, what do I keep, and what does it cost to take the website with me?</li>
<li>How do you ask for reviews, and do you ask every customer?</li>
<li>What happens to calls I miss while I'm on a job?</li>
<li>Do you work with other handymen in my area? (If so, ask how they avoid competing for the same searches.)</li>
<li>Can I talk to the person doing the work, not just a salesperson?</li>
</ol>
<p>For a side-by-side look at well-known home-service agencies, published prices and contract terms, see <a href="/guides/home-service-marketing-companies-compared">home service marketing agencies compared on price and contract</a>. Already stuck with one? Check your contract for the notice period and get your logins before you give notice.</p>

<h2>What about handyman email marketing services?</h2>
<p>Email and text to past customers is the cheapest handyman marketing there is, because you already paid to win those customers once. You don't need a separate email agency for it. Two or three messages a year work well: a spring "anything on your list?" note, a fall prep reminder before the holidays, and a thank-you with a referral ask. Keep them short, from your name, with a phone number and a reply option. If you text customers from a business number, carriers require registration first; ask whoever runs your texting to handle A2P 10DLC registration.</p>

<h2>Handyman advertising: when to pay for ads</h2>
<p>Paid handyman advertising works best after the basics are in place. If your profile has few reviews or your site has no job pages, ads buy clicks that don't turn into calls. Once you have steady reviews and fast call answering, Google Local Services Ads or Google Ads can fill gaps in slow weeks. Start small, track calls from each source, and keep ads that bring booked jobs at a cost per job you're happy with.</p>

<h2>Can you do handyman marketing yourself?</h2>
<p>Yes, if you can give it a few hours a week. The free and low-cost parts are the ones that matter most: fill out your Google profile, ask every customer for a review, reply to every review, post job photos, and text past customers twice a year. Our <a href="/guides/handyman-marketing-ideas">handyman marketing ideas</a> list starts with the free ones. A company makes sense when you'd rather spend those hours on paid jobs, or when you've tried and the work keeps slipping in busy weeks.</p>

<h2>How we do handyman marketing</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses, and when you call you talk to an owner. For handymen we manage your Google Business Profile (you own it, we manage it), build and run a website with job and town pages, ask every customer for a Google review and reply to reviews, text back missed calls, and on higher packages answer calls with AI and run campaigns to past customers. We sell ${"{{PRICE:plans}}"}. No long contract. If you cancel, you can buy your website for a one-time fee; the CRM and automations stay with us, and we tell you that up front.</p>
<p>See <a href="/marketing/handyman">handyman marketing</a> for what's included, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you show up today and what to fix first. Prices are on our <a href="/pricing">pricing page</a>.</p>
`,
    faq: [
      ["What does a handyman marketing company do?", "It should manage your Google Business Profile, get you steady Google reviews, build a website with a page for each job and main town, make sure calls get answered, and keep you in touch with past customers. Ads come later, once those basics bring calls."],
      ["How much does handyman marketing cost?", "Ranges published for home-service businesses in November 2026 were about $1,000 to $3,500 a month for SEO and $2,500 to $10,000 a month for a full-service retainer, with ad spend on top. Most solo handymen and small crews do better with a smaller fixed package."],
      ["How do I find the best handyman marketing agency near me?", "Being nearby matters less than how they work. Ask what they do each month, how they count calls and booked jobs, who owns your Google profile and website, and how you cancel. Pick the one that answers in writing and lets you leave without a penalty."],
      ["What are red flags in a marketing contract?", "Long contracts that auto-renew, the agency owning your Google profile or domain, ad spend mixed into one fee, guaranteed rankings, keyword-stuffed business names, and any talk of buying reviews or only asking happy customers."],
      ["Is handyman SEO worth it?", "Usually, if it's focused on your Google Business Profile, reviews and pages for your best-paying jobs. Handyman searches are local and specific, so a few strong job and town pages often beat a big monthly retainer."],
      ["Can I market my handyman business myself?", "Yes. Fill out your Google profile, ask every customer for a review, reply to reviews, post job photos and text past customers twice a year. Hire help when you'd rather spend those hours on paid work."],
    ],
  },

  // 2 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "google-maps-marketing-for-handyman",
    path: "/guides/google-maps-marketing-for-handyman",
    title: "Google Maps Marketing for Handyman Businesses: 9 Steps",
    description: "A step-by-step Google Maps plan for handymen: category, services, service area, photos, posts, a Google review strategy that works and what to stop doing.",
    h1: "Google Maps marketing for handyman businesses, step by step",
    lede: "Google Maps marketing for a handyman means making your Google Business Profile the best answer on the map: verified, with the Handyman/Handywoman/Handyperson category, every job listed as a service, an honest service area, real photos and a steady flow of Google reviews. Google ranks local results on relevance, distance and prominence, and you control the first and last. Here's the plan, in order.",
    eyebrow: "Google Maps for handymen", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to run your Google Maps plan?",
    content: `
<div class="callout"><p><strong>Short version:</strong> get verified, pick Handyman/Handywoman/Handyperson as your primary category, list every job as a service, set up to 20 service areas within about two hours' drive, add real job photos every month, post weekly, and ask every customer for a Google review the day the job is done. Never put keywords in your business name and never buy reviews.</p></div>

<h2>How does Google Maps decide which handyman shows first?</h2>
<p>${RANK()} local results are based mainly on three things: relevance (how well your profile matches the search), distance (how far you are from the searcher) and prominence (how well known you are, which includes reviews and ratings). You can't move your shop closer to every customer. You can make your profile the most relevant and the most trusted. That's all local SEO for a handyman really is: the steps below, done every month.</p>

<h2>Step 1: Get verified</h2>
<p>An unverified profile doesn't show up properly on the map, so nothing else matters until this is done. Google may ask for a video, a phone or email code, or a postcard, and it often rejects the first try. Our guide on <a href="/guides/how-to-verify-google-business-profile">how to verify a Google Business Profile</a> covers each method. Stuck? <strong>Get verified for free in under 3 days:</strong> call us and we'll walk you through it at no cost. Cooling Comfort, an HVAC company in Inglewood, was stuck unverified for months and was <a href="/results/cooling-comfort">verified 3 days after one free call</a>.</p>

<h2>Step 2: Pick the right category</h2>
<p>Your primary category tells Google what kind of business you are, so it matters a lot for relevance. In the US, Google's category list shows it as "Handyman/Handywoman/Handyperson" (check the exact wording in your own profile's category box, since it can differ). Add secondary categories only for trades you really do a lot of and that exist in Google's list, and skip anything that just sounds like a keyword. </p>

<h2>Step 3: List every job as a service</h2>
<p>Customers search the job, not the word "handyman". Add each job you do as a service: TV mounting, drywall repair, door repair, furniture assembly, ceiling fan installation, grab bars, caulking, fence and deck repair. ${SERVICES()} explains how to add services and short descriptions. Write each description the way a homeowner talks, in one or two sentences. Not sure which jobs to list? Use our <a href="/guides/handyman-seo-keywords">handyman keywords guide</a>.</p>

<h2>Step 4: Set an honest service area</h2>
<p>Most handymen work at customers' homes, so hide your home address and set a service area instead. Per ${SERVICE_AREA()}, you can add up to 20 areas by city or ZIP code, you can't use a radius, and the area shouldn't stretch more than about two hours' drive from where you're based. Listing towns you never work in won't help you rank there and can make the profile look less accurate.</p>

<h2>Step 5: Add real photos every month</h2>
<p>Photos are proof. Upload before-and-after shots from real jobs: the patched wall, the mounted TV with hidden wires, the rebuilt gate. Add a photo of you and your van so customers know who's coming. A few new photos a month beats fifty on day one and nothing after. Never use stock photos of other people's work.</p>

<h2>Step 6: Post once a week</h2>
<p>Google lets you share updates, offers and events on your profile. ${POSTS()} says posts older than six months are archived unless they have a date range, so a steady rhythm matters more than one big push. Easy handyman posts: a job photo with one line about the work and the town, a seasonal reminder ("gutters and storm doors before winter"), or a short tip. Posts help customers decide to call; don't expect them alone to lift your ranking.</p>

<h2>Step 7: Run a Google review strategy that works</h2>
<p>Reviews are the biggest thing you control in "prominence", and they're what a homeowner reads before calling. A handyman Google review strategy is simple and boring, which is why it works:</p>
<table>
<thead><tr><th>Do</th><th>Don't</th></tr></thead>
<tbody>
<tr><td>Ask every customer, the same day, by text with a direct link</td><td>Ask only the customers you think are happy</td></tr>
<tr><td>Mention the job in your ask ("thanks for having us fix the deck railing")</td><td>Tell customers what to write or which words to use</td></tr>
<tr><td>Send one friendly reminder a few days later</td><td>Keep chasing people who didn't reply</td></tr>
<tr><td>Reply to every review, good or bad, within a day or two</td><td>Argue with an unhappy customer in public</td></tr>
<tr><td>Hand over a review card or QR code at the end of the job</td><td>Offer a discount, gift or entry into a prize draw for a review</td></tr>
</tbody>
</table>
<p>${REVIEW_POLICY()} doesn't allow incentives for reviews or selectively asking only happy customers, and Google's help pages suggest sharing ${REVIEW_LINK()} to make asking easy. Make your link with our free <a href="/tools/google-review-link-generator">Google review link generator</a>, and keep the message short and personal.</p>
<p>How to get more Google reviews for a handyman business fast? Start with the customers you already have. A one-time, polite request to your past customers often brings a burst of reviews. Cooling Comfort got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from fewer than 100 past customers, and Presidential Roofing went from <a href="/results/presidential-roofing">27 to 43 Google reviews in 20 days</a>. After that, the after-every-job request keeps them coming.</p>

<h2>Step 8: What happened to Questions &amp; Answers?</h2>
<p>For years, owners were told to seed their profile's Q&amp;A section. That advice is out of date. ${QA_API()}, and ${QA_MAPS()} that Google is replacing the Q&amp;A section in Maps with an AI "Ask" feature that answers customers' questions. The report quotes Google saying owners can still answer questions in their profile and that those answers keep helping Google understand the business. The practical takeaway: put the answers customers need (jobs you do, towns, hours, whether you do small jobs, licensed and insured) in your services, description and replies, because that's what the AI reads. See <a href="/guides/google-ask-maps-ai-mode-local-business">Google's Ask Maps and AI Mode for local businesses</a>.</p>

<h2>Step 9: Answer the calls the map sends you</h2>
<p>All of this work ends in a phone call. If you're on a ladder and the call goes to voicemail, most callers try the next handyman on the map. Missed-call text-back sends a text within seconds so the customer knows you'll get back to them. See our <a href="/marketing/handyman/missed-call-text-back">missed-call text-back for handymen</a>.</p>

<h2>What gets handyman profiles suspended</h2>
<ul>
<li><strong>Keywords in the business name</strong>, like "Bob's Handyman TV Mounting Drywall Springfield". The ${GBP_RULES()} say the name must match your real-world name.</li>
<li><strong>A virtual office or fake address</strong> to look local in another town.</li>
<li><strong>Two profiles for one business</strong>, for example a separate listing just for TV mounting.</li>
<li><strong>Bought or swapped reviews.</strong> Google removes them and can restrict the profile.</li>
</ul>

<h2>How we run Google Maps marketing for handymen</h2>
<p>TableTurnerr manages Google Business Profiles for home-service businesses: categories, services, service area, photos, weekly posts and review replies. You own the profile; we manage it. Every customer gets a Google review request after the job, by text and email, and new clients get free custom NFC review cards to tap at the door. Missed calls get a text back. We sell ${"{{PRICE:plans}}"}; profile management is ${"{{PRICE:gbp}}"}.</p>
<p>See our <a href="/marketing/handyman/google-business-profile">Google Business Profile service for handymen</a>, or get a <a href="/free-google-maps-audit">free Google Maps audit</a> to see where you show up across your area and what to fix first.</p>
`,
    faq: [
      ["How do I get my handyman business on Google Maps?", "Create or claim a Google Business Profile, verify it, choose Handyman/Handywoman/Handyperson as the primary category, hide your home address if customers don't visit you, and set your service area by city or ZIP code."],
      ["What category should a handyman use on Google?", "In the US the category is shown as Handyman/Handywoman/Handyperson. Use it as your primary category if that's your main business, and add secondary categories only for trades you really do a lot of. Check the exact wording in your own profile."],
      ["How do I get more Google reviews for my handyman business?", "Ask every customer the same day by text with a direct review link, mention the job, send one reminder, and reply to every review. Start with a one-time request to past customers. Never offer anything in return and never ask only the happy ones."],
      ["How many service areas can I add?", "Google allows up to 20 service areas, set by city, ZIP code or similar area. You can't use a radius, and the area shouldn't extend more than about two hours' drive from where your business is based."],
      ["Do Google posts help a handyman rank?", "Posts mainly help customers decide to call by showing recent work. Post weekly with real job photos. Reviews, category, services and distance do more for ranking."],
      ["Is Q&A still on Google Business Profiles?", "Google shut down the Q&A API on November 3, 2025, and in December 2025 it was reported that Maps is replacing the Q&A section with an AI Ask feature. Put the answers customers need in your services, description and review replies."],
    ],
  },

  // 3 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "answering-service-for-contractors",
    path: "/guides/answering-service-for-contractors",
    title: "Answering Service for Contractors: Live, AI or Text-Back?",
    description: "Answering service for contractors, roofers, plumbers and garage door companies: the best option by trade, live vs AI vs text-back, and real prices.",
    h1: "Answering service for contractors: live, AI or text-back?",
    lede: "The best answering service for contractors is the one that picks up every call, even several at once after a storm, sorts emergencies from routine jobs, and gets urgent calls to you or your on-call tech within minutes. For most small contractors that means AI answering or missed-call text-back first and a person for real emergencies. A live service is worth its $1.69 to $5 a minute (or $8.50 to $11.50 a call, on the plans we checked) when callers need a human voice.",
    eyebrow: "Answering services", readMinutes: 11, article: { date: DATE, updated: "2026-12-03" },
    ctaTitle: "Want every call answered, even in storm season?",
    content: `
<div class="callout"><p><strong>Short version:</strong> the best contractor answering service answers every call, follows your emergency rules every time and books or texts you the job. For most roofers, plumbers, HVAC and garage door companies that's an AI answering service with urgent calls passed to a person, plus missed-call text-back for customers who'd rather text. A live service sounds human but charges by the minute or call, and the bill jumps in storm weeks. Voicemail works only if your customers already know you'll call back. Call our demo line, {{DEMO}}, to hear an AI receptionist answer like a contractor's office.</p></div>
<h2>What is the best answering service for contractors?</h2>
<p>There's no single best brand, because a roofer after a hailstorm and a landscaper in March need different things. The best one for you passes these four tests:</p>
<ol>
<li><strong>It answers when you can't.</strong> Nights, weekends, and while you're already on another call, including several callers at once.</li>
<li><strong>It knows what's urgent in your trade.</strong> A burst pipe, no heat in a freeze or a car trapped behind a broken garage door goes to a person now. A quote request gets booked.</li>
<li><strong>It reaches you fast.</strong> A text with the name, address and problem within minutes, and a call to the next person if your on-call tech doesn't pick up.</li>
<li><strong>The bill doesn't punish busy weeks.</strong> Per-minute and per-call plans grow with every call. A flat monthly fee with included minutes doesn't spike the same way.</li>
</ol>
<p>Run any service through those tests with the five test calls further down this page before you sign. The table below shows what each trade needs it to handle.</p>
<h2>Answering service by trade: what calls come in after hours</h2>
<table>
<thead><tr><th>Trade</th><th>Calls that come in after hours</th><th>What the service must do</th><th>Trade guide</th></tr></thead>
<tbody>
<tr><td>Roofing</td><td>Active leaks during storms, then a flood of storm-damage and insurance calls for days after</td><td>Take many calls at once, flag water coming inside, collect address, roof type and insurance details, book inspections</td><td><a href="/guides/best-ai-answering-service-for-roofers">Answering service for roofers</a></td></tr>
<tr><td>Plumbing</td><td>Burst pipes, sewer backups, no hot water, leaking water heaters</td><td>Ask if water is running now, tell the caller to shut the main valve if it is, send the job to the on-call plumber</td><td><a href="/marketing/plumbing/ai-answering-service">Answering service for plumbers</a></td></tr>
<tr><td>HVAC</td><td>No heat in a freeze, no cooling in a heat wave, gas smells</td><td>Gas smell: get out and call the gas company or 911 first. Vulnerable people at home: on-call tech now. Tune-ups: book</td><td><a href="/guides/best-ai-answering-service-for-hvac">HVAC answering service</a></td></tr>
<tr><td>Electrical</td><td>Power out in part of the house, burning smell, sparking outlets or panels</td><td>Burning smell or sparks: leave the area and call 911 first, then alert you. Partial outages: take details and dispatch or book</td><td><a href="/guides/best-ai-answering-service-for-electricians">Electrician answering service</a></td></tr>
<tr><td>Garage door</td><td>Broken springs, doors stuck open at night, cars trapped inside</td><td>Ask if the door is stuck open or a car is trapped, warn not to force it, book a same-day or next-morning visit</td><td><a href="/guides/garage-door-answering-service-cost">Garage door answering service</a></td></tr>
<tr><td>Tree service</td><td>Trees down on houses, cars or power lines after storms</td><td>Anything touching a power line: stay away and call the utility. Tree on a house: urgent to you. Trimming quotes: book</td><td><a href="/guides/best-ai-answering-service-for-tree-service">Tree service answering service</a></td></tr>
<tr><td>Landscaping</td><td>Mostly quote requests and scheduling, irrigation leaks in season</td><td>Take the job and address, ask for photos, book estimates. Few true emergencies, so a texting AI often fits</td><td><a href="/guides/best-ai-answering-service-for-landscapers">Landscaping answering service</a></td></tr>
</tbody>
</table>
<p>Handyman calls look like landscaping: small jobs and quotes, few emergencies. See the handyman section below.</p>

<h2>What are the options for a contractor answering service?</h2>
<table>
<thead><tr><th></th><th>Voicemail</th><th>Live answering service</th><th>AI answering service</th><th>Missed-call text-back</th></tr></thead>
<tbody>
<tr><td>Who answers</td><td>Nobody</td><td>A trained person at a call center</td><td>A voice AI set up with your services and rules</td><td>An automatic text, then a texting AI or you</td></tr>
<tr><td>Several calls at once</td><td>Yes (all to voicemail)</td><td>Yes, but each minute or call is billed</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Emergencies (leak, no heat, storm damage)</td><td>Waits until you listen</td><td>Can follow your script and call your on-call tech</td><td>Can take details and pass urgent calls to you</td><td>Customer has to text back; you call them</td></tr>
<tr><td>Booking</td><td>No</td><td>Sometimes, if given calendar access</td><td>Yes, if set up with your calendar</td><td>A texting AI can try to book a time</td></tr>
<tr><td>Sales and spam calls</td><td>Fill your mailbox</td><td>Screened by the agent, but you may pay for the minutes</td><td>Can usually be told to take a message instead of passing them on</td><td>Mostly ignored</td></tr>
<tr><td>Typical cost model</td><td>Free</td><td>Per minute or per call</td><td>Monthly fee, often with included minutes</td><td>Monthly fee, often bundled</td></tr>
</tbody>
</table>
<p>Our longer comparison of <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist vs answering service</a> goes deeper on picking by call type.</p>

<h2>Is voicemail ever enough?</h2>
<p>Sometimes. If almost all your work comes from repeat customers who know you'll call back, and you return every message within the hour, voicemail can work. For anyone getting new customers from Google, it's risky: people searching for a contractor usually have several numbers open and call the next one if nobody picks up. At the very least, add a text-back so a missed caller hears from you in seconds.</p>

<h2>How much does an answering service for contractors cost?</h2>
<p>Live answering service pricing for contractors is mostly per minute or per call. These are list prices from each company's own pricing page, checked November 30, 2026. Taxes and add-ons can apply.</p>
<table>
<thead><tr><th>Service</th><th>Plans listed</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>${PATLIVE()}</td><td>$49 pay-as-you-go up to $1,499 for 1,000 minutes</td><td>$2.99 a minute pay-as-you-go, $1.99 on the 200-minute plan, $1.69 on the 1,000-minute plan</td></tr>
<tr><td>${RUBY()}</td><td>$250 for 50 minutes up to $1,725 for 500 minutes</td><td>About $3.45 to $5 a minute, worked out from the plans. No setup fees, per its page</td></tr>
<tr><td>${SMITH()}</td><td>$300 for 30 calls up to $2,100 for 300 calls</td><td>Billed per call: $11.50 a call over 30, down to $8.50 over 300</td></tr>
</tbody>
</table>
<p>The catch for contractors is volume swings. A hailstorm or the first cold snap can multiply calls in a week, and a per-minute bill grows with every one. Our <a href="/guides/answering-service-cost">answering service cost guide</a> works through a storm week, and we have trade versions for <a href="/guides/roofing-answering-service-cost">roofing</a>, <a href="/guides/hvac-answering-service-cost">HVAC</a> and <a href="/guides/handyman-answering-service-cost">handyman</a> businesses.</p>

<h2>Answering service for roofers and roofing contractors</h2>
<p>Roofing calls come in waves. After a storm, many homeowners call the same day about leaks and damage, and they often call two or three roofers. An AI answering service suits this because it takes many calls at the same time without a per-call bill spiking. Set it up to:</p>
<ul>
<li>Ask if water is coming inside now, and pass active leaks to you or your on-call person.</li>
<li>Take the address, roof type, damage description and whether insurance is involved.</li>
<li>Book inspection slots or promise a callback window, and text you the details right away.</li>
</ul>
<p>Because homeowners compare roofers, a fast callback after the AI takes the details matters as much as the answer itself. See <a href="/marketing/roofing/ai-answering-service">AI answering for roofing companies</a> and <a href="/guides/roofing-answering-service-cost">roofing answering service cost</a>.</p>

<h2>Answering service for plumbers</h2>
<p>A plumber's worst calls come at night: water pouring through a ceiling, a sewer backing up. The service should ask one question first, "Is water running right now?", remind the caller to shut off the main water valve if they can, and get the job to the on-call plumber with the address. Drain cleaning and water heater quotes can wait for a booked slot. Compare options in <a href="/guides/best-ai-answering-service-for-plumbers">the best AI answering services for plumbers</a>, and prices in <a href="/guides/plumbing-answering-service-cost">plumbing answering service cost</a>.</p>

<h2>Garage door answering service</h2>
<p>Garage door calls are urgent in a different way: a door stuck open at night is a security problem, and a broken spring can trap the car someone needs for work. The service should find out which one it is, tell the caller not to force a door with a broken spring, and book the earliest visit or pass it to you. See <a href="/guides/best-ai-answering-service-for-garage-door-companies">AI answering for garage door companies</a>.</p>

<h2>AI answering service for HVAC: the emergency question</h2>
<p>For HVAC, the hard calls are no heat in winter, no cooling in a heat wave, and anything involving a gas smell. Decide with the service in advance what counts as urgent, using the rules in the table above. When people ask for the best HVAC AI answering service, the honest answer is the one that follows those rules every time, so test it yourself before you sign.</p>

<h2>Can AI answer maintenance calls?</h2>
<p>Yes, and it's one of the best uses for it. Maintenance and repair requests follow a pattern: who are you, where's the property, what's wrong, how urgent is it, when can someone come. An AI receptionist can collect all of that, book a visit or log a request, and pass anything urgent (active leak, no power, no heat) to a person. It works for property managers' tenants, maintenance plan members and handyman customers alike. What it shouldn't do is diagnose problems or promise prices you haven't given it.</p>

<h2>What's the best AI answering service for a handyman business?</h2>
<p>For a handyman, calls are mostly small jobs and quote requests, often while your hands are full. The best setup is usually the simplest: an AI or texting assistant that takes the job, the address and a good time, and books it or sends it to you. Look for one that picks up when you're already on another call, handles several callers at once, and texts you a summary. Price matters more than for a big HVAC shop, because a $3 call on a $150 job adds up.</p>

<h2>Call screening for contractors</h2>
<p>Contractors get a lot of sales calls: SEO pitches, lead sellers, warranty offers. A live service screens them but may still bill the minutes. Most AI receptionists can be told to take a message from anyone selling something and only pass real customers through. Whichever you choose, ask how they handle sales calls before you sign, and check a week of call logs after.</p>

<h2>Test any answering service like a customer</h2>
<ol>
<li>Call it at 9 p.m. with an emergency and see what happens.</li>
<li>Call with a vague question ("do you do small jobs?") and see if it gets your details.</li>
<li>Call while someone else is already calling it.</li>
<li>Pretend to be a sales rep and see if it puts you through.</li>
<li>Check how fast the summary reaches your phone.</li>
</ol>
<p>Want to hear how ours sounds? Call {{DEMO}} and talk to it like a customer.</p>

<h2>Our two ways to answer your calls</h2>
<p>Not every customer wants to talk to an AI, so we offer two options and help you pick by your customers:</p>
<ul>
<li><strong>Voice AI answering.</strong> It answers 24/7, handles several calls at once and picks up when you're already on another call. It takes the details, can book the job and passes urgent calls to you. It's ${"{{PRICE:ai}}"}. See our <a href="/services/ai-answering-service">AI answering service</a>.</li>
<li><strong>Texting AI (missed-call text-back).</strong> When you miss a call, the caller gets a text within seconds. The AI holds a conversation by text and tries to book a time, or keeps the customer warm until you call back. It suits customers, often older ones, who'd rather not talk to a machine. It's ${"{{PRICE:textback}}"}. See <a href="/services/missed-call-text-back">missed-call text-back</a>.</li>
</ul>
<p>We're a small, owner-run company: call (332) 333-1008 and you talk to an owner. Want to know what missed calls cost you now? Try the <a href="/tools/missed-call-calculator">missed-call calculator</a>, or see all packages on our <a href="/pricing">pricing page</a>.</p>
`,
    faq: [
      ["What is the best answering service for contractors?", "It depends on your calls. For storm-driven trades like roofing, an AI answering service that takes many calls at once avoids per-minute spikes. For upset or complex callers, a person is better. Many contractors use AI or text-back first and pass real emergencies to a person."],
      ["How much does a contractor answering service cost?", "On the live services we checked on November 30, 2026, plans worked out to about $1.69 to $5 a minute, or $8.50 to $11.50 a call, depending on the company and plan size. AI answering is usually a monthly fee with included minutes."],
      ["What is the best answering service for roofers and roofing contractors?", "One that can answer many calls at once after a storm without a per-call bill spiking, flags active leaks as urgent, takes the address, damage and insurance details, and books inspections or promises a callback. For most roofers that's AI answering with leaks passed to a person."],
      ["Is there an answering service for plumbers?", "Yes. A plumbing answering service should ask whether water is running right now, remind the caller to shut off the main valve, and send burst pipes and sewer backups to the on-call plumber with the address. Routine drain and water heater jobs can be booked."],
      ["What does a garage door answering service do?", "It answers when you can't, finds out whether a door is stuck open or a car is trapped, tells the caller not to force a door with a broken spring, and books the earliest visit or passes urgent calls to you."],
      ["Can AI answer maintenance calls?", "Yes. An AI receptionist can collect the caller's name, property, problem and urgency, book a visit or log the request, and pass urgent issues like active leaks or no heat to a person. It shouldn't diagnose problems or quote prices you haven't given it."],
      ["Can an answering service screen sales calls?", "Live agents can screen them, though you may pay for the minutes. Most AI receptionists can be told to take a message from salespeople and only pass real customers through. Ask before you sign."],
      ["How can I hear an AI receptionist before buying?", "Call our demo line at (270) 207-9006 and talk to it like a customer: ask about a job, try an emergency, and see how it handles you."],
    ],
  },

  // 4 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "charge-out-rate",
    path: "/guides/charge-out-rate",
    title: "How to Calculate a Charge-Out Rate (Contractors, 2026)",
    description: "How to calculate your charge-out rate: wage, labor burden, overhead, billable hours and profit, with a worked example table and a free hourly rate calculator.",
    h1: "How to calculate your charge-out rate",
    lede: "Your charge-out rate is what you bill a customer for one hour of work. To calculate it, add up a year of labor cost (wage plus taxes, insurance and paid time off) and your share of overhead, divide by one minus your profit margin, then divide by the hours a customer actually pays for. For a $30-an-hour tech, that often lands near $100 an hour, not $30. Our free hourly rate calculator does the maths with your numbers.",
    eyebrow: "Pricing your work", readMinutes: 8, article: { date: DATE },
    ctaTitle: "Priced right? Now let's fill the calendar.",
    content: `
<div class="callout"><p><strong>Short version:</strong> charge-out rate = (labor cost + overhead) ÷ (1 − profit margin) ÷ billable hours. Labor cost is the wage plus everything it costs to employ someone. Overhead is the truck, insurance, tools, phone, software and marketing. Billable hours are only the hours a customer pays for, usually far fewer than hours worked. Use our <a href="/tools/hourly-rate-calculator">hourly rate calculator</a> to run your own numbers.</p></div>

<h2>What is a charge-out rate?</h2>
<p>A charge-out rate is the hourly price you bill customers for labor. It's different from what you pay yourself or your crew. The wage is one cost. The charge-out rate has to cover that wage, the taxes and insurance that come with it, the hours nobody pays for (driving, quoting, buying parts, paperwork, slow days), all your business costs, and a profit. That's why a handyman paying himself $30 an hour can't charge $30 an hour and stay in business.</p>
<table>
<thead><tr><th></th><th>Wage</th><th>Charge-out rate</th></tr></thead>
<tbody>
<tr><td>Who sees it</td><td>The worker</td><td>The customer</td></tr>
<tr><td>What it covers</td><td>Pay for each hour worked</td><td>Pay, labor burden, overhead, unbilled time and profit</td></tr>
<tr><td>Hours it's spread across</td><td>All paid hours</td><td>Only billable hours</td></tr>
</tbody>
</table>

<p>You'll hear it called a charge-out rate, a billable rate, a labor rate or just your hourly rate. They mean the same thing here: the price of one hour of labor on the customer's bill. What matters is that it's built from your own costs, not copied from the shop down the road, because your truck, insurance, crew size and drive times are different from theirs.</p>

<h2>The charge-out rate formula</h2>
<ol>
<li><strong>Labor cost for a year.</strong> Hourly wage × paid hours, plus labor burden: the employer's share of Social Security and Medicare (6.2% + 1.45% = 7.65%, per ${IRS_751()}), unemployment taxes, workers' comp, paid time off and any benefits. If you're self-employed, you pay both halves through the ${IRS_SE()} instead.</li>
<li><strong>Overhead for a year.</strong> Vehicle and fuel, insurance, tools and equipment, phone, software, marketing, accounting, licenses. Split it across your billable workers.</li>
<li><strong>Add a profit margin.</strong> Divide total cost by (1 − margin). For a 15% margin, divide by 0.85. This is not the same as adding 15%: adding 15% to cost only gives you a 13% margin.</li>
<li><strong>Divide by billable hours.</strong> Paid hours × the share of them customers actually pay for.</li>
</ol>
<p>Materials are left out because most contractors bill them separately with their own markup. Our calculator works the same way.</p>

<h2>Worked example: calculate a charge-out rate for one tech</h2>
<p>These numbers are an example, not a benchmark. Swap in your own: insurance, workers' comp and overhead vary a lot by state and trade.</p>
<table>
<thead><tr><th>Line</th><th>How it's worked out</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Wage</td><td>$30 an hour × 2,080 paid hours</td><td>$62,400</td></tr>
<tr><td>Labor burden (example 25%)</td><td>7.65% payroll taxes plus workers' comp, unemployment tax, paid time off</td><td>$15,600</td></tr>
<tr><td>Total labor cost</td><td>$62,400 + $15,600</td><td>$78,000</td></tr>
<tr><td>Overhead share</td><td>Van, fuel, insurance, tools, phone, software, marketing</td><td>$36,000</td></tr>
<tr><td>Total cost to cover</td><td>$78,000 + $36,000</td><td>$114,000</td></tr>
<tr><td>Sales needed at 15% profit margin</td><td>$114,000 ÷ 0.85</td><td>$134,118</td></tr>
<tr><td>Billable hours</td><td>2,080 × 65% billable</td><td>1,352</td></tr>
<tr><td><strong>Charge-out rate</strong></td><td>$134,118 ÷ 1,352</td><td><strong>$99.20 an hour</strong></td></tr>
<tr><td>Break-even rate (no profit)</td><td>$114,000 ÷ 1,352</td><td>$84.32 an hour</td></tr>
</tbody>
</table>
<p>So a $30 wage needs a charge-out rate of about $99, roughly 3.3 times the wage. Charge $84 and you only break even. Charge $60 because "that's what others charge" and you lose money on every hour.</p>

<h2>What goes into overhead?</h2>
<p>Overhead is every cost of running the business that isn't labor or job materials. Owners often guess low because the bills arrive at different times of year. Here's how the $36,000 in the example could break down. Again, these are example figures: pull a year of your own bank and card statements to get yours.</p>
<table>
<thead><tr><th>Overhead item</th><th>Example per year</th></tr></thead>
<tbody>
<tr><td>Van or truck payment, fuel and repairs</td><td>$12,000</td></tr>
<tr><td>Insurance (liability, vehicle)</td><td>$6,000</td></tr>
<tr><td>Tools and equipment, including replacements</td><td>$4,000</td></tr>
<tr><td>Phone and software</td><td>$2,400</td></tr>
<tr><td>Marketing</td><td>$7,200</td></tr>
<tr><td>Accounting, licenses, office and bank fees</td><td>$4,400</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$36,000</strong></td></tr>
</tbody>
</table>
<p>If you have more than one billable worker, split shared overhead between them. If the owner doesn't bill hours (they quote, schedule and sell), the owner's pay belongs in overhead too, spread across the crew's billable hours.</p>

<h2>Billable hours change the answer more than anything</h2>
<p>Same costs, same profit, different billable share:</p>
<table>
<thead><tr><th>Billable share</th><th>Billable hours a year</th><th>Charge-out rate needed</th></tr></thead>
<tbody>
<tr><td>50%</td><td>1,040</td><td>$128.96</td></tr>
<tr><td>65%</td><td>1,352</td><td>$99.20</td></tr>
<tr><td>75%</td><td>1,560</td><td>$85.97</td></tr>
</tbody>
</table>
<p>Every hour lost to driving, chasing payments or waiting on a callback pushes the rate up. That's why tighter routes, fewer no-shows and quicker quotes are worth as much as a price increase. Track a normal week before you guess: most owners overestimate their billable time.</p>

<h2>Handyman hourly rate: a solo example</h2>
<p>A solo handyman works it out the same way, with three differences. There's no employer and employee split: you pay the full 15.3% self-employment tax on your earnings. Your billable share is often lower, because you're also the salesperson, scheduler and bookkeeper. And you need to cover your own time off and health insurance. If the handyman hourly rate calculator gives a number that feels high, check your billable hours before you cut your price. A trip fee or minimum charge often fixes small-job losses better than a higher hourly rate.</p>

<h2>Should you show customers your charge-out rate?</h2>
<p>Many trades now quote flat prices per job instead of showing an hourly rate, because customers compare the total, not the hour. Your charge-out rate is still the base: estimate the hours, multiply by the rate, add materials. Our <a href="/guides/flat-rate-vs-hourly-pricing">flat-rate vs hourly pricing guide</a> covers when each works, and the <a href="/tools/job-price-calculator">job price calculator</a> turns your rate into a price for a whole job.</p>

<h2>How much deposit can a contractor ask for?</h2>
<p>It depends on your state. Some limit it: ${CSLB()} says a home-improvement down payment can't be more than $1,000 or 10% of the contract price, whichever is less. See <a href="/guides/contractor-deposits">contractor deposits</a> for more state examples and how to word it.</p>

<h2>How to raise your charge-out rate without losing customers</h2>
<p>If the maths says you're undercharging, you don't have to jump in one go. Raise the rate for new customers first, then for existing ones with a short, friendly note and a date. Explain it plainly: insurance, fuel and wages went up. Most customers who value fast, reliable work stay. The ones who leave over a few dollars an hour were often the slowest payers anyway. What helps most is proof that you're worth it: strong Google reviews, quick replies and showing up when you said you would.</p>

<h2>Common charge-out rate mistakes</h2>
<ul>
<li>Spreading costs over 2,080 hours instead of billable hours.</li>
<li>Forgetting the employer share of payroll taxes and workers' comp.</li>
<li>Adding 15% to cost and calling it a 15% margin.</li>
<li>Copying a competitor's rate when your costs and hours are different.</li>
<li>Never raising the rate when insurance, fuel or wages go up. Recheck it once a year.</li>
</ul>

<h2>Priced right, then keep the calendar full</h2>
<p>A good charge-out rate only works if the hours get booked. TableTurnerr helps home-service businesses fill those hours: more Google reviews, a stronger Google profile, missed-call text-back and AI answering so fewer jobs slip away. We sell ${"{{PRICE:plans}}"}. See how many jobs you may be missing with the <a href="/tools/missed-call-calculator">missed-call calculator</a>, get a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["How do you calculate a charge-out rate?", "Add a year of labor cost (wage plus payroll taxes, workers' comp and paid time off) and your share of overhead, divide by one minus your profit margin, then divide by billable hours. Example: $114,000 of cost at a 15% margin over 1,352 billable hours is about $99.20 an hour."],
      ["What is the difference between a charge-out rate and a wage?", "The wage is what the worker is paid for each hour. The charge-out rate is what the customer pays, and it has to cover the wage, labor burden, overhead, unbilled hours and profit. It's often around three times the wage."],
      ["What is a good billable percentage for a contractor?", "It varies by trade and how you run your day, so track a normal week. Driving, quoting, supply runs and paperwork usually aren't billable, which is why many owners bill well under their total hours."],
      ["Is there a free charge-out rate calculator?", "Yes. Our hourly rate calculator at tableturnerr.com/tools/hourly-rate-calculator takes your pay, overhead, profit share and billable hours and shows your rate and break-even rate."],
      ["Is a 15% markup the same as a 15% margin?", "No. Adding 15% to cost gives about a 13% margin. To get a 15% margin, divide cost by 0.85, which is a markup of about 17.6%."],
      ["How much deposit can a contractor ask for?", "It depends on the state. In California, a home-improvement down payment can't be more than $1,000 or 10% of the contract price, whichever is less. Check your state's contractor board."],
    ],
  },

  // 5 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "jobber-automations",
    path: "/guides/jobber-automations",
    title: "Jobber Automations and Integrations: What Works in 2026",
    description: "What Jobber automates on its own, what needs Zapier, Make or its app marketplace (Google Sheets, website forms, LSA) and what to add on top.",
    h1: "Jobber automations and integrations: what it does and what it doesn't",
    lede: "Jobber automates quote and invoice follow-ups, client reminders and, with its Reviews feature, Google review requests after a job. It connects to Google Local Services Ads, embeds request and booking forms on your website, and links to other tools through its app marketplace, Zapier and Make. Google Sheets works through Zapier or Make; we found no official Jobber connector for Looker Studio.",
    eyebrow: "Jobber", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want Jobber connected to text-back, AI answering and reviews?",
    content: `
<div class="callout"><p><strong>Short version:</strong> turn on Jobber's built-in automations first: quote follow-ups, invoice reminders and client reminders are listed on its plans from Connect up, and review requests come with Jobber Reviews. Use Jobber's own website forms and its Local Services Ads connection. For Google Sheets and Looker Studio, go through Zapier or Make. Add a marketing CRM when you need missed-call text-back, AI call answering and campaigns to past customers.</p></div>

<h2>What does Jobber automate on its own?</h2>
<p>Everything below was read on Jobber's own pages on November 30, 2026. Plans and features change, so confirm in your account.</p>
<table>
<thead><tr><th>Jobber automation</th><th>What it does</th><th>Where it's listed</th></tr></thead>
<tbody>
<tr><td>Quote and invoice follow-ups</td><td>Automatic reminders for pending quotes and unpaid invoices</td><td>${J_PRICING()} lists "automate quote and invoice follow-ups" from the Connect plan</td></tr>
<tr><td>Client reminders</td><td>Appointment reminders and on-my-way texts</td><td>Listed from the Connect plan; on-my-way texts are on ${J_AUTO()}</td></tr>
<tr><td>Google review requests</td><td>Asks for a Google review after a visit, a completed job or a paid invoice</td><td>${J_REVIEWS()}; ${J_REVIEWS_HELP()} describes it as an add-on for most plans</td></tr>
<tr><td>Custom automation rules</td><td>Rules for client follow-ups, tags and quote handling</td><td>${J_AUTO()}</td></tr>
<tr><td>AI Receptionist</td><td>Answers calls and texts</td><td>Listed on the Plus plan and as an add-on on others, per the pricing page</td></tr>
</tbody>
</table>
<p>Two details from Jobber's help center on review requests: if a job closes between 9 p.m. and 9 a.m., the first request goes by email only, and a client gets at most one request every six months. If you used job follow-ups to ask for reviews before, turn those off so customers aren't asked twice. More in our guide to <a href="/guides/jobber-google-reviews">getting Google reviews from Jobber</a>.</p>

<h2>Jobber website integration: request and booking forms</h2>
<p>Jobber lets you put its request and booking forms on your own website: copy a form's link for a "Request a quote" button, or copy its embed code so customers fill it in without leaving your site (${J_EMBED()} covers embedding). Jobber also has official plugins for WordPress and Wix. Two limits worth knowing: embedded forms don't support the "Add payment method" field, and they can't use a custom confirmation page. Our full <a href="/guides/jobber-website-integration">Jobber website integration guide</a> walks through every method step by step, plus tracking with GA4. For where booking buttons go, see <a href="/guides/online-booking-for-home-services">online booking for home services</a>.</p>

<h2>Jobber and Google Local Services Ads</h2>
<p>Jobber has a direct Local Services Ads connection. Per ${J_LSA()}, customers can book an open time on your calendar straight from your ad, the booking shows up in Jobber, and Jobber adds no extra fee: Google sets the lead and booking prices. The page lists it on the Core, Connect and Grow plans, and you need an approved Local Services Ads account first, which is only available in the US for certain trades. Our guide to <a href="/guides/local-services-ads-for-contractors">Local Services Ads for contractors</a> covers getting approved.</p>

<h2>Jobber Google Sheets integration</h2>
<p>There's no button in Jobber that syncs to Google Sheets by itself. The usual route is Zapier or Make:</p>
<ul>
<li>${J_ZAP_SHEETS()} has ready-made recipes, for example adding a row when a new quote, invoice or client is created in Jobber.</li>
<li>${J_MAKE()} describes its Jobber app as maintained by Jobber, and mentions syncing invoices, receipts and payments to Google Sheets.</li>
</ul>
<p>Keep it simple: one sheet per thing you want to track (new requests, approved quotes, paid invoices), and only the columns you'll actually look at. For the full reporting setup (CSV exports, the Report Scheduler app, Looker Studio and the five numbers worth tracking), see <a href="/guides/jobber-marketing-reports">Jobber reports to Google Sheets and Looker Studio</a>.</p>

<h3>Example: log approved quotes to a sheet</h3>
<ol>
<li>In Zapier, pick Jobber as the trigger app and choose the event for a new or approved quote (the exact event names are shown in Zapier).</li>
<li>Connect your Jobber account when asked.</li>
<li>Pick Google Sheets as the action and "create spreadsheet row".</li>
<li>Map the columns: date, client name, quote total, service, lead source.</li>
<li>Test it with one real quote, then turn it on.</li>
</ol>
<p>Zapier and Make charge for their own plans based on how many tasks run, so check their pricing before you build a lot of these.</p>

<h2>Jobber to Looker Studio</h2>
<p>We couldn't find an official Jobber connector for Looker Studio (Google's free dashboard tool) in Jobber's or Google's listings. The common approach is two steps: send Jobber data into Google Sheets with Zapier or Make, then connect that sheet to Looker Studio, which reads Google Sheets directly. Some paid third-party data tools also offer Jobber connections; check what data they pull and what they cost before you sign up. If all you want is a weekly number or two, Jobber's own reports may be enough. Our <a href="/guides/jobber-marketing-reports">Jobber reporting guide</a> has the step-by-step setup and the five numbers to put on the dashboard.</p>

<h2>Jobber integrations: what connects and how</h2>
<table>
<thead><tr><th>What you want to connect</th><th>How</th></tr></thead>
<tbody>
<tr><td>Accounting (QuickBooks Online, Xero)</td><td>Built-in sync, per Jobber's pricing page</td></tr>
<tr><td>Google Local Services Ads</td><td>Built-in connection</td></tr>
<tr><td>Your website</td><td>Embedded request form, booking link, WordPress or Wix plugin</td></tr>
<tr><td>Google Sheets, Looker Studio</td><td>Zapier or Make (then Sheets to Looker Studio)</td></tr>
<tr><td>Other apps</td><td>Jobber's app marketplace (its pricing page says 100+ tools), or Zapier's 7,000+ apps</td></tr>
<tr><td>A marketing CRM</td><td>Official app connection where one exists, otherwise Zapier or Make</td></tr>
</tbody>
</table>

<h2>Jobber CRM integration: do you need a second system?</h2>
<p>Jobber keeps your clients, quotes, jobs and invoices. A marketing CRM handles the conversation around them: catching calls you miss, answering the phone, following up with people who haven't booked, and bringing past customers back. Plenty of shops run both, with the client list shared between them. You need the second one if calls go to voicemail while you work, if quotes go quiet without follow-up, or if past customers only come back when they happen to remember you. Comparing the two? Read <a href="/guides/gohighlevel-vs-jobber">GoHighLevel vs Jobber</a> and <a href="/guides/crm-vs-field-service-software">CRM vs field service software</a>.</p>

<h2>Which Jobber automations to turn on first</h2>
<ol>
<li>Quote follow-ups: the cheapest jobs you'll ever win are quotes that just needed a nudge.</li>
<li>Invoice reminders, so you stop chasing payments by hand.</li>
<li>Appointment reminders and on-my-way texts to cut no-shows.</li>
<li>Review requests after every completed job, if you have Jobber Reviews or another review tool.</li>
<li>The request form on your website, so web leads land in Jobber instead of your inbox.</li>
</ol>
<p>And make sure your team closes jobs in Jobber. Automations triggered by a completed job never fire if jobs stay open.</p>

<h2>Common Jobber automation mistakes</h2>
<ul>
<li><strong>Two tools asking for the same review.</strong> If Jobber Reviews and another tool both send requests, customers get asked twice. Pick one.</li>
<li><strong>Follow-ups that keep going after a reply.</strong> Check that quote follow-ups stop once the customer answers or approves.</li>
<li><strong>Missing mobile numbers.</strong> Text reminders and review requests can't go out without one. Make it a required field when you add a client.</li>
<li><strong>Zaps nobody watches.</strong> When a password changes or a field is renamed, a Zap can stop silently. Check your Zapier or Make history once a month.</li>
</ul>

<h2>How our official Jobber integration helps</h2>
<p>TableTurnerr has an official integration with Jobber. Keep running jobs in Jobber; we connect once, import your customers, and completed jobs trigger a Google review request by text and email. Around that we add what Jobber's core plans don't cover the same way:</p>
<ul>
<li><strong>Missed-call text-back</strong> within seconds, with a texting AI that tries to book a time.</li>
<li><strong>24/7 AI call answering</strong> that handles several calls at once and picks up when you're on another call.</li>
<li><strong>Google review requests and replies</strong>, plus a push to past customers.</li>
<li><strong>Seasonal and win-back campaigns</strong> and estimate follow-ups from our CRM.</li>
</ul>
<p>Reviews and text-back are ${"{{PRICE:reviews}}"}. The CRM, AI answering and campaigns are ${"{{PRICE:crm}}"}. See how the <a href="/integrations/jobber">Jobber integration</a> works, or start with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>
`,
    faq: [
      ["What can Jobber automate?", "Per Jobber's own pages read on November 30, 2026: quote and invoice follow-ups, appointment reminders and on-my-way texts, custom automation rules, and Google review requests after a visit, completed job or paid invoice through Jobber Reviews. Check your plan, since features vary."],
      ["Does Jobber integrate with Google Sheets?", "Not directly from inside Jobber. Most people use Zapier, which has ready-made Jobber to Google Sheets recipes, or Make, whose Jobber app is maintained by Jobber."],
      ["Can I connect Jobber to Looker Studio?", "We couldn't find an official Jobber connector for Looker Studio. The common route is to send Jobber data to Google Sheets with Zapier or Make, then connect the sheet to Looker Studio."],
      ["Does Jobber work with Google Local Services Ads?", "Yes. Customers can book a time from your Local Services Ad and the booking appears in Jobber, with no extra Jobber fee. Jobber lists it on its Core, Connect and Grow plans, and you need an approved Local Services Ads account."],
      ["How do I put Jobber on my website?", "Embed Jobber's request form with its HTML code, link a button to the form, or use Jobber's WordPress or Wix plugin. Online booking is available on select plans."],
      ["Does TableTurnerr integrate with Jobber?", "Yes, through an official integration. Completed Jobber jobs trigger Google review requests, and we add missed-call text-back, AI call answering and campaigns to past customers."],
    ],
  },

  // 6 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: "best-plumbing-websites",
    path: "/guides/best-plumbing-websites",
    title: "Best Plumbing Websites: A 100-Point Scorecard for More Calls",
    description: "What the best plumbing websites have, as a 100-point scorecard: tap-to-call, emergency vs estimate paths, service and town pages, speed, reviews and booking.",
    h1: "The best plumbing websites: what they have in common, and a 100-point scorecard to grade yours",
    lede: "The best plumbing websites get the phone to ring. They put a tap-to-call number at the top of every page, split emergencies from scheduled work, have a page for each service and main town, load fast on a phone, show real Google reviews and make booking easy. Looks matter far less than those six things. Below is a 100-point scorecard to grade your own site in 15 minutes, plus the layout that works for a one- or two-truck shop.",
    eyebrow: "Plumbing websites", readMinutes: 11, article: { date: DATE, updated: "2026-12-05" },
    ctaTitle: "Want a plumbing website built to get calls?",
    content: `
<div class="callout"><p><strong>Short version:</strong> a plumber's website exists to turn a searching homeowner into a call or a booked estimate. The best ones have a sticky tap-to-call button, a clear "Emergency? Call now" path separate from "Book an estimate", one page per service and main town, fast load times on a phone, real reviews near every button, honest pricing guidance, and someone (or something) answering every call.</p></div>

<h2>What makes the best plumbing website?</h2>
<p>People land on plumber websites in two very different moods. One has water on the floor and wants a plumber now. The other is planning a water heater swap or a bathroom repipe and is comparing three companies. The best plumbing website serves both without making either one dig. That's also the honest answer to "which website companies can separate emergency plumbing calls from scheduled installation estimates": any competent builder can, if they plan the pages around those two customers. Ask to see how they'd do it before you hire them.</p>

<h2>The plumbing website checklist</h2>
<table>
<thead><tr><th>Must-have</th><th>What it looks like</th><th>Why it gets calls</th></tr></thead>
<tbody>
<tr><td>Tap-to-call at the top</td><td>Phone number as a button that stays on screen on mobile</td><td>Most urgent searches happen on a phone</td></tr>
<tr><td>Emergency path</td><td>"Burst pipe or no water? Call now" with 24/7 hours if you offer them</td><td>Stressed callers don't read; they tap</td></tr>
<tr><td>Scheduled-work path</td><td>"Book an estimate" for water heaters, repipes, fixtures, remodels</td><td>Planners want a form or booking slot, not a phone call at midnight</td></tr>
<tr><td>A page per service</td><td>Drain cleaning, water heaters, leak repair, sewer line, gas line, fixtures</td><td>People search the job, and each page can rank for it</td></tr>
<tr><td>A page per main town</td><td>Real jobs, photos and reviews from that town</td><td>Matches "plumber in [town]" searches</td></tr>
<tr><td>Speed</td><td>Loads in a couple of seconds on a phone</td><td>Slow pages lose people before they see your number</td></tr>
<tr><td>Real reviews</td><td>Google reviews near the call and booking buttons</td><td>The last thing people check before calling</td></tr>
<tr><td>Pricing guidance</td><td>Service-call fee, starting prices or what affects the cost</td><td>Removes the fear of a surprise bill</td></tr>
<tr><td>Proof you're legit</td><td>License number, insurance, real photos of your team and trucks</td><td>Strangers are letting you into their home</td></tr>
<tr><td>Calls answered</td><td>Every call answered or texted back within seconds</td><td>A great site is wasted if calls hit voicemail</td></tr>
</tbody>
</table>

<h2>The plumbing website scorecard: grade yours out of 100</h2>
<p>Most "best plumbing websites" lists show pretty franchise sites and never say how they picked them. Here are the criteria we'd use, with points weighted by how much each one affects calls. Grade your own site on your phone, on a cell connection, in about 15 minutes.</p>
<table>
<thead><tr><th>Criterion</th><th>Points</th><th>How to check it</th></tr></thead>
<tbody>
<tr><td>Tap-to-call number visible without scrolling, on every page</td><td>15</td><td>Open three pages on your phone. Tap the number. Does it dial?</td></tr>
<tr><td>Separate emergency and estimate paths</td><td>15</td><td>Is there a "call now" option and a "book an estimate" option at the top?</td></tr>
<tr><td>One page per main service</td><td>10</td><td>Drain cleaning, water heaters, leaks, sewer lines: does each have its own page?</td></tr>
<tr><td>Pages for the main towns you serve, with real jobs</td><td>10</td><td>Do town pages show local photos or reviews, or just swap the town name?</td></tr>
<tr><td>Speed on a phone</td><td>10</td><td>Run the home page through ${PSI()}. Full points if the mobile Core Web Vitals pass.</td></tr>
<tr><td>Google rating and recent reviews near the buttons</td><td>10</td><td>Is your rating shown, and is the newest review from the last month?</td></tr>
<tr><td>License, insurance and real team photos</td><td>10</td><td>License number on the page? Photos of your own trucks and people, not stock?</td></tr>
<tr><td>Pricing guidance</td><td>5</td><td>Service-call fee, starting prices or what affects the cost</td></tr>
<tr><td>Hours and service area stated plainly</td><td>5</td><td>Could a caller tell in five seconds whether you'll come to them today?</td></tr>
<tr><td>Every call and form answered</td><td>10</td><td>Call your own number after hours and fill in your own form. What happens, and how fast?</td></tr>
</tbody>
</table>
<p><strong>80 or more:</strong> your site isn't the problem; look at reviews and your Google profile. <strong>50 to 79:</strong> fix the top three missing rows first, they're usually quick. <strong>Under 50:</strong> the site is likely costing you calls, and a rebuild may be cheaper than patching it.</p>

<h2>A small-shop plumbing website: the pages a one- or two-truck plumber needs</h2>
<p>The big franchise sites have hundreds of pages. A small shop doesn't need that. A site like this covers most of what gets calls:</p>
<ol>
<li><strong>Home page:</strong> what you do, where, your hours, your Google rating, and the two buttons.</li>
<li><strong>An emergency page:</strong> burst pipes, sewer backups, no water, led by the phone number.</li>
<li><strong>Four to six service pages</strong> for the jobs you want most, such as drain cleaning, water heaters, leak repair and repiping.</li>
<li><strong>Two to five town pages</strong> for the towns you most want work in, each with a real job or two.</li>
<li><strong>A reviews page</strong> linking to your Google profile.</li>
<li><strong>About and contact:</strong> your face, your license, your trucks, your number.</li>
</ol>
<p>That's roughly 10 to 15 pages. Add one service or town page a month from there, starting with what customers ask for most. A small shop can beat a franchise in its own town because its pages show real local jobs and its owner answers the phone.</p>

<h2>What should the top of a plumbing home page say?</h2>
<p>The part of the page people see before scrolling decides whether they stay. On the best plumber websites it answers four questions in a few seconds:</p>
<ul>
<li><strong>What do you do?</strong> "Plumbing and drain repair" in plain words, not a slogan.</li>
<li><strong>Where?</strong> The towns or area you cover.</li>
<li><strong>Can you come now?</strong> Your hours, and "24/7 emergency service" only if you really answer at night.</li>
<li><strong>Why you?</strong> Your Google rating and review count, licensed and insured, and a real photo of you or your team.</li>
</ul>
<p>Under that, the two buttons: call now, or book an estimate. Everything else (your story, your values, your awards) can wait further down the page.</p>

<h2>How do you separate emergency calls from scheduled estimates?</h2>
<p>A few practical ways, from simplest to most involved:</p>
<ol>
<li><strong>Two buttons, side by side.</strong> "Emergency: call now" and "Book an estimate". Put both at the top of the home page and on every service page.</li>
<li><strong>Different pages for different moods.</strong> Emergency pages (burst pipe, sewer backup, no hot water) lead with the phone number. Installation pages (water heater replacement, repiping) lead with an estimate form and what to expect.</li>
<li><strong>A short question on the form.</strong> "Is water leaking right now?" If yes, show the phone number instead of the form.</li>
<li><strong>Separate tracking numbers.</strong> A different number on emergency and estimate pages tells you which kind of call came from where. See <a href="/services/call-tracking">call tracking</a>.</li>
<li><strong>After-hours answering that knows the difference.</strong> An AI receptionist can ask whether it's an emergency, pass urgent calls to the on-call plumber and book the rest for the morning. See <a href="/marketing/plumbing/ai-answering-service">AI answering for plumbers</a>.</li>
</ol>

<h2>Service pages and town pages: the heart of plumber online visibility</h2>
<p>Plumber online visibility comes from three places working together: your Google Business Profile, your Google reviews and your website. The website's job is to give Google (and AI search tools) a clear page for each thing you do and each place you do it. A good service page answers: do you do this job, what's usually involved, what affects the price, how soon you can come, and how to book. A good town page shows real work in that town, not the same text with the name swapped. Ten real pages beat fifty copies.</p>

<h2>Speed and mobile: the part nobody sees until it's broken</h2>
<p>${VITALS()} set clear targets for a good experience: the main content should load within 2.5 seconds, the page should respond to a tap within 200 milliseconds, and things shouldn't jump around as it loads. Heavy sliders, autoplay videos and big uncompressed photos are the usual culprits on plumbing sites. Test your site on your own phone on a cell connection, not on office Wi-Fi.</p>

<h2>Reviews on a plumbing website: show them honestly</h2>
<p>Reviews do most of the persuading, so put them where people decide: next to the call button, on each service page (a drain review on the drain page) and on each town page. Show your Google rating and count, link to your Google profile so people can read them all, and keep them current. A wall of hand-picked quotes with no dates looks staged. Fresh reviews every week, with your replies, look like a busy, trusted shop.</p>

<h2>Common plumbing website mistakes</h2>
<ul>
<li><strong>The phone number is an image</strong> or buried in the footer, so it can't be tapped.</li>
<li><strong>One "Services" page</strong> listing twenty jobs in a paragraph instead of a page each.</li>
<li><strong>A contact form as the only option</strong> for emergencies.</li>
<li><strong>Stock photos</strong> of plumbers who don't work for you.</li>
<li><strong>Reviews that are years old</strong>, or a widget showing three cherry-picked quotes.</li>
<li><strong>No hours or service area</strong>, so callers don't know if you'll come.</li>
<li><strong>A site nobody updates</strong>: old prices, old phone numbers, a "new" blog post from 2021.</li>
</ul>

<h2>How to increase calls for plumbing and drain services</h2>
<p>A better website is one part. The calls usually come from the whole chain working:</p>
<ol>
<li>Show up: a complete Google Business Profile and a page for each service and town.</li>
<li>Look trusted: fresh Google reviews every week, with replies.</li>
<li>Make calling easy: tap-to-call, two clear paths, booking for planned work.</li>
<li>Catch every call: answer, or text back within seconds when you can't.</li>
<li>Bring customers back: drain maintenance and water heater reminders to past customers.</li>
</ol>
<p>Our guide on <a href="/guides/how-to-get-more-plumbing-customers">how to get more plumbing customers</a> lays this out week by week, and <a href="/guides/why-your-website-isnt-getting-leads">why your website isn't getting leads</a> helps diagnose an existing site.</p>

<h2>What does a plumbing website cost?</h2>
<p>Anywhere from a DIY builder subscription to several thousand dollars for an agency build, plus hosting and upkeep. We compare the options in <a href="/guides/plumber-website-cost">how much a plumber website costs</a>.</p>

<h2>How we build plumbing websites</h2>
<p>TableTurnerr builds and runs websites for plumbers, with a page for each service and main town, tap-to-call on every page, and separate paths for emergencies and estimates. Hosting and edits are included, along with Google Business Profile management: the website is ${"{{PRICE:website}}"}. Higher packages add AI call answering and missed-call text-back so the calls the site brings get picked up. See our <a href="/marketing/plumbing/contractor-websites">websites for plumbers</a>, get a <a href="/free-google-maps-audit">free Google Maps audit</a>, or see <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["What makes a good plumbing website?", "A tap-to-call number on every page, a separate emergency path and estimate path, a page for each service and main town, fast loading on phones, real Google reviews near the buttons, honest pricing guidance, and proof you're licensed and insured."],
      ["How do I separate emergency plumbing calls from scheduled estimates?", "Put an 'Emergency: call now' button next to a 'Book an estimate' button, build emergency pages around the phone number and installation pages around an estimate form, ask on the form whether water is leaking now, and use after-hours answering that passes emergencies to the on-call plumber."],
      ["How can a plumber improve online visibility?", "Work on three things together: a complete Google Business Profile, a steady flow of Google reviews, and a website with a page for each service and main town. Each one helps the others."],
      ["How do I get more calls for my plumbing and drain business?", "Show up on Google, look trusted with fresh reviews, make calling and booking easy, answer or text back every call, and remind past customers about drain maintenance and water heater checks."],
      ["How fast should a plumbing website load?", "Google's Core Web Vitals say the main content should load within 2.5 seconds and the page should respond to a tap within 200 milliseconds. Test on your phone on a cell connection."],
      ["Should a plumbing website show prices?", "Showing a service-call fee, starting prices or what affects the cost builds trust and filters out poor fits. You don't need to list exact prices for every job."],
      ["How many pages should a plumbing website have?", "A one- or two-truck shop does well with about 10 to 15: a home page, an emergency page, four to six service pages, a few town pages with real jobs, reviews, about and contact. Add one service or town page a month from there."],
      ["Do plumbers need a website if they have a Google Business Profile?", "Usually yes. The profile wins the map results, but the website explains each service, shows the towns you cover and real jobs, and gives Google and AI answers more to read. It also stays yours if your profile has a problem."],
      ["How do I know if my plumbing website is any good?", "Grade it with the 100-point scorecard above: tap-to-call on every page, separate emergency and estimate paths, service and town pages, mobile speed, recent reviews, proof you're licensed, pricing guidance, clear hours and every call answered."],
    ],
  },
];
