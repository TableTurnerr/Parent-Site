// Trade + service pages: google-business-profile for fence companies, tree service and remodelers.
// Same shape and rules as combos.mjs / combos3.mjs. Never type a TableTurnerr price: use {{PRICE:<key>}} tokens.
// GBP category names are Google's own; where unsure we say "the closest category Google offers".
export const combos = [
  // ------------------------------------------------------------------ FENCE COMPANIES
  {
    trade: 'fence-companies', service: 'google-business-profile',
    title: `Google Business Profile for Fence Companies`,
    description: `Google Business Profile management for fence companies: Fence contractor category, every material listed, install photos, seasonal posts and replies.`,
    h1: `Google Business Profile management for fence companies`,
    lede: `Fence buyers compare three or four companies on the map before they ask for an estimate, and they judge you mostly on photos and reviews. We set your profile up so it shows the materials you install, in the towns you cover, and keep it active all season.`,
    why: `<p>A fence company's Google Business Profile is what puts you on the map when a homeowner searches "fence company near me", "privacy fence installers" or "vinyl fence cost". We manage it for {{PRICE:gbp}}: the right categories, every material and job type listed as a service, your real service area, install photos every month, posts timed to your season and a reply to every review. You own the profile. We're added as a manager.</p>
<p>Fence buyers search by material and by job. Spring brings "cedar fence installation" and "fence replacement". Summer brings "pool fence installation" and "dog fence". After a windstorm it's "fence repair near me" and "fence post replacement". Google ranks map results on relevance, distance and prominence, and most fence profiles lose on relevance: one category, no services, and nothing that tells Google you build aluminum pool fencing or hang custom gates.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a fence company</th></tr></thead><tbody>
<tr><td>Primary category</td><td>Fence contractor</td></tr>
<tr><td>Secondary categories</td><td>Only work you really do, such as Deck builder. Fence supply store describes a store, so it fits only if you run a yard that sells to the public.</td></tr>
<tr><td>Services</td><td>Wood and cedar privacy, vinyl, chain link, aluminum and ornamental, pool fencing, gates, repairs, old fence removal, commercial fencing</td></tr>
<tr><td>Service area</td><td>The towns your crews actually drive to, with the address hidden, since customers don't come to you</td></tr>
<tr><td>Photos</td><td>Finished runs by material, before and after replacements, gates, crews setting posts, your trucks and trailers</td></tr>
<tr><td>Posts</td><td>Book-early posts in late winter, pool fencing before summer, repair posts after high winds</td></tr>
</tbody></table>
<p>Photos do most of the selling. A homeowner choosing between fence companies wants to see a cedar privacy fence or a black aluminum run in a yard like theirs, with the slope handled and the gate hanging straight. The questions buyers ask (do you handle HOA approval, do you call 811 before digging, do you haul the old fence away) go into your description and services, because Google is replacing the old Q&amp;A section on Maps with an <a href="/guides/google-ask-maps-ai-mode-local-business">AI feature that answers from your profile</a>. Reviews that name the material and the town tell buyers and Google what you build and where, and our <a href="/marketing/fence-companies/review-generation">review service for fence companies</a> asks for them after every job. The full plan is on our <a href="/marketing/fence-companies">fence company marketing page</a>.</p>`,
    tactics: [
      [`Categories that match the work`, `Fence contractor as primary, with a secondary only for real work like decks. Gates, repairs and pool fencing go in the services list, each with a short description.`],
      [`Service area, not a storefront`, `Your address hidden and the towns your crews cover listed instead, which is how Google expects a fence company without a public yard to appear.`],
      [`Install photos every month`, `Before and after shots of replacements, finished runs by material, gates and crews on the job. Busy-season photos keep the profile looking active through the slow winter months.`],
      [`Posts timed to the fence season`, `Late-winter posts to book spring installs early, pool fence posts before summer, and repair posts after storms knock sections down.`],
      [`Every review answered`, `Replies in your voice, including to the homeowner upset about a delayed start or a gate that sagged. Buyers read the replies to see how you handle problems.`],
      [`Verification and suspensions first`, `New, unverified or suspended profiles get sorted before anything else, since nothing counts until the profile is live.`],
    ],
    faq: [
      [`What category should a fence company use on Google?`, `Fence contractor is the primary for almost every residential and commercial fence company. Add a secondary only for work that's a real part of the business, like Deck builder. Google asks for the fewest categories that describe what you are, so more isn't better. Our <a href="/guides/google-business-profile-categories">category guide</a> explains how to choose, and if decks are a big part of your work, see <a href="/marketing/deck-builders/google-business-profile">profiles for deck builders</a>.`],
      [`Our fence company's profile isn't verified. Can you help?`, `Yes. Get verified for free in under 3 days: call us and we go through your profile and Google's verification steps with you on a free call. Google decides which methods you're offered (postcard, phone or text, email, a video recording or a live video call) and makes the final decision, so no one can promise the result. Cooling Comfort, an HVAC company, was <a href="/results/cooling-comfort">verified 3 days after one free call</a>. Our <a href="/guides/how-to-verify-google-business-profile">verification guide</a> walks through each method.`],
      [`Should I show my yard address on my profile?`, `Only if customers come there during posted hours, like a material yard that sells to the public. Most fence companies hide the address and list a service area instead. Our <a href="/guides/google-business-profile-service-area">service area guide</a> shows how to set it up.`],
      [`How do I show up for "fence company near me" in towns farther out?`, `Distance is part of how Google ranks, so you'll always be strongest near your base. List the towns you really serve, post photos from jobs there and ask those customers for reviews. Pages on your website for those towns help too.`],
      [`How much does Google Business Profile management cost?`, `Ours is {{PRICE:gbp}}, month to month, and you stay the owner of the profile.`],
    ],
  },

  // ------------------------------------------------------------------ TREE SERVICE
  {
    trade: 'tree-service', service: 'google-business-profile',
    title: `Google Business Profile for Tree Service`,
    description: `Google Business Profile management for tree service companies: Tree service category, removal and storm work listed, crew photos, posts and replies.`,
    h1: `Google Business Profile management for tree service companies`,
    lede: `When a limb comes down on a roof, the homeowner searches Google Maps and calls one of the first three tree companies they see. We set your profile up to show you're insured, careful and ready, and keep it that way between storms.`,
    why: `<p>For a tree service, the Google Business Profile is how you get the call when a homeowner searches "tree removal near me", "stump grinding near me" or, the morning after a windstorm, "emergency tree removal". We manage it for {{PRICE:gbp}}: categories, every service listed, your real service area, crew and equipment photos, posts and a reply to every review. You own the profile, we manage it.</p>
<p>Tree work buyers worry about three things: will you damage the house, are you insured, and what will it cost. Your profile can answer the first two before they call. Photos of a climber roping down limbs over a roof, a bucket truck or crane set up in a tight backyard, and a raked, blown-off lawn when you leave say more than "fully insured" in the description, though that line belongs there too.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a tree service</th></tr></thead><tbody>
<tr><td>Primary category</td><td>Tree service</td></tr>
<tr><td>Secondary categories</td><td>The closest arborist category Google offers if a certified arborist is on staff, Firewood supplier only if you sell firewood</td></tr>
<tr><td>Services</td><td>Tree removal, trimming and pruning, stump grinding, emergency and storm work, crane removals, hazard tree checks, cabling and bracing, lot clearing, haul-away</td></tr>
<tr><td>Service area</td><td>The towns and counties you work in, with the yard address hidden</td></tr>
<tr><td>Hours</td><td>Emergency hours only if someone actually answers the phone at night</td></tr>
<tr><td>Photos</td><td>Before and after removals, crews in gear, bucket truck, chipper, stump grinder, cleaned-up yards</td></tr>
<tr><td>Posts</td><td>Storm work after high winds, dormant-season pruning in winter, dead and leaning tree checks before storm season</td></tr>
</tbody></table>
<p>Callers ask the same things every week: do you grind the stump, do you leave the wood or haul it, do I need a permit for this tree, do you carry liability and workers' comp. We put those answers in your description, services and posts, because Google is replacing the old Q&amp;A section on Maps with an <a href="/guides/google-ask-maps-ai-mode-local-business">AI feature that answers from your profile</a>. Reviews that mention cleanup and care do the rest: our <a href="/marketing/tree-service/review-generation">review service for tree companies</a> asks every customer once the job is done. Storm surges also mean more calls than one person can answer, which is where <a href="/marketing/tree-service/missed-call-text-back">missed-call text-back</a> helps. The full plan is on our <a href="/marketing/tree-service">tree service marketing page</a>.</p>`,
    tactics: [
      [`Categories and services`, `Tree service as primary, an arborist category only if you have one on staff, and every job type listed as its own service so you can match "stump grinding" or "crane tree removal" searches.`],
      [`A storm-ready profile`, `Honest hours, a phone that matches the one your crew answers, and an emergency post ready to publish the morning after high winds.`],
      [`Photos that show care, not just big trees`, `Rigging over roofs, mats or plywood protecting the lawn, and the cleaned-up yard afterward. That's what a nervous homeowner wants to see.`],
      [`Service area, not a yard address`, `Your chipper and log yard isn't a place customers visit, so the address stays hidden and your real towns and counties are listed.`],
      [`Credentials in plain view`, `Insurance, and ISA certification if your arborists hold it, stated in the description, so buyers and Google's AI answers both see it.`],
      [`Every review answered`, `Replies in your voice, including to the customer upset about ruts in the lawn or a missed stump. How you handle it is what the next buyer reads.`],
    ],
    faq: [
      [`What Google category should a tree service use?`, `Tree service is the primary for almost every tree company. Add a secondary only for real work, like an arborist category if you have a certified arborist, or Firewood supplier if you sell firewood. Stump grinding and land clearing go in the services list. Our <a href="/guides/google-business-profile-categories">category guide</a> explains how to choose.`],
      [`How do I show up for "emergency tree removal" after a storm?`, `List emergency and storm work as a service, keep your hours honest, post when a storm hits your area, and make sure calls get answered. A profile that sends callers to voicemail loses the job to the next company on the map. Our <a href="/guides/tree-service-seo">tree service SEO guide</a> covers the rest.`],
      [`Our tree company's profile is stuck unverified. Can you help?`, `Yes. Get verified for free in under 3 days: call us and we go through your profile and Google's verification steps with you on a free call. Google decides which methods you're offered (postcard, phone or text, email, a video recording or a live video call) and makes the final decision. Cooling Comfort, an HVAC company, was <a href="/results/cooling-comfort">verified 3 days after one free call</a>. For a video check, have your truck, equipment and tools ready to film. Our <a href="/guides/how-to-verify-google-business-profile">verification guide</a> walks through each method.`],
      [`Where should I mention our insurance?`, `In your profile description, in posts about bigger removals and on your website. Homeowners hiring tree work look for it, and it sets you apart from uninsured crews who undercut on price.`],
      [`How much does Google Business Profile management cost?`, `Ours is {{PRICE:gbp}}, month to month, and you stay the owner of the profile.`],
    ],
  },

  // ------------------------------------------------------------------ REMODELING
  {
    trade: 'remodeling', service: 'google-business-profile',
    title: `Google Business Profile for Remodelers`,
    description: `Google Business Profile management for remodelers: Remodeler and kitchen or bath categories, project photos, every service listed, posts and replies.`,
    h1: `Google Business Profile management for remodeling contractors`,
    lede: `Before a homeowner books a consultation for a kitchen or bath, they scroll your Google photos and read your reviews. We set your profile up project by project, so it works like a portfolio and shows up for the remodels you want more of.`,
    why: `<p>For a remodeler, the Google Business Profile is often the first portfolio a homeowner sees. They search "kitchen remodel near me", "bathroom remodel contractor" or "basement finishing", scroll your photos, read reviews and decide whether you're worth a consultation. We manage it for {{PRICE:gbp}}: categories, a service for each project type, your service area, project photos every month, posts and a reply to every review. You own the profile, we manage it.</p>
<p>Remodeling searches are project-based, and Google matches them on relevance, distance and prominence. A profile with one category and a gallery of unlabeled kitchens tells Google little. The fix is categories that match your main project types, a service for each one, and photos uploaded project by project.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a remodeler</th></tr></thead><tbody>
<tr><td>Primary category</td><td>Remodeler, or Kitchen remodeler or Bathroom remodeler if one room is most of your work</td></tr>
<tr><td>Secondary categories</td><td>Kitchen remodeler, Bathroom remodeler or General contractor, only where they describe real work</td></tr>
<tr><td>Services</td><td>Kitchen remodels, bathroom remodels, tub-to-shower conversions, basement finishing, additions, whole-home renovations, aging-in-place updates, cabinet refacing</td></tr>
<tr><td>Address</td><td>Hidden, with a service area, unless you have a showroom or design center staffed during posted hours</td></tr>
<tr><td>Photos</td><td>Before, during and after for each project, finished rooms in daylight, crews on demo and tile, clean job sites</td></tr>
<tr><td>Posts</td><td>A finished project each month, winter planning posts for spring starts, book-now posts for work done before the holidays</td></tr>
</tbody></table>
<p>Remodeling has a long buying cycle. Homeowners plan in winter, start in spring and want kitchens finished before family visits in November. Along the way they ask the same questions: do you pull permits, do you have a designer, how long does a bathroom take, will we have a working kitchen during the job. We put those answers in your description, services and posts, because Google is replacing the old Q&amp;A section on Maps with an <a href="/guides/google-ask-maps-ai-mode-local-business">AI feature that answers from your profile</a>. You finish fewer jobs a year than a plumber, so every detailed review counts: our <a href="/marketing/remodeling/review-generation">review service for remodelers</a> asks at the final walkthrough. The full plan is on our <a href="/marketing/remodeling">remodeling marketing page</a>.</p>`,
    tactics: [
      [`Categories by project type`, `Remodeler, Kitchen remodeler or Bathroom remodeler as primary depending on your mix, with a secondary only for work you really sell.`],
      [`One service per project`, `Kitchens, baths, basements, additions and aging-in-place work each listed with a short description, so you can match the specific remodel being searched.`],
      [`Before, during and after photos`, `The during shots matter: framing, waterproofing behind the tile and tidy cabinet installs show the workmanship that's hidden once the room is done.`],
      [`Showroom or service area`, `If customers visit a staffed showroom, the address can show. If you meet them at their house, it stays hidden and your service area is listed instead.`],
      [`Posts that follow the planning calendar`, `Planning posts in winter, finished-project posts through the building season, and a booking deadline for work done before the holidays.`],
      [`Every review answered`, `Remodel reviews are often long and detailed. Replies that mention the room and thank the homeowner show the next buyer you remember the job.`],
    ],
    faq: [
      [`Should a remodeler use Remodeler or General contractor as the primary category?`, `If most of your work is kitchens, baths and other remodels, Remodeler, Kitchen remodeler or Bathroom remodeler fits better than General contractor. Pick the one that matches the work you want most, and add others only where they describe real work. Our <a href="/guides/google-business-profile-categories">category guide</a> explains how to choose.`],
      [`Can we show our showroom address on Google?`, `Yes, if it's staffed and open to customers during the hours you post. If you meet clients only at their homes, hide the address and list your service area. Our <a href="/guides/google-business-profile-service-area">service area guide</a> covers both setups.`],
      [`Our remodeling company's profile won't verify. Can you help?`, `Yes. Get verified for free in under 3 days: call us and we go through your profile and Google's verification steps with you on a free call. Google decides which methods you're offered (postcard, phone or text, email, a video recording or a live video call) and makes the final decision. Cooling Comfort, an HVAC company, was <a href="/results/cooling-comfort">verified 3 days after one free call</a>. Our <a href="/guides/how-to-verify-google-business-profile">verification guide</a> walks through each method.`],
      [`Can we use our photographer's project photos?`, `Yes, as long as they show your own finished work and you have the rights to use them. Mix them with phone photos from before and during the job. Leave out design renderings and manufacturer images, which aren't your work. See <a href="/guides/google-business-profile-photos-and-posts">our photos and posts guide</a>.`],
      [`How much does Google Business Profile management cost?`, `Ours is {{PRICE:gbp}}, month to month, and you stay the owner of the profile.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
