// Trade + service pages: Google Business Profile management for pressure washing, holiday lighting and painting.
// Same shape and rules as combos.mjs. No invented stats or clients. GBP categories are Google's own names; where a
// category may not exist (Christmas lights), the copy says "the closest category Google offers". Never type a price:
// use {{PRICE:gbp}}. Verification offer wording is fixed: "Get verified for free in under 3 days" (Google decides).
export const combos = [
  // ------------------------------------------------------------------ PRESSURE WASHING
  {
    trade: 'pressure-washing', service: 'google-business-profile',
    title: 'Google Business Profile for Pressure Washing',
    description: 'Google Business Profile management for pressure washing companies: the right category, a service for each surface, weekly before/after photos and posts.',
    h1: 'Google Business Profile management for pressure washing companies',
    lede: `Homeowners pick a pressure washer by scrolling photos on Google Maps. We set your profile up so it shows for house washing, roof cleaning and driveway searches near you, and keep it full of your own before-and-after shots.`,
    why: `<p>A pressure washing company's Google Business Profile is where most local jobs start. Someone searches "pressure washing near me", "house washing" or "driveway cleaning near me", looks at the three companies on the map, scrolls the photos and calls one. We set your profile up for those searches and keep it active for {{PRICE:gbp}}, month to month. You own the profile; we manage it.</p>
<p>Most pressure washing profiles lose on relevance. They have one category and nothing else, so Google has little reason to show them for "soft wash roof cleaning" or "paver cleaning and sealing". Pressure washing service is Google's category for the trade and the right primary for most operators. A second category goes on only if it is a real part of your business, such as Window cleaning service or Gutter cleaning service. Every surface you clean goes in the services list with a line on method, because homeowners worry about their plants, their paint and their shingles, and "soft washed, low pressure" next to roofs and siding answers that before they call.</p>
<p>The dirt has a calendar too. Spring brings pollen, green algae on shady walls and black streaks on roofs. Early summer is decks, fences and patios. Fall brings house washes before the holidays and gutter brightening. Posts and photos follow that order, so the profile talks about what people are searching for that month.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a pressure washing company</th></tr></thead><tbody>
<tr><td>Primary category</td><td>Pressure washing service</td></tr>
<tr><td>Secondary categories</td><td>Only work you really sell, such as Window cleaning service or Gutter cleaning service</td></tr>
<tr><td>Services</td><td>House washing, roof soft washing, driveways and concrete, decks and fences, pavers, gutter brightening, commercial</td></tr>
<tr><td>Service area</td><td>Up to 20 towns or ZIP codes you drive the rig to, home address hidden</td></tr>
<tr><td>Photos</td><td>Before/after pairs from your own jobs, your truck or trailer, the crew at work</td></tr>
<tr><td>Posts</td><td>Spring house and roof washing, summer decks and fences, fall pre-holiday cleanups</td></tr>
<tr><td>Reviews</td><td>A request after every job, and a reply to every review</td></tr>
</tbody></table>
<p>Reviews do the rest. A review that mentions the driveway, the roof or how the crew handled the flower beds sells the next job better than anything we could write, so pair the profile with <a href="/marketing/pressure-washing/review-generation">review requests after every wash</a>. The wider plan is on our <a href="/marketing/pressure-washing">pressure washing marketing</a> page.</p>`,
    tactics: [
      ['A service for every surface', 'House washing, roof soft washing, driveways and sidewalks, decks, fences, pavers, gutter brightening and commercial work, each with a short description that says whether you soft wash or pressure wash it.'],
      ['Before/after photos every week', 'Matched pairs taken from the same spot on your phone at the job. Concrete and roofs show the difference best. No stock photos and no filters that make the result look better than it was.'],
      ['Posts that follow the season', 'Spring pollen and algae, summer decks and fences, fall house washes before guests arrive. If you hang holiday lights in winter, that post goes up in early fall.'],
      ['Questions answered before the call', 'Do you need my water? Is it safe for my plants and pets? Do I need to be home? Will it damage my siding? Answered on the profile where Google still shows Q&A, and in your description and on your website.'],
      ['A service area you really cover', 'The towns you will drive the rig to, with your home address hidden, as Google asks of service-area businesses.'],
      ['Commercial work listed on its own', 'Storefronts, drive-thrus, dumpster pads and HOA common areas go in as commercial services with their own photos, if you want that work.'],
    ],
    faq: [
      ['What Google category should a pressure washing company use?', `Pressure washing service, for most companies. Add a second category only for work you really sell, like Window cleaning service. Everything else goes in the services list. More in our <a href="/guides/google-business-profile-categories">guide to choosing categories</a>.`],
      ['Our profile is stuck unverified. Can you help?', `Yes. Get verified for free in under 3 days: call us and we go through Google's verification steps with you on a free call. Service-area businesses may be asked for a video, and your rig, trailer and branded truck make good proof. Google makes the final decision, so we can't promise the outcome, but <a href="/results/cooling-comfort">Cooling Comfort</a> had been stuck for months and was verified 3 days after that call. The steps are in our <a href="/guides/how-to-verify-google-business-profile">verification guide</a>.`],
      ['Should before/after photos be one image or two?', `Either works. A side-by-side image reads well on a phone; two photos from the same spot look natural in the gallery. What matters is that they are your real jobs. See <a href="/guides/google-business-profile-photos-and-posts">photos and posts that work</a>.`],
      ['Is the profile worth managing in the off-season?', `If you work part of it, yes. Posts slow down, reviews from late jobs keep coming in, and spring posts go up before the first warm weekend, when searches pick up again. If you hang lights in winter, see <a href="/marketing/holiday-lighting/google-business-profile">holiday lighting profiles</a>.`],
      ['How much does Google Business Profile management cost for a pressure washing company?', `It costs {{PRICE:gbp}}, month to month with no contract. You stay the owner of the profile and we are added as a manager. Details on our <a href="/services/google-business-profile">Google Business Profile service</a> page.`],
    ],
  },

  // ------------------------------------------------------------------ HOLIDAY LIGHTING
  {
    trade: 'holiday-lighting', service: 'google-business-profile',
    title: 'Google Business Profile for Holiday Lighting',
    description: 'Google Business Profile for Christmas light installers: categories, services, night photos and posts timed so your profile is ready before booking season.',
    h1: 'Google Business Profile management for holiday lighting installers',
    lede: `Homeowners start looking for Christmas light installers in early fall, and the best install dates go first. Your Google profile has to be verified, complete and full of night photos before then, not after Thanksgiving.`,
    why: `<p>A holiday lighting installer's Google Business Profile has a short window to do its job. Searches like "christmas light installation near me" and "professional christmas light installers" start in early fall, and the homeowners who plan ahead take the early install dates. We set the profile up in summer, keep it active through the season and manage it for {{PRICE:gbp}}, month to month.</p>
<p>First question: one profile or two. If lights are a winter service of your landscaping, roofing or pressure washing company, holiday lighting goes on your existing profile as services, not on a second listing. Google expects one profile per business, and duplicates can get suspended. A standalone lighting company gets its own profile.</p>
<p>Google's category list doesn't always include one that names Christmas lights, so we use the closest category Google offers when we set the profile up, and let the services list carry the detail: roofline lights, tree and shrub wrapping, wreaths and garland, commercial displays, takedown and storage, and permanent lighting if you sell it.</p>
<p>Timing decides the season. A new profile that is still unverified in October misses it, so verification belongs in summer.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a holiday lighting installer</th></tr></thead><tbody>
<tr><td>Primary category</td><td>The closest category Google offers for holiday lighting, or your main trade's category if lights are an add-on</td></tr>
<tr><td>Services</td><td>Roofline lights, trees and shrubs, wreaths and garland, commercial displays, takedown and storage, permanent lighting</td></tr>
<tr><td>Service area</td><td>The towns and neighborhoods your crews can reach, home address hidden</td></tr>
<tr><td>Hours</td><td>Real install-season hours, and what you do between January and fall</td></tr>
<tr><td>Photos</td><td>Night shots of lit homes, the same roofline by day to show neat clip work, commercial displays</td></tr>
<tr><td>Posts</td><td>Booking open in early fall, install dates filling, takedown in January, permanent lighting in spring</td></tr>
<tr><td>Reviews</td><td>A request after each install, while the lights are on</td></tr>
</tbody></table>
<p>Reviews carry extra weight here, because a homeowner is letting your crew onto the roof. A request sent the evening the lights first go on reaches people at their happiest; see <a href="/marketing/holiday-lighting/review-generation">review generation for holiday lighting</a>. The full season plan is on our <a href="/marketing/holiday-lighting">holiday lighting marketing</a> page.</p>`,
    tactics: [
      ['Set up in summer, not November', 'Category, services, description, photos and service area done before demand starts, with verification sorted early so nothing is stuck when the calls should be coming in.'],
      ['Night photos that sell lights', 'Lit homes shot at dusk while the sky still has some blue, a daytime photo of the same roofline to show tidy clips and straight runs, and commercial displays. Last season\'s best go up first, new ones weekly once installs start.'],
      ['Posts on the booking calendar', 'Early fall: booking is open, past customers first. October and November: install dates filling. December: service calls for sections that go dark. January: takedown and storage. Spring and summer: permanent lighting.'],
      ['Questions homeowners ask', 'Do I own the lights or rent them? Do you clip to gutters and shingles without nails? What if a section goes out? When do you take them down, and do you store them? Answered on the profile where Google still shows Q&A, and in your description and on your site.'],
      ['One business, one profile', 'If lights are a seasonal service of your main company, we add them to the profile you already have rather than starting a second one that competes with it.'],
      ['An honest off-season', 'Hours and posts say what happens between January and fall: permanent lighting, your main trade, or early booking for next year.'],
    ],
    faq: [
      ['Should my holiday lighting business have its own Google profile?', `Only if it is a separate business. If lights are a winter service of your landscaping, roofing or pressure washing company, add them as services on that profile. A second listing for the same business breaks Google's guidelines. If pressure washing is your main trade, see <a href="/marketing/pressure-washing/google-business-profile">our pressure washing profile setup</a>.`],
      ['Is there a Google category for Christmas light installers?', `Google's category list changes and doesn't always include one that names Christmas lights. We search the list when we set up your profile and use the closest category Google offers, then list each lighting service separately. More in our <a href="/guides/google-business-profile-categories">categories guide</a>.`],
      ['When should we start working on our profile?', `Summer. A new profile needs time to verify and collect photos and reviews, and homeowners start booking in early fall. If you are starting late, we fix the category, services and photos first, since those help the fastest.`],
      ['Our new profile won\'t verify and the season is close. Can you help?', `Yes. Get verified for free in under 3 days: call us and we work through Google's verification steps with you on a free call. Google makes the final decision, so we can't promise the outcome, but <a href="/results/cooling-comfort">Cooling Comfort</a> had been stuck for months and was verified 3 days after that call. The steps are in our <a href="/guides/how-to-verify-google-business-profile">verification guide</a>.`],
      ['How much does Google Business Profile management cost for a holiday lighting company?', `It costs {{PRICE:gbp}}, month to month with no contract, so it can follow your season. You stay the owner of the profile. See our <a href="/services/google-business-profile">Google Business Profile service</a>.`],
    ],
  },

  // ------------------------------------------------------------------ PAINTING
  {
    trade: 'painting', service: 'google-business-profile',
    title: 'Google Business Profile for Painting Contractors',
    description: 'Google Business Profile management for painters: Painter category, interior, exterior and cabinet services, finished-room photos and posts timed to the season.',
    h1: 'Google Business Profile management for painting contractors',
    lede: `Homeowners who search "house painters near me" compare three profiles by their photos and reviews, then ask two or three painters for a quote. We make sure yours is on the map and looks like the careful one.`,
    why: `<p>A painting contractor's Google Business Profile has two jobs: get you on the map for "house painters near me", "exterior house painting" and "cabinet painting near me", and earn enough trust that the homeowner asks you for an estimate. We set it up and run it for {{PRICE:gbp}}, month to month, and you stay the owner.</p>
<p>Painter is Google's category for the trade and the primary for almost every painting company. Add a second only where it describes real, separate work, such as Dry wall contractor if drywall repair is something you sell on its own. Specific jobs go in the services list: interior painting, exterior painting, cabinet painting and refinishing, deck and fence staining, drywall repair, popcorn ceiling removal, commercial repaints and color consultation. That list is how you show up for "kitchen cabinet refinishing" and not only for "painter".</p>
<p>Painting runs on the weather. Exterior work fills the months when temperatures stay inside what the paint label allows, and interior and cabinet jobs carry the cold months. Posts follow that: exterior booking in late winter, finished exteriors through summer, interior refreshes before the holidays, cabinets after New Year.</p>
<table><thead><tr><th>Profile section</th><th>What we set for a painting contractor</th></tr></thead><tbody>
<tr><td>Primary category</td><td>Painter</td></tr>
<tr><td>Secondary categories</td><td>Only real, separate work, such as Dry wall contractor</td></tr>
<tr><td>Services</td><td>Interior, exterior, cabinets, decks and fences, drywall repair, popcorn ceilings, commercial, color consultation</td></tr>
<tr><td>Service area</td><td>The towns your crews drive to, home address hidden if customers don't visit</td></tr>
<tr><td>Description</td><td>Years in business, insurance, your warranty, EPA Lead-Safe certification if you have it</td></tr>
<tr><td>Photos</td><td>Finished rooms in daylight, exteriors from the street, cabinet close-ups, prep: masked windows, covered floors</td></tr>
<tr><td>Posts</td><td>Late-winter exterior booking, summer exteriors, fall interiors, winter cabinets</td></tr>
<tr><td>Reviews</td><td>A request at the final walkthrough, and a reply to every review</td></tr>
</tbody></table>
<p>A finished photo can't show prep, so reviews have to: on time, careful with the furniture, clean at the end. Requests sent at the final walkthrough tend to mention exactly that; see <a href="/marketing/painting/review-generation">review generation for painters</a>. The wider plan is on our <a href="/marketing/painting">painting contractor marketing</a> page and in our <a href="/guides/painting-contractor-seo">painting contractor SEO guide</a>.</p>`,
    tactics: [
      ['Services that match the searches', 'Interior, exterior, cabinets, deck staining, drywall repair, popcorn ceilings and commercial each listed with a short, plain description, so you show up for the job and not just the trade.'],
      ['Photos that show the care', 'Wide shots of finished rooms in daylight, exteriors from the street, cabinet doors up close, and a few prep shots: masked windows, covered floors, scraped and primed trim. Prep photos tell a homeowner you won\'t rush.'],
      ['Before/after for color changes', 'Same angle, same light. A dark exterior turned light or oak cabinets turned white make the clearest pairs.'],
      ['Posts on the painting calendar', 'Exterior booking opens in late winter, finished exteriors through the warm months, interior refreshes before the holidays, cabinets and interiors through winter.'],
      ['Questions answered before the estimate', 'Do you move furniture? Which paint do you use? Is color help included? Are you insured? How long will the room be out of use? Answered on the profile where Google still shows Q&A, and on your website.'],
      ['A service area by town', 'The towns your crews really drive to, with your home address hidden, so you aren\'t chasing estimates an hour past where you want to work.'],
    ],
    faq: [
      ['What Google category should a painting contractor use?', `Painter, for almost every company. Add a secondary category only for real, separate work like drywall. Cabinets, decks and commercial go in the services list. More in our <a href="/guides/google-business-profile-categories">categories guide</a>.`],
      ['Should our lead-safe certification go on the profile?', `If you have it, yes: in the description and on your website. Painting that disturbs old paint in homes built before 1978 falls under the EPA lead rule, and owners of older homes may ask before they book an estimate.`],
      ['Our profile is unverified. Can you help?', `Yes. Get verified for free in under 3 days: call us and we go through Google's verification steps with you on a free call. Google makes the final decision, so we can't promise the outcome, but <a href="/results/cooling-comfort">Cooling Comfort</a> had been stuck for months and was verified 3 days after that call. The steps are in our <a href="/guides/how-to-verify-google-business-profile">verification guide</a>.`],
      ['Do we need a separate profile for commercial painting?', `No. One business gets one profile. Commercial repaints go in as a service, with photos of storefronts, offices or units you have done.`],
      ['How much does Google Business Profile management cost for a painting contractor?', `It costs {{PRICE:gbp}}, month to month with no contract. You stay the owner of the profile and we are added as a manager. See our <a href="/services/google-business-profile">Google Business Profile service</a>.`],
    ],
  },
].map((c) => ({ ...c, path: `/marketing/${c.trade}/${c.service}` }));
