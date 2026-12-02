// Roofing "blueprint" guides, batch Roof4 (added 2026-12-02 from the roofer search-problem research,
// research/roofer-search-problems-2026-12-02.md). Each family will later be copied to other trades.
//
// Queries targeted and intent:
// 1. roofing-marketing-ideas: "roofing marketing ideas", "how to market a roofing company", "roofing marketing that works".
//    Intent: a roofing owner tired of random marketing wants to know which channels sign roofs for the least money.
//    Fills the gap in the <trade>-marketing-ideas family (11 trades had one, roofing did not). Ranks channels by cost per
//    SIGNED roof, roofing-specific: storm response, inspections, insurance-question pages, referral texts, yard signs,
//    Google profile, reviews, LSA, door-knock follow-up, past-customer campaigns.
// 2. google-business-profile-suspended-roofer: "google business profile suspended roofer", "roofing company google
//    listing suspended", "roofing GBP verification video", "service area business suspended". Intent: a roofer's profile
//    vanished or is stuck unverified (often right before or during storm season); why, and how to get it back.
// 3. chatgpt-recommend-roofing-company: "does chatgpt recommend my roofing company", "AI search for roofers", "AEO for
//    roofing companies". Intent: an owner heard homeowners ask ChatGPT for a roofer and wants to know if they show up,
//    how AI picks names (as far as is publicly known) and what to fix.
//
// Sources read 2026-12-01/02 (WebFetch): Google Business Profile guidelines (support.google.com/business/answer/3038177),
// suspended profiles (4569145), verification methods (7107242), video recording verification (14271705), local ranking
// (7091); Google Search Central "AI features and your website"; OpenAI help "ChatGPT search" (9237897); BrightLocal Local
// Consumer Review Survey 2026 (published Feb 11, 2026: 97% read reviews; AI use for recommendations 6% -> 45%; 82% read
// AI review summaries). Numbers taken from the research file with its source links: HomeAdvisor roof cost ($9,522),
// Roofing Contractor claims cost ($17,631) and homeowner surveys (2025: reviews 67% very important; 2026: word of mouth
// 74%), LocaliQ roofing search ads ($228.15 CPL), ResultCalls and Media Captain LSA ranges ($45-$120, $162),
// WBOC shared-lead example ($75 at 6%), AccuLynx 2026 (25% of
// homeowners use social to find roofers), AutoRev (storm call spike), Talkroute (30-40% after hours), WalkLists and
// PipelineOn (canvassing conversion and touches), Lilach Bullock AI Overviews study (88%).
// Left out as unverifiable: any yard sign or door hanger printing price (written as "say ..." assumptions), any state law
// on deductible waivers (owners told to check their state), any claim about exactly how ChatGPT ranks businesses (OpenAI
// says only that it uses multiple factors and placement is not guaranteed), Google's business redressal form URL (404).
// All close rates, response rates and call counts in the math are labeled examples for the owner to replace.
// TableTurnerr facts from OWNER-FACTS.md only; prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-12-02";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google (read 2026-12-01/02)
const G_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const G_SUSP = (t = "Google's help page on suspended profiles") => A("https://support.google.com/business/answer/4569145", t);
const G_APPEALS = (t = "Business Profile appeals tool") => A("https://support.google.com/business/?p=manage_appeals", t);
const G_VERIFY = (t = "Google's verification help page") => A("https://support.google.com/business/answer/7107242", t);
const G_VIDEO = (t = "Google's video verification page") => A("https://support.google.com/business/answer/14271705", t);
const G_RANK = (t = "Google's local ranking page") => A("https://support.google.com/business/answer/7091", t);
const G_AI = (t = "Google's page on AI features and your website") => A("https://developers.google.com/search/docs/appearance/ai-features", t);
const G_POLICY = (t = "Google's review policy") => A("https://support.google.com/contributionpolicy/answer/7400114", t);
// OpenAI
const OAI_SEARCH = (t = "OpenAI's ChatGPT search help page") => A("https://help.openai.com/en/articles/9237897-chatgpt-search", t);
// Research sources (links from research/roofer-search-problems-2026-12-02.md)
const HA_ROOF = (t = "HomeAdvisor") => A("https://www.homeadvisor.com/cost/roofing/install-a-roof/", t);
const RC_CLAIMS = (t = "Roofing Contractor") => A("https://www.roofingcontractor.com/articles/102271-roof-replacement-costs-jump-as-claims-decline", t);
const RC_2025 = (t = "Roofing Contractor's 2025 homeowner survey") => A("https://www.roofingcontractor.com/articles/100470-homeowners-survey-2025-a-customers-journey", t);
const RC_2026 = (t = "Roofing Contractor's 2026 homeowner survey") => A("https://www.roofingcontractor.com/articles/101774-homeowners-survey-the-roofing-customers-journey-in-2026", t);
const LOCALIQ = (t = "LocaliQ's home services ad benchmarks") => A("https://localiq.com/blog/home-services-search-advertising-benchmarks/", t);
const RESULTCALLS = (t = "ResultCalls") => A("https://resultcalls.com/blog/roofing-local-service-ads-how-to-get-google-guaranteed", t);
const MEDIACAPTAIN = (t = "Media Captain client data") => A("https://fastdigitalmarketing.com/costs/google-local-services-ads", t);
const WBOC = (t = "a 2026 breakdown of Angi and HomeAdvisor roofing leads") => A("https://www.wboc.com/online_features/press_releases/angi-and-homeadvisor-leads-for-roofers-their-real-cost-per-booked-job-2026/article_8a1352fb-2e25-598e-934c-6f7b3f710a79.html", t);
const ACCULYNX = (t = "AccuLynx's 2026 customer journey report") => A("https://acculynx.com/the-2026-roofing-customer-journey-5-strategies-to-meet-homeowner-expectations/", t);
const AUTOREV = (t = "one answering vendor") => A("https://autorev.ai/blog/roofing-storm-season", t);
const TALKROUTE = (t = "Talkroute") => A("https://talkroute.com/how-many-roofing-leads-are-you-losing-from-missed-calls/", t);
const WALKLISTS = (t = "WalkLists") => A("https://walklists.com/blog/roofing-canvassing-after-storm", t);
const PIPELINEON = (t = "PipelineOn") => A("https://pipelineon.com/blog/roofing-leads-after-storm/", t);
const BRIGHTLOCAL = (t = "BrightLocal's 2026 consumer survey") => A("https://www.brightlocal.com/research/local-consumer-review-survey/", t);
const AIO_STUDY = (t = "a 400-search study by Lilach Bullock") => A("https://www.lilachbullock.com/ai-overviews-local-services-study/", t);

