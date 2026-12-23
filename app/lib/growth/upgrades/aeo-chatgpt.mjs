// aeo-chatgpt page upgrades (2026-12-05). See ./apply.mjs for the format.
//
// The ten "Does ChatGPT recommend your <trade>" blueprint guides shared one template (51-60% shared text). Each page
// below replaces the shared lede, Short version, "How does ChatGPT pick", the 5-prompt test, the value example,
// "Why isn't ChatGPT recommending", "What to fix first", "What happens after", "How long" and "Where we fit", plus all
// six template FAQs, with material built around that trade. The trade's own "What do homeowners ask AI" list is kept.
//   roofing: storm-week vs planned re-roof prompts, why out-of-town storm roofers get named, a quotable roofing page.
//   pressure washing: Facebook-only invisibility, proof without a license, soft wash and wash-water wording, spring test.
//   hvac: no-heat/no-AC vs replacement vs tune-up triage, two-season test, sample quotable paragraph, Cooling Comfort.
//   concrete: the research-phase conversation (pavers vs concrete -> who in town), gallery captions, ACI/CMHA proof.
//   electrician: emergency vs upgrade vs research prompts (EV chargers, panels, generators), license and permit pages.
//   deck: brand-name prompts (Trex, TimberTech locators), permit and ledger questions, winter planning test.
//   fence: property line / HOA / 811 questions, a sample fence page AI can quote, AFA proof, pool fence prompts.
//   garage door: trapped-car emergencies, "is this company legit" prompts, virtual address and DBA mistakes.
//   painting: interior vs exterior vs cabinets vs pre-1978 homes, RRP proof, a page-by-page quotable table.
//   pest control: one-time emergency vs recurring plan vs termite/real-estate inspections (NPMA-33, California 43M-41).
//
// Sources read 2026-12-05:
//   https://help.openai.com/en/articles/9237897-chatgpt-search (ranking "using multiple factors", placement not
//     guaranteed, partners with other search providers, approximate location from IP, maps on iOS/Android, citations,
//     sites must allow OAI-SearchBot)
//   https://developers.openai.com/api/docs/bots (sites opted out of OAI-SearchBot not shown in ChatGPT search answers;
//     about 24 hours after a robots.txt update for OpenAI's systems to adjust)
//   https://developers.google.com/search/docs/appearance/ai-features (indexed and eligible with a snippet; no special
//     files, markup or schema needed; Business Profiles can help visibility in AI responses; Search Console reporting)
//   https://811beforeyoudig.com/ (free service, contact a few business days before digging, fence installation included)
//   https://www.pestboard.ca.gov/forms/faq_npma33.pdf (California WDO Report 43M-41 supersedes NPMA-33)
//   https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules (RRP rule scope and firm certification)
//   https://support.google.com/business/answer/7107242 (verify before you can edit business info)
//   https://www.epa.gov/section608/section-608-technician-certification-0 (who must be Section 608 certified)
// Trade proof links (licenses, locators, associations) come from ../tradeProof.mjs, checked 2026-12-04.

const a = (href, t) => (href.startsWith("/") ? `<a href="${href}">${t}</a>` : `<a href="${href}" rel="noopener">${t}</a>`);
const OAI_SEARCH = "https://help.openai.com/en/articles/9237897-chatgpt-search";
const OAI_BOTS = "https://developers.openai.com/api/docs/bots";
const G_AI = "https://developers.google.com/search/docs/appearance/ai-features";
const AEO = "/services/ai-search-optimization";

// Template sections every page replaces or drops.
const H = {
  pick: /^How does ChatGPT pick/,
  test: /self-test/,
  worth: /worth to/,
  why: /^Why isn/,
  fix: /^What to fix first/,
  after: /^What happens after/,
  long: /^How long until/,
  fit: /^Where we fit/,
};
const ALL_OLD_FAQ = [/./];

