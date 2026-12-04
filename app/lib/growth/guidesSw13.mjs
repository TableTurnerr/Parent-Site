// "Software reviews" guides, batch 13 (added 2026-12-03 evening by the daily growth run).
//
// 1. jobber-website-integration: new cluster from fresh Search Console data (7 days to 2026-12-01):
//    "jobber website integration" 84 impressions @ 48.5, "jobber integrations" 9 @ 27, "jobber automation" 12 @ 38.
//    The only page Google had for it was /integrations/jobber (139 impressions @ 45), which is about review requests,
//    not about putting Jobber on a website. Intent: a Jobber user who wants requests and bookings from their website
//    to land in Jobber.
//    Page 1 on 2026-12-03: webflow.com/integrations/jobber, the WordPress plugin page, Fueled's case study, Zapier
//    app-pair pages, Make, Jobber's Wix help article, CallRail/Podium/Birdeye/Vendasta integration pages. All are
//    single-tool pages. None compares the ways to do it, explains what breaks when a form is embedded, or covers
//    tracking and what happens after the form is sent. That's the gap.
//    Sources read 2026-12-03: Jobber help center (online booking article, updated Dec 2, 2026; requests and bookings
//    settings, updated Dec 1, 2026; Wix plugin article, updated Nov 25, 2026), wordpress.org/plugins/jobber (v1.1.0,
//    1,000+ active installs, needs Core or higher), getjobber.com/pricing, Jobber's NiceJob Sites help article.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md.
const DATE = "2026-12-03";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const J_BOOK = (t = "Jobber's online booking help article") => A("https://help.getjobber.com/en/articles/online-booking/", t);
const J_FORMS = (t = "Jobber's requests and bookings settings article") => A("https://help.getjobber.com/es/articles/requests-and-bookings-settings/", t);
const J_WIX = (t = "Jobber's Wix plugin article") => A("https://help.getjobber.com/en/articles/jobber-wix-plugin-for-online-booking-and-requests/", t);
const J_WP = (t = "Jobber's WordPress plugin") => A("https://wordpress.org/plugins/jobber/", t);
const J_PRICE = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const J_NICEJOB = (t = "Jobber's NiceJob Sites article") => A("https://help.getjobber.com/hc/en-us/articles/9251855040151-Jobber-and-NiceJob-Convert-Websites", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;
const PROOF = `Real results, not projections: Presidential Roofing in Utah ${A("/results/presidential-roofing", "went from 27 to 43 Google reviews in 20 days")}, and Cooling Comfort, an HVAC company in Inglewood, CA, got ${A("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers.`;

export const guidesSw13 = [
  // ---------------------------------------------------------------- 1. Jobber website integration
  {
    slug: "jobber-website-integration",
    path: "/guides/jobber-website-integration",
    title: "Jobber Website Integration: Add Booking & Request Forms",
    description: "How to put Jobber on your website: link vs embed code, the WordPress and Wix plugins, what embedded forms can't do, tracking with GA4, and what to fix after the form is sent.",
    h1: "Jobber website integration: how to get website requests and bookings straight into Jobber",
    lede: "To integrate Jobber with your website, you put one of Jobber's request or booking forms on your site: either as a button that links to the form, or by pasting Jobber's embed code into a page. WordPress and Wix also have official Jobber plugins that do it without code. Every form sent lands in Jobber as a request, an assessment or a booked job, so nobody retypes a lead. The part most owners miss is what comes after: tracking where the lead came from and answering fast enough to win the job.",
    eyebrow: "Software guides", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Website sending requests into Jobber? Let's get it more of them.",
    content: `
<div class="callout"><p><strong>Short version:</strong> in Jobber go to Settings, then Requests and Bookings, open your form's menu and choose "Share links". Copy the link for a "Request a quote" button, or copy the embed code to show the form inside your page. On WordPress or Wix, use Jobber's plugin instead. Turn on the "How did you hear about us" question and the GA4 tracking code so you know which leads came from your website. Then make sure someone answers each request within minutes, not days.</p></div>

<p>This guide is for owners who already run their business on Jobber and want their website to feed it. Everything here comes from Jobber's own help center and plugin pages, checked on ${DATE}. We don't sell Jobber and don't get paid by them. We connect to Jobber as an official integration, which is why we get asked about this a lot.</p>

<h2>What does "Jobber website integration" actually mean?</h2>
<p>A <strong>Jobber website integration</strong> is any setup where a form on your website creates a record in Jobber by itself. When a homeowner fills it in, Jobber creates a request (for you to follow up), an assessment (a visit to quote) or a booked job, depending on the form. No copying from your email inbox into Jobber, no lost sticky notes.</p>
<p>According to ${J_BOOK()}, there are three kinds of form:</p>
<ul>
<li><strong>Request form.</strong> The submission shows up as a request for your office to follow up.</li>
<li><strong>Assessment booking form.</strong> Creates a request and schedules an assessment visit. New assessment booking forms need your approval by default.</li>
<li><strong>Job booking form.</strong> Turns the request into a one-off job on the schedule.</li>
</ul>
<p>One form can book assessments or jobs, not both, so you make separate forms if you want both. Online booking can show up to 100 of your services. Jobber's help article lists online booking on all plans.</p>

<div class="jw-path" role="img" aria-label="How a website lead travels into Jobber: a visitor finds your site from Google, fills in the Jobber form on your page, Jobber creates a request, assessment or booked job, your team answers and quotes, the job is done and paid, and the customer is asked for a Google review. The two places leads are lost are slow replies to the request and calls nobody answers.">
<p class="jw-path-title">Where a website lead goes once Jobber is on your site</p>
<ol class="jw-path-steps">
<li><strong>Found you</strong>Google search, Maps or an AI answer sends a visitor to your site</li>
<li><strong>Form sent</strong>Jobber request or booking form, on your page or behind a button</li>
<li class="is-jobber"><strong>In Jobber</strong>Request, assessment or booked job, with the lead source filled in</li>
<li class="is-risk"><strong>Answered</strong>Someone replies and quotes. Most lost jobs are lost here</li>
<li class="is-jobber"><strong>Done and paid</strong>Visit, invoice and payment in Jobber</li>
<li><strong>Google review</strong>Ask the same day, so the next visitor trusts you faster</li>
</ol>
<p class="jw-path-key"><span class="jw-path-dot is-jobber"></span>Jobber handles it <span class="jw-path-dot is-risk"></span>Where leads leak if nobody owns it</p>
</div>

<h2>The 5 ways to put Jobber on your website</h2>
<table>
<thead><tr><th>Method</th><th>Best for</th><th>How it works</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Button that links to the form</td><td>Any website, any builder</td><td>Copy the form's link from "Share links" and point your "Request a quote" or "Book online" button at it</td><td>Visitors leave your site to fill it in. Easiest and hardest to break</td></tr>
<tr><td>Embed code</td><td>Custom sites, Squarespace, Webflow, most builders</td><td>Copy the embed code from the same "Share links" section and paste it into an HTML or code block on your page</td><td>No payment-method field and no custom confirmation page on embedded forms</td></tr>
<tr><td>WordPress plugin</td><td>WordPress sites</td><td>Install the Jobber plugin, connect your account, add the "Jobber" block to any page and pick Booking or Request</td><td>Needs Jobber Core or higher and a recent WordPress version</td></tr>
<tr><td>Wix plugin</td><td>Wix sites</td><td>Add the Jobber app, then Add Elements, App Widgets, Jobber, and pick the form</td><td>Forms only work on the published site. Deleting the app removes every Jobber widget</td></tr>
<tr><td>Zapier or Make</td><td>Other form tools, or sending data the other way</td><td>A form tool or website builder creates or updates a client in Jobber through a zap or scenario</td><td>One more tool to pay for and watch. Breaks quietly if a field changes</td></tr>
</tbody>
</table>
<p>For most owners the answer is simple: use the plugin if you're on WordPress or Wix, the embed code if your builder accepts HTML, and a plain button link if you just want it working today.</p>

<h2>How to add a Jobber request form to your website, step by step</h2>
<ol>
<li><strong>Build the form in Jobber.</strong> Go to the gear icon, then Settings, then Requests and Bookings. Only admins can change online booking settings. Ask for what you need to quote and nothing more: name, phone, address, the service and a short description.</li>
<li><strong>Turn on the lead-source question.</strong> Jobber's "How did you hear about us" question fills in the client's lead source. The default choices are Referral, Google, Facebook, Instagram, Flyer, Vehicle wrap, Event and Other.</li>
<li><strong>Allow photos.</strong> Request forms take up to 10 files under 10MB each (JPEG, PNG or HEIC). A photo of the leaking water heater or the storm-damaged roof saves a call.</li>
<li><strong>Copy the link or the embed code.</strong> On the Requests and Bookings page, hover the form, open the "More actions" menu (the three dots) and choose "Share links". Each form has its own link and embed code, as ${J_FORMS()} explains.</li>
<li><strong>Put it where people decide.</strong> At the top of your homepage, on every service page and on your contact page. Not only on a buried "Contact" page.</li>
<li><strong>Add the link to your Google Business Profile.</strong> Jobber says you can add your booking link to your Google listing and that Google may take up to a week to show it. See our guide on the ${A("/guides/book-online-button-on-google", "Book online button on Google")}.</li>
<li><strong>Send yourself a test.</strong> Fill in the form on your phone, check it shows up in Jobber, and check who gets notified.</li>
</ol>

<h2>WordPress: the official Jobber plugin</h2>
<p>${J_WP()} lets you add a request or booking form with a block instead of code. Install and activate it, connect your Jobber account in the plugin settings, insert the "Jobber" block into a page or post, and choose Booking or Request in the block settings. When we checked, the plugin listed version 1.1.0, more than 1,000 active installs, and needed WordPress 6.9 or newer, PHP 7.4 or newer, and a Jobber account on the Core plan or higher. Its FAQ says forms adapt to your site's layout and styling.</p>

<h2>Wix: the Jobber app</h2>
<p>${J_WIX()} walks through it: install Jobber from Jobber's app marketplace or the Wix App Market, open the Wix Editor, choose Add Elements, App Widgets, Jobber, then pick your form in the widget's settings and publish. You can put more than one Jobber widget on a page. Two things to know: form submissions only work on the published site (not the editor preview), and deleting the app deletes all its widgets and forms.</p>

<h2>What an embedded Jobber form can't do</h2>
<p>Embedding keeps visitors on your site, which usually helps. But per Jobber's help center, an embedded form gives up a few things the full form page has:</p>
<ul>
<li><strong>No "Add payment method" field.</strong> Embedded forms don't support it. If you take a card on file for bookings, link to the form instead of embedding it. (That field is card only and needs Jobber Payments.)</li>
<li><strong>No custom confirmation page.</strong> Embedded forms show Jobber's standard thank-you, so you can't send people to your own "thanks, here's what happens next" page.</li>
<li><strong>Branding comes from Jobber.</strong> The form uses the logo and details in your Jobber business profile. Keep those current.</li>
<li><strong>Only one default form.</strong> You can make several forms (one per service page, for example), each with its own link, but only one is the default.</li>
</ul>

<h2>How to track leads from your website in Jobber</h2>
<p>If you don't know which leads came from your website, you can't tell whether the website is paying for itself. Do three things:</p>
<ol>
<li><strong>Use the lead-source question</strong> on every form, so each client in Jobber has a source.</li>
<li><strong>Add your GA4 tracking code</strong> to the form. Jobber tracks "form_submit" events on both embedded forms and request links. Data can take up to 48 hours to show in Google Analytics.</li>
<li><strong>Count phone calls too.</strong> Many website visitors call instead of filling in a form, and those calls never touch the form. Call tracking fills that gap; see ${A("/guides/call-tracking-for-contractors", "call tracking for contractors")}.</li>
</ol>
<p>Once a month, look at requests by lead source next to jobs won. That one table tells you more than any traffic report.</p>

<h2>What about Jobber's own website, or a website that "connects to Jobber"?</h2>
<p>${J_PRICE()} lists a website feature ("Create a professional website") among plan features, and some website companies build sites around Jobber's forms. ${J_NICEJOB()}, for example, says requests from NiceJob Sites go straight into Jobber through Jobber's request form. Whoever builds your site, the connection is the same thing underneath: a Jobber form on your pages. So judge the website on what brings the work in: does it load fast on a phone, show your Google reviews, list each service and town you really serve, and make calling or booking obvious? Our ${A("/guides/contractor-website-assessment", "25-point contractor website assessment")} is a quick way to check.</p>

<h2>What does Jobber cost?</h2>
<p>When we checked ${J_PRICE()}, plans started at Core: $49 a month, or $29 a month billed annually, then Connect at $139 ($99 billed annually) and Grow at $199 ($149 billed annually), each listed with 1 user, with plans running up to $529 a month billed annually. Prices change, so check the page before you decide. For a full look at plans and complaints, see our ${A("/guides/jobber-reviews", "Jobber review")} and ${A("/guides/jobber-vs-housecall-pro", "Jobber vs Housecall Pro")}.</p>

<h2>The form is the easy part. Here's where Jobber shops lose website leads</h2>
<p>Jobber is very good at organizing work you already have. It doesn't get you more requests, and it doesn't answer them for you. These are the leaks we see most:</p>
<ul>
<li><strong>Slow replies.</strong> A homeowner who sends a form often sends two or three. The first company to reply usually gets the visit. Set a rule: every request answered within 15 minutes during business hours, by text if you can't call. Our guide to ${A("/guides/speed-to-lead-home-services", "speed to lead")} has the details.</li>
<li><strong>Missed calls.</strong> Website visitors who call and get voicemail rarely leave one. A missed-call text-back or an answering service catches them; see the ${A("/tools/missed-call-calculator", "missed call calculator")} for what those calls are worth.</li>
<li><strong>No reviews on the site.</strong> Visitors check your Google reviews before they fill in anything. Ask every finished job for a Google review; see ${A("/guides/jobber-google-reviews", "how to get Google reviews from Jobber")}.</li>
<li><strong>Not enough visitors.</strong> A perfect form on a site nobody finds books nothing. Most home-service calls start on Google Maps, which runs on your Google Business Profile. See ${A("/guides/how-to-rank-higher-on-google-maps", "how to rank higher on Google Maps")}.</li>
<li><strong>Quotes that go quiet.</strong> Requests that turn into quotes and then nothing. Follow up two or three times. See ${A("/guides/jobber-automations", "Jobber automations")} for what Jobber can do on its own and what needs a CRM behind it.</li>
</ul>

<h2>How TableTurnerr fits with Jobber</h2>
<p>${WHO} We don't replace Jobber. We connect to it as an official integration and run the part that brings jobs in: your Google Business Profile, your website, a Google review request after every completed Jobber job, missed-call text-back and AI answering so website callers don't hit voicemail, and follow-ups on quotes. If your website already has Jobber's form on it, we keep it; the goal is more requests landing there.</p>
<p>${PROOF} We sell {{PRICE:plans}}. Start with a ${A("/free-google-maps-audit", "free Google Maps audit")} or see the ${A("/integrations/jobber", "Jobber integration")} page.</p>
`,
    faq: [
      ["How do I add Jobber to my website?", "In Jobber, go to Settings, then Requests and Bookings, open your form's menu and choose \"Share links\". Copy the link for a button on your site, or copy the embed code and paste it into an HTML block on your page. On WordPress or Wix, use Jobber's official plugin instead of code."],
      ["Does Jobber have a WordPress plugin?", "Yes. Jobber's WordPress plugin adds a \"Jobber\" block you can put on any page, set to Booking or Request. When we checked it was on version 1.1.0 with 1,000+ active installs, and it needs a Jobber account on the Core plan or higher, WordPress 6.9+ and PHP 7.4+."],
      ["Can I embed a Jobber booking form on my website?", "Yes. Each request or booking form has embed code in its \"Share links\" section. Embedded forms don't support the \"Add payment method\" field or a custom confirmation page, so link to the form instead if you need either."],
      ["Which Jobber plans include online booking?", "Jobber's online booking help article lists it on all plans. The WordPress plugin needs the Core plan or higher. Check Jobber's pricing page for the current plan list."],
      ["Can I track Jobber form submissions in Google Analytics?", "Yes. You can add a GA4 tracking code to your Jobber forms. Jobber tracks \"form_submit\" events on embedded forms and on request links, and data can take up to 48 hours to appear. Also turn on the \"How did you hear about us\" question so each client gets a lead source in Jobber."],
      ["Can I have different Jobber forms on different pages?", "Yes. You can create several request forms, each with its own link and embed code, and put a different one on each service page. Only one form is the default."],
      ["Will a Jobber form get me more leads?", "Not by itself. The form makes it easy for visitors who already want to hire you. More leads come from showing up on Google Maps, having recent Google reviews, and answering every call and request fast. That's the part TableTurnerr runs."],
    ],
  },
];