const PHONE = `<a href="tel:+13323331008">(332) 333-1008</a>`;

export const guides = [
  // ------------------------------------------------------------------ 1. ROOFING MARKETING IDEAS
  {
    slug: "roofing-marketing-ideas",
    path: "/guides/roofing-marketing-ideas",
    title: "Roofing Marketing Ideas Ranked by Cost per Signed Roof",
    description: "Roofing marketing ideas ranked by what each signed roof costs: storm response, past customers, referrals, reviews, yard signs, LSA, ads and lead sites.",
    h1: "Roofing marketing ideas, ranked by what each signed roof costs you",
    lede: "The roofing marketing ideas that cost least per signed roof are the ones that use what you already have: past customers, referral texts, yard signs on finished jobs, a Google profile with steady reviews, and answering every call when a storm hits. Local Services Ads come next. Google search ads and shared lead sites cost the most per signed roof, so add them last.",
    eyebrow: "Roofing marketing",
    readMinutes: 10,
    article: { date: DATE },
    ctaTitle: "Want to see where your roofing leads are leaking?",
    content: `
<div class="callout"><p><strong>Short version:</strong> judge every idea by cost per <em>signed</em> roof, not cost per lead. A $75 lead that signs 6% of the time costs you $1,250 a roof. A text to 300 past customers costs almost nothing and reaches the people most likely to hire you or send a neighbor. Order of work: answer every call (storms especially), mine past customers and referrals, build Google reviews, put up yard signs, follow up on every inspection and door knock, write pages that answer insurance questions, then pay for LSA, then search ads.</p></div>

<h2>What is one signed roof worth?</h2>
<p>Every idea below gets measured against this number, so start with it. ${HA_ROOF()} puts the national average roof replacement at $9,522, with most homeowners paying $5,868 to $13,215. ${RC_CLAIMS()} reported that the average residential replacement paid through insurance claims hit $17,631 in 2025. Your number is your own average job, and that's the one to use.</p>
<p>The other number that matters is how people pick a roofer. In ${RC_2026()}, 74% of homeowners found their roofer through word of mouth. In the ${RC_2025("2025 edition")}, 67% said online reviews were extremely or very important. ${ACCULYNX()} found only 25% of homeowners use social media to find a roofer, while 70% of contractors advertise there. So the cheapest roofs come from people who already know you or know someone who does, and from looking trustworthy when a stranger checks your reviews.</p>

<h2>Which roofing marketing ideas cost least per signed roof?</h2>
<p>The formula is the same for every channel:</p>
<div class="callout"><p><strong>Cost per signed roof</strong> = what you spent ÷ roofs signed from it.<br>For paid leads: cost per lead ÷ share of leads that sign.<br><strong>Example (search ads):</strong> say you spend $1,500 a month at ${LOCALIQ("LocaliQ's")} roofing average of $228.15 per lead. That's about 6.6 leads. If 1 in 5 signs, you get 1.3 roofs, or about $1,141 per signed roof. On a $9,522 job, that's 12% of the ticket before you've bought a shingle.</p></div>
<p>Here's the ranking. Every close rate and response rate below is an example: track your own for a few months and redo the table. The ${A("/tools/cost-per-lead-calculator?trade=roofing", "cost per lead calculator with roofing numbers")} does the arithmetic.</p>
<table>
<thead><tr><th>Idea</th><th>Rough cost</th><th>Cost per signed roof (example assumptions)</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Answering every call, especially storm weeks</td><td>Your time, text-back or an answering service</td><td>Saves roofs you already paid to attract (math below)</td><td>Hail and wind events</td></tr>
<tr><td>Past-customer campaign (roof check-ups, gutters, roof age)</td><td>A few texts</td><td>300 past customers, 2% book something, half sign = 3 jobs for a few dollars each</td><td>Winter and slow weeks</td></tr>
<tr><td>Referral texts after install and on the anniversary</td><td>A thank-you gift, say $100 per signed referral</td><td>$100 plus the text</td><td>Neighbors and family</td></tr>
<tr><td>Google Business Profile and reviews</td><td>Free, a couple of hours a week</td><td>Your time only</td><td>Every "roofer near me" search</td></tr>
<tr><td>Yard signs on finished jobs</td><td>Say $25 a sign</td><td>If 1 sign in 10 leads to a signed roof, $250 per roof</td><td>Streets where you just worked</td></tr>
<tr><td>Inspection and door-knock follow-up</td><td>Texts and calls</td><td>Turns inspections you already did into signed roofs</td><td>Post-storm neighborhoods</td></tr>
<tr><td>Website pages that answer insurance questions</td><td>One-time writing time</td><td>Low once written; brings homeowners who are ready to book an inspection</td><td>Hail and wind markets</td></tr>
<tr><td>Local Services Ads</td><td>Pay per lead</td><td>$45 to $162 a lead (${RESULTCALLS()}; ${MEDIACAPTAIN()}). If 1 in 4 signs: $180 to $648</td><td>Steady calls with Google's badge</td></tr>
<tr><td>Google search ads</td><td>Pay per click plus management</td><td>$228.15 a lead (${LOCALIQ()}). If 1 in 5 signs: about $1,141</td><td>Replacements in a market you want to grow</td></tr>
<tr><td>Shared lead sites (Angi, HomeAdvisor)</td><td>Pay per lead plus fees</td><td>$75 a lead at a 6% close rate = $1,250 (${WBOC()})</td><td>A new company with no reviews yet</td></tr>
</tbody>
</table>

<h2>How much does a missed storm call cost a roofer?</h2>
<p>Storm response is the idea most roofers think they already do. The problem is capacity. ${AUTOREV("One answering vendor")} describes a roofer going from about 35 calls a week to 80 to 150 calls in the first 48 hours after a major storm, and ${TALKROUTE()} says 30% to 40% of storm calls come after hours. Those are vendor figures, so check them against your own phone records from the last storm.</p>
<div class="callout"><p><strong>Example:</strong> 100 calls in 48 hours × 50% missed × 60% real roof leads × 30% close × $9,522 average job = about <strong>$85,700</strong> in roofs that went to whoever answered. Put your own numbers in the ${A("/tools/missed-call-calculator?trade=roofing", "missed call calculator")}.</p></div>
<p>The fix doesn't have to be a bigger office. A text that goes out the second a call is missed ("Sorry we missed you, we're on a roof. Is this about storm damage? Reply with your address and we'll get you on the inspection list") saves many of them. An answering service or AI receptionist that can take several calls at once saves more. Set it up before storm season, not during it.</p>

<h2>How do you get more roofs from past customers and referrals?</h2>
<p>Most homeowners replace a roof once every couple of decades, so a past customer won't need a new roof soon. But they have neighbors, gutters, skylights, and a friend whose roof just leaked. Three texts a year cover most of it:</p>
<ul>
<li><strong>Two weeks after install:</strong> a thank-you and a Google review request with your direct link.</li>
<li><strong>On the install anniversary:</strong> "One year on your new roof. If a neighbor or friend needs a roofer, we'd be glad to help, and we'll send you a thank-you if they sign."</li>
<li><strong>After a storm in their area:</strong> "Hail came through your neighborhood last night. Want us to check your roof and gutters, free?"</li>
</ul>
<p>Then go further back. Past repair customers whose roofs are 15+ years old are your next replacement list. Keep the thank-you gift modest and the same for everyone, and send it only when the referral signs.</p>

<h2>How many Google reviews does a roofing company need?</h2>
<p>${G_RANK("Google says")} local results are based on relevance, distance and how well-known a business is, and that more reviews and positive ratings can help your local ranking. A simple target: pass the review count of the third roofer in the map results for your town. If they have 120 and you have 40, you need 81. Ask every past customer once (say 300 customers, 20% leave one = 60), then ask after every job.</p>
<p>It moves faster than most owners expect. Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days (${A("/results/presidential-roofing", "see the case study")}). Never pay for reviews or offer a discount for one: that breaks ${G_POLICY()}. Timing and scripts are in ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}, and the map side is in ${A("/guides/how-to-rank-higher-on-google-maps-for-roofers", "how to rank higher on Google Maps for roofers")}.</p>

<h2>Yard signs, inspections and door-knock follow-up</h2>
<ul>
<li><strong>Yard signs:</strong> ask the homeowner if you can leave a sign up for two weeks after the job. Neighbors watched the tear-off. Put your phone number in big type and "Roof replacement" under the name.</li>
<li><strong>Free inspections:</strong> the inspection isn't the win. The signed roof is. Text the homeowner the same day with photos and the next step, then follow up until they say yes or no.</li>
<li><strong>Door-knock follow-up:</strong> ${WALKLISTS()} reports 8% to 15% of homeowners agree to an inspection after a storm, versus 3% to 8% cold, and ${PIPELINEON()} says a lead takes 6 to 8 touches before it's truly cold. Most canvassing leads die after touch one because nobody follows up. Put every number your reps collect into one list and start automatic texts within the hour.</li>
</ul>
<p>Every unsold inspection and estimate is money already spent. The ${A("/tools/estimate-follow-up-texts?trade=roofing", "estimate follow-up text generator")} writes a 7-text, 2-voicemail sequence with your business name on it.</p>

<h2>Should a roofer write pages about insurance claims?</h2>
<p>Yes, carefully. After hail, homeowners search the insurance question before they search for a roofer: "does insurance cover hail damage on a roof", "will insurance pay for a new roof", "roof inspection after hail". Whoever answers that question plainly often gets the inspection call. Write one page per question on your website: what an inspection looks for, what "actual cash value" versus "replacement cost" means in plain words, why the homeowner's own policy and adjuster decide what's covered, and how to book an inspection. Don't promise a free roof, and check your state's rules before you say anything about deductibles.</p>

<h2>A 90-day plan for a small roofing company</h2>
<ol>
<li><strong>Days 1 to 30:</strong> turn on missed-call text-back. Text every past customer for a review. Fix your Google profile: "Roofing contractor" as the primary category, real photos, services listed, service area set. Write down your average job and close rate.</li>
<li><strong>Days 31 to 60:</strong> start anniversary and referral texts. Put yard signs on every job. Set a follow-up sequence for every inspection and door knock. Write your first two insurance-question pages.</li>
<li><strong>Days 61 to 90:</strong> if the calendar still has gaps, start Local Services Ads with a small budget and track cost per signed roof. Add search ads only after calls are answered and followed up, or you'll pay $228 for a lead that goes to voicemail.</li>
</ol>
<p>Not sure where you stand on Google? Our ${A("/free-google-maps-audit", "free Google Maps audit")} shows where you appear in your towns and how your reviews compare with the roofers above you.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. We set up and run the parts of this plan that slip when crews are busy: missed-call text-back with a texting AI that tries to book, AI answering that takes several storm calls at once, estimate follow-ups, past-customer campaigns, Google review requests (Google only, no gating) and your Google profile. If you run AccuLynx or JobNimbus, keep it for production; we connect through Zapier or Make. See ${A("/marketing/roofing", "marketing for roofing companies")}. Plans start at {{PRICE:from}}.</p>
`,
    faq: [
      ["What is the cheapest roofing marketing that works?", "Past customers and referrals. A text to past customers asking for a review, a referral or a storm check-up costs almost nothing, and word of mouth is how most homeowners find a roofer (74% in Roofing Contractor's 2026 survey). Answering every call during storms comes right alongside it."],
      ["How do I compare roofing lead sources?", "Divide what you spent on a channel by the roofs it signed. For paid leads, divide cost per lead by your close rate: a $75 lead that signs 6% of the time costs $1,250 per roof, while a $228 lead that signs 20% of the time costs about $1,141."],
      ["Are Google search ads worth it for roofers?", "They can be, but roofing is expensive: LocaliQ measured $228.15 per lead for roofing and gutters, the highest in home services. Fix call answering and estimate follow-up first, so the leads you pay for don't go to voicemail."],
      ["Do yard signs still work for roofers?", "Yes, on finished jobs with the homeowner's OK. Neighbors saw the work happen, and a sign with a large phone number for two weeks is cheap. Track calls that mention the sign to see your own numbers."],
      ["Should a roofing company advertise on social media?", "It's usually not first. AccuLynx's 2026 report found only 25% of homeowners use social media to find a roofer, though 70% of contractors advertise there. Photos of real jobs are worth posting, but past customers, reviews and Google come first."],
      ["How do I market a roofing company in winter?", "Use the slow months to text past customers, ask for reviews, follow up on old estimates and inspections, write website pages that answer insurance questions, and set up call answering before spring storms."],
    ],
  },

  // ------------------------------------------------------------------ 2. GBP SUSPENDED: ROOFERS
  {
    slug: "google-business-profile-suspended-roofer",
    path: "/guides/google-business-profile-suspended-roofer",
    title: "Google Business Profile Suspended? A Roofer's Fix Guide",
    description: "Why roofers' Google profiles get suspended or stuck unverified: shown addresses, keyword names, storm-town listings, video fails. Fix it and appeal.",
    h1: "Roofer's Google Business Profile suspended or stuck unverified: why it happens and how to get it back",
    lede: "Roofing profiles usually get suspended for a public home address on a service-area business, a name stuffed with keywords like \"Hail Damage Roof Repair Denver\", a second listing for a storm town or for gutters, or a P.O. box or virtual office address. Fix the cause first, gather documents that match the profile exactly, then file one appeal in Google's appeals tool. If you're stuck unverified instead, the fix is usually a better verification video.",
    eyebrow: "Google Business Profile",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Get verified for free in under 3 days. Call (332) 333-1008.",
    content: `
<div class="callout"><p><strong>Short version:</strong> if your profile is <em>suspended</em>, open Google's ${G_APPEALS()} to read the reason, fix the cause (name, address, extra listings, phone), then submit one appeal with documents whose name and address match the profile. Google says appeals can only be submitted once, so don't appeal an unfixed profile. If your profile is <em>stuck unverified</em>, it's usually the video: Google wants one live, unedited take of at least 30 seconds showing where you're based, your tools, and proof you run the business. Don't make a new profile either way. Stuck? Call ${PHONE}: our offer is to get you verified for free in under 3 days. Google makes the final decision.</p></div>

<h2>Why was my roofing company's Google profile suspended?</h2>
<p>${G_SUSP()} says only that Google may suspend or disable profiles that don't follow its guidelines. The appeals tool tells you the reason for yours. For roofers, these are the rules in ${G_GUIDE()} that most often cause trouble:</p>
<table>
<thead><tr><th>What's on the profile</th><th>The rule it breaks</th><th>The fix</th></tr></thead>
<tbody>
<tr><td>Your home address showing on a roofing company customers never visit</td><td>Google says a service-area business "should hide your business address from customers."</td><td>Clear the address from public view and set service areas instead.</td></tr>
<tr><td>"Summit Roofing - Hail Damage Repair &amp; Free Inspections Denver"</td><td>Google lists service information, location information and marketing taglines among things you can't add to a business name.</td><td>Use only the name on your license, trucks, signs and invoices: "Summit Roofing".</td></tr>
<tr><td>A new listing in each town a storm hit, or separate listings for gutters and siding</td><td>"There should only be one profile per business," and only one per real location with its own staff.</td><td>Keep one profile for your base. Add the storm towns as service areas and gutters and siding as services.</td></tr>
<tr><td>A UPS Store box, a P.O. box or a virtual office suite</td><td>P.O. boxes and remote mailboxes "aren't acceptable," and a virtual office you don't work from isn't eligible.</td><td>Use the address you really run the business from, usually home or a shop, and hide it if customers don't visit.</td></tr>
<tr><td>A tracking or lead-company number that rings a call center</td><td>The number "must be under the direct control of the business," and numbers that redirect people to landing pages aren't allowed.</td><td>Use a local number that rings your business.</td></tr>
<tr><td>A service area covering half the state</td><td>Service areas "shouldn't extend farther than about 2 hours of driving time" from your base, though Google says larger areas may suit some businesses.</td><td>Trim to the towns you really work in.</td></tr>
</tbody>
</table>

<h2>Why roofing profiles get a closer look</h2>
<p>Roofing has storm chasers: crews that roll into a hail-hit town, put up a listing with a local-sounding name, work the area for a few months and leave. From the outside, a real local roofer can look the same. A keyword-stuffed name, a listing in a town where you have no office, a mailbox address, a number that rings somewhere else: each one is a pattern Google's rules are written against. You may be completely legit and still trip the same wires.</p>
<p>The fix is to look exactly like what you are: one business, one real base, one local phone, one real name, and the towns you serve listed as service areas. And don't copy the storm chaser in the map results with a keyword name. Fighting back with the same tricks puts your own profile at risk.</p>

<h2>How to fix a suspended roofing profile, step by step</h2>
<ol>
<li><strong>Read the decision.</strong> Open the ${G_APPEALS()} with the Google account that owns the profile, pick the profile and the decision, and note the reason and policy.</li>
<li><strong>Fix the cause first.</strong> Strip the name back to your real name. Hide your home address. Remove extra town or gutter listings. Swap any forwarding number for a local line that rings you.</li>
<li><strong>Gather matching documents.</strong> Google lists official business registration, a business license, tax certificates, and utility bills (electricity, phone, water, internet). The name and address should match the profile. If your state licenses roofers, that license is strong proof you do the work.</li>
<li><strong>Write a short, factual note.</strong> Example: "We're a licensed roofing contractor based in Aurora serving Denver metro homes. We removed 'Hail Damage Repair Denver' from the name to match our license, hid our home address, and deleted a second listing we made for Parker after last summer's hail. Attached: LLC registration, state license and a phone bill."</li>
<li><strong>Submit once and wait.</strong> Google says appeals can only be submitted once and that it emails you the decision. It doesn't publish a timeframe.</li>
<li><strong>If it's denied,</strong> Google says it may do an additional review to prove your eligibility. Bring evidence you didn't send the first time.</li>
</ol>
<p>Our general guides walk through the screens: ${A("/blog/google-business-profile-suspended", "Google Business Profile suspended?")} and ${A("/guides/google-business-profile-suspended-service-area", "service-area business suspended")}.</p>
<p><strong>Account restriction?</strong> That's different. Google says when your account is restricted, every profile it manages is suspended and you can't create or claim others. Lift the restriction from your account page first, then appeal the profile.</p>

<h2>Stuck unverified: what a roofer's verification video needs</h2>
<p>Not suspended, just stuck? ${G_VERIFY()} says Google picks the verification methods automatically and they can't be changed, and that reviews take up to 5 business days, rarely longer. Many roofers get offered a video recording. ${G_VIDEO()} sets the rules for service-area businesses:</p>
<ul>
<li><strong>One take.</strong> An unedited, complete recording with no breaks, at least 30 seconds, recorded live. No pre-recorded clips.</li>
<li><strong>Where you're based.</strong> Street signs, nearby landmarks or other identifiers at the business address. Google says to avoid empty land or spots with no clear markers. Working from home? Google says you can record landmarks and signs in your immediate neighborhood.</li>
<li><strong>Your equipment.</strong> The professional tools and equipment you use: ladders, nail guns, tear-off shovels, a trailer, shingle bundles.</li>
<li><strong>Proof you run it.</strong> Yourself performing a service or getting into business-only assets. Google gives unlocking a van with your business branding as an example, and says documents can include a business permit, invoice or utility bill.</li>
<li><strong>Never show</strong> bank, tax or ID numbers, or other people's faces.</li>
</ul>
<p>If the video comes back "Not successful", tap Review issues, then record a new one with everything from the first video plus what was missing. Our ${A("/guides/google-business-profile-video-verification", "video verification shot list")} walks through what to film, and ${A("/guides/google-business-profile-verification-problems", "verification problems")} explains each status.</p>
<p>Got a postcard instead? Google says most arrive within 14 days and codes expire after 30. Don't request a new code, and don't edit your name, address or category while you wait, or the code won't work.</p>

<h2>What does every week offline cost a roofer?</h2>
<div class="callout"><p><strong>Example:</strong> say your profile brought 12 calls a month before it went dark (check the calls figure in your profile's performance report). If half are real roof leads and 1 in 4 of those signs at $9,522: 12 × 50% × 25% × $9,522 = about <strong>$14,300 a month</strong>, or roughly $3,300 a week. Use your own numbers.</p></div>
<p>While you wait: keep your website, Bing, Apple Maps and other listings current, make sure every call gets answered or texted back, and ask past customers for referrals.</p>

<h2>What not to do while suspended</h2>
<ul>
<li><strong>Don't create a new profile.</strong> Google's suspension page says: "Do not create a new Business Profile for the same business."</li>
<li><strong>Don't keep editing.</strong> Make your fixes once, then leave it alone.</li>
<li><strong>Don't pay for "guaranteed reinstatement".</strong> Only Google decides.</li>
<li><strong>Don't rename to match your marketing.</strong> If your documents say "Summit Roofing LLC", the profile should say "Summit Roofing".</li>
</ul>

<h2>A real example: months stuck, verified 3 days after one call</h2>
<p>Cooling Comfort Inc., an HVAC company in Inglewood, California, had been stuck unverified for months. It was verified 3 days after one free consultation call with us (${A("/results/cooling-comfort", "Cooling Comfort case study")}). Different trade, same service-area rules a roofer faces.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. If your profile is stuck or suspended, call ${PHONE}. For verification, our offer is to get you verified for free in under 3 days on one free call. Google makes the final decision on every verification and appeal, so we won't promise an outcome, but we'll make sure your side is right. After that, ${A("/marketing/roofing/google-business-profile", "Google Business Profile management for roofers")} means we manage the profile and keep it inside the rules. It costs {{PRICE:gbp}}, and you stay the owner. The full setup checklist is in ${A("/guides/google-business-profile-for-roofers", "Google Business Profile for roofers")}.</p>
`,
    faq: [
      ["Why was my roofing company's Google Business Profile suspended?", "Common roofer causes are a home address shown on a service-area business, extra words in the name like services, towns or free inspections, a second listing for a storm town or for gutters, a P.O. box or virtual office address, or a phone number that rings a call center. The appeals tool shows the reason Google gave."],
      ["Can a roofer have a Google listing in every town they serve?", "No, unless you have a real, staffed location in each one. Google allows one profile per business per real location. List the other towns as service areas, which Google says shouldn't go beyond about 2 hours of driving from your base."],
      ["Can I put Hail Damage or Free Inspections in my roofing company's Google name?", "No. Google's guidelines don't allow service information, location information or marketing taglines in the business name. Use the name on your license, trucks and invoices."],
      ["What should a roofer show in a Google verification video?", "One live, unedited take of at least 30 seconds showing street signs or landmarks near your business address, the tools and equipment you work with, and proof you run the business, such as unlocking a branded truck or showing an invoice or permit. Don't show ID or bank numbers or other people's faces."],
      ["How many times can I appeal a Google Business Profile suspension?", "Google says appeals can only be submitted once per decision. If it's denied, Google may do an additional review, so bring new evidence you didn't include the first time."],
      ["Should I make a new profile while mine is suspended?", "No. Google says not to create a new Business Profile for the same business. Fix the cause and appeal the existing one."],
      ["Can TableTurnerr get my roofing profile verified?", "Call (332) 333-1008. Our offer is to get you verified for free in under 3 days: we go through your profile and the verification steps with you on a free call. Cooling Comfort was verified 3 days after one call. Google makes the final decision."],
    ],
  },

  // ------------------------------------------------------------------ 3. CHATGPT RECOMMEND ROOFING COMPANY
  {
    slug: "chatgpt-recommend-roofing-company",
    path: "/guides/chatgpt-recommend-roofing-company",
    title: "Does ChatGPT Recommend Your Roofing Company? How to Check",
    description: "Find out if ChatGPT names your roofing company: how AI assistants pick local roofers, a 5-prompt self-test you can run today, and what to fix first.",
    h1: "Does ChatGPT recommend your roofing company? How AI picks roofers, and a 5-prompt test",
    lede: "Ask ChatGPT for the best roofer in your town and it will usually name a handful of companies, not ten blue links. Nobody outside OpenAI knows exactly how it picks them, but it searches the web and local business listings, so the roofers it names tend to have strong reviews, the same details everywhere, clear service pages and mentions on other sites. Run the 5 prompts below today to see where you stand.",
    eyebrow: "AI search for roofers",
    readMinutes: 9,
    article: { date: DATE },
    ctaTitle: "Want to know if AI recommends your roofing company?",
    content: `
<div class="callout"><p><strong>Short version:</strong> homeowners are starting to ask AI instead of scrolling. ${BRIGHTLOCAL()} found 45% of consumers used AI tools for local business recommendations, up from 6% a year earlier. To check whether you show up, run the 5 prompts below in ChatGPT, Gemini and Google's AI Mode. If you're missing or described wrong, the fixes are the same basics that win on Google Maps: a complete Google profile, steady reviews, the same name, phone and towns everywhere, a page for each service you sell, and other sites that mention you.</p></div>

<h2>How does ChatGPT pick a roofing company?</h2>
<p>Here is what OpenAI says publicly, from ${OAI_SEARCH()}:</p>
<ul>
<li>ChatGPT search "sometimes partners with other search providers," and usually rewrites the question into one or more searches it sends to them.</li>
<li>It may use your approximate location to give local results, and uses third-party providers for things like nearby business listings.</li>
<li>It ranks results "using multiple factors intended to help users find relevant, reliable information," and "placement is not guaranteed."</li>
<li>To be included, a website must let OpenAI's search crawler (OAI-SearchBot) in.</li>
</ul>
<p>Google is similar. ${G_AI()} says there are no special requirements to appear in AI Overviews or AI Mode: your pages need to be indexed and eligible to show in Search, and it lists keeping your Business Profile up to date as a best practice. ${AIO_STUDY()} found AI Overviews on 88% of local-service searches.</p>
<p>What that means in practice: AI assistants mostly repeat what the web already says about you. They read your website, your listings, your reviews and other sites that mention you, then summarize. Anyone who promises a guaranteed spot in ChatGPT is guessing.</p>

<h2>The 5-prompt self-test (takes 15 minutes)</h2>
<p>Open ChatGPT in a private browser window (logged out, or with memory off, so it doesn't know who you are) and make sure it searches the web. Then run the same prompts in Gemini and in Google's AI Mode. Swap in your town and company name.</p>
<ol>
<li><strong>"Who are the best roofing companies in [town]?"</strong> The core test. Are you named?</li>
<li><strong>"My roof is leaking after last night's storm in [town]. Who should I call?"</strong> The urgent version. AI tends to favor companies that clearly offer emergency or storm repair.</li>
<li><strong>"Which roofers in [town] do hail damage inspections and help with insurance claims?"</strong> The storm-season money question.</li>
<li><strong>"Is [your company] a good roofer? What do reviews say?"</strong> Checks whether the AI knows you, and whether its summary of your reviews is fair.</li>
<li><strong>"Compare [your company] and [the roofer you lose to most] for a roof replacement in [town]."</strong> Shows what the AI thinks the other company does better.</li>
</ol>
<p>Answers change between runs, so do each prompt twice. Score it like this:</p>
<table>
<thead><tr><th>Check</th><th>Good</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Named in prompts 1 to 3?</td><td>Yes, in most runs</td><td>Never, or only for prompt 4 where you typed your name</td></tr>
<tr><td>Facts right?</td><td>Phone, towns and services match today</td><td>Old phone, wrong town, "residential only" when you do commercial</td></tr>
<tr><td>Review summary fair?</td><td>Matches your recent reviews</td><td>Repeats one old complaint</td></tr>
<tr><td>Sources cited</td><td>Your site, your Google profile, local directories</td><td>Only a lead site or a list you're not on</td></tr>
</tbody>
</table>

<h2>What is being recommended by AI worth to a roofer?</h2>
<div class="callout"><p><strong>Example:</strong> start asking every new caller "how did you find us?" Say 3 calls a month start with an AI answer. If 1 in 3 becomes a signed roof at the ${HA_ROOF("HomeAdvisor")} average of $9,522: 3 ÷ 3 × $9,522 = <strong>$9,522 a month</strong>. Now flip it: if a competitor is named in your place, that's what goes to them. Use your own count and average job.</p></div>

<h2>Why isn't ChatGPT recommending my roofing company?</h2>
<p>Match what you saw in the test to the likely cause:</p>
<table>
<thead><tr><th>What you saw</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Not named at all</td><td>Thin footprint: few reviews, a weak Google profile, a one-page website</td><td>Complete your Google profile, build reviews, add service pages</td></tr>
<tr><td>Named with wrong details</td><td>Different name, phone or address across listings</td><td>Make Google, Bing, Apple Maps, BBB, Yelp and Facebook match exactly</td></tr>
<tr><td>Described vaguely ("offers roofing services")</td><td>Website doesn't say what you do, where</td><td>One page each for replacement, repair, storm and hail, inspections, metal or flat roofs, with the towns you serve</td></tr>
<tr><td>Competitor named from a "best roofers in [town]" list</td><td>They're mentioned on other sites and you aren't</td><td>Get listed where homeowners look: chamber of commerce, BBB, manufacturer contractor finders, local news, sponsorships</td></tr>
<tr><td>Review summary repeats an old complaint</td><td>Too few recent reviews to outweigh it</td><td>Ask every customer for a Google review and reply to every review</td></tr>
<tr><td>Your site never cited</td><td>Site blocks crawlers or hides text in images</td><td>Allow Googlebot and OAI-SearchBot in robots.txt; put services and towns in plain text</td></tr>
</tbody>
</table>

<h2>What to fix first, in order</h2>
<ol>
<li><strong>Your Google Business Profile.</strong> Primary category "Roofing contractor", every service listed, real photos, service areas set, hours current. Google tells site owners to keep it current for AI features too. Checklist: ${A("/guides/google-business-profile-for-roofers", "Google Business Profile for roofers")}.</li>
<li><strong>Reviews, steadily.</strong> ${BRIGHTLOCAL("BrightLocal")} also found 82% of consumers read AI-generated review summaries. Those summaries are built from your reviews, so recent reviews that mention the job ("replaced our roof after hail in Parker, cleaned up every nail") give the AI better material. How: ${A("/guides/how-to-get-more-google-reviews-for-roofers", "how to get more Google reviews for roofers")}.</li>
<li><strong>Clear service pages.</strong> A homeowner's question, answered in plain words, on a page with your name and town. Pages that answer "does insurance cover hail damage" or "how long does a roof replacement take" are the kind of thing AI quotes. If your site can't do this, see ${A("/guides/roofing-website-cost", "what a roofing website costs")}.</li>
<li><strong>The same details everywhere.</strong> One name, one phone, one set of towns across every listing.</li>
<li><strong>Mentions elsewhere.</strong> Manufacturer certifications with a public contractor finder, local association memberships, a community sponsorship that gets written up. These are the "other sites say so" signals AI leans on.</li>
</ol>
<p>Our ${A("/blog/how-to-get-recommended-by-chatgpt", "guide to getting recommended by ChatGPT")} covers the same steps for any business, and ${A("/guides/aeo-for-home-services", "AEO for home services")} explains how answer engines read a site.</p>

<h2>What do homeowners ask AI about roofs?</h2>
<p>People don't only ask "who's the best roofer". They ask the questions that come before the call, and the AI answers with whatever pages explain it best, sometimes with a roofer's name attached. These are worth a plain-words page each on your site, written for your town:</p>
<ul>
<li>How much does a roof replacement cost in [town]? (Give a real range and what moves it: size, pitch, layers to tear off, material.)</li>
<li>Does homeowners insurance cover hail damage on a roof? (Explain inspections and why the policy and adjuster decide. Don't promise a free roof.)</li>
<li>Should I repair or replace my roof?</li>
<li>How long does a shingle roof last, and how long does a metal one last?</li>
<li>How long does a roof replacement take, and do I need to be home?</li>
<li>How do I spot a storm chaser, and what should I ask a roofer before signing?</li>
</ul>
<p>That last one works in your favor. A local roofer with a real address in the service area, years of reviews and a license number on the website is what most consumer advice tells homeowners to look for.</p>

<h2>What happens after the AI names you?</h2>
<p>The homeowner still has to reach you. AI answers often include a link, a phone number or a map listing for each company named. If that call goes to voicemail while you're on a roof, the homeowner taps the next name on the list. Being recommended only pays if the call gets answered or texted back within minutes. Put your own numbers in the ${A("/tools/missed-call-calculator?trade=roofing", "missed call calculator")} to see what unanswered calls cost you now.</p>

<h2>How long until AI notices the changes?</h2>
<p>Nobody publishes a timeline. Google profile edits show once Google approves them. New website pages have to be crawled and indexed before Google or ChatGPT's search partners can use them, and reviews build up over months. Run the same 5 prompts once a month, write down the results, and judge by the trend rather than one answer.</p>

<h2>Where we fit</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. Our ${A("/free-google-maps-audit", "free Google Maps audit")} checks your Google presence and your AI visibility, so you can see whether assistants name you before you spend anything. If you want help after that, ${A("/services/ai-search-optimization", "AI search optimization")} builds the pages, listings and reviews AI tools draw on. It costs {{PRICE:aeo}}. No one can guarantee a spot in ChatGPT, and we won't.</p>
`,
    faq: [
      ["Does ChatGPT recommend local roofing companies?", "Yes, when it searches the web it often names a few local roofers. OpenAI says ChatGPT search works with other search providers, can use your approximate location, and ranks results using multiple factors. It also says placement is not guaranteed."],
      ["How do I check if ChatGPT recommends my roofing company?", "Open ChatGPT in a private window with web search on and ask: who are the best roofing companies in your town, who to call for a storm leak, which roofers do hail inspections, whether your company is good, and how you compare to a competitor. Run each twice, then repeat in Gemini and Google's AI Mode."],
      ["Why doesn't ChatGPT mention my roofing company?", "Usually because there's little about you online for it to find: few reviews, an incomplete Google profile, a website without clear service pages, details that don't match across listings, or no mentions on other sites. A site that blocks OpenAI's search crawler also can't be cited."],
      ["Can I pay to be recommended by ChatGPT?", "OpenAI's ChatGPT search help page doesn't mention any paid placement for businesses, and it says placement is not guaranteed. Be wary of anyone selling guaranteed AI recommendations."],
      ["Do Google reviews affect AI recommendations?", "They likely matter. BrightLocal's 2026 survey found 82% of consumers read AI-generated review summaries, which are built from reviews, and Google says more reviews and positive ratings can help local ranking. Recent, detailed reviews give AI tools better material."],
      ["Is AI search optimization different from SEO for roofers?", "Mostly it's the same foundation: a complete Google profile, reviews, consistent listings and clear pages. Google says there are no special requirements to appear in AI Overviews beyond being indexed and eligible for Search. The difference is writing pages that answer homeowners' questions directly."],
    ],
  },
];
