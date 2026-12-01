// Website guides, batch 1 (added 2026-12-01 midday by the daily growth run). From research/gsc-keywords-2026-11-30.md
// "Next ideas": "contractor website assessment request message" (14 impressions, no matching page).
//
// Query targeted:
// 1. contractor-website-assessment: contractor website assessment, contractor website audit checklist, website
//    assessment request message, how to ask for a website review.
//    Intent: a home-service owner who suspects the site isn't pulling its weight and wants to grade it, or wants to ask
//    someone (a web pro, a customer) to look at it, or got a cold "free website assessment" pitch and wants to know
//    what to ask back.
//    Above us on 2026-12-01: hookagency.com/blog/contractor-website-audit-checklist (Aug 2025, edited Jan 2026,
//    ~1,100 words, checklist in prose, no table, no scoring, no FAQ); proweb365.com 15-feature checklist (Apr 2026,
//    ~1,500 words, uncited stats); angi.com contractor website examples. None gives a score you can add up, none gives
//    message templates, and none tells you how to judge an agency's "free assessment". That's the gap.
//    Our existing /guides/why-your-website-isnt-getting-leads covers fixes; this page covers grading and asking, and
//    links there for the fixes.
//
// Sources read 2026-12-01: Google Search Central, Core Web Vitals (LCP 2.5 s, INP 200 ms, CLS 0.1); Google's
// PageSpeed Insights; Google Business Profile Help on reviews. No outside statistics are quoted.
// TableTurnerr prices only via {{PRICE:<key>}} tokens; facts from OWNER-FACTS.md only.
const DATE = "2026-12-01";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const CWV = (t = "Google's Core Web Vitals guidance") => A("https://developers.google.com/search/docs/appearance/core-web-vitals", t);
const PSI = (t = "PageSpeed Insights") => A("https://pagespeed.web.dev/", t);
const GSC = (t = "Google Search Console") => A("https://search.google.com/search-console/about", t);
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guidesWeb1 = [
  // ---------------------------------------------------------------- 1. Contractor website assessment
  {
    slug: "contractor-website-assessment",
    path: "/guides/contractor-website-assessment",
    title: "Contractor Website Assessment: 25-Point Score + Templates",
    description: "Grade your contractor website in 30 minutes: a 25-point score across calls, trust, local search, speed and follow-up, plus messages to request an assessment.",
    h1: "Contractor website assessment: score your site in 30 minutes",
    lede: "A contractor website assessment checks one thing: does the site turn people who find you into calls and booked jobs? Score it on 25 yes-or-no checks across five areas (calls, trust, local search, speed and follow-up), and anything under 18 means the site is costing you work. Below is the scorecard, the free tools to check each point, and message templates for asking someone else to assess it.",
    eyebrow: "Website fixes", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a second pair of eyes on your site and your Google profile?",
    content: `
<div class="callout"><p><strong>Short version:</strong> grade your site on a phone, not a desktop. Give one point for each "yes" on the 25 checks below: 5 for getting the call, 5 for trust, 5 for local search, 5 for speed, 5 for follow-up. 22 to 25 is solid, 18 to 21 has leaks worth fixing this month, under 18 is losing jobs. Fix the call and follow-up points first: they're the cheapest and they pay back fastest.</p></div>

<p>Most owners judge their website by how it looks. Customers judge it by whether they can call you in ten seconds and whether you look like a real, local, trusted company. This assessment is built around the second view. You can do it yourself in about 30 minutes with a phone, an incognito window and two free Google tools.</p>

<h2>What is a contractor website assessment?</h2>
<p>A contractor website assessment is a structured check of how well a home-service company's website gets found, gets trusted and gets the visitor to call, text or book. A good one ends with a short, ranked list of fixes, not a 40-page report. It should also look past the website itself: at your Google Business Profile, your reviews, and what happens after someone fills in your form, because that's where most leads are won or lost.</p>

<h2>The 25-point scorecard</h2>
<p>Do it on your own phone, on mobile data, in an incognito window. One point per "yes".</p>

<div class="site-score" role="img" aria-label="Contractor website scorecard: five areas worth five points each, calls, trust, local search, speed and follow-up, for a total of 25. 22 to 25 is solid, 18 to 21 has leaks, under 18 is losing jobs.">
<p class="site-score-title">Five areas, five points each</p>
<ul class="site-score-rows">
<li><span class="site-score-label">1. Getting the call</span><span class="site-score-bar" style="--w:100%"></span><span class="site-score-pts">5</span></li>
<li><span class="site-score-label">2. Trust</span><span class="site-score-bar" style="--w:100%"></span><span class="site-score-pts">5</span></li>
<li><span class="site-score-label">3. Local search</span><span class="site-score-bar" style="--w:100%"></span><span class="site-score-pts">5</span></li>
<li><span class="site-score-label">4. Speed &amp; phone use</span><span class="site-score-bar" style="--w:100%"></span><span class="site-score-pts">5</span></li>
<li><span class="site-score-label">5. Follow-up</span><span class="site-score-bar" style="--w:100%"></span><span class="site-score-pts">5</span></li>
</ul>
<ol class="site-score-bands">
<li class="is-good"><strong>22–25</strong> Solid. Keep it fresh.</li>
<li class="is-warn"><strong>18–21</strong> Leaks. Fix this month.</li>
<li class="is-bad"><strong>Under 18</strong> Costing you jobs.</li>
</ol>
</div>

<h3>1. Getting the call (5 points)</h3>
<ol>
<li>Your phone number is at the top of every page, and tapping it starts a call.</li>
<li>There's a clear button above the fold ("Call now", "Book a visit", "Get a quote"), without scrolling.</li>
<li>The first line says what you do and where: "Furnace and AC repair in [town] and nearby", not "Welcome to our website".</li>
<li>Someone can text you or book online, not only call. Some customers won't phone.</li>
<li>The call button is still there after you scroll (a sticky bar on phones works well).</li>
</ol>

<h3>2. Trust (5 points)</h3>
<ol start="6">
<li>Real photos of your crew, trucks and jobs. No stock photos of smiling models.</li>
<li>Recent Google reviews are shown on the site, or linked, with your rating.</li>
<li>License and insurance are stated where your trade or state requires them.</li>
<li>There's an "About" section with the owner's name and a few honest lines about the company.</li>
<li>Prices, or at least how you price (service call fee, free estimates, financing), are explained so callers aren't guessing.</li>
</ol>

<h3>3. Local search (5 points)</h3>
<ol start="11">
<li>Each main service has its own page (drain cleaning, water heaters, sewer lines), not one page listing ten services.</li>
<li>The towns you serve are named, and your biggest towns have real content, not copy-pasted pages with the town swapped.</li>
<li>Your business name, phone number and service area match your Google Business Profile exactly.</li>
<li>Your Google Business Profile links to the site, to the page that matches your main service.</li>
<li>When you search "[your service] [your town]" in an incognito window, your site or your Google profile shows on page one. Check ${GSC()} (free) to see which searches you actually show up for.</li>
</ol>

<h3>4. Speed and phone use (5 points)</h3>
<ol start="16">
<li>The home page and your main service page load in a few seconds on mobile data.</li>
<li>${PSI()} shows "good" or close to it on mobile. ${CWV()} sets "good" as the main content loading within 2.5 seconds (LCP), the page reacting to taps in under 200 milliseconds (INP), and layout shift under 0.1 (CLS).</li>
<li>Text is readable without zooming, and buttons are big enough for a thumb.</li>
<li>No pop-up covers the page on a phone before the visitor can see your number.</li>
<li>The site loads on https with no browser warning.</li>
</ol>

<h3>5. Follow-up (5 points)</h3>
<p>This is the part most assessments skip, and it's where small shops lose the most jobs.</p>
<ol start="21">
<li>Fill in your own contact form. The lead arrives somewhere a person checks every day.</li>
<li>The person who filled it in gets an instant reply by text or email, so they don't move on to the next company.</li>
<li>Call your own number after hours. Someone, or something, answers or texts back right away.</li>
<li>Calls and form leads are tracked, so you know which ones came from the website.</li>
<li>After the job, every customer gets a Google review request, so the site and profile keep getting fresh proof.</li>
</ol>

<h2>How to read your score</h2>
<table>
<thead><tr><th>Score</th><th>What it means</th><th>Fix first</th></tr></thead>
<tbody>
<tr><td>22–25</td><td>The site does its job. Gains now come from more reviews, more service and town pages, and faster replies.</td><td>Add one strong page a month for a service or town you want more of.</td></tr>
<tr><td>18–21</td><td>Leaks you can fix without a redesign.</td><td>Missing points in "getting the call" and "follow-up". Most take an afternoon.</td></tr>
<tr><td>12–17</td><td>The site is costing you jobs, usually because it's slow, vague or has no service pages.</td><td>Call buttons and form follow-up this week, then service pages.</td></tr>
<tr><td>Under 12</td><td>A rebuild is usually cheaper than patching.</td><td>Read ${A("/guides/contractor-website-cost", "what a contractor website costs")} before you get quotes.</td></tr>
</tbody>
</table>
<p>For the fixes behind each failed point, see ${A("/guides/why-your-website-isnt-getting-leads", "why your contractor website isn't getting calls")}.</p>

<h2>Templates: how to ask for a website assessment</h2>
<p>Sometimes you want someone else's eyes on it. Here are three short messages you can copy and change.</p>

<h3>Asking a web designer or marketing company for an assessment</h3>
<blockquote class="msg-template"><p>Hi, I run [company], a [trade] business in [town]. Could you take a look at our website, [URL], and tell me the three things you'd fix first to get more calls? We mostly want more [service] jobs in [towns]. Please include our Google Business Profile in the review. I'd like the findings in writing, even if we don't work together. Thanks, [name], [phone]</p></blockquote>
<p>Asking for "the three things you'd fix first" and "in writing" filters out sales pitches. A useful reply names specific pages and specific problems.</p>

<h3>Asking a past customer what they thought of the site</h3>
<blockquote class="msg-template"><p>Hi [name], thanks again for choosing us for [job]. Quick favor: when you were looking for a [trade], did you visit our website? Was anything confusing or missing before you called? One line is plenty. It helps us a lot. [name], [company]</p></blockquote>
<p>Customers tell you things no tool can: "I couldn't tell if you did my town", "I didn't know if you charge for estimates".</p>

<h3>Replying to a cold "free website assessment" offer</h3>
<blockquote class="msg-template"><p>Thanks. Before we book a call, can you send the assessment in writing? Please include: which searches you checked and in which towns, our page speed on mobile, what you'd change on our Google Business Profile, and what you'd charge, with the contract length. [name]</p></blockquote>
<p>A real assessment survives that reply. A generic pitch usually doesn't come back.</p>

<h2>How to judge an assessment someone else gives you</h2>
<ul>
<li><strong>Good signs:</strong> it names your pages and your towns; it checks your Google Business Profile and reviews, not only the website; it tells you what you can fix yourself; it ranks fixes by impact.</li>
<li><strong>Warning signs:</strong> a big score from an automated tool with no explanation; "your site needs a full rebuild" with no reasons; guaranteed rankings or a "#1 on Google" promise (nobody controls Google's results); a long contract before you've seen the findings.</li>
</ul>

<h2>The parts of the assessment that aren't on your website</h2>
<p>For a home-service business, the website is often the second thing a customer sees. The first is your Google Business Profile in the map results: your rating, review count, photos and the call button. If the profile is unverified, thin or has old reviews, a perfect website won't fix that. So a full assessment covers:</p>
<ul>
<li>Your Google Business Profile: verified, right categories, service area, photos, posts. See the ${A("/guides/google-business-profile-checklist", "Google Business Profile checklist")}.</li>
<li>Your reviews: how many, how recent, and whether you reply. See ${A("/guides/how-many-google-reviews-to-rank", "how many reviews it takes to rank")}.</li>
<li>What happens to a missed call. See ${A("/guides/answering-service-for-contractors", "answering services for contractors")}.</li>
</ul>

<h2>How TableTurnerr can help</h2>
<p>${WHO} Our ${A("/free-google-maps-audit", "free Google Maps audit")} covers both halves: your Google profile and reviews against the companies ranking above you, and the website points that cost you calls. It's free, and you keep the findings either way.</p>
<p>If you'd like us to fix it, our packages include a website built to get calls, Google Business Profile management (you own it, we manage it), a Google review request after every job and missed-call text-back. We sell {{PRICE:plans}}. See ${A("/services/contractor-websites", "contractor websites")} and ${A("/pricing", "pricing")}.</p>
<p>Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got its Google profile verified 3 days after one call and then ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")}.</p>
`,
    faq: [
      ["What is a contractor website assessment?", "A structured check of how well a home-service company's website gets found, gets trusted and gets visitors to call, text or book. A useful one ends with a short, ranked list of fixes and also looks at the Google Business Profile, reviews and what happens after a form is filled in."],
      ["How do I assess my own contractor website?", "On your phone, in an incognito window, score 25 yes-or-no checks across five areas: getting the call, trust, local search, speed and follow-up. 22 to 25 is solid, 18 to 21 has leaks to fix this month, and under 18 means the site is costing you jobs. Use PageSpeed Insights and Google Search Console, both from Google, for the speed and search checks."],
      ["What should a contractor website have?", "A tappable phone number and a clear call or book button at the top, a first line that says what you do and where, real photos, recent Google reviews, one page per main service, the towns you serve, a fast mobile load, and a contact form that gets an instant reply."],
      ["How fast should a contractor website load?", "Google's Core Web Vitals call it good when the main content loads within 2.5 seconds, the page responds to taps in under 200 milliseconds and the layout shifts less than 0.1. Check your mobile score in PageSpeed Insights."],
      ["How do I ask for a website assessment?", "Send your URL, your trade, your towns and the jobs you want more of, and ask for the three fixes they'd make first, in writing, including your Google Business Profile. Asking for written, specific findings filters out generic sales pitches."],
      ["Is a free website assessment worth it?", "It can be, if it names your pages, towns and Google profile and you keep the findings whether you hire them or not. Be wary of automated scores with no explanation, 'full rebuild' advice with no reasons, ranking guarantees, or a contract before you see results."],
      ["Does my website matter if I get most calls from Google Maps?", "Yes. Many people check your site before they call, and your Google Business Profile links to it. But for most home-service businesses the profile and reviews matter as much as the site, so assess both together."],
    ],
  },
];
