// Search Console guides, batch 14 (added 2026-12-04 by the daily growth run, midday).
//
// 1. jobber-marketing-reports: queries from Search Console, 7 days to Dec 2, 2026 (impressions @ avg position):
//    "jobber to looker studio" 8 @ 65, "jobber google sheets integration" 7 @ 51, "jobber crm integration" 6 @ 32.
//    Only /guides/jobber-automations showed, with a short Google Sheets section. Intent: a Jobber shop owner who wants
//    the numbers out of Jobber (into a sheet or a Looker Studio dashboard) to see which marketing brings paid jobs.
//    Page 1 on 2026-12-04 for "jobber to looker studio": connector and automation vendors (viaSocket, Coupler.io pages
//    for other apps, Zapier's Jobber + GA4 page, CData, Reporting Ninja). We found no native Jobber connector in those
//    results. None of them say which numbers an owner should track, which Jobber report already answers the question,
//    or how to join lead source to revenue. That's the gap this page fills.
//    Sources read 2026-12-04: Jobber Help "Reports basics" (updated Dec 4, 2026), "Lead source report" (updated Dec 4,
//    2026), "Report Scheduler app" (updated Jul 30, 2024), Jobber pricing page (plan rows for reporting and the custom
//    report builder), Jobber "Know your numbers" page, Zapier's Jobber + Google Sheets page (trigger list; says direct
//    export isn't available through triggers and actions alone), Make's Jobber page, Google's Looker Studio help.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md. Real case studies only.
const DATE = "2026-12-04";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const J_REPORTS = (t = "Jobber's reports help page") => A("https://help.getjobber.com/en/articles/reports-basics/", t);
const J_LEADSRC = (t = "Jobber's lead source report") => A("https://help.getjobber.com/en/articles/lead-source-report/", t);
const J_SCHED = (t = "Jobber's Report Scheduler app") => A("https://help.getjobber.com/en/articles/report-scheduler-app/", t);
const J_PRICING = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const J_NUMBERS = (t = "Jobber's reporting page") => A("https://www.getjobber.com/features/know-your-numbers/", t);
const ZAP_SHEETS = (t = "Zapier's Jobber + Google Sheets page") => A("https://zapier.com/apps/jobber/integrations/google-sheets", t);
const MAKE = (t = "Make's Jobber page") => A("https://www.make.com/en/integrations/jobber", t);
const LOOKER_SHEETS = (t = "Looker Studio's Google Sheets connector") => A("https://support.google.com/looker-studio/answer/6283323?hl=en", t);

const CONNECT = `We connect to <a href="/integrations/jobber">Jobber</a> as an official integration, to <a href="/integrations/housecall-pro">Housecall Pro</a> on its plan that allows integrations, and to other job software through Zapier or Make. No job software? We import your customer list.`;

// Visual: the three routes from Jobber to a dashboard, drawn as lanes, plus a mock of the one-screen owner dashboard.
// Unique to this page (.jmr-*).
const ROUTES = `
<figure class="jmr-routes" aria-label="Three ways to get Jobber numbers into Google Sheets and Looker Studio">
<p class="jmr-title">Three ways to get your Jobber numbers into a dashboard</p>
<ol class="jmr-lanes">
<li class="jmr-lane is-manual"><span class="jmr-step">Jobber report</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Export CSV (emailed)</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Paste into Google Sheets</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Looker Studio</span><span class="jmr-tag">Free · 15 min a month · by hand</span></li>
<li class="jmr-lane is-sched"><span class="jmr-step">Report Scheduler app</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">CSV in your inbox, daily / weekly / monthly</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Google Sheets</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Looker Studio</span><span class="jmr-tag">Less typing · still a file step</span></li>
<li class="jmr-lane is-auto"><span class="jmr-step">New request, quote, job or invoice</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Zapier or Make</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">New row in Google Sheets</span><span class="jmr-arrow" aria-hidden="true">→</span><span class="jmr-step">Looker Studio</span><span class="jmr-tag">Automatic · new records only · paid tool</span></li>
</ol>
<figcaption class="jmr-note">Looker Studio reads the sheet. We found no official Jobber connector inside Looker Studio as of December 4, 2026.</figcaption>
</figure>`;

