// Phones, texting, booking and CRM guides (added 2026-11-30 from Google Search Console queries, second batch).
// Each guide answers a query cluster that had impressions and no page written for it. Existing pages these sit next
// to (and link to instead of repeating): a2p-10dlc-for-contractors, online-booking-for-home-services,
// book-online-button-on-google, gohighlevel-for-contractors, gohighlevel-vs-jobber, how-to-track-lead-sources,
// speed-to-lead-home-services, /services/call-tracking, /services/online-booking, /tools/contractor-text-templates.
//
// Queries targeted (impressions in Search Console, as of 2026-11-30):
// 1. text-messaging-for-contractors: text for home services & trades 3, missed call text back service 3, text for
//    contractors 2, short code for contractors 2, 10dlc for home services 2, review request text message contractor 2.
//    Intent: an owner wants to start texting customers properly: what to send, what's allowed, which number and tool.
// 2. call-tracking-for-contractors: call tracking for contractors 4, contractor call tracking software 3.
//    Intent: an owner wants to know which marketing makes the phone ring, what a tool costs and whether a tracking
//    number will hurt their Google Business Profile.
// 3. home-services-scheduling-and-dispatch: dispatch planning for home services 4, appointment booking for home
//    service businesses 4, home services scheduling 3, how to set up online booking on a home service website 1.
//    Intent: a growing shop wants a practical way to plan the day (windows, zones, emergencies, reminders, booking).
// 4. pest-control-online-booking: pest control appointment booking optimization 5, what services identify multiple
//    pest issues at once 1 (answered briefly: a general/whole-home inspection). Intent: a pest control owner wants a
//    booking flow that fills routes, turns inspections into plans and cuts no-shows.
// 5. gohighlevel-for-construction: gohighlevel for window installers 3, gohighlevel for construction 2.
//    Intent: a construction, remodeling or window/door company wondering whether a HighLevel CRM fits long sales
//    cycles and estimate follow-up.
//
// Sources read 2026-11-30: Google Business Profile guidelines (business/answer/3038177), adding phone numbers
// (business/answer/16750496), call history retirement (business/answer/14919056), performance (business/answer/9918094);
// CallRail's Google Business Profile setup article and pricing page; Digital Media Law Project on recording calls;
// FCC "Robocalls Rules for Callers" (via its published text; fcc.gov blocks automated reads) and 47 CFR 64.1200;
// Twilio Hosted Numbers FAQ; Jobber, Housecall Pro and GorillaDesk pricing pages; EPA "Preparing for Treatment Against
// Bed Bugs"; HighLevel help center articles on pipelines, estimates, review requests, the Wait action, calendar types
// and Field Services (still private beta). TableTurnerr prices only via {{PRICE:<key>}} tokens.
const DATE = "2026-11-30";
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

// Google
const GBP_GUIDE = (t = "Google's Business Profile guidelines") => A("https://support.google.com/business/answer/3038177?hl=en", t);
const GBP_PHONE = (t = "Google's help page on phone numbers") => A("https://support.google.com/business/answer/16750496?hl=en", t);
const G_CALLS = (t = "Google retired call history in Business Profiles") => A("https://support.google.com/business/answer/14919056?hl=en", t);
const GBP_PERF = (t = "Google's performance report") => A("https://support.google.com/business/answer/9918094?hl=en", t);
const GBP_LINKS = (t = "add a booking link to your profile") => A("https://support.google.com/business/answer/6218037", t);

// Call tracking and recording
const CR_GBP = (t = "CallRail's setup guide for Google Business Profile") => A("https://support.callrail.com/hc/en-us/articles/5712674568717-Using-CallRail-with-Google-My-Business", t);
const CR_PRICE = (t = "CallRail's pricing page") => A("https://www.callrail.com/pricing", t);
const DMLP = (t = "the Digital Media Law Project") => A("https://www.dmlp.org/legal-guide/recording-phone-calls-and-conversations", t);

// Texting rules and numbers
const FCC = (t = "the FCC's rules for callers") => A("https://www.fcc.gov/robocalls-rules-callers", t);
const ECFR = (t = "federal telemarketing rules") => A("https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200", t);
const TWILIO_HOSTED = (t = "Twilio's hosted numbers FAQ") => A("https://www.twilio.com/docs/phone-numbers/hosted-numbers", t);

// Software (pricing pages read 2026-11-30)
const JOBBER = (t = "Jobber's pricing page") => A("https://www.getjobber.com/pricing/", t);
const HCP = (t = "Housecall Pro's pricing page") => A("https://www.housecallpro.com/pricing/", t);
const GORILLA = (t = "GorillaDesk's pricing page") => A("https://gorilladesk.com/pricing/", t);
const EPA_BEDBUG = (t = "the EPA's bed bug prep checklist") => A("https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs", t);

// HighLevel help center (read 2026-11-30)
const HL = (id, t) => A(`https://help.gohighlevel.com/support/solutions/articles/${id}`, t);
const HL_CAL_TYPES = (t = "calendar types") => A("https://help.gohighlevel.com/support/solutions/folders/155000000686", t);

// Shared closing piece (facts from OWNER-FACTS.md only)
const CONNECT = `We connect to ${A("/integrations/jobber", "Jobber")} as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make. No job software? We import your customer list.`;
const WHO = `TableTurnerr is a small, owner-run marketing company for home-service businesses. When you call (332) 333-1008, you talk to an owner.`;

