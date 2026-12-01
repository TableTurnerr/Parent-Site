// Missed-call text-back guides (added 2026-12-01). Four angles the site didn't cover yet:
// how it works step by step, setting it up on an existing business number, customers who won't talk to an AI,
// and example conversations by trade. Existing pages these avoid competing with: missed-call-text-back-cost (price),
// missed-call-text-back-vs-ai-receptionist (product comparison), text-messaging-for-contractors (all job texts),
// a2p-10dlc-for-contractors (registration detail), /tools/missed-call-text-templates (first-text wording).
// Owner facts used: the texting AI texts within seconds, holds a conversation, tries to book a time or buys time until
// the owner calls back; it suits customers who don't want to talk to an AI (often older people); text-back can't reach
// landlines; US business texting needs 10DLC registration and we handle it. Prices only via {{PRICE:<key>}}.
const DATE = "2026-12-01";

export const guides = [
  {
    slug: "how-missed-call-text-back-works",
    title: "How Missed-Call Text-Back Works, Step by Step",
    description:
      "What happens when you miss a call with text-back on: what the caller sees, what you see, how the texting AI talks and books, and when it hands off to you.",
    h1: "How missed-call text-back works, step by step",
    lede: "You're on a ladder, the phone rings, you can't pick up. Here is exactly what happens next, on the caller's phone and on yours.",
    eyebrow: "Missed-call text-back",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Want every missed call answered by text?",
    content: `<div class="callout"><p><strong>Short version:</strong> when a call to your business number goes unanswered, the caller gets a text from that same number within seconds. A texting AI holds the conversation: it asks what they need, gets the address, and tries to book a time. If it can't book, it keeps the customer warm until you call back. You see the whole thread on your phone and can take over whenever you want.</p></div>

<h2>What missed-call text-back is</h2>
<p>Missed-call text-back watches your business line. When a call rings out, goes to voicemail or hits a busy line, it sends the caller a text right away. The simple version sends one canned message and stops. The version we set up uses a texting AI that keeps talking with the customer by text, the way a good office manager would if they were sitting by the phone.</p>
<p>The point is timing. Someone with a leaking water heater or a dead AC has three or four numbers open from Google. If you don't pick up, they dial the next one. A text that lands before they do that usually gets a reply, because it proves somebody at your company is paying attention. Our <a href="/guides/speed-to-lead-home-services">speed to lead guide</a> covers why those first minutes matter.</p>

<h2>Step by step: from missed call to booked job</h2>
<ol>
<li><strong>The call goes unanswered.</strong> You're on a job, on another call, driving, or it's 9 p.m. The call rings out or goes to voicemail as normal.</li>
<li><strong>The system sees the missed call.</strong> Because your business number is connected to it, it knows the call wasn't picked up and who called.</li>
<li><strong>A text goes out within seconds.</strong> It comes from your business number, starts with your business name and asks one easy question: "Sorry we missed your call, this is Ridgeline Plumbing. What can we help with?"</li>
<li><strong>The customer replies.</strong> Usually with the problem in a sentence or two, sometimes with a photo.</li>
<li><strong>The texting AI holds the conversation.</strong> It asks the questions you'd ask: what's going on, the address, how urgent it is, and when they're home. One question per text, in plain words.</li>
<li><strong>It tries to book, or buys time.</strong> If you've given it your openings, it offers a time. If not, or if the job needs you, it tells the customer when you'll call and keeps them from calling around.</li>
<li><strong>You get the lead.</strong> You're notified with the details and the full conversation, so when you call back you already know the job.</li>
</ol>

<h2>What the caller sees and what you see</h2>
<table>
<thead><tr><th>Moment</th><th>What the caller sees</th><th>What you see</th></tr></thead>
<tbody>
<tr><td>Right after the missed call</td><td>A text from the number they just called, with your business name</td><td>A missed call, as usual</td></tr>
<tr><td>They reply</td><td>Short, friendly questions, one at a time</td><td>A new conversation in your inbox</td></tr>
<tr><td>Details collected</td><td>"Got it, thanks. Can we come Thursday morning or Friday after 1?"</td><td>Name, address, the problem and the urgency in one place</td></tr>
<tr><td>Booked or waiting</td><td>A confirmed time, or "Mike will call you by 4 today"</td><td>A booking, or a lead waiting for your call, saved to your CRM</td></tr>
<tr><td>You take over</td><td>A text or call from you that picks up where the chat left off</td><td>The whole thread, so you don't ask the same questions twice</td></tr>
</tbody>
</table>

<h2>What the texting AI does in the conversation</h2>
<p>We set it up with your services, your service area, your hours and the questions you always ask. Then it does three jobs:</p>
<ul>
<li><strong>Finds out what the job is.</strong> "Is the unit not turning on, or running but blowing warm air?" is a better question than "Please describe your issue."</li>
<li><strong>Gets what you need to quote or schedule.</strong> Address, the best time, and anything trade-specific like the age of the system or a photo of the damage.</li>
<li><strong>Moves toward a time on your calendar.</strong> It can book into your calendar if you want that. If you'd rather approve every job, it collects everything and promises a callback window that you actually keep.</li>
</ul>
<p>Just as important is what you tell it not to do. Most owners don't want it quoting prices, diagnosing over text or promising arrival times it can't control. Those rules go into the setup. For wording ideas on the first message, see our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>

<h2>The handoff: when you take over</h2>
<p>Text-back isn't meant to replace you. It holds the customer until you're free. You can step in at any point: reply from your phone in the same thread, or call them. Good moments to take over are when the customer asks for a price, when the job is bigger than a service call, when they sound upset, or when it's urgent. We set the urgent cases with you up front. A burst pipe or a gas smell shouldn't wait in a text thread: the customer gets told what to do right now and you get alerted.</p>
<p>The one rule that makes this work: call back when the text said you would. A text that says "Mike will call by 4" and no call until tomorrow loses the job just as surely as the missed call did.</p>

<h2>What text-back can't do</h2>
<ul>
<li><strong>It can't text a landline.</strong> If someone calls from a home landline, the text never arrives. Those callers still need a callback from you, or a voice answer.</li>
<li><strong>It needs the customer to text back.</strong> Most people will. Some won't, and some want to hear a voice.</li>
<li><strong>It only works if the call reaches it.</strong> If your cell's voicemail grabs the call first, nothing is sent. Setting the forwarding to kick in before voicemail fixes it, and a test call proves it.</li>
</ul>
<p>If a lot of your callers want to talk, a talking AI fits better. See our <a href="/services/ai-answering-service">AI answering service</a>, or call {{DEMO}} to hear the voice AI answer like it would for your business. For how the two compare, read <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist</a>.</p>

<h2>What we set up</h2>
<p>TableTurnerr sets up and runs <a href="/services/missed-call-text-back">missed-call text-back</a> on your existing number. We write the first text and the AI's instructions in your words, handle the 10DLC carrier registration that US business texting needs, connect it to your CRM and send leads to your phone. It's {{PRICE:textback}}. Want to see what missed calls cost you now? Try the <a href="/tools/missed-call-calculator">missed-call calculator</a>. Trade versions: <a href="/marketing/hvac/missed-call-text-back">HVAC</a>, <a href="/marketing/plumbing/missed-call-text-back">plumbing</a>, <a href="/marketing/roofing/missed-call-text-back">roofing</a>.</p>`,
    faq: [
      ["How fast does the text go out after a missed call?", "Within seconds. The goal is to reach the caller before they dial the next company on their list."],
      ["Does the text come from my business number?", "It should, and that's how we set it up. A text from a strange number looks like spam and gets ignored."],
      ["Can the texting AI book jobs on its own?", "Yes, if you want it to and it's connected to your calendar. If you'd rather approve every job, it collects the details and tells the customer when you'll call."],
      ["What happens if someone calls from a landline?", "The text can't reach a landline, so those callers need a callback from you or a voice answer. Your call log shows how often that happens."],
      ["How much does missed-call text-back cost?", "Ours is {{PRICE:textback}}, set up and run for you, including the carrier registration."],
    ],
  },
  {
    slug: "missed-call-text-back-setup",
    title: "Set Up Missed-Call Text-Back on Your Business Number",
    description:
      "How to add missed-call text-back to the number customers already call: number types, call forwarding, 10DLC registration, testing and what usually breaks.",
    h1: "How to set up missed-call text-back on your existing business number",
    lede: "Your number is on your trucks, your Google profile and years of fridge magnets. Here's how text-back gets added to it without changing it, and what to check so it actually fires.",
    eyebrow: "Setup guide",
    readMinutes: 7,
    article: { date: DATE },
    ctaTitle: "Want us to set it up on your number?",
    content: `<div class="callout"><p><strong>Short version:</strong> keep your number. First find out what kind of number it is (cell, landline or VoIP), because that decides how text-back connects. Register for 10DLC early, since unregistered business texts get filtered. Make sure unanswered calls reach the text-back system before your voicemail does, then test from a cell phone and a landline before you trust it.</p></div>

<h2>Don't change your number</h2>
<p>The number people already call is worth more than any feature. It's on your Google Business Profile, your website, your vans and your old invoices. A good text-back setup works with that number, and the text the customer gets should come from it too. If the text arrives from a number they've never seen, many people assume it's spam.</p>

<h2>Step one: what kind of number do you have?</h2>
<p>How text-back connects depends on where your number lives today. Check your phone bill if you're not sure.</p>
<table>
<thead><tr><th>Your number is</th><th>How text-back usually connects</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Your personal cell, used as the business line</td><td>The number is moved to a business phone system that still rings your cell, or unanswered calls are forwarded to the system</td><td>Moving a cell number needs your carrier account number and a port-out PIN. Personal and business texts get mixed.</td></tr>
<tr><td>A business landline from the phone company</td><td>Texting is often added to the number while calls stay with your carrier, plus no-answer forwarding so the system sees missed calls</td><td>The office phone may not show texts at all, so replies need to go to an app or your cell</td></tr>
<tr><td>A VoIP or cloud phone system</td><td>Texting is added to the number, or the system's own missed-call settings pass calls through</td><td>Some systems already text from the number. Two tools texting from one number causes problems.</td></tr>
<tr><td>A number from your job software or a CRM</td><td>Often has text-back built in, or can be connected</td><td>Check whose name the number and registration are in. It should be yours.</td></tr>
</tbody>
</table>
<p>We check this with you on the first call, because the right route is different for each. One more thing to sort out early: who else texts from that number today. If your job software already sends appointment reminders from it, the text-back has to fit around that, not fight it. And if your crew shares one cell as the "office phone", decide now who reads the replies, because a texting AI only helps if a person picks up the thread when it hands off.</p>

<h2>Call forwarding: making sure the system sees the missed call</h2>
<p>The text-back system can only text callers it knows about. If your number stays with your current carrier, you set up "forward when no answer" (also called conditional forwarding), so calls you don't pick up after a few rings go to the system instead of your voicemail. Carriers set this up in different ways: in their app, in your online account, or with a dial code. Busy and unreachable forwarding matter too, so calls that come in while you're already on the phone, or when you're out of signal on a job site, get caught.</p>
<p>The classic failure: your cell's voicemail picks up first, the system never sees the call, and nothing is sent. The fix is in the forwarding settings, and the only way to know it works is to test it.</p>

<h2>10DLC registration</h2>
<p>US carriers require businesses that text from a normal 10-digit number through software to register. It's called A2P 10DLC. Unregistered texts get filtered or blocked, often without any error you'd notice. Registration asks for your legal business name and EIN exactly as the IRS has them, a working website with a privacy policy, a description of what you'll text and sample messages. It isn't instant, so start it first. We handle it for our clients. The details are in our <a href="/guides/a2p-10dlc-for-contractors">A2P 10DLC guide</a>.</p>

<h2>The setup, in order</h2>
<ol>
<li><strong>Pull last month's call log.</strong> Count missed calls, when they happen and how many come from landlines. The <a href="/tools/missed-call-calculator">missed-call calculator</a> turns that into lost jobs.</li>
<li><strong>Identify your number type</strong> using the table above.</li>
<li><strong>Start 10DLC registration</strong> with your exact legal name and EIN.</li>
<li><strong>Connect the number</strong>: add texting to it, move it, or set no-answer, busy and unreachable forwarding.</li>
<li><strong>Write the first text and the AI's instructions</strong>: your business name, your services and area, the questions you always ask, what it must never promise.</li>
<li><strong>Set who doesn't get a text</strong>: family, suppliers, your crew, known spam numbers.</li>
<li><strong>Decide where replies go</strong>: your phone, the office, or both, with a notification you'll actually see on a job.</li>
<li><strong>Test it</strong>: call from a cell and let it ring out. Call while you're on another call. Call from a landline to see what those callers get. Reply "STOP" once to make sure opt-outs work.</li>
<li><strong>Watch the first two weeks</strong>: read every thread, fix questions customers misread, and tighten your callback times.</li>
</ol>

<h2>What usually goes wrong</h2>
<ul>
<li><strong>Voicemail answers first,</strong> so no text goes out. Shorten the ring time before forwarding.</li>
<li><strong>Texts don't arrive</strong> because registration isn't finished or the sample messages didn't match what's being sent.</li>
<li><strong>Your supplier gets "Sorry we missed you!"</strong> Add an exclusion list.</li>
<li><strong>A 2 a.m. text promises a call "in 10 minutes".</strong> After-hours messages need after-hours wording.</li>
<li><strong>Replies land in an app nobody opens.</strong> The conversation dies and the customer calls someone else.</li>
<li><strong>Landline callers get nothing.</strong> Text-back can't reach them. Keep a callback habit for those numbers, or add a voice answer.</li>
</ul>

<h2>Text, voice or both?</h2>
<p>Some businesses want callers answered by voice instead. Our <a href="/services/ai-answering-service">AI answering service</a> picks up, talks with the caller and takes several calls at once. Call {{DEMO}} to hear it. Many shops use text-back for daytime misses and the voice AI after hours. If you're not sure your customers will talk to an AI, think about who calls you: many older homeowners hang up on a robot voice but answer a text from a local business without a second thought.</p>

<h2>Or let us do it</h2>
<p>We set up <a href="/services/missed-call-text-back">missed-call text-back</a> on your existing number, register it for 10DLC, write the messages and the texting AI's instructions, and connect leads to your CRM. Your number stays the same. It's {{PRICE:textback}}. See trade setups for <a href="/marketing/electricians/missed-call-text-back">electricians</a>, <a href="/marketing/garage-door-repair/missed-call-text-back">garage door companies</a> and <a href="/marketing/handyman/missed-call-text-back">handymen</a>, or all plans on the <a href="/pricing">pricing page</a>.</p>`,
    faq: [
      ["Can I keep my business number for missed-call text-back?", "Yes, and you should. The text should come from the same number the customer called. How it's connected depends on whether the number is a cell, a landline or VoIP."],
      ["Do I need call forwarding for text-back?", "If your number stays with your current carrier, usually yes: no-answer, busy and unreachable forwarding so the system sees the calls you miss. If the number lives on the text-back system, it's built in."],
      ["Do I need 10DLC registration for missed-call text-back?", "Yes. US carriers require it for business texts sent through software from a 10-digit number. We handle it for our clients."],
      ["Why isn't my text-back sending?", "The most common reasons: voicemail answers before forwarding kicks in, registration isn't finished, or the caller is on a landline, which can't receive texts."],
      ["How much does it cost to have it set up for me?", "Our missed-call text-back is {{PRICE:textback}}, including setup on your number and the carrier registration."],
    ],
  },
  {
    slug: "text-back-for-customers-who-wont-talk-to-ai",
    title: "When Customers Won't Talk to AI: Use Text-Back",
    description:
      "Some homeowners hang up on an AI voice but happily answer a text. Why that happens, which customers prefer which, and how to choose text or voice for yours.",
    h1: "When your customers won't talk to an AI, text them instead",
    lede: "AI answering works well for a lot of businesses. But in some towns and with some customers, a robot voice on the phone is the fastest way to lose a job. A text from your business often isn't.",
    eyebrow: "Text or voice",
    readMinutes: 6,
    article: { date: DATE },
    ctaTitle: "Not sure which fits your customers? Ask us.",
    content: `<div class="callout"><p><strong>Short version:</strong> some callers, often older homeowners and people in small towns where everyone knows the owner, don't want to talk to an AI on the phone. Many of them will answer a text from your business without a second thought. For those customers, missed-call text-back with a texting AI works better than a voice AI. Look at who calls you, check how many call from landlines, and pick text, voice or both.</p></div>

<h2>Why some callers hang up on an AI voice</h2>
<p>You don't need a survey to know this one. Ask your techs or the person who answers your phone. A few reasons come up again and again:</p>
<ul>
<li><strong>It sounds like a robocall.</strong> Years of fake warranty and scam calls have taught many people, older homeowners especially, to hang up the moment a voice sounds automated.</li>
<li><strong>They expected you.</strong> In a small town or a long-time customer base, people call a plumber because they know the plumber. Hearing an AI can feel like the business changed hands.</li>
<li><strong>It's hard to hear or follow.</strong> Fast speech, a pause in the wrong place or a misheard address is frustrating on a bad line or with hearing trouble.</li>
<li><strong>They want to think first.</strong> Some people don't want to answer questions on the spot about their furnace or their roof.</li>
</ul>
<p>There is also the neighborhood effect. In a retirement community or a farm town, word gets around. If the first few people who call you get a robot, you can hear about it at the hardware store. A text that says "Hi, this is Dale at Valley Pest, sorry we missed you" lands very differently, even when an AI is writing it.</p>
<p>None of this means AI answering is bad. Plenty of customers, often younger ones and busy property managers, are used to it and just want an answer at 9 p.m. It means the right answer depends on your customers.</p>

<h2>Why a text feels different</h2>
<p>A text from your business number doesn't trigger the same reaction. It looks like a message from a person at your company, it waits until the customer has a minute, and they can read it twice. They can answer at their own pace, send a photo of the leak, and keep the conversation as a record of what was said. For a lot of people who'd never talk to a machine, texting with one feels normal. That's why we offer two ways to answer: a talking AI and a texting AI.</p>

<h2>Who tends to prefer what</h2>
<p>These are patterns, not rules. Your own call log beats any general guess. A pest control company serving new subdivisions and a roofer working an older part of town can get very different answers, even in the same city. So can one business in summer and winter: the AC emergency caller in July is not the same person as the spring tune-up caller.</p>
<table>
<thead><tr><th>Customer</th><th>Tends to prefer</th><th>Why</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Older homeowners on a cell phone</td><td>Text</td><td>Wary of automated voices, comfortable reading a text from a local business</td><td>Keep texts short and plain, no links in the first message</td></tr>
<tr><td>Older homeowners on a landline</td><td>A real callback, or a voice answer</td><td>A text can't reach a landline</td><td>Check how many missed calls come from landlines</td></tr>
<tr><td>Small-town and rural customers</td><td>Text, or you</td><td>They expect the owner, and a robot voice feels out of place</td><td>Sign texts with a real name they recognize</td></tr>
<tr><td>Busy working homeowners</td><td>Either</td><td>They want speed and will take whatever answers first</td><td>After-hours calls may want a voice right away</td></tr>
<tr><td>Property managers and repeat commercial clients</td><td>Voice, then text for details</td><td>They're used to AI and want a fast answer on the spot</td><td>They often have urgent tenant issues that need you</td></tr>
<tr><td>Emergency callers (flooding, no heat, gas smell)</td><td>A person, fast</td><td>They're stressed and want to hear someone</td><td>Set up urgent alerts to you whichever option you pick</td></tr>
</tbody>
</table>

<h2>How to choose for your business</h2>
<ol>
<li><strong>Look at who calls.</strong> Think about your last twenty new customers: age, town, how they found you.</li>
<li><strong>Check your call log for landlines.</strong> If many missed calls come from landlines, text alone leaves them out.</li>
<li><strong>Ask the people on the phones.</strong> Your office manager or techs know which customers would hang up on a robot.</li>
<li><strong>Think about your town.</strong> A suburb full of young families and a retirement community call differently.</li>
<li><strong>Pick a default and a fallback.</strong> For example: text-back for every missed call, plus a quick callback from you for landline numbers. Or voice AI after hours and text during the day.</li>
<li><strong>Read the first few weeks of threads and call summaries.</strong> If people ignore texts, or hang up on the voice, switch.</li>
</ol>

<h2>Making the text feel human, honestly</h2>
<p>The goal isn't to trick anyone. It's to make the first contact feel like your business, not a call center. Start with your business name and a real name customers know. Ask one question at a time. Use the words your customers use: "AC" not "HVAC system", "the leak under the sink" not "plumbing issue". If someone asks whether they're talking to a person, it should say it's an assistant for your business and that you'll call them. People who don't want to talk to an AI are usually fine texting with one when it's upfront and helpful. Wording to start from is in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>

<h2>Can you use both?</h2>
<p>Yes. Some businesses run the texting AI on every missed call and the voice AI only at night or when several calls come in at once. Others pick one. If you want to hear what the voice option sounds like before deciding, call {{DEMO}}. Compare the options in <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist</a>.</p>

<h2>What we set up</h2>
<p>We help you pick by your customers, then set it up and run it. <a href="/services/missed-call-text-back">Missed-call text-back</a> with the texting AI is {{PRICE:textback}}. It texts within seconds, holds the conversation, and tries to book a time or keeps the customer warm until you call. The voice option is our <a href="/services/ai-answering-service">AI answering service</a>. Trade pages: <a href="/marketing/pest-control/missed-call-text-back">pest control</a>, <a href="/marketing/landscaping/missed-call-text-back">landscaping</a>, <a href="/marketing/hvac/missed-call-text-back">HVAC</a>.</p>`,
    faq: [
      ["Do older customers really dislike AI on the phone?", "Many do, often because they've learned to hang up on automated scam calls. Plenty of them are happy to answer a text from a local business, which is why a texting AI often works better for them."],
      ["What about customers who call from a landline?", "Text-back can't reach a landline. Those callers need a callback from you or a voice answer, so check your call log to see how many there are."],
      ["Should the texting AI say it's an AI?", "If someone asks, yes. It should say it's an assistant for your business and that you'll follow up. Being upfront keeps trust."],
      ["Can I use text-back and voice AI together?", "Yes. A common setup is text-back for missed calls during the day and voice AI after hours, or voice for overflow when several calls come in at once."],
      ["How much is missed-call text-back?", "Ours is {{PRICE:textback}}, set up and run for you, including 10DLC registration."],
    ],
  },
  {
    slug: "missed-call-text-back-examples-by-trade",
    title: "Missed-Call Text-Back Conversations: Examples by Trade",
    description:
      "What a good missed-call text-back conversation looks like for HVAC, plumbing, roofing, electrical, pest control, landscaping, cleaning and more, with examples.",
    h1: "Missed-call text-back conversations: examples by trade",
    lede: "The first text is the easy part. What wins the job is the next four messages: the right question for your trade, a time on the calendar, and a clear handoff to you.",
    eyebrow: "Examples",
    readMinutes: 7,
    article: { date: DATE },
    ctaTitle: "Want a text-back conversation written for your trade?",
    content: `<div class="callout"><p><strong>Short version:</strong> a good text-back conversation names your business, asks one question at a time, gets to the question that matters most in your trade, offers two real times and flags anything urgent to you. Each trade has its own deciding question: "cooling or not turning on?" for HVAC, "is water still running?" for plumbing, "is water coming inside?" for roofing. Below is a table by trade and three full example conversations.</p></div>

<h2>What makes a good text-back conversation</h2>
<ul>
<li><strong>It says who it is.</strong> Business name in the first text, every time. No name looks like spam.</li>
<li><strong>One question per text.</strong> People answer short questions on a phone. They skip long forms.</li>
<li><strong>It asks your trade's deciding question early.</strong> The one that tells you whether this is a today job, a this-week job or a quote.</li>
<li><strong>It offers two real times.</strong> "Thursday morning or Friday after 1?" gets an answer. "When works for you?" gets "whenever".</li>
<li><strong>It knows when to stop.</strong> Prices, big jobs, upset customers and emergencies go to you.</li>
</ul>

<h2>Examples by trade</h2>
<table>
<thead><tr><th>Trade</th><th>Common missed call</th><th>The question that matters</th><th>A good close</th></tr></thead>
<tbody>
<tr><td>HVAC</td><td>AC out in a heat wave, no heat on the first cold night</td><td>"Is it not turning on at all, or running but not cooling?"</td><td>Book a service window, flag anyone vulnerable in the home to you</td></tr>
<tr><td>Plumbing</td><td>Leak, clogged drain, no hot water</td><td>"Is water still running or leaking right now?"</td><td>Active leak goes to you now, drains and water heaters get a time</td></tr>
<tr><td>Roofing</td><td>Leak after a storm, inspection for insurance</td><td>"Is water coming inside the house right now?"</td><td>Book an inspection, ask for photos, note the insurance claim</td></tr>
<tr><td>Electrical</td><td>Part of the house lost power, panel upgrade, EV charger quote</td><td>"Do you smell burning or see any sparks or scorch marks?"</td><td>Burning smell goes to you now, quotes get a site visit time</td></tr>
<tr><td>Garage door</td><td>Door won't open, car stuck inside, broken spring</td><td>"Is the door stuck open, stuck closed, or is a car trapped?"</td><td>Same-day slot if a car is stuck or the house is open</td></tr>
<tr><td>Pest control</td><td>Wasps by the door, mice in the garage, termite signs</td><td>"What are you seeing, and where? A photo helps."</td><td>Book an inspection or treatment, ask about kids and pets</td></tr>
<tr><td>Landscaping</td><td>Weekly mowing quote, spring cleanup, new install</td><td>"Is this ongoing care or a one-time project?"</td><td>Book a walk-through, ask for the address and a yard photo</td></tr>
<tr><td>House cleaning</td><td>Move-out clean, recurring cleaning quote</td><td>"How many bedrooms and bathrooms, and is it one-time or regular?"</td><td>Offer a start date, ask about pets and access</td></tr>
<tr><td>Handyman</td><td>A list of small jobs, a door that sticks, TV mounting</td><td>"What's on the list? Photos are perfect."</td><td>Book a half-day or a quote visit</td></tr>
</tbody>
</table>

<h2>Three full conversations</h2>
<h3>HVAC, July afternoon</h3>
<p><strong>Text:</strong> Hi, this is Desert Air. Sorry we missed your call! What's going on with your system?</p>
<p><strong>Customer:</strong> AC stopped working, house is 84.</p>
<p><strong>Text:</strong> That's no fun in this heat. Is it not turning on at all, or running but blowing warm air?</p>
<p><strong>Customer:</strong> Fan runs but it's warm.</p>
<p><strong>Text:</strong> Got it. What's the address, and is anyone in the home elderly or unwell?</p>
<p><strong>Customer:</strong> 1820 Mesa Dr. Just me.</p>
<p><strong>Text:</strong> Thanks. We have today between 4 and 6, or tomorrow 8 to 10. Which works?</p>
<p><strong>Customer:</strong> Today please.</p>
<p><strong>Text:</strong> You're booked today 4 to 6 at 1820 Mesa Dr. Carlos will text when he's on the way.</p>

<h3>Plumbing, evening</h3>
<p><strong>Text:</strong> Hi, this is Ridgeline Plumbing. Sorry we missed you. What can we help with?</p>
<p><strong>Customer:</strong> Water under my kitchen sink.</p>
<p><strong>Text:</strong> Is water still leaking right now, or is it a slow drip?</p>
<p><strong>Customer:</strong> Slow drip, I put a bowl under it.</p>
<p><strong>Text:</strong> Good call. Can you send a photo of the pipes under the sink? And what's your address?</p>
<p><strong>Customer:</strong> [photo] 55 Pine St.</p>
<p><strong>Text:</strong> Thanks. Mike will call you first thing tomorrow before 8:30 to set a time. If it starts leaking faster, text "URGENT" and he'll call tonight.</p>
<p>That last line is the AI buying time honestly: the customer knows exactly when they'll hear from you, so they stop calling around.</p>

<h3>Roofing, after a storm</h3>
<p><strong>Text:</strong> Hi, this is Summit Roofing. Sorry we missed your call. How can we help?</p>
<p><strong>Customer:</strong> Lost some shingles last night.</p>
<p><strong>Text:</strong> Sorry to hear it. Is any water coming inside the house right now?</p>
<p><strong>Customer:</strong> No, just shingles in the yard.</p>
<p><strong>Text:</strong> OK. Are you filing an insurance claim? Either way we can inspect and send photos.</p>
<p><strong>Customer:</strong> Probably, yes.</p>
<p><strong>Text:</strong> We can inspect Wednesday 9 to 11 or Thursday 1 to 3. What's the address?</p>

<h2>Mistakes that kill the conversation</h2>
<ul>
<li>A first text with a link and three questions in it.</li>
<li>Asking for the email address before asking what's wrong.</li>
<li>Giving a price range by text that you then can't keep.</li>
<li>"Someone will be in touch," with no time. That's when people call the next company.</li>
<li>Keeping an emergency in a text thread instead of alerting you.</li>
</ul>

<h2>How to write yours</h2>
<ol>
<li><strong>Write down the five calls you miss most</strong> in a normal month.</li>
<li><strong>For each, write the one question</strong> that tells you how urgent it is and what to bring.</li>
<li><strong>List what you need to book:</strong> address, best time, a photo, access notes.</li>
<li><strong>Decide what goes straight to you:</strong> active leaks, burning smells, angry customers, big quotes.</li>
<li><strong>Write the callback promise</strong> you'll actually keep, for business hours and after hours.</li>
<li><strong>Test it on a friend</strong> who texts like your customers do, then fix what confused them.</li>
</ol>
<p>Start the first message from our <a href="/tools/missed-call-text-templates">missed-call text templates</a>. For the customers who'd rather talk, the voice option is our <a href="/services/ai-answering-service">AI answering service</a>; call {{DEMO}} to hear it.</p>

<h2>Trade setups we run</h2>
<p>We write these conversations for your trade and run them on your number as part of <a href="/services/missed-call-text-back">missed-call text-back</a>, which is {{PRICE:textback}}, 10DLC registration included. See <a href="/marketing/hvac/missed-call-text-back">HVAC</a>, <a href="/marketing/plumbing/missed-call-text-back">plumbing</a>, <a href="/marketing/roofing/missed-call-text-back">roofing</a>, <a href="/marketing/electricians/missed-call-text-back">electricians</a>, <a href="/marketing/garage-door-repair/missed-call-text-back">garage door repair</a>, <a href="/marketing/pest-control/missed-call-text-back">pest control</a>, <a href="/marketing/landscaping/missed-call-text-back">landscaping</a>, <a href="/marketing/cleaning-services/missed-call-text-back">cleaning</a> and <a href="/marketing/handyman/missed-call-text-back">handyman</a>. Still choosing between text and voice? Read <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist</a>.</p>`,
    faq: [
      ["What should a missed-call text-back say?", "Your business name, a short apology and one easy question: \"Hi, this is Ridgeline Plumbing. Sorry we missed your call, what can we help with?\" No links in the first message."],
      ["How many questions should the texting AI ask?", "As few as it takes to book: what's wrong, the one urgency question for your trade, the address and a time. One question per text."],
      ["Should text-back give prices?", "Usually not. Prices by text get screenshotted and held against you. Let it collect details and hand pricing to you."],
      ["What if the customer texts about an emergency?", "Set it up so active leaks, burning smells, gas smells and similar cases alert you right away and the customer is told what to do now."],
      ["Do you write the conversations for my trade?", "Yes. We write the first text and the texting AI's questions for your trade as part of missed-call text-back, which is {{PRICE:textback}}."],
    ],
  },
].map((g) => ({ ...g, path: `/guides/${g.slug}` }));

export const meta = {
  "how-missed-call-text-back-works": { topics: ["calls"] },
  "missed-call-text-back-setup": { topics: ["calls"] },
  "text-back-for-customers-who-wont-talk-to-ai": { topics: ["calls"] },
  "missed-call-text-back-examples-by-trade": { topics: ["calls"] },
};
