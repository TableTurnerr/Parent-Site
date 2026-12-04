// Email marketing guides for home-service trades (added 2026-12-03 by the daily growth run, from Search Console).
//
// Queries targeted (Search Console, Dec 1-3, 2026: impressions @ average position):
// 1. email-marketing-for-contractors (hub for the home-service trades): handyman email marketing services 4 @ 59,
//    email marketing for garage door companies 4 @ 16.8, garage door email marketing 3 @ 43, landscaping email
//    marketing services 2 @ 73.5, online marketing for contractors 7 @ 84.6, contractor messaging platform 2 @ 37.
//    Intent: an owner wondering whether email is worth it for a trade business, what to send, how often, which tool,
//    what it costs, the rules (CAN-SPAM, Gmail sender rules) and when a text beats an email.
// 2. email-marketing-for-electricians: electrician email marketing 15 @ 55.5, electrician email & sms marketing
//    10 @ 26.3, email marketing for electricians 2 @ 50.5, electrician email marketing services 1 @ 22.
//    Intent: an electrician who wants panel, EV charger, generator and surge work from past customers, and wants to
//    know which messages go by email and which by text. Sibling: /marketing/electricians/email-sms-campaigns.
// 3. email-marketing-for-plumbers: plumber email marketing 9 @ 42.1, email marketing for plumbers 9 @ 48.9,
//    plumbing email marketing 5 @ 50.4. Intent: a plumber who wants repeat work between emergencies (water heaters,
//    freeze prep, drains, sewer camera follow-ups, backflow tests). Sibling: /marketing/plumbing/email-sms-campaigns.
//
// What ranks on 2026-12-03 ("email marketing for plumbers"): Jobber Academy, ServiceTitan blog, Scorpion, Blue Corona,
// Marketing360, Insidea, Gushwork, FieldEdge, CustomerLobby. Generic tips and service pitches. None gives the math, a
// send calendar tied to job records, the 2026 tool prices, the Gmail sender rules, or warns that the federal 25C and
// 30C credits many old templates still mention have ended. That's the gap.
//
// Sources read 2026-12-03: FTC CAN-SPAM compliance guide (Aug 2023, penalties edited Jan 2024: up to $53,088 per
// email, opt-outs honored within 10 business days, opt-out must work 30 days); Google's email sender guidelines
// (all senders vs 5,000+/day bulk senders, spam rate under 0.3%, one-click unsubscribe); Mailchimp email marketing
// benchmarks (all users 35.63% open, 2.62% click, 0.22% unsubscribe; data last updated Dec 2023; notes Apple Mail
// Privacy Protection inflates opens); Benchmark Email's Mailchimp pricing article (updated Nov 2026: free 250
// contacts/500 sends, Essentials $13 at 500 and $26 at 1,500 contacts, Standard $20 / $45); Brevo help center on
// plans (free 300 emails a day, Starter from $9/month); getjobber.com/pricing (Marketing Tools add-on $99/mo, read
// 2026-12-03); housecallpro.com/pricing (Basic $59, Essentials $149, Max $299 a month billed annually; Campaigns
// add-on listed without a price); IRS 30C page (home EV charger credit for property placed in service through June
// 30, 2026; reviewed May 26, 2026); IRS 25C page (ended for property placed in service after Dec 31, 2025; covered
// heat pump water heaters and 200A+ panelboards; reviewed Apr 28, 2026); USFA smoke alarm page (test monthly,
// replace every 10 years from manufacture date); ENERGY STAR tankless page (20-year life expectancy); A. O. Smith
// hotwater.com lifespan article (tank 8 to 12 years, 2026); Multnomah County freeze threshold document (20 F, from
// University of Illinois Building Research Council research); Portland Water Bureau backflow testing page (yearly
// testing under state law and city code).
// Left out as unverifiable: home-services-specific open rates (no vendor publishes one publicly), Housecall Pro's
// email add-on price, Constant Contact's benchmark tables (site refused fetches), specific utility rebate amounts.
// TableTurnerr prices only via {{PRICE:<key>}} tokens. Product claims limited to OWNER-FACTS.md.
const DATE = "2026-12-03";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const FTC = (t = "the FTC's CAN-SPAM compliance guide") => A("https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", t);
const GMAIL = (t = "Google's email sender guidelines") => A("https://support.google.com/a/answer/81126", t);
const MC_BENCH = (t = "Mailchimp's email benchmarks") => A("https://mailchimp.com/resources/email-marketing-benchmarks/", t);
const MC_PRICE = (t = "Benchmark Email's Mailchimp pricing breakdown (updated November 2026)") => A("https://www.benchmarkemail.com/blog/mailchimp-pricing/", t);
const BREVO = (t = "Brevo's help center") => A("https://help.brevo.com/hc/en-us/articles/208589409", t);
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const IRS_30C = (t = "the IRS page on the EV charger credit") => A("https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit", t);
const IRS_25C = (t = "the IRS page on the Energy Efficient Home Improvement Credit") => A("https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit", t);
const USFA = (t = "the U.S. Fire Administration") => A("https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/", t);
const ESTAR = (t = "ENERGY STAR") => A("https://www.energystar.gov/products/whole_home_tankless_gas_water_heaters/benefits-savings", t);
const AOS = (t = "A. O. Smith") => A("https://www.hotwater.com/info-core/how-long-do-water-heaters-last.html", t);
const FREEZE = (t = "Multnomah County's freeze guidance") => A("https://multco.us/file/46297/download", t);
const BACKFLOW = (t = "Portland Water Bureau") => A("https://www.portland.gov/water/backflow-prevention/testing-requirements-and-reports", t);