export const guidesGsc8 = [
  // ---------------------------------------------------------------- 1. Texting
  {
    slug: "text-messaging-for-contractors",
    path: "/guides/text-messaging-for-contractors",
    title: "Text Messaging for Contractors: What to Text and the Rules",
    description: "Business texting for contractors and home services: what to text customers, consent and TCPA basics, 10DLC, using one business number, and the tools to use.",
    h1: "Text messaging for contractors: what to text, the rules and the tools",
    lede: "Text messaging for contractors means sending booking confirmations, reminders, on-my-way texts, estimates, invoices and review requests from one registered business number, to customers who gave you their number for it. Service texts like \"your tech is on the way\" are fine with ordinary consent; marketing texts need written consent. Here's what to text, the rules, and the tools home-service businesses use.",
    eyebrow: "Texting customers", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want texting set up properly for your business?",
    content: `
<div class="callout"><p><strong>Short version:</strong> text from one business number (not your personal cell), registered for business texting (A2P 10DLC). Text every customer at the same moments: booking confirmed, reminder the day before, on my way, estimate sent, invoice, review request. Keep marketing texts separate and send them only to people who agreed in writing. Honor every "stop" at once. This is general information, not legal advice.</p></div>

<p>Most homeowners can't take a call while they're at work, but they'll read a text in the next break. For a contractor, texting does three things a phone call can't: it leaves a written record of the time and price, it lets the customer send a photo of the problem, and it ends phone tag. Texting for home services and trades isn't about blasting offers. It's about the dozen small messages around every job.</p>

<h2>Why do customers prefer texts from contractors?</h2>
<ul>
<li><strong>They can answer later.</strong> A text waits until the customer has a minute. A missed call usually means a voicemail nobody listens to.</li>
<li><strong>It's written down.</strong> "Tuesday, 8 to 11, $189 diagnostic" in a text avoids "you told me Wednesday".</li>
<li><strong>Photos.</strong> A picture of the leaking valve or the cracked shingle often tells you what parts to bring.</li>
<li><strong>It feels less pushy.</strong> An estimate follow-up by text is easier to answer, even with a "not yet", than a sales call.</li>
</ul>
<p>Some customers, often older ones, still want a call. Offer both and note each customer's preference in your CRM.</p>

<h2>What should a contractor text customers?</h2>
<p>These are the messages almost every home-service business should send, in order. Wording for each is in our free ${A("/tools/contractor-text-templates", "contractor text templates")}.</p>
<table>
<thead><tr><th>Moment</th><th>What to send</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Missed call</td><td>An instant text back so the caller doesn't try the next company</td><td>"Sorry we missed you, this is Mike at Desert Air. What can we help with?"</td></tr>
<tr><td>Booking made</td><td>Confirmation with date, arrival window and address</td><td>"You're booked for Tue 8 to 11am at 412 Oak St. Reply C to confirm."</td></tr>
<tr><td>Day before</td><td>Reminder, plus anything they need to do (pets, gate code, parking)</td><td>"Reminder: Carlos arrives tomorrow 8 to 11. Please put pets in a closed room."</td></tr>
<tr><td>Leaving for the job</td><td>On-my-way text with the tech's name</td><td>"Carlos is on his way, about 20 minutes out."</td></tr>
<tr><td>Running late</td><td>A quick heads-up before the window ends</td><td>"Running 30 minutes behind on an earlier job. Still coming today."</td></tr>
<tr><td>Estimate sent</td><td>Link to the estimate and an easy way to ask questions</td><td>"Here's your estimate: [link]. Happy to walk through it by phone."</td></tr>
<tr><td>Estimate not answered</td><td>Two or three short follow-ups over a couple of weeks</td><td>"Any questions on the water heater quote? We can do Thursday."</td></tr>
<tr><td>Job done</td><td>Invoice with a pay link</td><td>"Thanks! Your invoice: [link]. You can pay by card from your phone."</td></tr>
<tr><td>Same day or next day</td><td>Google review request</td><td>"If you have a minute, a Google review helps a lot: [link]"</td></tr>
<tr><td>Months later</td><td>Maintenance reminder (only with consent for it)</td><td>"Your furnace is due for its fall check. Want a time next week?"</td></tr>
</tbody>
</table>
<p>For the money side, see ${A("/guides/text-to-pay-for-contractors", "text-to-pay for contractors")}. For quotes that go quiet, see ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}.</p>

<h2>What is a missed call text back service?</h2>
<p>A missed call text back service sends an automatic text the moment you can't pick up: "Sorry we missed your call, what can we help with?" The caller usually replies with the problem and address instead of calling the next company on Google. Simple versions send one text. Better ones hand the conversation to a texting AI that asks the right questions and tries to book a time, or holds the customer until you can call back. Read more in ${A("/services/missed-call-text-back", "missed-call text-back")}, ${A("/guides/missed-call-text-back-cost", "what missed-call text-back costs")} and our ${A("/tools/missed-call-text-templates", "missed-call text templates")}.</p>

<h2>A review request text message for contractors</h2>
<p>Text beats email for review requests because people open it on the phone they'd write the review on. Send it the day of the job (the day after for big installs), name the tech, and use your direct Google review link. Keep it short:</p>
<div class="callout"><p>"Hi Linda, thanks for having Carlos out today. If you have a minute, a Google review helps other homeowners find us: [link]. – Mike, Desert Air"</p></div>
<p>Send the same request to every customer. Asking only the happy ones (review gating) or offering a discount for a review breaks Google's rules: see ${A("/guides/can-you-incentivize-google-reviews", "can you incentivize Google reviews?")}. More wording in our ${A("/tools/review-request-templates", "review request templates")}.</p>

<h2>What are the rules for texting customers?</h2>
<p>US texting rules come from the federal Telephone Consumer Protection Act (TCPA), FCC rules under it, carrier rules and some state laws. The plain-English version for a contractor:</p>
<ul>
<li><strong>Service texts vs marketing texts.</strong> ${FCC()} say automated texts that contain marketing need the customer's prior written consent, while informational texts (appointment times, on-my-way, invoices) can rest on consent given another way, such as a customer giving you their number to book a job.</li>
<li><strong>Get marketing consent on its own.</strong> A separate, unticked checkbox on your booking form ("Text me seasonal offers") is the clean way. Don't make it a condition of booking.</li>
<li><strong>Stop means stop.</strong> Honor "stop", "unsubscribe", "cancel" or any plain request to stop, right away. Good software does this automatically.</li>
<li><strong>Watch the clock.</strong> ${ECFR()} bar telemarketing calls before 8 a.m. or after 9 p.m. at the customer's location, and texts are treated like calls. Some states are stricter, so keep promotions to daytime.</li>
<li><strong>Say who you are.</strong> Start with your business name, especially on the first text.</li>
<li><strong>Don't text bought lists.</strong> Storm-season blasts to numbers that never agreed are the fastest way to get filtered by carriers or sued.</li>
</ul>
<p>Our ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC guide")} covers opt-out rules and job vs marketing texts in more detail. If you plan to market to an old customer list, ask a lawyer first.</p>

<h2>Do contractors need 10DLC registration?</h2>
<p>Yes, if you text customers from software (a CRM, job software, missed-call text-back or a phone system) on a normal 10-digit local number. 10DLC for home services is the same as for every other US business: you register your business and describe what you'll send, and unregistered texts get blocked or filtered by carriers. Texting one customer at a time from your own phone isn't covered, but most businesses outgrow that quickly. The steps, documents and common rejection reasons are in our ${A("/guides/a2p-10dlc-for-contractors", "A2P 10DLC guide for contractors")}.</p>

<h3>Short code for contractors?</h3>
<p>A short code is a 5- or 6-digit number like the ones banks text from. For a contractor, it's almost never the right choice: short codes are expensive, built for high-volume alerts, and can't take calls. Customers want to text and call the same local number they see on your truck. A registered 10DLC number does both. (Toll-free numbers are the other option, with their own verification.)</p>

<h2>Why you should text from one business number</h2>
<p>Texting from your personal cell feels easy until a tech leaves with your customer conversations on his phone, or you take a weekend off and nobody can see what was promised. One business number fixes that:</p>
<ul>
<li>Every call and text with a customer lives in one thread your office can see.</li>
<li>It's the same number on your Google Business Profile, website and truck, so customers recognize it.</li>
<li>It can be registered once for business texting.</li>
<li>Missed calls to it can trigger a text back automatically.</li>
</ul>
<p><strong>Can I text from my existing business number?</strong> Often, yes. Many providers can add texting to a landline or VoIP number without moving your calls. ${TWILIO_HOSTED()} explains that hosting a number for texting leaves voice with your current carrier, but it doesn't work for mobile numbers, and the number still needs 10DLC registration. Ask your provider what's possible for your number. Putting every call, text and web chat in one place is what our ${A("/services/unified-inbox", "one-inbox setup")} does.</p>

<p>Texts are best for one-to-one messages people need to see today. For seasonal reminders, newsletters and offers to your whole customer list, email is cheaper and needs no carrier registration: see <a href="/guides/email-marketing-for-contractors">email marketing for contractors</a>.</p>

<h2>What texting tools do contractors use?</h2>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Your personal phone</td><td>Free, fine for a solo owner with a few jobs a week</td><td>No automation, no shared history, can't be registered for software texting</td></tr>
<tr><td>Job software (Jobber, Housecall Pro and others)</td><td>Reminders, on-my-way texts and invoices tied to the job</td><td>Features vary by plan. On ${JOBBER()}, automated client reminders were listed from the Connect plan up ($139 a month for one user, billed monthly, on November 30, 2026). ${HCP()} lists on-my-way texts among its features without saying which plan includes them, so ask.</td></tr>
<tr><td>A marketing CRM</td><td>Missed-call text-back, estimate follow-up, review requests, campaigns, one inbox</td><td>Someone has to set up the messages and the 10DLC registration</td></tr>
<tr><td>Done for you</td><td>The texts get written, registered and running without your time</td><td>A monthly fee; ask whose name the number and registration are in (it should be yours)</td></tr>
</tbody>
</table>
<p>Many shops use both: job software for the job texts and a CRM for leads, follow-up and reviews. See ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>Texting mistakes contractors make</h2>
<ul>
<li>Sending promotions to everyone who ever booked a repair, with no marketing consent.</li>
<li>Texting from three different numbers, so customers don't know which one is real.</li>
<li>Slow replies. A text answered the next morning loses the job just like a missed call. See ${A("/guides/speed-to-lead-home-services", "speed to lead")}.</li>
<li>Long texts full of links. One message, one link, one ask.</li>
<li>No business name in the first text, so it looks like spam.</li>
</ul>

<h2>What we do</h2>
<p>${WHO} We set up texting on one registered business number: missed-call text-back (a simple text or a texting AI that holds the conversation and tries to book), booking confirmations and reminders, estimate follow-ups that stop when the customer replies, invoice texts and a Google review request after every job. Missed-call text-back comes with review requests for {{PRICE:textback}}. The full CRM with follow-ups, campaigns and one inbox costs {{PRICE:crm}}. ${CONNECT}</p>
<p>See ${A("/services/missed-call-text-back", "missed-call text-back")}, ${A("/services/email-sms-campaigns", "email and text campaigns")} and ${A("/pricing", "pricing")}, or start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Can contractors text customers?", "Yes. Service texts such as booking confirmations, reminders, on-my-way texts and invoices are fine when the customer gave you their number for the job. Marketing texts need written consent, every text needs a way to opt out, and texting from software needs a registered number."],
      ["Do I need 10DLC registration to text customers?", "Yes, if you text from a CRM, job software, missed-call text-back or phone system on a local 10-digit number. Texting one person at a time from your own phone isn't covered. Unregistered business texts get blocked or filtered by carriers."],
      ["Should a contractor use a short code?", "Almost never. Short codes are expensive, made for high-volume alerts and can't take calls. A registered local number lets customers call and text the number they already know."],
      ["What is a missed call text back service?", "It automatically texts anyone whose call you couldn't answer, so they reply with what they need instead of calling the next company. Some versions hand the conversation to a texting AI that asks questions and tries to book a time."],
      ["What should a review request text say?", "Keep it short and personal: thank them by name, mention the tech or the job, and include your direct Google review link. Send it to every customer the same way, with no discount or gift for the review."],
      ["Can I text customers from my business landline number?", "Often yes. Many providers can add texting to a landline or VoIP number while your calls stay with your current carrier. It doesn't work for mobile numbers, and the number still needs business texting registration."],
    ],
  },

  // ---------------------------------------------------------------- 2. Call tracking
  {
    slug: "call-tracking-for-contractors",
    path: "/guides/call-tracking-for-contractors",
    title: "Call Tracking for Contractors: How It Works, Costs, Setup",
    description: "Call tracking for contractors: how tracking numbers work, how to use one on your Google Business Profile safely, what to measure, costs and recording consent.",
    h1: "Call tracking for contractors: how it works and what it costs",
    lede: "Call tracking gives each place you advertise (Google profile, website, ads, trucks, mailers) its own phone number that rings your normal phone, so you can see which one made the phone ring and whether the call became a job. Contractor call tracking software starts around $50 a month for a few numbers. Here's how it works, how to use it on Google without hurting your listing, and what to measure.",
    eyebrow: "Call tracking", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want to know which marketing makes your phone ring?",
    content: `
<div class="callout"><p><strong>Short version:</strong> get one local tracking number per marketing source, all forwarding to your phone. On your Google Business Profile, put the tracking number as the primary number and your real number as an additional number. Leave your real number everywhere else (directories, citations). Tag each call as booked or not, and compare cost per booked job by source after two or three months. Announce recording if you record.</p></div>

<p>Call tracking for contractors answers one question: <strong>which marketing makes the phone ring, and which of those calls turn into jobs?</strong> Most home-service leads still come by phone, and without tracking every call looks the same. You end up keeping the ad that "feels" like it works and cutting the one that actually does.</p>

<h2>What is call tracking?</h2>
<p>A call tracking service gives you extra phone numbers. Each one is used in a single place: one on your Google Business Profile, one on your website, one on the truck, one on a mailer. All of them forward to the phone you already use. The service logs every call: which number was dialed, when, how long, whether you answered, and (if you turn it on) a recording. Before connecting, it can play you a short whisper like "Call from Google profile" so you know how to answer.</p>
<p>It's one piece of lead source tracking. Forms, website visits and the "how did you hear about us?" question are the other pieces, covered in ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}.</p>

<h2>How do tracking numbers work?</h2>
<table>
<thead><tr><th>Type</th><th>How it works</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td>Static number (one per source)</td><td>A fixed number printed or listed in one place</td><td>Google Business Profile, trucks, yard signs, mailers, lead sites, radio</td></tr>
<tr><td>Website number swap (dynamic number insertion)</td><td>A small script shows each website visitor a number based on how they arrived (Google search, Google Ads, Facebook, email)</td><td>Your website, so calls get credited to the right source</td></tr>
<tr><td>Ad call tracking</td><td>Google Ads can show its own forwarding number in ads</td><td>Calls straight from ads</td></tr>
</tbody>
</table>
<p>Use local numbers with your area code. People are more likely to pick up and call back a number that looks local. And if you ever leave the provider, you want to be able to take the numbers with you (see the questions below).</p>

<h2>Will a tracking number hurt my Google Business Profile?</h2>
<p>Not if you set it up the right way. Here's what Google actually says. ${GBP_GUIDE()} ask for a phone number that connects to your business location, is under your direct control, and is local rather than a central call center when possible. They don't allow numbers that redirect people to someone else's landing page or number, or premium-rate numbers. ${GBP_PHONE()} says you can add up to two more numbers in addition to your primary one. Google's guidelines don't mention tracking numbers by name.</p>
<p>The setup call tracking companies document, such as ${CR_GBP()}, works within that:</p>
<ol>
<li><strong>Primary phone:</strong> a local tracking number that forwards to your business. Google shows the primary number on your profile, so this is what gets tracked.</li>
<li><strong>Additional phone:</strong> your real business number, so it still sits on the profile and your details stay consistent.</li>
<li><strong>Everywhere else:</strong> leave your real number on directories, citations, Yelp, the BBB and your website's default code. Don't spread the profile's tracking number around the web.</li>
</ol>
<p>Why bother? Google's own profile reports count taps on the call button (see ${GBP_PERF()}), but ${G_CALLS()} on July 31, 2024, and those reports never show whether the call was answered or became a job. A tracking number does.</p>

<h2>What should contractors measure with call tracking?</h2>
<table>
<thead><tr><th>Number</th><th>What it tells you</th><th>What to do with it</th></tr></thead>
<tbody>
<tr><td>Calls by source</td><td>Which marketing makes the phone ring</td><td>Compare month to month, not week to week</td></tr>
<tr><td>First-time callers</td><td>New customers vs existing ones calling back</td><td>Judge marketing on new callers only</td></tr>
<tr><td>Missed calls</td><td>How many leads hit voicemail, and when</td><td>Fix with text-back or answering for the busy hours. Try the ${A("/tools/missed-call-calculator", "missed call calculator")}.</td></tr>
<tr><td>Very short calls</td><td>Spam, wrong numbers, hang-ups</td><td>Leave them out of your lead count</td></tr>
<tr><td>Booked or not</td><td>Which calls became jobs</td><td>Tag every real lead as booked, not booked or not a fit</td></tr>
<tr><td>Cost per booked job</td><td>What each source really costs</td><td>Spend divided by booked jobs. Use the ${A("/tools/cost-per-lead-calculator", "cost per lead calculator")}.</td></tr>
</tbody>
</table>
<p>Listen to a few recorded calls a week too. You'll often find the problem isn't the marketing: it's calls that ring out at lunch or a CSR who never asks for the booking. Our ${A("/tools/phone-scripts", "phone scripts")} help with that part.</p>

<h2>How much does contractor call tracking software cost?</h2>
<p>As an example, ${CR_PRICE()} listed four plans on November 30, 2026: $50, $95, $150 and $195 a month, each with 5 local numbers and 250 local minutes, then $3 a month per extra local number and a few cents per extra minute. The higher plans add things like transcripts, AI call summaries and form tracking. Other tools price differently, so compare on the number of numbers and minutes you'll really use.</p>
<p>A small contractor typically needs 4 to 8 numbers: Google profile, website, one or two ad channels, trucks or signs, and any lead site. Some CRMs include call tracking, which saves a separate bill and puts the call next to the customer's texts and estimates.</p>

<h2>Do I need consent to record calls?</h2>
<p>It depends on the state. According to ${DMLP()}, federal law allows recording when one person on the call agrees, but about a dozen states, including California, Florida, Pennsylvania and Washington, require everyone on the call to agree. Calls often cross state lines, so the safe habit is a short announcement at the start: "Calls may be recorded for quality." If you don't need recordings, leave them off. This is general information, not legal advice.</p>

<h2>Questions to ask before you buy call tracking</h2>
<ul>
<li><strong>Who owns the numbers?</strong> Can you take (port) them with you if you leave? If an agency owns them, your Google profile number disappears when you cancel. See ${A("/guides/how-to-leave-your-marketing-agency", "how to leave your marketing agency")}.</li>
<li><strong>Are the numbers local?</strong> Your area code, not toll-free, for the profile.</li>
<li><strong>Can it text back missed calls?</strong> Tracking shows lost calls; text-back saves some of them.</li>
<li><strong>Does it connect to your CRM or job software?</strong> So "booked" gets filled in without retyping.</li>
<li><strong>Can you tag outcomes?</strong> Without booked/not booked, you only know calls, not jobs.</li>
<li><strong>Is the report readable?</strong> One page a month you'll actually look at beats 40 charts you won't.</li>
</ul>

<h2>Call tracking mistakes that cost contractors</h2>
<ul>
<li>Putting the profile's tracking number on every directory, so your listings no longer match.</li>
<li>Replacing your real number on the profile instead of keeping it as an additional number.</li>
<li>Judging a source on two weeks of data. Give it two or three months.</li>
<li>Counting calls instead of booked jobs. A cheap source full of price shoppers isn't cheap.</li>
<li>Recording without an announcement in an all-party consent state.</li>
</ul>

<h2>What we do</h2>
<p>${WHO} We set up local tracking numbers for each source, put them on your Google Business Profile the safe way (tracking number primary, your real number kept as an additional number), add website number swapping, text back missed calls and send you one plain-English page each month showing calls, bookings and where they came from. Call tracking runs on the CRM we set up and run, which costs {{PRICE:crm}}. Extra numbers and minutes are usage-based and we confirm them first. ${CONNECT}</p>
<p>See ${A("/services/call-tracking", "call tracking and reporting")}, read ${A("/guides/how-to-track-lead-sources", "how to track lead sources")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["What is call tracking for contractors?", "It gives each marketing source its own phone number that forwards to your normal phone, so you can see which source made each call, whether you answered and whether it became a job."],
      ["Will a call tracking number hurt my Google ranking?", "Not when it's set up properly: the local tracking number as the primary number on your Google Business Profile, your real number added as an additional number, and your real number left on directories and citations so your details stay consistent."],
      ["How much does call tracking cost?", "CallRail listed plans from $50 to $195 a month on November 30, 2026, each with 5 local numbers and 250 minutes, plus $3 per extra number. Some CRMs include call tracking."],
      ["How many tracking numbers does a contractor need?", "Usually 4 to 8: one for your Google Business Profile, one or a few for your website, one per ad channel, and one each for trucks, signs, mailers or lead sites you want to measure."],
      ["Is it legal to record customer calls?", "Federal law allows it when one person on the call agrees, but about a dozen states, including California, Florida, Pennsylvania and Washington, require everyone to agree. Play a short recording announcement at the start to be safe."],
      ["Do I keep my phone number with call tracking?", "Yes. Tracking numbers forward to the phone you already use, and your real number stays on your profile as an additional number and on your other listings."],
    ],
  },

  // ---------------------------------------------------------------- 3. Scheduling and dispatch
  {
    slug: "home-services-scheduling-and-dispatch",
    path: "/guides/home-services-scheduling-and-dispatch",
    title: "Dispatch Planning for Home Services: Daily Setup and KPIs",
    description: "Dispatch planning for home services, step by step: zones by day, arrival windows, emergency slots, buffer time, a 15-minute daily routine and the 6 KPIs that show it works.",
    h1: "Dispatch planning for home services: a practical setup",
    lede: "Good home services scheduling comes down to five rules: offer arrival windows instead of exact times, group jobs by area, keep a slot open for emergencies, leave buffer time between jobs, and confirm and remind every customer by text. Online booking works when it follows the same rules. Here's how to set each one up, and which scheduling and dispatch software fits which size of shop.",
    eyebrow: "Scheduling", readMinutes: 11, article: { date: DATE, updated: "2026-12-09" },
    ctaTitle: "Want booking and reminders set up for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> sell arrival windows (8 to 11, 11 to 2, 2 to 5), not exact times. Split your service area into zones and work one or two zones per day. Hold one slot a day per tech for emergencies and release it in the afternoon. Put 30 to 45 minutes of drive and overrun time between jobs. Confirm every booking at once, remind the day before and text when the tech leaves. Let customers book online only into slots that follow these rules.</p></div>

<p>A schedule breaks in the same places at every home-service company: a 2-hour job that takes 4, a tech driving across town twice, an emergency with nowhere to go, and a customer who isn't home. Dispatch planning for home services is mostly about building slack into the right places so one surprise doesn't wreck the whole day.</p>

<h2>Arrival windows or exact appointment times?</h2>
<p>Use arrival windows for anything where the job before could run long. Use exact times only for visits that are short and predictable.</p>
<table>
<thead><tr><th>Visit type</th><th>Best way to book</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Repair calls (no heat, leak, breaker)</td><td>3-hour arrival window</td><td>You can't know how long the job before will take</td></tr>
<tr><td>Estimates and inspections</td><td>Exact time or 1-hour window</td><td>Length is predictable, and the customer often takes time off to be there</td></tr>
<tr><td>Recurring visits (lawn, pest, pool, cleaning)</td><td>Day of the week, with an on-my-way text</td><td>Customers care about the day, not the minute</td></tr>
<tr><td>Installs and big jobs</td><td>Start time, first job of the day</td><td>Crews start fresh and the job has room to run long</td></tr>
<tr><td>Emergencies</td><td>"Next available", confirmed by phone</td><td>Fits into the held emergency slot</td></tr>
</tbody>
</table>
<p>Whatever you choose, the on-my-way text with the tech's name does more for customers than a narrow window. It lets them stop watching the street.</p>

<h2>How to plan dispatch for home services</h2>
<p>Dispatch planning means deciding the night before (or the morning of) which tech goes where, in what order. Five rules cover most of it:</p>
<ol>
<li><strong>Zones by day.</strong> Split your area into 3 to 5 zones. Work the north side Monday and Thursday, the south side Tuesday and Friday, and so on. Book new jobs into that zone's days when the customer can wait.</li>
<li><strong>Skills before distance.</strong> Send the tech who can finish the job on the first visit, even if he's 10 minutes further away. A second trip costs more than the drive.</li>
<li><strong>Big jobs first.</strong> Put installs and long jobs first thing in the morning and short repairs after.</li>
<li><strong>Parts check.</strong> The evening before, check each job has what it needs on the truck. A parts run is the biggest hidden time-killer.</li>
<li><strong>One person decides.</strong> Even in a 3-truck shop, one person owns the board each day, so techs don't swap jobs on their own.</li>
</ol>
<table>
<thead><tr><th>Day</th><th>Zone</th><th>Morning</th><th>Midday</th><th>Afternoon</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>North</td><td>Install or long job</td><td>Repairs (8 to 11, 11 to 2 windows)</td><td>Estimates + held emergency slot</td></tr>
<tr><td>Tuesday</td><td>South</td><td>Install or long job</td><td>Repairs</td><td>Estimates + held emergency slot</td></tr>
<tr><td>Wednesday</td><td>East / West</td><td>Maintenance visits</td><td>Repairs</td><td>Callbacks and catch-up</td></tr>
</tbody>
</table>
<p>This is an example to adapt, not a rule. A one-truck plumber might have two zones; a 10-truck HVAC shop might give each tech a home zone.</p>

<h2>How much buffer time between jobs?</h2>
<p>Start with 30 to 45 minutes between jobs in the same zone, and more when crossing town or in rush hour. Buffer isn't wasted time: it covers driving, a job that runs 20 minutes long, a parts stop and a phone call. Look at your last month of jobs. If techs are finishing late most days, the buffer is too small or the job lengths in your software are too optimistic. Fix the job lengths first.</p>

<h2>How to keep room for emergencies</h2>
<ul>
<li><strong>Hold one slot per tech per day</strong> (or one per shop if you're small) for same-day emergencies.</li>
<li><strong>Release it after lunch</strong> to waiting customers if no emergency came in.</li>
<li><strong>Price it.</strong> If you charge more for same-day or after-hours service, say so on the phone and in writing. See ${A("/guides/flat-rate-vs-hourly-pricing", "flat rate vs hourly pricing")}.</li>
<li><strong>Never put emergencies in online booking.</strong> A burst pipe should reach a person (or an AI answering service that can take the details) right away.</li>
</ul>

<h2>Confirmations and reminders that cut no-shows</h2>
<table>
<thead><tr><th>When</th><th>Message</th><th>Channel</th></tr></thead>
<tbody>
<tr><td>Right after booking</td><td>Date, window, address, what to expect, how to reschedule</td><td>Text + email</td></tr>
<tr><td>Day before</td><td>Reminder, plus prep (pets, gate code, clear access to the panel or unit)</td><td>Text</td></tr>
<tr><td>Tech leaves for the job</td><td>On my way, tech's name, rough arrival time</td><td>Text</td></tr>
<tr><td>Running late</td><td>Heads-up before the window ends</td><td>Text or call</td></tr>
<tr><td>After the job</td><td>Invoice, then a Google review request</td><td>Text</td></tr>
</tbody>
</table>
<p>Let customers reschedule themselves up to a cut-off (say, the afternoon before). A customer who can move the visit with a link is far less likely to just not be home. Wording for each message is in our ${A("/tools/contractor-text-templates", "contractor text templates")}, and the rules for texting are in ${A("/guides/text-messaging-for-contractors", "text messaging for contractors")}.</p>

<h2>How to set up online booking on a home service website</h2>
<p>Appointment booking for home service businesses works when the booking page follows the same rules as your dispatcher. In short:</p>
<ul>
<li><strong>Only bookable visits online:</strong> estimates, inspections, tune-ups, cleanings and other visits with a known length. Emergencies and big jobs become requests you confirm.</li>
<li><strong>Address or zip code first,</strong> so you can show only the days you work in that zone, or flag anything outside your area.</li>
<li><strong>Same windows, buffers and daily limits</strong> as phone bookings, with a minimum notice so nobody books for an hour from now.</li>
<li><strong>Five questions, not fifteen:</strong> name, mobile, address, what's wrong, and a photo if it helps.</li>
<li><strong>Put the link everywhere:</strong> a Book button on every page of your website, your Google profile (you can ${GBP_LINKS()}), missed-call texts and invoices.</li>
</ul>
<p>The step-by-step version is in ${A("/guides/online-booking-for-home-services", "online booking for home services")}, and getting the button onto Google is in ${A("/guides/book-online-button-on-google", "the Book Online button on Google")}.</p>

<h2>Home services scheduling and dispatch software</h2>
<p>Prices below are as listed on each company's site on November 30, 2026, billed monthly unless noted. Check current plans before you buy.</p>
<table>
<thead><tr><th>Software</th><th>Fits</th><th>What we saw listed</th></tr></thead>
<tbody>
<tr><td>Jobber</td><td>Owner-operators to mid-size crews</td><td>${JOBBER()}: plans from $49 a month (Core, one user); online booking on all plans; automated client reminders from Connect ($139 a month for one user); route optimization listed as a feature</td></tr>
<tr><td>Housecall Pro</td><td>Owner-operators to mid-size crews</td><td>${HCP()}: Basic $79, Essentials $189, Max $329 a month; scheduling, dispatch and online booking on all three; GPS and route planning from Essentials; Open API and Zapier on Max</td></tr>
<tr><td>ServiceTitan</td><td>Larger shops with dispatchers or a call center</td><td>Quote-based; see ${A("/guides/servicetitan-vs-housecall-pro-vs-jobber", "ServiceTitan vs Housecall Pro vs Jobber")}</td></tr>
<tr><td>GorillaDesk</td><td>Route-based trades such as pest control and pools</td><td>${GORILLA()}: $49, $99 and $149 a month per route; route optimization on all plans; online booking from Pro</td></tr>
<tr><td>A CRM booking calendar</td><td>Estimate-heavy businesses</td><td>Books visits and sends reminders tied to follow-up, but knows your free time, not your route</td></tr>
</tbody>
</table>
<p>If you already run a HighLevel-based CRM, our page on ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")} shows how that works with FieldTask inside HighLevel. HighLevel's own Field Services module was still ${HL("155000009368-highlevel-field-services", "in private beta for selected accounts")} on November 30, 2026, so don't buy on it yet.</p>

<h2>Dispatch KPIs: how to know the plan is working</h2>
<p>You don't need a dashboard to start. Pull these six numbers from your field software once a week, per tech, and watch the trend rather than any single day.</p>
<table>
<thead><tr><th>KPI</th><th>How to work it out</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>Jobs per tech per day</td><td>Completed jobs ÷ tech days worked</td><td>Whether zones and job order are giving techs a full day. Compare like with like: install crews and repair techs run very different numbers.</td></tr>
<tr><td>Drive time per job</td><td>Total drive minutes ÷ jobs (most GPS or field apps show drive time)</td><td>Whether zone days are working. If it climbs, jobs are being booked outside the day's zone.</td></tr>
<tr><td>First-time fix rate</td><td>Jobs finished on the first visit ÷ all repair jobs</td><td>Whether skills matching and the evening parts check are working. Every return trip costs a slot.</td></tr>
<tr><td>On-time arrival</td><td>Arrivals inside the promised window ÷ all visits</td><td>Whether buffer time and job lengths are realistic</td></tr>
<tr><td>Emergency slot use</td><td>Held slots filled by emergencies ÷ held slots</td><td>Whether you're holding too many slots (released most days) or too few (emergencies pushing other customers)</td></tr>
<tr><td>Callback rate</td><td>Return visits for the same problem within 30 days ÷ completed jobs</td><td>Rushed days show up here first, and so do the bad reviews that follow</td></tr>
</tbody>
</table>
<p>Pick a target for each from your own last three months, not from a vendor's benchmark. If on-time arrival drops while jobs per tech rises, you've squeezed the buffer too far.</p>

<h2>A 15-minute daily dispatch routine</h2>
<ol>
<li>Evening before: check tomorrow's jobs are in the right zones and order, with parts on the truck.</li>
<li>Check every customer got the day-before reminder; call anyone who hasn't confirmed a big job.</li>
<li>Morning: confirm the held emergency slot for each tech.</li>
<li>After lunch: release unused emergency slots to waiting customers.</li>
<li>End of day: make sure every job is closed in the app, so invoices and review requests go out.</li>
</ol>

<h2>What we do</h2>
<p>${WHO} We set up the customer side of scheduling: a booking page with your real openings, buffers and minimum notice; confirmations, reminders and reschedule links; missed-call text-back; and a Google review request after every job. Online booking runs on the CRM we set up and run, which costs {{PRICE:crm}}. ${CONNECT}</p>
<p>See ${A("/services/online-booking", "online booking setup")}, ${A("/features/dispatch-scheduling-and-routes", "dispatch, scheduling and routes")} and ${A("/pricing", "pricing")}, or start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["How should a home service business schedule appointments?", "Offer arrival windows for repairs, exact times for estimates, group jobs by area, keep one emergency slot per tech per day, leave 30 to 45 minutes between jobs, and confirm and remind every customer by text."],
      ["What is dispatch planning for home services?", "Deciding which tech goes to which job in what order. Work in zones by day, send the tech who can finish the job on the first visit, put long jobs first, check parts the night before and have one person own the board."],
      ["How long should arrival windows be?", "Three hours is common for repair calls (8 to 11, 11 to 2, 2 to 5). Estimates can have an exact time or a 1-hour window. An on-my-way text matters more to customers than a narrow window."],
      ["How much buffer time should I leave between jobs?", "Start with 30 to 45 minutes between jobs in the same area, more across town or at rush hour. If techs finish late most days, fix job lengths in your software and then the buffer."],
      ["Should I let customers book online?", "Yes for estimates, inspections, tune-ups and other visits with a known length, using the same windows, buffers and zones as your dispatcher. Keep emergencies and large jobs as requests you confirm by phone."],
      ["What KPIs should I track for dispatch?", "Six cover most shops: jobs per tech per day, drive time per job, first-time fix rate, on-time arrival inside the promised window, how many held emergency slots get used, and callbacks within 30 days. Track them weekly per tech and compare against your own last three months."],
      ["What is the best scheduling software for home services?", "It depends on size. Jobber and Housecall Pro fit owner-operators to mid-size crews, ServiceTitan fits larger shops with dispatchers, and route-based trades often use software built for routes such as GorillaDesk."],
    ],
  },

  // ---------------------------------------------------------------- 4. Pest control booking
  {
    slug: "pest-control-online-booking",
    path: "/guides/pest-control-online-booking",
    title: "Pest Control Online Booking: Inspections, Plans, No-Shows",
    description: "Pest control appointment booking optimization: what to book online, what the form should ask, routing by area, prep reminders, no-shows and plan renewals.",
    h1: "Pest control online booking: a flow that fills routes and keeps plans",
    lede: "The best pest control booking flow lets customers book an inspection or first service online into the days you already work their area, asks five or six questions (address, pest, where they see it, pets, access), and sends prep instructions and reminders by text. After the first visit, it turns one-time customers into recurring plans and reminds them before renewal. Here's how to set it up.",
    eyebrow: "Pest control booking", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a pest control booking page that fills your routes?",
    content: `
<div class="callout"><p><strong>Short version:</strong> put inspections, first services and plan sign-ups online. Ask for the zip code first and offer only the days your tech is in that area. Ask what pest, where, how long, pets and kids, and gate access, with a "not sure" option. Text prep instructions the day before, an on-my-way text, and an after-service note on what to expect. Offer a recurring plan at the end of every one-time visit and remind plan customers before they renew.</p></div>

<p>Pest control appointment booking optimization isn't about a fancier calendar. It's about three things pest companies lose money on: drive time from bookings scattered across the map, re-dos because the customer didn't prep, and one-time customers who never become plans. A good booking flow fixes all three.</p>

<h2>What should pest control customers be able to book online?</h2>
<table>
<thead><tr><th>Service</th><th>Book online?</th><th>Why</th></tr></thead>
<tbody>
<tr><td>General pest inspection or first service</td><td>Yes</td><td>Known length, and the most common first visit</td></tr>
<tr><td>Recurring plan sign-up (quarterly, bi-monthly, monthly)</td><td>Yes, with the first visit</td><td>The customer picks a plan and the first date in one step</td></tr>
<tr><td>Rodent inspection</td><td>Yes</td><td>Predictable visit; the plan comes after</td></tr>
<tr><td>Termite inspection</td><td>Yes</td><td>Ask if it's for a home sale and the closing date, since those have deadlines</td></tr>
<tr><td>Mosquito or seasonal yard treatment</td><td>Yes</td><td>Fits route days well</td></tr>
<tr><td>Bed bugs</td><td>Request, then a call</td><td>Needs a conversation about prep and likely multiple visits</td></tr>
<tr><td>Stinging insects near a door, or anything urgent</td><td>Call or text</td><td>Customers want a person and a same-day answer</td></tr>
<tr><td>Commercial accounts</td><td>Request</td><td>Needs a walk-through and a quote</td></tr>
</tbody>
</table>

<h2>Inspection first, or straight to a recurring plan?</h2>
<p>Offer both, and let the customer choose. Some homeowners know they want quarterly service and are happy to sign up and pick a first date. Others want someone to look first. A simple choice at the top of the booking page works: <em>"Not sure what you have? Book an inspection"</em> next to <em>"Start a plan"</em>. If you charge for inspections, say whether the fee comes off the first service. Hidden fees at the door turn into bad reviews.</p>

<h2>What should a pest control booking form ask?</h2>
<p>Ask only what helps you route the visit and bring the right products. Everything else can wait for the tech.</p>
<ol>
<li><strong>Zip code or address first,</strong> so the calendar only shows days you're in that area.</li>
<li><strong>What pest?</strong> Checkboxes (ants, roaches, spiders, rodents, termites, wasps, bed bugs, other) with "not sure".</li>
<li><strong>Where do you see them?</strong> Kitchen, bathroom, garage, attic, yard.</li>
<li><strong>How long?</strong> This week, a few weeks, months.</li>
<li><strong>Pets and young children?</strong> So the tech plans products and asks the right safety questions.</li>
<li><strong>Access:</strong> gate code, dog in the yard, will someone be home for inside service.</li>
<li><strong>Photo (optional).</strong> A picture of droppings or a bug often answers the question before the visit.</li>
</ol>
<p>For a termite inspection tied to a home sale, add the closing date and who should get the report.</p>

<h2>What services identify multiple pest issues at once?</h2>
<p>A general pest inspection, sometimes called a whole-home inspection, is the visit where a tech checks inside and outside for signs of several pests in one trip: insects, rodents and conditions that attract them, like moisture or gaps around pipes. Termite inspections are often booked separately because they look for different signs and may need a written report. On your booking page, send every "not sure" or "several things" answer to the general inspection. It's the right visit for the customer and the easiest one for you to schedule.</p>

<h2>How to route pest control bookings by area</h2>
<ul>
<li><strong>Give each area its days.</strong> Zip codes 12345 and 12346 on Tuesdays, for example. The booking page shows only those days for those zips.</li>
<li><strong>Build recurring routes around plans.</strong> Quarterly customers in the same neighborhood should share a service week. New sign-ups slot into the route that's already there.</li>
<li><strong>Hold a few same-day slots</strong> for urgent calls, and release them in the afternoon.</li>
<li><strong>Use route software for the order of stops.</strong> For example, ${GORILLA()} listed route optimization on all plans and online booking from its Pro plan ($99 a month per route) on November 30, 2026.</li>
</ul>
<p>The general rules for windows, buffers and zones are in ${A("/guides/home-services-scheduling-and-dispatch", "home services scheduling and dispatch")}.</p>

<h2>Reminders and prep instructions that cut no-shows and re-dos</h2>
<table>
<thead><tr><th>When</th><th>What to send</th></tr></thead>
<tbody>
<tr><td>Right after booking</td><td>Date, arrival window, what the visit includes, how to reschedule</td></tr>
<tr><td>Day before</td><td>Reminder plus prep: pets inside or away from treated areas, gate unlocked, clear access under sinks or to the garage. For bed bugs, link to ${EPA_BEDBUG()}.</td></tr>
<tr><td>Tech leaves</td><td>On-my-way text with the tech's name</td></tr>
<tr><td>After service</td><td>What was done, what to expect (for example, seeing some activity for a few days), when to stay off treated areas if the label says so, and your re-service policy</td></tr>
<tr><td>Before the next visit</td><td>Plan customers: a heads-up with the date and any prep for inside service</td></tr>
</tbody>
</table>
<p>A customer who knows what to expect calls you back instead of calling a competitor, and the prep text saves trips where the tech can't get inside.</p>

<h2>Turning one-time jobs into plans, and keeping renewals</h2>
<p>Recurring plans are where pest control makes its money, and the booking flow is where most plans start.</p>
<ul>
<li><strong>Offer the plan at the end of every one-time service,</strong> by the tech and again by text the same day, with a link to sign up.</li>
<li><strong>Put card on file and auto-renew in the sign-up,</strong> with the customer's clear OK, so the plan doesn't lapse because nobody sent an invoice.</li>
<li><strong>Remind before renewal</strong> (for annual termite plans especially), with what they got this year.</li>
<li><strong>Win back lapsed plans</strong> in early spring, before the busy season.</li>
</ul>
<p>More in ${A("/guides/how-to-sell-maintenance-plans", "how to sell maintenance plans")}, and run the numbers with the ${A("/tools/maintenance-plan-calculator", "maintenance plan calculator")}.</p>

<h2>Pest control appointment booking optimization: what to measure</h2>
<table>
<thead><tr><th>Number</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>Booking page visits vs bookings</td><td>Whether the page is too long or the slots are too far out</td></tr>
<tr><td>Time to first reply on requests and missed calls</td><td>Whether leads are going to the next company</td></tr>
<tr><td>No-shows and "couldn't get in"</td><td>Whether reminders and prep texts are working</td></tr>
<tr><td>Inspections that become plans</td><td>Whether the plan offer happens on every visit</td></tr>
<tr><td>Plan renewal rate</td><td>Whether customers see what they're paying for</td></tr>
</tbody>
</table>

<h2>Which software to use</h2>
<p>Most pest companies run route software built for the trade (FieldRoutes, PestPac and GorillaDesk are common, see ${A("/guides/best-crm-for-pest-control", "the best CRM for pest control")}), or general field-service software such as Jobber or Housecall Pro. Use its booking if it shows your routes. Add a marketing CRM if your gaps are missed calls, slow replies to booking requests, plan reminders and review requests.</p>

<h2>What we do for pest control companies</h2>
<p>${WHO} For pest control companies we set up a booking page with your services and the questions above, confirmations, prep reminders and reschedule links, missed-call text-back, plan renewal reminders and a Google review request after every service. The CRM with booking, follow-ups and AI answering costs {{PRICE:crm}}. ${CONNECT}</p>
<p>See ${A("/marketing/pest-control", "marketing for pest control companies")}, ${A("/services/online-booking", "online booking setup")}, ${A("/guides/pest-control-review-management", "pest control review management")} and ${A("/pricing", "pricing")}, or get a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Should pest control companies offer online booking?", "Yes for inspections, first services, plan sign-ups and seasonal treatments. Keep urgent jobs like stinging insects near a door, bed bugs and commercial accounts as calls or requests you confirm."],
      ["What should a pest control booking form ask?", "Zip code or address first, which pest (with a not-sure option), where they see it, how long it's been going on, pets and young children, gate or inside access, and an optional photo."],
      ["How do I reduce no-shows for pest control appointments?", "Confirm at once, text a reminder with prep instructions the day before, send an on-my-way text, and let customers reschedule themselves up to a cut-off."],
      ["What service identifies multiple pest issues at once?", "A general or whole-home pest inspection, where a tech checks inside and outside for several pests and the conditions that attract them. Termite inspections are often booked separately."],
      ["How do I route pest control bookings by area?", "Give each group of zip codes its service days and show only those days on the booking page. Build recurring plan routes by neighborhood and use route software to order the stops."],
      ["How do I get more pest control customers onto recurring plans?", "Offer the plan at the end of every one-time visit and again by text the same day, make sign-up easy with card on file and auto-renew, and remind plan customers before renewal."],
    ],
  },

  // ---------------------------------------------------------------- 5. GoHighLevel for construction
  {
    slug: "gohighlevel-for-construction",
    path: "/guides/gohighlevel-for-construction",
    title: "GoHighLevel for Construction and Window Installers (2026)",
    description: "How GoHighLevel fits construction, remodeling and window installers: pipelines for long sales cycles, estimate follow-up, consult booking, reviews and more.",
    h1: "GoHighLevel for construction, remodeling and window installers",
    lede: "GoHighLevel fits construction, remodeling and window and door companies as the sales side of the business: it tracks every lead through a pipeline, books consultations, follows up on estimates for weeks or months, asks for Google reviews after the job and wakes up old quotes. It doesn't replace your estimating, job costing or project management tools. Here's how to set it up for long sales cycles.",
    eyebrow: "CRM for construction", readMinutes: 9, article: { date: DATE },
    ctaTitle: "Want a HighLevel CRM built and run for you?",
    content: `
<div class="callout"><p><strong>Short version:</strong> use GoHighLevel to win the job, and your existing tools to build it. Set up one pipeline that matches your real sales steps, book consults from your website and Google profile, follow up on every estimate until the customer says yes or no, ask for a Google review after completion and re-contact old quotes twice a year. We build on HighLevel, so weigh our view with that in mind.</p></div>

<p>Construction, remodeling and window sales are slow. A homeowner calls in March, gets three quotes in April, talks to their spouse, checks financing and signs in June, if anyone is still following up. Most lost jobs aren't lost on price. They're lost because the contractor sent one estimate and never followed up. That's the gap a CRM like GoHighLevel fills. For a general look at what it does and doesn't do for trades, see ${A("/guides/gohighlevel-for-contractors", "GoHighLevel for contractors")}; this guide is about the long sales cycle.</p>

<h2>Is GoHighLevel good for construction companies?</h2>
<p>For the sales and marketing side, yes. HighLevel's help center documents ${HL("155000001982-understanding-pipelines", "pipelines")} to track each lead through stages, ${HL_CAL_TYPES("booking calendars")} for consults, ${HL("155000003675-how-to-create-and-send-estimates-using-in-highlevel", "estimates")} sent by email or text that customers can accept on their phone, ${HL("48001222668-how-to-send-review-requests", "review requests")} by text and email, and workflows that can ${HL("155000002470-workflow-action-wait", "wait for a set time or for a reply")} before the next step. That covers most of what a construction sales process needs.</p>
<p>It's weaker on the build side: takeoffs, job costing, crew scheduling, change-order tracking against budget and supplier orders. Keep the tools you use for those.</p>

<h2>A GoHighLevel pipeline for construction and remodeling</h2>
<p>Build the pipeline around the steps your jobs really go through. Each stage can trigger messages and tasks automatically.</p>
<table>
<thead><tr><th>Stage</th><th>What happens automatically</th><th>What a person does</th></tr></thead>
<tbody>
<tr><td>New lead</td><td>Instant text back, owner notified</td><td>Call within minutes</td></tr>
<tr><td>Consult booked</td><td>Confirmation, reminder the day before, "what to have ready" text</td><td>Prepare for the visit</td></tr>
<tr><td>Site visit done</td><td>Thank-you text, task to send the estimate within 2 days</td><td>Write the estimate</td></tr>
<tr><td>Estimate sent</td><td>Follow-up sequence that stops when they reply</td><td>Answer questions, adjust scope</td></tr>
<tr><td>Thinking it over</td><td>Monthly check-in for up to 6 months</td><td>Call before the season changes</td></tr>
<tr><td>Won</td><td>Deposit request, welcome message, what happens next</td><td>Schedule the job in your job software</td></tr>
<tr><td>Completed</td><td>Final invoice, Google review request, referral ask a few weeks later</td><td>Walkthrough with the customer</td></tr>
<tr><td>Lost</td><td>Short "what made you choose someone else?" text, re-contact in 6 to 12 months</td><td>Note the reason</td></tr>
</tbody>
</table>
<p>Record a lead source and estimate value on each deal so you can see which marketing brings the jobs that close. For deposits, check ${A("/guides/contractor-deposits", "your state's deposit limits")}.</p>

<h2>GoHighLevel for window installers</h2>
<p>Window and door companies have their own version of the long cycle: an in-home consult, a measure, a quote with product options, often financing, a wait for the order to arrive, then install. Each gap is a place where the customer goes quiet or a competitor gets in.</p>
<ul>
<li><strong>Book consults when every decision-maker can be there.</strong> Ask on the booking form, and remind the day before. A consult with one spouse often ends in "we'll talk about it".</li>
<li><strong>Send the quote the same day or next,</strong> and follow up with answers to the usual questions (product options, warranty, financing, lead time) instead of "just checking in".</li>
<li><strong>Keep the customer updated during the order wait.</strong> A text when the order is placed, when it arrives and a week before install stops the "where are my windows?" calls.</li>
<li><strong>Ask for the review after install and cleanup,</strong> when the customer sees the finished house.</li>
<li><strong>Ask for referrals a few weeks later.</strong> Neighbors notice new windows.</li>
</ul>
<p>Keep whatever you use to measure, configure and price windows. The CRM tracks the quote and the follow-up; it doesn't replace your supplier's quoting tool.</p>

<h2>Estimate follow-up that runs for months</h2>
<p>A good sequence for a big-ticket estimate, stopped the moment the customer replies:</p>
<ol>
<li>Day 1: "Here's your estimate. Happy to walk through it."</li>
<li>Day 3: answer one common question (financing, timeline or warranty).</li>
<li>Day 7: a short call from the person who did the consult.</li>
<li>Day 14: photos or a review from a similar job nearby.</li>
<li>Day 30, then monthly: a light check-in. "Still planning the kitchen this year?"</li>
</ol>
<p>Wording and timing for other trades are in ${A("/guides/how-to-follow-up-on-an-estimate", "how to follow up on an estimate")}. If you're still deciding between platforms, see ${A("/guides/gohighlevel-vs-jobber", "GoHighLevel vs Jobber")}.</p>

<h2>Booking consultations online</h2>
<p>HighLevel offers several ${HL_CAL_TYPES()}, including round robin (spread consults across salespeople) and collective (only offer times when two people are both free, useful when the owner and an estimator go together). Put the booking link on your website, your Google Business Profile and in the missed-call text. Ask for the address first, and for jobs outside your area, send a request instead of a booking.</p>

<h2>Reviews and reactivation for construction companies</h2>
<p>Construction customers research hard before letting a crew into their home for weeks, so recent Google reviews that mention the type of project matter. Send the review request after the final walkthrough and send it to every customer the same way. Every request should go to your Google review page, with no gating and no incentives.</p>
<p>Then use your list. Old quotes from 6 to 18 months ago, past customers who might want the next project, and people who asked for a price and went quiet are the cheapest leads you have. Two well-written messages a year to that list, with an easy "reply YES for a time", often bring work back. See ${A("/guides/win-back-past-customers", "how to win back past customers")}. Texting those lists for marketing needs consent: see ${A("/guides/text-messaging-for-contractors", "text messaging for contractors")}.</p>

<h2>What GoHighLevel doesn't do for construction</h2>
<ul>
<li><strong>Takeoffs, estimating databases and job costing:</strong> keep your estimating tool or spreadsheet.</li>
<li><strong>Crew scheduling and dispatch:</strong> HighLevel's Field Services module was ${HL("155000009368-highlevel-field-services", "in private beta for selected accounts")} on November 30, 2026. Don't buy on it yet.</li>
<li><strong>Project management:</strong> schedules, subs, permits and daily logs belong in your project or job software.</li>
<li><strong>Setup:</strong> it's a box of parts. Someone has to build the pipeline, calendars and follow-ups, or you pay for software you don't use.</li>
</ul>

<h2>Does it connect to my job software?</h2>
<p>Partly, and it depends on the software. HighLevel's Jobber app syncs ${HL("155000005429", "clients and contacts in both directions")}; test anything beyond that before you rely on it. Many construction companies run the CRM for leads and follow-up and their job software for the work, connected so a won deal becomes a job without retyping. Not sure where one ends and the other begins? See ${A("/guides/crm-vs-field-service-software", "CRM vs field service software")}.</p>

<h2>What we do</h2>
<p>${WHO} We set up and run a HighLevel CRM for home-service and construction businesses: the pipeline, consult booking, estimate follow-ups that stop when the customer replies, missed-call text-back, 24/7 AI answering, Google review requests and reactivation campaigns. It costs {{PRICE:crm}}. ${CONNECT}</p>
<p>See ${A("/services/crm-automation", "CRM and automation")}, ${A("/marketing/remodeling", "marketing for remodelers")}, ${A("/guides/best-crm-for-remodelers", "the best CRM for remodelers")} and ${A("/pricing", "pricing")}, or start with a ${A("/free-google-maps-audit", "free Google Maps audit")}.</p>
`,
    faq: [
      ["Is GoHighLevel good for construction companies?", "For sales and marketing, yes: pipelines, consult booking, estimate follow-up, review requests and reactivation. It isn't built for takeoffs, job costing, crew scheduling or project management, so keep your existing tools for those."],
      ["Is GoHighLevel good for window installers?", "Yes for the sales side: booking consults, sending quotes, following up during long decisions, keeping customers updated while orders arrive, and asking for reviews and referrals after install. Keep your own measuring and quoting tool."],
      ["What pipeline stages should a construction company use?", "A common setup is new lead, consult booked, site visit done, estimate sent, thinking it over, won, completed and lost, with automatic texts and tasks at each stage."],
      ["How long should a contractor follow up on an estimate?", "On big projects, until the customer says yes or no: several touches in the first two weeks, then a light monthly check-in for up to six months, stopping the moment they reply."],
      ["Can GoHighLevel replace my construction project management software?", "No. It handles leads, follow-up, booking, reviews and payments. Schedules, subs, permits, job costing and daily logs belong in project or job software."],
      ["Does GoHighLevel work with Jobber or Housecall Pro?", "HighLevel's Jobber app syncs clients and contacts both ways. We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to other software through Zapier or Make."],
    ],
  },
];