export const guideUpgrades = {
  // ---------------------------------------------------------------- ROOFING
  "chatgpt-recommend-roofing-company": {
    h1: "Does ChatGPT recommend your roofing company? Storm-week and re-roof prompts to test",
    description: "See if ChatGPT names your roofing company for storm leaks, hail claims and planned re-roofs, why out-of-town roofers get named, and what to fix.",
    lede: "A homeowner with water coming through the ceiling and a homeowner pricing a new roof for next spring ask AI very different questions, and the roofers named in each answer are often different too. This guide shows you how to test both, why storm roofers from out of town sometimes get named instead of you, and what your own site and listings should say so an AI tool can repeat it.",
    intro: `<div class="callout"><p><strong>Short version:</strong> roofing questions to AI come in two waves. Storm week brings "leak, who can tarp it tonight" and "hail damage, who handles insurance". The rest of the year brings research: cost, shingles or metal, repair or replace. Test both kinds of prompts in ChatGPT, Gemini and Google's AI Mode. To be named, a roofer needs proof the answer can point to: a Google profile with the towns you actually serve, recent reviews that mention storm and replacement jobs, a manufacturer locator listing, your license where your state issues one, and a website that says all of it in plain text.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>What does ChatGPT look at when a homeowner asks for a roofer?</h2>
<p>OpenAI doesn't publish a recipe. What it does publish: when ChatGPT searches, it ranks results ${a(OAI_SEARCH, "\"using multiple factors\"")}, may use the person's approximate location from their IP address, sometimes partners with other search providers, and does not guarantee placement. Google says its AI Overviews and AI Mode ${a(G_AI, "draw from pages that are indexed and eligible for a snippet")}, and that a Business Profile can help a business show in AI responses. So the roofers that get named are the ones the web already describes clearly, in that town, for that kind of job.</p>
<p>For roofing, "that kind of job" matters more than in most trades, because the two waves of questions lean on different proof:</p>
<table>
<thead><tr><th>Question type</th><th>Example prompt</th><th>Proof the answer can point to</th></tr></thead>
<tbody>
<tr><td>Active leak</td><td>"Water is dripping from my ceiling after the storm in [town]. Who can come today?"</td><td>Profile hours, an emergency or tarping service listed, a site page that says you do same-day leak calls and where</td></tr>
<tr><td>Hail or wind claim</td><td>"Which roofers in [town] help with hail damage insurance claims?"</td><td>A plain page on how you inspect and document damage, reviews that mention claims, years at a local address</td></tr>
<tr><td>Planned re-roof</td><td>"Best roofer in [town] for a full replacement with architectural shingles?"</td><td>Manufacturer locator listings (${a("https://www.gaf.com/en-us/roofing-contractors", "GAF")}, ${a("https://www.owenscorning.com/en-us/roofing/contractors", "Owens Corning")}, ${a("https://www.certainteed.com/find-a-pro", "CertainTeed")}), warranty details, a gallery of finished roofs by town</td></tr>
<tr><td>Vetting</td><td>"Is [your company] legit? Are they licensed?"</td><td>Your license number with a link to the state lookup (where your state licenses roofers), ${a("https://nrca.net/Members", "NRCA")} membership, BBB profile, review history</td></tr>
</tbody>
</table>
<p>A roofer can be strong in one row and invisible in another. That's why the test below splits them.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>Which prompts should a roofer test, and when?</h2>
<p>Use a private browser window, logged out or with memory off, and make sure web search is on. Swap in your town, then run the same set in Gemini and Google's AI Mode. Run each prompt twice, because answers change between runs.</p>
<h3>The storm-week set</h3>
<ol>
<li>"My roof is leaking after last night's storm in [town]. Who should I call?"</li>
<li>"Who does emergency roof tarping near [neighborhood or zip]?"</li>
<li>"Which roofers in [town] help with hail damage insurance claims?"</li>
</ol>
<h3>The re-roof research set</h3>
<ol>
<li>"Who are the best roofing companies in [town] for a full replacement?"</li>
<li>"Who installs metal roofs in [town]?" (or whatever you most want to sell: tile, flat roofs, solar-ready re-roofs)</li>
<li>"Is [your company] a good roofer? Compare them with [the roofer you lose to most]."</li>
</ol>
<p>Best timing: run the storm set the week after a real hail or wind event in your area, when the answers reflect what homeowners actually see. Run the research set in late winter, before the spring estimate rush. Write down who gets named and which sources are cited each time. The cited sources are your to-do list: if a "best roofers in [town]" article keeps showing up and you're not in it, that's a gap you can see.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What is one AI-referred roof worth?</h2>
<div class="callout"><p><strong>Example, with your numbers swapped in:</strong> say your average replacement is $14,000 and you close 1 in 3 replacement leads. If AI answers send you 3 replacement leads a month, that's one roof a month, or $14,000 in monthly revenue you'd otherwise hand to whoever got named. Track it by asking every caller how they found you, and add "ChatGPT or another AI" as an answer choice in your CRM.</p></div>`,
      },
      {
        h2: H.why,
        html: `<h2>Why does ChatGPT name out-of-town storm roofers instead of me?</h2>
<p>After a big hail event, crews from other states often set up shop, buy ads and get written up in "roofers working in [town]" lists. If they have a busier web footprint for that town than you do, they can get named. The common reasons a local roofer loses that comparison:</p>
<ul>
<li><strong>Your profile only covers your home town.</strong> You roof in eight towns, but your Google service area, site and reviews only mention one. The AI has nothing tying you to the other seven.</li>
<li><strong>No page about storm or insurance work.</strong> If your site says "residential roofing" and nothing about leaks, tarping, hail inspections or how a claim works with you, the storm prompts have nothing of yours to quote.</li>
<li><strong>Manufacturer listings are stale.</strong> A locator profile with an old phone number or a former business name tells the AI two different stories about the same company.</li>
<li><strong>Reviews say "great job" and nothing else.</strong> Reviews that mention the job and the town ("replaced our hail-damaged roof in Parker, handled the adjuster meeting") give an AI summary something specific to repeat.</li>
<li><strong>Your license number isn't anywhere online.</strong> When a homeowner asks "is this roofer licensed", the answer can only confirm what a page states. If your state licenses roofers, put the number on your site with a link to the lookup.</li>
<li><strong>Your site hides text in images or blocks crawlers.</strong> OpenAI says sites that opt out of its search crawler ${a(OAI_BOTS, "are not shown in ChatGPT search answers")}. Check your robots.txt, and put services and towns in real text, not banner images.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a roofing website say so AI can quote it?</h2>
<p>Write it for the homeowner, in plain sentences, with your company name and towns in the text. These are the pages that cover both waves:</p>
<ol>
<li><strong>Storm and leak response.</strong> What you do on an emergency call (tarping, temporary repairs), the hours you take those calls, and the towns you'll drive to.</li>
<li><strong>How insurance claims work with you.</strong> Be accurate: you inspect and document damage, the policy and the adjuster decide what's covered, and the homeowner pays their deductible. Don't promise a free roof.</li>
<li><strong>Replacement, by material.</strong> Shingle, metal, tile or flat roofs, whichever you install, with how long each typically lasts and what drives price.</li>
<li><strong>Warranty, in your own words.</strong> Separate the manufacturer's material warranty from your workmanship warranty, and give the real terms you offer.</li>
<li><strong>Credentials.</strong> License number and lookup link, manufacturer certifications with a link to your locator profile, insurance, years in business.</li>
<li><strong>A gallery captioned by town and job.</strong> "Full tear-off and architectural shingles, Castle Rock, May" beats twenty uncaptioned photos.</li>
</ol>
<p>Then match it everywhere else: the same name, phone and towns on your ${a("/guides/google-business-profile-for-roofers", "Google Business Profile")}, Bing Places, manufacturer locators, BBB and Facebook. If your current site can't hold these pages, ${a("/guides/roofing-website-cost", "here's what a roofing website costs")}.</p>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens when AI sends you a storm-week caller?</h2>
<p>A homeowner with a leak usually calls the first name, then the second, then the third. Storm week is also when your crews are busiest and the office line is most likely to ring out. If the AI named you and the call goes to voicemail, the next roofer on the list gets the inspection, and often the replacement that follows. Plan for the spike before it comes: our ${a("/guides/roofing-storm-season-playbook", "roofing storm season playbook")} covers staffing and scripts, and ${a("/guides/after-hours-calls-for-roofers", "after-hours calls for roofers")} covers who picks up at night.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>When will AI answers reflect the fixes?</h2>
<p>Nobody publishes a schedule. A robots.txt fix is the fastest: OpenAI says its systems take about 24 hours to adjust after a change. Profile edits wait on Google's review. New pages need to be crawled and indexed, and fresh reviews pile up over months. Re-run both prompt sets monthly, and judge the trend over a season rather than a week.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps roofers get named</h2>
<p>We're a small, owner-run team that does marketing for roofers and other home-service businesses. Reviews are usually the slowest piece, and we've moved it fast before: ${a("/results/presidential-roofing", "Presidential Roofing went from 27 to 43 Google reviews in 20 days")}. Our ${a(AEO, "AI search optimization")} work builds the storm, insurance and replacement pages, keeps your listings matched, and runs review requests to your Google page, for {{PRICE:aeo}}. Start with the ${a("/free-google-maps-audit", "free Google Maps audit")}, or see everything we do for ${a("/marketing/roofing", "roofing companies")}. No one can promise ChatGPT will name you, and we don't.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["How do I get ChatGPT to recommend my roofing company after a hail storm?", "Make sure there's something specific for it to find: a site page about storm and hail work in the towns you serve, a Google profile with those towns and current hours, and recent reviews that mention hail jobs. Then test prompts like \"which roofers in [town] help with hail damage claims\" the week after a storm."],
      ["Should I put my GAF or Owens Corning certification on my website?", "Yes, if you hold it, and link to your profile on the manufacturer's contractor finder. That gives homeowners and AI tools a second, independent page that confirms the same credential, name and phone."],
      ["Can ChatGPT tell if a roofer is licensed?", "Only from what it finds on the web. If your state licenses roofers, put your license number on your site with a link to the state's lookup, so an answer to \"is this roofer licensed\" has a page to cite. Not every state licenses roofers statewide."],
      ["Does ChatGPT favor big roofing companies over small local ones?", "Not by size as such. OpenAI says it ranks results using multiple factors and doesn't guarantee placement. A small roofer with clear pages, matched listings and steady reviews in its towns can be named alongside bigger ones."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- HVAC
  "chatgpt-recommend-hvac-company": {
    title: "Does ChatGPT Recommend Your HVAC Company? A 2-Season Test",
    h1: "Does ChatGPT recommend your HVAC company? Emergency, replacement and tune-up prompts",
    description: "Check whether ChatGPT names your HVAC company for no-AC, no-heat, replacement and tune-up questions, what proof it can cite, and a quotable page.",
    lede: "\"My AC quit and it's 98 degrees\" and \"should I replace my furnace with a heat pump\" are both questions homeowners now type into ChatGPT, and they get answered from different evidence. This guide splits HVAC questions into emergency, replacement and maintenance, gives you a summer and winter prompt test, and shows a sample paragraph an AI tool can actually quote.",
    intro: `<div class="callout"><p><strong>Short version:</strong> HVAC has three kinds of AI questions: emergencies (no cooling, no heat), replacements (new system, heat pump, mini-split) and maintenance (tune-ups, plans). Each needs its own proof online: real hours and same-day service for emergencies, dealer listings and a clear replacement page for big jobs, and plan details for maintenance. Run the summer prompts before the first heat wave and the winter prompts before the first cold snap. A verified Google profile is the base of all three.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>Which HVAC questions do homeowners ask AI, and what proof answers each?</h2>
<p>OpenAI says ChatGPT ${a(OAI_SEARCH, "may use an approximate location based on your IP address")} and that on iOS and Android, relevant results may include a map. Google says its AI features use pages that are indexed in Search and that ${a(G_AI, "Business Profiles can help")} services show up in AI responses. Neither publishes how it ranks local HVAC companies. What you can control is whether each type of question has a page or listing of yours to point to:</p>
<table>
<thead><tr><th>Situation</th><th>How the homeowner asks</th><th>What gives the AI something to cite</th></tr></thead>
<tbody>
<tr><td>No AC in a heat wave</td><td>"AC blowing warm air, who can come today in [town]?"</td><td>Profile hours that match reality, a same-day or after-hours page, reviews that mention fast repairs</td></tr>
<tr><td>No heat in a cold snap</td><td>"Furnace won't ignite, emergency HVAC near me"</td><td>The same, plus a furnace and heat pump repair page naming the towns you drive to</td></tr>
<tr><td>Replacement</td><td>"Best company to install a heat pump in [town]?"</td><td>Dealer locator listings (${a("https://www.carrier.com/us/en/residential/carrier-factory-authorized-dealers/", "Carrier")}, ${a("https://www.trane.com/residential/en/dealer-locator/", "Trane")} or your brand), a replacement page that explains sizing and options, your state license</td></tr>
<tr><td>Maintenance</td><td>"Is an HVAC maintenance plan worth it? Who offers one in [town]?"</td><td>A plan page with what each visit covers, how often, and who it's for</td></tr>
<tr><td>Vetting</td><td>"Are [your company]'s techs certified?"</td><td>NATE-certified technicians named on your site (${a("https://natex.org/homeowner/find-a-contractor-with-nate-certified-technicians/find-a-contractor-with-nate-certified-technicians", "NATE certifies people")}, not companies), EPA Section 608 certification for anyone handling refrigerant, your ${a("https://hvac-contractors.acca.org/locator", "ACCA")} listing if you're a member</td></tr>
</tbody>
</table>`,
      },
      {
        h2: H.test,
        html: `<h2>The two-season HVAC prompt test</h2>
<p>Open a private browser window with ChatGPT's web search on, then repeat in Gemini and Google's AI Mode. Run every prompt twice. Use your real town and the equipment you most want to sell.</p>
<p><strong>Before the first heat wave:</strong></p>
<ul>
<li>"My AC stopped working and it's over 95 in [town]. Who can come today?"</li>
<li>"Who installs ductless mini-splits in [town]?"</li>
<li>"Best HVAC company in [town] for a new central air system?"</li>
</ul>
<p><strong>Before the first cold snap:</strong></p>
<ul>
<li>"No heat tonight in [town], who does emergency furnace repair?"</li>
<li>"Heat pump or gas furnace for a house in [town]? Who installs both?"</li>
<li>"Is [your company] good? What do reviews say about their techs?"</li>
</ul>
<p>For each run, note three things: were you named, were your hours and services right, and which sources were cited. A competitor cited from their own "AC repair in [town]" page tells you exactly what page you're missing. If an answer says you're "cooling only" or lists last year's phone number, find the listing that says so and fix it at the source.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What does an HVAC page that AI can quote look like?</h2>
<p>AI answers lift short, self-contained statements. A paragraph like this one, near the top of your repair page, answers the emergency prompt in words a tool can repeat (swap in your real details and only claim what's true):</p>
<div class="callout"><p><em>"[Company] repairs air conditioners, furnaces and heat pumps in [town], [town] and [town]. We take same-day repair calls Monday to Saturday, 7 a.m. to 7 p.m., and after-hours emergency calls in summer and winter. Our technicians are NATE-certified and EPA 608 certified. License #[number], verifiable on the state's lookup."</em></p></div>
<p>Write the same kind of paragraph for replacements (brands you install, how you size a system, what's included) and for your maintenance plan (visits per year, what each covers). Keep the facts identical to your Google profile.</p>`,
      },
      {
        h2: H.why,
        html: `<h2>Why does AI skip my HVAC company?</h2>
<ul>
<li><strong>Your Google profile isn't verified.</strong> Google's ${a("https://support.google.com/business/answer/7107242", "verification help page")} says you need to verify before you can edit your business info. Until then, the hours, services and photos AI tools might read are whatever Google already had. This is more common than owners think.</li>
<li><strong>Your listings say "cooling" or "heating" but not both.</strong> An old category or a site built around AC alone leaves the cold-snap prompts with nothing to say about you.</li>
<li><strong>Hours don't match.</strong> If your profile says closed on Sundays and your site says 24/7, an answer to "who can come today" has conflicting facts about you.</li>
<li><strong>The dealer locator has an old address or name.</strong> Brand locators get forgotten after a move or a rebrand.</li>
<li><strong>Certifications are vague.</strong> "Certified technicians" says nothing. Name the certification and who holds it.</li>
<li><strong>One page for everything.</strong> "We do heating and cooling" on a single page can't answer a heat pump question, a furnace question and a maintenance plan question at once.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should an HVAC company fix first?</h2>
<ol>
<li><strong>Verify and complete the Google profile.</strong> Cooling Comfort's profile had been stuck unverified for months; it was ${a("/results/cooling-comfort", "verified 3 days after one free call")} with us. Then fill every service, set the service area and keep hours current. Checklist: ${a("/guides/google-business-profile-for-hvac-companies", "Google Business Profile for HVAC companies")}.</li>
<li><strong>Build steady reviews that mention the job.</strong> Once verified, Cooling Comfort got ${a("/results/cooling-comfort-google-reviews", "30 Google reviews in 25 days")} from a list of fewer than 100 past customers. Reviews like "fixed our AC the same afternoon in Torrance" give an AI summary specifics.</li>
<li><strong>Split your site into repair, replacement and maintenance pages,</strong> each with the quotable paragraph above. See ${a("/guides/hvac-website-cost", "what an HVAC website costs")} if yours can't do this.</li>
<li><strong>Update every brand locator and directory</strong> so name, phone and towns match.</li>
</ol>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens when an AI answer sends a no-AC call at 9 p.m.?</h2>
<p>The homeowner calls the first company named. If it rings out, they try the second. In a heat wave every shop is slammed, so the one that answers or texts back first usually books the visit. Our ${a("/guides/hvac-heat-wave-playbook", "HVAC heat wave playbook")} covers the surge, and ${a("/marketing/hvac/ai-answering-service", "AI answering for HVAC")} picks up when your team is on other calls.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>How often should an HVAC company re-check AI answers?</h2>
<p>Twice a year at minimum, timed to the seasons above, plus once after any big fix. If you change robots.txt, OpenAI says ${a(OAI_BOTS, "about 24 hours")} for its systems to adjust. Profile changes, new pages and reviews take longer and nobody publishes a timeline, so compare season to season.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>Where TableTurnerr fits for HVAC companies</h2>
<p>We're a small, owner-run team. For HVAC shops we fix the Google profile first, then build the repair, replacement and maintenance pages, keep listings matched and send review requests to your Google page. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. Start with a ${a("/free-google-maps-audit", "free Google Maps audit")}, or see the full ${a("/marketing/hvac", "HVAC marketing")} picture. We won't promise a spot in ChatGPT; nobody honestly can.</p>`,
      },
    ],
    insert: [
      {
        before: /^Why does AI skip my HVAC company/,
        html: `<h2>Should HVAC companies write about rebates and tax credits?</h2>
<p>Homeowners ask AI about heat pump rebates and tax credits all the time, and the answers can be out of date, because incentive programs change and run out of money. If you write about them, do it carefully: name the program, link to the official page (the utility, the state energy office or the IRS), put the date you last checked at the top, and say plainly that the homeowner should confirm eligibility. Don't put dollar amounts on your site that you won't update. A page that's accurate and dated is more useful to a homeowner than a big number, and you won't be the source of an AI answer that promises a rebate that no longer exists.</p>`,
      },
      {
        after: /^What happens when an AI answer sends/,
        html: `<h2>How can an HVAC company tell if AI is sending calls?</h2>
<p>There's no single dashboard for this, so use three signals together:</p>
<ol>
<li><strong>Ask every caller.</strong> Add "ChatGPT or another AI assistant" to the "how did you hear about us" choices in your CRM or booking form, and have whoever answers the phone pick it when it applies. After a season you'll have a real count instead of a guess.</li>
<li><strong>Check Search Console.</strong> Google says Search Console shows ${a(G_AI, "how people find your content through AI experiences")} like AI Overviews and AI Mode. Look at which of your pages earn those clicks: if it's the furnace repair page in January, that page is doing its job.</li>
<li><strong>Look at referral traffic.</strong> In your website analytics, visits that come from chatgpt.com, gemini.google.com or perplexity.ai are people who clicked through from an AI answer.</li>
</ol>
<p>Compare the counts season to season, not week to week. A heat wave or a cold snap will swing all three, and that's exactly when you want to know the answer.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Does ChatGPT read my Google reviews?", "OpenAI doesn't publish which review sources ChatGPT uses. Google says Business Profiles can help businesses appear in its own AI responses, so Google reviews matter at least there. Detailed, recent reviews that mention the job and town are useful wherever an answer draws on them."],
      ["Does ChatGPT recommend HVAC companies for emergency repairs?", "It can, when it searches the web for a local emergency question. It can only repeat what it finds, so a company whose profile and site clearly state same-day or after-hours service, with real hours and towns, gives it something to work with."],
      ["Should I say NATE-certified company or NATE-certified technicians?", "Say NATE-certified technicians. NATE certifies individual technicians, not companies, so name who holds it. That's also the wording an AI tool can repeat accurately."],
      ["Does an unverified Google Business Profile hurt AI recommendations?", "It likely does. Google says Business Profiles can help a business show up in AI responses, and you can't edit your business info until the profile is verified, so wrong hours or missing services stay wrong. Getting verified is the first fix."],
      ["What HVAC prompts should I test in ChatGPT?", "Test an emergency prompt (\"no heat tonight in [town]\"), a replacement prompt (\"who installs heat pumps in [town]\"), and a vetting prompt (\"is [company] good?\"). Run the cooling versions before summer and the heating versions before winter."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PRESSURE WASHING
  "chatgpt-recommend-pressure-washing-company": {
    h1: "Does ChatGPT recommend your pressure washing company? Why Facebook-only washers get skipped",
    description: "Find out if ChatGPT names your pressure washing business, why a Facebook-only washer is hard for AI to cite, and what proof works without a license.",
    lede: "Plenty of good pressure washing businesses run entirely off a Facebook page, a truck wrap and word of mouth. That works for referrals, but when a homeowner asks ChatGPT who can soft wash their house, the answer is built from pages it can search and cite. This guide covers what AI tools can see, what proof a washer can show in a trade with no license, and a spring-rush test to run before the phone gets busy.",
    intro: `<div class="callout"><p><strong>Short version:</strong> AI answers about pressure washing tend to cite websites, Google profiles and directories. A business that lives only on Facebook gives them very little to quote. With no national license in this trade, your proof is a matched Google profile, captioned before-and-after photos with the town in the caption, an insurance certificate, a PWNA or UAMCC listing if you qualify, and service pages that explain soft washing, roof cleaning and what's safe for plants. Run the test below before spring.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>Can ChatGPT find a pressure washing business that only has a Facebook page?</h2>
<p>Sometimes, but it's the weakest position to be in. OpenAI says ChatGPT search results can ${a(OAI_SEARCH, "include citations")} and that it sometimes partners with other search providers; for a site to be eligible, it has to let OpenAI's search crawler in. Google says its AI Overviews draw on pages ${a(G_AI, "indexed and eligible to show in Search")}. Facebook often puts a login prompt in front of posts and photos, and a business page has one short "about" line, so there's little there an answer can cite about what you wash, where, and how.</p>
<p>Compare what an AI tool can see for two washers in the same town:</p>
<table>
<thead><tr><th></th><th>Facebook-only washer</th><th>Washer with a site and a full profile</th></tr></thead>
<tbody>
<tr><td>Services</td><td>"Pressure washing, call for quote"</td><td>Separate pages for house soft washing, roof cleaning, driveways, decks and fences, commercial and HOA work</td></tr>
<tr><td>Towns</td><td>Not stated, or buried in old posts</td><td>Listed in plain text on every service page and in the Google service area</td></tr>
<tr><td>Proof</td><td>Before-and-after photos in a feed</td><td>Captioned photos ("vinyl house wash, Riverview, April"), insurance certificate, directory listings</td></tr>
<tr><td>Reviews</td><td>Facebook recommendations</td><td>Google reviews that mention the surface and the town</td></tr>
</tbody>
</table>
<p>Keep the Facebook page; homeowners check it. Just don't let it be the only page that describes you.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>A spring-rush test for pressure washers</h2>
<p>Run these in ChatGPT with web search on (private window, logged out), then in Gemini and Google's AI Mode. Two runs each, since answers vary.</p>
<table>
<thead><tr><th>Prompt</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>"Who can soft wash a two-story vinyl house in [town]?"</td><td>Whether the AI knows you soft wash, not just blast concrete</td></tr>
<tr><td>"Who cleans black streaks off roofs in [town] without damaging the shingles?"</td><td>Whether you're tied to roof cleaning, usually the highest-ticket residential job</td></tr>
<tr><td>"I'm listing my house in two weeks in [town]. Who can wash the house and driveway fast?"</td><td>Whether you show up for the pre-sale rush realtors send your way</td></tr>
<tr><td>"Who pressure washes HOA sidewalks or storefronts in [town]?"</td><td>Whether commercial and recurring work is visible at all</td></tr>
<tr><td>"Is [your business] insured? What do reviews say?"</td><td>Whether the AI can confirm the basics a careful homeowner checks</td></tr>
</tbody>
</table>
<p>If the answer to the last one is "I couldn't find information," that's the clearest sign you need pages and listings that state it.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What proof can a pressure washer show without a license?</h2>
<p>There's no national pressure washing license, so the outside records that vouch for you are different from a roofer's or an electrician's. Use the ones you genuinely have:</p>
<ul>
<li><strong>Insurance.</strong> Say on your site that you carry general liability, and offer a certificate on request. "Are you insured?" is one of the first things homeowners and property managers ask.</li>
<li><strong>${a("https://www.pwna.org/find-a-contractor", "PWNA")} membership or certification.</strong> Power Washers of North America lists members and certified contractors; a member isn't necessarily certified, so say which you are.</li>
<li><strong>${a("https://www.uamcc.org/business-directory/wpbdp_category/contractors-by-state/?l=p&wpbdp_sort=-field-1", "UAMCC certification")}</strong> in a specialty such as roof cleaning or wash water control, with its state directory listing.</li>
<li><strong>A local business license</strong> where your city or county requires one, and a BBB profile.</li>
<li><strong>Captioned photo proof.</strong> Surface, method and town in each caption. Uncaptioned photos prove you own a pressure washer; captioned ones prove where you work and what you clean.</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>What makes a pressure washing company invisible to AI?</h2>
<ul>
<li><strong>A one-page site that says "pressure washing" and a phone number.</strong> Nothing about soft washing, roofs, decks or commercial work, and no towns.</li>
<li><strong>A name that changed.</strong> Many washers start as "[First name]'s Pressure Washing" and rebrand. If the old name still sits on Google, Nextdoor, Yelp or a truck-wrap photo, AI tools see two businesses.</li>
<li><strong>A Google profile with the wrong category or no service area.</strong> A service-area business that never set its towns leaves the AI guessing where you work.</li>
<li><strong>Reviews that only say "great job."</strong> A review that says "soft washed our stucco in Brandon, plants were fine" answers the exact question the next homeowner asks.</li>
<li><strong>Prices that only exist in DMs.</strong> You don't have to publish a price list, but a page that says how you price (house size, stories, surface, condition) gives an answer something to say besides "call for a quote."</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a pressure washing site say so AI can quote it?</h2>
<ol>
<li><strong>One page per service</strong> with the towns in the text: house soft washing, roof cleaning, driveway and concrete cleaning, deck and fence cleaning, gutter brightening, commercial and HOA work.</li>
<li><strong>Your method, in plain words.</strong> Which surfaces get low-pressure soft washing, which get higher pressure, and why. This is what homeowners worried about siding, windows and shingles ask AI about.</li>
<li><strong>Plants, pets and runoff.</strong> What you do before and after (pre-wetting plants, rinsing) and how you handle wash water. Some cities regulate wash water that reaches storm drains, so check your local rules and say you follow them.</li>
<li><strong>How you price,</strong> even without numbers, and whether quotes are free.</li>
<li><strong>Insurance and any certification,</strong> stated once, clearly, on an About page.</li>
</ol>
<p>Then match your ${a("/guides/google-business-profile-for-pressure-washing", "Google Business Profile")} to it and keep asking for ${a("/guides/how-to-get-more-google-reviews-for-pressure-washing", "Google reviews")} after every job.</p>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens when AI sends a homeowner during the spring rush?</h2>
<p>The homeowner who asked ChatGPT usually contacts two or three of the names it gave. In spring, you're on a roof or behind a running machine most of the day, and you can't hear the phone. Whoever replies first tends to book the job, and often the repeat wash next year. Our ${a("/guides/pressure-washing-spring-rush-playbook", "pressure washing spring rush playbook")} covers getting ahead of the season, and ${a("/marketing/pressure-washing/missed-call-text-back", "missed-call text-back")} replies by text while your hands are full. Look at ${a("/guides/missed-call-cost-for-pressure-washing-businesses", "what missed calls cost a pressure washing business")} to size the problem.</p>
<p>Fixes don't show up in AI answers overnight. A robots.txt change is quick (OpenAI says about a day), but new pages and reviews take weeks to months. Run the test monthly from late winter on.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps pressure washing businesses show up</h2>
<p>We're a small, owner-run team. For washers who've grown on Facebook and referrals, we build the website and service pages, set up the Google profile and its service area, and run review requests to your Google page. Our ${a(AEO, "AI search optimization")} work is for {{PRICE:aeo}}. See all we do for ${a("/marketing/pressure-washing", "pressure washing companies")}, or get the ${a("/free-google-maps-audit", "free Google Maps audit")} first. Nobody can promise ChatGPT will name you, and we won't.</p>`,
      },
    ],
    insert: [
      {
        before: /^What makes a pressure washing company invisible/,
        html: `<h2>What is an AI-referred house wash worth over time?</h2>
<div class="callout"><p><strong>Example with stated assumptions:</strong> one homeowner books a $400 house wash from an AI answer, adds a $250 driveway cleaning, and rebooks every spring for four years. That's $2,600 from a single answer, before any neighbor referrals. Replace the numbers with yours, and ask for a Google review after the first job so the next AI answer has more to go on.</p></div>`,
      },
      {
        after: /^What should a pressure washing site say/,
        html: `<h2>How do property managers and HOAs use AI to find a pressure washer?</h2>
<p>Commercial buyers ask differently from homeowners. A property manager might ask, "Who does recurring sidewalk and dumpster pad cleaning for apartment complexes in [town]?" or "Pressure washing company that can work nights at a shopping center?" Those answers need facts a homeowner never asks about:</p>
<ul>
<li><strong>Insurance limits and certificates.</strong> Managers often ask for a certificate of insurance naming the property before you start. Say you provide one.</li>
<li><strong>Recurring schedules.</strong> Monthly, quarterly or seasonal service, and whether you offer service agreements.</li>
<li><strong>Hours.</strong> Early-morning or overnight work for storefronts, drive-thrus and parking garages, if you do it.</li>
<li><strong>Surfaces and equipment.</strong> Hot water for gum and grease, surface cleaners for large flatwork, building washes by height or lift access.</li>
<li><strong>Water handling.</strong> Commercial sites are more likely to ask how you deal with wash water, so say what you do.</li>
</ul>
<p>Put this on a separate commercial page with the towns and property types you serve. Commercial work evens out the seasons, and a page that answers these questions is one most residential-focused washers never write.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Does soft washing need its own page for AI search?", "Yes, if you offer it. Homeowners ask specifically about soft washing siding and roofs, and a separate page that explains the method, the surfaces and the towns you serve lets an AI answer match you to those questions."],
      ["Can a pressure washing business with no website show up in ChatGPT?", "It's possible but hard. ChatGPT search builds answers from pages it can find and cite, and a Facebook page gives it little to quote about your services and towns. A simple site with one page per service and a complete Google profile gives it much more."],
      ["Do pressure washers need a license to be recommended by AI?", "No. There's no national pressure washing license, so AI tools can only repeat what's online: insurance, a local business license where required, PWNA or UAMCC listings, reviews and clear service pages."],
      ["How do I get ChatGPT to mention my roof cleaning service?", "Give roof cleaning its own page that names the towns you serve and explains your low-pressure method, and ask roof-cleaning customers for Google reviews. Then test a prompt like \"who cleans black streaks off roofs in [town]\"."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- CONCRETE
  "chatgpt-recommend-concrete-contractor": {
    h1: "Does ChatGPT recommend your concrete company? How AI answers driveway and patio questions",
    description: "See whether ChatGPT names your concrete company when homeowners research driveways, patios and slab repair, what proof it can cite, and what to publish.",
    lede: "Almost nobody needs a concrete contractor tonight. Homeowners planning a driveway or patio research for weeks, and more of that research now happens in a chat with ChatGPT or Google's AI Mode: concrete or pavers, why slabs crack, what a fair price is, and only then, who to call. This guide follows that conversation and shows where your company can show up in it.",
    intro: `<div class="callout"><p><strong>Short version:</strong> concrete is planned work, so the AI questions that matter come before the call: cost, materials, cracking, weather, repair or replace. The contractor who gets named at the end is often the one whose pages helped answer the earlier questions, in that town. Publish plain answers to those questions, caption your photos by job and town, show credentials a homeowner can verify (state license, an ACI-certified finisher, CMHA or Belgard for pavers), and make the Google profile match.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>How does a homeowner's AI conversation about a driveway usually go?</h2>
<p>A typical research path, all in one chat, sounds like this:</p>
<ol>
<li>"Is a concrete driveway better than asphalt or pavers where I live?"</li>
<li>"How thick should a driveway be, and does it need rebar or wire mesh?"</li>
<li>"Why do new driveways crack? Is that a bad contractor?"</li>
<li>"What should a new 2-car driveway cost in [town]?"</li>
<li>"Who are good concrete contractors in [town] for a tear-out and replacement?"</li>
</ol>
<p>The first four are research questions, and the answers come from whatever pages explain them clearly. Only the fifth asks for names. OpenAI says ChatGPT search ${a(OAI_SEARCH, "may include citations")} and uses an approximate location for local results, and Google's AI features use ${a(G_AI, "pages indexed in Search")}. Neither says exactly how they choose which contractors to name. But a local contractor whose site answered questions 1 to 4 for that town, and whose Google profile and reviews back it up, has a lot more for the answer to stand on than one with a single "Concrete Services" page.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>Which prompts should a concrete contractor test?</h2>
<p>Run them in a private ChatGPT window with web search on, then in Gemini and Google's AI Mode. Twice each.</p>
<ul>
<li><strong>The replacement job:</strong> "I need my cracked driveway torn out and replaced in [town]. Who should I call?"</li>
<li><strong>Decorative work:</strong> "Who does stamped or exposed aggregate patios in [town]?"</li>
<li><strong>Repair or leveling:</strong> "My sidewalk slab sank and it's a trip hazard. Who levels concrete in [town]?" (only if you do mudjacking or foam leveling)</li>
<li><strong>Specialty:</strong> "Who pours garage floors or shop slabs in [town]?"</li>
<li><strong>Vetting:</strong> "Is [your company] licensed? What do reviews say about their driveways?"</li>
</ul>
<p>Note which sources each answer cites. In concrete, cited sources are often a supplier's or builder's partner page, a local "best contractors" list, or a competitor's project gallery. Each one is a page you could be on, or a page you could build.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What proof can a concrete contractor point to?</h2>
<p>Homeowners worry most about a slab that cracks or heaves in two years. The proof that answers that worry, and gives an AI something to cite:</p>
<ul>
<li><strong>State license where required,</strong> such as California's C-8, with a link to the ${a("https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "state lookup")}.</li>
<li><strong>A named ACI-certified finisher.</strong> The American Concrete Institute's ${a("https://www.concrete.org/certification/verifyacertification.aspx", "flatwork certification")} belongs to a person, and anyone can verify it. Name who holds it.</li>
<li><strong>Paver and wall credentials,</strong> if you do hardscape: the ${a("https://www.cmha.org/directories/hardscape-contractors/", "CMHA hardscape contractor directory")} or ${a("https://www.belgard.com/find-contractor/", "Belgard's contractor finder")}.</li>
<li><strong>Your process, in writing:</strong> base prep and compaction, thickness, reinforcement, control joint spacing, curing. A homeowner reading that, and an AI summarizing it, can tell you do it right.</li>
<li><strong>A workmanship warranty</strong> with real terms, including what it doesn't cover (hairline cracks, de-icing salt damage, whatever is true for you).</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>Why doesn't AI mention my concrete company?</h2>
<ul>
<li><strong>Your gallery has no words.</strong> Fifty driveway photos with no captions tell a crawler nothing. "Broom-finish driveway replacement, 4-inch slab over compacted base, Elm Park" tells it the job, the method and the town.</li>
<li><strong>You look commercial-only.</strong> If your site leads with tilt-up and parking lots, a homeowner prompt about a patio skips you.</li>
<li><strong>Your Google category is off.</strong> "Masonry contractor" or "General contractor" as the primary category when most of your work is flatwork.</li>
<li><strong>No towns anywhere.</strong> Concrete crews often cover a wide radius. If the site never names the towns, the AI can't connect you to them.</li>
<li><strong>Few reviews, all old.</strong> Concrete jobs are fewer per year than a cleaner's, so you have to ask every single customer, right after the pour looks its best.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a concrete contractor publish first?</h2>
<p>In this order, because each step makes the next one work better:</p>
<ol>
<li><strong>Fix the Google profile:</strong> "Concrete contractor" as primary category, every service listed, service area set to your real towns, photos of base prep and forms as well as finished work. ${a("/guides/google-business-profile-for-concrete-contractors", "Checklist for concrete contractors")}.</li>
<li><strong>One page per job type:</strong> driveways, patios, sidewalks, garage floors, stamped and decorative, repair and leveling. Each answers the research questions above for your area.</li>
<li><strong>A cost page</strong> with honest ranges and what moves them: size, thickness, tear-out, access, finish.</li>
<li><strong>A steady review habit.</strong> Ask every customer, and suggest they mention the job and town if they're happy to. ${a("/guides/how-to-get-more-google-reviews-for-concrete-contractors", "How to get more Google reviews for concrete contractors")}.</li>
<li><strong>Partner mentions:</strong> builders, pool companies and landscapers you work with may list you on their sites.</li>
</ol>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens after AI names a concrete contractor?</h2>
<p>Because concrete is researched, the homeowner who reaches you from an AI answer often already knows what they want and is collecting two or three bids. Speed and follow-up win here more than in emergency trades: answer or text back the same day, get the estimate out fast, and follow up when they go quiet. Our ${a("/guides/concrete-estimate-follow-up", "concrete estimate follow-up guide")} has the sequence, and ${a("/guides/missed-call-cost-for-concrete-contractors", "what missed calls cost concrete contractors")} shows the math.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>When should a concrete company work on AI search?</h2>
<p>In the off-season. Homeowners in cold climates research driveways and patios in late winter and book for spring, so pages and reviews you add in winter have time to be crawled before the calls start. Nobody publishes how long AI tools take to pick up changes. Re-run your prompts each month from January and compare. Our ${a("/guides/concrete-contractor-busy-season-playbook", "busy season playbook")} covers the spring side.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>Where TableTurnerr fits for concrete contractors</h2>
<p>We're a small, owner-run marketing team for home-service businesses. For concrete companies that means job-type pages written for your towns, a Google profile that matches, captioned project galleries, and review requests sent to your Google page after each pour. It's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. See the rest of our ${a("/marketing/concrete-contractors", "concrete contractor marketing")} or start with the ${a("/free-google-maps-audit", "free Google Maps audit")}. A spot in ChatGPT's answer can't be guaranteed by anyone, us included.</p>`,
      },
    ],
    insert: [
      {
        before: /^Why doesn't AI mention my concrete company/,
        html: `<h2>What is one AI-referred driveway worth?</h2>
<div class="callout"><p><strong>Example (swap in your numbers):</strong> if AI answers bring you 2 driveway or patio inquiries a month, you win 1 in 3 bids, and your average job is $6,000, that's about $4,000 a month on average, or roughly 8 jobs a year you'd otherwise never have bid. Over a pour season, that's real money for one marketing channel. Track it by adding "AI assistant" to your lead source list.</p></div>`,
      },
      {
        after: /^What should a concrete contractor publish first/,
        html: `<h2>How does weather come up in AI questions about concrete?</h2>
<p>Weather is the concrete question homeowners ask most after price, and the answers vary by region, which is good news for a local contractor. Typical prompts:</p>
<ul>
<li>"Is it too cold to pour a driveway in November in [state]?"</li>
<li>"Will rain ruin fresh concrete?"</li>
<li>"Why is my driveway flaking after winter?"</li>
<li>"Can I use salt on a new driveway?"</li>
</ul>
<p>A national cost site can only give generic answers. You can say what your crews actually do: the months you pour, how you protect fresh concrete from freezing (blankets, heated enclosures, mix adjustments, whatever you use), how you schedule around rain, and what you tell customers about de-icing salts and sealing in the first winter. Write it as a short page or a section on each service page, in your own words, for your climate. That's specific, local, useful text an answer can draw from, and it doubles as the page you send customers who ask the same thing on the phone.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Does ChatGPT recommend concrete contractors for small jobs like sidewalks?", "It can name contractors for any job it can match to a page. If you take small jobs such as sidewalks, steps or slab repair, say so on a page with your towns, because many concrete sites only talk about big pours."],
      ["How do homeowners use ChatGPT to find a concrete contractor?", "Usually after a stretch of research in the same chat: concrete versus pavers, cost, cracking, thickness. Then they ask who to call in their town. Contractors whose pages explain those topics for that area give the answer more to work with."],
      ["Should a concrete contractor put prices on the website?", "You don't need a price list, but a cost page with honest ranges and what changes them (size, thickness, tear-out, finish, access) answers one of the most common AI questions and sets expectations before the estimate."],
      ["Does ACI certification help a concrete company get recommended?", "It gives AI tools and homeowners something verifiable to point to. ACI's flatwork finisher certification belongs to a person, so name the crew member who holds it on your site."],
      ["Do project photos help concrete contractors show up in AI answers?", "Captioned ones help more. A caption with the job type, method and town is text a crawler can read; an uncaptioned photo tells it almost nothing."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- ELECTRICIAN
  "chatgpt-recommend-electrician": {
    h1: "Does ChatGPT recommend your electrical company? EV charger, panel and outage prompts to test",
    description: "Test whether ChatGPT names your electrical company for EV chargers, panel upgrades, generators and outages, and what license and permit proof AI can cite.",
    lede: "Homeowners ask AI about electrical work in three moods: worried (\"my outlet is warm and smells like burning\"), planning (\"do I need a panel upgrade for an EV charger?\") and comparing (\"who installs Generac generators near me?\"). Each mood gets answered from different pages. This guide shows which prompts to test, what proof an electrician can put online, and why licensing matters more to AI answers in this trade than in most.",
    intro: `<div class="callout"><p><strong>Short version:</strong> electrical questions split into safety emergencies, upgrades (EV chargers, panels, generators, batteries) and research. To be named, an electrician needs a page for each upgrade you sell with the towns you serve, a license number with a link to your state's lookup, brand listings you've earned (Generac, Tesla Powerwall), and reviews that mention the job. Test the prompts below for each job type, not just "best electrician in [town]".</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>How do AI answers differ for an electrical emergency and a planned upgrade?</h2>
<table>
<thead><tr><th></th><th>Emergency or safety</th><th>Planned upgrade</th></tr></thead>
<tbody>
<tr><td>Typical prompt</td><td>"Half my house lost power and the breaker won't reset, who can come now in [town]?"</td><td>"Who installs Level 2 EV chargers in [town], and will I need a new panel?"</td></tr>
<tr><td>What the person needs</td><td>Someone available today, close by, who answers</td><td>Someone who knows the job, pulls the permit, and quotes clearly</td></tr>
<tr><td>What helps you get named</td><td>Hours and emergency service stated on your profile and site, towns listed, reviews about fast service calls</td><td>A page per upgrade, brand certifications, license and permit details, photos of finished installs</td></tr>
<tr><td>What often comes first</td><td>Often safety advice. For a burning smell or sparks, expect the answer to cover cutting power or calling emergency services before it names anyone.</td><td>An explainer: amps, load, permits, timelines. Names come at the end.</td></tr>
</tbody>
</table>
<p>OpenAI says ChatGPT search ${a(OAI_SEARCH, "ranks results using multiple factors")} and doesn't guarantee placement, and Google's AI features rely on ${a(G_AI, "pages that are indexed in Search")}. In practice that means each row needs its own clear page or listing for an answer to cite.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>Prompts to test for each electrical job you sell</h2>
<p>Private ChatGPT window, web search on, then Gemini and Google's AI Mode. Two runs per prompt. Only test what you actually do.</p>
<ol>
<li><strong>EV charger:</strong> "Who installs a Tesla Wall Connector or Level 2 charger in [town]?"</li>
<li><strong>Panel:</strong> "I need to upgrade from a 100 amp to a 200 amp panel in [town]. Who does that?"</li>
<li><strong>Generator:</strong> "Who installs whole-home standby generators in [town]?"</li>
<li><strong>Outage or fault:</strong> "My breaker keeps tripping and an outlet feels hot. Electrician near [zip] today?"</li>
<li><strong>Older homes:</strong> "Who rewires old houses with knob-and-tube wiring in [town]?"</li>
<li><strong>Vetting:</strong> "Is [your company] a licensed electrician? What do reviews say?"</li>
</ol>
<p>Electricians often find they're named for "electrician near me" but missing from the upgrade prompts, which are the bigger tickets. If so, that's a page problem, not a reputation problem.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>Why licensing matters more to AI answers about electricians</h2>
<p>Consumer advice about hiring an electrician almost always says to check the license. When someone asks an AI "is this electrician licensed," the answer can only confirm what it can find. Make that easy:</p>
<ul>
<li>Put your electrical contractor license number on every page footer, with a link to your state's lookup (Texas, for example, runs it through ${a("https://www.tdlr.texas.gov/electricians/", "TDLR")}). A few states license locally, so link to whatever applies.</li>
<li>Say who the licensed master electrician is.</li>
<li>Say plainly that you pull permits for work that needs one, and that the work gets inspected. Permit rules vary by city and state, so don't list exceptions you're not sure of.</li>
<li>Add brand listings you've earned: ${a("https://www.generac.com/home-standby-generators/home-dealer-locator/", "Generac's dealer locator")}, ${a("https://www.tesla.com/support/certified-installers?productType=powerwall", "Tesla's certified installer list")} for Powerwall, and ${a("https://www.necanet.org/about-neca/directories/find-a-contractor", "NECA")} if you're a member.</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>Why does AI name the generator dealer down the road instead of me?</h2>
<ul>
<li><strong>They're on the brand's locator and you aren't,</strong> or your locator listing still shows an old phone or address.</li>
<li><strong>They have a page called "Generac installation in [town]" and you have a bullet point.</strong> One line on a services page can't answer a specific question.</li>
<li><strong>Your Google profile lists "Electrician" and nothing else.</strong> Add the services: EV charger installation, panel upgrades, generator installation, lighting, rewiring.</li>
<li><strong>Your reviews don't say what you did.</strong> "Installed our Generac before hurricane season, handled the permit and inspection" helps the next homeowner and the AI summary.</li>
<li><strong>Your towns aren't written down.</strong> A shop that covers a county but only mentions its home city gets matched to one city.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should each electrical service page say?</h2>
<p>For every upgrade you sell, one page that covers:</p>
<ul>
<li><strong>What the job involves,</strong> in homeowner words. For an EV charger: checking panel capacity, running a dedicated 240-volt circuit, mounting the charger, permit and inspection.</li>
<li><strong>When it leads to a bigger job,</strong> like a panel or service upgrade, and that the utility may need to be involved for service changes.</li>
<li><strong>Brands you install</strong> and any certification with that brand.</li>
<li><strong>Towns you serve,</strong> in the text.</li>
<li><strong>How you quote:</strong> site visit or photos, and what moves the price.</li>
<li><strong>Your license number and permit policy.</strong></li>
</ul>
<p>Then match your ${a("/guides/google-business-profile-for-electricians", "Google Business Profile")} to those pages and ask every customer for a ${a("/guides/how-to-get-more-google-reviews-for-electricians", "Google review")}. If your site can't hold separate service pages, see ${a("/guides/electrician-website-cost", "what an electrician website costs")}.</p>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens when an outage sends AI-referred calls your way?</h2>
<p>Storms and outages bring a wave of calls at once: generators that won't start, breakers that won't reset, panels damaged by surges. Homeowners call down the list until someone answers. If your crew is out on jobs, those calls go to voicemail and to the next name. Our ${a("/guides/electrician-storm-outage-playbook", "storm and outage playbook for electricians")} covers the surge, and ${a("/guides/after-hours-calls-for-electricians", "after-hours calls for electricians")} covers nights and weekends.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>How long before AI answers change?</h2>
<p>There's no published timeline. Unblocking OpenAI's crawler is quick (OpenAI says roughly a day after a robots.txt update). New pages, brand locator updates and reviews take weeks or months to show. Test the upgrade prompts monthly and keep a simple log of who gets named.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps electricians get named</h2>
<p>We're a small, owner-run marketing team for home-service businesses. For electricians we build the upgrade pages (EV chargers, panels, generators), put license and permit details where AI tools and homeowners can find them, match your listings and run Google review requests after every job. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. More on our ${a("/marketing/electricians", "marketing for electricians")}, or start with the ${a("/free-google-maps-audit", "free Google Maps audit")}. Nobody can guarantee ChatGPT names you, and we don't claim to.</p>`,
      },
    ],
    insert: [
      {
        before: /^What happens when an outage sends AI-referred calls/,
        html: `<h2>Do older-home wiring questions lead to electricians?</h2>
<p>Often. Buyers and owners of older homes ask AI about knob-and-tube wiring, aluminum branch wiring, two-prong outlets and fuse boxes, and some mention that their home inspector or insurance company flagged it. Those are real jobs (evaluations, rewires, panel replacements), and the homeowner usually wants an electrician who has done them before. If you do this work, a page on older-home wiring that explains what you check, what the common fixes are, and which towns or neighborhoods with older housing you serve gives AI answers a specific local source.</p>`,
      },
      {
        before: /^Why does AI name the generator dealer/,
        html: `<h2>What is one AI-referred panel upgrade worth?</h2>
<div class="callout"><p><strong>Example, with assumptions you should replace:</strong> say an AI answer sends you 4 upgrade inquiries a month (EV chargers, panels, generators), you close half, and your average upgrade ticket is $3,500. That's 2 jobs and $7,000 a month. Some of those EV charger jobs turn into panel upgrades, so the real number can be higher. Use your own close rate and ticket, and track the source in your CRM so you know.</p></div>`,
      },
      {
        after: /^What should each electrical service page say/,
        html: `<h2>What should electricians ask customers to mention in reviews?</h2>
<p>AI review summaries can only repeat what reviews say. "Great service" gives them nothing. You can't write reviews for customers or pay for them, and every request should go to your Google review page with no filtering of who gets asked. But you can make it easy to be specific, with a request like:</p>
<div class="callout"><p><em>"Thanks for having us install your EV charger. If you have a minute, a Google review helps other homeowners in [town] find us. Mentioning what we did is a big help."</em></p></div>
<p>Over a few months, that turns your review profile into a record of EV chargers, panel upgrades and generator installs in named towns, which is exactly what the upgrade prompts are looking for. Send the request the day of the job, while the work is fresh, and reply to every review you get.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Why does ChatGPT name an electrician in the next town instead of me?", "Usually because their pages, listings or reviews mention your town and yours don't. List every town you serve in plain text on your site and Google profile, and ask customers there for reviews."],
      ["Does ChatGPT know which electricians install Generac or Tesla products?", "Only from what it finds online, such as the makers' own locator pages and your service pages. If you're certified, get listed and link to the listing from your site with the same name and phone."],
      ["How do I get ChatGPT to recommend me for EV charger installation?", "Give EV charger installation its own page that names the towns you serve, explains panel checks, permits and the chargers you install, and get reviews from EV customers that mention the job. Then test \"who installs Level 2 EV chargers in [town]\"."],
      ["Should electricians put their license number on their website?", "Yes. People are told to check an electrician's license, and an AI answer can only confirm what it finds online. Put the number on every page and link to your state's license lookup."],
      ["Does being on the Generac dealer locator help with AI recommendations?", "It can help, since it's an outside page that confirms you install generators in your area. No one outside OpenAI and Google knows how much it counts. Keep your name and phone on it identical to your Google profile."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- DECK BUILDERS
  "chatgpt-recommend-deck-builder": {
    h1: "Does ChatGPT recommend your deck company? Brand, permit and design prompts to test",
    description: "Check whether ChatGPT names your deck company for Trex, TimberTech and permit questions, what proof deck builders can show, and when to fix it.",
    lede: "Deck buyers do their homework. Before they call anyone, they ask AI whether composite beats wood, what a permit involves, whether their yard can take a hot tub, and who installs a specific brand in their town. That last question is where many deck builders lose out, because the answer often leans on brand locators and project pages they never set up. Here's how to test it and what to fix.",
    intro: `<div class="callout"><p><strong>Short version:</strong> deck questions to AI are planned-purchase questions, and many name a brand ("who installs Trex in [town]?"). The builders who get named tend to have outside pages that confirm the brand and the towns, like the TrexPro and TimberTech finders, plus their own project pages captioned by material, size and town. Add your license where your state requires one, a clear permit policy, and reviews that mention the deck. Do this in winter: spring is too late.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>Why do brand names matter so much in AI answers about decks?</h2>
<p>A homeowner who has already picked a decking line asks for that line by name: "Who installs TimberTech Azek in [town]?" or "Find a TrexPro near me." The most direct evidence that a local builder installs that brand is the manufacturer's own contractor finder. ${a("https://www.trex.com/find-a-builder/", "Trex's Find a Builder")} lists TrexPro builders with their tier, and ${a("https://locator.timbertech.com/pro/", "TimberTech's contractor locator")} shows a badge for experience with its products. If you're in those programs, keep the listings current. If you install the brand but aren't in the program, say so on your site in plain words, with photos of the installs.</p>
<p>Beyond brands, ${a("https://nadra.org/membership/directory/builders", "NADRA's builder directory")} (the North American Deck and Railing Association says its member builders must be insured and licensed in their state) and a state license lookup where one applies are the outside pages that vouch for you. OpenAI doesn't publish how ChatGPT weighs any of these; it says only that results are ${a(OAI_SEARCH, "ranked using multiple factors")}. They're still the pages a careful homeowner checks too.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>The deck builder's winter prompt test</h2>
<p>Run this in January or February, when homeowners start planning. Use a private ChatGPT window with search on, then Gemini and Google's AI Mode. Each prompt twice.</p>
<ol>
<li>"Who are the best deck builders in [town]?"</li>
<li>"Who installs [the brand you sell most] composite decking in [town]?"</li>
<li>"I want to replace my rotting wood deck with composite in [town]. Who should I get quotes from?"</li>
<li>"Which deck companies in [town] build covered decks or pergolas?" (swap in screened porches, multi-level decks or railings, whatever you do)</li>
<li>"Is [your company] a good deck builder? What do reviews say?"</li>
</ol>
<p>Watch for this pattern: you're named in prompt 1 but not in prompt 2 or 3. That means AI knows you exist but can't tie you to the brand or the replacement job, which is usually fixable with pages and locator listings.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What should a deck builder's project pages show?</h2>
<p>A gallery of beautiful decks with no text is a missed chance. Each project page or caption can carry the facts a homeowner (and an AI summary) wants:</p>
<table>
<thead><tr><th>Detail</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Material and brand</td><td>Trex Transcend, Island Mist, with aluminum railing</td></tr>
<tr><td>Size and type</td><td>420 sq ft, two levels, built-in stairs to the yard</td></tr>
<tr><td>Town</td><td>Westfield</td></tr>
<tr><td>What it replaced</td><td>A 20-year-old pressure-treated deck with rotted joists</td></tr>
<tr><td>Permit and timeline</td><td>Permit pulled by us; build took 6 working days</td></tr>
</tbody>
</table>
<p>Six to ten project write-ups like that, spread across the towns you serve, say more than a hundred unlabeled photos.</p>`,
      },
      {
        h2: H.why,
        html: `<h2>What keeps a deck company out of AI answers?</h2>
<ul>
<li><strong>Brand locator listings are missing or outdated,</strong> so the brand prompts go to someone else.</li>
<li><strong>Your site sells "outdoor living" in general terms.</strong> Decks, railings, pergolas and porches each deserve a clear page.</li>
<li><strong>No permit language.</strong> "Do I need a permit for a deck in [town]?" is a top question. If your site doesn't say you handle permits, you're not part of that answer.</li>
<li><strong>Repair work is invisible.</strong> Many homeowners start with "is my deck safe?" A page on inspections and repairs (loose railings, soft boards, ledger problems) catches them early.</li>
<li><strong>Reviews arrive in a burst once a year.</strong> Steady reviews through the season, mentioning the material and town, beat ten in one week.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a deck builder fix first?</h2>
<ol>
<li>Claim and update every brand locator you qualify for, with the same name and phone as your Google profile.</li>
<li>Write one page each for new composite decks, wood decks, deck replacement, repairs and inspections, railings, and covers or pergolas, each naming your towns.</li>
<li>Add a permit page: whether you pull it, how long it usually takes in your area, and that rules vary by town.</li>
<li>Turn your best jobs into captioned project pages using the table above.</li>
<li>Fill out the ${a("/guides/google-business-profile-for-deck-builders", "Google Business Profile")} and keep up ${a("/guides/how-to-get-more-google-reviews-for-deck-builders", "Google review requests")} all season.</li>
</ol>
<p>For the organic side of the same work, see ${a("/guides/deck-builder-seo", "SEO for deck builders")}.</p>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens after AI names a deck builder?</h2>
<p>Deck shoppers typically get two or three quotes, and they reach out in a cluster in late winter and spring. The builder who answers, books the site visit fast and follows up on the quote usually wins. A quote that sits without follow-up is the most common way a named builder still loses the job. Our ${a("/guides/deck-estimate-follow-up", "deck estimate follow-up guide")} has a sequence that works, and the ${a("/guides/deck-builder-busy-season-playbook", "deck builder busy season playbook")} covers the spring crunch.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>How far ahead should a deck builder start?</h2>
<p>Start in the fall or early winter. Nobody publishes how long AI tools take to reflect new pages or listings, and reviews build slowly. Work done in November has a fair chance of being picked up by the time homeowners start planning; work done in April is racing the season.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>Where TableTurnerr fits for deck builders</h2>
<p>We're a small, owner-run team doing marketing for home-service businesses. For deck builders we write the material, repair and permit pages, turn your jobs into captioned project pages, keep your listings consistent and send Google review requests after every build. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. See our full ${a("/marketing/deck-builders", "deck builder marketing")} or begin with the ${a("/free-google-maps-audit", "free Google Maps audit")}. No honest company can promise a spot in ChatGPT, and we don't.</p>`,
      },
    ],
    insert: [
      {
        before: /^What keeps a deck company out of AI answers/,
        html: `<h2>What does one AI-referred deck add up to?</h2>
<div class="callout"><p><strong>Example with stated assumptions:</strong> a deck builder gets 3 AI-referred quote requests in March, wins 1, and the average composite deck runs $18,000. One job from one channel in one month pays for a lot of website work. Replace those numbers with your own close rate and average project, and log "AI assistant" as a lead source so you can see the real figure by fall.</p></div>`,
      },
      {
        after: /^What should a deck builder's project pages show/,
        html: `<h2>How should a deck builder talk about price so AI doesn't guess?</h2>
<p>"How much does a deck cost in [town]" is one of the most-asked deck questions. If your site says nothing, an AI answer fills the gap with national averages that may be years old or wrong for your market. You don't have to publish a price list. Publish how pricing works:</p>
<ul>
<li><strong>Material tier.</strong> Pressure-treated wood, cedar, entry composite, premium composite or PVC, each at a different price per square foot.</li>
<li><strong>Height and footings.</strong> A deck 8 feet off a walkout basement costs more than one at grade.</li>
<li><strong>Stairs, railings and lighting.</strong> Often a big share of the total.</li>
<li><strong>Tear-out and haul-away</strong> of the old deck.</li>
<li><strong>Permits, drawings and inspections.</strong></li>
</ul>
<p>Then give a range you actually see locally for a typical project ("most 300 sq ft composite decks we build in [county] land between X and Y"), dated, and update it each year. That's honest, it's local, and it pre-qualifies the homeowner before your site visit.</p>`,
      },
      {
        before: /^What should a deck builder fix first/,
        html: `<h2>Is "is my deck safe?" worth a page?</h2>
<p>Yes. A lot of deck replacements start with a worried question to AI, not a plan: "My deck feels bouncy, is it safe?" "Railing post is loose." "Can my deck hold a hot tub?" Those homeowners need an inspection before they need a builder, and the company that explains the warning signs (soft or rotted boards, a ledger that isn't properly attached or flashed, loose railings, rusted hardware, footings that have shifted) earns the inspection and often the rebuild. Write it plainly, tell people when to stop using a deck, and offer an inspection in the towns you serve.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Do deck builders need a website to be recommended by AI?", "It helps a lot. AI answers draw on pages they can search and cite, and a site with material, repair and permit pages plus captioned projects gives them far more than a profile alone."],
      ["Does being a TrexPro help a deck builder show up in ChatGPT?", "It can help, because Trex's public finder is an outside page confirming you build with Trex in your area, and homeowners who ask for a brand by name check it too. No one outside OpenAI and Google knows exactly how much it counts."],
      ["When do homeowners start asking AI about decks?", "Many start planning in late winter for a spring or summer build, especially in colder climates. That's why it pays to have pages, listings and reviews in place by January."],
      ["Should a deck builder explain permits on the website?", "Yes. \"Do I need a permit for a deck in my town?\" is one of the most common questions. Say whether you pull the permit and that rules vary by town, so the page stays accurate."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- FENCE
  "chatgpt-recommend-fence-company": {
    title: "Does ChatGPT Recommend Your Fence Company? How to Check",
    h1: "Does ChatGPT recommend your fence company? Property line, HOA and pool fence prompts",
    description: "Learn whether ChatGPT names your fence company, which permit, HOA, 811 and pool fence questions homeowners ask AI, and a fence page AI can quote.",
    lede: "Before a homeowner calls a fence company, they usually have a list of worries: where the property line is, whether the HOA will approve it, whether they need a permit, what the pool code says, and who calls 811. More of them now ask ChatGPT those questions first. The fence company whose pages answer them for that town has a better shot at being the name at the end of the conversation.",
    intro: `<div class="callout"><p><strong>Short version:</strong> fence questions to AI are mostly about rules: property lines, HOA approval, permits, pool barriers and utility locates. Answer those plainly on your site for the towns you serve, show proof a homeowner can verify (a state or local license where required, the American Fence Association locator, maker listings like Ameristar), and caption your photos by material, height and town. Then test the prompts below, including the ones that name a material or a pool.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>What does a fence buyer ask AI before asking for names?</h2>
<p>Fence buyers tend to ask the rules questions first, then "who." OpenAI says ChatGPT search can use an ${a(OAI_SEARCH, "approximate location")} and may include citations, so local questions can pull in local pages. Google's AI Overviews use ${a(G_AI, "pages indexed in Search")}. Neither explains how it chooses which fence companies to name, so focus on giving each kind of question something of yours to cite:</p>
<table>
<thead><tr><th>Worry</th><th>How it's asked</th><th>What your site can answer</th></tr></thead>
<tbody>
<tr><td>Property line</td><td>"How do I know where my property line is before building a fence?"</td><td>Whether you need a survey or recorded plat, and what you do if the line is unclear</td></tr>
<tr><td>HOA</td><td>"Will my HOA approve a 6-foot vinyl privacy fence?"</td><td>That you can prepare the drawings and specs HOAs usually ask for, and which neighborhoods you've built in</td></tr>
<tr><td>Permit</td><td>"Do I need a fence permit in [town]?"</td><td>Whether you pull it, and that height and setback rules vary by town</td></tr>
<tr><td>Pool</td><td>"What fence does [town] require around a pool?"</td><td>That pool barriers have local code requirements (height, gates, latches) and you build to them</td></tr>
<tr><td>Digging</td><td>"Who calls 811 before fence posts go in?"</td><td>That you request locates before digging. ${a("https://811beforeyoudig.com/", "811")} is free, lists fence installation among projects that need a call, and asks for contact a few business days ahead.</td></tr>
</tbody>
</table>`,
      },
      {
        h2: H.test,
        html: `<h2>Fence company prompts to test</h2>
<p>Private ChatGPT window with search on, then Gemini and Google's AI Mode, two runs each:</p>
<ul>
<li>"Who are the best fence companies in [town]?"</li>
<li>"Who installs vinyl privacy fences in [town]?" (swap in aluminum, cedar, chain link or ornamental steel, whatever you sell most)</li>
<li>"I need a pool fence that passes inspection in [town]. Who should I call?"</li>
<li>"Fence company in [town] that handles the permit and HOA paperwork?"</li>
<li>"Who repairs storm-damaged fences in [town]?" (wind and fallen trees bring urgent fence calls in many areas)</li>
<li>"Is [your company] a good fence company? Any complaints?"</li>
</ul>
<p>Write down who's named, what's said about you, and which pages are cited. If competitors are cited from a page titled "Pool fences in [town]," you know which page to write.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>A fence page an AI tool can quote: example</h2>
<p>AI answers lift short, factual statements. Here's the kind of opening a service page could use. Adjust every detail to what's true for you:</p>
<div class="callout"><p><em>"[Company] builds wood, vinyl and aluminum fences in [town], [town] and [town]. We pull fence permits, prepare drawings for HOA approval, and request 811 utility locates before any digging. Pool fences are built to local barrier code with self-closing, self-latching gates. Most residential installs take 1 to 3 days once materials arrive. [State] contractor license #[number]."</em></p></div>
<p>One paragraph like that per service page (privacy fences, pool fences, ornamental, farm and ranch, repairs) gives an answer specific, checkable facts instead of "offers fencing services."</p>`,
      },
      {
        h2: H.why,
        html: `<h2>Why doesn't AI recommend my fence company?</h2>
<ul>
<li><strong>Your site never mentions permits, HOAs or 811.</strong> Those are the questions homeowners ask most, and you're absent from all of them.</li>
<li><strong>Materials are a list, not pages.</strong> "Wood, vinyl, aluminum, chain link" as bullets can't answer "who installs aluminum pool fences in [town]."</li>
<li><strong>No outside proof.</strong> The ${a("https://www.americanfenceassociation.com/page/find_a_contractor/", "American Fence Association locator")} lets homeowners filter by project and product; makers such as ${a("https://www.ameristarperimeter.com/us/en/contact/contractor-locator", "Ameristar")} list installers. If you qualify and aren't listed, that's a free fix.</li>
<li><strong>Your license isn't shown</strong> in a state that requires one (California's C-13, for example, checkable on the ${a("https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "CSLB lookup")}).</li>
<li><strong>Your photos don't say anything.</strong> Caption them: material, height, style, town.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a fence company fix first?</h2>
<ol>
<li>Write the rules pages: permits and HOAs, property lines, pool fences, and your 811 practice, each naming your towns.</li>
<li>Give each material and fence type its own page with the quotable paragraph above.</li>
<li>Get on the outside lists you qualify for (AFA, maker locators, license lookup) with identical name and phone.</li>
<li>Complete your ${a("/guides/google-business-profile-for-fence-companies", "Google Business Profile")}: every service, real towns, captioned photos.</li>
<li>Ask every customer for a ${a("/guides/how-to-get-more-google-reviews-for-fence-companies", "Google review")}, ideally mentioning the fence type and town.</li>
</ol>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens after AI names your fence company?</h2>
<p>Most fence buyers collect a few quotes, and many have a deadline: a new puppy, a pool opening, a neighbor dispute, an HOA approval window. The company that answers, measures quickly and follows up on the quote usually gets the job. See our ${a("/guides/fence-estimate-follow-up", "fence estimate follow-up guide")} and the ${a("/guides/fence-company-busy-season-playbook", "fence company busy season playbook")}.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>When should a fence company check AI answers?</h2>
<p>Monthly, starting a couple of months before your busy season. There's no published timeline for when changes appear in AI answers: profile edits go through Google's review, new pages need crawling, and reviews take months to add up. If you unblock OpenAI's crawler in robots.txt, OpenAI says it takes about 24 hours for its systems to adjust.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps fence companies</h2>
<p>We're a small, owner-run team doing marketing for home-service businesses. For fence companies we write the permit, HOA, pool and material pages, match your listings, and send review requests to your Google page after each install. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. See our ${a("/marketing/fence-companies", "fence company marketing")} or get the ${a("/free-google-maps-audit", "free Google Maps audit")} first. Being named by ChatGPT can't be guaranteed, and we won't pretend otherwise.</p>`,
      },
    ],
    insert: [
      {
        before: /^What should a fence company fix first/,
        html: `<h2>How do dog owners ask AI about fences?</h2>
<p>A big share of fence projects start with a dog. The questions are specific: "what fence height keeps a husky in," "fence that stops a dog from digging under," "is a 4-foot fence enough for a lab," "wood or vinyl for a dog that chews." A fence company that writes a short page on fences for dogs (heights you recommend for different jumpers, dig guards or buried wire along the bottom, gate latches dogs can't nose open, materials that hold up to chewing and scratching) answers exactly what those owners ask, in the towns you serve. Reviews that mention the dog help too.</p>`,
      },
      {
        before: /^What should a fence company fix first/,
        html: `<h2>What could AI referrals be worth to a fence company?</h2>
<div class="callout"><p><strong>Example, assumptions labeled:</strong> 5 AI-referred quote requests a month in spring, a 40% close rate and an average residential fence of $5,000 works out to 2 fences and $10,000 a month. If your average is smaller (chain link, repairs) or bigger (ornamental steel, long runs), adjust. The point is to measure it: add "ChatGPT or other AI" to the lead sources in your CRM.</p></div>`,
      },
      {
        after: /^A fence page an AI tool can quote/,
        html: `<h2>Which fence materials should get their own page?</h2>
<p>Every material you install gets its own questions, and one page per material lets an answer match you to the right one:</p>
<table>
<thead><tr><th>Material</th><th>What homeowners ask AI</th><th>What your page should cover</th></tr></thead>
<tbody>
<tr><td>Wood (cedar, pressure-treated)</td><td>How long will it last? Do I need to stain it?</td><td>Lifespan in your climate, post setting, staining and upkeep</td></tr>
<tr><td>Vinyl</td><td>Will it crack or blow over in wind?</td><td>Grades and wall thickness you use, post reinforcement, colors</td></tr>
<tr><td>Aluminum</td><td>Is it good for a pool?</td><td>Pool code heights, gate hardware, rust resistance</td></tr>
<tr><td>Chain link</td><td>Cheapest way to keep a dog in?</td><td>Heights, coatings, privacy slats, dig guards</td></tr>
<tr><td>Ornamental steel</td><td>Best fence for security and curb appeal?</td><td>Gauges, powder coating, gate automation if you offer it</td></tr>
</tbody>
</table>
<p>Only list what you actually sell. A short, honest page beats a long one padded with materials you'd subcontract out.</p>`,
      },
      {
        before: /^Why doesn't AI recommend my fence company/,
        html: `<h2>Do neighbor and storm questions lead to fence jobs?</h2>
<p>They do, and few fence companies write about them. Homeowners ask AI who pays for a shared fence, which side the "good side" should face, and what to do when a storm or a fallen tree takes out a section. You can't give legal advice on boundary disputes, and you shouldn't. But a short page that explains how you handle shared fences (both neighbors sign off, the line is confirmed first) and storm repairs (matching existing panels, insurance photos if the homeowner is filing a claim) answers the practical part. Those are often the urgent, fast-closing jobs in an otherwise planned trade.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Can ChatGPT tell homeowners if they need a fence permit?", "It can give general guidance, but rules vary by town. A fence company page that explains what you do about permits and HOA approval in the towns you serve gives the answer local, accurate detail to point to."],
      ["What do homeowners ask ChatGPT before hiring a fence company?", "Mostly rules questions: where the property line is, whether the HOA will approve the fence, whether a permit is needed, what a pool fence must have, and who calls 811. Fence companies whose pages answer those for their towns give AI answers more to cite."],
      ["Does the American Fence Association locator help with AI search?", "It can, since it's an outside page that confirms your company, services and area, and homeowners can filter it by project and product. Nobody outside OpenAI and Google knows exactly how much it counts."],
      ["Should my fence company website mention 811?", "Yes. 811 is the free call-before-you-dig service, and its own site lists fence installation as a project that needs a call. Saying you request locates before digging answers a common homeowner worry."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- GARAGE DOOR
  "chatgpt-recommend-garage-door-company": {
    h1: "Does ChatGPT recommend your garage door company? Broken spring, trapped car and \"is this legit\" prompts",
    description: "See if ChatGPT names your garage door company for broken springs and new doors, how to pass \"is this company legit\" questions, and what to fix.",
    lede: "A broken torsion spring at 7 a.m. with the car stuck inside is about as urgent as home repairs get, and more homeowners now ask an AI assistant who to call. Many also ask a second question: is this company legit? This guide covers both, with prompts to test, the proof garage door companies can show, and the listing mistakes that make a real local company look like a lead-generation front.",
    intro: `<div class="callout"><p><strong>Short version:</strong> garage door questions to AI are either urgent (spring snapped, door off track, opener dead) or planned (new door, new opener). Urgent prompts need clear hours, towns and same-day service on your profile and site. Planned prompts need brand and model pages. And because homeowners are often warned about bait-and-switch pricing in this trade, the "is this company legit" prompt matters: a real address or clear service area, one consistent business name, a license where your state requires one, IDA or IDEA credentials, and honest pricing language.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>What do homeowners ask AI when a garage door breaks?</h2>
<p>The urgent questions have a pattern. They usually include the symptom and the time pressure:</p>
<ul>
<li>"Garage door spring snapped and my car is stuck inside. Who can come this morning in [town]?"</li>
<li>"Garage door came off the track, is it safe to use?"</li>
<li>"Opener runs but the door won't move."</li>
<li>"It's below freezing and my garage door won't open all the way."</li>
</ul>
<p>OpenAI says ChatGPT search ${a(OAI_SEARCH, "may use an approximate location")} from the person's IP address, and on iOS and Android may show a map with results. Google's AI features draw on ${a(G_AI, "pages indexed in Search")} and say a Business Profile can help a business appear. So for urgent prompts, the details that give an answer something to work with are the basic ones: your hours, the towns you cover, and a page that plainly says you fix broken springs and off-track doors the same day, if you do.</p>
<p>Planned questions look different: "best insulated garage doors for cold climates," "Clopay or Amarr," "who installs smart garage door openers in [town]." Those reward model and brand pages, and maker locator listings like ${a("https://www.clopaydoor.com/dealer-locator", "Clopay's dealer finder")}.</p>`,
      },
      {
        h2: H.test,
        html: `<h2>Garage door prompts to test, urgent and planned</h2>
<p>Private window, ChatGPT search on, then Gemini and Google's AI Mode. Run each twice.</p>
<table>
<thead><tr><th>Type</th><th>Prompt</th></tr></thead>
<tbody>
<tr><td>Urgent</td><td>"Broken garage door spring in [town], who can fix it today?"</td></tr>
<tr><td>Urgent</td><td>"Garage door stuck closed with my car inside, emergency repair near [zip]"</td></tr>
<tr><td>Planned</td><td>"Who installs new insulated garage doors in [town]?"</td></tr>
<tr><td>Planned</td><td>"Best place to replace a garage door opener in [town]?"</td></tr>
<tr><td>Trust</td><td>"Is [your company] legit? Any complaints about overcharging?"</td></tr>
</tbody>
</table>
<p>The trust prompt is the one to read most carefully. If the answer mixes you up with another company, says it can't confirm where you're located, or surfaces an old complaint with no reply, those are fixable problems.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>How does a garage door company pass the "is this legit" question?</h2>
<p>Homeowners are often advised to check that a garage door company is really local and to get the price before work starts. When they ask an AI to check for them, it can only work from what it finds. Make these easy to find:</p>
<ul>
<li><strong>One business name everywhere.</strong> Multiple brand names, DBAs or tracking numbers across listings look like several companies, or like a call center.</li>
<li><strong>A real location.</strong> If you serve from your shop, show the address; if you're a service-area business, list the towns you actually drive to. Don't create listings at virtual offices.</li>
<li><strong>A license where your state requires one,</strong> such as California's C-61/D-28 doors and gates classification, with a link to the lookup. Many states have no garage door license, and that's fine to say.</li>
<li><strong>Industry credentials:</strong> ${a("https://doors.org/find-a-qualified-professional/", "IDA membership")} (searchable by zip code) and ${a("https://doors.org/idea-accreditation/", "IDEA Dealer Accreditation")}, which has no public list, so show the certificate.</li>
<li><strong>Pricing language you stand behind:</strong> a service call fee stated up front, a written quote before work, and what drives spring and opener prices.</li>
<li><strong>Replies to reviews,</strong> especially any that mention price.</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>Why isn't my garage door company showing up in AI answers?</h2>
<ul>
<li><strong>Your service pages are one page.</strong> "Garage door repair" alone can't answer a spring, a cable, an off-track door and an opener question.</li>
<li><strong>Hours aren't clear.</strong> If you take early-morning or weekend calls, say so on the profile and the site.</li>
<li><strong>The name or phone changed.</strong> Old listings with a former name or phone split your reputation in two.</li>
<li><strong>Your towns aren't written anywhere.</strong> Garage door techs often cover a wide area; name the towns.</li>
<li><strong>No brand pages.</strong> If you sell and service specific door and opener brands, a page for each answers the planned prompts.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a garage door company fix first?</h2>
<ol>
<li>Clean up listings so there's one name, one phone and one set of towns. Start with the ${a("/guides/google-business-profile-for-garage-door-companies", "Google Business Profile")}.</li>
<li>Build separate pages for springs, cables and rollers, off-track doors, openers, and new door installation, each naming your towns and stating same-day availability if you offer it.</li>
<li>Add a trust page: license (where required), IDA or IDEA credentials, insurance, how pricing works, and warranty on parts and labor.</li>
<li>Ask every customer for a ${a("/guides/how-to-get-more-google-reviews-for-garage-door-companies", "Google review")} and reply to all of them. See ${a("/guides/garage-door-reputation-management", "garage door reputation management")} for handling the tough ones.</li>
</ol>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens when AI sends a trapped-car call?</h2>
<p>The homeowner needs to get to work. They'll call the first name and, if nobody answers, the second, within minutes. Cold snaps add a surge: springs break more often in the cold, and everyone calls the same morning. Being named only helps if someone picks up or texts back right away. Our ${a("/guides/garage-door-cold-snap-playbook", "garage door cold snap playbook")} covers the surge and ${a("/guides/after-hours-calls-for-garage-door-companies", "after-hours calls for garage door companies")} covers early mornings and nights.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>When do AI answers catch up?</h2>
<p>No one publishes a timeline. Unblocking OpenAI's search crawler takes effect within about a day, according to OpenAI. Merging duplicate listings, new pages and reviews take weeks to months. Re-run the prompts monthly, and before your first cold month.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>Where TableTurnerr fits for garage door companies</h2>
<p>We're a small, owner-run team doing marketing for home-service businesses. For garage door companies we clean up listings so you look like one real local business, write the spring, opener and new-door pages, build the trust page, and send review requests to your Google page after every job. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. More on our ${a("/marketing/garage-door-repair", "garage door marketing")}, or start with the ${a("/free-google-maps-audit", "free Google Maps audit")}. Nobody can promise a spot in ChatGPT's answers, and we won't.</p>`,
      },
    ],
    insert: [
      {
        before: /^Why isn't my garage door company showing up/,
        html: `<h2>What is an AI-referred garage door call worth?</h2>
<div class="callout"><p><strong>Example, using numbers you should replace:</strong> 10 AI-referred calls a month, 7 booked, at a $400 average repair is $2,800. If 1 of those 10 turns into a new door and opener at $3,000, the month comes to $5,800. Repair customers also come back for the opener or the door later, which a single-month number doesn't capture.</p></div>`,
      },
      {
        after: /^How does a garage door company pass/,
        html: `<h2>How should a garage door company talk about prices online?</h2>
<p>"How much does it cost to fix a broken garage door spring" is one of the trade's most-asked questions, and homeowners who've heard of bait-and-switch pricing ask it before they call anyone. An AI answer will quote whatever it finds. Give it your version:</p>
<ul>
<li><strong>State your service call fee</strong> and whether it's waived if you do the repair.</li>
<li><strong>Explain what moves a spring price:</strong> torsion or extension, one spring or a matched pair, door weight and size, and whether cables or rollers are worn too.</li>
<li><strong>Give a range you really charge</strong> for the common jobs, dated, and keep it current.</li>
<li><strong>Promise a written price before work starts.</strong> Then do it every time.</li>
</ul>
<p>Avoid a teaser price for a "spring special" that almost no real job matches. If reviews later say the bill was several times the advertised price, an AI summary may repeat that.</p>`,
      },
      {
        before: /^What should a garage door company fix first/,
        html: `<h2>Which door and opener brands should get a page?</h2>
<p>Planned buyers ask by brand and by feature: "Clopay or Amarr for an insulated door," "quietest belt-drive opener," "opener with battery backup," "smart opener that works with my phone." If you sell and service specific brands, a short page for each, with the models you stock, installation time, warranty and the towns you serve, answers those questions directly. Add the maker's dealer locator listing where one exists, and keep the name and phone on it identical to your Google profile. Repair-only shops can do the same with a "brands we repair" page.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Should a garage door company post prices online for AI search?", "Posting how you price helps: your service call fee, what changes a spring or opener price, and a dated range for common jobs. AI answers about cost will quote something, and it's better if it's your accurate version."],
      ["How do I get ChatGPT to recommend my company for broken garage door springs?", "Give spring repair its own page that names the towns you serve and says when you can come, keep your Google profile hours accurate, and collect reviews that mention spring jobs. Then test \"broken garage door spring in [town], who can fix it today?\""],
      ["Why does AI say it can't verify my garage door company?", "Usually because your details don't line up online: different names or phones across listings, no clear location or service area, or no outside records like a license, IDA listing or BBB profile. Make them consistent and the answer has something to confirm."],
      ["Do garage door companies need a license to show up in AI answers?", "No. Many states don't license garage door work. Where your state does (California's C-61/D-28, for example), showing the license number with a lookup link gives homeowners and AI tools something to verify."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PAINTING
  "chatgpt-recommend-painting-company": {
    h1: "Does ChatGPT recommend your painting company? Interior, exterior, cabinet and older-home prompts",
    description: "Check whether ChatGPT names your painting company for exteriors, interiors, cabinets and pre-1978 homes, what proof painters can show, and what to write.",
    lede: "\"Best house painters near me\" is only one of the questions homeowners ask AI about painting. They also ask who paints kitchen cabinets, when it's warm enough for exterior work, and whether a painter is lead-safe certified for a 1950s house. Each of those is a separate chance to be named. This guide shows how to test them and what a painting company's site should say so an AI tool can repeat it.",
    intro: `<div class="callout"><p><strong>Short version:</strong> painting jobs split into exteriors (weather-bound, booked ahead), interiors (year-round), cabinets (a specialty many homeowners search for by name) and older homes (where lead-safe certification matters). Each needs its own page with your towns in the text. Proof an AI answer can point to: EPA Lead-Safe Certified Firm status, PCA membership, a state license where required, a written warranty, and reviews that say what you painted.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>Which painting jobs get their own AI questions?</h2>
<p>OpenAI says ChatGPT search ${a(OAI_SEARCH, "ranks results using multiple factors")} and that placement isn't guaranteed. Google's AI features work from ${a(G_AI, "pages indexed in Search")}. Neither publishes how it picks local painters. What we can see is that people ask about painting in distinct ways, and a painter can be visible for one and invisible for the rest:</p>
<table>
<thead><tr><th>Job</th><th>How it's asked</th><th>What gives you a shot at being named</th></tr></thead>
<tbody>
<tr><td>Exterior</td><td>"Who paints house exteriors in [town], and when should I book?"</td><td>An exterior page with siding types you handle (wood, stucco, fiber cement), your prep process and your season</td></tr>
<tr><td>Interior</td><td>"Painters in [town] who can do three bedrooms and a hallway this month?"</td><td>An interior page covering scope, furniture, timelines and how you protect floors</td></tr>
<tr><td>Cabinets</td><td>"Who refinishes or paints kitchen cabinets in [town]?"</td><td>A dedicated cabinet page with method (spray or brush, on-site or in a shop), cure time and photos</td></tr>
<tr><td>Older homes</td><td>"Lead-safe certified painters for a 1940s house in [town]?"</td><td>EPA Lead-Safe Certified Firm status stated on your site, and a page on how you work in pre-1978 homes</td></tr>
<tr><td>Commercial</td><td>"Commercial painters in [town] who work nights?"</td><td>A commercial page with building types and after-hours scheduling, if you offer it</td></tr>
</tbody>
</table>`,
      },
      {
        h2: H.test,
        html: `<h2>Painting prompts to test this month</h2>
<p>Use a private browser window with ChatGPT's web search on, then Gemini and Google's AI Mode. Run each twice.</p>
<ol>
<li>"Who are the best house painters in [town]?"</li>
<li>"Who paints kitchen cabinets in [town]?"</li>
<li>"I want my stucco house repainted this spring in [town]. Who should I get quotes from?"</li>
<li>"Lead-safe painters for an older home in [town]?"</li>
<li>"Is [your company] a good painting company? What do reviews say about cleanup?"</li>
</ol>
<p>Then look at the cited sources. If one competitor keeps getting cited from a cabinet painting page and you don't have one, that's the gap. If an answer describes you as "interior only" or "handyman services," find where that phrase lives online and fix it.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What proof can a painting company show?</h2>
<ul>
<li><strong>EPA Lead-Safe Certified Firm (RRP).</strong> EPA's ${a("https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules", "RRP rule")} covers firms doing renovation, repair and painting projects that disturb lead-based paint in homes built before 1978, and those firms must be EPA- or state-certified. The ${a("https://cdxocsppapps.epa.gov/ocspp-oppt-lead/firm-location-search", "EPA firm search")} is public, though firms certified by a state that runs its own program may not appear there. Say it on your site either way.</li>
<li><strong>${a("https://pcapainted.org/member-directory", "Painting Contractors Association")} membership,</strong> searchable by city, state or zip code.</li>
<li><strong>State license where painters need one,</strong> such as California's C-33, with a lookup link. Many states don't license painters.</li>
<li><strong>Insurance,</strong> stated plainly, with a certificate on request.</li>
<li><strong>A written warranty</strong> in your own terms: what it covers (peeling, blistering), for how long, and what it doesn't.</li>
<li><strong>Paint brands you use,</strong> named. "We use [brand]'s [line] on exteriors" is a concrete fact a homeowner can check and an AI can repeat.</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>What keeps a painting company out of AI answers?</h2>
<ul>
<li><strong>"We do it all" positioning.</strong> A site that lists painting, drywall, pressure washing and handyman work in one paragraph reads as a general handyman, not a painter.</li>
<li><strong>No mention of lead-safe work</strong> in towns full of pre-1978 housing.</li>
<li><strong>Uncaptioned before-and-after photos.</strong> Add the job and the town: "Two-story exterior, fiber cement, Sherwin-Williams Duration, Oak Park."</li>
<li><strong>Seasonal silence.</strong> If your site never says when you book exteriors, you're missing the "when should I paint my house" questions that come months before the job.</li>
<li><strong>Reviews that don't say what you painted.</strong> "Repainted our kitchen cabinets, smooth finish, no brush marks" helps the next cabinet shopper.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a painting company's website say, page by page?</h2>
<table>
<thead><tr><th>Page</th><th>A line an AI tool could quote</th></tr></thead>
<tbody>
<tr><td>Exterior painting</td><td>"We paint wood, stucco and fiber cement homes in [towns], booking exteriors from [month] to [month] when temperatures allow."</td></tr>
<tr><td>Interior painting</td><td>"Interior jobs run year-round. We move and cover furniture, protect floors, and most rooms take a day."</td></tr>
<tr><td>Cabinet painting</td><td>"We spray kitchen cabinet doors in our shop and finish frames on site; plan on [X] days without doors."</td></tr>
<tr><td>Older homes</td><td>"We're an EPA Lead-Safe Certified Firm and follow lead-safe work practices in homes built before 1978."</td></tr>
<tr><td>About</td><td>"Insured, [state] license #[number] where required, PCA member, [X]-year written warranty on labor."</td></tr>
</tbody>
</table>
<p>Fill in only what's true. Then match your ${a("/guides/google-business-profile-for-painters", "Google Business Profile")} services to those pages, and see ${a("/guides/painting-contractor-seo", "SEO for painting contractors")} for the search side of the same work.</p>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens after AI names your painting company?</h2>
<p>Painting customers almost always get more than one quote, and exterior shoppers start asking in late winter. The painter who responds the same day, walks the job quickly and follows up on the estimate tends to win, even against a cheaper bid. Our ${a("/guides/painting-estimate-follow-up", "painting estimate follow-up guide")} lays out the follow-up, and the ${a("/guides/painting-busy-season-playbook", "painting busy season playbook")} covers the spring rush.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>How long does it take AI to notice a painter's changes?</h2>
<p>There's no published answer. OpenAI says robots.txt changes take about 24 hours to register for search. Everything else (new pages, profile edits, reviews) takes longer and varies. Make the changes in winter so they've had time to be picked up before exterior season, and re-run the prompts monthly.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps painting companies</h2>
<p>We're a small, owner-run marketing team for home-service businesses. For painters we write the exterior, interior, cabinet and older-home pages, match your listings, caption your project photos and send review requests to your Google page after each job. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. See our ${a("/marketing/painting", "marketing for painting companies")}, or start with the ${a("/free-google-maps-audit", "free Google Maps audit")}. A mention in ChatGPT can't be guaranteed by anyone, and we don't try.</p>`,
      },
    ],
    insert: [
      {
        before: /^What happens after AI names your painting company/,
        html: `<h2>What do commercial clients ask AI about painters?</h2>
<p>Property managers, office managers and HOA boards ask different questions: "commercial painters in [town] who can work weekends," "who repaints apartment units between tenants," "painting contractor for an HOA's exterior repaint." The answers need facts a homeowner page never gives: insurance limits and certificates, crew size, after-hours scheduling, how you keep a business or building running during the job, and buildings you've painted. If you do commercial work, give it its own page with those details and the towns you cover. Unit-turnover painting in particular is steady, repeat work that most residential painters never mention online.</p>`,
      },
      {
        before: /^What keeps a painting company out of AI answers/,
        html: `<h2>What is a painting job from an AI answer worth?</h2>
<div class="callout"><p><strong>Example, assumptions stated:</strong> 4 AI-referred estimate requests a month, a 35% close rate and a $5,500 average exterior comes to about 1.4 jobs and $7,700 a month in season. Interior and cabinet jobs are smaller but run year-round. Ask every new lead how they found you and log "AI assistant" when it applies, so the real number replaces this one.</p></div>`,
      },
      {
        after: /^What should a painting company's website say/,
        html: `<h2>Do color and product questions lead homeowners to painters?</h2>
<p>Often. Long before they want a quote, homeowners ask AI things like "best white for a north-facing living room," "how many coats on new drywall," or "flat or eggshell for a hallway." The answers are general, but the follow-up is local: "who can paint this in [town]?" A painter with a color consultation page, a short write-up of the products you use and why, and photos of real rooms in local homes gives that follow-up something specific to cite.</p>
<p>HOA neighborhoods are a related opening. Many HOAs require approval of exterior colors from a set palette. If you've painted in those neighborhoods, a page or project note that says so ("we've painted homes in [subdivision] and can help with the color approval request") answers a question a lot of homeowners have before they even think about who to hire.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Do painters need separate pages for interior and exterior work?", "Yes. People ask about them differently and at different times of year. Separate pages with your towns, process and season let an AI answer match you to each kind of question."],
      ["Does EPA lead-safe certification help a painter show up in AI answers?", "It gives homeowners with older houses, and the AI tools they ask, a specific, checkable reason to name you. EPA's rule requires firms whose painting projects disturb lead-based paint in pre-1978 homes to be EPA- or state-certified, and EPA's firm search is public. State it clearly on your site."],
      ["How do I get ChatGPT to recommend me for cabinet painting?", "Give cabinet painting its own page with your method, timeline, towns and photos, and ask cabinet customers for Google reviews that mention the job. Then test \"who paints kitchen cabinets in [town]\"."],
      ["When do homeowners ask AI about exterior painting?", "Often months before the job, in late winter and early spring, with questions like when it's warm enough to paint and how far ahead to book. A page that answers those for your climate puts you in front of them early."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },

  // ---------------------------------------------------------------- PEST CONTROL
  "chatgpt-recommend-pest-control-company": {
    h1: "Does ChatGPT recommend your pest control company? Emergency, plan and termite inspection prompts",
    description: "Find out if ChatGPT names your pest control company for wasps, mice, bed bugs, quarterly plans and termite inspections, and why national brands get named.",
    lede: "Pest control gets three very different questions from AI users: \"there's a wasp nest by my front door, who can come today,\" \"is a quarterly pest plan worth it,\" and \"who does termite inspections for a home sale.\" National brands often show up in all three. This guide shows how a local company can show up too, with prompts to test, the license and inspection details AI answers can cite, and what your service pages should say.",
    intro: `<div class="callout"><p><strong>Short version:</strong> pest control prompts fall into one-time emergencies (wasps, mice, bed bugs), recurring plans, and termite or wood-destroying insect inspections, often tied to a home sale. National brands have huge web footprints, so a local company needs to be specific: pages by pest and by season with your towns in the text, your state license number with a lookup link, what you apply and how you handle pets and kids, and for inspections, the report forms your state uses. Test all three prompt types below.</p></div>`,
    replace: [
      {
        h2: H.pick,
        html: `<h2>Why does AI keep naming the national pest control brands?</h2>
<p>National companies have thousands of pages, location listings in nearly every town, and years of reviews. OpenAI says ChatGPT search ${a(OAI_SEARCH, "ranks results using multiple factors")} and doesn't guarantee placement, and Google's AI features draw on ${a(G_AI, "the same index as Search")}. A big footprint gives any search-based answer a lot to find. A local company can't match that volume, but it can be more specific about its towns, its pests and its people than a national chain's location page usually is.</p>
<p>The three prompt types lean on different proof:</p>
<table>
<thead><tr><th>Prompt type</th><th>Example</th><th>What helps a local company get named</th></tr></thead>
<tbody>
<tr><td>One-time emergency</td><td>"Wasp nest by my front door in [town], who can remove it today?"</td><td>Same-day service stated on profile and site, a page for that pest, reviews that mention quick visits</td></tr>
<tr><td>Recurring plan</td><td>"Is quarterly pest control worth it in [town]? Who offers it?"</td><td>A plan page: visits per year, what's covered, re-service policy, which pests are extra</td></tr>
<tr><td>Termite or real estate</td><td>"Who does termite inspections for a home sale in [town]?"</td><td>A WDI/WDO inspection page that names the report you issue, turnaround time, and that you work with agents and lenders</td></tr>
</tbody>
</table>`,
      },
      {
        h2: H.test,
        html: `<h2>Pest control prompts to test, by season</h2>
<p>Run these in a private ChatGPT window with web search on, then Gemini and Google's AI Mode, twice each:</p>
<ul>
<li><strong>Spring:</strong> "Flying ants or termite swarmers in my house in [town]. Who should I call?"</li>
<li><strong>Summer:</strong> "Wasp or hornet nest removal in [town] today?"</li>
<li><strong>Fall:</strong> "Mice in the walls now that it's cold. Who does rodent exclusion in [town]?"</li>
<li><strong>Any time:</strong> "Bed bug treatment in [town], who's good and what does it involve?"</li>
<li><strong>Real estate:</strong> "Termite inspection for a home sale in [town], fast turnaround?"</li>
<li><strong>Vetting:</strong> "Is [your company] licensed? Is their treatment safe for pets?"</li>
</ul>
<p>The season matters because the questions change. Run the spring and summer set in late winter, and the rodent set in late summer, so there's time to add what's missing.</p>`,
      },
      {
        h2: H.worth,
        html: `<h2>What inspection details should a pest control site spell out?</h2>
<p>Termite and wood-destroying insect inspections for home sales are steady, referral-driven work, and agents and buyers ask AI about them. Spell out the specifics:</p>
<ul>
<li><strong>Which report you issue.</strong> The NPMA-33 is the standard wood-destroying insect report in much of the country, but some states use their own form. In California, for example, the Structural Pest Control Board says ${a("https://www.pestboard.ca.gov/forms/faq_npma33.pdf", "its WDO Report (form 43M-41) supersedes the NPMA-33")}, which can only be attached to it. Name the form your state uses.</li>
<li><strong>Turnaround.</strong> How fast you can inspect and deliver the report, since closings have deadlines.</li>
<li><strong>What happens if you find activity:</strong> treatment options and whether you quote on the spot.</li>
<li><strong>Who you work with:</strong> buyers, sellers, agents, lenders.</li>
</ul>`,
      },
      {
        h2: H.why,
        html: `<h2>What makes a local pest control company hard for AI to recommend?</h2>
<ul>
<li><strong>One "pest control services" page.</strong> It can't answer a wasp question, a termite question and a bed bug question at once.</li>
<li><strong>No license number online.</strong> Most states license pest control businesses and applicators, often through the agriculture department (Florida's is searchable through ${a("https://aessearch.fdacs.gov/companysearchr.asp", "FDACS")}). An answer to "is this company licensed" can only confirm what it finds.</li>
<li><strong>Silence on safety.</strong> "Is it safe for my dog?" is one of the most common questions. If your site doesn't say what you apply and how long to keep pets off treated areas, the answer comes from someone else's page.</li>
<li><strong>Plan terms hidden until the sales call.</strong> Visit frequency, covered pests and free re-service between visits are what plan shoppers compare.</li>
<li><strong>No outside records.</strong> ${a("https://www.pestworld.org/find-a-pest-control-professional/", "NPMA's consumer directory")} and ${a("https://www.qualitypro.org/find-a-pro/", "QualityPro")} (which says fewer than 3% of US pest control companies have earned it) are outside pages that confirm who you are, if you qualify.</li>
</ul>`,
      },
      {
        h2: H.fix,
        html: `<h2>What should a pest control company fix first?</h2>
<ol>
<li><strong>Pages by pest:</strong> ants, termites, rodents, bed bugs, wasps and stinging insects, mosquitoes, whatever you treat, each naming your towns and the season it peaks locally.</li>
<li><strong>A plan page</strong> with the real terms.</li>
<li><strong>A safety page:</strong> what you apply, label directions you follow, and practical advice for pets, kids and gardens.</li>
<li><strong>Your license</strong> on every page with a lookup link.</li>
<li><strong>A matched Google profile</strong> with every service listed (${a("/guides/google-business-profile-for-pest-control", "checklist")}) and steady ${a("/guides/how-to-get-more-google-reviews-for-pest-control", "Google reviews")} that mention the pest and the town.</li>
</ol>`,
      },
      {
        h2: H.after,
        html: `<h2>What happens after AI names a pest control company?</h2>
<p>The emergency caller with wasps by the door or a mouse in the kitchen calls whoever answers first. The plan shopper may want to book online at 10 p.m. without talking to anyone. Cover both: answer or text back fast during the day, and give people a way to book after hours. See ${a("/guides/pest-control-online-booking", "online booking for pest control")} and ${a("/guides/after-hours-calls-for-pest-control-companies", "after-hours calls for pest control companies")}.</p>`,
      },
      {
        h2: H.long,
        html: `<h2>How often should a pest control company re-test AI answers?</h2>
<p>Once a season, since the questions change with the pests. Nobody publishes how fast AI answers pick up changes. If your robots.txt was blocking OpenAI's crawler, OpenAI says it takes about 24 hours to adjust after you fix it; pages and reviews take much longer. Our ${a("/guides/pest-control-spring-rush-playbook", "pest control spring rush playbook")} covers getting ready before swarm season.</p>`,
      },
      {
        h2: H.fit,
        html: `<h2>How TableTurnerr helps pest control companies</h2>
<p>We're a small, owner-run team doing marketing for home-service businesses. For pest control companies we write pages by pest and season, the plan, safety and inspection pages, keep your listings consistent and send review requests to your Google page after service visits. That's our ${a(AEO, "AI search optimization")} service, for {{PRICE:aeo}}. See our full ${a("/marketing/pest-control", "pest control marketing")}, or begin with the ${a("/free-google-maps-audit", "free Google Maps audit")}. No one can guarantee you'll be named by ChatGPT, and we won't claim to.</p>`,
      },
    ],
    insert: [
      {
        before: /^What makes a local pest control company hard/,
        html: `<h2>Why is one AI-referred pest customer worth more than one visit?</h2>
<div class="callout"><p><strong>Example, with assumptions you should change:</strong> a homeowner finds you through an AI answer for a one-time ant treatment at $200, then signs up for a quarterly plan at $120 a visit and stays three years. That's $200 plus 12 visits at $120, or $1,640 from one answer. Recurring plans are why being named matters more in pest control than the first ticket suggests.</p></div>`,
      },
      {
        after: /^What should a pest control company fix first/,
        html: `<h2>How should a pest control company describe treatment safety?</h2>
<p>This is where pest control pages need the most care. Homeowners ask AI "is pest control safe for my cat?" and an answer may quote your page word for word. Federal labeling rules treat safety claims on pesticide labels as misleading, naming words like ${a("https://www.law.cornell.edu/cfr/text/40/156.10", "\"safe,\" \"harmless\" and \"nontoxic to humans and pets\"")}, even with "when used as directed" added. Your state pest control regulator may have its own advertising rules too, so check them before you use those words anywhere.</p>
<p>What you can say, and what actually helps the homeowner:</p>
<ul>
<li>Which products or product types you use for which pests, and that you apply them according to the label.</li>
<li>How long to keep kids and pets off treated areas, or out of treated rooms, per the label.</li>
<li>What you do differently in homes with pets, fish tanks, gardens or a family member with sensitivities.</li>
<li>Non-chemical steps you take: sealing entry points, exclusion, traps, sanitation advice.</li>
</ul>
<p>Specific and accurate beats reassuring and vague, for the homeowner and for any AI tool repeating your words.</p>`,
      },
    ],
    dropFaq: ALL_OLD_FAQ,
    faq: [
      ["Can I say my pest control treatments are safe for pets?", "Be careful. Federal labeling rules treat words like \"safe\" and \"nontoxic to humans and pets\" as misleading safety claims on pesticide labels, and states may have their own advertising rules. Say what you apply, that you follow the label, and how long pets should stay off treated areas."],
      ["Why does ChatGPT recommend Orkin or Terminix instead of my pest control company?", "National brands have far more pages, listings and reviews for an AI search to find. A local company can't match the volume, but it can be more specific: pages by pest and town, a license number with a lookup link, clear plan terms and recent local reviews."],
      ["How do I show up when people ask AI about termite inspections for a home sale?", "Publish an inspection page that names the report form your state uses (often the NPMA-33; California uses its own WDO Report), your turnaround time, and that you work with agents and lenders. Then test \"termite inspection for a home sale in [town]\"."],
    ],
    updated: "2026-12-05",
    addMinutes: 0,
  },
};

export const comboUpgrades = {};