const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guidesGsc10 = [
  // ---------------------------------------------------------------- 1. Email marketing for contractors (hub)
  {
    slug: "email-marketing-for-contractors",
    path: "/guides/email-marketing-for-contractors",
    title: "Email Marketing for Contractors: What to Send and When",
    description: "Is email worth it for a trade business? What to send, how often, which tool, what it costs, the CAN-SPAM and Gmail rules, and a 12-month send calendar.",
    h1: "Email marketing for contractors: what to send, how often, and what it's worth",
    lede: "Yes, email is worth it for a trade business, but only to people who already know you: past customers, open estimates and maintenance plan members. Six to twelve useful emails a year (tune-up reminders, plan renewals, review asks, estimate follow-ups, referral asks) cost less than one lead from an ad. Cold email to strangers mostly wastes your domain's reputation.",
    eyebrow: "Marketing guides", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your seasonal emails written and sent for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> email your own customer list, not bought lists. Send one useful email a month at most, each with a real reason (a season, a renewal, a quote they haven't answered). Every marketing email needs your physical address and a working unsubscribe link under CAN-SPAM. Use text for anything urgent or time-boxed, but only to people who agreed to texts and from a registered number. A free or $13 to $26 a month tool is enough for most shops. Run the math below with your own list before you pay anyone.</p></div>

<p>Most home-service owners have a list worth more than they think: every customer who paid an invoice in the last five years, with an email address sitting in Jobber, Housecall Pro, QuickBooks or a spreadsheet. Email is how you stay their contractor between jobs, so the next call goes to you instead of whoever shows up first on Google. This guide covers what to send, how often, which tool, what it costs and the rules. Prices and rules were checked on ${DATE}.</p>

<h2>Is email marketing worth it for contractors?</h2>
<p>For repeat and referral work, yes. For finding brand-new customers, rarely. People don't buy a water heater or a garage door because a stranger emailed them. They do book a tune-up, renew a plan or answer a quote when the company they already used reminds them at the right time.</p>
<p>Here's the formula. Plug in your own numbers:</p>
<div class="callout"><p><strong>Jobs from one email = list size × open rate × click or reply rate (of opens) × booking rate × average job value.</strong></p>
<p>Worked example with labeled example numbers: say you have <strong>800</strong> past customers with good email addresses. ${MC_BENCH()} put the average open rate across all Mailchimp users at 35.63% and the click rate at 2.62% (data last updated December 2023). Use 35%: <strong>800 × 35% = 280 opens</strong>. Say 7% of those people click or reply (about 2.5% of the whole list, close to Mailchimp's average click rate): <strong>280 × 7% ≈ 20</strong>. Say 1 in 4 of those books: <strong>20 × 25% = 5 jobs</strong>. At an example average ticket of <strong>$350</strong>, that's <strong>5 × $350 = $1,750</strong> from one email. Mailchimp's Essentials plan for 1,500 contacts was $26 a month per ${MC_PRICE()}.</p></div>
<p>Two cautions. Mailchimp itself notes that Apple's Mail Privacy Protection inflates open rates, so judge emails by replies and booked jobs, not opens. And the example assumes a clean list of real customers. A list of old leads who never hired you will do far worse.</p>

<h2>What should contractors send? Five emails that book work</h2>
<table>
<thead><tr><th>Email</th><th>Who gets it</th><th>When</th><th>What it asks for</th></tr></thead>
<tbody>
<tr><td>Seasonal tune-up or check reminder</td><td>Customers who had that service before</td><td>4 to 6 weeks before the busy season</td><td>Book a slot before the rush</td></tr>
<tr><td>Maintenance plan renewal</td><td>Plan members</td><td>30 days and 7 days before renewal</td><td>Renew, or reply with questions</td></tr>
<tr><td>Estimate follow-up</td><td>Open quotes</td><td>Day 3, day 10, day 30</td><td>Yes, not yet, or no thanks</td></tr>
<tr><td>Review ask</td><td>Customers whose job just finished</td><td>Same day or next day</td><td>A Google review, one link</td></tr>
<tr><td>Referral ask</td><td>Happy customers</td><td>After a good review or a compliment</td><td>Pass your name to a neighbor</td></tr>
</tbody>
</table>
<p>The renewal and follow-up emails usually make the most money because the person already said yes once. For renewals, see ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")}. For review asks, keep it to one Google review link and send it while the job is fresh.</p>

<h2>A 12-month email calendar for home-service businesses</h2>
<p>One email a month is plenty. Pick the rows that fit your trade and skip the rest. Never send to everyone; send each email to the customers it applies to.</p>
<table>
<thead><tr><th>Month</th><th>Email</th><th>Trades it fits</th></tr></thead>
<tbody>
<tr><td>January</td><td>"Thanks for last year" plus a plan renewal reminder</td><td>All</td></tr>
<tr><td>February</td><td>Spring booking opens: get on the schedule</td><td>Landscaping, roofing, painting</td></tr>
<tr><td>March</td><td>Spring tune-up (cooling, irrigation start-up, garage door springs after winter)</td><td>HVAC, landscaping, garage door</td></tr>
<tr><td>April</td><td>Open estimates from winter: still interested?</td><td>All</td></tr>
<tr><td>May</td><td>Storm and surge prep, outdoor projects list</td><td>Electrical, roofing, handyman</td></tr>
<tr><td>June</td><td>Referral ask to customers who left a review this spring</td><td>All</td></tr>
<tr><td>July</td><td>Mid-summer check (AC, lawn care plan, opener service)</td><td>HVAC, landscaping, garage door</td></tr>
<tr><td>August</td><td>Fall booking opens, before the rush</td><td>HVAC, landscaping, gutters</td></tr>
<tr><td>September</td><td>Heating tune-up, fall clean-up, winterize irrigation</td><td>HVAC, landscaping, plumbing</td></tr>
<tr><td>October</td><td>"Before the holidays" punch list, freeze prep</td><td>Handyman, plumbing</td></tr>
<tr><td>November</td><td>Thank-you note with a review link, no offer</td><td>All</td></tr>
<tr><td>December</td><td>Plan renewals for January, last call on open estimates</td><td>All</td></tr>
</tbody>
</table>

<h2>How often should a contractor send marketing email?</h2>
<p>Once a month to a given customer is the ceiling for most trades, and every other month is fine. ${MC_BENCH("Mailchimp's benchmarks")} list an average unsubscribe rate of 0.22% per email. If you see much more than that, you're sending too often or sending things people don't care about. Triggered emails (a renewal coming up, a quote waiting) don't count against that budget because each one is about that person's own job.</p>

<h2>Contractor messaging platform: email, text, or both?</h2>
<p>Most "contractor messaging platforms" do both. The question is which message goes where.</p>
<table>
<thead><tr><th></th><th>Email</th><th>Text</th></tr></thead>
<tbody>
<tr><td>Best for</td><td>Reminders with detail, renewals, newsletters, photos, anything people want to look at later</td><td>Urgent or time-boxed messages: "we have an opening Thursday", quote follow-ups, appointment reminders</td></tr>
<tr><td>Permission</td><td>Past customers can be emailed with an opt-out under CAN-SPAM</td><td>Marketing texts generally need prior written consent</td></tr>
<tr><td>Registration</td><td>Authenticate your domain (SPF and DKIM)</td><td>Texting from software on a local number needs A2P 10DLC registration</td></tr>
<tr><td>Cost per message</td><td>Fractions of a cent on most plans</td><td>Carrier and platform fees per text</td></tr>
<tr><td>Risk of overdoing it</td><td>Unsubscribes and spam folder</td><td>Opt-outs, carrier filtering, complaints</td></tr>
</tbody>
</table>
<p>Good rule: email the whole eligible list, text only the people who agreed and only when timing matters. Before you text anyone, read ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} and ${A("/guides/text-messaging-for-contractors", "text messaging for contractors")}.</p>

<h2>The rules: CAN-SPAM and Gmail's sender requirements</h2>
<p>Per ${FTC()}, every commercial email must:</p>
<ul>
<li>Use honest "From" names and subject lines that match what's inside.</li>
<li>Disclose clearly that the message is an ad. The FTC gives you room in how you word it, but it has to be clear.</li>
<li>Include a valid physical postal address. A P.O. box you've registered works if you don't want your home address out there.</li>
<li>Tell people how to opt out, honor opt-outs within 10 business days, and keep the opt-out working for at least 30 days after you send.</li>
</ul>
<p>The FTC lists penalties of up to $53,088 per email that breaks the rules. Every real email tool adds the address and unsubscribe link for you, which is one reason not to blast from your Gmail account.</p>
<p>${GMAIL()} add technical rules. All senders need SPF or DKIM set up and a spam complaint rate under 0.3%. Anyone sending more than 5,000 messages a day to Gmail users also needs SPF, DKIM and DMARC plus one-click unsubscribe. Most contractors are far below 5,000 a day, but set up all three anyway. Send from your own domain (office@yourcompany.com), not a free Gmail address.</p>

<h2>Which email tool should a contractor use, and what does it cost?</h2>
<table>
<thead><tr><th>Tool</th><th>Price we found</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Mailchimp</td><td>Free for 250 contacts and 500 sends a month; Essentials $13 a month at 500 contacts, $26 at 1,500 (${MC_PRICE("Benchmark Email, Nov 2026")})</td><td>Owners who want a familiar tool and templates</td></tr>
<tr><td>Brevo</td><td>Free plan with 300 emails a day; Starter from $9 a month (${BREVO()})</td><td>Small lists on a tight budget</td></tr>
<tr><td>Jobber add-on</td><td>${JOBBER()} lists a Marketing Tools add-on at $99 a month (checked ${DATE})</td><td>Shops that live in Jobber and want lists synced</td></tr>
<tr><td>Housecall Pro</td><td>Plans from $59 to $299 a month billed annually; its Campaigns add-on had no listed price on ${HCP()}</td><td>Shops already on Housecall Pro</td></tr>
<tr><td>Done for you</td><td>Agencies vary widely; ours is {{PRICE:campaigns}}</td><td>Owners with no time to write and send</td></tr>
</tbody>
</table>
<p>Honest take: if your software already includes email campaigns, start there, because the customer list and job dates are already in it. If it doesn't, Mailchimp or Brevo on the free tier is enough to test whether your list responds before you spend more.</p>

<h2>Three emails you can copy today</h2>
<blockquote class="callout"><p><strong>Subject:</strong> Your garage door's yearly check (10 minutes, before winter)</p>
<p>Hi [First name], it's [Your name] from [Company]. We worked on your garage door back in [month/year]. Cold weather is hard on springs and openers, so we're booking yearly safety checks this month: lube, balance test, cables and the auto-reverse sensor. Reply with a day that works, or call [phone]. Thanks for being a customer.</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> Your maintenance plan renews on [date]</p>
<p>Hi [First name], quick heads-up: your [Company] plan renews on [date] at the same price. It covers [two visits a year / priority scheduling / X% off repairs]. Nothing to do if you want to keep it. If you'd like to change or cancel, just reply to this email and we'll take care of it.</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> Know a neighbor with a project list?</p>
<p>Hi [First name], thanks again for having us out for [job]. Most of our work comes from customers passing our name along. If a friend or neighbor needs [handyman work / lawn care / a new opener], forward this email or give them [phone]. We'll take good care of them.</p></blockquote>
<p>For quotes that went quiet, texts usually beat email. The free ${A("/tools/estimate-follow-up-texts", "estimate follow-up text generator")} writes them for your trade.</p>

<h2>Handyman email marketing services: what to send</h2>
<p>Handyman customers have a running list of small jobs. Email works when it reminds them of that list at the right moments: spring outdoor fixes, "before the holidays" punch lists, and a reminder after each job that you do more than the one thing they hired you for. See ${A("/marketing/handyman/email-sms-campaigns", "email and text campaigns for handyman businesses")}.</p>

<h2>Email marketing for garage door companies</h2>
<p>Garage door email marketing works on two triggers: a yearly safety check (springs, cables, opener) and the age of the door or opener on file. A customer who had a spring replaced is a good fit for a reminder a year later, and a customer with an old opener is a good fit for a note about new openers. See ${A("/marketing/garage-door-repair/email-sms-campaigns", "email and text campaigns for garage door companies")}.</p>

<h2>Landscaping email marketing services</h2>
<p>Landscaping is the most seasonal of all: spring clean-up and start-up, a summer care plan, fall clean-up and winterizing irrigation, and renewals for next season's contract. Send the renewal before the season, not during it. See ${A("/marketing/landscaping/email-sms-campaigns", "email and text campaigns for landscapers")}.</p>

<h2>Online marketing for contractors: where email fits</h2>
<p>Email brings back people who already know you. It does nothing for people who've never heard of you. Those come from your Google Business Profile, Google reviews and your website, and from answering every call. If new customers are the problem, start with a ${A("/free-google-maps-audit", "free Google Maps audit")} before you build an email program. If you want an email program built and run for you, see ${A("/services/email-sms-campaigns", "our email and text campaigns service")}.</p>

<h2>Where we fit</h2>
<p>${WHO} We clean up your customer list, write short emails and texts in your voice, check who has agreed to texts, register your texting number and send each campaign to the right group. You approve every message first. It costs {{PRICE:campaigns}}. If you'd rather do it yourself, start with the free ${A("/tools/estimate-follow-up-texts", "follow-up text tool")}, or call (332) 333-1008 and we'll send them for you.</p>
`,
    faq: [
      ["Is email marketing worth it for contractors?", "For repeat and referral work, yes. Past customers, plan members and people with open quotes respond to timely reminders. Cold email to strangers rarely books jobs. Run the formula: list size times open rate times click or reply rate times booking rate times average job."],
      ["How often should a contractor send marketing emails?", "Once a month per customer at most; every other month is fine. Mailchimp lists a 0.22% average unsubscribe rate per email, so if you see much more than that, slow down or make the emails more useful. Triggered emails about a customer's own renewal or quote are separate."],
      ["What do I legally need in a marketing email?", "Under CAN-SPAM: an honest From name and subject, a valid physical postal address (a registered P.O. box works), and a working opt-out honored within 10 business days. Gmail also requires SPF or DKIM, and bulk senders need DMARC and one-click unsubscribe."],
      ["What is the best email marketing tool for a small contractor?", "If your field service software includes email campaigns, start there because your customers and job dates are already in it. Otherwise Mailchimp (free for 250 contacts, $13 a month at 500 per Benchmark Email's November 2026 breakdown) or Brevo (free for 300 emails a day) is enough to start."],
      ["Should contractors use email or text messages?", "Both, for different jobs. Email suits reminders, renewals and anything with detail. Text suits urgent, time-boxed messages and quote follow-ups, but marketing texts need prior written consent and a number registered for A2P 10DLC."],
      ["Can I buy an email list of homeowners?", "You can, but it usually hurts more than it helps. Strangers mark you as spam, which pushes your emails to the spam folder for real customers too. Build your list from customers and quote requests instead."],
    ],
  },

  // ---------------------------------------------------------------- 2. Email marketing for electricians
  {
    slug: "email-marketing-for-electricians",
    path: "/guides/email-marketing-for-electricians",
    title: "Electrician Email Marketing: Campaigns and Templates",
    description: "Electrician email and SMS marketing that books panel, EV charger, generator and surge jobs from past customers. Triggers, templates, math and the 2026 rules.",
    h1: "Electrician email marketing: the campaigns that turn past service calls into bigger jobs",
    lede: "Electrician email marketing works when each email is tied to something in your job records: an older panel, a customer who mentioned an EV, a standby generator due for service, or smoke alarms that are nearly 10 years old. Send those few people one useful email at the right time, and text only the ones who agreed to texts. One panel upgrade from a list you already have pays for a year of email software.",
    eyebrow: "Marketing guides", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your electrical campaigns written and sent for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> don't send a monthly newsletter. Pull four small groups from your records (older homes and panels, EV or generator interest, generator owners, alarm installs from years back) and send each group one email with a clear reason and a way to reply. Text only customers who agreed to texts. Don't promise federal tax credits: the IRS says the home EV charger credit covered property placed in service through June 30, 2026, and the 25C home improvement credit ended with 2025. Check any utility rebate on the utility's own page before you mention it.</p></div>

<p>Electrical customers don't think about you until a breaker trips. That's a problem for the work you want most, because panel upgrades, EV chargers, whole-home generators and surge protection are planned purchases. The homeowner who already let you in the house is the warmest lead you'll ever get for them, as long as you ask at the right moment. This guide gives you the triggers, a calendar, three emails to copy and the math. For the done-for-you version of these campaigns, see ${A("/marketing/electricians/email-sms-campaigns", "email and text campaigns for electricians")}. For the general playbook across trades, see ${A("/guides/email-marketing-for-contractors", "email marketing for contractors")}.</p>

<h2>Electrician email marketing: start from your job records, not a template</h2>
<p>The emails that book electrical work are the ones that are obviously about the customer's house. That means sorting your list before you write anything. Here are the groups worth pulling from Jobber, Housecall Pro, ServiceTitan or your invoices:</p>
<table>
<thead><tr><th>Group</th><th>How to find them</th><th>When to email</th><th>What to offer</th></tr></thead>
<tbody>
<tr><td>Older homes and panels</td><td>Notes or photos showing a 100A or older panel, fuses, or a tech's written recommendation</td><td>Late winter, before spring remodel season</td><td>A panel evaluation, with a clear price or "free with any service call" if that's your policy</td></tr>
<tr><td>EV interest</td><td>Customers who asked about a charger, or have a garage outlet job on file</td><td>Any time; also right after the new model year</td><td>A charger install quote and a load check</td></tr>
<tr><td>Standby generator owners</td><td>Generator installs and past service calls</td><td>Before your storm or winter season</td><td>Yearly generator service</td></tr>
<tr><td>Storm-season prep</td><td>Everyone in areas that lose power, minus generator owners</td><td>4 to 6 weeks before storm season</td><td>Whole-home surge protection, generator quotes</td></tr>
<tr><td>Smoke and CO alarms</td><td>Alarm installs or remodels 8 to 10 years ago</td><td>Around a clock change</td><td>Replacing hardwired alarms</td></tr>
<tr><td>Open quotes</td><td>Quotes sent and not answered</td><td>Day 3, day 10, day 30</td><td>Yes, not yet, or no thanks</td></tr>
</tbody>
</table>
<p>The smoke alarm email has a real, checkable reason behind it: ${USFA()} says to test alarms monthly and replace the whole alarm every 10 years from the manufacture date. That's a useful reminder, not a sales pitch, and it gets you back in the house.</p>

<h2>Careful with tax credit and rebate claims</h2>
<p>A lot of electrician email templates online still say "get 30% back with the federal tax credit." In December 2026 that's wrong for most homeowners:</p>
<ul>
<li>${IRS_30C()} lists the home EV charger credit (30% up to $1,000 per item, in eligible census tracts) for property placed in service from January 1, 2023 to June 30, 2026.</li>
<li>${IRS_25C()} says that credit applies to property placed in service before December 31, 2025. It used to cover panelboards of 200 amps or more that supported qualifying equipment, up to $600.</li>
</ul>
<p>Utility rebates for chargers, panels or heat pumps do exist in some areas, but they change often and differ by utility. Only mention a rebate you've checked on the utility's own page this season, and link to it. An email that promises money the customer can't get costs you the job and the trust.</p>

<h2>Electrician email and SMS marketing: which message goes where</h2>
<p>Email is for the message with detail: why a panel matters, what a generator service includes, what a charger install costs. Text is for timing: "we have an opening Thursday," "storm Saturday, want us to check your generator first?", or a quote follow-up. Marketing texts generally need the customer's prior written consent, and texting from software on a local number needs A2P 10DLC registration. Read ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} before you text a list, and use the ${A("/tools/contractor-text-templates?trade=electrical", "electrician text templates")} for wording.</p>
<table>
<thead><tr><th>Campaign</th><th>Email</th><th>Text (consent only)</th></tr></thead>
<tbody>
<tr><td>Panel evaluation</td><td>Yes: explain why, show a photo of an old panel</td><td>A short follow-up a week later</td></tr>
<tr><td>Generator service</td><td>Yes: what's included, when to book</td><td>Yes: a reminder when a storm is in the forecast</td></tr>
<tr><td>EV charger</td><td>Yes: steps and price range</td><td>Only if they asked about one</td></tr>
<tr><td>Smoke alarm replacement</td><td>Yes</td><td>No need</td></tr>
<tr><td>Quote follow-up</td><td>Day 10 and day 30</td><td>Day 3</td></tr>
</tbody>
</table>

<h2>Email marketing for electricians: three emails you can send this week</h2>
<blockquote class="callout"><p><strong>Subject:</strong> Is your generator ready for storm season?</p>
<p>Hi [First name], it's [Your name] from [Company]. We installed (or serviced) your standby generator in [month/year]. Before storm season we're booking yearly service: oil and filter, battery test, transfer switch check and a full test run under load. It takes about an hour. Reply with a week that works, or call [phone].</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> Your smoke alarms may be due for replacement</p>
<p>Hi [First name], we put in your hardwired smoke alarms back in [year]. The U.S. Fire Administration says to replace smoke alarms every 10 years from the date on the back. Yours are getting close. We can swap them, add CO alarms where they're missing, and test the whole interconnected system in one visit. Want us to put you on the schedule?</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> About the panel we looked at in [month]</p>
<p>Hi [First name], when we were at your house for [job], [tech name] noted your panel is [age/type]. If you're planning a remodel, a heat pump, an EV or a hot tub, the panel usually comes first. We can do a 30-minute evaluation and give you a written price, no pressure. Reply "panel" and we'll call you to set a time.</p></blockquote>
<p>For quotes that went quiet, see ${A("/guides/revive-old-electrical-estimates", "how to revive old electrical estimates")} and the free ${A("/tools/estimate-follow-up-texts?trade=electrical", "estimate follow-up texts for electricians")}.</p>

<h2>What one targeted email is worth: the math</h2>
<div class="callout"><p><strong>Formula:</strong> customers in the group × open rate × reply rate (of opens) × sold rate × average job.</p>
<p>Example with labeled example numbers: say <strong>500</strong> past customers live in homes with older panels. ${MC_BENCH()} list a 35.63% average open rate (data last updated December 2023); use 36%: <strong>500 × 36% = 180 opens</strong>. Say 5% reply asking for an evaluation: <strong>180 × 5% = 9</strong>. Say you sell 1 in 3: <strong>3 panel upgrades</strong>. At an example price of <strong>$2,500</strong>, that's <strong>3 × $2,500 = $7,500</strong> from one email to one group.</p>
<p>Your numbers will differ. Count replies and sold jobs per email for three months, then put your real rates in.</p></div>

<h2>A year of electrician emails</h2>
<table>
<thead><tr><th>When</th><th>Email</th><th>Group</th></tr></thead>
<tbody>
<tr><td>January to February</td><td>Panel evaluation before remodel season</td><td>Older homes and panels</td></tr>
<tr><td>March (clock change)</td><td>Smoke and CO alarm check</td><td>Alarm installs 8+ years ago</td></tr>
<tr><td>April to May</td><td>Surge protection and generator quotes before storms</td><td>Storm-area customers</td></tr>
<tr><td>May to June</td><td>Generator yearly service</td><td>Generator owners</td></tr>
<tr><td>Summer</td><td>EV charger install</td><td>EV interest</td></tr>
<tr><td>September to October</td><td>Generator service before winter outages; outdoor and holiday lighting circuits</td><td>Generator owners, past lighting jobs</td></tr>
<tr><td>November (clock change)</td><td>Alarm reminder plus a thank-you with a review link</td><td>All recent customers</td></tr>
<tr><td>Every month</td><td>Quote follow-ups and review asks</td><td>Triggered by the job</td></tr>
</tbody>
</table>
<p>For the review asks, copy wording from the ${A("/tools/review-request-templates?trade=electrical", "review request templates")}. Adjust storm season to your region. If you're in a slow stretch, ${A("/guides/electrician-slow-season-marketing", "electrician slow-season marketing")} covers what else to do with the time.</p>

<h2>Electrician email marketing services: hire or do it yourself?</h2>
<p>Do it yourself if your software already has email campaigns and someone in the office can pull the groups above once a quarter. Mailchimp's Essentials plan was $13 a month at 500 contacts per ${MC_PRICE()}, and ${JOBBER()} lists a Marketing Tools add-on at $99 a month. Hire it out if nobody will actually do it. The most common failure isn't a bad email; it's no email at all because the shop is busy. Every option has to follow the same rules: under ${FTC()}, include your postal address and an unsubscribe link, and honor opt-outs within 10 business days.</p>

<h2>Where we fit</h2>
<p>${WHO} We pull the groups from your records, write the emails and texts with you, register your texting number, send each campaign only to the people it fits, and make sure every reply gets answered. It costs {{PRICE:campaigns}}. Want to start on your own? Use the free ${A("/tools/estimate-follow-up-texts?trade=electrical", "follow-up text tool")}, or call (332) 333-1008 and we'll send your campaigns for you.</p>
`,
    faq: [
      ["What should an electrician send in marketing emails?", "Emails tied to the customer's house: a panel evaluation for older homes, yearly generator service, surge protection before storm season, EV charger installs for customers who asked, smoke alarm replacement when alarms near 10 years old, and follow-ups on open quotes."],
      ["Should electricians use email or SMS marketing?", "Both. Email suits messages with detail like panel or charger information. Texts suit timing, like an opening this week or a storm in the forecast, but only to customers who gave consent, from a number registered for A2P 10DLC."],
      ["Is there still a federal tax credit for home EV chargers?", "The IRS page on the 30C credit lists it for property placed in service from January 1, 2023 to June 30, 2026, so chargers installed after that date don't qualify for it. Check the IRS page and your utility for current incentives before you mention any in an email."],
      ["How often should an electrician email past customers?", "Only when there's a reason that fits that customer: four to six targeted emails a year is plenty. Quote follow-ups and review asks are triggered by the job and go out on their own schedule."],
      ["How much does electrician email marketing cost?", "Mailchimp's Essentials plan was $13 a month at 500 contacts per Benchmark Email's November 2026 breakdown, and Brevo has a free plan. Jobber lists a Marketing Tools add-on at $99 a month. Done-for-you services cost more because someone writes and sends for you."],
      ["How often should smoke alarms be replaced?", "The U.S. Fire Administration says to replace the whole smoke alarm every 10 years from the manufacture date and to test alarms monthly. That makes a good reminder email for customers whose alarms you installed years ago."],
    ],
  },

  // ---------------------------------------------------------------- 3. Email marketing for plumbers
  {
    slug: "email-marketing-for-plumbers",
    path: "/guides/email-marketing-for-plumbers",
    title: "Plumber Email Marketing: Triggers, Templates and Math",
    description: "Plumber email marketing that brings customers back between emergencies: water heater age, freeze warnings, drain plans, backflow tests and stale estimates.",
    h1: "Plumber email marketing: the emails that bring customers back between emergencies",
    lede: "Most plumbing customers call once, in a hurry, and forget your name. Email fixes that when each message comes from a date in your records: a water heater's install year, a sewer camera inspection with findings, a backflow test due date, or a replacement estimate that went cold. Send those to the right few people, add a freeze warning to everyone before the first hard cold, and you'll book work without buying a single lead.",
    eyebrow: "Marketing guides", readMinutes: 10, article: { date: DATE },
    ctaTitle: "Want your plumbing emails written and sent for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> build your plumbing emails around dates you already have: water heater install year, last flush, last drain cleaning, sewer camera findings, backflow test due date and open estimates. Send each email only to the customers it fits. Send one freeze warning to your whole list before the first hard freeze. Keep it to six or so emails a year per customer, with your address and an unsubscribe link in each. Text only people who agreed to texts, from a registered number.</p></div>

<p>Plumbing is different from HVAC or lawn care: people don't need you on a schedule, so they don't remember you. The plumber who reminds them of something useful at the right time becomes "our plumber." This guide covers the triggers, three emails to copy, a calendar and the math. For campaigns we write and send, see ${A("/marketing/plumbing/email-sms-campaigns", "email and text campaigns for plumbing companies")}. For the general playbook across trades, see ${A("/guides/email-marketing-for-contractors", "email marketing for contractors")}.</p>

<h2>Plumber email marketing starts with dates you already have</h2>
<p>Every plumbing job leaves a date behind. Those dates are your email list, sorted:</p>
<table>
<thead><tr><th>Trigger in your records</th><th>Email</th><th>When to send</th></tr></thead>
<tbody>
<tr><td>Tank water heater installed 8+ years ago</td><td>"How old is your water heater?" with signs it's near the end</td><td>Once a year, fall or winter</td></tr>
<tr><td>Water heater flushed or serviced last year</td><td>Yearly flush reminder</td><td>11 to 12 months after the last visit</td></tr>
<tr><td>Tankless unit installed or serviced</td><td>Yearly descaling and inspection</td><td>12 months after the last visit</td></tr>
<tr><td>Drain cleaning, same house twice</td><td>Drain maintenance plan offer</td><td>After the second call</td></tr>
<tr><td>Sewer camera inspection with findings</td><td>Follow-up on what the camera showed</td><td>30 and 90 days after</td></tr>
<tr><td>Backflow assembly on file</td><td>Yearly test reminder</td><td>30 days before the due date</td></tr>
<tr><td>Replacement estimate not answered</td><td>A short, polite check-in</td><td>Day 3, day 10, day 30</td></tr>
<tr><td>Everyone in a cold area</td><td>Freeze warning: protect pipes and outdoor taps</td><td>Before the first hard freeze</td></tr>
</tbody>
</table>
<p>A few facts behind those triggers. ${AOS()} says traditional tank water heaters last 8 to 12 years, and ${ESTAR()} gives tankless units a 20-year life expectancy, so tank age is the trigger that matters most. For backflow, rules are local: ${BACKFLOW()}, for example, says state law and city code require backflow assemblies to be tested at least once a year by a certified tester. Check your own water district's rule before you send the reminder. For freezing, ${FREEZE()} sets its alert threshold at 20°F, based on University of Illinois Building Research Council research, while noting pipes can freeze above that in drafty spots.</p>

<h2>Email marketing for plumbers: three emails you can copy</h2>
<blockquote class="callout"><p><strong>Subject:</strong> Your water heater turns [age] this year</p>
<p>Hi [First name], it's [Your name] from [Company]. Our records show your [brand] water heater went in around [year]. Tank heaters usually last 8 to 12 years, so yours is in the window where it's worth a look. Watch for rusty water, rumbling, a damp floor around the base or running out of hot water sooner than before. We can check it in 20 minutes and tell you honestly whether to flush it, repair it or start planning. Reply "check" and we'll call to set a time.</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> Hard freeze coming: 3 things to do tonight</p>
<p>Hi [First name], temperatures are forecast to drop to [temp] on [day]. Three things protect your pipes: disconnect garden hoses and cover outdoor taps, open cabinet doors under sinks on outside walls, and let a faucet on an outside wall drip overnight. Know where your main shut-off is. If a pipe freezes or bursts, call [phone]; we're keeping slots open for freeze calls this week.</p></blockquote>
<blockquote class="callout"><p><strong>Subject:</strong> Still thinking about the water heater?</p>
<p>Hi [First name], just checking on the [tank/tankless] water heater estimate we sent on [date]. No pressure either way. If the price was the issue, reply and we'll go over options, like a different size or model. If you went with someone else, a quick "all set" lets us close it out. Thanks for considering us.</p></blockquote>
<p>Notice what's missing: no "limited time" pressure, no federal tax credit. The IRS 25C credit that covered heat pump water heaters ended for equipment placed in service after December 31, 2025, per ${IRS_25C()}, so older templates promising it are out of date. If your utility offers a water heater rebate, check its page this season and link it.</p>
<p>Texts work better than email for the stale-estimate check-in. The free ${A("/tools/estimate-follow-up-texts?trade=plumbing", "estimate follow-up texts for plumbers")} writes them, and ${A("/guides/revive-old-plumbing-estimates", "how to revive old plumbing estimates")} covers the whole process.</p>

<h2>Plumbing email marketing: what one email is worth</h2>
<div class="callout"><p><strong>Formula:</strong> customers in the group × open rate × reply rate (of opens) × sold rate × average job.</p>
<p>Example with labeled example numbers: say <strong>250</strong> customers have a tank water heater 9 or more years old on file. ${MC_BENCH()} list a 35.63% average open rate across all users (data last updated December 2023); use 36%: <strong>250 × 36% = 90 opens</strong>. Say 10% reply for a check: <strong>90 × 10% = 9</strong>. Say 1 in 3 replaces now: <strong>3 replacements</strong>. At an example installed price of <strong>$1,800</strong>, that's <strong>3 × $1,800 = $5,400</strong>, plus whatever the other six visits turn up.</p>
<p>The age email works because it's specific. A generic "spring plumbing special" to the same 250 people would get a fraction of the replies. Track replies and jobs per email, not opens; Mailchimp notes Apple's privacy feature inflates open rates.</p></div>

<h2>Drain and sewer customers: turn repeat calls into a plan</h2>
<p>A house that called you twice for the same drain will call someone a third time. Email them after the second visit with a drain maintenance plan: a scheduled cleaning once or twice a year, priority booking and a set price. Customers whose sewer camera inspection showed roots, a belly or an offset pipe get a follow-up at 30 and 90 days with the video link and the options you gave them. Those are some of the biggest tickets in plumbing, and most go quiet because nobody follows up. To price a plan, see ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")} and the ${A("/tools/maintenance-plan-calculator?trade=plumbing", "maintenance plan calculator")}.</p>

<h2>A year of plumbing emails</h2>
<table>
<thead><tr><th>When</th><th>Email</th><th>Who gets it</th></tr></thead>
<tbody>
<tr><td>January</td><td>Water heater age check</td><td>Tank heaters 8+ years old</td></tr>
<tr><td>March to April</td><td>Sump pump and outdoor tap check; backflow tests due</td><td>Sump owners; backflow customers by due date</td></tr>
<tr><td>Spring</td><td>Sewer camera follow-ups from winter</td><td>Inspections with findings</td></tr>
<tr><td>Summer</td><td>Drain maintenance plan offer</td><td>Repeat drain customers</td></tr>
<tr><td>October</td><td>Winterize outdoor taps and irrigation lines</td><td>Cold-area customers</td></tr>
<tr><td>Before the first hard freeze</td><td>Freeze warning</td><td>Whole list in cold areas</td></tr>
<tr><td>November</td><td>"Before the guests arrive": drains, disposals, water heater</td><td>Recent customers</td></tr>
<tr><td>Every month</td><td>Flush reminders, estimate follow-ups, review asks</td><td>Triggered by the job date</td></tr>
</tbody>
</table>
<p>The freeze warning is the one email to send to everyone. It's useful whether or not they ever call, and it puts your number in their inbox on the night they need it. For the full cold-snap plan, see the ${A("/guides/plumbing-freeze-playbook", "plumbing freeze playbook")}.</p>

<h2>Email or text for plumbing customers?</h2>
<p>Use email for reminders and anything with detail. Use text for urgent, time-boxed messages (a freeze tonight, an opening tomorrow) and for estimate follow-ups, but only to customers who agreed to marketing texts, from a number registered for A2P 10DLC. See ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC for contractors")} before you text a list.</p>

<h2>The rules every plumbing email must follow</h2>
<ul>
<li><strong>CAN-SPAM:</strong> per ${FTC()}, honest subject lines, a valid physical postal address, a clear way to opt out, and opt-outs honored within 10 business days. Penalties run up to $53,088 per email.</li>
<li><strong>Gmail:</strong> ${GMAIL()} require SPF or DKIM for every sender and a spam complaint rate under 0.3%. Send from your company domain, not a free Gmail address.</li>
<li><strong>Your own list only.</strong> Bought lists get marked as spam, which drags your real customer emails into the spam folder too.</li>
</ul>

<h2>Plumber email marketing tools and cost</h2>
<p>If you run ServiceTitan, Housecall Pro or Jobber, check whether email campaigns are included or sold as an add-on: ${JOBBER()} lists a Marketing Tools add-on at $99 a month, and ${HCP()} lists a Campaigns add-on without a price. Those tools already know your job dates. If not, Mailchimp's Essentials plan was $13 a month at 500 contacts and $26 at 1,500 per ${MC_PRICE()}, and ${BREVO()} lists a free plan with 300 emails a day. The tool matters less than whether someone pulls the groups above and sends on time.</p>

<h2>Where we fit</h2>
<p>${WHO} We pull water heater, drain and estimate dates from your records, write the emails with you, send each one only to the customers it fits, and make sure replies turn into booked visits. It costs {{PRICE:campaigns}}. Prefer to do it yourself? Start with the free ${A("/tools/estimate-follow-up-texts?trade=plumbing", "follow-up text tool")}, or call (332) 333-1008 and we'll send your campaigns for you.</p>
`,
    faq: [
      ["What should a plumber send in marketing emails?", "Emails tied to dates in your records: water heater age checks, yearly flush or descaling reminders, freeze warnings, drain maintenance plan offers for repeat drain customers, sewer camera inspection follow-ups, backflow test reminders and check-ins on replacement estimates."],
      ["Does email marketing work for plumbers?", "For repeat work, yes, when each email is specific to the customer. A water heater age email to customers with older tanks gets far more replies than a generic special sent to everyone. Track replies and booked jobs, not opens."],
      ["How long does a water heater last?", "A. O. Smith says traditional tank water heaters last 8 to 12 years, and ENERGY STAR gives tankless units a 20-year life expectancy. That makes tank age a good trigger for a yearly check-in email."],
      ["How often should a plumber email customers?", "About six emails a year per customer is plenty, each with a reason that fits them. Flush reminders, estimate follow-ups and review asks are triggered by job dates and go out on their own schedule."],
      ["When should a plumber send a freeze warning email?", "Before the first hard freeze of the season. Multnomah County uses 20 degrees Fahrenheit as its alert threshold, based on University of Illinois research, but pipes in drafty spots can freeze above that. Send it a day or two ahead of the forecast."],
      ["Is backflow testing required every year?", "It depends on your state and water district. Portland Water Bureau, for example, says state law and city code require yearly testing by a certified tester. Check your local rule before you send reminders."],
    ],
  },
];