const DASH = `
<figure class="jmr-dash" aria-label="Example owner dashboard with five numbers: leads by source, quotes sent, close rate, revenue by source, cost per job won">
<p class="jmr-title">The one-screen dashboard an owner actually needs (example layout, made-up numbers)</p>
<div class="jmr-tiles">
<div class="jmr-tile"><span>New leads this month</span><b>64</b><small>by source: Google 31 · LSA 14 · referral 11 · other 8</small></div>
<div class="jmr-tile"><span>Quotes sent</span><b>41</b><small>from those leads</small></div>
<div class="jmr-tile"><span>Close rate</span><b>44%</b><small>quotes won ÷ quotes sent</small></div>
<div class="jmr-tile"><span>Revenue by source</span><b>$58k</b><small>first invoice per lead, by source</small></div>
<div class="jmr-tile is-key"><span>Cost per job won</span><b>$212</b><small>marketing spend ÷ jobs won, per source</small></div>
</div>
<figcaption class="jmr-note">Illustration only. Your Jobber lead source report gives leads and first-invoice value by source; you add the spend.</figcaption>
</figure>`;

export const guidesGsc14 = [
  {
    slug: "jobber-marketing-reports",
    path: "/guides/jobber-marketing-reports",
    title: "Jobber Reports to Google Sheets and Looker Studio (2026 Guide)",
    description: "How to get Jobber numbers into Google Sheets and Looker Studio (CSV export, Report Scheduler, Zapier or Make), and the 5 numbers that show which marketing brings paid jobs.",
    h1: "Jobber reporting: Google Sheets, Looker Studio and the numbers that matter",
    lede: "Jobber has no direct sync to Google Sheets and, as far as we found, no official Looker Studio connector. You get the numbers out three ways: export a report as a CSV, have Jobber's Report Scheduler app email CSVs on a schedule, or send each new request, quote, job or invoice to a Google Sheet with Zapier or Make. Looker Studio then reads the sheet. Before you build anything, check Jobber's lead source report: it already shows leads and revenue by marketing channel.",
    eyebrow: "Jobber reporting", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know which of your marketing actually pays?",
    content: `
<div class="callout"><p><strong>Short version:</strong> start inside Jobber. Its lead source report counts leads, quotes, jobs and first-invoice value by marketing channel, and every exportable report can be sent to you as a CSV. If you want a live dashboard, put the data in Google Sheets (by CSV, by the Report Scheduler app, or with Zapier or Make for new records) and point Looker Studio at the sheet. Track five numbers, not fifty: leads by source, quotes sent, close rate, revenue by source and cost per job won.</p></div>

<p>Most Jobber owners who search for a Google Sheets or Looker Studio connection want one answer: which of my marketing brings in paid jobs, and what does each job cost me? Jobber knows half of that (leads, quotes, jobs, invoices). Your ad accounts and agency invoices know the other half (what you spent). The work is joining the two. This guide shows what Jobber already gives you, the three ways to get the data out, and a dashboard small enough that you'll actually look at it.</p>

<h2>What reports does Jobber already have?</h2>
<p>According to ${J_REPORTS()} (updated December 4, 2026), reports are on all plans, but some reports and columns need a higher plan. They come in three groups:</p>
<table>
<thead><tr><th>Group</th><th>Reports</th><th>Useful for marketing?</th></tr></thead>
<tbody>
<tr><td>Financial</td><td>Invoice and payment, Taxation, Projected income, Client balance summary</td><td>Revenue side: what was invoiced and paid</td></tr>
<tr><td>Work</td><td>Visits, One-off jobs, Recurring jobs, Requests, Checklists, Quotes, Products and services, GPS waypoints, Timesheets</td><td>Requests and Quotes show how many leads turned into quotes, and how many quotes were won</td></tr>
<tr><td>Client</td><td>Client communications, Client re-engagement</td><td>Re-engagement finds past customers to win back</td></tr>
</tbody>
</table>
<p>Two more matter for marketing. ${J_LEADSRC()} "tracks the number of leads and the revenue from each marketing channel", with columns for leads, leads that became a request, quote, job or invoice, and the value of the first invoice linked to each lead. You can filter it by date range and export it. And on ${J_PRICING()} (read December 4, 2026), the custom report builder, where you describe a report and ${J_NUMBERS()} says Jobber AI builds it from live data, is listed on the Plus plan only. Salesperson, expense and team productivity reporting are not on the Core plan.</p>
<p>The catch with the lead source report is that it's only as good as the source you pick on each client. If your office leaves the field blank or picks "Other" for half the calls, the report can't tell Google from a yard sign. Fix that first: a short list of sources (Google search, Google Maps, Local Services Ads, Facebook, referral, repeat customer, truck or yard sign), and a rule that nobody books a job without one.</p>

<h2>How do I export Jobber reports to Google Sheets?</h2>
<p>There's no button that keeps Jobber and Google Sheets in sync. ${ZAP_SHEETS()} says so too: direct export isn't available through Zapier's triggers and actions alone. You have three routes.</p>
${ROUTES}
<h3>1. Export a CSV by hand (free)</h3>
<p>Open the report in Jobber, set the date range, and export. Per ${J_REPORTS()}, Jobber emails you a .csv file. Open it in Google Sheets (File, Import) and paste it into a tab named for the month. The Taxation, Waypoints and Job Follow-ups reports can't be exported. You need admin access or the Reports permission. For a shop that reviews numbers once a month, this is enough, and it costs nothing.</p>

<h3>2. Schedule the CSVs with the Report Scheduler app</h3>
<p>${J_SCHED()} (installed from Jobber's App Marketplace) emails reports as CSVs daily, weekly or monthly. It covers aged receivables, bad debt, client contact info, client properties, invoices, projected income, one-off jobs, visits and recurring jobs. The lead source report isn't on its list, so you'd still export that one yourself. You still move the file into the sheet, but you stop forgetting to run it.</p>

<h3>3. Send new records with Zapier or Make</h3>
<p>${ZAP_SHEETS()} lists Jobber events such as new client, new request, new quote, quote sent, quote approved, new job, job closed and new invoice. Each can add a row to a Google Sheet. ${MAKE()} does the same kind of thing. This is the only route that fills the sheet without you, but it only catches records created after you set it up, and both tools charge by volume once you're past their free tiers. Our <a href="/guides/jobber-automations">Jobber automations guide</a> walks through an example zap for approved quotes.</p>
<p>A simple layout that works: one tab per record type (requests, quotes, jobs, invoices), one row per record, and a column for lead source copied from the client. Leave history in CSV form and let the zap add new rows from today on.</p>

<h2>How do I connect Jobber to Looker Studio?</h2>
<p>Looker Studio (formerly Google Data Studio) is Google's free dashboard tool. In our search on December 4, 2026, the pages that came up for "Jobber to Looker Studio" were automation and connector vendors, and we didn't find an official Jobber connector. The plain route is to use Google Sheets as the middle step: ${LOOKER_SHEETS()} reads a sheet and refreshes as the sheet changes.</p>
<ol>
<li>Build the Google Sheet first, using one of the routes above. Keep the first row as column names and don't merge cells.</li>
<li>In Looker Studio, create a report, add data, and choose Google Sheets. Pick the file and the tab.</li>
<li>Add a second data source for spend: a small tab where you type each month's spend per channel (Google Ads, Local Services Ads, Facebook, agency fee, directory listings). Your ad accounts have the real figures.</li>
<li>Blend the two on month and lead source, and build the five tiles below.</li>
<li>Share the report view-only with whoever needs it. Keep edit rights to yourself.</li>
</ol>
<p>Paid connector services also exist, some of which pull from Jobber directly. If you use one, check what data it copies, where it stores it, and what happens to the copy if you cancel.</p>

<h2>Which numbers should a Jobber marketing dashboard show?</h2>
<p>Five numbers answer "is my marketing working?" Anything more and the dashboard stops getting opened.</p>
${DASH}
<table>
<thead><tr><th>Number</th><th>Where it comes from</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>New leads, by source</td><td>Lead source report, or the requests tab</td><td>Which channels make the phone ring</td></tr>
<tr><td>Quotes sent</td><td>Quotes report</td><td>How many leads were real enough to price</td></tr>
<tr><td>Close rate</td><td>Quotes won ÷ quotes sent</td><td>Whether follow-up is working. A falling close rate with steady leads usually means slow replies or no follow-up on open quotes.</td></tr>
<tr><td>Revenue by source</td><td>Lead source report (first-invoice value)</td><td>Which channel brings the bigger jobs, not just more jobs</td></tr>
<tr><td>Cost per job won</td><td>Spend tab ÷ jobs won, per source</td><td>The number to cut or grow a channel on</td></tr>
</tbody>
</table>
<p>Cost per job won beats cost per lead. A channel with cheap leads that never book is expensive. Our <a href="/tools/cost-per-lead-calculator">cost per lead calculator</a> runs the maths, and <a href="/guides/cost-per-lead-for-contractors">cost per lead for contractors</a> explains why the per-job number is the one to manage.</p>

<h2>Where Jobber reports fall short for marketing</h2>
<ul>
<li><strong>Calls that never became a request.</strong> If a call was missed and the caller went elsewhere, Jobber never saw them. Your phone log or a call tracking tool knows; Jobber doesn't. See <a href="/guides/call-tracking-for-contractors">call tracking for contractors</a>.</li>
<li><strong>Spend.</strong> Jobber doesn't know what you paid Google or an agency. You add that.</li>
<li><strong>Google search and Maps detail.</strong> Which searches found you lives in your Google Business Profile performance view and Search Console, not in Jobber.</li>
<li><strong>Repeat customers.</strong> The lead source report values the first invoice per lead. A customer worth five jobs over three years shows up as one. For lifetime value, sum invoices per client from the invoices export.</li>
</ul>

<h2>When a dashboard isn't the fix</h2>
<p>If the numbers show plenty of leads but a weak close rate, more reporting won't help. The usual fixes are faster replies to new requests, a text back on every missed call, and follow-up on every open quote at day 2, day 7 and day 30. Jobber's own quote follow-ups cover part of that; our <a href="/guides/how-to-follow-up-on-an-estimate">estimate follow-up guide</a> has the timing and wording. If the numbers show too few leads, the work is your Google Business Profile, reviews and pages, which starts with a <a href="/free-google-maps-audit">free Google Maps audit</a>.</p>

<h2>How we work with Jobber shops</h2>
<p>TableTurnerr is a small, owner-run marketing company for home-service businesses. ${CONNECT} Jobber keeps running your jobs, quotes and invoices; our CRM sits beside it for the parts that bring work in: missed-call text-back, AI call answering on higher packages, Google review requests after each job (every request goes to your Google review page), follow-up on open estimates, and campaigns to past customers. We sell {{PRICE:plans}}, month to month. See <a href="/integrations/jobber">how our Jobber integration works</a>, compare <a href="/pricing">pricing</a>, or read <a href="/guides/jobber-reviews">our honest Jobber review</a> if you're still deciding on job software.</p>
<p>Real results, not projections: Presidential Roofing in Utah went <a href="/results/presidential-roofing">from 27 to 43 Google reviews in 20 days</a>, and Cooling Comfort got <a href="/results/cooling-comfort-google-reviews">30 Google reviews in 25 days</a> from a list of fewer than 100 past customers.</p>
`,
    faq: [
      ["Does Jobber integrate with Google Sheets?", "Not directly. You can export most Jobber reports as a CSV (Jobber emails it to you) and import it into Google Sheets, schedule CSV emails with Jobber's Report Scheduler app, or use Zapier or Make to add a Google Sheets row for each new client, request, quote, job or invoice."],
      ["Can I connect Jobber to Looker Studio?", "We found no official Jobber connector in Looker Studio as of December 4, 2026. The common route is to put Jobber data in Google Sheets and connect Looker Studio to the sheet with its Google Sheets connector. Some paid connector services also pull from Jobber."],
      ["Does Jobber track lead source?", "Yes. Jobber's lead source report tracks the number of leads and the revenue from each marketing channel, including how many leads became a request, quote, job or invoice and the value of the first invoice. It's only accurate if your team sets a lead source on every client."],
      ["Which Jobber plan has custom reports?", "Jobber's pricing page lists the custom report builder on the Plus plan only (read December 4, 2026). Financial, client and work reports are on all plans; salesperson, expense and team productivity reporting are not on Core."],
      ["Which Jobber reports can't be exported?", "Jobber's help center says the Taxation, Waypoints and Job Follow-ups reports can't be exported as CSV files."],
      ["What should a contractor marketing dashboard track?", "Five numbers: new leads by source, quotes sent, close rate, revenue by source and cost per job won. Cost per job won (marketing spend divided by jobs won, per channel) is the number to cut or grow a channel on."],
    ],
  },
];
