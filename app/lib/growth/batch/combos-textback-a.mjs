// Trade + service pages: /marketing/<trade>/missed-call-text-back for fence companies, tree service and remodelers
// (added 2026-12-01). Same shape as combos2.mjs. No prices typed: {{PRICE:textback}} is filled in from app/lib/pricing.ts.
// Owner fact (2026-11-30): the text-back is a conversational texting AI. It texts within seconds, holds a conversation,
// tries to book a time or keeps the customer warm until the owner calls back. It suits customers who don't want to talk
// to an AI, often older homeowners.
export const combos = [
  // ------------------------------------------------------------------ FENCE COMPANIES
  {
    trade: 'fence-companies', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Fence Companies',
    description: `Missed-call text-back for fence companies: a texting AI replies within seconds while you set posts, asks about footage and material, and books estimates.`,
    h1: 'Missed-call text-back for fence companies: estimates booked while you set posts',
    lede: `You can't answer the phone with a post-hole auger in your hands. A homeowner shopping for a fence calls three companies and books whoever gets back first. A text within seconds makes that you.`,
    why: `<p>Missed-call text-back sends a text to every caller you miss, within seconds, from your business number. Ours is a texting AI that holds a real conversation: it asks what kind of fence they want, roughly how many feet, and where, then tries to book an estimate or keeps them warm until you call back. For a fence company in peak season, that means the calls you miss on a job site still turn into estimates. It costs {{PRICE:textback}}.</p>
<p>Fence calls come in when you're busiest: spring and summer, mid-install, digging holes, mixing concrete or tearing out an old fence. Most of those callers are comparing three or four companies. If they get voicemail, they call the next name on the map. A quick text keeps you in the running, and many homeowners would rather text than talk to anyone, AI or not. Older homeowners in particular often won't stay on the line with a voice assistant, but they will answer a polite text.</p>
<p>Here's how a missed call plays out:</p>
<ol>
<li><strong>The call is missed.</strong> You're on an install and let it ring.</li>
<li><strong>A text goes out in seconds.</strong> "Hi, this is [your company]. Sorry we missed you, we're out on an install. Is this about a new fence, a repair or a gate?"</li>
<li><strong>The customer replies.</strong> "New fence for the backyard, we have a dog."</li>
<li><strong>The AI asks the right questions.</strong> Material (wood, vinyl, chain link, aluminum), rough footage, height, gates, HOA rules, whether an old fence comes out, and the address. It can ask for a photo of the yard.</li>
<li><strong>It books or hands off.</strong> It offers estimate slots you've allowed, or tells them you'll call back today and sends you the summary.</li>
</ol>
<p>All replies land in one inbox on your phone and in the CRM, so you can step in at any point. We register your number for US business texting (10DLC), which carriers require. Text-back can't reach a landline, so those callers still need a callback. If your customers are fine talking to an AI, the <a href="/marketing/fence-companies/ai-answering-service">AI answering service for fence companies</a> picks up the call instead. Want to see wording first? Try our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['Openers written for fence work', `"Sorry we missed you, we're on an install. Are you after a quote for a new fence, a repair or a gate?" For storm season: "If a fence went down in the wind, reply with your address and a photo and we'll get you on the list."`],
      ['The estimate questions, asked by text', `Material, rough length, height, number of gates, old fence removal, slope, and HOA or pool rules. You show up to the estimate knowing what they want.`],
      ['Photos before you drive out', `Customers can text photos of the yard, the property line or the broken section, so you can size the job or spot a bad fit before you spend a trip.`],
      ['Estimates booked in your slots', `It offers only the estimate windows you allow. If someone wants to talk first, it says you'll call back and tells you who to call.`],
      ['Current customers left out', `Suppliers, your crew and customers mid-install can be kept off the list, so they get you, not an automated text.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a fence company?', `Ours costs {{PRICE:textback}}. That covers setup, the messages written for your fence work, 10DLC registration and the shared inbox.`],
      ['Is it just an auto-reply?', `No. It's a texting AI that keeps the conversation going: it asks what fence they need, collects the details, and tries to book an estimate. If it can't, it tells the customer you'll call back and sends you a summary.`],
      ['Will it quote fence prices?', `Only what you tell it to say. Many fence companies give a per-foot range for common materials; others want every price to wait for the estimate. You decide, and it never makes up a number.`],
      ['Should I use text-back or AI answering?', `It depends on your callers. If many are older homeowners who hang up on a voice assistant, text-back is the better fit. If they're comfortable talking to AI, the voice answering service takes the call live. Our <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist guide</a> walks through the choice.`],
      ['Do I need a new phone number?', `No. It runs on your existing business number. It can't text callers on landlines, so those still show up for a callback.`],
    ],
  },

  // ------------------------------------------------------------------ TREE SERVICE
  {
    trade: 'tree-service', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Tree Service',
    description: `Missed-call text-back for tree service companies: a texting AI replies in seconds while you run a saw, asks about the tree, gets photos and books the quote.`,
    h1: 'Missed-call text-back for tree service: answer every caller without putting the saw down',
    lede: `Nobody answers a phone 40 feet up a tree with a chainsaw running. The homeowner with a dead oak over the garage calls the next company. A text in seconds keeps them talking to you.`,
    why: `<p>Missed-call text-back texts every caller you miss, within seconds, from your business number. Ours is a texting AI that holds a real conversation: it finds out whether it's a removal, trimming, stump grinding or storm damage, asks for photos and the address, and tries to book a time to look at the tree or keeps the customer warm until you call back. For a tree service, it covers the calls you can't take while climbing, running a saw or feeding the chipper. It costs {{PRICE:textback}}.</p>
<p>Tree work is loud and hands-on, and the phone spikes at the worst times: after a windstorm, every homeowner with a limb on the roof calls at once. Many tree customers are older homeowners worried about a big tree near the house. Plenty of them won't talk to a voice assistant, but they'll answer a friendly text and send a photo.</p>
<p>Here's how a missed call plays out:</p>
<ol>
<li><strong>The call is missed.</strong> You're up in the bucket or running the chipper.</li>
<li><strong>A text goes out in seconds.</strong> "Hi, it's [your company]. Sorry we missed you, the crew is on a job. Is this about a removal, trimming, a stump or storm damage?"</li>
<li><strong>The customer replies.</strong> "Big maple leaning toward the house."</li>
<li><strong>The AI asks the right questions.</strong> Roughly how tall, how close to the house, fence or power lines, whether it's dead or cracked, whether the stump should go too, and a photo of the whole tree.</li>
<li><strong>It books or hands off.</strong> It offers a time for you to look at the tree, or flags it as urgent and tells the customer you'll call back shortly, with the summary and photos in your inbox.</li>
</ol>
<p>Replies land in one inbox on your phone and in the CRM. We handle 10DLC registration, which US carriers require for business texting. Text-back can't reach a landline, so those callers need a callback. If your customers are fine talking to an AI, the <a href="/marketing/tree-service/ai-answering-service">AI answering service for tree companies</a> answers the call live instead. See sample wording in our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['Openers for tree calls', `"Sorry we missed you, we're up a tree right now. Is this a removal, trimming or stump grinding?" After a storm: "If a tree or limb is down on your house or car, reply with your address and a photo and we'll get you on the list. Stay clear of any downed power lines and call the utility company."`],
      ['Photos do the first look', `A photo of the whole tree and what's under it tells you more than a voicemail. You can rough out the job, or spot one that needs a crane, before you drive over.`],
      ['Storm-day sorting', `Tree on the house, blocking the driveway, or just a broken limb in the yard: the AI asks, and the urgent ones are flagged to you first.`],
      ['Quotes booked in your windows', `It offers only the times you allow for looking at trees, so your crew days stay intact.`],
      ['A tone that fits careful homeowners', `Short, polite texts in your company's voice. Customers who don't like talking to a machine still get a fast, clear answer.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a tree service?', `Ours costs {{PRICE:textback}}, with the messages written for tree work, 10DLC registration and the shared inbox set up for you.`],
      ['Can it handle storm calls?', `It can reply to many people at once, ask whether a tree is on a house, a car or a power line, and flag those to you. It doesn't promise a crew time you haven't approved, and it tells people to stay away from downed lines and call the utility.`],
      ['Will it quote a tree removal price?', `No, unless you give it something to say. Removal prices depend on height, access and what's underneath, so it collects photos and details and books the look instead.`],
      ['Is it just one automatic text?', `No. It's a conversational texting AI. It keeps asking until it has what you need, then tries to book a time. If the customer wants to talk to a person, it says you'll call back and sends you the summary.`],
      ['Does it work with landlines?', `No. Texts can't reach a landline, so those callers still need a callback. Everyone calling from a cell phone gets the text.`],
    ],
  },

  // ------------------------------------------------------------------ REMODELING
  {
    trade: 'remodeling', service: 'missed-call-text-back',
    title: 'Missed-Call Text-Back for Remodelers',
    description: `Missed-call text-back for remodelers: a texting AI replies in seconds while you're in a client's kitchen, asks about the project and books the consultation.`,
    h1: 'Missed-call text-back for remodelers: new leads get a reply while you\'re with a client',
    lede: `You don't take calls in the middle of a design meeting or a walkthrough in someone's kitchen. A homeowner planning a remodel calls once, then tries the next contractor. A text within seconds keeps the lead yours.`,
    why: `<p>Missed-call text-back sends a text to every caller you miss, within seconds, from your business number. Ours is a texting AI that holds a real conversation: it asks what room they're remodeling, when they want to start and where the house is, then tries to book a consultation or keeps them warm until you call back. For a remodeler, a missed call can be the biggest job of the quarter, and this keeps it from going to voicemail while you're with another client. It costs {{PRICE:textback}}.</p>
<p>Remodelers miss calls for good reasons: you're on a walkthrough, picking tile with a homeowner, on a noisy demo day, or meeting an inspector. Answering in front of a paying client looks bad, and calling back four hours later can be too late. Many remodeling customers are older homeowners, some planning aging-in-place changes, and plenty of them would rather not talk to a voice assistant. They will answer a polite text.</p>
<p>Here's how a missed call plays out:</p>
<ol>
<li><strong>The call is missed.</strong> You're in a client's kitchen going over cabinet layouts.</li>
<li><strong>A text goes out in seconds.</strong> "Hi, it's [your company]. Sorry I missed your call, I'm with a client. What project are you planning: kitchen, bath, basement or something else?"</li>
<li><strong>The customer replies.</strong> "Primary bathroom, want to swap the tub for a walk-in shower."</li>
<li><strong>The AI asks the right questions.</strong> Rough timeline, the address, whether they have plans or a designer, a rough budget range if you want it asked, and photos of the room.</li>
<li><strong>It books or hands off.</strong> It offers consultation times you've allowed, or tells them you'll call back today and puts the summary in your inbox.</li>
</ol>
<p>Every reply lands in one inbox on your phone and in the CRM. We register your number for US business texting (10DLC), which carriers require. Text-back can't reach a landline, so those callers need a callback. If your clients are comfortable talking to an AI, the <a href="/marketing/remodeling/ai-answering-service">AI answering service for remodelers</a> answers the call live instead. For sample wording, see our <a href="/tools/missed-call-text-templates">missed-call text templates</a>.</p>`,
    tactics: [
      ['Openers for remodeling leads', `"Sorry I missed you, I'm with a client right now. What project are you thinking about?" Or: "Thanks for calling. When are you hoping to start, and would a visit at your home next week work?"`],
      ['Qualifying questions you choose', `Room, scope, timeline, plans or no plans, and a rough budget range if you want it asked. You go to the consultation knowing whether it's a refresh or a gut job.`],
      ['Consultations booked, not just leads', `It offers the consultation slots you allow, so the lead turns into a date on your calendar instead of a callback list.`],
      ['Clients mid-project kept separate', `Current clients, subs and suppliers can be left out, so a homeowner whose kitchen is torn apart reaches you, not a sales text.`],
      ['Polite enough for a five-figure job', `Short, plain texts in your voice. No pushy follow-ups, and it tells the customer when you'll call.`],
    ],
    faq: [
      ['How much does missed-call text-back cost for a remodeler?', `Ours costs {{PRICE:textback}}. That includes the conversation written for your remodeling work, 10DLC registration and the shared inbox.`],
      ['Will it ask about budget?', `Only if you want it to. Some remodelers like a rough range up front to avoid estimates that will never close; others prefer to talk money in person. We set it your way.`],
      [`Isn't texting too casual for a big remodel?`, `A fast, polite text beats a voicemail that sits for hours. The AI keeps it short and professional, and you take over the conversation whenever you want.`],
      ['Should I use text-back or AI answering?', `If many of your callers are older homeowners who don't want to talk to an AI, text-back fits better. If they're used to AI, the voice answering service takes the call live. Our <a href="/guides/missed-call-text-back-vs-ai-receptionist">text-back vs AI receptionist guide</a> compares both.`],
      ['Does it work with my current number and software?', `Yes, it runs on your existing number, and leads go into the CRM. Jobber is an official integration; Housecall Pro works on its plan that allows integrations; most other software connects through Zapier or Make.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
