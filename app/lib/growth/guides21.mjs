// Trade guide (added 2026-11-28 by the daily growth task): "best keywords for handyman" had 12 impressions at
// position ~27 in Search Console with no page written for it. The ranking pages (agency blogs) are long keyword
// lists with search volumes that disagree with each other. This guide skips made-up volumes and answers the real
// question: which phrases a handyman should target, and where each one goes (profile, website, reviews).
// Google sources below were read 2026-11-28. TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-11-28";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Sources (read 2026-11-28)
const SPAM = (t = "Google's spam policies") => A("https://developers.google.com/search/docs/essentials/spam-policies", t);
const STARTER = (t = "Google's SEO starter guide") => A("https://developers.google.com/search/docs/fundamentals/seo-starter-guide", t);
const GBP_RULES = (t = "Google Business Profile guidelines") => A("https://support.google.com/business/answer/3038177", t);
const GBP_PERF = (t = "Google's performance help page") => A("https://support.google.com/business/answer/9918094", t);
const RANK = (t = "Google says") => A("https://support.google.com/business/answer/7091", t);

export const guides21 = [
  {
    slug: "handyman-seo-keywords",
    path: "/guides/handyman-seo-keywords",
    title: "Best Keywords for a Handyman Business and Where to Use Them",
    description: "The keywords handyman customers really search: jobs, problems, costs and towns. Where each one goes on your Google profile and website, and what to avoid.",
    h1: "The best keywords for a handyman business, and where to put them",
    lede: "The best keywords for a handyman are the jobs and problems your customers type, plus your town: \"TV mounting\", \"drywall repair\", \"fix squeaky door\", \"handyman in [city]\". \"Handyman near me\" matters most, but you don't win it with a keyword. You win it with your Google Business Profile, reviews and distance. Here's which phrases to target and exactly where each one goes.",
    eyebrow: "Handyman marketing", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want us to set this up for your handyman business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> list every job you do as a service on your Google Business Profile, give your best-paying jobs their own page on your website, write the way customers talk ("fix hole in wall", not "drywall remediation"), add a page for each main town you serve, and get reviews that name the job. Never put keywords in your business name, and never stuff lists of towns or phrases onto a page.</p></div>

<h2>What does "keyword" mean for a handyman?</h2>
<p>A keyword is just the words a customer types into Google. For a handyman, almost every search falls into one of five groups. Knowing the group tells you where the phrase belongs.</p>
<table>
<thead><tr><th>Type of search</th><th>Examples</th><th>Where you win it</th></tr></thead>
<tbody>
<tr><td>General "near me"</td><td>handyman near me, handyman services, local handyman</td><td>Google Business Profile: category, reviews, distance</td></tr>
<tr><td>A specific job</td><td>TV mounting, drywall repair, furniture assembly, ceiling fan installation, door repair, grab bar installation</td><td>Services on your profile + a page per main job on your site</td></tr>
<tr><td>A problem</td><td>fix hole in wall, door won't close, leaky faucet, squeaky floor, loose railing</td><td>Job pages and short answers written in customer words</td></tr>
<tr><td>Cost questions</td><td>handyman hourly rate, cost to mount a TV, cost to patch drywall</td><td>A pricing or "what affects the cost" section on each job page</td></tr>
<tr><td>Town or area</td><td>handyman in [town], [town] handyman, handyman [ZIP]</td><td>Service area on your profile + a page per main town</td></tr>
</tbody>
</table>
<p>Keyword tools give very different search volumes for the same phrase, so don't chase numbers. Chase the jobs you want more of, in the words your customers use.</p>

<h2>Why "handyman near me" isn't won with a keyword</h2>
<p>When someone searches "handyman near me", Google shows the map first. ${RANK()} it ranks local results mainly on relevance, distance and prominence, and that reviews and complete, accurate information help. You can't put "near me" on your website and rank for it. What moves you up:</p>
<ul>
<li>The right primary category on your Google Business Profile (Google writes it as "Handyman/Handywoman/Handyperson").</li>
<li>Every service filled in, with a short description.</li>
<li>A service area that matches where you really work.</li>
<li>Steady new Google reviews, with a reply to each one.</li>
<li>Real photos of your work, added every month.</li>
</ul>
<p>More on this in <a href="/guides/how-to-rank-higher-on-google-maps">how to rank higher on Google Maps</a> and our <a href="/marketing/handyman/google-business-profile">Google Business Profile service for handymen</a>.</p>

<h2>The job keywords worth a page of their own</h2>
<p>Handyman customers rarely search "handyman" when they know what they need. They search the job. Give your best jobs their own page on your website, each answering what the customer wants to know: do you do it, what it usually involves, what affects the price, how soon you can come, and how to book. Good candidates for most handymen:</p>
<ul>
<li>TV mounting and wall mounting (shelves, mirrors, art)</li>
<li>Drywall repair and patching</li>
<li>Door repair and installation (interior, storm, screen doors)</li>
<li>Furniture and equipment assembly</li>
<li>Ceiling fan and light fixture installation</li>
<li>Grab bars and small accessibility updates</li>
<li>Caulking, trim and baseboard work</li>
<li>Deck and fence repair</li>
<li>Gutter cleaning and small exterior repairs</li>
<li>Faucet, toilet and garbage disposal replacement (where your state allows it)</li>
</ul>
<p>Pick the jobs that pay best and fit your schedule, not every job you've ever done. Ten strong pages beat forty thin ones. If you're licensed or insured, say so on every page: "licensed handyman" and "insured handyman" are real searches, but only use them if they're true, and check what your state allows a handyman to do without a contractor's license.</p>

<h2>Write the way customers talk</h2>
<p>You know the trade words. Your customers don't. A homeowner types "fix hole in wall", "door rubbing on frame" or "TV on brick fireplace", not trade terms. ${STARTER()} makes the same point: think about the words a user might search for, and use them naturally.</p>
<p>Three easy ways to find the real words:</p>
<ol>
<li><strong>Listen to calls and texts.</strong> Write down how customers describe the job in their first message. Those are your keywords.</li>
<li><strong>Check your Google Business Profile's Searches report.</strong> It shows the search terms people used to find your profile. Per ${GBP_PERF()}, it's only available for verified profiles and updates at the start of each month.</li>
<li><strong>Type a job into Google and look at the suggestions</strong> and the "People also ask" box. Those questions make good headings and FAQ answers.</li>
</ol>
<p>If you have a website, Google Search Console (free) shows the exact searches your pages appeared for. Use it once a month to see which jobs get attention and which pages need work.</p>

<h2>Where each keyword goes</h2>
<table>
<thead><tr><th>Place</th><th>What goes there</th></tr></thead>
<tbody>
<tr><td>Business name</td><td>Your real business name only. No keywords, no towns.</td></tr>
<tr><td>Primary category</td><td>Handyman/Handywoman/Handyperson</td></tr>
<tr><td>Profile services</td><td>Every job you do, each with a one or two sentence description</td></tr>
<tr><td>Profile description</td><td>What you do, where, and what makes you the safe choice (licensed, insured, years in business), written for people</td></tr>
<tr><td>Website page titles</td><td>The job and the area, e.g. "TV Mounting in [Town] | [Business]"</td></tr>
<tr><td>Website headings</td><td>The questions customers ask: "How much does it cost to mount a TV?"</td></tr>
<tr><td>Town pages</td><td>One page per main town, with real jobs you did there and local reviews</td></tr>
<tr><td>Review replies</td><td>Thank the customer and name the job naturally: "Glad the new storm door closes right."</td></tr>
<tr><td>Photo captions and posts</td><td>The job and the town, in plain words</td></tr>
</tbody>
</table>

<h2>What to avoid (it can cost you your listing)</h2>
<ul>
<li><strong>Keywords in your business name.</strong> "Mike's Handyman Services TV Mounting Drywall [City]" breaks the ${GBP_RULES()}, which say the name should match your real-world name. Competitors can report it, and it can lead to a suspension. If yours already has extras, see <a href="/guides/google-business-profile-suspended">what to do if your profile is suspended</a> before you change anything.</li>
<li><strong>Keyword stuffing.</strong> ${SPAM()} list blocks of city names and phrases repeated unnaturally as spam. A footer listing 40 towns or a page that repeats "best handyman near me" ten times can hurt you.</li>
<li><strong>Copy-paste town pages.</strong> Twenty pages that only swap the town name are thin. Write a page for a town only when you have real jobs, photos or reviews from there.</li>
<li><strong>A second Google profile.</strong> One business gets one profile. A separate listing for "TV mounting" breaks Google's rules.</li>
</ul>

<h2>Reviews do keyword work for you</h2>
<p>When a customer writes "mounted our TV over the fireplace and hid the wires", that review helps the next person searching for that job decide to call. You can't tell customers what to write, but you can make reviews more specific by asking right after the job and mentioning the work in your request: "Thanks for having us out to fix the deck railing today." Ask every customer, the same way, and never offer anything in return. See <a href="/guides/how-to-get-more-google-reviews">how to get more Google reviews</a> and our <a href="/marketing/handyman/review-generation">review service for handymen</a>.</p>

<h2>A one-hour keyword plan for this week</h2>
<ol>
<li>Write down your 10 best-paying jobs and the towns you most want work in.</li>
<li>Open your Google Business Profile and make sure each job is in the services list with a short description.</li>
<li>Check your business name has no extra keywords and your primary category is Handyman/Handywoman/Handyperson.</li>
<li>Look at the Searches report in your profile's performance section and note any jobs you're missing.</li>
<li>Pick your top 3 jobs and make sure each has its own page on your website, with the price question answered.</li>
<li>Start asking every customer for a Google review the day the job is done.</li>
</ol>
<p>Want more ideas beyond keywords? Read our <a href="/guides/handyman-marketing-ideas">handyman marketing ideas</a> and <a href="/guides/handyman-website-cost">what a handyman website costs</a>.</p>

<h2>What we do for handymen</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. For handymen we set up and manage your Google Business Profile, build a website with a page for each main job and town, ask every customer for a Google review and text back every missed call. We sell {{PRICE:plans}}, month to month. Not sure where you stand? Our <a href="/free-google-maps-audit">free Google Maps audit</a> shows where you rank in your area and what to fix first. See <a href="/marketing/handyman">handyman marketing</a> or <a href="/pricing">pricing</a>.</p>
`,
    faq: [
      ["What are the best keywords for a handyman business?", "The jobs and problems your customers search, plus your town: TV mounting, drywall repair, door repair, furniture assembly, ceiling fan installation, \"fix hole in wall\", \"handyman in [town]\". Target the jobs that pay best and use the words customers use, not trade terms."],
      ["How do I rank for \"handyman near me\"?", "Through your Google Business Profile, not your website copy. Use Handyman/Handywoman/Handyperson as the primary category, fill in every service, set an accurate service area, add real photos and get steady Google reviews. Distance from the searcher also matters, and nobody can change that."],
      ["Should I put keywords in my Google Business Profile name?", "No. Google's guidelines say the name must match your real-world business name. Adding services or towns can get your profile suspended, and competitors can report it."],
      ["How do I find out what customers search for?", "Write down how customers describe jobs in calls and texts, check the Searches report in your Google Business Profile's performance section, and look at Google's suggestions and \"People also ask\" questions for your main jobs. Google Search Console shows the searches your website appears for."],
      ["How many service pages should a handyman website have?", "One for each of your main, best-paying jobs, often around 6 to 12, plus a page for each main town where you have real jobs and reviews. A few strong pages beat dozens of thin ones."],
      ["Can TableTurnerr do this for me?", "Yes. We manage your Google Business Profile, build and run your website, and ask every customer for a Google review. Start with a free Google Maps audit, or call (332) 333-1008."],
    ],
  },
];
